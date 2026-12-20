// 틀린그림찾기 생성기 (서버 전용). 화면은 3×2 칸, 칸마다 장면 템플릿(src/tpl/*.js)이 사람·소품을 배치한다.
// 클라이언트는 장면(JSON)을 받아 public/art/*.js 로 그린다. 정답 위치는 서버만 안다.
import { TEMPLATES, TYPES } from "./tpl/index.js";
import { helpers } from "./tpl/common.js";

export const W = 960, H = 640, CW = 320, CH = 320;
export const NDIFF = 10;

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const R1 = (n) => Math.round(n * 10) / 10;
const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
const info = (t) => TYPES[t] || { vn: 1, cy: -0.5, rf: 1 };
// 눈에 보이는 중심/반지름(정답 판정 영역)
export const reg = (o) => { const f = info(o.t); return { x: R1(o.x), y: R1(o.y + f.cy * o.r), r: R1(f.rf * o.r) }; };

export function makeScene(r) {
  const h = helpers(r);
  const order = h.shuffle(TEMPLATES.map((_, i) => i));
  const cells = [], fg = [], meta = [];
  let id = 0;
  for (let ci = 0; ci < 6; ci++) {
    const tpl = TEMPLATES[order[ci % order.length]];
    const L = tpl.layout(r, h);
    cells.push({ tpl: tpl.name, bgp: L.bgp || {} });
    meta.push({ addable: L.addable || [] });
    const ox = (ci % 3) * CW, oy = Math.floor(ci / 3) * CH;
    for (const o of L.objs) {
      const f = info(o.t);
      fg.push({ h: 0, h2: 0, l: 52, v: 0, k: 0, p: 0, ...o, f: f.noflip ? 0 : (o.f || 0), x: R1(o.x + ox), y: R1(o.y + oy), c: ci, i: id++ });
    }
  }
  return { scene: { cells, fg }, meta };
}

const NOTE = { color: "색이 바뀜", remove: "사라짐", add: "새로 생김", move: "위치가 바뀜", variant: "모양(디테일)이 바뀜" };
const KIND_POOL = ["color", "color", "color", "remove", "remove", "add", "add", "move", "variant", "variant"];

function makeDiffs(orig, meta, r) {
  const h = helpers(r);
  const mod = JSON.parse(JSON.stringify(orig));
  const byI = new Map(mod.fg.map((o) => [o.i, o]));
  const removed = new Set(), used = new Set(), regions = [], diffs = [];
  const GAP = 22;
  const sep = (g) => regions.every((q) => dist(q.x, q.y, g.x, g.y) >= q.r + g.r + GAP);
  const inCell = (g, ci) => { const x0 = (ci % 3) * CW, y0 = Math.floor(ci / 3) * CH; return g.x - g.r * 0.5 >= x0 + 4 && g.x + g.r * 0.5 <= x0 + CW - 4 && g.y - g.r * 0.5 >= y0 + 4 && g.y + g.r * 0.5 <= y0 + CH - 4; };
  const quota = h.shuffle([2, 2, 2, 2, 1, 1]);
  let nextI = 1000;
  for (let ci = 0; ci < 6; ci++) {
    const kinds = h.shuffle(KIND_POOL.slice());
    let need = quota[ci];
    for (const kind of kinds) {
      if (!need) break;
      let done = false;
      for (let tries = 0; tries < 300 && !done; tries++) {
        if (kind === "add") {
          const ad = meta[ci].addable; if (!ad.length) break;
          const a = h.pick(ad), rad = h.rr(a.rmin, a.rmax);
          const x = h.rr(a.zone[0], a.zone[2]) + (ci % 3) * CW, y = h.rr(a.zone[1], a.zone[3]) + Math.floor(ci / 3) * CH;
          const o = a.t === "char" ? h.char(x, y, rad, { ...(a.props || {}) }) : h.obj(a.t, x, y, rad, { ...(a.props || {}) });
          const f = info(o.t); if (f.noflip) o.f = 0;
          const g = reg(o);
          if (!sep(g) || !inCell(g, ci)) continue;
          // 이미 있는 물체와 겹치지 않는 빈자리에만 놓는다
          if (mod.fg.some((q) => q.c === ci && info(q.t).diff !== false && dist(reg(q).x, reg(q).y, g.x, g.y) < (reg(q).r + g.r) * 0.62)) continue;
          o.c = ci; o.i = nextI++; mod.fg.push(o); regions.push(g); diffs.push({ kind, regions: [g] }); done = true; continue;
        }
        const cands = orig.fg.filter((o) => o.c === ci && !used.has(o.i) && info(o.t).diff !== false &&
          (kind !== "remove" || info(o.t).removable !== false) && (kind !== "move" || info(o.t).movable !== false) &&
          (kind !== "variant" || info(o.t).vn > 1 || info(o.t).pn > 1));
        if (!cands.length) break;
        const o = h.pick(cands), m = byI.get(o.i), g = reg(o), f = info(o.t);
        if (kind === "color") {
          if (!sep(g)) continue;
          m.h = (o.h + h.ri(90, 250)) % 360; if (f.recolor2) m.h2 = (o.h2 + h.ri(90, 250)) % 360;
          regions.push(g); diffs.push({ kind, regions: [g] });
        } else if (kind === "remove") {
          if (!sep(g)) continue;
          removed.add(o.i); regions.push(g); diffs.push({ kind, regions: [g] });
        } else if (kind === "variant") {
          if (!sep(g)) continue;
          let note;
          if (f.pn > 1 && (f.vn <= 1 || h.chance(0.5))) { m.p = (o.p + h.ri(1, f.pn - 1)) % f.pn; note = "자세가 바뀜"; }
          else m.v = (o.v + h.ri(1, f.vn - 1)) % f.vn;
          regions.push(g); diffs.push({ kind, regions: [g], note });
        } else if (kind === "move") {
          const dx = (h.chance(0.5) ? -1 : 1) * o.r * h.rr(1.0, 1.8), dy = h.rr(-0.3, 0.3) * o.r;
          const o2 = { ...o, x: o.x + dx, y: o.y + dy }, g2 = reg(o2);
          if (!inCell(g2, ci) || !sep(g) || !sep(g2)) continue;
          m.x = R1(o2.x); m.y = R1(o2.y); regions.push(g, g2); diffs.push({ kind, regions: [g, g2] });
        }
        used.add(o.i); done = true;
      }
      if (done) need--;
    }
    if (need) return null;
  }
  mod.fg = mod.fg.filter((o) => !removed.has(o.i));
  diffs.forEach((d) => { d.note = d.note || NOTE[d.kind]; });
  h.shuffle(diffs);
  return { mod, diffs };
}

export function generateRound(seed = (Math.random() * 4294967296) >>> 0) {
  for (let a = 0; a < 60; a++) {
    const r = rng(seed + a * 7919);
    const { scene, meta } = makeScene(r);
    const res = makeDiffs(scene, meta, r);
    if (res && res.diffs.length === NDIFF) return { orig: scene, mod: res.mod, diffs: res.diffs };
  }
  throw new Error("generate failed");
}
