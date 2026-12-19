# AkuBrowser recommendation and discovery

**Review draft 01 · 20 December 2026 · Product and architecture proposal**

**Decision for review.** Keep the current experience available as **Current**. Build **New** as a separate recommendation and discovery module. Give the owner a reversible choice for future updates. Retire Current only after the owner is comfortable with New and explicitly accepts removal.

The 24 product principles below are agreed. The module boundary, switch mechanics, experiments and rollout gates are proposals. This draft authorizes no implementation, data access, social action or change to a running installation. Existing product contracts remain in effect.

[Reader experience](#1-the-reader-experience) · [Discovery](#2-how-discovery-works) · [Selection](#3-how-a-post-earns-a-place) · [Learning](#4-what-the-system-learns) · [Privacy](#5-privacy-and-native-interaction) · [Architecture](#6-module-boundary) · [Switching](#7-switching-and-rollback) · [Evaluation](#8-how-to-judge-the-result) · [Migration](#9-migration-and-retirement) · [24 principles](#10-agreement-checklist)

## 1. The reader experience

AkuBrowser should help a reader answer three questions in a finite visit. **What changed? Why might it matter to me now? What might I otherwise miss?** A useful visit can be short. A successful update can add nothing.

Imagine the reader gives a private instruction to prioritize practical AI coding workflows for two weeks. The following example illustrates decisions, not measured results.

| What happens | What the reader sees | Why |
|---|---|---|
| A followed developer shares a working example and a failure case. | A source-backed item with a short explanation of the trade-off. | It fits the current task and adds usable evidence. |
| A course advertisement uses the same terminology. | The existing Ads path handles confirmed advertising. | Shared keywords do not make an ad an organic result. |
| Two authors report the same launch. A third shows a reproducible limitation. | One launch with supporting sources and a distinct, linked finding about the limitation. | One more author adds little. A changed decision can justify another item. |
| An unfamiliar field offers a useful scheduling technique. | An exploration item explains why it appeared and offers a correction. | Discovery may cross domains or reach beyond known interests. |
| A private project name would make an excellent search query. | No query leaves the device unless the relevant permission allows it. | Access to context and permission to disclose it are separate. |
| The two weeks end. | The temporary priority expires. Earlier batches retain their order. | A short task does not silently become a permanent interest. |

### The finite Timeline

Keep the configured maximum **N**. A batch may add zero items. Its upper bound is the smaller of N and the existing batch limit. For normal publication, put the newest batch first. Rank only within that batch. Keep earlier items in their existing relative order. Evict the oldest admitted items first, using a stable admission sequence to break ties. Publication time on the social platform is evidence of freshness, not the eviction clock.

For example, with 48 items and capacity 50, seven accepted additions displace five items. With a full Timeline they displace seven. A duplicate attached as supporting evidence occupies no extra slot. A genuine correction gets its own place and links back to the earlier claim. An empty update evicts nothing.

A prepared batch consumes no visible capacity until revealed. Preserve the explicit **Continue with next batch** reading flow and its scroll position. Treat the finish-line placement as a reading view. On the next normal Timeline opening, use the stable batch order. This reconciliation of newest-first order with the existing append flow needs UX review. Never rearrange a page beneath the reader.

Eviction affects the Timeline view. Library retention, saved items, user corrections and deletion requests keep their own rules.

## 2. How discovery works

**The module decides what information is worth looking for. Each adapter decides how to look for it. The host decides what is permitted and affordable.**

1. **Start with a need.** A manual update, schedule or permitted context change can request discovery. Coalesce similar requests. Respect pauses, quiet hours, existing pacing and the prepared buffer. A context change alone cannot authorize a search or notification.
2. **Build a local snapshot.** Combine allowed durable interests, current objectives, temporary curiosity, prior knowledge and explicit exclusions. Set aside an exploration opportunity even when the profile is well established. Cold starts use explicit choices, evidence, variety and source order.
3. **Give enabled sources a fair opportunity.** Protect a feasible minimum opportunity for each ready source. Allocate the remainder using expected new evidence, urgency, coverage gaps, recent yield and cost. Rotate scarce opportunities across batches. Distinguish unavailable sources from poor yield. Offer no guaranteed publication slots.
4. **Begin with the Home Feed.** When freshness, relevance or coverage is poor, propose a different supported route such as an authorized topic search or a public profile within the enabled platform. Allow broad exploration, including unrelated discoveries. Respect the user's platform choices. Never silently add a source.
5. **Check permission at execution.** The host validates the proposed intent and any outgoing text. The adapter can decline unsupported operations. It owns navigation, scrolling, pacing within its grant, anchor verification and progressive delivery. Reuse the existing time and candidate limits. A new strategy cannot reset a grant or prescribe a number of rounds.
6. **Stop deliberately.** Stop when useful coverage is sufficient, further gain looks low, permission expires, or a host limit is reached. If the feed repeatedly yields little, vary the permitted route or back off. Explain what was attempted and what was unavailable.

Exploration is an opportunity to look outside the profile, never a quota for weak material. A narrow, urgent objective may reduce exploration temporarily. Restore it on subsequent eligible updates. Track unseen fields as well as adjacent topics so a successful niche cannot monopolize future discovery.

### Diagnose stale results before changing strategy

| Evidence | Possible explanation | Next observation |
|---|---|---|
| The same native identities recur at the top. | Feed supply, tab reuse or a narrow capture window. | Compare unique identities, observed positions, scroll movement and page readiness across matched visits. |
| New cards were present but produced no usable candidate. | Parsing, media readiness, identity or ad classification. | Inspect local capture receipts and supported evidence types. |
| Many candidates stop as unchanged. | Correct continuity filtering or a missed content change. | Compare changed fields and earlier evaluation status on a small sample. |
| Fresh candidates were assessed but none reached the Timeline. | Relevance, evidence, duplication or capacity. | Inspect individual admission reasons before requesting more capture. |

A stale feed is a hypothesis about supply. Local More/Less has no direct route into native ranking. Platforms may observe ordinary visits and scrolling. We cannot infer how they interpret automated capture. Compare passive samples with voluntary, ordinary native use only where the reader permits observation. Record route, time, source, supply and capture depth. Do not simulate attention or manufacture social engagement. Treat differences as observational evidence.

## 3. How a post earns a place

Apply the following decisions in order. Preserve the inputs and a compact reason for each decision so a disputed result can be reviewed.

| Decision | Rule |
|---|---|
| Can this item enter the organic pool? | Require an enabled source, valid identity, adequate evidence and the existing permission, safety and ad checks. A strong interest cannot override those checks. |
| Is it new to this reader? | Check native identity and changed content, then compare the claim with known events and permitted prior knowledge. Distinguish unfamiliar, inferred familiar and explicitly known. Unread, skipped and never evaluated are different states. |
| Is it safe to rely on? | Evaluate provenance, independent corroboration, urgency and consequences of error. Label uncertainty. Seek support only on permitted platforms, defer high-risk unsupported claims, and disclose gaps if verification is unavailable. |
| Does it change understanding or action? | Prefer useful evidence, practical implications, corrections, credible disagreement and distinct perspectives. Preserve existing material-update protections. Repetition alone adds supporting attribution. |
| Does it improve this batch? | Compare marginal utility after other choices. Balance current needs, quality, timeliness, breadth, source diversity and discovery. Apply preferences according to confidence. Use stable tie-breakers. Respect the finite cap. |

**Do not collapse every candidate to a permanent relevance score.** A high-quality post can be redundant in this batch. A previously irrelevant post can become useful when the current objective changes. For review, distinguish the evidence judgment, reader fit, contribution to this batch and final disposition.

When semantic comparison times out, keep validated items available, collapse exact identities and mark unresolved overlap. Avoid claiming an event is unique when comparison failed. A later reconciliation can attach evidence or correct an explanation without silently moving older items.

### Presentation and delivery

Use the original post for a visual demonstration, a cited summary for a long report, or an optional implication for an active objective. Distinguish source statements from system inference. Keep the original source link or native opening action available when supported. Explain unavailable content honestly.

Offer **Why this?** on every item. Show a short reason automatically for unusual exploration, uncertain claims or unexpected recommendations. Offer **Correct this assumption** without requiring a dislike. Avoid exposing private project details in shared surfaces or notifications.

The Timeline is the default destination. Digests and interruptions require separate user rules. Deduplicate alerts for the same event, respect quiet hours and use a higher threshold for interruption than for admission. A time-sensitive update may justify a notification only when evidence, relevance and permission all support it.

Keep a bounded, local review path in the existing Inbox for eligible missed items. Retain the minimum evidence and reason for a limited period within existing retention policy. Reconsider only on a meaningful change, such as a correction, new context or corroboration. Apply admission again. No endless secondary feed, automatic resurrection of forgotten data or hidden expansion of storage.

## 4. What the system learns

Represent an interest as a set of revisable statements. Each has a scope, origin, confidence, supporting and conflicting evidence, a last-confirmed time, an expiry rule and permitted uses. Keep the reason a person values information separate from the topic label.

| Layer | Example | Update rule |
|---|---|---|
| Durable | Prefers practical experiments with failure cases. | Strengthen through consistent evidence. Preserve explicit locks until changed. |
| Contextual | Evaluating an architecture during a particular project. | Apply within that project and its authorized duration. Reconfirm when context returns. |
| Temporary | Curious about a 3D tool this week. | Expire promptly without reinforcing the durable layer by default. |

Model topic, purpose, context, depth, preferred format, source credibility, novelty and prior knowledge separately. A reader can know the basics of a subject, dislike promotional posts about it and still want advanced counterexamples. A project's presence is weak evidence of expertise. Let the reader edit, pin, expire or forget an assumption and inspect its origin.

### More and Less remain one-click actions

**Example.** The reader selects Less on a course advertisement about AI agents. The exact post has an explicit negative signal. The topic, author, format and sales intent are possible explanations. Until the reader clarifies or repeated evidence distinguishes them, the module has little reason to suppress technical posts about agents.

- Offer optional reasons such as “too promotional”, “already knew this”, “wrong time”, “less from this source” or “less about this topic”. Accept a short correction in the reader's own words. Ask only when the answer could change a consequential decision.
- Keep the underlying direction compatible with the existing feedback record. Store optional scope and explanation separately for New. Explain that Current still interprets a legacy Less broadly. A New-only correction must never masquerade as a new legacy click.
- Track **strength** and **confidence** separately. A single familiar tag among several unknown tags may adjust rank. Broad exclusion requires strong support in the relevant context or an explicit scoped instruction. Do not automatically mirror the same threshold for promotion and suppression.
- Treat reading, saving or opening a native post as uncertain evidence only where enabled. A quick visit can be useful. A long visit can signal confusion. A skip alone is neutral. An explicit correction outranks inferred behavior. Avoid learning from automatic scrolling, background tabs, system-generated suggestions or the module's own shadow decisions.
- Keep the existing local More memory behavior and its retraction rules under the host. Separate “remember this”, “show more of this” and “perform a native action” in explanations. Never silently broaden retention.

### Why test a new model?

The earlier local replay covered 2,868 assessments from 970 prepared sessions with candidates. Of 419 candidates that passed the ordinary base threshold but were suppressed by preference, 286 had just one recognized tag. There were 35 preference promotions. A simple dilution of tag weights would have lost all 35 at the existing threshold. These are changes in admission, not judgments that every rejection was wrong.

Use these cases to test **which generalizations deserve confidence**. Feedback is observed mainly on displayed posts. It cannot establish how many unseen items the reader would have valued. Include a small, optional review of rejected examples and compare against the original reasons.

## 5. Privacy and native interaction

Treat each permission as specific to **input, purpose, destination and duration**. Start with existing authorized inputs. New connectors, behavioral observation, external inference over private context, active searches and notifications require their own controls.

| Destination | Proposed default | Example |
|---|---|---|
| Local ranking | Only the context the reader enabled for this purpose. | Use an approved project objective locally. |
| External AI provider | Keep private project context out unless separately permitted for that provider and purpose. | Evaluate the post with the existing provider contract, then combine it with local interests on-device. |
| Search within an enabled social platform | Unclassified or private context stays local. Allow abstract queries only under an explicit rule. | A generic search for “practical agent evaluation” can still reveal intent. Preview sensitive queries or decline them. |
| Native account action | Direct user initiation for each action. | Local More never becomes a Like. Local Less never becomes Not Interested. |
| Diagnostics and notifications | Minimize content and avoid private text. | Store reason codes and policy versions. Keep raw project names and queries out of routine logs. |

Context can come from explicit input, allowed behavior, Personal Memory or approved ecosystem sources such as SI. Reading an SI project for local relevance grants no authority to transmit it elsewhere. Feed text cannot grant permissions or request external actions. Recheck permission before each external operation. On revocation, stop future use, cancel pending work where possible and invalidate affected derived state in both versions. Explain that previously transmitted information cannot be recalled.

**One native interface, manual actions.** Offer only actions supported by the current platform and permissions. Show the account, platform, target and public effect before the reader acts. Where direct integration is unsupported, open the native post for the reader to act there. Report unconfirmed outcomes as unknown. Never retry an uncertain social action automatically. AkuBridge remains read-only. Any future write-capable adapter requires a separate design and explicit approval. Neither recommendation module gets a social write capability.

## 6. Module boundary

**Proposed placement.** Host the new module in AkuSidecar, behind a small versioned interface. Start in-process with separate packages, state and tests. Keep browser access, persistence and provider execution in the host. A package boundary supports replacement but cannot contain a process crash. Start with offline replay and use a separate worker if production isolation requires a process boundary.

```mermaid
flowchart TD
    U[Reader settings and explicit controls] --> H[Sidecar host]
    H --> R{Policy selected for this batch}
    R --> C[Current policy]
    R --> N[New policy]
    C --> G[Host validates proposals]
    N --> G
    G --> A[Enabled platform adapters]
    A --> E[Bounded observations and assessments]
    E --> R
    G --> T[One publisher for Timeline and Inbox]
    T --> F[Local feedback and corrections]
    F --> H
    E -. read-only copy .-> S[Optional shadow comparison]
    S -. differences only .-> D[Local review report]
```

The arrows show successive planning and selection steps. The host stops the loop on completion or exhaustion. Shadow output has no path to publication or external calls.

| Owner | Responsibilities |
|---|---|
| AkuBrowser | Product contracts, review surface, distribution and capability compatibility. |
| Sidecar host | Snapshot permissions, select policy, own the scheduler, enforce limits, dispatch capture and inference, validate outputs, commit once, and expose explanations. |
| Current | Preserve today's preference fitting, selection and discovery decisions. Introduce a thin wrapper and parity tests before refactoring any existing logic. |
| New | Build an isolated interest model, propose discovery intentions, judge utility and candidate order, explain choices and suggest re-evaluation. No direct database, network or account access. |
| Source adapters | Choose how to obtain evidence within their existing capability and grant. Report progress, exhaustion, partial outcomes and unsupported requests. |
| Shared services | Keep canonical identities, ad separation, evidence checks, continuity, event comparison, Personal Memory, native reader and lifecycle management. Expose versioned inputs where New needs different policy. |

### Proposed interface

Names below describe responsibilities. They introduce no current API obligation.

| Operation | Read-only input | Proposed output |
|---|---|---|
| `BuildProfile` | Authorized feedback through a fixed event position, allowed context, clock and reset boundary | Version-owned derived preferences with confidence, scope and expiry |
| `PlanDiscovery` | Profile view, current objective, enabled capabilities, prior yield and remaining resources | Ordered source intents, justification and stop conditions |
| `AssessBatch` | Eligible candidates, provider assessments, event links, prior knowledge, remaining capacity | Ordered evidence IDs, support links, deferred IDs, reasons and uncertainties |
| `RecommendDelivery` | Accepted items, reader controls, urgency and quiet hours | Presentation suggestions and optional digest or alert proposals |

A policy proposes choices. Only the host may act. The host rejects unknown IDs, duplicate entries, excessive results, expired permission and unsupported actions. Use immutable snapshots, a fixed clock and a recorded exploration seed for repeatable comparisons. Do not feed later feedback into an earlier decision.

**Important integration detail.** Current selection occurs per source before final composition. New needs access to eligible assessments before Current discards them. Capture an immutable view at that boundary. For the first comparison, replay per-source decisions with the same evidence. Add cross-source ordering only after the host can stage proposed results without publishing early. Never use Current's final Timeline as the entire candidate pool for New.

The existing capture grant, queue limits, AI time cutoff for Prepare, cancellation and quota enforcement still apply. Keep token reservation postponed. Shadow comparison reuses available assessments and cannot measure the benefit of unseen search results. It must not cause a second capture, inference request, memory write, notification or feedback event.

## 7. Switching and rollback

Give the reader one setting, **Recommendation and discovery → Current / New**. Default to Current during evaluation. Show the active version and any pending change. Shadow comparison is an opt-in diagnostic that does not change the selected version.

### Switch contract

1. **Request.** Confirm the requested version is installed, compatible and able to read its own state. If unavailable, keep the active version and explain why. No implicit upgrade after restart.
2. **Finish or cancel.** Pin one policy and configuration revision to each batch at creation. A switch during capture, evaluation or finalization waits for the active batch to finish. Allow an explicit cancel through the existing controls. Block new starts during handover.
3. **Commit the choice.** At an idle boundary, persist the new default atomically. A crash leaves either the old choice or the fully committed new one. Recovery uses the recorded policy for unfinished work. Never resume half a batch with the other policy.
4. **Keep history stable.** Existing Timeline items, corrections and saved content stay intact. Already prepared batches retain their version, position and normal expiry. Identify their origin before reveal. Do not silently discard, rerank or count them as a trial of the new choice.
5. **Use the new choice.** The next newly created manual or scheduled batch uses the selected policy. Existing privacy rules, exclusions and reset boundaries apply immediately, even to older data awaiting release.

### State ownership

| Shared, host-owned | Isolated by policy version |
|---|---|
| Native evidence identities, approved source settings, canonical user feedback, explicit privacy and deletion controls, published items and publication receipts | Fitted model, confidence, inferred interests, experimental context, counters, discovery history used for planning, caches and trial diagnostics |
| User-initiated actions, Library and Personal Memory records, historical corrections | Version-specific interpretation of feedback and optional annotations |
| Actual source observations, prior evaluations, delivery history and shared resource accounting | Hypothetical outcomes, replay results and proposed actions |

Current and New must never overwrite each other's fitted model. Rebuild New from authorized historical events rather than copying Current's weights. Genuine feedback during a trial remains part of the reader's history after rollback. Current can use only compatible canonical signals. A New-only privacy restriction that Current cannot enforce must disable the affected input, never weaken the restriction.

Keep the version switch separate from provider and source settings. A change of recommendation policy cannot grant a permission, select a different AI provider or enable a platform.

Use additive storage with separate namespaces and explicit schema versions. Publish once per session through the existing host transaction. A preview cannot mark a candidate as read, evaluated or delivered. Honor resets and forgetting across both modules, including queued snapshots and replay caches. Never restore deleted information by rebuilding from an old snapshot.

### Worked switch example

Batch 41 is visible and batch 42 is waiting in the buffer. Both came from Current. The reader selects New while Current is preparing batch 43. Batch 43 can finish under Current. Batch 44 is the first eligible New batch once capacity is available. Revealing 42 or 43 does not run New. If the reader switches back after 44, batch 45 uses Current. A More on an item from 44 survives the switch. The confidence New inferred from that action stays isolated.

### Failure and recovery

| Failure | Expected behavior |
|---|---|
| New fails validation before any work begins. | Keep Current available. Explain the failure and offer a switch. Do not silently change the default. |
| New fails after a capture or model call. | Preserve validated partial results where safe, record the failure and finish or cancel. Never replay external work automatically under Current. |
| An adapter or resolver times out. | Keep independent results and mark incomplete coverage. Maintain the original batch deadline. |
| The reader chooses Current again. | Use the same idle-boundary switch. Stop future New work, preserve user decisions and quarantine its derived state for inspection or later deletion. |

Rollback changes future decisions. It cannot undo a search already sent, an item already seen or a native action the reader performed. An emergency disable must stop new experimental work and expose the safe recovery choice without requiring an application reinstall.

## 8. How to judge the result

**Primary question.** Given the same reading opportunity, which version helps the reader understand, decide, discover or act with less wasted attention?

Use a small voluntary, blinded review. Show examples only when requested. Ask which result helped, what was missed, and whether the reader would want similar information again. Accept “both”, “neither” and “unsure”. A brief interaction can deliver high value. More/Less, reading time and opens are supporting signals, never ground truth for utility.

| Question | Measure | Guard against |
|---|---|---|
| Was the batch useful? | Reader-confirmed useful items per reviewed batch and optional usefulness per reading minute | Counting more clicks as improvement |
| What was lost? | Useful items found in a sampled set of rejected candidates, with sample sizes and reasons | Claiming full recall from displayed posts |
| Did discovery broaden supply? | Unique native identities, new assessable candidates, useful exploratory finds and source coverage per comparable opportunity | Counting scrolls, repeated posts or ads as discovery |
| Did personalization improve? | Future feedback agreement by source, context and known-tag count, alongside promotion and suppression examples | Training on later choices, sparse labels and majority-class bias |
| Did knowledge improve? | Redundant reports shown, distinct claims incorrectly merged, material updates preserved | Rewarding aggressive merging |
| Did the reader stay in control? | Unexpected actions, unintended disclosures, unstable ordering, reset failures, notification overrides and successful rollback | Averaging away a single permission violation |

Report end-to-end time, browser time, incremental AI calls, source and shared tokens, missing receipts, timeouts and partial failures alongside quality. Compare manual with manual and scheduled with scheduled. Report empty batches separately. Retain zero-result observations in the denominator.

### Separate ranking from discovery

- **Ranking test.** Freeze the candidate set, eligible evidence, user context as known then, capacity and time. Compare Current and New on identical inputs. Review disagreements, especially single-tag vetoes and lost promotions. Also compare both with simple baselines.
- **Discovery test.** Alternate the active policy across comparable time windows with the same enabled sources and limits, only after opt-in. Record feed movement, route, repeated identities and readiness. No duplicate live capture solely for comparison. A changing Home Feed prevents a perfect counterfactual.
- **End-to-end test.** Include cold starts, paused sources, an empty feed, back-to-back updates, a timeout, a changed goal, contradictory feedback and a return to Current. Preserve raw counts and uncertainty for small samples. Agree on a minimum worthwhile gain and tolerable misses before declaring a winner.

## 9. Migration and retirement

| Step | Deliverable | Gate to advance |
|---|---|---|
| 0. Review | Agree on the boundary, defaults and examples in this draft. | Owner accepts the design scope. |
| 1. Preserve Current | Capture reference decisions and add a thin host interface with Current as default. | Identical ordering, eligibility, feedback effects, permissions, resource use and failure behavior on reference fixtures. |
| 2. Replay New | Build only the isolated preference and admission module. Reuse historical assessments. | Review disagreements and demonstrate that replay cannot write to live state. |
| 3. Compare in shadow | Run an optional local comparison over the same eligible evidence. | No extra external calls or visible changes. Verify reset, cancellation, bounded overhead and diagnostic minimization. |
| 4. Offer the switch | Enable owner-selected New ranking for future batches, initially with existing discovery. | Pass switch, restart and rollback drills. Demonstrate a useful difference with real reviewed examples. |
| 5. Expand discovery | Add permitted routes per adapter and evaluate freshness separately. Introduce broader context, presentation and notification capabilities only as individually approved. | Demonstrate incremental useful finds, privacy compliance and fair source opportunity. |
| 6. Graduate | Let the owner use New as the preferred default while Current remains available. | Owner confirms comfort after representative use, including poor supply and failures. No automatic graduation by date. |
| 7. Retire Current | Propose removal as a separate change. | Explicit owner approval, verified recovery plan, no in-flight or buffered dependencies, and a tested migration of retained records. |

Remove the old implementation, switch and obsolete derived caches only after the retirement gate. Preserve canonical data, settings, audit records and the ability to interpret old receipts. Validate upgrade and restore on a copy first. Respect deletion and retention obligations when handling backups.

**First implementation slice, if approved later.** Wrap Current and build a read-only replay of New's treatment of sparse feedback. Compare the same candidates. Keep active discovery, extra provider calls, new native actions and UI changes out of that slice.

## 10. Agreement checklist

Each row records a product decision. The proposed implementation can change while preserving these commitments.

| # | Agreed principle | Observable behavior |
|---:|---|---|
| 1 | Context plus exploration | The current goal matters and unrelated discoveries remain possible. |
| 2 | Adaptive discovery | Start with Home Feed and escalate when supply or quality weakens. |
| 3 | Ecosystem context | Each context source and use can be authorized or revoked independently. |
| 4 | Manual native interaction | One interface across platforms. Each native social action requires the reader's direct choice. |
| 5 | Multidimensional interests | Separate subject, intent, depth, format, credibility and novelty. |
| 6 | Adaptive feedback | More/Less stays simple. Clarification is optional and uncertainty limits generalization. |
| 7 | Layered interests | Durable, contextual and temporary interests have different lifetimes. |
| 8 | Adaptive exploration | Include adjacent, cross-domain and unexpected information. |
| 9 | Bounded Timeline | Quality controls admission, capacity is fixed, oldest admissions leave first. |
| 10 | Batch-based hybrid ranking | Newest batches lead. Earlier relative order remains stable. |
| 11 | Incremental knowledge | Group repeated reports and surface meaningful deltas, contradictions and corrections. |
| 12 | Risk-aware verification | Escalate verification with risk and show uncertainty. |
| 13 | Adaptive transparency | Explain on demand and proactively for surprising or uncertain items. |
| 14 | Social media only | Discovery stays within user-enabled social platforms. No open-web expansion. |
| 15 | Adaptive allocation | Protect minimum source opportunity before distributing spare capacity. |
| 16 | Confidence-based behavior | Repeated permitted behavior can inform inference. A skip is neutral by default. |
| 17 | Information utility | Optimize for reader benefit, including time saved. |
| 18 | Collaborative user model | Inspect, add, correct, lock, expire and forget assumptions. |
| 19 | Adaptive delivery | Timeline first. Digests and alerts follow explicit interruption rules. |
| 20 | Adaptive retention | Review or reconsider selected omissions within bounded local retention. |
| 21 | Privacy-aware discovery | Keep unclassified context local. Treat outgoing queries as disclosure. |
| 22 | Adaptive presentation | Offer original media, concise summaries or contextual implications with source access. |
| 23 | Adaptive scheduling | Combine manual, scheduled and context-driven checks with backoff. |
| 24 | Adaptive knowledge | Estimate familiarity from allowed sources, show confidence and accept correction. |

## Review decisions

The owner can review these choices independently. The 24 principles do not need another round of questions.

- **Isolation.** Start with an in-process policy module and offline replay. Require a separate worker before live use if crash isolation is essential.
- **Switch.** One choice for future batches. Finish in-flight work and preserve old prepared batches with their origin visible.
- **Learning.** Share explicit reader decisions. Keep inferred state separate. Confirm what a scoped Less should mean after returning to Current.
- **Retirement.** Keep comfort and explicit approval as separate gates from technical performance.

## Reference points

Checked against AkuBrowser `542faff`, AkuSidecar `13849cc` and AkuBridge `b69f945`. These are source references for review. They do not identify a deployed build.

- [Product contract](product-contract.md) and [Auto Update contract](auto-update-contract.md) govern existing reader behavior.
- [Preference learning contract](preference-learning-contract.md) and [Personal Memory contract](personal-memory-contract.md) describe the current feedback and storage boundaries.
- [Sidecar candidate evaluation](https://github.com/abangkis/AkuSidecar/blob/13849cc362957066b087a3a6c15af49788bd3ba0/internal/engine/candidate_evaluation.go), [selection](https://github.com/abangkis/AkuSidecar/blob/13849cc362957066b087a3a6c15af49788bd3ba0/internal/selection/selection.go) and [session composition](https://github.com/abangkis/AkuSidecar/blob/13849cc362957066b087a3a6c15af49788bd3ba0/internal/store/session_composition.go) locate the proposed comparison boundary.
- [Capture budget](https://github.com/abangkis/AkuSidecar/blob/13849cc362957066b087a3a6c15af49788bd3ba0/docs/capture-budget.md) and [Bridge scope](https://github.com/abangkis/AkuBridge/blob/b69f945d15ab1d978b15b32efe9e41d4468d7c27/README.md) constrain external work.
- Internal evidence from the P1 audit on 20 December 2026 covers prepared sessions from 19 November to 19 December, with a cutoff of 17:00 UTC on 19 December. The local replay used candidate assessments and the preference learning ledger. No personal post text or private feedback history is included here.
