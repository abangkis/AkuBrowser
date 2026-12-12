import { createHash } from "node:crypto";

const profiles = new Map([
  ["development", ["development", "unpacked", "manual", "workspace"]],
  ["acceptance", ["acceptance", "unpacked", "manual", "local-installer"]],
  ["production-offline", ["production", "offline-bundle", "manual", "bundled-portable"]],
  ["production-app", ["production", "installed-app", "managed", "bundled-installer"]],
]);

export function extensionId(key) {
  if (!key || typeof key !== "string") throw new Error("Bridge public key is required");
  const bytes = Buffer.from(key, "base64");
  if (bytes.toString("base64") !== key) throw new Error("Bridge public key must be canonical base64");
  const digest = createHash("sha256").update(bytes).digest().subarray(0, 16);
  return [...digest].map(b => String.fromCharCode(97 + (b >> 4), 97 + (b & 15))).join("");
}

export function requireProfile(registry, name) {
  const spec = profiles.get(name);
  if (!spec) throw new Error(`Unsupported Bridge identity profile: ${name}`);
  if (registry.schemaVersion !== 2) throw new Error("unsupported Bridge identity registry schema");
  const profile = registry.profiles?.[name];
  if (!profile) throw new Error(`missing Bridge identity profile: ${name}`);
  const fields = ["environment", "distribution", "runtimeLifecycle", "runtimeAcquisition"];
  for (const [index, field] of fields.entries()) {
    if (profile[field] !== spec[index]) throw new Error(`invalid ${field} for Bridge profile: ${name}`);
  }
  if (extensionId(profile.publicKey) !== profile.extensionId) throw new Error(`Bridge key and extension ID differ: ${name}`);
  return profile;
}

export function validateRegistry(registry) {
  const names = Object.keys(registry.profiles ?? {});
  const ids = new Set();
  for (const name of new Set([...profiles.keys(), ...names])) {
    const { extensionId: id } = requireProfile(registry, name);
    if (ids.has(id)) throw new Error(`duplicate extension ID: ${id}`);
    ids.add(id);
  }
  return { schemaVersion: 2, profiles: [...profiles.keys()], extensionIds: [...ids] };
}

export function validateDistribution({ version, distribution, bundle }) {
  const app = distribution?.installedApp;
  const installer = `AkuBrowserSetup-${version}-windows-x64.exe`;
  if (!/^\d+\.\d+\.\d+$/.test(version) || distribution?.authorityRepository !== "AkuBrowser" ||
      app?.bridgeIdentityProfile !== "production-app" || distribution.windows?.format !== "installed-app-installer" ||
      distribution.windows.installer !== installer || app.releaseAsset !== installer || app.checksumAsset !== installer + ".sha256" ||
      !Array.isArray(bundle?.deployables) || bundle.deployables.length !== 1 || bundle.deployables[0] !== installer) {
    throw new Error("Invalid Windows installed-app release identity or assets");
  }
  if (Object.hasOwn(distribution, "chromeStore") || Object.hasOwn(distribution.akuBridgeInstallation ?? {}, "store")) {
    throw new Error("Retired Store distribution metadata is not supported");
  }
}
