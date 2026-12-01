param(
    [Parameter(Mandatory)][string]$ElectronZip,
    [Parameter(Mandatory)][string]$FFmpegDir,
    [Parameter(Mandatory)][string]$LibraryNotices,
    [string]$Iscc = "$env:LOCALAPPDATA\Programs\InnoSetup7\ISCC.exe",
    [string]$OutputRoot = (Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'Livraisons')
)
$ErrorActionPreference = 'Stop'
$version = (Get-Content -Raw -Encoding UTF8 "$PSScriptRoot/package.json" | ConvertFrom-Json).version
$source = Split-Path $PSScriptRoot -Parent
$destination = Join-Path ([IO.Path]::GetFullPath($OutputRoot)) "Fuoricampo-$version-ZI"
if (Test-Path $destination) { throw "Le dossier existe déjà : $destination" }
function CheckHash($file,$expected) {
    if ((Get-FileHash -Algorithm SHA256 -LiteralPath $file).Hash -ne $expected) { throw "Empreinte inattendue : $file" }
}
$inventory = Get-Content -Raw -Encoding UTF8 "$PSScriptRoot/inventaire.json" | ConvertFrom-Json
CheckHash $ElectronZip $inventory.electronZipSha256
foreach ($name in 'ffmpeg.exe','ffprobe.exe') {
    CheckHash "$FFmpegDir/bin/$name" $inventory.ffmpegFiles.$name
}
CheckHash "$FFmpegDir/LICENSE.txt" $inventory.ffmpegFiles.'LICENSE.txt'
CheckHash $LibraryNotices $inventory.libraryNoticesSha256
$work = Join-Path ([IO.Path]::GetTempPath()) ('atelier-build-' + [Guid]::NewGuid())
$stage = Join-Path $work 'application'
$dist = Join-Path $work 'distribution'
[void][IO.Directory]::CreateDirectory($dist)
try {
    Expand-Archive -LiteralPath $ElectronZip -DestinationPath $stage
    if ((Get-Content -Raw "$stage/version").Trim() -ne $inventory.electronVersion) { throw 'Version Electron inattendue' }
    Rename-Item -LiteralPath "$stage/electron.exe" -NewName 'Atelier.exe'
    $icon = Join-Path $PSScriptRoot 'habillage/fuoricampo.ico'
    & python "$PSScriptRoot/icone-pe.py" integrer "$stage/Atelier.exe" $icon
    if ($LASTEXITCODE -ne 0) { throw "Icône de l’application non intégrée" }
    $app = New-Item -ItemType Directory -Path "$stage/resources/app"
    $tools = New-Item -ItemType Directory -Path "$stage/resources/outils"
    Copy-Item -LiteralPath "$PSScriptRoot/package.json" -Destination $app
    $hostDir = New-Item -ItemType Directory -Path "$app/windows"
    Copy-Item -LiteralPath $icon -Destination $hostDir
    foreach ($item in 'main.cjs','transport.cjs','preload.cjs','menus.cjs','sources.cjs') { Copy-Item -LiteralPath "$PSScriptRoot/$item" -Destination $hostDir }
    foreach ($item in 'atelier-local.js','exports-groupes.js','http-local.js','stockage.js','NOTICES.md','ui','moteur') {
        Copy-Item -Recurse -LiteralPath "$source/$item" -Destination $app
    }
    $logos = New-Item -ItemType Directory -Force -Path "$app/assets/logos"
    foreach ($name in 'fuoricampo.png','parlavia.png','uga.webp','lidilem.svg') {
        Copy-Item -LiteralPath "$source/assets/logos/$name" -Destination $logos
    }
    Copy-Item -LiteralPath "$PSScriptRoot/inventaire.json" -Destination "$app/ui/inventaire.json"
    Copy-Item -Recurse -LiteralPath "$PSScriptRoot/notices" -Destination "$stage/resources/notices"
    Copy-Item -LiteralPath (Join-Path (Split-Path $Iscc) 'license.txt') -Destination "$stage/resources/notices/Inno-LICENSE.txt"
    Copy-Item -LiteralPath $LibraryNotices -Destination "$tools/NOTICES.html"
    Copy-Item -LiteralPath "$PSScriptRoot/DEPENDANCES.md" -Destination "$stage/DEPENDANCES.md"
    Copy-Item -LiteralPath "$FFmpegDir/LICENSE.txt" -Destination "$tools/COPYING.txt"
    foreach ($name in 'ffmpeg','ffprobe') {
        $exe = "$tools/$name.exe"
        Copy-Item -LiteralPath "$FFmpegDir/bin/$name.exe" -Destination $exe
        CheckHash $exe $inventory.ffmpegFiles."$name.exe"
        $versionLines = & $exe -version
        if ($LASTEXITCODE -ne 0 -or $versionLines[0].Split(' ')[2] -ne $inventory.ffmpegVersion) { throw "Version inattendue : $name" }
        $config = & $exe -hide_banner -buildconf 2>&1 | Out-String
        if ($LASTEXITCODE -ne 0 -or $config -match '--enable-nonfree' -or $config -notmatch '--enable-libx264') { throw "Configuration inattendue : $name" }
        [IO.File]::WriteAllText("$tools/$name-buildconf.txt",$config)
        $license = & $exe -L | Out-String
        if ($LASTEXITCODE -ne 0 -or $license -notmatch 'General Public License') { throw "Licence inattendue : $name" }
        [IO.File]::WriteAllText("$tools/$name-licence.txt",$license)
    }
    foreach ($entry in $inventory.components) {
        foreach ($notice in $entry.notices) {
            if (-not (Test-Path -LiteralPath (Join-Path $stage $notice) -PathType Leaf)) { throw "Notice absente : $notice" }
        }
    }
    & $Iscc /Qp "/DAtelierVersion=$version" "/DStage=$stage" "/DOutput=$dist" "$PSScriptRoot/atelier.iss"
    if ($LASTEXITCODE -ne 0) { throw "Échec de compilation Inno Setup ($LASTEXITCODE)" }
    $name = "Fuoricampo-$version-Setup-x64.exe"
    & python "$PSScriptRoot/icone-pe.py" verifier-setup "$dist/$name" $icon
    if ($LASTEXITCODE -ne 0) { throw "Icône du setup non vérifiée" }
    $sha = (Get-FileHash -LiteralPath "$dist/$name" -Algorithm SHA256).Hash.ToLowerInvariant()
    [IO.File]::WriteAllText("$dist/SHA256.txt","$sha  $name" + [Environment]::NewLine)
    Copy-Item -LiteralPath "$PSScriptRoot/MEMO-ZI.md" -Destination $dist
    [void][IO.Directory]::CreateDirectory($OutputRoot)
    # Copier dans un dossier frère pour hériter des droits de la livraison.
    $stagingName = '.fuoricampo-' + [Guid]::NewGuid()
    $publication = Join-Path ([IO.Path]::GetDirectoryName($destination)) $stagingName
    [void][IO.Directory]::CreateDirectory($publication)
    try {
        foreach ($file in $name,'SHA256.txt','MEMO-ZI.md') {
            [IO.File]::Copy((Join-Path $dist $file),(Join-Path $publication $file))
        }
        CheckHash (Join-Path $publication $name) $sha
        [IO.Directory]::Move($publication,$destination)
    } finally {
        if ([IO.Directory]::Exists($publication)) {
            foreach ($file in $name,'SHA256.txt','MEMO-ZI.md') {
                [IO.File]::Delete((Join-Path $publication $file))
            }
            [IO.Directory]::Delete($publication)
        }
    }
    Write-Output "$destination/$name"
} finally {
    $resolved = [IO.Path]::GetFullPath($work)
    if ([IO.Path]::GetDirectoryName($resolved) -eq [IO.Path]::GetTempPath().TrimEnd('\') -and
        [IO.Path]::GetFileName($resolved) -match '^atelier-build-[a-f0-9-]{36}$') {
        Remove-Item -Recurse -Force -LiteralPath $resolved
    }
}
