//go:build !windows

package launcher

func acquireInstance(_ string) (func(), error) { return func() {}, nil }
func setCurrentApplicationID(string) error     { return nil }
