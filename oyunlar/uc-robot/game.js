"use strict";
// Üç Robot: Reaktör Krizi — Hakorocks Studio
// 3 kişilik co-op: Bip (kör, keser), Zıp (sağır, görür), Tık (dilsiz, kitap + işaret dili).
// Oyun mantığı odayı kuranın (host) tarayıcısında çalışır; sunucu sadece aktarır.
(() => {
  const $ = (id) => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const ri = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[ri(a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const r2 = (v) => Math.round(v * 100) / 100;
  const now = () => performance.now() / 1000;
  const lerp = (a, b, k) => a + (b - a) * k;

  // ---------------------------------------------------------------- sabitler
  const ROLES = ["kor", "sagir", "dilsiz"];
  const RINFO = {
    kor: { name: "BİP", color: 0xff8a2a, css: "#ff8a2a", spawn: [0, 1.25], yaw: 0, pitch: -0.5 },
    sagir: { name: "ZIP", color: 0x2ad4c4, css: "#2ad4c4", spawn: [-1.4, 1.3], yaw: -0.82, pitch: -0.35 },
    dilsiz: { name: "TIK", color: 0xa66bff, css: "#a66bff", spawn: [-1.4, 3.0], yaw: 0, pitch: -0.1 },
  };
  const ROLE_TEXT = {
    kor: ["🤖📷 BİP — Kameran bozuk!", "Reaktörün önünde duruyorsun. Her şeyi gri ve bulanık görüyorsun. <b>Makas eli sadece sende:</b> kabloları kes, düğmelere bas, kolları çek. Chat'ten konuşabilir ve duyabilirsin. Zıp ne derse onu yap!"],
    sagir: ["🤖🎙️ ZIP — Mikrofonun bozuk!", "Paneli sadece sen renkli görüyorsun. <b>Hiçbir şey duymuyorsun</b> (gelen chat mesajlarını göremezsin) ama yazabilirsin. Paneli ve seri numarasını arkandaki kabinde duran Tık'a yaz, onun işaretlerine bak, Bip'e ne yapacağını söyle!"],
    dilsiz: ["🤖🔈 TIK — Hoparlörün bozuk!", "Kitap Kabini'ndesin: <b>kontrol panelini göremezsin</b>. Zıp'ın chat'te anlattıklarını oku, kitaptan (<b>B</b>) çözümü bul. <b>Konuşamazsın</b>; <b>Tab</b>'a basılı tutup işaret diliyle Zıp'a anlat. Renk anlatmak için o renkteki şişeyi Zıp'ın kafasına fırlat!"],
  };
  const COLORS = {
    kirmizi: { hex: 0xe0313b, ad: "Kırmızı", css: "#e0313b" },
    mavi: { hex: 0x2b6fe8, ad: "Mavi", css: "#2b6fe8" },
    sari: { hex: 0xf2c81d, ad: "Sarı", css: "#f2c81d" },
    yesil: { hex: 0x2fbf4f, ad: "Yeşil", css: "#2fbf4f" },
    beyaz: { hex: 0xf2f2f2, ad: "Beyaz", css: "#f2f2f2" },
    siyah: { hex: 0x1d1d1d, ad: "Siyah", css: "#1d1d1d" },
    mor: { hex: 0x8e44d8, ad: "Mor", css: "#8e44d8" },
    turuncu: { hex: 0xff8c1a, ad: "Turuncu", css: "#ff8c1a" },
    pembe: { hex: 0xff6fb5, ad: "Pembe", css: "#ff6fb5" },
  };
  const WIRE_COLORS = ["kirmizi", "mavi", "sari", "yesil", "beyaz", "siyah"];
  const CYCLE = ["kirmizi", "yesil", "mavi", "sari"];
  const STRIP_RULE = { beyaz: "yesil", mor: "mavi", turuncu: "kirmizi", pembe: "sari" };
  // sembol: [glif, ad, TEK değeri, ÇİFT değeri]
  const SYMS = [
    ["★", "yıldız", 12, 71], ["☾", "ay", 45, 8], ["ϟ", "şimşek", 3, 56], ["♥", "kalp", 67, 23],
    ["▲", "üçgen", 29, 90], ["◎", "halka", 81, 34], ["✚", "artı", 56, 15], ["♦", "elmas", 18, 62],
    ["☀︎", "güneş", 94, 47], ["♣", "yonca", 7, 99], ["⚙︎", "dişli", 38, 5], ["☂︎", "şemsiye", 73, 41],
  ];
  const SES_TABLE = { tiz: { 2: "B", 3: "A", 4: "C", 5: "A" }, kalin: { 2: "C", 3: "B", 4: "A", 5: "B" } };
  const SLOTS = [[-0.32, -0.22], [0.32, -0.22], [-0.32, 0.24], [0.32, 0.24]];
  const REACTOR_TOP = 1.15;
  const GESTS = [
    { id: "n1", i: "1", l: "bir" }, { id: "n2", i: "2", l: "iki" }, { id: "n3", i: "3", l: "üç" },
    { id: "n4", i: "4", l: "dört" }, { id: "n5", i: "5", l: "beş" }, { id: "n6", i: "6", l: "altı" },
    { id: "n7", i: "7", l: "yedi" }, { id: "n8", i: "8", l: "sekiz" }, { id: "n9", i: "9", l: "dokuz" },
    { id: "n10", i: "10", l: "on" }, { id: "point", i: "👍", l: "parmakla göster" }, { id: "cut", i: "✂️", l: "kes" },
    { id: "press", i: "👆", l: "bas" }, { id: "hold", i: "✊", l: "basılı tut" }, { id: "yes", i: "✅", l: "evet" },
    { id: "no", i: "❌", l: "hayır" }, { id: "wait", i: "✋", l: "bekle" }, { id: "shrug", i: "🤷", l: "anlamadım" },
  ];
  // Kimse yürümez: eşyalar Tık'ın kabinindeki rafta ve Zıp'ın yanındaki rafta durur,
  // fırlatılınca birkaç saniye sonra kendi yerine döner. Her rafta 6 rengin hepsi var.
  const SHELF_Y = 0.8;
  const ITEM_HOMES = [];
  initItemHomes();
  function initItemHomes() {
    const cols = ["kirmizi", "mavi", "sari", "yesil", "beyaz", "siyah"];
    cols.forEach((c, i) => ITEM_HOMES.push({ color: c, kind: i % 2 ? "tornavida" : "sise", x: i % 2 ? -0.7 : -0.86, y: SHELF_Y, z: 2.75 + Math.floor(i / 2) * 0.25 }));
    cols.forEach((c, i) => ITEM_HOMES.push({ color: c, kind: i % 2 ? "sise" : "tornavida", x: i % 2 ? -2.18 : -2.42, y: SHELF_Y, z: 1.05 + Math.floor(i / 2) * 0.25 }));
  }
  const SURF = [
    { x0: -0.65, x1: 0.65, z0: -0.5, z1: 0.5, y: REACTOR_TOP },
    { x0: -1.0, x1: 1.0, z0: -0.7, z1: 0.7, y: 0.9 },
    { x0: -0.98, x1: -0.58, z0: 2.6, z1: 3.45, y: SHELF_Y }, { x0: -2.55, x1: -2.05, z0: 0.9, z1: 1.7, y: SHELF_Y },
    { x0: -5.3, x1: -4.3, z0: -5.1, z1: -4.1, y: 0.8 }, { x0: 4.2, x1: 5.2, z0: 4.0, z1: 5.0, y: 0.8 }, { x0: -5.3, x1: -4.5, z0: 4.0, z1: 4.8, y: 1.3 },
  ];
  const surfaceAt = (x, z, maxY = 99) => { let y = 0; for (const s of SURF) if (x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1 && s.y <= maxY && s.y > y) y = s.y; return y; };

  // ---------------------------------------------------------------- durum
  const S = { mode: "menu", solo: false, isHost: false, myId: "", myRole: "kor", code: "", roleOf: {}, names: { kor: "Bip", sagir: "Zıp", dilsiz: "Tık" }, ws: null, lobby: null, nick: "" };
  const CL = { timeLeft: 300, strikes: 0, phase: "wait", level: 1, serial: "", mods: [], dyn: [], lastTickSec: -1 };
  const poses = {};
  for (const r of ROLES) poses[r] = { x: RINFO[r].spawn[0], z: RINFO[r].spawn[1], yaw: RINFO[r].yaw, pitch: RINFO[r].pitch };
  const me = { x: 0, z: 1.25, yaw: 0, pitch: -0.5, holding: 0, pressing: -1, slapCd: 0, shake: 0, lastPoseSent: 0, locked: false, menuOpen: false, bookOpen: false, chatOpen: false, walk: 0 };

  // ---------------------------------------------------------------- ses
  const AU = { ctx: null, master: null, music: null, noiseBuf: null, musicOn: true, deaf: false };
  function au() {
    if (!AU.ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      AU.ctx = new C();
      AU.master = AU.ctx.createGain(); AU.master.gain.value = 0.8; AU.master.connect(AU.ctx.destination);
      AU.music = AU.ctx.createGain(); AU.music.gain.value = 1; AU.music.connect(AU.master);
      const len = AU.ctx.sampleRate * 2; AU.noiseBuf = AU.ctx.createBuffer(1, len, AU.ctx.sampleRate);
      const d = AU.noiseBuf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (AU.ctx.state === "suspended") AU.ctx.resume();
    return AU.ctx;
  }
  function setDeaf(d) { AU.deaf = d; if (AU.master) AU.master.gain.value = d ? 0 : 0.8; }
  const mf = (m) => 440 * Math.pow(2, (m - 69) / 12);
  function tone(freq, dur, type = "sine", vol = 0.2, when = 0, slideTo = null, dest = null) {
    const ctx = AU.ctx; if (!ctx) return;
    const t0 = when || ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(dest || AU.master); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function noise(dur, vol, when = 0, freq = 1000, ftype = "lowpass", dest = null) {
    const ctx = AU.ctx; if (!ctx) return;
    const t0 = when || ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = AU.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = ftype; f.frequency.value = freq;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(f); f.connect(g); g.connect(dest || AU.master); s.start(t0, Math.random()); s.stop(t0 + dur + 0.05);
  }
  const sfx = {
    click: () => tone(900, 0.05, "square", 0.06),
    snip: () => { noise(0.08, 0.35, 0, 4000, "highpass"); tone(2200, 0.04, "square", 0.05); },
    buzz: () => { tone(110, 0.65, "sawtooth", 0.22); tone(117, 0.65, "sawtooth", 0.18); },
    ding: () => { tone(880, 0.15, "sine", 0.2); const c = AU.ctx; if (c) tone(1320, 0.35, "sine", 0.15, c.currentTime + 0.12); },
    bonk: () => { tone(720, 0.2, "sine", 0.35, 0, 140); noise(0.05, 0.25, 0, 1500); },
    slap: () => { noise(0.1, 0.6, 0, 2500, "bandpass"); tone(320, 0.08, "square", 0.1, 0, 120); },
    cluck: (n = 3) => { const c = AU.ctx; if (!c) return; for (let i = 0; i < n; i++) tone(rand(480, 650), 0.07, "square", 0.07, c.currentTime + i * 0.11, rand(900, 1150)); },
    peep: () => { const c = AU.ctx; if (!c) return; tone(2800, 0.06, "sine", 0.05, 0, 3500); tone(3000, 0.06, "sine", 0.05, c.currentTime + 0.1, 3600); },
    crack: () => noise(0.07, 0.35, 0, 3000, "highpass"),
    boom: () => { noise(2.2, 1.0, 0, 380, "lowpass"); tone(62, 1.4, "sine", 0.6, 0, 22); },
    win: () => { const c = AU.ctx; if (!c) return; [72, 76, 79, 84, 88].forEach((n, i) => tone(mf(n), 0.3, "triangle", 0.16, c.currentTime + i * 0.12)); },
    tick: (fast) => tone(fast ? 1650 : 1100, 0.03, "square", fast ? 0.06 : 0.035),
    whoosh: () => noise(0.22, 0.18, 0, 1200, "bandpass"),
    beeps: (count, pitch) => { const c = AU.ctx; if (!c) return; const f = pitch === "tiz" ? 1500 : 260; for (let i = 0; i < count; i++) tone(f, 0.17, "square", 0.12, c.currentTime + 0.15 + i * 0.4); },
  };
  // asansör müziği — son 30 saniyede hızlanır
  const CHORDS = [[60, 64, 67, 71], [57, 60, 64, 67], [62, 65, 69, 72], [55, 59, 62, 65]];
  const MEL = [
    [[0, 76], [1, 74], [1.5, 72], [2, 71], [3, 72]],
    [[0, 72], [1, 71], [1.5, 69], [2, 67], [3, 69]],
    [[0, 69], [1, 72], [2, 74], [2.5, 72], [3, 77]],
    [[0, 76], [1.5, 74], [2, 71], [3, 67]],
  ];
  const MUS = { next: 0, beat: 0, timer: null };
  function musicStart() { if (!au()) return; MUS.next = AU.ctx.currentTime + 0.15; MUS.beat = 0; if (!MUS.timer) MUS.timer = setInterval(musicTick, 50); }
  function musicStop() { if (MUS.timer) clearInterval(MUS.timer); MUS.timer = null; }
  function musicTick() {
    const ctx = AU.ctx; if (!ctx) return;
    const fast = CL.timeLeft <= 30 && CL.phase === "play";
    const spb = 60 / (fast ? 172 : 96);
    if (MUS.next < ctx.currentTime - 0.5) MUS.next = ctx.currentTime + 0.05;
    while (MUS.next < ctx.currentTime + 0.25) {
      const b = MUS.beat, bar = Math.floor(b / 4) % 4, inBar = b % 4;
      if (AU.musicOn && CL.phase !== "boom") {
        const ch = CHORDS[bar];
        if (inBar === 0 || inBar === 2) {
          ch.forEach((n) => tone(mf(n), spb * 1.7, "sine", 0.035, MUS.next, null, AU.music));
          tone(mf(ch[0] - 24), spb * 0.9, "triangle", 0.11, MUS.next, null, AU.music);
        }
        for (const [off, n] of MEL[bar]) if (Math.floor(off) === inBar) tone(mf(n), spb * 0.8, "triangle", 0.06, MUS.next + (off - inBar) * spb, null, AU.music);
        if (inBar === 1 || inBar === 3) noise(0.05, 0.025, MUS.next, 6000, "highpass", AU.music);
      }
      MUS.next += spb; MUS.beat++;
    }
  }

  // ---------------------------------------------------------------- three.js
  const canvas = $("view");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(innerWidth, innerHeight);
  const scene = new THREE.Scene();
  const BG = new THREE.Color(0x0b0f1a);
  scene.background = BG;
  const fogNormal = new THREE.Fog(0x0b0f1a, 9, 22);
  const fogBlind = new THREE.Fog(0x050505, 0.7, 4.6);
  scene.fog = fogNormal;
  const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.03, 60);
  camera.rotation.order = "YXZ";
  scene.add(camera);
  const blindMat = new THREE.MeshLambertMaterial({ color: 0x6c6c6c });
  addEventListener("resize", () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });

  const M = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.6, metalness: 0.2 }, o));
  function box(w, h, d, mat) { return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); }
  function cyl(rt, rb, h, mat, seg = 16) { return new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); }
  function sph(r, mat, seg = 16) { return new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg / 2)), mat); }
  function canvasTex(w, h, draw) {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const x = c.getContext("2d"); draw(x, w, h);
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4;
    return { tex: t, canvas: c, ctx: x };
  }
  const labels = [];
  function makeLabel(text, color) {
    const { tex } = canvasTex(256, 64, (x, w, h) => {
      x.fillStyle = "rgba(10,15,30,0.75)"; x.fillRect(0, 8, w, h - 16);
      x.font = "bold 30px Segoe UI, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = color; x.fillText(text, w / 2, h / 2);
    });
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: true }));
    s.scale.set(0.9, 0.225, 1); labels.push(s);
    return s;
  }

  // ---------- oda
  const alarmLight = new THREE.PointLight(0xff2020, 0, 14);
  const coreMat = M(0x30ff90, { emissive: 0x20c070, emissiveIntensity: 1, transparent: true, opacity: 0.85 });
  (function buildRoom() {
    scene.add(new THREE.HemisphereLight(0xc8d8ff, 0x1a1a28, 0.75));
    scene.add(new THREE.AmbientLight(0xffffff, 0.22));
    const top = new THREE.PointLight(0xfff4e0, 1.1, 10); top.position.set(0, 2.9, 0.3); scene.add(top);
    const fill = new THREE.PointLight(0x88aaff, 0.5, 14); fill.position.set(0, 2.6, 4); scene.add(fill);
    alarmLight.position.set(0, 3.0, -2.5); scene.add(alarmLight);

    const ft = canvasTex(256, 256, (x, w, h) => {
      x.fillStyle = "#2a3142"; x.fillRect(0, 0, w, h); x.strokeStyle = "#3d4860"; x.lineWidth = 5; x.strokeRect(3, 3, w - 6, h - 6);
      x.fillStyle = "#3a4459"; for (const [a, b] of [[22, 22], [w - 22, 22], [22, h - 22], [w - 22, h - 22]]) { x.beginPath(); x.arc(a, b, 7, 0, 7); x.fill(); }
    });
    ft.tex.wrapS = ft.tex.wrapT = THREE.RepeatWrapping; ft.tex.repeat.set(8, 8);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), M(0xffffff, { map: ft.tex, roughness: 0.8 }));
    floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const wt = canvasTex(512, 256, (x, w, h) => {
      x.fillStyle = "#1e2638"; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? "#232c41" : "#26304a"; x.fillRect(i * 128 + 6, 20, 116, h - 60); }
      x.fillStyle = "#e0b020"; for (let i = 0; i < w; i += 32) { x.beginPath(); x.moveTo(i, h - 28); x.lineTo(i + 16, h - 28); x.lineTo(i + 4, h - 8); x.lineTo(i - 12, h - 8); x.fill(); }
    });
    wt.tex.wrapS = THREE.RepeatWrapping; wt.tex.repeat.set(3, 1);
    const wallMat = M(0xffffff, { map: wt.tex, roughness: 0.85 });
    const walls = [[0, -6, 0], [0, 6, Math.PI], [-6, 0, Math.PI / 2], [6, 0, -Math.PI / 2]];
    for (const [x, z, ry] of walls) { const w = new THREE.Mesh(new THREE.PlaneGeometry(12, 3.2), wallMat); w.position.set(x, 1.6, z); w.rotation.y = ry; scene.add(w); }
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), M(0x151b28)); ceil.rotation.x = Math.PI / 2; ceil.position.y = 3.2; scene.add(ceil);
    // pencere: yıldızlar
    const st = canvasTex(512, 256, (x, w, h) => {
      x.fillStyle = "#02030a"; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(255,255,255,${Math.random()})`; x.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); }
      const g = x.createRadialGradient(380, 150, 10, 380, 150, 70); g.addColorStop(0, "#5aa0ff"); g.addColorStop(1, "#13305a");
      x.fillStyle = g; x.beginPath(); x.arc(380, 150, 70, 0, 7); x.fill();
      x.fillStyle = "#8a6a4a"; x.beginPath(); x.arc(120, 70, 9, 0, 7); x.fill();
    });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.5), new THREE.MeshBasicMaterial({ map: st.tex }));
    win.position.set(-5.97, 1.75, 0); win.rotation.y = Math.PI / 2; scene.add(win);
    const frame = box(0.08, 1.7, 3.6, M(0x4a5570)); frame.position.set(-5.99, 1.75, 0); scene.add(frame);
    // reaktör çekirdeği (arka duvar)
    const core = cyl(0.55, 0.55, 2.6, coreMat, 24); core.position.set(0, 1.5, -5.1); scene.add(core);
    for (const y of [0.15, 2.85]) { const ring = cyl(0.75, 0.75, 0.3, M(0x3a4258, { metalness: 0.6 }), 24); ring.position.set(0, y, -5.1); scene.add(ring); }
    const pipeMat = M(0x5a6680, { metalness: 0.6 });
    for (const x of [-0.25, 0.25]) { const p = cyl(0.06, 0.06, 4.0, pipeMat, 10); p.rotation.x = Math.PI / 2; p.position.set(x, 0.06, -2.6); scene.add(p); }
    // masa
    const tableMat = M(0x59647e, { metalness: 0.5 });
    const tTop = box(2.0, 0.08, 1.4, tableMat); tTop.position.set(0, 0.86, 0); scene.add(tTop);
    for (const [x, z] of [[-0.9, -0.6], [0.9, -0.6], [-0.9, 0.6], [0.9, 0.6]]) { const l = box(0.08, 0.82, 0.08, tableMat); l.position.set(x, 0.41, z); scene.add(l); }
    // raflar (şişe ve tornavidalar burada): Tık'ın kabininde ve Zıp'ın yanında
    for (const [x0, x1, z0, z1] of [[-0.98, -0.58, 2.6, 3.45], [-2.55, -2.05, 0.9, 1.7]]) {
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      const c = box(x1 - x0, 0.05, z1 - z0, M(0x7a4a2a)); c.position.set(cx, SHELF_Y - 0.025, cz); scene.add(c);
      const leg = box(0.08, SHELF_Y - 0.05, 0.08, M(0x333a48)); leg.position.set(cx, (SHELF_Y - 0.05) / 2, cz); scene.add(leg);
      const foot = box(x1 - x0, 0.04, z1 - z0, M(0x333a48)); foot.position.set(cx, 0.02, cz); scene.add(foot);
    }
    // Kitap Kabini: Tık burada durur, Zıp'a doğru açık 3 duvarlı kabin
    const boothMat = M(0x3b2f5a, { roughness: 0.8 });
    const bBack = box(1.6, 2.3, 0.08, boothMat); bBack.position.set(-1.4, 1.15, 3.7); scene.add(bBack);
    for (const x of [-2.2, -0.45]) { const w = box(0.08, 2.3, 1.4, boothMat); w.position.set(x, 1.15, 3.0); scene.add(w); }
    const roof = box(1.85, 0.08, 1.5, boothMat); roof.position.set(-1.33, 2.34, 3.0); scene.add(roof);
    const sign = canvasTex(512, 96, (x, w, h) => {
      x.fillStyle = "#1a1230"; x.fillRect(0, 0, w, h);
      x.font = "bold 54px Segoe UI, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#cbb8ff"; x.fillText("📕 KİTAP KABİNİ", w / 2, h / 2 + 2);
    });
    const signM = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.28), new THREE.MeshBasicMaterial({ map: sign.tex }));
    signM.position.set(-1.33, 2.2, 2.24); signM.rotation.y = Math.PI; scene.add(signM);
    const signBack = signM.clone(); signBack.rotation.y = 0; signBack.position.z = 2.23; scene.add(signBack);
    // kasalar
    const crateMat = M(0x9a6a3a, { roughness: 0.9 });
    const cr = [[-4.8, 0.4, -4.6, 1.0, 0.8, 1.0], [4.7, 0.4, 4.5, 1.0, 0.8, 1.0], [-4.9, 0.65, 4.4, 0.8, 1.3, 0.8]];
    for (const [x, y, z, w, h, d] of cr) { const c = box(w, h, d, crateMat); c.position.set(x, y, z); scene.add(c); }
    // tavan lambası (alarm)
    const beacon = sph(0.12, M(0xff3030, { emissive: 0xff2020, emissiveIntensity: 0.6 })); beacon.position.set(0, 3.1, -2.5); scene.add(beacon);
  })();

  // ---------- reaktör gövdesi + ekran
  const reactor = new THREE.Group(); scene.add(reactor);
  const reactorBody = box(1.3, 0.25, 1.0, M(0x2e3547, { metalness: 0.5 })); reactorBody.position.set(0, 1.025, 0); reactor.add(reactorBody);
  const stripeMat = M(0xe0b020); for (const z of [-0.5, 0.5]) { const s = box(1.32, 0.05, 0.02, stripeMat); s.position.set(0, 1.0, z); reactor.add(s); }
  const disp = canvasTex(512, 200, () => {});
  const dispPanel = box(1.3, 0.48, 0.06, M(0x22293a, { metalness: 0.5 })); dispPanel.position.set(0, 1.42, -0.56); reactor.add(dispPanel);
  const dispScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.22, 0.42), new THREE.MeshBasicMaterial({ map: disp.tex }));
  dispScreen.position.set(0, 1.42, -0.525); reactor.add(dispScreen);
  // Tık paneli göremez: onun ekranında reaktörün üstü ve ekran örtülü
  const coverMat = M(0x4a4f5e, { roughness: 1 });
  const cover = new THREE.Group(); cover.visible = false; reactor.add(cover);
  const coverTop = box(1.36, 0.16, 1.06, coverMat); coverTop.position.set(0, 1.23, 0); cover.add(coverTop);
  const coverDisp = box(1.32, 0.5, 0.04, coverMat); coverDisp.position.set(0, 1.42, -0.5); cover.add(coverDisp);
  const coverTex = canvasTex(256, 128, (x, w, h) => { x.fillStyle = "#4a4f5e"; x.fillRect(0, 0, w, h); x.font = "bold 34px Segoe UI, sans-serif"; x.textAlign = "center"; x.fillStyle = "#c9cede"; x.fillText("GÖREMİYORSUN", w / 2, 58); x.font = "24px Segoe UI, sans-serif"; x.fillText("Zıp anlatacak", w / 2, 96); });
  const coverLabel = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.45), new THREE.MeshBasicMaterial({ map: coverTex.tex }));
  coverLabel.rotation.x = -Math.PI / 2; coverLabel.position.set(0, 1.315, 0); cover.add(coverLabel);
  function drawDisplay() {
    const x = disp.ctx, w = 512, h = 200;
    x.fillStyle = "#050806"; x.fillRect(0, 0, w, h);
    const tl = Math.max(0, Math.ceil(CL.timeLeft));
    const txt = `${Math.floor(tl / 60)}:${String(tl % 60).padStart(2, "0")}`;
    x.font = "bold 110px Consolas, monospace"; x.textBaseline = "middle"; x.textAlign = "left";
    x.fillStyle = CL.phase === "win" ? "#3ee08a" : tl <= 30 ? "#ff3040" : "#ff7a30"; x.fillText(txt, 22, 92);
    for (let i = 0; i < 3; i++) { x.fillStyle = i < CL.strikes ? "#ff2a3a" : "#2a1a1a"; x.beginPath(); x.arc(330 + i * 52, 60, 20, 0, 7); x.fill(); }
    x.font = "bold 30px Consolas, monospace"; x.fillStyle = "#9fe8ff"; x.fillText("SERİ NO", 300, 120); x.fillStyle = "#ffffff"; x.fillText(CL.serial || "------", 300, 158);
    x.font = "bold 22px Consolas, monospace"; x.fillStyle = "#4a7a5a"; x.fillText(`SEVİYE ${CL.level}`, 26, 178);
    disp.tex.needsUpdate = true;
  }

  // ---------- modüller
  const modGroup = new THREE.Group(); reactor.add(modGroup);
  let modRefs = [];
  let modPicks = [];
  function labelTex(bg, fg, text, size = 256, font = 64) {
    return canvasTex(size, size, (x, w, h) => {
      x.fillStyle = bg; x.fillRect(0, 0, w, h);
      x.fillStyle = fg; x.font = `bold ${font}px "Segoe UI Symbol", "Segoe UI", sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, w / 2, h / 2 + 4);
    }).tex;
  }
  function proxy(geo, data) { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ visible: false })); m.userData.pick = data; modPicks.push(m); return m; }
  function buildModules(mods) {
    while (modGroup.children.length) modGroup.remove(modGroup.children[0]);
    modRefs = []; modPicks = [];
    const used = new Set(mods.map((m) => m.slot));
    const plateMat = M(0x3a4258, { metalness: 0.4 });
    for (let s = 0; s < 4; s++) {
      if (used.has(s)) continue;
      const g = new THREE.Group(); g.position.set(SLOTS[s][0], REACTOR_TOP, SLOTS[s][1]); modGroup.add(g);
      const p = box(0.56, 0.03, 0.42, M(0x2a3040)); p.position.y = 0.015; g.add(p);
      for (const [a, b] of [[-0.24, -0.18], [0.24, -0.18], [-0.24, 0.18], [0.24, 0.18]]) { const sc = cyl(0.015, 0.015, 0.01, M(0x8892a8)); sc.position.set(a, 0.035, b); g.add(sc); }
    }
    mods.forEach((m, i) => {
      const g = new THREE.Group(); g.position.set(SLOTS[m.slot][0], REACTOR_TOP, SLOTS[m.slot][1]); modGroup.add(g);
      const plate = box(0.56, 0.03, 0.42, plateMat); plate.position.y = 0.015; g.add(plate);
      const lampMat = M(0x550000, { emissive: 0xff0000, emissiveIntensity: 0.6 });
      const lamp = sph(0.022, lampMat, 10); lamp.position.set(0.25, 0.04, -0.18); g.add(lamp);
      const ref = { type: m.type, g, lampMat };
      if (m.type === "kablo") {
        for (const z of [-0.17, 0.17]) { const t = box(0.5, 0.05, 0.04, M(0x1d2230)); t.position.set(0, 0.045, z); g.add(t); }
        ref.wires = []; ref.halves = [];
        const n = m.colors.length;
        m.colors.forEach((c, j) => {
          const x = n === 1 ? 0 : -0.2 + 0.4 * j / (n - 1);
          const mat = M(COLORS[c].hex, { roughness: 0.4 });
          const w = cyl(0.016, 0.016, 0.32, mat, 10); w.rotation.x = Math.PI / 2; w.position.set(x, 0.065, 0); g.add(w);
          const h1 = cyl(0.016, 0.016, 0.12, mat, 8); h1.rotation.x = Math.PI / 2 + 0.6; h1.position.set(x, 0.045, -0.11); h1.visible = false; g.add(h1);
          const h2 = cyl(0.016, 0.016, 0.12, mat, 8); h2.rotation.x = Math.PI / 2 - 0.6; h2.position.set(x, 0.045, 0.11); h2.visible = false; g.add(h2);
          const px = proxy(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 8), { kind: "part", mod: i, part: "wire", idx: j });
          px.rotation.x = Math.PI / 2; px.position.set(x, 0.065, 0); g.add(px);
          ref.wires.push(w); ref.halves.push([h1, h2]);
        });
      } else if (m.type === "dugme") {
        const fg = m.color === "beyaz" || m.color === "sari" ? "#111" : "#fff";
        const top = labelTex(COLORS[m.color].css, fg, m.label, 256, m.label.length > 4 ? 58 : 72);
        const side = M(COLORS[m.color].hex);
        const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.06, 32), [side, M(0xffffff, { map: top }), side]);
        btn.position.set(-0.06, 0.06, 0.02); g.add(btn);
        const ring = cyl(0.135, 0.135, 0.03, M(0x1d2230), 32); ring.position.set(-0.06, 0.04, 0.02); g.add(ring);
        const strip = box(0.05, 0.02, 0.3, M(COLORS[m.strip].hex, { emissive: COLORS[m.strip].hex, emissiveIntensity: 0.35 })); strip.position.set(0.17, 0.04, 0.03); g.add(strip);
        const cycMat = M(0x222222, { emissive: 0x000000 });
        const cl = sph(0.04, cycMat, 14); cl.position.set(0.17, 0.075, -0.15); g.add(cl);
        const px = proxy(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 16), { kind: "part", mod: i, part: "button", idx: 0 });
        px.position.set(-0.06, 0.06, 0.02); g.add(px);
        ref.btn = btn; ref.cycMat = cycMat;
      } else if (m.type === "sembol") {
        ref.keys = []; ref.keyMats = [];
        m.syms.forEach((si, k) => {
          const x = k % 2 ? 0.085 : -0.085, z = k < 2 ? -0.085 : 0.085;
          const sideMat = M(0xd8d2c0);
          const topMat = M(0xffffff, { map: labelTex("#efe9d6", "#1a1a1a", SYMS[si][0], 128, 84) });
          const key = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.05, 0.15), [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
          key.position.set(x - 0.06, 0.045, z); g.add(key);
          const px = proxy(new THREE.BoxGeometry(0.16, 0.08, 0.16), { kind: "part", mod: i, part: "key", idx: k });
          px.position.copy(key.position); g.add(px);
          ref.keys.push(key); ref.keyMats.push(topMat);
        });
      } else if (m.type === "ses") {
        const grill = canvasTex(128, 128, (x, w, h) => { x.fillStyle = "#15181f"; x.fillRect(0, 0, w, h); x.fillStyle = "#3a404e"; for (let a = 10; a < w; a += 14) for (let b = 10; b < h; b += 14) { x.beginPath(); x.arc(a, b, 4, 0, 7); x.fill(); } }).tex;
        const spk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.025, 24), [M(0x15181f), M(0xffffff, { map: grill }), M(0x15181f)]);
        spk.position.set(-0.15, 0.04, -0.08); g.add(spk);
        const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 20), [M(0xf2c81d), M(0xffffff, { map: labelTex("#f2c81d", "#111", "DİNLE", 128, 30) }), M(0xf2c81d)]);
        lb.position.set(-0.15, 0.05, 0.12); g.add(lb);
        const lpx = proxy(new THREE.CylinderGeometry(0.07, 0.07, 0.08, 12), { kind: "part", mod: i, part: "listen", idx: 0 });
        lpx.position.copy(lb.position); g.add(lpx);
        ref.levers = []; ref.spk = spk; ref.lb = lb;
        m.letters.forEach((L, k) => {
          const x = 0.03 + k * 0.09;
          const base = box(0.06, 0.03, 0.08, M(0x1d2230)); base.position.set(x, 0.045, -0.02); g.add(base);
          const piv = new THREE.Group(); piv.position.set(x, 0.06, -0.02); g.add(piv);
          const stick = cyl(0.012, 0.012, 0.14, M(0xb0b8c8, { metalness: 0.7 }), 8); stick.position.y = 0.07; piv.add(stick);
          const knob = sph(0.026, M(0xd03030), 12); knob.position.y = 0.145; piv.add(knob);
          piv.rotation.x = -0.45;
          const plateL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.006, 0.05), [M(0xddd), M(0xddd), M(0xffffff, { map: labelTex("#eeeeee", "#111", L, 128, 96) }), M(0xddd), M(0xddd), M(0xddd)]);
          plateL.position.set(x, 0.035, 0.12); g.add(plateL);
          const px = proxy(new THREE.BoxGeometry(0.08, 0.22, 0.12), { kind: "part", mod: i, part: "lever", idx: k });
          px.position.set(x, 0.12, -0.02); g.add(px);
          ref.levers.push(piv);
        });
      }
      modRefs.push(ref);
    });
    refreshPicks();
  }
  function applyModDyn(t) {
    modRefs.forEach((ref, i) => {
      const d = CL.dyn[i]; if (!d) return;
      const blink = d.s ? 1 : (Math.sin(t * 6) > 0 ? 1 : 0.15);
      ref.lampMat.color.setHex(d.s ? 0x0a5a2a : 0x550000);
      ref.lampMat.emissive.setHex(d.s ? 0x30ff80 : 0xff0000);
      ref.lampMat.emissiveIntensity = blink;
      if (ref.type === "kablo") ref.wires.forEach((w, j) => { const c = !!(d.cut && d.cut[j]); w.visible = !c; ref.halves[j][0].visible = c; ref.halves[j][1].visible = c; });
      else if (ref.type === "dugme") {
        const pressed = d.h || (me.pressing === i);
        ref.btn.position.y = lerp(ref.btn.position.y, pressed ? 0.045 : 0.06, 0.3);
        if (d.c >= 0) { const hx = COLORS[CYCLE[d.c]].hex; ref.cycMat.color.setHex(hx); ref.cycMat.emissive.setHex(hx); ref.cycMat.emissiveIntensity = 1; }
        else { ref.cycMat.color.setHex(0x222222); ref.cycMat.emissive.setHex(0x000000); }
      } else if (ref.type === "sembol") ref.keys.forEach((k, j) => { const p = !!(d.p && d.p[j]); k.position.y = p ? 0.03 : 0.045; ref.keyMats[j].emissive.setHex(p ? 0x30c060 : 0x000000); ref.keyMats[j].emissiveIntensity = p ? 0.5 : 0; });
      else if (ref.type === "ses") {
        ref.levers.forEach((piv, j) => { piv.rotation.x = lerp(piv.rotation.x, d.l === j || (d.s && d.l2 === j) ? 0.7 : -0.45, 0.25); });
        const vib = CL.beepUntil > t ? 1 + Math.sin(t * 60) * 0.06 : 1;
        ref.spk.scale.set(vib, 1, vib);
      }
    });
  }

  // ---------- robotlar
  function makeRobot(role) {
    const col = RINFO[role].color;
    const g = new THREE.Group(); scene.add(g);
    const metal = M(col, { roughness: 0.45, metalness: 0.35 });
    const dark = M(0x2a2f3a, { roughness: 0.7 });
    const body = box(0.56, 0.6, 0.38, metal); body.position.y = 0.95; g.add(body);
    const chest = box(0.3, 0.2, 0.02, M(0x1a1f2a, { emissive: col, emissiveIntensity: 0.15 })); chest.position.set(0, 1.0, -0.2); g.add(chest);
    const legs = [];
    for (const s of [-1, 1]) {
      const hip = new THREE.Group(); hip.position.set(s * 0.14, 0.66, 0); g.add(hip);
      const leg = box(0.15, 0.56, 0.17, dark); leg.position.y = -0.3; hip.add(leg);
      const foot = box(0.18, 0.08, 0.26, metal); foot.position.set(0, -0.6, -0.04); hip.add(foot);
      legs.push(hip);
    }
    const head = new THREE.Group(); head.position.set(0, 1.4, 0); g.add(head);
    const hb = box(0.46, 0.36, 0.38, metal); head.add(hb);
    const screen = box(0.38, 0.24, 0.02, M(0x0b0f18)); screen.position.set(0, 0.01, -0.195); head.add(screen);
    const eyeGroup = new THREE.Group(); eyeGroup.position.set(0, 0.03, -0.207); head.add(eyeGroup);
    const eyeMat = M(0x99ffff, { emissive: 0x66ffff, emissiveIntensity: 1 });
    const eyes = [];
    for (const s of [-1, 1]) { const e = box(0.07, 0.07, 0.01, eyeMat); e.position.set(s * 0.085, 0, 0); eyeGroup.add(e); eyes.push(e); }
    const mouth = box(0.14, 0.025, 0.01, eyeMat); mouth.position.set(0, -0.07, -0.207); head.add(mouth);
    const ant = cyl(0.01, 0.01, 0.18, dark, 6); ant.position.y = 0.27; head.add(ant);
    const ball = sph(0.035, M(col, { emissive: col, emissiveIntensity: 0.8 }), 10); ball.position.y = 0.37; head.add(ball);
    // bozuk parçalar
    if (role === "kor") {
      eyeMat.emissive.setHex(0x335555); eyeMat.color.setHex(0x335555);
      for (const r of [0.8, -0.8]) { const c = box(0.12, 0.018, 0.012, M(0xff3030, { emissive: 0xff2020, emissiveIntensity: 0.6 })); c.position.set(-0.085, 0.03, -0.215); c.rotation.z = r; head.add(c); }
    } else if (role === "sagir") {
      for (const s of [-1, 1]) {
        const ear = cyl(0.07, 0.07, 0.05, dark, 14); ear.rotation.z = Math.PI / 2; ear.position.set(s * 0.25, 0, 0); head.add(ear);
        const tape = box(0.06, 0.16, 0.035, M(0xeeeeee)); tape.position.set(s * 0.28, 0, 0); tape.rotation.x = 0.7; head.add(tape);
      }
    } else {
      mouth.visible = false;
      for (const r of [0.5, -0.5]) { const b = box(0.2, 0.04, 0.012, M(0xf0e0c0)); b.position.set(0, -0.075, -0.212); b.rotation.z = r; head.add(b); }
    }
    const arms = [];
    for (const s of [-1, 1]) {
      const sh = new THREE.Group(); sh.position.set(s * 0.36, 1.18, 0); g.add(sh);
      const up = box(0.11, 0.3, 0.11, metal); up.position.y = -0.15; sh.add(up);
      const el = new THREE.Group(); el.position.y = -0.3; sh.add(el);
      const fo = box(0.1, 0.26, 0.1, dark); fo.position.y = -0.13; el.add(fo);
      const hand = new THREE.Group(); hand.position.y = -0.27; el.add(hand);
      const palm = box(0.18, 0.15, 0.05, metal); palm.position.y = -0.065; hand.add(palm);
      const fingerMat = M(0xf4f4f4, { roughness: 0.5 });
      const fingers = [];
      for (let k = 0; k < 4; k++) {
        const fg = new THREE.Group(); fg.position.set(-s * (0.063 - k * 0.042), -0.14, 0); hand.add(fg);
        const fb = box(0.034, 0.12, 0.036, fingerMat); fb.position.y = -0.058; fg.add(fb);
        fingers.push(fg);
      }
      const th = new THREE.Group(); th.position.set(-s * 0.095, -0.06, 0); hand.add(th);
      const tb = box(0.036, 0.1, 0.036, fingerMat); tb.position.y = -0.048; th.add(tb);
      arms.push({ s, sh, el, hand, fingers, th });
    }
    const label = makeLabel(RINFO[role].name, RINFO[role].css); label.position.y = 2.0; g.add(label);
    const sp = RINFO[role].spawn;
    g.position.set(sp[0], 0, sp[1]);
    g.scale.setScalar(1.15);
    return { role, g, head, eyeGroup, legs, arms, label, disp: { x: sp[0], z: sp[1], yaw: RINFO[role].yaw, pitch: 0 }, gest: null, spinT: 0, slapT: 0, throwT: 0, walk: 0 };
  }
  const robots = {};
  for (const r of ROLES) robots[r] = makeRobot(r);
  function setLabelText(role) {
    const R = robots[role];
    R.g.remove(R.label); labels.splice(labels.indexOf(R.label), 1);
    const nm = S.names[role] && S.names[role] !== RINFO[role].name ? `${RINFO[role].name} · ${S.names[role]}` : RINFO[role].name;
    R.label = makeLabel(nm, RINFO[role].css); R.label.position.y = 2.0; R.g.add(R.label);
  }

  function fingersFor(n) { return { f: [n >= 1 ? 0 : 1, n >= 2 ? 0 : 1, n >= 3 ? 0 : 1, n >= 4 ? 0 : 1], th: n >= 5 ? 1 : 0 }; }
  function gesturePose(R, t) {
    const idle = { sx: 0.05 + 0.04 * Math.sin(t * 1.5 + R.g.id), sz: 0.1, ex: 0.2, f: [0.5, 0.5, 0.5, 0.5], th: 0.2, hz: 0 };
    let L = Object.assign({}, idle), Rr = Object.assign({}, idle);
    let headX = clamp(R.disp.pitch * 0.6, -0.5, 0.5), headY = 0, headZ = 0;
    const up = { sx: 1.0, sz: 0.18, ex: 1.5, hz: 0 };
    const G0 = R.gest;
    if (G0 && t < G0.until) {
      const gt = t - G0.start, g = G0.g;
      if (g[0] === "n") {
        const n = parseInt(g.slice(1), 10);
        Rr = Object.assign({}, up, fingersFor(Math.min(n, 5)));
        if (n > 5) L = Object.assign({}, up, fingersFor(n - 5));
      } else if (g === "point") {
        Rr = { sx: Math.PI / 2 + clamp(R.disp.pitch, -1.2, 1.2), sz: 0, ex: 0, f: [0, 1, 1, 1], th: 1, hz: 0 };
        headX = clamp(R.disp.pitch, -0.6, 0.6);
      } else if (g === "cut") {
        Rr = { sx: 1.35, sz: 0.1, ex: 0.4, f: [0, 0, 1, 1], th: 0, hz: 0, scissor: Math.sin(gt * 14) * 0.35 };
      } else if (g === "press") {
        Rr = { sx: 1.45, sz: 0.05, ex: 0.7 * Math.abs(Math.cos(gt * 5)), f: [0, 1, 1, 1], th: 0, hz: 0 };
      } else if (g === "hold") {
        Rr = { sx: 1.3, sz: 0.1, ex: 0.9 + Math.sin(gt * 35) * 0.06, f: [1, 1, 1, 1], th: 0, hz: 0 };
        L = { sx: 1.3, sz: 0.1, ex: 0.9 + Math.sin(gt * 35 + 1) * 0.06, f: [1, 1, 1, 1], th: 0, hz: 0 };
      } else if (g === "yes") {
        Rr = { sx: 1.1, sz: 0.15, ex: 1.3, f: [1, 1, 1, 1], th: 1, hz: 0 };
        headX += Math.sin(gt * 9) * 0.3;
      } else if (g === "no") {
        Rr = { sx: 1.1, sz: 0.15, ex: 1.3, f: [0, 1, 1, 1], th: 0, hz: Math.sin(gt * 10) * 0.45 };
        headY = Math.sin(gt * 9) * 0.45;
      } else if (g === "wait") {
        Rr = { sx: 1.5, sz: 0.05, ex: 0.55, f: [0, 0, 0, 0], th: 1, hz: 0 };
      } else if (g === "shrug") {
        L = { sx: 0.35, sz: 0.75, ex: 1.5, f: [0, 0, 0, 0], th: 1, hz: 0 };
        Rr = { sx: 0.35, sz: 0.75, ex: 1.5, f: [0, 0, 0, 0], th: 1, hz: 0 };
        headZ = 0.25;
      }
    }
    if (R.slapT > 0) { const p = 1 - R.slapT / 0.4; Rr = { sx: 1.3, sz: 1.3 - 2.2 * p, ex: 0.1, f: [0, 0, 0, 0], th: 1, hz: 0 }; }
    if (R.throwT > 0) { const p = 1 - R.throwT / 0.35; Rr = { sx: -0.9 + 3.0 * p, sz: 0.1, ex: 0.1, f: [0, 0, 0, 0], th: 1, hz: 0 }; }
    return { L, R: Rr, headX, headY, headZ };
  }
  function animRobot(R, dt, t) {
    const P = poses[R.role];
    const k = Math.min(1, dt * 12);
    const dx = P.x - R.disp.x, dz = P.z - R.disp.z;
    const moving = Math.hypot(dx, dz) > 0.01;
    R.disp.x = lerp(R.disp.x, P.x, k); R.disp.z = lerp(R.disp.z, P.z, k);
    let dy = P.yaw - R.disp.yaw; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
    R.disp.yaw += dy * k; R.disp.pitch = lerp(R.disp.pitch, P.pitch, k);
    R.walk += moving ? dt * 9 : 0;
    const fallen = CL.phase === "boom";
    R.g.position.set(R.disp.x, fallen ? 0.18 : 0, R.disp.z);
    R.g.rotation.y = R.disp.yaw;
    R.g.rotation.z = lerp(R.g.rotation.z, fallen ? (R.role === "sagir" ? -1.45 : 1.45) : 0, 0.08);
    R.legs[0].rotation.x = moving ? Math.sin(R.walk) * 0.5 : lerp(R.legs[0].rotation.x, 0, k);
    R.legs[1].rotation.x = moving ? -Math.sin(R.walk) * 0.5 : lerp(R.legs[1].rotation.x, 0, k);
    R.slapT = Math.max(0, R.slapT - dt); R.throwT = Math.max(0, R.throwT - dt);
    const pose = gesturePose(R, t);
    const kk = Math.min(1, dt * 14);
    R.arms.forEach((A) => {
      const T = A.s > 0 ? pose.R : pose.L;
      A.sh.rotation.x = lerp(A.sh.rotation.x, T.sx, kk);
      A.sh.rotation.z = lerp(A.sh.rotation.z, A.s * T.sz, kk);
      A.el.rotation.x = lerp(A.el.rotation.x, T.ex, kk);
      A.hand.rotation.z = lerp(A.hand.rotation.z, T.hz || 0, kk);
      A.fingers.forEach((f, j) => {
        f.rotation.x = lerp(f.rotation.x, T.f[j] * 0.6, kk);
        f.scale.y = lerp(f.scale.y, 1 - T.f[j] * 0.8, kk);
        f.rotation.z = T.scissor && j < 2 ? (j === 0 ? -1 : 1) * Math.abs(T.scissor) : lerp(f.rotation.z, 0, kk);
      });
      A.th.rotation.z = lerp(A.th.rotation.z, T.th ? -A.s * 0.9 : A.s * 0.2, kk);
      A.th.scale.y = lerp(A.th.scale.y, T.th ? 1 : 0.3, kk);
    });
    if (R.spinT > 0) {
      R.spinT -= dt;
      R.eyeGroup.rotation.z += dt * 22;
      R.head.rotation.z = Math.sin(t * 16) * 0.3;
    } else {
      R.eyeGroup.rotation.z = lerp(R.eyeGroup.rotation.z % (Math.PI * 2), 0, 0.2);
      R.head.rotation.z = lerp(R.head.rotation.z, pose.headZ, kk);
    }
    R.head.rotation.x = lerp(R.head.rotation.x, pose.headX, kk);
    R.head.rotation.y = lerp(R.head.rotation.y, pose.headY, kk);
  }

  // ---------- Gıdık, civcivler, yumurtalar
  function makeChicken() {
    const g = new THREE.Group(); scene.add(g);
    const white = M(0xf6f6f0, { roughness: 0.9 });
    const body = sph(0.11, white, 14); body.scale.set(1, 0.9, 1.25); body.position.y = 0.12; g.add(body);
    const head = sph(0.065, white, 12); head.position.set(0, 0.25, -0.1); g.add(head);
    const comb = box(0.02, 0.05, 0.07, M(0xe02020)); comb.position.set(0, 0.32, -0.1); g.add(comb);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.06, 8), M(0xffa020)); beak.rotation.x = -Math.PI / 2; beak.position.set(0, 0.24, -0.18); g.add(beak);
    for (const s of [-1, 1]) { const e = sph(0.012, M(0x111111), 6); e.position.set(s * 0.04, 0.27, -0.15); g.add(e); }
    const wings = [];
    for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(s * 0.1, 0.15, 0); g.add(w); const wb = box(0.02, 0.09, 0.16, white); wb.position.y = -0.03; w.add(wb); wings.push(w); }
    for (const s of [-1, 1]) { const l = box(0.015, 0.06, 0.015, M(0xffa020)); l.position.set(s * 0.04, 0.03, 0); g.add(l); }
    const tail = box(0.1, 0.1, 0.03, white); tail.position.set(0, 0.2, 0.13); tail.rotation.x = -0.4; g.add(tail);
    g.userData.pick = { kind: "chicken" };
    return { g, wings, disp: new THREE.Vector3(0.7, 0.9, 0.55), target: new THREE.Vector3(0.7, 0.9, 0.55), mode: 0, yaw: 0 };
  }
  const chicken = makeChicken();
  const chickMeshes = new Map();
  const eggMeshes = new Map();
  function makeChick() {
    const g = new THREE.Group(); scene.add(g);
    const y = M(0xffe040, { roughness: 0.9 });
    const b = sph(0.05, y, 10); b.position.y = 0.05; g.add(b);
    const h = sph(0.035, y, 10); h.position.set(0, 0.11, -0.03); g.add(h);
    const bk = new THREE.Mesh(new THREE.ConeGeometry(0.01, 0.025, 6), M(0xff8a20)); bk.rotation.x = -Math.PI / 2; bk.position.set(0, 0.11, -0.07); g.add(bk);
    return { g, disp: new THREE.Vector3(), target: new THREE.Vector3(), first: true };
  }
  function makeEgg() {
    const e = sph(0.045, M(0xf3e6c8, { roughness: 0.5 }), 12); e.scale.set(1, 1.3, 1); scene.add(e);
    return e;
  }

  // ---------- şişe & tornavidalar
  const itemMeshes = new Map();
  function makeItem(kind, color) {
    const g = new THREE.Group(); scene.add(g);
    const inner = new THREE.Group(); g.add(inner);
    const c = COLORS[color].hex;
    if (kind === "tornavida") {
      const handle = cyl(0.028, 0.034, 0.12, M(c, { roughness: 0.4 }), 10); handle.position.y = 0.06; inner.add(handle);
      const shaft = cyl(0.007, 0.007, 0.15, M(0xc0c8d0, { metalness: 0.8 }), 6); shaft.position.y = 0.195; inner.add(shaft);
    } else {
      const bodyB = cyl(0.05, 0.05, 0.16, M(c, { roughness: 0.2, transparent: true, opacity: 0.88 }), 14); bodyB.position.y = 0.08; inner.add(bodyB);
      const neck = cyl(0.02, 0.045, 0.06, M(c, { roughness: 0.2, transparent: true, opacity: 0.88 }), 10); neck.position.y = 0.19; inner.add(neck);
      const cap = cyl(0.022, 0.022, 0.025, M(0xdddddd), 8); cap.position.y = 0.23; inner.add(cap);
    }
    g.userData.pick = { kind: "item" };
    return { g, inner, kind, color, disp: new THREE.Vector3(), target: new THREE.Vector3(), holder: "", first: true, spin: 0, moving: false };
  }

  let pickRoots = [];
  function refreshPicks() {
    pickRoots = [...modPicks, chicken.g];
    for (const [id, it] of itemMeshes) if (it.holder !== S.myRole) { it.g.userData.pick = { kind: "item", id }; pickRoots.push(it.g); }
    for (const [id, e] of eggMeshes) { e.userData.pick = { kind: "egg", id }; pickRoots.push(e); }
  }

  // ---------------------------------------------------------------- HOST oyun mantığı
  let G = null;
  function levelTypes(level) {
    if (level === 1) return ["kablo", "dugme"];
    if (level === 2) return ["kablo", "sembol", "ses"];
    return ["kablo", "dugme", "sembol", "ses"];
  }
  function solveKablo(c, ld) {
    const cnt = (k) => c.filter((x) => x === k).length;
    const n = c.length;
    if (n === 3) {
      if (cnt("kirmizi") === 0) return 1;
      if (c[0] === "mavi") return 2;
      if (cnt("kirmizi") === 2) return c.findIndex((x) => x !== "kirmizi");
      return 0;
    }
    if (n === 4) {
      if (cnt("sari") >= 2) return c.lastIndexOf("sari");
      if (ld % 2 === 0) return 2;
      if (c.includes("siyah")) return c.indexOf("siyah");
      return 1;
    }
    if (c[4] === "yesil") return 3;
    if (cnt("kirmizi") === 1) return c.indexOf("kirmizi");
    if (cnt("beyaz") === 0) return 0;
    return 4;
  }
  const GEN = {
    kablo: (ld) => { const n = 3 + ri(3); const colors = Array.from({ length: n }, () => pick(WIRE_COLORS)); return { colors, sol: solveKablo(colors, ld), cut: colors.map(() => 0) }; },
    dugme: (ld) => {
      const color = pick(["kirmizi", "mavi", "sari", "beyaz"]), label = pick(["DUR", "BAS", "TUT", "PATLAT"]), strip = pick(Object.keys(STRIP_RULE));
      let hold;
      if (color === "mavi" && label === "DUR") hold = false;
      else if (label === "TUT") hold = true;
      else if (color === "kirmizi" && label === "BAS") hold = false;
      else if (ld >= 5) hold = false;
      else hold = true;
      return { color, label, strip, hold, rel: STRIP_RULE[strip], holding: false, pressAt: 0, cyc: -1 };
    },
    sembol: (ld) => {
      const syms = shuffle([...Array(12).keys()]).slice(0, 4);
      const col = ld % 2 === 1 ? 2 : 3;
      const order = syms.slice().sort((a, b) => SYMS[a][col] - SYMS[b][col]);
      return { syms, order, p: 0, pressed: [0, 0, 0, 0] };
    },
    ses: () => {
      const count = 2 + ri(4), pitch = pick(["tiz", "kalin"]);
      return { count, pitch, letters: shuffle(["A", "B", "C"]), ans: SES_TABLE[pitch][count], pulled: -1, pullT: 0, won: -1 };
    },
  };
  function pubMod(m) {
    const o = { type: m.type, slot: m.slot };
    if (m.type === "kablo") o.colors = m.colors;
    if (m.type === "dugme") Object.assign(o, { color: m.color, label: m.label, strip: m.strip });
    if (m.type === "sembol") o.syms = m.syms;
    if (m.type === "ses") o.letters = m.letters;
    return o;
  }
  function dynMod(m) {
    const k = G.chicken.mode === 2 && G.chicken.mod === G.mods.indexOf(m) ? 1 : 0;
    if (m.type === "kablo") return { s: m.solved ? 1 : 0, cut: m.cut, k };
    if (m.type === "dugme") return { s: m.solved ? 1 : 0, h: m.holding ? 1 : 0, c: m.cyc, k };
    if (m.type === "sembol") return { s: m.solved ? 1 : 0, p: m.pressed, k };
    return { s: m.solved ? 1 : 0, l: m.pulled, l2: m.won, k };
  }
  function makeItems() {
    return ITEM_HOMES.map((h, i) => ({ id: i + 1, kind: h.kind, color: h.color, home: h, x: h.x, y: h.y, z: h.z, vx: 0, vy: 0, vz: 0, ry: rand(0, 6), holder: "", moving: false, thrower: "", throwAt: 0, restT: 0 }));
  }
  function hostNewLevel(level) {
    const serial = "RX-" + "ABCDEFGHKLMNPRSTUVYZ"[ri(20)] + ri(10) + ri(10);
    const ld = +serial[serial.length - 1];
    const slots = shuffle([0, 1, 2, 3]);
    const mods = levelTypes(level).map((type, i) => Object.assign({ type, slot: slots[i], solved: false }, GEN[type](ld)));
    const prev = G;
    G = {
      level, serial, ld, mods, strikes: 0, timeLeft: level >= 4 ? 240 : 300, phase: "play",
      items: prev ? prev.items.map((it) => Object.assign(it, { holder: "", moving: false, x: it.home.x, y: it.home.y, z: it.home.z, vx: 0, vy: 0, vz: 0, restT: 0 })) : makeItems(),
      eggs: prev ? prev.eggs : [], chicks: prev ? prev.chicks : [],
      chicken: { x: 0.7, y: 0.9, z: 0.6, mode: 0, t: 2, nextSit: 14, tx: 0.7, tz: 0.6, mod: -1, target: "", fx: 0, fy: 0, fz: 0, ft: 0, clT: 6 },
      snapT: 0, idSeq: prev ? prev.idSeq : 100, listenAt: 0, slapAt: {},
    };
    bcast({ t: "setup", level, serial, mods: mods.map(pubMod), items: G.items.map((i) => ({ id: i.id, kind: i.kind, color: i.color })) });
    hostSnap();
  }
  function hostEv(o) { bcast(Object.assign({ t: "ev" }, o)); }
  function hostStrike(reason) {
    G.strikes++;
    hostEv({ e: "strike", n: G.strikes, reason });
    if (G.strikes >= 3) hostBoom("3 yanlış yapıldı!");
  }
  function hostSolve(i) {
    G.mods[i].solved = true;
    hostEv({ e: "solve", mod: i });
    if (G.mods.every((m) => m.solved)) { G.phase = "win"; hostEv({ e: "win", level: G.level, left: Math.ceil(G.timeLeft) }); hostSnap(); }
  }
  function hostBoom(reason) {
    if (G.phase !== "play") return;
    G.phase = "boom";
    hostEv({ e: "boom", reason });
    hostSnap();
  }
  function hostHandle(role, m) {
    if (!G || !role || !m) return;
    const P = poses[role];
    if (m.t === "act") hostAct(role, m);
    else if (m.t === "pick") {
      const it = G.items.find((i) => i.id === m.id);
      if (!it || it.holder || G.items.some((i) => i.holder === role)) return;
      if (Math.hypot(it.x - P.x, it.z - P.z) > 3.2) return;
      it.holder = role; it.moving = false;
    } else if (m.t === "drop" || m.t === "throw") {
      const it = G.items.find((i) => i.holder === role);
      if (!it) return;
      it.holder = ""; it.moving = true; it.thrower = role; it.throwAt = now();
      const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw);
      it.x = P.x + fx * 0.45; it.z = P.z + fz * 0.45; it.y = 1.3;
      if (m.t === "throw") {
        const cp = Math.cos(P.pitch), sp = Math.sin(P.pitch);
        const v = 8.5;
        it.vx = fx * cp * v; it.vz = fz * cp * v; it.vy = sp * v + 1.6;
        it.y = 1.55;
        hostEv({ e: "throw", r: role });
      } else { it.vx = fx * 0.5; it.vz = fz * 0.5; it.vy = 0; }
    } else if (m.t === "shoo") {
      if (role === "kor") chickenShoo(true);
    } else if (m.t === "crack") {
      const i = G.eggs.findIndex((e) => e.id === m.id);
      if (i < 0) return;
      const e = G.eggs[i]; G.eggs.splice(i, 1);
      G.chicks.push({ id: ++G.idSeq, x: e.x, z: e.z, y: e.y, off: rand(0, Math.PI * 2), hop: rand(0, 6) });
      hostEv({ e: "crack", r: role });
    } else if (m.t === "slap") {
      const t = now();
      if (t - (G.slapAt[role] || 0) < 4.5) return;
      if (m.target === "chicken") {
        const c = G.chicken;
        if (Math.hypot(c.x - P.x, c.z - P.z) > 2.4 || c.mode === 6) return;
        G.slapAt[role] = t;
        c.mode = 6; c.target = role; c.t = 5; c.mod = -1;
        hostEv({ e: "jealous", from: role });
      } else if (ROLES.includes(m.target) && m.target !== role) {
        const T = poses[m.target];
        if (Math.hypot(T.x - P.x, T.z - P.z) > 2.4) return;
        G.slapAt[role] = t;
        hostEv({ e: "slap", from: role, to: m.target });
      }
    }
  }
  function hostAct(role, m) {
    if (role !== "kor" || G.phase !== "play") return;
    const mod = G.mods[m.mod];
    if (!mod) return;
    if (m.part === "button" && m.kind === "release") {
      if (!mod.holding) return;
      mod.holding = false;
      const held = now() - mod.pressAt;
      const tapped = held < 0.6;
      let ok;
      if (!mod.hold) ok = tapped;
      else if (tapped) ok = false;
      else {
        const into = (held - 0.6) % 1.5;
        const cur = CYCLE[Math.floor((held - 0.6) / 1.5) % 4];
        const prev = CYCLE[(Math.floor((held - 0.6) / 1.5) + 3) % 4];
        ok = cur === mod.rel || (into < 0.35 && held > 2.1 && prev === mod.rel);
      }
      mod.cyc = -1;
      if (mod.solved) return;
      if (ok) hostSolve(m.mod); else hostStrike(tapped ? "Düğmeye bas-bırak yapıldı" : "Düğme yanlış renkte bırakıldı");
      return;
    }
    if (mod.solved) return;
    if (G.chicken.mode === 2 && G.chicken.mod === m.mod) { hostEv({ e: "blocked", mod: m.mod }); return; }
    if (mod.type === "kablo" && m.part === "wire") {
      const j = m.idx | 0;
      if (j < 0 || j >= mod.colors.length || mod.cut[j]) return;
      mod.cut[j] = 1; hostEv({ e: "snip" });
      if (j === mod.sol) hostSolve(m.mod); else hostStrike("Yanlış kablo kesildi");
    } else if (mod.type === "dugme" && m.part === "button" && m.kind === "press") {
      if (mod.holding) return;
      mod.holding = true; mod.pressAt = now(); mod.cyc = -1;
    } else if (mod.type === "sembol" && m.part === "key") {
      const k = m.idx | 0;
      if (k < 0 || k > 3 || mod.pressed[k]) return;
      if (mod.syms[k] === mod.order[mod.p]) { mod.pressed[k] = 1; mod.p++; hostEv({ e: "key" }); if (mod.p >= 4) hostSolve(m.mod); }
      else hostStrike("Yanlış sembol tuşu");
    } else if (mod.type === "ses" && m.part === "listen") {
      const t = now(); if (t - G.listenAt < 1.0 + mod.count * 0.4) return;
      G.listenAt = t; hostEv({ e: "beep", count: mod.count, pitch: mod.pitch });
    } else if (mod.type === "ses" && m.part === "lever") {
      const k = m.idx | 0;
      if (k < 0 || k > 2 || mod.pulled >= 0) return;
      mod.pulled = k; mod.pullT = 0.8; hostEv({ e: "lever" });
      if (mod.letters[k] === mod.ans) { mod.won = k; hostSolve(m.mod); } else hostStrike("Yanlış kol çekildi");
    }
  }
  function chickenShoo(byBip) {
    const c = G.chicken;
    if (c.mode === 3 || c.mode === 5 || c.mode === 6) return;
    if ((c.mode === 2 || c.mode === 0) && byBip && Math.random() < 0.4 && G.eggs.length < 2 && G.chicks.length < 6) {
      G.eggs.push({ id: ++G.idSeq, x: c.x, y: c.y, z: c.z });
      hostEv({ e: "egg" });
    }
    const a = rand(0, Math.PI * 2), d = rand(2.4, 4.8);
    startFlight(c, Math.cos(a) * d, 0, Math.sin(a) * d * 0.9, 3);
    c.mod = -1;
    hostEv({ e: "cluck", n: 6 });
  }
  function startFlight(c, x, y, z, mode) { c.fx = c.x; c.fy = c.y; c.fz = c.z; c.tx = x; c.ty = y; c.tz = z; c.ft = 0; c.mode = mode; }
  function randomRoost() {
    const side = ri(4);
    if (side === 0) return [rand(-0.9, 0.9), 0.62];
    if (side === 1) return [rand(-0.9, 0.9), -0.62];
    if (side === 2) return [-0.88, rand(-0.6, 0.6)];
    return [0.88, rand(-0.6, 0.6)];
  }
  function hostChicken(dt) {
    const c = G.chicken;
    const walkTo = (tx, tz, speed) => {
      const dx = tx - c.x, dz = tz - c.z, d = Math.hypot(dx, dz);
      if (d < 0.03) return true;
      const s = Math.min(d, speed * dt); c.x += dx / d * s; c.z += dz / d * s; return false;
    };
    c.clT -= dt;
    if (c.mode === 0) {
      c.y = surfaceAt(c.x, c.z, 1.2);
      if (walkTo(c.tx, c.tz, 0.35)) { c.t -= dt; if (c.t <= 0) { const [x, z] = randomRoost(); c.tx = x; c.tz = z; c.t = rand(1, 3); } }
      if (G.phase === "play") c.nextSit -= dt;
      if (c.nextSit <= 0) {
        const free = G.mods.map((m, i) => i).filter((i) => !G.mods[i].solved);
        if (free.length) { c.mod = pick(free); const sl = SLOTS[G.mods[c.mod].slot]; c.tx = sl[0]; c.tz = sl[1]; c.mode = 1; hostEv({ e: "cluck", n: 3 }); }
        else c.nextSit = 10;
      }
    } else if (c.mode === 1) {
      c.y = surfaceAt(c.x, c.z, 1.2) + (Math.abs(c.x) <= 0.65 && Math.abs(c.z) <= 0.5 ? 0.03 : 0);
      if (G.mods[c.mod]?.solved) { c.mode = 0; c.nextSit = rand(12, 20); c.mod = -1; }
      else if (walkTo(c.tx, c.tz, 0.45)) { c.mode = 2; c.y = REACTOR_TOP + 0.05; hostEv({ e: "cluck", n: 4 }); }
    } else if (c.mode === 2) {
      if (c.clT <= 0) { c.clT = rand(5, 9); hostEv({ e: "cluck", n: 2 }); }
      if (G.phase !== "play" || G.mods[c.mod]?.solved) { c.mode = 0; c.mod = -1; c.nextSit = rand(15, 25); }
    } else if (c.mode === 3 || c.mode === 5) {
      c.ft += dt / 1.1;
      const p = Math.min(1, c.ft);
      c.x = lerp(c.fx, c.tx, p); c.z = lerp(c.fz, c.tz, p); c.y = lerp(c.fy, c.ty, p) + Math.sin(p * Math.PI) * 1.1;
      if (p >= 1) {
        if (c.mode === 3) { c.mode = 4; c.t = rand(12, 18); c.wt = 0; }
        else { c.mode = 0; c.nextSit = rand(15, 25); c.t = 1; }
      }
    } else if (c.mode === 4) {
      c.y = 0; c.t -= dt; c.wt = (c.wt || 0) - dt;
      if (c.wt <= 0 || walkTo(c.tx, c.tz, 0.6)) {
        if (c.wt <= 0) { const a = rand(0, Math.PI * 2), d = rand(1.6, 5); c.tx = clamp(Math.cos(a) * d, -5.5, 5.5); c.tz = clamp(Math.sin(a) * d, -4, 5.5); c.wt = rand(2, 4); }
      }
      if (c.t <= 0) { const [x, z] = randomRoost(); startFlight(c, x, 0.9, z, 5); }
    } else if (c.mode === 6) {
      const T = poses[c.target];
      c.x = T.x; c.z = T.z; c.y = 1.86;
      c.t -= dt;
      if (c.clT <= 0) { c.clT = 1.2; hostEv({ e: "cluck", n: 5 }); }
      if (c.t <= 0) { const a = rand(0, Math.PI * 2); startFlight(c, Math.cos(a) * 3.5, 0, Math.sin(a) * 3.5, 3); }
    }
  }
  function hostItems(dt) {
    const t = now();
    for (const it of G.items) {
      if (it.holder) { const P = poses[it.holder]; it.x = P.x; it.z = P.z; it.y = 1.2; it.restT = 0; continue; }
      if (!it.moving) {
        // kimse yürüyemediği için yerde kalan eşya 4 saniye sonra rafına döner
        const h = it.home;
        if (Math.hypot(it.x - h.x, it.y - h.y, it.z - h.z) > 0.05) { it.restT += dt; if (it.restT > 4) { it.x = h.x; it.y = h.y; it.z = h.z; it.restT = 0; } }
        continue;
      }
      it.restT = 0;
      const py = it.y;
      it.vy -= 9.8 * dt;
      it.x += it.vx * dt; it.y += it.vy * dt; it.z += it.vz * dt;
      it.ry += dt * 12 * Math.min(1, Math.hypot(it.vx, it.vz));
      if (it.x < -5.85 || it.x > 5.85) { it.x = clamp(it.x, -5.85, 5.85); it.vx *= -0.4; }
      if (it.z < -5.85 || it.z > 5.85) { it.z = clamp(it.z, -5.85, 5.85); it.vz *= -0.4; }
      if (it.y > 3.1) { it.y = 3.1; it.vy *= -0.3; }
      const sy = surfaceAt(it.x, it.z, py + 0.02);
      if (it.y <= sy) {
        it.y = sy;
        if (Math.abs(it.vy) > 1.2) { it.vy = -it.vy * 0.3; it.vx *= 0.6; it.vz *= 0.6; }
        else { const fr = Math.pow(0.8, dt * 60); it.vy = 0; it.vx *= fr; it.vz *= fr; if (Math.hypot(it.vx, it.vz) < 0.15) { it.vx = it.vz = 0; it.moving = false; } }
      }
      const sp = Math.hypot(it.vx, it.vy, it.vz);
      if (sp > 2.5) {
        for (const r of ROLES) {
          if (r === it.thrower && t - it.throwAt < 0.6) continue;
          const P = poses[r];
          if (Math.hypot(it.x - P.x, it.y + 0.08 - 1.62, it.z - P.z) < 0.34) {
            hostEv({ e: "bonk", to: r, color: it.color, kind: it.kind, from: it.thrower });
            it.vx *= -0.3; it.vz *= -0.3; it.vy = 1.5;
            break;
          }
        }
        const c = G.chicken;
        if ((c.mode === 0 || c.mode === 2 || c.mode === 4) && Math.hypot(it.x - c.x, it.y - c.y - 0.12, it.z - c.z) < 0.25) chickenShoo(false);
      }
    }
  }
  function hostChicks(dt) {
    const B = poses.kor;
    for (const ch of G.chicks) {
      const tx = B.x + Math.cos(ch.off) * 0.6, tz = B.z + Math.sin(ch.off) * 0.6;
      const dx = tx - ch.x, dz = tz - ch.z, d = Math.hypot(dx, dz);
      if (d > 0.05) { const s = Math.min(d, 1.6 * dt); ch.x += dx / d * s; ch.z += dz / d * s; }
      ch.hop += dt * 10;
      const base = surfaceAt(ch.x, ch.z, ch.y + 0.05);
      ch.y = Math.max(base, ch.y - dt * 2.5);
      ch.off += dt * 0.25;
    }
  }
  function hostUpdate(dt) {
    if (!G) return;
    if (G.phase === "play") {
      G.timeLeft -= dt;
      if (G.timeLeft <= 0) { G.timeLeft = 0; hostBoom("Süre bitti!"); }
    }
    for (const m of G.mods) {
      if (m.type === "dugme" && m.holding) { const el = now() - m.pressAt; m.cyc = el > 0.6 ? Math.floor((el - 0.6) / 1.5) % 4 : -1; }
      if (m.type === "ses" && m.pulled >= 0 && !m.solved) { m.pullT -= dt; if (m.pullT <= 0) m.pulled = -1; }
    }
    hostChicken(dt);
    hostItems(dt);
    hostChicks(dt);
    G.snapT -= dt;
    if (G.snapT <= 0) { G.snapT = 0.1; hostSnap(); }
  }
  function hostSnap() {
    const c = G.chicken;
    bcast({
      t: "snap", tl: Math.round(G.timeLeft * 10) / 10, st: G.strikes, ph: G.phase,
      md: G.mods.map(dynMod),
      ck: [r2(c.x), r2(c.y), r2(c.z), c.mode],
      it: G.items.map((i) => [i.id, r2(i.x), r2(i.y), r2(i.z), r2(i.ry), i.holder, i.moving ? 1 : 0]),
      eg: G.eggs.map((e) => [e.id, r2(e.x), r2(e.y), r2(e.z)]),
      ch: G.chicks.map((k) => [k.id, r2(k.x), r2(k.y + Math.abs(Math.sin(k.hop)) * 0.05), r2(k.z)]),
    });
  }

  // ---------------------------------------------------------------- ağ
  function toHost(msg) { if (S.isHost) hostHandle(S.myRole, msg); else wsSend({ type: "to-host", data: msg }); }
  function bcast(msg) { if (!S.solo) wsSend({ type: "broadcast", data: msg }); onBroadcast(msg); }
  function share(msg) { if (!S.solo) wsSend({ type: "share", data: msg }); }
  function wsSend(o) { if (S.ws && S.ws.readyState === 1) S.ws.send(JSON.stringify(o)); }
  function wsConnect(onOpen) {
    if (S.ws) { try { S.ws.close(); } catch {} }
    const ws = new WebSocket((location.protocol === "https:" ? "wss://" : "ws://") + location.host + "/uc-robot");
    S.ws = ws;
    ws.onopen = onOpen;
    ws.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch { return; } onWs(m); };
    ws.onerror = () => { $("menuErr").textContent = "Sunucuya bağlanılamadı."; };
    ws.onclose = () => { if (S.ws === ws && S.mode !== "menu") backToMenu("Bağlantı koptu."); };
  }
  function onWs(m) {
    if (m.type === "joined") { S.myId = m.id; S.code = m.code; showScreen("lobby"); S.mode = "lobby"; }
    else if (m.type === "lobby") onLobby(m);
    else if (m.type === "error") {
      const t = { "room-not-found": "Böyle bir oda yok.", "room-full": "Oda dolu (3 kişi).", "in-game": "Bu odada oyun başladı." }[m.code] || "Hata.";
      $("menuErr").textContent = t; $("lobbyErr").textContent = t;
    } else if (m.type === "closed") backToMenu("Odayı kuran oyuncu çıktı.");
    else if (m.type === "to-host") { if (S.isHost) hostHandle(S.roleOf[m.from], m.data); }
    else if (m.type === "broadcast") onBroadcast(m.data);
    else if (m.type === "share") onShare(m.data);
  }
  function onLobby(m) {
    S.lobby = m; S.isHost = m.host === S.myId;
    S.roleOf = {};
    for (const r of ROLES) S.names[r] = RINFO[r].name;
    for (const p of m.players) { if (p.role) { S.roleOf[p.id] = p.role; S.names[p.role] = p.nickname; } }
    const mine = m.players.find((p) => p.id === S.myId);
    if (mine && mine.role) S.myRole = mine.role;
    if (m.phase === "play" && S.mode === "lobby") { enterGame(); if (S.isHost) hostNewLevel(1); return; }
    if (m.phase === "lobby" && S.mode === "game") { exitGame(); showScreen("lobby"); S.mode = "lobby"; $("lobbyErr").textContent = "Lobiye dönüldü."; }
    renderLobby();
  }
  function renderLobby() {
    const m = S.lobby; if (!m) return;
    $("lobbyCode").textContent = m.code;
    document.querySelectorAll(".role").forEach((el) => {
      const r = el.dataset.r; const p = m.players.find((x) => x.role === r);
      el.classList.toggle("taken", !!p); el.classList.toggle("mine", !!p && p.id === S.myId);
      el.querySelector(".who").textContent = p ? (p.id === S.myId ? `Sen (${p.nickname})` : p.nickname) : "boş — tıkla seç";
    });
    $("plist").textContent = `Odadakiler (${m.players.length}/3): ` + m.players.map((p) => p.nickname + (p.id === m.host ? " 👑" : "")).join(", ");
    const ready = m.players.length === 3 && new Set(m.players.map((p) => p.role).filter(Boolean)).size === 3;
    $("btnStart").disabled = !(S.isHost && ready);
    $("btnStart").textContent = S.isHost ? (ready ? "Başlat!" : "3 kişi + 3 robot gerekli") : "Odayı kuran başlatacak";
  }

  function onShare(d) {
    if (!d || !ROLES.includes(d.r) || d.r === S.myRole) return;
    if (d.t === "pose") { const P = poses[d.r]; P.x = +d.x || 0; P.z = +d.z || 0; P.yaw = +d.yaw || 0; P.pitch = +d.pitch || 0; }
    else if (d.t === "gest") startGesture(d.r, d.g);
    else if (d.t === "chat") addChat(d.r, String(d.text || "").slice(0, 120));
  }

  // ---------------------------------------------------------------- yayın işleyici (herkes)
  function onBroadcast(d) {
    if (!d) return;
    if (d.t === "setup") applySetup(d);
    else if (d.t === "snap") applySnap(d);
    else if (d.t === "ev") applyEv(d);
  }
  function applySetup(d) {
    CL.level = d.level; CL.serial = d.serial; CL.mods = d.mods; CL.dyn = d.mods.map(() => ({ s: 0 }));
    CL.phase = "play"; CL.strikes = 0; CL.timeLeft = d.level >= 4 ? 240 : 300; CL.beepUntil = 0;
    buildModules(d.mods);
    for (const it of d.items) if (!itemMeshes.has(it.id)) itemMeshes.set(it.id, makeItem(it.kind === "sise" ? "sise" : "tornavida", it.color));
    hideEnd(); $("soot").style.opacity = 0;
    me.shake = 0;
    refreshPicks();
    $("levelTag").textContent = `Seviye ${d.level}`;
    toast(`Seviye ${d.level}: ${d.mods.length} modül — reaktörü durdurun!`, 3);
    drawDisplay();
  }
  function applySnap(d) {
    CL.timeLeft = d.tl; CL.strikes = d.st; CL.dyn = d.md;
    if (CL.phase !== d.ph) CL.phase = d.ph;
    chicken.target.set(d.ck[0], d.ck[1], d.ck[2]); chicken.mode = d.ck[3];
    let changed = false;
    for (const [id, x, y, z, ry, holder, moving] of d.it) {
      const it = itemMeshes.get(id); if (!it) continue;
      if (it.holder !== holder) changed = true;
      it.holder = holder; it.target.set(x, y, z); it.spin = ry; it.moving = !!moving;
      if (it.first) { it.disp.set(x, y, z); it.first = false; }
    }
    const eggIds = new Set(d.eg.map((e) => e[0]));
    for (const [id, m] of eggMeshes) if (!eggIds.has(id)) { scene.remove(m); eggMeshes.delete(id); changed = true; }
    for (const [id, x, y, z] of d.eg) { if (!eggMeshes.has(id)) { eggMeshes.set(id, makeEgg()); changed = true; } eggMeshes.get(id).position.set(x, y + 0.05, z); }
    const chIds = new Set(d.ch.map((c) => c[0]));
    for (const [id, c] of chickMeshes) if (!chIds.has(id)) { scene.remove(c.g); chickMeshes.delete(id); }
    for (const [id, x, y, z] of d.ch) {
      if (!chickMeshes.has(id)) chickMeshes.set(id, makeChick());
      const c = chickMeshes.get(id); c.target.set(x, y, z); if (c.first) { c.disp.set(x, y, z); c.first = false; }
    }
    if (changed) refreshPicks();
    const sec = Math.ceil(CL.timeLeft);
    if (CL.phase === "play" && sec !== CL.lastTickSec) { CL.lastTickSec = sec; sfx.tick(sec <= 30); if (sec <= 30 && sec > 0) setTimeout(() => sfx.tick(true), 500); }
  }
  const nm = (r) => RINFO[r].name;
  function applyEv(d) {
    const blind = S.myRole === "kor";
    switch (d.e) {
      case "strike":
        sfx.buzz(); flash("#ff2030"); me.shake = Math.max(me.shake, 0.4);
        toast(`❌ YANLIŞ! (${d.n}/3) — ${d.reason}`, 2.5);
        break;
      case "solve": sfx.ding(); toast("✅ Modül tamam!", 2); break;
      case "snip": sfx.snip(); break;
      case "key": case "lever": sfx.click(); break;
      case "beep":
        CL.beepUntil = now() + 0.4 + d.count * 0.4;
        if (S.myRole === "sagir") toast("🔇 Reaktör bir şeyler çalıyor... ama sen duyamıyorsun!", 2.5);
        else sfx.beeps(d.count, d.pitch);
        break;
      case "blocked": if (S.myRole === "kor") toast("🐔 Bir şey bu modülün üstünde oturuyor! Önce onu kovala.", 2.5); sfx.cluck(3); break;
      case "throw": robots[d.r].throwT = 0.35; sfx.whoosh(); break;
      case "bonk": {
        sfx.bonk(); robots[d.to].spinT = 1.6;
        if (d.to === S.myRole) {
          me.shake = 0.5;
          const thing = `${COLORS[d.color].ad.toLowerCase()} ${d.kind === "sise" ? "şişe" : "tornavida"}`;
          toast(blind ? "💫 BONK! Kafana bir şey çarptı!" : `💫 BONK! Kafana ${thing} çarptı!`, 2.5);
        }
        break;
      }
      case "slap":
        sfx.slap(); robots[d.from].slapT = 0.4; robots[d.to].spinT = 2;
        if (d.to === S.myRole) { me.shake = 0.6; toast(`👋 ŞAPP! ${nm(d.from)} kafana tokat attı!`, 2.2); }
        break;
      case "cluck": sfx.cluck(d.n || 3); break;
      case "egg": toast("🥚 Gıdık bir yumurta bıraktı!", 2.5); sfx.cluck(4); break;
      case "crack": sfx.crack(); setTimeout(sfx.peep, 200); toast("🐣 Civciv çıktı! Bip'in peşinden gidiyor.", 2.5); break;
      case "jealous":
        sfx.cluck(8); robots[d.from].slapT = 0.4;
        if (d.from === S.myRole) { $("feathers").classList.remove("hidden"); setTimeout(() => $("feathers").classList.add("hidden"), 5000); }
        else toast(`🐔 Gıdık kıskandı ve ${nm(d.from)}'in kafasına oturdu!`, 2.5);
        break;
      case "win":
        CL.phase = "win"; sfx.win();
        showEnd("🎉 REAKTÖR SOĞUDU!", `Seviye ${d.level} geçildi! ${d.left} saniye kalmıştı.`, "win");
        break;
      case "boom":
        CL.phase = "boom"; sfx.boom(); flash("#ffffff"); me.shake = 1.4; $("soot").style.opacity = 1;
        showEnd("💥 BOOM!", `${d.reason} Robotlar kapkara oldu...`, "boom");
        break;
    }
  }

  // ---------------------------------------------------------------- arayüz
  function showScreen(id) { for (const s of ["menu", "lobby"]) $(s).classList.toggle("hidden", s !== id); }
  let toastTimer = 0;
  function toast(text, sec = 2) { const el = $("toast"); el.textContent = text; el.style.opacity = 1; clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.style.opacity = 0; }, sec * 1000); }
  function flash(color) { const f = $("flash"); f.style.transition = "none"; f.style.background = color; f.style.opacity = 0.55; requestAnimationFrame(() => { f.style.transition = "opacity .6s"; f.style.opacity = 0; }); }
  function addChat(role, text) {
    if (!text) return;
    if (S.myRole === "sagir" && role !== S.myRole) return; // sağır duyamaz
    const div = document.createElement("div");
    const who = role === S.myRole ? `${RINFO[role].name} (sen)` : RINFO[role].name;
    div.innerHTML = `<b style="color:${RINFO[role].css}">${who}:</b>`;
    div.appendChild(document.createTextNode(text));
    const log = $("chatLog"); log.appendChild(div);
    while (log.children.length > 8) log.removeChild(log.firstChild);
    setTimeout(() => { div.style.opacity = 0; setTimeout(() => div.remove(), 1000); }, 14000);
    if (role !== S.myRole) sfx.click();
  }
  function showEnd(big, text, kind) {
    if (document.pointerLockElement) document.exitPointerLock();
    $("endBig").textContent = big; $("endText").textContent = text;
    const btns = $("endBtns"); btns.innerHTML = "";
    const add = (label, cls, fn) => { const b = document.createElement("button"); b.textContent = label; if (cls) b.className = cls; b.onclick = fn; btns.appendChild(b); };
    if (S.isHost) {
      if (kind === "win") add(CL.level >= 3 ? "Zor reaktör (4:00)" : "Sonraki seviye", "primary", () => hostNewLevel(CL.level + 1));
      else add("Tekrar dene", "primary", () => hostNewLevel(CL.level));
      add(S.solo ? "Menüye dön" : "Lobiye dön", "", () => { if (S.solo) backToMenu(""); else wsSend({ type: "to-lobby" }); });
    } else {
      const p = document.createElement("div"); p.className = "sub"; p.textContent = "Odayı kuran oyuncu devam ettirecek..."; btns.appendChild(p);
    }
    $("endPanel").classList.remove("hidden");
  }
  function hideEnd() { $("endPanel").classList.add("hidden"); }

  function applyRoleView() {
    const r = S.myRole, blind = r === "kor";
    scene.overrideMaterial = blind ? blindMat : null;
    scene.fog = blind ? fogBlind : fogNormal;
    scene.background = blind ? new THREE.Color(0x050505) : BG;
    canvas.style.filter = blind ? "blur(2.2px) contrast(0.8)" : "none";
    for (const l of labels) l.visible = !blind;
    for (const k of ROLES) robots[k].g.visible = k !== r;
    const noPanel = r === "dilsiz";
    cover.visible = noPanel; modGroup.visible = !noPanel; dispScreen.visible = !noPanel;
    $("vignette").classList.toggle("hidden", !blind);
    $("deafTag").classList.toggle("hidden", r !== "sagir");
    setDeaf(r === "sagir");
    $("roleCard").style.borderLeftColor = RINFO[r].css;
    $("roleTitle").textContent = ROLE_TEXT[r][0]; $("roleTitle").style.color = RINFO[r].css;
    $("roleText").innerHTML = ROLE_TEXT[r][1];
    $("timer").style.display = blind ? "none" : ""; $("strikes").style.display = blind ? "none" : "";
    const common = "Yerinden kıpırdayamazsın · <b>Fare</b> ile etrafına bak<br><b>Sağ tık</b> şişe/tornavida al · <b>Sol tık</b> fırlat<br><b>T</b> kafaya tokat · <b>M</b> müzik";
    const extra = { kor: "<b>Sol tık</b> kes / bas / çek (düğmeyi basılı tutabilirsin)<br><b>Enter</b> konuş", sagir: "<b>Enter</b> konuş (ama kimseyi duyamazsın)", dilsiz: "<b>Tab</b> basılı tut: işaret dili · <b>B</b> kitap" }[r];
    $("help").innerHTML = extra + "<br>" + common;
    if (r !== "dilsiz") closeBook();
    refreshPicks();
  }

  function enterGame() {
    S.mode = "game";
    showScreen("none");
    $("hud").classList.remove("hidden");
    $("soloBar").classList.toggle("hidden", !S.solo);
    $("chatLog").innerHTML = "";
    for (const r of ROLES) { const sp = RINFO[r].spawn; Object.assign(poses[r], { x: sp[0], z: sp[1], yaw: RINFO[r].yaw, pitch: RINFO[r].pitch }); robots[r].disp.x = sp[0]; robots[r].disp.z = sp[1]; setLabelText(r); }
    const P = poses[S.myRole]; Object.assign(me, { x: P.x, z: P.z, yaw: P.yaw, pitch: P.pitch, pressing: -1 });
    CL.phase = "wait";
    applyRoleView();
    musicStart();
    $("lockMsg").classList.remove("hidden");
    toast(S.isHost ? "Reaktör hazırlanıyor..." : "Odayı kuranın reaktörü bekleniyor...", 2);
  }
  function exitGame() {
    S.mode = "menu"; G = null; musicStop();
    if (document.pointerLockElement) document.exitPointerLock();
    $("hud").classList.add("hidden"); $("soloBar").classList.add("hidden"); $("lockMsg").classList.add("hidden");
    closeBook(); closeGestureMenu(false); hideEnd(); closeChat();
    scene.overrideMaterial = null; scene.fog = fogNormal; scene.background = BG; canvas.style.filter = "none";
    for (const l of labels) l.visible = true;
    for (const k of ROLES) robots[k].g.visible = true;
    cover.visible = false; modGroup.visible = true; dispScreen.visible = true;
    for (const [, it] of itemMeshes) scene.remove(it.g); itemMeshes.clear();
    for (const [, e] of eggMeshes) scene.remove(e); eggMeshes.clear();
    for (const [, c] of chickMeshes) scene.remove(c.g); chickMeshes.clear();
    buildModules([]); CL.serial = ""; CL.timeLeft = 300; CL.strikes = 0; CL.phase = "wait"; drawDisplay();
    $("soot").style.opacity = 0; $("feathers").classList.add("hidden");
    setDeaf(false);
  }
  function backToMenu(msg) {
    const wasWs = S.ws; S.ws = null;
    if (wasWs) { try { wasWs.close(); } catch {} }
    exitGame(); S.solo = false; S.isHost = false; S.lobby = null;
    showScreen("menu"); S.mode = "menu";
    $("menuErr").textContent = msg || "";
  }

  // ---------- kitap
  const BOOK = [
    ["Giriş", () => `<h2>📕 Reaktör Kurtarma Kitabı</h2>
      <p>Bu kitap sadece <b>TIK</b>'ta. Kitap Kabini'nden kontrol panelini <b>göremezsin</b> ve konuşamazsın! <b>Zıp</b> paneli ve seri numarasını chat'e yazar; sen kitaptan çözümü bulup Zıp'a işaret diliyle anlatırsın (<b>Tab</b>'a basılı tut). Zıp da Bip'e söyler.</p>
      <p>🎨 <b>Renk anlatmak için:</b> o renkteki şişeyi ya da tornavidayı <b>sağ tıkla al</b>, Zıp'ın kafasına <b>sol tıkla fırlat</b>!</p>
      <h3>Seri numarası</h3><p>Reaktörün arkasındaki ekranda yazar (ör. RX-K47); Zıp'tan iste. Bazı kurallar seri numarasının <b>son rakamına</b> bakar.</p>
      <h3>Kurallar</h3><ul><li>3 yanlışta reaktör patlar. 💥</li><li>Her şey <b>Bip'in durduğu taraftan</b> bakınca soldan sağa sayılır.</li>
      <li>Modülün köşesindeki lamba yeşil yanınca o modül tamamdır.</li><li>Gıdık bir modülün üstüne oturursa Bip onu tıklayıp kovalamalı. 🐔</li></ul>`],
    ["Kablolar", () => `<h2>✂️ Kablolar</h2><p>Kablolar soldan sağa sayılır (Bip'in tarafından bakınca). Sadece BİR kablo kesilir. Kural listesinde yukarıdan aşağı in, <b>ilk uyan</b> kuralı uygula.</p>
      <h3>3 kablo varsa</h3><ol><li>Hiç kırmızı yoksa → <b>ortadaki</b> kabloyu kes.</li><li>İlk kablo maviyse → <b>son</b> kabloyu kes.</li><li>Tam 2 kırmızı varsa → kırmızı <b>olmayan</b> kabloyu kes.</li><li>Hiçbiri değilse → <b>ilk</b> kabloyu kes.</li></ol>
      <h3>4 kablo varsa</h3><ol><li>2 veya daha fazla sarı varsa → <b>son sarı</b> kabloyu kes.</li><li>Seri no son rakamı çiftse → <b>3.</b> kabloyu kes.</li><li>Siyah kablo varsa → <b>ilk siyah</b> kabloyu kes.</li><li>Hiçbiri değilse → <b>2.</b> kabloyu kes.</li></ol>
      <h3>5 kablo varsa</h3><ol><li>Son kablo yeşilse → <b>4.</b> kabloyu kes.</li><li>Tam 1 kırmızı varsa → <b>kırmızıyı</b> kes.</li><li>Hiç beyaz yoksa → <b>ilk</b> kabloyu kes.</li><li>Hiçbiri değilse → <b>son</b> kabloyu kes.</li></ol>`],
    ["Büyük Düğme", () => `<h2>🔴 Büyük Düğme</h2><p>Düğmenin rengine ve üstündeki yazıya bak. İlk uyan kuralı uygula:</p>
      <ol><li>Düğme <b>mavi</b> ve yazısı <b>DUR</b> → bas ve hemen bırak.</li><li>Yazısı <b>TUT</b> → basılı tut.</li><li>Düğme <b>kırmızı</b> ve yazısı <b>BAS</b> → bas ve hemen bırak.</li><li>Seri no son rakamı <b>5 veya büyükse</b> → bas ve hemen bırak.</li><li>Hiçbiri değilse → basılı tut.</li></ol>
      <h3>Basılı tutarken</h3><p>Düğmenin yanındaki <b>şeridin</b> rengine bak. Bip basılı tutunca küçük <b>lamba</b> renk değiştirmeye başlar. Lamba şu renkteyken bırakın:</p>
      <table><tr><th>Şerit</th><th>Lamba bu renkteyken bırak</th></tr>
      <tr><td><span class="cbox" style="background:#f2f2f2"></span>Beyaz</td><td><span class="cbox" style="background:#2fbf4f"></span>Yeşil</td></tr>
      <tr><td><span class="cbox" style="background:#8e44d8"></span>Mor</td><td><span class="cbox" style="background:#2b6fe8"></span>Mavi</td></tr>
      <tr><td><span class="cbox" style="background:#ff8c1a"></span>Turuncu</td><td><span class="cbox" style="background:#e0313b"></span>Kırmızı</td></tr>
      <tr><td><span class="cbox" style="background:#ff6fb5"></span>Pembe</td><td><span class="cbox" style="background:#f2c81d"></span>Sarı</td></tr></table>
      <p>Lamba sırası: kırmızı → yeşil → mavi → sarı → tekrar...</p>`],
    ["Semboller", () => `<h2>★ Sembol Tuşları</h2><p>4 tuşun her birinde bir sembol var. Seri no son rakamı <b>tekse TEK</b>, <b>çiftse ÇİFT</b> sütununa bak. Tuşlara <b>en küçük sayıdan en büyüğe</b> doğru basın.</p>
      <table><tr><th>Sembol</th><th>Adı</th><th>TEK</th><th>ÇİFT</th></tr>${SYMS.map((s) => `<tr><td class="sym">${s[0]}</td><td>${s[1]}</td><td>${s[2]}</td><td>${s[3]}</td></tr>`).join("")}</table>
      <p>Tuşlar: sol üst, sağ üst, sol alt, sağ alt (Bip'in tarafından). "Parmakla göster" ile tuşu gösterebilirsin!</p>`],
    ["Bip Sesi", () => `<h2>🔊 Bip Sesi</h2><p>Bip <b>DİNLE</b> düğmesine basınca reaktör bipler. Sen ve Bip duyarsınız, Zıp duyamaz! Kaç bip oldu? Ses <b>ince (tiz)</b> mi <b>kalın</b> mı?</p>
      <table><tr><th></th><th>2 bip</th><th>3 bip</th><th>4 bip</th><th>5 bip</th></tr>
      <tr><th>İnce (tiz)</th><td>B</td><td>A</td><td>C</td><td>A</td></tr>
      <tr><th>Kalın</th><td>C</td><td>B</td><td>A</td><td>B</td></tr></table>
      <p>O harfli <b>kolu</b> çekin. Harfler kolların önünde yazar ve <b>her seferinde yerleri karışır!</b> Zıp harfleri görür. A=1, B=2, C=3 diye parmakla gösterebilirsin.</p>`],
    ["İşaret Dili", () => `<h2>🙌 İşaret Dili</h2><p><b>Tab</b>'a basılı tut, fareyi hareketle seç, Tab'ı bırak. Diğer robotlar senin hareketini görür ama yazısını görmez!</p>
      <table>${[0, 6, 12].map((a) => `<tr>${GESTS.slice(a, a + 6).map((g) => `<td><div style="font-size:22px">${g.i}</div>${g.l}</td>`).join("")}</tr>`).join("")}</table>
      <p>👍 <b>Parmakla göster:</b> nereye bakıyorsan robotun oraya işaret eder.</p>`],
  ];
  let bookTab = 0;
  function renderBook() {
    $("bookTabs").innerHTML = BOOK.map((b, i) => `<button class="${i === bookTab ? "on" : ""}" data-i="${i}">${b[0]}</button>`).join("");
    $("bookPage").innerHTML = BOOK[bookTab][1]();
  }
  $("bookTabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { bookTab = +b.dataset.i; renderBook(); } });
  function openBook() { me.bookOpen = true; renderBook(); $("book").classList.remove("hidden"); if (document.pointerLockElement) document.exitPointerLock(); }
  function closeBook() { me.bookOpen = false; $("book").classList.add("hidden"); }
  $("bookClose").onclick = closeBook;

  // ---------- işaret dili menüsü
  const gMenu = $("gMenu"), gCursor = $("gCursor");
  gMenu.innerHTML = `<div class="title">İşaret dili — fareyle seç, Tab'ı bırak</div>` + GESTS.map((g) => `<div class="g" data-g="${g.id}">${g.i}<small>${g.l}</small></div>`).join("");
  const gCells = [...gMenu.querySelectorAll(".g")];
  const gCur = { x: 0, y: 0, sel: null };
  function openGestureMenu() {
    me.menuOpen = true; gMenu.classList.remove("hidden"); gCursor.classList.remove("hidden");
    gCur.x = innerWidth / 2; gCur.y = innerHeight / 2; updateGCursor();
  }
  function updateGCursor() {
    const r = gMenu.getBoundingClientRect();
    gCur.x = clamp(gCur.x, r.left + 4, r.right - 4); gCur.y = clamp(gCur.y, r.top + 4, r.bottom - 4);
    gCursor.style.left = gCur.x + "px"; gCursor.style.top = gCur.y + "px";
    gCur.sel = null;
    for (const c of gCells) {
      const b = c.getBoundingClientRect();
      const on = gCur.x >= b.left && gCur.x <= b.right && gCur.y >= b.top && gCur.y <= b.bottom;
      c.classList.toggle("sel", on); if (on) gCur.sel = c.dataset.g;
    }
  }
  function closeGestureMenu(choose) {
    if (!me.menuOpen) return;
    me.menuOpen = false; gMenu.classList.add("hidden"); gCursor.classList.add("hidden");
    if (choose && gCur.sel) doGesture(gCur.sel);
  }
  function doGesture(g) {
    startGesture(S.myRole, g);
    share({ t: "gest", r: S.myRole, g });
    const info = GESTS.find((x) => x.id === g);
    const el = $("gestureNow"); el.textContent = `Hareket yapıyorsun: ${info.i} ${info.l}`; el.classList.remove("hidden");
    clearTimeout(doGesture.tm); doGesture.tm = setTimeout(() => el.classList.add("hidden"), g === "point" ? 5000 : 3500);
  }
  function startGesture(role, g) {
    if (!GESTS.some((x) => x.id === g)) return;
    const t = now(); robots[role].gest = { g, start: t, until: t + (g === "point" ? 5 : 3.5) };
  }

  // ---------- chat
  function openChat() {
    if (S.myRole === "dilsiz") { toast("🔈 Hoparlörün bozuk, konuşamazsın! Tab: işaret dili", 2.5); return; }
    me.chatOpen = true; const inp = $("chatInput"); inp.classList.remove("hidden"); inp.value = "";
    if (document.pointerLockElement) document.exitPointerLock();
    setTimeout(() => inp.focus(), 0);
  }
  function closeChat() { me.chatOpen = false; const inp = $("chatInput"); inp.classList.add("hidden"); inp.blur(); }
  $("chatInput").addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "Enter") {
      const text = e.target.value.trim().slice(0, 120);
      if (text) { addChat(S.myRole, text); share({ t: "chat", r: S.myRole, text }); }
      closeChat(); canvas.requestPointerLock();
    } else if (e.key === "Escape") closeChat();
  });

  // ---------------------------------------------------------------- girdi
  const keys = {};
  addEventListener("keydown", (e) => {
    if (S.mode !== "game" || document.activeElement === $("chatInput")) return;
    const k = e.key.toLowerCase();
    if (e.key === "Tab") {
      e.preventDefault();
      if (S.myRole === "dilsiz") { if (!me.menuOpen && !e.repeat) openGestureMenu(); }
      else if (!e.repeat) toast("Sadece Tık işaret dili kullanır.", 1.5);
      return;
    }
    keys[k] = true;
    if (e.repeat) return;
    if (k === "b") { if (S.myRole === "dilsiz") { if (me.bookOpen) closeBook(); else openBook(); } else toast("Kitap Tık'ta!", 1.5); }
    else if (e.key === "Enter") openChat();
    else if (k === "t") trySlap();
    else if (k === "m") { AU.musicOn = !AU.musicOn; toast(AU.musicOn ? "🎵 Müzik açık" : "🔇 Müzik kapalı", 1.2); }
    else if (S.solo && ["1", "2", "3"].includes(e.key)) switchSoloRole(ROLES[+e.key - 1]);
  });
  addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
    if (e.key === "Tab" && S.mode === "game") { e.preventDefault(); closeGestureMenu(true); }
  });
  addEventListener("blur", () => { for (const k in keys) keys[k] = false; });
  canvas.addEventListener("click", () => {
    if (S.mode === "game" && !me.locked && !me.bookOpen && !me.chatOpen && $("endPanel").classList.contains("hidden")) { au(); canvas.requestPointerLock(); }
  });
  document.addEventListener("pointerlockchange", () => {
    me.locked = document.pointerLockElement === canvas;
    $("lockMsg").classList.toggle("hidden", me.locked || S.mode !== "game");
    if (!me.locked && me.pressing >= 0) releaseButton();
  });
  document.addEventListener("mousemove", (e) => {
    if (S.mode !== "game") return;
    if (me.menuOpen) {
      if (me.locked) { gCur.x += e.movementX; gCur.y += e.movementY; } else { gCur.x = e.clientX; gCur.y = e.clientY; }
      updateGCursor(); return;
    }
    if (!me.locked) return;
    me.yaw -= e.movementX * 0.0022;
    me.pitch = clamp(me.pitch - e.movementY * 0.0022, -1.35, 1.25);
  });
  document.addEventListener("contextmenu", (e) => { if (S.mode === "game") e.preventDefault(); });
  document.addEventListener("mousedown", (e) => {
    if (S.mode !== "game" || !me.locked) return;
    if (me.menuOpen) { if (e.button === 0) closeGestureMenu(true); return; }
    const held = heldItem();
    const hit = hover.pick;
    if (e.button === 0) {
      if (held) { toHost({ t: "throw" }); return; }
      if (!hit) return;
      if (hit.kind === "part") {
        if (S.myRole !== "kor") { if (S.myRole === "sagir") toast("Sadece Bip'in makas eli var!", 1.5); return; }
        if (CL.phase !== "play") return;
        if (hit.part === "button") { me.pressing = hit.mod; toHost({ t: "act", mod: hit.mod, part: "button", kind: "press" }); sfx.click(); }
        else { toHost({ t: "act", mod: hit.mod, part: hit.part, idx: hit.idx, kind: "click" }); if (hit.part === "listen") sfx.click(); }
      } else if (hit.kind === "chicken") {
        if (S.myRole === "kor") toHost({ t: "shoo" }); else toast("Gıdık'ı sadece Bip kovalayabilir! (T: tokat... dikkat, kıskanır!)", 2);
      } else if (hit.kind === "egg") toHost({ t: "crack", id: hit.id });
    } else if (e.button === 2) {
      if (held) toHost({ t: "drop" });
      else if (hit && hit.kind === "item") toHost({ t: "pick", id: hit.id });
    }
  });
  document.addEventListener("mouseup", (e) => { if (e.button === 0 && me.pressing >= 0) releaseButton(); });
  function releaseButton() { const m = me.pressing; me.pressing = -1; toHost({ t: "act", mod: m, part: "button", kind: "release" }); }
  function heldItem() { for (const [, it] of itemMeshes) if (it.holder === S.myRole) return it; return null; }
  function trySlap() {
    if (CL.phase === "wait") return;
    const t = now(); if (t < me.slapCd) { toast("Elin yoruldu, biraz bekle 😅", 1); return; }
    const fx = -Math.sin(me.yaw), fz = -Math.cos(me.yaw);
    let best = null, bd = 1.9;
    for (const r of ROLES) {
      if (r === S.myRole) continue;
      const P = poses[r], dx = P.x - me.x, dz = P.z - me.z, d = Math.hypot(dx, dz);
      if (d < bd && (dx * fx + dz * fz) / (d || 1) > 0.55) { bd = d; best = r; }
    }
    const c = chicken.disp, cd = Math.hypot(c.x - me.x, c.z - me.z);
    if (cd < Math.min(bd, 1.9) && ((c.x - me.x) * fx + (c.z - me.z) * fz) / (cd || 1) > 0.5 && chicken.mode !== 6 && chicken.mode !== 3 && chicken.mode !== 5) best = "chicken";
    robots[S.myRole].slapT = 0.4;
    if (!best) { toast("👋 Havaya tokat attın!", 1); me.slapCd = t + 1; return; }
    me.slapCd = t + 5;
    toHost({ t: "slap", target: best });
  }
  function switchSoloRole(r) {
    if (r === S.myRole) return;
    Object.assign(poses[S.myRole], { x: me.x, z: me.z, yaw: me.yaw, pitch: me.pitch });
    S.myRole = r;
    const P = poses[r]; Object.assign(me, { x: P.x, z: P.z, yaw: P.yaw, pitch: P.pitch });
    closeGestureMenu(false);
    applyRoleView();
    toast(`Artık ${RINFO[r].name} robotusun`, 1.5);
  }

  // ---------------------------------------------------------------- bakış (herkes kendi yerinde durur, yürümek yok)
  const ray = new THREE.Raycaster();
  const hover = { pick: null };
  const CENTER = new THREE.Vector2(0, 0);
  function findPick(o) { while (o) { if (o.userData && o.userData.pick) return o.userData.pick; o = o.parent; } return null; }
  function updateLocal(dt, t) {
    const sp0 = RINFO[S.myRole].spawn; me.x = sp0[0]; me.z = sp0[1];
    const P = poses[S.myRole]; P.x = me.x; P.z = me.z; P.yaw = me.yaw; P.pitch = me.pitch;
    if (t - me.lastPoseSent > 0.08) { me.lastPoseSent = t; share({ t: "pose", r: S.myRole, x: r2(me.x), z: r2(me.z), yaw: r2(me.yaw), pitch: r2(me.pitch) }); }
    // kamera
    let eyeY = 1.68, roll = 0;
    if (CL.phase === "boom") { eyeY = 0.35; roll = 0.9; }
    me.shake = Math.max(0, me.shake - dt);
    const sh = me.shake * 0.06;
    camera.position.set(me.x + (Math.random() - 0.5) * sh, eyeY + (Math.random() - 0.5) * sh, me.z + (Math.random() - 0.5) * sh);
    camera.rotation.set(me.pitch, me.yaw, lerp(camera.rotation.z, roll + (robots[S.myRole].spinT > 0 ? Math.sin(t * 14) * 0.08 : 0), 0.1));
    // hedef
    ray.setFromCamera(CENTER, camera); ray.far = 2.7;
    const hits = ray.intersectObjects(pickRoots, true);
    hover.pick = hits.length ? findPick(hits[0].object) : null;
    $("hint").textContent = hintText(hover.pick);
  }
  function hintText(p) {
    const held = heldItem(), blind = S.myRole === "kor";
    if (held) return "Sol tık: fırlat · Sağ tık: bırak";
    if (!p) return "";
    if (p.kind === "item") { const it = itemMeshes.get(p.id); if (!it) return ""; return blind ? "Sağ tık: al — bir şey" : `Sağ tık: al — ${COLORS[it.color].ad} ${it.kind === "sise" ? "şişe" : "tornavida"}`; }
    if (p.kind === "chicken") return blind ? "Sol tık: kovala! (tüylü bir şey)" : (S.myRole === "kor" ? "Sol tık: Gıdık'ı kovala!" : "🐔 Gıdık");
    if (p.kind === "egg") return "Sol tık: yumurtayı kır 🥚";
    if (p.kind === "part") {
      if (S.myRole !== "kor") return "";
      return { wire: "✋ Kablo — sol tık: kes", button: "✋ Büyük düğme — bas / basılı tut", key: "✋ Tuş — sol tık: bas", lever: "✋ Kol — sol tık: çek", listen: "✋ Küçük düğme — sol tık: bas" }[p.part] || "";
    }
    return "";
  }

  // ---------------------------------------------------------------- dünya güncellemesi
  const tmpV = new THREE.Vector3();
  let dispT = 0, peepT = 3;
  function updateWorld(dt, t) {
    for (const r of ROLES) animRobot(robots[r], dt, t);
    applyModDyn(t);
    // tavuk
    const ck = chicken;
    const prev = ck.disp.clone();
    ck.disp.lerp(ck.target, Math.min(1, dt * 10));
    const mv = ck.disp.clone().sub(prev);
    if (Math.hypot(mv.x, mv.z) > 0.002) ck.yaw = Math.atan2(-mv.x, -mv.z);
    if (ck.mode === 6) ck.yaw = robots[ROLES.find((r) => Math.hypot(poses[r].x - ck.disp.x, poses[r].z - ck.disp.z) < 0.3) || "kor"].disp.yaw;
    ck.g.position.copy(ck.disp); ck.g.rotation.y = ck.yaw;
    const flap = ck.mode === 3 || ck.mode === 5 || ck.mode === 6 ? Math.sin(t * 30) * 0.9 : (ck.mode === 2 ? 0.1 : Math.sin(t * 3) * 0.05);
    ck.wings[0].rotation.z = -flap; ck.wings[1].rotation.z = flap;
    ck.g.position.y += ck.mode === 0 || ck.mode === 4 ? Math.abs(Math.sin(t * 8)) * 0.015 : 0;
    // civcivler
    for (const [, c] of chickMeshes) {
      const p0 = c.disp.clone(); c.disp.lerp(c.target, Math.min(1, dt * 10)); c.g.position.copy(c.disp);
      const d = c.disp.clone().sub(p0); if (Math.hypot(d.x, d.z) > 0.001) c.g.rotation.y = Math.atan2(-d.x, -d.z);
    }
    if (chickMeshes.size) { peepT -= dt; if (peepT <= 0) { peepT = rand(1.5, 4); sfx.peep(); } }
    // eşyalar
    for (const [, it] of itemMeshes) {
      if (it.holder === S.myRole) {
        tmpV.set(0.26, -0.24, -0.5).applyMatrix4(camera.matrixWorld);
        it.g.position.copy(tmpV); it.g.rotation.set(me.pitch, me.yaw, 0, "YXZ"); it.inner.rotation.set(0.3, 0, -0.4);
      } else if (it.holder) {
        robots[it.holder].arms[1].hand.getWorldPosition(tmpV);
        it.g.position.copy(tmpV); it.g.rotation.set(0, robots[it.holder].disp.yaw, 0); it.inner.rotation.set(Math.PI, 0, 0);
        it.disp.copy(tmpV);
      } else {
        it.disp.lerp(it.target, Math.min(1, dt * 12));
        it.g.position.copy(it.disp); it.g.rotation.set(0, it.spin, 0);
        it.inner.rotation.set(it.moving ? it.spin * 2 : (it.kind === "tornavida" ? Math.PI / 2 : 0), 0, 0);
        it.inner.position.y = !it.moving && it.kind === "tornavida" ? 0.035 : 0;
      }
    }
    // çekirdek rengi ve alarm
    const frac = clamp(CL.timeLeft / 300, 0, 1);
    const hot = CL.phase === "win" ? 0 : 1 - frac;
    coreMat.color.setRGB(0.2 + hot * 0.8, 1 - hot * 0.75, 0.55 - hot * 0.45);
    coreMat.emissive.copy(coreMat.color).multiplyScalar(0.7);
    alarmLight.intensity = CL.phase === "play" && CL.timeLeft < 60 ? (Math.sin(t * 8) > 0 ? 1.4 : 0.2) : (CL.phase === "boom" ? 0.8 : 0);
    dispT -= dt; if (dispT <= 0) { dispT = 0.2; drawDisplay(); }
    // HUD süre
    const tl = Math.max(0, Math.ceil(CL.timeLeft));
    $("timer").textContent = `${Math.floor(tl / 60)}:${String(tl % 60).padStart(2, "0")}`;
    $("timer").style.color = tl <= 30 ? "#ff4a5a" : "";
    [...$("strikes").children].forEach((s, i) => s.classList.toggle("on", i < CL.strikes));
  }

  // ---------------------------------------------------------------- menü
  $("nick").value = localStorage.getItem("ucRobotNick") || "";
  const getNick = () => { const n = $("nick").value.trim().slice(0, 14) || "Robotçu"; localStorage.setItem("ucRobotNick", n); return n; };
  $("btnCreate").onclick = () => { au(); $("menuErr").textContent = ""; S.solo = false; const nick = getNick(); wsConnect(() => wsSend({ type: "create", nickname: nick })); };
  $("btnJoin").onclick = () => {
    au(); $("menuErr").textContent = "";
    const code = $("codeIn").value.trim().toUpperCase();
    if (code.length !== 4) { $("menuErr").textContent = "4 harfli oda kodunu yaz."; return; }
    S.solo = false; const nick = getNick(); wsConnect(() => wsSend({ type: "join", code, nickname: nick }));
  };
  $("codeIn").addEventListener("keydown", (e) => { if (e.key === "Enter") $("btnJoin").click(); });
  $("btnSolo").onclick = () => {
    au(); getNick();
    S.solo = true; S.isHost = true; S.myRole = "kor";
    for (const r of ROLES) S.names[r] = RINFO[r].name;
    enterGame(); hostNewLevel(1);
    toast("Deneme modu: 1-2-3 tuşlarıyla robot değiştir!", 3);
  };
  document.querySelectorAll(".role").forEach((el) => el.addEventListener("click", () => {
    const m = S.lobby; if (!m) return;
    const r = el.dataset.r, owner = m.players.find((p) => p.role === r);
    if (owner && owner.id === S.myId) wsSend({ type: "role", role: "" });
    else if (!owner) wsSend({ type: "role", role: r });
  }));
  $("btnStart").onclick = () => wsSend({ type: "start" });
  $("btnLeave").onclick = () => { wsSend({ type: "leave" }); backToMenu(""); };

  // ---------------------------------------------------------------- döngü
  buildModules([]); drawDisplay();
  let last = now();
  function frame() {
    requestAnimationFrame(frame);
    const t = now(); const dt = Math.min(0.05, t - last); last = t;
    if (S.mode === "game") {
      updateLocal(dt, t);
      if (S.isHost && G) hostUpdate(dt);
      updateWorld(dt, t);
    } else {
      const a = t * 0.12;
      camera.position.set(Math.sin(a) * 3.6, 2.3, Math.cos(a) * 3.6);
      camera.lookAt(0, 1.1, 0);
      for (const r of ROLES) animRobot(robots[r], dt, t);
      chicken.g.position.copy(chicken.disp); chicken.g.rotation.y = t;
      dispT -= dt; if (dispT <= 0) { dispT = 0.5; drawDisplay(); }
    }
    renderer.render(scene, camera);
  }
  frame();
  window.__ucRobot = { S, CL, poses, me, robots, get G() { return G; }, hostHandle, switchSoloRole, doGesture };
})();
