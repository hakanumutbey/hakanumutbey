# Hakorocks şikayetlerini bilgisayara indirir (Yönetici Odası siteden kalktı).
# Çalıştır:  powershell -ExecutionPolicy Bypass -File scripts\sikayetleri-indir.ps1
# Yönetici şifresini sorar, şikayetleri Masaüstü\hakorocks-sikayetler.txt dosyasına yazar.

$site = "https://hakorocks.akadal.tr"
$secure = Read-Host "Yönetici şifresi" -AsSecureString
$plain = [Runtime.InteropServices.Marshal]::PtrToStringBSTR([Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure))
$body = @{ password = $plain } | ConvertTo-Json -Compress
$plain = $null

try {
  $result = Invoke-RestMethod -Method Post -Uri "$site/api/reports/export" -ContentType "application/json; charset=utf-8" -Body ([Text.Encoding]::UTF8.GetBytes($body))
} catch {
  Write-Host "Olmadı: şifre yanlış olabilir ya da 10 saniye beklemen gerekiyor." -ForegroundColor Red
  exit 1
}

$lines = @("Hakorocks şikayetleri — indirildi: $(Get-Date -Format 'yyyy-MM-dd HH:mm')", "")
if (-not $result.reports -or $result.reports.Count -eq 0) {
  $lines += "Hiç şikayet yok."
} else {
  foreach ($r in $result.reports) {
    $lines += "[$($r.createdAt)] @$($r.targetNickname)  (şikayet eden: $($r.reporterName), durum: $($r.status))"
    $lines += "    $($r.note)"
    $lines += ""
  }
}

$file = Join-Path ([Environment]::GetFolderPath("Desktop")) "hakorocks-sikayetler.txt"
$lines | Out-File -FilePath $file -Encoding utf8
Write-Host "$($result.reports.Count) şikayet kaydedildi: $file" -ForegroundColor Green
