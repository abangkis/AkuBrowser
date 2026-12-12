package launcher

import (
	"path/filepath"
	"strings"
	"testing"
)

func TestHeadlessWorkerManifestRequiresAdjacentDeclaredAssets(t *testing.T) {
	root := writeFixture(t)
	var manifest BundleManifest
	readJSON(t, filepath.Join(root, "runtime", "versions", "1.2.3", manifestFileName), &manifest)
	manifest.HeadlessWorkerPath = "headless-worker"
	if err := manifest.validate(); err == nil {
		t.Fatal("missing worker payload accepted")
	}
	for _, name := range []string{"node.exe", "worker.mjs", "node.pin.json", "LICENSE", "LICENSE-AkuSidecar"} {
		manifest.Payload = append(manifest.Payload, PayloadFile{Path: "headless-worker/" + name, Size: 1, SHA256: strings.Repeat("a", 64)})
	}
	if err := manifest.validate(); err != nil {
		t.Fatal(err)
	}
	manifest.HeadlessWorkerPath = "../headless-worker"
	if err := manifest.validate(); err == nil {
		t.Fatal("non-adjacent worker accepted")
	}
}

func TestCaptureWorkerManifestSeparatesLegacyEntry(t *testing.T) {
	root := writeFixture(t)
	var manifest BundleManifest
	readJSON(t, filepath.Join(root, "runtime", "versions", "1.2.3", manifestFileName), &manifest)
	manifest.CaptureWorkerPath = "capture-worker"
	add := func(name string) {
		manifest.Payload = append(manifest.Payload, PayloadFile{Path: "capture-worker/" + name, Size: 1, SHA256: strings.Repeat("a", 64)})
	}
	for _, name := range []string{"node.exe", "node.pin.json", "LICENSE", "LICENSE-AkuSidecar", "workerassets/shared/quiet-worker.mjs"} {
		add(name)
	}
	if manifest.validate() == nil {
		t.Fatal("missing shared runtime accepted")
	}
	add("workerassets/shared/worker-runtime.mjs")
	if err := manifest.validate(); err != nil {
		t.Fatal(err)
	}
	manifest.HeadlessWorkerPath = "capture-worker/headless/worker"
	if manifest.validate() == nil {
		t.Fatal("missing legacy runtime accepted")
	}
	for _, name := range []string{"worker.mjs", "chrome.mjs", "windowed-identity.mjs", "source-concurrent-adapter.mjs"} {
		add("headless/worker/" + name)
	}
	if err := manifest.validate(); err != nil {
		t.Fatal(err)
	}
	manifest.CaptureWorkerPath = "../capture-worker"
	if manifest.validate() == nil {
		t.Fatal("non-adjacent shared runtime accepted")
	}
}
