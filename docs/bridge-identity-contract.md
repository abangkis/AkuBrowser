# Bridge identity and deployment modes

[The registry](../config/bridge-identities.json) owns exactly four profiles.
The release manifest selects a profile. The projector derives its extension ID
from the public key and writes trusted metadata into a staging directory.
The development manifest remains unchanged. No private signing key is needed.

| Bridge profile | Distribution | Sidecar mode | Lifecycle | Acquisition |
| --- | --- | --- | --- | --- |
| `development` | unpacked | development | manual | workspace |
| `acceptance` | unpacked | acceptance | manual | local-installer |
| `production-offline` | offline-bundle | production-offline | manual | bundled-portable |
| `production-app` | installed-app | production-installed-app | managed | bundled-installer |

Only the last row is the [Windows installation path](windows-installation.md).
The portable identity is reserved for offline fixtures and earlier bundles.
A managed lifecycle means the launcher owns startup. AkuBridge uses authenticated
loopback communication. The separate UI reader extension is the only client of
the [reader broker](windows-reader-broker-packaging.md).

Validate the registry and the exact projected extension origin at build time.
Sidecar rejects an unknown mode, a mismatched profile or a profile without a
mode. Legacy local configurations with no deployment metadata can still run.
Release packaging must supply explicit metadata.

## Security invariants

- All four IDs are unique and validated from the registry.
- An unpacked package ID derives from the selected profile public key.
- AkuSidecar never trusts the first heartbeat, discovers an ID dynamically, or
  accepts a wildcard origin.
- A packaged runtime trusts exactly one projected Bridge origin.
- Environment and install kind come from local runtime packaging, not an
  extension message.
