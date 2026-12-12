import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(import.meta.url);
const workspace = resolve(dirname(here), "../..");
const retired = /production-store|chrome-web-store|chrome web store|com\.akubrowser\.runtime|AkuBrowserRuntime(?:Host|Setup|Maintenance)|chromewebstore\.google\.com|chrome\.google\.com\/webstore|native-runtime-(?:client|scheduler|lifecycle|messaging)|runtime-update-manifest|SIDECAR_BOOTSTRAP_VERSION|build-(?:prestore|chrome-store)|(?:windows|macos)-runtime-(?:installer|updater)|minHostVersion/i;
const artifacts = /^(?:AkuBridge\/native-host\/|AkuBrowser\/(?:store\/|installer\/macos\/|installer\/windows\/(?:setup\.nsi|cmd\/sign-update-manifest\/)))|(?:^|\/)(?:store|chrome-web-store|prestore)[-_].*\.(?:zip|crx)$|\.crx$/i;
const code = /\.(?:[cm]?js|ts|go|json|ps1|sh|nsi|html|ya?ml|cmd|bat)$/i;

export function checkFile(path, content = "") {
  if (retired.test(path) || artifacts.test(path) || retired.test(content)) {
    throw new Error("Retired distribution dependency in " + path);
  }
  if (path.startsWith("AkuBridge/") && /\b(?:nativeMessaging|sendNativeMessage|connectNative)\b/i.test(content)) {
    throw new Error("Capture extension requests native access in " + path);
  }
  if (path === "AkuBrowser/release/release-manifest.json") {
    const release = JSON.parse(content);
    if (Object.hasOwn(release.components?.akuSidecar ?? {}, "update") || Object.hasOwn(release.distribution, "chromeStore") ||
        Object.hasOwn(release.distribution.akuBridgeInstallation ?? {}, "store")) {
      throw new Error("Retired release metadata in " + path);
    }
  }
}

function sourceFiles(repo) {
  const cwd = join(workspace, repo);
  const files = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
    { cwd, encoding: "utf8" }).split("\0").filter(Boolean);
  let count = 0;
  for (const file of files) {
    if (/^(?:docs|acceptance|test|tests|testdata)\//.test(file) ||
        /(?:^|\/)(?:testdata|fixtures)\//.test(file) || /(?:\.test\.|_test\.go$)/.test(file) ||
        file === "scripts/check-distribution-boundary.mjs" ||
        file === "scripts/test-windows-installed-app-installer.ps1") continue;
    const text = code.test(file) ? readFileSync(join(cwd, file), "utf8") : "";
    checkFile(repo + "/" + file, text);
    count++;
  }
  return count;
}

export function checkPayload(root) {
  const names = readdirSync(root, { recursive: true, withFileTypes: true });
  let count = 0;
  for (const entry of names) {
    if (!entry.isFile()) continue;
    const file = join(entry.parentPath, entry.name);
    const name = relative(root, file).replaceAll("\\", "/");
    const text = code.test(name) && !name.startsWith("chromium/") ? readFileSync(file, "utf8") : "";
    checkFile(name, text);
    count++;
  }
  const json = file => JSON.parse(readFileSync(join(root, file), "utf8"));
  const deployment = json("config/sidecar.json").deployment;
  if (deployment.mode !== "production-installed-app" || deployment.bridgeIdentityProfile !== "production-app" ||
      json("manifest.json").bridgeIdentity.profile !== "production-app") {
    throw new Error("Invalid installed-app deployment");
  }
  const reader = json("ui-reader-broker/manifest.json");
  if (!reader.permissions?.includes("nativeMessaging") ||
      json("com.akubrowser.reader_activation.json").path !== "aku-reader-broker.exe") {
    throw new Error("Missing dedicated reader activation");
  }
  return count;
}

if (process.argv[1] && resolve(process.argv[1]) === here) {
  const args = process.argv.slice(2);
  if (!args.length) {
    for (const repo of ["AkuBrowser", "AkuBridge", "AkuSidecar"]) {
      console.log(repo + " active paths checked: " + sourceFiles(repo));
    }
  } else if (args.length === 2 && args[0] === "--payload") {
    console.log("Payload files checked: " + checkPayload(resolve(args[1])));
  } else {
    throw new Error("Usage: node scripts/check-distribution-boundary.mjs [--payload VERSION_ROOT]");
  }
}
