// 틀린그림찾기 문제 고르기(개발용). 서버는 그림을 그릴 수 없어 "바뀌었는데 똑같아 보이는 곳"을 알 수 없으므로,
// 여기서 브라우저로 미리 그려 보고 10곳이 모두 보이는 문제의 번호(seed)만 src/spotseeds.js 에 저장한다.
// 그림(public/art)이나 생성기(src/spotgen.js, src/tpl)를 고치면 다시 실행해야 한다(test/spot.test.js 가 알려 준다).
// 실행: node tools/seeds.mjs [장면당 개수] / 검사만: node tools/seeds.mjs --check [장면당 개수]
import http from "node:http"; import { createRequire } from "node:module";
import { readFileSync, writeFileSync, readdirSync } from "node:fs"; import { createHash } from "node:crypto"; import { fileURLToPath } from "node:url";
import { generateRound } from "../src/spotgen.js";
const root = fileURLToPath(new URL("..", import.meta.url));
export const MIN_SEEN = 110;      // 960×640 그림에서 이만큼의 픽셀이 눈에 띄게 달라야 한다(약 10×11 크기)
export const MAX_OUT = 0.25;      // 바뀐 부분 중 정답 원 밖으로 나가도 되는 비율
export function fingerprint() {
  const h = createHash("sha256"), dir = (d) => readdirSync(root + d).filter((f) => f.endsWith(".js")).sort().map((f) => d + "/" + f);
  for (const f of ["src/spotgen.js", ...dir("src/tpl"), ...dir("public/art")]) h.update(f).update(readFileSync(root + f));
  return h.digest("hex").slice(0, 16);
}
// 페이지 안에서 실행: 정답별 [원 안에서 바뀐 픽셀, 원 밖에서 바뀐 픽셀]
const measure = ({ orig, mod, diffs }) => {
  const W = 960, H = 640, C = (window.__c ||= [0, 1].map(() => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c.getContext("2d", { willReadFrequently: true }); }));
  const [a, b] = [orig, mod].map((s, i) => { C[i].setTransform(1, 0, 0, 1, 0, 0); ART.drawScene(C[i], s); return C[i].getImageData(0, 0, W, H).data; });
  const R = diffs.flatMap((d, j) => d.regions.map((g) => [g.x, g.y, Math.max(g.r, 18) + 12, j])), out = diffs.map(() => [0, 0]);
  for (let i = 0; i < a.length; i += 4) {
    const r = a[i] - b[i], g = a[i + 1] - b[i + 1], l = a[i + 2] - b[i + 2]; if (r * r + g * g + l * l < 2025) continue;
    const x = (i / 4) % W, y = (i / 4 / W) | 0; let best = 1e9, k = 0;
    for (const q of R) { const e = Math.hypot(q[0] - x, q[1] - y) - q[2]; if (e < best) { best = e; k = q[3]; } }
    out[k][best <= 0 ? 0 : 1]++;
  }
  return out;
};
export async function judge(rounds, pages = 4) {     // rounds: {seed, orig, mod, diffs}[] 또는 다음 문제를 주는 함수
  const { chromium } = createRequire("/")("playwright"), br = await chromium.launch(), next = typeof rounds === "function" ? rounds : () => rounds.shift(), res = [];
  const srv = http.createServer((q, r) => { try { const b = readFileSync(root + "public" + q.url); r.setHeader("content-type", q.url.endsWith(".js") ? "text/javascript" : "text/html"); r.end(b); } catch { r.statusCode = 404; r.end(); } });
  await new Promise((r) => srv.listen(0, r));
  await Promise.all(Array.from({ length: pages }, async () => {
    const p = await br.newPage(); await p.goto(`http://localhost:${srv.address().port}/art-lab.html`);
    for (let g; (g = next(res)); ) { const m = await p.evaluate(measure, g); res.push({ seed: g.seed, tpl: g.orig.cells[0].tpl, kinds: g.diffs.map((d) => d.kind), m, ok: m.every(([i, o]) => i >= MIN_SEEN && o <= MAX_OUT * (i + o)) }); }
  }));
  await br.close(); srv.close(); return res;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const check = process.argv[2] === "--check", N = +process.argv[check ? 3 : 2] || (check ? 10 : 300), t0 = Date.now();
  if (check) {
    const { SEEDS } = await import("../src/spotseeds.js"), list = Object.values(SEEDS).flatMap((a) => Array.from({ length: N }, () => a[Math.floor(Math.random() * a.length)]));
    const r = await judge(list.map((seed) => ({ seed, ...generateRound(seed) }))), bad = r.filter((x) => !x.ok);
    console.log(`검사 ${r.length}문제, 정답 ${r.length * 10}곳, 안 보이는 문제 ${bad.length}개`, bad.map((x) => x.seed).join(" ")); process.exit(bad.length ? 1 : 0);
  }
  const names = Object.keys(await import("../src/tpl/index.js").then((m) => Object.fromEntries(m.TEMPLATES.map((t) => [t.name, 1])))), got = Object.fromEntries(names.map((n) => [n, []])), tried = {};
  let shown = 0;
  await judge((res) => {
    while (shown < res.length) { const r = res[shown++]; tried[r.tpl] = (tried[r.tpl] || 0) + 1; if (r.ok && got[r.tpl].length < N) got[r.tpl].push(r.seed); if (shown % 1000 === 0) console.log(shown, Math.round((Date.now() - t0) / 1000) + "초", JSON.stringify(Object.fromEntries(names.map((n) => [n, got[n].length])))); }
    if (names.every((n) => got[n].length >= N)) return null;
    for (;;) { const seed = (Math.random() * 4294967296) >>> 0, g = generateRound(seed); if (got[g.orig.cells[0].tpl].length < N) return { seed, ...g }; }
  });
  writeFileSync(root + "src/spotseeds.js", `// 자동 생성: node tools/seeds.mjs (10곳이 모두 눈에 보이는 것을 브라우저로 확인한 문제 번호)\nexport const FINGERPRINT = "${fingerprint()}";\nexport const SEEDS = {\n${names.map((n) => `  ${n}: [${got[n].join(",")}],`).join("\n")}\n};\n`);
  console.log("저장", JSON.stringify(tried), Math.round((Date.now() - t0) / 1000) + "초");
}
