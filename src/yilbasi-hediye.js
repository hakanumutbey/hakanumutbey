// Yılbaşı hediye avı: 10 gizli hediye, her birinden ağaca bir süs çıkar, hepsi bulununca rozet.
// 7 hediye üstünde kardan adam olan oyunların detay penceresinde, 3 hediye sayfada saklı.
// Bulunanlar bu tarayıcıda tutulur (hakorocks-hediyeler) ve her yılbaşı sıfırlanır.
// Rozeti main.js verir: "hakorocks:hediyeler-tamam" olayını dinler.
import "./yilbasi-hediye.css";

const KEY = "hakorocks-hediyeler";
const SNOWMAN_CARDS = ".game-grid > .game-card:nth-child(5n + 2) [data-game-open]"; // yilbasi.css ile aynı kural
const ORNAMENTS = [
  { emoji: "🔔", name: "altın çan", x: 100, y: 62 },
  { emoji: "🍬", name: "şeker", x: 82, y: 92 },
  { emoji: "🔴", name: "kırmızı top", x: 118, y: 98 },
  { emoji: "🤖", name: "minik robot", x: 100, y: 124 },
  { emoji: "🍪", name: "kurabiye", x: 66, y: 134 },
  { emoji: "🎀", name: "kurdele", x: 136, y: 138 },
  { emoji: "🔵", name: "mavi top", x: 84, y: 162 },
  { emoji: "🦌", name: "geyik", x: 118, y: 170 },
  { emoji: "🧤", name: "eldiven", x: 50, y: 182 },
  { emoji: "🚀", name: "roket", x: 150, y: 184 },
];
const SPOTS = [
  { id: "sayfa-1", selector: ".site-footer", hint: "Sayfanın en altındaki büyük kardan adam bir şey saklıyor." },
  { id: "sayfa-2", selector: ".trailer-section", hint: "Fragman bölümünün köşesine bak." },
  { id: "sayfa-3", selector: ".news-section", hint: "Haberler bölümünde bir paket unutulmuş." },
];

const boxSvg = `<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="21" width="34" height="23" rx="3" fill="#e5344a"/><rect x="4" y="14" width="40" height="10" rx="3" fill="#ff5a6c"/><rect x="20" y="14" width="8" height="30" fill="#ffd34d"/><path d="M24 14C14 14 11 4 17 3s7 6 7 11c0-5 1-12 7-11s3 11-7 11Z" fill="none" stroke="#ffd34d" stroke-width="3.4" stroke-linejoin="round"/></svg>`;

function load(year) {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    if (saved.year === year && Array.isArray(saved.found)) return new Set(saved.found);
  } catch {}
  return new Set();
}

export function startGiftHunt(year) {
  const slugs = [...document.querySelectorAll(SNOWMAN_CARDS)].slice(0, 7).map((el) => el.dataset.gameOpen);
  const pages = SPOTS.filter((spot) => document.querySelector(spot.selector));
  const gifts = [
    ...slugs.map((slug, i) => ({ id: `oyun-${i + 1}`, slug })),
    ...pages,
  ].map((gift, i) => ({ ...gift, ornament: ORNAMENTS[i] }));
  if (!gifts.length) return;
  const found = load(year);
  const count = () => gifts.filter((gift) => found.has(gift.id)).length;
  const complete = () => count() === gifts.length;

  // --- sayaç düğmesi, bildirim, ağaç penceresi
  const counter = document.createElement("button");
  counter.type = "button";
  counter.className = "hediye-sayac";
  const toast = document.createElement("p");
  toast.className = "hediye-bildirim";
  toast.setAttribute("role", "status");
  const dialog = document.createElement("dialog");
  dialog.className = "hediye-pencere";
  dialog.setAttribute("aria-labelledby", "hediye-baslik");
  document.body.append(counter, toast, dialog);

  const showCount = () => {
    counter.innerHTML = `${boxSvg}<b>${count()}/${gifts.length}</b>`;
    counter.setAttribute("aria-label", `Hediye avı: ${count()}/${gifts.length} bulundu. Ağacı aç`);
  };

  const showTree = () => {
    const full = complete();
    const gamesLeft = gifts.filter((gift) => gift.slug && !found.has(gift.id)).length;
    const hints = [
      ...(gamesLeft ? [`Üstünde kardan adam olan oyunların detaylarını aç, içlerinde ${gamesLeft} hediye daha var.`] : []),
      ...gifts.filter((gift) => gift.hint && !found.has(gift.id)).map((gift) => gift.hint),
    ];
    dialog.innerHTML = `
      <button class="hediye-kapat" type="button" aria-label="Kapat" data-hediye-kapat>×</button>
      <h2 id="hediye-baslik">${full ? "Ağacı süsledin!" : "Yılbaşı hediye avı"}</h2>
      <svg class="hediye-agac${full ? " is-full" : ""}" viewBox="0 0 200 232" role="img" aria-label="Yılbaşı ağacı, ${count()} süs takılı">
        <rect x="90" y="200" width="20" height="24" rx="3" fill="#7a5236"/>
        <path d="M100 36L140 98H122L156 150H134L174 204H26L66 150H44L78 98H60Z" fill="#1f7a4d"/>
        <path d="M100 36L140 98H122L156 150H134L174 204H100Z" fill="#185f3c"/>
        <path class="hediye-yildiz" d="M100 14l6.5 13.4 14.7 2-10.7 10.3 2.6 14.6L100 47.300l-13.100 7 2.600-14.600L78.800 29.400l14.700-2Z"/>
        ${gifts.map(({ id, ornament }) => found.has(id)
          ? `<text x="${ornament.x}" y="${ornament.y}" text-anchor="middle" dominant-baseline="central" font-size="19">${ornament.emoji}</text>`
          : `<circle cx="${ornament.x}" cy="${ornament.y}" r="6" fill="#0f3d27" stroke="#5fb98a" stroke-dasharray="3 3"/>`).join("")}
      </svg>
      <p class="hediye-durum"><b>${count()}/${gifts.length}</b> hediye bulundu</p>
      ${full
        ? `<p class="hediye-rozet">🏅 <b>Yılbaşı Hediye Avcısı</b> rozetini kazandın! Hesabına girince profilindeki rozet vitrininde görünür. Mutlu yıllar!</p>`
        : `<ul class="hediye-ipucu">${hints.map((hint) => `<li>${hint}</li>`).join("")}</ul><p>Hepsini bulan <b>Yılbaşı Hediye Avcısı</b> rozetini kazanır.</p>`}`;
  };

  const openTree = () => {
    showTree();
    if (!dialog.open) dialog.showModal();
  };

  let toastTimer = 0;
  const say = (text) => {
    toast.textContent = text;
    toast.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-open"), 4200);
  };

  const announceComplete = () => window.dispatchEvent(new CustomEvent("hakorocks:hediyeler-tamam"));

  const collect = (gift, button) => {
    if (found.has(gift.id)) return;
    found.add(gift.id);
    try {
      localStorage.setItem(KEY, JSON.stringify({ year, found: [...found] }));
    } catch {}
    button.disabled = true;
    button.classList.add("is-open");
    setTimeout(() => button.remove(), 500);
    showCount();
    say(`${gift.ornament.emoji} Hediyeden ${gift.ornament.name} çıktı! ${count()}/${gifts.length}`);
    if (complete()) {
      announceComplete();
      setTimeout(openTree, 900);
    }
  };

  const makeGift = (gift, place) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `hediye ${place}`;
    button.setAttribute("aria-label", "Gizli hediyeyi aç");
    button.innerHTML = boxSvg;
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      collect(gift, button);
    });
    return button;
  };

  // --- sayfadaki hediyeler
  pages.forEach((spot) => {
    const gift = gifts.find((item) => item.id === spot.id);
    if (found.has(gift.id)) return;
    const place = document.querySelector(spot.selector);
    place.classList.add("hediye-yeri");
    place.append(makeGift(gift, gift.id));
  });

  // --- oyun pencerelerindeki hediyeler: her oyunda başka bir başlığın yanında
  const modal = document.querySelector("[data-game-modal]");
  const content = modal?.querySelector("[data-modal-content]");
  const hideInModal = () => {
    const index = gifts.findIndex((gift) => gift.slug && gift.slug === modal.dataset.slug);
    if (index < 0 || found.has(gifts[index].id) || content.querySelector(".hediye")) return;
    const titles = content.querySelectorAll(".modal-section h3");
    titles[(index * 2 + 2) % titles.length]?.append(makeGift(gifts[index], "hediye-baslikta"));
  };
  if (content) new MutationObserver(hideInModal).observe(content, { childList: true });

  counter.addEventListener("click", openTree);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest("[data-hediye-kapat]")) dialog.close();
  });
  showCount();
  if (complete()) announceComplete();
}
