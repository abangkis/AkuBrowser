import fs from "node:fs";
import { requireProfile, extensionId } from "./bridge-identity.mjs";

const [registryPath, manifestPath, profileName] = process.argv.slice(2);
if (!registryPath || !manifestPath || !profileName) {
  throw new Error("usage: bridge-extension-identity.mjs <registry> <manifest> <profile>");
}

const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const profile = requireProfile(registry, profileName);
const derivedExtensionId = extensionId(manifest.key);
if (derivedExtensionId !== profile.extensionId || manifest.key !== profile.publicKey) {
  throw new Error("manifest.key does not match the selected Bridge identity");
}

console.log(JSON.stringify({
  schemaVersion: 1,
  profile: profileName,
  distribution: profile.distribution,
  extensionId: profile.extensionId,
  extensionOrigin: `chrome-extension://${profile.extensionId}/`,
  derivedExtensionId,
  identitySource: profile.identitySource ?? null,
}, null, 2));
