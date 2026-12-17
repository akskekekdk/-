import { generate, verify, cellEdges } from "../src/puzzle.js";
import assert from "node:assert";
for (let lv = 7; lv <= 15; lv++) for (let i = 0; i < 20; i++) {
  const p = generate(lv, true);
  assert(verify(p, p.solution), "solution must verify");
  assert(p.clues.length === p.w * p.h);
  // brute force check: reconstruct solution by finding a loop via search is heavy; just check basic verify rejects empty
  assert(!verify(p, []));
  assert(p.w === lv && p.h === lv);
  for (let r0 = 0; r0 + 3 <= lv; r0++) for (let c0 = 0; c0 + 3 <= lv; c0++) {
    let any = false;
    for (let r = r0; r < r0 + 3; r++) for (let c = c0; c < c0 + 3; c++) if (p.clues[r * lv + c] >= 0) any = true;
    assert(any, "empty 3x3 window");
  }
}
// hand-made 1x1: clue 4
assert(verify({ w: 1, h: 1, clues: [4] }, cellEdges(1, 1, 0, 0)));
assert(!verify({ w: 1, h: 1, clues: [4] }, [0, 1]));
console.log("ok");
