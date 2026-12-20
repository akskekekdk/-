// 템플릿 cafe: 아늑한 카페 실내 (카운터+바리스타, 케이크 진열장, 칠판 메뉴, 펜던트 조명, 창, 테이블 손님들 6명)
export const name = "cafe";
export const types = {
  cafe_counter: { vn: 1, cy: -0.5, rf: 1.2, diff: false },
  cafe_machine: { vn: 3, cy: -0.5, rf: 0.8 },
  cafe_cakes: { vn: 4, cy: -0.5, rf: 0.8 },
  cafe_jar: { vn: 3, cy: -0.6, rf: 0.7 },
  cafe_menu: { vn: 3, cy: -0.75, rf: 1.0, noflip: true },
  cafe_lamp: { vn: 3, cy: -0.3, rf: 0.8 },
  cafe_plant: { vn: 3, cy: 0.0, rf: 0.9 },
  cafe_window: { vn: 3, cy: -0.9, rf: 1.2 },
  cafe_table: { vn: 4, cy: -0.6, rf: 1.0 },
  cafe_stool: { vn: 3, cy: -0.6, rf: 0.65 },
  cafe_pot: { vn: 3, cy: -0.7, rf: 0.8 },
  cafe_clock: { vn: 3, cy: -1.0, rf: 0.9, noflip: true },
};
const NOFLIP = /menu|clock/;

export function layout(r, h) {
  const M = h.chance(0.5), j = (a) => h.rr(-a, a);
  const objs = [], add = (o, z) => { if (z) o.z = z; objs.push(o); return o; };
  const bgp = { seed: h.ri(1, 99999), wall: h.pick([28, 12, 350, 150, 190, 45, 85]) + h.ri(-5, 5), wood: h.pick([24, 30, 18, 36]), floor: h.pick([26, 20, 32, 14]), checker: h.chance(0.35) };
  // 벽
  add(h.obj("cafe_window", 70 + j(3), 150, 40, { v: h.ri(0, 2), f: 0 }));
  add(h.obj("cafe_menu", 150 + j(4), 124 + j(2), 30, { v: h.ri(0, 2), hang: 0 }));
  add(h.obj("cafe_clock", 248 + j(6), 82 + j(2), 13, { v: h.ri(0, 2) }));
  // 천장
  add(h.obj("cafe_lamp", 112 + j(6), 64 + j(3), 17, { v: h.ri(0, 2), hang: 46, f: 0 }));
  add(h.obj("cafe_lamp", 206 + j(6), 66 + j(3), 17, { v: h.ri(0, 2), hang: 46, f: 0 }));
  add(h.obj("cafe_plant", 15 + j(2), 62 + j(3), 18, { v: h.ri(0, 2), hang: 40, f: 0 }));
  add(h.obj("cafe_plant", 300 + j(3), 78 + j(4), 22, { v: h.ri(0, 2), hang: 50, f: 0 }));
  // 카운터 + 바리스타
  const cx = 228 + j(3), CY = 238;
  add(h.obj("cafe_counter", cx, CY, 80, { f: 0, k: h.ri(0, 99) }));
  const ctop = CY - 0.82 * 80 - 7;   // 카운터 위 높이
  const bp = h.pick([8, 8, 8]);
  add(h.char(cx + 6 + j(6), CY - 16, 47, { f: 0, s: 2, p: bp, w: "cup", e: 1, v: h.pick([0, 1, 2]) }));
  add(h.obj("cafe_machine", cx - 28 + j(3), ctop, 30, { v: h.ri(0, 2), h: h.ri(0, 359), f: 0 }), 20);
  add(h.obj("cafe_cakes", cx + 52 + j(2), ctop, 28, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 }), 20);
  add(h.obj("cafe_jar", cx + 8 + j(4), ctop, 15, { v: h.ri(0, 2), h: h.ri(0, 359), f: 0 }), 20);
  // 뒤쪽 작은 테이블(노트북)과 화분
  add(h.obj("cafe_table", 110 + j(4), 236, 24, { v: h.pick([0, 3]), f: 0 }));
  add(h.obj("cafe_pot", 14 + j(2), 240, 34, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  // 앞: 수다 떠는 테이블 (앉은 두 사람이 서로 마주 봄)
  const tx = 82 + j(3), tr = 36;
  add(h.obj("cafe_table", tx, 300, tr, { v: h.pick([1, 2]), f: 0 }), 10);
  add(h.char(tx - 1.3 * tr + 4, 302, tr, { f: 0, s: h.pick([3, 0, 5]), p: 6, w: "cup", e: 2, v: h.pick([0, 3]) }), 2);
  add(h.char(tx + 1.3 * tr - 4, 304, tr, { f: 1, s: h.pick([0, 1, 5]), p: 6, w: "none", e: 2, v: h.pick([0, 1, 2]) }), 2);
  // 주문하는 손님 (케이크를 가리킴)
  add(h.char(176 + j(4), 290, 43, { f: 0, s: h.pick([1, 5, 0]), p: 4, w: "none", e: 1, v: h.pick([0, 1, 2]) }));
  // 카운터 앞 빈 스툴
  add(h.obj("cafe_stool", 150 + j(2), 262, 26, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  // 쟁반 든 웨이트리스, 컵 든 아이
  add(h.char(272 + j(4), 314, 46, { f: 1, s: h.pick([2, 3]), p: 2, w: "tray", e: 1, v: h.pick([0, 3]) }));
  add(h.char(222 + j(4), 318, 29, { f: 0, s: 0, p: 9, w: "cup", e: 1, v: 0 }));

  if (M) objs.forEach((o) => { o.x = Math.round((320 - o.x) * 10) / 10; if (!NOFLIP.test(o.t)) o.f = o.f ? 0 : 1; });
  const zn = (a) => (M ? [320 - a[2], a[1], 320 - a[0], a[3]] : a);
  const addable = [
    { t: "cafe_stool", rmin: 24, rmax: 27, zone: zn([128, 268, 134, 274]) },
    { t: "cafe_pot", rmin: 30, rmax: 34, zone: zn([300, 246, 306, 250]) },
    { t: "cafe_jar", rmin: 14, rmax: 16, zone: zn([158, 170, 166, 172]) },
    { t: "cafe_lamp", rmin: 16, rmax: 18, zone: zn([158, 66, 164, 68]), props: { hang: 46, f: 0 } },
    { t: "char", rmin: 26, rmax: 29, zone: zn([62, 240, 68, 244]), props: { s: 0, p: 0, e: 2 } },
  ];
  return { bgp, objs, addable };
}
