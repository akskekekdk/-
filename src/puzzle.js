// Slitherlink puzzle generation + validation (shared by server).
// Cells: W x H. Horizontal edge id = r*W + c (r:0..H, c:0..W-1).
// Vertical edge id = (H+1)*W + r*(W+1) + c (r:0..H-1, c:0..W).

export const MIN_SIZE = 7;
export const MAX_SIZE = 15;

export const hId = (W, r, c) => r * W + c;
export const vId = (W, H, r, c) => (H + 1) * W + r * (W + 1) + c;
export const edgeCount = (W, H) => (H + 1) * W + H * (W + 1);

// edges around cell (r,c): top, bottom, left, right
export function cellEdges(W, H, r, c) {
  return [hId(W, r, c), hId(W, r + 1, c), vId(W, H, r, c), vId(W, H, r, c + 1)];
}

function randInt(n) {
  return Math.floor(Math.random() * n);
}

function insideAt(g, W, H, r, c) {
  return r >= 0 && c >= 0 && r < H && c < W && g[r * W + c] === 1;
}

// outside (incl. padded border) must stay connected; no diagonal pinches.
function valid(g, W, H) {
  for (let r = -1; r < H; r++) {
    for (let c = -1; c < W; c++) {
      const a = insideAt(g, W, H, r, c), b = insideAt(g, W, H, r, c + 1);
      const d = insideAt(g, W, H, r + 1, c), e = insideAt(g, W, H, r + 1, c + 1);
      if ((a && e && !b && !d) || (b && d && !a && !e)) return false;
    }
  }
  const PW = W + 2, PH = H + 2;
  const seen = new Uint8Array(PW * PH);
  const stack = [0];
  seen[0] = 1;
  let count = 1, outsideTotal = 0;
  for (let r = 0; r < PH; r++)
    for (let c = 0; c < PW; c++)
      if (!insideAt(g, W, H, r - 1, c - 1)) outsideTotal++;
  while (stack.length) {
    const p = stack.pop();
    const r = (p / PW) | 0, c = p % PW;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= PH || nc >= PW) continue;
      const q = nr * PW + nc;
      if (seen[q] || insideAt(g, W, H, nr - 1, nc - 1)) continue;
      seen[q] = 1;
      count++;
      stack.push(q);
    }
  }
  return count === outsideTotal;
}

export function generate(size = 10, withSolution = false) {
  size = Math.max(MIN_SIZE, Math.min(MAX_SIZE, Number(size) | 0 || 10));
  const W = size, H = size;
  for (let attempt = 0; attempt < 50; attempt++) {
    const g = new Uint8Array(W * H);
    g[randInt(H) * W + randInt(W)] = 1;
    const target = Math.floor(W * H * (0.5 + Math.random() * 0.1));
    let size = 1, tries = 0;
    while (size < target && tries < 30000) {
      tries++;
      const i = randInt(W * H);
      if (g[i]) continue;
      const r = (i / W) | 0, c = i % W;
      const nb = (insideAt(g, W, H, r - 1, c) ? 1 : 0) + (insideAt(g, W, H, r + 1, c) ? 1 : 0) +
                 (insideAt(g, W, H, r, c - 1) ? 1 : 0) + (insideAt(g, W, H, r, c + 1) ? 1 : 0);
      if (nb === 0) continue;
      // prefer growing thin "tendrils" so the loop winds across the whole board
      if (nb >= 2 && Math.random() > 0.1) continue;
      g[i] = 1;
      if (valid(g, W, H)) size++; else g[i] = 0;
    }
    if (size < W * H * 0.4) continue;
    // solution edges
    const sol = new Set();
    for (let r = 0; r <= H; r++)
      for (let c = 0; c < W; c++)
        if (insideAt(g, W, H, r - 1, c) !== insideAt(g, W, H, r, c)) sol.add(hId(W, r, c));
    for (let r = 0; r < H; r++)
      for (let c = 0; c <= W; c++)
        if (insideAt(g, W, H, r, c - 1) !== insideAt(g, W, H, r, c)) sol.add(vId(W, H, r, c));
    const counts = [];
    for (let r = 0; r < H; r++)
      for (let c = 0; c < W; c++) counts.push(cellEdges(W, H, r, c).filter((e) => sol.has(e)).length);
    // 0 clues are rare; others shown ~55%
    const clues = counts.map((n) => (Math.random() < (n === 0 ? 0.15 : 0.55) ? n : -1));
    // spread: no 3x3 window may be completely without a clue
    for (let r0 = 0; r0 + 3 <= H; r0++)
      for (let c0 = 0; c0 + 3 <= W; c0++) {
        const cells = [];
        let any = false;
        for (let r = r0; r < r0 + 3; r++)
          for (let c = c0; c < c0 + 3; c++) { const i = r * W + c; if (clues[i] >= 0) any = true; cells.push(i); }
        if (any) continue;
        const nz = cells.filter((i) => counts[i] > 0);
        const pool = nz.length ? nz : cells;
        const i = pool[randInt(pool.length)];
        clues[i] = counts[i];
      }
    const out = { w: W, h: H, clues };
    if (withSolution) out.solution = [...sol];
    return out;
  }
  throw new Error("generation failed");
}

// edges: array of edge ids that are "on".
export function verify(puzzle, edges) {
  const { w: W, h: H, clues } = puzzle;
  const total = edgeCount(W, H);
  const on = new Set();
  for (const e of edges) {
    if (!Number.isInteger(e) || e < 0 || e >= total) return false;
    on.add(e);
  }
  for (let r = 0; r < H; r++)
    for (let c = 0; c < W; c++) {
      const k = clues[r * W + c];
      if (k >= 0 && cellEdges(W, H, r, c).filter((e) => on.has(e)).length !== k) return false;
    }
  // vertex graph: vertex (r,c) r:0..H c:0..W
  const VW = W + 1;
  const adj = new Map();
  const link = (a, b) => {
    if (!adj.has(a)) adj.set(a, []);
    if (!adj.has(b)) adj.set(b, []);
    adj.get(a).push(b);
    adj.get(b).push(a);
  };
  for (const e of on) {
    if (e < (H + 1) * W) {
      const r = (e / W) | 0, c = e % W;
      link(r * VW + c, r * VW + c + 1);
    } else {
      const k = e - (H + 1) * W;
      const r = (k / VW) | 0, c = k % VW;
      link(r * VW + c, (r + 1) * VW + c);
    }
  }
  if (adj.size === 0) return false;
  for (const n of adj.values()) if (n.length !== 2) return false;
  const start = adj.keys().next().value;
  const seen = new Set([start]);
  const st = [start];
  while (st.length) for (const q of adj.get(st.pop())) if (!seen.has(q)) { seen.add(q); st.push(q); }
  return seen.size === adj.size;
}
