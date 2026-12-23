// Hakorocks Launcher indirme sayfası: kayan yıldızlı gökyüzü, düşen "Launcher'ı yükle",
// işletim sistemi notu, katalogdan öne çıkan oyunlar ve yakında gelenler.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Belirme animasyonları sadece bu betik çalışınca devreye girer (yoksa her şey görünür kalır).
  if (!reduce && "IntersectionObserver" in window) document.documentElement.classList.add("js");

  // ---------------------------------------------------------------- gökyüzü
  const canvas = document.querySelector("[data-sky]");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = 1, stars = [], meteors = [], next = 0.6, last = 0;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 5200);
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.2 + 0.3,
        s: Math.random() * 2 + 0.6,
        p: Math.random() * Math.PI * 2,
      }));
    };
    const spawn = () => {
      const ang = (Math.random() * 12 + 24) * (Math.PI / 180); // sağ üstten sol alta
      meteors.push({
        x: w * (0.35 + Math.random() * 0.75),
        y: -20 + Math.random() * h * 0.35,
        vx: -Math.cos(ang),
        vy: Math.sin(ang),
        sp: 650 + Math.random() * 500,
        len: 120 + Math.random() * 170,
        age: 0,
        life: 0.9 + Math.random() * 0.6,
      });
    };
    const frame = (t) => {
      const dt = Math.min((t - last) / 1000 || 0, 0.05);
      last = t;
      ctx.clearRect(0, 0, w, h);
      const tt = t / 1000;
      for (const s of stars) {
        ctx.globalAlpha = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(tt * s.s + s.p));
        ctx.fillStyle = "#dbe8ff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      next -= dt;
      if (next <= 0) {
        spawn();
        next = Math.random() < 0.3 ? 0.25 + Math.random() * 0.4 : 1.1 + Math.random() * 2.2;
      }
      meteors = meteors.filter((m) => (m.age += dt) < m.life);
      for (const m of meteors) {
        const k = m.age / m.life;
        const fade = Math.min(k / 0.12, 1) * Math.min((1 - k) / 0.35, 1);
        const hx = m.x + m.vx * m.sp * m.age;
        const hy = m.y + m.vy * m.sp * m.age;
        const len = m.len * Math.min(k * 3, 1);
        const g = ctx.createLinearGradient(hx, hy, hx - m.vx * len, hy - m.vy * len);
        g.addColorStop(0, `rgba(255,255,255,${fade})`);
        g.addColorStop(0.3, `rgba(150,210,255,${0.6 * fade})`);
        g.addColorStop(1, "rgba(120,180,255,0)");
        ctx.globalAlpha = 1;
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(hx - m.vx * len, hy - m.vy * len);
        ctx.stroke();
        ctx.fillStyle = `rgba(255,255,255,${fade})`;
        ctx.shadowColor = "#7cc8ff";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(hx, hy, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      ctx.globalAlpha = 1;
      if (!reduce) requestAnimationFrame(frame);
    };
    resize();
    addEventListener("resize", resize);
    requestAnimationFrame(frame);
  }

  // Başlık harf harf belirir.
  const title = document.querySelector("[data-title]");
  if (title && !reduce) {
    let i = 0;
    const wrap = (node) => {
      for (const child of [...node.childNodes]) {
        if (child.nodeType === 3) {
          // Kelimeler bölünmesin: her kelime tek parça, harfleri içinde.
          const frag = document.createDocumentFragment();
          for (const part of child.textContent.split(/(\s+)/)) {
            if (!part) continue;
            if (/^\s+$/.test(part)) {
              frag.append(document.createTextNode(" "));
              i++;
              continue;
            }
            const word = document.createElement("span");
            word.className = "word";
            for (const ch of part) {
              const s = document.createElement("span");
              s.className = "ch";
              s.textContent = ch;
              s.style.animationDelay = `${0.05 + i++ * 0.045}s`;
              word.append(s);
            }
            frag.append(word);
          }
          child.replaceWith(frag);
        } else wrap(child);
      }
    };
    wrap(title);
  }

  // ---------------------------------------------------------------- işletim sistemi
  const ua = navigator.userAgent;
  const note = document.querySelector("[data-os-note]");
  const mobile = /Android|iPhone|iPad|iPod/i.test(ua) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua));
  const mac = !mobile && /Mac OS X|Macintosh/.test(ua);
  const linux = !mobile && !mac && /Linux|X11/.test(ua) && !/Android/.test(ua);
  if (note && mobile) {
    note.textContent = "Launcher bilgisayar içindir. Telefonda \"Mobilden oyna\" ile hemen oynayabilirsin.";
    note.classList.add("warn");
    document.querySelector(".panel-black")?.classList.add("is-mobile");
  } else if (note && (mac || linux)) {
    note.textContent = `${mac ? "Mac" : "Linux"} Launcher'ı yakında geliyor. Oyunların ${mac ? "Mac" : "Linux"} sürümlerini aşağıdan indirebilirsin.`;
    note.classList.add("warn");
  }

  // ---------------------------------------------------------------- katalogdan oyunlar
  const COLORS = {
    amber: ["#f59e0b", "#3d1607"], cosmos: ["#6366f1", "#0a0e2e"], mint: ["#10b981", "#042d25"],
    violet: ["#a855f7", "#230838"], crimson: ["#ef4444", "#300808"], nova: ["#ec4899", "#33081f"],
    sky: ["#38bdf8", "#072538"], bone: ["#d6d3c4", "#26231c"], sea: ["#06b6d4", "#05272f"],
    red: ["#f43f5e", "#33060f"], lime: ["#84cc16", "#162705"], venom: ["#4ade80", "#072611"],
  };
  // Mac ve Linux zip'i olan oyunlar (temp/mac_linux_export.py üretir).
  const DESKTOP_ALL = new Set(["denizdeki-yasam", "in-a-space-2", "in-a-space", "uc-topragin-atesi", "ultimate-car-drive", "zaman-saati-2", "zaman-saati"]);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const col = (g) => COLORS[g.accent] || COLORS.cosmos;

  const gamesEl = document.querySelector("[data-games]");
  const soonEl = document.querySelector("[data-soon]");
  fetch("/indir/launcher/katalog.json", { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data?.games) throw new Error("katalog yok");
      const live = data.games.filter((g) => !g.soon);
      const pro = live.filter((g) => g.kind === "pro");
      const count = document.querySelector("[data-count]");
      if (count) count.textContent = `Şu an Launcher'da ${live.length} oyun var: ${pro.length} Store Pro, ${live.length - pro.length} Store Mini.`;

      gamesEl.innerHTML = pro
        .slice(0, 6)
        .map((g, i) => {
          const [hi, lo] = col(g);
          // Windows'ta oyunlar sadece Launcher'dan kurulur; Launcher'ı olmayan Mac ve Linux'ta zip iner.
          let button = `<a class="g-btn" href="/indir/hakorocks-launcher-kurulum.exe" download="Hakorocks Launcher Kurulum.exe">Launcher'ı yükle</a>`;
          if (mac || linux) {
            const os = mac ? "mac" : "linux";
            button = DESKTOP_ALL.has(g.slug)
              ? `<a class="g-btn" href="/indir/${encodeURIComponent(g.slug)}-${os}.zip?v=${encodeURIComponent(g.version || "")}" download>${mac ? "Mac" : "Linux"} için indir</a>`
              : `<span class="g-btn" aria-disabled="true">Sadece Windows</span>`;
          }
          return `<article class="game" style="--hi:${hi};--lo:${lo};--d:${i * 0.08}s">
            <div class="g-cover"><span class="g-badge">PRO</span><span class="g-letter" aria-hidden="true">${esc(g.title.charAt(0))}</span><h3>${esc(g.title)}</h3></div>
            <div class="g-body">
              <p class="g-type">${esc(g.type)}${g.size ? ` · ${esc(g.size)}` : ""}${g.version ? ` · sürüm ${esc(g.version)}` : ""}</p>
              <p class="g-desc">${esc(g.description)}</p>
              ${button}
            </div>
          </article>`;
        })
        .join("");

      const soon = data.games.filter((g) => g.soon);
      soonEl.innerHTML = soon.length
        ? soon
            .map((g) => {
              const [hi, lo] = col(g);
              return `<article class="soon" style="--hi:${hi};--lo:${lo}">
                <span class="ribbon">Çok yakında</span>
                <h3>${esc(g.title)}</h3>
                <p class="g-type">${esc(g.type)} · ${g.kind === "pro" ? "Store Pro" : "Store Mini"}</p>
                <p>${esc(g.description)}</p>
              </article>`;
            })
            .join("")
        : `<p class="muted">Şu an yolda olan oyun yok, yenileri için takipte kal!</p>`;

      // Kartlar ekrana gelince süzülerek belirir.
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }, { threshold: 0.15 });
      document.querySelectorAll(".game, .soon").forEach((el) => io.observe(el));
    })
    .catch(() => {
      gamesEl.innerHTML = `<p class="muted">Oyun listesi şu an yüklenemedi. Ana sayfadaki oyunlara bakabilirsin.</p>`;
      soonEl.innerHTML = "";
    });

  // Bölümler ekrana gelince belirir.
  const io2 = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io2.unobserve(e.target); }
  }, { threshold: 0.12 });
  document.querySelectorAll(".feat, .steps li, .faq details, .inside").forEach((el) => io2.observe(el));
})();
