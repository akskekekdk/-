// 큰 장면 "beach" (960x640). 좌표는 장면 전체 좌표. 참고: 해변(배구·모래성·파라솔·바비큐 상어·문어·거북이·돌고래·수달·구조대 펠리컨)
export const name = "beach";
export const big = true;
export const types = {
  beach_boat: { vn: 4, cy: -1.0, rf: 1.8 },
  beach_whale: { vn: 4, cy: -0.9, rf: 1.8 },
  beach_sealion: { vn: 4, cy: -0.8, rf: 1.1 },
  beach_swimmer: { vn: 4, cy: -0.9, rf: 1.1 },
  beach_sup: { vn: 3, cy: -0.1, rf: 1.5 },
  beach_buoy: { vn: 2, cy: -0.8, rf: 0.9 },
  beach_gull: { vn: 2, cy: -0.7, rf: 0.9 },
  beach_kite: { vn: 3, cy: 0, rf: 1.2 },
  beach_umbrella: { vn: 4, cy: -2.5, rf: 1.5 },
  beach_towel: { vn: 4, cy: -0.3, rf: 1.3 },
  beach_cooler: { vn: 4, cy: -0.6, rf: 0.9 },
  beach_bag: { vn: 4, cy: -0.9, rf: 0.9 },
  beach_tube: { vn: 4, cy: -0.5, rf: 1.2 },
  beach_board: { vn: 4, cy: -1.5, rf: 1.0 },
  beach_castle: { vn: 4, cy: -1.2, rf: 1.5 },
  beach_net: { vn: 1, cy: -2.0, rf: 2.2, diff: false },
  beach_ball: { vn: 3, cy: -1.0, rf: 1.0 },
  beach_tower: { vn: 1, cy: -3.0, rf: 3.5, diff: false },
  beach_grill: { vn: 3, cy: -1.5, rf: 1.4 },
  beach_puddle: { vn: 1, cy: -1.0, rf: 2.8, diff: false },
  beach_fish: { vn: 3, cy: -0.6, rf: 1.0 },
  beach_buried: { vn: 4, cy: -0.8, rf: 1.6 },
  beach_star: { vn: 1, cy: -0.5, rf: 1.0 },
  beach_shell: { vn: 4, cy: -0.6, rf: 0.9 },
  beach_crab: { vn: 1, cy: -0.9, rf: 1.1 },
  beach_bucket: { vn: 3, cy: -1.0, rf: 1.2 },
  beach_hat: { vn: 2, cy: -0.4, rf: 1.2 },
  beach_sandals: { vn: 1, cy: -0.4, rf: 1.0 },
  beach_lounger: { vn: 1, cy: -1.0, rf: 1.8 },
  beach_drink: { vn: 4, cy: -1.0, rf: 0.9 },
  beach_picnic: { vn: 4, cy: -0.5, rf: 1.1 },
  beach_lotion: { vn: 2, cy: -0.9, rf: 0.8 },
  beach_flag: { vn: 3, cy: -2.0, rf: 1.2 },
  beach_lie: { vn: 3, cy: -0.6, rf: 1.5 },
  beach_chair: { vn: 1, cy: -1.1, rf: 1.0 },
};

export function layout(r, h) {
  const M = h.chance(0.5);
  const j = (a) => h.rr(-a, a);
  const objs = [];
  const add = (o, z) => { if (z) o.z = z; objs.push(o); return o; };
  const V = (t) => h.ri(0, types[t].vn - 1);
  const HUES = [0, 12, 28, 45, 95, 150, 175, 200, 215, 260, 300, 335];
  const H = () => h.pick(HUES);
  const bgp = { seed: h.ri(1, 99999), sky: h.pick([198, 204, 210]), sea: h.pick([176, 182, 188, 194]), sand: h.pick([38, 42, 36, 44]), m: M ? 1 : 0 };
  const O = (t, x, y, rr, over = {}, z) => add(h.obj(t, x + j(3), y + j(2), rr, { v: V(t), h: H(), ...over }), z);
  const C = (x, y, rr, over = {}, z) => add(h.char(x + j(3), y + j(2), rr, { h: H(), h2: H(), ...over }), z);
  const AN = (x, y, rr, a, over = {}, z) => add(h.animal(x + j(3), y + j(2), rr, { a, h: H(), h2: H(), ...over }), z);
  const alt = (a, b) => (h.chance(0.85) ? a : h.pick(b));

  // ===== 바다 =====
  O("beach_boat", 760, 74, 24, { v: h.pick([0, 0, 3]), f: 0, h: H() });
  O("beach_boat", 170, 68, 10, { v: 1 });
  O("beach_boat", 330, 70, 9, { v: 2 });
  O("beach_whale", 625, 120, 40, { v: V("beach_whale"), h: h.pick([200, 215, 230]), f: 0 });
  O("beach_sealion", 98, 144, 28, { h: 28, v: h.ri(0, 1), f: 0 });
  O("beach_sealion", 258, 140, 24, { h: 24, v: h.ri(0, 1), f: 1 });
  O("beach_swimmer", 52, 100, 22, { v: 3, k: h.ri(1, 99) });
  O("beach_swimmer", 98, 98, 21, { v: 0, k: h.ri(1, 99) });
  O("beach_swimmer", 165, 132, 25, { v: 1, k: h.ri(1, 99) });
  O("beach_swimmer", 215, 124, 23, { v: 1, k: h.ri(1, 99) });
  O("beach_sup", 205, 158, 28, { v: V("beach_sup") });
  O("beach_swimmer", 330, 104, 21, { v: 0, k: h.ri(1, 99) });
  O("beach_swimmer", 385, 100, 22, { v: 2, k: h.ri(1, 99) });
  O("beach_swimmer", 440, 118, 22, { v: 1, k: h.ri(1, 99) });
  O("beach_swimmer", 350, 134, 22, { v: 0, k: h.ri(1, 99) });
  O("beach_sup", 480, 128, 26, { v: V("beach_sup") });
  C(480, 123, 24, { p: 0, f: 0, e: 1, s: 0, v: 0 }, 2);
  O("beach_buoy", 850, 150, 12, { v: V("beach_buoy") });
  O("beach_buoy", 100, 190, 12, { v: V("beach_buoy") });
  O("beach_gull", 440, 40, 12, { v: 1, f: h.ri(0, 1) });
  O("beach_gull", 480, 28, 9, { v: 1, f: h.ri(0, 1) });
  O("beach_kite", 360, 30, 16, { v: V("beach_kite") });

  // ===== 구조대 망루 + 서핑보드 =====
  O("beach_tower", 918, 322, 42, { v: 0, h: H(), f: 0 });
  AN(902, 190, 38, alt(8, [9, 0]), { p: 15, f: 1, s: 0, e: 1 }, 5);
  [868, 893, 918, 942].forEach((x) => O("beach_board", x, 336 + h.rr(-3, 4), 40, { v: V("beach_board"), h: H(), f: 0 }, 4));
  O("beach_flag", 842, 346, 22, { v: V("beach_flag"), f: 0 });

  // ===== 오른쪽 위 초록 타월 커플 =====
  O("beach_umbrella", 818, 220, 36, { v: V("beach_umbrella"), f: 0 }, -3);
  O("beach_towel", 770, 232, 44, { v: V("beach_towel") }, -25);
  O("beach_lie", 745, 230, 26, { v: 0 }, 3);
  C(800, 228, 30, { p: 6, f: 1, s: 0, w: "none", e: 1, v: 1 }, 2);
  O("beach_bag", 838, 228, 20, { v: 2 });

  // ===== 배구 =====
  O("beach_net", 332, 380, 38, { h: H(), f: 0 });
  C(238, 380, 44, { p: 13, w: "none", f: 0, s: 0, e: 2, v: 0 });
  C(418, 345, 40, { p: 13, w: "none", f: 1, s: 3, e: 2, v: 0 });
  O("beach_ball", 308, 215, 17, { v: 1, h: 215 });
  AN(225, 352, 64, alt(4, [2, 1]), { p: 3, f: 0, e: 1, s: 0 });

  // ===== 파라솔+핑크타월(위쪽 중앙) =====
  O("beach_umbrella", 520, 270, 40, { v: V("beach_umbrella"), f: 0 }, -3);
  O("beach_towel", 545, 312, 42, { v: 1, h: 340 }, -25);
  O("beach_cooler", 505, 302, 20, { v: V("beach_cooler"), h: 205 });
  O("beach_picnic", 560, 302, 16, { v: V("beach_picnic") });
  O("beach_drink", 605, 300, 11, { v: V("beach_drink") });

  // ===== 왼쪽 위 커플 =====
  O("beach_umbrella", 62, 292, 40, { v: V("beach_umbrella"), f: 0 }, -3);
  O("beach_towel", 95, 318, 44, { v: V("beach_towel") }, -25);
  C(65, 312, 32, { p: 6, f: 0, s: 0, e: 1, v: 2 }, 2);
  C(112, 310, 31, { p: 6, f: 1, s: 3, e: 1, v: 1 }, 2);
  O("beach_bag", 150, 305, 20, { v: V("beach_bag") });

  // ===== 바비큐 =====
  AN(626, 440, 72, alt(3, [1, 0, 9]), { p: 8, f: 1, s: 2, e: 2, w: "none" }, 2);
  O("beach_grill", 684, 446, 38, { v: V("beach_grill"), h: h.pick([0, 210, 150]), f: 0 }, 3);
  C(722, 428, 42, { p: 9, w: "bread", f: 0, s: 0, e: 2, v: 1 });
  C(756, 442, 44, { p: 9, w: "bread", f: 1, s: 3, e: 1, v: 1 });
  C(790, 428, 42, { p: 9, w: "bread", f: 1, s: 0, e: 2, v: 0 });
  O("beach_drink", 822, 446, 10, { v: V("beach_drink") });

  // ===== 오른쪽 묻힌 사람 + 가방 =====
  O("beach_buried", 790, 488, 36, { v: V("beach_buried") });
  O("beach_bag", 938, 408, 24, { v: 0, f: 0 });
  O("beach_shell", 905, 372, 9, { v: V("beach_shell") });

  // ===== 물웅덩이 + 물고기 + 아이 =====
  O("beach_puddle", 322, 456, 40, { h: 190 }, -30);
  for (let i = 0; i < 5; i++) O("beach_fish", 270 + i * 24 + h.rr(-6, 6), 440 + (i % 2) * 14 + h.rr(-3, 3), h.rr(11, 14), { h: H() }, 1);
  C(438, 412, 36, { p: 6, f: 1, s: 0, e: 2, v: 1 });
  O("beach_bucket", 405, 412, 14, { v: V("beach_bucket") });

  // ===== 큰 파라솔 + 문어 + 거북이 =====
  O("beach_umbrella", 505, 535, 54, { v: 0, f: 0, h: H() }, -3);
  O("beach_towel", 400, 618, 56, { v: V("beach_towel") }, -25);
  AN(405, 600, 60, alt(6, [0, 2, 9]), { p: 6, w: "newspaper", f: 0, s: 5, e: 1, v: 2 }, 2);
  O("beach_lounger", 625, 618, 46, { v: 0, h: H() });
  AN(600, 600, 52, alt(7, [1, 9, 0]), { p: 6, w: "cup", f: 0, s: 0, e: 1, v: 2 }, 3);
  O("beach_bag", 520, 612, 24, { v: V("beach_bag") });
  O("beach_drink", 330, 580, 14, { v: V("beach_drink") });
  O("beach_drink", 480, 585, 14, { v: V("beach_drink") });

  // ===== 모래성 가족 =====
  O("beach_castle", 175, 560, 50, { v: V("beach_castle"), h: H() });
  C(80, 560, 52, { p: 6, f: 0, s: 3, e: 2, v: 0 }, 2);
  C(122, 520, 50, { p: 0, f: 0, s: 0, e: 1, v: 0 }, 1);
  C(92, 628, 42, { p: 16, f: 0, s: 0, e: 2, v: 1 }, 3);
  C(300, 565, 50, { p: 6, f: 1, s: 0, e: 2, v: 0 }, 2);
  O("beach_cooler", 28, 548, 26, { v: 0, h: 5 });
  O("beach_umbrella", 52, 470, 60, { v: 0, f: 0, h: H() }, -3);
  O("beach_bucket", 230, 612, 14, { v: V("beach_bucket") });
  O("beach_hat", 340, 628, 14, { v: V("beach_hat") });
  O("beach_crab", 385, 632, 10, { h: 5 });
  O("beach_star", 36, 630, 10, { h: H() });
  O("beach_shell", 250, 630, 10, { v: V("beach_shell") });
  O("beach_sandals", 510, 636, 12, { h: H() });

  // ===== 달리는 아이들 + 수달 =====
  C(712, 590, 52, { p: 17, f: 0, s: 3, e: 2, v: 0 });
  C(780, 592, 52, { p: 17, f: 0, s: 0, e: 2, v: 0 });
  AN(870, 616, 56, alt(5, [0, 2, 9]), { p: 1, f: 1, s: 0, e: 2, v: 1 }, 2);
  O("beach_ball", 925, 614, 17, { v: 0, h: H() });

  // ===== 잡다한 소품 =====
  O("beach_tube", 252, 505, 34, { v: V("beach_tube") });
  O("beach_chair", 640, 345, 36, { v: 0, h: H(), f: 0 });
  O("beach_lotion", 480, 330, 12, { v: V("beach_lotion") });
  O("beach_gull", 600, 364, 14, { v: 0, f: h.ri(0, 1) });
  O("beach_gull", 232, 470, 12, { v: 0, f: h.ri(0, 1) });
  O("beach_shell", 460, 452, 9, { v: V("beach_shell") });
  O("beach_star", 590, 470, 9, { h: H() });
  O("beach_hat", 880, 480, 18, { v: V("beach_hat") });

  if (M) objs.forEach((o) => { o.x = Math.round((960 - o.x) * 10) / 10; o.f = o.f ? 0 : 1; });
  const zn = (a) => (M ? [960 - a[2], a[1], 960 - a[0], a[3]] : a);
  const addable = [
    { t: "beach_ball", rmin: 12, rmax: 16, zone: zn([640, 470, 690, 500]) },
    { t: "beach_shell", rmin: 9, rmax: 12, zone: zn([440, 455, 480, 490]) },
    { t: "beach_star", rmin: 9, rmax: 12, zone: zn([20, 400, 60, 430]) },
    { t: "beach_hat", rmin: 14, rmax: 18, zone: zn([560, 490, 600, 505]) },
    { t: "beach_swimmer", rmin: 20, rmax: 24, zone: zn([255, 80, 285, 100]) },
    { t: "beach_boat", rmin: 8, rmax: 11, zone: zn([235, 66, 270, 70]) },
    { t: "beach_bucket", rmin: 12, rmax: 15, zone: zn([660, 530, 690, 545]) },
    { t: "beach_gull", rmin: 10, rmax: 13, zone: zn([130, 400, 170, 420]), props: { v: 0 } },
    { t: "beach_drink", rmin: 11, rmax: 14, zone: zn([15, 480, 45, 495]) },
  ];
  return { bgp, objs, addable };
}
