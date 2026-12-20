// Hakorocks Launcher indirme sayfası: 3B "H" katmanları, işletim sistemi notu, oyun sayısı, "Yakında" mesajı.
(() => {
  const bigh = document.querySelector("[data-bigh]");
  if (bigh) {
    // Önden arkaya giderek koyulaşan kopyalar: harf kalın bir blok gibi görünür.
    const layers = 18;
    for (let i = 1; i <= layers; i++) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 100 110");
      svg.setAttribute("class", "side");
      const shade = Math.round(38 - i * 1.4);
      svg.innerHTML = `<polygon points="0,0 32,0 32,40 68,40 68,0 100,0 100,110 68,110 68,68 32,68 32,110 0,110" fill="hsl(222 90% ${shade}%)" stroke="rgba(120,210,255,${i === layers ? 0.55 : 0.08})" stroke-width="1"/>`;
      svg.style.transform = `translateZ(${-i * 3.2}px)`;
      bigh.prepend(svg);
    }
  }

  const ua = navigator.userAgent;
  const note = document.querySelector("[data-os-note]");
  const mobile = /Android|iPhone|iPad|iPod/i.test(ua) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua));
  if (note && mobile) {
    note.textContent = "Launcher bilgisayar içindir. Bu sayfayı bilgisayarından açıp indirebilirsin.";
    note.classList.add("warn");
  } else if (note && /Mac OS X|Macintosh/.test(ua)) {
    note.textContent = "Mac Launcher'ı yakında geliyor. Oyunların Mac sürümlerini şimdiden ana sayfadan indirebilirsin.";
    note.classList.add("warn");
  } else if (note && /Linux|X11/.test(ua)) {
    note.textContent = "Linux Launcher'ı yakında geliyor. Oyunların Linux sürümlerini şimdiden ana sayfadan indirebilirsin.";
    note.classList.add("warn");
  }

  const toast = document.querySelector("[data-toast]");
  let toastTimer = 0;
  document.querySelectorAll("[data-soon]").forEach((btn) =>
    btn.addEventListener("click", () => {
      toast.textContent = `${btn.dataset.soon} Launcher'ı yakında! Şimdilik oyunların ${btn.dataset.soon} sürümlerini ana sayfadan indirebilirsin.`;
      toast.hidden = false;
      requestAnimationFrame(() => toast.classList.add("on"));
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.remove("on");
        setTimeout(() => (toast.hidden = true), 300);
      }, 3600);
    }),
  );

  fetch("/indir/launcher/katalog.json", { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data?.games) return;
      const live = data.games.filter((g) => !g.soon);
      const pro = live.filter((g) => g.kind === "pro").length;
      const el = document.querySelector("[data-count]");
      if (el) el.textContent = `Şu an Launcher'da ${live.length} oyun var: ${pro} Store Pro, ${live.length - pro} Store Mini.`;
    })
    .catch(() => {});
})();
