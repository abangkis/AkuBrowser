[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string] $ReleaseVersion,
    [Parameter(Mandatory = $true)][string] $SidecarVersion,
    [Parameter(Mandatory = $true)][string] $BrowserSha,
    [Parameter(Mandatory = $true)][string] $BridgeSha,
    [Parameter(Mandatory = $true)][string] $SidecarSha,
    [string] $ChromiumRoot = "",
    [string] $OutputRoot = "",
    [string] $C2paToolPath = "",
    [string] $NsisPath = ""
)

$ErrorActionPreference = "Stop"
$browserRoot = Split-Path -Parent $PSScriptRoot
$workspaceRoot = Split-Path -Parent $browserRoot
$bridgeRoot = Join-Path $workspaceRoot "AkuBridge"
$sidecarRoot = Join-Path $workspaceRoot "AkuSidecar"
$releaseManifestPath = Join-Path $browserRoot "release\release-manifest.json"

function Assert-True([bool] $Condition, [string] $Message) {
    if (-not $Condition) { throw $Message }
}

function Read-Json([string] $Path) {
    return Get-Content -LiteralPath $Path -Raw | ConvertFrom-Json
}

function Write-Utf8NoBom([string] $Path, [string] $Content) {
    [IO.File]::WriteAllText($Path, $Content, [Text.UTF8Encoding]::new($false))
}

function Invoke-Git([string] $Repository, [string[]] $Arguments) {
    $value = & git -C $Repository @Arguments
    if ($LASTEXITCODE -ne 0) { throw "git $($Arguments -join ' ') failed in $Repository" }
    return ($value | Out-String).Trim()
}

function Get-AssetRecord([string] $BasePath, [string] $Path) {
    $base = [IO.Path]::GetFullPath($BasePath).TrimEnd([IO.Path]::DirectorySeparatorChar)
    $absolute = [IO.Path]::GetFullPath($Path)
    $prefix = $base + [IO.Path]::DirectorySeparatorChar
    Assert-True ($absolute.StartsWith($prefix, [StringComparison]::OrdinalIgnoreCase)) "Artifact escaped the release kit: $absolute"
    return [ordered]@{
        path = $absolute.Substring($prefix.Length).Replace("\", "/")
        bytes = (Get-Item -LiteralPath $absolute).Length
        sha256 = (Get-FileHash -Algorithm SHA256 -LiteralPath $absolute).Hash.ToLowerInvariant()
    }
}

function Assert-ExactLane([string] $LaneRoot, [string[]] $ExpectedNames) {
    $directories = @(Get-ChildItem -LiteralPath $LaneRoot -Directory -Force)
    Assert-True ($directories.Count -eq 0) "Release lane contains an unexpected directory: $($directories.FullName -join ', ')"
    $actual = @(Get-ChildItem -LiteralPath $LaneRoot -File -Force | ForEach-Object Name | Sort-Object)
    $expected = @($ExpectedNames | Sort-Object)
    Assert-True (($actual -join "`n") -ceq ($expected -join "`n")) "Release lane differs from its allowlist. Expected: $($expected -join ', '). Actual: $($actual -join ', ')."
}

Assert-True ($IsWindows -or $env:OS -eq "Windows_NT") "Run this stable gate on Windows."
Assert-True ($ReleaseVersion -match '^\d+\.\d+\.\d+$') "ReleaseVersion must be a stable semantic version."
Assert-True ($SidecarVersion -match '^\d+\.\d+\.\d+$') "SidecarVersion must be a stable semantic version."
foreach ($sha in @($BrowserSha, $BridgeSha, $SidecarSha)) {
    Assert-True ($sha -cmatch '^[a-f0-9]{40}$') "All frozen source SHAs must be full lowercase commit IDs."
}

$repositories = [ordered]@{
    akuBrowser = [ordered]@{ path = $browserRoot; expected = $BrowserSha }
    akuBridge = [ordered]@{ path = $bridgeRoot; expected = $BridgeSha }
    akuSidecar = [ordered]@{ path = $sidecarRoot; expected = $SidecarSha }
}
foreach ($entry in $repositories.GetEnumerator()) {
    $actual = Invoke-Git $entry.Value.path @("rev-parse", "HEAD")
    Assert-True ($actual -ceq $entry.Value.expected) "$($entry.Key) HEAD differs from the frozen tuple."
    Assert-True ([string]::IsNullOrWhiteSpace((Invoke-Git $entry.Value.path @("status", "--porcelain")))) "Release source is dirty: $($entry.Value.path)"
}

$release = Read-Json $releaseManifestPath
Assert-True ($release.version -eq $ReleaseVersion) "Release manifest version differs from ReleaseVersion."
Assert-True ($release.components.akuSidecar.version -eq $SidecarVersion) "Release manifest Sidecar version differs from SidecarVersion."
Assert-True ($release.channel -eq "stable") "Release manifest must declare the stable channel."
Assert-True ($release.distribution.windows.format -ceq "installed-app-installer") "Expected an installed Windows app."
Assert-True ($release.distribution.installedApp.bridgeIdentityProfile -ceq "production-app") "Expected the internal Bridge identity."
$installerName = "AkuBrowserSetup-$ReleaseVersion-windows-x64.exe"
Assert-True ($release.distribution.windows.installer -ceq $installerName) "Unexpected Windows installer name."
Assert-True ($release.distribution.installedApp.checksumAsset -ceq "$installerName.sha256") "Unexpected checksum name."

& (Join-Path $PSScriptRoot "check.ps1") -DistributionOnly | Out-Host
if ($LASTEXITCODE -ne 0) { throw "Cross-repository release checks failed." }

if ([string]::IsNullOrWhiteSpace($OutputRoot)) {
    $OutputRoot = Join-Path $browserRoot "artifacts\stable-$ReleaseVersion-windows"
}
$OutputRoot = [IO.Path]::GetFullPath($OutputRoot)
$browserPrefix = [IO.Path]::GetFullPath($browserRoot).TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
Assert-True ($OutputRoot.StartsWith($browserPrefix, [StringComparison]::OrdinalIgnoreCase)) "OutputRoot must stay inside AkuBrowser."
Assert-True (-not (Test-Path -LiteralPath $OutputRoot)) "OutputRoot must be new: $OutputRoot"
$finalOutputRoot = $OutputRoot
$buildingRoot = "$finalOutputRoot.building"
Assert-True (-not (Test-Path -LiteralPath $buildingRoot)) "A prior incomplete stable-gate staging directory exists: $buildingRoot"
. (Join-Path $PSScriptRoot "output-lifecycle.ps1")
$outputOwnership = Start-AkuOutput -Family "windows-stable-gate" -Paths @($finalOutputRoot, $buildingRoot) -ReserveBytes 3221225472
try {
    New-Item -ItemType Directory -Path $buildingRoot | Out-Null
    $publishRoot = Join-Path $buildingRoot "publish"
    $tupleRoot = Join-Path $buildingRoot "tuple"
    & (Join-Path $PSScriptRoot "build-windows-installed-app.ps1") -OutputRoot $tupleRoot -ChromiumRoot $ChromiumRoot -C2paToolPath $C2paToolPath | Out-Host
    if ($LASTEXITCODE -ne 0) { throw "Windows installed-app build failed." }
    $tuple = Join-Path $tupleRoot "AkuBrowser-$ReleaseVersion-windows-x64-installed-app"
    & (Join-Path $PSScriptRoot "build-windows-installed-app-installer.ps1") -TupleDirectory $tuple -OutputRoot $publishRoot -NsisPath $NsisPath | Out-Host
    if ($LASTEXITCODE -ne 0) { throw "Windows installer compilation failed." }
    Assert-ExactLane $publishRoot @($installerName, "$installerName.sha256")
    $installer = Join-Path $publishRoot $installerName
    & (Join-Path $PSScriptRoot "test-windows-installed-app-installer.ps1") -TupleDirectory $tuple -InstallerPath $installer | Out-Host
    if ($LASTEXITCODE -ne 0) { throw "Windows installer verification failed." }

    $kitManifest = [ordered]@{
        schemaVersion = 2
        version = $ReleaseVersion
        sidecarVersion = $SidecarVersion
        sources = [ordered]@{ akuBrowser = $BrowserSha; akuBridge = $BridgeSha; akuSidecar = $SidecarSha }
        profile = "production-app"
        trustState = "stable-unsigned"
        publishAssets = @(
            Get-AssetRecord $buildingRoot $installer
            Get-AssetRecord $buildingRoot "$installer.sha256"
        )
    }
    Write-Utf8NoBom (Join-Path $buildingRoot "release-kit.json") ($kitManifest | ConvertTo-Json -Depth 10)
    Move-Item -LiteralPath $buildingRoot -Destination $finalOutputRoot
    Complete-AkuOutput -Id $outputOwnership -Pin
}
catch {
    Complete-AkuOutput -Id $outputOwnership -Failed
    throw
}
$kitManifest | ConvertTo-Json -Depth 10
