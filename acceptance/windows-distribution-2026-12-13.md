# Windows distribution verification, 13 December 2026

This is a partial engineering receipt. Installer and user acceptance remain open.

| Boundary | Observed result |
| --- | --- |
| Development | AkuBridge 94de4e1, AkuSidecar d7057fc and AkuBrowser 4ad3a85 were delivered to main. The cooperative reload completed. The cached capability module matched the delivered source, the heartbeat was fresh and compatible, and the old updater reported zero capabilities. One Sidecar was running with a matching binary hash, a healthy database and an available reader pipe. |
| Identity | Sidecar 0.9.0, Bridge 0.9.26, Chrome build 0.9.26.1 and source-adapters-v153 passed source identity verification. The release authority still expects Bridge 0.9.2, Chrome 0.9.2.0 and source-adapters-v116. |
| Windows payload | The clean source candidate at those three commits passed the updated verification script with 467 declared files and Chromium 152.0.7977.54. AkuBridge had scripting, storage and alarms. The dedicated UI extension retained native messaging. The NSIS script registers only the reader helper. No installer was executed. |
| Regression | 893 Bridge tests, 81 Browser tooling tests including 16 distribution tests, 59 selected Sidecar UI tests and selected Go tests in seven Sidecar packages passed. Earlier Windows launcher checks included duplicate startup and recovery with an isolated mutex. |
| Data and user journeys | Onboarding, source readiness, dispatch, reader activation and migration were tested with fixtures. The last observed development feed completion predated the reload. There was no fresh interactive capture or article-opening acceptance run. |

## Reproduce

From the AkuBrowser checkout alongside AkuBridge and AkuSidecar, run
`node scripts/check-distribution-boundary.mjs` and
`node scripts/check-runtime-identity.mjs .. --source-candidate`.
Follow the [source build steps](../README.md#development-and-windows-builds)
and run the installed-app builder test with `-SourceCandidate`. It checks the
staged files independently of the workspace scan. The payload count excludes
the version manifest itself. Negative fixtures cover retired IDs, profiles,
installer inputs, native access in capture and updater metadata.

## Open acceptance

The release check stopped at the identity mismatch. The verification artifact
is marked `not-for-installation`. The local RC11 installer was built from
earlier commits. Neither artifact qualifies this change for installation.
Preserve release history and select a separately reviewed release candidate.

Run [fresh install and upgrade acceptance](../docs/windows-clean-machine-3b.md)
in an isolated Windows environment with the matching installer and checksum.
Record real onboarding, feed Update, capture, article activation, preserved data
and recovery separately. No user acceptance or whole-app rollback is claimed.
