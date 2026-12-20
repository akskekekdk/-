// 템플릿 park: 맑은 오후의 도시 공원 (나무, 굽은 길, 연못, 벤치, 수레, 조깅·독서·모이주기·강아지 산책·풍선 아이·사진가)
export const name = "park";
export const types = {
  park_tree: { vn: 3, cy: -2.2, rf: 1.3, diff: false },
  park_bush: { vn: 3, cy: -0.5, rf: 0.8 },
  park_bench: { vn: 3, cy: -0.6, rf: 1.0 },
  park_cart: { vn: 2, cy: -1.2, rf: 1.2 },
  park_lamp: { vn: 3, cy: -1.0, rf: 0.9 },
  park_bin: { vn: 3, cy: -0.55, rf: 0.55 },
  park_sign: { vn: 4, cy: -1.0, rf: 0.6, noflip: true },
  park_pigeons: { vn: 3, cy: -0.3, rf: 1.0 },
  park_dog: { vn: 3, cy: -0.7, rf: 0.95 },
  park_balloon: { vn: 3, cy: -2.3, rf: 0.9 },
  park_kite: { vn: 3, cy: 0, rf: 0.9, removable: true },
  park_ducks: { vn: 3, cy: -0.2, rf: 0.8, movable: false },
  park_bike: { vn: 3, cy: -0.55, rf: 0.9 },
};

function pathX(y, p) { const t = Math.max(0, Math.min(1.15, (y - 104) / 216)); return p.px0 + (p.px1 - p.px0) * t + Math.sin(t * 4.2 + p.ph) * 30 * (0.2 + t); }
function pathHW(y) { const t = Math.max(0, (y - 104) / 216); return 5 + 56 * Math.pow(t, 1.1); }

export function layout(r, h) {
  const M = h.chance(0.5), j = (a) => h.rr(-a, a);
  const objs = [], add = (o, z) => { if (z) o.z = z; objs.push(o); return o; };
  const bgp = { seed: h.ri(1, 99999), sky: h.pick([200, 208, 214, 196]) + h.ri(-4, 4), gh: h.pick([78, 88, 96, 104, 62]) + h.ri(-3, 3), pt: h.pick([36, 30, 42, 24]), sx: h.ri(40, 280), px0: 188 + j(14), px1: 128 + j(16), ph: h.rr(-0.6, 0.9), pcx: 84 + j(6), m: M ? 1 : 0 };
  const px = (y) => pathX(y, bgp), hw = (y) => pathHW(y);
  const leaf = () => h.pick([96, 104, 112, 88, 118, 72]);

  // 구조: 큰 나무들
  add(h.obj("park_tree", 22 + j(5), 166, 52 + j(3), { f: 0, v: h.ri(0, 2), h: leaf(), l: h.ri(46, 54) }));
  add(h.obj("park_tree", 300 + j(5), 150, 48 + j(3), { f: 0, v: h.ri(0, 2), h: leaf(), l: h.ri(46, 54) }));
  add(h.obj("park_tree", 156 + j(14), 124, 26, { f: 0, v: h.ri(0, 2), h: leaf(), l: h.ri(44, 52) }));
  add(h.obj("park_tree", 232 + j(8), 120, 22, { f: 0, v: h.ri(0, 2), h: leaf(), l: h.ri(44, 52) }));

  // 연못 위 오리
  add(h.obj("park_ducks", bgp.pcx + j(12), 154, 34, { v: h.ri(0, 2), h: h.ri(20, 60) }), 2);

  // 벤치 + 책 읽는 사람
  const bx = 246 + j(5), by = 188 + j(3);
  add(h.obj("park_bench", bx, by, 30, { f: 0, v: h.pick([0, 1]), h: h.pick([150, 12, 30, 200, 90]) }));
  add(h.char(bx + j(3), by + 1, 34, { f: h.chance(0.5) ? 1 : 0, s: h.pick([0, 1, 5]), p: 6, w: "newspaper", e: h.pick([0, 1]), v: h.pick([0, 1, 2]) }), 3);
  // 빈 벤치 (왼쪽, 연못 가)
  add(h.obj("park_bench", 44 + j(5), 238 + j(3), 28, { f: h.chance(0.5) ? 1 : 0, v: h.pick([1, 2]), h: h.pick([150, 12, 30, 200]) }));
  // 가로등, 표지판, 쓰레기통, 자전거
  const ly = 176; add(h.obj("park_lamp", px(ly) + hw(ly) + 16, ly, 34, { f: 0, v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.obj("park_sign", px(240) + hw(240) + 14 + j(2), 244, 26, { v: h.ri(0, 3), h: h.pick([150, 20, 200, 90]) }));
  add(h.obj("park_bin", 296 + j(3), 214, 28, { v: h.ri(0, 2), h: h.pick([150, 20, 90, 210]) }));
  add(h.obj("park_bike", 238 + j(4), 312, 30, { f: h.chance(0.5) ? 1 : 0, v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.obj("park_bush", 134 + j(4), 170, 20, { f: 0, v: h.ri(0, 2), h: h.pick([330, 20, 280, 45]) }));
  add(h.obj("park_bush", 14 + j(3), 296, 26, { f: 0, v: h.ri(0, 2), h: h.pick([330, 20, 280, 45]) }));
  // 수레 (오른쪽)
  add(h.obj("park_cart", 280 + j(4), 276, 38, { f: 0, v: h.ri(0, 1), h: h.pick([350, 10, 160, 200, 38]), h2: h.ri(0, 359) }));

  // 연
  const kx = 190 + j(50), ky = 38 + j(8);
  add(h.obj("park_kite", kx, ky, 16, { v: h.ri(0, 2), h: h.ri(0, 359), sx: -30 + j(20), sy: 60 }), 0);

  // 사람들
  const jy = 268 + j(3);
  add(h.char(px(jy) - 34 + j(6), jy, 40, { f: h.chance(0.5) ? 1 : 0, s: 0, p: 1, w: "none", e: h.pick([1, 2]), v: h.pick([0, 2, 3]), h2: h.ri(180, 260) }));
  add(h.char(54 + j(4), 300, 40, { f: 0, s: h.pick([3, 5]), p: 0, w: "bread", e: 1, v: h.pick([1, 3]), l: h.ri(44, 56) }));
  add(h.obj("park_pigeons", 92 + j(3), 308, 16, { f: 0, v: h.ri(0, 2) }));
  const wy = 206 + j(3), wx = px(wy) + 34 + j(4), df = h.chance(0.5) ? 1 : 0;
  add(h.char(wx, wy, 36, { f: df, s: h.pick([1, 3, 5]), p: 1, w: "none", e: 1, v: h.pick([0, 1, 3]) }));
  const dx = wx + (df ? 32 : -32), dy = wy + 4;
  add(h.obj("park_dog", dx, dy, 18, { f: df ? 0 : 1, v: h.ri(0, 2), h: h.pick([28, 35, 20, 42]), lx: (wx - dx) * (df ? 1 : -1), ly: -26 }), 0);
  const kx2 = 186 + j(8), ky2 = 306;
  add(h.char(kx2, ky2, 30, { f: h.chance(0.5) ? 1 : 0, s: 0, p: 3, w: "none", e: 2, v: h.pick([0, 1]) }));
  add(h.obj("park_balloon", kx2 + 9 + j(2), ky2 - 40, 13, { f: 0, v: h.ri(0, 2), h: h.ri(0, 359) }), 200);
  add(h.char(112 + j(5), 200 + j(2), 33, { f: 1, s: h.pick([1, 5, 0]), p: 9, w: "phone", e: h.pick([1, 2]), v: h.pick([1, 2]) }));

  if (M) objs.forEach((o) => { o.x = Math.round((320 - o.x) * 10) / 10; if (o.t !== "park_sign") o.f = o.f ? 0 : 1; });
  const zn = (a) => (M ? [320 - a[2], a[1], 320 - a[0], a[3]] : a);
  const addable = [
    { t: "park_bush", rmin: 19, rmax: 22, zone: zn([19, 175, 27, 181]) },
    { t: "park_bin", rmin: 23, rmax: 26, zone: zn([294, 306, 302, 311]) },
    { t: "park_pigeons", rmin: 14, rmax: 16, zone: zn([122, 295, 130, 300]) },
    { t: "park_kite", rmin: 14, rmax: 17, zone: zn([106, 25, 114, 30]), props: { sx: -24, sy: 70 } },
  ];
  return { bgp, objs, addable };
}
