import { generateRound, NDIFF, W, H } from "../src/spotgen.js";
const t0 = Date.now();
const kinds = {}; let tot = 0;
for (let n = 0; n < 300; n++) {
  const { orig, mod, diffs } = generateRound();
  if (diffs.length !== NDIFF) throw new Error("diff count");
  const regs = diffs.flatMap((d, i) => d.regions.map((g) => ({ ...g, i })));
  for (const a of regs) for (const b of regs) if (a.i !== b.i && Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r + 20) throw new Error("regions too close");
  for (const g of regs) if (g.x < 0 || g.y < 0 || g.x > W || g.y > H) throw new Error("out of bounds");
  if (orig.fg.length < 45) throw new Error("too few objects " + orig.fg.length);
  if (JSON.stringify(orig) === JSON.stringify(mod)) throw new Error("identical");
  const types = {}; orig.fg.forEach((o) => { types[o.t] = (types[o.t] || 0) + 1; }); if ((types.person || 0) < 5) throw new Error("few people " + types.person);
  tot += orig.fg.length; for (const d of diffs) kinds[d.kind] = (kinds[d.kind] || 0) + 1;
}
console.log("ok", Date.now() - t0, "ms", "avg objects", Math.round(tot / 300), JSON.stringify(kinds));
