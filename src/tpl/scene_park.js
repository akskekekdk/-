// 큰 장면 "park" (960x640): 도시 공원의 주말. 원경(도시·호수·분수) + 중경(수레·배드민턴·요가) + 앞쪽 큰 인물(피크닉·기타).
export const name = "park";
export const big = true;
const P = (vn, cy, rf, x = {}) => ({ vn, cy, rf, ...x });
export const types = {
  park_tree: P(3, -2.4, 1.3, { diff: false, movable: false }),
  park_bush: P(3, -0.55, 0.9),
  park_bench: P(3, -0.7, 1.1),
  park_lamp: P(3, -1.5, 0.7),
  park_bin: P(3, -0.55, 0.6),
  park_sign: P(4, -1.4, 0.8, { noflip: true }),
  park_cart: P(2, -1.5, 1.5, { movable: false }),
  park_bike: P(3, -0.9, 1.1),
  park_stroller: P(2, -0.8, 1.1),
  park_blanket: P(3, -0.25, 1.6, { movable: false }),
  park_basket: P(2, -0.8, 0.8),
  park_lunch: P(3, -0.3, 0.9),
  park_cups: P(3, -0.55, 0.8),
  park_book: P(3, -0.2, 0.8),
  park_hat: P(3, -0.3, 0.8),
  park_kite: P(3, 0.7, 1.4, { movable: false }),
  park_balloons: P(3, -2.5, 1.2, { movable: false }),
  park_bubbles: P(3, -1.0, 1.3),
  park_ducks: P(3, -0.5, 1.2, { movable: false }),
  park_boat: P(2, -0.8, 0.9),
  park_fountain: P(1, -1.0, 1.5, { diff: false }),
  park_rock: P(3, -0.4, 0.8),
  park_flowers: P(3, -0.8, 1.5),
  park_planter: P(2, -0.7, 0.8),
  park_dog: P(3, -0.8, 1.0, { movable: false }),
  park_frisbee: P(2, 0, 0.9),
  park_shuttle: P(1, 0.3, 0.7, { removable: true }),
  park_net: P(2, -1.0, 1.7),
  park_yogamat: P(2, -0.2, 1.1),
  park_cooler: P(2, -0.6, 0.9),
  park_umbrella: P(3, -2.6, 1.7, { movable: false }),
  park_ball: P(3, -0.6, 0.6),
  park_pigeons: P(3, -0.4, 1.3),
  park_butterfly: P(2, 0, 0.6),
  park_bag: P(3, -0.7, 0.8),
  park_radio: P(2, -0.4, 0.9),
  park_tripod: P(2, -1.2, 0.9),
  park_skate: P(2, -0.4, 1.0),
};

export function layout(r, h) {
  const M = h.chance(0.5), j = (a) => h.rr(-a, a);
  const objs = [];
  const add = (o, z) => { if (z) o.z = z; objs.push(o); return o; };
  const bgp = { seed: h.ri(1, 99999), sky: h.pick([200, 205, 210, 196]) + h.ri(-3, 3), cx: h.ri(-40, 100), lw: h.ri(310, 370), ly: h.ri(292, 310), pa: 640 + j(30), ps: -0.1 + j(0.03), pm: 34 + j(10), pp: h.rr(0, 6), m: M ? 1 : 0 };
  const px = (y) => bgp.pa + (y - 214) * bgp.ps + bgp.pm * Math.sin(bgp.pp + (y - 214) / 120);
  const leaf = () => h.pick([96, 104, 112, 88, 118, 78]);
  const warm = () => h.pick([0, 12, 30, 45, 330, 350, 20]);
  const cool = () => h.pick([160, 185, 205, 225, 260, 280]);
  const any = () => h.pick([0, 20, 45, 100, 160, 200, 230, 280, 330]);
  const O = (t, x, y, rr, over, z) => add(h.obj(t, x + j(4), y + j(3), rr * h.rr(0.95, 1.06), over), z);
  const C = (x, y, rr, over) => add(h.char(x + j(6), y + j(3), rr, { l: h.ri(46, 58), ...over }));
  const lw = bgp.lw, ly = bgp.ly;

  // ----- 큰 나무 (원경~전경) -----
  [[410, 236, 34], [505, 232, 30], [715, 232, 36], [830, 238, 40], [935, 238, 48], [300, 232, 26]].forEach((t) => O("park_tree", t[0], t[1], t[2], { v: h.ri(0, 2), h: leaf(), l: h.ri(48, 56), f: 0 }));
  O("park_tree", 0, 690, 58, { v: h.ri(0, 2), h: leaf(), f: 0, l: 50 });
  O("park_tree", 948, 380, 70, { v: h.ri(0, 2), h: leaf(), f: 0, l: 52 });
  // ----- 호수/분수/오리 -----
  O("park_fountain", lw * 0.58, 272, 34, {});
  O("park_ducks", lw * 0.2, 262, 20, { v: h.ri(0, 2), h: h.pick([45, 40, 50, 30]) });
  O("park_ducks", lw * 0.82, 292, 18, { v: h.ri(0, 2), h: h.pick([45, 40, 50, 30]) });
  O("park_boat", lw * 0.38, 250, 20, { h: warm(), v: h.ri(0, 1) });
  O("park_rock", lw * 0.95, 296, 16, { v: h.ri(0, 2), h: h.ri(0, 359) });
  O("park_rock", 20, ly + 6, 18, { v: h.ri(0, 2), h: h.ri(0, 359) });
  // ----- 원경 -----
  O("park_bush", 355, 248, 24, { v: h.ri(0, 2), h: leaf(), h2: warm() });
  O("park_bush", 560, 252, 20, { v: h.ri(0, 2), h: leaf(), h2: warm() });
  O("park_bench", 470, 285, 26, { v: h.ri(0, 2), h: h.pick([28, 30, 22, 34]), f: 0 });
  C(458, 287, 28, { p: 6, s: h.ri(0, 1) * 5, w: "none", f: 0 }, 0);
  C(486, 287, 27, { p: 6, w: "cup", f: 1 });
  O("park_lamp", 602, 262, 28, { v: h.ri(0, 2), h: h.pick([160, 200, 20, 120]) });
  O("park_flowers", 405, 306, 36, { v: h.ri(0, 2), h: warm(), h2: h.pick([50, 340]) });
  O("park_sign", 690, 262, 24, { v: h.ri(0, 3), h: h.pick([40, 95, 190, 12]) });
  O("park_pigeons", px(330) + 8, 328, 15, { v: h.ri(0, 2), h: h.ri(0, 120) });
  C(800, 300, 31, { p: 7, s: 1, w: "none", f: 0 });
  O("park_kite", 770, 105, 28, { v: h.ri(0, 2), h: warm(), ax: 43, ay: 135, f: 0 });
  O("park_bin", 760, 292, 22, { v: h.ri(0, 2), h: h.pick([150, 120, 210, 20]) });
  O("park_butterfly", 560, 345, 11, { v: h.ri(0, 1), h: h.pick([30, 55, 300, 200]) });
  O("park_bike", 925, 300, 28, { v: h.ri(0, 2), h: warm() });
  // ----- 중경 -----
  O("park_bench", 205, 372, 42, { v: h.ri(0, 2), h: h.pick([28, 30, 22, 34]), f: 0 });
  add(h.animal(203, 374, 46, { a: 1, p: 6, w: "cup", f: 0, s: h.ri(0, 1), h: h.ri(0, 359), h2: h.ri(0, 359) }));
  O("park_lamp", 285, 378, 56, { v: h.ri(0, 2), h: h.pick([160, 200, 20, 120]) });
  O("park_bin", 62, 392, 30, { v: h.ri(0, 2), h: h.pick([150, 120, 210, 20]) });
  O("park_flowers", 345, 350, 44, { v: h.ri(0, 2), h: warm(), h2: h.pick([50, 340]) });
  O("park_planter", 135, 345, 24, { v: h.ri(0, 1), h: warm(), h2: h.pick([340, 50]) });
  // 엄마와 유모차
  C(250, 442, 44, { p: 1, w: "none", f: 0, s: 3 });
  O("park_stroller", 304, 444, 40, { v: h.ri(0, 1), h: h.pick([205, 150, 330, 20]), f: 0 });
  // 배드민턴
  O("park_net", 478, 412, 44, { v: h.ri(0, 1), h: warm() }, 0);
  C(400, 424, 42, { p: 7, f: 0 });
  C(552, 430, 42, { p: 13, f: 1 });
  O("park_shuttle", 468, 290, 14, {});
  O("park_bag", 360, 474, 22, { v: h.ri(0, 2), h: any() });
  // 아이스크림 수레
  const cart = O("park_cart", 715, 372, 50, { v: h.ri(0, 1), h: warm(), f: 0 });
  C(712, 366, 42, { p: 8, s: 4, f: 0, w: "tray" }, -30);
  C(640, 402, 36, { p: 4, f: 0, s: 0 });
  O("park_bin", 800, 380, 26, { v: 1, h: h.pick([150, 120, 210]) });
  // 요가
  O("park_yogamat", 866, 424, 44, { v: 0, h: any() });
  C(866, 418, 46, { p: 13, f: 1 }, 5);
  // 비눗방울 소녀
  C(770, 478, 40, { p: 3, f: 0, s: 3 });
  O("park_bubbles", 800, 442, 36, { v: h.ri(0, 2), h: cool() });
  // 개와 산책
  C(600, 470, 46, { p: 1, f: 0, w: "none" });
  O("park_dog", 678, 478, 32, { v: h.ri(0, 2), h: h.pick([30, 20, 40, 15]), f: 0, ax: -48, ay: -62 });
  O("park_frisbee", 600, 330, 16, { v: h.ri(0, 1), h: warm() });
  // 풍선 소녀
  C(95, 478, 44, { p: 7, f: 0, s: 3 });
  O("park_balloons", 127, 372, 28, { v: h.ri(0, 2), h: any() });
  O("park_bike", 40, 320, 32, { v: h.ri(0, 2), h: cool() });
  O("park_ball", 235, 440, 14, { v: h.ri(0, 2), h: any() });
  // ----- 전경 -----
  O("park_blanket", 240, 598, 78, { v: h.ri(0, 2), h: warm() });
  O("park_umbrella", 120, 590, 44, { v: h.ri(0, 2), h: warm() }, -300);
  C(170, 574, 54, { p: 11, f: 0, h2: h.ri(0, 359) });
  C(292, 566, 52, { p: 9, f: 1, w: "cup", s: 3 });
  C(232, 612, 44, { p: 11, f: 0 });
  O("park_basket", 350, 584, 30, { v: h.ri(0, 1), h: warm() });
  O("park_lunch", 262, 600, 17, { v: h.ri(0, 2), h: any() });
  O("park_cups", 220, 590, 17, { v: h.ri(0, 2), h: any() });
  O("park_book", 150, 614, 16, { v: h.ri(0, 2), h: any() });
  O("park_cooler", 395, 622, 30, { v: h.ri(0, 1), h: cool() });
  O("park_hat", 105, 626, 20, { v: h.ri(0, 2), h: any() });
  // 기타 연주
  C(760, 600, 56, { p: 14, f: 1, s: 0 });
  C(868, 612, 48, { p: 11, f: 1, e: 2 });
  O("park_radio", 690, 622, 22, { v: h.ri(0, 1), h: any() });
  O("park_bag", 930, 626, 24, { v: h.ri(0, 2), h: any() });
  O("park_skate", 540, 560, 24, { v: h.ri(0, 1), h: any() });
  // 토끼 연날리기
  add(h.animal(900, 530, 50, { a: 2, p: 7, f: 0, s: 1 }));
  O("park_kite", 640, 120, 34, { v: h.ri(0, 2), h: warm(), ax: 283, ay: 297, f: 0 });
  O("park_tripod", 525, 536, 30, { v: h.ri(0, 1), h: any() });
  O("park_pigeons", 500, 590, 17, { v: h.ri(0, 2), h: h.ri(0, 120) });
  O("park_butterfly", 335, 520, 12, { v: h.ri(0, 1), h: h.pick([30, 55, 300, 200]) });
  O("park_bush", 40, 520, 32, { v: h.ri(0, 2), h: leaf(), h2: warm() });
  O("park_sign", 440, 520, 34, { v: h.ri(0, 3), h: h.pick([40, 95, 190, 12]) });

  if (M) { for (const o of objs) { o.x = Math.round((960 - o.x) * 10) / 10; if ((o.t === "park_sign") || (types[o.t] && types[o.t].noflip)) o.f = 0; else o.f = o.f ? 0 : 1; } }
  const addable = [
    { t: "park_ball", rmin: 12, rmax: 15, zone: [330, 498, 378, 524] },
    { t: "park_hat", rmin: 17, rmax: 20, zone: [805, 565, 845, 595] },
    { t: "park_bag", rmin: 20, rmax: 24, zone: [435, 592, 465, 620] },
    { t: "park_frisbee", rmin: 14, rmax: 17, zone: [465, 530, 495, 556] },
    { t: "park_butterfly", rmin: 10, rmax: 13, zone: [165, 435, 215, 460] },
    { t: "char", rmin: 28, rmax: 30, zone: [160, 450, 200, 466], props: { p: 0 } },
    { t: "park_hat", rmin: 17, rmax: 20, zone: [602, 524, 636, 556] },
  ];
  if (M) for (const a of addable) { const z = a.zone; a.zone = [960 - z[2], z[1], 960 - z[0], z[3]]; }
  return { bgp, objs, addable };
}
