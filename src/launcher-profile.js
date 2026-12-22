// Hakorocks Launcher'ın başarımları, seviyesi, rozetleri ve haberleri sitede de görünsün diye.
// Başarım adları scripts/launcher-basarimlar.json'dan gelir (Launcher kataloğu da aynı dosyayı kullanır).
// Koşullar ve rozet listesi Launcher'daki scripts/awards.gd ile aynı tutulmalı.
import achievementNames from "../scripts/launcher-basarimlar.json";
import "./launcher-profile.css";

const TIERS_PRO = [["launch", 1], ["played", 1200], ["played", 3600], ["days", 3], ["played", 18000]];
const TIERS_MINI = [["launch", 1], ["played", 300], ["played", 1200], ["days", 3], ["played", 3600]];
const DEFAULT_NAMES = [["🎮", "İlk Adım"], ["⏱️", "Isındım"], ["🔥", "Tutkun"], ["📅", "Sadık Oyuncu"], ["🏆", "Efsane"]];
// Launcher'da indirilen ama sitede İndir düğmesi olmayan büyük oyunlar (build-launcher-catalog.mjs ile aynı).
const PRO_WITHOUT_DOWNLOAD = new Set(["sonsuz-kitap", "in-a-space-3"]);

export const LAUNCHER_BADGES = [
  ["ilk-oyun", "🎮", "İlk Oyun", "Bir oyunu aç"],
  ["koleksiyoncu", "📚", "Koleksiyoncu", "5 oyun kur"],
  ["arsivci", "🗄️", "Arşivci", "15 oyun kur"],
  ["bes-saat", "⏰", "5 Saat", "Toplam 5 saat oyna"],
  ["yirmi-saat", "🕰️", "20 Saat", "Toplam 20 saat oyna"],
  ["maraton", "🏃", "Maratoncu", "Tek bir oyunda 5 saat oyna"],
  ["mini-kasif", "🧩", "Mini Kaşif", "5 farklı Mini oyun oyna"],
  ["pro-oyuncu", "⭐", "Pro Oyuncu", "3 farklı Pro oyun oyna"],
  ["avci", "🏆", "Başarım Avcısı", "10 başarım aç"],
  ["usta", "💎", "Başarım Ustası", "50 başarım aç"],
  ["sosyal", "🤝", "Sosyal", "1 arkadaş edin"],
  ["kalabalik", "👥", "Kalabalık", "5 arkadaş edin"],
  ["takim", "🚗", "Takım Oyuncusu", "Bir arkadaşınla aynı odada buluş"],
  ["merakli", "📰", "Meraklı", "Haberler sekmesine bak"],
];

const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function duration(sec) {
  return sec >= 3600 ? `${sec / 3600} saat` : `${sec / 60} dakika`;
}

function describe([what, need]) {
  if (what === "launch") return "Oyunu Launcher'dan ilk kez aç";
  if (what === "days") return `${need} farklı günde oyna`;
  return `Toplam ${duration(need)} oyna`;
}

export function isLauncherPro(game) {
  return Boolean(game.download) || PRO_WITHOUT_DOWNLOAD.has(game.slug);
}

export function launcherAchievements(game) {
  const list = achievementNames[game.slug];
  const names = Array.isArray(list) && list.length >= 5 ? list : DEFAULT_NAMES;
  const tiers = isLauncherPro(game) ? TIERS_PRO : TIERS_MINI;
  return tiers.map((tier, i) => ({ emoji: names[i][0], name: names[i][1], desc: describe(tier) }));
}

// Oyun detay ekranındaki "Launcher başarımları" bölümü.
export function renderLauncherAchievements(game) {
  const items = launcherAchievements(game);
  return `
    <section class="modal-section full lp-ach">
      <div class="lp-ach-head">
        <h3>Başarımlar <em>${items.length}</em></h3>
        <a class="lp-link" href="/launcher/">Launcher'da aç ›</a>
      </div>
      <p class="lp-hint">Hakorocks Launcher'dan oynadıkça kendiliğinden açılır. Her başarım +100 XP.</p>
      <ol class="lp-ach-list">
        ${items.map((a, i) => `
          <li style="--i:${i}">
            <span class="lp-ach-icon" aria-hidden="true">${esc(a.emoji)}</span>
            <div><strong>${esc(a.name)}</strong><span>${esc(a.desc)}</span></div>
          </li>`).join("")}
      </ol>
    </section>
  `;
}

function badgeTiles(owned, limit = LAUNCHER_BADGES.length) {
  const have = new Set(owned || []);
  return LAUNCHER_BADGES.slice(0, limit).map(([id, emoji, name, how]) => `
    <span class="lp-badge ${have.has(id) ? "is-on" : ""}" title="${esc(name)}: ${esc(how)}">
      <b aria-hidden="true">${emoji}</b><small>${esc(name)}</small>
    </span>`).join("");
}

// Hesap sayfasında seviye halkası ve 14 rozet.
export function renderLauncherLevelCard(account) {
  if (!account) return "";
  const level = Math.max(1, Number(account.level) || 1);
  const badges = Array.isArray(account.badges) ? account.badges : [];
  const owned = LAUNCHER_BADGES.filter(([id]) => badges.includes(id)).length;
  const synced = level > 1 || badges.length > 0;
  // Halka bir sonraki seviyeye doğru dolmuş gibi görünsün diye rozet oranını kullanır.
  const fill = Math.round(((owned + 1) / (LAUNCHER_BADGES.length + 1)) * 100);
  return `
    <section class="lp-level">
      <div class="lp-ring" style="--fill:${fill}">
        <span>Seviye</span>
        <strong>${level}</strong>
      </div>
      <div class="lp-level-text">
        <span class="lp-eyebrow">Launcher profili</span>
        <h4>${owned} / ${LAUNCHER_BADGES.length} rozet</h4>
        <p>${synced
          ? "Seviyen ve rozetlerin Launcher'dan geliyor. Oynadıkça XP kazanırsın."
          : "Launcher'a bu hesapla gir ve oyna: seviyen ve rozetlerin burada görünür."}</p>
        ${synced ? "" : `<a class="lp-link" href="/launcher/">Launcher'ı indir ›</a>`}
      </div>
      <div class="lp-badges">${badgeTiles(badges)}</div>
    </section>
  `;
}

// Arkadaşlar arasında seviye sıralaması (sadece arkadaşların, herkese açık değil).
export function renderFriendLeaderboard(account, friends) {
  if (!account) return "";
  const rows = [account, ...(friends || [])]
    .map((p) => ({ ...p, level: Math.max(1, Number(p.level) || 1), badgeCount: (p.badges || []).length }))
    .sort((a, b) => b.level - a.level || b.badgeCount - a.badgeCount || String(a.nickname).localeCompare(String(b.nickname), "tr"));
  const medal = ["🥇", "🥈", "🥉"];
  return `
    <section class="account-box lp-board">
      <h4>Arkadaş sıralaması</h4>
      <p class="lp-hint">Launcher seviyesine göre. Sadece sen ve arkadaşların görürsün.</p>
      ${rows.length < 2 ? `<p class="muted-copy">Arkadaş ekleyince burada yarışırsınız.</p>` : ""}
      <ol class="lp-board-list">
        ${rows.map((p, i) => `
          <li class="${p.id === account.id ? "is-me" : ""}" style="--i:${i}">
            <span class="lp-rank">${medal[i] || i + 1}</span>
            <strong>@${esc(p.nickname)}${p.id === account.id ? " <em>sen</em>" : ""}</strong>
            <span class="lp-mini-badges">${LAUNCHER_BADGES.filter(([id]) => (p.badges || []).includes(id)).slice(0, 5).map(([, e, n]) => `<b title="${esc(n)}">${e}</b>`).join("")}</span>
            <span class="lp-level-chip">Sv. ${p.level}</span>
          </li>`).join("")}
      </ol>
    </section>
  `;
}

export function levelChip(person) {
  const level = Math.max(1, Number(person?.level) || 1);
  return `<em class="lp-level-chip small">Sv. ${level}</em>`;
}

// ---- Haberler: Launcher'daki Haberler sekmesiyle aynı kaynaklar ----

export async function fetchHakoNews() {
  const out = [];
  try {
    const list = await (await fetch("/indir/launcher/haberler.json", { cache: "no-cache" })).json();
    for (const x of Array.isArray(list) ? list : []) {
      if (x && x.id && x.title) out.push({ id: x.id, date: x.date || "", tag: x.tag || "Haber", title: x.title, text: x.text || "", game: x.game || "" });
    }
  } catch {}
  try {
    const list = await (await fetch("/api/announcements", { cache: "no-cache" })).json();
    for (const x of Array.isArray(list) ? list : []) {
      if (x && x.id) out.push({ id: "s-" + x.id, date: String(x.createdAt || "").slice(0, 10), tag: "Site duyurusu", title: x.title || "Duyuru", text: x.message || "", game: "" });
    }
  } catch {}
  return out.sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 30);
}

const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

export function trDate(iso) {
  const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : "";
}

// Ana sayfada "Oyuna git" oyunun detay ekranını açar; /haberler/ sayfasında ana sayfaya ?oyun= ile gider.
export function renderHakoNewsCard(item, i = 0, onHome = true) {
  const go = !item.game
    ? ""
    : onHome
      ? `<button class="lp-link" type="button" data-game-open="${esc(item.game)}">Oyuna git ›</button>`
      : `<a class="lp-link" href="/?oyun=${encodeURIComponent(item.game)}">Oyuna git ›</a>`;
  return `
    <article class="lp-news-card" style="--i:${i}">
      <div class="lp-news-meta"><span class="lp-tag">${esc(item.tag)}</span><time>${esc(trDate(item.date))}</time></div>
      <h3>${esc(item.title)}</h3>
      ${item.text ? `<p>${esc(item.text)}</p>` : ""}
      ${go}
    </article>
  `;
}

// Ana sayfadaki Haberler bölümüne son 3 haberi koyar.
export async function fillHomeNews() {
  const box = document.querySelector("[data-hako-news]");
  if (!box) return;
  const items = await fetchHakoNews();
  if (!items.length) {
    box.hidden = true;
    return;
  }
  box.innerHTML = `
    <div class="lp-news-head">
      <strong>Son haberler</strong>
      <a class="lp-link" href="/haberler/">Tüm haberler ›</a>
    </div>
    <div class="lp-news-row">${items.slice(0, 3).map((item, i) => renderHakoNewsCard(item, i, true)).join("")}</div>
  `;
}
