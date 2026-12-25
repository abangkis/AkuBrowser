# AkuBrowser

[Install or update AkuBrowser on Windows](docs/windows-installation.md) · [Privacy](PRIVACY.md) · [Release checklist](docs/stable-release-checklist.md)

The Windows x64 installer includes the launcher, Sidecar, Chromium, internal
AkuBridge extension and reader broker. Choose the installer and matching
SHA-256 checksum from the same release. Each release has its own acceptance
record. A development build does not establish installer readiness.

AkuBrowser turns bounded samples from the user's chosen social feeds into one finite, source-backed Timeline. The current source registry supports four adapters: X, LinkedIn, Facebook, and opt-in Instagram. It is designed for people who want to keep up without surrendering their attention to another infinite feed.

Its cross-author semantic Event Engine treats the underlying eventâ€”not the number of posts about itâ€”as the unit of attention. When different authors or sources report the same specific occurrence, AkuBrowser can collapse the repetition while preserving the reports for inspection and correction. The user reads the change once instead of paying the same attention cost again for every account that repeated it.

Its AI Signals layer adds a separate, explicitly uncertain view of AI origin.
A local deterministic pass can annotate retained text immediately, while an
asynchronous Codex pass may confirm, dispute, or correct that preliminary
assessment. These signals never affect relevance selection or ranking. Drawer
is the preview default; users may instead keep strong signals inline or, after
an exact typed warning, hide only direct or Deep-confirmed results. Direct user
correction has the highest presentation authority.

X media can also finish passively after the usable Timeline is already on
screen. AkuBridge v60 keeps only short-lived, allowlisted post-media evidence
from the rendered page or X's already-requested timeline/detail responses and
may attach it to the matching retained item without making a provider request
or opening or focusing a tab. Raw responses and post text never leave the page
world or persist. Explicit quiet/foreground Recapture remains the fallback when
that evidence never appears.

The personalization rule is equally direct: explicit user feedback has more authority than opaque engagement inferred by a social network. Once the local profile has enough repeated evidence, More and Not interested may promote, replace, demote, or suppress ordinary candidates. Evidence quality, material updates, contradictions, and one bounded discovery lane remain protected.

## Distribution and workspace boundary

AkuBrowser is the distribution authority as well as the product-contract and
integration repository. It owns release manifests, installed-app installer
assembly, checksums, launchers, and acceptance guidance, while keeping
application runtime code in its component repositories. AkuBrowser has no Node
package or application runtime of its own.

## Development and Windows builds

Run the workspace check from this repository:

```powershell
.\scripts\check.ps1
```

The check scans all three repositories for retired distribution dependencies,
then verifies the release identity, schemas, Sidecar Go tests and Bridge npm
checks. The integration scripts run only during development and packaging.
Each component runs independently of its sibling checkouts.

For normal local operation, build AkuSidecar and let AkuSupervisor own its lifecycle:

```powershell
cd ..\AkuSidecar
.\scripts\restart-dev.ps1
```

For development only, open the dedicated capture profile and load the
workspace AkuBridge folder once. Use the development instructions in
[AkuSidecar](https://github.com/abangkis/AkuSidecar/blob/main/README.md) for origin and connection recovery.
Keep the development service and installed app on separate machines or run
only one at a time. Both use loopback port 11122.

Check the source candidate from this repository with
`node scripts/check-runtime-identity.mjs .. --source-candidate` and
`node scripts/check-distribution-boundary.mjs`. The default release check
uses the release manifest and can fail while source and release pins differ.

Build and validate the Windows installed-app release from this repository:

```powershell
.\scripts\build-windows-installed-app.ps1 -OutputRoot .\artifacts
.\scripts\test-windows-installed-app-builder.ps1 `
  -ArtifactDirectory .\artifacts\AkuBrowser-<version>-windows-x64-installed-app
.\scripts\build-windows-installed-app-installer.ps1 `
  -TupleDirectory .\artifacts\AkuBrowser-<version>-windows-x64-installed-app `
  -NsisPath "C:\Program Files (x86)\NSIS\makensis.exe"
.\scripts\test-windows-installed-app-installer.ps1 `
  -TupleDirectory .\artifacts\AkuBrowser-<version>-windows-x64-installed-app `
  -InstallerPath .\artifacts\installed-app-installer\AkuBrowserSetup-0.9.0-windows-x64.exe
```

These commands produce the intentionally unsigned release artifact and matching
checksum. Automated checks validate the tuple, hashes, launcher, and PE
structure; the broader clean-machine matrix remains documented in the [stable
release checklist](docs/stable-release-checklist.md).

Development, portable preview and installed-app builds use Browser collection.
They include the Quiet worker and pinned Node runtime under `capture-worker`
for Quiet capture and screenshots. The legacy Headless collector has been
removed. Use matching AkuSidecar and AkuBrowser sources.

For local verification, `-SourceCandidate` selects the source identity in
`contracts/source-candidate-identity.json`. It keeps the published release
manifest unchanged. The installed-app scripts still accept `-QuietVerification`
as an alias. These outputs are for testing only.

```powershell
./scripts/build-windows-installed-app.ps1 -SourceCandidate
./scripts/test-windows-installed-app-builder.ps1 -SourceCandidate `
  -ArtifactDirectory ./build/AkuBrowser-0.9.0-windows-x64-installed-app-quiet-verification
./scripts/build-windows-preview.ps1 -SourceCandidate
./scripts/test-windows-preview.ps1 -SourceCandidate
```

The package includes the pinned Node runtime, Quiet worker, and Bridge assets. The verifier checks their hashes and initializes the packaged worker. The legacy Headless launcher is excluded. Use a disposable profile for interactive testing on port 11122.

## OpenAI Build Week

AkuBrowser began as an early bounded X/LinkedIn prototype and was materially
extended during OpenAI Build Week. Working with Codex, the project rewrote
AkuSidecar from Node.js to Go, moved runtime reasoning to Codex App Server,
activated preference filtering, added cross-source semantic event resolution
and AI Signals, expanded capture to Facebook, strengthened recovery, and built
verifiable portable previews for Windows x64 and macOS on Intel and Apple
silicon.

Codex accelerated architecture, implementation, live debugging, tests,
documentation, and release preparation. In the running product, GPT-5.6 powers
schema-bound Acquisition Planning, Candidate Evaluation, Semantic Event
Resolution, and AI Deep Detection. AkuSidecarâ€”not the modelâ€”remains responsible
for permissions, budgets, validation, preference authority, SQLite state, and
final composition.

The submission evidence, the distinction between earlier work and dated
submission-period extensions, and the release/judge workflow are in
[`BUILD_WEEK.md`](BUILD_WEEK.md). The copy-ready project story is in
[`docs/openai-build-week-submission.md`](docs/openai-build-week-submission.md).

## Canonical documentation

- [Installed-app distribution target](docs/installed-app-distribution-contract.md)
- [Windows installation, updates and troubleshooting](docs/windows-installation.md)
- [AkuBrowserLauncher Windows vertical slice](launcher/README.md)
- [Product contract](docs/product-contract.md)
- [Runtime contract](docs/runtime-contract.md)
- [LLM invocation and token cost reference](docs/llm-invocation-and-token-cost.md)
- [AI Feedback Engine contract](docs/ai-feedback-contract.md)
- [Personal Memory and Library contract](docs/personal-memory-contract.md)
- [Personal Memory product roadmap](docs/personal-memory-roadmap.md)
- [Living Topics Thin Slice contract](docs/living-topics-thin-slice-contract.md)
- [Living Topics Full Stage 1 contract](docs/living-topics-full-stage-1-contract.md)
- [Living Topics discovery and creation design](docs/living-topics-discovery-design.md)
- [Build output retention and acceptance state](docs/build-output-lifecycle.md)
- [Stable release checklist](docs/stable-release-checklist.md)
- [Windows clean-machine Step 3B](docs/windows-clean-machine-3b.md)
- [Build Week evidence and judge checklist](BUILD_WEEK.md)
- [OpenAI Build Week final project story](docs/openai-build-week-submission.md)
- [Bridge Contract v2](contracts/bridge-contract-v2.md)
- [Active machine-readable schemas](contracts/README.md)

Published release records and archived design decisions retain their original versions. See [distribution history](docs/distribution-history.md).
