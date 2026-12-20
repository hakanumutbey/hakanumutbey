// Hakorocks Launcher tanıtımı: sitede Launcher'ın kendisine benzeyen hareketli bir pencere
// ve "Launcher indir" düğmesi. Kurulum dosyası temp/hakorocks-launcher/release.ps1 ile üretilir.
import "./launcher-promo.css";

export const LAUNCHER_SETUP_URL = "/indir/hakorocks-launcher-kurulum.exe";

const ACCENTS = {
  "denizdeki-yasam": ["#06b6d4", "#05272f"],
  "zaman-saati-2": ["#a855f7", "#230838"],
  "zaman-saati": ["#f59e0b", "#3d1607"],
  "ultimate-car-drive": ["#38bdf8", "#072538"],
  "uc-topragin-atesi": ["#ef4444", "#300808"],
  "in-a-space-2": ["#ec4899", "#33081f"],
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export function launcherDownloadButton(label = "Launcher indir", extraClass = "") {
  return `<a class="hl-btn ${extraClass}" href="${LAUNCHER_SETUP_URL}" download="Hakorocks Launcher Kurulum.exe">
    <span class="hl-btn-logo" aria-hidden="true">H</span>${esc(label)}
  </a>`;
}

export function renderLauncherPromo(games, isMobile) {
  const pro = games.filter((g) => g.download && !g.comingSoon && ACCENTS[g.slug]).slice(0, 4);
  const card = (g, i) => {
    const [hi, lo] = ACCENTS[g.slug];
    return `<div class="hl-card" style="--hi:${hi};--lo:${lo};--d:${i * 0.12}s">
      <div class="hl-card-cover"><span class="hl-badge">PRO</span><b>${esc(g.title)}</b></div>
      <div class="hl-card-foot"><span>${esc(g.type || "")}</span><i class="hl-mini-btn ${i === 0 ? "is-play" : i === 3 ? "is-busy" : ""}">${i === 0 ? "Oyna" : i === 3 ? "İniyor" : "İndir"}</i></div>
    </div>`;
  };
  const slides = pro.slice(0, 3).map((g, i) => {
    const [hi, lo] = ACCENTS[g.slug];
    return `<div class="hl-slide" style="--hi:${hi};--lo:${lo};--i:${i}">
      <span class="hl-chip">ÖNE ÇIKAN</span>
      <strong>${esc(g.title)}</strong>
      <em>${esc((g.description || "").slice(0, 92))}…</em>
      <span class="hl-play">▶ Oyna</span>
    </div>`;
  }).join("");

  return `
  <div class="hl-promo">
    <div class="hl-copy">
      <p class="hl-kicker"><span class="hl-dot"></span>YENİ · Bilgisayar için</p>
      <h2 id="launcher-title">Hakorocks <span>Launcher</span></h2>
      <p class="hl-lead">Bütün Hakorocks oyunları tek bir uygulamada. Zip yok, klasör yok, dosya aramak yok: İndir'e bas, oyun kurulsun, Oyna'ya bas.</p>
      <ul class="hl-points">
        <li><b>Tek tıkla indir</b><span>Oyun gizli Launcher klasörüne iner ve kendiliğinden kurulur.</span></li>
        <li><b>Kendiliğinden güncellenir</b><span>Yeni sürüm gelince Oyna düğmesi Güncelle olur, eskisi silinir.</span></li>
        <li><b>Store Pro ve Store Mini</b><span>Büyük Godot oyunları ve küçük hızlı oyunlar iki ayrı mağazada.</span></li>
      </ul>
      ${isMobile
        ? `<p class="hl-mobile">Launcher bilgisayar içindir. Siteyi bilgisayarından açıp indirebilirsin.</p>`
        : `<div class="hl-actions">
            ${launcherDownloadButton("Launcher indir", "hl-btn-big")}
            <span class="hl-meta">Windows · kurulum dosyası 17 KB<br>Masaüstüne kısayol koyar</span>
          </div>`}
    </div>

    <div class="hl-window" aria-hidden="true">
      <div class="hl-bar">
        <span class="hl-logo">H</span>
        <span class="hl-brand">HAKOROCKS<small>LAUNCHER</small></span>
        <nav class="hl-tabs"><span>Store</span><span>Oyunlarım</span><span>Hesabım</span><span>Yardım</span><i class="hl-underline"></i></nav>
        <span class="hl-profile"><span>H</span></span>
      </div>
      <div class="hl-body">
        <div class="hl-head">
          <div><b>Store</b><small>Büyük indirmeli oyunlar</small></div>
          <div class="hl-seg"><span class="is-on">STORE PRO</span><span>STORE MINI</span></div>
        </div>
        <div class="hl-hero">${slides}<div class="hl-dots"><i></i><i></i><i></i></div></div>
        <div class="hl-grid">${pro.map(card).join("")}</div>
        <div class="hl-progress"><span>Ultimate Car Drive iniyor</span><div><i></i></div></div>
      </div>
    </div>
  </div>`;
}
