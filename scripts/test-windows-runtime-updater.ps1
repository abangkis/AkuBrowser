[CmdletBinding()]
param([switch] $SkipGoTests)

. (Join-Path $PSScriptRoot 'source-cache.ps1')
$sourceBuildRepository = Split-Path -Parent $PSScriptRoot
$sourceBuildEnvironment = $null
try {
    $sourceBuildEnvironment = Enter-SourceBuildEnvironment -Repository $sourceBuildRepository -RunName 'windows-runtime-updater'
$ErrorActionPreference = "Stop"
$browserRoot = Split-Path -Parent $PSScriptRoot
$workspaceRoot = Split-Path -Parent $browserRoot
$bridgeRoot = Join-Path $workspaceRoot "AkuBridge"
$sidecarRoot = Join-Path $workspaceRoot "AkuSidecar"

function Assert-True([bool] $Condition, [string] $Message) {
    if (-not $Condition) { throw $Message }
}

$release = Get-Content (Join-Path $browserRoot "release\release-manifest.json") -Raw | ConvertFrom-Json

$updaterSource = Get-Content (Join-Path $bridgeRoot "native-host\runtime_updater.go") -Raw
$manifestSource = Get-Content (Join-Path $bridgeRoot "native-host\update_manifest.go") -Raw
$platformSource = Get-Content (Join-Path $bridgeRoot "native-host\platform.go") -Raw
$sidecarServer = Get-Content -LiteralPath (Join-Path $sidecarRoot "internal\httpapi\server.go") -Raw
$runtimeControl = Get-Content -LiteralPath (Join-Path $sidecarRoot "internal\httpapi\runtime_control.go") -Raw
$builder = Get-Content (Join-Path $browserRoot "scripts\build-windows-runtime-installer.ps1") -Raw
$macBuilder = Get-Content (Join-Path $browserRoot "scripts\build-macos-runtime-installer.sh") -Raw
$releaseToolingVerifier = Get-Content (Join-Path $browserRoot "scripts\verify-release-tooling-drift.mjs") -Raw
$nativeProtocolV2 = Get-Content (Join-Path $browserRoot "contracts\native-runtime-messaging.schema.json") -Raw | ConvertFrom-Json
$nativeProtocolV1 = Get-Content (Join-Path $browserRoot "contracts\native-runtime-messaging-v1.schema.json") -Raw | ConvertFrom-Json
$sidecarManifestSchema = Get-Content (Join-Path $browserRoot "contracts\runtime-update-manifest.schema.json") -Raw | ConvertFrom-Json
$legacyManifestSchema = Get-Content (Join-Path $browserRoot "contracts\runtime-update-manifest-v1.schema.json") -Raw | ConvertFrom-Json

foreach ($required in @(
    "https://github.com/abangkis/AkuBrowser/releases/latest/download/AkuSidecarUpdate.json",
    "https://github.com/abangkis/AkuBrowser/releases/latest/download/AkuSidecarUpdate-",
    "https://github.com/abangkis/AkuBrowser/releases/latest/download/AkuBrowserRuntimeUpdate.json",
    "https://github.com/abangkis/AkuBrowser/releases/latest/download/AkuBrowserRuntimeUpdate-",
    "platformUpdateManifestURL"
)) {
    Assert-True ($platformSource.Contains($required)) "Update manifest URL boundary is missing: $required"
}
foreach ($required in @("ed25519.Verify", "pinnedUpdatePublicKey")) {
    Assert-True ($manifestSource.Contains($required)) "Signed manifest boundary is missing: $required"
}
foreach ($required in @(
    "extractVerifiedRuntimeArchive",
    '"-runtime-candidate-probe-schema", "2"',
    "waiting_for_idle",
    "persistActiveRuntime",
    "rolling_back",
    "cleanupVersions",
    "update-audit.jsonl"
)) {
    Assert-True ($updaterSource.Contains($required)) "Updater lifecycle boundary is missing: $required"
}
Assert-True ($runtimeControl.Contains("X-Aku-Runtime-Control-Token")) "Runtime control header is missing."
foreach ($required in @("/api/runtime/update-readiness", "/api/runtime/shutdown-if-idle")) {
    Assert-True ($sidecarServer.Contains($required)) "Runtime readiness handshake is missing: $required"
}
foreach ($required in @(
    "UpdatePublicKey",
    "UpdateSigningPrivateKeyPath",
    "AkuSidecarUpdate.json",
    "AkuSidecar-",
    "AkuBrowserRuntimeUpdate.json"
)) {
    Assert-True ($builder.Contains($required)) "Release builder does not enforce: $required"
}
Assert-True ($builder.Contains('-X main.runtimeHostVersion=$nativeHostVersion')) "Windows builder must inject the release-declared Native Host version."
Assert-True ($macBuilder.Contains('-X main.runtimeHostVersion=$native_host_version')) "macOS builder must inject the release-declared Native Host version."
Assert-True ($builder.Contains('check-native-host-min-version.mjs')) "Windows builder must gate packaged Native Host SemVer against Sidecar minHostVersion."
Assert-True ($macBuilder.Contains('check-native-host-min-version.mjs')) "macOS builder must gate packaged Native Host SemVer against Sidecar minHostVersion."
Assert-True ($builder.Contains('/DAPP_VERSION=$sidecarVersion')) "Windows installer identity must follow the independently versioned Sidecar."
Assert-True ($builder.Contains("reasoning.providers.'codex-app-server'.executable")) "Windows runtime builder must preserve the provider-scoped reasoning schema."
Assert-True ($macBuilder.Contains('--version "$sidecar_version"')) "macOS installer identity must follow the independently versioned Sidecar."
Assert-True ($macBuilder.Contains('--emit-unsigned-update-manifests')) "macOS builder must emit unsigned manifests for the Windows signing handoff."
Assert-True (-not $macBuilder.Contains('go run -buildvcs=false ./cmd/sign-update-manifest')) "macOS builder must not sign update manifests."
Assert-True ($builder.Contains('"$sidecarUpdateArtifactPath.sha256"')) "Windows builder must emit a Sidecar update archive checksum."
Assert-True ($builder.Contains('"$legacyUpdateArtifactPath.sha256"')) "Windows builder must emit a legacy runtime archive checksum when aligned."
foreach ($required in @('release-tooling-only', 'releaseSourceSha', 'toolingSha', '--no-renames', '--diff-filter=ACDMRTUXB', 'post-freeze drift includes packaged or unapproved source files')) {
    Assert-True ($releaseToolingVerifier.Contains($required)) "Release tooling-drift verifier is missing its fail-closed boundary: $required"
}
Assert-True ($sidecarManifestSchema.properties.schemaVersion.const -eq 2 -and $sidecarManifestSchema.properties.product.const -eq "AkuSidecar") "Current update schema must describe AkuSidecar manifest v2."
foreach ($required in @("sidecarVersion", "runtimeRevision", "minHostVersion", "bridgeCompatibility", "databaseCompatibility", "artifact", "signature")) {
    Assert-True ($sidecarManifestSchema.required -contains $required) "AkuSidecar manifest v2 is missing required field: $required"
}
Assert-True ($legacyManifestSchema.properties.schemaVersion.const -eq 1 -and $legacyManifestSchema.properties.product.const -eq "AkuBrowser") "Legacy update schema must remain frozen at v1."
Assert-True ($sidecarManifestSchema.properties.databaseCompatibility.properties.rollbackSafe.const -eq $true) "AkuSidecar manifest v2 must require rollbackSafe=true."
Assert-True ($sidecarManifestSchema.allOf.Count -ge 1) "AkuSidecar manifest v2 must constrain deadline to mandatory urgency classes."
Assert-True ($builder.Contains('channel = if ($UnsignedLocalCandidate) { $release.channel } else { "stable" }')) "Production installer must activate the stable update channel without changing portable preview authority."
Assert-True ($nativeProtocolV2.'$defs'.protocolVersion.const -eq 2) "Current Native Messaging schema must be protocol v2."
Assert-True ($nativeProtocolV2.'$defs'.action.enum -contains "reconcile_runtime") "Protocol v2 must include quiet runtime reconciliation."
Assert-True ($nativeProtocolV1.'$defs'.protocolVersion.const -eq 1) "Legacy Native Messaging schema must remain protocol v1."
Assert-True ($nativeProtocolV1.'$defs'.action.enum -notcontains "reconcile_runtime") "Protocol v1 must not gain the v2 reconcile action."
node (Join-Path $browserRoot "scripts\validate-native-runtime-contracts.mjs")
if ($LASTEXITCODE -ne 0) { throw "Native Messaging contract examples failed validation." }

if (-not $SkipGoTests) {
    Push-Location (Join-Path $bridgeRoot "native-host")
    try {
        go test -count=1 ./...
        if ($LASTEXITCODE -ne 0) { throw "Native host updater tests failed." }
    }
    finally { Pop-Location }

    Push-Location $sidecarRoot
    try {
        go test -count=1 ./...
        if ($LASTEXITCODE -ne 0) { throw "AkuSidecar readiness tests failed." }
    }
    finally { Pop-Location }

    Push-Location (Join-Path $browserRoot "installer\windows")
    try {
        go test -count=1 ./...
        if ($LASTEXITCODE -ne 0) { throw "Runtime release signing tests failed." }
    }
    finally { Pop-Location }
}

[ordered]@{
    status = "ok"
    stage = 7
    version = $release.components.akuSidecar.version
    channel = "stable"
    signedManifestBoundary = $true
    fixedOrigin = $true
    readinessHandshake = $true
    atomicActivation = $true
    oneVersionRollback = $true
    boundedAudit = $true
} | ConvertTo-Json
}
finally {
    if ($null -ne $sourceBuildEnvironment) {
        Exit-SourceBuildEnvironment -Context $sourceBuildEnvironment
    }
}
