// Site düzeni: okuma ilerleme çubuğu, gruplu "Bölümler" menüsü, aktif menü vurgusu,
// yukarı çık butonu ve oyun kartlarında fareyi izleyen ışık. Hiçbir içeriği gizlemez.

const SECTION_GROUPS = [
  ["Oyna", [["oyunlar", "Oyun vitrini"], ["launcher", "Launcher"], ["fragman", "Fragman"]]],
  ["Stüdyo", [["haberler", "Haberler"], ["yakinda", "Yakında"]]],
  ["Ben", [["hakkimda", "Hakkımda"], ["ozgecmis", "Özgeçmiş"], ["hesap", "Hesap"]]],
];

function buildSectionsMenu(header) {
  if (header.querySelector(".pz-sections")) return;
  const groups = SECTION_GROUPS.map(([title, items]) => {
    const links = items
      .filter(([id]) => document.getElementById(id))
      .map(([id, label]) => `<a href="#${id}" data-pz-link="${id}">${label}</a>`)
      .join("");
    return links ? `<div class="pz-sections-group"><strong>${title}</strong>${links}</div>` : "";
  }).join("");
  if (!groups) return;
  const wrap = document.createElement("div");
  wrap.className = "pz-sections";
  wrap.innerHTML = `
    <button class="pz-sections-toggle" type="button" aria-expanded="false" aria-haspopup="true">Bölümler <i aria-hidden="true"></i></button>
    <div class="pz-sections-panel" role="menu">${groups}</div>`;
  const sound = header.querySelector(".nav-sound");
  header.insertBefore(wrap, sound || null);

  const toggle = wrap.querySelector(".pz-sections-toggle");
  const setOpen = (open) => {
    wrap.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };
  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    setOpen(!wrap.classList.contains("is-open"));
  });
  wrap.querySelector(".pz-sections-panel").addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (!wrap.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

function watchActiveSection() {
  if (!("IntersectionObserver" in window)) return;
  const ids = SECTION_GROUPS.flatMap(([, items]) => items.map(([id]) => id));
  const targets = ids.map((id) => document.getElementById(id)).filter(Boolean);
  const visible = new Map();
  const mark = () => {
    let best = null;
    let bestTop = Infinity;
    visible.forEach((top, id) => {
      if (top < bestTop) {
        bestTop = top;
        best = id;
      }
    });
    document.querySelectorAll(".nav a, [data-pz-link]").forEach((link) => {
      const id = link.getAttribute("href")?.slice(1) || link.dataset.pzLink;
      link.classList.toggle("is-active", Boolean(best) && id === best);
    });
  };
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.set(entry.target.id, Math.abs(entry.boundingClientRect.top));
        else visible.delete(entry.target.id);
      });
      mark();
    },
    { rootMargin: "-30% 0px -60% 0px" },
  );
  targets.forEach((target) => observer.observe(target));
}

function addScrollChrome() {
  const bar = document.createElement("div");
  bar.className = "pz-progress";
  bar.setAttribute("aria-hidden", "true");
  const top = document.createElement("button");
  top.className = "pz-top";
  top.type = "button";
  top.setAttribute("aria-label", "Yukarı çık");
  top.textContent = "↑";
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.append(bar, top);

  let queued = false;
  const update = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    bar.style.setProperty("--pz-progress", ratio.toFixed(4));
    top.classList.toggle("is-visible", window.scrollY > 900);
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}

function addCardGlow() {
  if (window.matchMedia?.("(pointer: coarse)").matches) return;
  document.addEventListener(
    "pointermove",
    (event) => {
      const card = event.target.closest?.(".game-card-inner, .launcher-game-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    },
    { passive: true },
  );
}

// Oyun vitrini: kategori çipleri + arama. Kartlar yeniden çizilince filtre yeniden uygulanır.
function addGameFilters() {
  const grid = document.querySelector(".game-grid");
  const chips = document.querySelectorAll("[data-game-filter]");
  const search = document.querySelector("[data-game-search]");
  const empty = document.querySelector("[data-game-filter-empty]");
  if (!grid || !chips.length) return;
  let category = "tumu";
  let query = "";
  const norm = (value) => value.toLocaleLowerCase("tr-TR").replace(/\s+/g, " ").trim();
  const apply = () => {
    let shown = 0;
    grid.querySelectorAll(".game-card").forEach((card) => {
      const cats = (card.dataset.gameCats || "tumu").split(" ");
      const match = cats.includes(category) && (!query || norm(card.textContent).includes(query));
      card.classList.toggle("is-filtered-out", !match);
      if (match) shown += 1;
    });
    if (empty) empty.hidden = shown > 0;
  };
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      category = chip.dataset.gameFilter;
      chips.forEach((other) => {
        const active = other === chip;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", active ? "true" : "false");
      });
      apply();
    });
  });
  search?.addEventListener("input", () => {
    query = norm(search.value);
    apply();
  });
  new MutationObserver(apply).observe(grid, { childList: true });
}

// Aşağı kaydırdıkça bölümler ve oyun kartları yumuşakça kayarak belirir.
function addScrollReveal() {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const targets = [
    ...document.querySelectorAll("main > section.section, .game-grid > .game-card, .site-footer"),
  ].filter((element) => element.getBoundingClientRect().top > window.innerHeight * 0.9);
  const observer = new IntersectionObserver(
    (entries) => {
      let batch = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        if (element.classList.contains("game-card")) element.style.transitionDelay = `${(batch++ % 6) * 70}ms`;
        element.classList.add("is-in");
        observer.unobserve(element);
        setTimeout(() => {
          element.classList.remove("pz-reveal", "is-in");
          element.style.transitionDelay = "";
        }, 1200);
      });
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  targets.forEach((element) => {
    element.classList.add("pz-reveal");
    observer.observe(element);
  });
}

function initPolish() {
  try {
    const header = document.querySelector("[data-header]");
    if (header) buildSectionsMenu(header);
    addScrollChrome();
    watchActiveSection();
    addCardGlow();
    addGameFilters();
    addScrollReveal();
  } catch (error) {
    console.warn("polish:", error);
  }
}

if (document.readyState === "complete") setTimeout(initPolish, 0);
else window.addEventListener("load", () => setTimeout(initPolish, 0), { once: true });
