import { generate, verify, cellEdges } from "../src/puzzle.js";
import assert from "node:assert";
for (let lv = 7; lv <= 15; lv++) for (let i = 0; i < 20; i++) {
  const p = generate(lv, true);
  assert(verify(p, p.solution), "solution must verify");
  assert(p.clues.length === p.w * p.h);
  // brute force check: reconstruct solution by finding a loop via search is heavy; just check basic verify rejects empty
  assert(!verify(p, []));
  assert(p.w === lv && p.h === lv);
}
// hand-made 1x1: clue 4
assert(verify({ w: 1, h: 1, clues: [4] }, cellEdges(1, 1, 0, 0)));
assert(!verify({ w: 1, h: 1, clues: [4] }, [0, 1]));
console.log("ok");
