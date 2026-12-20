// 틀린그림찾기용 그림 생성기. 서버에서만 실행되고, 클라이언트는 장면(JSON)을 받아 캔버스로 그린다.
export const W = 960, H = 640;
export const NDIFF = 10;
const TYPES = ["circle", "rect", "tri", "star", "hex", "diamond", "ring", "plus"];

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
const rr = (r, a, b) => a + r() * (b - a);
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
const shuffle = (r, arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
const R1 = (n) => Math.round(n * 10) / 10;

function makeScene(r) {
  const h1 = Math.floor(r() * 360);
  const scene = { bg: [h1, (h1 + 40 + Math.floor(r() * 110)) % 360], big: [], dots: [], fg: [] };
  // 큰 반투명 도형(배경 무늬)
  for (let i = 0; i < 34; i++) {
    scene.big.push({ t: pick(r, TYPES), x: R1(rr(r, 0, W)), y: R1(rr(r, 0, H)), r: R1(rr(r, 60, 170)), rot: R1(rr(r, 0, 360)), asp: R1(rr(r, 0.6, 1)),
      h: Math.floor(r() * 360), s: Math.floor(rr(r, 40, 85)), l: Math.floor(rr(r, 28, 68)), a: R1(rr(r, 0.22, 0.5)) });
  }
  // 작은 점(장식, 정답 아님)
  for (let i = 0; i < 150; i++) {
    scene.dots.push({ x: R1(rr(r, 0, W)), y: R1(rr(r, 0, H)), r: R1(rr(r, 2, 6)), h: Math.floor(r() * 360), s: Math.floor(rr(r, 50, 95)), l: Math.floor(rr(r, 45, 80)) });
  }
  // 앞쪽 도형(정답 후보)
  const fg = scene.fg;
  for (let tries = 0; tries < 8000 && fg.length < 80; tries++) {
    const rad = rr(r, 17, 44), x = rr(r, rad + 6, W - rad - 6), y = rr(r, rad + 6, H - rad - 6);
    if (!fg.every((o) => dist(o.x, o.y, x, y) >= (o.r + rad) * 0.92 + 2)) continue;
    fg.push({ i: fg.length, t: pick(r, TYPES), x: R1(x), y: R1(y), r: R1(rad), rot: R1(rr(r, 0, 360)), asp: R1(rr(r, 0.6, 1)),
      h: Math.floor(r() * 360), s: Math.floor(rr(r, 58, 95)), l: Math.floor(rr(r, 42, 68)) });
  }
  return scene;
}

const NOTE = { color: "색이 바뀜", remove: "사라짐", add: "새로 생김", move: "위치가 바뀜", resize: "크기가 바뀜", shape: "모양이 바뀜" };

function makeDiffs(orig, r) {
  const mod = JSON.parse(JSON.stringify(orig));
  const byI = new Map(mod.fg.map((o) => [o.i, o]));
  const removed = new Set();
  const occupied = orig.fg.map((o) => ({ i: o.i, x: o.x, y: o.y, r: o.r }));
  const regions = [];
  const used = new Set();
  const GAP = 34;
  const sep = (x, y, rad) => regions.every((g) => dist(g.x, g.y, x, y) >= g.r + rad + GAP);
  const free = (x, y, rad, ign) => x - rad >= 8 && y - rad >= 8 && x + rad <= W - 8 && y + rad <= H - 8 &&
    occupied.every((o) => o.i === ign || dist(o.x, o.y, x, y) >= o.r + rad + 8);
  const kinds = shuffle(r, ["color", "color", "color", "remove", "remove", "add", "add", "move", "resize", "shape"]);
  const diffs = [];
  let nextI = 1000;
  for (const kind of kinds) {
    let done = false;
    for (let tries = 0; tries < 500 && !done; tries++) {
      if (kind === "add") {
        const rad = rr(r, 20, 38), x = rr(r, rad + 8, W - rad - 8), y = rr(r, rad + 8, H - rad - 8);
        if (!free(x, y, rad, -1) || !sep(x, y, rad)) continue;
        const o = { i: nextI++, t: pick(r, TYPES), x: R1(x), y: R1(y), r: R1(rad), rot: R1(rr(r, 0, 360)), asp: R1(rr(r, 0.6, 1)),
          h: Math.floor(r() * 360), s: Math.floor(rr(r, 62, 95)), l: Math.floor(rr(r, 44, 66)) };
        mod.fg.push(o); occupied.push({ i: o.i, x: o.x, y: o.y, r: o.r });
        regions.push({ x: o.x, y: o.y, r: o.r });
        diffs.push({ kind, regions: [{ x: o.x, y: o.y, r: o.r }] });
        done = true; continue;
      }
      const cands = orig.fg.filter((o) => o.r >= 20 && !used.has(o.i));
      if (!cands.length) return null;
      const o = pick(r, cands), m = byI.get(o.i);
      if (kind === "color") {
        if (!sep(o.x, o.y, o.r)) continue;
        m.h = Math.floor((o.h + 100 + r() * 160) % 360);
        if (r() < 0.5) m.l = Math.max(30, Math.min(75, o.l + (o.l > 55 ? -16 : 16)));
        regions.push({ x: o.x, y: o.y, r: o.r }); diffs.push({ kind, regions: [{ x: o.x, y: o.y, r: o.r }] });
      } else if (kind === "remove") {
        if (!sep(o.x, o.y, o.r)) continue;
        removed.add(o.i);
        regions.push({ x: o.x, y: o.y, r: o.r }); diffs.push({ kind, regions: [{ x: o.x, y: o.y, r: o.r }] });
      } else if (kind === "shape") {
        if (!sep(o.x, o.y, o.r)) continue;
        m.t = pick(r, TYPES.filter((t) => t !== o.t));
        regions.push({ x: o.x, y: o.y, r: o.r }); diffs.push({ kind, regions: [{ x: o.x, y: o.y, r: o.r }] });
      } else if (kind === "resize") {
        const f = r() < 0.5 ? 0.55 : 1.65, nr = R1(o.r * f);
        if (f > 1 && !free(o.x, o.y, nr, o.i)) continue;
        const rad = Math.max(o.r, nr);
        if (!sep(o.x, o.y, rad)) continue;
        m.r = nr;
        const oc = occupied.find((q) => q.i === o.i); oc.r = Math.max(oc.r, nr);
        regions.push({ x: o.x, y: o.y, r: rad }); diffs.push({ kind, regions: [{ x: o.x, y: o.y, r: R1(rad) }] });
      } else if (kind === "move") {
        const ang = r() * Math.PI * 2, d = o.r * rr(r, 1.8, 3);
        const x2 = o.x + Math.cos(ang) * d, y2 = o.y + Math.sin(ang) * d;
        if (!free(x2, y2, o.r, o.i)) continue;
        if (!sep(o.x, o.y, o.r) || !sep(x2, y2, o.r)) continue;
        m.x = R1(x2); m.y = R1(y2);
        occupied.push({ i: -1, x: m.x, y: m.y, r: o.r });
        regions.push({ x: o.x, y: o.y, r: o.r }, { x: m.x, y: m.y, r: o.r });
        diffs.push({ kind, regions: [{ x: o.x, y: o.y, r: o.r }, { x: m.x, y: m.y, r: o.r }] });
      }
      used.add(o.i); done = true;
    }
    if (!done) return null;
  }
  mod.fg = mod.fg.filter((o) => !removed.has(o.i));
  diffs.forEach((d) => { d.note = NOTE[d.kind]; });
  shuffle(r, diffs);
  return { mod, diffs };
}

export function generateRound(seed = (Math.random() * 4294967296) >>> 0) {
  for (let a = 0; a < 80; a++) {
    const r = rng(seed + a * 7919);
    const orig = makeScene(r);
    const res = makeDiffs(orig, r);
    if (res && res.diffs.length === NDIFF) return { orig, mod: res.mod, diffs: res.diffs };
  }
  throw new Error("generate failed");
}
