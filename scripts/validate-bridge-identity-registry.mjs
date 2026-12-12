import fs from "node:fs";
import { validateRegistry, validateDistribution } from "./bridge-identity.mjs";

const [registryPath, releasePath] = process.argv.slice(2);
if (!registryPath) throw new Error("usage: validate-bridge-identity-registry.mjs <registry> [release-manifest]");
const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
const result = validateRegistry(registry);
if (releasePath) validateDistribution(JSON.parse(fs.readFileSync(releasePath, "utf8")));
console.log(JSON.stringify(result, null, 2));
