// Hakorocks Launcher kataloğu: src/main.js'teki oyun listesinden /indir/launcher/katalog.json üretir.
// Her build'de çalışır, böylece bir oyunun ?v= sürümü değişince Launcher "Güncelle" gösterir.
// Launcher'ın kendi sürümü public/indir/launcher/ayar.json'dan gelir (temp/hakorocks-launcher/release.ps1 yazar).
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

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
  games.push({
    slug,
    title: field(chunk, "title"),
    type: field(chunk, "type"),
    kind,
    soon: soon.has(slug),
    version,
    size: field(chunk, "downloadSize").replace("Kurulum · ", ""),
    accent: ACCENT[slug] || field(chunk, "accent"),
    description: field(chunk, "description"),
  });
}

let launcher = {};
const ayar = join(root, "public", "indir", "launcher", "ayar.json");
if (existsSync(ayar)) launcher = JSON.parse(await readFile(ayar, "utf8"));

const out = join(root, "dist", "indir", "launcher");
await mkdir(out, { recursive: true });
await writeFile(join(out, "katalog.json"), JSON.stringify({ site: "https://hakorocks.akadal.tr", launcher, games }, null, 1));
console.log(`[launcher-catalog] ${games.length} oyun, launcher v${launcher.version ?? "?"}`);
} catch (err) {
  console.warn("[launcher-catalog] atlandı: " + err.message);
}
