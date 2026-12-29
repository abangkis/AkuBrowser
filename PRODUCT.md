# A morning with AkuBrowser

[AkuBrowser](README.md) / Using the app

It's Tuesday morning. You have ten minutes before a meeting. Three people
are talking about the same startup fund. By the time you leave, you want
to know whether your team can apply and what needs checking first.

The fund and the dates in this example are fictional. The controls below
describe the current source. Your installed version may have fewer options.

## Set up your first check

1. [Install the Windows app](docs/windows-installation.md). In the setup
   screen, keep only the sources you want. X, LinkedIn, Facebook and Instagram
   are suggested on a new profile. You can start with one.
2. Confirm your choice and grant the matching site permissions. Once at
   least one source has access, choose **Continue when ready**. Sign in on
   the source's own page inside AkuBrowser when prompted. A site can still
   ask for sign-in when the first check opens it.
3. Choose how AkuBrowser reasons. Codex App Server needs a signed-in Codex
   app. For a key-based option such as Gemini, use the secure credential
   prompt. Review [what the provider receives](PRIVACY.md#what-leaves-your-device)
   before confirming. **Finishing setup starts the first check.**
4. With calibration enabled, rate a sample of real posts. Try **More like
   this** for an open call, **Less like this** for a roundup of past winners
   and **Neutral** when neither fits. Report **Incomplete capture** separately
   so it won't count as a dislike.

## Read the change

For another check, choose **Check for updates**. If a batch is ready,
**Load next batch** brings it in above your current reading position. Use
**Continue below** to carry on from there. The number counts prepared batches.
You can stop at any time.

In our example, the founder posts a link to the application page. Two other
people repeat it. Expand a grouped report to compare the wording. A later
post saying *the deadline moved to Monday* changes your plans. If it was
grouped with the original, choose **Review event…** and **Same event ·
meaningful update**, then **Apply**. For an unrelated fund, use
**Not the same event**. You can **Undo correction** later.

- **Source** shows what was captured, including available media. Follow
  **Open native post** when an exact link is available. **Open source evidence**
  can lead to a less specific page.
- **Brief** uses locally available text on ordinary posts. Use **View evidence** to
  compare a passage with its source. **Why this?** explains the selection.
  Change the starting layout under **Reading & Appearance**. On an ad,
  **Generate AI brief** is a separate request to your provider.
- An **AI Signals** assessment concerns possible origin. A badge cannot tell
  you whether the deadline is true. Correct a mistaken assessment separately.

## Find out whether you qualify

Choose **Investigate** on the post. Try *Which funds are accepting
applications from first-time founders?* Refine the terms and sources. Check
the publication date on each result. An announcement from last year's round
can look convincing until you notice the year.

This first search is local. You can return to your place in the Timeline
without saving anything. For a provider's assessment, review the question,
titles and platforms, then choose **Analyze once**. Follow the citations.
If none mentions first-time founders, leave eligibility open and check the
organizer's own terms.

To revisit the question over time, review the proposed evidence and give
your topic a purpose. For example, include open calls for early-stage teams
and exclude announcements of past winners. Choose **Follow topic** or
**Update existing topic**. Future matches can join the topic automatically
and topic analysis can use your provider. Following a topic in AkuBrowser
has no effect on whom you follow on a social network.

## Keep the application link

| If you want to… | Choose | What stays |
| --- | --- | --- |
| Return after the meeting | **Read later**, then **Save** | An entry in Saved. When text is unavailable, this can be just a reference. |
| Keep a copy after reading | **Keep in Library** from Saved | Available text stays in Library. The item leaves Saved. |
| Read a kept item again | **Read later** | The same item can be in both places. |
| Finish the temporary read | **Done** | A kept copy survives. Otherwise temporary text is released. |
| Let go of the kept text | **Release full copy** | Recall details can remain. A separate Saved entry keeps its own status. |

Removing or forgetting an item also affects linked topic evidence. Read the
[deletion rules](PRIVACY.md#what-you-can-remove) before confirming. A topic,
a reading list and a preference each serve a different purpose.

## Improve the next batch

**More** and **Less** teach future recommendations. **Hide post** clears a
card in this tab until reload, with immediate Undo. For a specific instruction,
review a topic rule's source, match and expiry before saving it. A locked
rule from the card lasts seven days in the default recommendation mode, New.
Manage it in **Settings → Recommendations → Interests and prior knowledge**.
Prepared batches keep their order.

If an opportunity is missing, open **Inbox**. Check whether the source
finished, whether the post was captured and whether it was selected. On an
evaluated miss, **Should have selected** restores it. For known information,
look for **Select despite overlap**. An unchanged repeat can offer **Show
this resurface**.

If reasoning failed after capture, wait for the active check to finish.
When available, **Re-evaluate run** retries with the existing evidence and
can use more tokens. It cannot retrieve a missing post. For a sign-in or
capture failure, restore source access before checking again. A successful
check can genuinely add nothing.

## Come back on your terms

Auto Update can prepare batches while the local service runs. **Adaptive
demand** keeps a small reserve and responds to your pace. With **Continuous
background**, checks follow a fixed schedule. Turn Auto Update off for
manual checks only. If you choose **Auto-load at finish line**, only batches
already waiting when you began reading can appear automatically. You can
still reach the end.

To check the cost of a session, open **Model usage** in **Inbox**. **View
total model usage** covers the last 7, 30 or 90 days of history still on
this device. A failed request may still use tokens. Your provider's account
page is the place to check your remaining allowance.

It's time for the meeting. You have the link in Saved and one precise
question for the organizer. The next batch can wait.

**Next** · [From a hundred posts to one meaningful update](HOW_IT_WORKS.md)
