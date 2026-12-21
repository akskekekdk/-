// 큰 장면 "camp": 호숫가 캠핑장 (960x640). 좌표는 장면 전체 좌표. 호수는 왼쪽(미러 시 오른쪽).
export const name = "camp";
export const big = true;
export const types = {
  camp_tree: { vn: 1, cy: -3, rf: 1.2, diff: false },
  camp_tent: { vn: 2, cy: -1, rf: 1.8, diff: false },
  camp_bush: { vn: 4, cy: -0.5, rf: 0.95 },
  camp_log: { vn: 3, cy: -0.4, rf: 1.5 },
  camp_chair: { vn: 3, cy: -1.0, rf: 1.05 },
  camp_cooler: { vn: 3, cy: -0.55, rf: 0.95 },
  camp_bucket: { vn: 3, cy: -0.7, rf: 0.8 },
  camp_net: { vn: 2, cy: -0.5, rf: 1.5 },
  camp_bag: { vn: 3, cy: -0.6, rf: 0.95 },
  camp_table: { vn: 2, cy: -1.2, rf: 1.8, diff: false },
  camp_stove: { vn: 2, cy: -0.4, rf: 0.8, movable: false, removable: false },
  camp_pot: { vn: 3, cy: -0.5, rf: 0.8, movable: false },
  camp_blanket: { vn: 3, cy: -0.4, rf: 1.5 },
  camp_hat: { vn: 3, cy: -0.35, rf: 0.9 },
  camp_towel: { vn: 1, cy: -0.5, rf: 0.8 },
  camp_rock: { vn: 3, cy: -0.4, rf: 0.95 },
  camp_reed: { vn: 3, cy: -0.9, rf: 0.8 },
  camp_buoy: { vn: 2, cy: -0.5, rf: 0.7, movable: false, removable: false },
  camp_fish: { vn: 3, cy: -0.5, rf: 0.9, movable: false },
  camp_rod: { vn: 2, cy: -1.5, rf: 1.5, diff: false },
  camp_lantern: { vn: 2, cy: -0.6, rf: 0.7 },
  camp_mug: { vn: 3, cy: -0.4, rf: 0.8 },
  camp_catch: { vn: 3, cy: -0.5, rf: 1.0 },
  camp_boots: { vn: 1, cy: -0.5, rf: 0.8 },
  camp_fire: { vn: 3, cy: -0.6, rf: 0.95 },
  camp_wood: { vn: 3, cy: -0.5, rf: 0.85 },
  camp_flower: { vn: 3, cy: -0.5, rf: 0.7 },
  camp_mush: { vn: 2, cy: -0.4, rf: 0.7 },
  camp_bird: { vn: 2, cy: -0.4, rf: 0.7 },
  camp_boat: { vn: 2, cy: -0.4, rf: 1.3 },
  camp_sign: { vn: 4, cy: -1.2, rf: 0.9, noflip: true },
  camp_butterfly: { vn: 1, cy: -0.2, rf: 0.7 },
};

export function layout(r, h) {
  const M = h.chance(0.45);
  const j = (a) => h.rr(-a, a);
  const objs = [];
  // 배치 도우미: 미러 시 x 좌표와 좌우를 뒤집는다 (f 는 사람/동물/물체 공통으로 뒤집힘)
  const add = (o, z) => {
    if (z) o.z = z;
    if (M) { o.x = Math.round((960 - o.x) * 10) / 10; if (o.t !== "camp_sign") o.f = o.f ? 0 : 1; }
    objs.push(o); return o;
  };
  const O = (t, x, y, rr, over) => add(h.obj(t, x + j(4), y + j(3), rr, { f: 0, ...over }), over && over.z);
  const sandH = h.pick([34, 36, 38, 40]);
  const bgp = { seed: h.ri(1, 99999), sky: h.pick([198, 202, 206, 210]), sand: sandH, m: M ? 1 : 0, mh: h.pick([160, 168, 175, 185]), mp: h.ri(0, 22), c1: h.ri(-20, 60), c2: h.ri(-40, 60), c3: h.ri(-40, 20), top: h.ri(176, 190) };
  const pastel = [8, 28, 42, 50, 95, 150, 175, 205, 215, 340];
  const hue = () => h.pick(pastel);
  const gh = h.pick([86, 92, 98, 104]);
  const dir = (f) => f;   // 사람의 기본 바라봄: f=0 오른쪽, f=1 왼쪽

  // ===== 뒤(원경): 나무·텐트·덤불 =====
  add(h.obj("camp_tree", 505 + j(14), 214, 60, { f: 0, len: 206, leaf: 1, gh, k: h.ri(1, 999), br: [[0.62, -1, 0.5], [0.82, 1, 0.45], [0.4, 1, 0.3]] }));
  add(h.obj("camp_tree", 596 + j(10), 208, 48, { f: 0, len: 190, leaf: 0, tw: 0.8, gh, k: h.ri(1, 999), br: [[0.7, 1, 0.5], [0.5, -1, 0.35]] }));
  add(h.obj("camp_tree", 876 + j(10), 262, 70, { f: 0, len: 262, leaf: 1, tw: 1.15, gh, k: h.ri(1, 999), br: [[0.7, -1, 0.5], [0.45, -1, 0.35]] }));
  add(h.obj("camp_tree", 818 + j(8), 216, 38, { f: 0, len: 196, leaf: 1, tw: 0.8, gh, k: h.ri(1, 999), br: [[0.72, -1, 0.5]] }));
  if (h.chance(0.7)) add(h.obj("camp_tree", 330 + j(20), 204, 36, { f: 0, len: 120, leaf: 1, tw: 0.8, gh, k: h.ri(1, 999), br: [[0.6, 1, 0.4]] }));
  add(h.obj("camp_tent", 664 + j(8), 230, 44, { f: 0, h: h.pick([28, 34, 40]), v: h.ri(0, 1) }));
  add(h.obj("camp_tent", 798 + j(8), 238, 46, { f: 0, h: h.pick([22, 36, 44]), v: h.ri(0, 1) }));
  if (h.chance(0.5)) add(h.obj("camp_tent", 395 + j(10), 214, 24, { f: 0, h: h.pick([205, 150, 8]), v: 0 }));
  add(h.obj("camp_bush", 440 + j(8), 214, 30, { h: gh + h.ri(-8, 8), v: h.ri(0, 3), k: h.ri(1, 99) }));
  add(h.obj("camp_bush", 556 + j(8), 224, 34, { h: gh + h.ri(-8, 8), v: h.ri(0, 3), k: h.ri(1, 99) }));
  add(h.obj("camp_bush", 738 + j(6), 226, 26, { h: gh + h.ri(-8, 8), v: h.ri(0, 3), k: h.ri(1, 99) }));
  add(h.obj("camp_bush", 918 + j(8), 250, 48, { h: gh + h.ri(-8, 8), v: h.ri(0, 3), k: h.ri(1, 99) }));
  add(h.obj("camp_sign", 292 + j(8), 232, 26, { f: 0, v: h.ri(0, 3) }));

  // ===== 호수 =====
  add(h.obj("camp_boat", 105 + j(15), 266, 30, { h: hue(), v: h.ri(0, 1), f: h.ri(0, 1) }));
  add(h.char(118 + j(4), 262, 17, { p: 6, f: 0, s: 1, h: hue(), h2: 210, v: 1, e: 1, l: 52, k: h.ri(0, 9999) }), 8);
  const buoyX = 38 + j(14), buoyY = 548 + j(14);
  add(h.obj("camp_buoy", buoyX, buoyY, 20, { h: h.pick([0, 8, 25, 50]), v: h.ri(0, 1) }));
  add(h.obj("camp_buoy", 130 + j(20), 345 + j(10), 14, { h: h.pick([0, 50]), v: 1 }));
  add(h.obj("camp_fish", 40 + j(8), 612 + j(6), 26, { h: h.ri(160, 210), v: 0 }));
  add(h.obj("camp_fish", 108 + j(10), 586 + j(6), 24, { h: h.ri(160, 210), v: 1 }));
  add(h.obj("camp_fish", 88 + j(10), 636, 22, { h: h.ri(160, 210), v: 2 }));
  if (h.chance(0.5)) add(h.obj("camp_fish", 62 + j(8), 430 + j(10), 18, { h: h.ri(160, 210), v: h.ri(0, 2) }));

  // ===== 낚시꾼 (물가, 왼쪽을 바라봄) =====
  const fx = 206 + j(10), fy = 468 + j(6);
  add(h.char(fx, fy, 60, { f: 1, s: 1, p: 0, h: hue(), h2: 88, l: 50, v: 1, e: 1, k: h.ri(0, 9999) }));
  add(h.obj("camp_rod", fx - 24, fy - 78, 52, { f: 0, v: h.ri(0, 1), ly: (buoyY - (fy - 78)) / 52 }), 40);
  O("camp_bucket", 252, 446, 32, { h: h.pick([210, 30, 0]), v: h.ri(0, 2) });
  O("camp_rock", 172, 512, 26, { h: h.pick([200, 30, 120]), v: h.ri(0, 2), k: h.ri(1, 99) });
  O("camp_reed", 196, 372, 46, { h: gh - 20, v: 0, k: h.ri(1, 99) });
  O("camp_reed", 176, 592, 42, { h: gh - 10, v: h.ri(1, 2), k: h.ri(1, 99) });
  O("camp_reed", 232, 306, 30, { h: gh - 10, v: 2, k: h.ri(1, 99) });
  O("camp_rock", 238, 628, 34, { h: h.pick([200, 30]), v: h.ri(0, 2), k: h.ri(1, 99) });

  // ===== 여우(블랭킷에서 책) / 쿨러 / 고양이 =====
  const blx = 396 + j(10), bly = 282 + j(4);
  O("camp_blanket", blx, bly, 50, { h: h.pick([40, 55, 20, 190]), v: h.ri(0, 2) });
  const a1 = h.pick([0, 0, 0, 9]);
  add(h.animal(blx + 14, bly - 8, 40, { a: a1, f: 0, p: 6, w: "book", s: h.ri(0, 1), h: hue(), h2: 215, l: 54, v: h.ri(0, 3), e: 1, k: h.ri(0, 9999) }), 30);
  O("camp_cooler", 452, 340, 32, { h: h.pick([210, 200, 150, 0]), v: h.ri(0, 2) });
  O("camp_mug", 360 + j(6), 304, 20, { h: hue(), v: h.ri(0, 2) });

  // ===== 요리하는 여자 + 접이식 테이블 =====
  const tx = 660 + j(6), ty = 388 + j(3);
  add(h.char(tx - 112, ty - 10, 48, { f: 0, s: 2, p: 8, w: "ladle", h: hue(), h2: 215, l: 54, v: 0, e: 1, k: h.ri(0, 9999) }), 10);
  O("camp_table", tx, ty, 40, { h: h.pick([210, 30, 150]), v: h.ri(0, 1) });
  add(h.obj("camp_stove", tx - 10, ty - 66, 26, { f: 0, h: h.pick([5, 12, 215]), v: h.ri(0, 1) }), 100);
  add(h.obj("camp_pot", tx - 10, ty - 80, 26, { f: 0, h: h.pick([210, 30, 0]), v: h.ri(0, 2) }), 110);
  O("camp_mug", tx + 38, ty - 66, 16, { h: hue(), v: h.ri(0, 1), z: 100 });

  // ===== 곰: 통나무에 앉아 낚시 =====
  const lgx = 598 + j(10), lgy = 584;
  const a2 = h.pick([1, 1, 1, 5]);
  O("camp_log", lgx, lgy, 62, { h: h.pick([28, 32, 36]), v: h.ri(0, 2), k: h.ri(1, 99) });
  const bx = lgx - 12, by = lgy - 24 - 62 * 0.36 * 0 ;
  add(h.animal(bx, 566, 54, { a: a2, f: 1, p: 6, w: "none", s: h.pick([1, 5]), h: h.pick([100, 95, 150]), h2: 215, l: 46, v: 0, e: 1, k: h.ri(0, 9999) }), 24);
  add(h.obj("camp_rod", bx - 36, 520, 52, { f: 0, v: 1, rl: 3.2, ly: 2.3 }), 40);
  add(h.obj("camp_buoy", bx - 36 - 3.2 * 0.8 * 52 - 3, 520 + 2.3 * 52, 15, { h: h.pick([0, 8]), v: 0, dry: 1 }));

  // ===== 통나무 위 토끼(쌍안경) + 수건 =====
  const l2x = 730 + j(10), l2y = 322;
  O("camp_log", l2x, l2y, 52, { h: h.pick([30, 34]), v: h.ri(0, 1) * 2, k: h.ri(1, 99) });
  const a3 = h.pick([2, 2, 2, 0]);
  add(h.animal(l2x - 28, 284, 34, { a: a3, f: 0, p: 9, w: "binoc", s: 1, h: h.pick([215, 205]), h2: 210, l: 46, v: 0, e: 1, k: h.ri(0, 9999) }), 50);
  add(h.obj("camp_towel", l2x + 56, l2y, 38, { f: 0, h: h.pick([48, 40, 340, 190]) }), 8);

  // ===== 후드 입고 컵 든 사람 =====
  const rkx = 884 + j(8);
  O("camp_rock", rkx + 20, 350, 50, { h: h.pick([210, 30]), v: 1, k: h.ri(1, 99) });
  add(h.char(rkx - 8, 340, 46, { f: 1, s: 5, p: 6, w: "cup", h: h.pick([210, 230, 20, 150]), h2: 215, l: 58, v: 2, e: 1, k: h.ri(0, 9999) }), 28);

  // ===== 생선 손질하는 사람 =====
  const cxx = 792 + j(10), cyy = 512 + j(4);
  add(h.char(cxx, cyy, 50, { f: 1, s: 5, p: 6, w: "fish", h: h.pick([205, 215, 8, 150]), h2: 60, l: 52, v: 0, e: 1, k: h.ri(0, 9999) }), 10);
  O("camp_bucket", cxx - 22, cyy + 34, 38, { h: h.pick([195, 30, 0]), v: 1 });
  O("camp_catch", 880 + j(10), 600, 34, { h: h.pick([95, 105, 30]), v: h.ri(0, 2) });
  O("camp_blanket", 912, 438, 48, { h: h.pick([28, 40, 12]), v: h.ri(0, 2) });
  add(h.obj("camp_hat", 916 + j(6), 424, 28, { f: 0, h: h.pick([20, 215, 140]), v: h.ri(0, 2) }), 20);

  // ===== 의자 (앉아서 신문 읽는 사람) =====
  const chx = 336 + j(8), chy = 436;
  O("camp_chair", chx, chy, 44, { h: h.pick([28, 150, 8, 205]), v: h.ri(0, 2) });
  add(h.char(chx - 4, chy + 2, 38, { f: 0, s: h.pick([0, 1]), p: 6, w: "newspaper", h: hue(), h2: 215, l: 56, v: h.pick([0, 1, 2]), e: 1, k: h.ri(0, 9999) }), 30);
  O("camp_bag", 410, 456, 30, { h: h.pick([150, 120, 28]), v: 0, k: h.ri(1, 99) });
  O("camp_bag", 468, 508, 30, { h: h.pick([35, 28]), v: 1 });
  O("camp_net", 330, 582, 42, { h: h.pick([200, 30]), v: h.ri(0, 1) });

  // ===== 그 밖의 사람들 =====
  add(h.char(548 + j(8), 476 + j(4), 36, { f: h.ri(0, 1), s: h.ri(0, 1), p: h.pick([1, 3]), w: "none", h: hue(), h2: h.pick([215, 30]), l: 58, v: h.pick([0, 1]), e: 2, k: h.ri(0, 9999) }));
  add(h.char(252 + j(6), 588 + j(4), 36, { f: 1, s: 0, p: 4, h: hue(), h2: 215, l: 58, v: 0, e: 3, k: h.ri(0, 9999) }));
  add(h.char(240 + j(10), 356, 38, { f: 1, s: 1, p: 9, w: "cup", h: hue(), h2: 210, l: 52, v: h.pick([0, 3]), e: 1, k: h.ri(0, 9999) }));
  add(h.char(732 + j(4), 244, 26, { f: 0, s: 0, p: 3, h: hue(), h2: 210, l: 56, v: 0, e: 2, k: h.ri(0, 9999) }));
  add(h.char(508 + j(10), 270, 30, { f: 0, s: 1, p: 2, w: "box", h: hue(), h2: 30, l: 50, v: 1, e: 1, k: h.ri(0, 9999) }));
  add(h.char(900 + j(8), 520 + j(4), 44, { f: 1, s: 1, p: 1, w: "bag", h: hue(), h2: 100, l: 50, v: 1, e: 1, k: h.ri(0, 9999) }));
  // 고양이 (4번째 동물)
  add(h.animal(500 + j(8), 398, 30, { a: h.pick([9, 0]), f: 0, p: 6, w: "none", s: 0, h: hue(), h2: 215, l: 54, v: 0, e: 1, k: h.ri(0, 9999) }), 5);

  // ===== 잔 소품 =====
  O("camp_fire", 742, 452, 34, { h: 30, v: h.ri(0, 2), k: h.ri(1, 99) });
  O("camp_wood", 700, 480, 26, { h: h.pick([28, 34]), v: h.ri(0, 2) });
  O("camp_lantern", 568, 330, 28, { h: h.pick([150, 8, 210]), v: h.ri(0, 1) });
  O("camp_lantern", 800, 360, 24, { h: h.pick([150, 8, 210]), v: h.ri(0, 1) });
  O("camp_boots", 262, 520, 26, { h: h.pick([88, 100, 215]) });
  O("camp_mug", 430, 410, 20, { h: hue(), v: h.ri(0, 2) });
  O("camp_mug", 640, 470, 20, { h: hue(), v: h.ri(0, 2) });
  O("camp_flower", 520, 360, 26, { h: h.pick([340, 50, 280, 10]), v: h.ri(0, 2), k: h.ri(1, 99) });
  O("camp_flower", 300, 520, 24, { h: h.pick([340, 50, 280, 10]), v: h.ri(0, 2), k: h.ri(1, 99) });
  O("camp_flower", 470, 262, 22, { h: h.pick([340, 50, 280, 10]), v: h.ri(0, 2), k: h.ri(1, 99) });
  O("camp_mush", 440, 392, 20, { h: h.pick([5, 20, 340]), v: h.ri(0, 1) });
  O("camp_mush", 876, 460, 20, { h: h.pick([5, 20, 340]), v: h.ri(0, 1) });
  O("camp_bird", 700, 530, 24, { h: h.pick([210, 30, 8]), v: h.ri(0, 1) });
  O("camp_bird", 335, 247, 20, { h: h.pick([210, 30, 8]), v: h.ri(0, 1) });
  add(h.obj("camp_butterfly", 610 + j(20), 300 + j(10), 18, { h: h.pick([30, 280, 190]) }), 400);
  add(h.obj("camp_butterfly", 300 + j(20), 470 + j(10), 16, { h: h.pick([30, 340]) }), 400);
  O("camp_rock", 500, 628, 36, { h: h.pick([200, 30, 120]), v: h.ri(0, 2), k: h.ri(1, 99) });
  O("camp_rock", 940, 630, 52, { h: h.pick([200, 30, 120]), v: h.ri(0, 2), k: h.ri(1, 99) });
  O("camp_reed", 884, 634, 60, { h: gh - 10, v: h.ri(0, 2), k: h.ri(1, 99) });
  O("camp_rock", 620, 632, 30, { h: h.pick([200, 30]), v: 0, k: h.ri(1, 99) });
  O("camp_rock", 450, 474, 22, { h: h.pick([200, 30]), v: 0, k: h.ri(1, 99) });

  // ===== 새로 생길 수 있는 빈자리 (정의는 미러 반영) =====
  const Z = (x0, y0, x1, y1) => (M ? [960 - x1, y0, 960 - x0, y1] : [x0, y0, x1, y1]);
  const addable = [
    { t: "camp_hat", rmin: 22, rmax: 30, zone: Z(575, 240, 610, 268) },
    { t: "camp_lantern", rmin: 22, rmax: 28, zone: Z(790, 390, 830, 425) },
    { t: "camp_cooler", rmin: 24, rmax: 32, zone: Z(320, 500, 360, 545) },
    { t: "camp_fish", rmin: 18, rmax: 24, zone: Z(90, 485, 150, 535) },
    { t: "camp_buoy", rmin: 14, rmax: 18, zone: Z(150, 300, 185, 330) },
    { t: "camp_mug", rmin: 16, rmax: 22, zone: Z(600, 425, 640, 450) },
    { t: "animal", rmin: 28, rmax: 34, zone: Z(745, 540, 775, 580), props: { p: 6 } },
    { t: "camp_bucket", rmin: 24, rmax: 30, zone: Z(700, 560, 740, 600) },
    { t: "camp_wood", rmin: 20, rmax: 26, zone: Z(870, 540, 915, 580) },
    { t: "camp_flower", rmin: 18, rmax: 24, zone: Z(410, 560, 460, 600) },
  ];
  return { bgp, objs, addable };
}
