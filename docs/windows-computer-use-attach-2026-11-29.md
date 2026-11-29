# Windows Computer Use cannot attach to the daily AkuBrowser timeline

**Issue status on 2026-11-29:** Open. Computer Use discovers the daily timeline as `Chrome`. Calling `sky.get_window({ id, app })` with the freshly returned fields fails before the tool can read the timeline or send input. The daily attach path is awaiting an upstream fix and a successful product retest. [Verified upstream reproduction on openai/codex#57972](https://github.com/openai/codex/issues/57972#issuecomment-7251757158)

```text
window id <HWND> no longer belongs to Chrome; current owner is Chrome
```

## What reproduced the failure

The minimal reproduction uses one local HTML file, an ordinary visible window, a fresh browser profile and disabled extensions. Windows independently identifies the fixture handle from the process that launched it. The probe then enumerates windows, selects the unique fixture title and passes the returned handle and application identifier to Computer Use.

| Target | Observed result |
|---|---|
| Daily AkuBrowser timeline, bundled Chrome for Testing 152.0.7977.54 | Two fresh enumerations found the intended window. Both attach attempts failed at `get_window`. |
| Bundled browser, isolated fixture | In app mode, the default window AppUserModelID, `AI4U.AkuBrowser.Development`, and the restored default all produced the same error. A fresh ordinary window with the default identity also failed. |
| Installed Google Chrome 158.0.8127.38, same HTML | Attachment succeeded. The returned handle matched the fixture and the accessibility tree contained `FIXTURE-BODY-47B2`. |
| Daily capture host, system Chrome | Attachment succeeded. The window was minimized, so the Stage 01 probe stopped before reading the UI. |

The tested environment was Windows 11 Pro x64 build 26300.9974, Codex 26.1120.6357.0, Computer Use plugin 26.1120.50957 and `@oai/sky` 0.7.26. The daily browser processes and helper ran in the same interactive session at Medium integrity. Browser version, distribution and install path differ between the two binaries. The provider's underlying identity comparison remains unconfirmed.

## Verified developer workaround

- **UI checks.** Launch installed Chrome with a disposable profile. Match the fixture window to its owner, then read a fixture-specific body marker. In the Diagnostics test, Computer Use read the empty panel, pressed the fixture button and read the synthetic request ID, `helper_result` and `accepted` from the production renderer.
- **Daily native checks.** An operator clicks **Open native post** once. On the original timeline tab, read **Settings → Diagnostics → Latest reader helper**. Find its request ID in AkuSupervisor's `akusidecar` stdout at `reader_broker / attached`. Use the resulting action ID to match AkuBridge navigation or tab reuse and Sidecar foreground readback.

On the verified daily run, the panel showed `broker_dispatch / result_unknown` for `broker_33c0a52cc2d14c5bb40e2d72efd54616`. Sidecar attached it to `split_351f8ca380caf4a95fb3e4ef199205a2`. The helper recorded `applied=true` and `readback=true`, AkuBridge recorded `create_post_tab / accepted`, and the final split result recorded `foreground=verified`. The foreground evidence came from Windows runtime readback following the operator's click.

## When an upstream candidate becomes available

1. Record the candidate Codex, Computer Use and browser versions. Run the published fixture on two fresh launches of the affected browser. Require an exact window match and a successful body-marker read each time.
2. Repeat the installed Chrome control. On two fresh launches of the daily timeline, verify attachment to the intended window and a harmless interaction such as opening Settings.
3. Verify taskbar grouping and relaunch, and confirm the capture host is still identified separately. Record the results here before marking daily desktop control restored.

## SI record

All four stages of *Restore reliable Windows Computer Use for the AkuBrowser timeline* were closed as delivered at board revision 272. The Stage 04 receipt was `5f46b4f9-85f3-41ee-a268-4140d3a796a0`. Track closure proposal `85168bc2-dd85-4c7c-af4b-3a578555a638` was approved and applied at board revision 274. SI records the track as closed and delivered. Its scope covers the investigation, qualified workaround and upstream handoff. The functional issue remains open.
