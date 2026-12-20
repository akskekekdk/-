// 템플릿 subway: 지하철 승강장 (타일 벽, 열차, 노란 안전선, 자판기, 벤치, 전광판, 출퇴근 사람들 6명)
export const name = "subway";
export const types = {
  subway_bench: { vn: 3, cy: -0.8, rf: 1.5 },
  subway_vending: { vn: 3, cy: -1.0, rf: 1.1, noflip: true },
  subway_board: { vn: 3, cy: -0.45, rf: 1.2, noflip: true },
  subway_sign: { vn: 4, cy: -0.55, rf: 0.8, noflip: true },
  subway_map: { vn: 3, cy: -0.65, rf: 1.3, noflip: true },
  subway_poster: { vn: 3, cy: -0.85, rf: 0.9, noflip: true },
  subway_trash: { vn: 3, cy: -0.6, rf: 0.65 },
  subway_cone: { vn: 3, cy: -0.65, rf: 0.7 },
  subway_case: { vn: 3, cy: -0.35, rf: 1.1 },
  subway_guitar: { vn: 3, cy: -1.0, rf: 0.9, movable: false },
  subway_suitcase: { vn: 3, cy: -0.55, rf: 0.8 },
};

export function layout(r, h) {
  const M = h.chance(0.5), j = (a) => h.rr(-a, a);
  const objs = [], add = (o, z) => { if (z) o.z = z; objs.push(o); return o; };
  const doorSets = [[58, 170, 282], [40, 160, 280], [70, 190, 300], [100, 240]];
  const bgp = {
    seed: h.ri(1, 99999), tile: h.pick([180, 45, 30, 200, 100, 340, 20]), line: h.pick([210, 0, 130, 280, 30, 170]),
    train: h.pick([210, 30, 150, 0, 260, 190]), stripe: h.pick([5, 210, 130, 40, 290]), floor: h.pick([30, 40, 200, 20, 100]),
    doors: h.pick(doorSets).map((d) => d + Math.round(j(6))),
  };
  // 천장에 매달린 것
  add(h.obj("subway_board", 176 + j(10), 64 + j(2), 29, { v: h.ri(0, 2), hang: 40, f: 0 }));
  add(h.obj("subway_sign", 34 + j(4), 62 + j(2), 18, { v: h.ri(0, 3), hang: 36, f: 0 }));
  add(h.obj("subway_sign", 298 + j(4), 62 + j(2), 18, { v: h.ri(0, 3), hang: 36, f: 0 }));
  // 맞은편 벽
  add(h.obj("subway_map", 92 + j(6), 94 + j(1), 24, { v: h.ri(0, 2), f: 0 }));
  add(h.obj("subway_poster", 238 + j(8), 95, 23, { v: h.ri(0, 2), f: 0 }));
  // 뒷줄: 자판기, 벤치+앉은 사람, 쓰레기통
  add(h.obj("subway_vending", 28 + j(3), 238, 42, { v: h.ri(0, 2), f: 0 }));
  add(h.obj("subway_bench", 118 + j(5), 252, 33, { v: h.ri(0, 2), f: 0 }));
  add(h.char(118 + j(2), 253, 33, { f: 0, s: h.pick([0, 1, 5, 3]), p: 6, w: h.pick(["bread", "cup"]), e: 1, v: h.pick([0, 1, 2]) }), 2);
  add(h.obj("subway_trash", 152 + j(2), 246, 22, { v: h.ri(0, 2) }));
  add(h.obj("subway_cone", 136 + j(2), 296, 19, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  // 중간줄: 휴대폰 보는 남자, 버스커
  add(h.char(214 + j(3), 272, 38, { f: 0, s: h.pick([1, 0]), p: 9, w: "phone", e: h.pick([0, 1]), v: h.pick([0, 2]), l: h.ri(44, 52) }));
  const bx = 274 + j(3);
  const bu = add(h.char(bx, 264, 37, { f: 0, s: h.pick([5, 1, 0]), p: 0, w: "none", e: 1, v: h.pick([0, 1]) }));
  add(h.obj("subway_guitar", bx, 265, 37, { f: 0, v: h.ri(0, 2), h: h.ri(0, 359) }), 4);
  add(h.obj("subway_case", 298 + j(2), 290, 17, { v: h.ri(0, 2), h: h.ri(0, 359), f: 0 }));
  // 앞줄: 학생, 가방 든 여자, 달리는 사람
  add(h.char(66 + j(3), 314, 42, { f: 0, s: h.pick([0, 1]), p: 3, w: "none", e: 2, v: h.pick([0, 2, 1]), l: h.ri(46, 56) }));
  add(h.obj("subway_suitcase", 108 + j(3), 298, 25, { v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.char(174 + j(3), 316, 42, { f: 0, s: h.pick([3, 5]), p: 5, w: "bag", e: 1, v: h.pick([0, 3, 2]) }));
  add(h.char(238 + j(3), 320, 42, { f: 1, s: h.pick([0, 1]), p: 1, w: "none", e: 3, v: h.pick([0, 1]) }));
  void bu;

  if (M) objs.forEach((o) => { o.x = Math.round((320 - o.x) * 10) / 10; if (!o.t.match(/board|sign|map|poster|vending/)) o.f = o.f ? 0 : 1; });
  const zn = (a) => (M ? [320 - a[2], a[1], 320 - a[0], a[3]] : a);
  const addable = [
    { t: "subway_sign", rmin: 17, rmax: 19, zone: zn([110, 56, 116, 60]), props: { hang: 30, f: 0 } },
    { t: "subway_trash", rmin: 20, rmax: 23, zone: zn([236, 254, 242, 258]) },
    { t: "subway_poster", rmin: 19, rmax: 21, zone: zn([302, 99, 306, 100]) },
    { t: "char", rmin: 25, rmax: 28, zone: zn([22, 306, 28, 312]), props: { s: 0, p: 0, e: 2 } },
  ];
  return { bgp, objs, addable };
}
