/*
 * Hakorocks Studio — ortak dil motoru (TR / EN).
 *
 * Her oyunun <head>'ine build sirasinda en basa eklenir (scripts/build-games.mjs).
 * Secilen dil localStorage'da "hakorocks-dil" anahtarinda durur; ayni alan adindaki
 * butun oyunlar ve site onu okur, kullanici tekrar degistirene kadar o dilde kalir.
 *
 * Ceviri, oyun kodunu degistirmeden ekrandaki metne uygulanir:
 *  - DOM metinleri ve bazi ozellikler (MutationObserver ile, sonradan gelenler dahil)
 *  - canvas fillText / strokeText / measureText (2D oyunlar, Three/Babylon yazi dokulari)
 *  - alert / confirm / prompt, document.title
 * Sozlukler HakoDil.add({ "Turkce": "English" }) ile eklenir. "{0}" yer tutuculu
 * anahtarlar kalip olarak eslesir. Yer ve kisi adlari sozluge konmaz, oldugu gibi kalir.
 */
(function () {
  "use strict";
  if (window.HakoDil) return;

  var KEY = "hakorocks-dil";
  var lang = "tr";
  try { lang = localStorage.getItem(KEY) === "en" ? "en" : "tr"; } catch (e) {}

  var exact = new Map();      // normal anahtar -> ceviri
  var upper = new Map();      // BUYUK HARF anahtar -> BUYUK HARF ceviri
  var patterns = [];          // { re, value }
  var phraseList = [];        // parca degisimi icin anahtarlar
  var phraseRe = null;
  var phraseMap = new Map();
  var dirty = true;
  var cache = new Map();
  var listeners = [];
  var missing = new Set();    // Ingilizce modda cevirisi bulunamayan Turkce metinler (HakoDil.eksik())

  function norm(s) { return s.replace(/\s+/g, " ").trim(); }
  function trUpper(s) { try { return s.toLocaleUpperCase("tr"); } catch (e) { return s.toUpperCase(); } }
  function trLower(s) { try { return s.toLocaleLowerCase("tr"); } catch (e) { return s.toLowerCase(); } }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function add(dict) {
    for (var k in dict) {
      if (!Object.prototype.hasOwnProperty.call(dict, k)) continue;
      var v = dict[k];
      if (typeof v !== "string") continue;
      var nk = norm(k);
      if (!nk || nk === v) continue;
      if (/\{\d+\}/.test(nk)) {
        var parts = nk.split(/(\{\d+\})/);
        var src = "^";
        var order = [];
        for (var i = 0; i < parts.length; i++) {
          var m = /^\{(\d+)\}$/.exec(parts[i]);
          if (m) { src += "(.+?)"; order.push(+m[1]); }
          else src += escRe(parts[i]).replace(/ /g, "\\s+");
        }
        src += "$";
        try { patterns.push({ re: new RegExp(src), order: order, value: v, len: nk.length }); } catch (e) {}
        continue;
      }
      exact.set(nk, v);
      var uk = trUpper(nk);
      if (uk !== nk) upper.set(uk, v.toUpperCase());
      var lk = trLower(nk);
      if (lk !== nk && !exact.has(lk)) exact.set(lk, v.toLowerCase());
      // Parca degisimine sadece Ingilizce bir kelimeyle karismayacak anahtarlar girer
      // ("Can", "Sol" gibi kisa ASCII kelimeler Ingilizce metni bozardi).
      if (nk.length >= 4 || /[^\x00-\x7f]/.test(nk)) {
        phraseList.push(nk);
        if (uk !== nk) phraseList.push(uk);
        if (lk !== nk && lk.charAt(0) !== nk.charAt(0)) phraseList.push(lk);
      }
    }
    dirty = true;
    cache.clear();
    if (lang === "en" && document.body) scheduleFull();
  }

  function build() {
    dirty = false;
    patterns.sort(function (a, b) { return b.len - a.len; });
    var list = phraseList.filter(function (p, i, arr) { return arr.indexOf(p) === i; });
    list.sort(function (a, b) { return b.length - a.length; });
    phraseMap = new Map();
    list.forEach(function (p) {
      var v = exact.get(p);
      if (v === undefined) v = upper.get(p);
      if (v !== undefined && !phraseMap.has(p)) phraseMap.set(p, v);
    });
    if (!list.length) { phraseRe = null; return; }
    try {
      // Kelime siniri sadece anahtarin harfle bitip basladigi uca konur: "vurdun! (" gibi
      // noktalamayla biten bir anahtarin ardindan rakam gelebilir.
      var W = /[\p{L}\p{N}]/u;
      phraseRe = new RegExp(list.map(function (p) {
        var body = escRe(p).replace(/ /g, "\\s+");
        if (W.test(p.charAt(0))) body = "(?<![\\p{L}\\p{N}])" + body;
        if (W.test(p.charAt(p.length - 1))) body += "(?![\\p{L}\\p{N}])";
        return body;
      }).join("|"), "gu");
    } catch (e) {
      phraseRe = null;
    }
  }

  function core(t, noPhrase) {
    var v = exact.get(t);
    if (v !== undefined) return v;
    v = upper.get(t);
    if (v !== undefined) return v;
    for (var i = 0; i < patterns.length; i++) {
      var p = patterns[i];
      var m = p.re.exec(t);
      if (m) {
        var out = p.value;
        for (var j = 0; j < p.order.length; j++) {
          var g = m[j + 1];
          out = out.split("{" + p.order[j] + "}").join(/^[\d\s.,:%+\-\/×x]*$/.test(g) ? g : translate(g));
        }
        return out;
      }
    }
    if (phraseRe && !noPhrase) {
      phraseRe.lastIndex = 0;
      if (phraseRe.test(t)) {
        phraseRe.lastIndex = 0;
        return t.replace(phraseRe, function (whole) {
          var val = phraseMap.get(norm(whole));
          return val === undefined ? whole : val;
        });
      }
    }
    return null;
  }

  function translate(s) {
    if (lang !== "en" || typeof s !== "string" || !s) return s;
    if (dirty) build();
    var hit = cache.get(s);
    if (hit !== undefined) return hit;
    var lead = s.match(/^\s*/)[0];
    var trail = s.slice(lead.length).match(/\s*$/)[0];
    var body = s.slice(lead.length, s.length - trail.length);
    var res = s;
    if (body && /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(body)) {
      var t = norm(body);
      var r = core(t, true);
      if (r === null && /\n/.test(body)) {
        var lines = body.split("\n");
        var changed = false;
        lines = lines.map(function (ln) {
          var x = translate(ln);
          if (x !== ln) changed = true;
          return x;
        });
        if (changed) r = lines.join("\n");
      }
      // Oyunlar cumleleri birlestirip tek metin yapiyor ("Cumle 1. Cumle 2! ..."): tamami sozlukte
      // yoksa cumle cumle cevir.
      if (r === null && /[.!?…]\s+\S/.test(t)) {
        var sents = t.split(/([.!?…]+["'”)]?\s+)/);
        var sChanged = false;
        for (var si = 0; si < sents.length; si += 2) {
          if (!sents[si]) continue;
          var punct = sents[si + 1] ? sents[si + 1].trim() : "";
          var sc = core(sents[si] + punct, true);
          if (sc === null) { var bare = core(sents[si], true); if (bare !== null) sc = bare + punct; }
          if (sc === null) sc = core(sents[si] + punct);
          if (sc !== null) { sents[si] = sc; if (sents[si + 1]) sents[si + 1] = " "; sChanged = true; }
        }
        if (sChanged) r = sents.join("").replace(/\s+$/, "");
      }
      // En son care: bilinen kelime ve kaliplari metnin icinde degistir
      if (r === null) r = core(t);
      if (r !== null) res = lead + r + trail;
      else if (/[çğıöşüÇĞİÖŞÜ]/.test(body) && missing.size < 2000) missing.add(norm(body));
    }
    if (cache.size > 8000) cache.clear();
    cache.set(s, res);
    return res;
  }

  /* ---------- DOM ---------- */
  var origText = new WeakMap();   // text node -> orijinal Turkce
  var lastSet = new WeakMap();    // text node -> bizim yazdigimiz
  var ATTRS = ["placeholder", "title", "aria-label", "alt", "data-tooltip"];
  var origAttr = new WeakMap();   // element -> {attr: orijinal}
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 0, SVG: 0 };

  function skipEl(el) {
    for (var n = el; n && n.nodeType === 1; n = n.parentNode) {
      if (SKIP[n.nodeName] === 1) return true;
      if (n.isContentEditable) return true;
      if (n.hasAttribute && (n.hasAttribute("data-no-ceviri") || n.getAttribute("translate") === "no")) return true;
      // Oyuncularin yazdigi sohbet mesajlari cevrilmez
      if (n.id && /^(chatLog|chatHistory|chat-log|chatMessages|messages)$/i.test(n.id)) return true;
    }
    return false;
  }

  function doText(node) {
    var cur = node.data;
    if (lastSet.get(node) === cur) return;   // kendi yazdigimiz
    var parent = node.parentNode;
    if (!parent || parent.nodeType !== 1 || skipEl(parent)) return;
    origText.set(node, cur);
    var out = translate(cur);
    if (out !== cur) {
      lastSet.set(node, out);
      node.data = out;
    } else {
      lastSet.delete(node);
    }
  }

  function doAttrs(el) {
    if (skipEl(el)) return;
    var store = origAttr.get(el);
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var cur = el.getAttribute(a);
      if (store && store["_" + a] === cur) continue;
      if (!store) { store = {}; origAttr.set(el, store); }
      store[a] = cur;
      var out = translate(cur);
      store["_" + a] = out;
      if (out !== cur) el.setAttribute(a, out);
    }
    if (el.nodeName === "INPUT" && /^(button|submit|reset)$/i.test(el.type) && el.value) {
      if (!store) { store = {}; origAttr.set(el, store); }
      if (store._value !== el.value) {
        store.value = el.value;
        var o2 = translate(el.value);
        store._value = o2;
        if (o2 !== el.value) el.value = o2;
      }
    }
  }

  /* Ic ice etiketlerle bolunmus cumleler (<p>... <b>Tab</b>'a basili tut ...</p>) parca parca
     cevrilince Ingilizce soz dizimi bozulur. Bunlar icin HakoDil.addHtml({ "ogenin duz metni":
     "<b>Ingilizce</b> HTML" }) ile ogenin tamami degistirilir. Sadece etkilesimsiz aciklama
     metinlerinde kullanilir (innerHTML degisince icteki dinleyiciler gider). */
  var htmlMap = new Map();
  var origHtml = new WeakMap();
  var HTML_TAGS = { P: 1, LI: 1, H1: 1, H2: 1, H3: 1, H4: 1, DIV: 1, SPAN: 1, LABEL: 1, SMALL: 1, TD: 1, DD: 1, DT: 1 };
  function doHtml(el) {
    if (!htmlMap.size || HTML_TAGS[el.nodeName] !== 1) return false;
    var tc = el.textContent;
    if (!tc || tc.length > 1500) return false;
    // <br> metne bosluk katmaz: anahtarlar bosluksuz karsilastirilir
    var key = tc.replace(/\s+/g, "");
    var val = htmlMap.get(key);
    if (val === undefined || skipEl(el)) return false;
    origHtml.set(el, { html: el.innerHTML, out: val });
    el.innerHTML = val;
    return true;
  }
  function addHtml(dict) {
    for (var k in dict) if (Object.prototype.hasOwnProperty.call(dict, k)) htmlMap.set(k.replace(/\s+/g, ""), dict[k]);
    if (lang === "en" && document.body) scheduleFull();
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) {
      if (SKIP[root.nodeName] === 1) return;
      if (doHtml(root)) return;
      doAttrs(root);
    }
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    var n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) doText(n);
      else if (SKIP[n.nodeName] === 1) { /* icine girmeyiz; walker devam eder, doText skipEl ile eler */ }
      else if (doHtml(n)) { /* yeni icerik zaten Ingilizce */ }
      else doAttrs(n);
    }
  }

  function htmlToText(h) {
    var d = document.createElement("div");
    d.innerHTML = h;
    return d.textContent;
  }

  function restore(root) {
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    var n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) {
        if (origText.has(n) && lastSet.get(n) === n.data) n.data = origText.get(n);
        lastSet.delete(n);
      } else {
        var oh = origHtml.get(n);
        if (oh) {
          origHtml.delete(n);
          if (n.innerHTML === oh.out || norm(n.textContent) === norm(htmlToText(oh.out))) n.innerHTML = oh.html;
        }
        var st = origAttr.get(n);
        if (!st) continue;
        for (var a in st) {
          if (a.charAt(0) === "_") continue;
          if (a === "value") { if (n.value === st._value) n.value = st.value; }
          else if (n.getAttribute(a) === st["_" + a]) n.setAttribute(a, st[a]);
        }
        origAttr.delete(n);
      }
    }
  }

  var observer = null;
  function observe() {
    if (observer || !window.MutationObserver) return;
    observer = new MutationObserver(function (list) {
      if (lang !== "en") return;
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === "characterData") doText(m.target);
        else if (m.type === "attributes") { if (m.target.nodeType === 1) doAttrs(m.target); }
        else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
    });
    observer.observe(document.documentElement, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ATTRS.concat(["value"])
    });
  }

  var fullPending = false;
  function scheduleFull() {
    if (fullPending) return;
    fullPending = true;
    setTimeout(function () { fullPending = false; if (lang === "en") { walk(document.documentElement); fixTitle(); } }, 0);
  }

  var origTitle = null;
  function fixTitle() {
    if (lang !== "en") return;
    var t = document.title;
    if (origTitle === null || (t !== translate(origTitle))) origTitle = t;
    var out = translate(origTitle);
    if (out !== t) document.title = out;
  }

  /* ---------- canvas / dialoglar ---------- */
  function patchCanvas(proto) {
    if (!proto || proto.__hakoDil) return;
    proto.__hakoDil = true;
    ["fillText", "strokeText", "measureText"].forEach(function (fn) {
      var orig = proto[fn];
      if (typeof orig !== "function") return;
      proto[fn] = function (text) {
        if (lang === "en" && typeof text === "string") {
          var args = Array.prototype.slice.call(arguments);
          args[0] = translate(text);
          return orig.apply(this, args);
        }
        return orig.apply(this, arguments);
      };
    });
  }
  if (window.CanvasRenderingContext2D) patchCanvas(CanvasRenderingContext2D.prototype);
  if (window.OffscreenCanvasRenderingContext2D) patchCanvas(OffscreenCanvasRenderingContext2D.prototype);

  ["alert", "confirm", "prompt"].forEach(function (fn) {
    var orig = window[fn];
    if (typeof orig !== "function") return;
    window[fn] = function (msg) {
      var args = Array.prototype.slice.call(arguments);
      if (typeof msg === "string") args[0] = translate(msg);
      return orig.apply(window, args);
    };
  });

  /* ---------- dil secici dugme ---------- */
  function makeSwitch() {
    if (document.getElementById("hako-dil-secici")) return;
    var css = document.createElement("style");
    css.setAttribute("data-no-ceviri", "");
    css.textContent =
      "#hako-dil-secici{position:fixed;left:max(10px,env(safe-area-inset-left));bottom:max(10px,env(safe-area-inset-bottom));" +
      "z-index:2147483000;display:flex;gap:2px;padding:3px;border-radius:999px;background:rgba(10,14,24,.72);" +
      "border:1px solid rgba(255,255,255,.18);box-shadow:0 4px 14px rgba(0,0,0,.35);font:700 12px/1 system-ui,Segoe UI,sans-serif;" +
      "opacity:.6;transition:opacity .2s;user-select:none;-webkit-user-select:none;backdrop-filter:blur(6px)}" +
      "#hako-dil-secici:hover,#hako-dil-secici:focus-within{opacity:1}" +
      "#hako-dil-secici button{all:unset;cursor:pointer;padding:6px 9px;border-radius:999px;color:#cfd8e8;letter-spacing:.04em}" +
      "#hako-dil-secici button[aria-pressed=true]{background:#ffd23f;color:#141414}" +
      "#hako-dil-secici button:focus-visible{outline:2px solid #ffd23f;outline-offset:1px}" +
      "#hako-dil-secici.gizli{display:none}";
    (document.head || document.documentElement).appendChild(css);
    var box = document.createElement("div");
    box.id = "hako-dil-secici";
    box.setAttribute("data-no-ceviri", "");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Dil / Language");
    ["tr", "en"].forEach(function (code) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = code.toUpperCase();
      b.title = code === "tr" ? "Türkçe" : "English";
      b.setAttribute("aria-pressed", String(lang === code));
      b.addEventListener("click", function (ev) {
        ev.stopPropagation();
        setLang(code);
        b.blur();
      });
      ["mousedown", "pointerdown", "touchstart", "keydown"].forEach(function (t) {
        b.addEventListener(t, function (ev) { ev.stopPropagation(); }, { passive: true });
      });
      box.appendChild(b);
    });
    document.body.appendChild(box);
    // Fare kilidi (FPS) acikken dugme ekranda durmasin
    document.addEventListener("pointerlockchange", function () {
      box.classList.toggle("gizli", !!document.pointerLockElement);
    });
    // Bazi oyunlar body icerigini bastan yaziyor ve dugmeyi de siliyor: geri tak
    setInterval(function () {
      if (!box.isConnected && document.body) document.body.appendChild(box);
    }, 1500);
  }

  function refreshSwitch() {
    var box = document.getElementById("hako-dil-secici");
    if (!box) return;
    var bs = box.querySelectorAll("button");
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", String(bs[i].textContent.toLowerCase() === lang));
  }

  function setLang(code) {
    code = code === "en" ? "en" : "tr";
    if (code === lang) return;
    lang = code;
    try { localStorage.setItem(KEY, code); } catch (e) {}
    document.documentElement.lang = code;
    cache.clear();
    if (code === "en") {
      walk(document.documentElement);
      fixTitle();
    } else {
      restore(document.documentElement);
      if (origTitle !== null) document.title = origTitle;
    }
    refreshSwitch();
    // Kendi dil sistemi olan oyunlar (<html data-dil-yenile>) yeni dili acilista okur
    if (document.documentElement.hasAttribute("data-dil-yenile")) { location.reload(); return; }
    listeners.forEach(function (fn) { try { fn(code); } catch (e) {} });
    try { window.dispatchEvent(new CustomEvent("hakodil", { detail: { lang: code } })); } catch (e) {}
  }

  // Baska sekmede dil degisirse bu sekme de uysun
  window.addEventListener("storage", function (e) {
    if (e.key === KEY) setLang(e.newValue === "en" ? "en" : "tr");
  });

  window.HakoDil = {
    add: add,
    addHtml: addHtml,
    t: translate,
    get lang() { return lang; },
    set: setLang,
    eksik: function () { return Array.from(missing); },
    onChange: function (fn) { listeners.push(fn); }
  };

  if (lang === "en") document.documentElement.lang = "en";
  // Gozlemci dil Turkceyken de kurulur; geri cagirisi lang !== "en" iken hic is yapmaz.
  observe();

  function ready() {
    makeSwitch();
    if (lang === "en") { walk(document.documentElement); fixTitle(); }
    if (window.MutationObserver) {
      var te = document.querySelector("title");
      if (te) new MutationObserver(function () { fixTitle(); }).observe(te, { childList: true, characterData: true, subtree: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();
})();
