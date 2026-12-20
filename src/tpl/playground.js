// 템플릿 playground: 동네 어린이 놀이터 (미끄럼틀, 그네, 시소, 모래놀이터, 돗자리, 벤치의 부모, 풍선 장수)
export const name = "playground";
export const types = {
  pg_tree: { vn: 1, cy: -2.2, rf: 1.3, diff: false },
  pg_slide: { vn: 3, cy: -0.7, rf: 1.15 },
  pg_swing: { vn: 3, cy: -0.8, rf: 1.15 },
  pg_seesaw: { vn: 3, cy: -0.5, rf: 1.0 },
  pg_sandbox: { vn: 3, cy: -0.45, rf: 1.0 },
  pg_blanket: { vn: 3, cy: -0.4, rf: 1.0 },
  pg_bench: { vn: 3, cy: -0.6, rf: 1.0 },
  pg_stroller: { vn: 3, cy: -0.7, rf: 0.8 },
  pg_balloons: { vn: 3, cy: -2.3, rf: 0.9 },
  pg_ball: { vn: 3, cy: -1.0, rf: 1.1 },
  pg_climber: { vn: 3, cy: -0.7, rf: 1.1 },
  pg_spring: { vn: 3, cy: -0.9, rf: 0.8 },
  pg_sign: { vn: 4, cy: -1.0, rf: 0.55, noflip: true },
  pg_bin: { vn: 3, cy: -0.5, rf: 0.55 },
  pg_trike: { vn: 2, cy: -0.6, rf: 0.8 },
};

export function layout(r, h) {
  const M = h.chance(0.5), j = (a) => h.rr(-a, a);
  const objs = [], add = (o, z) => { if (z) o.z = z; objs.push(o); return o; };
  const bgp = { seed: h.ri(1, 99999), sky: h.pick([200, 208, 214, 196]) + h.ri(-4, 4), gh: h.pick([84, 96, 104, 70]) + h.ri(-3, 3), sand: h.pick([36, 30, 42, 26]), brick: h.pick([14, 8, 24, 200, 40]), fence: h.pick([38, 100, 190, 8]), fsat: h.pick([40, 28, 36]), sx: h.ri(40, 280), gate: 150 + h.ri(-12, 12), m: M ? 1 : 0 };
  const leaf = () => h.pick([96, 104, 112, 88, 118, 72]);
  const frame = () => h.pick([4, 210, 150, 30, 270]);

  // 구조: 나무
  add(h.obj("pg_tree", 18 + j(4), 150, 42 + j(3), { f: 0, h: leaf(), l: h.ri(46, 54) }));
  add(h.obj("pg_tree", 304 + j(4), 138, 40 + j(3), { f: 0, h: leaf(), l: h.ri(46, 54) }));
  // 그네 (왼쪽 뒤)
  add(h.obj("pg_swing", 76 + j(6), 176 + j(2), 50, { f: 0, v: h.ri(0, 2), h: frame(), h2: h.ri(0, 359) }));
  // 미끄럼틀 (오른쪽)
  add(h.obj("pg_slide", 240 + j(5), 184 + j(2), 44, { f: 0, v: h.ri(0, 2), h: h.pick([48, 200, 8, 130]), h2: frame() }));
  // 벤치 + 부모 둘 + 유모차
  const bx = 156 + j(6), by = 164 + j(2);
  add(h.obj("pg_bench", bx, by, 34, { f: 0, v: h.ri(0, 2), h: h.pick([150, 12, 30, 200, 90]) }));
  add(h.char(bx - 19 + j(1), by + 1, 33, { f: 0, s: h.pick([3, 5, 0]), p: 6, w: h.pick(["cup", "none"]), e: 1, v: h.pick([0, 1, 3]) }), 3);
  add(h.char(bx + 20 + j(1), by + 1, 34, { f: 1, s: h.pick([1, 0, 5]), p: 6, w: h.pick(["phone", "newspaper", "cup"]), e: h.pick([0, 1, 2]), v: h.pick([0, 1, 2]) }), 3);
  add(h.obj("pg_stroller", bx + 58 + j(3), by + 10, 22, { f: 0, v: h.ri(0, 2), h: h.pick([200, 340, 40, 150, 270]), h2: h.ri(0, 359) }));
  // 정글짐 / 시소 / 스프링 / 표지판 / 쓰레기통
  add(h.obj("pg_climber", 280 + j(4), 262 + j(2), 30, { f: 0, v: h.ri(0, 2), h: frame() }));
  add(h.obj("pg_seesaw", 160 + j(6), 232 + j(2), 36, { f: h.chance(0.5) ? 1 : 0, v: h.ri(0, 2), h: h.ri(0, 359) }));
  add(h.obj("pg_spring", 16 + j(2), 214, 26, { f: h.chance(0.5) ? 1 : 0, v: h.ri(0, 2), h: h.ri(0, 359), h2: h.ri(0, 359) }));
  add(h.obj("pg_sign", 26 + j(2), 300, 26, { v: h.ri(0, 3), h: h.pick([8, 150, 200, 30]) }));
  add(h.obj("pg_bin", 112 + j(3), 192, 22, { f: 0, v: h.ri(0, 2), h: h.pick([150, 20, 90, 210]) }));
  // 모래놀이터 + 앉은 아이
  const sx = 62 + j(4), sy = 268 + j(2);
  add(h.obj("pg_sandbox", sx, sy, 40, { f: 0, v: h.ri(0, 2), h: h.pick([40, 34, 46]), h2: h.ri(0, 359) }));
  add(h.char(sx + 20 + j(3), sy - 7, 24, { f: h.chance(0.5) ? 1 : 0, s: 0, p: 6, w: "none", e: 1, v: h.pick([0, 1]) }), 4);
  // 돗자리 (오른쪽 앞 잔디)
  add(h.obj("pg_blanket", 258 + j(4), 312 + j(2), 36, { f: 0, v: h.ri(0, 2), h: h.pick([0, 210, 40, 150, 320]), h2: h.ri(0, 359) }));
  // 풍선 장수 (오른쪽 중간)
  const gx = 298 + j(3), gy = 204 + j(2);
  add(h.char(gx, gy, 38, { f: 1, s: h.pick([1, 5, 2]), p: 7, w: "none", e: 2, v: h.pick([1, 2]) }));
  add(h.obj("pg_balloons", gx - 14, gy - 82, 14, { f: 0, v: h.ri(0, 2), h: h.ri(0, 359) }), 200);
  // 뛰는 아이 + 공
  add(h.char(200 + j(8), 284 + j(2), 30, { f: h.chance(0.5) ? 1 : 0, s: 0, p: 1, w: "none", e: 2, v: h.pick([0, 1]) }));
  add(h.obj("pg_ball", 224 + j(6), 296, 9, { f: 0, v: h.ri(0, 2), h: h.ri(0, 359) }));
  // 손 흔드는 아이
  add(h.char(116 + j(5), 306, 31, { f: h.chance(0.5) ? 1 : 0, s: h.pick([3, 0]), p: 3, w: "none", e: 2, v: h.pick([0, 3]) }));
  add(h.obj("pg_trike", 146 + j(3), 272, 20, { f: h.chance(0.5) ? 1 : 0, v: h.ri(0, 1), h: h.ri(0, 359), h2: h.ri(0, 359) }));

  if (M) objs.forEach((o) => { o.x = Math.round((320 - o.x) * 10) / 10; if (o.t !== "pg_sign") o.f = o.f ? 0 : 1; });
  const zn = (a) => (M ? [320 - a[2], a[1], 320 - a[0], a[3]] : a);
  const addable = [
    { t: "pg_ball", rmin: 9, rmax: 10, zone: zn([166, 308, 174, 312]) },
    { t: "pg_bin", rmin: 19, rmax: 22, zone: zn([14, 306, 22, 312]) },
    { t: "pg_sign", rmin: 20, rmax: 23, zone: zn([14, 240, 22, 245]) },
    { t: "pg_trike", rmin: 17, rmax: 19, zone: zn([238, 224, 246, 229]) },
  ];
  return { bgp, objs, addable };
}
