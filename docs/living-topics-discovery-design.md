# Living Topics discovery and creation

**AkuBrowser · 25 December 2026 · Approved concept, proposed implementation**

A reader can answer a question about posts they encountered and leave without creating a topic. **Follow** is the point where they choose ongoing monitoring. A useful one-off answer counts as success.

[Investigate](#a-investigate) · [Discover](#b-discover) · [Understand](#c-understand) · [Refine](#d-refine) · [Follow](#e-follow) · [Acceptance](#acceptance-and-rollout)

![A question leads to discovery and analysis. Refinement returns to the findings. Follow starts monitoring.](living-topics-discovery/flow.png)

## One investigation, five capabilities

The five views below separate decisions for design review. The shipped interaction should feel like a single investigation. After **Investigate**, retrieval and analysis start automatically within the reader's existing permissions. Show sources as they arrive and put the answer first when ready. The reader can inspect evidence, ask a follow-up, go straight to Follow, or leave. The progress strip and intermediate navigation buttons in the illustrations are optional review aids.

**Study case.** A reader notices several posts about startup funding and wonders which programs they can apply for. The P2 development query `startup funding` returned 12 local matches on 25 December 2026, five Timeline posts and seven unselected candidates. Those are search matches, not verified funding offers. The mockups illustrate a possible interaction. Avatars, attribution, claims, program status and future notifications are examples. No eligibility conclusion follows from this sample.

| Reader's question | What changes | What persists |
| --- | --- | --- |
| What did I just see? | A post selection or a question starts a session. | No topic |
| What else do I already have? | Sources and matching historical items appear. | No new retention |
| What can I conclude? | A short answer links each material claim to its supporting post. | Session only |
| What if I need an equity-free option? | The reader changes the scope and sees the difference. | Session only |
| Is this worth monitoring? | The reader confirms an existing or new destination and reviews the effects. | Confirmed topic changes only |

## A. Investigate

![A reader selects two posts and asks which funding programs they could apply for.](living-topics-discovery/investigate.png)

**A1 · Start in context.** Offer **Investigate** on an organic Timeline post and allow additional selections. Preserve the reading position. Living Topics also accepts a standalone question. One valid post or a non-empty question is enough. With posts alone, propose an editable question based on their shared subject. Keep the existing **Add to topic** shortcut for readers who already know the destination.

**A2 · Keep exploration temporary.** A session holds selected references, the question, allowed sources, refinements and a result revision in page memory. Explain which sources and AI provider may be used before analysis. Reuse configured permissions and let the reader narrow them. Do not send evidence to an unapproved provider. Without AI access, keep local search and source inspection available.

Returning to Timeline within the page may preserve the draft. **End without saving**, reload or page close discards it and cancels outstanding work. Late responses cannot revive a closed session. Do not log prompts, post bodies or search strings in new diagnostics. Existing source records and independently saved items retain their own lifetimes.

## B. Discover

![Local evidence grouped by its source, including previously unselected candidates.](living-topics-discovery/discover.png)

**B1 · Retrieve allowed history.** Reuse P1 selection and P2 lookup. Translate the question into visible, editable search terms such as `startup funding`, `equity free` and `founder grants`. Use a bounded set of searches, merge their results and enforce the existing per-source ceiling across the session result, initially 12 per source per revision. Keep selected posts visible and count each identity once. Library is a view of explicitly kept Memory items. A matching item may have several source labels.

**B2 · Explain the matches.** Group by opportunity where evidence supports it. Distinguish an invitation to apply, a roundup, an announcement of a completed funding round and unrelated content. Show why each result matched, when it was observed and how to inspect it. A repost is not independent corroboration. Preserve conflicting dates and independent reports. Treat an unavailable source as incomplete coverage, and offer retry or changed terms for an empty result.

Only available local material participates. Respect Forget, expiry, source restrictions and ad exclusion. Retrieve historical unselected candidates only while eligible for review. No new capture, external crawling, network verification, feedback to social platforms or pre-selection evaluation occurs. **P3 stays postponed.**

## C. Understand

![A short funding brief links claims to evidence and flags unresolved questions.](living-topics-discovery/understand.png)

**C1 · Answer with evidence.** Lead with the practical answer. For example, “Two posts are worth checking. The available text does not establish whether either accepts Indonesia-based founders.” Each program has one entry with its reported offer, geography, equity terms, deadline, application route and source links where available. Mark a missing value as unknown. Never infer that applications remain open from the capture date.

**C2 · Expose gaps.** Distinguish a source's claim from an inference. If dates conflict, show both with their sources. If only funding news is available, say that no actionable offer was established. Provide **View post** and **All matches**. If analysis fails, keep the evidence list available and allow an explicit retry. If a supporting item expires or is forgotten, withdraw affected claims until recomputed.

## D. Refine

![A conversation prioritizes equity-free programs while retaining uncertain leads for inspection.](living-topics-discovery/refine.png)

**D1 · Accept a correction.** Offer optional prompts such as **Based in Indonesia**, **No equity** and **Applications open**, alongside free text. One example is “Prioritize equity-free programs for Indonesian founders. Keep uncertain deadlines visible.” Distinguish a preference from a hard exclusion. If the difference affects the answer, ask one focused question. Keep detailed criteria behind **Advanced criteria**.

**D2 · Show the effect.** Explain what moved and why. A reported grant might move up while an offer with unclear equity terms moves to **Needs checking**. An unknown deadline stays visible under this request. Do not silently turn an unknown into a match. Support undo. Reuse the current evidence when only ranking changes. Search again when the scope expands, then refresh the answer. Only the latest revision can update results. Preserve text, focus, cursor position and scroll while work completes.

## E. Follow

![A confirmation view summarizes topic scope, starting evidence and future updates.](living-topics-discovery/follow.png)

**E1 · Review the commitment.** Propose a title, plain-language purpose, included and excluded cases, selected evidence, monitoring source and notification choice. Distinguish the posts used for analysis from those retained as starting evidence. Show the actual count, the 30-member limit and any unavailable items. The reader may change the selection or leave without saving.

The illustration shows a new topic. In the study case **Startup Funding Opportunities already exists**. Offer **Update existing topic** with a before-and-after comparison, **Create separate topic** with a distinct name, or cancel. Never merge on name similarity alone. Preserve previous evidence and reviewed decisions. Require explicit approval for criteria changes. If the topic changed concurrently, present the updated comparison again.

**E2 · Apply once and monitor.** On confirmation, revalidate scope, source availability, topic revision and capacity. Commit the topic, approved criteria and eligible selected memberships together. Repeating the same confirmation must produce the same result. Reject an invalid selection as a whole and preserve the session for correction. Start ordinary topic work only after a successful commit. A refresh failure after commit should offer retry without a second topic.

Use existing post-selection routing for new final Timeline posts. Disclose automatic membership behavior before confirmation. For this case, send uncertain matches to review and notify only about material changes, such as new eligibility evidence or a changed deadline. Use an in-app notice with a link to supporting evidence. Respect notification settings. Follow never applies to a funding program or contacts an author.

## Implementation boundaries

| Existing capability | Reuse | Required change |
| --- | --- | --- |
| AkuSidecar P1 and P2, commits `493dc8bf` and `6c2fb757` | Multi-select, local search, server-resolved references, transactional membership, editor draft protection | Keep the investigation read-only until confirmation. Add explicit revision checks and idempotency to the final write. |
| [Living Topics Stage 1](living-topics-full-stage-1-contract.md) | Criteria, evidence roles, understanding, review, source-backed updates | Preview against temporary references without creating a placeholder topic. Display the confirmed monitoring policy. |
| [Recommendation and discovery](recommendation-and-discovery-design.md) | Existing New Timeline and eligible historical results | No changes to ranking, More/Less, Locked rules, capture budgets or Timeline capacity. |
| Personal Memory and Library | Existing identity, visibility, deletion and retention checks | Topic evidence has independent retention. Only explicit Save or Keep changes Saved or Library. |

The existing GET investigation query is a retrieval primitive. The existing POST creates or modifies durable state. Never use that POST for a preview. Keep source text untrusted and separate from user instructions. Resolve evidence references server-side before analysis and confirmation. A local lookup does not imply permission to send content to a remote model.

Use one session revision for retrieval, analysis and refinements. Cancel superseded work, keep useful partial results visible and coalesce duplicate requests. Do not poll or redraw an idle editor. Reuse the existing status check for active topic jobs after Follow. No automatic creation on timeout, empty evidence or provider failure.

## Acceptance and rollout

| Gate | Observable evidence |
| --- | --- |
| A1–A2 | Start from one post, several posts and a question alone. Cancel during retrieval and verify no topic, evidence claim, Library change or recommendation feedback. |
| B1–B2 | Replay a fixed funding fixture with five Timeline posts and seven additional candidates. Add duplicates, news, ads, expired and forgotten items as controls. Inspect source counts and exclusion reasons. Live counts may differ. |
| C1–C2 | Trace every material claim to an available source. Test conflicting dates, absent eligibility, no matches, provider failure and withdrawn evidence. |
| D1–D2 | Compare the original and refined answer. Undo the change. Complete requests out of order while typing and verify the latest answer and draft survive. |
| E1–E2 | Confirm new and existing destinations in isolated data. Test cancel, stale revision, duplicate submit, full topic and a failed final item. Verify subsequent meaningful updates arrive once and Library stays unchanged. |

Start behind a reversible entry point while keeping manual creation and P1–P2 available. Test writes on isolated data. Use read-only development verification for the existing funding topic until its owner explicitly chooses a real change. Compare time to a useful answer, unsupported claims, missed leads and AI calls per investigation with the manual flow. A reader who gets an answer and exits is a valid outcome.

Disable the new entry point if it creates unconfirmed state, loses drafts or bypasses source restrictions. Preserve confirmed topics and their existing management path. Revisit pre-selection discovery only if the pilot identifies relevant evidence missed by New and unavailable in local history.
