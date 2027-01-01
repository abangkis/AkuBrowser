# AkuBrowser cleanup and modularization plan

**First milestone** — Finish A and B before resuming the Windows blinking investigation. The team should be able to explain who owns a capture, who may release its resources, and what survives failure or restart. The reader must be able to keep working while an update runs.

**Scope** — Keep one application, one local SQLite database and the existing three repositories. Separate responsibilities where a change today crosses several owners. A new module registry, dynamic plugin loader, database split and whole-app rewrite are outside this plan.

Use this guide to plan the work. The AkuBrowser roadmap in System Intelligence (SI) holds status and evidence. Estimates assume one developer familiar with the system, assisted by AI, and include focused regression checks. They exclude building a new renderer, profile migration, release work and time waiting for live verification.

| Order | Result to review | Estimate |
| --- | --- | ---: |
| [A](#a-inventory-and-baseline) | A decision for each candidate and a reproducible behavioral baseline | 2–3 days |
| [B](#b-capture-ownership-and-cleanup) | One capture ownership contract across the current execution paths | 3–5 days |
| **Checkpoint** | **Review A and B together before returning to blinking** | **5–8 days cumulative** |
| [C](#c-isolate-bridge-responsibilities-and-experiments) | Smaller Bridge entry points and isolated trials | 4–6 days |
| [D](#d-separate-collection-and-reading) | A stable handoff from Collection to Reading | 2–3 days |
| [E](#e-integration-and-rollback) | Cross-repository verification and a recovery procedure | 2–3 days |
| **Total** | **A through E** | **13–20 days** |

## Where the workflows meet

Apply two practices from Consul System Harness. Give each workflow a clear start and finish, and test the contracts between owners. Keep shared services such as authentication, media and reasoning in place unless a specific dependency prevents testing a workflow on its own.

| Owner | Responsibility | Handoff |
| --- | --- | --- |
| Collection in AkuSidecar | Admit a manual or scheduled update, acquire evidence, evaluate posts, compose the Timeline and publish a batch. | Publish the prepared batch and its status once. A failed attempt leaves previously readable content intact. |
| Reading in AkuSidecar | Reveal a batch, render Timeline, Brief and Context, and handle Saved, Library, playback and feedback. | Read committed state. Request a fresh check, media recovery or a native reader through an explicit operation. |
| Browser runtime and collectors | Manage session ownership, permissions, execution, cancellation, recovery and cleanup. | Return observations or a classified failure. Keep reader-owned tabs outside automatic cleanup. |
| Source adapters in AkuBridge | Interpret each source's DOM, identity, readiness and media evidence. | Supply evidence under the issued grant. Sidecar decides what to publish. |
| Product integration in AkuBrowser | Own the [Bridge contract](../contracts/bridge-contract-v2.md), source identity and package checks. | Keep source compatibility and installed release verification separate. |

A reader opening a post during Auto Update is the reference case. The reader may use the authenticated session without transferring ownership of the reader window to the collector. A retry must preserve that boundary.

## A. Inventory and baseline

**Question** — Which paths serve current users, which preserve history, and which experiments can be isolated or retired?

Trace one scheduled update and one reader action from admission through completion. Include media recapture, a denied permission, cancellation, restart and a cleanup failure. For each candidate record its caller, build or runtime condition, persisted data, current consumer, test coverage and proposed action. Use **keep**, **isolate**, **retire** or **investigate**. An unknown consumer blocks removal of that item only.

The following are starting points from the 1 January 2027 review. Recheck them against the selected checkout before making changes.

| Candidate | What to verify before deciding |
| --- | --- |
| Historical Headless records | Preserve how existing settings and stored collector identifiers are interpreted. Check old session recovery separately from new work and injected test collectors. |
| LinkedIn feed replacement | The [source catalog][catalog] disables replacement. Preserve the independent, active move-once recovery and its cleanup when assessing the disabled branch. |
| Instagram rendering pilot | Verify the [development-only grant][ig-pilot] and its callers. Separate the trial from routine collection without weakening permission checks. |
| Native pilots and fixtures | Compare the [installed build](../scripts/build-windows-installed-app.ps1), the development build and the [worker payload](../scripts/stage-capture-worker.ps1). Check the `auth_session_dev` and `auth_session_fixture` tags before classifying a path as unused. |
| Capture budget shadow | Trace its post-completion write and [offline consumer][shadow]. Decide whether to keep the diagnostic, isolate it or retire both ends together. |

**Exit evidence** — Record the inventory and a repeatable baseline for X, Facebook, Instagram and LinkedIn. For each supported source and collector, record the revisions, local fixture, expected and observed results, and any pre-existing failures. Compare post identity, text, permalink, media ownership, freshness, batch state and window ownership. Label unsupported and untested cases separately.

## B. Capture ownership and cleanup

**Question** — Can the team determine the owner and permitted actions from one run without inferring them from a mode label?

Build on the existing [collector interface][coordinator] and [source policy][policy]. Sidecar chooses and persists the collector for new work. Preserve that choice across rounds and restarts. Keep the asynchronous Bridge dispatch and worker execution paths distinct. Share the rules they must obey through contract examples that Go, the UI and the extension can all check.

| Boundary | Expected behavior |
| --- | --- |
| Admission | Separate the browser profile owner from the command consumer. Check current source access and supported actions before dispatch. A saved route never restores revoked access. |
| Dispatch and retry | Give each command one consumer. Cover Bridge, hidden Quiet, explicitly admitted native work, mixed sessions and historical records. Detect a stale generation or a conflicting route before acting. |
| Reader and recapture | Keep a user-opened or adopted tab intact. Confirm the media job's own identity and admission before dispatch. A recovery attempt cannot borrow an unrelated tab. |
| Completion and failure | Release only resources proven to belong to the operation. Repeating cleanup is safe. Preserve pending cleanup when ownership or closure is uncertain. |

**Exit evidence** — Compare [stored routing][dispatch], [HTTP dispatch][split], [UI cleanup][ui-cleanup] and [Bridge cleanup][bridge-cleanup] against the same cases. Extend the [existing parity test][parity] to cover Facebook and mixed owners. Check both missing and unknown collector identifiers. Reject a new command carrying an unsupported identifier. Keep the conservative cleanup check for historical runs whose ownership is unclear. Replay the A baseline and explain any differences.

### Decision before resuming blinking work

Review A and B together in SI. Check that the inventory covers the live paths, that all consumers agree on ownership and that the baseline still holds. If a retry can dispatch twice, cleanup can touch a reader tab or previously readable data becomes inaccessible, stop at B and resolve the regression. Record any remaining uncertainty. C through E can wait for the rendering decision.

After A and B pass, revisit Chrome Hidden Target and Chromium Embedded Framework (CEF) in the separate blinking investigation. The choice of backend remains open. Stable keyboard focus, a minimized window and a cleanup receipt cannot prove that no frame was visible. Keep checks for visible frames and taskbar flashes in that investigation.

## C. Isolate Bridge responsibilities and experiments

Extract one behavior at a time from [the service worker][worker] and [the content script][content]. Keep Chrome event registration and message handling at the entry points. Move dispatch, surface management, extraction and source-specific recovery behind focused functions. Keep each source's identity and media rules with its adapter.

**Exit evidence** — Demonstrate matching observations and cleanup on the A fixtures. Check that an ordinary build cannot activate development trials. For a removal, record the last caller, any retained data reader and the regression case that protects the surviving path.

## D. Separate Collection and Reading

Use the [prepared batch][timeline] as the boundary. Keep scheduling and acquisition independent of page rendering. Keep presentation order, scroll position and player state with Reading. Route a reader's recapture request through Collection with its own ownership checks.

**Exit evidence** — Reveal one prepared batch during refill. Recover a failed render by reading the committed result without a second reveal or capture. Confirm that a failed update leaves existing cards usable and that background status changes preserve reader state.

## E. Integration and rollback

Check the three repositories together using [source compatibility checks](../DEVELOPMENT.md#check-a-source-change) and the [validation guide](../VALIDATION.md#repeat-the-document-checks). Verify previous records, the shared schemas, Bridge identity, restart recovery and the A fixture results. Keep development and installed-package findings separate.

**Exit evidence** — Record the exact versions, checks run, gaps, accepted differences and rollback result. For each independent change, identify the previous compatible component set. Rehearse restoring it on disposable data and confirm that retained batches and pending cleanup remain readable. Stop a rollout on lost ownership, duplicate dispatch or reveal, or changed source identity. Keep live profiles and stored sessions intact.

## Evidence and scope

For each review, record the affected owner, revisions, observed result, remaining risk and next decision in the relevant SI subtrack. Distinguish source review, fixture verification, live observation and deployment. Review the parent outcome separately after E.

Cross-repository links point to the reviewed source snapshot. AkuBrowser was at `9350a336`, AkuSidecar at `f0caa4bc` and AkuBridge at `014ddaa8`. The work described here does not authorize live account access, runtime activation, profile changes or release.

[catalog]: https://github.com/abangkis/AkuBridge/blob/014ddaa8fcec785a2bd8bc846844485d74484038/source-catalog.js#L45
[ig-pilot]: https://github.com/abangkis/AkuBridge/blob/014ddaa8fcec785a2bd8bc846844485d74484038/diagnostics/instagram-render-pilot.js#L6
[shadow]: https://github.com/abangkis/AkuSidecar/blob/f0caa4bcdf5ea8d84fcbfb6522963ee0b48a6307/cmd/capture-shadow/main.go#L61
[coordinator]: https://github.com/abangkis/AkuSidecar/blob/f0caa4bcdf5ea8d84fcbfb6522963ee0b48a6307/internal/collection/coordinator.go#L43
[policy]: https://github.com/abangkis/AkuSidecar/blob/f0caa4bcdf5ea8d84fcbfb6522963ee0b48a6307/internal/collection/source_policy.go#L53
[dispatch]: https://github.com/abangkis/AkuSidecar/blob/f0caa4bcdf5ea8d84fcbfb6522963ee0b48a6307/internal/store/capture_dispatch.go#L285
[split]: https://github.com/abangkis/AkuSidecar/blob/f0caa4bcdf5ea8d84fcbfb6522963ee0b48a6307/internal/httpapi/split_capture.go#L1145
[ui-cleanup]: https://github.com/abangkis/AkuSidecar/blob/f0caa4bcdf5ea8d84fcbfb6522963ee0b48a6307/internal/httpapi/web/capture-surface-release-barrier.js#L35
[bridge-cleanup]: https://github.com/abangkis/AkuBridge/blob/014ddaa8fcec785a2bd8bc846844485d74484038/capture-surface-lifecycle-policy.js#L11
[parity]: https://github.com/abangkis/AkuSidecar/blob/f0caa4bcdf5ea8d84fcbfb6522963ee0b48a6307/test/capture-surface-release-barrier.test.mjs#L87
[worker]: https://github.com/abangkis/AkuBridge/blob/014ddaa8fcec785a2bd8bc846844485d74484038/service-worker.js#L1257
[content]: https://github.com/abangkis/AkuBridge/blob/014ddaa8fcec785a2bd8bc846844485d74484038/content-script.js#L602
[timeline]: https://github.com/abangkis/AkuSidecar/blob/f0caa4bcdf5ea8d84fcbfb6522963ee0b48a6307/docs/TIMELINE.md#L9
