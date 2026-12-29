# AkuBrowser Privacy Policy

[AkuBrowser](README.md) / Privacy · Updated 29 December 2026

AkuBrowser has one purpose. It helps you build and personalize a private
feed from the X, LinkedIn, Facebook and Instagram sources you enable. Your
Timeline lives on your device. **Model-backed features can send selected
content to the provider you choose, including during background updates.**

This policy describes the installed Windows app and identifies additional
controls in development builds. Check the [version record](VALIDATION.md)
for your build.

## What you authorize

Social access is optional. The Windows app uses a dedicated Chromium profile
with an internal capture extension (AkuBridge) and a separate reader extension.
Setup suggests sources and describes the data involved. No social site
permission is granted by default. Confirm your choices, then grant access to
the selected domains. Sign in directly on the sites.

AkuBridge registers the corresponding content scripts only after permission.
You can revoke any or all site permissions from the app. Revocation unregisters
the persistent scripts and blocks Bridge capture commands for those sites.
Previously saved data has separate removal controls.

Normal Bridge capture needs no social password or authentication cookie from
you. AkuBrowser does not request private-message access, payment information
or health information. Content displayed on a feed can itself be sensitive.
The app does not like, post, reply, follow or message on your behalf.

**Optional development collectors.** Where offered, X concurrent capture and
the experimental Instagram trial require separate permission to reuse your
login for this profile. That permission can survive restart. A temporary
collector may receive only X's `auth_token` and `ct0` or Instagram's
`sessionid`, `csrftoken` and `ds_user_id` for up to 60 seconds per batch.
The process and batch must check the account and session again. A subsequent
change can go undetected. **Stop X** or **Stop IG** removes that permission.
It leaves the reader open and Auto Update enabled if it was on. Turn off
background checks separately if desired.

## What the app handles and why

- Enabled pages can supply rendered posts, quotes, displayed replies, author
  names and handles, profile images, source and post links, dates, identifiers,
  images, media addresses and video metadata.
- The app keeps source choices, settings, feedback, saved items, topic evidence
  and limited browsing and operational state for the enabled pages. It uses
  them to collect, evaluate, group, organize and display updates, personalize
  selection, support recall and perform the AI tasks you enable.
- Local diagnostics and recovery records support security, compatibility and
  reliable operation. AkuBrowser limits use to providing and improving this
  stated purpose. It does not sell user data, use it for credit decisions or
  advertising, or transfer it to ad platforms or data brokers.

## What leaves your device

| Action | Data flow |
| --- | --- |
| Read a source or open a link | The browser contacts the site and its media hosts. Loading media or checking image provenance can request the source file. |
| Capture a feed | AkuBridge passes captured content to the local Sidecar through an authenticated loopback connection on this device. The project operates no developer server that receives your feed. |
| Run a check, including Auto Update | Planning, evaluation, event comparison and additional AI review can send a bounded task prompt and relevant captured material to the configured provider. |
| Read an ordinary post in Brief, search Library or open Investigate | These local reading and search steps make no new model request. |
| Choose **Generate AI brief** on an ad | The app sends the captured ad for evaluation by your provider. |
| Choose **Analyze once** in Investigate | The app sends the reviewed question and the selected titles and platforms to your provider. |
| Follow a Living Topic | New matching evidence can be added automatically. Routing and analysis may send relevant evidence and topic criteria to your provider as the topic changes. |
| Download the app | GitHub hosts project pages, releases and checksums. AkuBrowser sends no captured feed content to GitHub. Installer and update requests contain no captured posts, prompts, feedback, credentials or database contents. The unsigned Windows installer may trigger SmartScreen. |

Codex App Server uses your signed-in Codex app to reach OpenAI. Gemini uses
your own key, stored through the operating system's credential service. Review
the data-use notice at selection, including possible use of free-tier requests
for product improvement. A local model uses the endpoint in your setup.
Developer configurations can select other endpoints, including Groq.
Check where requests go before running a check. Provider terms and account settings
govern their handling of submissions. Provider changes take effect when
reasoning is idle.

## What stays on the device

Windows stores the SQLite database under `%LOCALAPPDATA%\AkuBrowser\data`
and the separate browser profile under `%LOCALAPPDATA%\AkuBrowser\browser-profile`.
The profile may contain signed-in sessions. Protect both locations, backups
and any screenshots or exported diagnostics you create.

You can choose 30, 60 or 90 days for operational history and a storage limit.
Storage pressure can persist while newer records are protected. Expiring
diagnostics does not erase every Timeline item, learning record, saved copy
or topic. AkuBridge keeps bounded runtime, permission and coordination state
in the app profile. Its X post-media URL evidence normally expires after
30 minutes and avatar URL evidence after seven days.

## What you can remove

- **Done** ends temporary Saved retention. **Release full copy** removes the
  kept Library text. Recall details and independent retention can remain.
- **Remove** clears the Saved entry, Library copy and linked topic evidence.
  You can save it again. **Forget permanently** also keeps an opaque block
  against automatic recreation of that source item until reset. Older topic
  summaries may still mention it. Neither action deletes the original post.
- **Reset learning** clears calibration, More/Less, local recommendation rules
  and the fitted profile. It preserves sources, settings and the Timeline.
- **Full reset** first asks AkuBridge to revoke optional site access. If it
  cannot confirm revocation, the reset stops. After a verified local backup,
  the app clears the main database state and returns to setup. The browser
  profile and existing site sign-ins can remain. Repair and uninstall preserve
  the data directory. After stopping the app, you can remove that directory
  to delete its contents. Consider backups, browser sign-ins, saved credentials
  and exports separately. The development Personal Value pilot has a separate
  `.value-preview.db` outside the main database's backup and reset operation.

## Security and limited use

The installed app packages its extension code and loads no remote extension
JavaScript. Privileged Bridge operations require an instance token. The
separate native reader helper activates the reader and cannot install software.

Contributors may read captured material only when you deliberately share
specific data and consent to support, when a security investigation requires
it or when required by law. The
commitment to the Chrome Web Store User Data Policy, including Limited Use
for information received from Google APIs, continues for users of the former
Store distribution.

## Contact and changes

Use [project issues](https://github.com/abangkis/AkuBrowser/issues) for
privacy or support questions. Keep private posts, logs, keys and session
data out of public issues. Material changes to handling will be prominently
disclosed in the app and require renewed informed consent before they begin.

[Return to the guide](PRODUCT.md) · [Windows installation and recovery](docs/windows-installation.md)
