// 템플릿 bread: 빵집 (유리 진열장 카운터, 점원, 줄 선 손님들, 차양 램프)
export const name = "bread";
export const types = {
  bread_counter: { vn: 1, cy: -0.5, rf: 1.3, diff: false },
  bread_basket: { vn: 3, cy: -0.9, rf: 0.8 },
  bread_crate: { vn: 3, cy: -0.5, rf: 0.8 },
  bread_cake: { vn: 4, cy: -0.55, rf: 0.7 },
  bread_tray: { vn: 4, cy: -0.25, rf: 0.8 },
  bread_lamp: { vn: 3, cy: -0.5, rf: 0.8 },
  bread_sign: { vn: 3, cy: -0.6, rf: 0.7 },
  bread_board: { vn: 3, cy: -0.7, rf: 0.8, noflip: true },
  bread_pot: { vn: 2, cy: -0.7, rf: 0.7 },
};

export function layout(r, h) {
  const M = h.chance(0.5), j = (a) => h.rr(-a, a);
  const objs = [], add = (o, z) => { if (z) o.z = z; objs.push(o); return o; };
  const bgp = { seed: h.ri(1, 99999), stucco: h.chance(0.3), brick: h.pick([10, 16, 22, 30, 200]), c1: h.pick([150, 8, 205, 335, 38]), stripes: h.pick([8, 9]), glow: h.pick([26, 30, 22]), tile: h.pick([30, 200, 10, 90]) };
  const cx = 170 + j(5);
  add(h.obj("bread_counter", cx, 252, 72, { f: 0, k: h.ri(0, 99) }));
  // 점원: 쟁반/빵을 들고 있다
  const cp = h.pick([2, 7]);
  add(h.char(cx - 6 + j(10), 247, 52, { f: 0, s: 2, p: cp, w: cp === 2 ? h.pick(["tray", "bread"]) : "bread", e: 1, v: h.pick([0, 1, 2]) }));
  // 카운터 위
  add(h.obj("bread_cake", cx - 60 + j(3), 186, 30, { f: 0, v: h.ri(0, 3) }), 40);
  add(h.obj("bread_tray", cx + 56 + j(3), 186, 28, { f: 0, v: h.ri(0, 3) }), 40);
  // 차양 아래 램프/간판
  add(h.obj("bread_lamp", 62 + j(6), 100 + j(3), 22, { v: h.ri(0, 2), hang: 8 }));
  add(h.obj("bread_lamp", 268 + j(6), 100 + j(3), 22, { v: h.ri(0, 2), hang: 8 }));
  add(h.obj("bread_sign", cx - 52 + j(4), 132 + j(2), 26, { v: h.ri(0, 2), hang: 6 }));
  // 왼쪽: 칠판 메뉴판 + 바구니 + 구경하는 사람
  add(h.obj("bread_board", 36 + j(4), 300, 56, { v: h.ri(0, 2) }));
  add(h.obj("bread_basket", 14 + j(3), 238, 34, { v: h.ri(0, 2) }));
  add(h.char(92 + j(3), 304, 46, { f: 1, s: h.pick([0, 1, 5]), p: 4, e: h.pick([1, 3]), w: "none", v: h.pick([0, 1, 2]) }));
  // 줄 선 손님들
  add(h.char(252 + j(4), 308, 45, { f: 1, s: h.pick([3, 5]), p: h.pick([5, 0]), w: "bag", e: 1, v: h.pick([0, 3]) }));
  add(h.char(214 + j(4), 318, 28, { f: 1, s: 0, p: h.pick([3, 5]), w: "bread", e: 2, v: 0 }));
  add(h.char(292 + j(3), 292, 43, { f: 1, s: h.pick([1, 0, 5]), p: 9, w: "phone", e: h.pick([2, 0, 1]), v: h.pick([0, 1, 2]) }));
  // 바닥/문 옆
  add(h.obj("bread_crate", 148 + j(4), 322, 28, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.obj("bread_pot", 306, 226, 34, { v: h.ri(0, 1) }));

  if (M) objs.forEach((o) => { o.x = Math.round((320 - o.x) * 10) / 10; if (o.t !== "bread_board") o.f = o.f ? 0 : 1; });
  const zn = (a) => (M ? [320 - a[2], a[1], 320 - a[0], a[3]] : a);
  const addable = [
    { t: "bread_crate", rmin: 22, rmax: 25, zone: zn([176, 313, 184, 319]) },
    { t: "bread_pot", rmin: 24, rmax: 28, zone: zn([44, 222, 52, 228]) },
    { t: "bread_lamp", rmin: 20, rmax: 24, zone: zn([194, 100, 202, 102]), props: { hang: 8 } },
    { t: "char", rmin: 26, rmax: 30, zone: zn([108, 300, 116, 306]), props: { s: 0, p: 0, e: 2 } },
  ];
  return { bgp, objs, addable };
}
