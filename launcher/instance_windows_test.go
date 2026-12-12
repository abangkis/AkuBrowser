package launcher

import (
	"context"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestInstalledRecoverySerializesPreflightAndSidecar(t *testing.T) {
	tuple, err := LoadActiveTuple(writeFixture(t))
	if err != nil {
		t.Fatal(err)
	}
	paths, err := tuple.LaunchPaths(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(paths.DataDirectory, 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.MkdirAll(paths.BrowserProfile, 0700); err != nil {
		t.Fatal(err)
	}
	markers := []string{paths.DatabasePath, filepath.Join(paths.BrowserProfile, "profile-marker")}
	for _, path := range markers {
		if err := os.WriteFile(path, []byte("existing"), 0600); err != nil {
			t.Fatal(err)
		}
	}
	lock := fmt.Sprintf("Local\\AkuBrowser.Test.%d", os.Getpid())
	ctx := context.Background()
	checkDuplicate := func() {
		t.Helper()
		err := runInstalled(ctx, tuple, paths, false, lock, func(context.Context, Tuple, LaunchPaths) (bool, error) {
			t.Fatal("duplicate launch reached database preflight")
			return false, nil
		}, nil)
		if err == nil || !strings.Contains(err.Error(), "already running") {
			t.Fatalf("duplicate result: %v", err)
		}
	}
	attempts, starts := 0, 0
	prepare := func(context.Context, Tuple, LaunchPaths) (bool, error) {
		attempts++
		checkDuplicate()
		return attempts > 1, nil // First launch keeps the old database and exits.
	}
	failed := errors.New("simulated startup failure")
	start := func(_ context.Context, _ Tuple, got LaunchPaths, _ bool) error {
		starts++
		if got.DatabasePath != paths.DatabasePath || got.BrowserProfile != paths.BrowserProfile {
			t.Fatal("changed storage paths")
		}
		checkDuplicate()
		if starts == 1 {
			return failed
		}
		return nil
	}
	for i, want := range []error{nil, failed, nil} {
		err := runInstalled(ctx, tuple, paths, false, lock, prepare, start)
		if !errors.Is(err, want) || starts != i {
			t.Fatalf("attempt %d: err=%v starts=%d", i, err, starts)
		}
		for _, path := range markers {
			if data, err := os.ReadFile(path); err != nil || string(data) != "existing" {
				t.Fatalf("lost %s: %v", path, err)
			}
		}
	}
}
