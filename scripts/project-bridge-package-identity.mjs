import fs from "node:fs";
import path from "node:path";
import { requireProfile } from "./bridge-identity.mjs";

const [registryPath, packageRoot, profileName] = process.argv.slice(2);
if (!registryPath || !packageRoot || !profileName) {
  throw new Error("usage: project-bridge-package-identity.mjs <registry> <package-root> <profile>");
}

const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
const profile = requireProfile(registry, profileName);
const manifestPath = path.join(packageRoot, "manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
manifest.key = profile.publicKey;
fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

const mode = profileName;
const deploymentSource = `export const BRIDGE_DEPLOYMENT = Object.freeze(${JSON.stringify({
  mode,
  identityProfile: profileName,
  distribution: profile.distribution,
  runtimeLifecycle: profile.runtimeLifecycle,
  runtimeAcquisition: profile.runtimeAcquisition,
}, null, 2)});\n`;
fs.writeFileSync(path.join(packageRoot, "bridge-deployment.js"), deploymentSource);

console.log(JSON.stringify({
  schemaVersion: 1,
  profile: profileName,
  mode,
  extensionId: profile.extensionId,
  extensionOrigin: `chrome-extension://${profile.extensionId}/`,
}, null, 2));
