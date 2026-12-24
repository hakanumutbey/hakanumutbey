// Yılbaşı etkinliği: kar yağışı, kar birikintileri ve kardan adamlar.
// 20 Aralık - 7 Ocak arası kendiliğinden açılır, sonra kendiliğinden kapanır.
// Başka günlerde denemek için adrese ?kar=1 ekle. Süsler yilbasi.css'te.
import "./yilbasi.css";
import { startGiftHunt } from "./yilbasi-hediye.js";

const KEY = "hakorocks-kar";
const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)");

export function isNewYearSeason(date = new Date()) {
  const month = date.getMonth();
  const day = date.getDate();
  return (month === 11 && day >= 20) || (month === 0 && day <= 7);
}

function savedOff() {
  try {
    return localStorage.getItem(KEY) === "kapali";
  } catch {
    return false;
  }
}

function startSnow() {
  const canvas = document.createElement("canvas");
  canvas.className = "kar-yagisi";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);
  const ctx = canvas.getContext("2d");
  let flakes = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;

  const flake = (anywhere) => {
    const near = Math.random();
    return {
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -8,
      r: 1.2 + near * 2.6,
      speed: 26 + near * 50,
      sway: Math.random() * Math.PI * 2,
      alpha: 0.4 + near * 0.5,
    };
  };

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    // Telefonda az, büyük ekranda en çok 80 tane: eski bilgisayarlar yorulmasın.
    const count = Math.min(80, Math.max(28, Math.round((width * height) / 14_000)));
    flakes = Array.from({ length: count }, () => flake(true));
  };

  const draw = (now) => {
    frame = requestAnimationFrame(draw);
    if (now - last < 32) return; // saniyede 30 kare yeter
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = document.documentElement.dataset.theme === "light" ? "#86b4d8" : "#ffffff";
    flakes.forEach((f, i) => {
      f.y += f.speed * dt;
      f.sway += dt;
      f.x += Math.sin(f.sway) * 14 * dt;
      if (f.y > height + 8) flakes[i] = flake(false);
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const sync = () => {
    cancelAnimationFrame(frame);
    last = performance.now();
    if (!document.hidden) frame = requestAnimationFrame(draw);
  };

  resize();
  sync();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", sync);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", sync);
    canvas.remove();
  };
}

function initNewYear() {
  const forced = new URLSearchParams(location.search).get("kar") === "1";
  if (!forced && !isNewYearSeason()) return;
  document.documentElement.classList.add("yilbasi");

  // Kartları main.js çizer; hediyeler sayfa hazır olunca saklanır. Ocak, bir önceki aralıkla aynı avdır.
  const today = new Date();
  const hunt = () => {
    try {
      startGiftHunt(today.getFullYear() + (today.getMonth() === 11 ? 1 : 0));
    } catch (error) {
      console.warn("Hediye avı açılamadı", error);
    }
  };
  if (document.readyState === "complete") setTimeout(hunt, 0);
  else window.addEventListener("load", () => setTimeout(hunt, 0), { once: true });

  // Hareketi azalt ayarı açıksa kar yağmaz, süsler durur.
  if (calm?.matches) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "kar-dugmesi";
  let stop = null;
  const show = () => {
    const label = stop ? "Karı durdur" : "Karı yağdır";
    button.textContent = "❄";
    button.title = label;
    button.setAttribute("aria-label", label);
    button.classList.toggle("is-off", !stop);
  };
  button.addEventListener("click", () => {
    if (stop) {
      stop();
      stop = null;
    } else {
      stop = startSnow();
    }
    try {
      localStorage.setItem(KEY, stop ? "acik" : "kapali");
    } catch {}
    show();
  });
  if (!savedOff()) stop = startSnow();
  show();
  document.body.append(button);
}

try {
  initNewYear();
} catch (error) {
  // Süs yüzünden site bozulmasın.
  console.warn("Yılbaşı süsleri açılamadı", error);
}
