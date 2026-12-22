// Hakorocks Haberler sayfası: /indir/launcher/haberler.json (Launcher haberleri) + /api/announcements (site duyuruları).
// Ana sitedeki src/launcher-profile.js ile aynı birleştirme kuralı.
(() => {
  const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const list = document.querySelector("[data-list]");
  const filters = document.querySelector("[data-filters]");
  let items = [];
  let active = "Hepsi";

  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  function trDate(iso) {
    const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : "";
  }

  async function getJson(url) {
    try {
      const r = await fetch(url, { cache: "no-cache" });
      return r.ok ? await r.json() : [];
    } catch {
      return [];
    }
  }

  async function load() {
    const [news, ann] = await Promise.all([getJson("/indir/launcher/haberler.json"), getJson("/api/announcements")]);
    const out = [];
    for (const x of Array.isArray(news) ? news : []) {
      if (x && x.id && x.title) out.push({ id: x.id, date: x.date || "", tag: x.tag || "Haber", title: x.title, text: x.text || "", game: x.game || "" });
    }
    for (const x of Array.isArray(ann) ? ann : []) {
      if (x && x.id) out.push({ id: "s-" + x.id, date: String(x.createdAt || "").slice(0, 10), tag: "Site duyurusu", title: x.title || "Duyuru", text: x.message || "", game: "" });
    }
    items = out.sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 40);
    renderFilters();
    render();
  }

  function renderFilters() {
    const tags = ["Hepsi", ...new Set(items.map((x) => x.tag))];
    filters.innerHTML = tags
      .map((t) => `<button type="button" role="tab" aria-selected="${t === active}" data-tag="${esc(t)}">${esc(t)}</button>`)
      .join("");
  }

  function render() {
    const shown = active === "Hepsi" ? items : items.filter((x) => x.tag === active);
    if (!shown.length) {
      list.innerHTML = `<p class="hb-empty">Şimdilik haber yok. Yakında burada olacak!</p>`;
      return;
    }
    const newest = items[0]?.date || "";
    list.innerHTML = shown
      .map((x, i) => `
        <article class="hb-card ${i === 0 && active === "Hepsi" ? "is-top" : ""}" style="--i:${i}">
          <div class="hb-meta">
            <span class="hb-tag">${esc(x.tag)}</span>
            ${x.date === newest ? `<span class="hb-new">YENİ</span>` : ""}
            <time datetime="${esc(x.date)}">${esc(trDate(x.date))}</time>
          </div>
          <h2>${esc(x.title)}</h2>
          ${x.text ? `<p>${esc(x.text)}</p>` : ""}
          ${x.game ? `<a class="hb-go" href="/?oyun=${encodeURIComponent(x.game)}">Oyuna git ›</a>` : ""}
        </article>`)
      .join("");
  }

  filters.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tag]");
    if (!b) return;
    active = b.dataset.tag;
    renderFilters();
    render();
  });

  // Yavaş kayan yıldızlar (Launcher sayfasıyla aynı hava, daha hafif).
  const canvas = document.querySelector("[data-sky]");
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stars = [];
  function size() {
    const r = canvas.getBoundingClientRect();
    canvas.width = r.width * devicePixelRatio;
    canvas.height = r.height * devicePixelRatio;
    stars = Array.from({ length: Math.round(r.width / 9) }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      s: Math.random() * 1.6 + 0.4,
      v: Math.random() * 0.25 + 0.05,
    }));
  }
  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const st of stars) {
      st.y += st.v * devicePixelRatio;
      if (st.y > canvas.height) st.y = 0;
      ctx.globalAlpha = 0.35 + st.s / 3;
      ctx.fillStyle = "#fff";
      ctx.fillRect(st.x, st.y, st.s * devicePixelRatio, st.s * devicePixelRatio);
    }
    if (!reduce && !document.hidden) requestAnimationFrame(frame);
  }
  size();
  frame();
  addEventListener("resize", size);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && !reduce) frame(); });

  load();
})();
