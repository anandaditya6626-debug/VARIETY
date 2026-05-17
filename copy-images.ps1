$brainPath = "$env:USERPROFILE\.gemini\antigravity\brain\0909b809-942d-4c0a-a2f5-61a701ee9349"
$destPath  = "d:\VARIETY SHOP\public\images\photography"

$map = @{
  "ruby_lehenga_1779011470965.png"     = "ruby-lehenga.png"
  "ivory_kurta_men_1779011548790.png"  = "ivory-kurta-men.png"
  "purple_anarkali_1779011627879.png"  = "purple-anarkali.png"
  "kids_kurta_rainbow_1779012050539.png" = "kids-kurta.png"
}

foreach ($src in $map.Keys) {
  $srcFull = Join-Path $brainPath $src
  $dstFull = Join-Path $destPath $map[$src]
  if (Test-Path $srcFull) {
    Copy-Item -Path $srcFull -Destination $dstFull -Force
    Write-Host "✅ Copied $($map[$src])"
  } else {
    Write-Host "❌ NOT FOUND: $srcFull"
  }
}

Write-Host "Done."
