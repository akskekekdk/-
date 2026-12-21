// 그림 확인용 렌더 도구.
//   node tools/render.mjs big   <장면이름> <seed> <out.png> [scale=1.5]  큰 장면(960x640) 레이아웃 그대로
//   node tools/render.mjs cell  <템플릿이름> <seed> <out.png> [scale=3]   칸 하나(320x320)를 scale 배로 그린다
//   node tools/render.mjs chars <seed> <out.png> [scale=2]                 사람 견본(자세/옷/들고 있는 물건 여러 개)
//   node tools/render.mjs scene <seed> <out.png> [scale=1.5] [mod]         6칸 전체(원본 또는 mod=변경본)
import { execSync } from "node:child_process";
import { pathToFileURL, fileURLToPath } from "node:url";
import path from "node:path";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = await import(pathToFileURL(execSync("npm root -g").toString().trim() + "/playwright/index.mjs").href);
const { helpers } = await import(pathToFileURL(root + "/src/tpl/common.js").href);
const { TEMPLATES } = await import(pathToFileURL(root + "/src/tpl/index.js").href);
const { generateRound } = await import(pathToFileURL(root + "/src/spotgen.js").href);
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const [mode, ...rest] = process.argv.slice(2);
let cfg, out, scale;
if (mode === "big") {
  const [name, seed, o, sc] = rest; out = o; scale = +(sc || 1.5);
  const tpl = TEMPLATES.find((t) => t.name === name); if (!tpl) throw new Error("no template " + name);
  const r = rng(+seed || 1), h = helpers(r), L = tpl.layout(r, h);
  cfg = { mode: "big", tpl: name, bgp: L.bgp || {}, objs: L.objs.map((o, i) => ({ h: 0, h2: 0, l: 52, v: 0, k: 0, p: 0, ...o, i })), scale };
} else if (mode === "cell") {
  const [name, seed, o, sc] = rest; out = o; scale = +(sc || 3);
  const tpl = TEMPLATES.find((t) => t.name === name); if (!tpl) throw new Error("no template " + name);
  const r = rng(+seed || 1), h = helpers(r), L = tpl.layout(r, h);
  cfg = { mode: "cell", tpl: name, bgp: L.bgp || {}, objs: L.objs.map((o, i) => ({ h: 0, h2: 0, l: 52, v: 0, k: 0, p: 0, ...o, i })), scale };
} else if (mode === "chars") {
  const [seed, o, sc] = rest; out = o; scale = +(sc || 2);
  const r = rng(+seed || 1), h = helpers(r), items = ["none", "fish", "wok", "bag", "box", "cup", "bread", "phone", "basket", "tray", "newspaper", "none"];
  const page = +(process.env.PAGE || 0), objs = [];
  const P2 = [[10, "rod"], [11, "book"], [12, "fish"], [12, "knife"], [13, "ball"], [13, "none"], [14, "guitar"], [15, "binoc"], [16, "shovel"], [17, "none"], [17, "none"], [10, "rod"]];
  for (let i = 0; i < 12; i++) { const [pp, ww] = page === 2 ? [[11, "book"], [12, "fish"], [12, "knife"], [11, "book"]][i % 4] : page ? P2[i] : [i % 10, items[i % items.length]]; objs.push({ ...h.char(40 + (i % 4) * 80, 106 + Math.floor(i / 4) * 100, i % 4 === 3 ? 34 : 43, { p: pp, w: ww, s: (i + page * 2) % 6, k: 100 + i * 37 + page * 11 }), i }); }
  cfg = { mode: "cell", tpl: "__sheet", bgp: {}, objs, scale };
} else if (mode === "scene") {
  const [seed, o, sc, which] = rest; out = o; scale = +(sc || 1.5);
  const g = generateRound(+seed || 1); cfg = { mode: "scene", scene: which === "mod" ? g.mod : g.orig, scale };
} else { console.error("usage: see header"); process.exit(1); }
const b = await chromium.launch(); const pg = await b.newPage();
const errs = []; pg.on("pageerror", (e) => errs.push(e.message)); pg.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
await pg.goto(pathToFileURL(root + "/public/art-lab.html").href);
await pg.evaluate(() => { ART.tpl.__sheet = { bg(ctx, rc) { ctx.fillStyle = "#d9cdb8"; ctx.fillRect(rc.x, rc.y, rc.w, rc.h); } }; });
await pg.evaluate((c) => window.labRender(c), cfg);
await pg.locator("#c").screenshot({ path: out });
if (errs.length) console.log("JS errors:", [...new Set(errs)].join(" | "));
console.log("wrote", out);
await b.close();
