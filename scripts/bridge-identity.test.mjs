import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { validateRegistry, validateDistribution } from "./bridge-identity.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const registry = JSON.parse(read("config/bridge-identities.json"));
const release = JSON.parse(read("release/release-manifest.json"));

function fixture(t, config = registry) {
  const base = path.join(root, "build", "bridge-identity-tests");
  fs.mkdirSync(base, { recursive: true });
  const dir = fs.mkdtempSync(path.join(base, "case-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const input = path.join(dir, "registry.json");
  const manifest = path.join(dir, "manifest.json");
  const deployment = path.join(dir, "bridge-deployment.js");
  fs.writeFileSync(input, JSON.stringify(config));
  fs.writeFileSync(manifest, JSON.stringify({ name: "test", key: "original" }));
  const run = (script, ...args) => spawnSync(process.execPath, [path.join(root, "scripts", script), input, ...args], { encoding: "utf8", windowsHide: true, timeout: 10000 });
  return { manifest, deployment, project: name => run("project-bridge-package-identity.mjs", dir, name),
    verify: name => run("bridge-extension-identity.mjs", manifest, name) };
}

test("Windows ships one internal Bridge installer without a companion package", () => {
  const { distribution, bundle } = release;
  assert.equal(Object.hasOwn(distribution, "chromeStore"), false);
  assert.equal(Object.hasOwn(distribution.akuBridgeInstallation, "store"), false);
  assert.equal(distribution.installedApp.bridgeIdentityProfile, "production-app");
  assert.deepEqual(bundle.deployables, [`AkuBrowserSetup-${release.version}-windows-x64.exe`]);
  assert.equal(distribution.installedApp.checksumAsset, bundle.deployables[0] + ".sha256");
  assert.deepEqual(validateRegistry(registry).profiles.sort(), ["acceptance", "development", "production-app", "production-offline"]);
  for (const file of ["scripts/check.ps1", "scripts/build-windows-installed-app.ps1", "scripts/run-windows-stable-gate.ps1",
    ".github/workflows/windows-installed-app-release.yml"]) {
    assert.doesNotMatch(read(file), /production-store|chromeStore|chrome-store|runtime-installer|build-prestore|UpdateSigningPrivateKeyPath|AkuBrowserRuntimeSetup/i, file);
  }
  for (const file of ["scripts/run-windows-stable-gate.ps1", ".github/workflows/windows-installed-app-release.yml"]) {
    for (const step of ["check.ps1", "build-windows-installed-app.ps1", "build-windows-installed-app-installer.ps1", "test-windows-installed-app-installer.ps1"]) {
      assert.ok(read(file).includes(step), `${file} must run ${step}`);
    }
  }
});

for (const name of ["development", "production-app", "acceptance", "production-offline"]) {
  test(`project and independently verify ${name}`, t => {
    const f = fixture(t);
    const result = f.project(name);
    assert.equal(result.status, 0, result.stderr);
    const check = f.verify(name);
    assert.equal(check.status, 0, check.stderr);
    assert.equal(JSON.parse(check.stdout).derivedExtensionId, registry.profiles[name].extensionId);
    const deployment = fs.readFileSync(f.deployment, "utf8");
    assert.ok(deployment.includes(`"mode": "${name}"`));
    assert.ok(deployment.includes(`"distribution": "${registry.profiles[name].distribution}"`));
  });
}

test("even an old registry cannot project a retired or unknown profile", t => {
  const stale = structuredClone(registry);
  stale.profiles["production-store"] = { ...registry.profiles["production-app"], distribution: "chrome-web-store" };
  assert.throws(() => validateRegistry(stale), /Unsupported/);
  const f = fixture(t, stale);
  for (const name of ["production-store", "unknown", "__proto__"]) {
    const result = f.project(name);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Unsupported Bridge identity profile/);
    assert.notEqual(f.verify(name).status, 0);
    assert.equal(JSON.parse(fs.readFileSync(f.manifest)).key, "original");
    assert.equal(fs.existsSync(f.deployment), false);
  }
});

test("reject wrong key, duplicate ID, foreign distribution and invalid lifecycle", () => {
  const dev = registry.profiles.development;
  for (const patch of [{ publicKey: null }, { publicKey: dev.publicKey }, { publicKey: dev.publicKey, extensionId: dev.extensionId },
    { distribution: "chrome-web-store" }, { runtimeLifecycle: "manual" }, { runtimeAcquisition: "release" }]) {
    const bad = structuredClone(registry);
    Object.assign(bad.profiles["production-app"], patch);
    assert.throws(() => validateRegistry(bad), /key|duplicate|invalid/);
  }
});

test("a valid development manifest cannot pass as installed-app", t => {
  const f = fixture(t);
  assert.equal(f.project("development").status, 0);
  assert.match(f.verify("production-app").stderr, /manifest.key does not match/);
});

test("reject stale Store metadata, wrong release versions and extra deployables", () => {
  validateDistribution(release);
  for (const change of [
    r => { r.distribution.chromeStore = {}; },
    r => { r.distribution.installedApp.bridgeIdentityProfile = "production-store"; },
    r => { r.version = "999.0.0"; },
    r => { r.distribution.installedApp.checksumAsset = "other.sha256"; },
    r => { r.bundle.deployables.push("unexpected.zip"); },
  ]) {
    const changed = structuredClone(release);
    change(changed);
    assert.throws(() => validateDistribution(changed), /Invalid Windows|Retired Store/);
  }
});
