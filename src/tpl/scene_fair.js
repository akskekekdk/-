// 큰 장면 "fair" (960x640): 동네 축제 · 놀이공원 광장. 좌표는 장면 전체 좌표.
export const name = "fair";
export const big = true;
export const types = {
  fair_wheel: { vn: 1, cy: -2.9, rf: 2.2, diff: false, noflip: true },
  fair_carousel: { vn: 3, cy: -1.6, rf: 2.0, movable: false, removable: false, noflip: true },
  fair_bigtop: { vn: 1, cy: -2.0, rf: 2.5, diff: false, noflip: true },
  fair_flags: { vn: 3, cy: 0.3, rf: 1.5, movable: false, noflip: true },
  fair_stall: { vn: 4, cy: -1.7, rf: 1.6, movable: false, noflip: true },
  fair_stallb: { vn: 4, cy: -1.7, rf: 1.6, diff: false, noflip: true },
  fair_booth: { vn: 4, cy: -2.0, rf: 1.7, movable: false, noflip: true },
  fair_ticket: { vn: 2, cy: -1.4, rf: 1.3, movable: false, noflip: true },
  fair_claw: { vn: 3, cy: -1.4, rf: 1.0, noflip: true },
  fair_balloons: { vn: 3, cy: -2.7, rf: 1.9 },
  fair_bench: { vn: 3, cy: -0.9, rf: 1.4, noflip: true },
  fair_bin: { vn: 3, cy: -0.9, rf: 0.8 },
  fair_sign: { vn: 4, cy: -2.0, rf: 1.0, noflip: true },
  fair_aframe: { vn: 3, cy: -0.8, rf: 0.8, noflip: true },
  fair_lamp: { vn: 3, cy: -2.0, rf: 1.3 },
  fair_tree: { vn: 2, cy: -2.5, rf: 1.8, diff: false, noflip: true },
  fair_bush: { vn: 3, cy: -0.7, rf: 0.9 },
  fair_instr: { vn: 3, cy: -1.2, rf: 0.8, movable: false },
  fair_candy: { vn: 1, cy: -1.9, rf: 1.0 },
  fair_popbox: { vn: 3, cy: -0.7, rf: 0.8 },
  fair_plush: { vn: 3, cy: -0.7, rf: 0.9 },
  fair_crate: { vn: 3, cy: -0.5, rf: 0.9 },
  fair_stroller: { vn: 1, cy: -0.9, rf: 1.2, recolor2: false },
  fair_pigeon: { vn: 3, cy: -0.8, rf: 1.5 },
  fair_icecream: { vn: 1, cy: -0.3, rf: 1.2 },
  fair_pinwheel: { vn: 1, cy: -2.0, rf: 1.0 },
  fair_tip: { vn: 3, cy: -0.7, rf: 1.1 },
  fair_juggle: { vn: 1, cy: -1.4, rf: 1.8, movable: false },
  fair_table: { vn: 3, cy: -2.0, rf: 1.6 },
  fair_coinride: { vn: 3, cy: -1.2, rf: 1.0 },
  fair_hatbox: { vn: 2, cy: -0.8, rf: 0.9 },
  fair_kite: { vn: 1, cy: 0, rf: 1.3, movable: true },
};

export function layout(r, h) {
  const M = h.chance(0.5), j = (a) => h.rr(-a, a);
  const objs = [], add = (o, z) => { if (z) o.z = z; objs.push(o); return o; };
  const bgp = { seed: h.ri(1, 99999), sky: h.pick([200, 206, 212, 195]) + h.ri(-4, 4), gh: h.pick([98, 88, 108, 78]) + h.ri(-3, 3), tile: h.pick([38, 30, 44, 24]), m: M ? 1 : 0, mx: 470 + j(60) };
  const lf = () => h.pick([96, 108, 120, 88, 130]);
  const hue = () => h.ri(0, 359);
  const pa = [350, 20, 45, 150, 190, 210, 260, 300];
  const S = (o) => o;

  // 구조: 뒤쪽
  add(h.obj("fair_wheel", 770 + j(20), 300, 56, { f: 0, h: hue(), h2: h.pick([200, 20, 150]), k: h.ri(0, 360) }));
  add(h.obj("fair_carousel", 185 + j(12), 338, 50, { f: 0, v: h.ri(0, 2), h: h.pick(pa), h2: h.pick([30, 200, 350]) }));
  add(h.obj("fair_bigtop", 475 + j(20), 308, 55, { f: 0, h: h.pick(pa) }));
  add(h.obj("fair_flags", 250 + j(30), 52 + j(6), 48, { f: 0, v: h.ri(0, 2), h: hue(), dy: h.ri(10, 30), sag: h.ri(12, 20) }));
  add(h.obj("fair_flags", 710 + j(30), 60 + j(6), 48, { f: 0, v: h.ri(0, 2), h: hue(), dy: -h.ri(10, 26), sag: h.ri(12, 20) }));
  add(h.obj("fair_tree", 42, 300, 50, { f: 0, v: h.ri(0, 1), h: lf() }));
  add(h.obj("fair_tree", 925, 305, 52, { f: 0, v: h.ri(0, 1), h: lf() }));
  add(h.obj("fair_tree", 610 + j(8), 292, 34, { f: 0, v: 0, h: lf() }));
  add(h.obj("fair_kite", 560 + j(40), 120 + j(10), 14, { f: 0, h: hue() }));

  // 노점·부스
  const stall = (x, y, rr, o) => { add(h.obj("fair_stallb", x, y, rr, o), -40); add(h.obj("fair_stall", x, y, rr, { ...o, part: 2 })); };
  stall(112, 440, 40, { f: 0, v: 0, h: h.pick([340, 330, 200]), h2: h.pick([40, 180]) });
  const fox = add(h.animal(112, 430, 36, { a: 0, p: 7, w: "none", e: 2, s: 2, v: h.pick([0, 1]) }));
  add(h.obj("fair_booth", 300 + j(6), 432, 38, { f: 0, v: h.pick([0, 2]), h: h.pick(pa), h2: h.pick([200, 40, 150]) }));
  add(h.obj("fair_ticket", 480 + j(10), 408, 33, { f: 0, v: h.ri(0, 1), h: h.pick([20, 190, 150]) }));
  add(h.obj("fair_claw", 585 + j(6), 424, 30, { f: 0, v: h.ri(0, 2), h: h.pick(pa) }));
  stall(705 + j(6), 440, 40, { f: 0, v: h.pick([1, 2]), h: h.pick([10, 45, 200, 150]), h2: h.pick([40, 180]) });
  add(h.char(705, 432, 36, { p: 8, s: 4, e: 1, v: 1, w: "none" }));
  add(h.obj("fair_booth", 868 + j(6), 436, 38, { f: 0, v: h.pick([1, 3]), h: h.pick(pa), h2: h.pick([200, 40, 150]) }));
  add(h.obj("fair_plush", 640, 432, 18, { v: h.ri(0, 2), h: hue() }, 1));

  // 가로등·표지판·쓰레기통·벤치
  add(h.obj("fair_lamp", 392 + j(5), 444, 36, { f: 0, v: h.ri(0, 2) }));
  add(h.obj("fair_lamp", 782 + j(5), 446, 36, { f: 0, v: h.ri(0, 2) }));
  add(h.obj("fair_lamp", 36, 488, 36, { f: 0, v: h.ri(0, 2) }));
  add(h.obj("fair_sign", 214 + j(4), 476, 32, { v: h.ri(0, 3), h: h.pick([20, 150, 200]) }));
  add(h.obj("fair_bin", 616 + j(4), 466, 26, { v: h.ri(0, 2), h: h.pick([150, 200, 20, 90]) }));
  add(h.obj("fair_bin", 922, 486, 28, { v: h.ri(0, 2), h: h.pick([150, 200, 20]) }));
  add(h.obj("fair_aframe", 160, 480, 26, { v: h.ri(0, 2), h: h.pick([40, 150, 20]) }));
  add(h.obj("fair_bench", 700 + j(6), 520, 34, { v: h.ri(0, 2), h: h.pick([150, 20, 200, 35]) }));
  add(h.obj("fair_bush", 20, 570, 34, { f: 0, v: h.ri(0, 2), h: hue() }));
  add(h.obj("fair_bush", 944, 578, 34, { f: 0, v: h.ri(0, 2), h: hue() }));
  add(h.obj("fair_bush", 345, 332, 22, { f: 0, v: h.pick([0, 1]), h: hue() }));
  add(h.obj("fair_bush", 660, 336, 22, { f: 0, v: h.pick([0, 1]), h: hue() }));
  add(h.obj("fair_table", 440 + j(8), 478, 26, { v: h.ri(0, 2), h: h.pick(pa) }));
  add(h.obj("fair_coinride", 536 + j(4), 500, 26, { v: h.ri(0, 2), h: hue() }));
  add(h.obj("fair_crate", 262, 442, 20, { v: h.ri(0, 2), h: h.pick([30, 50, 150]) }));
  add(h.obj("fair_crate", 770 + j(4), 468, 18, { v: h.ri(0, 2), h: h.pick([30, 50, 150]) }));
  add(h.obj("fair_popbox", 760, 580, 18, { v: h.ri(0, 2), h: hue() }));

  // 사람들 (뒤쪽 작은 인물)
  add(h.char(222, 392, 30, { p: 1, s: h.pick([0, 3]), e: 1 }));
  add(h.char(246, 394, 26, { p: 1, s: 0, e: 2 }));
  add(h.char(628, 384, 28, { p: 1, e: 1, v: h.pick([0, 2]) }));
  add(h.char(396, 372, 27, { p: 4, e: 2 }));
  add(h.char(800, 394, 28, { p: 3, e: 2 }));
  // 게임하는 사람
  add(h.char(298 + j(6), 470, 42, { p: 4, s: h.pick([0, 1]), e: 2, v: h.pick([1, 3]) }));
  add(h.char(346 + j(6), 480, 36, { p: 7, s: 0, e: 2, w: "none" }));
  // 곰 풍선 장수
  const bx = 430 + j(10), by = 560, bf = h.chance(0.5) ? 1 : 0;
  add(h.animal(bx, by, 52, { a: 1, f: bf, p: 7, e: 2, s: 5, v: 1, w: "none" }));
  add(h.obj("fair_balloons", bx + (bf ? -1 : 1) * 30, by - 96, 22, { f: 0, v: h.ri(0, 2), h: hue(), k: h.ri(0, 999) }), 300);
  // 광대(마술): 저글링
  const cx = 168 + j(8), cy = 548;
  add(h.char(cx, cy, 46, { p: 13, s: 5, v: 1, e: 2, w: "none" }));
  add(h.obj("fair_juggle", cx, cy - 118, 12, { h: hue() }), 300);
  add(h.obj("fair_hatbox", cx + 62, cy + 8, 20, { v: h.ri(0, 1), h: hue() }));
  // 솜사탕 먹는 아이 + 부모
  const kx = 338 + j(8);
  add(h.char(kx, 594, 44, { p: 9, s: 3, e: 2, v: 1, w: "none" }));
  add(h.obj("fair_candy", kx + 16, 594 - 78, 18, { f: 0, h: h.pick([340, 200, 280]) }), 300);
  add(h.char(kx - 70, 608, 56, { p: 0, s: 5, e: 1, w: "bag" }));
  // 벤치 연인
  add(h.char(690 + j(3), 521, 33, { p: 6, s: h.pick([0, 3]), e: 1, w: "none" }), 3);
  add(h.char(722 + j(3), 521, 33, { p: 6, s: h.pick([0, 1]), e: 1, w: "cup" }), 3);
  // 사진가
  add(h.char(560 + j(20), 614, 56, { p: 9, s: 1, e: 1, w: "phone", v: h.pick([1, 2]) }));
  // 기타 악사 + 팁
  const gx = 835 + j(15);
  add(h.char(gx, 604, 55, { p: 14, s: 0, e: 1, v: 1 }));
  add(h.obj("fair_tip", gx - 66, 618, 16, { f: 0, v: h.ri(0, 2), h: hue() }));
  // 달리는 아이들
  add(h.char(476 + j(20), 600, 40, { p: 17, s: 0, e: 2, v: 0 }));
  add(h.char(256 + j(6), 560, 38, { p: 17, s: 3, e: 2, v: 0 }));
  // 팝콘 먹는 사람
  add(h.char(600 + j(6), 560, 48, { p: 9, s: 1, e: 2, w: "cup" }));
  // 노점 앞 손님, 강아지 대신 비둘기
  add(h.char(930, 540, 40, { p: 0, s: 0, e: 1, w: "box" }));
  add(h.obj("fair_pigeon", 76, 520, 10, { v: h.ri(0, 2) }));
  add(h.obj("fair_pigeon", 500 + j(20), 528, 9, { v: h.ri(0, 2) }));
  add(h.obj("fair_icecream", 400 + j(10), 626, 10, { f: h.ri(0, 1), h: hue() }));
  add(h.obj("fair_pinwheel", 60 + j(5), 626, 20, { f: 0, h: hue() }));
  add(h.char(92, 590, 44, { p: 3, s: 3, e: 2, v: 0 }));
  add(h.obj("fair_stroller", 160 + j(10), 636, 26, { v: 0, h: hue() }));

  if (M) objs.forEach((o) => { o.x = Math.round((960 - o.x) * 10) / 10; if (!types[o.t] || !types[o.t].noflip) o.f = o.f ? 0 : 1; });
  const zn = (a) => (M ? [960 - a[2], a[1], 960 - a[0], a[3]] : a);
  const addable = [
    { t: "fair_bin", rmin: 24, rmax: 28, zone: zn([652, 566, 668, 574]) },
    { t: "fair_pigeon", rmin: 9, rmax: 11, zone: zn([492, 496, 508, 504]) },
    { t: "fair_plush", rmin: 16, rmax: 19, zone: zn([292, 486, 308, 494]) },
    { t: "fair_balloons", rmin: 20, rmax: 24, zone: zn([692, 616, 708, 624]) },
    { t: "fair_bush", rmin: 24, rmax: 30, zone: zn([372, 606, 388, 614]) },
    { t: "fair_popbox", rmin: 16, rmax: 19, zone: zn([312, 608, 328, 616]) },
    { t: "fair_pinwheel", rmin: 18, rmax: 22, zone: zn([512, 456, 528, 464]) },
    { t: "fair_crate", rmin: 17, rmax: 20, zone: zn([72, 466, 88, 474]) },
    { t: "fair_tip", rmin: 14, rmax: 16, zone: zn([432, 626, 448, 634]) },
  ];
  return { bgp, objs, addable };
}
