// Slitherlink puzzle generation + validation (shared by server).
// Cells: W x H. Horizontal edge id = r*W + c (r:0..H, c:0..W-1).
// Vertical edge id = (H+1)*W + r*(W+1) + c (r:0..H-1, c:0..W).

export const MIN_SIZE = 2;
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

// number of 2x2 groups of cells that no loop edge touches (big empty areas)
function deadWindows(counts, W, H) {
  let d = 0;
  for (let r = 0; r + 2 <= H; r++)
    for (let c = 0; c + 2 <= W; c++)
      if (!counts[r * W + c] && !counts[r * W + c + 1] && !counts[(r + 1) * W + c] && !counts[(r + 1) * W + c + 1]) d++;
  return d;
}

export function generate(size = 11, withSolution = false) {
  size = Math.max(MIN_SIZE, Math.min(MAX_SIZE, Number(size) | 0 || 10));
  const W = size, H = size;
  let best = null, fallback = null;
  for (let attempt = 0; attempt < 60; attempt++) {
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
    const dead = deadWindows(counts, W, H);
    // 7x7 이상은 0 이 들어갈 수 있는 풀이(선이 닿지 않는 칸이 있는 풀이)만 쓴다
    if (W >= 7 && !counts.includes(0)) { if (!fallback || dead < fallback.dead) fallback = { sol, counts, dead }; continue; }
    if (!best || dead < best.dead) best = { sol, counts, dead };
    if (dead === 0) break;
  }
  if (!best) best = fallback;
  if (!best) throw new Error("generation failed");
  {
    const { sol, counts } = best;
    // Evenly spread clues: every 2x2 block of cells shows 1-3 clues (avg ~45% of cells).
    // 0-clues are allowed but down-weighted.
    const clues = new Array(W * H).fill(-1);
    for (let r0 = 0; r0 < H; r0 += 2)
      for (let c0 = 0; c0 < W; c0 += 2) {
        const cells = [];
        for (let r = r0; r < Math.min(r0 + 2, H); r++)
          for (let c = c0; c < Math.min(c0 + 2, W); c++) cells.push(r * W + c);
        let k;
        if (cells.length === 1) k = Math.random() < 0.5 ? 1 : 0;
        else {
          const x = Math.random();
          k = x < 0.4 ? 1 : x < 0.85 ? 2 : 3;
          k = Math.min(k, cells.length);
        }
        for (let n = 0; n < k; n++) {
          const w = cells.map((i) => (counts[i] === 0 ? 0.3 : 1));
          let t = Math.random() * w.reduce((a, b) => a + b, 0), j = 0;
          while (j < w.length - 1 && t >= w[j]) { t -= w[j]; j++; }
          const i = cells.splice(j, 1)[0];
          clues[i] = counts[i];
        }
      }
    // 7x7 이상: 0 힌트가 최소 하나는 보이게 한다
    if (W >= 7 && !clues.some((k, i) => k === 0)) {
      const zs = counts.map((k, i) => (k === 0 ? i : -1)).filter((i) => i >= 0);
      if (zs.length) clues[zs[randInt(zs.length)]] = 0;
    }
    const out = { w: W, h: H, clues };
    if (withSolution) out.solution = [...sol];
    return out;
  }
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
