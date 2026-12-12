# Active and staged contracts

This directory contains contracts that are executed by the current product
boundary or staged as the normative input to an explicitly gated implementation.

- `bridge-contract-v2.md` defines the read-only AkuBridge/AkuSidecar protocol.
- `acquisition-plan.schema.json` constrains the optional bounded follow-up decision.
- `reasoning-result.schema.json` constrains per-candidate reasoning, evidence identity, event identity, and knowledge delta.
- `semantic-event-resolution.schema.json` constrains the separate cross-source event resolver and its high-precision relationship labels.
- `ai-deep-detection.schema.json` constrains asynchronous Deep Detection without turning an origin signal into a claim of authorship certainty.
- `calibration-session.schema.json`, `calibration-label.schema.json`, and `calibration-profile-snapshot.schema.json` constrain first-run calibration.
- `installed-app-active-pointer.schema.json` and
  `installed-app-bundle-manifest.schema.json` define the strict Windows launcher
  selection and complete-tuple payload boundary for the new installed-app lane.

AkuSidecar vendors the seven JSON schemas it executes. `scripts/check.ps1`
verifies byte-equivalent SHA-256 hashes. Product behavior is defined in
`../docs/product-contract.md` and runtime ownership in
`../docs/runtime-contract.md`.
