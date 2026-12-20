// 템플릿 fruit: 과일·채소 가게 (가판대, 계단식 상자, 천막, 가격판, 저울, 사람 5명)
export const name = "fruit";
export const types = {
  fruit_counter: { vn: 1, cy: -0.4, rf: 1.2, diff: false },
  fruit_crate: { vn: 6, cy: -0.75, rf: 1.0 },
  fruit_basket: { vn: 3, cy: -0.55, rf: 0.8 },
  fruit_sack: { vn: 3, cy: -0.5, rf: 0.7 },
  fruit_pile: { vn: 3, cy: -0.8, rf: 0.95 },
  fruit_sign: { vn: 6, cy: -0.75, rf: 0.6, noflip: true },
  fruit_board: { vn: 3, cy: -0.5, rf: 0.85, noflip: true },
  fruit_scale: { vn: 2, cy: -1.1, rf: 1.0 },
  fruit_bunting: { vn: 2, cy: -0.1, rf: 1.5, noflip: true },
  fruit_pot: { vn: 2, cy: -0.6, rf: 0.7 },
};

export function layout(r, h) {
  const M = h.chance(0.5); // 좌우 반전 배치
  const j = (a) => h.rr(-a, a);
  const objs = [];
  const add = (o, zOff) => { if (zOff) o.z = zOff; objs.push(o); return o; };
  const c1 = h.pick([6, 150, 205, 38, 335, 100]);
  const bgp = { seed: h.ri(1, 99999), wall: h.pick([38, 30, 46, 160, 195, 85]) + h.ri(-6, 6), gh: h.pick([28, 35, 200, 90]), c1, c2: h.pick([42, 48, 36, 30]), stripes: h.pick([8, 9, 10]) };
  const dir = M ? -1 : 1, X = (x) => (M ? 320 - x : x);

  // 구조: 가판대
  const cx = 192 + j(8);
  add(h.obj("fruit_counter", cx, 252, 70, { f: 0, v: 0 }));
  // 가게 주인 (앞치마)
  const vp = h.pick([0, 3, 7]);
  add(h.char(cx - 4 + j(4), 247, 50 + j(2), { f: 0, s: 2, p: vp, w: vp === 7 ? "fruit" : "none", e: h.pick([1, 2]), v: h.pick([0, 0, 1, 2]), h: h.ri(0, 359) }), 0);
  // 가판대 위 소품
  add(h.obj("fruit_crate", cx - 62 + j(3), 192, 27, { f: 0, v: h.ri(0, 5) }), 40);
  add(h.obj("fruit_basket", cx + 64 + j(3), 192, 25, { f: 0, v: h.ri(0, 2) }), 40);
  add(h.obj("fruit_sign", cx + 32 + j(3), 192, 22, { v: h.ri(0, 5) }), 41);
  // 천막 아래 매달린 것
  add(h.obj("fruit_board", 82 + j(8), 138 + j(4), 38, { v: h.ri(0, 2), hang: 30, h: h.ri(0, 359) }));
  add(h.obj("fruit_scale", 268 + j(8), 148 + j(3), 33, { v: h.ri(0, 1) }));
  add(h.obj("fruit_bunting", 160 + j(10), 96 + j(3), 38, { v: h.ri(0, 1) }));
  // 왼쪽 바닥: 계단식 큰 상자 + 푯말
  add(h.obj("fruit_crate", 60 + j(5), 266, 50, { f: 0, v: h.ri(0, 5) }));
  add(h.obj("fruit_sign", 84 + j(4), 268, 30, { v: h.ri(0, 5) }), 30);
  // 바닥 소품
  add(h.obj("fruit_pile", 34 + j(4), 322, 30, { v: h.ri(0, 2) }));
  add(h.obj("fruit_sack", 232 + j(4), 322, 30, { v: h.ri(0, 2) }));
  // 사람들
  const f1 = h.char(116 + j(5), 296 + j(2), 50, { f: 1, s: h.pick([0, 1, 5]), p: 4, e: 2, w: "none", v: h.pick([0, 1, 2]) });   // 손가락으로 가리키며 흥정
  add(f1);
  add(h.char(262 + j(6), 304, 47, { f: 1, s: h.pick([5, 3]), p: 5, w: "basket", e: 1, v: h.pick([0, 3]), l: h.ri(44, 56) })); // 장바구니 든 할머니
  add(h.char(150 + j(5), 312, 30, { f: 0, s: 0, p: h.pick([3, 2]), w: "fruit", e: 2, v: 0 }));                          // 신난 아이
  add(h.char(112 + j(4), 222, 36, { f: 0, s: h.pick([3, 5]), p: h.pick([1, 5]), w: h.pick(["bag", "none"]), e: 1, v: h.pick([0, 3]) })); // 뒤에서 지나가는 사람

  // 거울 반전 (글자 있는 물체는 안 뒤집힘)
  if (M) objs.forEach((o) => { o.x = Math.round((320 - o.x) * 10) / 10; if (!(o.t === "fruit_sign" || o.t === "fruit_board" || o.t === "fruit_bunting")) o.f = o.f ? 0 : 1; });
  const zn = (a) => (M ? [320 - a[2], a[1], 320 - a[0], a[3]] : a);
  const addable = [
    { t: "fruit_basket", rmin: 22, rmax: 28, zone: zn([176, 298, 214, 306]) },
    { t: "fruit_pile", rmin: 24, rmax: 28, zone: zn([188, 300, 206, 308]) },
    { t: "fruit_sign", rmin: 22, rmax: 26, zone: zn([164, 284, 176, 290]) },
    { t: "fruit_pot", rmin: 28, rmax: 32, zone: zn([296, 232, 304, 240]) },
    { t: "char", rmin: 28, rmax: 32, zone: zn([20, 203, 36, 210]), props: { s: 0, p: 0, e: 2 } },
  ];
  return { bgp, objs, addable };
}
