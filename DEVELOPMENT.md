# Develop and package AkuBrowser

[AkuBrowser](README.md) / Development · [Evidence and release status](VALIDATION.md)

Start by deciding what you need to prove. A source check compares three
working trees. A build records their exact contents. Only an installation
test tells you how that build behaves with an existing profile.

## Set up the workspace

Place these independent checkouts side by side. Run the commands below
from `AkuBrowser` in PowerShell 7.

| Repository | Edit here | First check |
| --- | --- | --- |
| AkuBrowser | Product guidance, [contracts](contracts/bridge-contract-v2.md), [launcher](launcher/), [installer](installer/) and distribution | Check identities below. For launcher changes run `go test -count=1 ./...` inside `launcher`. |
| [AkuBridge](https://github.com/abangkis/AkuBridge) | Extension permissions, source adapters, capture and reader actions | `npm run check` from AkuBridge |
| [AkuSidecar](https://github.com/abangkis/AkuSidecar) | Go service, embedded UI, SQLite, reasoning, collection and recommendation | Follow the component README for Go, tagged fixtures and UI checks. |

Use Git, Node.js with `--test-isolation=none` support, npm and Go matching
the module declarations. Private Go dependencies require existing access.
Set `GIT_TERMINAL_PROMPT=0` and `GCM_INTERACTIVE=0` in the process for
noninteractive work. The repositories are build inputs. Running an installed
app needs none of the checkouts.

## Check a source change

```powershell
node ./scripts/check-distribution-boundary.mjs
node ./scripts/check-runtime-identity.mjs .. --source-candidate
node --test --test-isolation=none ./scripts/check-distribution-boundary.test.mjs ./scripts/check-runtime-identity.test.mjs ./scripts/bridge-identity.test.mjs
```

The [source identity](contracts/source-candidate-identity.json) ties the
extension package, Chrome version, capabilities, Sidecar expectations and
component README markers together. The [release manifest](release/release-manifest.json)
is independent. Keep its identity in the [Bridge contract](contracts/bridge-contract-v2.md).
Update the owning manifest and its consumers together when intentionally
changing a pin. Check the seven shared schema files byte for byte.
[Validation](VALIDATION.md#repeat-the-document-checks) includes a standalone check.

For local application work, use the Sidecar development procedure. AkuSupervisor
owns that instance. The installed app owns its own processes. Both need
loopback port 11122, so stop one normally before running the other. A
successful compile, a deployed binary, a fresh Bridge heartbeat and a
completed source run are separate observations.

## Verify a candidate payload

Windows builds need the pinned Chrome for Testing tree, normally
`AkuSidecar/runtime/chromium` with `pin.json`, the pinned Windows c2patool
and the worker's pinned Node runtime. Provision Chromium separately.
The [c2patool provisioner](scripts/provision-shared-c2patool.ps1) reuses
the verified shared binary or stages a matching local development copy.
Use `-SourcePath` for another verified input or pass `-C2paToolPath` to the
builder. A cold build can fetch modules and the pinned Node archive.

```powershell
./scripts/provision-shared-c2patool.ps1
./scripts/build-windows-installed-app.ps1 -SourceCandidate
$version = (Get-Content -Raw -LiteralPath ./release/release-manifest.json | ConvertFrom-Json).version
$payload = "./build/AkuBrowser-$version-windows-x64-installed-app-quiet-verification"
./scripts/test-windows-installed-app-builder.ps1 -SourceCandidate -ArtifactDirectory $payload
```

`-QuietVerification` is the earlier spelling of `-SourceCandidate`.
This output is marked `not-for-installation`. Use `-AllowDirty` only for
a local check of intentional uncommitted work. Neither option qualifies
a release. Verify the staged files even when the source scan passes. The
package includes the Quiet worker and Node runtime under `capture-worker`
for capture and screenshots. The retired Headless collector stays out.
The older preview builders are for their own historical lanes.

## Windows lifecycle

The [launcher](launcher/) owns one installed instance and the Windows app
identity `AI4U.AkuBrowser`. It resolves `runtime/current.json` and its version
manifest, rejects escapes, links, undeclared files, size or SHA-256 mismatches
and checks the `production-app` identity. It passes exact paths to Sidecar,
checks matching health and coordinates idle shutdown. Use
`AkuBrowserLauncher.exe --verify-only --install-root <path>` to inspect
a staged root without starting the service or browser. Development uses
`AI4U.AkuBrowser.Development` and `--development-workspace <root>` to delegate
relaunch to Supervisor. Re-pin the running app if a legacy taskbar shortcut
still targets Chrome.

Startup inspects the database first. Keeping incompatible data exits.
Migration or starting over requires the observed fingerprint, confirmation
and a backup receipt. Preserve unknown or newer files. The installed data
and profile directories are separate from versioned binaries. See
[Windows recovery](docs/windows-installation.md#troubleshooting).

New Windows packages declare `windowsCaptureSplit: true`. Capture owns the
existing login profile. The UI has a separate `-ui-split-cft` profile with
the reader broker only. Never alias, copy or delete profiles to change
paths. The earlier `-ui-split` directory is left intact. Each browser tree
has its own Windows Job Object. Closing either root or the UI, or stopping
Sidecar, should end the pair. Keep the minimized capture host open.
Minimization is verified without a foreground request. Transient startup
paint or focus changes are possible. Explicit login and reader windows may
be visible.

Older packages retain their original path. For a scoped launch fallback,
close the app normally and run `AkuBrowserLauncher.exe --legacy-single-process`.
This preserves both profiles. It cannot undo a database migration or a
package replacement. The development split switch is `--windows-capture-split`.

### Reader registration

Only `com.akubrowser.reader_activation.json` may register the sibling
`aku-reader-broker.exe` for
`chrome-extension://dlibmmlopdahibfniinemhnghlifiple/`. Package the three
`ui-reader-broker/` files and the helper from `AkuSidecar/cmd/aku-reader-broker`
in the hashed payload. The capture extension has no native messaging grant.

NSIS checks for conflicts before extraction, sets and verifies the two
per-user Chrome and Chromium registrations using the absolute manifest path,
then activates the package. A registration outside the selected runtime
tree must fail visibly. Uninstall removes only values still pointing to the
exact installed manifest. A packaging test cannot demonstrate foreground
activation. Check the [split acceptance cases](docs/windows-clean-machine-3b.md#check-a-split-windows-build).

## Build a release

1. Agree on the product line, new tag and exact clean commits of all three
   repositories. Check both local and remote tags and releases. Published
   identities are immutable, including `v0.9.0`. A new component revision
   alone cannot change the product line. Keep the extension's independent
   Chrome version monotonic.
2. Align launcher, Sidecar, runtime paths, asset names, Bridge identity,
   schema range and installer inputs. The three-part version can be shared
   by several RCs. Record both the GitHub prerelease state and the installed
   channel. Keep candidate downloads separate.
3. Run `./scripts/check.ps1` on the frozen release inputs. It checks the
   distribution boundary, **release** identity, registry, schemas, component
   and launcher tests. Stop on a pin mismatch. Keep auth fixture build tags
   out of production. Check tooling changes against the frozen source with
   [the drift verifier](scripts/verify-release-tooling-drift.mjs) when applicable.
   Its documentation exception covers the root README and `docs/` only.
   Changes to other root guides, contracts or bundled files need a new
   source freeze before using the changed checkout for release tooling.
4. Supply NSIS and a new output directory under this repository. Run the
   [Windows gate](scripts/run-windows-stable-gate.ps1) with reviewed
   versions and full lowercase commit IDs. For example, set the five
   variables from the approved freeze before calling it.

```powershell
./scripts/run-windows-stable-gate.ps1 -ReleaseVersion $productVersion -SidecarVersion $serviceVersion `
    -BrowserSha $browserCommit -BridgeSha $bridgeCommit -SidecarSha $sidecarCommit
```

The gate stages the [installed payload](scripts/build-windows-installed-app.ps1),
compiles the [installer](scripts/build-windows-installed-app-installer.ps1),
verifies its structure and writes `release-kit.json`. Reconcile the
[builder check](scripts/test-windows-installed-app-builder.ps1), the
[installer check](scripts/test-windows-installed-app-installer.ps1), manifests
and checksums. The publish directory must contain exactly one Windows x64
installer and its adjacent `.sha256`. The installer is unsigned. Disclose
that fact and the open checks before download.

Write release notes in `docs/release-notes/` and a new sanitized receipt
under `acceptance/`. Record [fresh install and preserved-data upgrade](docs/windows-clean-machine-3b.md)
separately. Same-version candidates can overwrite the same runtime path
before `current.json` changes. Automatic whole-package rollback, atomic
repair and independent clean-machine certification cannot be inferred from
the build. Installation, acceptance, tagging and publication are separate
decisions. macOS and Linux remain outside this Windows release.

## Keep build state recoverable

| Area | Ownership and limits |
| --- | --- |
| `build/` | Reconstructable output. Three completed outputs per family, seven days, 4 GiB total. |
| `artifacts/` | Generated packages. Two per family, 30 days, 4 GiB total. |
| `acceptance-state/` | Ignored private evidence, migration receipts, profiles and ownership registry. Use a direct child for each new run. |
| Source caches | Wrappers use `build-cache` under the nearest ancestor `SharedTemp` when available. A local `.cache/source-build-cache.json` can set an absolute root. Process `GOCACHE`, `GOMODCACHE` and `npm_config_cache` take priority. Go scratch defaults to unique project-local `.cache/source-build-temp` unless `GOTMPDIR` is set. |

[Retention policy](config/build-retention.json) protects the latest success
in each family, pinned kits, work in progress, active process references,
unknown trees and source or user state. Protected bytes still count. A build
can stop for space. Register producers through [output lifecycle](scripts/output-lifecycle.ps1).
Nested gate builders share its reservation. Preview `./scripts/cleanup-build-output.ps1`
before any approved `-Apply`. Only registered eligible output is removed.
Distinguish logical bytes from actual changes in free disk space.

For interrupted builds, check the recorded PID, locks, references and exact
paths first. Only after the owner has exited, mark a stranded record failed
with `node scripts/build-output-lifecycle.mjs finish --id <id> --state failed`.
Clear an abandoned lock only after verifying its owner is gone. Never
terminate a process to make cleanup succeed.

Preview `./scripts/migrate-build-state.ps1` for legacy output, optionally
with `-OutputClass artifacts`. Its explicit `-Apply` preserves eligible trees
with before/after hashes under `legacy-build/` or `legacy-artifacts/`.
Preserve the credential namespace in the receipt. Plan acceptance with
`./scripts/start-installed-app-acceptance.ps1 -TupleDirectory <tuple> -AcceptanceRoot <root> -PlanOnly`.
Foreground testing requires separate approval and `-AllowForeground`.

**Next** · [Check the evidence for a version](VALIDATION.md)
