// 큰 장면 "market" 재래시장 (960x640). 좌표는 장면 전체 좌표, y = 발/바닥.
export const name = "market";
export const big = true;
const D = (vn, cy, rf, x = {}) => ({ vn, pn: 1, cy, rf, diff: true, movable: true, ...x });
export const types = {
  market_sign: D(3, -1.1, 1.35, { noflip: true }),
  market_menu: D(2, -1.1, 1.0, { noflip: true }),
  market_books: D(3, -1.4, 2.5),
  market_rack: D(3, -1.7, 1.7),
  market_stack: D(2, -1.7, 2.2, { movable: false }),
  market_cart: D(2, -0.9, 2.3, { movable: false }),
  market_fishbox: D(3, -1.5, 2.4, { movable: false }),
  market_fruitstall: D(3, -1.5, 2.9, { movable: false }),
  market_scale: D(3, -1.5, 1.7, { movable: false }),
  market_veg: D(3, -0.8, 1.0),
  market_wokstove: D(3, -2.3, 2.3, { movable: false }),
  market_tote: D(3, -0.9, 1.0),
  market_basket: D(3, -0.7, 1.1),
  market_bucket: D(3, -0.9, 1.1),
  market_sack: D(3, -0.7, 1.0),
  market_parasol: D(3, -2.8, 2.4, { movable: false }),
  market_melons: D(3, -0.9, 1.5),
  market_bike: D(3, -1.1, 1.8),
  market_crate: D(3, -0.6, 1.0),
  market_stool: D(3, -0.6, 0.9),
  market_jars: D(3, -0.8, 1.4),
  market_bag: D(3, -0.6, 0.9),
  market_flags: D(3, 0.4, 2.2, { movable: false, removable: true }),
  market_lantern: D(2, -0.9, 0.8),
  market_bowl: D(3, -0.4, 0.8),
  market_balloon: D(2, -3.4, 1.0),
  market_cat: D(1, -0.7, 1.0),
};

const MC = (h, x, y, r, over) => h.char(x, y, r, over);

export function layout(r, h) {
  const j = (a) => h.rr(-a, a);
  const mir = h.chance(0.5);
  const objs = [];
  const put = (o) => { objs.push(o); return o; };
  const O = (t, x, y, rr, over = {}) => put(h.obj(t, x + j(4), y + j(3), rr, { f: 0, ...over }));
  const P = (x, y, rr, over = {}) => put(MC(h, x + j(5), y + j(3), rr, over));
  const sign = (txt, x, y, rr, v, red) => put(h.obj("market_sign", x, y, rr, { txt, v, red: red ? 1 : 0, h: red ? 5 : h.ri(0, 359), f: 0, z: 60 }));
  const bgp = { seed: h.ri(1, 9999), mir, wall: h.pick([30, 38, 46, 25, 200]), awn: h.pick([42, 38, 30, 50, 20]), shut: h.pick([170, 100, 200, 20]) };

  // 장식
  O("market_flags", 330, 30, 40, { h: h.ri(0, 359), v: h.ri(0, 2) });
  O("market_lantern", 580, 55, 20, { h: h.pick([10, 30, 50]), v: h.ri(0, 1) });
  O("market_lantern", 700, 90, 18, { h: h.pick([10, 30, 50]), v: h.ri(0, 1) });

  // 뒤쪽 가게들
  O("market_books", 105, 292, 38, { h: h.ri(0, 359), v: h.ri(0, 2) });
  sign(h.pick(["BOOK", "BOOK", "BOOKS"]), 62, 205, 26, h.ri(0, 2));
  O("market_rack", 440, 285, 38, { h: h.ri(0, 359), v: h.ri(0, 2) });
  O("market_stack", 255, 318, 30, { h: h.pick([5, 8, 15, 95]), v: h.ri(0, 1) });
  O("market_cart", 258, 330, 30, { h: h.ri(0, 359), v: h.ri(0, 1) });
  O("market_crate", 375, 348, 30, { h: h.ri(0, 120), v: h.ri(0, 2) });
  O("market_crate", 400, 318, 24, { h: h.ri(0, 120), v: h.ri(0, 2) });
  O("market_bike", 690, 268, 28, { h: h.ri(0, 359), v: h.ri(0, 2) });
  O("market_jars", 330, 255, 28, { h: h.ri(0, 359), v: h.ri(0, 2) });
  O("market_parasol", 15, 410, 26, { h: h.ri(0, 359), v: h.ri(0, 2) });
  O("market_balloon", 725, 355, 26, { h: h.ri(0, 359), v: h.ri(0, 1) });
  O("market_bag", 665, 392, 24, { h: h.ri(0, 359), v: h.ri(0, 2) });

  // 푯말
  sign("FOOD", 715, 206, 34, 1);
  sign("SALE", 392, 456, 30, h.ri(0, 2), true).z = 120;
  sign("FISH", 360, 600, 34, h.ri(0, 2));
  sign("FRUIT", 24, 440, 24, h.ri(0, 2));
  sign("FRESH", 28, 638, 26, h.ri(0, 2));
  sign("MUSIC", 910, 632, 36, h.ri(0, 2));
  O("market_menu", 790, 372, 30, { h: h.ri(0, 359), v: h.ri(0, 1) });

  // 웍 요리
  const stoveY = 478;
  O("market_wokstove", 840, stoveY, 38, { h: h.ri(190, 230), v: h.ri(0, 2) });
  P(846, stoveY - 40, 54, { s: 4, v: 1, p: 8, w: "ladle", e: 1, f: 1, h: h.pick([40, 35]), h2: 40 });
  O("market_bowl", 908, 416, 22, { h: h.ri(0, 359), v: h.ri(0, 2) });
  O("market_bowl", 760, 432, 18, { h: h.ri(0, 359), v: h.ri(0, 2) });

  // 생선 가게
  O("market_fishbox", 478, 568, 56, { h: h.ri(195, 225), v: h.ri(0, 2) });
  P(505, 442, 46, { s: 2, p: 7, w: "fish", e: 2, f: 1, h: 30, h2: 215, v: 0 });
  O("market_bucket", 585, 560, 26, { h: h.ri(0, 359), v: h.pick([0, 2]) });
  if (h.chance(0.5)) O("market_cat", 380, 570, 18, { h: h.ri(0, 359) });

  // 과일 가판
  O("market_fruitstall", 100, 548, 44, { h: h.pick([5, 8, 350]), v: h.ri(0, 4) });
  P(138, 505, 50, { s: 3, p: 7, w: "fruit", v: 3, e: 1, f: 1, h: h.pick([300, 320, 280]), h2: 30 });
  O("market_basket", 205, 530, 20, { h: h.ri(0, 359), v: h.ri(0, 2) });
  O("market_melons", 190, 455, 24, { h: h.ri(0, 359), v: h.ri(0, 2) });

  // 채소 저울
  O("market_scale", 172, 640, 46, { h: h.ri(0, 359), v: h.ri(0, 2) });
  P(256, 638, 62, { s: 2, p: 8, w: "none", e: 2, f: 1, h: h.pick([210, 200]), h2: 40 });
  O("market_veg", 335, 640, 26, { h: h.ri(85, 125), v: h.ri(0, 2) });
  P(85, 640, 56, { s: 0, p: 0, e: 1, f: 0, h: h.ri(0, 359) });
  O("market_tote", 336, 548, 26, { h: h.ri(0, 359), v: h.ri(0, 2) });

  // 오른쪽 앞
  O("market_sack", 590, 625, 24, { h: h.ri(0, 359), v: h.ri(0, 2) });
  O("market_basket", 830, 640, 24, { h: h.ri(0, 359), v: h.ri(0, 2) });
  O("market_stool", 940, 580, 24, { h: h.ri(0, 359), v: h.ri(0, 2) });
  O("market_veg", 672, 424, 24, { h: h.ri(85, 125), v: h.ri(0, 1) });

  // 사람들
  P(42, 318, 40, { s: 1, p: 5, w: "bag", e: 1, f: 0, v: 0, h: h.pick([210, 200, 190]) });                 // 가방 멘 노인
  P(200, 395, 38, { s: 0, p: 3, e: 2, f: 0, v: 0, h: 5, h2: 215 });                                    // 팔 벌린 아이
  P(290, 372, 52, { s: 0, p: 4, w: "bag", e: 1, f: 1, v: 0, h: 48, h2: 215 });                            // 장바구니 엄마
  P(385, 312, 40, { s: 1, p: 1, e: 1, f: 1, v: 0, h: h.ri(190, 230), h2: 40 });                         // 수레 미는 사람
  P(540, 272, 40, { s: 1, p: 14, w: "guitar", e: 1, f: 0, v: 0, h: h.ri(40, 55), h2: 215 });             // 기타 연주
  P(330, 528, 54, { s: 1, p: 4, e: 1, f: 0, v: 1, h: h.pick([215, 200]), h2: 40 });                         // 모자 손님
  P(528, 638, 44, { s: 5, p: 1, e: 1, f: 0, v: 0, h: h.pick([350, 355]), h2: 210 });                       // 후드 소녀
  P(648, 548, 58, { s: 1, p: 9, w: "cup", e: 2, f: 1, v: 0, h: h.pick([46, 50]), h2: 220 });                // 컵 든 아저씨
  P(750, 640, 58, { s: 1, p: 9, w: "cup", e: 3, f: 1, v: 0, h: h.pick([220, 230]), h2: 225 });            // 컵 마시는 남자
  P(650, 345, 42, { s: 3, p: 0, w: "phone", e: 1, f: 0, v: 0, h: h.ri(0, 359) });                         // 전화하는 사람
  P(478, 305, 38, { s: 0, p: 3, e: 2, f: 0, v: 2, h: h.ri(0, 359) });                                     // 옷걸이 앞 손님
  P(815, 612, 44, { s: 0, p: 1, e: 2, f: 0, v: 0, h: h.ri(0, 359) });                                     // 뛰어가는 아이

  // 미러
  if (mir) objs.forEach((o) => { o.x = Math.round((960 - o.x) * 10) / 10; if (!types[o.t] || !types[o.t].noflip) o.f = o.f ? 0 : 1; });

  const zone = (x0, y0, x1, y1) => (mir ? [960 - x1, y0, 960 - x0, y1] : [x0, y0, x1, y1]);
  const addable = [
    { t: "char", rmin: 28, rmax: 34, zone: zone(572, 362, 598, 384) },
    { t: "market_basket", rmin: 20, rmax: 24, zone: zone(412, 378, 450, 396) },
    { t: "market_bucket", rmin: 20, rmax: 26, zone: zone(702, 450, 734, 466) },
    { t: "market_melons", rmin: 18, rmax: 22, zone: zone(598, 384, 616, 396) },
    { t: "market_sack", rmin: 20, rmax: 24, zone: zone(868, 524, 890, 544) },
    { t: "market_crate", rmin: 20, rmax: 24, zone: zone(300, 440, 316, 452) },
    { t: "market_tote", rmin: 20, rmax: 24, zone: zone(902, 520, 918, 536) },
  ];
  return { bgp, objs, addable };
}
