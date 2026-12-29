# Local Bridge contract v2

[AkuBrowser](../README.md) / [Development](../DEVELOPMENT.md) / Integration

AkuSidecar owns the local API, durable state, budgets and decisions.
AkuBridge is a Manifest V3 extension with `read_only_bounded` authority.
The UI requests specific operations. A captured page, a model response or
a diagnostic never grants browser authority. No v1 headers or payload
aliases are accepted.

## Identify the two peers

The [release manifest](../release/release-manifest.json) pins the Windows
RC12 integration reference. The release identity checker reads these values.

- AkuBridge `0.9.26`, Chrome manifest `0.9.26.1`
- runtime revision `source-adapters-v153`
- build id `aku-bridge-0.9.26-source-adapters-v153`
- focus policy `quiet-containment-only-v2`
- contract `aku-browser.bridge.v2`

Use the [source candidate](source-candidate-identity.json) for the source
check. The two checks compare **exact** declarations. Runtime compatibility
has separate rules below.

The [identity registry](../config/bridge-identities.json) has four distinct
IDs. The [projector](../scripts/project-bridge-package-identity.mjs) derives
the selected ID from its public key and writes metadata in staging. It
leaves development sources intact and needs no private key.

| Profile | Distribution | Sidecar mode | Lifecycle / acquisition |
| --- | --- | --- | --- |
| `development` | unpacked | `development` | manual / workspace |
| `acceptance` | unpacked | `acceptance` | manual / local-installer |
| `production-offline` | offline-bundle | `production-offline` | manual / bundled-portable |
| `production-app` | installed-app | `production-installed-app` | managed / bundled-installer |

The last row is the current Windows path. Packaging sets the environment,
install kind and one trusted extension origin. Reject unknown modes,
mismatched profiles or a profile supplied without a mode. Older local
configurations can omit deployment metadata. Never learn an origin from
the first heartbeat or accept a wildcard.

## Authenticate the channel

Bind to loopback. Validate Host and the browser Origin before routing.
The launcher uses `http://127.0.0.1:11122`. The equivalent UI alias is
`http://localhost:11122`. Restrict extension requests to authorized routes and
the exact projected `chrome-extension://<id>` origin. Bridge requests carry
all three headers.

```text
X-Aku-Bridge-Token: <local instance token>
X-Aku-Bridge-Id: aku-bridge-chrome-mv3-v0
X-Aku-Bridge-Contract: aku-browser.bridge.v2
```

Keep the durable token in local storage under its owning application.
Never publish it in source, diagnostics or logs. Each Sidecar process
also has a fresh, non-secret `instanceEpoch`. Old readiness does not cross
a restart. For JSON request bodies require `application/json` and reject
unknown fields. Treat page content as untrusted evidence.

## Decide whether a check can start

Compare `POST /api/bridge/heartbeat` and `GET /api/bridge/health` against
[Bridge capabilities](https://github.com/abangkis/AkuBridge/blob/main/bridge-capabilities.js) and the
[Sidecar decision](https://github.com/abangkis/AkuSidecar/blob/main/internal/engine/bridge_status.go).
A running Sidecar alone says nothing about capture readiness.

| State | Interpretation |
| --- | --- |
| `reconnecting` | No heartbeat in the current process. Re-establish the connection. |
| `incompatible` | At least one blocking reason. Fix the identity, contract, origin or required capability before dispatch. |
| `degraded` | Compatible with warnings. Inspect the differences. This cannot certify a release or complete a pending reload by itself. |
| `healthy` | No blocking reason or warning. Check freshness and each requested source separately. |

- Require Bridge ID, protocol major 2, contract v2, MV3, focus policy, capture
  surface policy, authority and exact capture limits. Require the
  [action set](https://github.com/abangkis/AkuSidecar/blob/main/internal/engine/engine.go), registered sources
  and nonempty entries for each required source and media adapter. A missing
  capability, malformed readiness or two active extension origins blocks use.
- Protocol 2.0 accepts minor values 0–65535, negotiating the lower supported
  minor. A newer minor or inferred 2.0 for an unversioned v2 heartbeat warns.
  Optional update capabilities are unique, at most 32 entries, each matching
  `^[a-z][a-z0-9_]{0,63}$`. A version, runtime, build or complete adapter
  map difference alone warns. Never infer an updater from a version.
- The [capture runtime](https://github.com/abangkis/AkuSidecar/blob/main/internal/engine/capture_runtime.go)
  checks heartbeat age against two minutes with five seconds of future skew.
  Require exactly one readiness row per declared source.
  `ready = permissionGranted && scriptRegistered`. A valid false row
  keeps that source out. `grantedSources` is diagnostic. Account sign-in,
  source selection and effective session readiness are further checks.

## Dispatch one bounded command

1. Sidecar persists a run and a `collect_visible` command. The page or
   background pump checks `GET /api/bridge/commands/pending` and claims
   atomically through `GET /api/bridge/commands/next?runId=<id>`. A 204
   response can carry `X-Aku-Dispatch-State` and `X-Aku-Dispatch-Not-Before`.
2. The adapter operates under the issued source, lease, visibility, hydration,
   movement, time and restoration limits. The advertised ceilings are six
   scrolls, seven snapshots, 20 blocks per snapshot and 20 media per block.
   Lower per-command and remaining budgets win.
3. Return one `POST /api/bridge/commands/{id}/observation` or a typed
   `POST /api/bridge/commands/{id}/failure`. Reject stale ownership, wrong
   source or invalid evidence. Keep the lease across permitted follow-ups.
   Release when acquisition ends, with terminal cleanup as a fallback.
4. Only Sidecar validates, persists, invokes reasoning and publishes.
   Replaying a poll must never duplicate capture or publication.

The trusted page configures background dispatch. The service worker uses
one-minute alarms and republishes the authenticated heartbeat. On 401 or
403 clear its dispatch token and stop the alarm until reconfigured.
The [page relay](https://github.com/abangkis/AkuBridge/blob/main/aku-browser-tab-bridge.js) defines the
`AKU_BROWSER_*` request, result and failure pairs. It exposes bounded
readiness, source access, dispatch, release, journal, media, reader and
reload actions. Arbitrary navigation, scripts, clicks, debugging, filesystem
access and account mutations are outside this protocol.

### Split transport on Windows

The [split broker](https://github.com/abangkis/AkuSidecar/blob/main/internal/httpapi/split_capture.go) carries
the same UI operations over an authenticated in-memory queue. Bootstrap
uses an ephemeral launch capability. Bind claims and results to the active
capture instance and Sidecar epoch. Only capture refreshes the heartbeat.
Limit outstanding actions to 32 and waits to 115 seconds. Claim at most
once. A timeout must not replay a possibly executed action. Restart discards
pending UI controls while durable capture recovery remains separate.

Keep source permission on an explicit browser gesture. For `open_native_post`,
bind the user click, reader preparation, foreground readback and final result
to the same action. A success without the required readback is a failure.
Never capture in or close a user-owned reader. Window IDs are ephemeral.
Only the [UI reader helper](../DEVELOPMENT.md#reader-registration) has native
messaging access.

## Admit evidence

Require a registered source, coverage and a nonempty snapshot with usable
`feed_post` evidence. A post needs an author, a stable identity and at least
one of text, image, video, typed attachment or quoted content. Prefer a
native ID or validated permalink. Normalized text of at least 40 characters
can support a fallback identity. Short captions are valid with other identity
and evidence. Go recomputes the 24-hex `evidenceKey` and rejects malformed
links, identity-only blocks and out-of-bounds objects.

Keep routing labels, avatars, direct context and authored text distinct.
An actor match can support a displayed comment without proving what caused
the feed placement. Limit attachments to three typed `job`, `link_preview`
or `document` objects with safe HTTPS destinations. No adapter HTML.
Reasoning references admitted keys only. Sidecar binds links from the matched
capture after inference. A provider cannot choose a destination, expand a
grant or publish a card. Project at most six media metadata
entries without the media URLs. Do not infer unseen visual details.

`coverage.status=partial` can describe the viewport alone. Inspect
`capturePerformance.outcome` separately for `complete`, `degraded` or
`unavailable`. Bounded `candidateDiagnostics` counts are per snapshot.
They confer no command authority and cannot be summed as unique posts.

## Recover without widening access

- Passive media enrichment must match the retained source identity and
  allowlisted URL. A miss leaves existing evidence intact.
- Explicit recapture is a separate, idle, item-scoped job. Use
  `GET /api/bridge/media-recaptures/{id}/claim` and POST its `/observation`
  or `/failure`. Open only the requested native post with zero scrolls.
  Foreground recovery requires a separate choice after an unavailable
  background attempt. Preserve the user's work or fail with
  `visible_recovery_required`. Release the temporary surface on every exit.
  An accepted result changes presentation only.
- A cooperative reload starts at `POST /api/operations/bridge/actions/reload-self`.
  Claim via `GET /api/operations/bridge/actions/next`, accept via
  `POST /api/operations/bridge/actions/{id}/accept`, then reload the extension.
  Only the expected build's fresh heartbeat completes it. Idempotence
  requires the same request ID, actor and reason. Surface expiry, delivery
  and build failures. Supervisor has no general browser authority.

## Shared schemas

| Boundary | Authoritative input |
| --- | --- |
| Follow-up and evaluation | [Acquisition](acquisition-plan.schema.json), [result](reasoning-result.schema.json) |
| Event and origin review | [Semantic relation](semantic-event-resolution.schema.json), [Deep Detection](ai-deep-detection.schema.json) |
| Calibration | [Session](calibration-session.schema.json), [label](calibration-label.schema.json), [snapshot](calibration-profile-snapshot.schema.json) |
| Installed app | [Active pointer](installed-app-active-pointer.schema.json), [complete payload](installed-app-bundle-manifest.schema.json), [examples](examples/) |

Sidecar vendors the first seven byte for byte. The launcher owns the
last two. [Verify the copies](../VALIDATION.md#repeat-the-document-checks)
before changing either peer.

**Next** · [Adapter implementation](https://github.com/abangkis/AkuBridge) · [Sidecar implementation](https://github.com/abangkis/AkuSidecar)
