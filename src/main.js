import "./intro.js";
import "./styles.css";
import "./polish.css";
import "./polish.js";
import "./download-screen.js";
import { renderLauncherPromo, launcherDownloadButton } from "./launcher-promo.js";
import { renderLauncherAchievements, renderLauncherLevelCard, renderFriendLeaderboard, levelChip, fillHomeNews } from "./launcher-profile.js";
import { renderPlayerLogSection, savePlayerLogs } from "./admin-oyuncular.js";
import {
  BUILD_VERSION,
  communityEvents,
  devDiaryEntries,
  developerBlogPosts,
  gameExtras,
  musicOptions,
  notificationCards,
  randomTasks,
  seasonInfo,
  surpriseBoxes,
  tournamentCalendar,
  upcomingUpdateCards,
  voteOptions,
} from "./studio-roadmap.js";

const games = [
  {
    // Satılık oyun (Hakan, 2026-12-10): şimdilik sadece "Çok yakında" kartı, indirme yok.
    slug: "sonsuz-kitap",
    title: "Sonsuz Kitap",
    path: "/",
    type: "3D Macera & Gizlilik",
    status: "Çok yakında",
    description: "Kaledeki sonsuz sayfalı kitap çalındı ve herkes seni suçluyor. Küçük, paslı robot Fener ol: zindandan kaç, görünmeden ilerle, beş kapının ardında Hırsız'ın izini sür.",
    longDescription: "Sonsuz Kitap — Hakorocks Studio'nun ilk büyük oyunu. Gece Kalesi'nin kütüphanesinde her sayfasında bir dünya yazılı, sonsuz sayfalı bir kitap vardı. Bir gece saatler geri saydı, kapkara bir siluet belirdi ve kitap yok oldu. Geriye yalnızca senin görebildiğin ayak izleri kaldı. Muhafızlar seni zindana attı. Sökülebilen elinle anahtarı kap, uyuyan muhafızın yanından eğilerek geç, devriyeden fıçılara saklan. Meydanda kimseye görünmemelisin; görülürsen kovalamaca başlar, yakalanırsan yine zindan! Beş kapı, beş dünya: Saat Kulesi, Donmuş Kütüphane, Kum Harabeleri, Batık Şehir ve Silinmiş Sayfa. Ve sonunda Hırsız'la yüz yüze geleceksin. Gerçekçi 3D, bilgisayar ve telefon için.",
    accent: "amber",
    controls: "WASD yürü, fare bak, Boşluk zıpla, C eğil, F göz feneri, E etkileşim, Q elini sök, Esc menü (gamepad de olur)",
    mobileStatus: "Bilgisayar + telefon",
    mobileNote: "Bilgisayar ve telefon için geliyor.",
    achievements: ["Kitabın çalınışını gör", "Zindandan kaç", "Hırsız'ın izlerini bul"],
    updates: ["Bölüm 1 (Zindan) yapıldı. Oyun henüz yayında değil: çok yakında!"],
    stockBase: 200,
    brandNew: true,
  },
  {
    // Hakan'ın denizaltı oyunu (2026-12-18): 15 bölüm planlı, bölüm bölüm yayınlanır.
    slug: "denizdeki-yasam",
    title: "Denizdeki Yaşam",
    path: "/oyunlar/denizdeki-yasam/",
    type: "3D Gerilim & Keşif",
    status: "Bilgisayar oyunu",
    download: "/indir/denizdeki-yasam.zip?v=10",
    downloadSize: "37 MB",
    description: "Deden otuz yıl önce denizaltısı Martı ile okyanusta kayboldu. Dün gece Martı limana geri geldi... ama içinde kimse yoktu. 15 bölümün hepsi yayında: Martı'yı sür, panelleri as, katlar yap ve dedeni bul. İki son var!",
    longDescription: "Denizdeki Yaşam — birinci şahıs gerilim ve keşif oyunu. Deden Rıza otuz yıl önce Martı adlı küçük denizaltısıyla okyanusa açıldı ve bir daha dönmedi. Dün gece Martı, motoru kapalı olduğu halde kendi kendine limana geri geldi. Sisli bir gecede iskeleye in: Martı'nın her yeri yosun tutmuş, önce kazıyıp temizlemen lazım. Suyun altından gelen üç vuruş, koyda yüzeye çıkan dev bir sırt, zincirli ve üstünde AÇMA yazan bir kapak, kulübeye kadar gelen ıslak ayak izleri... Denizaltının arkasındaki PANEL DUVARI'na bulduğun panelleri as: Güç, Projektör, ileride plazma silahı, otopilot ve daha fazlası. Etraftaki eşyaları topla, ileride yeni katlar yapacaksın. Ve dedenin teybini dinle. 2. bölüm SIĞ RESİFLER'de Martı bir resifin dibinde durur: dedenin dalış takımını giy, dışarı yüz, havan bitmeden kabarcık bacalarından nefes al, yeşil işaretçiyi izleyip batık balıkçı teknesi YILDIZ'a ulaş. Köpekbalığından uzun yosunların arasına saklan, çökmüş kamaradan projektör panelini sök... ve çukurun içinden sana bakan dev sarı gözü gör. 3. bölümden sonra Martı'nın kumandasına sen geçiyorsun: mercan labirenti, fener adası ve Nuri Usta, köpekbalıklı yosun ormanı ve plazma silahı, yalancı ışıklı gemi mezarlığı, seni avlayan kara denizaltı KARA KANCA, buz tavanının altındaki laboratuvar, patlayan volkan bacaları, ışıklı çukurda yaralı bir yavru, ışıkla açılan kayıp şehir, çöken bir tünelden turboyla kaçış, dedenin cam kubbeli evi, AÇMA kapağının sırrı ve sonunda Derinlerin Bekçisi. Eşya toplayıp Martı'ya yeni katlar yap: atölye, laboratuvar, akvaryum. Sondaki seçim her şeyi değiştirir: iki farklı son var. 15 bölümün hepsi yayında. Godot ile yapılmış bilgisayar oyunu: indir, zip'i aç, exe'ye çift tıkla; güncellemeleri kendisi alır.",
    accent: "cosmos",
    controls: "WASD yürü/yüz, fare bak, Shift koş, Space zıpla (suda yukarı), C suda aşağı, E kullan (yosun kazırken basılı tut), F el feneri, Esc duraklat. Martı'yı sürerken: W/S gaz, A/D ve fare dön, Space/C yukarı-aşağı, F projektör, sol tık plazma, Shift turbo, E kalk. Xbox ve PlayStation kolu da olur: sol çubuk yürü, sağ çubuk bak, A yukarı, B aşağı, X kullan, Y el feneri. Dokunmatik ekranda: solda sürükle yürü, sağda sürükle bak, sağ altta yakınındaki şeye göre değişen en çok 3 düğme",
    mobileStatus: "Mobilde oynanmaz",
    mobileNote: "Bilgisayar oyunu: İndir'e bas, zip'i aç, Denizdeki Yasam.exe'ye çift tıkla. Tarayıcıda değil, Windows'ta çalışır.",
    achievements: ["Martı'yı yosunlardan temizle", "Güç panelini panel duvarına as", "Dedenin teybini dinle", "Dalış takımını giy", "Batık YILDIZ'ı bul", "Köpekbalığından yosunlara saklan", "Çukurdaki gözü gör", "Projektör panelini as", "Mercan labirentinden çık", "Feneri yak", "Köpekbalıklarını plazmayla kov", "Kara Kanca'dan gizlen", "Laboratuvar katını yap", "Işık'ı iyileştir", "Kayıp Şehir'in kapısını aç", "Akvaryum katını yap", "Çöken tünelden kaç", "Dedenin evine gir", "AÇMA kapağını aç", "İyi sonu bul", "Kötü sonu da gör", "15 sayfanın hepsini bul", "Bütün eşyaları topla"],
    updates: ["v10: Mercan Labirenti'nde sonar panelini aldıktan sonra yarıktaki kayaların içine sıkışıp hareket edemiyordun ve havan bitiyordu. Kayaların çarpışması düzeltildi (bütün bölümlerde). Yüzerken bir yere sıkışırsan oyun seni 2 saniye içinde serbest bir yere alıyor. Kayıttan devam edince sonar, plazma, kalkan ve turbo panellerinin asma yuvası artık çıkıyor.", "v9: 1. bölümde kancadaki anahtar alınamıyordu: anahtar görünüyordu ama önünde görünmez bir duvar vardı. Düzeltildi. Ayrıca duvara yakın duran eşyalar ve panel yuvaları artık daha kolay seçiliyor.", "v8: Ana menüde bazı düğmelere basılamıyordu (Yeni oyun, Devam et, Bölüm seç): ekranın ortasındaki görünmez bir yazı kutusu tıklamaları yutuyordu. Düzeltildi, artık hepsine basılıyor.", "v7: Dokunmatik kontroller! Dokunmatik ekranlı bilgisayarda ekrana dokununca açılır: solda parmağını sürükle yürü, sağda sürükle etrafına bak. Ekranı doldurmasın diye sağ altta en çok 3 düğme var ve yakınında ne varsa ona göre değişiyor: eşyanın yanındaysan Al, yosunun yanındaysan Kazı, Martı'yı sürerken Yukarı, Aşağı, Ateş ve Kalk. Tam bakmasan da en yakın şeyi kendisi seçer.", "v6: Artık güncellemeler kendiliğinden geliyor! Oyun açılırken yeni sürüm var mı bakıyor, sadece değişen kısmı indiriyor (yarım MB) ve kendini yeniden açıyor. Zip'i bir daha indirmene gerek yok. (v5'teki güncelleyici çalışmıyordu, v5'i indirdiysen bir kez daha indir.)", "v4: Ana menü büyük ekranlarda bozuk görünüyordu (başlık yoktu, düğmeler sol üst köşeye kaymıştı), düzeltildi.", "v3: OYUN TAMAMLANDI! 3-15. bölümler hepsi birden: Martı'yı artık sen sürüyorsun (gaz, dönüş, yukarı-aşağı, gövde hasarı). Sonar, plazma, kalkan ve turbo panelleri; 2. kat atölye, 3. kat laboratuvar, 4. kat akvaryum. Müren balıkları, fener balıkları, köpekbalıkları, denizanaları, avcı denizaltı KARA KANCA, buz, lav, kayıp şehir, çöken mağara, dedenin evi, Bekçi'nin yavrusu Işık ve Derinlerin Bekçisi. Bölüm seçme ekranı ve iki farklı son.","v2: 2. Bölüm SIĞ RESİFLER! Dalış takımı ve yüzme, oksijen tüpü ve kabarcık bacaları, mercanlar, balık sürüleri, yosun ormanı, devriye gezen köpekbalığı (ısırırsa hava kaçar!), batık balıkçı teknesi YILDIZ, dedenin 2. sayfası, projektör paneli, çukurdaki dev göz ve tepeden geçen gölge. Ana menüde bölüm seçimi. Eski bilgisayarlarda daha akıcı. Sıradaki: 3. Bölüm Mercan Labirenti", "İlk sürüm (v1): 1. Bölüm LİMAN! Sisli gece limanı, yosunlu Martı, kazıyıcı, suyun altından gelen vuruşlar, dev sırt, Martı'nın içi, zincirli kapak, kulübe ve mavi sandık, sönen ışıklar ve ıslak izler, panel duvarı, dedenin teybi ve otopilot. Sıradaki: 2. Bölüm Sığ Resifler"],
    stockBase: 160,
    brandNew: true,
  },
  {
    slug: "uc-robot",
    title: "Üç Robot: Reaktör Krizi",
    path: "/oyunlar/uc-robot/",
    type: "3D Co-op Bulmaca",
    status: "Oynanabilir",
    description: "3 arkadaş, 3 bozuk robot, 1 patlamak üzere reaktör! Bip göremiyor, Zıp duyamıyor, Tık konuşamıyor. Birlikte konuşup işaret edip kafaya şişe fırlatarak reaktörü durdurun!",
    longDescription: "Üç Robot: Reaktör Krizi — 3 kişilik online co-op 3D bulmaca oyunu. Hako Uzay İstasyonu'na meteor çarptı ve üç bakım robotunun birer parçası bozuldu. BİP'in kamerası bozuk: her şeyi gri ve bulanık görüyor ama makas eli sadece onda, kabloları o kesiyor. ZIP'ın mikrofonu bozuk: hiçbir şey duymuyor (gelen chat mesajlarını göremiyor) ama renkleri görüp Bip'e ne yapacağını yazıyor. TIK'ın hoparlörü bozuk: konuşamıyor ve Kitap Kabini'nden kontrol panelini göremiyor ama kurtarma kitabı onda; Zıp'ın anlattıklarına göre çözümü bulup işaret diliyle (sayılar, parmakla gösterme, kes, bas, basılı tut...) anlatıyor. Kimse yerinden kıpırdayamıyor, herkesin kendi yeri var. Renk anlatmak için renkli şişe ve tornavidaları kafalara fırlatabilirsiniz! Kablolar, büyük düğme, sembol tuşları ve bip sesi modülleri; 3 yanlışta BOOM. Bir de reaktörün üstünde yaşayan uzay tavuğu Gıdık var: modüllerin üstüne oturuyor, tokat atarsan kıskanıp kafana oturuyor, yumurtasından civciv çıkıyor. Arkada da patlama yaklaştıkça hızlanan bir asansör müziği çalıyor!",
    accent: "amber",
    controls: "Herkes kendi yerinde durur: fare bak, sol tık kes/bas/fırlat, sağ tık al/bırak, T tokat, Enter chat, Tık: Tab basılı işaret dili + B kitap, M müzik",
    mobileStatus: "Masaüstü önerilir",
    mobileNote: "Fare ve klavye gerekir; masaüstünde oynanır.",
    achievements: ["İlk reaktörü durdur", "3 seviyeyi de geç", "Gıdık'ı kovala", "Civciv çıkar", "Kafaya şişeyle renk anlat"],
    updates: ["İlk sürüm: 3 robot (kör, sağır, dilsiz), oda kodu, 4 bulmaca modülü, 3 seviye, işaret dili, kurallara uyan chat, renkli şişe/tornavida fırlatma, kafaya tokat, Gıdık tavuk ve civcivler, asansör müziği, tek başına deneme modu", "Herkesin sabit yeri var (yürümek yok); Tık Kitap Kabini'nde ve kontrol panelini göremiyor, fırlatılan şişeler rafına geri dönüyor"],
    stockBase: 150,
  },
  {
    slug: "in-a-space-3",
    title: "IN A SPACE 3: Öteki Evren",
    path: "/oyunlar/in-a-space-3/",
    type: "3D Uzay Savaşı",
    status: "Bilgisayar oyunu",
    download: "/indir/in-a-space-3.zip?v=1",
    downloadSize: "39 MB",
    description: "ATLAS'ın yeni hiper sürücüsü kontrolden çıkar, uzay yırtılır ve başka bir evrene düşersin. Kokpitten uç, Yankı Avcılarıyla it dalaşına gir, gezegenlere kendin in!",
    longDescription: "IN A SPACE 3: Öteki Evren. Bu sefer dümen sende: ATLAS'ı kokpitten uçuruyorsun. Ay yörüngesinde uçuş dersi, test halkaları ve hedef dronları; sonra hiper sürücü denemesi ters gider ve uzay yırtılır. Öteki Evren'de ikiye bölünmüş dev bir gezegen, mor-yeşil bulutsu ve mavi bir güneş var. Kırık Kuşak'ın asteroitleri arasında mor gözlü Yankı Avcılarıyla it dalaşına gir: lazerle öncü noktasına ateş et, kilitlen ve füze at. Veyra gezegeninin atmosferine alevler içinde gir, dev ışıklı mantarların üstünden uç ve Eski Platform'a in. Yürüyerek Veyralı Nuri ile tanış, halkını Yankı Vorak'ların kafeslerinden kurtar, Işık Yarığı'nda Yıldız Kristali'ni al ve Gölge Bekçi'yi yen. Kalkışta yörüngede seni dev Gölge Avcı bekliyor: önce üç motoru, sonra çekirdeği! Ve sonunda... kapkara bir ATLAS. Godot ile yapılmış bilgisayar oyunu: indir, zip'i aç, exe'ye çift tıkla; güncellemeleri kendisi alır.",
    accent: "cosmos",
    controls: "Uçuş: fare burun, W/S gaz, A/D yuvarlan, Shift hız patlaması, sol tık lazer, sağ tık füze (kilitlenince), E iniş, H basılı hiper sürücü. Yürüyüş: WASD, Shift koş, Space zıpla, G süzül, sol tık balyoz, sağ tık nişan + sol tık fırlat, R çağır, C yuvarlan, Q BİP, E etkileşim, 1/2 seçim, Esc duraklat, F11 tam ekran",
    mobileStatus: "Mobilde oynanmaz",
    mobileNote: "Bilgisayar oyunu: İndir'e bas, zip'i aç, IN A SPACE 3.exe'ye çift tıkla. Tarayıcıda değil, Windows'ta çalışır.",
    achievements: ["Beş test halkasından geç", "Hiper sürücüyle uzayı yırt", "Kırık Kuşak'ta Yankı Avcılarını düşür", "Veyra'ya in", "Nuri'nin halkını kurtar", "Yıldız Kristali'ni al", "Gölge Bekçi'yi yen", "Gölge Avcı'yı yen", "Gölge ATLAS'ı gör"],
    updates: ["İlk sürüm (v1): 1. Bölüm YIRTIK! Kokpitten serbest uçuş, uçuş dersi, hiper sürücü kazası, Öteki Evren, Kırık Kuşak'ta it dalaşı, Veyra'ya atmosfer girişi ve iniş, Nuri ve kafesler, Işık Yarığı, Gölge Bekçi, Gölge Avcı ve Gölge ATLAS. Sıradaki: 2. Bölüm"],
    stockBase: 160,
  },
  {
    slug: "zaman-saati-2",
    title: "Zaman Saati 2: Parçalanma",
    path: "/oyunlar/zaman-saati-2/",
    type: "3D Hikâye Macerası",
    status: "Bilgisayar oyunu",
    download: "/indir/zaman-saati-2.zip?v=7",
    downloadSize: "40 MB",
    description: "Dark-Time yenildi ama evrenler parça parça kopuyor: PARÇALANMA! Yarıktan geç, üstün teknolojili zeki varyantınla tanış ve Robo'nun hiç anlatmadığı sırrını öğren.",
    longDescription: "Zaman Saati 2: Parçalanma, Zaman Saati'nin devam oyunu. Dark-Time öldükten sonra evrenlerin dengesi bozuldu: gökyüzü çatladı, Büyük Usta geri geri yürüyor, Çırak tersten konuşuyor. Meydanda açılan Parçalanma yarığından Tekno Saatköy'e geçiyorsun: cam kule, uçan arabalar, dronlar ve kendi ZEKİ VARYANTIN. Zeki Sen'in Tekno Kostümü'yle jet zıplaması yapıp uçan adalara çık, glitch bölgesinde Parça Devi'ni yen, üç enerji hücresini bul. Evren Tarayıcı Robo'nun çipinde bir sinyal yakalar: Robo'nun Anısı'nda Robo'yu sen oynarsın! Zaman Fabrikası'ndan kaç, Gözcülerin kırmızı ışıklarına yakalanma. Anıdaki dev makine Parçalanma'nın çaresini gösterir: ZAMAN ÇAPASI. 2. bölümde Zaman Fabrikası'na gidersin: köle robotları özgür bırak, Robo'nun eski arkadaşı B-6'yı onar ve Baş Gözcü'yü yen. Godot ile yapılmış bilgisayar oyunu: indir, zip'i aç, exe'ye çift tıkla; kendini kurar, masaüstüne simgesini koyar ve güncellemeleri kendisi alır. Zaman Saati 1 ayrı oyun olarak kalır.",
    accent: "cosmos",
    controls: "WASD yürü, fare kamera, Space zıpla, Shift kay (basılı: koş), sol tık kılıç, sağ tık ışın, Q kostüm gücü (Tekno Kostümü: jet zıplaması), E konuş/al, Tab kostüm dolabı, 1-2-3 diyalog seçimi, Esc duraklat, F11 tam ekran. Xbox ve PlayStation kolu da olur: sol çubuk yürü, sağ çubuk kamera, A zıpla, B kay/koş, X kılıç, RT ışın, RB kostüm gücü, Y konuş/al",
    mobileStatus: "Mobilde oynanmaz",
    mobileNote: "Bilgisayar oyunu: İndir'e bas, zip'i aç, Zaman Saati 2.exe'ye çift tıkla. Oyun kendini kurar ve masaüstüne simgesini koyar. Tarayıcıda değil, Windows'ta çalışır.",
    achievements: ["Eve dön: bugünkü Saatköy", "Dark-Time'ı zamanın başında yen", "İki saatin sınırlamasını aç", "Gelecekteki Sen'den saatini al", "Saatin üç parçasını bul", "Büyük Geri Sarma ile gökyüzünü gerçekten düzelt", "Üç bağ düğümünü kopar", "Zeki'nin Zırhı'nı yen", "Cam kulenin tepesine tırman", "Sahte Robo'yu yen", "Gerçek Robo'yu bul", "Gökyüzünün sırrını keşfet", "Baş Gözcü'yü yen", "B-6'yı zamanı geri sararak onar", "Fabrikanın üç kumanda antenini kapat", "Parçalanma'ya adını ver", "Yarıktan Tekno Saatköy'e geç", "Zeki Sen ile tanış", "Jetle kulenin terasına çık", "Uçan adaların tepesine ulaş", "Parça Devi'ni yen", "Robo'nun Anısı'nda Gözcülere yakalanmadan kaç", "Mini Zaman Çapası'nı kur"],
    updates: ["v7: FİNAL! 6. Bölüm ZAMAN SAATİ'NİN KALBİ: 100 yıl önceki Saatköy'de saatin üç parçasını bul (Genç Orman, Yeni Maden, Berrak Göl), ama parçalardan DARK-TIME daha güçlü geri döner ve saatin kalbini çalar. 7. Bölüm ZAMANIN SONU: kendini Dark-Time'la savaşırken gör, Gelecekteki Sen'den saatini al, en karanlık anda İKİ SAATİN SINIRLAMASINI aç ve öyle sert vur ki zamanda gez: dinozorlar, buz devri, 100 yıl önce, gelecek, zamanın başı! Sonra eve dönüş ve jenerik", "v6: Zeki Sen zırhını kaybedince iyiye dönmüyor: kaçmaya çalışıyor, B-6 ve robotlar onu kendi zindanına kapatıyor. Karma Evren'e Zeki'siz gidiyorsun", "v5: İKİ YENİ BÖLÜM! 4. Bölüm ZEKİ'NİN ZIRHI: cam kulenin çevresindeki uçan platformlarda jetle tırman, tepede Zeki Sen'in dev robot zırhıyla savaş (kokpit açılınca vur!). 5. Bölüm KARMA EVREN: çalıntı parçalardan yapılmış yamalı dünya, adalar arasında zıpla, bağ düğümlerini kolyeyle geri sar, Şövalye Sen, Robot Sen ve Yaşlı Sen'le buluş, BÜYÜK GERİ SARMA ile gökyüzünü gerçekten düzelt", "v4: 3. Bölüm ZEKİ'NİN SIRRI! Gökyüzü aslında bir ekranmış, boşluktan ada parçacıkları çekiliyor. Efendi'yi ararken Zeki Sen'in gizli planlarını bul, zindana atıl... ve yanındaki Robo'nun kim olduğunu öğren. Boss: Sahte Robo (R-0). Önceki bölümlere küçük ipuçları eklendi, tekrar oynayınca fark et!", "v3: Robo'nun Anısı yenilendi (Hakan'ın hikâyesi): Robo tam atlayacakken yakalanır, ceza olarak haftalarca en ağır çarkları taşır, bir gece fabrikanın elektriği kesilince sonunda kaçar", "v2: 2. Bölüm ZAMAN FABRİKASI! Evren Kapısı, Zeki Sen'in dronu, kumanda antenlerini jetle kapat ve robotları özgür bırak, hurdalıkta B-6'yı zamanı geri sararak onar, boss BAŞ GÖZCÜ (dönen lazerden zıpla, göz açılınca vur), kopuk zincirlerin sırrı", "İlk sürüm (v1): 1. Bölüm Parçalanma! Çatlak Eski Saatköy, Parçalanma yarığı, Tekno Saatköy, Zeki Sen ve dronları, Tekno Kostümü (jet zıplaması), üç enerji hücresi, glitch bölgesi ve Parça Devi, Evren Tarayıcı, Robo'nun Anısı (Robo'yu sen oynarsın: Zaman Fabrikası'ndan kaçış), Zaman Çapası. Sıradaki: Zaman Fabrikası"],
    stockBase: 160,
  },
  {
    slug: "zaman-saati",
    title: "Zaman Saati",
    path: "/oyunlar/zaman-saati/",
    type: "3D Hikâye Macerası",
    status: "Bilgisayar oyunu",
    download: "/indir/zaman-saati.zip?v=13",
    downloadSize: "40 MB",
    description: "Son Saniye: her gece yarısı Canavar gelir ve gün başa sarar. Bir gün gerçekte 10 dakika, sadece sen ve Robo hatırlarsınız. Üç Büyük Kum Saati'ni bul, Son Gece'de kulenin tepesine çık ve döngüyü kır! Sonra İkinci Perde: 100 yıl önceki Saatköy ve Dark-Time!",
    longDescription: "Zaman Saati: üçüncü şahıs kameralı 3D hikâye macerası. Saatköy'de uyanıyorsun; yanında oyun boyu seninle gelen robot Robo var. Her gece yarısı Canavar saate gelir ve gün 06:00'ya geri sarar. Herkes unutur, sadece sen ve Robo hatırlarsın. Üç bölge: Yeşil Vadi (Kökkıran), Eski Maden (Karakaya) ve Sisli Göl (Derinbaş). Her bosstan bir kostüm ve günü 10 dakika uzatan bir Büyük Kum Saati düşer. Kılıçla kombo, ışın, zıplama ve kayma; seçmeli diyaloglar; saate bağlı yan görevler; her kostümün kendi gücü var. Final Son Gece: gece 23:00'te Saat Kulesi'ne tırman, saati Canavar'dan önce kayarak kap, Zaman Kolyesi'yle ışın düellosunu kazan ve Canavar'ın gerçek yüzünü öğren. Modeller Blender'da sıfırdan çizildi. Godot ile yapılmış bilgisayar sürümü: indir, zip'i aç, exe'ye çift tıkla; oyun kendini kurar, masaüstüne simgesini koyar ve güncellemeleri kendisi alır.",
    accent: "cosmos",
    controls: "WASD yürü, fare kamera, Space zıpla, Shift kay (basılı: koş), sol tık kılıç, sağ tık ışın, Q kostüm gücü, E konuş/al, Tab kostüm dolabı, 1-2-3 diyalog seçimi, Esc duraklat, F11 tam ekran. Xbox ve PlayStation kolu da olur: sol çubuk yürü, sağ çubuk kamera, A zıpla, B kay/koş, X kılıç, RT ışın, RB kostüm gücü, Y konuş/al",
    mobileStatus: "Mobilde oynanmaz",
    mobileNote: "Bilgisayar oyunu: İndir'e bas, zip'i aç, Zaman Saati.exe'ye çift tıkla. Oyun kendini kurar ve masaüstüne simgesini koyar. Tarayıcıda değil, Windows'ta çalışır.",
    achievements: ["10 galaksi boyunca Dark-Time'la savaş", "Çerçeveyi çıkar: gözlerin mavi parlasın", "Yıkık köprüyü zamanı geri sararak onar", "Dark-Time'ı ilk kez gör", "Döngüyü kır", "Işın düellosunu kazan", "Saati kayarak kap", "Altın Balık'ı yakala", "Kule Bekçisi'nin günlüğünü oku", "Karakaya'yı kristal sütuna çarptır", "Ali'yi göçükten önce uyar", "İlk gece yarısını gör", "İlk Büyük Kum Saati'ni al", "Kökkıran'ın kalbini temizle", "Muhtar Dede'nin beş kuzusunu bul", "Yeşil Vadi'nin üç gizli sandığını aç"],
    updates: ["v13: süper yumruk yenilendi: Dark-Time sersemler, yumruğu sen atarsın; ekran donar, şok halkaları, ışık hızında uçuş, göktaşı gibi iniş", "v12:İKİNCİ PERDE FİNALİ! Dark-Time savaşı, ters akan zaman, yere yığılma ve çerçeveyi çıkarma (mavi gözler), tek yumrukla uzaya, 10 galaksi boyunca savaş, başka evrenlerden varyantların (Şövalye, Robot, Kötü ve Yaşlı sen), Büyük Patlama, parçalanan evrenler; Zaman Saati 2 yakında", "v11:İKİNCİ PERDE başladı! 100 yıl önceki Saatköy, genç Kule Bekçisi, Büyük Usta, Dark-Time, zamanı geri sarma gücü, yıkık köprü, Çırağın aletleri ve Saatçi kostümü (Çark Kalkanı)", "v10:ışın düellosu artık basılı tutmayla, ışın tuşunu basılı tutunca sürekli ışın; Canavar savaşı daha uzun (3. evre: Gece Yarısı Öfkesi); zafer şenliği, portal ve İkinci Perde", "v9: Son Gece'de merdivendeki görünmez duvar kaldırıldı (Hakan buldu!)", "v8: FİNAL! Son Gece: Saat Kulesi'ne tırmanış, saati kayarak kap, Robo'nun ışını, Zaman Kolyesi, Canavar savaşı ve ışın düellosu, Kule Bekçisi, döngü kırılıyor ve jenerik", "v7: Sisli Göl! Boss Derinbaş, Kule Bekçisi'nin günlüğü, Altın Balık, Dalgıç ve Balıkçı kostümleri; üç Kum Saati ile 40 dakikalık gün", "v6: Eski Maden! Boss Karakaya, Madenci Ali'nin göçüğü, Madenci ve Kaşif kostümleri, 3 gizli sandık; maden baştan açık", "v5: efektler ve küçük dokunuşlar (geri sarma, kule saati, toz, kılıç izi, gece ışıkları, Robo'nun yüz ifadeleri), ayarlarda Esc donması düzeldi", "v4: Son Saniye! Zaman döngüsü, gün saati, Saatköy, Saatçi Usta, ilk Büyük Kum Saati", "v3: oyun kolu desteği (Xbox ve PlayStation)", "v2: kuzular artık doğru sayılıyor, admin modu ve atlama modu", "İlk sürüm: Saat Kulesi Adası ve Yeşil Vadi", "Robo: oyun boyu yanında uçan robot arkadaş", "Kostüm dolabı: 3 kostüm, her birinin kendi gücü", "Seçmeli diyaloglar", "Boss: Kökkıran"],
    stockBase: 160,
  },
  {
    slug: "ultimate-car-drive",
    title: "Ultimate Car Drive",
    path: "/oyunlar/ultimate-car-drive/",
    type: "3D Araba Yarışı",
    status: "Bilgisayar oyunu",
    download: "/indir/ultimate-car-drive.zip?v=12",
    downloadSize: "41 MB",
    description: "Nitro, drift, rampalar ve 9 mod! Yarış, Kovalamaca, Polis Kaçışı, Eleme, Zamana Karşı, Drift Yarışması, Yıkım Arenası, Serbest ve 10 bölümlük Hikaye. Neon Liman ve Çöl Otoyolu haritaları.",
    longDescription: "Ultimate Car Drive: Blender'da sıfırdan yapılmış 8 araba (ralli arabası Toz Fırtınası ve kas kamyoneti Boğa dahil), gerçek süspansiyonlu arcade fizik. Drift at, nitroyu doldur, rampalardan uçup havada takla at, trafikte makas geç, rakiplerini devir. Modlar: Yarış, Kovalamaca, Serbest, Polis Kaçışı (aranma yıldızları ve barikatlar), Eleme, Zamana Karşı (kendi hayaletinle), Drift Yarışması, Yıkım Arenası ve Hikaye: Portal Kristali (10 bölüm). İki harita: Neon Liman ve Çöl Otoyolu; gündüz, gün batımı, gece ve yağmur. Garajda yükseltme, boya, jant, neon ve çıkartmalar; hasar, hız radarları, 3 radyo istasyonu, günlük görevler, sandıklar, başarımlar, lig tablosu ve istatistikler; tekrar izleme ve fotoğraf modu. Godot ile yapılmış bilgisayar sürümü: indir, zip'i aç, exe'ye çift tıkla; oyun kendini kurar, masaüstüne simgesini koyar ve güncellemeleri kendisi alır.",
    accent: "cosmos",
    controls: "W/S gaz-fren, A/D direksiyon, Boşluk drift, Shift nitro, havada W/S/A/D takla, H korna, L far, T radyo, C kamera, R piste dön, P fotoğraf, F11 tam ekran, ESC duraklat · oyun kolu desteklenir",
    mobileStatus: "Mobilde oynanmaz",
    mobileNote: "Bilgisayar oyunu: İndir'e bas, zip'i aç, Ultimate Car Drive.exe'ye çift tıkla. Oyun kendini kurar ve masaüstüne simgesini koyar. Tarayıcıda değil, Windows'ta çalışır.",
    achievements: ["İlk yarışını birinci bitir", "Polis Kaçışı'nda 5 yıldızla kaç", "Hikâyede portalı aç"],
    updates: ["9 mod: Polis Kaçışı, Eleme, Zamana Karşı, Drift Yarışması, Yıkım Arenası eklendi", "Yeni harita: Çöl Otoyolu", "2 yeni araba: Toz Fırtınası ve Boğa", "Trafik, makas, havada akrobasi, hasar, radarlar", "Günlük görevler, istatistikler, çıkartmalar, radyo", "Animasyonlar: yarış girişi, zafer kamerası, havai fişek, sandık açma"],    stockBase: 200,
  },
  {
    slug: "uc-topragin-atesi",
    title: "Üç Toprağın Ateşi",
    path: "/oyunlar/uc-topragin-atesi/",
    type: "3D Aksiyon Macera",
    status: "Bilgisayar oyunu",
    download: "/indir/uc-topragin-atesi-kurulum.exe?v=10",
    downloadSize: "Kurulum · 37 MB",
    description: "Ana Ocak söndü; Orman çürüyor, Çöl kavruluyor, Buzulda zaman durdu. Son koru fenerine al, ustanın peşine düş ve üç toprağın ateşini geri getir!",
    longDescription: "Üç Toprağın Ateşi: 7 bölümlük hikâyeli aksiyon macerası, iki farklı son. Kılıçla kombo, ağır vuruş, savuşturma ve yuvarlanma; yay ile nişan. 15 yetenekli ağaç: Ateş Topu, Hızlı Seri, Alev Halkası, Üçlü Ok ve dahası, her biri kendi tuşunda. Kor Fener her bölümde yeni bir güç kazanır: dikenleri yakar, sisi dağıtır, kanca ile uçurumları geçer, taş kapıları kırar, buzu eritir. Sima, Leyla ve Tuna ile tanış; Çürük Ana, Kızıl Akrep Kraliçesi, Kum Bekçisi, Ak Dev ve Ayaz Kurdu ile savaş; sonunda ustan Orhun ile yüzleş. Godot ile yapılmış bilgisayar sürümü: kurulumu indir ve çift tıkla; oyun kendini kurar, masaüstüne simgesini koyar ve güncellemeleri kendisi alır.",
    accent: "amber",
    controls: "WASD, Shift koş, Space yuvarlan, sol tık saldırı (basılı: ağır vuruş), sağ tık blok/savuşturma, 1/2 kılıç/yay, F fener gücü, 3 Üç Renk, Q R T G Z X C V yetenekler, H çay, B matara, E etkileşim, TAB menü, F11 tam ekran",
    mobileStatus: "Mobilde oynanmaz",
    mobileNote: "Bilgisayar oyunu: İndir'e bas, inen dosyaya çift tıkla. Oyun kendini kurar ve masaüstüne simgesini koyar. Tarayıcıda değil, Windows'ta çalışır.",
    achievements: ["Son koru fenerine al", "Üç toprağın bossunu yen", "İki sondan birini gör"],
    updates: ["7 bölüm: Son Kor'dan Üç Toprağın Ateşi'ne", "15 yetenekli ağaç, her yetenek kendi tuşunda", "Kor Fener: alev, ışık, kanca, patlama, eritme, Üç Renk", "İki farklı son ve serbest dolaşım", "Düşük/Orta/Yüksek grafik ayarı"],
    stockBase: 180,
  },
  {
    slug: "in-a-space-2",
    title: "IN A SPACE 2",
    path: "/oyunlar/in-a-space-2/",
    type: "3D Hikâye Macerası",
    status: "Bilgisayar oyunu",
    download: "/indir/in-a-space-2.zip?v=1",
    downloadSize: "39 MB",
    description: "Ay'daki anteni onarmaya giderken gemin bir ışınla parçalanır; 1000 km/s hızla savrulup bilinmeyen Tahra gezegenine çakılırsın. Seçimlerin hikâyeyi değiştirir!",
    longDescription: "IN A SPACE 2: Tahra'nın Gölgesi. 22 bölümlük, seçimli diyaloglu uzay macerası, beş farklı son. Manyetik Balyozla vur, fırlat, geri çağır; Vorak'lara karşı savaş, mürettebatını kurtar, Lumi yerlilerine yardım et, Kara Kale'ye sız, asteroit kuşağında kovalamaca yap ve Ay'da Hükümdar Vorakh ile yüzleş. ATLAS'ın içine gir, oyun bitince Tahra, Ay ve Dünya arasında uç. Godot ile yapılmış bilgisayar sürümü: indir, zip'i aç, oyna.",
    accent: "cosmos",
    controls: "WASD, Shift koş, Space zıpla, G basılı süzül, sol tık vur, sağ tık nişan + sol tık fırlat, R çağır, C yuvarlan, V Aşırı Yük, Q BİP, E etkileşim, I çanta, 1/2/3 seçim, F11 tam ekran",
    mobileStatus: "Mobilde oynanmaz",
    mobileNote: "Bilgisayar oyunu: İndir'e bas, zip'i aç, IN A SPACE 2.exe'ye çift tıkla. Tarayıcıda değil, Windows'ta çalışır.",
    achievements: ["Tahra'ya çakıl ve hayatta kal", "Üç mürettebatı kurtar", "Beş sondan birini gör"],
    updates: ["Godot ile bilgisayar sürümü: indir ve oyna", "22 bölüm ve serbest dolaşma", "Seçimler hikâyeyi değiştirir: 5 farklı son", "ATLAS'ın içine gir, kokpitten uç"],
    stockBase: 175,
  },
  {
    slug: "in-a-space",
    title: "IN A SPACE",
    path: "/oyunlar/in-a-space/",
    type: "3D Uzay Macerası",
    status: "Bilgisayar oyunu",
    download: "/indir/in-a-space.zip?v=20261101c",
    downloadSize: "39 MB",
    description: "ARGO-7 gemisinde tek başına uyan, mürettebatını kurtar ve eve dön! Elektrik kesintileri, uzaylı saldırıları, gövde delikleri ve oksijeni azalan uzay giysisi seni bekliyor.",
    longDescription: "IN A SPACE — Breath of the Wild tarzında 4 perdelik uzay macerası. Geminin yapay zekâsı NOVA ile üç gezegenden enerji çekirdeği topla, kaçış kapsüllerine düşen mürettebatı kurtar, uzaylı ana gemisini patlatıp 75 saniyede kaç, Ay üssünden yakıt al ve Dünya'ya in. Kayalara tırman, jetpack ile süzül, meteorları gemi topuyla vur. Oyun bitince Dünya'da ve uzayda serbestçe dolaş. Godot ile yapılmış bilgisayar sürümü: indir, zip'i aç, oyna.",
    accent: "cosmos",
    controls: "WASD, Shift koş, Space zıpla / havada süzül, E etkileşim, F fener, sol tık ateş, F11 tam ekran",
    mobileStatus: "Mobilde oynanmaz",
    mobileNote: "Bilgisayar oyunu: İndir'e bas, zip'i aç, IN A SPACE.exe'ye çift tıkla. Tarayıcıda değil, Windows'ta çalışır.",
    achievements: ["Kriyo uykusundan uyan", "Üç mürettebatı kurtar", "Dünya'ya in"],
    updates: ["Godot ile bilgisayar sürümü: indir ve oyna", "4 perdelik hikâye: çekirdekler, kayıp mürettebat, ana gemi, eve dönüş", "Kalpler, dayanıklılık çarkı, tırmanma ve jetpack süzülme", "Serbest uçuş: meteor yağmuru ve gemi topu", "Oyun bitince Dünya'da dolaş"],
    stockBase: 170,
  },
  {
    slug: "kayip-odalar",
    title: "Kayıp Odalar",
    path: "/oyunlar/kayip-odalar/",
    type: "3D Kaçış & Macera",
    status: "Oynanabilir",
    description: "Kilitli odalardan kaç: şifreleri çöz, karanlık odada fenerinle ipucu bul, bomba kur ve teknenle fırtınadan kaç!",
    longDescription: "Kayıp Odalar — 4 bölümlük 3D kaçış oyunu. Dağınık odada çekmecelerden şifre bul ve güç odasında kabloları değiştir; karanlık odada pili biten fenerle yalnızca ışıkta görünen şifreyi oku; depoda 12 malzemeyle tarifli bombayı kur ve patlamadan masanın altına sığın; son bölümde bilgisayardaki dosyalardan kapı şifresini bul, tekne motorunu tamir et ve deniz fenerine kaç.",
    accent: "amber",
    controls: "WASD hareket, fare ile bak, E etkileşim, C eğil",
    mobileStatus: "Masaüstü önerilir",
    mobileNote: "Fare ile bakış (pointer lock) gerektirdiği için masaüstünde oynanır.",
    achievements: ["Tuş takımını çöz", "Bombadan sağ kurtul", "Deniz fenerine ulaş"],
    updates: ["4 bölüm: dağınık oda, karanlık oda, bomba deposu, tekne kaçışı", "Pili biten fener ve sadece ışıkta görünen şifre", "Sahte bilgisayar: e-posta, resimler, şifreli zip"],
    stockBase: 145,
  },
  {
    slug: "vipend-3d",
    title: "VIPEND 3D",
    path: "/oyunlar/vipend-3d/",
    type: "3D Bulmaca FPS",
    status: "Oynanabilir",
    description: "Vipend seni test laboratuvarına attı! Portal silahı, ağırlık küpü ve lazerlerle 5 bölümü çöz, final çekirdek savaşını kazan.",
    longDescription: "VIPEND 3D — Portal 2 tarzı birinci şahıs bulmaca ve aksiyon oyunu. Vipend'in seni bayıltıp attığı test laboratuvarında 5 bölüm: zamanlamalı mantık kombinasyonu, Portal Silahı + Ağırlık Küpü + lazer, Vipend kalkan şifresi ve plazma savaşı, çift küp ve asal sayı şalterleri, final çekirdek savaşı.",
    accent: "sky",
    controls: "WASD + fare bakış, 1 portal silahı, 2 plazma silahı, E butona bas, F küp tut/bırak",
    mobileStatus: "Masaüstü önerilir",
    mobileNote: "Fare ile bakış ve klavye kısayolları gerektirdiği için masaüstünde oynanır.",
    achievements: ["İlk portalı aç", "Asal şalterleri çöz", "Çekirdeği yok et"],
    updates: ["5 bölümlük test laboratuvarı", "Portal silahı, ağırlık küpü ve lazerler", "Final çekirdek savaşı"],
    stockBase: 138,
  },
  {
    slug: "karanlik-labirent",
    title: "Karanlık Labirent",
    path: "/oyunlar/karanlik-labirent/",
    type: "3D Korku Kaçış",
    status: "Oynanabilir",
    description: "Zifiri karanlık dev bir labirent, bir el feneri ve 3 altın anahtar! Kapıyı açıp kaç — ama dikkat, her 2 dakikada bir gizli lanet yiyorsun ve hangisi olduğunu BİLMİYORSUN!",
    longDescription: "Karanlık Labirent — 5 arkadaşa kadar online oynanan 3D korku kaçış oyunu. Oda kodunu kur, arkadaşlarını çağır; herkes aynı dev labirente düşer. Elindeki fenerden başka hiçbir şeyin yok: duvarları, köşeleri ve arkadaşlarının ışığını karanlıkta ara. Labirente saklanmış 3 altın anahtarı bulun (anahtarlar ortak, kim bulursa bulsun herkes için sayılır), kilitli çıkış kapısı açılsın ve kapıdan ilk geçen kazansın! Ama bir yakalama var: her 2 dakikada bir labirent herkese gizli bir lanet dağıtır — kimse ne yediğini bilmez. Bazen arkadaşlarını göremezsin, bazen ekranın kendi kendine döner, bazen her şey maviye bürünür, bazen de tam kazandım derken... şaka çıkar! ⚡",
    accent: "violet",
    controls: "WASD hareket, fare ile bak, fener otomatik",
    mobileStatus: "Masaüstü önerilir",
    mobileNote: "Pointer-lock fare bakışı gerektirdiği için masaüstünde oynanır.",
    achievements: ["İlk anahtarı bul", "Kapıyı açtır", "Lanete rağmen kaç"],
    updates: ["Online oda kodu sistemi (maks. 5 oyuncu)", "Seed ile üretilen dev 31x31 labirent", "3 ortak altın anahtar ve kilitli çıkış kapısı", "5 gizli lanet: kimse hangisini yediğini bilmez!"],
    stockBase: 150,
  },
  {
    slug: "ejderha-ucus",
    title: "Ejderha Uçuşu",
    path: "/oyunlar/ejderha-ucus/",
    type: "3D Uçuş",
    status: "Oynanabilir",
    description: "Hako’sun, ejderha değilsin. Vadide koş, kayıp ejderhayı gör, bin, sonra uç!",
    longDescription: "Ejderha Uçuşu — hikaye: sen Hako’sun. 11 bölümde ipucu topla, ejderhayı gör, E ile bin, sırtında uç. Yaya WASD, binekte W/S yüksel. Kızıl / Altın / Buz binilecek ejderha.",
    accent: "crimson",
    controls: "W/S yüksel-alçal, A/D dön, Boşluk hız, J ateş · dokunmatik",
    mobileStatus: "Mobil uyumlu",
    mobileNote: "Solda yön dairesi, sağda ATEŞ ve HIZ düğmeleri ile telefonda oynanır.",
    achievements: ["İlk yüzüğü geç", "Tüm yüzükleri bitir", "8 balonu ateşle"],
    updates: ["3D vadi, yüzük parkuru ve ateş nefesi", "Kızıl / Altın / Buz ejderha", "Kendi GLB modelini yükleme"],
    stockBase: 133,
  },
  {
    slug: "make-city",
    title: "Make City",
    path: "/oyunlar/make-city/",
    type: "Şehir Kurma",
    status: "Oynanabilir",
    description: "Kendi şehrini kur! Binaları yerleştir, yolları çiz; Sonsuz Para modunda serbestçe kur ya da Ekonomi modunda bütçeyi yönet.",
    longDescription: "Make City — 3D şehir kurma oyunu. Boş araziye yollar, evler ve binalar yerleştirerek kendi şehrini sıfırdan inşa et. Sonsuz Para modunda hiçbir sınır olmadan hayalindeki şehri kur; Ekonomi modunda ise paran sınırlı, her binayı akıllıca seçmelisin. Kamerayı döndür, yakınlaş, şehrine tepeden bak. Şehrin kaydedilir, Devam Et ile kaldığın yerden devam edersin.",
    accent: "mint",
    controls: "Sol tık: inşa · Sağ sürükle: döndür · Tekerlek: yakınlaş · Shift+sağ: kaydır",
    mobileStatus: "Masaüstü önerilir",
    mobileNote: "Fare ile en rahat oynanır; dokunmatik destek sınırlı olabilir.",
    achievements: ["İlk binanı dik", "Şehrini 50 binaya ulaştır", "Ekonomi modunda kârda kal"],
    updates: ["v6 Şehir Halkı: sokakta yürüyen ve konuşan vatandaşlar", "Sonsuz Para ve Ekonomi modları", "3D kamera: döndür, yakınlaş, kaydır", "Kayıt sistemi: Devam Et ile kaldığın yerden sür"],
    stockBase: 142,
  },
  {
    slug: "beyaz-bardak",
    title: "Beyaz Bardak",
    path: "/oyunlar/beyaz-bardak/",
    type: "3D Macera + Parti",
    status: "Oynanabilir",
    description: "Sen beyaz bir bardaksın! Evde görevleri yap, kayıp Atatürk'lü Bardağı bul, bardak kapısından caddeye kaç, zombi bardakları ez — parti koduyla arkadaşlarınla birlikte!",
    longDescription: "Beyaz Bardak — 3D macera + parti modu. Sen bir beyaz bardaksın ve Space ile baktığın yöne zıplayarak ilerliyorsun. Evde görevleri tamamla: mutfağa git, 3 bardak altlığını topla, kediyi bul. Sonra kayıp Atatürk'lü Bardağı bulup bardak anahtarını al, bardak kapısını aç ve upuzun caddeye çık. İnsanlar üstüne basarsa kırılırsın; parlayan altlıklar checkpoint. Gizli köşede Zombi Bardak İstilası, çalıların arkasında Kırık Bardak Mezarlığı seni bekliyor. PARTİ ile kod kur ya da arkadaşının koduna katıl: aynı dünyada birbirinizi görürsünüz, zombi sayacı ortak! Oyun hiç bitmez.",
    accent: "amber",
    controls: "Space ile baktığın yöne zıpla, fare ile bak · dokunmatik",
    mobileStatus: "Mobil uyumlu",
    mobileNote: "Sol yarıyı sürükleyerek kamera çevrilir, büyük ZIPLA düğmesiyle zıplanır; ses M tuşu veya köşe düğmesiyle kapatılır.",
    achievements: ["Atatürk'lü Bardağı bul", "Evden kaç", "10 zombi bardağı ez"],
    updates: ["Parti modu: kodla kur/katıl, arkadaşlarınla aynı dünyada zıpla", "Harita büyüdü: banyo + çalışma odası, uzun cadde, gizli Kırık Bardak Mezarlığı", "Caddeye 5 gizli bölge: kanalizasyon, inşaat, gizli park, arka sokak, alt geçit", "NPC'ler: sohbet eden yetişkinler + bardağı kapmaya çalışan çocuklar", "Ortak zombi sayacı ve checkpoint altlıkları"],
    stockBase: 158,
  },
  {
    slug: "isin-savasi",
    title: "Işın Savaşı",
    path: "/oyunlar/isin-savasi/",
    type: "Çok Oyunculu Arena",
    status: "Oynanabilir",
    description: "Işın tabancanı kap, arenaya in! Herkes tek ya da takımlar halinde; sona kalan kazanır. Party koduyla arkadaşlarınla oyna.",
    longDescription: "Işın Savaşı — çok oyunculu arena savaşı. Oyna'ya bas, sitedeki oyuncularla hızlı maça gir; ya da party koduyla arkadaşlarına özel oda kur. Herkes Tek modunda tek canın var, sona kalan kazanır. Takımlar modunda ortak can havuzu var: can bitene kadar yeniden doğarsın, can bitince ölen elenir. Kazandığın coinlerle 10 karakterin kilidini aç!",
    accent: "nova",
    controls: "WASD hareket, fare nişan, tık/Boşluk ateş · dokunmatik",
    mobileStatus: "Mobil uyumlu",
    mobileNote: "Mobilde hareket düğmeleri ve Ateş düğmesi var; nişan en yakın düşmana otomatik kilitlenir.",
    achievements: ["İlk avını al", "Bir maç kazan", "10 karakterin sahibi ol"],
    updates: ["Çok oyunculu arena: hızlı maç + party kodu", "Herkes Tek ve Takımlar modları, takım can havuzu", "10 karakter ve coin ekonomisi"],
    stockBase: 128,
  },
  {
    slug: "uzay-yarisi",
    title: "Uzay Yarışı",
    path: "/oyunlar/uzay-yarisi/",
    type: "Refleks Yarışı",
    status: "Oynanabilir",
    description: "Lobiden kalk, 100 bölüm boyunca meteorlardan kaç. Coin kazan, 10 uzay aracını topla!",
    longDescription: "Uzay Yarışı — 100 bölümlük uzay macerası. Lobide aracını seç, bölümü başlatınca hangar kapısı açılır ve kalkış yaparsın. WASD veya ok tuşlarıyla uç, meteorlardan kaç, hedef metreye ulaş. Yıldız, kalp ve kalkan topla; Shift ile turbo aç. Kazandığın coinlerle 10 farklı uzay aracını satın al. Her bölüm daha uzun ve daha zor!",
    accent: "cosmos",
    controls: "WASD/oklar hareket, Shift turbo · dokunmatik",
    mobileStatus: "Mobil uyumlu",
    mobileNote: "Ekran altı hareket düğmeleri ve Turbo düğmesi ile telefonda oynanır.",
    achievements: ["İlk bölümü bitir", "Süper Bomba'yı satın al", "Boss meteoru geç"],
    updates: ["Lobi + mağaza + 10 araçlık garaj", "100 otomatik bölüm, boss meteorlar ve uzaylılar", "Lazer ve Süper Bomba silahları"],
    stockBase: 142,
  },
  {
    slug: "hako-vurus",
    title: "Hako Vuruş",
    path: "/oyunlar/hako-vurus/",
    type: "Aksiyon Arenası",
    status: "Oynanabilir",
    description: "Yumrukla, atıl, combo patlat. Gece arenasında dalga dalga gelen düşmanları ez.",
    longDescription: "Hako Vuruş — hızlı 2D aksiyon. A/D ile koş, W ile zıpla, J veya boşluk ile vur, K veya Shift ile atıl. 6 combo birikince özel vuruş açılır. Her 5 dalgada boss gelir; kalpleri topla, rekorunu kır.",
    accent: "crimson",
    controls: "WASD/oklar, J/Boşluk vur, K/Shift atıl · dokunmatik",
    mobileStatus: "Mobil uyumlu",
    mobileNote: "Ekran altı hareket, vur ve atıl düğmeleri ile telefonda oynanır.",
    achievements: ["İlk dalgayı bitir", "6 combo özel vuruş yap", "5. dalga bossunu yen"],
    updates: ["Dalga dalga aksiyon arenası", "Combo ve özel vuruş", "Boss, can ve yıldız toplanır"],
    stockBase: 176,
  },
  {
    slug: "annenden-kac",
    title: "Annenden Kaç",
    path: "/oyunlar/annenden-kac/",
    type: "3D Kaçış",
    status: "Oynanabilir",
    description: "Anahtarları topla, yakalanmadan kapıya ulaş ve seviyeleri aç.",
    longDescription: "Ev sessiz gibi görünüyor ama her köşe riskli. Anahtarları topla, zamanı iyi kullan ve yakalanmadan çıkış kapısına ulaş.",
    accent: "mint",
    controls: "Klavye, fare ve mobil dokunmatik",
    mobileStatus: "Mobil hazır",
    mobileNote: "Kendi mobil seçim ekranı, dokunmatik hareket düğmeleri ve dokunarak bakış desteği var.",
    achievements: ["3 anahtarı tek seferde topla", "Final seviyesine ulaş", "Zaman gücünü boşa harcama"],
    updates: ["5 seviyeli kaçış sistemi eklendi", "Mobil kontrol butonları hazır", "Anne yüz görseli oyun içine taşındı"],
    stockBase: 128,
  },
  {
    slug: "bardak",
    title: "Bardak",
    path: "/oyunlar/bardak/",
    type: "3D Fizik",
    status: "Oynanabilir",
    description: "Bardağı kontrol et, hedefleri tamamla ve stüdyo enerjisini göster.",
    longDescription: "Hakorocks enerjisiyle hazırlanmış fizik denemesi. Sahnedeki hareketleri çöz, bardağı kontrol et ve hedefleri tamamla.",
    accent: "amber",
    image: "/oyunlar/bardak/assets/hakorocks_studios.png",
    controls: "Fare, klavye ve dokunmatik",
    mobileStatus: "Dokunarak oynanır",
    mobileNote: "Bardak seçimi ve menüler dokunmatik için sıkılaştırıldı; üst panel telefonda daha az yer kaplar.",
    achievements: ["İlk denemede başla", "Bardağı dengede tut", "Hakorocks intro sahnesini izle"],
    updates: ["Stüdyo logosu eklendi", "3D sahne ve görsel assetler düzenlendi", "Tarayıcıdan tek tıkla oynanır hale getirildi"],
    stockBase: 96,
  },
  {
    slug: "essiz-zindan",
    title: "Eşsiz Zindan",
    path: "/oyunlar/essiz-zindan/",
    type: "Zindan Aksiyonu",
    status: "Oynanabilir",
    description: "Odaları temizle, gücünü büyüt ve zindanın sonuna kadar ilerle.",
    longDescription: "Zindan odalarını geç, öfke gücünü doldur, kılıcını geliştir ve boss savaşına hazırlan. Yayındaki sürümde ölümsüzlük kısayolu kapatıldı.",
    accent: "violet",
    controls: "Klavye, gamepad ve dokunmatik saldırı",
    controllerBadge: "Gamepad",
    gamepadNote: "Fiziksel gamepad, klavye ve mobil dokunmatik kontrollerle oynanır.",
    mobileStatus: "Yeni mobil gamepad",
    mobileNote: "Sol hareket, sağ bakış alanı, saldırı ve öfke düğmeleri ortak mobil kontrol katmanına bağlandı.",
    achievements: ["20 odayı temizle", "Öfke gücüyle düşmanları dağıt", "Kral savaşına ulaş"],
    updates: ["Ölümsüzlük debug kısayolu kaldırıldı", "Boss özel saldırıları korundu", "Mobil tam ekran düğmesi korundu"],
    stockBase: 154,
  },
  {
    slug: "skeleton-wars",
    title: "Skeleton Wars",
    path: "/oyunlar/skeleton-wars/",
    type: "Macera Savaşı",
    status: "Oynanabilir",
    description: "İskelet ordusuyla savaş, hikaye videosunu izle ve bölümleri geç.",
    longDescription: "Kardeşini kurtarmak için yola çık. Ok, kılıç ve özel sahnelerle uzun bir macera seni bekliyor.",
    accent: "bone",
    controls: "Klavye, fare ve ekran butonları",
    controllerBadge: "Mobil gamepad",
    gamepadNote: "Telefonda ekrandaki oyun kolu ile hareket ve aksiyon düğmeleri kullanılabilir.",
    mobileStatus: "Yeni mobil gamepad",
    mobileNote: "Hareket, nişan, yay, kılıç, ateşli ok ve demlik düğmeleri telefonda kullanılabilir.",
    achievements: ["İskelet kralı yen", "Kardeşini kurtar", "Hikaye videosunu tamamla"],
    updates: ["Hazır WebM hikaye videosu korundu", "Skeleton Wars 2 klasörü geleceğe hazır", "Canlı fotoğraf sistemi eklendi"],
    stockBase: 188,
  },
  {
    slug: "rhgpo",
    title: "RHGPO",
    path: "/oyunlar/rhgpo/",
    type: "Deniz Simülasyonu",
    status: "Oynanabilir",
    description: "Park modunda limana yanaş, motor modunda halatları doğru sırayla çek.",
    longDescription: "RHGPO'da önce limana park et, sonra motor modunda rüzgar tarafındaki halatı en son çekerek motoru çalıştır ve çıkışa ilerle. Her turda rüzgar sertleşir, üç çarpma olursa oyun biter.",
    accent: "sea",
    controls: "Klavye, gamepad ve dokunmatik",
    controllerBadge: "Gamepad",
    gamepadNote: "Sol analog veya d-pad ile sür, A/RT ile park et; motor modunda X/Y halat, A/Start motor.",
    mobileStatus: "Mobil hazır",
    mobileNote: "Liman sürüşü, park etme ve halat kontrolleri için kendi dokunmatik düğmeleri var.",
    achievements: ["İlk limana yanaş", "İlk motor turunu bitir", "Beş turu tamamla"],
    updates: ["Oynanış düzeltildi ve rüzgar yumuşatıldı", "Park daha kolay hale getirildi", "Hasar bekleme süresi eklendi"],
    stockBase: 121,
  },
  {
    slug: "siyah-adam",
    title: "Siyah Adam",
    path: "/oyunlar/siyah-adam/",
    type: "Sosyal Çıkarım",
    status: "Oynanabilir",
    description: "3 ila 10 kişi ile renk seç, çemberde oy ver ve Siyah Adam'ı geceleri yakala.",
    longDescription: "Siyah hariç renk seç, çember toplantısında şüpheleri topla, gece olduğunda hedefi belirle ve hayaletleri oyunun dışında bırak. Bu sürümde hazırlık odası, oylama ve 10 saniyelik gece kararı tamamlandı.",
    accent: "red",
    controls: "Klavye, gamepad ve dokunmatik",
    controllerBadge: "Gamepad",
    gamepadNote: "Sol analog veya d-pad ile hareket edilir; A hazır olur, Start oyunu başlatır.",
    mobileStatus: "Mobil hazır",
    mobileNote: "Oda girişi, renk seçimi, çember akışı ve hareket için mobil düzen korunup genişletildi.",
    achievements: ["3 kişi ile oda kur", "Siyah Adam'ı çemberde yakala", "Gece hedefini son saniyede seç"],
    updates: ["3-10 oyunculuk çok oyunculu oda eklendi", "Renk seçimi ve hazır odası hazırlandı", "Çember toplantısı ve gece hedef akışı tamamlandı"],
    stockBase: 168,
  },
  {
    slug: "vale",
    title: "Vale",
    path: "/oyunlar/vale/",
    type: "3D Simülasyon",
    status: "Oynanabilir",
    description: "Arabaları teslim al, park et, para kazan ve vale işini büyüt.",
    longDescription: "Müşterilerin arabalarını al, doğru yere park et, hasar yapmadan para kazan ve vale işletmeni büyüt.",
    accent: "sky",
    controls: "Klavye ve fare",
    controllerBadge: "Mobil gamepad",
    gamepadNote: "Telefonda yürüyüş, sürüş, kamera ve etkileşim için ekrandaki oyun kolu çalışır.",
    mobileStatus: "Yeni mobil gamepad",
    mobileNote: "Yürüme, sürüş, kamera, etkileşim, market ve fren/koş düğmeleri mobil oyun koluna bağlandı.",
    achievements: ["İlk müşteriyi memnun et", "Hasarsız park yap", "10 katlı otopark hedefini aç"],
    updates: ["3D park alanı yayınlandı", "Market ve yükseltme sistemi eklendi", "Oyun istatistik paneline bağlandı"],
    stockBase: 112,
  },
  {
    slug: "robot-avcisi",
    title: "Robot Avcısı",
    path: "/oyunlar/robot-avcisi/",
    type: "Laboratuvar FPS",
    status: "Oynanabilir",
    description: "Robotları avla, hurdalarla silah üret ve laboratuvardan kaç.",
    longDescription: "Laboratuvarda hayatta kal, robotları parçala, hurdalarla silah üret ve parti sistemi olan büyük FPS denemesini keşfet.",
    accent: "lime",
    controls: "Klavye, fare ve ayarlanabilir kontroller",
    controllerBadge: "Mobil gamepad",
    gamepadNote: "Telefonda FPS hareketi, kamera, ateş ve üretim düğmeleri mobil oyun koluna bağlandı.",
    mobileStatus: "Yeni mobil gamepad",
    mobileNote: "FPS kamera, hareket, ateş, etkileşim, fener ve üretim tuşları mobil kontrol panelinden çalışır.",
    achievements: ["İlk robotu yok et", "Yeni silah üret", "Laboratuvar odalarını temizle"],
    updates: ["Babylon.js vendor dosyası üretim build'ine eklendi", "Tek oyunculu tarayıcı erişimi düzeltildi", "Fotoğraf kısayolu desteği eklendi"],
    stockBase: 173,
  },
  {
    slug: "hentw",
    title: "HENTW",
    path: "/oyunlar/hentw/",
    type: "Uzay Macerası",
    status: "Oynanabilir",
    description: "Gizemli gezegene in, ışın tabancasını kap, yıldızları topla ve ilk boss'u yen.",
    longDescription: "NASA keşif kaydı başlıyor. Sinematik açılışla gizemli gezegene in, görevleri takip et, NASA tabletindeki harita ve sinyal sekmelerini kullan, 3 yıldızı topla ve gezegenin boss'uyla yüzleş.",
    accent: "cosmos",
    controls: "Klavye ve fare (WASD, E, H, sol tık, T tablet)",
    mobileStatus: "Masaüstü önerilir",
    mobileNote: "3D uzay macerası klavye ve fare ile en iyi oynanır.",
    achievements: ["Işın tabancasını al", "3 yıldızı topla", "İlk boss'u yen"],
    updates: ["Sinematik açılış eklendi", "NASA tableti: harita, sinyal ve müzik sekmeleri", "Kolay mod ve devam etme sistemi hazır"],
    stockBase: 145,
  },
  {
    slug: "hentw2",
    title: "HENTW 2 — KRYNN",
    path: "/oyunlar/hentw2/",
    type: "Uzay Macerası",
    status: "Oynanabilir",
    description: "Roket düştü, JOLE bitti, tablet kırılacak. KRYNN gezegeninde hayatta kal.",
    longDescription: "HENTW serisinin ikinci bölümü. Roket KRYNN'e düştü; savaş sistemi, can barı ve düşman dalgaları seni bekliyor. Yoluna çıkan robotla arkadaş mı olacaksın, yoksa terk mi edeceksin? Karar senin.",
    accent: "venom",
    controls: "Klavye ve fare (WASD, E, sol tık ateş)",
    mobileStatus: "Masaüstü önerilir",
    mobileNote: "Savaşlı 3D macera klavye ve fare ile en iyi oynanır.",
    achievements: ["İlk savaşı kazan", "Robotla arkadaş ol", "3 yıldızı topla"],
    updates: ["Savaş ve can sistemi eklendi", "Seçim sistemi: arkadaş ol ya da terk et", "Hikaye sahneleri ve devam etme desteği hazır"],
    stockBase: 152,
  },
  {
    slug: "hentw3",
    title: "HENTW 3 — Seri Sonu",
    path: "/oyunlar/hentw3/",
    type: "Uzay Macerası",
    status: "Oynanabilir",
    description: "Esir gemisindesin, robotun yanında. Eve dönmenin tek yolu: gemiyi hacklemek.",
    longDescription: "Serinin finali. Uzaylılar seni kaçırdı; robot dostunla esir gemisinden kaç. Renk paneli gibi mini oyunları çöz, sistemleri hackle, yıldızları topla ve eve dönüş yolunu aç.",
    accent: "crimson",
    controls: "Klavye ve fare (WASD, boşluk ateş, E, H)",
    mobileStatus: "Masaüstü önerilir",
    mobileNote: "Hack mini oyunları ve 3D kaçış klavye ile en iyi oynanır.",
    achievements: ["Renk panelini çöz", "Gemiyi hackle", "Seriyi bitir"],
    updates: ["Esir gemisi bölümü eklendi", "Hack mini oyunları hazırlandı", "Seri finali ve jenerik akışı tamamlandı"],
    stockBase: 160,
  },
  {
    slug: "hentw-premium",
    title: "HENTW Premium — Sonsuz Uzay",
    path: "/oyunlar/hentw-premium/",
    type: "Hayatta Kalma",
    status: "Oynanabilir",
    description: "Sonu olmayan uzay: kristal ve metal topla, barınak inşa et, canavarlardan kaç ya da savaş.",
    longDescription: "HENTW serisinin bonus oyunu. Dev asteroit haritasında malzeme topla, duvar-taret-can istasyonu ile barınağını kur ve her dakika güçlenen saldırı dalgalarına ne kadar dayanabildiğini gör. En iyi skorun saklanır.",
    accent: "nova",
    controls: "Klavye ve fare (WASD, sağ tık ateş, E, B) · dokunmatik destekli",
    mobileStatus: "Mobil uyumlu",
    mobileNote: "Sanal joystick ve ATEŞ/TOPLA/İNŞA düğmeleri ile telefonda oynanır.",
    achievements: ["İlk barınağını kur", "Saldırı dalgasını atlat", "Rekor kır"],
    updates: ["Sonsuz hayatta kalma modu", "İnşa sistemi: duvar, taret, can istasyonu", "Dokunmatik kontroller eklendi"],
    stockBase: 210,
  },
  {
    slug: "siber-polis",
    title: "Siber Polis",
    path: "/oyunlar/siber-polis/",
    type: "Dedektiflik",
    status: "Oynanabilir",
    description: "Sahte masaüstünde dosyaları karıştır, kilitleri kır ve 11 vakada suçlu robotları ihbar et.",
    longDescription: "Siber Polis Akademisi'ne hoş geldin! Sahte bir bilgisayar masaüstünde dosyaları incele, çark kilidi, kod, sinyal yakalama, yapboz ve fark bulma bulmacalarını çöz ve her vakanın sonunda şüpheliyi ihbar et. 11 seviye, kolay mod ve rozet sistemi var.",
    accent: "sky",
    controls: "Fare ve klavye (pencere sürükleme, çift tıklama)",
    mobileStatus: "Masaüstü önerilir",
    mobileNote: "Sahte masaüstü ve pencere sistemi fare ile en iyi oynanır.",
    achievements: ["İlk vakayı çöz", "Tüm rozetleri topla", "11 vakayı bitirip Baş Siber Polis ol"],
    updates: ["11 seviyeli vaka sistemi eklendi", "5 bulmaca türü: çark, kod, sinyal, yapboz, fark", "Kolay mod ve ilerleme kaydı hazır"],
    stockBase: 140,
  },
  {
    slug: "2d-car-simulator",
    title: "2D Car Simulator",
    path: "/oyunlar/2d-car-simulator/",
    type: "Çizgi Bulmaca",
    status: "Oynanabilir",
    description: "Basılı tut, çizgiyi çiz, bırak — araba kendisi gider. Arabayı kamyonetin açık arkasına sok!",
    longDescription: "Arabayı sen sürmüyorsun; sen yolu çiziyorsun. Basılı tutup rampa ve köprüler çiz, bıraktığında araba dümdüz ilerler. Boşlukları aş, duvarların üstünden geç ve arabayı kamyonetin açık kasasına sok. 5 bölüm, kaldığın yerden devam.",
    accent: "amber",
    controls: "Fare veya parmak (basılı tut + çiz)",
    mobileStatus: "Mobil uyumlu",
    mobileNote: "Dokunmatik ekranda parmakla çizgi çizilir.",
    achievements: ["İlk bölümü geç", "Duvarın üstünden çizgi çiz", "5 bölümü de bitir"],
    updates: ["Çizgi çizme + araba fiziği", "5 levelli kamyonet bulmacası", "Kaldığın bölümden devam"],
    stockBase: 99,
  },
  {
    slug: "space-arena",
    title: "Space Arena",
    path: "/oyunlar/space-arena/",
    type: "Piksel Dövüş / Parkur",
    status: "Oynanabilir",
    description: "2D piksel yan görünüm: rastgele rakiple dövüş veya sonsuz parkur. SpaceCoin topla, 10 karakteri aç.",
    longDescription: "Space Arena — yumruk ve tekme ile dövüş, rastgele bot rakip; ya da gittikçe zorlaşan sonsuz parkurda mesafe koş. SpaceCoin ile 10 uzay savaşçısını aç. Tamamen piksel grafik.",
    accent: "cosmos",
    controls: "WASD/oklar, Space zıpla, J yumruk, K tekme · dokunmatik",
    mobileStatus: "Mobil uyumlu",
    mobileNote: "Ekran altı hareket ve yumruk/tekme/zıpla düğmeleri var.",
    achievements: ["İlk dövüşü kazan", "100 m parkur", "Tüm karakterleri aç"],
    updates: ["Dövüş ve parkur modları", "10 kilitli karakter + SpaceCoin", "Piksel 2D yan görünüm"],
    stockBase: 188,
  },
  {
    slug: "yaris-sehri",
    title: "Hakorocks Şehri",
    path: "/oyunlar/yaris-sehri/",
    type: "Çok Oyunculu Yarış",
    status: "Oynanabilir",
    description: "Hakorocks Şehri'nde arkadaşlarınla gez, dereceli yarış, rampalardan uç, altın kazan ve araba galerisini topla!",
    longDescription: "Hakorocks Şehri — açık şehirde çok oyunculu gezinme, Yarış Alanı ve Zamana Karşı etkinlikleri, puanlı Dereceli Yarış eşleştirmesi ve rampalı Tek Mod akrobasi haritası. Etkinliklerden altın kazan, 6 arabalık galeriyi topla; altın, arabalar ve puan hesabında saklanır. Parti koduyla arkadaşlarınla aynı dünyaya düş. İlk girişte öğretici seni karşılar.",
    accent: "red",
    controls: "WASD/ok tuşları · dokunmatik ekran düğmeleri",
    mobileStatus: "Mobil uyumlu",
    mobileNote: "Ekran altı gaz/fren/direksiyon düğmeleri ile telefonda oynanır.",
    achievements: ["İlk yarışını kazan", "Zamana karşı rekor kır", "Efsane arabasını garaja al"],
    updates: ["Altın ekonomisi + 6 arabalık galeri", "Dereceli Yarış: puan eşleştirmeli, bot dolgulu", "Tek Mod akrobasi: rampalar ve halkalar", "Öğretici haritası + 20 altın hediye"],
    stockBase: 195,
  },
];

const FUSION_GAME_PATH = "/oyunlar/birlesim-arenasi/";
// Godot paketleri (zip) siteye konana dek indirilen oyunlar tarayıcıda oynanmaya devam eder.
const PC_DOWNLOADS_READY = new Set(["denizdeki-yasam", "in-a-space-3", "zaman-saati-2", "zaman-saati","in-a-space", "in-a-space-2", "uc-topragin-atesi", "ultimate-car-drive"]);
{
  for (const game of games) {
    if (!game.download || PC_DOWNLOADS_READY.has(game.slug)) continue;
    delete game.download;
    game.status = "Oynanabilir";
    game.mobileStatus = game.slug === "in-a-space-2" ? "Mobil uyumlu" : "Masaüstü önerilir";
    game.mobileNote = game.slug === "in-a-space-2"
      ? "Telefonda solda joystick, sağda kaydırarak bakış, küçük aksiyon tuşları."
      : "Fare ile bakış (pointer lock) ve klavye gerektirdiği için masaüstünde oynanır.";
    game.longDescription = game.longDescription.replace(/ Godot ile yapılmış bilgisayar sürümü.*$/, " Bilgisayar sürümü (Godot) yakında indirilebilir olacak.");
    game.updates = game.updates.filter((item) => !item.startsWith("Godot"));
  }
}

// Mac ve Linux sürümleri (2026-12-20): temp/mac_linux_export.py çıkarır, her oyunun release.ps1'i de yeniler.
// Dosyalar: /indir/<slug>-mac.zip (Intel + Apple Silicon) ve /indir/<slug>-linux.zip (64 bit).
// ?v= Windows bağlantısındakiyle aynıdır; böylece sürüm çıkınca üçü birlikte yenilenir.
const PC_PLATFORM_SIZES = {
  "denizdeki-yasam": ["58 MB", "28 MB"],
  "zaman-saati": ["62 MB", "31 MB"],
  "zaman-saati-2": ["62 MB", "31 MB"],
  "ultimate-car-drive": ["64 MB", "33 MB"],
  "uc-topragin-atesi": ["61 MB", "30 MB"],
  "in-a-space": ["61 MB", "30 MB"],
  "in-a-space-2": ["61 MB", "30 MB"],
};
const PC_PLATFORM_NAMES = { windows: "Windows", mac: "Mac", linux: "Linux" };
for (const game of games) {
  if (!game.download) continue;
  game.downloads = { windows: { href: game.download, size: game.downloadSize } };
  const sizes = PC_PLATFORM_SIZES[game.slug];
  if (!sizes) continue;
  const v = new URL(game.download, "https://hakorocks.local").searchParams.get("v") || "1";
  game.downloads.mac = { href: `/indir/${game.slug}-mac.zip?v=${v}`, size: sizes[0] };
  game.downloads.linux = { href: `/indir/${game.slug}-linux.zip?v=${v}`, size: sizes[1] };
  game.mobileNote = game.mobileNote.replace("Tarayıcıda değil, Windows'ta çalışır.", "Tarayıcıda değil; Windows, Mac ve Linux bilgisayarlarda çalışır.");
  game.updates = ["Mac ve Linux sürümü çıktı! Oyun artık Windows'un yanında Mac (Intel ve Apple Silicon) ve Linux bilgisayarlarda da oynanıyor. Mac ve Linux'ta siteden, Windows'ta Hakorocks Launcher'dan kurulur." + (game.slug === "in-a-space" ? "" : " Otomatik güncellemeler üçünde de çalışır."), ...game.updates];
}

// Siteye girilen bilgisayarın türü: İndir düğmesi buna uygun dosyayı verir.
function pcPlatform() {
  const ua = navigator.userAgent || "";
  const platform = navigator.userAgentData?.platform || navigator.platform || "";
  if (/Mac/i.test(platform) || /Macintosh|Mac OS X/.test(ua)) return "mac";
  if (/Linux|X11/i.test(platform + " " + ua) && !/Android|CrOS/i.test(ua)) return "linux";
  return "windows";
}

function gameDownloadFor(game, platform = pcPlatform()) {
  const choice = game.downloads?.[platform] ? platform : "windows";
  return { platform: choice, ...(game.downloads?.[choice] || { href: game.download, size: game.downloadSize }) };
}

// Siteden oyun indirilmez, Launcher gerekir (Hakan, 2026-12-23). Launcher sadece Windows'ta olduğu için
// Mac ve Linux sürümü olan oyunlar o bilgisayarlarda siteden iner. `download` alanları silinmez:
// Launcher kataloğu (scripts/build-launcher-catalog.mjs) oyunların sürümünü oradan okur.
function needsLauncher(game) {
  return Boolean(game.download) && gameDownloadFor(game).platform === "windows";
}
for (const game of games) {
  if (!game.download) continue;
  game.longDescription = game.longDescription.replace(/ Godot ile yapılmış bilgisayar (?:sürümü|oyunu):[^.]*\./, " Godot ile yapılmış bilgisayar oyunu.");
  game.mobileNote = `Bilgisayar oyunu: Windows'ta Hakorocks Launcher'dan kurulur ve oynanır.${game.downloads?.mac ? " Mac ve Linux'ta siteden indirilir." : ""}`;
}

// Yayından kaldırılan oyunlar: kartta "Çok yakında" yazar, oynanamaz/indirilemez (Hakan, 2026-12-06).
const COMING_SOON_SLUGS = new Set(["sonsuz-kitap", "uc-robot", "in-a-space-3"]);

// Oyun vitrini kategori çipleri (renderGameFilters / gameCategories).
const GAME_CATEGORIES = [
  ["tumu", "Tümü"],
  ["pc", "💻 Bilgisayar"],
  ["3d", "3D"],
  ["cok", "Çok oyunculu"],
  ["aksiyon", "Aksiyon"],
  ["macera", "Macera"],
  ["yaris", "Yarış & Uçuş"],
  ["zeka", "Bulmaca & Kurma"],
];
for (const game of games) {
  if (!COMING_SOON_SLUGS.has(game.slug)) continue;
  game.comingSoon = true;
  delete game.download;
  game.status = "Çok yakında";
}

const NEW_GAME_SLUGS = new Set(["denizdeki-yasam", "in-a-space-3", "zaman-saati-2", "zaman-saati","ultimate-car-drive", "uc-topragin-atesi", "in-a-space-2", "in-a-space","kayip-odalar", "vipend-3d", "karanlik-labirent", "ejderha-ucus", "hentw", "hentw2", "hentw3", "hentw-premium", "siber-polis", "2d-car-simulator", "yaris-sehri", "hako-vurus", "uzay-yarisi", "isin-savasi", "beyaz-bardak", "make-city"]);
/** Only games the Birleşim Arenası client actually implements. */
const FUSION_GAME_SLUGS = new Set([
  "annenden-kac",
  "bardak",
  "essiz-zindan",
  "skeleton-wars",
  "rhgpo",
  "siyah-adam",
  "vale",
  "robot-avcisi",
]);

const upcomingGames = [
  {
    title: "Skeleton Wars 2",
    description: "Karanlık gözlerden başlayan yeni bölüm için hazırlık klasörü hazır.",
    label: "Devam ediyor",
    status: "Hazırlanıyor",
  },
];

const projects = [
  {
    title: "Sesli Parti",
    description: "Parti koduyla arkadaşlarınla buluş, kareli alanda gezin; yakınındakileri net, uzaktakileri kısık duy.",
    label: "Yeni proje",
    link: "/projeler/sesli-parti/",
  },
  {
    title: "Oyun Motoru Denemeleri",
    description: "Babylon.js, canvas ve fizik denemeleri için yeni proje alanı.",
    label: "Hazır altyapı",
  },
  {
    title: "Canlı Studio Paneli",
    description: "Site açık kişi, oyunda kişi, cihaz dağılımı ve oyun borsası API ile güncellenir.",
    label: "Yeni sistem",
  },
  {
    title: "Yeni Web Projeleri",
    description: "Projeler klasörüne eklenen her çalışma sitede vitrine taşınabilir.",
    label: "Geliştirme alanı",
  },
];

const mobileFeatures = [
  {
    title: "Ortak mobil oyun kolu",
    description: "WASD isteyen oyunlara ekranda hareket, bakış ve aksiyon düğmeleri gelir.",
    label: "Yeni",
  },
  {
    title: "Tam ekran ve ana sayfa",
    description: "Oyun içinde H düğmesi ana merkeze döner; tam ekran düğmesi telefonda kolay erişilir.",
    label: "Hızlı",
  },
  {
    title: "Temiz HUD",
    description: "Vale, Robot Avcısı ve zindan ekranları telefonda daha az alan kaplayacak şekilde toparlandı.",
    label: "Mobil",
  },
  {
    title: "Fotoğraf rozeti",
    description: "Ö tuşu rozeti mobil kontrol panelinin üstüne çıkmaz; oyun fotoğrafları vitrine düşer.",
    label: "Paylaş",
  },
];

const newsItems = [
  {
    date: "Yeni",
    title: "Karanlık Labirent yayında",
    description: "Zifiri karanlık labirent, 3 altın anahtar ve 2 dakikada bir gizli lanet. Arkadaşlarınla kaç!",
  },
  {
    date: "Yeni",
    title: "Ejderha Uçuşu yayında",
    description: "Vadide koş, kayıp ejderhayı bul, bin ve yüzük parkurunu uçarak geç.",
  },
  {
    date: "Yeni",
    title: "Make City yayında",
    description: "Kendi şehrini kur: yollar, binalar, Sonsuz Para veya Ekonomi modu.",
  },
  {
    date: "Yeni",
    title: "Beyaz Bardak yayında",
    description: "Beyaz bir bardak ol, evden kaç, zombi bardakları ez; parti koduyla arkadaşlarınla zıpla.",
  },
  {
    date: "Yeni",
    title: "Işın Savaşı yayında",
    description: "Çok oyunculu arena: party koduyla arkadaşlarınla ışın tabancası savaşı. Sona kalan kazanır!",
  },
  {
    date: "Yeni",
    title: "Uzay Yarışı yayında",
    description: "Meteor yağmurundan kaç, yıldızları topla ve turbo ile skorunu katla.",
  },
  {
    date: "Yeni",
    title: "Hako Vuruş yayında",
    description: "Yeni aksiyon arenası: yumrukla, atıl, combo patlat ve boss dalgalarını ez.",
  },
  {
    date: "Mobil",
    title: "Oyunlara mobil kontrol modu geldi",
    description: "Eşsiz Zindan, Skeleton Wars, Vale ve Robot Avcısı için ortak dokunmatik oyun kolu eklendi.",
  },
  {
    date: "Bugün",
    title: "Fotoğraf tuşu görünür oldu",
    description: "Oyun ekranlarının sağ altına Ö tuşunu hatırlatan fotoğraf rozeti eklendi.",
  },
  {
    date: "Yeni",
    title: "Canlı oyun borsası yayında",
    description: "Site açık kişi, aktif oyuncu ve oyun ilgisi artık canlı panoda hareket ediyor.",
  },
  {
    date: "Studio",
    title: "+team tarzı oyun ekranı",
    description: "Oyun kartına basınca detay, başarımlar, notlar, fotoğraflar ve puanlama açılır.",
  },
];

const badgeDefinitions = [
  {
    id: "visitor",
    title: "İlk Ziyaret",
    description: "Hakorocks Studio ana üssünü açtın.",
    isUnlocked: (state) => Boolean(state.visitedAt),
  },
  {
    id: "explorer",
    title: "Oyun Kaşifi",
    description: "Bir oyun detay ekranı açtın.",
    isUnlocked: (state) => Boolean(state.openedGame),
  },
  {
    id: "player",
    title: "Oyuncu",
    description: "Bir oyunu başlattın veya oyun sayfasına girdin.",
    isUnlocked: (state) => state.playedGames.length > 0,
  },
  {
    id: "voice-room",
    title: "Sesli Oda",
    description: "Bir sesli odaya girdin.",
    isUnlocked: (state) => Boolean(state.voiceRoomJoined),
  },
  {
    id: "shadow-seeker",
    title: "Siyah Adam Kaşifi",
    description: "Siyah Adam oyununu açtın.",
    isUnlocked: (state) => state.playedGames.includes("siyah-adam"),
  },
  {
    id: "rhgpo-pilot",
    title: "RHGPO Pilotu",
    description: "RHGPO'da limana yanaştın.",
    isUnlocked: (state) => state.playedGames.includes("rhgpo"),
  },
  {
    id: "circle-leader",
    title: "Çember Lideri",
    description: "Siyah Adam ve sesli odayı birlikte kullandın.",
    isUnlocked: (state) => state.playedGames.includes("siyah-adam") && state.voiceRoomJoined,
  },
  {
    id: "skeleton",
    title: "Skeleton Savaşçısı",
    description: "Skeleton Wars oynadın.",
    isUnlocked: (state) => state.playedGames.includes("skeleton-wars"),
  },
  {
    id: "photographer",
    title: "Fotoğrafçı",
    description: "Ö tuşuyla oyun fotoğrafı çektin.",
    isUnlocked: (state) => state.photoCount > 0,
  },
  {
    id: "critic",
    title: "Oyun Eleştirmeni",
    description: "Bir oyuna yıldız puanı verdin.",
    isUnlocked: (state) => state.ratedGames.length > 0,
  },
  {
    id: "guest",
    title: "Ziyaretçi Defteri",
    description: "Deftere kısa bir mesaj bıraktın.",
    isUnlocked: (state) => Boolean(state.guestbook),
  },
  {
    id: "trailer",
    title: "Fragman Pilot",
    description: "HAKO ROCKS fragmanını baştan oynattın.",
    isUnlocked: (state) => Boolean(state.trailerPlayed),
  },
  {
    id: "favorite",
    title: "Favori Seçici",
    description: "Bir oyunu favorilerine ekledin.",
    isUnlocked: (state) => (state.favoriteGames || []).length > 0,
  },
  {
    id: "commenter",
    title: "Yorumcu",
    description: "Bir oyun için yorum yazdın.",
    isUnlocked: (state) => (Number(state.commentCount) || 0) > 0,
  },
  {
    id: "voter",
    title: "Topluluk Oyuncusu",
    description: "Yeni oyun oylamasına katıldın.",
    isUnlocked: (state) => Boolean(state.votedIdea),
  },
  {
    id: "photo-like",
    title: "Fotoğraf Beğenisi",
    description: "Bir oyun fotoğrafını beğendin.",
    isUnlocked: (state) => (Number(state.photoLikes) || 0) > 0,
  },
  {
    id: "surprise",
    title: "Sürpriz Kutusu",
    description: "Günlük sürpriz kutusunu açtın.",
    isUnlocked: (state) => Boolean(state.surpriseOpened),
  },
  {
    id: "easter",
    title: "Gizli İpucu",
    description: "Hakorocks gizli ipucunu buldun.",
    isUnlocked: (state) => Boolean(state.easterEggFound),
  },
  {
    id: "launcher",
    title: "Launcher Pilotu",
    description: "Hakorocks Launcher merkezini kullandın.",
    isUnlocked: (state) => Boolean(state.launcherOpened),
  },
  {
    id: "hako-striker",
    title: "Hako Vurucu",
    description: "Hako Vuruş arenasına girdin.",
    isUnlocked: (state) => state.playedGames.includes("hako-vurus"),
  },
];

const dailyBadgePool = [
  {
    id: "daily-rhgpo",
    title: "Günün Kaptanı",
    description: "Bugünün rozetinde RHGPO'yu aç ve limana doğru yola çık.",
    isUnlocked: (state) => state.playedGames.includes("rhgpo"),
  },
  {
    id: "daily-shadow",
    title: "Gizli Dedektif",
    description: "Siyah Adam odasına girerek bugünün sosyal rozetini aç.",
    isUnlocked: (state) => state.playedGames.includes("siyah-adam"),
  },
  {
    id: "daily-dungeon",
    title: "Zindan Nöbetçisi",
    description: "Eşsiz Zindan'ı aç ve bugünün aksiyon rozetini yakala.",
    isUnlocked: (state) => state.playedGames.includes("essiz-zindan"),
  },
  {
    id: "daily-skeleton",
    title: "Kemik Savaşçısı",
    description: "Skeleton Wars oynayanlara bugünün savaş rozeti gelir.",
    isUnlocked: (state) => state.playedGames.includes("skeleton-wars"),
  },
  {
    id: "daily-vale",
    title: "Vale Ustası",
    description: "Vale oyununu aç ve bugünün park görevine başla.",
    isUnlocked: (state) => state.playedGames.includes("vale"),
  },
  {
    id: "daily-robot",
    title: "Robot Avcısı Günü",
    description: "Robot Avcısı'nı açarak laboratuvar rozetini kazan.",
    isUnlocked: (state) => state.playedGames.includes("robot-avcisi"),
  },
  {
    id: "daily-photo",
    title: "Günün Fotoğrafçısı",
    description: "Bir oyun ekranında Ö tuşu ile fotoğraf çek.",
    isUnlocked: (state) => state.photoCount > 0,
  },
  {
    id: "daily-critic",
    title: "Yıldız Hakemi",
    description: "Bir oyuna puan ver ve bugünün eleştirmen rozetini aç.",
    isUnlocked: (state) => state.ratedGames.length > 0,
  },
  {
    id: "daily-guest",
    title: "Defter İmzası",
    description: "Ziyaretçi defterine kısa bir mesaj bırak.",
    isUnlocked: (state) => Boolean(state.guestbook),
  },
  {
    id: "daily-trailer",
    title: "Fragman Saati",
    description: "HAKO ROCKS fragmanını oynat ve bugünün sahne rozetini al.",
    isUnlocked: (state) => Boolean(state.trailerPlayed),
  },
  {
    id: "daily-collector",
    title: "Rozet Toplayıcı",
    description: "En az üç farklı oyunu açarak günlük koleksiyonu büyüt.",
    isUnlocked: (state) => state.playedGames.length >= 3,
  },
  {
    id: "daily-vurus",
    title: "Gece Vurucu",
    description: "Hako Vuruş'u aç ve ilk dalgayı ez.",
    isUnlocked: (state) => state.playedGames.includes("hako-vurus"),
  },
];

const DAILY_BADGE_COUNT = 6;

const leagueDefinitions = [
  { id: "acemi", title: "Acemi", minPoints: 0, short: "A", tone: "green" },
  { id: "acemi-plus", title: "Acemi+", minPoints: 100, short: "A+", tone: "cyan" },
  { id: "bakir", title: "Bakır", minPoints: 260, short: "B", tone: "copper" },
  { id: "elmas", title: "Elmas", minPoints: 520, short: "E", tone: "diamond" },
  { id: "efsanevi", title: "Efsanevi", minPoints: 900, short: "EF", tone: "legend" },
];

const leaguePointValues = {
  game: 35,
  details: 8,
  rating: 22,
  photo: 45,
  guestbook: 24,
  trailer: 18,
  voice: 35,
  fusion: 60,
  launcher: 10,
  bot: 16,
  clickGame: 30,
};

const tournamentTemplates = [
  {
    id: "hakorocks-cup",
    title: "Hakorocks Kupası",
    status: "Kayıt açık",
    rule: "Bugünün seçilen oyunlarında puan topla, haftalık tabloda yüksel.",
    prize: "Şampiyon rozeti + özel kişiler adaylığı",
  },
  {
    id: "fusion-cup",
    title: "Birleşim Arenası",
    status: "Günlük mod",
    rule: "Her gün iki oyun birleşir; ana oyuna diğer oyundan özellik eklenir ve mod çok oyunculu sayılır.",
    prize: "Birleşim madalyası",
  },
  {
    id: "league-sprint",
    title: "Lig Sıra Atlama",
    status: "Sürekli",
    rule: "Oyun aç, fotoğraf çek, puan ver ve görevleri bitirerek Acemi'den Efsanevi'ye çık.",
    prize: "Lig madalyası ve profil rozeti",
  },
];

const fusionFeaturePool = [
  "çok oyunculu takım yarışı",
  "ortak skor hedefi",
  "gece-gündüz görev turu",
  "boss veya final dalgası",
  "parkur + savaş karışımı",
  "harita üstünde gizli hedef",
  "oyuncular arası yardım puanı",
  "son dakika oylaması",
];

const leagueMedalDefinitions = [
  { id: "ilk-puan", title: "İlk Puan", description: "Lig puanı kazandın.", isEarned: (state) => state.points > 0 },
  { id: "uc-oyun", title: "3 Oyun", description: "Üç farklı oyun açtın.", isEarned: (_state, badges) => badges.playedGames.length >= 3 },
  { id: "bes-oyun", title: "5 Oyun", description: "Beş farklı oyun açtın.", isEarned: (_state, badges) => badges.playedGames.length >= 5 },
  { id: "birlesim", title: "Birleşim Avcısı", description: "Bugünün birleşen iki oyununu da açtın.", isEarned: (state) => isFusionCompleted(dailyBadgeKey(), state) },
  { id: "efsanevi-gorev", title: "Efsanevi Görev", description: "Günlük 5 efsanevi görevini tamamladın.", isEarned: (state) => areLegendaryTasksComplete(dailyBadgeKey(), state) },
  { id: "ozel-kisi", title: "Özel Kişi", description: "Özel kişiler ligine girdin.", isEarned: (state) => Boolean(state.eliteMember) },
];

const specialPeopleBase = [
  { name: "Hakan Umut", nickname: "hakorocks", league: "Efsanevi", points: 1120 },
  { name: "Test Bot 1", nickname: "testbot1", league: "Efsanevi", points: 1085 },
  { name: "Test Bot 2", nickname: "testbot2", league: "Elmas", points: 820 },
  { name: "Test Bot 3", nickname: "testbot3", league: "Elmas", points: 790 },
  { name: "Studio Arkadaşı", nickname: "studio", league: "Bakır", points: 560 },
  { name: "Kupa Oyuncusu", nickname: "kupa", league: "Bakır", points: 540 },
  { name: "Zindan Ustası", nickname: "zindan", league: "Acemi+", points: 430 },
  { name: "Robot Takımı", nickname: "robot", league: "Acemi+", points: 410 },
  { name: "RHGPO Kaptanı", nickname: "kaptan", league: "Acemi", points: 330 },
  { name: "Siyah Dedektif", nickname: "dedektif", league: "Acemi", points: 315 },
];

const specialChallengers = [
  { name: "Yeni Meydan Okuyan", nickname: "challenger", league: "Elmas", points: 760 },
  { name: "Mobil Şampiyon", nickname: "mobil", league: "Bakır", points: 650 },
  { name: "Birleşim Uzmanı", nickname: "birlesim", league: "Elmas", points: 780 },
  { name: "Günlük Görevci", nickname: "gorevci", league: "Bakır", points: 620 },
];

const sessionId = getSessionId();
const gameMap = new Map(games.map((game) => [game.slug, game]));
let badgeState = ensureBadgeState();
let leagueState = refreshLeagueState(ensureLeagueState());
let latestStats = createFallbackStats();
let latestPhotos = [];
let latestRatings = createFallbackRatings();
let latestGuestbook = [];
let latestFeedback = [];
let latestAnnouncements = [];
let latestComments = createFallbackComments();
let latestVotes = createFallbackVotes();
let latestHealth = createFallbackHealth();
let latestSocial = createFallbackSocial();
let latestVoice = createFallbackVoice();
let latestClickGame = createFallbackClickGame();
let latestSeason = createFallbackSeason();

function createFallbackSeason() {
  return { season: 0, objective: null, game: null, startedAt: "", endsAt: 0, top: [], pastSeasons: [] };
}
let notificationPermission =
  typeof Notification !== "undefined" && Notification && typeof Notification.permission === "string"
    ? Notification.permission
    : "default";
let selectedGame = games[0];
let selectedPhotoFilter = "all";
let selectedInviteGameSlug = localStorage.getItem("hakorocks-invite-game") || "robot-avcisi";
let selectedVoiceRoomId = localStorage.getItem("hakorocks-voice-room") || "hakorocks-oda";
let voiceClient = null;
let soundEnabled = localStorage.getItem("hakorocks-sound") !== "off";
let favoriteGames = ensureFavoriteGames();
let selectedTheme = localStorage.getItem("hakorocks-theme") || "dark";
let selectedMusic = localStorage.getItem("hakorocks-music") || musicOptions[0].id;
let surpriseState = ensureSurpriseState();
let launcherQuery = "";
let launcherMode = "all";
let hakoBotAnswer = "HakoBot hazır. Bir butona basınca sana kısa öneri verir.";
let hakoBotMessages = ensureHakoBotMessages();
let micTestStatus = "Mikrofon testi bekliyor.";
let performanceState = createPerformanceState();
let clickGameState = createClickGameState();
let clickGameTimerId = 0;
let millionHState = {
  visible: false,
  copied: false,
  status: "",
};
let millionHTextCache = "";
let audioContext;
let adminToken = localStorage.getItem("hakorocksAdminToken") || "";
let adminPanelState = null;
let publicState = { maintenance: false, removedGames: {}, publishedGames: [], adminUsers: [] };
let banInfo = null;
let appealStatus = "";
let dismissedWarningNote = "";
let reportQuery = "";
let reportResults = [];
let reportTarget = "";
let panelReportQuery = "";
let authId = "";
let authRecaptchaSiteKey = "";
let authStage = 0;
let authBackupAvailable = false;
let authViaBackup = false;
let authChallengeQuestion = "";
let recaptchaToken = "";
const authLockTimers = {};
let adminAccountsQuery = "";
let adminAccounts = [];
let banAccountsQuery = "";
let banAccounts = [];
let selectedBanNickname = "";
const AUTH_GATE_KEY = "hakorocks-auth-gate";
const AUTH_TOKEN_KEY = "hakorocks-auth-token";
const AUTH_PROFILE_KEY = "hakorocks-auth-profile";
// Geçici: kapı beyaz ekran yaptığı için kapalı. Hesap API duruyor; site her zaman açılsın.
const AUTH_GATE_ENABLED = false;
let authGatePassed = !AUTH_GATE_ENABLED
  || localStorage.getItem(AUTH_GATE_KEY) === "1"
  || Boolean(localStorage.getItem(AUTH_TOKEN_KEY));
let authGateView = "home"; // home | register | login | welcome | manage
let authGateStatus = "";
let authWelcomeName = "";
let authBusy = false;

function readStoredAuthToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY) || "";
}

function readStoredAuthProfile() {
  try {
    const raw = JSON.parse(localStorage.getItem(AUTH_PROFILE_KEY) || "null");
    if (raw && typeof raw === "object") return raw;
  } catch {}
  return null;
}

function persistAuthSession({ authToken, account, welcomeName } = {}) {
  if (authToken) localStorage.setItem(AUTH_TOKEN_KEY, authToken);
  const profile = {
    id: account?.id || readStoredAuthProfile()?.id || "",
    name: welcomeName || account?.name || readStoredAuthProfile()?.name || "",
    nickname: account?.nickname || readStoredAuthProfile()?.nickname || "",
  };
  localStorage.setItem(AUTH_PROFILE_KEY, JSON.stringify(profile));
  localStorage.setItem(AUTH_GATE_KEY, "1");
  authGatePassed = true;
}

function clearAuthSession() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_PROFILE_KEY);
  localStorage.removeItem(AUTH_GATE_KEY);
  authGatePassed = false;
}

// Tema, HTML kurulduktan sonra uygulanır (erken light tema beyaz ekran gibi görünmesin)
document.documentElement.dataset.authGate = AUTH_GATE_ENABLED && !authGatePassed ? "locked" : "open";

function markSiteReady() {
  document.documentElement.dataset.siteReady = "1";
  // Guvenlik: <html> uzerinde hidden/aria-hidden kalirsa tum sayfa bos gorunur.
  document.documentElement.removeAttribute("hidden");
  document.documentElement.removeAttribute("aria-hidden");
  document.body?.classList?.add("site-ready");
  const boot = document.getElementById("boot-shell");
  if (boot) boot.hidden = true;
}

function paintEmergencyScreen(message) {
  const root = document.querySelector("#app");
  if (!root) return;
  markSiteReady();
  root.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:center;background:#0b0d10;color:#f7f4ea;min-height:100vh;padding:24px;text-align:center;">
      <div>
        <div style="width:96px;height:96px;margin:0 auto 16px;display:grid;place-items:center;border:3px solid #35d2ff;border-radius:20px;color:#35d2ff;font-size:3rem;font-weight:900;">H</div>
        <p style="font-size:1.6rem;font-weight:900;color:#35d2ff;margin:0 0 12px;">Hakorocks Studio</p>
        <p style="color:#ffd166;margin:0 0 18px;">${String(message || "Sayfa yüklenemedi.")}</p>
        <button type="button" onclick="location.reload()" style="min-height:48px;padding:0 20px;border:0;border-radius:12px;background:#35d2ff;color:#071012;font-weight:800;cursor:pointer;">Yenile</button>
        <button type="button" onclick="try{localStorage.clear()}catch(e){};location.reload()" style="min-height:48px;padding:0 20px;margin-left:8px;border:1px solid rgba(255,255,255,.2);border-radius:12px;background:transparent;color:#f7f4ea;font-weight:800;cursor:pointer;">Temizle ve yenile</button>
      </div>
    </div>
  `;
}

// Kapı içeriği sonra doldurulur
try {
document.querySelector("#app").innerHTML = `
  ${AUTH_GATE_ENABLED ? `
  <div class="auth-gate" data-auth-gate ${authGatePassed ? "hidden" : ""} aria-hidden="${authGatePassed ? "true" : "false"}">
    <div class="auth-gate-bg" aria-hidden="true"></div>
    <div class="auth-gate-shell" data-auth-gate-shell></div>
  </div>
  ` : ""}

  <div class="site-shell" data-site-shell>
  <header class="site-header" data-header>
    <a class="brand" href="#top" aria-label="Hakorocks Studio ana sayfa">
      <span class="brand-mark">H</span>
      <span>Hakorocks Studio</span>
    </a>
    <nav class="nav" aria-label="Ana menü">
      <a href="#oyunlar">Oyunlar</a>
      <a href="#launcher">Launcher</a>
      <a href="#fragman">Fragman</a>
      <a href="#haberler">Haberler</a>
      <a href="#hesap">Hesap</a>
    </nav>
    <button class="nav-sound" type="button" data-sound-toggle aria-pressed="${soundEnabled ? "true" : "false"}">
      Ses: ${soundEnabled ? "Açık" : "Kapalı"}
    </button>
  </header>

  <main id="top">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-media" aria-hidden="true"></div>
      <canvas class="hero-stars" aria-hidden="true"></canvas>
      <div class="hero-intro">
        <div class="hero-content">
          <p class="eyebrow">Tarayıcıda oynanan oyunlar ve yaratıcı kod</p>
          <h1 id="hero-title">Hakorocks Studio</h1>
          <p class="hero-copy">
            Ben Hakan Umut Akadal. Oyunlar burada, hemen altında.
            Bir karta bas: tarayıcıda oyna ya da Hakorocks Launcher'dan kur.
          </p>
          <div class="hero-actions">
            <button class="button primary" type="button" data-random-game>Rastgele oyun</button>
            <a class="button secondary" href="#fragman">Fragmanı izle</a>
            ${isPhoneOrTablet() ? "" : launcherDownloadButton("Launcher indir")}
          </div>
          ${isPhoneOrTablet() ? "" : `<div class="download-strip" aria-label="Bilgisayar oyunları">
            <span class="download-strip-label">💻 ${pcPlatform() === "windows" ? "Launcher'da oyna" : "Bilgisayara indir"}</span>
            ${games.filter((game) => game.download).map((game) => renderPlayAction(game, "download-chip", "", `aria-label="${game.title}${needsLauncher(game) ? ": Launcher'da oyna" : " indir"}"`).replace("İndir", game.title)).join("")}
          </div>`}
        </div>
        <aside class="hero-panel" aria-label="Stüdyo özeti">
          <strong>${games.filter((game) => !game.comingSoon).length} oyun</strong>
          <span>Tarayıcıda ve bilgisayarda</span>
        </aside>
      </div>
      <div class="hero-games games-section" id="oyunlar" aria-labelledby="games-title">
        <div class="section-heading">
          <p class="eyebrow">Oyun vitrini</p>
          <h2 id="games-title">Oyunun üstüne bas, hemen oyna.</h2>
        </div>
        ${renderGameFilters()}
        <div class="game-grid">
          ${renderGameCards()}
        </div>
      </div>
    </section>

    <section class="section daily-game-section" aria-label="Günün oyunu">
      ${renderDailyGame()}
    </section>


    <section class="section launcher-section" id="launcher" aria-labelledby="launcher-title">
      ${renderLauncherPromo(games, isPhoneOrTablet())}
      <div class="section-heading hl-hub-heading">
        <p class="eyebrow">Tarayıcıda hızlı seçim</p>
        <h3>Devam et, favorilerini aç, rastgele oyuna gir veya arama yap.</h3>
      </div>
      <div data-launcher-hub>
        ${renderLauncherHub()}
      </div>
    </section>





    <section class="section intro-section" id="hakkimda" aria-labelledby="about-title">
      <div class="section-heading">
        <p class="eyebrow">Hakan Umut Akadal</p>
        <h2 id="about-title">Kendi oyun evrenimi kuruyorum.</h2>
      </div>
      <div class="about-grid">
        <article class="about-copy">
          <p>
            Kod yazmayı, oyun fikirleri üretmeyi ve yaptığım şeyleri arkadaşlarımla paylaşmayı seviyorum.
            Bu site benim portfolyom, oyun vitrinim ve yeni projelerimi büyüteceğim yer.
          </p>
          <p>
            Tarayıcıda anında açılan oyunlar ve Godot ile yaptığım bilgisayar oyunları burada.
            Her oyun güncellendikçe sitede yeni sürümü yayına çıkıyor.
          </p>
        </article>
        <aside class="profile-card" aria-label="Mini profil">
          <span>Mini profil</span>
          <h3>Hakan Umut Akadal</h3>
          <p>Oyun, proje ve teknoloji keşiflerini burada topluyor.</p>
          <strong>Herkese açık</strong>
          <small>hakorocks.akadal.tr</small>
        </aside>
        <div class="stats-grid" aria-label="Stüdyo bilgileri">
          <div><strong>${games.filter((game) => !game.comingSoon).length}</strong><span>yayındaki oyun</span></div>
          <div><strong>${games.filter((game) => game.download).length}</strong><span>bilgisayar oyunu</span></div>
          <div><strong>3D</strong><span>Godot ve Babylon.js</span></div>
          <div><strong>2026</strong><span>yayında</span></div>
        </div>
      </div>
    </section>

    <section class="section resume-section" id="ozgecmis" aria-labelledby="resume-title">
      <div class="section-heading">
        <p class="eyebrow">Özgeçmiş</p>
        <h2 id="resume-title">Hakan Umut Akadal</h2>
      </div>
      <div class="resume-grid">
        <article class="resume-card wide">
          <h3>Merhaba!</h3>
          <p>
            Hakorocks Studio, oyun geliştirme, yeni projeler üretme ve teknolojiyi keşfetme
            odağında ilerliyor. Kendi oyunlarını geliştiriyor ve bunları bu web sitesinde paylaşıyor.
          </p>
        </article>
        <article class="resume-card">
          <h3>Odak alanları</h3>
          <ul>
            <li>Tarayıcı oyunları</li>
            <li>Canlı web deneyleri</li>
            <li>Paylaşılabilir stüdyo vitrini</li>
            <li>Hızlı yayın akışı</li>
          </ul>
        </article>
        <article class="resume-card">
          <h3>Notlar</h3>
          <ul>
            <li>Yeni oyunlar ana vitrinde görünür.</li>
            <li>Haberler ve duyurular canlı güncellenir.</li>
            <li>Projeler ayrı klasörde düzenli tutulur.</li>
          </ul>
        </article>
      </div>
    </section>


    <section class="section news-section" id="haberler" aria-labelledby="news-title">
      <div class="section-heading">
        <p class="eyebrow">Hakorocks Haberleri</p>
        <h2 id="news-title">Stüdyodaki son gelişmeler.</h2>
        <p class="section-note">Sol tarafta otomatik haber kartları, sağ tarafta public geri bildirim ve şifreli duyuru alanı var.</p>
      </div>
      <div class="lp-home-news" data-hako-news></div>
      <div class="news-layout">
        <div class="news-grid">
          ${newsItems.map(renderNewsItem).join("")}
        </div>
        <div class="news-sidebar">
          <div class="feedback-panel">
            <div class="announcement-lock">
              <span>Herkese açık</span>
              <strong>Geri bildirim ve talepler</strong>
            </div>
            <form class="feedback-form" data-feedback-form>
              <label>
                İsim
                <input name="name" maxlength="32" placeholder="İstersen adını yaz" />
              </label>
              <label>
                Tür
                <select name="kind">
                  <option value="Geri bildirim">Geri bildirim</option>
                  <option value="Talep">Talep</option>
                  <option value="Fikir">Fikir</option>
                </select>
              </label>
              <label>
                Mesaj
                <textarea name="message" maxlength="220" placeholder="Site veya oyunlar için kısa not" required></textarea>
              </label>
              <button class="button primary" type="submit">Gönder</button>
              <p class="form-status" data-feedback-status aria-live="polite"></p>
            </form>
            <div class="feedback-feed" data-feedback-list>
              ${renderFeedback()}
            </div>
          </div>
          <div class="announcement-panel">
            <div class="announcement-editor">
              <div class="announcement-lock">
                <span>Şifreli alan</span>
                <strong>Duyuru yayınla</strong>
              </div>
              <form class="announcement-form" data-announcement-form>
                <label>
                  Şifre
                  <input name="password" type="password" autocomplete="current-password" placeholder="Duyuru şifresi" required />
                </label>
                <label>
                  Başlık
                  <input name="title" maxlength="60" placeholder="Duyuru başlığı" required />
                </label>
                <label>
                  Duyuru
                  <textarea name="message" maxlength="240" placeholder="Arkadaşlarına göstermek istediğin mesaj" required></textarea>
                </label>
                <button class="button primary" type="submit">Duyuru yayınla</button>
                <p class="form-status" data-announcement-status aria-live="polite"></p>
              </form>
            </div>
            <div class="announcement-feed" data-announcement-list>
              ${renderAnnouncements()}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section social-section" id="hesap" aria-labelledby="social-title">
      <div class="section-heading">
        <p class="eyebrow">Hesap merkezi</p>
        <h2 id="social-title">Profil, arkadaş, davet ve hesap yönetimi.</h2>
        <p class="section-note">İsim, takma ad ve şifre ile hesap oluştur. Bildirimleri açarsan yeni oyun, günün oyunu ve duyuru haberini masaüstünde söyleriz.</p>
      </div>
      <div class="account-layout">
        <article class="account-panel">
          <div class="account-panel-head">
            <div>
              <span>Hesap işlemleri</span>
              <strong>Profil ve oturum</strong>
            </div>
            <button class="button secondary" type="button" data-notification-permission>Bildirimleri aç</button>
          </div>
          <div class="account-action-row" data-account-action-row>
            <button class="button secondary" type="button" data-account-new>Yeni hesap</button>
            <button class="button secondary" type="button" data-account-switch>Hesap değiştir</button>
            <button class="button secondary" type="button" data-account-delete>Hesabı sil</button>
            <button class="button secondary danger" type="button" data-account-delete-all>Bütün hesapları sil</button>
          </div>
          <form class="account-form" data-account-form>
            <label>
              İsim
              <input name="name" maxlength="40" placeholder="Gerçek ad" autocomplete="name" required />
            </label>
            <label>
              Takma ad
              <input name="nickname" maxlength="24" placeholder="Oyunda görünecek ad" autocomplete="nickname" required />
            </label>
            <label>
              Şifre
              <input name="password" type="password" maxlength="64" placeholder="En az 3 karakter" autocomplete="new-password" required />
            </label>
            <label>
              Profil resmi
              <input name="avatar" type="file" accept="image/*" />
            </label>
            <button class="button primary" type="submit">Hesap oluştur / güncelle</button>
            <p class="form-status" data-account-status aria-live="polite"></p>
          </form>
        </article>
        <article class="account-panel" data-account-dashboard>
          ${renderAccountDashboard()}
        </article>
      </div>
    </section>

    <section class="section trailer-section" id="fragman" aria-labelledby="trailer-title">
      <div class="section-heading">
        <p class="eyebrow">30 saniyelik fragman</p>
        <h2 id="trailer-title">HAKO ROCKS tanıtım videosu.</h2>
      </div>
      <div class="trailer-layout">
        <div class="trailer-stage is-playing" data-trailer-stage aria-label="Hakorocks fragman videosu">
          <div class="space-field" aria-hidden="true"></div>
          <div class="trailer-scene scene-logo">
            <strong>HAKO ROCKS</strong>
            <span>Uzay sesi</span>
          </div>
          <div class="trailer-scene scene-skeleton">
            <strong>Skeleton Wars</strong>
            <span>Kendi geliştirdiğim oyunlar</span>
          </div>
          <div class="trailer-scene scene-space">
            <strong>Uzay Macerası</strong>
            <span>Keşfet, savaş, eğlen!</span>
          </div>
          <div class="trailer-scene scene-action">
            <strong>Hızlı aksiyon sahneleri</strong>
            <span>Zindan, robotlar, yarış ve savaş</span>
          </div>
          <div class="trailer-scene scene-final">
            <strong>hakorocks.akadal.tr</strong>
            <span>Hemen Oyna!</span>
          </div>
          <div class="trailer-progress" aria-hidden="true"></div>
        </div>
        <aside class="trailer-panel">
          <button class="button primary" type="button" data-trailer-play>Fragmanı baştan oynat</button>
          <p>0:00 HAKO ROCKS logosu, 0:03 Skeleton Wars, 0:08 Uzay Macerası, 0:15 aksiyon, 0:22 hemen oyna.</p>
        </aside>
      </div>
    </section>









    <section class="section upcoming-section" id="yakinda" aria-labelledby="upcoming-title">
      <div class="section-heading">
        <p class="eyebrow">Yakında gelecek oyunlar</p>
        <h2 id="upcoming-title">Sıradaki fikirler için vitrin hazır.</h2>
      </div>
      <div class="project-grid">
        ${upcomingGames.map(renderProjectCard).join("")}
      </div>
    </section>



  </main>

  <footer class="site-footer">
    <div>
      <strong>Hakorocks Studio</strong>
      <span>Hakan Umut Akadal tarafından geliştiriliyor.</span>
    </div>
    <a href="#top">Yukarı çık</a>
  </footer>

  <section class="game-modal" data-game-modal hidden>
    <button class="modal-backdrop" type="button" data-modal-close aria-label="Detay ekranını kapat"></button>
    <article class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button class="modal-close" type="button" data-modal-close aria-label="Kapat">×</button>
      <div data-modal-content></div>
    </article>
  </section>

  <section class="game-modal" data-admin-login hidden>
    <button class="modal-backdrop" type="button" data-admin-login-close aria-label="Yönetici girişini kapat"></button>
    <article class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="admin-login-title">
      <button class="modal-close" type="button" data-admin-login-close aria-label="Kapat">×</button>
      <div class="admin-login" data-admin-auth></div>
    </article>
  </section>

  <section class="game-modal" data-admin-panel hidden>
    <button class="modal-backdrop" type="button" data-admin-panel-close aria-label="Yönetici odasını kapat"></button>
    <article class="modal-panel admin-panel" role="dialog" aria-modal="true" aria-labelledby="admin-panel-title">
      <button class="modal-close" type="button" data-admin-panel-close aria-label="Kapat">×</button>
      <div data-admin-panel-content></div>
    </article>
  </section>

  <div class="admin-blocker" data-maintenance-screen hidden>
    <div class="admin-blocker-card">
      <h2>Bakım Arası</h2>
      <p>Birazdan döneceğiz!</p>
    </div>
  </div>

  <div class="admin-blocker" data-ban-screen hidden></div>

  <div class="warning-banner" data-warning-banner hidden></div>

  <div class="admin-anim" data-admin-animation hidden>
    <div class="anim-scene" data-anim-scene>
      <div class="anim-light"></div>
      <div class="anim-door"><span class="anim-lock" data-anim-lock>🔒</span></div>
      <div class="anim-key" data-anim-key>🔑</div>
    </div>
    <p class="anim-text" data-anim-text hidden>🎉 Hoş geldiniz Hakan Umut. Yönetici doğrulaması başarıyla tamamlandı.</p>
    <button class="button secondary anim-skip" type="button" data-anim-skip>Atla</button>
  </div>
  </div>
`;
} catch (error) {
  console.error("Site HTML kurulamadı:", error);
  paintEmergencyScreen("Ana sayfa kurulurken hata oluştu. Yenile veya kapıyı sıfırla.");
}

function renderMillionHSection() {
  const text = millionHState.visible ? getMillionHText() : "";
  return `
    <div class="million-h-panel">
      <div class="section-heading compact">
        <p class="eyebrow">1 milyon h</p>
        <h2 id="million-h-title">Bana tıkla.</h2>
        <p class="section-note">
          Düğmeye basınca altta 1.000.000 tane h oluşur. İstersen panoya kopyalayabilirsin.
        </p>
      </div>
      <button class="button primary" type="button" data-million-h-toggle>
        ${millionHState.visible ? "1.000.000 h hazır" : "Bana tıkla"}
      </button>
      ${millionHState.visible ? `
        <div class="million-h-result">
          <p class="million-h-warning">
            Not: Bilgisayar kopyalayamayabilir veya bazı kısmını kopyalamaz. Sebep: metin çok büyük.
          </p>
          <button class="button secondary" type="button" data-million-h-copy>Panoya kopyala</button>
          <p class="form-status" data-million-h-status aria-live="polite">${millionHState.status}</p>
          <textarea class="million-h-output" readonly spellcheck="false" aria-label="1 milyon tane h">${text}</textarea>
        </div>
      ` : ""}
    </div>
  `;
}

function getMillionHText() {
  if (!millionHTextCache) millionHTextCache = "h".repeat(1_000_000);
  return millionHTextCache;
}

function renderMillionHPanel() {
  const panel = document.querySelector("#milyon-h");
  if (panel) panel.innerHTML = renderMillionHSection();
}

function renderLauncherHub() {
  const recommended = getLauncherRecommendedGame();
  const continueGame = getLauncherContinueGame();
  const launcherGames = getLauncherGames();
  const activeCount = latestStats.playing ?? 0;
  return `
    <div class="launcher-layout">
      <article class="launcher-console poster-${recommended.accent}">
        <div class="launcher-console-copy">
          <span class="status-pill">Bugünün önerisi</span>
          <h3>${recommended.title}</h3>
          <p>${recommended.description}</p>
          <div class="launcher-actions">
            <button class="button primary" type="button" data-game-open="${recommended.slug}" data-launcher-use>Detayını aç</button>
            ${renderPlayAction(recommended, "button secondary", "Oyuna gir", "data-launcher-use")}
            <button class="button secondary" type="button" data-continue-game data-launcher-use>Devam et: ${continueGame.title}</button>
          </div>
        </div>
        <div class="launcher-console-stats">
          <div><strong>${games.length}</strong><span>oyun</span></div>
          <div><strong>${favoriteGames.length}</strong><span>favori</span></div>
          <div><strong>${activeCount}</strong><span>aktif</span></div>
        </div>
      </article>

      <aside class="launcher-radar">
        <div class="account-box-head">
          <h3>Görev radarı</h3>
          <span class="status-pill">${renderLauncherMissionCount()}</span>
        </div>
        <div class="launcher-mission-list">
          ${renderLauncherMissions()}
        </div>
      </aside>

      <section class="launcher-library">
        <div class="launcher-toolbar">
          <div class="segmented" aria-label="Launcher filtresi">
            ${[
              ["all", "Tümü"],
              ["favorites", "Favoriler"],
              ["recent", "Son oynanan"],
              ["hard", "Zorlar"],
            ].map(([mode, label]) => `
              <button type="button" data-launcher-mode="${mode}" class="${launcherMode === mode ? "is-active" : ""}">${label}</button>
            `).join("")}
          </div>
          <label class="launcher-search">
            <span>Oyun ara</span>
            <input data-launcher-search value="${escapeHtml(launcherQuery)}" maxlength="40" placeholder="Robot, zindan, vale..." />
          </label>
          <button class="button secondary" type="button" data-random-game data-launcher-use>Rastgele oyun</button>
        </div>
        <div class="launcher-game-grid" data-launcher-grid>
          ${launcherGames.length ? launcherGames.map(renderLauncherGameCard).join("") : renderLauncherEmpty()}
        </div>
      </section>
    </div>
  `;
}

function renderLauncherMissionCount() {
  const missions = getLauncherMissions();
  return `${missions.filter((mission) => mission.done).length}/${missions.length}`;
}

function getLauncherMissions() {
  return [
    {
      title: "Launcher merkezini kullan",
      detail: "Bir oyun detayını, devam et veya rastgele oyunu launcher içinden aç.",
      done: Boolean(badgeState.launcherOpened),
    },
    {
      title: "Favori oyun seç",
      detail: "Bir oyunu favorilere ekle.",
      done: favoriteGames.length > 0,
    },
    {
      title: "Fragmanı izle",
      detail: "HAKO ROCKS fragmanını baştan oynat.",
      done: Boolean(badgeState.trailerPlayed),
    },
  ];
}

function renderLauncherMissions() {
  return getLauncherMissions().map((mission) => `
    <article class="launcher-mission ${mission.done ? "is-done" : ""}">
      <span>${mission.done ? "Tamam" : "Bekliyor"}</span>
      <strong>${mission.title}</strong>
      <small>${mission.detail}</small>
    </article>
  `).join("");
}

function renderNewBadge(game) {
  if (game.comingSoon) return '<span class="new-badge">ÇOK YAKINDA</span>';
  const pc = game.download ? '<span class="pc-badge">💻 Bilgisayar</span>' : "";
  return (NEW_GAME_SLUGS.has(game.slug) ? '<span class="new-badge">YENİ</span>' : "") + pc;
}

// Telefon/tablet: genişliğe değil cihaza bakar (iPadOS kendini Mac gibi tanıtır).
function isPhoneOrTablet() {
  const ua = navigator.userAgent || "";
  if (/Android|iPhone|iPad|iPod|Mobile|Tablet|Silk|Kindle/i.test(ua)) return true;
  if (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) return true;
  return Boolean(window.matchMedia?.("(pointer: coarse)").matches && !window.matchMedia?.("(any-pointer: fine)").matches);
}

// Bilgisayar (Godot) oyunlarında Windows'ta "Launcher'da oyna" çıkar ve /launcher/ sayfasına gider;
// Mac ve Linux'ta "İndir" çıkar (needsLauncher).
// Telefon ve tablette indirme yerine "Mobilde oynanmaz" yazar.
function renderPlayAction(game, className, label, extraAttrs = "") {
  if (game.comingSoon) {
    return `<span class="${className} coming-soon-link" aria-disabled="true">⏳ Çok yakında</span>`;
  }
  if (game.download && isPhoneOrTablet()) {
    return `<span class="${className} no-mobile-link" aria-disabled="true">📵 Mobilde oynanmaz</span>`;
  }
  if (needsLauncher(game)) {
    return `<a class="${className} launcher-link" href="/launcher/" ${extraAttrs}>${label === "" ? "İndir" : "🚀 Launcher'da oyna"}</a>`;
  }
  if (game.download) {
    const file = gameDownloadFor(game);
    const size = file.size ? ` <small>${file.size}</small>` : "";
    return `<a class="${className} download-link" href="${file.href}" download data-play-game="${game.slug}" data-download-title="${game.title}" data-download-platform="${file.platform}" ${extraAttrs}><i class="download-icon" aria-hidden="true"></i>İndir${size}</a>`;
  }
  return `<a class="${className}" href="${game.path}" data-play-game="${game.slug}" ${extraAttrs}>${label}</a>`;
}

// Oyun penceresindeki indirme notu: bu bilgisayara göre nasıl açılır + üç platformun bağlantısı.
function renderDownloadNote(game) {
  if (needsLauncher(game)) {
    return `<p class="download-note">🚀 Bu oyun <b>Hakorocks Launcher</b> ile oynanır: <a href="/launcher/">Launcher'ı indir</a>, hesabınla gir, Store Pro'da <b>${game.title}</b> oyununu bul ve İndir'e bas. Güncellemeleri de Launcher yapar.</p>`;
  }
  const file = gameDownloadFor(game);
  const howTo = {
    mac: `Mac sürümü: zip'i aç, <b>${game.title}</b> uygulamasına çift tıkla (Intel ve Apple Silicon, macOS 11+). İlk açılışta macOS doğrulayamadığını söylerse <b>Sistem Ayarları → Gizlilik ve Güvenlik → Yine de Aç</b>'a bas; bir kez yeter.`,
    linux: `Linux sürümü: zip'i aç, <b>.x86_64</b> dosyasına çift tıkla. Açılmazsa sağ tık → <b>Program olarak çalıştır</b> ya da terminalde <code>chmod +x</code> yap. 64 bit Linux ve OpenGL 3.3 gerekir.`,
  }[file.platform];
  const others = game.downloads?.mac
    ? `<span class="download-platforms">Başka bilgisayar: ${Object.entries(game.downloads).filter(([platform]) => platform !== "windows").map(([platform, item]) =>
      `<a href="${item.href}" download data-play-game="${game.slug}" data-download-title="${game.title}" data-download-platform="${platform}"${platform === file.platform ? ' aria-current="true"' : ""}>${PC_PLATFORM_NAMES[platform]}${item.size ? ` <small>${item.size}</small>` : ""}</a>`).join(" · ")} · <a href="/launcher/">Windows (Launcher)</a></span>`
    : "";
  return `<p class="download-note">💻 ${howTo} ${others}</p>`;
}

function getDailyGame() {
  const playable = games.filter((game) => !game.comingSoon);
  return playable[hashString(`${dailyBadgeKey()}:daily-game`) % playable.length];
}

function renderDailyGame() {
  const game = getDailyGame();
  const viaLauncher = needsLauncher(game);
  return `
    <a class="daily-game-card" href="${game.download ? (isPhoneOrTablet() ? "#oyunlar" : viaLauncher ? "/launcher/" : gameDownloadFor(game).href) : game.path}" ${game.download && !isPhoneOrTablet() && !viaLauncher ? `download data-download-title="${game.title}" data-download-platform="${gameDownloadFor(game).platform}"` : ""} ${viaLauncher ? "" : `data-play-game="${game.slug}"`}>
      <span class="daily-game-label">🎮 Günün Oyunu</span>
      <span class="daily-game-body">
        <strong>${game.title}</strong>
        <span>${game.description}</span>
      </span>
      <span class="daily-game-cta">${game.download ? (isPhoneOrTablet() ? "📵 Mobilde oynanmaz" : viaLauncher ? "Launcher'da oyna →" : "İndir ↓") : "Oyna →"}</span>
    </a>
  `;
}

function renderLauncherGameCard(game) {
  const extra = gameExtra(game);
  const stats = latestStats.games?.[game.slug] ?? createGameStat(game, 0);
  const isFavorite = favoriteGames.includes(game.slug);
  const comments = latestComments.games?.[game.slug]?.length ?? 0;
  const media = game.image
    ? `<img src="${game.image}" alt="${game.title} oyun kapağı" loading="lazy" />`
    : `<div class="game-poster poster-${game.accent}" aria-hidden="true"><span>${game.title.slice(0, 2)}</span></div>`;
  return `
    <article class="launcher-game-card">
      <div class="launcher-game-media">${media}${renderNewBadge(game)}</div>
      <div class="launcher-game-body">
        <div class="game-meta">
          <span>${game.type}</span>
          <span>${extra.difficulty}</span>
          <span>${extra.averagePlayTime}</span>
        </div>
        <h3>${game.title}</h3>
        <p>${game.description}</p>
        <div class="launcher-game-stats">
          <span>${Math.round(stats.value ?? game.stockBase)} index</span>
          <span>${stats.opens ?? 0} açılış</span>
          <span>${comments} yorum</span>
        </div>
        ${renderProgressBar(extra.progress, "Hazırlık")}
        <div class="launcher-game-actions">
          <button class="button primary" type="button" data-game-open="${game.slug}" data-launcher-use>Detay</button>
          ${renderPlayAction(game, "button secondary", "Oyna", "data-launcher-use")}
          <button class="favorite-button ${isFavorite ? "is-active" : ""}" type="button" data-favorite-game="${game.slug}" aria-pressed="${isFavorite ? "true" : "false"}">
            ${isFavorite ? "Favoride" : "Favori"}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderLauncherEmpty() {
  return `
    <article class="launcher-empty">
      <h3>Bu filtrede oyun yok</h3>
      <p>Aramayı temizle veya tüm oyunlara dön.</p>
      <button class="button secondary" type="button" data-launcher-mode="all">Tümünü göster</button>
    </article>
  `;
}

function getLauncherRecommendedGame() {
  return games[hashString(`${dailyBadgeKey()}:launcher`) % games.length];
}

function getLauncherContinueGame() {
  const recent = [...badgeState.playedGames].reverse().find((slug) => gameMap.has(slug));
  return gameMap.get(recent) || getLauncherRecommendedGame();
}

function getLauncherGames() {
  const query = launcherQuery.trim().toLocaleLowerCase("tr-TR");
  let list = [...games];
  if (launcherMode === "favorites") {
    list = favoriteGames.map((slug) => gameMap.get(slug)).filter(Boolean);
  } else if (launcherMode === "recent") {
    list = [...new Set([...badgeState.playedGames].reverse())].map((slug) => gameMap.get(slug)).filter(Boolean);
  } else if (launcherMode === "hard") {
    list = list.filter((game) => gameExtra(game).difficulty === "Zor");
  }
  if (!query) return list;
  return list.filter((game) => [
    game.title,
    game.type,
    game.description,
    gameExtra(game).difficulty,
  ].some((value) => value.toLocaleLowerCase("tr-TR").includes(query)));
}

function renderHakoBotChat() {
  return `
    <div class="hakobot-layout">
      <article class="hakobot-console">
        <div class="hakobot-head">
          <div>
            <span class="status-pill">Yazılı sohbet</span>
            <h3>HakoBot</h3>
          </div>
          <button class="button secondary" type="button" data-bot-clear>Sohbeti temizle</button>
        </div>
        <div class="hakobot-messages" aria-live="polite">
          ${hakoBotMessages.map(renderHakoBotMessage).join("")}
        </div>
        <form class="hakobot-form" data-hakobot-form>
          <label>
            Mesaj
            <input name="message" maxlength="180" placeholder="Örn: En zor oyun hangisi?" autocomplete="off" required />
          </label>
          <button class="button primary" type="submit">Gönder</button>
          <p class="form-status" data-hakobot-status aria-live="polite"></p>
        </form>
      </article>
      <aside class="hakobot-side">
        <h3>Hızlı sorular</h3>
        <div class="hakobot-quick-list">
          ${[
            "Oyunlar nerede?",
            "Launcher ne işe yarar?",
            "En zor oyun hangisi?",
            "Mini oyun nasıl çalışacak?",
            "Site canlıya nasıl geçer?",
            "Rozet nasıl kazanılır?",
          ].map((question) => `
            <button type="button" data-bot-quick="${escapeHtml(question)}">${question}</button>
          `).join("")}
        </div>
      </aside>
    </div>
  `;
}

function renderHakoBotMessage(message) {
  const isBot = message.role === "bot";
  return `
    <article class="hakobot-message ${isBot ? "is-bot" : "is-user"}">
      <strong>${isBot ? "HakoBot" : "Sen"}</strong>
      <p>${escapeHtml(message.text)}</p>
    </article>
  `;
}

function ensureHakoBotMessages() {
  const fallback = [{
    role: "bot",
    text: "Merhaba, ben HakoBot. Bana oyunları, rozetleri, launcher'ı, mini oyunu veya siteyi sorabilirsin.",
    createdAt: new Date().toISOString(),
  }];
  try {
    const stored = JSON.parse(localStorage.getItem("hakorocks-bot-messages") || "[]");
    if (!Array.isArray(stored) || !stored.length) return fallback;
    return stored
      .filter((item) => item && typeof item === "object")
      .map((item) => ({
        role: item.role === "user" ? "user" : "bot",
        text: String(item.text || "").slice(0, 240),
        createdAt: item.createdAt || new Date().toISOString(),
      }))
      .filter((item) => item.text)
      .slice(-18);
  } catch {
    return fallback;
  }
}

function saveHakoBotMessages() {
  localStorage.setItem("hakorocks-bot-messages", JSON.stringify(hakoBotMessages.slice(-18)));
}

function renderHakoBotPanel() {
  const panel = document.querySelector("[data-hakobot-panel]");
  if (panel) panel.innerHTML = renderHakoBotChat();
  bindOnce(document.querySelector("[data-hakobot-form]"), "submit", submitHakoBotChat);
}

function submitHakoBotChat(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const input = form.elements.message;
  const message = String(input.value || "").trim();
  const status = form.querySelector("[data-hakobot-status]");
  if (message.length < 2) {
    if (status) status.textContent = "Biraz daha uzun yaz.";
    return;
  }
  pushHakoBotConversation(message);
  form.reset();
}

function pushHakoBotConversation(message) {
  const answer = createHakoBotReply(message);
  const now = new Date().toISOString();
  hakoBotMessages = [
    ...hakoBotMessages,
    { role: "user", text: message, createdAt: now },
    { role: "bot", text: answer, createdAt: now },
  ].slice(-18);
  hakoBotAnswer = answer;
  saveHakoBotMessages();
  updateBadgeState((state) => {
    state.botMessages = (Number(state.botMessages) || 0) + 1;
  });
  awardLeaguePoints(`bot:${dailyBadgeKey()}`, leaguePointValues.bot, { action: "bot" });
  renderHakoBotPanel();
  renderStudioPanel();
  renderLauncherPanel();
  renderStudioPulsePanel();
}

function createHakoBotReply(message) {
  const text = message.toLocaleLowerCase("tr-TR");
  const compactText = text.replace(/\s+/g, " ").trim();
  const hardGames = games.filter((game) => gameExtra(game).difficulty === "Zor").map((game) => game.title).join(", ");
  const favorite = getMostLovedGame();
  const fusion = getDailyFusion();
  const mentionedGame = games.find((game) => includesAny(text, [
    game.title.toLocaleLowerCase("tr-TR"),
    game.slug,
    game.slug.replaceAll("-", " "),
  ]));
  if (!compactText) {
    return "Bir şey yazarsan cevap verebilirim. Oyun, rozet, mini oyun, fotoğraf veya canlı yayın diye sorabilirsin.";
  }
  if (includesAny(text, ["merhaba", "selam", "günaydın", "gunaydin"])) {
    return "Merhaba. Hakorocks Studio'da oyunlara bakabilir, yorum yazabilir, fotoğraf beğenebilir ve mini oyunda skor kasabilirsin.";
  }
  if (includesAny(text, ["nasılsın", "nasilsin", "iyi misin", "napıyon", "napıyorsun", "ne yapıyorsun"])) {
    return "Ben iyiyim. Şu an Hakorocks Studio için oyun önerisi, rozet bilgisi, canlı yayın durumu ve mini oyun yardımı verebilirim.";
  }
  if (includesAny(text, ["teşekkür", "tesekkur", "sağ ol", "sag ol", "eyvallah"])) {
    return "Rica ederim. Yeni bir oyun fikri, site bölümü veya mini oyun taktiği sorabilirsin.";
  }
  if (includesAny(text, ["yardım", "yardim", "help", "ne sorabilirim", "komut", "komutlar"])) {
    return "Bana şunları sorabilirsin: en zor oyun, mini oyun nasıl çalışır, rozet nasıl kazanılır, fotoğraf nerede, canlıya nasıl geçer, bugünün birleşimi ne.";
  }
  if (includesAny(text, ["komik", "şaka", "saka", "espri"])) {
    return "Hakorocks şakası: 1 milyon h yazdık ama Google bile 'bu kadar heyecan fazla' dedi.";
  }
  if (includesAny(text, ["1 milyon", "1000000", "milyon h", "bana tıkla", "bana tikla", "panoya", "kopyala"])) {
    return "En alttaki Bana tıkla alanı 1.000.000 tane h üretir. Panoya kopyala düğmesi var ama metin çok büyük olduğu için bazı yerler kabul etmeyebilir.";
  }
  if (mentionedGame) {
    const extra = gameExtra(mentionedGame);
    return `${mentionedGame.title}: ${mentionedGame.description} Zorluk: ${extra.difficulty}, ortalama süre: ${extra.averagePlayTime}. Launcher'dan detayını açabilirsin.`;
  }
  if (includesAny(text, ["launcher", "başlatıcı", "baslatici", "konsol"])) {
    return "Launcher oyun seçme merkezi. Favoriler, son oynananlar, zor oyun filtresi, arama ve rastgele oyun aynı yerde durur.";
  }
  if (includesAny(text, ["zor", "zorluk", "en zor"])) {
    return `Zor oyunlar: ${hardGames}. Başlamak için Robot Avcısı iyi bir meydan okuma olur.`;
  }
  if (includesAny(text, ["mini", "kare", "tık", "tik", "lider", "skor"])) {
    return "Mini oyun 1 dakika sürecek. Ortadaki kareye her basışın sayılacak ve skorun liderlik tablosunda diğer oyuncularla karşılaştırılacak.";
  }
  if (includesAny(text, ["rozet", "profil", "ödül", "odul", "xp", "lp"])) {
    return `Rozetler oyun açma, favori seçme, yorum yazma, HakoBot'a yazma ve mini oyun skoru ile açılır. Şu an en sevilen oyunun: ${favorite}.`;
  }
  if (includesAny(text, ["foto", "fotoğraf", "fotograf", "beğen", "begen"])) {
    return "Oyunlarda Ö tuşuyla fotoğraf çekilebilir. Fotoğraflar sitede görünür; beğeniler haftanın fotoğrafını öne çıkarır.";
  }
  if (includesAny(text, ["yorum", "topluluk", "oylama"])) {
    return "Topluluk bölümünde oyun yorumları, yeni oyun oylaması, etkinlikler ve geliştirici blogu var.";
  }
  if (includesAny(text, ["birleşim", "birlesim", "günün", "gunun"])) {
    return `Bugünün birleşimi ${fusion.base.title} + ${fusion.source.title}. Özel kural: ${fusion.feature}.`;
  }
  if (includesAny(text, ["yayın", "yayin", "deploy", "coolify", "canlı", "canli", "push"])) {
    return "Canlıya geçmek için değişiklikler commit + push yapılır. Coolify main branch'ten yeni Docker build alıp siteyi yayınlar.";
  }
  if (includesAny(text, ["pulse", "enerji", "akış", "akis", "canlı akış", "canli akis"])) {
    return "Studio Pulse, sitenin canlı enerji paneli. Önerilen oyun, görev durumu, yorumlar, bot mesajları ve mini oyun skorunu tek yerde gösterir.";
  }
  if (includesAny(text, ["tema", "ışık", "isik", "karanlık", "karanlik", "müzik", "muzik", "ses"])) {
    return "Studio merkezinde tema ve müzik seçenekleri var. Üstteki Ses düğmesi arayüz biplerini açıp kapatır.";
  }
  if (includesAny(text, ["arkadaş", "arkadas", "davet", "hesap", "profil resmi", "takma ad"])) {
    return "Hesap bölümünde profil oluşturabilir, takma ad seçebilir, arkadaş isteği ve oyun daveti gönderebilirsin.";
  }
  if (includesAny(text, ["ne var", "özellik", "ozellik", "neler var", "site ne"])) {
    return "Sitede Launcher, HakoBot, Studio Pulse, mini oyun, liderlik tablosu, fotoğraf alanı, yorumlar, rozetler ve oyun vitrini var.";
  }
  if (includesAny(text, ["sen kimsin", "bot", "hakobot"])) {
    return "Ben HakoBot. Hakorocks Studio içinde çalışan yazılı yardımcıyım; siteyi gezmene ve oyun seçmene yardım ederim.";
  }
  if (includesAny(text, ["oyun", "oyna", "nerede", "hangi"])) {
    return `Sitede ${games.length} oyun var. En hızlı yol Launcher bölümünü açmak. Bugünün önerisi ${getLauncherRecommendedGame().title}.`;
  }
  return `Bunu tam çözemedim ama yardımcı olayım: "${message.slice(0, 60)}" için oyunlar, rozetler, mini oyun, fotoğraf, Pulse veya canlı yayın tarafından birini sorarsan daha net cevap veririm.`;
}

function includesAny(text, words) {
  return words.some((word) => text.includes(word));
}

function renderStudioPulse() {
  const recommended = getLauncherRecommendedGame();
  const fusion = getDailyFusion();
  const missions = getLauncherMissions();
  const doneCount = missions.filter((mission) => mission.done).length;
  const pulsePercent = Math.max(12, Math.min(100, Math.round((doneCount / missions.length) * 100) + (latestStats.playing || 0) * 4));
  return `
    <div class="pulse-layout">
      <article class="pulse-stage">
        <div class="pulse-orbit" aria-hidden="true">
          <span>H</span>
        </div>
        <div class="pulse-copy">
          <span class="status-pill">Canlı stüdyo</span>
          <h3>${recommended.title}</h3>
          <p>Bugünün önerisi launcher'da hazır. Birleşim modu ${fusion.base.title} + ${fusion.source.title} olarak çalışıyor.</p>
          <div class="pulse-meter">
            <div><span style="width:${pulsePercent}%"></span></div>
            <strong>%${pulsePercent}</strong>
          </div>
        </div>
      </article>

      <aside class="pulse-feed-panel">
        <div class="account-box-head">
          <h3>Canlı akış</h3>
          <span class="status-pill">${latestHealth.status}</span>
        </div>
        <div class="pulse-feed">
          ${getPulseFeedItems().map((item) => `
            <article>
              <span>${item.label}</span>
              <strong>${item.value}</strong>
              <small>${item.detail}</small>
            </article>
          `).join("")}
        </div>
      </aside>

      <section class="pulse-action-panel">
        <a class="button primary" href="#launcher">Launcher'a git</a>
        <a class="button secondary" href="#bot">HakoBot'a yaz</a>
        <a class="button secondary" href="#mini-oyun">Mini oyuna hazırlan</a>
        <button class="button secondary" type="button" data-random-game>Rastgele oyun seç</button>
      </section>
    </div>
  `;
}

function getPulseFeedItems() {
  const fusion = getDailyFusion();
  const commentsTotal = latestComments.total || 0;
  return [
    {
      label: "Aktif oyuncu",
      value: String(latestStats.playing ?? 0),
      detail: `${latestStats.siteOpen ?? 1} cihaz stüdyoda açık.`,
    },
    {
      label: "Bot mesajı",
      value: String(badgeState.botMessages || 0),
      detail: "HakoBot sohbet rozeti için sayılır.",
    },
    {
      label: "Görev durumu",
      value: renderLauncherMissionCount(),
      detail: "Launcher görev radarındaki ilerleme.",
    },
    {
      label: "Yorumlar",
      value: String(commentsTotal),
      detail: "Oyun detaylarında görünen toplam yorum.",
    },
    {
      label: "Kare skoru",
      value: String(latestClickGame.personalBest?.score ?? badgeState.clickGameBest ?? 0),
      detail: "1 dakikalık mini oyundaki en iyi skorun.",
    },
    {
      label: "Birleşim",
      value: `${fusion.base.title} + ${fusion.source.title}`,
      detail: fusion.feature,
    },
  ];
}

function renderStudioPulsePanel() {
  const panel = document.querySelector("[data-pulse-panel]");
  if (panel) panel.innerHTML = renderStudioPulse();
}

const SEASON_OBJECTIVE_UNITS = {
  time: (v) => {
    const hours = Math.floor(v / 3600);
    const mins = Math.floor((v % 3600) / 60);
    return hours > 0 ? `${hours} saat ${mins} dk` : `${mins} dk`;
  },
  win: (v) => `${v} galibiyet`,
  point: (v) => `${v} puan`,
  gold: (v) => `🪙${v}`,
};

function formatSeasonScore(objectiveId, score) {
  const formatter = SEASON_OBJECTIVE_UNITS[objectiveId === "arabaci" ? "time" : objectiveId === "yarisci" || objectiveId === "polis" ? "win" : objectiveId === "altin" ? "gold" : "point"];
  return formatter ? formatter(score) : String(score);
}

function renderYarisSeason() {
  const medals = ["🥇", "🥈", "🥉"];
  const objective = latestSeason.objective || null;
  const objectiveId = objective?.id || "yarisci";
  const gameSlug = latestSeason.game?.slug || "yaris-sehri";
  const gameName = latestSeason.game?.name || "Hakorocks Şehri";
  const gameHref = latestSeason.game?.slug ? `/oyunlar/${escapeHtml(gameSlug)}/` : "/";
  const top = (latestSeason.top || []).slice(0, 20);
  const left = Math.max(0, Number(latestSeason.endsAt) - Date.now());
  const days = Math.floor(left / 86400000);
  const hours = Math.floor((left % 86400000) / 3600000);
  const rows = top.length
    ? top
        .map(
          (entry, index) => `
          <article>
            <span>${medals[index] || `${index + 1}.`}</span>
            <strong>${escapeHtml(entry.nickname)}</strong>
            <small>${formatSeasonScore(objectiveId, entry.score)}</small>
          </article>`,
        )
        .join("")
    : `<article><span>🏁</span><strong>Henüz skor yok</strong><small>Bu haftanın temasını ilk sen kazan!</small></article>`;
  const past = (latestSeason.pastSeasons || [])
    .slice(0, 5)
    .map(
      (s) =>
        `<article><span>S${s.season}</span><strong>${(s.top3 || [])
          .map((t) => `${medals[t.rank - 1] || ""} ${escapeHtml(t.nickname)}`)
          .join(" · ")}</strong><small>${escapeHtml(s.game?.name || "Hakorocks Şehri")} — ${(s.top3 || []).map((t) => formatSeasonScore(s.objective, t.score)).join(" / ")}</small></article>`,
    )
    .join("");
  return `
    <div class="pulse-feed-panel season-panel">
      <div class="account-box-head">
        <h3>${objective ? escapeHtml(objective.name) : `Sezon ${latestSeason.season || "—"}`} — ${days} gün ${hours} saat kaldı</h3>
        <a class="button primary" href="${gameHref}">Oyna</a>
      </div>
      ${objective ? `<p class="section-note" style="margin:0 0 8px">${escapeHtml(gameName)} · ${escapeHtml(objective.desc)}</p>` : ""}
      ${latestSeason.goldReward?.text ? `<p class="section-note" style="margin:0 0 8px">🪙 ${escapeHtml(latestSeason.goldReward.text)}</p>` : ""}
      <div class="pulse-feed season-top">${rows}</div>
      ${past ? `<div class="account-box-head" style="margin-top:12px"><h3>Geçmiş sezonlar</h3></div><div class="pulse-feed">${past}</div>` : ""}
      <p class="section-note" style="margin:10px 0 0">
        Sezonlar 7 gün sürer ve sırayla döner — Hakorocks Şehri temaları ve diğer oyunların sezonları.
        Sezon ödülleri: 1. 🪙300 · 2. 🪙200 · 3. 🪙100.
      </p>
    </div>
  `;
}

function renderYarisSeasonPanel() {
  const panel = document.querySelector("[data-season-panel]");
  if (panel) panel.innerHTML = renderYarisSeason();
}

function renderClickGame() {
  const seconds = Math.ceil(clickGameState.remainingMs / 1000);
  const nameValue = getClickGameName();
  return `
    <div class="click-game-layout">
      <article class="click-arena">
        <div class="click-game-head">
          <div>
            <span class="status-pill">${clickGameState.running ? "Oyun başladı" : clickGameState.ended ? "Süre bitti" : "Hazır"}</span>
            <h3>Kare Sayacı</h3>
          </div>
          <div class="click-counters">
            <div><span>Süre</span><strong data-click-time>${formatClickTime(seconds)}</strong></div>
            <div><span>Skor</span><strong data-click-score>${clickGameState.score}</strong></div>
            <div><span>En iyi</span><strong>${latestClickGame.personalBest?.score ?? badgeState.clickGameBest ?? 0}</strong></div>
          </div>
        </div>

        <div class="click-square-stage">
          <button class="click-square" type="button" data-click-square ${clickGameState.running ? "" : "disabled"} aria-label="Ortadaki kareye bas">
            <span>${clickGameState.running ? clickGameState.score : "Başla"}</span>
          </button>
        </div>

        <div class="click-controls">
          <button class="button primary" type="button" data-click-start ${clickGameState.running ? "disabled" : ""}>
            ${clickGameState.ended ? "Tekrar başlat" : "60 saniyeyi başlat"}
          </button>
          <button class="button secondary" type="button" data-click-reset>Temizle</button>
          <p class="form-status" data-click-status aria-live="polite">${clickGameState.status}</p>
        </div>

        <form class="click-submit-form" data-click-submit-form>
          <label>
            Liderlik adı
            <input name="name" maxlength="32" value="${escapeHtml(nameValue)}" placeholder="Adın" ${clickGameState.ended ? "" : "disabled"} required />
          </label>
          <button class="button secondary" type="submit" ${clickGameState.ended && !clickGameState.submitted ? "" : "disabled"}>
            Skoru gönder
          </button>
        </form>
      </article>

      <aside class="click-leaderboard">
        <div class="account-box-head">
          <h3>Liderlik tablosu</h3>
          <span class="status-pill">${latestClickGame.totalPlayers || 0} oyuncu</span>
        </div>
        <div class="click-personal">
          <span>Senin en iyi skorun</span>
          <strong>${latestClickGame.personalBest?.score ?? badgeState.clickGameBest ?? 0}</strong>
        </div>
        <div class="click-leader-list">
          ${renderClickLeaders()}
        </div>
      </aside>
    </div>
  `;
}

function renderClickLeaders() {
  const leaders = latestClickGame.leaders || [];
  if (!leaders.length) {
    return `
      <article class="click-leader empty">
        <strong>İlk skor bekleniyor</strong>
        <span>60 saniyelik turu bitir ve ilk sıraya yerleş.</span>
      </article>
    `;
  }
  return leaders.map((leader) => `
    <article class="click-leader">
      <strong>${leader.rank}</strong>
      <div>
        <span>${escapeHtml(leader.name)}</span>
        <small>${formatDate(leader.updatedAt)}</small>
      </div>
      <em>${leader.score}</em>
    </article>
  `).join("");
}

function renderClickGamePanel() {
  const panel = document.querySelector("[data-click-game-panel]");
  if (panel) panel.innerHTML = renderClickGame();
  bindDynamicForms();
}

function getClickGameName() {
  return latestSocial.account?.nickname
    || localStorage.getItem("hakorocks-click-name")
    || "Hakorocks Oyuncusu";
}

function formatClickTime(seconds) {
  const safeSeconds = Math.max(0, Number(seconds) || 0);
  return `${String(Math.floor(safeSeconds / 60)).padStart(2, "0")}:${String(safeSeconds % 60).padStart(2, "0")}`;
}

function revealMillionH() {
  millionHState = {
    visible: true,
    copied: false,
    status: "1.000.000 tane h oluşturuldu.",
  };
  renderMillionHPanel();
  requestAnimationFrame(() => {
    document.querySelector(".million-h-output")?.focus();
  });
}

async function copyMillionH() {
  const text = getMillionHText();
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      copyMillionHFallback();
    }
    millionHState = {
      ...millionHState,
      copied: true,
      status: "Panoya kopyalandı. Çok büyük olduğu için yapıştırırken bilgisayar zorlanabilir.",
    };
  } catch {
    const copied = copyMillionHFallback();
    millionHState = {
      ...millionHState,
      copied,
      status: copied
        ? "Eski yöntemle kopyalandı. Çok büyük olduğu için bazı programlar tamamını alamayabilir."
        : "Kopyalama başarısız oldu. Metin çok büyük olabilir; istersen kutudan elle seçebilirsin.",
    };
  }
  renderMillionHPanel();
}

function copyMillionHFallback() {
  const output = document.querySelector(".million-h-output");
  if (!output) return false;
  output.focus();
  output.select();
  output.setSelectionRange(0, output.value.length);
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  }
}

function startClickGame() {
  clearInterval(clickGameTimerId);
  clickGameState = {
    durationMs: 60_000,
    remainingMs: 60_000,
    score: 0,
    running: true,
    ended: false,
    submitted: false,
    startedAt: performance.now(),
    status: "Süre başladı. Ortadaki kareye bas.",
  };
  renderClickGamePanel();
  clickGameTimerId = setInterval(tickClickGame, 100);
}

function tickClickGame() {
  if (!clickGameState.running) return;
  const elapsed = performance.now() - clickGameState.startedAt;
  clickGameState.remainingMs = Math.max(0, clickGameState.durationMs - elapsed);
  updateClickGameReadout();
  if (clickGameState.remainingMs <= 0) finishClickGame();
}

function updateClickGameReadout() {
  const timeNode = document.querySelector("[data-click-time]");
  const scoreNode = document.querySelector("[data-click-score]");
  if (timeNode) timeNode.textContent = formatClickTime(Math.ceil(clickGameState.remainingMs / 1000));
  if (scoreNode) scoreNode.textContent = String(clickGameState.score);
  const squareLabel = document.querySelector("[data-click-square] span");
  if (squareLabel) squareLabel.textContent = clickGameState.running ? String(clickGameState.score) : "Başla";
}

function pressClickSquare() {
  if (!clickGameState.running) return;
  clickGameState.score += 1;
  updateClickGameReadout();
  if (clickGameState.score % 25 === 0) playTone(560, 0.05);
}

function finishClickGame() {
  clearInterval(clickGameTimerId);
  clickGameState = {
    ...clickGameState,
    remainingMs: 0,
    running: false,
    ended: true,
    status: `Süre bitti. Skorun ${clickGameState.score}. Liderlik tablosuna gönderebilirsin.`,
  };
  updateBadgeState((state) => {
    state.clickGameBest = Math.max(Number(state.clickGameBest) || 0, clickGameState.score);
  });
  awardLeaguePoints(`click-game:${dailyBadgeKey()}`, leaguePointValues.clickGame, { action: "click-game" });
  renderClickGamePanel();
  renderLauncherPanel();
  renderStudioPulsePanel();
}

function resetClickGame() {
  clearInterval(clickGameTimerId);
  clickGameState = createClickGameState();
  renderClickGamePanel();
}

async function submitClickGameScore(event) {
  event.preventDefault();
  if (!clickGameState.ended || clickGameState.submitted) return;
  const form = event.currentTarget;
  const status = document.querySelector("[data-click-status]");
  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim() || getClickGameName();
  localStorage.setItem("hakorocks-click-name", name);
  if (status) status.textContent = "Skor gönderiliyor...";
  try {
    const response = await fetch("/api/click-game", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId,
        name,
        score: clickGameState.score,
        durationMs: clickGameState.durationMs,
      }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "click-score-failed");
    latestClickGame = data;
    clickGameState = {
      ...clickGameState,
      submitted: true,
      status: "Skor liderlik tablosuna gönderildi.",
    };
    updateBadgeState((state) => {
      state.clickGameBest = Math.max(Number(state.clickGameBest) || 0, clickGameState.score);
    });
    renderClickGamePanel();
  } catch {
    if (status) status.textContent = "Skor gönderilemedi. Tekrar dene.";
  }
}

function renderFusionSpotlight() {
  const fusion = getDailyFusion();
  const fusionStats = latestStats.games?.["birlesim-arenasi"] ?? { playing: 0, opens: 0 };
  const likedFusions = getTopFusions();
  return `
    <div class="spotlight-layout">
      <article class="spotlight-card poster-${fusion.base.accent}">
        <div class="spotlight-copy">
          <span class="status-pill">24 saatlik mod</span>
          <h3>${fusion.base.title} + ${fusion.source.title}</h3>
          <p>
            ${fusion.base.title} ana hedefiyle başla; ${fusion.source.title} içinden gelen
            <strong>${fusion.feature}</strong> kuralı modu değiştirir.
          </p>
          <div class="spotlight-actions">
            <a
              class="button primary"
              href="${FUSION_GAME_PATH}?base=${fusion.base.slug}&source=${fusion.source.slug}"
              data-play-game="birlesim-arenasi"
              data-fusion-base="${fusion.base.slug}"
              data-fusion-source="${fusion.source.slug}"
            >Birleşimi oyna</a>
            <button class="button secondary" type="button" data-random-game>Rastgele oyun</button>
          </div>
        </div>
        <div class="spotlight-meter" aria-label="Birleşim bilgileri">
          <div><strong data-fusion-countdown>${fusionCountdownText()}</strong><span>yeni birleşime kaldı</span></div>
          <div><strong>${fusionStats.playing ?? 0}</strong><span>şu an oynayan</span></div>
          <div><strong>${fusionStats.opens ?? 0}</strong><span>bugünkü açılış</span></div>
        </div>
      </article>
      <aside class="spotlight-side">
        <section class="mini-panel">
          <h3>Birleşim görevleri</h3>
          <div class="legendary-task-list">
            ${renderFusionTasks()}
          </div>
        </section>
        <section class="mini-panel">
          <h3>Geçmiş birleşimler</h3>
          <div class="archive-list">
            ${getFusionArchive().map((item) => `
              <span>${item.day}: ${item.base.title} + ${item.source.title}</span>
            `).join("")}
          </div>
        </section>
        <section class="mini-panel">
          <h3>En sevilen birleşimler</h3>
          <div class="archive-list">
            ${likedFusions.map((item) => `
              <span>${item.base.title} + ${item.source.title} · ${item.likes} beğeni</span>
            `).join("")}
          </div>
        </section>
      </aside>
    </div>
  `;
}

function renderFusionTasks(dayKey = dailyBadgeKey()) {
  const fusion = getDailyFusion(dayKey);
  const daily = leagueState.daily?.[dayKey] || {};
  const played = Array.isArray(daily.games) ? daily.games : [];
  const tasks = [
    { title: `${fusion.base.title} ana kuralını dene`, done: played.includes(fusion.base.slug) },
    { title: `${fusion.source.title} özellik kuralını dene`, done: played.includes(fusion.source.slug) },
    { title: "Birleşim Arenası'nı aç", done: played.includes("birlesim-arenasi") || isFusionCompleted(dayKey) },
  ];
  return tasks.map((task) => `
    <article class="legendary-task ${task.done ? "is-done" : ""}">
      <span>${task.done ? "Bitti" : "Görev"}</span>
      <strong>${task.title}</strong>
      <small>Birleşim rozeti için gerekli.</small>
    </article>
  `).join("");
}

function getFusionArchive(count = 5) {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - index - 1);
    const dayKey = dailyBadgeKey(date);
    const fusion = getDailyFusion(dayKey);
    return {
      day: dailyBadgeDateLabel(dayKey),
      ...fusion,
    };
  });
}

function getTopFusions() {
  return getFusionArchive(8)
    .map((item) => ({
      ...item,
      likes: 12 + (hashString(`${item.base.slug}:${item.source.slug}:likes`) % 88),
    }))
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 3);
}

function fusionCountdownText(date = new Date()) {
  const next = new Date(date);
  next.setHours(24, 0, 0, 0);
  const remaining = Math.max(0, next.getTime() - date.getTime());
  const hours = Math.floor(remaining / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);
  return `${String(hours).padStart(2, "0")}s ${String(minutes).padStart(2, "0")}dk`;
}

function renderSpotlightPanel() {
  const panel = document.querySelector("[data-spotlight-panel]");
  if (panel) panel.innerHTML = renderFusionSpotlight();
}

function renderLauncherPanel() {
  const panel = document.querySelector("[data-launcher-hub]");
  if (panel) panel.innerHTML = renderLauncherHub();
  bindDynamicForms();
}

function markLauncherUsed() {
  updateBadgeState((state) => {
    state.launcherOpened = true;
  });
  awardLeaguePoints(`launcher:${dailyBadgeKey()}`, leaguePointValues.launcher, { action: "launcher" });
}

function renderGamepadBadge(game, extraClass = "") {
  if (!game.controllerBadge) return "";
  const className = ["gamepad-chip", extraClass].filter(Boolean).join(" ");
  return `<span class="${className}"><i class="gamepad-icon" aria-hidden="true"></i>${game.controllerBadge}</span>`;
}

function renderGameCard(game, index) {
  const extra = gameExtra(game);
  const isFavorite = favoriteGames.includes(game.slug);
  const commentCount = latestComments.games?.[game.slug]?.length ?? 0;
  const removal = publicState.removedGames?.[game.slug];
  const media = game.image
    ? `<img src="${game.image}" alt="${game.title} oyun görseli" loading="lazy" />`
    : `<div class="game-poster poster-${game.accent}" aria-hidden="true"><span>${String(index + 1).padStart(2, "0")}</span></div>`;
  const playAction = removal
    ? `<span class="play-link is-removed" aria-disabled="true">${removal.mode === "permanent" ? "Kalıcı olarak kaldırıldı" : "Geçici olarak kaldırıldı"}</span>`
    : renderPlayAction(game, "play-link", "Oyunu aç");

  return `
    <article class="game-card${removal ? " is-removed" : ""}" data-game-cats="${gameCategories(game).join(" ")}">
      <div class="game-card-inner">
        <button class="game-card-link" type="button" data-game-open="${game.slug}" aria-label="${game.title} detaylarını aç">
          <div class="game-media">${media}${renderNewBadge(game)}</div>
          <div class="game-body">
            <div class="game-meta">
              <span>${game.type}</span>
              <span>${game.status}</span>
              <span>${game.mobileStatus}</span>
              <span class="updated-chip">${game.comingSoon ? (game.brandNew ? "Yeni oyun yolda" : "Yakında geri dönecek") : `Yeni: ${extra.lastUpdated}`}</span>
              ${renderGamepadBadge(game)}
            </div>
            <h3>${game.title}</h3>
            <p>${game.description}</p>
            <div class="game-card-stats">
              <span>${extra.difficulty}</span>
              <span>${extra.averagePlayTime}</span>
              <span>${commentCount} yorum</span>
            </div>
            ${renderProgressBar(extra.progress)}
            <span class="detail-link">Detayları aç</span>
          </div>
        </button>
        <div class="game-card-actions">
          ${playAction}
          <button class="favorite-button ${isFavorite ? "is-active" : ""}" type="button" data-favorite-game="${game.slug}" aria-pressed="${isFavorite ? "true" : "false"}">
            ${isFavorite ? "Favoride" : "Favori"}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderCommunityGameCards() {
  return (publicState.publishedGames || []).map((item) => `
    <article class="game-card community-game-card">
      <div class="game-card-inner">
        <div class="game-media"><div class="game-poster poster-mint" aria-hidden="true"><span>★</span></div></div>
        <div class="game-body">
          <div class="game-meta">
            <span class="community-badge">Topluluk Oyunu</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>Yönetici Odası kuyruğundan siteye gönderilen oyun.</p>
        </div>
        <div class="game-card-actions">
          <a class="play-link" href="/api/community-game?id=${encodeURIComponent(item.id)}" target="_blank" rel="noopener">Oyunu aç</a>
        </div>
      </div>
    </article>
  `).join("");
}

function renderGameCards() {
  return games.map(renderGameCard).join("") + renderCommunityGameCards();
}

// Oyun vitrini filtresi: her kartın kategorileri tür, açıklama ve indirme bilgisinden çıkar.
function gameCategories(game) {
  const type = game.type || "";
  const text = `${type} ${game.description || ""}`;
  const cats = ["tumu"];
  if (game.download) cats.push("pc");
  if (/3D/.test(type)) cats.push("3d");
  if (/Çok Oyunculu|Co-op|Parti|Sosyal|Arena/i.test(type) || /arkadaş|party kod|parti kod|çok oyunculu|online/i.test(text)) cats.push("cok");
  if (/Aksiyon|Savaş|Dövüş|FPS|Arena|Hayatta|Zindan/i.test(type)) cats.push("aksiyon");
  if (/Macera|Kaçış|Hikâye|Dedektif|Korku/i.test(type)) cats.push("macera");
  if (/Yarış|Araba|Uçuş|Deniz/i.test(type)) cats.push("yaris");
  if (/Bulmaca|Simülasyon|Şehir|Fizik|Çıkarım/i.test(type)) cats.push("zeka");
  return cats;
}

function renderGameFilters() {
  const counts = Object.fromEntries(GAME_CATEGORIES.map(([id]) => [id, games.filter((game) => gameCategories(game).includes(id)).length]));
  const chips = GAME_CATEGORIES.filter(([id]) => counts[id] > 0)
    .map(([id, label]) => `<button class="game-filter-chip${id === "tumu" ? " is-active" : ""}" type="button" data-game-filter="${id}" aria-pressed="${id === "tumu"}">${label}<small>${counts[id]}</small></button>`)
    .join("");
  return `
    <div class="game-filters" role="search">
      <div class="game-filter-chips" aria-label="Oyun kategorileri">${chips}</div>
      <label class="game-search">
        <span aria-hidden="true">🔍</span>
        <input type="search" data-game-search placeholder="Oyun ara…" aria-label="Oyun ara" autocomplete="off" />
      </label>
    </div>
    <p class="game-filter-empty" data-game-filter-empty hidden>Bu aramayla eşleşen oyun yok.</p>`;
}

function renderProjectCard(project) {
  const inner = `
    <div class="project-badges">
      <span>${project.label}</span>
      ${project.status ? `<em>${project.status}</em>` : ""}
    </div>
    <h3>${project.title}</h3>
    <p>${project.description}</p>
  `;
  if (project.link) {
    return `
    <a class="project-card project-card-link" href="${project.link}">${inner}
    </a>
  `;
  }
  return `
    <article class="project-card">${inner}
    </article>
  `;
}

function renderNewsItem(item) {
  return `
    <article class="news-card">
      <span>${item.date}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </article>
  `;
}

function renderMobileFeature(item) {
  return `
    <article class="mobile-feature-card">
      <span>${item.label}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </article>
  `;
}

function renderMobileStatus(game) {
  return `
    <article class="mobile-status-card">
      <div class="status-card-tags">
        <span>${game.mobileStatus}</span>
        ${renderGamepadBadge(game, "compact")}
      </div>
      <h3>${game.title}</h3>
      <p>${game.mobileNote}</p>
      ${renderPlayAction(game, "", "Oyna")}
    </article>
  `;
}

function renderAnnouncementCard(item) {
  return `
    <article class="announcement-card">
      <span>${formatDate(item.createdAt) || "Bugün"}</span>
      <h3>${escapeHtml(item.title || "Duyuru")}</h3>
      <p>${escapeHtml(item.message || "")}</p>
    </article>
  `;
}

function renderFeedbackCard(item) {
  return `
    <article class="feedback-card">
      <span>${escapeHtml(item.kind || "Geri bildirim")}</span>
      <h3>${escapeHtml(item.name || "Ziyaretçi")}</h3>
      <p>${escapeHtml(item.message || "")}</p>
      <small>${formatDate(item.createdAt)}</small>
    </article>
  `;
}

function renderAnnouncements() {
  if (!latestAnnouncements.length) {
    return `
      <article class="announcement-card empty">
        <span>Hazır</span>
        <h3>İlk duyurunu bekliyor</h3>
        <p>Duyuru şifresini girip ilk mesajı yayınladığında burada görünecek.</p>
      </article>
    `;
  }
  return latestAnnouncements.slice(0, 6).map(renderAnnouncementCard).join("");
}

function renderFeedback() {
  if (!latestFeedback.length) {
    return `
      <article class="feedback-card empty">
        <span>Hazır</span>
        <h3>İlk geri bildirimi bekliyor</h3>
        <p>Buraya site veya oyunlar için taleplerini yazabilirsin.</p>
      </article>
    `;
  }
  return latestFeedback.slice(0, 8).map(renderFeedbackCard).join("");
}

function createFallbackSocial() {
  return {
    account: null,
    people: [],
    incomingRequests: [],
    outgoingRequests: [],
    invites: [],
    friends: [],
  };
}

function createFallbackVoice() {
  return {
    roomId: "",
    self: null,
    participants: [],
  };
}

function createFallbackClickGame() {
  return {
    durationSeconds: 60,
    totalPlayers: 0,
    personalBest: null,
    leaders: [],
  };
}

function createClickGameState() {
  return {
    durationMs: 60_000,
    remainingMs: 60_000,
    score: 0,
    running: false,
    ended: false,
    submitted: false,
    status: "Hazır. Başlatınca 60 saniye sayacak.",
  };
}

function createFallbackComments() {
  return {
    total: 0,
    games: Object.fromEntries(games.map((game) => [game.slug, []])),
    list: [],
  };
}

function createFallbackVotes() {
  return {
    options: Object.fromEntries(voteOptions.map((option) => [option.id, 0])),
    total: 0,
  };
}

function createFallbackHealth() {
  return {
    ok: true,
    status: "Yerel",
    buildVersion: BUILD_VERSION,
    activeServer: "tarayıcı",
    uptimeSeconds: 0,
    onlinePlayers: 0,
  };
}

function ensureFavoriteGames() {
  try {
    const stored = JSON.parse(localStorage.getItem("hakorocks-favorites") || "[]");
    return Array.isArray(stored) ? stored.filter((slug) => gameMap.has(slug)) : [];
  } catch {
    return [];
  }
}

function saveFavoriteGames() {
  localStorage.setItem("hakorocks-favorites", JSON.stringify(favoriteGames));
}

function ensureSurpriseState() {
  const today = dailyBadgeKey();
  try {
    const stored = JSON.parse(localStorage.getItem("hakorocks-surprise") || "{}");
    return {
      dayKey: stored.dayKey || "",
      opened: Boolean(stored.opened && stored.dayKey === today),
      message: stored.dayKey === today ? (stored.message || "") : "",
    };
  } catch {
    return { dayKey: "", opened: false, message: "" };
  }
}

function saveSurpriseState() {
  localStorage.setItem("hakorocks-surprise", JSON.stringify(surpriseState));
}

function createPerformanceState() {
  return {
    fps: 0,
    ping: 0,
    memory: "Ölçülmedi",
  };
}

function gameExtra(game) {
  return gameExtras[game.slug] || {
    progress: 55,
    difficulty: "Orta",
    averagePlayTime: "6 dk",
    lastUpdated: "Yayında",
    hiddenAchievements: ["Gizli görev"],
    wiki: {
      characters: [game.title],
      weapons: ["Kontrol sistemi"],
      craft: ["Oyna + keşfet = yeni fikir"],
    },
    changelog: game.updates || [],
  };
}

function renderProgressBar(value, label = "Tamamlama") {
  const percent = Math.max(0, Math.min(100, Number(value) || 0));
  return `
    <div class="progress-box" aria-label="${label}">
      <div class="progress-head"><span>${label}</span><strong>%${percent}</strong></div>
      <div class="progress-track"><span style="width:${percent}%"></span></div>
    </div>
  `;
}

function avatarMarkup(account, size = "medium") {
  const letter = (account?.nickname || account?.name || "H").trim().charAt(0).toUpperCase();
  const avatarUrl = account?.avatarUrl || "";
  return avatarUrl
    ? `<img class="avatar avatar-${size}" src="${avatarUrl}" alt="${escapeHtml(account?.nickname || account?.name || "Profil resmi")}" loading="lazy" />`
    : `<div class="avatar avatar-${size} avatar-fallback" aria-hidden="true">${escapeHtml(letter)}</div>`;
}

function renderAccountDashboard() {
  const { account, people, incomingRequests, outgoingRequests, invites, friends } = latestSocial;
  const accountLeague = getCurrentLeague();
  if (!account) {
    return `
      <div class="account-empty">
        <span>Hazır değil</span>
        <h3>Önce hesabını oluştur</h3>
        <p>Takma adını ve profilini girince arkadaş ekleme, davet gönderme ve bildirimler açılır.</p>
        <ul class="clean-list">
          <li>Arkadaş isteği gönder</li>
          <li>Çok oyunculu davet al</li>
          <li>Profil resmini kullan veya baş harfini göster</li>
        </ul>
      </div>
    `;
  }

  const voiceRoom = latestVoice.roomId || account.voiceRoomId || "";
  return `
    <div class="account-profile">
      <div class="account-profile-head">
        ${avatarMarkup(account, "large")}
        <div>
          <span>Aktif profil</span>
          <h3>${escapeHtml(account.name)}</h3>
          <p>@${escapeHtml(account.nickname)}</p>
          <div class="profile-league">
            ${renderLeagueMedal(accountLeague, "small")}
            <span>${leagueState.points} LP · ${leagueState.medals.length} madalya</span>
          </div>
        </div>
      </div>
      <div class="account-metrics">
        <div><strong>${friends.length}</strong><span>arkadaş</span></div>
        <div><strong>${incomingRequests.length}</strong><span>istek</span></div>
        <div><strong>${invites.length}</strong><span>davet</span></div>
      </div>
      ${renderProfileExtension()}
      ${renderLauncherLevelCard(account)}
    </div>
    <div class="account-social-grid">
      ${renderFriendLeaderboard(account, friends)}
      <section class="account-box">
        <h4>Arkadaş ekle</h4>
        <form class="mini-form" data-friend-form>
          <label>
            Takma ad veya isim
            <input name="targetNickname" maxlength="24" placeholder="Örn: hakorocks" list="known-handle-options" required />
          </label>
          <datalist id="known-handle-options">
            ${people.map((person) => `<option value="${escapeHtml(person.nickname)}"></option>`).join("")}
            ${account ? `<option value="${escapeHtml(account.nickname)}"></option>` : ""}
          </datalist>
          <label>
            Mesaj
            <input name="message" maxlength="120" placeholder="İstersen kısa not bırak" />
          </label>
          <button class="button primary" type="submit">İstek gönder</button>
          <p class="form-status" data-friend-status aria-live="polite"></p>
        </form>
        <div class="people-list">
          ${people.length ? people.slice(0, 6).map(renderPersonCard).join("") : `<p class="muted-copy">Yakın zamanda burada önerilen kişiler görünecek.</p>`}
        </div>
      </section>
      <section class="account-box">
        <h4>Gelen istekler</h4>
        <div class="request-list" data-friend-request-list>
          ${renderFriendRequests(incomingRequests)}
        </div>
      </section>
      <section class="account-box">
        <h4>Davetler</h4>
        <form class="mini-form" data-invite-form>
          <label>
            Arkadaş takma adı veya isim
            <input name="targetNickname" maxlength="24" placeholder="Arkadaşın takma adı" list="known-handle-options" required />
          </label>
          <label>
            Oyun
            <select name="gameSlug">
              <option value="robot-avcisi" ${selectedInviteGameSlug === "robot-avcisi" ? "selected" : ""}>Robot Avcısı</option>
              <option value="siyah-adam" ${selectedInviteGameSlug === "siyah-adam" ? "selected" : ""}>Siyah Adam</option>
              <option value="skeleton-wars" ${selectedInviteGameSlug === "skeleton-wars" ? "selected" : ""}>Skeleton Wars</option>
              <option value="vale" ${selectedInviteGameSlug === "vale" ? "selected" : ""}>Vale</option>
            </select>
          </label>
          <label>
            Not
            <input name="message" maxlength="120" placeholder="Davet notu" />
          </label>
          <button class="button primary" type="submit">Davet et</button>
          <p class="form-status" data-invite-status aria-live="polite"></p>
        </form>
        <div class="invite-list">
          ${renderInvites(invites)}
        </div>
      </section>
      <section class="account-box account-box-voice">
        <div class="account-box-head">
          <h4>Sesli sohbet</h4>
          <button class="button secondary" type="button" data-voice-copy ${voiceRoom ? "" : "disabled"}>Oda kodunu kopyala</button>
        </div>
        <form class="mini-form" data-voice-form>
          <label>
            Oda kodu
            <input name="roomId" maxlength="40" placeholder="hakorocks-oda" value="${escapeHtml(voiceRoom || selectedVoiceRoomId)}" required />
          </label>
          <div class="voice-actions">
            <button class="button primary" type="submit" data-voice-join>${voiceClient?.connected ? "Sesli odadan çık" : "Sesli odaya gir"}</button>
            <button class="button secondary" type="button" data-voice-refresh>Katılımcıları yenile</button>
          </div>
          <p class="form-status" data-voice-status aria-live="polite">${voiceStatusText()}</p>
        </form>
        <div class="voice-peer-list" data-voice-list>
          ${renderVoiceParticipants()}
        </div>
      </section>
      <section class="account-box">
        <h4>Arkadaşların</h4>
        <div class="friend-list">
          ${friends.length ? friends.map(renderFriendCard).join("") : `<p class="muted-copy">Henüz arkadaş yok. Önce istek gönder.</p>`}
        </div>
      </section>
      <section class="account-box">
        <h4>Dışarıdan görünen örnek hesaplar</h4>
        <div class="people-list">
          ${people.slice(0, 4).map(renderPersonCard).join("")}
        </div>
      </section>
    </div>
  `;
}

function isAdminNickname(nickname) {
  const normalized = (nickname || "").toLocaleLowerCase("tr-TR");
  return Boolean(normalized) && (publicState.adminUsers || []).some(
    (item) => String(item).toLocaleLowerCase("tr-TR") === normalized,
  );
}

function adminBadge(nickname) {
  if (!isAdminNickname(nickname)) return "";
  const crown = nickname.toLocaleLowerCase("tr-TR") === "hakanumutbey" ? "👑 " : "";
  return ` <em class="admin-badge">${crown}ADMIN</em>`;
}

function renderPersonCard(person) {
  return `
    <article class="person-card">
      ${avatarMarkup(person)}
      <div>
        <strong>${escapeHtml(person.name)}</strong>
        <span>@${escapeHtml(person.nickname)}${adminBadge(person.nickname)}</span>
      </div>
    </article>
  `;
}

function renderFriendCard(friend) {
  return `
    <article class="person-card">
      ${avatarMarkup(friend)}
      <div>
        <strong>${escapeHtml(friend.name)}</strong>
        <span>@${escapeHtml(friend.nickname)}${adminBadge(friend.nickname)} ${levelChip(friend)}</span>
      </div>
    </article>
  `;
}

function renderFriendRequests(requests) {
  if (!requests.length) {
    return `<p class="muted-copy">Gelen arkadaş isteği yok.</p>`;
  }
  return requests.map((request) => `
    <article class="request-card">
      ${avatarMarkup(request.from)}
      <div>
        <strong>${escapeHtml(request.from?.name || "Bilinmeyen")}</strong>
        <span>@${escapeHtml(request.from?.nickname || "")}</span>
        <p>${escapeHtml(request.message || "Arkadaşlık isteği")}</p>
      </div>
      <div class="request-actions">
        <button class="button primary" type="button" data-friend-response="accept" data-request-id="${request.id}">Kabul et</button>
        <button class="button secondary" type="button" data-friend-response="decline" data-request-id="${request.id}">Reddet</button>
      </div>
    </article>
  `).join("");
}

function renderInvites(list) {
  if (!list.length) {
    return `<p class="muted-copy">Henüz davet yok.</p>`;
  }
  return list.map((invite) => `
    <article class="request-card">
      ${avatarMarkup(invite.from)}
      <div>
        <strong>${escapeHtml(invite.from?.name || "Bilinmeyen")}</strong>
        <span>${escapeHtml(invite.gameSlug)}</span>
        <p>${escapeHtml(invite.message || "Oyun daveti")}</p>
      </div>
      <div class="request-actions">
        <span class="status-pill">Bekliyor</span>
      </div>
    </article>
  `).join("");
}

function renderVoiceParticipants() {
  if (!latestVoice.roomId) {
    return `<p class="muted-copy">Sesli oda kapalı. Oda kodunu girip giriş yap.</p>`;
  }
  if (!latestVoice.participants.length) {
    return `<p class="muted-copy">Bu odada henüz kimse yok.</p>`;
  }
  return latestVoice.participants.map((participant) => `
    <article class="person-card">
      ${avatarMarkup(participant)}
      <div>
        <strong>${escapeHtml(participant.name)}</strong>
        <span>@${escapeHtml(participant.nickname)}</span>
      </div>
    </article>
  `).join("");
}

function voiceStatusText() {
  if (!voiceClient) return "Sesli sohbet hazır değil.";
  if (!voiceClient.connected) return "Sesli oda bağlı değil.";
  return `Sesli oda: ${latestVoice.roomId || selectedVoiceRoomId}`;
}

function renderProfileExtension() {
  const completion = getProfileCompletion();
  const mostLoved = getMostLovedGame();
  const recentPlayed = [...badgeState.playedGames].slice(-4).reverse();
  const rareBadges = badgeDefinitions.filter((badge) => badge.isUnlocked(badgeState)).slice(-4);
  const recentPhotos = latestPhotos.slice(0, 3);
  const rewardReady = badgeState.dailyRewardClaimedDay !== dailyBadgeKey();
  return `
    <div class="profile-dashboard-grid">
      <article>
        <span>Giriş serisi</span>
        <strong>${badgeState.dailyStreak || 1} gün</strong>
      </article>
      <article>
        <span>Günlük ödül</span>
        <button class="button secondary" type="button" data-daily-reward ${rewardReady ? "" : "disabled"}>
          ${rewardReady ? "Ödülü al" : "Alındı"}
        </button>
      </article>
      <article>
        <span>En sevilen oyun</span>
        <strong>${mostLoved}</strong>
      </article>
      <article>
        <span>Profil tamamlama</span>
        ${renderProgressBar(completion, "Profil")}
      </article>
      <article class="wide">
        <span>Nadir rozet vitrini</span>
        <div class="profile-chip-row">
          ${rareBadges.length ? rareBadges.map((badge) => `<em>${badge.title}</em>`).join("") : "<em>Henüz rozet bekliyor</em>"}
        </div>
      </article>
      <article class="wide">
        <span>Son oynananlar</span>
        <div class="profile-chip-row">
          ${recentPlayed.length ? recentPlayed.map((slug) => `<em>${gameTitle(slug)}</em>`).join("") : "<em>Henüz oyun açılmadı</em>"}
        </div>
      </article>
      <article class="wide">
        <span>Son fotoğraflar</span>
        <div class="profile-chip-row">
          ${recentPhotos.length ? recentPhotos.map((photo) => `<em>${escapeHtml(photo.gameTitle || gameTitle(photo.slug))}</em>`).join("") : "<em>Fotoğraf bekleniyor</em>"}
        </div>
      </article>
    </div>
  `;
}

function getProfileCompletion() {
  const checks = [
    Boolean(latestSocial.account),
    badgeState.playedGames.length > 0,
    badgeState.ratedGames.length > 0,
    (badgeState.favoriteGames || []).length > 0,
    (Number(badgeState.commentCount) || 0) > 0,
    badgeState.photoCount > 0,
    Boolean(badgeState.guestbook),
    Boolean(badgeState.votedIdea),
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

function getMostLovedGame() {
  const favorite = favoriteGames[0] || badgeState.favoriteGames?.[0];
  if (favorite) return gameTitle(favorite);
  const rated = badgeState.ratedGames[0];
  if (rated) return gameTitle(rated);
  const played = badgeState.playedGames[badgeState.playedGames.length - 1];
  return played ? gameTitle(played) : "Henüz seçilmedi";
}

function renderTournamentDashboard() {
  leagueState = refreshLeagueState(leagueState);
  const fusion = getDailyFusion();
  const currentLeague = getCurrentLeague();
  const nextLeague = getNextLeague();
  const progress = getLeagueProgressPercent();
  const fusionComplete = isFusionCompleted();
  return `
    <div class="fusion-panel">
      <div class="fusion-poster poster-${fusion.base.accent}">
        <span>${fusion.base.title}</span>
      </div>
      <div class="fusion-copy">
        <span class="status-pill">Bugünün birleşimi</span>
        <h3>${fusion.base.title} + ${fusion.source.title}</h3>
        <p>
          Tek oyun ekranında <strong>${fusion.base.title}</strong> oyunundan ana hedef,
          <strong>${fusion.source.title}</strong> oyunundan özel kural alınır. Mod her zaman 2 oyunculudur.
        </p>
        <div class="fusion-actions">
          <a
            class="button primary"
            href="${FUSION_GAME_PATH}?base=${fusion.base.slug}&source=${fusion.source.slug}"
            data-play-game="birlesim-arenasi"
            data-fusion-base="${fusion.base.slug}"
            data-fusion-source="${fusion.source.slug}"
          >Birleşmiş oyunu oyna</a>
          <a class="button secondary" href="${fusion.base.path}" data-play-game="${fusion.base.slug}">Ana oyuna bak</a>
          <a class="button secondary" href="${fusion.source.path}" data-play-game="${fusion.source.slug}">Özellik oyununa bak</a>
          <span class="fusion-state ${fusionComplete ? "is-done" : ""}">${fusionComplete ? "Birleşim tamam" : "Birleşmiş oyun hazır"}</span>
        </div>
      </div>
    </div>

    <div class="tournament-layout">
      <section class="league-panel">
        <div class="league-head">
          <div>
            <span class="eyebrow">Lig puanı</span>
            <h3>${currentLeague.title}</h3>
          </div>
          ${renderLeagueMedal(currentLeague)}
        </div>
        <div class="league-score">
          <strong>${leagueState.points}</strong>
          <span>LP</span>
        </div>
        <div class="league-progress" aria-label="Lig ilerlemesi">
          <span style="width:${progress}%"></span>
        </div>
        <p>${nextLeague ? `${nextLeague.title} için ${Math.max(0, nextLeague.minPoints - leagueState.points)} LP kaldı.` : "Efsanevi ligdesin. Günlük 5 görevi bitirirsen özel kişiler adayısın."}</p>
        <div class="league-ladder">
          ${leagueDefinitions.map((league) => `
            <span class="${leagueState.points >= league.minPoints ? "is-active" : ""}">${league.title}</span>
          `).join("")}
        </div>
        <div class="league-medal-row">
          ${renderEarnedLeagueMedals()}
        </div>
      </section>

      <section class="legendary-panel">
        <div class="league-head">
          <div>
            <span class="eyebrow">Efsanevi günlük</span>
            <h3>5 görev, 1 gün</h3>
          </div>
          <span class="status-pill">${areLegendaryTasksComplete() ? "Tamam" : "Devam"}</span>
        </div>
        <p class="muted-copy">Efsanevi ligde bu 5 oyun görevini aynı gün bitirmezsen Elmas ligine düşersin.</p>
        <div class="legendary-task-list">
          ${renderLegendaryTasks()}
        </div>
      </section>
    </div>

    <div class="tournament-grid">
      ${tournamentTemplates.map(renderTournamentCard).join("")}
    </div>

    <section class="special-league">
      <div class="section-heading compact">
        <p class="eyebrow">Özel kişiler</p>
        <h3>Sadece 10 yer var.</h3>
        <p class="section-note">3 günde bir bir kişi düşme turuna girer ve yeni biri listeye gelir. Efsanevi görevleri bitirenlerin profilinde lig madalyası görünür.</p>
      </div>
      <div class="special-list">
        ${getSpecialPeople().map(renderSpecialPerson).join("")}
      </div>
    </section>
  `;
}

function renderTournamentCard(item) {
  const fusion = getDailyFusion();
  return `
    <article class="tournament-card">
      <span>${item.status}</span>
      <h3>${item.title}</h3>
      <p>${item.id === "fusion-cup" ? `${fusion.base.title} + ${fusion.source.title}: ${item.rule}` : item.rule}</p>
      <strong>${item.prize}</strong>
    </article>
  `;
}

function renderLegendaryTasks(dayKey = dailyBadgeKey(), state = leagueState) {
  return getLegendaryTasks(dayKey).map((task) => {
    const done = task.isDone(state);
    return `
      <article class="legendary-task ${done ? "is-done" : ""}">
        <span>${done ? "Bitti" : "Bekliyor"}</span>
        <strong>${task.title}</strong>
        <small>${task.description}</small>
      </article>
    `;
  }).join("");
}

function renderSpecialPerson(person, index) {
  const league = leagueDefinitions.find((item) => item.title === person.league) || leagueDefinitions[0];
  return `
    <article class="special-person ${person.isUser ? "is-user" : ""}">
      <strong>${index + 1}</strong>
      <div>
        <h4>${escapeHtml(person.name)}</h4>
        <span>@${escapeHtml(person.nickname)} · ${person.points} LP</span>
      </div>
      ${renderLeagueMedal(league, "small")}
      ${person.status ? `<em>${escapeHtml(person.status)}</em>` : ""}
    </article>
  `;
}

function renderLeagueMedal(league = getCurrentLeague(), extraClass = "") {
  return `<span class="league-medal is-${league.tone} ${extraClass}"><b>${league.short}</b>${league.title}</span>`;
}

function renderEarnedLeagueMedals() {
  if (!leagueState.medals.length) return `<span class="muted-copy">Henüz madalya yok.</span>`;
  return leagueState.medals.map((medalId) => {
    const medal = leagueMedalDefinitions.find((item) => item.id === medalId);
    if (!medal) return "";
    return `<span class="earned-medal">${medal.title}</span>`;
  }).join("");
}

function renderBadges() {
  const dailyBadges = getDailyBadges();
  const dailyCards = dailyBadges.map((badge) => renderBadgeCard(badge, true)).join("");
  const permanentCards = badgeDefinitions.map((badge) => renderBadgeCard(badge, false)).join("");
  return `${dailyCards}${permanentCards}`;
}

function renderBadgeCard(badge, isDaily) {
  const unlocked = badge.isUnlocked(badgeState);
  const classes = ["badge-card", isDaily ? "is-daily" : "", unlocked ? "is-unlocked" : ""].filter(Boolean).join(" ");
  return `
    <article class="${classes}">
      <span>${unlocked ? (isDaily ? "Bugün açıldı" : "Açıldı") : (isDaily ? "Bugün" : "Kilitli")}</span>
      <h3>${badge.title}</h3>
      <p>${badge.description}</p>
    </article>
  `;
}

function getDailyBadges(dayKey = dailyBadgeKey()) {
  return dailyBadgePool
    .map((badge) => ({ ...badge, dailyRank: hashString(`${dayKey}:${badge.id}`) }))
    .sort((a, b) => a.dailyRank - b.dailyRank)
    .slice(0, DAILY_BADGE_COUNT);
}

function dailyBadgeKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dailyBadgeDateLabel(dayKey = dailyBadgeKey()) {
  return new Intl.DateTimeFormat("tr-TR", { weekday: "long", day: "2-digit", month: "long" }).format(new Date(`${dayKey}T12:00:00`));
}

function hashString(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function ensureLeagueState() {
  const fallback = {
    points: 0,
    pointEvents: [],
    daily: {},
    medals: [],
    eliteMember: false,
    eliteRotationKey: "",
    legendaryActiveDay: "",
    legendaryCheckDay: "",
    lastDropMessage: "",
  };
  try {
    const stored = JSON.parse(localStorage.getItem("hakorocks-league-state") || "{}");
    return {
      ...fallback,
      ...stored,
      points: Number(stored.points) || 0,
      pointEvents: Array.isArray(stored.pointEvents) ? stored.pointEvents.slice(-120) : [],
      daily: stored.daily && typeof stored.daily === "object" ? stored.daily : {},
      medals: Array.isArray(stored.medals) ? stored.medals : [],
    };
  } catch {
    localStorage.setItem("hakorocks-league-state", JSON.stringify(fallback));
    return fallback;
  }
}

function saveLeagueState(state = leagueState) {
  localStorage.setItem("hakorocks-league-state", JSON.stringify(state));
}

function refreshLeagueState(state = leagueState) {
  const next = {
    ...state,
    pointEvents: Array.isArray(state.pointEvents) ? state.pointEvents.slice(-120) : [],
    daily: state.daily && typeof state.daily === "object" ? state.daily : {},
    medals: Array.isArray(state.medals) ? [...state.medals] : [],
  };
  const today = dailyBadgeKey();
  const current = getCurrentLeague(next);
  if (current.id === "efsanevi") {
    const activeDay = next.legendaryActiveDay || today;
    if (activeDay !== today && next.legendaryCheckDay !== today && !areLegendaryTasksComplete(activeDay, next)) {
      next.points = Math.min(next.points, leagueDefinitions.find((league) => league.id === "elmas").minPoints + 180);
      next.eliteMember = false;
      next.lastDropMessage = "Efsanevi günlük görevler bitmediği için Elmas ligine düştün.";
    }
    next.legendaryActiveDay = today;
    next.legendaryCheckDay = today;
  }
  if (getCurrentLeague(next).id === "efsanevi" && areLegendaryTasksComplete(today, next)) {
    next.eliteMember = true;
  }
  const fusion = getDailyFusion(today);
  const fusionEventKey = `${today}:fusion:${fusion.base.slug}:${fusion.source.slug}`;
  if (isFusionCompleted(today, next) && !next.pointEvents.includes(fusionEventKey)) {
    next.pointEvents.push(fusionEventKey);
    next.points += leaguePointValues.fusion;
  }
  const rotationKey = getEliteRotationKey();
  if (next.eliteMember && next.eliteRotationKey !== rotationKey) {
    const userDropSlot = hashString(`${sessionId}:${rotationKey}`) % 10;
    if (userDropSlot === 0 && !areLegendaryTasksComplete(today, next)) {
      next.eliteMember = false;
      next.lastDropMessage = "Özel kişiler listesinde 3 günlük düşme turunda seçildin.";
    }
    next.eliteRotationKey = rotationKey;
  }
  for (const medal of leagueMedalDefinitions) {
    if (medal.isEarned(next, badgeState) && !next.medals.includes(medal.id)) {
      next.medals.push(medal.id);
    }
  }
  saveLeagueState(next);
  return next;
}

function awardLeaguePoints(eventId, amount, options = {}) {
  const today = dailyBadgeKey();
  const eventKey = `${today}:${eventId}`;
  const next = refreshLeagueState(leagueState);
  next.daily[today] ??= { games: [], actions: [] };
  const gameSlugs = options.gameSlugs || (options.gameSlug ? [options.gameSlug] : []);
  gameSlugs.filter(Boolean).forEach((gameSlug) => addUnique(next.daily[today].games, gameSlug));
  if (options.action) addUnique(next.daily[today].actions, options.action);
  if (!next.pointEvents.includes(eventKey)) {
    next.pointEvents.push(eventKey);
    next.points += amount;
  }
  leagueState = refreshLeagueState(next);
  if (isFusionCompleted(today, leagueState)) {
    awardFusionBonus(today);
  }
  renderTournamentPanel();
  renderSocialDashboard();
}

function awardFusionBonus(dayKey = dailyBadgeKey()) {
  const eventKey = `${dayKey}:fusion:${getDailyFusion(dayKey).base.slug}:${getDailyFusion(dayKey).source.slug}`;
  if (leagueState.pointEvents.includes(eventKey)) return;
  const next = refreshLeagueState(leagueState);
  next.pointEvents.push(eventKey);
  next.points += leaguePointValues.fusion;
  leagueState = refreshLeagueState(next);
}

function getFusionGames() {
  return games.filter((game) => FUSION_GAME_SLUGS.has(game.slug));
}

function getDailyFusion(dayKey = dailyBadgeKey()) {
  const pool = getFusionGames();
  if (pool.length < 2) {
    return {
      base: games[0],
      source: games[1] || games[0],
      feature: fusionFeaturePool[0],
    };
  }
  const baseIndex = hashString(`${dayKey}:base`) % pool.length;
  let sourceIndex = hashString(`${dayKey}:source`) % (pool.length - 1);
  if (sourceIndex >= baseIndex) sourceIndex += 1;
  const featureIndex = hashString(`${dayKey}:feature`) % fusionFeaturePool.length;
  return {
    base: pool[baseIndex],
    source: pool[sourceIndex],
    feature: fusionFeaturePool[featureIndex],
  };
}

function isFusionCompleted(dayKey = dailyBadgeKey(), state = leagueState) {
  const fusion = getDailyFusion(dayKey);
  const daily = state.daily?.[dayKey] || {};
  const played = Array.isArray(daily.games) ? daily.games : [];
  const actions = Array.isArray(daily.actions) ? daily.actions : [];
  const fusionAction = `fusion:${fusion.base.slug}:${fusion.source.slug}`;
  return (
    played.includes("birlesim-arenasi") ||
    actions.includes(fusionAction) ||
    (played.includes(fusion.base.slug) && played.includes(fusion.source.slug))
  );
}

function getCurrentLeague(state = leagueState) {
  return [...leagueDefinitions].reverse().find((league) => (state.points || 0) >= league.minPoints) || leagueDefinitions[0];
}

function getNextLeague(state = leagueState) {
  return leagueDefinitions.find((league) => league.minPoints > (state.points || 0)) || null;
}

function getLeagueProgressPercent(state = leagueState) {
  const current = getCurrentLeague(state);
  const next = getNextLeague(state);
  if (!next) return areLegendaryTasksComplete() ? 100 : 72;
  const span = next.minPoints - current.minPoints;
  return Math.max(8, Math.min(100, ((state.points - current.minPoints) / span) * 100));
}

function getLegendaryTasks(dayKey = dailyBadgeKey()) {
  return games
    .map((game) => ({ game, rank: hashString(`${dayKey}:legendary:${game.slug}`) }))
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 5)
    .map(({ game }) => ({
      id: `legendary:${game.slug}`,
      title: `${game.title} görevini yap`,
      description: `${game.title} oyununu bugün aç.`,
      isDone: (state = leagueState) => {
        const played = state.daily?.[dayKey]?.games || [];
        return played.includes(game.slug);
      },
    }));
}

function areLegendaryTasksComplete(dayKey = dailyBadgeKey(), state = leagueState) {
  return getLegendaryTasks(dayKey).every((task) => task.isDone(state));
}

function getEliteRotationKey(date = new Date()) {
  return String(Math.floor(date.getTime() / 259200000));
}

function getSpecialPeople() {
  const rotationKey = getEliteRotationKey();
  const dropIndex = hashString(`drop:${rotationKey}`) % 10;
  const challengerIndex = hashString(`new:${rotationKey}`) % specialChallengers.length;
  const list = specialPeopleBase.map((person) => ({ ...person, status: "" }));
  list[dropIndex] = { ...list[dropIndex], status: "Düşme turunda" };
  list[(dropIndex + 1) % 10] = { ...specialChallengers[challengerIndex], status: "Yeni gelen" };

  const account = latestSocial.account;
  if (leagueState.eliteMember || (getCurrentLeague().id === "efsanevi" && areLegendaryTasksComplete())) {
    list[0] = {
      name: account?.name || "Sen",
      nickname: account?.nickname || "oyuncu",
      league: "Efsanevi",
      points: leagueState.points,
      status: "Profil madalyalı",
      isUser: true,
    };
  }
  return list.slice(0, 10);
}

function renderTournamentPanel() {
  const panel = document.querySelector("[data-tournament-dashboard]");
  if (panel) panel.innerHTML = renderTournamentDashboard();
}

function renderPhotoFilters() {
  const filterItems = [{ slug: "all", title: "Tümü" }, ...games];
  return filterItems.map((item) => `
    <button class="${selectedPhotoFilter === item.slug ? "is-active" : ""}" type="button" data-photo-filter="${item.slug}">
      ${item.title}
    </button>
  `).join("");
}

function renderPhotoGallery() {
  const photos = selectedPhotoFilter === "all"
    ? latestPhotos
    : latestPhotos.filter((photo) => photo.slug === selectedPhotoFilter);
  if (photos.length) return photos.slice(0, 12).map(renderPhoto).join("");
  if (selectedPhotoFilter !== "all") {
    const game = gameMap.get(selectedPhotoFilter);
    return game ? renderScreenshotPlaceholders(game) : renderEmptyPhotos();
  }
  return renderEmptyPhotos();
}

function renderRating(game) {
  const rating = latestRatings.games?.[game.slug] ?? { average: 0, count: 0 };
  const personalRated = badgeState.ratedGames.includes(game.slug);
  return `
    <div class="rating-box">
      <div class="rating-stars" aria-label="${game.title} puanlama">
        ${[1, 2, 3, 4, 5].map((value) => `
          <button type="button" data-rate-game="${game.slug}" data-rate-value="${value}" aria-label="${value} yıldız ver">★</button>
        `).join("")}
      </div>
      <p>
        Ortalama: <strong>${rating.average ? `${rating.average}/5` : "Henüz yok"}</strong>
        <span>${rating.count} oy</span>
      </p>
      <small>${personalRated ? "Bu tarayıcıdan puan verdin." : "Puan verince Oyun Eleştirmeni rozeti açılır."}</small>
    </div>
  `;
}

function renderModal(game) {
  const extra = gameExtra(game);
  const gameStats = latestStats.games?.[game.slug] ?? createGameStat(game, 0);
  const photos = latestPhotos.filter((photo) => photo.slug === game.slug).slice(0, 4);
  const chartValues = gameStats.history?.length ? gameStats.history : createHistory(game.stockBase);
  const change = gameStats.change ?? 0;
  const changeClass = change >= 0 ? "up" : "down";
  const comments = latestComments.games?.[game.slug] || [];

  return `
    <div class="modal-hero poster-${game.accent}">
      <div>
        <span>${game.type} · ${extra.difficulty} · ${extra.averagePlayTime}</span>
        <h2 id="modal-title">${game.title}</h2>
        <p>${game.longDescription}</p>
      </div>
      <div class="modal-actions">
        ${renderGamepadBadge(game, "large")}
        ${renderPlayAction(game, "button primary", "Oyunu aç")}
      </div>
    </div>
    ${game.download
      ? isPhoneOrTablet()
        ? `<p class="download-note is-mobile">📵 <b>Mobilde oynanmaz.</b> ${game.title} artık bilgisayar oyunu: ${game.downloads?.mac ? "Windows, Mac ya da Linux" : "Windows"} bir bilgisayardan siteye gir${game.downloads?.mac ? "; Windows'ta Hakorocks Launcher gerekir" : " ve Hakorocks Launcher'ı kur"}.</p>`
        : renderDownloadNote(game)
      : ""}
    <section class="modal-section full modal-progress">
      <h3>Oyun ilerlemesi</h3>
      ${renderProgressBar(extra.progress, "Tamamlama yüzdesi")}
      <div class="info-strip">
        <span>Zorluk: ${extra.difficulty}</span>
        <span>Ortalama süre: ${extra.averagePlayTime}</span>
        <span>Son güncelleme: ${extra.lastUpdated}</span>
      </div>
    </section>
    ${renderLauncherAchievements(game)}
    <div class="modal-grid">
      <section class="modal-section">
        <h3>Canlı durum</h3>
        <ul class="clean-list">
          <li>Şu an oyunda: ${gameStats.playing ?? 0}</li>
          <li>Toplam açılış: ${gameStats.opens ?? 0}</li>
          <li>Kontrol: ${game.controls}</li>
          ${game.controllerBadge ? `<li>Gamepad: ${game.controllerBadge}</li>` : ""}
          <li>Fotoğraf çekme tuşu: Ö</li>
        </ul>
      </section>
      <section class="modal-section">
        <h3>Mobil durum</h3>
        <div class="mobile-modal-note">
          <strong>${game.mobileStatus}</strong>
          <p>${game.mobileNote}</p>
          ${game.gamepadNote ? `<p>${game.gamepadNote}</p>` : ""}
        </div>
      </section>
      <section class="modal-section">
        <h3>Oyunu puanla</h3>
        ${renderRating(game)}
      </section>
      <section class="modal-section">
        <h3>Oyun içi hedefler</h3>
        <ul class="clean-list">${game.achievements.map((item) => `<li>${item}</li>`).join("")}</ul>
      </section>
      <section class="modal-section">
        <h3>Gizli başarımlar</h3>
        <ul class="clean-list">${extra.hiddenAchievements.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
      <section class="modal-section">
        <h3>Geliştirme notları</h3>
        <ul class="clean-list">${extra.changelog.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
      <section class="modal-section">
        <h3>Oyun wiki'si</h3>
        ${renderGameWiki(extra)}
      </section>
      <section class="modal-section">
        <h3>Oyun yorumları</h3>
        <form class="mini-form" data-comment-form data-comment-game="${game.slug}">
          <label>
            İsim
            <input name="name" maxlength="32" placeholder="Adın" />
          </label>
          <label>
            Yorum
            <input name="message" maxlength="220" placeholder="${game.title} için kısa yorum" required />
          </label>
          <button class="button primary" type="submit">Yorum ekle</button>
          <p class="form-status" data-comment-status aria-live="polite"></p>
        </form>
        <div class="comment-list">
          ${renderGameComments(comments)}
        </div>
      </section>
    </div>
    <section class="modal-section full">
      <h3>Oyunda çekilen fotoğraflar</h3>
      <div class="modal-photo-row">
        ${photos.length ? photos.map(renderPhoto).join("") : renderScreenshotPlaceholders(game)}
      </div>
    </section>
  `;
}

function renderGameWiki(extra) {
  const groups = [
    ["Karakterler", extra.wiki.characters],
    ["Silahlar / araçlar", extra.wiki.weapons],
    ["Craft tarifi", extra.wiki.craft],
  ];
  return `
    <div class="wiki-grid">
      ${groups.map(([title, items]) => `
        <div>
          <strong>${title}</strong>
          <ul class="clean-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      `).join("")}
    </div>
  `;
}

function renderGameComments(comments) {
  if (!comments.length) return `<p class="muted-copy">Bu oyuna ilk yorumu sen yazabilirsin.</p>`;
  return comments.slice(0, 6).map((comment) => `
    <article class="comment-card">
      <strong>${escapeHtml(comment.name || "Oyuncu")}</strong>
      <p>${escapeHtml(comment.message || "")}</p>
      <small>${formatDate(comment.createdAt)}</small>
    </article>
  `).join("");
}

function renderPhoto(photo) {
  return `
    <figure class="photo-card">
      <img src="${photo.dataUrl}" alt="${escapeHtml(photo.title || "Oyun fotoğrafı")}" loading="lazy" />
      <figcaption>
        <span>${escapeHtml(photo.gameTitle || photo.title || "Oyun fotoğrafı")}</span>
        <button class="photo-like" type="button" data-photo-like="${escapeHtml(photo.id)}">Beğen · ${photo.likes || 0}</button>
      </figcaption>
    </figure>
  `;
}

function renderWeeklyPhoto() {
  const photo = [...latestPhotos].sort((a, b) => (b.likes || 0) - (a.likes || 0))[0];
  if (!photo) {
    return `
      <article class="weekly-photo empty">
        <span>Haftanın fotoğrafı</span>
        <h3>İlk fotoğrafı bekliyor</h3>
        <p>Oyunlarda Ö tuşu ile fotoğraf çekilince en çok beğenilen görsel burada öne çıkar.</p>
      </article>
    `;
  }
  return `
    <article class="weekly-photo">
      <img src="${photo.dataUrl}" alt="${escapeHtml(photo.title || "Haftanın fotoğrafı")}" loading="lazy" />
      <div>
        <span>Haftanın fotoğrafı</span>
        <h3>${escapeHtml(photo.gameTitle || gameTitle(photo.slug))}</h3>
        <p>${photo.likes || 0} beğeni ile fotoğraf yarışmasında önde.</p>
        <button class="button secondary" type="button" data-photo-like="${escapeHtml(photo.id)}">Beğen</button>
      </div>
    </article>
  `;
}

function renderCommunityHub() {
  return `
    <div class="community-layout">
      <section class="community-panel">
        <div class="account-box-head">
          <h3>Yeni oyun oylaması</h3>
          <span class="status-pill">${latestVotes.total || 0} oy</span>
        </div>
        <div class="vote-list">
          ${voteOptions.map(renderVoteOption).join("")}
        </div>
      </section>
      <section class="community-panel">
        <h3>Son oyun yorumları</h3>
        <div class="comment-list">
          ${renderRecentComments()}
        </div>
      </section>
      <section class="community-panel">
        <div class="account-box-head">
          <h3>Mikrofon testi</h3>
          <button class="button secondary" type="button" data-mic-test>Test et</button>
        </div>
        <p class="muted-copy" data-mic-status>${micTestStatus}</p>
      </section>
      <section class="community-panel">
        <h3>Topluluk etkinlikleri</h3>
        <div class="archive-list">
          ${communityEvents.map((event) => `<span>${event.title} · ${event.reward}</span>`).join("")}
        </div>
      </section>
      <section class="community-panel wide">
        <h3>Geliştirici blogu</h3>
        <div class="archive-list">
          ${developerBlogPosts.map((post) => `<span>${post}</span>`).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderVoteOption(option) {
  const count = latestVotes.options?.[option.id] || 0;
  const percent = latestVotes.total ? Math.round((count / latestVotes.total) * 100) : 0;
  const selected = badgeState.votedIdea === option.id;
  return `
    <article class="vote-card ${selected ? "is-selected" : ""}">
      <div>
        <strong>${option.title}</strong>
        <p>${option.description}</p>
      </div>
      ${renderProgressBar(percent, `${count} oy`)}
      <button class="button secondary" type="button" data-vote-option="${option.id}">
        ${selected ? "Senin oyun" : "Oy ver"}
      </button>
    </article>
  `;
}

function renderRecentComments() {
  const list = latestComments.list || [];
  if (!list.length) return `<p class="muted-copy">Henüz oyun yorumu yok. Bir oyun detayını açıp ilk yorumu yazabilirsin.</p>`;
  return list.slice(0, 8).map((comment) => `
    <article class="comment-card">
      <strong>${escapeHtml(comment.name || "Oyuncu")} · ${gameTitle(comment.slug)}</strong>
      <p>${escapeHtml(comment.message || "")}</p>
      <small>${formatDate(comment.createdAt)}</small>
    </article>
  `).join("");
}

function renderStudioHub() {
  return `
    <div class="studio-layout">
      <section class="studio-panel">
        <h3>Geliştirici günlüğü</h3>
        <div class="timeline-list">
          ${devDiaryEntries.map((entry) => `
            <article>
              <span>${entry.date}</span>
              <strong>${entry.title}</strong>
              <p>${entry.text}</p>
            </article>
          `).join("")}
        </div>
      </section>
      <section class="studio-panel">
        <h3>Bildirim merkezi</h3>
        <div class="archive-list">
          ${notificationCards.map((item) => `<span>${item}</span>`).join("")}
        </div>
      </section>
      <section class="studio-panel">
        <h3>Günün duyurusu</h3>
        ${renderDailyAnnouncement()}
      </section>
      <section class="studio-panel">
        <h3>Yakında gelecek güncellemeler</h3>
        <div class="archive-list">
          ${upcomingUpdateCards.map((item) => `<span>${item.title} · ${item.status}</span>`).join("")}
        </div>
      </section>
      <section class="studio-panel wide">
        <h3>İstatistikler</h3>
        ${renderEnrichedStats()}
      </section>
      <section class="studio-panel">
        <h3>Turnuva takvimi</h3>
        <div class="archive-list">
          ${tournamentCalendar.map((item) => `<span>${item.day}: ${item.title} · ${item.prize}</span>`).join("")}
        </div>
      </section>
      <section class="studio-panel">
        <h3>Sezon sistemi</h3>
        <p class="muted-copy">${seasonInfo.title}</p>
        <div class="archive-list">
          <span>Sezon ödülü: ${seasonInfo.reward}</span>
          <span>Turnuva ödülü: ${seasonInfo.tournamentReward}</span>
        </div>
      </section>
      <section class="studio-panel">
        <h3>Eğlence</h3>
        ${renderFunPanel()}
      </section>
      <section class="studio-panel wide">
        <h3>Geliştirici modu</h3>
        ${renderDeveloperMode()}
      </section>
    </div>
  `;
}

function renderDailyAnnouncement() {
  const latest = latestAnnouncements[0];
  if (latest) {
    return `
      <article class="announcement-card">
        <span>${formatDate(latest.createdAt)}</span>
        <h3>${escapeHtml(latest.title)}</h3>
        <p>${escapeHtml(latest.message)}</p>
      </article>
    `;
  }
  return `
    <article class="announcement-card empty">
      <span>Bugün</span>
      <h3>Hakorocks Studio yayında</h3>
      <p>Yeni oyun yorumları, birleşim görevleri ve fotoğraf yarışması açık.</p>
    </article>
  `;
}

function renderFunPanel() {
  const task = randomTasks[hashString(dailyBadgeKey()) % randomTasks.length];
  const selectedMusicItem = musicOptions.find((item) => item.id === selectedMusic) || musicOptions[0];
  return `
    <div class="fun-panel">
      <div class="segmented">
        <button type="button" data-theme-mode="dark" class="${selectedTheme === "dark" ? "is-active" : ""}">Koyu</button>
        <button type="button" data-theme-mode="light" class="${selectedTheme === "light" ? "is-active" : ""}">Açık</button>
      </div>
      <label class="mini-select">
        Müzik
        <select data-music-select>
          ${musicOptions.map((item) => `<option value="${item.id}" ${item.id === selectedMusic ? "selected" : ""}>${item.title}</option>`).join("")}
        </select>
      </label>
      <button class="button secondary" type="button" data-music-preview>${selectedMusicItem.title} çal</button>
      <button class="button secondary" type="button" data-hakobot>HakoBot önerisi</button>
      <p class="muted-copy" data-hakobot-answer>${hakoBotAnswer}</p>
      <div class="daily-task"><strong>Günün rastgele görevi</strong><span>${task}</span></div>
      <button class="button primary" type="button" data-surprise-box ${surpriseState.opened ? "disabled" : ""}>
        ${surpriseState.opened ? "Sürpriz açıldı" : "Günlük sürpriz kutusu"}
      </button>
      <p class="muted-copy" data-surprise-message>${surpriseState.message || "Sürpriz kutusu her gün bir kez açılır."}</p>
      <button class="button secondary" type="button" data-easter-egg>Gizli ipucu</button>
    </div>
  `;
}

function renderDeveloperMode() {
  return `
    <div class="dev-grid">
      <article><span>FPS</span><strong data-dev-fps>${performanceState.fps || 0}</strong></article>
      <article><span>Ping</span><strong data-dev-ping>${performanceState.ping || 0} ms</strong></article>
      <article><span>Bellek</span><strong data-dev-memory>${performanceState.memory}</strong></article>
      <article><span>Sunucu</span><strong>${latestHealth.status}</strong></article>
      <article><span>Build</span><strong>${latestHealth.buildVersion || BUILD_VERSION}</strong></article>
      <article><span>Aktif sunucu</span><strong>${latestHealth.activeServer}</strong></article>
      <article><span>Çevrimiçi oyuncu</span><strong>${latestStats.playing || 0}</strong></article>
      <article><span>Site oturumu</span><strong>${latestStats.siteOpen || 0}</strong></article>
    </div>
  `;
}

function renderEnrichedStats() {
  const enriched = latestStats.enriched || {};
  const totalGameTime = Number(enriched.totalGameTimeMinutes) || 0;
  const items = [
    ["En çok oynanan oyun", gameTitle(enriched.mostPlayedGame)],
    ["Haftanın popüler oyunu", gameTitle(enriched.weekPopularGame)],
    ["En çok fotoğraf çekilen oyun", gameTitle(enriched.mostPhotoGame)],
    ["Toplam oyuncu", enriched.totalPlayers ?? 0],
    ["Toplam oyun süresi", `${Math.round(totalGameTime)} dk`],
    ["Toplam kazanılan rozet", enriched.totalBadges ?? 0],
    ["Günlük aktif oyuncu", enriched.dailyActivePlayers ?? latestStats.siteOpen ?? 0],
    ["En çok oynanan birleşim", gameTitle(enriched.mostPlayedFusion || "birlesim-arenasi")],
  ];
  return `
    <div class="studio-stat-grid">
      ${items.map(([label, value]) => `
        <article>
          <span>${label}</span>
          <strong>${value}</strong>
        </article>
      `).join("")}
    </div>
  `;
}

function renderGuestbook() {
  if (!latestGuestbook.length) {
    return `
      <article class="guestbook-entry empty">
        <span>İlk mesaj bekleniyor</span>
        <p>Siteyi deneyen ilk arkadaş kısa bir yorum bırakabilir.</p>
      </article>
    `;
  }
  return latestGuestbook.slice(0, 8).map((entry) => `
    <article class="guestbook-entry">
      <span>${escapeHtml(entry.name || "Ziyaretçi")}</span>
      <p>${escapeHtml(entry.message || "")}</p>
      <small>${formatDate(entry.createdAt)}</small>
    </article>
  `).join("");
}

function renderAnnouncementFeed() {
  const list = document.querySelector("[data-announcement-list]");
  if (list) list.innerHTML = renderAnnouncements();
}

function renderEmptyPhotos() {
  return games.slice(0, 3).map((game) => `
    <figure class="photo-card placeholder">
      <div class="game-poster poster-${game.accent}"><span>${game.title.slice(0, 2)}</span></div>
      <figcaption>${game.title} içinde Ö tuşuna basınca fotoğraf buraya gelir.</figcaption>
    </figure>
  `).join("");
}

function renderScreenshotPlaceholders(game) {
  return [1, 2, 3].map((index) => `
    <figure class="photo-card placeholder">
      <div class="game-poster poster-${game.accent}"><span>${index}</span></div>
      <figcaption>${game.title} fotoğraf yuvası</figcaption>
    </figure>
  `).join("");
}

function getSessionId() {
  const key = "hakorocks-session-id";
  const current = localStorage.getItem(key);
  if (current) return current;
  const next = crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  localStorage.setItem(key, next);
  return next;
}

function renderAuthGate() {
  const status = authGateStatus
    ? `<p class="auth-gate-status" data-auth-status aria-live="polite">${escapeHtml(authGateStatus)}</p>`
    : `<p class="auth-gate-status" data-auth-status aria-live="polite" hidden></p>`;

  if (authGateView === "welcome") {
    return `
      <div class="auth-gate-card auth-gate-welcome" data-auth-view="welcome">
        ${renderAuthBrand()}
        <div class="auth-welcome-copy">
          <p class="auth-welcome-line">Hoş geldiniz</p>
          <p class="auth-welcome-name">${escapeHtml(authWelcomeName || "Oyuncu")}</p>
          <p class="auth-welcome-line">İyi oyunlar dilerim</p>
        </div>
        <button class="button primary auth-gate-cta" type="button" data-auth-enter>Siteye gir</button>
        ${status}
      </div>
    `;
  }

  if (authGateView === "register") {
    return `
      <div class="auth-gate-card" data-auth-view="register">
        ${renderAuthBrand()}
        <h2 class="auth-gate-title">Hesap oluştur</h2>
        <p class="auth-gate-note">İsim, takma ad ve şifre gir. Sonra siteye gireceksin.</p>
        <form class="auth-gate-form" data-auth-register-form>
          <label>
            İsim
            <input name="name" maxlength="40" placeholder="Adın" autocomplete="name" required />
          </label>
          <label>
            Takma ad
            <input name="nickname" maxlength="24" placeholder="Oyunda görünecek ad" autocomplete="nickname" required />
          </label>
          <label>
            Parola
            <input name="password" type="password" maxlength="64" placeholder="En az 3 karakter" autocomplete="new-password" required />
          </label>
          <button class="button primary auth-gate-cta" type="submit" ${authBusy ? "disabled" : ""}>Hesabı oluştur</button>
        </form>
        <div class="auth-gate-links">
          <button class="button secondary" type="button" data-auth-view-set="login">Oturum aç</button>
          <button class="button secondary" type="button" data-auth-view-set="home">Geri</button>
        </div>
        ${status}
      </div>
    `;
  }

  if (authGateView === "login") {
    return `
      <div class="auth-gate-card" data-auth-view="login">
        ${renderAuthBrand()}
        <h2 class="auth-gate-title">Oturum aç</h2>
        <p class="auth-gate-note">Kayıt olurken yazdığın <strong>isim</strong> veya <strong>takma ad</strong> + şifreyi gir.</p>
        <form class="auth-gate-form" data-auth-login-form>
          <label>
            Ad veya takma ad
            <input name="name" maxlength="40" placeholder="Örn: Hakan veya hakorocks" autocomplete="username" required />
          </label>
          <label>
            Şifre
            <input name="password" type="password" maxlength="64" minlength="3" placeholder="En az 3 karakter" autocomplete="current-password" required />
          </label>
          <button class="button primary auth-gate-cta" type="submit" ${authBusy ? "disabled" : ""}>Giriş yap</button>
        </form>
        <div class="auth-gate-links">
          <button class="button secondary" type="button" data-auth-view-set="register">Hesap oluştur</button>
          <button class="button secondary" type="button" data-auth-view-set="home">Geri</button>
        </div>
        ${status}
      </div>
    `;
  }

  if (authGateView === "manage") {
    const account = latestSocial.account;
    return `
      <div class="auth-gate-card" data-auth-view="manage">
        ${renderAuthBrand()}
        <h2 class="auth-gate-title">Hesap yeri</h2>
        <p class="auth-gate-note">
          ${account
    ? `Şu an: <strong>${escapeHtml(account.name)}</strong> (@${escapeHtml(account.nickname)})`
    : "Aktif hesap yok. Yeni hesap oluştur veya oturum aç."}
        </p>
        <div class="auth-gate-actions">
          <button class="button primary" type="button" data-auth-view-set="register">Yeni hesap</button>
          <button class="button secondary" type="button" data-auth-view-set="login">Hesap değiştir / Oturum aç</button>
          <button class="button secondary" type="button" data-auth-delete-current ${account ? "" : "disabled"}>Hesabı sil</button>
          <button class="button secondary danger" type="button" data-auth-delete-all>Bütün hesapları sil</button>
          ${account ? `<button class="button primary auth-gate-cta" type="button" data-auth-enter>Siteye gir</button>` : ""}
        </div>
        ${status}
      </div>
    `;
  }

  // home / splash (video later) — tam ekran logo + yazı
  return `
    <div class="auth-gate-card auth-gate-home" data-auth-view="home">
      <div class="auth-home-hero">
        ${renderAuthBrand(true)}
        <p class="auth-gate-tagline">Oyun stüdyosu · Portfolyo · Vitrin</p>
      </div>
      <div class="auth-home-footer">
        <div class="auth-gate-actions auth-gate-home-actions">
          <button class="button primary auth-gate-cta" type="button" data-auth-view-set="register">Hesap oluştur</button>
          <button class="button secondary auth-gate-cta" type="button" data-auth-view-set="login">Oturum aç</button>
        </div>
        <button class="auth-gate-manage-link" type="button" data-auth-view-set="manage">Hesap yeri</button>
        ${status}
      </div>
    </div>
  `;
}

function renderAuthBrand(large = false) {
  return `
    <div class="auth-brand ${large ? "is-large" : ""}">
      <div class="auth-logo-mark" role="img" aria-label="Hakorocks Studio logosu">
        <span class="auth-logo-h">H</span>
      </div>
      <p class="auth-studio-name">Hakorocks Studio</p>
    </div>
  `;
}

function refreshAuthGate() {
  const shell = document.querySelector("[data-auth-gate-shell]");
  if (shell) shell.innerHTML = renderAuthGate();
  bindAuthGateForms();
}

function setAuthGateView(view, status = "") {
  authGateView = view;
  authGateStatus = status;
  refreshAuthGate();
}

function openAuthGate(view = "home", status = "", { clearSession = false } = {}) {
  if (clearSession) clearAuthSession();
  authGatePassed = false;
  document.documentElement.dataset.authGate = "locked";
  // NOT: "[data-auth-gate]" secicisi <html> ile eslesiyor (dataset.authGate orada da var),
  // bu yuzden tum sayfa gizleniyordu. Sadece kapi div'ini hedefle.
  const gate = document.querySelector(".auth-gate[data-auth-gate]");
  const site = document.querySelector("[data-site-shell]");
  if (gate) {
    gate.hidden = false;
    gate.removeAttribute("hidden");
    gate.setAttribute("aria-hidden", "false");
  }
  if (site) {
    site.setAttribute("inert", "");
    site.setAttribute("aria-hidden", "true");
  }
  setAuthGateView(view, status);
  try {
    window.scrollTo(0, 0);
  } catch {}
}

function closeAuthGateAndEnterSite() {
  authGatePassed = true;
  localStorage.setItem(AUTH_GATE_KEY, "1");
  document.documentElement.dataset.authGate = "open";
  const gate = document.querySelector(".auth-gate[data-auth-gate]");
  const site = document.querySelector("[data-site-shell]");
  if (gate) {
    gate.hidden = true;
    gate.setAttribute("hidden", "");
    gate.setAttribute("aria-hidden", "true");
  }
  if (site) {
    site.removeAttribute("inert");
    site.removeAttribute("aria-hidden");
  }
  authGateStatus = "";
  authGateView = "home";
  document.body.style.overflow = "";
  document.documentElement.style.overflow = "";
}

function showAuthWelcome(name) {
  authWelcomeName = name || "Oyuncu";
  setAuthGateView("welcome");
}

function authErrorMessage(error, fallback, serverMessage = "") {
  if (serverMessage && typeof serverMessage === "string" && serverMessage.trim()) {
    return serverMessage.trim();
  }
  const map = {
    "invalid-account": "İsim ve takma ad gerekli.",
    "invalid-login": "Ad/takma ad ve şifre gerekli.",
    "weak-password": "Şifre en az 3 karakter olmalı.",
    "nickname-taken": "Bu takma ad alınmış. Oturum açmayı dene.",
    "wrong-credentials": "Ad/takma ad veya şifre yanlış.",
    "wrong-password": "Şifre yanlış.",
    "account-missing": "Aktif hesap yok.",
    "confirm-required": "Onay için 'hepsini sil' yaz.",
    "invalid-resume": "Kayıtlı oturum bulunamadı. Tekrar giriş yap.",
  };
  return map[error] || fallback;
}

function setAuthGateStatusText(message) {
  authGateStatus = message || "";
  const status = document.querySelector("[data-auth-status]");
  if (!status) return;
  if (!message) {
    status.hidden = true;
    status.textContent = "";
    return;
  }
  status.hidden = false;
  status.textContent = message;
}

async function submitAuthRegister(event) {
  event.preventDefault();
  if (authBusy) return;
  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const nickname = String(formData.get("nickname") || "").trim();
  const password = String(formData.get("password") || "");
  if (password.trim().length < 3) {
    setAuthGateStatusText("Şifre en az 3 karakter olmalı.");
    return;
  }
  authBusy = true;
  form.querySelectorAll("button, input").forEach((el) => { el.disabled = true; });
  setAuthGateStatusText("Hesap oluşturuluyor...");
  try {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, name, nickname, password }),
    });
    const data = await response.json();
    if (!response.ok) {
      const err = new Error(data.error || "register-failed");
      err.serverMessage = data.message || "";
      throw err;
    }
    latestSocial = data;
    persistAuthSession({
      authToken: data.authToken,
      account: data.account,
      welcomeName: data.welcomeName || name,
    });
    authBusy = false;
    showAuthWelcome(data.welcomeName || data.account?.name || name);
    renderSocialDashboard();
  } catch (error) {
    authBusy = false;
    form.querySelectorAll("button, input").forEach((el) => { el.disabled = false; });
    setAuthGateStatusText(authErrorMessage(error?.message, "Hesap oluşturulamadı.", error?.serverMessage));
  }
}

async function submitAuthLogin(event) {
  event.preventDefault();
  if (authBusy) return;
  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const password = String(formData.get("password") || "");
  if (!name || !password) {
    setAuthGateStatusText("Ad/takma ad ve şifre gerekli.");
    return;
  }
  authBusy = true;
  form.querySelectorAll("button, input").forEach((el) => { el.disabled = true; });
  setAuthGateStatusText("Giriş yapılıyor...");
  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, name, password }),
    });
    const data = await response.json();
    if (!response.ok) {
      const err = new Error(data.error || "login-failed");
      err.serverMessage = data.message || "";
      throw err;
    }
    latestSocial = data;
    persistAuthSession({
      authToken: data.authToken,
      account: data.account,
      welcomeName: data.welcomeName || name,
    });
    authBusy = false;
    showAuthWelcome(data.welcomeName || data.account?.name || name);
    renderSocialDashboard();
  } catch (error) {
    authBusy = false;
    form.querySelectorAll("button, input").forEach((el) => { el.disabled = false; });
    setAuthGateStatusText(authErrorMessage(error?.message, "Giriş yapılamadı.", error?.serverMessage));
  }
}

async function deleteCurrentAccountFromGate() {
  if (authBusy) return;
  const password = window.prompt("Hesabı silmek için şifreni yaz:");
  if (password === null) return;
  authBusy = true;
  authGateStatus = "Hesap siliniyor...";
  refreshAuthGate();
  try {
    const response = await fetch("/api/auth/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, password }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "delete-failed");
    latestSocial = data;
    authBusy = false;
    clearAuthSession();
    setAuthGateView("home", "Hesap silindi.");
    renderSocialDashboard();
  } catch (error) {
    authBusy = false;
    authGateStatus = authErrorMessage(error?.message, "Hesap silinemedi.", error?.serverMessage);
    refreshAuthGate();
  }
}

async function deleteAllAccountsFromGate() {
  if (authBusy) return;
  const confirmText = window.prompt("Bütün hesapları silmek için 'hepsini sil' yaz:");
  if (confirmText === null) return;
  authBusy = true;
  authGateStatus = "Tüm hesaplar siliniyor...";
  refreshAuthGate();
  try {
    const response = await fetch("/api/auth/delete-all", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ confirm: confirmText }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "delete-all-failed");
    latestSocial = data;
    authBusy = false;
    clearAuthSession();
    setAuthGateView("home", "Bütün hesaplar silindi.");
    renderSocialDashboard();
  } catch (error) {
    authBusy = false;
    authGateStatus = authErrorMessage(error?.message, "Hesaplar silinemedi.", error?.serverMessage);
    refreshAuthGate();
  }
}

async function logoutAccountSession() {
  try {
    await fetch("/api/auth/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    });
  } catch {}
  clearAuthSession();
  latestSocial = createFallbackSocial();
  renderSocialDashboard();
}

function bindAuthGateForms() {
  bindOnce(document.querySelector("[data-auth-register-form]"), "submit", submitAuthRegister);
  bindOnce(document.querySelector("[data-auth-login-form]"), "submit", submitAuthLogin);
}

function bindAuthGate() {
  bindAuthGateForms();
  document.addEventListener("click", (event) => {
    const target = event.target;
    const viewButton = target.closest?.("[data-auth-view-set]");
    if (viewButton) {
      setAuthGateView(viewButton.dataset.authViewSet, "");
      return;
    }
    if (target.closest?.("[data-auth-enter]")) {
      closeAuthGateAndEnterSite();
      return;
    }
    if (target.closest?.("[data-auth-delete-current]")) {
      deleteCurrentAccountFromGate();
      return;
    }
    if (target.closest?.("[data-auth-delete-all]")) {
      deleteAllAccountsFromGate();
    }
  });
}

async function ensureAuthGateOnBoot() {
  // Kapı kapalıyken sadece oturumu arka planda bağla; asla ekranı kilitleme
  if (!AUTH_GATE_ENABLED) {
    closeAuthGateAndEnterSite();
    const authToken = readStoredAuthToken();
    if (authToken) {
      try {
        const response = await fetch("/api/auth/resume", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId, authToken }),
        });
        const data = await response.json();
        if (response.ok && data?.account) {
          latestSocial = data;
          persistAuthSession({
            authToken: data.authToken || authToken,
            account: data.account,
            welcomeName: data.welcomeName || data.account.name,
          });
          renderSocialDashboard();
        }
      } catch {}
    }
    return;
  }

  const authToken = readStoredAuthToken();
  const profile = readStoredAuthProfile();

  if (authToken) {
    try {
      const response = await fetch("/api/auth/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, authToken }),
      });
      const data = await response.json();
      if (response.ok && data?.account) {
        latestSocial = data;
        persistAuthSession({
          authToken: data.authToken || authToken,
          account: data.account,
          welcomeName: data.welcomeName || data.account.name,
        });
        closeAuthGateAndEnterSite();
        renderSocialDashboard();
        return;
      }
    } catch {}
    openAuthGate("login", "Oturumun yenilenmeli. Ad/takma ad ve şifreni gir.", { clearSession: true });
    return;
  }

  if (authGatePassed) {
    try {
      const response = await fetch(`/api/account?sessionId=${encodeURIComponent(sessionId)}`);
      const data = await response.json();
      if (data?.account) {
        latestSocial = data;
        closeAuthGateAndEnterSite();
        renderSocialDashboard();
        return;
      }
    } catch {}
  }

  openAuthGate("home", profile?.name ? `Tekrar hoş geldin ${profile.name}. Oturum aç.` : "");
}

function deviceType() {
  const width = window.innerWidth;
  if (width < 720) return "mobile";
  if (width < 1100) return "tablet";
  return "desktop";
}

function createFallbackStats() {
  const siteOpen = 1;
  const playing = 0;
  const gamesStats = Object.fromEntries(games.map((game, index) => [game.slug, createGameStat(game, index)]));
  const marketValue = Math.round(Object.values(gamesStats).reduce((sum, item) => sum + item.value, 0) / games.length);
  return {
    siteOpen,
    playing,
    devices: { mobile: deviceType() === "mobile" ? 1 : 0, tablet: deviceType() === "tablet" ? 1 : 0, desktop: deviceType() === "desktop" ? 1 : 0 },
    marketValue,
    marketHistory: createHistory(marketValue),
    games: gamesStats,
  };
}

function createFallbackRatings() {
  return {
    games: Object.fromEntries(games.map((game) => [game.slug, { average: 0, count: 0 }])),
  };
}

function ensureBadgeState() {
  const today = dailyBadgeKey();
  const fallback = {
    visitedAt: new Date().toISOString(),
    lastVisitDay: today,
    dailyStreak: 1,
    dailyRewardClaimedDay: "",
    openedGame: false,
    playedGames: [],
    photoCount: 0,
    photoLikes: 0,
    ratedGames: [],
    favoriteGames: [],
    commentCount: 0,
    guestbook: false,
    trailerPlayed: false,
    voiceRoomJoined: false,
    votedIdea: "",
    surpriseOpened: false,
    easterEggFound: false,
    launcherOpened: false,
    botMessages: 0,
    clickGameBest: 0,
  };
  try {
    const stored = JSON.parse(localStorage.getItem("hakorocks-badge-state") || "{}");
    const storedLastVisit = stored.lastVisitDay || today;
    const yesterday = new Date(`${today}T12:00:00`);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = dailyBadgeKey(yesterday);
    const dailyStreak = storedLastVisit === today
      ? Number(stored.dailyStreak) || 1
      : storedLastVisit === yesterdayKey
        ? (Number(stored.dailyStreak) || 0) + 1
        : 1;
    const state = {
      ...fallback,
      ...stored,
      lastVisitDay: today,
      dailyStreak,
      playedGames: Array.isArray(stored.playedGames) ? stored.playedGames : [],
      ratedGames: Array.isArray(stored.ratedGames) ? stored.ratedGames : [],
      favoriteGames: Array.isArray(stored.favoriteGames) ? stored.favoriteGames : [],
      photoCount: Number(stored.photoCount) || 0,
      photoLikes: Number(stored.photoLikes) || 0,
      commentCount: Number(stored.commentCount) || 0,
      botMessages: Number(stored.botMessages) || 0,
      clickGameBest: Number(stored.clickGameBest) || 0,
    };
    localStorage.setItem("hakorocks-badge-state", JSON.stringify(state));
    return state;
  } catch {
    localStorage.setItem("hakorocks-badge-state", JSON.stringify(fallback));
    return fallback;
  }
}

function updateBadgeState(mutator) {
  const next = {
    ...badgeState,
    playedGames: [...badgeState.playedGames],
    ratedGames: [...badgeState.ratedGames],
    favoriteGames: Array.isArray(badgeState.favoriteGames) ? [...badgeState.favoriteGames] : [],
  };
  mutator(next);
  badgeState = next;
  localStorage.setItem("hakorocks-badge-state", JSON.stringify(badgeState));
  leagueState = refreshLeagueState(leagueState);
  renderBadgeGrid();
  renderTournamentPanel();
  renderLauncherPanel();
  renderStudioPulsePanel();
}

function addUnique(list, value) {
  if (!list.includes(value)) list.push(value);
}

function gameTitle(slug) {
  return gameMap.get(slug)?.title || slug || "Yok";
}

function renderWeeklyPhotoPanel() {
  const panel = document.querySelector("[data-weekly-photo]");
  if (panel) panel.innerHTML = renderWeeklyPhoto();
}

function renderCommunityPanel() {
  const panel = document.querySelector("[data-community-hub]");
  if (panel) panel.innerHTML = renderCommunityHub();
  bindDynamicForms();
}

function renderStudioPanel() {
  const panel = document.querySelector("[data-studio-hub]");
  if (panel) panel.innerHTML = renderStudioHub();
  bindDynamicForms();
}

function renderEnrichedStatsPanel() {
  const panel = document.querySelector("[data-enriched-stats]");
  if (panel) panel.innerHTML = renderEnrichedStats();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("tr-TR", { day: "2-digit", month: "short" }).format(new Date(value));
}

function createGameStat(game, index) {
  const wave = Math.sin(Date.now() / 90000 + index) * 9;
  const value = Math.max(20, game.stockBase + wave);
  return {
    value,
    change: wave / 10,
    playing: 0,
    opens: 0,
    history: createHistory(value),
  };
}

function createHistory(value) {
  return Array.from({ length: 18 }, (_, index) => Math.max(12, value + Math.sin(index * 0.85) * 9 + (index - 9) * 0.7));
}

function renderSparkline(values) {
  const width = 260;
  const height = 86;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  const points = values.map((value, index) => {
    const x = (index / Math.max(1, values.length - 1)) * width;
    const y = height - ((value - min) / range) * (height - 12) - 6;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Borsa grafiği"><polyline points="${points}" /></svg>`;
}

function bindGameCards() {
  document.querySelectorAll("[data-modal-close]").forEach((button) => {
    button.addEventListener("click", closeGameModal);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeGameModal();
  });
  document.addEventListener("click", (event) => {
    const target = event.target;
    const soundTarget = target.closest?.("button, a");
    if (soundTarget) playUiSound();

    const launcherAction = target.closest?.("[data-launcher-use]");
    if (launcherAction) {
      markLauncherUsed();
    }

    const launcherModeButton = target.closest?.("[data-launcher-mode]");
    if (launcherModeButton) {
      launcherMode = launcherModeButton.dataset.launcherMode || "all";
      if (launcherMode === "all") launcherQuery = "";
      renderLauncherPanel();
      return;
    }

    const continueButton = target.closest?.("[data-continue-game]");
    if (continueButton) {
      const game = getLauncherContinueGame();
      openGameModal(game.slug);
      return;
    }

    const botQuickButton = target.closest?.("[data-bot-quick]");
    if (botQuickButton) {
      pushHakoBotConversation(botQuickButton.dataset.botQuick || "");
      return;
    }

    const botClearButton = target.closest?.("[data-bot-clear]");
    if (botClearButton) {
      hakoBotMessages = [{
        role: "bot",
        text: "Sohbet temizlendi. Bana oyunlar, launcher, mini oyun veya rozetler hakkında soru sorabilirsin.",
        createdAt: new Date().toISOString(),
      }];
      saveHakoBotMessages();
      renderHakoBotPanel();
      return;
    }

    const clickStartButton = target.closest?.("[data-click-start]");
    if (clickStartButton) {
      startClickGame();
      return;
    }

    const clickResetButton = target.closest?.("[data-click-reset]");
    if (clickResetButton) {
      resetClickGame();
      return;
    }

    const clickSquare = target.closest?.("[data-click-square]");
    if (clickSquare) {
      pressClickSquare();
      return;
    }

    const millionHToggle = target.closest?.("[data-million-h-toggle]");
    if (millionHToggle) {
      revealMillionH();
      return;
    }

    const millionHCopy = target.closest?.("[data-million-h-copy]");
    if (millionHCopy) {
      void copyMillionH();
      return;
    }

    const gameOpenButton = target.closest?.("[data-game-open]");
    if (gameOpenButton) {
      openGameModal(gameOpenButton.dataset.gameOpen);
      return;
    }

    const ratingButton = target.closest?.("[data-rate-game]");
    if (ratingButton) {
      submitRating(ratingButton.dataset.rateGame, Number(ratingButton.dataset.rateValue));
      return;
    }

    const filterButton = target.closest?.("[data-photo-filter]");
    if (filterButton) {
      selectedPhotoFilter = filterButton.dataset.photoFilter;
      renderPhotoFilterBar();
      renderPhotoGrid();
      return;
    }

    const favoriteButton = target.closest?.("[data-favorite-game]");
    if (favoriteButton) {
      toggleFavoriteGame(favoriteButton.dataset.favoriteGame);
      return;
    }

    const randomButton = target.closest?.("[data-random-game]");
    if (randomButton) {
      openRandomGame();
      return;
    }

    const photoLikeButton = target.closest?.("[data-photo-like]");
    if (photoLikeButton) {
      likePhoto(photoLikeButton.dataset.photoLike);
      return;
    }

    const voteButton = target.closest?.("[data-vote-option]");
    if (voteButton) {
      submitVote(voteButton.dataset.voteOption);
      return;
    }

    const rewardButton = target.closest?.("[data-daily-reward]");
    if (rewardButton) {
      claimDailyReward();
      return;
    }

    const micButton = target.closest?.("[data-mic-test]");
    if (micButton) {
      testMicrophone();
      return;
    }

    const themeButton = target.closest?.("[data-theme-mode]");
    if (themeButton) {
      setTheme(themeButton.dataset.themeMode);
      return;
    }

    const musicPreview = target.closest?.("[data-music-preview]");
    if (musicPreview) {
      playSelectedMusic();
      return;
    }

    const hakoBotButton = target.closest?.("[data-hakobot]");
    if (hakoBotButton) {
      askHakoBot();
      return;
    }

    const surpriseButton = target.closest?.("[data-surprise-box]");
    if (surpriseButton) {
      openSurpriseBox();
      return;
    }

    const easterButton = target.closest?.("[data-easter-egg]");
    if (easterButton) {
      revealEasterEgg();
      return;
    }

    const playLink = target.closest?.("[data-play-game]");
    if (playLink) {
      const fusionBase = playLink.dataset.fusionBase;
      const fusionSource = playLink.dataset.fusionSource;
      const gameSlugs = [playLink.dataset.playGame, fusionBase, fusionSource].filter(Boolean);
      updateBadgeState((state) => {
        gameSlugs.forEach((gameSlug) => addUnique(state.playedGames, gameSlug));
      });
      awardLeaguePoints(`game:${playLink.dataset.playGame}`, leaguePointValues.game, {
        gameSlugs,
        action: fusionBase && fusionSource ? `fusion:${fusionBase}:${fusionSource}` : "game",
      });
    }
  });
  document.querySelector("[data-sound-toggle]")?.addEventListener("click", toggleSound);
  document.querySelector("[data-guestbook-form]")?.addEventListener("submit", submitGuestbook);
  document.querySelector("[data-feedback-form]")?.addEventListener("submit", submitFeedback);
  document.querySelector("[data-announcement-form]")?.addEventListener("submit", submitAnnouncement);
  document.querySelector("[data-account-form]")?.addEventListener("submit", submitAccount);
  document.querySelector("[data-friend-form]")?.addEventListener("submit", submitFriendRequest);
  document.querySelector("[data-invite-form]")?.addEventListener("submit", submitInvite);
  document.querySelector("[data-notification-permission]")?.addEventListener("click", requestNotificationPermission);
  document.querySelector("[data-music-select]")?.addEventListener("change", handleMusicSelect);
  document.addEventListener("click", handleAccountActions);
  document.addEventListener("click", handleSiteAccountToolbar);
  bindDynamicForms();
}

function bindDynamicForms() {
  document.querySelectorAll("[data-comment-form]").forEach((form) => bindOnce(form, "submit", submitComment));
  bindOnce(document.querySelector("[data-music-select]"), "change", handleMusicSelect);
  bindOnce(document.querySelector("[data-launcher-search]"), "input", handleLauncherSearch);
  bindOnce(document.querySelector("[data-hakobot-form]"), "submit", submitHakoBotChat);
  bindOnce(document.querySelector("[data-click-submit-form]"), "submit", submitClickGameScore);
}

function handleLauncherSearch(event) {
  launcherQuery = event.currentTarget.value || "";
  renderLauncherPanel();
  const input = document.querySelector("[data-launcher-search]");
  input?.focus();
  input?.setSelectionRange(launcherQuery.length, launcherQuery.length);
}

function openGameModal(slug) {
  const game = gameMap.get(slug);
  if (!game) return;
  updateBadgeState((state) => {
    state.openedGame = true;
  });
  awardLeaguePoints(`details:${slug}`, leaguePointValues.details, { action: "details" });
  selectedGame = game;
  document.querySelector("[data-modal-content]").innerHTML = renderModal(game);
  bindDynamicForms();
  const modal = document.querySelector("[data-game-modal]");
  modal.hidden = false;
  document.body.classList.add("modal-open");
  fetch("/api/game-open", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, slug }),
  }).catch(() => {});
}

function renderGameGrid() {
  const grid = document.querySelector(".game-grid");
  if (grid) grid.innerHTML = renderGameCards();
}

function toggleFavoriteGame(slug) {
  if (!gameMap.has(slug)) return;
  if (favoriteGames.includes(slug)) {
    favoriteGames = favoriteGames.filter((item) => item !== slug);
  } else {
    favoriteGames = [slug, ...favoriteGames].slice(0, 8);
  }
  saveFavoriteGames();
  updateBadgeState((state) => {
    state.favoriteGames = favoriteGames;
  });
  renderGameGrid();
  renderLauncherPanel();
  renderSocialDashboard();
}

function openRandomGame() {
  const game = games[hashString(`${Date.now()}:${sessionId}`) % games.length];
  openGameModal(game.slug);
}

async function submitComment(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const slug = form.dataset.commentGame;
  const status = form.querySelector("[data-comment-status]");
  const formData = new FormData(form);
  const payload = {
    slug,
    name: formData.get("name"),
    message: formData.get("message"),
  };
  if (status) status.textContent = "Yorum gönderiliyor...";
  try {
    const response = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "comment-failed");
    latestComments = data;
    form.reset();
    updateBadgeState((state) => {
      state.commentCount = (Number(state.commentCount) || 0) + 1;
    });
    if (status) status.textContent = "Yorum eklendi.";
    document.querySelector("[data-modal-content]").innerHTML = renderModal(selectedGame);
    bindDynamicForms();
    renderGameGrid();
  } catch {
    if (status) status.textContent = "Yorum eklenemedi. Tekrar dene.";
  }
}

async function likePhoto(photoId) {
  if (!photoId) return;
  try {
    const response = await fetch("/api/photo-like", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, photoId }),
    });
    latestPhotos = await response.json();
    updateBadgeState((state) => {
      state.photoLikes = (Number(state.photoLikes) || 0) + 1;
    });
    renderPhotoGrid();
    renderWeeklyPhotoPanel();
    renderStudioPanel();
  } catch {
    latestPhotos = latestPhotos.map((photo) => photo.id === photoId ? { ...photo, likes: (photo.likes || 0) + 1 } : photo);
    renderPhotoGrid();
    renderWeeklyPhotoPanel();
  }
}

async function submitVote(optionId) {
  if (!voteOptions.some((option) => option.id === optionId)) return;
  try {
    const response = await fetch("/api/votes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, optionId }),
    });
    latestVotes = await response.json();
    updateBadgeState((state) => {
      state.votedIdea = optionId;
    });
    renderCommunityPanel();
  } catch {
    latestVotes.options[optionId] = (latestVotes.options[optionId] || 0) + 1;
    latestVotes.total += 1;
    updateBadgeState((state) => {
      state.votedIdea = optionId;
    });
    renderCommunityPanel();
  }
}

function claimDailyReward() {
  const today = dailyBadgeKey();
  if (badgeState.dailyRewardClaimedDay === today) return;
  updateBadgeState((state) => {
    state.dailyRewardClaimedDay = today;
  });
  awardLeaguePoints(`daily-reward:${today}`, 20, { action: "daily-reward" });
  renderSocialDashboard();
}

async function testMicrophone() {
  micTestStatus = "Mikrofon izni bekleniyor...";
  renderCommunityPanel();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach((track) => track.stop());
    micTestStatus = "Mikrofon çalışıyor.";
  } catch {
    micTestStatus = "Mikrofon izni verilmedi veya cihaz bulunamadı.";
  }
  renderCommunityPanel();
}

function setTheme(theme) {
  selectedTheme = theme === "light" ? "light" : "dark";
  localStorage.setItem("hakorocks-theme", selectedTheme);
  document.documentElement.dataset.theme = selectedTheme;
  renderStudioPanel();
}

function handleMusicSelect(event) {
  selectedMusic = event.currentTarget.value;
  localStorage.setItem("hakorocks-music", selectedMusic);
  renderStudioPanel();
}

function playSelectedMusic() {
  const item = musicOptions.find((option) => option.id === selectedMusic) || musicOptions[0];
  playTone(item.frequency, 0.18);
}

function askHakoBot() {
  const fusion = getDailyFusion();
  const options = [
    `Bugün ${fusion.base.title} + ${fusion.source.title} birleşimini dene.`,
    "Bir oyuna yorum yazarsan Yorumcu rozeti açılır.",
    "Fotoğraf beğenisi haftanın fotoğrafını belirler.",
    `Bugünün rastgele görevi: ${randomTasks[hashString(`${dailyBadgeKey()}:task`) % randomTasks.length]}`,
  ];
  hakoBotAnswer = options[hashString(`${Date.now()}:hakobot`) % options.length];
  renderStudioPanel();
}

function openSurpriseBox() {
  if (surpriseState.opened) return;
  const message = surpriseBoxes[hashString(`${dailyBadgeKey()}:surprise`) % surpriseBoxes.length];
  surpriseState = {
    dayKey: dailyBadgeKey(),
    opened: true,
    message,
  };
  saveSurpriseState();
  updateBadgeState((state) => {
    state.surpriseOpened = true;
  });
  awardLeaguePoints(`surprise:${dailyBadgeKey()}`, 12, { action: "surprise" });
  renderStudioPanel();
}

function revealEasterEgg() {
  hakoBotAnswer = "Gizli ipucu: Hakorocks Studio'da en hızlı rozet yolu yorum + favori + fotoğraf beğenisi.";
  updateBadgeState((state) => {
    state.easterEggFound = true;
  });
  renderStudioPanel();
}

function closeGameModal() {
  const modal = document.querySelector("[data-game-modal]");
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

async function submitRating(slug, value) {
  if (!gameMap.has(slug) || !Number.isInteger(value)) return;
  try {
    const response = await fetch("/api/rating", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, slug, value }),
    });
    latestRatings = await response.json();
    updateBadgeState((state) => addUnique(state.ratedGames, slug));
    awardLeaguePoints(`rating:${slug}`, leaguePointValues.rating, { action: "rating" });
  } catch {
    latestRatings.games[slug] = {
      average: value,
      count: 1,
    };
    updateBadgeState((state) => addUnique(state.ratedGames, slug));
    awardLeaguePoints(`rating:${slug}`, leaguePointValues.rating, { action: "rating" });
  }
  if (!document.querySelector("[data-game-modal]").hidden) {
    document.querySelector("[data-modal-content]").innerHTML = renderModal(selectedGame);
  }
}

async function submitGuestbook(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("[data-guestbook-status]");
  const formData = new FormData(form);
  const payload = {
    name: formData.get("name"),
    message: formData.get("message"),
  };
  status.textContent = "Gönderiliyor...";
  try {
    const response = await fetch("/api/guestbook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error("guestbook-failed");
    latestGuestbook = await response.json();
    form.reset();
    status.textContent = "Mesaj deftere eklendi.";
    updateBadgeState((state) => {
      state.guestbook = true;
    });
    awardLeaguePoints("guestbook", leaguePointValues.guestbook, { action: "guestbook" });
    renderGuestbookList();
  } catch {
    status.textContent = "Mesaj eklenemedi. Biraz sonra tekrar dene.";
  }
}

async function submitFeedback(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("[data-feedback-status]");
  const formData = new FormData(form);
  const payload = {
    name: formData.get("name"),
    kind: formData.get("kind"),
    message: formData.get("message"),
  };
  status.textContent = "Gönderiliyor...";
  try {
    const response = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "feedback-failed");
    latestFeedback = data;
    form.reset();
    status.textContent = "Geri bildirim gönderildi.";
    renderFeedbackFeed();
  } catch {
    status.textContent = "Gönderim başarısız. Tekrar dene.";
  }
}

function renderBadgeGrid() {
  const grid = document.querySelector("[data-badge-grid]");
  if (grid) grid.innerHTML = renderBadges();
}

function renderPhotoFilterBar() {
  const bar = document.querySelector(".filter-bar");
  if (bar) bar.innerHTML = renderPhotoFilters();
}

function renderPhotoGrid() {
  const grid = document.querySelector("[data-photo-grid]");
  if (grid) grid.innerHTML = renderPhotoGallery();
}

function renderGuestbookList() {
  const list = document.querySelector("[data-guestbook-list]");
  if (list) list.innerHTML = renderGuestbook();
}

function renderSocialDashboard() {
  const panel = document.querySelector("[data-account-dashboard]");
  if (panel) panel.innerHTML = renderAccountDashboard();
  bindSocialForms();
  renderTournamentPanel();
}

function bindSocialForms() {
  bindOnce(document.querySelector("[data-account-form]"), "submit", submitAccount);
  bindOnce(document.querySelector("[data-friend-form]"), "submit", submitFriendRequest);
  bindOnce(document.querySelector("[data-invite-form]"), "submit", submitInvite);
  bindOnce(document.querySelector("[data-notification-permission]"), "click", requestNotificationPermission);
  bindOnce(document.querySelector("[data-invite-form] select[name='gameSlug']"), "change", handleInviteGameChange);
  bindOnce(document.querySelector("[data-voice-form]"), "submit", submitVoiceRoom);
  bindOnce(document.querySelector("[data-voice-form] input[name='roomId']"), "change", handleVoiceRoomChange);
  bindOnce(document.querySelector("[data-voice-refresh]"), "click", refreshVoiceState);
  bindOnce(document.querySelector("[data-voice-copy]"), "click", copyVoiceRoomCode);
}

function bindOnce(element, eventName, handler) {
  if (!element) return;
  const key = `data-bound-${eventName}-${handler.name}`;
  if (element.getAttribute(key) === "1") return;
  element.addEventListener(eventName, handler);
  element.setAttribute(key, "1");
}

function renderFeedbackFeed() {
  const list = document.querySelector("[data-feedback-list]");
  if (list) list.innerHTML = renderFeedback();
}

async function submitAnnouncement(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("[data-announcement-status]");
  const formData = new FormData(form);
  const payload = {
    password: formData.get("password"),
    title: formData.get("title"),
    message: formData.get("message"),
  };
  status.textContent = "Kontrol ediliyor...";
  try {
    const response = await fetch("/api/announcements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "announcement-failed");
    latestAnnouncements = data;
    form.reset();
    status.textContent = "Duyuru yayımlandı.";
    renderAnnouncementFeed();
  } catch (error) {
    status.textContent = error?.message === "invalid-password"
      ? "Şifre yanlış."
      : "Duyuru yayımlanamadı. Tekrar dene.";
  }
}

async function submitAccount(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("[data-account-status]");
  const formData = new FormData(form);
  const payload = {
    sessionId,
    name: formData.get("name"),
    nickname: formData.get("nickname"),
    password: formData.get("password"),
  };
  status.textContent = "Kontrol ediliyor...";
  try {
    const avatarFile = formData.get("avatar");
    if (avatarFile instanceof File && avatarFile.size > 0) {
      payload.avatarUrl = await fileToDataUrl(avatarFile);
    }
    const response = await fetch("/api/account", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "account-failed");
    latestSocial = data;
    form.reset();
    status.textContent = "Hesap oluşturuldu.";
    persistAuthSession({
      authToken: data.authToken,
      account: data.account,
      welcomeName: data.account?.name,
    });
    renderSocialDashboard();
    maybeNotifySocialChanges();
  } catch (error) {
    status.textContent = error?.message === "nickname-taken"
      ? "Bu takma ad alınmış."
      : error?.message === "invalid-account"
        ? "İsim ve takma ad gerekli."
        : error?.message === "weak-password"
          ? "Şifre en az 3 karakter olmalı."
          : error?.message === "avatar-too-large"
            ? "Profil resmi fazla büyük."
            : "Hesap oluşturulamadı.";
  }
}

async function handleSiteAccountToolbar(event) {
  const target = event.target;
  if (target.closest?.("[data-account-new]")) {
    openAuthGate("register", "", { clearSession: false });
    return;
  }
  if (target.closest?.("[data-account-switch]")) {
    await logoutAccountSession();
    openAuthGate("login", "Hesap değiştir: ad/takma ad ve şifre gir.", { clearSession: true });
    return;
  }
  if (target.closest?.("[data-account-delete]")) {
    openAuthGate("manage");
    deleteCurrentAccountFromGate();
    return;
  }
  if (target.closest?.("[data-account-delete-all]")) {
    openAuthGate("manage");
    deleteAllAccountsFromGate();
  }
}

async function submitFriendRequest(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("[data-friend-status]");
  const formData = new FormData(form);
  const payload = {
    sessionId,
    targetNickname: formData.get("targetNickname"),
    message: formData.get("message"),
  };
  status.textContent = "Gönderiliyor...";
  try {
    const response = await fetch("/api/friends/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "friend-request-failed");
    latestSocial = data;
    form.reset();
    status.textContent = "Arkadaş isteği gönderildi.";
    renderSocialDashboard();
  } catch (error) {
    status.textContent = error?.message === "account-missing"
      ? "Önce hesap oluştur."
      : error?.message === "user-not-found"
        ? "Bu takma ad bulunamadı."
        : error?.message === "already-friends"
          ? "Zaten arkadaşsınız."
          : "İstek gönderilemedi.";
  }
}

async function submitInvite(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("[data-invite-status]");
  const formData = new FormData(form);
  const payload = {
    sessionId,
    targetNickname: formData.get("targetNickname"),
    gameSlug: formData.get("gameSlug"),
    message: formData.get("message"),
  };
  status.textContent = "Gönderiliyor...";
  try {
    const response = await fetch("/api/invites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "invite-failed");
    latestSocial = data;
    form.reset();
    persistInviteGameSlug(selectedInviteGameSlug);
    status.textContent = "Davet gönderildi.";
    renderSocialDashboard();
  } catch (error) {
    status.textContent = error?.message === "not-friends"
      ? "Önce arkadaş olmanız gerekiyor."
      : error?.message === "user-not-found"
        ? "Bu takma ad bulunamadı."
        : "Davet gönderilemedi.";
  }
}

async function submitVoiceRoom(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("[data-voice-status]");
  const roomId = new FormData(form).get("roomId");
  const nextRoomId = typeof roomId === "string" ? roomId.trim() : "";
  if (!nextRoomId) {
    status.textContent = "Oda kodu gerekli.";
    return;
  }
  selectedVoiceRoomId = nextRoomId;
  localStorage.setItem("hakorocks-voice-room", selectedVoiceRoomId);
  const isConnected = Boolean(voiceClient?.connected);
  const sameRoom = isConnected && voiceClient.roomId === selectedVoiceRoomId;
  if (isConnected && sameRoom) {
    await leaveVoiceRoom();
    return;
  }
  if (isConnected) await leaveVoiceRoom();
  try {
    await ensureVoiceClient();
    await voiceClient.join(selectedVoiceRoomId);
    updateBadgeState((state) => {
      state.voiceRoomJoined = true;
    });
    awardLeaguePoints("voice-room", leaguePointValues.voice, { action: "voice" });
    status.textContent = `Sesli odaya girildi: ${selectedVoiceRoomId}`;
    await refreshVoiceState();
  } catch (error) {
    status.textContent = error?.message === "microphone-denied"
      ? "Mikrofon izni gerekli."
      : "Sesli oda açılamadı.";
  }
}

function handleVoiceRoomChange(event) {
  selectedVoiceRoomId = event.currentTarget.value.trim() || "hakorocks-oda";
  localStorage.setItem("hakorocks-voice-room", selectedVoiceRoomId);
}

async function refreshVoiceState() {
  try {
    const response = await fetch(`/api/voice?sessionId=${encodeURIComponent(sessionId)}`);
    latestVoice = await response.json();
    if (latestVoice.roomId) {
      selectedVoiceRoomId = latestVoice.roomId;
      localStorage.setItem("hakorocks-voice-room", selectedVoiceRoomId);
    }
    renderSocialDashboard();
  } catch {
    latestVoice = createFallbackVoice();
    renderSocialDashboard();
  }
}

async function copyVoiceRoomCode() {
  const code = latestVoice.roomId || selectedVoiceRoomId;
  if (!code) return;
  try {
    await navigator.clipboard.writeText(code);
    const status = document.querySelector("[data-voice-status]");
    if (status) status.textContent = "Oda kodu kopyalandı.";
  } catch {
    const status = document.querySelector("[data-voice-status]");
    if (status) status.textContent = "Kopyalama başarısız oldu.";
  }
}

async function leaveVoiceRoom() {
  if (!voiceClient) return;
  await voiceClient.leave();
  latestVoice = createFallbackVoice();
  renderSocialDashboard();
}

async function ensureVoiceClient() {
  if (voiceClient) return voiceClient;
  const account = latestSocial.account;
  if (!account) throw new Error("account-missing");
  voiceClient = new VoiceChatClient({
    sessionId,
    accountId: account.id,
    accountName: account.name,
    accountNickname: account.nickname,
    onState: (state) => {
      latestVoice = state;
      renderSocialDashboard();
    },
    onStatus: (text) => {
      const status = document.querySelector("[data-voice-status]");
      if (status) status.textContent = text;
    }
  });
  return voiceClient;
}

class VoiceChatClient {
  constructor({ sessionId: clientSessionId, accountId, accountName, accountNickname, onState, onStatus }) {
    this.sessionId = clientSessionId;
    this.accountId = accountId;
    this.accountName = accountName;
    this.accountNickname = accountNickname;
    this.onState = onState;
    this.onStatus = onStatus;
    this.roomId = "";
    this.ws = null;
    this.connected = false;
    this.localStream = null;
    this.peers = new Map();
    this.audioElements = new Map();
    this.participants = [];
  }

  async join(roomId) {
    const cleanRoomId = String(roomId || "").trim();
    if (!cleanRoomId) throw new Error("invalid-room");
    if (!this.localStream) {
      this.localStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      }).catch(() => {
        throw new Error("microphone-denied");
      });
    }
    await this.connect();
    this.roomId = cleanRoomId;
    this.send({
      type: "join",
      sessionId: this.sessionId,
      roomId: this.roomId,
      accountId: this.accountId,
      name: this.accountName,
      nickname: this.accountNickname,
    });
    this.connected = true;
    this.onStatus(`Sesli oda bekleniyor: ${this.roomId}`);
    return true;
  }

  async leave() {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.send({ type: "leave" });
    }
    this.cleanupPeers();
    this.stopLocalStream();
    this.closeSocket();
    this.connected = false;
    this.roomId = "";
    this.onState(createFallbackVoice());
    this.onStatus("Sesli sohbet kapandı.");
  }

  async connect() {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) return;
    await new Promise((resolve, reject) => {
      const protocol = location.protocol === "https:" ? "wss" : "ws";
      const socket = new WebSocket(`${protocol}://${location.host}/voice`);
      this.ws = socket;
      socket.addEventListener("open", () => resolve(), { once: true });
      socket.addEventListener("error", () => reject(new Error("voice-socket-failed")), { once: true });
      socket.addEventListener("message", (event) => this.handleMessage(event.data));
      socket.addEventListener("close", () => {
        this.cleanupPeers();
        this.connected = false;
        if (this.roomId) this.onStatus("Sesli oda bağlantısı kapandı.");
      });
    });
  }

  closeSocket() {
    if (!this.ws) return;
    this.ws.close();
    this.ws = null;
  }

  stopLocalStream() {
    if (!this.localStream) return;
    for (const track of this.localStream.getTracks()) track.stop();
    this.localStream = null;
  }

  cleanupPeers() {
    for (const peer of this.peers.values()) peer.close();
    for (const audio of this.audioElements.values()) audio.remove();
    this.peers.clear();
    this.audioElements.clear();
    this.participants = [];
  }

  handleMessage(raw) {
    let message;
    try {
      message = JSON.parse(raw);
    } catch {
      return;
    }
    if (message.type === "voice-state") {
      this.participants = Array.isArray(message.participants) ? message.participants : [];
      this.onState({ roomId: message.roomId || "", self: this.participantSnapshot(), participants: this.participants });
      this.syncPeers();
      this.onStatus(`Sesli oda: ${message.roomId || "hazır"}`);
      return;
    }
    if (message.type === "voice-signal") {
      void this.handleSignal(message.from, message.signal);
      return;
    }
    if (message.type === "voice-error") {
      this.onStatus("Sesli oda hatası oluştu.");
    }
  }

  participantSnapshot() {
    return {
      id: this.accountId,
      name: this.accountName,
      nickname: this.accountNickname,
      avatarUrl: latestSocial.account?.avatarUrl || "",
    };
  }

  syncPeers() {
    if (!this.connected) return;
    const desiredPeers = this.participants.filter((participant) => participant.id && participant.id !== this.accountId);
    for (const participant of desiredPeers) {
      if (!this.peers.has(participant.id)) {
        this.createPeer(participant.id, this.accountId < participant.id);
      }
    }
    for (const peerId of [...this.peers.keys()]) {
      if (!desiredPeers.some((participant) => participant.id === peerId)) {
        this.removePeer(peerId);
      }
    }
  }

  async handleSignal(from, signal) {
    if (!signal || !from) return;
    const peer = this.peers.get(from) || this.createPeer(from, false);
    if (signal.description) {
      await peer.setRemoteDescription(signal.description);
      if (signal.description.type === "offer") {
        const answer = await peer.createAnswer();
        await peer.setLocalDescription(answer);
        this.sendSignal(from, { description: peer.localDescription });
      }
    }
    if (signal.candidate) {
      try {
        await peer.addIceCandidate(signal.candidate);
      } catch {
        this.onStatus("Ses sinyali reddedildi.");
      }
    }
  }

  createPeer(peerId, shouldOffer) {
    const peer = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });
    if (this.localStream) {
      for (const track of this.localStream.getTracks()) peer.addTrack(track, this.localStream);
    }
    peer.addEventListener("icecandidate", (event) => {
      if (event.candidate) this.sendSignal(peerId, { candidate: event.candidate });
    });
    peer.addEventListener("track", (event) => {
      const audio = this.audioElements.get(peerId) || document.createElement("audio");
      audio.autoplay = true;
      audio.playsInline = true;
      audio.srcObject = event.streams[0];
      audio.volume = 1;
      if (!this.audioElements.has(peerId)) document.body.appendChild(audio);
      this.audioElements.set(peerId, audio);
    });
    peer.addEventListener("connectionstatechange", () => {
      if (["failed", "closed", "disconnected"].includes(peer.connectionState)) {
        this.removePeer(peerId);
      }
    });
    this.peers.set(peerId, peer);
    if (shouldOffer) {
      peer.createOffer()
        .then((offer) => peer.setLocalDescription(offer))
        .then(() => this.sendSignal(peerId, { description: peer.localDescription }))
        .catch(() => this.onStatus("Ses bağlantısı başlatılamadı."));
    }
    return peer;
  }

  removePeer(peerId) {
    const peer = this.peers.get(peerId);
    if (peer) peer.close();
    this.peers.delete(peerId);
    const audio = this.audioElements.get(peerId);
    if (audio) audio.remove();
    this.audioElements.delete(peerId);
  }

  send(payload) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    this.ws.send(JSON.stringify(payload));
  }

  sendSignal(to, signal) {
    this.send({ type: "signal", to, signal });
  }
}

function handleInviteGameChange(event) {
  selectedInviteGameSlug = event.currentTarget.value;
  persistInviteGameSlug(selectedInviteGameSlug);
}

function persistInviteGameSlug(value) {
  localStorage.setItem("hakorocks-invite-game", value);
}

async function requestNotificationPermission() {
  if (typeof Notification === "undefined" || !Notification?.requestPermission) {
    const status = document.querySelector("[data-account-status]");
    if (status) status.textContent = "Bu tarayıcı bildirimleri desteklemiyor.";
    return;
  }
  try {
    notificationPermission = await Notification.requestPermission();
  } catch {
    notificationPermission = "default";
  }
  const status = document.querySelector("[data-account-status]");
  if (status) {
    status.textContent = notificationPermission === "granted"
      ? "Bildirimler açık: yeni oyun, günün oyunu, duyuru ve sezon."
      : "Bildirim izni verilmedi.";
  }
  if (notificationPermission === "granted") {
    notifyStudio(
      "Hakorocks Studio",
      "Bildirimler açık. Yeni oyun, günün oyunu ve duyuruları buradan söyleriz.",
      "welcome"
    );
    maybeNotifyStudioNews({ greetDaily: true });
  }
}

function notifyStudio(title, body, tag) {
  if (typeof Notification === "undefined" || notificationPermission !== "granted") return;
  try {
    new Notification(title, {
      body,
      tag: tag ? `hakorocks-${tag}` : undefined,
    });
  } catch (error) {
    console.warn("Bildirim atlandı:", error);
  }
}

function readSeenSet(key) {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "[]");
    return new Set(Array.isArray(raw) ? raw : []);
  } catch {
    return new Set();
  }
}

function writeSeenSet(key, set) {
  try {
    localStorage.setItem(key, JSON.stringify([...set]));
  } catch {}
}

function maybeNotifyStudioNews({ greetDaily = false } = {}) {
  if (typeof Notification === "undefined" || notificationPermission !== "granted") return;

  const seenGames = readSeenSet("hakorocks-seen-games");
  if (seenGames.size === 0) {
    writeSeenSet("hakorocks-seen-games", new Set(games.map((game) => game.slug)));
  } else {
    for (const game of games) {
      if (seenGames.has(game.slug)) continue;
      notifyStudio("Yeni oyun", `${game.title} yayında. ${game.description}`, `game-${game.slug}`);
      seenGames.add(game.slug);
    }
    writeSeenSet("hakorocks-seen-games", seenGames);
  }

  const seenNotes = readSeenSet("hakorocks-seen-announcements");
  const noteIds = (latestAnnouncements || []).map((item) => item.id || `${item.createdAt || ""}:${item.title || ""}`);
  if (seenNotes.size === 0) {
    writeSeenSet("hakorocks-seen-announcements", new Set(noteIds));
  } else {
    for (const item of latestAnnouncements || []) {
      const id = item.id || `${item.createdAt || ""}:${item.title || ""}`;
      if (!id || seenNotes.has(id)) continue;
      notifyStudio("Yeni duyuru", `${item.title || "Duyuru"}: ${item.message || ""}`.slice(0, 140), `note-${id}`);
      seenNotes.add(id);
    }
    writeSeenSet("hakorocks-seen-announcements", seenNotes);
  }

  const today = dailyBadgeKey();
  const dailySeen = localStorage.getItem("hakorocks-daily-notify") || "";
  if (greetDaily || dailySeen !== today) {
    const daily = getDailyGame();
    if (daily && dailySeen !== today) {
      notifyStudio("Günün oyunu", `Bugün ${daily.title}. ${daily.description}`, `daily-${today}`);
      try {
        localStorage.setItem("hakorocks-daily-notify", today);
      } catch {}
    }
  }
}

function handleAccountActions(event) {
  const button = event.target.closest?.("[data-friend-response]");
  if (!button) return;
  void respondFriendRequest(button.dataset.requestId, button.dataset.friendResponse);
}

async function respondFriendRequest(requestId, action) {
  try {
    const response = await fetch("/api/friends/respond", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, requestId, action }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "request-response-failed");
    latestSocial = data;
    renderSocialDashboard();
  } catch {
    const status = document.querySelector("[data-account-status]");
    if (status) status.textContent = "İstek güncellenemedi.";
  }
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  localStorage.setItem("hakorocks-sound", soundEnabled ? "on" : "off");
  updateSoundButton();
  playUiSound("toggle");
}

function updateSoundButton() {
  const button = document.querySelector("[data-sound-toggle]");
  if (!button) return;
  button.textContent = `Ses: ${soundEnabled ? "Açık" : "Kapalı"}`;
  button.setAttribute("aria-pressed", soundEnabled ? "true" : "false");
}

function playUiSound(type = "click") {
  if (!soundEnabled) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  audioContext ??= new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(type === "toggle" ? 520 : 340, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(type === "toggle" ? 680 : 430, audioContext.currentTime + 0.08);
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.05, audioContext.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.11);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.12);
}

function playTone(frequency = 340, duration = 0.12) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  audioContext ??= new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "square";
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.045, audioContext.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration + 0.02);
}

function bindTrailer() {
  const stage = document.querySelector("[data-trailer-stage]");
  document.querySelector("[data-trailer-play]")?.addEventListener("click", () => {
    updateBadgeState((state) => {
      state.trailerPlayed = true;
    });
    awardLeaguePoints("trailer", leaguePointValues.trailer, { action: "trailer" });
    stage.classList.remove("is-playing");
    void stage.offsetWidth;
    stage.classList.add("is-playing");
    playSpaceSound();
  });
}

function playSpaceSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(72, context.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(36, context.currentTime + 1.8);
  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.18);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 2.4);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 2.5);
}

async function refreshLiveData() {
  const payload = {
    sessionId,
    device: deviceType(),
    path: location.pathname,
  };

  try {
    await fetch("/api/heartbeat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const [statsResponse, photosResponse, ratingsResponse, guestbookResponse, feedbackResponse, announcementsResponse, commentsResponse, votesResponse, healthResponse, accountResponse, voiceResponse, clickGameResponse, seasonResponse] = await Promise.all([
      fetch("/api/stats"),
      fetch("/api/photos"),
      fetch("/api/ratings"),
      fetch("/api/guestbook"),
      fetch("/api/feedback"),
      fetch("/api/announcements"),
      fetch("/api/comments"),
      fetch("/api/votes"),
      fetch("/api/health"),
      fetch(`/api/account?sessionId=${encodeURIComponent(sessionId)}`),
      fetch(`/api/voice?sessionId=${encodeURIComponent(sessionId)}`),
      fetch(`/api/click-game?sessionId=${encodeURIComponent(sessionId)}`),
      fetch("/api/seasons/leaderboard"),
    ]);
    latestStats = await statsResponse.json();
    latestPhotos = await photosResponse.json();
    latestRatings = await ratingsResponse.json();
    latestGuestbook = await guestbookResponse.json();
    latestFeedback = await feedbackResponse.json();
    latestAnnouncements = await announcementsResponse.json();
    latestComments = await commentsResponse.json();
    latestVotes = await votesResponse.json();
    latestHealth = await healthResponse.json();
    latestSocial = await accountResponse.json();
    latestVoice = await voiceResponse.json();
    latestClickGame = await clickGameResponse.json();
    latestSeason = await seasonResponse.json();
    if (latestVoice.roomId) {
      selectedVoiceRoomId = latestVoice.roomId;
      localStorage.setItem("hakorocks-voice-room", selectedVoiceRoomId);
    }
  } catch {
    latestStats = createFallbackStats();
    latestComments = createFallbackComments();
    latestVotes = createFallbackVotes();
    latestHealth = createFallbackHealth();
    latestSocial = createFallbackSocial();
    latestVoice = createFallbackVoice();
    latestClickGame = createFallbackClickGame();
    latestSeason = createFallbackSeason();
  }

  renderLiveData();
  renderAnnouncementFeed();
  renderFeedbackFeed();
  renderCommunityPanel();
  renderStudioPanel();
  renderSocialDashboard();
  maybeNotifySocialChanges();
  maybeNotifySeasonChange();
  maybeNotifyStudioNews();
  refreshPublicState();
  refreshBanStatus();
  const gameModal = document.querySelector("[data-game-modal]");
  const modalContent = document.querySelector("[data-modal-content]");
  if (gameModal && modalContent && !gameModal.hidden) {
    modalContent.innerHTML = renderModal(selectedGame);
    bindDynamicForms();
  }
}

function renderLiveData() {
  const siteOpen = document.querySelector("[data-site-open]");
  const playingNow = document.querySelector("[data-playing-now]");
  const mobileNow = document.querySelector("[data-mobile-now]");
  const marketValue = document.querySelector("[data-market-value]");
  const marketChart = document.querySelector("[data-market-chart]");
  if (siteOpen) siteOpen.textContent = latestStats.siteOpen ?? 1;
  if (playingNow) playingNow.textContent = latestStats.playing ?? 0;
  if (mobileNow) mobileNow.textContent = (latestStats.devices?.mobile ?? 0) + (latestStats.devices?.tablet ?? 0);
  if (marketValue) marketValue.textContent = Math.round(latestStats.marketValue ?? 0);
  if (marketChart) marketChart.innerHTML = renderSparkline(latestStats.marketHistory ?? createHistory(100));

  renderPhotoGrid();
  renderWeeklyPhotoPanel();
  renderGuestbookList();
  renderBadgeGrid();
  renderTournamentPanel();
  renderSpotlightPanel();
  renderEnrichedStatsPanel();
  renderLauncherPanel();
  renderStudioPulsePanel();
  renderYarisSeasonPanel();
  if (!clickGameState.running) renderClickGamePanel();
}

const header = document.querySelector("[data-header]");
window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
});

try {
  bindGameCards();
  bindTrailer();
  bindAuthGate();
  refreshAuthGate();
  // Site her zaman görünsün (kapı şu an kapalı / arka planda)
  closeAuthGateAndEnterSite();
  if (AUTH_GATE_ENABLED && !(authGatePassed || readStoredAuthToken())) {
    openAuthGate("home");
  }
  updateSoundButton();
  renderBadgeGrid();
  renderTournamentPanel();
  renderFeedbackFeed();
  renderAnnouncementFeed();
  renderCommunityPanel();
  renderStudioPanel();
  renderSocialDashboard();
  renderStudioPulsePanel();
  renderClickGamePanel();
  void ensureAuthGateOnBoot();
  void refreshLiveData();
  void initAdminRoom();
  initHeroStars();
  void fillHomeNews();
  // /haberler/ sayfasındaki "Oyuna git" buraya ?oyun=<oyun> ile gelir.
  const linkedGame = new URLSearchParams(location.search).get("oyun");
  if (linkedGame && gameMap.has(linkedGame)) setTimeout(() => openGameModal(linkedGame), 400);
  setInterval(() => { void refreshLiveData(); }, 10000);
  startPerformanceMonitor();
  startRevealAnimations();
  setInterval(() => { void refreshPerformancePing(); }, 15000);
  document.documentElement.dataset.theme = selectedTheme || "dark";
  markSiteReady();
} catch (error) {
  console.error("Site boot hatası:", error);
  paintEmergencyScreen(`Site açılırken hata: ${error?.message || "bilinmeyen"}`);
}

function initHeroStars() {
  try {
    const canvas = document.querySelector(".hero-stars");
    const hero = document.querySelector(".hero");
    if (!canvas || !hero || typeof canvas.getContext !== "function") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    const STAR_COUNT = 90;
    let stars = [];
    let width = 1;
    let height = 1;
    let heroVisible = true;

    function resize() {
      const rect = hero.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor(rect.width) || 1);
      height = Math.max(1, Math.floor(rect.height) || 1);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      stars = Array.from({ length: STAR_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.4 + Math.random() * 1.3,
        speed: 3 + Math.random() * 9,
        phase: Math.random() * Math.PI * 2,
        hue: Math.random() < 0.75 ? "205, 235, 255" : "196, 160, 255",
      }));
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time / 900 + star.phase));
        ctx.fillStyle = `rgba(${star.hue}, ${twinkle})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    resize();
    draw(0);
    window.addEventListener("resize", () => {
      try {
        resize();
        if (reducedMotion) draw(0);
      } catch {}
    });
    if (reducedMotion) return;

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
      }).observe(hero);
    }
    let last = performance.now();
    function frame(now) {
      requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!heroVisible) return;
      for (const star of stars) {
        star.x -= star.speed * dt;
        if (star.x < -2) {
          star.x = width + 2;
          star.y = Math.random() * height;
        }
      }
      draw(now);
    }
    requestAnimationFrame(frame);
  } catch (error) {
    console.warn("hero-stars canvas atlandı:", error);
  }
}

// Yeni sezon başlayınca bir kere gösterilen banner (localStorage'da son görülen sezon tutulur)
function maybeNotifySeasonChange() {
  // Sezon Tablosu siteden kalktı (2026-12-06); sezon banner'ı ve bildirimi de gösterilmez.
  return;
  if (!latestSeason?.season) return;
  let seen = 0;
  try {
    seen = Number(localStorage.getItem("hakorocks-season-seen") || 0);
  } catch {}
  if (latestSeason.season <= seen) return;
  try {
    const seasonNotified = Number(localStorage.getItem("hakorocks-season-notify") || 0);
    if (seasonNotified < latestSeason.season) {
      notifyStudio(
        "Yeni sezon",
        latestSeason.objective?.name || `Sezon ${latestSeason.season} başladı.`,
        `season-${latestSeason.season}`
      );
      localStorage.setItem("hakorocks-season-notify", String(latestSeason.season));
    }
  } catch {}
  if (document.querySelector("[data-season-toast]")) return;
  const objective = latestSeason.objective;
  const toast = document.createElement("div");
  toast.className = "season-toast";
  toast.setAttribute("data-season-toast", "1");
  toast.innerHTML = `
    <strong>🎉 Yeni Sezon Başladı: ${escapeHtml(objective?.name || `Sezon ${latestSeason.season}`)}!</strong>
    <span>${escapeHtml(objective?.desc || "")}</span>
    <button type="button" data-season-toast-close>Tamam</button>
  `;
  toast.querySelector("[data-season-toast-close]").addEventListener("click", () => {
    try {
      localStorage.setItem("hakorocks-season-seen", String(latestSeason.season));
    } catch {}
    toast.remove();
  });
  document.body.appendChild(toast);
}

function maybeNotifySocialChanges() {  if (typeof Notification === "undefined" || notificationPermission !== "granted" || !latestSocial.account) return;
  try {
    const seenRequests = new Set(JSON.parse(localStorage.getItem("hakorocks-seen-requests") || "[]"));
    const seenInvites = new Set(JSON.parse(localStorage.getItem("hakorocks-seen-invites") || "[]"));
    const unseenRequests = (latestSocial.incomingRequests || []).filter((request) => !seenRequests.has(request.id));
    const unseenInvites = (latestSocial.invites || []).filter((invite) => !seenInvites.has(invite.id));

    for (const request of unseenRequests) {
      new Notification("Yeni arkadaş isteği", {
        body: `${request.from?.nickname || "Birisi"} sana arkadaşlık isteği gönderdi.`,
      });
      seenRequests.add(request.id);
    }

    for (const invite of unseenInvites) {
      new Notification("Yeni oyun daveti", {
        body: `${invite.from?.nickname || "Birisi"} seni ${invite.gameSlug} için davet etti.`,
      });
      seenInvites.add(invite.id);
    }

    localStorage.setItem("hakorocks-seen-requests", JSON.stringify([...seenRequests]));
    localStorage.setItem("hakorocks-seen-invites", JSON.stringify([...seenInvites]));
  } catch (error) {
    console.warn("Bildirim atlandı:", error);
  }
}

function startPerformanceMonitor() {
  let frames = 0;
  let last = performance.now();
  const tick = (now) => {
    frames += 1;
    if (now - last >= 1000) {
      performanceState.fps = frames;
      frames = 0;
      last = now;
      const memory = performance.memory;
      if (memory?.usedJSHeapSize) {
        performanceState.memory = `${Math.round(memory.usedJSHeapSize / 1024 / 1024)} MB`;
      }
      const fpsNode = document.querySelector("[data-dev-fps]");
      const memoryNode = document.querySelector("[data-dev-memory]");
      if (fpsNode) fpsNode.textContent = String(performanceState.fps);
      if (memoryNode) memoryNode.textContent = performanceState.memory;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

async function refreshPerformancePing() {
  const start = performance.now();
  try {
    const response = await fetch("/api/health");
    latestHealth = await response.json();
    performanceState.ping = Math.round(performance.now() - start);
  } catch {
    performanceState.ping = 0;
  }
  const pingNode = document.querySelector("[data-dev-ping]");
  if (pingNode) pingNode.textContent = `${performanceState.ping} ms`;
  renderStudioPanel();
}

function startRevealAnimations() {
  // Geçici kapalı: opacity:0 + IntersectionObserver boş/beyaz ekran yapıyordu.
  // İçerik her zaman görünür kalsın.
  try {
    document.documentElement.classList.remove("motion-ready");
    document.querySelectorAll(".reveal-item").forEach((el) => {
      el.classList.add("is-visible");
      el.style.opacity = "1";
      el.style.transform = "none";
    });
  } catch {}
}

// ---- Yönetici Odası ----

async function initAdminRoom() {
  bindAdminRoom();
  await refreshPublicState();
  if (adminToken) {
    const valid = await loadAdminState();
    if (!valid) clearAdminToken();
  }
  applyAdminOverlays();
  renderGameGrid();
  refreshReportUsers();
  renderWarningBanner();
}

function clearAdminToken() {
  adminToken = "";
  adminPanelState = null;
  localStorage.removeItem("hakorocksAdminToken");
}

async function refreshPublicState() {
  try {
    const response = await fetch("/api/public-state");
    const next = await response.json();
    if (JSON.stringify(next) !== JSON.stringify(publicState)) {
      publicState = next;
      applyAdminOverlays();
      renderGameGrid();
      const panel = document.querySelector("[data-admin-panel]");
      if (panel && !panel.hidden) renderAdminPanelContent();
    }
  } catch {}
}

async function refreshBanStatus() {
  const nickname = latestSocial.account?.nickname || "";
  try {
    const response = await fetch(`/api/user-status?sessionId=${encodeURIComponent(sessionId)}&nickname=${encodeURIComponent(nickname)}`);
    const next = await response.json();
    if (JSON.stringify(next) !== JSON.stringify(banInfo)) {
      banInfo = next;
      appealStatus = "";
      renderBanScreen();
    }
    renderWarningBanner();
  } catch {}
}

function renderWarningBanner() {
  const banner = document.querySelector("[data-warning-banner]");
  if (!banner) return;
  const note = banInfo?.warning?.note || "";
  if (!note || note === dismissedWarningNote || banInfo?.banned) {
    banner.hidden = true;
    return;
  }
  banner.hidden = false;
  banner.innerHTML = `
    <div class="warning-card">
      <strong>⚠️ UYARI</strong>
      <p>${escapeHtml(note)}</p>
      <button class="button secondary" type="button" data-warning-ok>Tamam, anladım</button>
    </div>
  `;
}

function applyAdminOverlays() {
  const maintenanceScreen = document.querySelector("[data-maintenance-screen]");
  if (maintenanceScreen) {
    maintenanceScreen.hidden = !(publicState.maintenance && !adminToken);
  }
  renderBanScreen();
}

function renderBanScreen() {
  const screen = document.querySelector("[data-ban-screen]");
  if (!screen) return;
  const blockedByMaintenance = Boolean(publicState.maintenance) && !adminToken;
  if (!banInfo?.banned || blockedByMaintenance) {
    screen.hidden = true;
    return;
  }
  const nickname = latestSocial.account?.nickname || "Oyuncu";
  screen.hidden = false;
  screen.innerHTML = `
    <div class="admin-blocker-card">
      <h2>${escapeHtml(nickname)}, siz Hakorocks Studio'dan banlandınız — hesabınız banlandı</h2>
      ${banInfo.reason ? `<p class="ban-reason">Sebep: ${escapeHtml(banInfo.reason)}</p>` : ""}
      <div class="admin-blocker-actions">
        ${banInfo.permanent ? "" : `<button class="button secondary" type="button" data-ban-ok>Tamam</button>`}
        <button class="button primary" type="button" data-ban-appeal-toggle>İtiraz Et</button>
      </div>
      <form class="ban-appeal-form" data-ban-appeal-form hidden>
        <label>
          İtiraz mesajın
          <textarea name="message" maxlength="500" required placeholder="Neden banının kalkmasını istiyorsun?"></textarea>
        </label>
        <button class="button primary" type="submit">İtirazı Gönder</button>
      </form>
      <p class="form-status" data-ban-appeal-status aria-live="polite">${appealStatus}</p>
    </div>
  `;
}

function openAdminEntry() {
  if (!adminToken) {
    openAdminLogin();
    return;
  }
  loadAdminState().then((valid) => {
    if (valid) {
      openAdminPanel();
    } else {
      clearAdminToken();
      openAdminLogin();
    }
  });
}

function openAdminLogin() {
  const modal = document.querySelector("[data-admin-login]");
  if (!modal) return;
  authId = "";
  authStage = 0;
  authBackupAvailable = false;
  authViaBackup = false;
  authChallengeQuestion = "";
  recaptchaToken = "";
  modal.hidden = false;
  document.body.classList.add("modal-open");
  renderAdminAuth();
  startAdminAuth();
}

async function startAdminAuth() {
  try {
    const response = await fetch("/api/admin/auth/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    });
    const data = await response.json();
    authId = data.authId || "";
    authRecaptchaSiteKey = data.recaptchaSiteKey || "";
  } catch {
    setAuthStatus("stage1", "Bağlanılamadı, tekrar deneyin");
  }
}

function setAuthStatus(stageKey, message) {
  const status = document.querySelector(`[data-auth-status="${stageKey}"]`);
  if (status) status.textContent = message;
}

function startAuthLockCountdown(stageKey, seconds) {
  const button = document.querySelector(`[data-auth-form="${stageKey}"] button[type=submit]`);
  if (button) button.disabled = true;
  let remaining = Math.max(1, seconds);
  clearInterval(authLockTimers[stageKey]);
  const tick = () => {
    setAuthStatus(stageKey, `⏳ Güvenlik nedeniyle 100 saniye boyunca yeni giriş denemesi yapılamaz. (${remaining} sn)`);
    remaining -= 1;
    if (remaining < 0) {
      clearInterval(authLockTimers[stageKey]);
      if (button) button.disabled = false;
      setAuthStatus(stageKey, "");
    }
  };
  authLockTimers[stageKey] = setInterval(tick, 1000);
  tick();
}

function renderAdminAuth() {
  const container = document.querySelector("[data-admin-auth]");
  if (!container) return;
  container.innerHTML = `
    <h2 id="admin-login-title">🛡️ YÖNETİCİ ODASI GÜVENLİK DUVARI</h2>
    <ol class="auth-stages">
      <li class="auth-stage ${authStage === 0 ? "active" : "done"}">
        <h3>1. Aşama — Yönetici Şifresi</h3>
        ${authStage >= 1 ? `<p class="auth-ok">✅ Yönetici şifresi doğrulandı.</p>` : `
          <form data-auth-form="stage1" data-auth-stage1-form>
            <input type="password" name="password" maxlength="500" placeholder="Yönetici şifresi" autocomplete="off" required />
            <button class="button primary" type="submit">Doğrula</button>
          </form>
          <p class="form-status" data-auth-status="stage1" aria-live="polite"></p>`}
      </li>
      ${authStage >= 1 ? `
      <li class="auth-stage ${authStage === 1 ? "active" : "done"}">
        <h3>2. Aşama — GitHub Doğrulaması</h3>
        ${authStage >= 2 ? `<p class="auth-ok">✅ ${authViaBackup ? "Yedek doğrulama başarılı." : "GitHub doğrulaması başarılı."}</p>` : `
          <form data-auth-form="stage2" data-auth-stage2-form>
            <input name="username" maxlength="80" placeholder="GitHub kullanıcı adı" autocomplete="off" required />
            <button class="button primary" type="submit">GitHub ile Doğrula</button>
          </form>
          <p class="form-status" data-auth-status="stage2" aria-live="polite"></p>
          ${authBackupAvailable ? `
            <div class="auth-backup">
              <h4>2.1 Aşama — Yedek Yönetici Doğrulaması</h4>
              <form data-auth-form="backup" data-auth-backup-form>
                <input type="password" name="password" maxlength="500" placeholder="Yedek şifre" autocomplete="off" required />
                <button class="button primary" type="submit">Yedek Doğrulama</button>
              </form>
              <p class="form-status" data-auth-status="backup" aria-live="polite"></p>
            </div>` : ""}`}
      </li>` : ""}
      ${authStage >= 2 ? `
      <li class="auth-stage active">
        <h3>3. Aşama — Ben Robot Değilim</h3>
        <form data-auth-form="stage3" data-auth-stage3-form>
          ${authRecaptchaSiteKey ? `<div data-recaptcha></div>` : `
            <div class="fake-recaptcha" data-fake-recaptcha>
              <label class="fr-check">
                <input type="checkbox" name="notrobot" required />
                <span class="fr-box" aria-hidden="true"></span>
                <span class="fr-label">Ben robot değilim</span>
              </label>
              <div class="fr-badge" aria-hidden="true">
                <span class="fr-logo">reCAPTCHA</span>
                <span class="fr-links">Gizlilik - Şartlar</span>
              </div>
            </div>
            <label class="fr-question">
              ${escapeHtml(authChallengeQuestion || "Soru yükleniyor...")}
              <input name="answer" inputmode="numeric" maxlength="10" placeholder="Cevap" autocomplete="off" required />
            </label>`}
          <button class="button primary" type="submit">Doğrulamayı Bitir</button>
        </form>
        <p class="form-status" data-auth-status="stage3" aria-live="polite"></p>
      </li>` : ""}
    </ol>
  `;
  if (authStage >= 2 && authRecaptchaSiteKey) renderRecaptchaWidget();
}

function renderRecaptchaWidget() {
  const container = document.querySelector("[data-recaptcha]");
  if (!container || container.dataset.rendered === "1") return;
  const render = () => {
    if (!window.grecaptcha?.render || container.dataset.rendered === "1") return;
    container.dataset.rendered = "1";
    window.grecaptcha.render(container, {
      sitekey: authRecaptchaSiteKey,
      callback: (token) => { recaptchaToken = token; },
    });
  };
  if (window.grecaptcha?.render) {
    render();
    return;
  }
  if (!document.querySelector("script[data-recaptcha-api]")) {
    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js";
    script.async = true;
    script.defer = true;
    script.dataset.recaptchaApi = "1";
    script.onload = render;
    document.head.appendChild(script);
  }
}

async function loadAuthChallenge() {
  try {
    const response = await fetch(`/api/admin/auth/stage3-challenge?authId=${encodeURIComponent(authId)}`);
    const data = await response.json();
    authChallengeQuestion = data.question || "";
  } catch {
    authChallengeQuestion = "";
  }
}

async function submitAuthStage1(event) {
  event.preventDefault();
  const form = event.target;
  const password = new FormData(form).get("password");
  setAuthStatus("stage1", "Kontrol ediliyor...");
  try {
    const response = await fetch("/api/admin/auth/stage1", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ authId, password }),
    });
    const data = await response.json().catch(() => ({}));
    if (response.ok) {
      authStage = 1;
      renderAdminAuth();
      return;
    }
    if (response.status === 429) {
      startAuthLockCountdown("stage1", data.retryAfterSeconds || 100);
      return;
    }
    if (data.error === "invalid-auth") {
      renderAdminAuth();
      startAdminAuth();
      setAuthStatus("stage1", "Oturum zaman aşımına uğradı, yeniden başlatıldı.");
      return;
    }
    setAuthStatus("stage1", data.message || "❌ Şifre hatalı.");
  } catch {
    setAuthStatus("stage1", "Bağlanılamadı, tekrar deneyin");
  }
}

async function submitAuthStage2(event) {
  event.preventDefault();
  const form = event.target;
  const username = new FormData(form).get("username");
  setAuthStatus("stage2", "GitHub kontrol ediliyor...");
  try {
    const response = await fetch("/api/admin/auth/stage2", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ authId, username }),
    });
    const data = await response.json().catch(() => ({}));
    if (response.ok) {
      authStage = 2;
      authViaBackup = false;
      await loadAuthChallenge();
      renderAdminAuth();
      return;
    }
    if (data.error === "invalid-auth") {
      authStage = 0;
      renderAdminAuth();
      startAdminAuth();
      return;
    }
    if (response.status === 503 && data.backupAvailable && !authBackupAvailable) {
      authBackupAvailable = true;
      renderAdminAuth();
    }
    setAuthStatus("stage2", data.message || "❌ GitHub'a bağlanılamadı.");
  } catch {
    setAuthStatus("stage2", "Bağlanılamadı, tekrar deneyin");
  }
}

async function submitAuthBackup(event) {
  event.preventDefault();
  const form = event.target;
  const password = new FormData(form).get("password");
  setAuthStatus("backup", "Kontrol ediliyor...");
  try {
    const response = await fetch("/api/admin/auth/stage2-backup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ authId, password }),
    });
    const data = await response.json().catch(() => ({}));
    if (response.ok) {
      authStage = 2;
      authViaBackup = true;
      await loadAuthChallenge();
      renderAdminAuth();
      return;
    }
    if (response.status === 429) {
      startAuthLockCountdown("backup", data.retryAfterSeconds || 100);
      return;
    }
    setAuthStatus("backup", data.message || "❌ Yedek doğrulama başarısız.");
  } catch {
    setAuthStatus("backup", "Bağlanılamadı, tekrar deneyin");
  }
}

async function submitAuthStage3(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  if (formData.get("notrobot") !== "on") {
    setAuthStatus("stage3", "Önce 'Ben robot değilim' kutusunu işaretle.");
    return;
  }
  setAuthStatus("stage3", "Kontrol ediliyor...");
  const payload = authRecaptchaSiteKey
    ? { authId, recaptchaToken }
    : { authId, answer: formData.get("answer") };
  try {
    const response = await fetch("/api/admin/auth/stage3", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));
    if (response.ok && data.token) {
      finishAdminAuth(data.token);
      return;
    }
    setAuthStatus("stage3", data.message || "❌ Robot doğrulaması başarısız.");
    if (!authRecaptchaSiteKey) {
      await loadAuthChallenge();
      renderAdminAuth();
      setAuthStatus("stage3", data.message || "❌ Robot doğrulaması başarısız.");
    }
  } catch {
    setAuthStatus("stage3", "Bağlanılamadı, tekrar deneyin");
  }
}

function finishAdminAuth(token) {
  adminToken = token;
  localStorage.setItem("hakorocksAdminToken", adminToken);
  closeAdminLogin();
  playAdminAnimation(async () => {
    await loadAdminState();
    applyAdminOverlays();
    openAdminPanel();
  });
}

function playAdminAnimation(onDone) {
  const overlay = document.querySelector("[data-admin-animation]");
  if (!overlay) {
    onDone();
    return;
  }
  const scene = overlay.querySelector("[data-anim-scene]");
  const key = overlay.querySelector("[data-anim-key]");
  const lock = overlay.querySelector("[data-anim-lock]");
  const text = overlay.querySelector("[data-anim-text]");
  const timers = [];
  const finish = () => {
    timers.forEach(clearTimeout);
    overlay.hidden = true;
    onDone();
  };
  scene.classList.remove("open");
  key.classList.remove("fly", "insert");
  lock.textContent = "🔒";
  text.hidden = true;
  overlay.hidden = false;
  overlay.querySelector("[data-anim-skip]").onclick = finish;
  requestAnimationFrame(() => requestAnimationFrame(() => key.classList.add("fly")));
  timers.push(setTimeout(() => key.classList.add("insert"), 1250));
  timers.push(setTimeout(() => { lock.textContent = "🔓"; }, 1850));
  timers.push(setTimeout(() => scene.classList.add("open"), 2350));
  timers.push(setTimeout(() => { text.hidden = false; }, 3150));
  timers.push(setTimeout(finish, 4300));
}

function closeAdminLogin() {
  const modal = document.querySelector("[data-admin-login]");
  if (modal) modal.hidden = true;
  document.body.classList.remove("modal-open");
}

function openAdminPanel() {
  const loginModal = document.querySelector("[data-admin-login]");
  if (loginModal) loginModal.hidden = true;
  const modal = document.querySelector("[data-admin-panel]");
  if (!modal) return;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  renderAdminPanelContent();
  refreshAccountLists();
}

function closeAdminPanel() {
  const modal = document.querySelector("[data-admin-panel]");
  if (modal) modal.hidden = true;
  document.body.classList.remove("modal-open");
}

async function loadAdminState() {
  if (!adminToken) return false;
  try {
    const response = await fetch("/api/admin/state", {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (!response.ok) return false;
    adminPanelState = await response.json();
    return true;
  } catch {
    return false;
  }
}

async function adminPost(path, payload = {}) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ ...payload, token: adminToken }),
  });
  if (response.status === 401) {
    clearAdminToken();
    closeAdminPanel();
    openAdminLogin();
    throw new Error("no-admin-token");
  }
  return response.json().catch(() => ({}));
}

async function refreshAdminViews() {
  await loadAdminState();
  renderAdminPanelContent();
  await refreshPublicState();
  refreshAccountLists();
}

function renderAccountRows(list, mode) {
  if (!list.length) return `<li class="admin-empty">Hesap bulunamadı.</li>`;
  return list.map((account) => {
    const nickname = escapeHtml(account.nickname);
    const isSuper = account.nickname.toLocaleLowerCase("tr-TR") === "hakanumutbey";
    let action = "";
    let badges = "";
    if (mode === "admin") {
      if (account.isAdmin) badges += `<em class="admin-tag">Admin</em>`;
      action = isSuper
        ? `<em class="admin-tag">Süper Admin</em>`
        : account.isAdmin
          ? `<button class="button secondary" type="button" data-admin-revoke="${nickname}">Yetkiyi Al</button>`
          : `<button class="button primary" type="button" data-admin-grant="${nickname}">Adminlik Ver</button>`;
    } else {
      if (account.banned) badges += `<em class="admin-tag danger">Banlı</em>`;
      action = account.banned
        ? `<button class="button secondary" type="button" data-ban-unban="${nickname}">Banı Kaldır</button>`
        : `<button class="button primary" type="button" data-ban-select="${nickname}">Banla</button>`;
    }
    return `
      <li class="admin-row">
        <span>${escapeHtml(account.name)} @${nickname}${adminBadge(account.nickname)} ${badges}</span>
        <span class="admin-row-actions">${action}</span>
      </li>
    `;
  }).join("");
}

async function refreshAccountLists() {
  if (!adminToken) return;
  const headers = { Authorization: `Bearer ${adminToken}` };
  const load = (query) => fetch(`/api/admin/accounts?query=${encodeURIComponent(query)}`, { headers })
    .then((response) => (response.ok ? response.json() : []))
    .catch(() => []);
  const [admins, bans] = await Promise.all([load(adminAccountsQuery), load(banAccountsQuery)]);
  adminAccounts = admins;
  banAccounts = bans;
  const adminUl = document.querySelector("[data-admin-account-list]");
  if (adminUl) adminUl.innerHTML = renderAccountRows(adminAccounts, "admin");
  const banUl = document.querySelector("[data-ban-account-list]");
  if (banUl) banUl.innerHTML = renderAccountRows(banAccounts, "ban");
}

async function grantAdmin(nickname) {
  try {
    await adminPost("/api/admin/grant", { nickname });
    await refreshAdminViews();
  } catch {}
}

async function revokeAdmin(nickname) {
  try {
    await adminPost("/api/admin/revoke", { nickname });
    await refreshAdminViews();
  } catch {}
}

function selectBanAccount(nickname) {
  selectedBanNickname = nickname;
  const label = document.querySelector("[data-ban-selected]");
  if (label) label.textContent = `Seçili hesap: @${nickname}`;
}

async function unbanByNickname(nickname) {
  const ban = adminPanelState?.bans?.find(
    (item) => item.nickname.toLocaleLowerCase("tr-TR") === nickname.toLocaleLowerCase("tr-TR"),
  );
  if (ban) await unbanAccount(ban.id);
}

// ---- Kullanıcı şikayeti (herkese açık bölüm) ----

async function refreshReportUsers() {
  const list = document.querySelector("[data-report-results]");
  if (!list) return;
  try {
    const response = await fetch(`/api/users?sessionId=${encodeURIComponent(sessionId)}&query=${encodeURIComponent(reportQuery)}`);
    reportResults = response.ok ? await response.json() : [];
  } catch {
    reportResults = [];
  }
  list.innerHTML = reportResults.length ? reportResults.map((person) => `
    <li class="admin-row">
      <span>${escapeHtml(person.name)} @${escapeHtml(person.nickname)}${adminBadge(person.nickname)}</span>
      <span class="admin-row-actions">
        <button class="button secondary" type="button" data-report-select="${escapeHtml(person.nickname)}">Seç</button>
      </span>
    </li>
  `).join("") : `<li class="admin-empty">Kullanıcı bulunamadı.</li>`;
}

function selectReportTarget(nickname) {
  reportTarget = nickname;
  const label = document.querySelector("[data-report-selected]");
  if (label) label.textContent = `Şikayet edilen: @${nickname}`;
}

async function submitReport(event) {
  event.preventDefault();
  const form = event.target;
  const status = form.querySelector("[data-report-status]");
  const data = new FormData(form);
  if (!reportTarget) {
    if (status) status.textContent = "Önce listeden bir kullanıcı seç.";
    return;
  }
  const reporterName = data.get("reporterName") || latestSocial.account?.nickname || "Anonim";
  try {
    const response = await fetch("/api/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetNickname: reportTarget, reporterName, note: data.get("note") }),
    });
    const result = await response.json().catch(() => ({}));
    if (response.ok) {
      if (status) status.textContent = result.message || "Şikayetin alındı, teşekkürler";
      form.reset();
      reportTarget = "";
      const label = document.querySelector("[data-report-selected]");
      if (label) label.textContent = "Şikayet etmek için listeden bir kullanıcı seç.";
    } else if (response.status === 409) {
      if (status) status.textContent = "Bu kullanıcıyı zaten şikayet ettin, yönetici inceliyor.";
    } else {
      if (status) status.textContent = "Şikayet gönderilemedi, tekrar deneyin.";
    }
  } catch {
    if (status) status.textContent = "Şikayet gönderilemedi, tekrar deneyin.";
  }
}

// ---- Panel: şikayet kararları + işlem kayıtları ----

function renderPanelReportRows(reports) {
  const pending = (reports || []).filter((report) => report.status === "pending");
  const query = panelReportQuery.toLocaleLowerCase("tr-TR");
  const filtered = query
    ? pending.filter((report) => report.targetNickname.toLocaleLowerCase("tr-TR").includes(query)
      || report.reporterName.toLocaleLowerCase("tr-TR").includes(query))
    : pending;
  if (!filtered.length) return `<li class="admin-empty">Bekleyen şikayet yok.</li>`;
  return filtered.map((report) => `
    <li class="admin-row">
      <span>@${escapeHtml(report.targetNickname)}${adminBadge(report.targetNickname)} — ${escapeHtml(report.note)}
        <em class="admin-tag">şikayet eden: ${escapeHtml(report.reporterName)}</em>
      </span>
      <span class="admin-row-actions">
        <button class="button secondary" type="button" data-report-warn="${escapeHtml(report.id)}">Uyarı Ver</button>
        <button class="button secondary danger" type="button" data-report-ban="${escapeHtml(report.id)}">Banla</button>
        <button class="button secondary" type="button" data-report-dismiss="${escapeHtml(report.id)}">Reddet</button>
      </span>
    </li>
  `).join("");
}

function renderActionRows(actions) {
  const list = (actions || []).slice(0, 30);
  if (!list.length) return `<li class="admin-empty">İşlem yok.</li>`;
  const undoable = ["ban", "warn", "game-publish", "game-remove", "maintenance"];
  return list.map((action) => `
    <li class="admin-row">
      <span>${escapeHtml(new Date(action.createdAt).toLocaleString("tr-TR"))} · ${escapeHtml(action.actor)} — ${escapeHtml(action.detail)}
        ${action.undone ? '<em class="admin-tag">Geri alındı</em>' : ""}
      </span>
      ${!action.undone && undoable.includes(action.type) ? `
        <span class="admin-row-actions">
          <button class="button secondary" type="button" data-admin-undo="${escapeHtml(action.id)}">Geri Al</button>
        </span>` : ""}
    </li>
  `).join("");
}

async function decideReportWarn(id) {
  const report = adminPanelState?.reports?.find((item) => item.id === id);
  const note = window.prompt("Uyarı notu:", report?.note || "");
  if (note === null) return;
  try {
    await adminPost("/api/admin/report-decision", { id, action: "warn", note });
    await refreshAdminViews();
  } catch {}
}

async function decideReportBan(id) {
  const report = adminPanelState?.reports?.find((item) => item.id === id);
  const reason = window.prompt("Ban sebebi:", report?.note || "");
  if (reason === null) return;
  const permanent = window.confirm("Kalıcı ban olsun mu? (Tamam = kalıcı, İptal = geçici)");
  try {
    await adminPost("/api/admin/report-decision", { id, action: "ban", note: reason, permanent });
    await refreshAdminViews();
  } catch {}
}

async function decideReportDismiss(id) {
  try {
    await adminPost("/api/admin/report-decision", { id, action: "dismiss" });
    await refreshAdminViews();
  } catch {}
}

async function undoAdminAction(actionId) {
  try {
    await adminPost("/api/admin/undo", { actionId });
    await refreshAdminViews();
  } catch {}
}

function renderAdminPanelContent() {
  const container = document.querySelector("[data-admin-panel-content]");
  if (!container) return;
  const state = adminPanelState;
  if (!state) {
    container.innerHTML = `<h2 id="admin-panel-title">Yönetici Odası</h2><p>Yükleniyor...</p>`;
    return;
  }

  const banList = state.bans.length ? state.bans.map((ban) => `
    <li class="admin-row">
      <span>@${escapeHtml(ban.nickname)} ${ban.permanent ? '<em class="admin-tag danger">Siteden kalıcı ban</em>' : '<em class="admin-tag">Ban</em>'}${ban.reason ? ` — ${escapeHtml(ban.reason)}` : ""}</span>
      <span class="admin-row-actions">
        <button class="button secondary" type="button" data-admin-unban="${escapeHtml(ban.id)}">Banı Kaldır</button>
      </span>
    </li>
  `).join("") : `<li class="admin-empty">Banlı hesap yok.</li>`;

  const appealList = state.appeals.length ? state.appeals.map((appeal) => `
    <li class="admin-row">
      <span>@${escapeHtml(appeal.nickname)}: ${escapeHtml(appeal.message)}
        <em class="admin-tag">${appeal.status === "pending" ? "Bekliyor" : appeal.status === "approved" ? "Onaylandı" : "Reddedildi"}</em>
      </span>
      ${appeal.status === "pending" ? `
        <span class="admin-row-actions">
          <button class="button primary" type="button" data-admin-appeal="${escapeHtml(appeal.id)}" data-approve="1">Onayla</button>
          <button class="button secondary" type="button" data-admin-appeal="${escapeHtml(appeal.id)}" data-approve="0">Reddet</button>
        </span>
      ` : ""}
    </li>
  `).join("") : `<li class="admin-empty">İtiraz yok.</li>`;

  const queueList = state.gameQueue.length ? state.gameQueue.map((item) => `
    <li class="admin-row">
      <span>${escapeHtml(item.title)} ${item.published ? '<em class="admin-tag">Yayında</em>' : '<em class="admin-tag pending">Kuyrukta</em>'}</span>
      <span class="admin-row-actions">
        <a class="button secondary" href="/api/community-game?id=${encodeURIComponent(item.id)}&token=${encodeURIComponent(adminToken)}" target="_blank" rel="noopener">Aç</a>
        ${item.published ? "" : `<button class="button primary" type="button" data-admin-publish="${escapeHtml(item.id)}">Siteye Gönder</button>`}
      </span>
    </li>
  `).join("") : `<li class="admin-empty">Kuyruk boş.</li>`;

  const removeList = games.map((game) => {
    const removal = state.removedGames?.[game.slug];
    return `
      <li class="admin-row">
        <span>${escapeHtml(game.title)} ${removal ? `<em class="admin-tag ${removal.mode === "permanent" ? "danger" : ""}">${removal.mode === "permanent" ? "Sonsuz kaldırıldı" : "Geçici kaldırıldı"}</em>` : ""}</span>
        <span class="admin-row-actions">
          ${removal
            ? `<button class="button secondary" type="button" data-admin-remove="${game.slug}" data-mode="restore">Geri Al</button>`
            : `<button class="button secondary" type="button" data-admin-remove="${game.slug}" data-mode="temporary">Geçici Kaldır</button>
               <button class="button secondary danger" type="button" data-admin-remove="${game.slug}" data-mode="permanent">Sonsuz Kaldır</button>`}
        </span>
      </li>
    `;
  }).join("");

  const securityRows = (state.securityLog || []).length ? state.securityLog.map((entry) => `
    <li class="admin-row">
      <span>${escapeHtml(new Date(entry.createdAt).toLocaleString("tr-TR"))} · ${escapeHtml(entry.ip || "")} · ${escapeHtml((entry.userAgent || "").slice(0, 60))}</span>
      <span><em class="admin-tag">${escapeHtml(entry.stage || "")}</em> ${escapeHtml(entry.reason || "")}</span>
    </li>
  `).join("") : `<li class="admin-empty">Kayıt yok.</li>`;

  container.innerHTML = `
    <div class="admin-panel-head">
      <h2 id="admin-panel-title">Yönetici Odası <em class="admin-tag role-tag">${state.role === "tam" ? "👑 Tam Admin" : "🛡️ Yan Admin"}</em></h2>
      <button class="button secondary" type="button" data-admin-logout>Çıkış Yap</button>
    </div>

    <section class="admin-section">
      <h3>Bakım Arası</h3>
      <p>${state.maintenance ? "Açık — admin olmayan ziyaretçiler bakım ekranı görüyor." : "Kapalı — site herkese açık."}</p>
      <button class="button ${state.maintenance ? "secondary" : "primary"}" type="button" data-admin-maintenance>
        ${state.maintenance ? "Bakımı Kapat" : "Bakım Arası Aç"}
      </button>
    </section>

    ${state.role === "tam" ? `
    <section class="admin-section">
      <h3>Adminler</h3>
      <input data-admin-account-search maxlength="40" placeholder="Hesap ara (rumuz veya isim)" value="${escapeHtml(adminAccountsQuery)}" />
      <ul class="admin-list" data-admin-account-list>
        ${renderAccountRows(adminAccounts, "admin")}
      </ul>
    </section>` : ""}

    <section class="admin-section">
      <h3>Hesap Banla</h3>
      <input data-ban-account-search maxlength="40" placeholder="Hesap ara (rumuz veya isim)" value="${escapeHtml(banAccountsQuery)}" />
      <ul class="admin-list" data-ban-account-list>
        ${renderAccountRows(banAccounts, "ban")}
      </ul>
      <form class="admin-form" data-admin-ban-form>
        <p class="admin-selected" data-ban-selected>
          ${selectedBanNickname ? `Seçili hesap: @${escapeHtml(selectedBanNickname)}` : "Banlamak için listeden bir hesap seç."}
        </p>
        <label>
          Ban sebebi
          <input name="reason" maxlength="200" placeholder="örn. küfür" />
        </label>
        <label class="admin-check">
          <input type="checkbox" name="permanent" />
          Siteden kalıcı banla (Tamam düğmesi olmaz)
        </label>
        <button class="button primary" type="submit">Banla</button>
        <p class="form-status" data-ban-form-status aria-live="polite"></p>
      </form>
      <ul class="admin-list">${banList}</ul>
    </section>

    <section class="admin-section">
      <h3>Ban İtirazları</h3>
      <ul class="admin-list">${appealList}</ul>
    </section>

    <section class="admin-section">
      <h3>Şikayetler</h3>
      <input data-panel-report-search maxlength="40" placeholder="Şikayet ara (hedef rumuz veya şikayet eden)" value="${escapeHtml(panelReportQuery)}" />
      <ul class="admin-list" data-panel-report-list>
        ${renderPanelReportRows(state.reports)}
      </ul>
    </section>

    <section class="admin-section">
      <h3>Oyun Yükle</h3>
      <form class="admin-form" data-admin-game-form>
        <label>
          Başlık
          <input name="title" maxlength="80" required placeholder="Oyunun adı" />
        </label>
        <label>
          HTML kodu
          <textarea name="code" rows="6" required placeholder="Oyunun tam HTML kodunu buraya yapıştır"></textarea>
        </label>
        <button class="button primary" type="submit">Oyunu Yükle</button>
      </form>
      <h4>Oyun Kuyruğu</h4>
      <ul class="admin-list">${queueList}</ul>
    </section>

    <section class="admin-section">
      <h3>Oyun Kaldır</h3>
      <ul class="admin-list">${removeList}</ul>
    </section>

    ${state.role === "tam" ? `
    ${renderPlayerLogSection()}
    <section class="admin-section">
      <h3>İşlem Kayıtları</h3>
      <ul class="admin-list">${renderActionRows(state.actions)}</ul>
    </section>` : ""}

    <section class="admin-section">
      <h3>Güvenlik Kayıtları</h3>
      <ul class="admin-list">${securityRows}</ul>
    </section>
  `;
}

async function submitAdminBan(event) {
  event.preventDefault();
  const form = event.target;
  const status = form.querySelector("[data-ban-form-status]");
  if (!selectedBanNickname) {
    if (status) status.textContent = "Önce listeden bir hesap seç.";
    return;
  }
  const data = new FormData(form);
  const permanent = data.get("permanent") === "on";
  if (permanent && !window.confirm("Emin misin?")) return;
  try {
    await adminPost("/api/admin/ban", {
      nickname: selectedBanNickname,
      reason: data.get("reason"),
      permanent,
    });
    form.reset();
    selectedBanNickname = "";
    await refreshAdminViews();
  } catch {}
}

async function submitAdminGame(event) {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  try {
    await adminPost("/api/admin/game-queue", {
      title: data.get("title"),
      code: data.get("code"),
    });
    form.reset();
    await refreshAdminViews();
  } catch {}
}

async function submitBanAppeal(event) {
  event.preventDefault();
  const form = event.target;
  const status = document.querySelector("[data-ban-appeal-status]");
  const message = new FormData(form).get("message");
  try {
    const response = await fetch("/api/appeal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nickname: latestSocial.account?.nickname || "",
        sessionId,
        message,
      }),
    });
    appealStatus = response.ok ? "İtirazın alındı." : "İtiraz gönderilemedi, tekrar deneyin.";
  } catch {
    appealStatus = "İtiraz gönderilemedi, tekrar deneyin.";
  }
  form.hidden = true;
  if (status) status.textContent = appealStatus;
}

async function toggleMaintenance() {
  try {
    await adminPost("/api/admin/maintenance", { on: !adminPanelState?.maintenance });
    await refreshAdminViews();
  } catch {}
}

async function unbanAccount(id) {
  try {
    await adminPost("/api/admin/unban", { id });
    await refreshAdminViews();
  } catch {}
}

async function decideAppeal(id, approve) {
  try {
    await adminPost("/api/admin/appeal-decision", { id, approve });
    await refreshAdminViews();
  } catch {}
}

async function publishQueuedGame(id) {
  try {
    await adminPost("/api/admin/game-queue-publish", { id });
    await refreshAdminViews();
  } catch {}
}

async function removeSiteGame(slug, mode) {
  if (mode === "permanent" && !window.confirm("Emin misin?")) return;
  try {
    await adminPost("/api/admin/remove-game", { slug, mode });
    await refreshAdminViews();
  } catch {}
}

function adminLogout() {
  const token = adminToken;
  clearAdminToken();
  closeAdminPanel();
  applyAdminOverlays();
  if (token) {
    fetch("/api/admin/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ token }),
    }).catch(() => {});
  }
}

function bindAdminRoom() {
  document.querySelectorAll("[data-admin-open]").forEach((button) => {
    button.addEventListener("click", openAdminEntry);
  });
  document.querySelectorAll("[data-admin-login-close]").forEach((button) => {
    button.addEventListener("click", closeAdminLogin);
  });
  document.querySelectorAll("[data-admin-panel-close]").forEach((button) => {
    button.addEventListener("click", closeAdminPanel);
  });

  document.addEventListener("submit", (event) => {
    const form = event.target;
    if (form.matches?.("[data-auth-stage1-form]")) {
      submitAuthStage1(event);
      return;
    }
    if (form.matches?.("[data-auth-stage2-form]")) {
      submitAuthStage2(event);
      return;
    }
    if (form.matches?.("[data-auth-backup-form]")) {
      submitAuthBackup(event);
      return;
    }
    if (form.matches?.("[data-auth-stage3-form]")) {
      submitAuthStage3(event);
      return;
    }
    if (form.matches?.("[data-admin-ban-form]")) {
      submitAdminBan(event);
      return;
    }
    if (form.matches?.("[data-admin-game-form]")) {
      submitAdminGame(event);
      return;
    }
    if (form.matches?.("[data-ban-appeal-form]")) {
      submitBanAppeal(event);
      return;
    }
    if (form.matches?.("[data-report-form]")) {
      submitReport(event);
    }
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (target.closest?.("[data-admin-maintenance]")) {
      toggleMaintenance();
      return;
    }
    const grantButton = target.closest?.("[data-admin-grant]");
    if (grantButton) {
      grantAdmin(grantButton.dataset.adminGrant);
      return;
    }
    const revokeButton = target.closest?.("[data-admin-revoke]");
    if (revokeButton) {
      revokeAdmin(revokeButton.dataset.adminRevoke);
      return;
    }
    const banSelectButton = target.closest?.("[data-ban-select]");
    if (banSelectButton) {
      selectBanAccount(banSelectButton.dataset.banSelect);
      return;
    }
    const banUnbanButton = target.closest?.("[data-ban-unban]");
    if (banUnbanButton) {
      unbanByNickname(banUnbanButton.dataset.banUnban);
      return;
    }
    const reportSelect = target.closest?.("[data-report-select]");
    if (reportSelect) {
      selectReportTarget(reportSelect.dataset.reportSelect);
      return;
    }
    const reportWarn = target.closest?.("[data-report-warn]");
    if (reportWarn) {
      decideReportWarn(reportWarn.dataset.reportWarn);
      return;
    }
    const reportBan = target.closest?.("[data-report-ban]");
    if (reportBan) {
      decideReportBan(reportBan.dataset.reportBan);
      return;
    }
    const reportDismiss = target.closest?.("[data-report-dismiss]");
    if (reportDismiss) {
      decideReportDismiss(reportDismiss.dataset.reportDismiss);
      return;
    }
    if (target.closest?.("[data-player-log]")) {
      void savePlayerLogs(adminToken);
      return;
    }
    const undoButton = target.closest?.("[data-admin-undo]");
    if (undoButton) {
      undoAdminAction(undoButton.dataset.adminUndo);
      return;
    }
    if (target.closest?.("[data-warning-ok]")) {
      dismissedWarningNote = banInfo?.warning?.note || "";
      renderWarningBanner();
      return;
    }
    const unbanButton = target.closest?.("[data-admin-unban]");
    if (unbanButton) {
      unbanAccount(unbanButton.dataset.adminUnban);
      return;
    }
    const appealButton = target.closest?.("[data-admin-appeal]");
    if (appealButton) {
      decideAppeal(appealButton.dataset.adminAppeal, appealButton.dataset.approve === "1");
      return;
    }
    const publishButton = target.closest?.("[data-admin-publish]");
    if (publishButton) {
      publishQueuedGame(publishButton.dataset.adminPublish);
      return;
    }
    const removeButton = target.closest?.("[data-admin-remove]");
    if (removeButton) {
      removeSiteGame(removeButton.dataset.adminRemove, removeButton.dataset.mode);
      return;
    }
    if (target.closest?.("[data-admin-logout]")) {
      adminLogout();
      return;
    }
    if (target.closest?.("[data-ban-ok]")) {
      const screen = document.querySelector("[data-ban-screen]");
      if (screen) screen.hidden = true;
      return;
    }
    if (target.closest?.("[data-ban-appeal-toggle]")) {
      const form = document.querySelector("[data-ban-appeal-form]");
      if (form) form.hidden = !form.hidden;
    }
  });

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (target.matches?.("[data-admin-account-search]")) {
      adminAccountsQuery = target.value;
      refreshAccountLists();
      return;
    }
    if (target.matches?.("[data-ban-account-search]")) {
      banAccountsQuery = target.value;
      refreshAccountLists();
      return;
    }
    if (target.matches?.("[data-report-search]")) {
      reportQuery = target.value;
      refreshReportUsers();
      return;
    }
    if (target.matches?.("[data-panel-report-search]")) {
      panelReportQuery = target.value;
      const list = document.querySelector("[data-panel-report-list]");
      if (list) list.innerHTML = renderPanelReportRows(adminPanelState?.reports);
    }
  });
}

function fileToDataUrl(file) {  return new Promise((resolve, reject) => {
    if (file.size > 250_000) {
      reject(new Error("avatar-too-large"));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("avatar-read-failed"));
    reader.readAsDataURL(file);
  });
}
