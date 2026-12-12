# Windows clean-machine Step 3B

[13 December 2026 verification and outstanding checks](../acceptance/windows-distribution-2026-12-13.md)

## Windows installation and upgrade evidence

Use the [Windows installation guide](windows-installation.md) in an isolated
Windows x64 environment without a preinstalled extension or companion. Keep
the development profile and real user database out of the test. Earlier
[RC9](../acceptance/windows-installed-app-rc9-2026-09-23.md) and
[RC8](../acceptance/windows-installed-app-rc8-2026-09-23.md) results apply only
to their respective builds.
Run the installed-app checks below against the frozen tuple of the candidate
being evaluated. Read the
database schema and accepted input versions from that tuple's generated
manifest; the source manifest is only a build input. Record a fresh install
and an upgrade from a preserved-data fixture separately. For the capture split,
use the [graduation matrix](windows-capture-split-graduation.md) to record the
remaining split-default evidence. Attach the observed
process tree, reader activation, background batches, recovery, shutdown,
rollback, and any covering-window samples to the acceptance receipt. An
unchecked item remains unverified.

- [ ] Record the installer and checksum, generated tuple manifest, exact source
      commits, signing state, and pinned Chromium identity.
- [ ] Install under a clean Windows account and verify launcher, Sidecar,
      Bridge, reader broker, and UI start without system Chrome or Developer Mode.
- [ ] Complete onboarding and source readiness for X, LinkedIn, Facebook, and
      opt-in Instagram; exercise denial, retry, and revocation.
- [ ] Verify the frozen schema startup on fresh data, then upgrade a separate
      preserved-data fixture through every accepted migration without data loss.
- [ ] Exercise explicit native reader activation, background capture, startup
      recovery, shutdown, and ordinary-path rollback using the split matrix.
- [ ] Verify repair, update/rollback, ordinary uninstall with preserved data,
      and explicit full reset against the candidate installer.
- [ ] Attach screenshots/logs, process and database readbacks, hashes, and a
      pass/fail decision. Missing evidence leaves this lane unverified.

### Evidence to collect separately for each run

| Run | Required observations |
| --- | --- |
| Fresh install | Exact installer and SHA-256, OS, empty profile, one Sidecar, reader-only registration, onboarding and provider readiness. |
| Feed and article | Grant a test source, run Update, verify capture and Timeline output, open an article, then verify reader focus and return. |
| Upgrade | Record both versions and hashes. Start with a disposable older database and known item. Confirm item, settings and access survive, then repeat Update and opening an article. |
| Recovery | Reject a second launch, exit normally, relaunch, and verify a single Sidecar and preserved data. Record rollback separately if supported. |
| Acceptance | Record tester, date, pass or failure for each step, missing checks and explicit user acceptance separately. Keep credentials and personal content out of evidence. |

[Earlier checklists and receipts](historical-windows-clean-machine-3b.md) are historical evidence only.
