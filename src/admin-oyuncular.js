// Yönetici Odası → "Oyuncu kayıtları": her oyuncu için bilgisayardaki klasöre bir alt klasör ve
// içine oyun-kaydi.txt yazar (oyuna giriş, çıkış, kazanılan başarımlar).
// Veri /api/admin/oyuncular'dan gelir (sadece tam yönetici). Şifre YOKTUR ve eklenmemelidir:
// sunucu da şifreleri bilmez, sadece özetini saklar.

const pad = (n) => String(n).padStart(2, "0");

export function stamp(ms) {
  const d = new Date(ms);
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function howLong(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  if (s < 60) return `${s} saniye`;
  const m = Math.round(s / 60);
  return m < 60 ? `${m} dakika` : `${Math.floor(m / 60)} saat${m % 60 ? ` ${m % 60} dakika` : ""}`;
}

// Windows'ta klasör adı olamayan karakterler ve özel adlar (CON, NUL...).
export function folderName(nick) {
  let name = String(nick || "").replace(/[<>:"/\\|?*\u0000-\u001f]/g, "_").replace(/[. ]+$/g, "").trim();
  if (!name) name = "oyuncu";
  if (/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(name)) name = "_" + name;
  return name;
}

export function playerText(p, now = Date.now()) {
  const events = p.olaylar || [];
  const total = events.filter((e) => e.tur === "cikis").reduce((n, e) => n + (e.saniye || 0), 0);
  const lines = events.map((e) => {
    const t = stamp(e.zaman);
    if (e.tur === "giris") return `${t}  ▶ ${e.oyun} oyununa girdi`;
    if (e.tur === "cikis") return `${t}  ■ ${e.oyun} oyunundan çıktı (${howLong(e.saniye)} oynadı)`;
    return `${t}  ★ Başarım kazandı: ${e.basarim} (${e.oyun})`;
  });
  return [
    `Oyuncu adı: ${p.oyuncu}`,
    `Seviye: ${p.level || 1}`,
    `Rozet: ${(p.badges || []).length}`,
    `Hesap açılışı: ${p.kayitTarihi ? stamp(Date.parse(p.kayitTarihi)) : "?"}`,
    `Son 90 günde oynadığı süre: ${howLong(total)}`,
    `Kazandığı başarım: ${events.filter((e) => e.tur === "basarim").length}`,
    ...(p.oynuyor ? [`Şu an oynuyor: ${p.oynuyor}`] : []),
    `Bu dosya yazıldı: ${stamp(now)}`,
    "",
    "--- OYUN KAYDI ---",
    ...(lines.length ? lines : ["Henüz kayıt yok."]),
    "",
  ].join("\r\n");
}

async function writeText(dir, name, text) {
  const file = await dir.getFileHandle(name, { create: true });
  const w = await file.createWritable();
  // BOM: Not Defteri Türkçe harfleri doğru açsın.
  await w.write("\ufeff" + text);
  await w.close();
}

export async function writePlayers(root, players) {
  const used = new Set();
  for (const p of players) {
    // Windows büyük/küçük harfi ayırmaz: aynı klasöre iki oyuncu düşmesin.
    const base = folderName(p.oyuncu);
    let name = base;
    for (let n = 2; used.has(name.toLowerCase()); n++) name = `${base} (${n})`;
    used.add(name.toLowerCase());
    await writeText(await root.getDirectoryHandle(name, { create: true }), "oyun-kaydi.txt", playerText(p));
  }
  return used.size;
}

export function renderPlayerLogSection() {
  return `
    <section class="admin-section">
      <h3>Oyuncu kayıtları</h3>
      <p>Her oyuncu için bilgisayarında bir klasör açar: hangi oyuna ne zaman girdi, ne zaman çıktı, hangi başarımı kazandı. Son 90 gün. Şifreler yazılmaz.</p>
      <button class="button primary" type="button" data-player-log>Klasöre yaz</button>
      <p class="form-status" data-player-log-status aria-live="polite"></p>
    </section>`;
}

export async function savePlayerLogs(token) {
  const say = (t) => {
    const el = document.querySelector("[data-player-log-status]");
    if (el) el.textContent = t;
  };
  if (!window.showDirectoryPicker) {
    say("Bu tarayıcı klasöre yazamıyor. Bilgisayarda Chrome ya da Edge ile aç.");
    return;
  }
  let root;
  try {
    // id: tarayıcı bir sonraki sefer aynı klasörü önerir.
    root = await window.showDirectoryPicker({ id: "hako-oyuncular", mode: "readwrite", startIn: "downloads" });
  } catch {
    say("Klasör seçilmedi.");
    return;
  }
  try {
    say("Kayıtlar alınıyor…");
    const response = await fetch("/api/admin/oyuncular", { headers: { Authorization: `Bearer ${token}` } });
    if (!response.ok) {
      say(response.status === 403 ? "Bunu sadece tam yönetici yapabilir." : "Kayıtlar alınamadı. Yönetici girişini yenile.");
      return;
    }
    const count = await writePlayers(root, await response.json());
    say(`Tamam! "${root.name}" klasörüne ${count} oyuncu yazıldı.`);
  } catch (error) {
    say(`Yazılamadı: ${error?.message || "bilinmeyen hata"}`);
  }
}
