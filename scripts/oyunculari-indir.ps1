# Hakorocks oyuncu kayıtlarını bilgisayara indirir: her oyuncuya bir klasör, içinde oyun-kaydi.txt.
# Çalıştır:  powershell -ExecutionPolicy Bypass -File scripts\oyunculari-indir.ps1
# Yönetici şifresini sorar. Oyuncuların şifreleri gelmez: site de onları bilmez.
param(
  [string]$Site = "https://hakorocks.akadal.tr",
  [string]$Klasor = (Join-Path $env:USERPROFILE "Downloads\Hakorocks Oyuncular"),
  [securestring]$Parola
)
$ErrorActionPreference = "Stop"

function Format-Zaman($ms) { [DateTimeOffset]::FromUnixTimeMilliseconds([long]$ms).LocalDateTime.ToString("dd.MM.yyyy HH:mm") }
function Format-Sure($sn) {
  $s = [Math]::Max(0, [int]$sn)
  if ($s -lt 60) { return "$s saniye" }
  $m = [int][Math]::Round($s / 60)
  if ($m -lt 60) { return "$m dakika" }
  $t = "$([Math]::Floor($m / 60)) saat"
  if ($m % 60) { $t += " $($m % 60) dakika" }
  return $t
}
# Windows'ta klasör adı olamayan karakterler ve özel adlar (CON, NUL...).
function Get-KlasorAdi($ad) {
  $n = ([string]$ad -replace '[<>:"/\\|?*\x00-\x1f]', '_' -replace '[. ]+$', '').Trim()
  if (-not $n) { $n = "oyuncu" }
  if ($n -match '^(con|prn|aux|nul|com\d|lpt\d)(\.|$)') { $n = "_$n" }
  return $n
}

if (-not $Parola) { $Parola = Read-Host "Yönetici şifresi" -AsSecureString; $elle = $true }
$plain = (New-Object Net.NetworkCredential("", $Parola)).Password
$body = @{ password = $plain } | ConvertTo-Json -Compress
$plain = $null

try {
  $result = Invoke-RestMethod -Method Post -Uri "$Site/api/oyuncular/export" -ContentType "application/json; charset=utf-8" -Body ([Text.Encoding]::UTF8.GetBytes($body))
} catch {
  $kod = 0
  if ($_.Exception.Response) { $kod = [int]$_.Exception.Response.StatusCode }
  $neden = switch ($kod) {
    403 { "şifre yanlış. 10 saniye bekleyip tekrar dene." }
    429 { "10 saniye bekleyip tekrar dene." }
    404 { "site bunu henüz bilmiyor, önce yeni sürümün yüklenmesi lazım." }
    default { "siteye ulaşılamadı." }
  }
  Write-Host "Olmadı: $neden" -ForegroundColor Red
  if ($elle) { [void](Read-Host "Kapatmak için Enter'a bas") }
  exit 1
}
$body = $null

$utf8 = New-Object Text.UTF8Encoding $true
# Windows büyük/küçük harfi ayırmaz: aynı klasöre iki oyuncu düşmesin.
$dolu = New-Object 'Collections.Generic.HashSet[string]' ([StringComparer]::OrdinalIgnoreCase)
foreach ($p in @($result.oyuncular)) {
  $kok = Get-KlasorAdi $p.oyuncu
  $ad = $kok
  for ($n = 2; -not $dolu.Add($ad); $n++) { $ad = "$kok ($n)" }
  $olaylar = @($p.olaylar | Where-Object { $_ })
  $toplam = 0
  foreach ($e in $olaylar) { if ($e.tur -eq "cikis") { $toplam += [int]$e.saniye } }
  $acilis = "?"
  if ($p.kayitTarihi) { try { $acilis = ([DateTimeOffset]::Parse($p.kayitTarihi, [Globalization.CultureInfo]::InvariantCulture)).LocalDateTime.ToString("dd.MM.yyyy HH:mm") } catch {} }
  $satir = @(
    "Oyuncu adı: $($p.oyuncu)"
    "Seviye: $($p.level)"
    "Rozet: $(@($p.badges | Where-Object { $null -ne $_ }).Count)"
    "Hesap açılışı: $acilis"
    "Son 90 günde oynadığı süre: $(Format-Sure $toplam)"
    "Kazandığı başarım: $(@($olaylar | Where-Object { $_.tur -eq 'basarim' }).Count)"
  )
  if ($p.oynuyor) { $satir += "Şu an oynuyor: $($p.oynuyor)" }
  $satir += "Bu dosya yazıldı: $((Get-Date).ToString('dd.MM.yyyy HH:mm'))", "", "--- OYUN KAYDI ---"
  if (-not $olaylar.Count) { $satir += "Henüz kayıt yok." }
  foreach ($e in $olaylar) {
    $z = Format-Zaman $e.zaman
    if ($e.tur -eq "giris") { $satir += "$z  ▶ $($e.oyun) oyununa girdi" }
    elseif ($e.tur -eq "cikis") { $satir += "$z  ■ $($e.oyun) oyunundan çıktı ($(Format-Sure $e.saniye) oynadı)" }
    else { $satir += "$z  ★ Başarım kazandı: $($e.basarim) ($($e.oyun))" }
  }
  $dir = [IO.Path]::Combine($Klasor, $ad)
  [void][IO.Directory]::CreateDirectory($dir)
  [IO.File]::WriteAllText([IO.Path]::Combine($dir, "oyun-kaydi.txt"), ($satir -join "`r`n") + "`r`n", $utf8)
}

Write-Host "Tamam! $($dolu.Count) oyuncu yazıldı: $Klasor" -ForegroundColor Green
if ($elle) { [void](Read-Host "Kapatmak için Enter'a bas") }
