// 큰 장면 "harbor" 어촌 항구·선착장 (960x640). 좌표는 장면 전체 좌표. bgp.mir 이면 좌우 대칭.
export const name = "harbor";
export const big = true;
const P = (vn, cy, rf, x = {}) => ({ vn, cy, rf, ...x });
export const types = {
  harbor_gull: P(4, -0.7, 1.7), harbor_buoy: P(4, -0.8, 1.0), harbor_boat: P(4, -1.1, 2.0, { recolor2: true }), harbor_sail: P(4, -2.0, 2.2),
  harbor_dinghy: P(3, -0.6, 1.6), harbor_post: P(4, -0.7, 0.9), harbor_anchor: P(2, -0.8, 1.1), harbor_rope: P(3, -0.4, 1.0), harbor_float: P(3, -0.5, 1.1),
  harbor_trap: P(3, -0.6, 1.2), harbor_netrack: P(3, -1.0, 1.9), harbor_crate: P(4, -0.7, 1.0), harbor_icebox: P(4, -0.6, 1.1), harbor_scale: P(2, -1.0, 1.0),
  harbor_sign: P(8, -1.7, 0.9, { noflip: true }), harbor_restsign: P(5, -0.7, 1.0, { noflip: true }), harbor_container: P(4, -0.7, 1.8, { noflip: true, recolor2: true }),
  harbor_crane: P(1, -2.5, 3, { diff: false, movable: false, removable: false, noflip: true }),
  harbor_tent: P(1, -1.5, 2, { diff: false, movable: false, removable: false }), harbor_counter: P(1, -0.5, 1.7, { diff: false, movable: false, removable: false }),
  harbor_shop: P(1, -1.5, 2.5, { diff: false, movable: false, removable: false }),
  harbor_cat: P(3, -0.7, 0.9), harbor_bike: P(3, -0.8, 1.4), harbor_parasol: P(3, -3.0, 1.7), harbor_bucket: P(4, -0.6, 0.8), harbor_barrel: P(2, -0.6, 0.8),
  harbor_lamp: P(2, -2.5, 1.0), harbor_fish: P(4, -0.3, 1.0), harbor_flag: P(3, -2.6, 1.0), harbor_tub: P(3, -0.4, 1.1), harbor_stool: P(3, -0.5, 0.9),
  harbor_sack: P(3, -0.7, 1.1), harbor_plant: P(3, -0.8, 1.0), harbor_crab: P(2, -0.5, 0.8), harbor_trolley: P(3, -0.9, 1.4), harbor_rodrack: P(3, -1.8, 1.2),
  harbor_bunting: P(3, -0.3, 2.4, { movable: false, noflip: true }),
};
export function layout(r, h) {
  const mir = h.chance(0.5), J = (a) => h.rr(-a, a);
  const E = h.ri(342, 350), jx = h.ri(375, 405), JE = 236, H0 = h.ri(184, 190);
  const bgp = { mir, seed: h.ri(1, 99999), E, H0, jx, JE, PB: h.ri(468, 480), sky: h.ri(196, 212), sea: h.ri(186, 200), wood: h.ri(26, 36),
    lhx: h.ri(810, 870), lhc: h.pick([6, 6, 205, 20]), c1x: h.ri(80, 260), c2x: h.ri(420, 620), c3x: h.ri(700, 900), mtx: h.ri(10, 120), townx: h.ri(560, 640), pud: [h.ri(120, 260), h.ri(420, 560), h.ri(700, 860)] };
  const objs = [];
  const o = (t, x, y, rr, over = {}) => { const q = h.obj(t, x + J(4), y + J(3), rr, over); objs.push(q); return q; };
  const c = (x, y, rr, over = {}) => { const q = h.char(x + J(5), y + J(3), rr, over); objs.push(q); return q; };
  const an = (x, y, rr, over = {}) => { const q = h.animal(x, y, rr, over); objs.push(q); return q; };
  const v = (n) => h.ri(0, n - 1);
  // --- 하늘·바다 ---
  [[130, 92], [310, 58], [520, 118], [720, 66], [900, 138]].forEach(([x, y], i) => o("harbor_gull", x + J(30), y + J(15), h.rr(11, 15), { v: i === 4 ? 3 : v(3) }).z = 0);
  const gulls = objs.filter((q) => q.t === "harbor_gull"); gulls[4].y = 0; // placeholder, fixed below
  gulls[4].x = h.rr(560, 620); gulls[4].y = 160; gulls[4].v = v(3);
  o("harbor_sail", 150, 262, h.rr(33, 37), { v: h.pick([0, 0, 1, 3]), h: h.ri(0, 359) });
  o("harbor_boat", 555, 298, h.rr(39, 43), { v: v(4), h: h.ri(0, 359), h2: h.ri(0, 359) });
  o("harbor_sail", 690, 224, h.rr(15, 18), { v: h.pick([0, 1, 2]), h: h.ri(0, 359) });
  o("harbor_boat", 470, 240, h.rr(13, 15), { v: h.pick([0, 2]), h: h.ri(0, 359), h2: h.ri(0, 359) });
  [[260, 320, 13], [510, 330, 14], [775, 332, 15], [70, 318, 15]].forEach(([x, y, rr]) => o("harbor_buoy", x, y, rr, { v: v(4), h: h.ri(0, 359) }));
  o("harbor_dinghy", 850, 340, h.rr(21, 24), { v: v(3), h: h.ri(0, 359) });
  // --- 부두(잔교) ---
  const postR = (y) => 14 + ((y - JE) / (E - JE)) * 9;
  [[340, 63], [292, 50], [248, 40]].forEach(([y, hw], i) => { [-1, 1].forEach((s) => o("harbor_post", jx + s * hw, y, postR(y), { v: (i + (s > 0 ? 1 : 0)) % 4 === 3 ? 1 : v(3), h: h.ri(0, 359) })); });
  c(jx - 44, 280, 24, { p: 10, f: 1, s: h.pick([0, 1, 5]), v: h.pick([0, 1, 1]), e: 1 });
  c(jx + 42, 306, 26, { p: 10, f: 0, s: h.pick([0, 1, 5]), v: h.pick([0, 1, 2]), e: h.pick([1, 2]) });
  o("harbor_rope", jx + 6, 328, 15, { v: v(3), h: h.ri(0, 359) });
  o("harbor_bucket", jx + 22, 276, 12, { v: v(4), h: h.ri(0, 359) });
  o("harbor_lamp", jx - 84, 372, 17, { v: v(2) });
  // --- 안벽 가장자리 ---
  const px = h.shuffle([255, 470, 690, 880]); px.forEach((x, i) => o("harbor_post", x, 366, 24, { v: i === 0 ? 1 : v(4), h: h.ri(0, 359) }));
  const pelx = h.rr(585, 620); o("harbor_post", pelx, 366, 24, { v: 0, h: h.ri(0, 359) });
  an(pelx, 366 - 1.2 * 24 - 2, 20, { a: 8, p: 0, s: 0, e: 1, z: 80, f: h.ri(0, 1), w: "none" });
  const bearA = h.pick([1, 5, 0, 2]);
  an(545, 398, 31, { a: bearA, p: 10, f: 0, s: 1, e: 1 });
  o("harbor_anchor", 395 + J(10), 396, 21, { v: v(2), h: h.ri(180, 230) });
  o("harbor_rodrack", 770, 392, 19, { v: v(3), h: h.ri(0, 359) });
  o("harbor_flag", 940, 410, 14, { v: v(3), h: h.ri(0, 359) });
  // --- 왼쪽: 식당 ---
  o("harbor_shop", 125, 456, 42, { h: h.pick([42, 200, 12, 150, 330]), h2: h.pick([8, 200, 24, 150]) });
  o("harbor_restsign", 195, 352 + 70, 22, { v: v(5), h: h.ri(0, 359) }).z = 60;
  o("harbor_plant", 30, 470, 17, { v: v(3), h: h.ri(0, 359) }); o("harbor_plant", 214, 468, 16, { v: v(3), h: h.ri(0, 359) });
  o("harbor_parasol", 240, 540, 38, { v: v(3), h: h.ri(0, 359) });
  c(150, 512, 40, { s: 2, p: 2, w: "tray", e: 1, v: 1 });
  c(205, 548, 34, { s: h.pick([0, 3, 5]), p: 6, w: "cup", e: 1 });
  c(285, 552, 34, { s: h.pick([0, 1]), p: 6, w: "cup", e: h.pick([1, 2]), f: 1 });
  o("harbor_cat", 70, 520, 17, { v: v(3), h: h.ri(0, 359) });
  o("harbor_bike", 50, 575, 30, { v: v(3), h: h.ri(0, 359) });
  o("harbor_lamp", 330, 390, 19, { v: v(2) });
  // --- 중앙: 그물·생선 상자 ---
  o("harbor_netrack", 335, 450, 33, { v: v(3), h: h.ri(0, 359) });
  o("harbor_crate", 430, 470, 28, { v: v(4), h: h.ri(0, 359) });
  o("harbor_crate", 470, 462, 24, { v: v(4), h: h.ri(0, 359) });
  o("harbor_icebox", 395, 520, 28, { v: v(4), h: h.ri(0, 359) });
  o("harbor_trap", 300, 500, 24, { v: v(3), h: h.ri(0, 359) });
  o("harbor_float", 360, 575, 17, { v: v(3), h: h.ri(0, 359) });
  o("harbor_sack", 480, 535, 20, { v: v(3), h: h.ri(0, 359) });
  o("harbor_barrel", 330, 548, 22, { v: v(2), h: h.ri(0, 359) });
  c(455, 506, 44, { s: 1, p: 2, w: "box", e: 1, v: 2 });
  c(515, 588, 32, { s: 0, p: 3, e: 2, v: 1 });
  o("harbor_stool", 280, 618, 18, { v: v(3), h: h.ri(0, 359) });
  o("harbor_bucket", 405, 628, 18, { v: v(4), h: h.ri(0, 359) });
  o("harbor_fish", 250, 625, 15, { v: v(4) });
  // --- 오른쪽: 컨테이너·천막 ---
  o("harbor_container", 765, 438, 38, { v: h.pick([0, 2, 3]), h: h.ri(0, 359), h2: h.ri(0, 359), k: h.ri(0, 99) });
  o("harbor_container", 880, 442, 34, { v: h.pick([0, 1, 3]), h: h.ri(0, 359), h2: h.ri(0, 359), k: h.ri(0, 99) });
  o("harbor_crane", 945, 430, 30, { h: h.pick([40, 20, 10, 190]) });
  o("harbor_barrel", 700, 456, 18, { v: v(2), h: h.ri(0, 359) });
  o("harbor_trolley", 830, 480, 24, { v: v(3), h: h.ri(0, 359) });
  c(715, 482, 34, { s: 1, p: 2, w: "box", e: 1, v: 1 });
  const tx = 640;
  o("harbor_tent", tx, 522, 44, { h: h.ri(0, 359), h2: h.ri(0, 359) }).z = -300;
  c(tx, 500, 45, { s: 2, p: 7, w: "fish", e: 2, v: h.pick([0, 1]) });
  o("harbor_counter", tx, 532, 44, { h: h.ri(0, 359) });
  o("harbor_scale", tx + 50, 532 - 0.95 * 44, 17, { v: v(2), h: h.ri(0, 359), z: 90 });
  o("harbor_crate", tx - 42, 532 - 0.95 * 44, 15, { v: v(4), h: h.ri(0, 359), z: 90 });
  o("harbor_fish", tx + 3, 532 - 0.95 * 44, 10, { v: v(4), z: 90 });
  o("harbor_sign", tx - 90, 566, 26, { v: v(8), h: h.ri(0, 359) });
  o("harbor_sign", tx + 98, 570, 24, { v: v(8), h: h.ri(0, 359) });
  o("harbor_bunting", tx, 352, 30, { v: v(3), h: h.ri(0, 359) });
  c(560, 548, 43, { s: 0, p: 5, w: "bag", e: 1, v: 3 });
  c(800, 540, 40, { s: 5, p: 14, e: 1, v: 0 });
  // --- 앞줄 큰 인물 ---
  c(100, 625, 58, { s: 0, p: 7, w: "fish", e: 2, v: 1 });
  c(335, 628, 55, { s: 2, p: 12, w: "knife", e: 1, v: 0 });
  c(590, 630, 53, { s: h.pick([1, 5]), p: 15, e: 3, v: 2 });
  c(790, 628, 56, { s: 3, p: 5, w: "basket", e: 1, v: 0 });
  c(925, 600, 50, { s: 5, p: 9, w: "cup", e: 1, v: 1 });
  c(700, 598, 36, { s: 0, p: 17, e: 2, v: 0 });
  // 빈 곳 채우기
  o("harbor_trap", 655, 622, 22, { v: v(3), h: h.ri(0, 359) });
  o("harbor_rope", 618, 592, 16, { v: v(3), h: h.ri(0, 359) });
  o("harbor_tub", 585, 468, 20, { v: v(3) });
  o("harbor_barrel", 520, 440, 19, { v: v(2), h: h.ri(0, 359) });
  o("harbor_icebox", 885, 545, 26, { v: v(4), h: h.ri(0, 359) });
  o("harbor_crate", 915, 500, 22, { v: v(4), h: h.ri(0, 359) });
  o("harbor_crate", 890, 500, 18, { v: v(4), h: h.ri(0, 359) });
  o("harbor_sack", 40, 435, 18, { v: v(3), h: h.ri(0, 359) });
  o("harbor_float", 175, 615, 16, { v: v(3), h: h.ri(0, 359) });
  o("harbor_stool", 560, 600, 15, { v: v(3), h: h.ri(0, 359) });
  o("harbor_cat", 735, 622, 15, { v: v(3), h: h.ri(0, 359) });
  o("harbor_fish", 835, 612, 14, { v: v(4) });
  // 좌우 대칭
  if (mir) objs.forEach((q) => { q.x = Math.round((960 - q.x) * 10) / 10; if (!(types[q.t] && types[q.t].noflip)) q.f = q.f ? 0 : 1; });
  const Z = (a) => (mir ? [960 - a[2], a[1], 960 - a[0], a[3]] : a);
  const addable = [
    { t: "harbor_gull", rmin: 11, rmax: 15, zone: Z([440, 35, 500, 60]) },
    { t: "harbor_gull", rmin: 11, rmax: 15, zone: Z([690, 110, 740, 135]) },
    { t: "harbor_buoy", rmin: 12, rmax: 15, zone: Z([775, 240, 800, 265]) },
    { t: "harbor_cat", rmin: 15, rmax: 17, zone: Z([245, 562, 262, 574]) },
    { t: "harbor_crate", rmin: 22, rmax: 26, zone: Z([205, 592, 235, 608]) },
    { t: "harbor_bucket", rmin: 14, rmax: 16, zone: Z([470, 606, 510, 622]) },
    { t: "harbor_crab", rmin: 14, rmax: 17, zone: Z([465, 586, 485, 596]) },
    { t: "char", rmin: 32, rmax: 36, zone: Z([430, 596, 455, 612]) },
    { t: "harbor_fish", rmin: 13, rmax: 15, zone: Z([865, 606, 885, 624]) },
  ];
  return { bgp, objs, addable };
}
