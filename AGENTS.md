# AGENTS

Bu repo `hakanumutbey` GitHub profil reposu ve ayni zamanda `https://hakorocks.akadal.tr` uzerinde yayinlanacak Hakorocks Studio web sitesidir.

## Temel hedef

- Site basligi ve marka adi `Hakorocks Studio` olarak korunmali.
- Site Hakan Umut Akadal'in portfolyosu, oyun vitrini ve proje merkezi gibi davranmali.
- Icerik dili oncelikle Turkce olmali.
- Tasarim modern, oyun odakli, profesyonel ve arkadaslarla paylasmaya uygun etkileyici bir vitrin olarak kalmali.

## Klasor kurallari

- `src/` ana Hakorocks Studio web sitesidir.
- `oyunlar/` tarayicidan oynanabilen oyun kaynaklari icindir.
- `projeler/` yeni web projeleri, deneyler ve uygulamalar icindir.
- `scripts/build-games.mjs` oyunlarin `dist/oyunlar/` altina nasil hazirlandigini belirler.
- `dist/` ve `node_modules/` commitlenmemelidir.

## Yayin ve build

- Coolify bu repoyu `docker-compose.yml` ile Docker Compose olarak calistirir.
- Uretim imaji `Dockerfile` ile build edilir; `server.mjs` statik dosyalari ve canli API'yi sunar.
- `docker-compose.yml` host port bind etmemeli; Coolify reverse proxy icin sadece container portu expose edilmelidir.
- `main` branch'e push sonrasi Coolify otomatik yayin alacak sekilde dusunulmelidir.
- Degisikliklerden sonra mumkunse `npm run build` calistirilip dogrulanmalidir.

## Yeni oyun ekleme

- Yeni oyun `oyunlar/yeni-oyun-adi/` altina eklenmelidir.
- Oyun tarayicida dogrudan acilabilmelidir.
- Ana sayfadaki oyun vitrini icin `src/main.js` icindeki `games` listesine kart eklenmelidir.
- Oyun Vite veya baska build istiyorsa `scripts/build-games.mjs` guncellenmelidir.
- Oyun linkleri canli sitede `/oyunlar/yeni-oyun-adi/` seklinde calismalidir.

## Dil secici (Turkce / English)

- Her oyunda sol altta TR/EN dugmesi vardir. `scripts/build-games.mjs` her oyun `index.html`'ine `<head>` basinda `/dil/dil.js`, `/dil/ortak-en.js` ve varsa `/dil/oyunlar/<oyun-adi>.js` ekler.
- `public/dil/dil.js` calisma aninda ceviri yapar: DOM metinleri, `placeholder`/`title` gibi ozellikler, canvas `fillText`, `alert`/`confirm`, `document.title`. Secilen dil `localStorage` `hakorocks-dil` anahtarinda durur ve degistirilene kadar butun oyunlarda gecerlidir.
- Sozlukler `public/dil/oyunlar/<oyun-adi>.js` icindedir: `HakoDil.add({ "Turkce": "English" })`, degiskenli metinler icin `{0}` kaliplari (`"Skor: {0}": "Score: {0}"`). `<b>` gibi etiketlerle bolunmus cumleler icin `HakoDil.addHtml({ "ogenin duz metni": "English <b>HTML</b>" })`.
- Kisi, karakter, robot, arac, sehir, gezegen ve diger yer adlari ile oyun adlari cevrilmez (Hakan'in istegi). Gercek Dunya ve Ay Ingilizcede Earth / Moon olur.
- Kendi coklu dil sistemi olan oyun (`robot-avcisi`) sozluk yerine `hakorocks-dil` anahtarini okur; `<html data-dil-yenile>` dil degisince sayfayi yeniler.
- Oyuncu sohbetleri cevrilmez (`data-no-ceviri` veya `translate="no"`).
- Yeni oyun eklenince `public/dil/oyunlar/<oyun-adi>.js` sozlugu da yazilmalidir. Tarayici konsolunda EN secikken `HakoDil.eksik()` cevrilmemis Turkce metinleri listeler.

## Yeni proje ekleme

- Yeni proje `projeler/proje-adi/` altina eklenmelidir.
- Ana sitede gosterilecekse `src/main.js` icindeki `projects` listesi guncellenmelidir.
- Proje build veya statik kopya istiyorsa build akisi bozulmadan eklenmelidir.

## Dikkat edilmesi gerekenler

- Mevcut oyunlar: `annenden-kac`, `bardak`, `essiz-zindan`, `skeleton-wars`, `rhgpo`, `siyah-adam`, `vale`, `robot-avcisi`, `birlesim-arenasi`, `hentw`, `hentw2`, `hentw3`, `hentw-premium`, `siber-polis`, `space-arena`, `2d-car-simulator`, `yaris-sehri`, `hako-vurus`, `uzay-yarisi`, `isin-savasi` (cok oyunculu arena; WebSocket yolu `/isin-savasi`), `beyaz-bardak` (3D macera + parti modu; beyaz bardak olarak gorev yap, Atatürk'lü Bardağı bul, caddeden kac, zombi bardaklari ez; WebSocket yolu `/beyaz-bardak`), `make-city` (3D sehir kurma; Sonsuz Para ve Ekonomi modlari, kayit sistemi), `ejderha-ucus` (3D ejderha ucusu; yuzuk parkuru, ates nefesi, GLB model yukleme), `karanlik-labirent` (3D cok oyunculu karanlik labirentten kacis; el feneri, 3 ortak altin anahtar, kilitli cikis kapisi, 2 dakikada bir gizli lanet rotasyonu; WebSocket yolu `/karanlik-labirent`), `in-a-space` (Three.js 3D uzay macerasi; 4 perde, Breath of the Wild tarzi arayuz, serbest ucus, sonda Dunya'da dolasma, secmeli diyalog, kazmayla madencilik + atolye, muzik `muzik/standart.m4a`; kaynak deposu `hakanumutbey/in-a-space`), `in-a-space-2` (Three.js 3D hikaye macerasi, 22 bolum; God of War referansli arayuz, ucuncu sahis kamera, secimli diyalog ve 5 son, ATLAS'in ici, Roblox tarzi kendi mobil kontrolleri `mobile.js`; kaynak deposu `hakanumutbey/in-a-space-2`), `kayip-odalar` (Three.js 3D kacis oyunu, 4 bolum), `vipend-3d` (Three.js Portal tarzi bulmaca FPS, 5 bolum), `uc-robot` (Uc Robot: Reaktor Krizi; Three.js 3 kisilik co-op, kor/sagir/dilsiz robotlar, oda kodlu; WebSocket yolu `/uc-robot`, oyun mantigi host tarayicisinda, sunucu sadece aktarir).
- PC oyunu `ultimate-car-drive` (Godot, indirme `/indir/ultimate-car-drive/`): online yaris relay'i `server.mjs` icinde, WebSocket yolu `/ultimate-car-drive` (oda kodlu; JSON kontrol + ikili konum paketleri, ilk bayt hedef/gonderen id).
- PC oyunu `zaman-saati` (Godot 3D hikaye macerasi; indirme `/indir/zaman-saati.zip`, otomatik guncelleme `/indir/zaman-saati/`).
- PC oyunu `zaman-saati-2` (Zaman Saati 2: Parcalanma, devam oyunu; indirme `/indir/zaman-saati-2.zip`, otomatik guncelleme `/indir/zaman-saati-2/`).
- PC oyunu `in-a-space-3` (IN A SPACE 3: Oteki Evren; Godot, kokpitten ucus + it dalasi + gezegene inis; indirme `/indir/in-a-space-3.zip`, otomatik guncelleme `/indir/in-a-space-3/`).
- PC oyunu `denizdeki-yasam` (Denizdeki Yasam; Godot birinci sahis gerilim, dedenin denizaltisi Marti, panel duvari; 15 bolum planli; indirme `/indir/denizdeki-yasam.zip`, kaynak `temp/denizdeki-yasam`).
- PC uygulamasi `Hakorocks Launcher` (Godot; kaynak `temp/hakorocks-launcher`, cikarma `release.ps1 -Version N`): kurulum `/indir/hakorocks-launcher-kurulum.exe`, uygulama `/indir/hakorocks-launcher.zip`, surumu `public/indir/launcher/ayar.json`. Oyun listesi her build'de `scripts/build-launcher-catalog.mjs` ile `src/main.js`'ten `/indir/launcher/katalog.json` olarak uretilir; Launcher oyunlari `/indir/<oyun>.zip` adresinden indirir, bu zip adlari degismemeli. Indirme sayfasi `public/launcher/` (sitede `/launcher/`, Hakan'in neon mavi tasarimi); ana sayfadaki kart ve "Launcher indir" dugmeleri `src/launcher-promo.js`.
- Launcher hesap/arkadas API'si `server.mjs` icinde `/api/launcher/*` (`handleLauncherApi`): site hesaplarini authToken ile kullanir, sitenin sessionId bagina dokunmaz. Oyuncularin cogu cocuk: Launcher mesajlari SADECE `LAUNCHER_QUICK` listesinden sira numarasidir; serbest metin alani eklemeyin. Mesaj ve cagri sadece kabul edilmis arkadaslar arasinda. Cagri, Ultimate Car Drive'i `--hako-host/--hako-join=<5 harfli kod>` ile acar; UCD relay'inin `create` mesaji istenen kodu (`code`) kabul eder.
- Launcher Store Mini (v4): `scripts/build-launcher-catalog.mjs` her build'de `dist/oyunlar/<mini>`'i `/indir/mini/<oyun>.zip` yapar (`oyunlar/<oyun>/**` + `dil/`), surumu dosya ozeti. Launcher oyunu kendi yerel sunucusundan (`http://127.0.0.1:47821`) tarayicida acar; `handleApi` bu yerel adreslere (`127.0.0.1/localhost:4782x`) CORS izni verir. Basarim adlari `scripts/launcher-basarimlar.json` (oyun basina 5; yeni oyun eklenince buraya da ekleyin, Windows 10'da cikmayan yeni emojileri kullanmayin). Launcher haberleri `public/indir/launcher/haberler.json`. `/api/launcher/state` seviye ve rozetleri `account.launcher`'a yazar. Site bunları `src/launcher-profile.js` ile gösterir: hesap sayfasında seviye halkası ve 14 rozet, arkadaş sıralaması (yalnız arkadaşlar), oyun detayında 5 başarım (koşullar Launcher'daki `awards.gd` ile aynı tutulmalı) ve ana sayfada son 3 haber. Bütün haberler `public/haberler/` sayfasında (`/haberler/`).
- Oyun indirme (2026-12-23): Windows'ta bilgisayar oyunları siteden inmez, `needsLauncher(game)` düğmeyi `/launcher/` sayfasına götürür; Launcher'ı olmayan Mac ve Linux'ta zip bağlantısı kalır. `games` içindeki `download` alanlarını silmeyin, Launcher kataloğu oradan okur.
- Oyuncu kaydı (Launcher v5): `/api/launcher/state` içindeki `kayit: 1` ve `/api/launcher/achieved`, oyuna giriş, çıkış ve başarımları `launcher-kayit.json`'a yazar (90 gün). `/api/oyuncular/export` yönetici şifresiyle verir; `scripts/oyunculari-indir.ps1` bilgisayardaki klasöre yazar (Yönetici Odası sitede yok). Bu kayda ŞİFRE, şifre özeti, IP ya da gerçek ad eklemeyin (oyuncuların çoğu çocuk).
- Yılbaşı süsleri: `src/yilbasi.js` + `src/yilbasi.css` (kar, kart üstü kar, kardan adamlar). Her yıl 20 Aralık - 7 Ocak arası kendiliğinden açılır; başka günlerde `?kar=1` ile denenir. Süsler sadece `html.yilbasi` altında yazılır. Hediye avı `src/yilbasi-hediye.js`: 10 hediye, 7'si kardan adamlı kartların (`5n + 2`, CSS ile aynı kural) oyun penceresinde. Oyun sırası değişirse hediyeler yeni kardan adamlara taşınır.
- Mevcut projeler: `sesli-parti` (yakinlik sesli sohbet; WebSocket yolu `/sesli-parti`, canli adres `/projeler/sesli-parti/`).
- Oyunlarin browser erisimi bozulmamalidir.
- Root `README.md` GitHub profil karşılama ekranidir; sik, Turkce ve proje durumunu anlatan bir vitrin olarak korunmalidir.
- Buyuk refactor yerine calisan yapiyi koruyan net ve odakli degisiklikler tercih edilmelidir.
