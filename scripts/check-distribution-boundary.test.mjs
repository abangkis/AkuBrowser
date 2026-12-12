import { test } from "node:test";
import assert from "node:assert/strict";
import { checkFile } from "./check-distribution-boundary.mjs";

for (const [path, content] of [
  ["AkuBrowser/config/bridge-identities.json", '{"profiles":{"production-store":{}}}'],
  ["AkuSidecar/internal/config/config.go", 'case "production-store":'],
  ["AkuSidecar/internal/httpapi/web/setup.js", "https://chromewebstore.google.com/detail/example"],
  ["AkuBridge/service-worker.js", 'chrome.runtime.connectNative("other")'],
  ["AkuBridge/manifest.json", '{"optional_permissions":["nativeMessaging"]}'],
  ["AkuBridge/native-host/main.go", ""],
  ["AkuBrowser/installer/windows/setup.nsi", ""],
  ["AkuBrowser/installer/windows/installed-app.nsi", "com.akubrowser.runtime"],
  ["AkuBrowser/release/release-manifest.json", '{"distribution":{"chromeStore":{}}}'],
  ["AkuBrowser/release/release-manifest.json", '{"distribution":{},"components":{"akuSidecar":{"update":{}}}}'],
  ["AkuBrowser/scripts/check.ps1", "./build-prestore-bridge-package.ps1"],
  ["AkuBrowser/store/listing/en-US.md", ""],
  ["AkuBridge/store-extension.zip", ""],
  ["AkuBrowserRuntimeHost.exe", ""],
  ["runtime-update-manifest.schema.json", ""],
]) {
  test("rejects retired distribution input in " + path, () => {
    assert.throws(() => checkFile(path, content), /Retired|native access/);
  });
}

test("reader activation and feed updates remain independent", () => {
  checkFile("ui-reader-broker/manifest.json", '{"permissions":["nativeMessaging"]}');
  checkFile("AkuBridge/service-worker.js", 'chrome.alarms.clear("akuBridgeNativeRuntimeCheck")');
  checkFile("AkuSidecar/internal/engine/auto_update.go", "AutoUpdate");
});
