// 큰 장면 "winter" (960x640): 겨울 마을 · 스케이트장 · 눈썰매장. 좌표는 장면 전체 좌표.
export const name = "winter";
export const big = true;
export const types = {
  winter_pine: { vn: 4, cy: -1.6, rf: 1.1 },
  winter_snowman: { vn: 4, cy: -0.9, rf: 1.0 },
  winter_sled: { vn: 4, cy: -0.3, rf: 1.0 },
  winter_cabin: { vn: 1, cy: -1.5, rf: 2.4, diff: false },
  winter_cocoa: { vn: 1, cy: -1.4, rf: 2.0, diff: false, noflip: true },
  winter_tent: { vn: 1, cy: -1.2, rf: 2.0, diff: false },
  winter_stall: { vn: 1, cy: -1.2, rf: 1.8, diff: false, noflip: true },
  winter_bench: { vn: 4, cy: -0.6, rf: 1.0 },
  winter_fire: { vn: 3, cy: -0.5, rf: 0.8 },
  winter_lamp: { vn: 3, cy: -1.5, rf: 1.3 },
  winter_lights: { vn: 3, cy: -1.3, rf: 1.5 },
  winter_hole: { vn: 3, cy: -0.4, rf: 0.9 },
  winter_balls: { vn: 2, cy: -0.4, rf: 0.8 },
  winter_sign: { vn: 4, cy: -1.5, rf: 0.9, noflip: true },
  winter_wood: { vn: 3, cy: -0.5, rf: 0.9 },
  winter_bush: { vn: 4, cy: -0.5, rf: 0.8 },
  winter_bird: { vn: 2, cy: -0.4, rf: 0.7 },
  winter_cup: { vn: 3, cy: -0.7, rf: 0.7 },
  winter_skates: { vn: 3, cy: -0.4, rf: 0.8 },
  winter_hat: { vn: 4, cy: -0.2, rf: 0.6 },
  winter_shovel: { vn: 2, cy: -0.8, rf: 0.8 },
  winter_barrel: { vn: 3, cy: -0.5, rf: 0.7 },
  winter_tree: { vn: 4, cy: -1.1, rf: 1.0 },
  winter_goal: { vn: 2, cy: -0.4, rf: 1.0 },
  winter_stick: { vn: 2, cy: -0.1, rf: 0.9 },
  winter_ski: { vn: 2, cy: -0.9, rf: 0.9 },
  winter_ice: { vn: 2, cy: -0.4, rf: 0.7 },
};

export function layout(r, h) {
  const M = h.chance(0.5);
  const j = (a) => h.rr(-a, a);
  const objs = [];
  const add = (o, z) => { if (z) o.z = z; objs.push(o); return o; };
  const bgp = { seed: h.ri(1, 99999), sky: h.pick([204, 210, 198, 214]), lake: h.pick([192, 198, 204]), hillx: h.ri(790, 840), hilly: h.ri(150, 175), mir: M ? 1 : 0 };
  const coat = () => h.pick([0, 20, 200, 215, 350, 140, 280, 45, 175]);
  const winterC = (x, y, rr, over) => add(h.char(x, y, rr, { s: h.pick([5, 5, 1, 5, 3]), h: coat(), h2: h.pick([215, 230, 30, 200, 0]), v: h.pick([1, 3, 1, 3, 1, 3]), e: h.pick([1, 2, 1, 0]), ...over }));

  // ----- 구조물 -----
  add(h.obj("winter_cabin", 118 + j(6), 276, 40, { f: 0, h: h.pick([10, 200, 25, 150]), h2: h.pick([20, 50]) }));
  add(h.obj("winter_cocoa", 668 + j(6), 446, 40, { f: 0, h: h.pick([8, 355, 200, 150, 30]) }));
  add(h.obj("winter_tent", 884 + j(6), 470, 38, { f: h.ri(0, 1), h: h.pick([40, 95, 200, 28]) }));
  add(h.obj("winter_stall", 790 + j(6), 384, 36, { f: 0, h: h.pick([280, 170, 20, 330]) }));
  // ----- 나무 · 덤불 -----
  add(h.obj("winter_pine", 238 + j(8), 268, 36, { v: h.ri(0, 3), h: h.pick([150, 165, 175]) }));
  add(h.obj("winter_pine", 296 + j(8), 262, 28, { v: h.ri(0, 3), h: h.pick([150, 165, 175]) }));
  add(h.obj("winter_pine", 520 + j(8), 292, 30, { v: h.ri(0, 3), h: h.pick([150, 165, 175]) }));
  add(h.obj("winter_pine", 600 + j(6), 292, 38, { v: h.ri(0, 3), h: h.pick([150, 165, 175]) }));
  add(h.obj("winter_pine", 702 + j(8), 252, 24, { v: h.ri(0, 3), h: h.pick([150, 165, 175]) }));
  add(h.obj("winter_pine", 910 + j(6), 288, 34, { v: h.ri(0, 3), h: h.pick([150, 165, 175]) }));
  add(h.obj("winter_pine", 28 + j(6), 330, 40, { v: h.ri(0, 3), h: h.pick([150, 165, 175]) }));
  add(h.obj("winter_bush", 56 + j(4), 292, 26, { v: h.ri(0, 3), h: h.pick([140, 120]) }));
  add(h.obj("winter_bush", 556 + j(4), 332, 22, { v: h.ri(0, 3), h: h.pick([140, 120]) }));
  add(h.obj("winter_bush", 930 + j(4), 400, 26, { v: h.ri(0, 3), h: h.pick([140, 120]) }));
  add(h.obj("winter_bush", 46 + j(4), 586, 30, { v: h.ri(0, 3), h: h.pick([140, 120]) }));
  add(h.obj("winter_tree", 226 + j(4), 322, 32, { v: h.ri(0, 3), h: h.pick([0, 50, 200]) }));
  // ----- 푯말 · 전등 -----
  add(h.obj("winter_sign", 56 + j(4), 372, 28, { v: 0, h: h.pick([200, 50, 20]) }));
  add(h.obj("winter_sign", 560 + j(3), 388, 26, { v: 1 + h.ri(0, 1) * 2, h: h.pick([20, 140, 300]) }));
  add(h.obj("winter_lamp", 180 + j(5), 316, 40, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.obj("winter_lamp", 592 + j(5), 468, 42, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.obj("winter_lamp", 604 + j(5), 540, 44, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.obj("winter_lights", 460 + j(6), 305, 30, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  // ----- 호수 -----
  add(h.obj("winter_hole", 160 + j(6), 458, 34, { v: h.ri(0, 2), h: h.pick([200, 210]) }));
  add(h.obj("winter_hole", 520 + j(5), 456, 28, { v: h.ri(0, 2), h: h.pick([200, 210]) }));
  add(h.obj("winter_goal", 480 + j(6), 372, 30, { v: h.ri(0, 1), h: h.pick([0, 15, 210]) }));
  add(h.obj("winter_stick", 396 + j(6), 456, 28, { v: h.ri(0, 1), h: h.ri(0, 359) }));
  add(h.obj("winter_ice", 90 + j(4), 440, 24, { v: h.ri(0, 1), h: h.pick([195, 205]) }));
  const sk = [[120, 360, 52, 1, 2, "none"], [262, 438, 56, 1, 1, "none"], [372, 346, 46, 3, 2, "none"], [452, 424, 52, 17, 3, "none"]];
  winterC(sk[0][0] + j(12), sk[0][1], sk[0][2], { p: 1, e: 2, w: "none", v: 3, f: 0 });
  winterC(sk[1][0] + j(14), sk[1][1], sk[1][2], { p: 13, e: 2, w: "ball" });
  winterC(sk[2][0] + j(10), sk[2][1], sk[2][2], { p: 3, e: 2 });
  winterC(sk[3][0] + j(10), sk[3][1], sk[3][2], { p: 17, e: 3, s: 1 });
  add(h.animal(336 + j(8), 470, 56, { a: 2, f: h.ri(0, 1), p: 1, s: 5, h: h.pick([200, 340, 50]), v: h.pick([1, 3]), e: 2 }));
  winterC(104 + j(6), 462, 44, { p: 10, w: "rod", s: 5, f: 0, e: 1 });
  // ----- 썰매 언덕 -----
  add(h.obj("winter_sled", 706 + j(10), 318, 28, { v: h.ri(0, 3), h: h.ri(0, 359) }));
  winterC(706, 312, 22, { p: 6, w: "none", e: 3, v: 1, f: 0, z: 12 });
  add(h.obj("winter_sled", 862 + j(10), 262, 22, { v: h.ri(0, 3), h: h.ri(0, 359) }));
  winterC(918 + j(6), 330, 38, { p: 1, w: "none", e: 1, v: 3 });
  add(h.obj("winter_sled", 880 + j(6), 340, 30, { v: h.ri(0, 3), h: h.ri(0, 359) }));
  add(h.obj("winter_pine", 852 + j(6), 226, 26, { v: h.ri(0, 3), h: h.pick([150, 165, 175]) }));
  add(h.obj("winter_pine", 944 + j(6), 214, 30, { v: h.ri(0, 3), h: h.pick([150, 165, 175]) }));
  add(h.obj("winter_pine", 452 + j(6), 264, 24, { v: h.ri(0, 3), h: h.pick([150, 165, 175]) }));
  add(h.obj("winter_sled", 790 + j(8), 306, 24, { v: 2, h: h.ri(0, 359) }));
  winterC(790, 300, 19, { p: 6, w: "none", e: 3, v: 1, f: 0, z: 12 });
  winterC(640 + j(6), 318, 30, { p: 1, w: "none", e: 1, v: 3, f: 0 });
  add(h.obj("winter_sled", 676 + j(4), 322, 22, { v: h.ri(0, 3), h: h.ri(0, 359) }));
  add(h.obj("winter_ski", 566 + j(4), 352, 30, { v: h.ri(0, 1), h: h.ri(0, 359) }));
  // ----- 가판·매점 주변 -----
  winterC(738, 440, 34, { p: 7, w: "cup", s: 2, v: 1, e: 2, f: 1 });                                   // 매점 직원
  add(h.animal(626 + j(4), 482, 48, { a: 1, p: 9, w: "cup", f: 0, s: 5, h: h.pick([20, 200]), v: 3, e: 1 }));
  winterC(726 + j(6), 500, 50, { p: 9, w: "cup", f: 1, e: 1 });
  winterC(780 + j(4), 382, 30, { p: 4, s: 2, e: 2, f: 0, v: 1 });                                     // 가판 주인
  winterC(830 + j(6), 420, 44, { p: 4, f: 1, e: 3 });                                                 // 장갑 고르는 손님
  add(h.obj("winter_cup", 700 + j(4), 520, 22, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.obj("winter_barrel", 640 + j(4), 440, 24, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.obj("winter_barrel", 744 + j(4), 408, 22, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  // ----- 모닥불 -----
  add(h.obj("winter_fire", 840 + j(6), 548, 34, { v: h.ri(0, 2), h: h.pick([210, 30, 150]) }));
  winterC(790 + j(4), 572, 44, { p: 6, w: "cup", f: 0, e: 1, s: 5 });
  winterC(896 + j(4), 568, 46, { p: 6, f: 1, e: 2, w: "none" });
  add(h.obj("winter_wood", 920 + j(4), 520, 28, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.obj("winter_wood", 880 + j(4), 502, 24, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  // ----- 앞쪽: 눈싸움, 눈사람, 벤치 -----
  winterC(120 + j(10), 570, 56, { p: 7, w: "ball", e: 2, f: 0 });
  winterC(268 + j(10), 600, 52, { p: 13, w: "ball", e: 3, f: 1 });
  add(h.obj("winter_balls", 190 + j(6), 612, 30, { v: h.ri(0, 1), h: h.ri(0, 359) }));
  add(h.obj("winter_snowman", 400 + j(6), 560, 46, { v: 0, h: h.ri(0, 359) }));
  add(h.obj("winter_snowman", 450 + j(6), 586, 30, { v: h.ri(1, 3), h: h.ri(0, 359) }));
  add(h.obj("winter_snowman", 60 + j(6), 520, 26, { v: h.ri(0, 3), h: h.ri(0, 359) }));
  add(h.obj("winter_snowman", 632 + j(6), 590, 40, { v: h.ri(0, 3), h: h.ri(0, 359) }));
  winterC(528 + j(6), 600, 54, { p: 16, w: "shovel", e: 1, f: 0 });
  add(h.obj("winter_bench", 340 + j(6), 536, 42, { v: h.ri(0, 3), h: h.ri(0, 359) }));
  winterC(326 + j(2), 534, 44, { p: 6, w: "cup", e: 1, f: 0 });
  add(h.obj("winter_skates", 394 + j(4), 544, 22, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.obj("winter_hat", 220 + j(6), 560, 20, { v: h.ri(0, 3), h: h.ri(0, 359) }));
  add(h.obj("winter_shovel", 520 + j(4), 530, 28, { v: h.ri(0, 1), h: h.ri(0, 359) }));
  add(h.obj("winter_bird", 575 + j(8), 626, 18, { v: h.ri(0, 1), h: h.pick([20, 200, 5]) }));
  add(h.obj("winter_bird", 30 + j(6), 438, 12, { v: h.ri(0, 1), h: h.pick([20, 200, 5]) }));
  add(h.obj("winter_cup", 150 + j(5), 530, 20, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  winterC(676 + j(6), 590, 52, { p: 1, w: "bag", e: 1, f: 0 });                                       // 걷는 사람
  winterC(60 + j(4), 626, 40, { p: 0, e: 2, f: 0 });

  if (M) objs.forEach((o) => { o.x = Math.round((960 - o.x) * 10) / 10; if (!(o.t === "winter_sign" || o.t === "winter_cocoa" || o.t === "winter_stall")) o.f = o.f ? 0 : 1; });
  const zn = (a) => (M ? [960 - a[2], a[1], 960 - a[0], a[3]] : a);
  const addable = [
    { t: "winter_snowman", rmin: 28, rmax: 34, zone: zn([250, 520, 280, 540]) },
    { t: "winter_hat", rmin: 18, rmax: 22, zone: zn([470, 520, 490, 540]) },
    { t: "winter_bird", rmin: 14, rmax: 18, zone: zn([300, 590, 320, 610]) },
    { t: "winter_balls", rmin: 26, rmax: 30, zone: zn([20, 590, 40, 610]) },
    { t: "winter_sled", rmin: 24, rmax: 28, zone: zn([560, 300, 590, 320]) },
    { t: "winter_bush", rmin: 20, rmax: 24, zone: zn([660, 528, 680, 540]) },
    { t: "winter_cup", rmin: 18, rmax: 22, zone: zn([540, 540, 560, 556]) },
    { t: "winter_ice", rmin: 20, rmax: 24, zone: zn([240, 380, 270, 392]) },
  ];
  return { bgp, objs, addable };
}
