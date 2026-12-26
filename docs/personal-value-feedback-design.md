# AkuBrowser personal value feedback

**Design review · Draft 01 · Product and architecture**

**Goal.** Help the reader find information worth their time, including things they would never have searched for. A ten-second answer can be a better outcome than an hour of reading.

**Decision record.** The owner chose **A for principle 13 (fresh start)** and **D for the other 23 principles**. The numbered sections record those choices. Screen copy, technical boundaries, proportions and release checks are proposals for review. This document changes no runtime behavior, permissions, roadmap state or existing data.

[Walkthrough](#a-funding-post-from-first-click-to-next-batch) · [Learning](#learning-from-the-reader) · [Controls](#reader-controls-and-value) · [Privacy](#starting-and-operating-the-model) · [Delivery](#balancing-correcting-and-verifying-decisions) · [Architecture](#module-boundaries) · [Eight cases](#eight-historical-review-cases) · [Rollout](#rollout-and-review-gates)

## A funding post from first click to next batch

Imagine the reader has explicitly allowed a new Living Topic, *Startup Funding Opportunities*, to inform recommendations. A post offers funding but only tells founders to comment and send a direct message. It has no eligibility criteria or application details.

| Moment | Reader experience | What the system may conclude |
|---|---|---|
| Read | The reader chooses **Feedback → Not useful**. The card stays in place and offers Undo. | This particular post was unhelpful. The reason is unknown. |
| Explain, optionally | The reader picks **Too promotional** and adds “Keep grants with clear terms.” | The stated objection concerns presentation. The grant request is a separate positive instruction. Preview its scope before turning it into a standing rule. |
| Inspect | **Why this?** shows the active funding goal and the evidence available when the card was selected. | A later objection cannot rewrite the original explanation. |
| Next update | A grant with eligibility, deadline and an application link can still rank highly. A similar comment-to-unlock pitch may lose priority. | One negative example does not establish a dislike of funding, the platform or the author. |
| Discover | An unfamiliar public procurement program may appear if it offers a credible alternative route to financing. | Explain the connection. Opening it once signals curiosity at most. |
| Finish | The reader ends the funding goal. | Stop using that goal. Keep the topic, its evidence and separately saved Library items intact. |

If the reader skips the optional explanation, retain uncertainty. If personalization cannot access the topic, neither the reason shown nor a provider request may mention it. A confirmed ad still follows the separate Ads path.

## Learning from the reader

### 01. Adaptive participation

Reading requires no training session. Learn from permitted actions, accept direct feedback at any time and ask only when the answer could materially improve a decision. A reader who declines behavioral learning can still use explicit feedback and discovery.

### 02. Separate the dimensions of value

Distinguish **interest** in a subject, **intent** for a current goal, **utility** for a task, **quality** of the information and **discovery** of something unexpectedly valuable. Record the object of each judgment separately, including topic, claim, format, author and platform where known.

“Not useful” is strong evidence about one item and weak evidence about why. Keep the reader's words distinct from model guesses. Unknown dimensions stay unknown. A model-generated interpretation cannot count as another independent observation.

### 03. Limit the authority of learned preferences

Only an explicit applicable user block can exclude a post **on preference grounds**. Learned negatives can lower rank. Material changes, credible risks or unexpected utility can outweigh them. Keep the underlying quality and evidence checks independent of preference. A low rank can still cost a place in a finite batch, so record that outcome separately from a block.

An explicit priority does not guarantee publication. A locked neutral rule prevents learned adjustments within scope. A negative priority is distinct from a block. Conflicting explicit instructions require a visible resolution, with an existing block respected until changed.

### 04. Remember different things for different lengths of time

Let curiosity fade quickly, project intent follow the life of the goal, and established interests change slowly. Quality preferences can persist across projects. Unreinforced negatives lose influence. Locked instructions follow their stated scope and expiry. Rediscovery requires fresh evidence. Exact decay rates remain experimental.

### 05. Transfer context across platforms carefully

A goal can span platforms. A dislike of a format may be limited to one context. Transfer the supported dimension only. Do not associate authors across services by display name alone. An objection to LinkedIn internship ads should carry little information about a security incident reported on X.

### 06. Protect exploration

Explore adjacent subjects, analogies across domains, unrelated discoveries, dormant interests, emerging topics and credible opposing perspectives. Explain the reason for exploration even when there is no established interest.

An initial **simulation**, across multiple batches, can test 50% established interests, 25% active goals, 15% adjacent exploration and 10% wider exploration. Use one primary allocation per item to avoid double counting. Protect a minimum opportunity for discovery when qualifying supply exists. Never lower the quality floor or force a one-item batch into a fixed mix. Record when supply or capacity prevents exploration.

### 07. Let new interests develop gradually

Discovery → curiosity → emerging interest → established interest → dormant interest. This is a reversible progression. A single investigation can justify another example. Repeated independent evidence across occasions can support a stronger inference. A reader can promote, correct or pause the interest directly.

### 08. Weigh evidence according to what it demonstrates

| Permitted signal | Interpretation | Limit |
|---|---|---|
| Skip, background tab, automatic scroll | No preference evidence | Do not infer rejection. |
| Dwell, completion, Show more | Weak attention signal | Confusion and slow reading look similar. |
| Open native post, Investigate | Possible curiosity | No endorsement or subscription. |
| Read later | Expected future utility | No proof the content helped. |
| Keep in Library | Strong evidence of retention value | No automatic broad topic preference. |
| Explicit feedback or correction | Strong evidence within stated scope | Preserve the exact target and reason. |

Treat a chain of actions on one post as related evidence. Multiple captures of the same post, retries and AI summaries cannot manufacture corroboration. Exclude shadow decisions and system-generated interactions from learning.

## Reader controls and value

### 09. Offer progressive feedback

In the pilot, replace the primary More/Less pair with one **Feedback** menu. Keep direct reading actions and existing Hide semantics.

```text
Open native post    Read later    Investigate    Feedback ▾
                                                Valuable
                                                Interesting discovery
                                                Not useful
                                                Manage preferences

Not useful recorded.                              Undo
Optional: Already knew this · Too promotional · Too superficial
          Wrong timing · Not relevant · Add your own reason
```

The first choice completes the action. Reasons refine that event. Dismissing the follow-up adds nothing. Offer keyboard access, restore focus and preserve scroll. A failed save must be visible and retryable without duplicating the event. Keep **Hide this post**, **Block**, **Save** and **Feedback** separate. Never convert an ambiguous response into a legacy Less click.

### 10. Ask only when clarification matters

Wait on weak contradictions. Offer a dismissible question when repeated evidence conflicts with an active goal. For example, “Still looking for funding?” with **Yes, improve quality**, **Less for now**, **End this goal** and **Skip**. Explain which recommendation goal would change. Never end a Living Topic through that prompt. Put unresolved questions in review, avoid repeated interruptions and require confirmation for broad policy changes. Silence has no negative effect.

### 11. Make the model inspectable and editable

**Why this?** explains one decision using the actual selection record. **What AkuBrowser understands about you** groups active goals, established and emerging interests, and quality preferences. Each entry shows scope, supporting and contradictory evidence, confidence, last update, expiry and effect. Distinguish reader instructions from inferences. Support correction, lock, pause, forget and reset. Redact unavailable evidence after deletion or permission withdrawal.

### 12. Optimize for personal information value

Assess relevance, practical utility, novelty, discovery, diversity, efficiency and trust separately. A valuable update might solve a task, reveal a new option or challenge an assumption. Track what readers explicitly confirm, what behavior only suggests and what is unknown. Neither engagement time nor batch fullness is a success target.

## Starting and operating the model

### 13. Start fresh

Create an empty learning profile with a new start boundary. Do not import historical More/Less, old weights, inferred interests, prior activity, saved content or historical topic evidence. Existing explicit rules and privacy controls remain enforceable as instructions outside the learned profile. Preserve existing systems and their data for rollback.

Use the time of the original action, not delayed delivery time, when enforcing the boundary. A new explicit instruction can reference an existing topic going forward. It grants no automatic access to older evidence. Historical test cases remain isolated from the live profile.

### 14. Introduce personalization gradually

Start with diverse, credible candidates, broader exploration and no mandatory questionnaire. Offer an optional natural-language goal with a preview of scope and duration. Show an honest empty profile. Use new, permitted evidence to personalize gradually. Sparse evidence should leave room for uncertainty.

### 15. Keep the roles of other features independent

| Feature | Possible contribution when enabled | Boundary |
|---|---|---|
| Living Topics | Current question or goal | Following and retaining evidence remain independent of personalization. |
| Library | Context from explicitly allowed items or collections | Only the reader saves to Library. Feedback, recovery and topic evidence never do so. |
| Investigate | A question worth exploring | No automatic follow, save or standing preference. |
| Timeline | Item judgments and corrections | No native reaction or external account change. |
| Settings | Permissions, exclusions and explicit rules | Learning cannot override them. |

Allow exclusions at source, topic and collection level. Revoking access stops future use and invalidates dependent derived state. Recompute from remaining authorized evidence. Preserve the original feature's records.

### 16. Extend discovery progressively

Start with natural capture and personalized selection. Detect gaps between active needs and available candidates. Distinguish no supply, capture failure and ranking loss before changing collection. The planner may propose redistributing existing capture budgets. Adapters retain control over how they collect within those limits.

Active search is a separate capability. Show the proposed query, destination and disclosure before seeking the necessary permission. A local goal cannot authorize a platform search, like, follow, comment or message. No extra capture is required for the initial comparison.

### 17. Divide responsibility between AI and controlled code

AI may interpret language, suggest facets and propose related opportunities. Statistics estimate support and uncertainty. Deterministic code enforces consent, scope, expiry, corrections, budgets, blocks and final composition. Reject unknown evidence references. Explanations must follow recorded reasons. If AI is unavailable, preserve literal feedback and apply existing valid evidence. Defer ambiguous interpretation.

### 18. Minimize personal context sent to AI

Keep the profile and raw behavior local. Evaluate permissions separately for collecting a signal, using it locally, sending selected context to a local model, disclosing context to a cloud provider and acting on a platform. A grant for one does not grant the others.

Send only the task-relevant summary when allowed. Exclude sensitive material by default. Apply per-topic and collection exclusions before summarizing. Never silently switch from a local model to a cloud provider. A denied request must still leave a usable local feedback path.

## Balancing, correcting and verifying decisions

### 19. Balance competing goals

Consider explicit priorities, time sensitivity, evidence quality, recent saturation, neglected goals and discovery across a rolling set of batches. Compare the incremental value of a tenth similar AI article with the first credible grant deadline. Deduplicate before allocating places. Preserve the finite Timeline and oldest-admitted-first eviction. An empty update displaces nothing.

### 20. Make corrections durable and reversible where possible

| Action | Intended effect |
|---|---|
| Undo | Retract the selected feedback and its dependent interpretation. |
| Correct understanding | Replace the mistaken interpretation within its scope. |
| Forget learned interest | Remove its influence and prevent reconstruction from the same old evidence. |
| Mark as temporary | Limit the inference to a goal or period. |
| Pause | Suspend its effect without deleting the interest. |
| Reset personalization | Confirm the impact, clear derived learning and advance the start boundary. |

Use a minimal record of excluded evidence or a scoped time boundary to prevent accidental relearning. Honor deletion and retention limits. New independent evidence can support a forgotten interest later. A permanent prohibition requires an explicit rule. Never erase Library or Living Topics through these actions.

### 21. Apply changes without disrupting reading

Keep the open card, visible order and reading position stable under ordinary feedback. Apply explicit blocks immediately within scope. Preserve a reading anchor if a visible card must be removed. Never rewrite an already published batch for a learned preference.

For an unrevealed pilot batch, allow a local reorder of eligible items in the background using cached evidence. Preserve batch identity, membership and origin, except for applicable explicit exclusions. If loading starts first, use the last valid order with current mandatory exclusions. Never wait for AI, collection or profile rebuilding on **Load next batch**. Excluded items do not force a refill. Apply the full policy to future selection.

### 22. Check whether the reader actually benefits

Combine permitted behavior, direct judgments, occasional optional reflection, paired shadow comparisons, diversity checks and audits of missed items. Compare the same candidate pool at the same point in time. Report supply, eligibility, rank, publication, exposure and responses separately. Unseen candidates have unknown reader value. Keep personal policy changes subject to owner approval.

### 23. Recover missed opportunities selectively

Offer a small, optional **Missed opportunities** view over retained eligible evidence. Include **Why excluded?**, **Reconsider** and **Correct preference**. A changed goal can return a still-fresh item to ordinary selection. Recheck blocks, permissions, freshness, quality and duplicates first. No bypass for explicit exclusions, expired evidence, Ads or exhausted retention. No automatic save, second feed or repeated resurfacing of dismissed suggestions.

### 24. Introduce a separate, reversible module

Use **Personal value** as a working label. **New** is the comparison baseline. **Current** remains the existing legacy fallback. Keep learned state separate, expose the active module and make switching explicit. Keep genuine pilot corrections in the pilot. A rollback cannot replay them as More/Less or weaken a privacy restriction.

## Module boundaries

```mermaid
flowchart LR
    Actions[Reader actions] --> Gate[Local permission and scope checks]
    Context[Authorized context] --> Gate
    Gate --> Evidence[New evidence since start]
    Evidence --> Profile[Local profile and corrections]
    Pool[Shared candidate snapshot] --> Base[New baseline]
    Pool --> Policy[Personal value policy]
    Profile --> Policy
    Rules[Explicit rules and limits] --> Host[Host validation]
    Policy --> Host
    Base --> Host
    Host --> Compare[Private comparison]
    Host --> Active[Active policy only]
    Active --> Buffer[Prepared batch]
    Buffer --> Feed[Finite Timeline]
```

The host owns capture, reliable identity, publication, retention and authorization. Give each policy the same permitted candidate evidence **before** preference suppression. Exclude baseline preference adjustments and reasons from the pilot input. If only a personalized assessment survives, label the comparison incomplete. A filtered Timeline cannot reconstruct the original alternatives.

| Local record | Information needed for review |
|---|---|
| Feedback event | Stable action and item IDs, time, explicit choice, optional reason, scope, permission and correction reference |
| Learned hypothesis | Dimension, scope, supporting and contradictory references, confidence, expiry, status and applicable reset boundary |
| Decision | Candidate and batch, policy version, evidence cutoff, permitted context version, eligibility reason, ranking factors, exploration reason and final outcome |
| Delivery | Origin policy, prepared order version, publication receipt and any mandatory exclusion |

Keep only necessary references under existing retention limits. A decision can explain a past outcome without restoring deleted content. Validate permissions again before any use or disclosure. Freeze time, candidate IDs and exploration seed for replay. The comparison path cannot publish, train from its own output, send requests or consume additional collection quota.

**Compatibility.** The pilot deliberately changes three assumptions in the [recommendation design](recommendation-and-discovery-design.md) and [Timeline reading contract](timeline-reading-design.md). It starts empty, replaces More/Less in the pilot UI and permits a bounded background reorder before reveal. Other modes keep their contracts. The [Living Topics flow](living-topics-discovery-design.md) and [AI-origin feedback](ai-feedback-contract.md) remain separate. On a switch, keep already prepared batches tied to their originating policy and preserve visible cards. Route new feedback to the active module shown at action time. Explain the transition before switching.

## Eight historical review cases

These are anonymized scenarios from the earlier suppression audit. Eight of fifteen preference-suppressed candidates passed the audit's quality screen. Only one of the eight came from an empty batch. They test possible loss of value, not the general cause of empty batches. The reader has not rated these eight as valuable.

| Candidate | Risk to test | Expected behavior under the proposed policy |
|---|---|---|
| X · Solo founder using coding agents | LinkedIn objections transfer to unrelated work | Assess the workflow independently of unrelated networking feedback. |
| Instagram · Chip export controls | A country tag dominates a new policy development | Evaluate the change and its consequences. Geography alone cannot veto it. |
| X · Open-source funding by DM | A weak pitch becomes a negative funding preference | Check verifiability. Low evidence can still justify rejection. |
| LinkedIn · QRIS clearing | Separate objections to Indonesia and payments combine | Look for a material change in payment operations. |
| LinkedIn · AI agent security incident | Internship feedback obscures a possible risk | Separate incident credibility from career content. Do not promote an unconfirmed claim on urgency alone. |
| LinkedIn · Enterprise AI adoption | Broad AI fatigue masks a distinct use case | Compare concrete deployment evidence with recent coverage. |
| LinkedIn · AI code verification | Several technical tags compound unrelated negatives | Evaluate whether the verification method adds practical evidence. |
| LinkedIn · Mentoring and AI Camp | A closer contextual match receives excessive weight | Allow a scoped reduction in priority. Require a real instruction to block. |

For each fixture, compare an empty profile, a scoped objection, a correction and a matching explicit block. Hold candidate evidence and capacity fixed. The first three must never produce a learned veto. The fourth must enforce the block. Record lost ranks as well as admissions. **Eight admissions out of eight would not prove success.**

## Rollout and review gates

| Phase | Evidence required before moving on |
|---|---|
| Foundation | Test empty start, late events, scope, deduplication, expiry, reset, permissions and operation without AI. Verify both existing modes are unaffected. |
| Shadow | Replay isolated fixtures and then authorized paired snapshots. Report disagreements, missed opportunities and uncertainty. No extra AI, capture, social actions or live learning from historical data. |
| Preview | Show the empty profile or consented new evidence, example decisions, permissions and correction effects. Confirm that explanations match the records. |
| Pilot | Owner switches explicitly. Verify Undo, blocks, mixed batches, stable reading, rollback and Load next batch latency including refill. |
| Default | Review actual utility, discovery, missed value, trust, privacy and costs against New. Change the default only after owner acceptance. |
| Retirement | Review retention and rollback consequences separately. Remove an existing path only with explicit approval. |

**Decisions still open for testing.** Set decay rates, exploration minimum, clarification frequency, recovery count and performance tolerances before measuring a pilot. Start with isolated cases and paired comparisons. If the pilot misses required evidence or cannot honor permissions, keep the existing default.
