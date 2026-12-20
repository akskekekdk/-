// 템플릿 wok: 웍 요리 포장마차. bgp.mir 이면 좌우 대칭 배치.
export const name = "wok";
export const types = {
  wok_counter: { vn: 1, cy: -0.5, rf: 3, diff: false, movable: false, removable: false, noflip: true },
  wok_flame: { vn: 3, cy: -0.8, rf: 0.9 },
  wok_steam: { vn: 3, cy: -1.8, rf: 1.4 },
  wok_food: { vn: 3, cy: 1.3, rf: 1.5, noflip: true, movable: false },
  wok_bottle: { vn: 4, cy: -0.9, rf: 0.7 },
  wok_bowl: { vn: 3, cy: -0.5, rf: 0.9 },
  wok_lantern: { vn: 3, cy: 1.2, rf: 0.9 },
  wok_stool: { vn: 2, cy: -0.4, rf: 0.8 },
  wok_pot: { vn: 3, cy: -0.6, rf: 1.0 },
  wok_dish: { vn: 3, cy: -0.2, rf: 0.9 },
};
export function layout(r, h) {
  const mir = h.chance(0.5), X = (x) => (mir ? 320 - x : x);
  const hue = h.pick([36, 30, 44, 24, 48]) + h.ri(-3, 3);
  const bgp = { hue, awn: h.pick([350, 8, 150, 200, 280]), wood: h.pick([28, 22, 100, 190]), seed: h.ri(1, 99999), mir };
  const o = (t, x, y, rr, over = {}) => h.obj(t, X(x), y, rr, { f: 0, ...over });
  const c = (x, y, rr, over = {}) => { const p = h.char(X(x), y, rr, over); p.f = over.f ?? (h.chance(0.5) ? 1 : 0); return p; };
  const objs = [];
  const cx = h.rr(218, 230);
  objs.push(o("wok_counter", 215, 252, 40));
  objs.push(c(cx, 232, h.rr(46, 49), { s: 4, p: 8, w: "wok", e: h.pick([1, 2]), v: 0 }));
  objs.push(o("wok_flame", cx, 190, 19, { z: 60, h: 28, v: h.ri(0, 2) }));
  objs.push(o("wok_steam", cx + 2, 176, 20, { z: 80, h: h.ri(0, 359), v: h.ri(0, 2) }));
  objs.push(c(h.rr(148, 160), 232, h.rr(40, 43), { s: h.pick([2, 0]), p: h.pick([5, 2]), w: h.pick(["tray", "box"]), e: 1, v: h.pick([0, 1, 3]) }));
  // 앞쪽 손님들
  objs.push(c(h.rr(52, 62), 292, 40, { s: 1, p: 9, w: h.pick(["cup", "none"]), e: 1 }));
  objs.push(c(112, 304, 24, { s: 0, p: 4, w: "none", e: 3, v: 0 }));
  objs.push(o("wok_stool", 200, 312, 22, { h: h.ri(0, 359), v: h.ri(0, 1) }));
  objs.push(c(200, 302, 34, { s: h.pick([5, 3]), p: 6, w: "cup", e: 1, z: 6 }));
  objs.push(o("wok_stool", 272, 312, 22, { h: h.ri(0, 359), v: h.ri(0, 1) }));
  objs.push(c(272, 302, 34, { s: h.pick([0, 5]), p: 6, w: "bread", e: h.pick([1, 2]), z: 6 }));
  // 간판·등
  objs.push(o("wok_food", 262, 38, 26, { h: h.pick([46, 20, 200, 120]), v: h.ri(0, 2) }));
  objs.push(o("wok_lantern", 150, 34, 18, { h: h.pick([5, 15, 40, 350]), v: h.ri(0, 2) }));
  objs.push(o("wok_lantern", 188, 34, 18, { h: h.pick([5, 15, 40, 350]), v: h.ri(0, 2) }));
  // 선반 병
  const bx = h.shuffle([30, 58, 84, 110]);
  [bx[0], bx[1], bx[2]].forEach((x) => objs.push(o("wok_bottle", x, 100, 18, { h: h.ri(0, 359), v: h.ri(0, 3) })));
  // 카운터 위
  objs.push(o("wok_pot", 128, 190, 16, { z: 70, h: h.ri(0, 359), v: h.ri(0, 2) }));
  objs.push(o("wok_bowl", 300, 190, 15, { z: 70, h: h.ri(0, 359), v: h.ri(0, 2) }));
  objs.push(o("wok_dish", 248, 192, 15, { z: 70, h: h.ri(0, 359), v: h.ri(0, 2) }));
  const addable = [
    { t: "wok_bottle", rmin: 16, rmax: 18, zone: [X(bx[3]) - 2, 99, X(bx[3]) + 2, 101] },
    { t: "wok_lantern", rmin: 16, rmax: 19, zone: [X(124) - 3, 32, X(124) + 3, 36] },
    { t: "wok_dish", rmin: 13, rmax: 15, zone: [X(180), 191, X(184), 193], props: { z: 70 } },
  ];
  return { bgp, objs, addable };
}
