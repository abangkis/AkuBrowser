# Stable release checklist

Use one installer and checksum for Windows x64. Follow the [version policy](release-version-policy.md).
The [Windows installation guide](windows-installation.md) is the user-facing procedure.
Historical checkmarks apply only to the recorded artifacts.

- [ ] Check the exact component commits with `node scripts/check-distribution-boundary.mjs`
      and the release-mode `scripts/check.ps1`. Resolve any pin mismatch in a
      separately reviewed release change. A source candidate cannot qualify.
- [ ] Verify the installed payload with `test-windows-installed-app-builder.ps1`.
      Only the isolated reader broker may have a native registration. Capture
      must work without a separately acquired extension or helper.
- [ ] Check the installer, checksum, signing disclosure and matching release notes.
- [ ] Record a fresh install, an upgrade preserving old data, recovery, reader
      activation and owner acceptance in [Windows acceptance](windows-clean-machine-3b.md).
      Keep incomplete items open.

## Source and release status synchronization (2026-11-01)

This dated snapshot describes previous builds only.

| Scope | Implemented | Tested | Activated | Acceptance |
| --- | --- | --- | --- | --- |
| Frozen RC9 | Existing published-candidate machinery and frozen source tuple | Structural/hash/launcher checks and existing-account four-source receipt | RC9 local installation recorded on 2026-09-23 | Local retest passed; independent clean-machine and broader repair/rollback gates remain open |
| Newer Sidecar cleanup through `ae1a535` | Production factory/helpers and Engine work/scheduler/execution/finalization separated | Source equivalence, Go regression and Windows builds at their recorded payloads | No activation receipt for these cleanup commits | No installed-app, clean-machine or new-release acceptance inferred |
| Signing / whole-tuple rollback | Remaining hardening gaps | No new acceptance established here | No new rollout | Existing deferred/open boundaries preserved |

Cross-component evidence is in the [workspace status index](../../AkuSidecar/docs/roadmap-status.md).
RC9 publication is the state recorded by release documents; remote tags/releases
were not queried in this documentation update. The Browser checkout also has
pre-existing build/cache changes, so it is not a newly frozen release tuple.
No checkboxes below are promoted by source compilation, and no installer,
release, runtime activation or trial is performed here.

## Next v0.9.0 RC candidate gates

The local candidate is [v0.9.0-rc.12](releases/v0.9.0-rc.12.md). GitHub listed RC11 as the most recent prerelease on 13 December 2026. Recheck tags before publication. Installation and user acceptance are deferred.

- [ ] Freeze clean AkuBrowser, AkuBridge, and AkuSidecar commits and reconcile
      Bridge identity, Sidecar schema, source tuple, and release manifest. Record the independently versioned Bridge and Chrome build from the reviewed candidate.
- [ ] Name the next RC tag and confirm it does not exist locally or remotely.
      Treat the published `v0.9.0-rc.8`, `v0.9.0-rc.9`, and existing `v0.9.0` release/tags
      as immutable; do not reuse or move either tag.
- [ ] Build and verify one Windows installed-app tuple, installer, checksum,
      pinned Chromium, c2patool, reader broker, and production-app Bridge.
- [ ] Complete [Windows clean-machine Step 3B](windows-clean-machine-3b.md),
      including real fresh-install and same-version upgrade database behavior;
      record this as an open post-RC gate if no clean environment is available.
- [ ] Record the owner-accepted [Windows capture split graduation](windows-capture-split-graduation.md)
      and its remaining unverified installed-app checks in RC notes. Split is
      already the source default; preserve the ordinary launch path as an RC
      rollback option.
- [ ] Reconcile the generated manifest, frozen SHAs, acceptance receipts, and
      release notes before publishing an installer and its checksum.

[Earlier checklists and receipts](historical-stable-release-checklist.md) are historical evidence only.
