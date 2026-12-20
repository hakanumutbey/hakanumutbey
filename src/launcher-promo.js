// Ana sayfadaki Hakorocks Launcher kartı ve "Launcher indir" düğmesi.
// Asıl tanıtım ve indirme sayfası public/launcher/ (sitede /launcher/).
// Kurulum dosyası temp/hakorocks-launcher/release.ps1 ile üretilir.
import "./launcher-promo.css";

export const LAUNCHER_SETUP_URL = "/indir/hakorocks-launcher-kurulum.exe";
export const LAUNCHER_PAGE_URL = "/launcher/";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const H_SVG = `<svg viewBox="0 0 100 110" aria-hidden="true">
  <defs><linearGradient id="hlp-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9be7ff"/><stop offset=".45" stop-color="#2f8bff"/><stop offset="1" stop-color="#1747d8"/></linearGradient></defs>
  <polygon points="0,0 32,0 32,40 68,40 68,0 100,0 100,110 68,110 68,68 32,68 32,110 0,110" fill="url(#hlp-g)"/>
  <polygon points="0,0 32,0 14,30" fill="#fff" opacity=".28"/><polygon points="68,0 100,0 86,22" fill="#fff" opacity=".3"/>
  <polygon points="86,22 100,0 100,60" fill="#062aa8" opacity=".3"/><polygon points="32,40 68,40 50,54" fill="#fff" opacity=".22"/>
  <polygon points="32,68 50,54 68,68" fill="#06248f" opacity=".28"/><polygon points="0,110 0,80 20,96" fill="#082c9e" opacity=".35"/>
  <polygon points="0,0 32,0 32,40 68,40 68,0 100,0 100,110 68,110 68,68 32,68 32,110 0,110" fill="none" stroke="#c9f5ff" stroke-width="1.6" stroke-linejoin="round"/>
</svg>`;

export function launcherDownloadButton(label = "Launcher indir", extraClass = "") {
  return `<a class="hl-btn ${extraClass}" href="${LAUNCHER_SETUP_URL}" download="Hakorocks Launcher Kurulum.exe">
    <span class="hl-btn-logo" aria-hidden="true">H</span>${esc(label)}
  </a>`;
}

export function renderLauncherPromo(_games, isMobile) {
  return `
  <div class="hl-card">
    <div class="hl-card-h">${H_SVG}</div>
    <div class="hl-card-copy">
      <p class="hl-kicker"><span class="hl-dot"></span>YENİ · Bilgisayar için</p>
      <h2 id="launcher-title">Hakorocks Studio <em>Launcher</em></h2>
      <p class="hl-sub">Oyun dünyasına bir adım daha yaklaş. Bütün oyunlar tek uygulamada: İndir'e bas, kurulsun, Oyna'ya bas.</p>
      <div class="hl-actions">
        ${isMobile ? "" : launcherDownloadButton("Windows için indir", "hl-btn-big")}
        <a class="hl-more" href="${LAUNCHER_PAGE_URL}">Daha Fazla Bilgi <span aria-hidden="true">→</span></a>
      </div>
      ${isMobile ? `<p class="hl-mobile">Launcher bilgisayar içindir. Siteyi bilgisayarından açıp indirebilirsin.</p>` : ""}
    </div>
    <ul class="hl-checks">
      <li>Tüm oyunlar tek yerde</li>
      <li>Otomatik güncellemeler</li>
      <li>Modern ve şık arayüz</li>
    </ul>
    <i class="hl-streak s1"></i><i class="hl-streak s2"></i><i class="hl-streak s3"></i>
  </div>`;
}
