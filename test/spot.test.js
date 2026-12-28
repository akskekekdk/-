import { generateRound, NDIFF } from "../src/spotgen.js";
const t0 = Date.now(), kinds = {}, tpls = {}; let objs = 0;
for (let n = 0; n < 300; n++) {
  const { orig, mod, diffs } = generateRound();
  if (diffs.length !== NDIFF) throw new Error("diff count " + diffs.length);
  if (!orig.big || orig.cells.length !== 1) throw new Error("not big scene");
  tpls[orig.cells[0].tpl] = (tpls[orig.cells[0].tpl] || 0) + 1;
  const regs = diffs.flatMap((d, i) => d.regions.map((g) => ({ ...g, i })));
  for (const a of regs) for (const b of regs) if (a.i !== b.i && Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r + 10) throw new Error("regions too close");
  for (const d of diffs) { kinds[d.kind] = (kinds[d.kind] || 0) + 1; for (const g of d.regions) if (g.x < 0 || g.x > 960 || g.y < 0 || g.y > 640) throw new Error("region outside"); }
  if (JSON.stringify(orig) === JSON.stringify(mod)) throw new Error("identical");
  objs += orig.fg.length;
}
console.log("ok", Date.now() - t0, "ms", "avg objects", Math.round(objs / 300), JSON.stringify(kinds), JSON.stringify(tpls));
// 출제 목록: 브라우저로 확인해 둔 문제만 나온다. 그림이나 생성기를 고쳤으면 node tools/seeds.mjs 로 다시 골라야 한다
import { SEEDS, FINGERPRINT } from "../src/spotseeds.js"; import { fingerprint } from "../tools/seeds.mjs"; import { pickRound } from "../src/jan.js";
if (fingerprint() !== FINGERPRINT) throw new Error("그림이나 생성기가 바뀜 → node tools/seeds.mjs 를 다시 실행해야 한다");
for (const [n, a] of Object.entries(SEEDS)) { if (a.length < 100 || new Set(a).size !== a.length) throw new Error(n + " 문제 수 " + a.length); for (const s of a) { const g = generateRound(s); if (g.orig.cells[0].tpl !== n || g.diffs.length !== NDIFF) throw new Error("문제가 달라짐 " + s); } }
const used = []; let prev = ""; for (let i = 0; i < 1000; i++) { const g = pickRound(used), t = g.orig.cells[0].tpl; if (t === prev) throw new Error("같은 장면 연속"); if (new Set(used).size !== used.length || used.length > 200) throw new Error("최근 문제 반복"); prev = t; }
console.log("출제 목록 ok", Object.values(SEEDS).map((a) => a.length).join());
