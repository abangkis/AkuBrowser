# Windows clean-machine acceptance

[AkuBrowser](../README.md) / [Validation](../VALIDATION.md) / Windows Step 3B

Use this checklist to decide what a specific installer demonstrated. The
[December verification](../acceptance/windows-distribution-2026-12-13.md),
[RC8](../acceptance/windows-installed-app-rc8-2026-09-23.md) and
[RC9](../acceptance/windows-installed-app-rc9-2026-09-23.md) are separate
receipts. No result carries over to a new build.

## Freeze the inputs

Obtain explicit owner confirmation before installation, same-version upgrade,
repair, uninstall, reset or live post-install checks. Building or publishing
a candidate grants none of these actions. Use an isolated Windows x64 account
or VM, disposable test data and approved test sources. Keep real profiles,
credentials and the development service out of the test.

Record the OS, tester, date, three full source commits, tag, installer and
matching SHA-256, signing state, security prompts, generated version manifest,
pinned Chromium, Bridge ID and build, Sidecar and accepted database schemas.
Use the installed manifest for the run. Keep the original package and a
restorable test fixture for each case.

## Test separate journeys

| Run | Evidence needed to pass |
| --- | --- |
| Fresh install | Follow the [Windows guide](windows-installation.md) without system Chrome, Developer Mode, a companion or a preinstalled extension. Verify one launcher-owned Sidecar, app shortcut, reader-only registration, expected heartbeat, empty database and usable UI. |
| First use | Exercise denial, retry, sign-in readiness and revocation separately for X, LinkedIn, Facebook and Instagram. Check provider readiness, a key-based flow where offered, idle provider change and calibration. Record the scope actually exercised. |
| Feed and article | Run a check and trace a post through capture to Timeline. Open an article, verify reader foreground and return, then repeat a background check. |
| Upgrade | Preserve an older fixture with a known post, settings and access. Record both packages and hashes. Test each accepted input schema separately, including a same-version replacement when relevant. Verify backup, applied migration, actual active manifest, Bridge build and preserved state. Repeat the feed and article check. |
| Recovery | Check incompatible data exits without mutation, a second launch cannot start another owner, a normal restart retains data and a failed startup reports a useful recovery step. |
| Maintenance | Verify repair, ordinary uninstall with preserved data and backup-first full reset on independent fixtures. Record any supported update and rollback separately. An unsupported rollback remains a limitation. |

## Check a split Windows build

- [ ] Verify separate capture and UI root processes, executable and profile
      paths, Job Object ownership, reader-only UI extension and broker readiness.
      Record UI ready acknowledgement and the outcome of any single startup
      reload. A manual refresh cannot count as automatic recovery.
- [ ] Observe at least five ordinary four-source batches while another app is
      in use. Record duration, yield, source outcomes, focus writes, foreground
      changes, covering windows, containment readback and any uncertain samples.
- [ ] Test cold, reused and minimized readers, a foreground change during
      activation and a subsequent background batch. Only the requested reader
      should come forward. Preserve cancellations and failed readbacks.
- [ ] Separately close the UI, close the capture root and stop Sidecar normally.
      Account for both browser trees, reader helper, listener and service exit.
- [ ] After normal shutdown, test the [single-process fallback](../DEVELOPMENT.md#windows-lifecycle)
      with the same data and profiles. This checks the launch path only.

See the [original split matrix](https://github.com/abangkis/AkuBrowser/blob/23a31f4c384993d0c4f48dcb9df99bf175fa0071/docs/windows-capture-split-graduation.md)
for the exact measurements and earlier samples.

## Write a new receipt

Record pass, failure or unverified **per case**, including deviations,
sanitized observations, screenshot references, process and database readbacks
and artifact hashes. Keep raw logs and private state outside Git. Record the
owner's acceptance separately. Never amend an earlier build's receipt or
infer a clean-machine pass from an existing account.
