# Install or update AkuBrowser on Windows

[AkuBrowser](../README.md) / Windows

Use Windows x64. The installer includes its own Chromium profile, internal
AkuBridge extension, local Sidecar and reader broker. All components travel
together. Setup runs inside AkuBrowser. Leave your personal Chrome profile alone.

## Before you start

1. Choose a Windows installed-app build on the [project releases page](https://github.com/abangkis/AkuBrowser/releases).
   Read its release notes for prerequisites, known issues and test status.
   Two candidates can share a filename. Keep their downloads separate.
   Check [acceptance for that build](../VALIDATION.md#which-build-do-i-have).
2. Download `AkuBrowserSetup-<version>-windows-x64.exe` and its matching
   `.sha256` from the same release. A verification directory or source ZIP
   cannot be used for installation.
3. In PowerShell, run `Get-FileHash -Algorithm SHA256 -LiteralPath '.\AkuBrowserSetup-<version>-windows-x64.exe'`
   with the actual file name. Compare the entire hash against the checksum.
   Stop on a mismatch. An unsigned build can trigger a Windows warning.
   A matching hash does not establish publisher identity. If you cannot verify
   the source or your device blocks it, stop and report the release and hash.
4. Close other AkuBrowser sessions, including the development service.
   For an upgrade, preserve a backup of existing data before proceeding.

## First launch

Run the verified installer and launch AkuBrowser from its shortcut. Grant
access only to the sources you select. When at least one has access,
continue to provider setup. For Codex, install and sign in to Codex App
with App Server available. For a supported key-based provider, use the
app's credential prompt. Keep keys out of logs.

Completing setup starts the [first check](../PRODUCT.md#set-up-your-first-check).
Sign in to each site inside AkuBrowser when prompted. Follow calibration
if offered, then open a Timeline item and its source. For later checks,
use **Check for updates** (**Update** in some releases). **Auto Update**
prepares feed batches. To upgrade the app itself, use a verified installer.

## Upgrade and keep your data

Wait for capture to finish and close AkuBrowser. Run the verified installer
for the target release under the same Windows account. Reopen the app and
check your settings, source access and Timeline before starting another Update.
If a database prompt appears, read the proposed operation and backup location.
Choose to keep the data and exit if compatibility is uncertain. Do not reset,
downgrade or replace individual binaries to get past a failed upgrade.

The app keeps its database under `%LOCALAPPDATA%\AkuBrowser\data` and its
dedicated profile under `%LOCALAPPDATA%\AkuBrowser\browser-profile`. These
directories can contain sensitive information. Repair and
ordinary uninstall preserve the data directory. Keep backups private.
See the [privacy policy](../PRIVACY.md) for retention and deletion.

## Troubleshooting

| Symptom | What to do |
| --- | --- |
| App already running or port 11122 in use | Return to the existing window or close the other AkuBrowser instance normally before retrying. |
| Missing Bridge, incompatible build or wrong origin | Close the app and verify the complete installer and release version. Repair using that release's instructions. Leave extension IDs and Windows registrations unchanged. |
| Source stays unready | Check the selected source, permission and sign-in inside AkuBrowser. Retry after it shows ready. |
| Provider unavailable | Check the selected provider's prerequisites and local sign-in or credential status. |
| An article does not open | Reopen the item once. Record the reader status and app version if it fails. The bundled reader helper handles window activation. |
| Newer or unrecognized database | Keep the data, exit and use a compatible release. Retain the diagnostic and backup paths privately. |

For [support](https://github.com/abangkis/AkuBrowser/issues), include the
release tag, Windows version, failing step and sanitized error. Exclude tokens,
cookies, private articles, profiles and databases.

**Next** · [Using the Timeline](../PRODUCT.md) · [Testing an installer](windows-clean-machine-3b.md)
