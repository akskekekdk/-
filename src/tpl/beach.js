// 템플릿 beach: 여름 해변 (바다·요트, 가게, 파라솔·선베드, 배구 네트, 서핑보드, 안전요원 탑, 사람 6명)
export const name = "beach";
export const types = {
  beach_boat: { vn: 4, cy: -1.0, rf: 1.1 },
  beach_umbrella: { vn: 4, cy: -2.0, rf: 1.2 },
  beach_lounger: { vn: 4, cy: -0.6, rf: 1.0 },
  beach_towel: { vn: 4, cy: -0.1, rf: 1.0 },
  beach_ball: { vn: 3, cy: -1.0, rf: 1.0 },
  beach_castle: { vn: 4, cy: -0.9, rf: 1.15 },
  beach_rack: { vn: 4, cy: -1.2, rf: 1.2 },
  beach_tower: { vn: 3, cy: -1.9, rf: 1.35 },
  beach_net: { vn: 1, cy: -0.8, rf: 1.6, diff: false },
  beach_cooler: { vn: 3, cy: -0.9, rf: 0.95 },
  beach_sign: { vn: 4, cy: -0.9, rf: 0.9, noflip: true },
  beach_toy: { vn: 4, cy: -0.6, rf: 0.9 },
  beach_gull: { vn: 2, cy: -0.6, rf: 1.0 },
  beach_kiosk: { vn: 1, cy: -1.4, rf: 1.5, diff: false, noflip: true },
  beach_counter: { vn: 1, cy: -0.4, rf: 1.2, diff: false },
};

export function layout(r, h) {
  const M = h.chance(0.5);
  const j = (a) => h.rr(-a, a);
  const objs = [];
  const add = (o, z) => { if (z) o.z = z; objs.push(o); return o; };
  const bgp = { seed: h.ri(1, 99999), sky: h.pick([200, 206, 212, 198]), sea: h.pick([186, 192, 198, 178]), sand: h.pick([38, 42, 36, 44]), sunx: h.ri(180, 280), hillx: h.pick([30, 70, 250, 290]), wd: h.pick([30, 26, 34]) };
  const kh = h.pick([8, 355, 205, 150, 30]);
  // 구조물
  add(h.obj("beach_kiosk", 56 + j(3), 204, 38, { f: 0, h: kh }));
  add(h.obj("beach_counter", 56 + j(2), 220, 36, { f: 0, h: kh + 20 }));
  add(h.obj("beach_net", 218 + j(3), 190, 21, { f: 0, h: h.pick([8, 48, 200]) }));
  add(h.obj("beach_rack", 146 + j(3), 200, 27, { v: h.ri(0, 3) }));
  add(h.obj("beach_tower", 292 + j(3), 196, 34, { f: 0, v: h.ri(0, 2) }));
  // 바다
  add(h.obj("beach_boat", 145 + j(12), 122 + j(2), 20, { v: h.ri(0, 3) }));
  add(h.obj("beach_boat", 236 + j(8), 108 + j(2), 13, { v: h.ri(0, 3) }));
  add(h.obj("beach_gull", 128 + j(25), 58 + j(8), 12, { v: 1, f: h.ri(0, 1) }));
  // 파라솔 + 선베드 + 일광욕하는 사람
  const lx = 166 + j(3);
  add(h.obj("beach_umbrella", lx + 36, 258, 38, { v: h.ri(0, 3), f: 0 }), -2);
  add(h.obj("beach_lounger", lx, 266, 40, { v: h.ri(0, 3), f: 0 }));
  add(h.char(lx - 8, 266, 33, { f: 0, s: h.pick([0, 3, 0]), p: 6, w: h.pick(["none", "newspaper", "cup"]), e: h.pick([1, 1, 0]), v: h.pick([2, 2, 1]) }), 3);
  add(h.obj("beach_umbrella", 276 + j(3), 272, 34, { v: h.ri(0, 3), f: 0 }), -2);
  add(h.obj("beach_lounger", 248 + j(3), 274, 34, { v: 3, f: 1 }));
  // 가게 앞 손님·냉장박스
  add(h.char(120 + j(3), 240, 34, { f: 1, s: h.pick([0, 1, 5]), p: 9, w: "cup", e: 1, v: h.pick([0, 1, 2]) }));
  add(h.char(56 + j(3), 220, 29, { f: 0, s: 2, p: h.pick([7, 3]), w: "none", e: 2, v: h.pick([0, 1]) }));
  add(h.obj("beach_cooler", 90 + j(2), 248, 19, { v: h.ri(0, 2), f: 0 }));
  add(h.obj("beach_sign", 240 + j(3), 242, 20, { v: h.ri(0, 3) }));
  // 모래사장 소품
  add(h.obj("beach_towel", 60 + j(3), 272, 21, { v: h.ri(0, 3) }));
  add(h.obj("beach_castle", 104 + j(3), 298, 24, { v: h.ri(0, 3), h: h.ri(0, 359) }));
  add(h.obj("beach_toy", 210 + j(3), 304, 13, { v: h.ri(0, 3) }));
  // 앞쪽 사람들
  add(h.char(28 + j(3), 302, 40, { f: 0, s: h.pick([1, 0, 5]), p: 4, w: "none", e: 3, v: h.pick([0, 1, 2]) }));       // 바다를 가리키는 사람
  add(h.char(138 + j(3), 306, 24, { f: 0, s: 0, p: 3, w: "none", e: 2, v: 0 }));                                      // 공 든 아이
  add(h.obj("beach_ball", 168 + j(4), 310, 11, { v: h.ri(0, 2) }));
  add(h.char(272 + j(3), 304, 38, { f: 1, s: h.pick([3, 5]), p: 1, w: h.pick(["bag", "basket"]), e: 1, v: h.pick([0, 1, 3]) })); // 걸어가는 사람

  if (M) objs.forEach((o) => { o.x = Math.round((320 - o.x) * 10) / 10; if (!(o.t === "beach_sign" || o.t === "beach_kiosk")) o.f = o.f ? 0 : 1; });
  const zn = (a) => (M ? [320 - a[2], a[1], 320 - a[0], a[3]] : a);
  const addable = [
    { t: "beach_boat", rmin: 15, rmax: 20, zone: zn([112, 118, 150, 128]) },
    { t: "beach_ball", rmin: 11, rmax: 14, zone: zn([184, 296, 192, 300]) },
    { t: "beach_toy", rmin: 14, rmax: 17, zone: zn([228, 286, 244, 296]) },
    { t: "beach_towel", rmin: 20, rmax: 24, zone: zn([40, 270, 54, 276]) },
    { t: "beach_gull", rmin: 10, rmax: 13, zone: zn([130, 238, 140, 246]), props: { v: 0 } },
  ];
  return { bgp, objs, addable };
}
