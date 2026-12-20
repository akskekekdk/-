// 템플릿 barber: 옛날 이발소 (이발 의자, 거울, 대기 의자, 계산대, 구두닦이, 사람 6명)
export const name = "barber";
export const types = {
  barber_pole: { vn: 4, cy: -1.2, rf: 1.25 },
  barber_mirror: { vn: 3, cy: -1.05, rf: 1.5 },
  barber_chair: { vn: 4, cy: -0.9, rf: 1.1 },
  barber_bench: { vn: 3, cy: -0.8, rf: 1.2 },
  barber_booster: { vn: 3, cy: -0.6, rf: 0.8 },
  barber_stand: { vn: 3, cy: -0.5, rf: 1.0 },
  barber_desk: { vn: 1, cy: -0.5, rf: 1.3, diff: false },
  barber_shelf: { vn: 4, cy: -0.6, rf: 1.0 },
  barber_clock: { vn: 3, cy: -1.0, rf: 0.7 },
  barber_board: { vn: 3, cy: -0.8, rf: 0.85, noflip: true },
  barber_frame: { vn: 4, cy: -0.6, rf: 0.9 },
  barber_towel: { vn: 3, cy: -0.5, rf: 0.9 },
  barber_trolley: { vn: 2, cy: -0.7, rf: 0.8 },
  barber_lamp: { vn: 3, cy: -0.4, rf: 0.75 },
  barber_plant: { vn: 2, cy: -0.8, rf: 0.8 },
};

export function layout(r, h) {
  const M = h.chance(0.5);
  const j = (a) => h.rr(-a, a);
  const objs = [];
  const add = (o, z) => { if (z) o.z = z; objs.push(o); return o; };
  const lh = h.pick([5, 0, 20, 210, 130, 28]);   // 가죽 색
  const bgp = { seed: h.ri(1, 99999), wall: h.pick([18, 8, 30, 150, 200, 340]), panel: h.pick([28, 22, 150, 210]), tile: h.pick([0, 120, 210, 28]), rug: h.pick([0, 130, 210, 40]), stripe: h.pick([18, 22, 26]), rugx: 162 };
  // 벽 장식
  add(h.obj("barber_mirror", 160 + j(3), 180, 38, { f: 0, v: h.ri(0, 2), h: h.pick([28, 38, 20, 350]) }));
  add(h.obj("barber_shelf", 50 + j(4), 128, 27, { f: 0, v: h.ri(0, 3), h: h.ri(0, 359) }));
  add(h.obj("barber_frame", 24 + j(2), 78 + j(3), 24, { f: 0, v: h.ri(0, 3), h: h.ri(0, 359) }));
  add(h.obj("barber_clock", 254 + j(4), 74 + j(2), 18, { f: 0, v: h.ri(0, 2), h: h.pick([20, 200, 355, 150]) }));
  add(h.obj("barber_board", 282 + j(3), 142 + j(2), 36, { v: h.ri(0, 2), h: h.pick([8, 50, 200]) }));
  add(h.obj("barber_towel", 100 + j(3), 120 + j(2), 18, { f: 0, v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.obj("barber_lamp", 110 + j(6), 52, 18, { v: h.ri(0, 2), h: h.pick([28, 150, 8]), hang: 38 }));
  add(h.obj("barber_lamp", 206 + j(5), 56, 18, { v: h.ri(0, 2), h: h.pick([28, 150, 8]), hang: 42 }));
  // 이발 의자 + 이발사 + 손님
  const cx = 160 + j(3);
  add(h.obj("barber_chair", cx, 262, 40, { f: 0, v: h.ri(0, 3), h: lh }));
  add(h.char(cx - 6, 262, 35, { f: 0, s: h.pick([0, 1, 5]), p: 6, w: "none", e: h.pick([0, 1]), v: h.pick([0, 0, 2]) }), 4);       // 머리 깎는 손님
  add(h.char(cx - 54 + j(2), 268, 40, { f: 0, s: h.pick([2, 2, 1]), p: 8, w: "none", e: 1, v: h.pick([0, 2]) }), 5);              // 이발사
  add(h.obj("barber_trolley", 140 + j(3), 304, 24, { f: 0, v: h.ri(0, 1), h: h.ri(0, 359) }));
  // 대기석 + 신문 보는 손님 + 구두닦이
  add(h.obj("barber_bench", 56 + j(3), 238, 32, { f: 0, v: h.ri(0, 2), h: h.pick([5, 130, 210, 28]) }));
  add(h.char(40 + j(2), 238, 34, { f: 0, s: h.pick([0, 1, 5]), p: 6, w: "newspaper", e: 0, v: h.pick([0, 2, 1]) }), 3);
  add(h.char(74 + j(2), 238, 32, { f: 0, s: h.pick([3, 5, 0]), p: 6, w: h.pick(["none", "phone"]), e: h.pick([1, 0]), v: h.pick([0, 3]) }), 3);
  add(h.obj("barber_stand", 66 + j(3), 298, 26, { f: 0, v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.char(80 + j(2), 298, 23, { f: 1, s: h.pick([0, 2]), p: 6, w: "none", e: 2, v: h.pick([1, 0]) }), 3);                    // 구두닦이 소년
  // 계산대 + 계산하는 손님
  add(h.obj("barber_desk", 256 + j(2), 240, 34, { f: 0, h: h.ri(0, 359) }));
  add(h.char(218 + j(2), 246, 38, { f: 0, s: h.pick([1, 5, 0]), p: 9, w: "none", e: 1, v: h.pick([0, 1, 2]) }));
  // 앞쪽: 간판 기둥, 어린이 보조 의자, 화분
  add(h.obj("barber_pole", 300 + j(2), 310, 34, { f: 0, v: h.ri(0, 3), h: h.pick([130, 210, 28]) }));
  add(h.obj("barber_booster", 204 + j(3), 304, 24, { f: 0, v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.char(200 + j(3), 292, 24, { f: 0, s: 0, p: 6, w: "none", e: 2, v: h.pick([0, 1]) }), 22);                                 // 보조 의자에 앉은 아이
  add(h.obj("barber_plant", 20 + j(2), 302, 28, { v: h.ri(0, 1), h: h.ri(0, 359) }));

  if (M) objs.forEach((o) => { o.x = Math.round((320 - o.x) * 10) / 10; if (o.t !== "barber_board") o.f = o.f ? 0 : 1; });
  const zn = (a) => (M ? [320 - a[2], a[1], 320 - a[0], a[3]] : a);
  const addable = [
    { t: "barber_plant", rmin: 24, rmax: 28, zone: zn([252, 276, 268, 284]) },
    { t: "barber_frame", rmin: 20, rmax: 24, zone: zn([96, 84, 112, 92]) },
    { t: "barber_towel", rmin: 16, rmax: 18, zone: zn([194, 120, 206, 128]) },
    { t: "barber_trolley", rmin: 22, rmax: 26, zone: zn([240, 298, 252, 306]) },
    { t: "barber_clock", rmin: 16, rmax: 18, zone: zn([154, 40, 166, 46]) },
  ];
  return { bgp, objs, addable };
}
