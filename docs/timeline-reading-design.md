# Timeline reading and investigation

The owner selected the continuous feed (A) with on-demand investigation (C). This is the interaction contract for AkuBrowser and the embedded AkuSidecar UI. The examples use fictional data. The images show intent. The state rules below govern behavior.

## Reading a batch

![Continuous reading](timeline-reading/A-Feed.png)

Keep the application name, destinations and actionable status in a compact header. Put the first source and its text in the first screen at 1366 × 768. Keep technical diagnostics reachable. Give the ready batch priority over starting another collection.

| State | At the top | At the end |
| --- | --- | --- |
| First use | Check for updates or resolve source access | No finish line |
| Ready, including concurrent refill | Load next batch above | Continue below |
| Preparing with no ready batch | Show progress | Keep current cards and prevent a second collection |
| Completed without additions | Show the last check and allow a new check | Describe only the end of the displayed items |
| Access or collection failure | Preserve ready batches and show the recovery action | Keep the reader's position and existing items |

Use the same queue snapshot for counts, labels and actions. A count means batches, never unread posts. Never infer that a person read every item. Preserve the configured finite capacity and existing explicit reveal behavior. No automatic infinite scroll. Keep the specific batch ID, single reveal, expiry checks and read-only recovery after a committed reveal. Do not charge the reader for an unintended fresh collection.

## Card hierarchy

Keep the author, platform, time, source content and media together. Preserve threads, original links, media controls and important warnings. Group Open native post, Read later and Investigate. Keep More and Less available. Put infrequent actions, rule details and explanations behind disclosure controls. Keep the source layout and brief switch available.

More and Less influence local recommendations. They do not send reactions to a platform. Hide affects this tab until reload with immediate Undo. A topic rule is a separate explicit choice. Show its scope, seven-day duration, lock and undo behavior. Existing prepared batches retain their order.

## From a post to a question

![Contextual investigation](timeline-reading/C-Investigate.png)

1. A reader sees a funding offer and chooses Investigate. Keep the post, scroll offset and trigger available.
2. Open the existing [Living Topics discovery flow](living-topics-discovery-design.md) beside the feed when space permits. Seed a local search from the post. Let the reader refine the question and inspect sources, dates and gaps. Require explicit Analyze once before provider analysis.
3. Review evidence for Startup Funding Opportunities or preview a new topic. Following a topic and adding evidence require explicit actions.
4. Read later writes to Saved. Library membership requires its own explicit action. Topic retention remains independent. Closing investigation restores the reading position and keyboard focus.

## Small windows and input

![Narrow layouts and the finish line](timeline-reading/Narrow.png)

On narrow screens, use inline controls and a full-width investigation surface with a return action. Keep Ads and AI Signals off the reading column. Retain access to older ads when the latest batch is empty. Close the foremost panel with Escape. Restore visible focus on Undo and close. Respect reduced motion, selected text, playing media and unfinished edits. Announce concise changes rather than rereading the feed.

## Verification and boundaries

| Stage | Observable check |
| --- | --- |
| T1 | Toggle the queue between one and zero without replacing cards. Check first use, empty, preparing and error states. |
| T2 | Compare first content against the previous card top of 489 px at 1366 × 768. Check both reveal directions. |
| T3 | Inspect text, image, video and conversation actions with keyboard and pointer. |
| T4 | Check 320, 390, 768, 1024 and 1366 px for obscured content and horizontal overflow. |
| T5 | Verify local feedback, Hide, Undo and topic rule scope. |
| T6 | Open and close investigation and verify independent storage actions. |
| T7 | Check focus, Escape, reduced motion, announcements and background refresh protection. |
| T8 | Compare screenshots and timing under comparable conditions. Record untested cases. |

The previous median was 310 ms for three single-card reveals. The target is 500 ms from click to the first paint opportunity. Measure larger batches and already-running refill separately. Synthetic fixture times do not establish live performance. The split list reader (B), a new ranking algorithm, changes to retention and incremental card rendering are outside this design.
