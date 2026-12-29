# AkuBrowser

You follow hundreds of people because you don't want to miss something important.
Why does keeping up take so much of your time?

Imagine you're looking for funding for a small startup. A founder shares an
announcement. An investor quotes it. A friend posts a roundup of opportunities.
Only one of them mentions the detail you care about. Applications close on Friday.

**AkuBrowser brings a finite selection from your social feeds into one Timeline.**
Read what changed, check who said it and decide what to do next. When you reach
the end, you can close the app.

[Install on Windows](docs/windows-installation.md) · [A morning with AkuBrowser](PRODUCT.md) · [How it works](HOW_IT_WORKS.md) · [Privacy](PRIVACY.md)

## One opportunity, several reports

Suppose three people share the same call for applications. AkuBrowser can
group their reports so you can read the announcement once and still inspect
the others. A new deadline deserves a second look. So does a correction.

You can ask a narrower question. *Which programs are still taking applications
from first-time founders?* Investigate searches material already on your
device. Compare the dates, read the original posts and look for what's missing.
If nobody mentions eligibility, you still have a question to take to the
organizer.

Choose **Read later** to come back to the post. Follow the question as a
**Living Topic** if you want to see how the evidence develops. Or simply close
the Timeline. You decide what is worth keeping.

## What you control

Choose which of X, LinkedIn, Facebook and Instagram to connect. AkuBrowser
samples the feeds you enable. It can miss a post, a reply or a later change.
Check the original announcement before acting on a deadline.

**More** and **Less** teach your local recommendations. They send no reactions
to the social network. Your Timeline and preferences live on your device.
Checks can send selected content to the reasoning provider you choose,
including during Auto Update. [See what leaves your device](PRIVACY.md#what-leaves-your-device).

## Find your way

| I want to… | Start here |
| --- | --- |
| Install, upgrade or recover the Windows app | [Windows guide](docs/windows-installation.md) |
| Read a batch, correct a choice or keep a post | [Using AkuBrowser](PRODUCT.md) |
| Understand why three reports became one update | [From posts to updates](HOW_IT_WORKS.md) |
| Check a version, acceptance record or older document | [Validation and history](VALIDATION.md) |

These guides describe the source tree. Check the [release notes](https://github.com/abangkis/AkuBrowser/releases)
for the build you install. A feature in development may be absent from that build.

## Development and Windows builds

This repository owns the product, integration contracts and Windows distribution.
[AkuBridge](https://github.com/abangkis/AkuBridge) reads supported pages.
[AkuSidecar](https://github.com/abangkis/AkuSidecar) runs the app and owns local
data. Start with [development and packaging](DEVELOPMENT.md) or the
[Bridge contract](contracts/bridge-contract-v2.md).

**Next** · [A morning with AkuBrowser](PRODUCT.md)
