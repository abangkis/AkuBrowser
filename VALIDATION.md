# Validation and history

[AkuBrowser](README.md) / Evidence · [Development](DEVELOPMENT.md) · [Windows acceptance](docs/windows-clean-machine-3b.md)

Match a claim to the build that produced the evidence. For an installed
app, record the exact installer and checksum, generated version manifest,
three source commits and the result of the action you care about. A
filename can be identical across several candidates.

## Which build do I have?

The table compares repository evidence at consolidation on 29 December
2026. Use the linked authorities for subsequent changes. The installed
channel and publication of a GitHub prerelease are separate facts.

| Reference | Bridge runtime / database schema | What the evidence supports |
| --- | --- | --- |
| [Tagged v0.9.0](https://github.com/abangkis/AkuBrowser/blob/v0.9.0/release/release-manifest.json) | v108 / 10 | Frozen tag manifest. Later notes using the same product version cannot change this record. |
| [RC8](https://github.com/abangkis/AkuBrowser/blob/v0.9.0-rc.8/release/release-manifest.json) | v111 / 29 | [Partial installation on an existing account](acceptance/windows-installed-app-rc8-2026-09-23.md). |
| [RC9](https://github.com/abangkis/AkuBrowser/blob/v0.9.0-rc.9/release/release-manifest.json) | v111 / 29 | [Existing-account retest](acceptance/windows-installed-app-rc9-2026-09-23.md) covered startup and four sources. Independent clean-machine checks remained open. |
| [RC10](https://github.com/abangkis/AkuBrowser/blob/v0.9.0-rc.10/release/release-manifest.json) and [RC11](https://github.com/abangkis/AkuBrowser/blob/v0.9.0-rc.11/release/release-manifest.json) | v111 and v112 / 29 | The [RC11 packaging record](https://github.com/abangkis/AkuBrowser/blob/23a31f4c384993d0c4f48dcb9df99bf175fa0071/docs/releases/v0.9.0-rc.11.md) leaves installation, preserved-data upgrade and installed collection deferred. |
| [December engineering verification](acceptance/windows-distribution-2026-12-13.md) | v153 source check | Partial verification against the release pins of that day. No installer execution. Read the receipt in its original context. |
| [RC12 local build note](https://github.com/abangkis/AkuBrowser/blob/23a31f4c384993d0c4f48dcb9df99bf175fa0071/docs/releases/v0.9.0-rc.12.md) and [release reference](release/release-manifest.json) | v153 / 31 | Reviewed inputs for a local candidate. Publication, fresh install, upgrade, repair, live use and owner acceptance require separate evidence. |
| [Source candidate](contracts/source-candidate-identity.json) and [Sidecar schema](https://github.com/abangkis/AkuSidecar/blob/main/internal/store/schema.go) | v227 / 31 at consolidation | Cross-repository source identity only. Check the actual running binary and heartbeat separately. |

Here v227 abbreviates `source-adapters-v227`. Check the
[Bridge contract](contracts/bridge-contract-v2.md) for identity and warnings.
The current [migration registry](https://github.com/abangkis/AkuSidecar/blob/main/internal/store/migration_registry.go)
defines steps from 7 through 30 to 31. A complete registry cannot prove a
specific database can be safely changed. Check health, last writer,
fingerprint and verified backup. Database rollback remains unsupported.

[Development split observations](acceptance/windows-capture-split-dev-2026-09-23.json),
[foreground probes](acceptance/windows-capture-split-foreground-probes-2026-09-23.json)
and the [earlier lifecycle record](acceptance/windows-runtime-lifecycle.json)
retain their own scope. Record missing cases in a new
[Windows receipt](docs/windows-clean-machine-3b.md). Keep earlier receipts
immutable.

## Repeat the document checks

From AkuBrowser with sibling checkouts, run the [source checks](DEVELOPMENT.md#check-a-source-change).
Candidate mode verifies the component README markers and the Bridge
contract's release identity. The default release check additionally
requires matching component pins. A difference between v227 and v153
must remain visible. Never copy a passing source result into a release
receipt.

The [integration script](scripts/check.ps1) checks seven shared schemas.
To compare just these files without starting the product, use PowerShell.

```powershell
$shared = @(
  'acquisition-plan', 'reasoning-result', 'semantic-event-resolution',
  'ai-deep-detection', 'calibration-session', 'calibration-label',
  'calibration-profile-snapshot'
)
foreach ($name in $shared) {
  $source = Get-FileHash -Algorithm SHA256 -LiteralPath "./contracts/$name.schema.json" -ErrorAction Stop
  $copy = Get-FileHash -Algorithm SHA256 -LiteralPath "../AkuSidecar/schemas/$name.schema.json" -ErrorAction Stop
  if ($source.Hash -ne $copy.Hash) { throw "Schema mismatch for $name" }
}
```

For a documentation change, also check links and heading targets, run
`git diff --check`, and inspect package inputs before moving files. The
[Windows preview](release/windows/README.md), [macOS preview](release/macos/README.md)
and [c2patool notice](release/third-party/c2patool/THIRD-PARTY-NOTICE.md)
travel with specific builds. Sidecar retains three X operator plans for
its preparation scripts and a vendored library notice.

## Find the current guide for an older topic

| Former material | Current owner |
| --- | --- |
| Product contract, reading design, Auto Update guide and discovery | [Reader journey](PRODUCT.md) and [how it works](HOW_IT_WORKS.md) |
| Access, data flows, retention and removal | [Privacy](PRIVACY.md) |
| Runtime, launcher, split capture, packaging, caches and release policy | [Development](DEVELOPMENT.md) and [Windows installation](docs/windows-installation.md) |
| Contract index and extension identity | [Bridge v2](contracts/bridge-contract-v2.md) |
| Source recovery, DOM evidence and diagnostic fields | [AkuBridge](https://github.com/abangkis/AkuBridge) → `docs/ADAPTERS.md` |
| Sessions, permission, pacing, claims, profiles, pilots and retries | [AkuSidecar](https://github.com/abangkis/AkuSidecar) → `docs/CAPTURE.md` |
| Selection, prompts, models, feedback and cost | AkuSidecar → `docs/RECOMMENDATION.md` |
| Reading, media, Personal Memory, Living Topics and database health | AkuSidecar → `docs/TIMELINE.md` |
| Development recovery, logging, replay and authentication fixtures | [AkuSidecar README](https://github.com/abangkis/AkuSidecar/blob/main/README.md) |

The [Timeline designs](docs/timeline-reading/), [topic flow](docs/living-topics-discovery/)
and [DOM engine diagram](diagrams/SharedDOMEngine.png) illustrate design
work. Verify actual labels and behavior in the relevant build.

## Recover a historical document

These are the complete Git trees immediately before consolidation, including
the earlier text of rewritten files. The 205 Markdown files comprise 79,
7 and 119 files respectively. The working set after consolidation has
14 guides, three frozen Markdown receipts and eight supporting files.
Two short archive links keep the original [Build Week evidence](BUILD_WEEK.md)
and [submission](docs/openai-build-week-submission.md) addresses working
for AkuSupervisor and AkuSupervisorConformance.

| Repository | Original tree | Useful starting points |
| --- | --- | --- |
| AkuBrowser | [23a31f4c384993d0c4f48dcb9df99bf175fa0071](https://github.com/abangkis/AkuBrowser/tree/23a31f4c384993d0c4f48dcb9df99bf175fa0071) | [Build Week](https://github.com/abangkis/AkuBrowser/blob/23a31f4c384993d0c4f48dcb9df99bf175fa0071/BUILD_WEEK.md) · [Submission](https://github.com/abangkis/AkuBrowser/blob/23a31f4c384993d0c4f48dcb9df99bf175fa0071/docs/openai-build-week-submission.md) · [Release notes](https://github.com/abangkis/AkuBrowser/tree/23a31f4c384993d0c4f48dcb9df99bf175fa0071/docs/release-notes) · [Release records](https://github.com/abangkis/AkuBrowser/tree/23a31f4c384993d0c4f48dcb9df99bf175fa0071/docs/releases) · [Store archive](https://github.com/abangkis/AkuBrowser/blob/23a31f4c384993d0c4f48dcb9df99bf175fa0071/docs/history/store-submission/README.md) |
| AkuBridge | [0414ded2a45c98ccff0440658aa9c2f1ae9c5d6e](https://github.com/abangkis/AkuBridge/tree/0414ded2a45c98ccff0440658aa9c2f1ae9c5d6e) | [Adapter verification](https://github.com/abangkis/AkuBridge/blob/0414ded2a45c98ccff0440658aa9c2f1ae9c5d6e/docs/adapter-verification.md) · [Diagnostics](https://github.com/abangkis/AkuBridge/blob/0414ded2a45c98ccff0440658aa9c2f1ae9c5d6e/diagnostics/README.md) · [Discovery pilot](https://github.com/abangkis/AkuBridge/blob/0414ded2a45c98ccff0440658aa9c2f1ae9c5d6e/docs/discovery-pilot.md) |
| AkuSidecar | [e61287876b17cc13d6116e31a4375728230d66c3](https://github.com/abangkis/AkuSidecar/tree/e61287876b17cc13d6116e31a4375728230d66c3) | [Status history](https://github.com/abangkis/AkuSidecar/blob/e61287876b17cc13d6116e31a4375728230d66c3/docs/roadmap-status.md) · [Collection modes](https://github.com/abangkis/AkuSidecar/blob/e61287876b17cc13d6116e31a4375728230d66c3/docs/collection-modes-roadmap.md) · [Cleanup inventory](https://github.com/abangkis/AkuSidecar/blob/e61287876b17cc13d6116e31a4375728230d66c3/docs/cl1-consumer-inventory.md) · [Fixture notebook](https://github.com/abangkis/AkuSidecar/blob/e61287876b17cc13d6116e31a4375728230d66c3/scripts/auth-session-fixture/README.md) |

From the corresponding local checkout, use its full revision and original
repository-relative path. These examples only read history.

```powershell
$before = '23a31f4c384993d0c4f48dcb9df99bf175fa0071'
git ls-tree -r --name-only $before | Where-Object { $_.EndsWith('.md') }
git grep -n -i 'read later' $before -- '*.md'
git show "${before}:docs/personal-memory-contract.md"
```

For an old link, replace `main` in the GitHub file URL with the matching
commit above. For a former section, open the original version of its file.
The [RC9 release note](https://github.com/abangkis/AkuBrowser/blob/23a31f4c384993d0c4f48dcb9df99bf175fa0071/docs/release-notes/v0.9.0-rc.9.md) and its [packaging copy](https://github.com/abangkis/AkuBrowser/blob/23a31f4c384993d0c4f48dcb9df99bf175fa0071/release/windows/v0.9.0-rc.9-notes.md)
had identical content. Both paths remain available. Historical procedures
can refer to retired components or earlier approvals. Use the build and
authorization appropriate to the task.

A shallow clone can lack these objects. GitHub access requires repository
permission. Local-only reports, private evidence, databases, screenshots
outside Git and ignored packages have separate retention and may be absent.

**Back** · [Choose a guide](README.md#find-your-way)
