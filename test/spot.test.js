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
