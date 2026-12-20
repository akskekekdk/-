import { generateRound, NDIFF, CW, CH } from "../src/spotgen.js";
const t0 = Date.now(), kinds = {}; let objs = 0;
for (let n = 0; n < 200; n++) {
  const { orig, mod, diffs } = generateRound();
  if (diffs.length !== NDIFF) throw new Error("diff count " + diffs.length);
  if (orig.cells.length !== 6) throw new Error("cells");
  const regs = diffs.flatMap((d, i) => d.regions.map((g) => ({ ...g, i })));
  for (const a of regs) for (const b of regs) if (a.i !== b.i && Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r + 10) throw new Error("regions too close");
  const perCell = [0, 0, 0, 0, 0, 0];
  for (const d of diffs) { const g = d.regions[0]; perCell[Math.floor(g.y / CH) * 3 + Math.floor(g.x / CW)]++; kinds[d.kind] = (kinds[d.kind] || 0) + 1; }
  if (perCell.some((c) => c < 1 || c > 2)) throw new Error("cell spread " + perCell);
  if (JSON.stringify(orig) === JSON.stringify(mod)) throw new Error("identical");
  objs += orig.fg.length;
}
console.log("ok", Date.now() - t0, "ms", "avg objects", Math.round(objs / 200), JSON.stringify(kinds));
