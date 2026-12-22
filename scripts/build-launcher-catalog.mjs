// Hakorocks Launcher kataloğu: src/main.js'teki oyun listesinden /indir/launcher/katalog.json üretir.
// Her build'de çalışır, böylece bir oyunun ?v= sürümü değişince Launcher "Güncelle" gösterir.
// Launcher'ın kendi sürümü public/indir/launcher/ayar.json'dan gelir (temp/hakorocks-launcher/release.ps1 yazar).
//
// Store Mini: tarayıcı oyunlarının her biri dist/oyunlar/<oyun>'dan /indir/mini/<oyun>.zip olarak paketlenir.
// Launcher bu zip'i indirir, kendi küçük yerel sunucusuyla (127.0.0.1) tarayıcıda açar. Paketin sürümü
// dosyaların özetidir (build kimliği ?v=... hariç), yani oyun gerçekten değişince Launcher "Güncelle" der.
// Başarım adları scripts/launcher-basarimlar.json'dan gelir.
import { readFile, writeFile, mkdir, readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { deflateRawSync } from "node:zlib";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

// Paketleme aşağıdaki try bloğunda hemen çalışır: bu tablo ondan önce tanımlı olmalı.
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

// Katalog çıkmazsa site yine de yayınlansın: hata sadece uyarı olarak yazılır.
try {
const src = await readFile(join(root, "src", "main.js"), "utf8");

const start = src.indexOf("games = [");
const end = src.indexOf("\n];", start);
if (start < 0 || end < 0) throw new Error("[launcher-catalog] games listesi bulunamadı");
const block = src.slice(start, end);

const soonMatch = src.match(/COMING_SOON_SLUGS\s*=\s*new Set\(\[([^\]]*)\]\)/);
const soon = new Set(soonMatch ? [...soonMatch[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]) : []);

// Bilgisayar (Godot) oyunu olup henüz indirmesi olmayanlar da Store Pro'da "Çok yakında" durur.
const PRO_WITHOUT_DOWNLOAD = new Set(["sonsuz-kitap", "in-a-space-3"]);
// Launcher'da Pro oyunlar birbirinden ayrılsın diye kendi renkleri.
const ACCENT = {
  "denizdeki-yasam": "sea",
  "zaman-saati": "amber",
  "zaman-saati-2": "violet",
  "ultimate-car-drive": "sky",
  "uc-topragin-atesi": "crimson",
  "in-a-space-2": "nova",
  "in-a-space": "cosmos",
};

let achievements = {};
try {
  achievements = JSON.parse(await readFile(join(root, "scripts", "launcher-basarimlar.json"), "utf8"));
} catch (err) {
  console.warn("[launcher-catalog] başarımlar okunamadı: " + err.message);
}

const field = (chunk, key) => {
  const m = chunk.match(new RegExp(`^\\s{4}${key}\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`, "m"));
  return m ? m[1].replace(/\\(.)/g, "$1") : "";
};

const games = [];
for (const chunk of block.split(/\n  \{/)) {
  const slug = field(chunk, "slug");
  if (!slug) continue;
  const download = field(chunk, "download");
  const version = (download.match(/\?v=([^&]+)/) || [])[1] || "";
  const kind = download || PRO_WITHOUT_DOWNLOAD.has(slug) ? "pro" : "mini";
  const game = {
    slug,
    title: field(chunk, "title"),
    type: field(chunk, "type"),
    kind,
    soon: soon.has(slug),
    version,
    size: field(chunk, "downloadSize").replace("Kurulum · ", ""),
    accent: ACCENT[slug] || field(chunk, "accent"),
    description: field(chunk, "description"),
  };
  if (Array.isArray(achievements[slug])) game.ach = achievements[slug].slice(0, 5);
  games.push(game);
}

// ---- Store Mini paketleri
let packed = 0;
const miniOut = join(dist, "indir", "mini");
for (const game of games) {
  if (game.kind !== "mini" || game.soon) continue;
  const gameDir = join(dist, "oyunlar", game.slug);
  if (!existsSync(join(gameDir, "index.html"))) continue;
  try {
    const entries = [];
    await collect(gameDir, `oyunlar/${game.slug}`, entries);
    for (const extra of ["dil/dil.js", "dil/ortak-en.js", `dil/oyunlar/${game.slug}.js`]) {
      const p = join(dist, ...extra.split("/"));
      if (existsSync(p)) entries.push({ name: extra, data: await readFile(p) });
    }
    entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    const hash = createHash("sha1");
    for (const e of entries) {
      hash.update(e.name + "\0");
      // Her build'de değişen ?v=<build> eklerini özete katma: oyun değişmediyse sürüm de değişmesin.
      hash.update(/\.html?$/.test(e.name) ? e.data.toString("utf8").replace(/\?v=[a-z0-9]+/g, "") : e.data);
    }
    const zip = makeZip(entries);
    await mkdir(miniOut, { recursive: true });
    await writeFile(join(miniOut, `${game.slug}.zip`), zip);
    game.version = hash.digest("hex").slice(0, 10);
    game.size = mb(zip.length);
    game.zip = `/indir/mini/${game.slug}.zip`;
    packed += 1;
  } catch (err) {
    console.warn(`[launcher-catalog] ${game.slug} paketlenemedi: ${err.message}`);
  }
}

let launcher = {};
const ayar = join(root, "public", "indir", "launcher", "ayar.json");
if (existsSync(ayar)) launcher = JSON.parse(await readFile(ayar, "utf8"));

const out = join(dist, "indir", "launcher");
await mkdir(out, { recursive: true });
await writeFile(join(out, "katalog.json"), JSON.stringify({ site: "https://hakorocks.akadal.tr", launcher, games }, null, 1));
console.log(`[launcher-catalog] ${games.length} oyun, ${packed} mini paket, launcher v${launcher.version ?? "?"}`);
} catch (err) {
  console.warn("[launcher-catalog] atlandı: " + err.message);
}

async function collect(dir, prefix, entries) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    const name = `${prefix}/${entry.name}`;
    if (entry.isDirectory()) {
      await collect(p, name, entries);
    } else if (entry.isFile()) {
      const s = await stat(p);
      if (s.size > 40 * 1024 * 1024) continue;
      entries.push({ name, data: await readFile(p) });
    }
  }
}

function mb(bytes) {
  const v = bytes / 1048576;
  return v < 1 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${v < 10 ? v.toFixed(1).replace(".", ",") : Math.round(v)} MB`;
}

// ---- Küçük zip yazıcı (deflate). Tarih sabit (1 Ocak 1980): aynı dosyalar aynı zip'i verir.
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function makeZip(entries) {
  const parts = [];
  const central = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, "utf8");
    const crc = crc32(data);
    let comp = deflateRawSync(data, { level: 6 });
    let method = 8;
    if (comp.length >= data.length) {
      comp = data;
      method = 0;
    }
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6); // adlar UTF-8
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0x21, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(comp.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    parts.push(local, nameBuf, comp);
    const head = Buffer.alloc(46);
    head.writeUInt32LE(0x02014b50, 0);
    head.writeUInt16LE(20, 4);
    head.writeUInt16LE(20, 6);
    head.writeUInt16LE(0x0800, 8);
    head.writeUInt16LE(method, 10);
    head.writeUInt16LE(0, 12);
    head.writeUInt16LE(0x21, 14);
    head.writeUInt32LE(crc, 16);
    head.writeUInt32LE(comp.length, 20);
    head.writeUInt32LE(data.length, 24);
    head.writeUInt16LE(nameBuf.length, 28);
    head.writeUInt32LE(offset, 42);
    central.push(head, nameBuf);
    offset += 30 + nameBuf.length + comp.length;
  }
  const size = central.reduce((n, b) => n + b.length, 0);
  const endRec = Buffer.alloc(22);
  endRec.writeUInt32LE(0x06054b50, 0);
  endRec.writeUInt16LE(entries.length, 8);
  endRec.writeUInt16LE(entries.length, 10);
  endRec.writeUInt32LE(size, 12);
  endRec.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, ...central, endRec]);
}
