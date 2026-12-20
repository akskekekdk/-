// 틀린그림찾기용 그림 생성기. 서버에서만 실행되고, 클라이언트는 장면(JSON)을 받아 캔버스로 그린다.
// 장면: 하늘 + 먼 건물 + 길바닥 위에 집·사람·가판대·나무·가로등·상자·풍선·간판 등이 배치된 거리 풍경.
export const W = 960, H = 640;
export const NDIFF = 10;
export const HORIZON = 335;

// 종류별: 크기 범위, 선택 비중, 변형(v) 개수, 정답 영역 반지름 배율
const T = {
  person:  { r: null, w: 46, vn: 4, rf: 1.25 },
  stall:   { r: [46, 58], w: 9, vn: 4, rf: 1.4 },
  tree:    { r: [38, 54], w: 9, vn: 4, rf: 1.3 },
  lamp:    { r: [32, 42], w: 4, vn: 2, rf: 1.2 },
  crates:  { r: [22, 30], w: 6, vn: 3, rf: 1.2 },
  barrel:  { r: [18, 26], w: 4, vn: 3, rf: 1.1 },
  umbrella:{ r: [34, 44], w: 5, vn: 3, rf: 1.25 },
  balloon: { r: [20, 28], w: 4, vn: 3, rf: 1.25 },
  sign:    { r: [34, 44], w: 4, vn: 8, rf: 1.35 },
  cart:    { r: [32, 42], w: 4, vn: 3, rf: 1.3 },
  house:   { r: [52, 62], w: 0, vn: 4, rf: 1.4 },
  bench:   { r: [30, 40], w: 0, vn: 3, rf: 1.3 },
  tent:    { r: [48, 58], w: 0, vn: 4, rf: 1.4 },
  flower:  { r: [22, 30], w: 0, vn: 3, rf: 1.2 },
  sandcastle: { r: [22, 30], w: 0, vn: 3, rf: 1.15 },
  table:   { r: [30, 38], w: 0, vn: 3, rf: 1.25 },
};
// 장면 종류(상황). back: 뒷줄에 늘어놓을 큰 물체, wt: 길 위 물체 비중
const THEMES = {
  market:   { bunt: 1, back: "house", gr: [[15, 45], 18, 38], sea: false, far: [200, 260], wt: { person: 46, stall: 9, tree: 5, lamp: 4, crates: 6, barrel: 4, umbrella: 3, balloon: 3, sign: 4, cart: 4 } },
  park:     { bunt: 1, back: "tree",  gr: [[105, 130], 38, 36], sea: false, far: [110, 140], wt: { person: 40, tree: 14, bench: 10, lamp: 5, balloon: 5, flower: 9, umbrella: 4, cart: 4, sign: 3 } },
  beach:    { back: "tent",  gr: [[38, 46], 55, 68], sea: true, far: null, wt: { person: 44, umbrella: 14, sandcastle: 8, balloon: 5, barrel: 3, cart: 4, sign: 3, crates: 4, bench: 3 } },
  station:  { back: "house", gr: [[210, 230], 8, 42], sea: false, far: [210, 240], wt: { person: 52, bench: 12, sign: 10, lamp: 6, crates: 6, cart: 6, balloon: 2, barrel: 2 } },
  festival: { bunt: 1, back: "tent",  gr: [[25, 40], 25, 40], sea: false, far: [250, 290], wheel: true, wt: { person: 44, stall: 8, balloon: 12, lamp: 7, cart: 6, sign: 5, barrel: 3, crates: 3, tree: 3, umbrella: 4 } },
  cafe:     { bunt: 1, back: "house", gr: [[20, 40], 20, 46], sea: false, far: [190, 240], wt: { person: 38, table: 16, umbrella: 8, tree: 6, lamp: 5, flower: 8, sign: 4, bench: 4, cart: 4 } },
};
const THEME_NAMES = Object.keys(THEMES);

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
const ri = (r, a, b) => Math.floor(rr(r, a, b + 1));
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
const shuffle = (r, arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
const R1 = (n) => Math.round(n * 10) / 10;

// 물체의 "눈에 보이는 중심/반지름" (정답 판정 영역)
const reg = (o) => ({ x: R1(o.x), y: R1(o.y - 1.1 * o.r), r: R1(T[o.t].rf * o.r) });

function pickType(r, wt) {
  const ks = Object.keys(wt);
  let n = r() * ks.reduce((a, t) => a + wt[t], 0);
  for (const t of ks) { n -= wt[t]; if (n <= 0) return t; }
  return "person";
}
function sizeFor(r, t, y) {
  if (t === "person") return R1(24 + Math.max(0, (y - 375)) / 255 * 20 + rr(r, -2, 3));
  const [a, b] = T[t].r; return R1(rr(r, a, b));
}
function makeObj(r, i, t, x, y, rad) {
  return { i, t, x: R1(x), y: R1(y), r: R1(rad), h: ri(r, 0, 359), h2: ri(r, 0, 359), l: ri(r, 46, 60), v: ri(r, 0, T[t].vn - 1), k: ri(r, 0, 127), p: t === "person" ? ri(r, 0, 7) : 0, f: r() < 0.5 ? 1 : 0 };
}

function makeScene(r, theme) {
  const th = THEMES[theme];
  const day = theme === "station" ? true : r() < (theme === "festival" ? 0.4 : 0.75);
  const sc = {
    th: theme, night: !day,
    sky: day ? [ri(r, 190, 215), ri(r, 30, 55)] : [ri(r, 250, 290), ri(r, 10, 35)],
    gr: [ri(r, th.gr[0][0], th.gr[0][1]), th.gr[1], th.gr[2]],
    sea: th.sea, wheel: th.wheel ? R1(rr(r, 120, 840)) : 0,
    far: [], clouds: [], dots: [], fg: [], bunt: [],
  };
  if (th.bunt) for (let i = 0; i < ri(r, 2, 3); i++) sc.bunt.push({ x1: ri(r, -20, 200), x2: ri(r, 700, 980), y1: ri(r, 55, 140), y2: ri(r, 55, 140), sag: ri(r, 30, 70), h: ri(r, 0, 359) });
  if (th.far) for (let x = -20; x < W;) { const w = ri(r, 50, 110), h = ri(r, 90, 210); sc.far.push({ x, w, h, hue: ri(r, th.far[0], th.far[1]), win: ri(r, 0, 2) }); x += w - 6; }
  for (let i = 0; i < 6; i++) sc.clouds.push({ x: R1(rr(r, 0, W)), y: R1(rr(r, 20, 140)), r: R1(rr(r, 26, 50)) });
  for (let i = 0; i < 110; i++) sc.dots.push({ x: R1(rr(r, 0, W)), y: R1(rr(r, HORIZON + 5, H)), r: R1(rr(r, 2, 8)), d: ri(r, -10, 10) });
  let id = 0;
  for (let x = 70; x < W - 40; x += rr(r, 135, 160)) {
    sc.fg.push({ ...makeObj(r, id++, th.back, x, rr(r, 305, 335), rr(r, 52, 62)) });
  }
  const occ = sc.fg.map((o) => ({ ...reg(o) }));
  for (let tries = 0; tries < 9000 && sc.fg.length < 84; tries++) {
    const t = pickType(r, th.wt), y = rr(r, 378, 628), rad = sizeFor(r, t, y);
    const x = rr(r, rad * 1.3, W - rad * 1.3);
    const yy = t === "balloon" ? rr(r, 170, 560) : y;
    const o = makeObj(r, id, t, x, yy, rad), g = reg(o);
    if (!occ.every((q) => dist(q.x, q.y, g.x, g.y) >= (q.r + g.r) * 0.82)) continue;
    id++; sc.fg.push(o); occ.push(g);
  }
  return sc;
}

const NOTE = { color: "색이 바뀜", remove: "사라짐", add: "새로 생김", move: "위치가 바뀜", variant: "모양(디테일)이 바뀜" };

function makeDiffs(orig, r) {
  const mod = JSON.parse(JSON.stringify(orig));
  const byI = new Map(mod.fg.map((o) => [o.i, o]));
  const removed = new Set();
  const occupied = orig.fg.map((o) => ({ i: o.i, ...reg(o) }));
  const regions = [];
  const used = new Set();
  const GAP = 30;
  const sep = (g) => regions.every((q) => dist(q.x, q.y, g.x, g.y) >= q.r + g.r + GAP);
  const free = (g, ign) => g.x - g.r >= 4 && g.x + g.r <= W - 4 && g.y - g.r >= 4 && g.y + g.r <= H - 4 &&
    occupied.every((q) => q.i === ign || dist(q.x, q.y, g.x, g.y) >= (q.r + g.r) * 0.8);
  const addable = Object.keys(THEMES[orig.th].wt).filter((t) => t !== "stall" && t !== "lamp");
  const kinds = shuffle(r, ["color", "color", "color", "remove", "remove", "add", "add", "move", "variant", "variant"]);
  const diffs = [];
  let nextI = 1000;
  for (const kind of kinds) {
    let done = false;
    for (let tries = 0; tries < 600 && !done; tries++) {
      if (kind === "add") {
        const t = pick(r, addable), y = rr(r, 385, 625), rad = sizeFor(r, t, y);
        const x = rr(r, rad * 1.3, W - rad * 1.3), yy = t === "balloon" ? rr(r, 200, 540) : y;
        const o = makeObj(r, nextI, t, x, yy, rad), g = reg(o);
        if (!free(g, -1) || !sep(g)) continue;
        nextI++; mod.fg.push(o); occupied.push({ i: o.i, ...g }); regions.push(g);
        diffs.push({ kind, regions: [g] }); done = true; continue;
      }
      const wantHouse = kind === "color" || kind === "variant";
      const cands = orig.fg.filter((o) => !used.has(o.i) && (wantHouse || o.t !== "house"));
      if (!cands.length) return null;
      const o = pick(r, cands), m = byI.get(o.i), g = reg(o);
      if (kind === "color") {
        if (!sep(g)) continue;
        m.h = (o.h + ri(r, 100, 260)) % 360;
        if (o.t === "house" && r() < 0.5) m.h2 = (o.h2 + ri(r, 100, 260)) % 360;
        regions.push(g); diffs.push({ kind, regions: [g] });
      } else if (kind === "remove") {
        if (!sep(g)) continue;
        removed.add(o.i); regions.push(g); diffs.push({ kind, regions: [g] });
      } else if (kind === "variant") {
        if (!sep(g)) continue;
        let note;
        if (o.t === "person" && r() < 0.5) { m.p = (o.p + ri(r, 1, 7)) % 8; note = "자세가 바뀜"; }
        else m.v = (o.v + ri(r, 1, T[o.t].vn - 1)) % T[o.t].vn;
        regions.push(g); diffs.push({ kind, regions: [g], note });
      } else if (kind === "move") {
        const dx = (r() < 0.5 ? -1 : 1) * o.r * rr(r, 1.9, 3), dy = rr(r, -0.6, 0.6) * o.r;
        const o2 = { ...o, x: o.x + dx, y: o.y + dy }, g2 = reg(o2);
        if (o2.y < 372 && o.t !== "balloon") continue;
        if (!free(g2, o.i) || !sep(g) || !sep(g2)) continue;
        m.x = R1(o2.x); m.y = R1(o2.y);
        occupied.push({ i: -1, ...g2 }); regions.push(g, g2); diffs.push({ kind, regions: [g, g2] });
      }
      used.add(o.i); done = true;
    }
    if (!done) return null;
  }
  mod.fg = mod.fg.filter((o) => !removed.has(o.i));
  diffs.forEach((d) => { d.note = d.note || NOTE[d.kind]; });
  shuffle(r, diffs);
  return { mod, diffs };
}

export function generateRound(seed = (Math.random() * 4294967296) >>> 0) {
  for (let a = 0; a < 80; a++) {
    const r = rng(seed + a * 7919);
    const orig = makeScene(r, THEME_NAMES[Math.floor(r() * THEME_NAMES.length)]);
    const res = makeDiffs(orig, r);
    if (res && res.diffs.length === NDIFF) return { orig, mod: res.mod, diffs: res.diffs };
  }
  throw new Error("generate failed");
}
