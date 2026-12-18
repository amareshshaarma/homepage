# Optional FFmpeg web-optimization script for localized MP4s
# Preserves originals in Videos/localized-source/ and encodes web-ready faststart MP4s into Videos/localized/
# Requires ffmpeg in PATH (or WinGet Gyan.FFmpeg package location).
param([switch]$SkipExisting)

$ffCmd = Get-Command ffmpeg -ErrorAction SilentlyContinue
$ffmpegExe = if ($ffCmd) {
  $ffCmd.Source
} else {
  Get-ChildItem -Path "$env:LOCALAPPDATA\Microsoft\WinGet\Packages" -Filter "ffmpeg.exe" -Recurse -ErrorAction SilentlyContinue |
    Select-Object -First 1 -ExpandProperty FullName
}
if (-not $ffmpegExe) { throw "ffmpeg.exe not found in PATH or WinGet Packages." }

$srcDir = Join-Path $PSScriptRoot "..\Videos\localized-source"
$outDir = Join-Path $PSScriptRoot "..\Videos\localized"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$map = [ordered]@{
  "Spider-Man-FRND-English-Localized.mp4"   = "en.mp4"
  "Amaresh frndly Spider-Man.mp4"           = "hi.mp4"
  "Spider-Man-FRND-Tamil-Localized.mp4"     = "ta.mp4"
  "Spider-Man-FRND-Telugu-Localized.mp4"    = "te.mp4"
  "Spider-Man-FRND-Kannada-Localized.mp4"   = "kn.mp4"
  "Spider-Man-FRND-Malayalam-Localized.mp4" = "ml.mp4"
}

foreach ($kv in $map.GetEnumerator()) {
  $inFile = Join-Path $srcDir $kv.Key
  $outFile = Join-Path $outDir $kv.Value
  if ($SkipExisting -and (Test-Path $outFile) -and ((Get-Item $outFile).Length -lt 100MB)) {
    Write-Host "Skipping already compressed $($kv.Value)..."
    continue
  }
  if (Test-Path $inFile) {
    Write-Host "Encoding $($kv.Value) from $($kv.Key)..."
    & $ffmpegExe -y -loglevel error -stats -i $inFile `
      -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p `
      -vf "scale='min(1080,iw)':-2" `
      -c:a aac -b:a 128k -ac 2 `
      -movflags +faststart `
      $outFile
    if ($LASTEXITCODE -ne 0) { throw "FFmpeg failed encoding $($kv.Value) ($LASTEXITCODE)" }
  }
}
