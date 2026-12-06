// Açılış animasyonu: yıldızların arasından hızla uçulur, ortada HAKO ROCKS logosu belirir,
// sonra site açılır. Ziyaret başına bir kez (sessionStorage); tıkla veya bir tuşa basınca geçilir.

const SEEN_KEY = "hakorocks-intro-seen";
const DURATION = 2600;

function shouldPlay() {
  try {
    if (sessionStorage.getItem(SEEN_KEY)) return false;
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // sessionStorage kapalıysa yine de oynat
  }
  return !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

const STYLE = `
.hk-intro{position:fixed;inset:0;z-index:2147483000;background:#03040a;display:grid;place-items:center;overflow:hidden;cursor:pointer;transition:opacity .55s ease,visibility .55s ease}
.hk-intro.is-done{opacity:0;visibility:hidden;pointer-events:none}
.hk-intro canvas{position:absolute;inset:0;width:100%;height:100%}
.hk-intro-logo{position:relative;text-align:center;color:#fff;font-family:inherit;opacity:0;transform:scale(.6);filter:blur(12px);animation:hk-logo 1.1s cubic-bezier(.2,.9,.25,1.15) 1.1s forwards}
.hk-intro-logo strong{display:block;font-size:clamp(44px,9vw,120px);font-weight:900;letter-spacing:.14em;line-height:1;background:linear-gradient(90deg,#7cf7ff,#fff 45%,#ffc400);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:0 0 40px rgba(124,247,255,.35)}
.hk-intro-logo span{display:block;margin-top:14px;font-size:clamp(12px,1.6vw,18px);letter-spacing:.6em;text-transform:uppercase;color:rgba(255,255,255,.7);opacity:0;animation:hk-sub .6s ease 1.7s forwards}
.hk-intro-flash{position:absolute;inset:0;background:radial-gradient(circle at center,rgba(255,255,255,.9),rgba(124,247,255,.25) 35%,transparent 70%);opacity:0;animation:hk-flash .7s ease-out 1.0s forwards;pointer-events:none}
.hk-intro-skip{position:absolute;right:20px;bottom:18px;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.45)}
@keyframes hk-logo{to{opacity:1;transform:scale(1);filter:blur(0)}}
@keyframes hk-sub{to{opacity:1;letter-spacing:.35em}}
@keyframes hk-flash{0%{opacity:0}25%{opacity:1}100%{opacity:0}}
`;

function playIntro() {
  const style = document.createElement("style");
  style.textContent = STYLE;
  const root = document.createElement("div");
  root.className = "hk-intro";
  root.setAttribute("aria-hidden", "true");
  root.innerHTML = `
    <canvas></canvas>
    <div class="hk-intro-flash"></div>
    <div class="hk-intro-logo"><strong>HAKO ROCKS</strong><span>Studio</span></div>
    <div class="hk-intro-skip">Geç ›</div>`;
  document.head.append(style);
  document.body.append(root);
  document.documentElement.style.overflow = "hidden";

  const canvas = root.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0;
  let height = 0;
  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  // Yıldızlar 3D uzayda; z küçüldükçe ekrana doğru gelir ve iz bırakır.
  const stars = Array.from({ length: 520 }, () => ({
    x: (Math.random() - 0.5) * 2,
    y: (Math.random() - 0.5) * 2,
    z: Math.random(),
    hue: Math.random() < 0.18 ? 45 : Math.random() < 0.5 ? 190 : 230,
  }));

  const start = performance.now();
  let frame = 0;
  let finished = false;

  const draw = (now) => {
    const t = (now - start) / DURATION;
    // Hız: yavaş başlar, ortada "hiper sürücü", logo gelince yavaşlar.
    const speed = t < 0.42 ? 0.004 + t * t * 0.18 : Math.max(0.002, 0.036 * (1 - (t - 0.42) * 1.8));
    ctx.fillStyle = `rgba(3,4,10,${t < 0.42 ? 0.35 : 0.6})`;
    ctx.fillRect(0, 0, width, height);
    const cx = width / 2;
    const cy = height / 2;
    const scale = Math.max(width, height) * 0.6;
    for (const star of stars) {
      const prevZ = star.z;
      star.z -= speed;
      if (star.z <= 0.01) {
        star.x = (Math.random() - 0.5) * 2;
        star.y = (Math.random() - 0.5) * 2;
        star.z = 1;
        continue;
      }
      const sx = cx + (star.x / star.z) * scale;
      const sy = cy + (star.y / star.z) * scale;
      const px = cx + (star.x / prevZ) * scale;
      const py = cy + (star.y / prevZ) * scale;
      const light = Math.min(1, (1 - star.z) * 1.4 + 0.2);
      ctx.strokeStyle = `hsla(${star.hue},100%,${70 + light * 25}%,${light})`;
      ctx.lineWidth = Math.max(0.6, (1 - star.z) * 2.6);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(sx, sy);
      ctx.stroke();
    }
    if (!finished) frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);

  const finish = () => {
    if (finished) return;
    finished = true;
    root.classList.add("is-done");
    document.documentElement.style.overflow = "";
    setTimeout(() => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      root.remove();
      style.remove();
    }, 600);
  };
  const timer = setTimeout(finish, DURATION + 300);
  const skip = () => {
    clearTimeout(timer);
    finish();
  };
  root.addEventListener("click", skip);
  window.addEventListener("keydown", skip, { once: true });
}

try {
  if (shouldPlay()) playIntro();
} catch (error) {
  console.warn("intro:", error);
}
