// 템플릿 fish: 생선가게. 칸 좌표 0~320. bgp.mir 이면 좌우 대칭 배치.
export const name = "fish";
export const types = {
  fish_counter: { vn: 1, cy: -0.5, rf: 3, diff: false, movable: false, removable: false, noflip: true },
  fish_sale: { vn: 3, cy: 1.4, rf: 1.1, noflip: true, movable: false },
  fish_sign: { vn: 3, cy: 1.0, rf: 1.4, noflip: true, movable: false },
  fish_hang: { vn: 4, cy: 1.7, rf: 1.1 },
  fish_crate: { vn: 4, cy: -0.75, rf: 1.3 },
  fish_bucket: { vn: 3, cy: -0.6, rf: 0.9 },
  fish_scale: { vn: 2, cy: -0.6, rf: 0.9 },
  fish_cat: { vn: 3, cy: -0.7, rf: 0.8 },
  fish_poster: { vn: 3, cy: -0.95, rf: 1.1, noflip: true, movable: false },
};
export function layout(r, h) {
  const mir = h.chance(0.5), X = (x) => (mir ? 320 - x : x);
  const hue = h.pick([22, 28, 34, 18, 40, 12]) + h.ri(-4, 4);
  const bgp = { hue, awn: h.pick([8, 150, 200, 28, 350, 100]), tile: h.pick([178, 195, 150, 205]), seed: h.ri(1, 99999), mir };
  const o = (t, x, y, rr, over = {}) => h.obj(t, X(x), y, rr, { f: 0, ...over });
  const c = (x, y, rr, over = {}) => { const p = h.char(X(x), y, rr, over); p.f = (over.f ?? (h.chance(0.5) ? 1 : 0)); return p; };
  const objs = [];
  objs.push(o("fish_counter", 160, 252, 50, { h: 24 }));
  // 카운터 안쪽: 생선 든 주인 + 조수
  objs.push(c(h.rr(148, 168), 232, h.rr(46, 49), { s: 2, p: 7, w: "fish", e: h.pick([1, 2]), v: h.pick([0, 0, 1]) }));
  objs.push(c(h.rr(40, 56), 232, h.rr(42, 45), { s: h.pick([0, 5]), p: h.pick([2, 3]), w: "box", e: 1, v: h.pick([1, 2, 3]) }));
  // 앞쪽 사람들
  objs.push(c(22, 306, 33, { s: 3, p: 5, w: "basket", e: 1 }));
  objs.push(c(152, 300, 22, { s: 0, p: h.pick([3, 4]), w: "none", e: h.pick([2, 3]), v: h.pick([0, 1]) }));
  objs.push(c(h.rr(286, 292), 312, 38, h.chance(0.5) ? { s: 1, p: 9, w: "cup", e: 1 } : { s: 5, p: 4, w: "none", e: 2 }));
  // 간판
  objs.push(o("fish_sale", 56, 38, 30, { h: h.pick([8, 350, 28, 200]), v: h.ri(0, 2) }));
  objs.push(o("fish_sign", 128, 36, 26, { h: h.pick([40, 190, 20, 100]), v: h.ri(0, 2) }));
  // 걸린 생선 (봉 슬롯 3개 중 2개 사용)
  const slots = h.shuffle([200, 228, 256]);
  objs.push(o("fish_hang", slots[0], 62, 25, { v: h.ri(0, 3) }));
  objs.push(o("fish_hang", slots[1], 62, 25, { v: h.ri(0, 3) }));
  // 상자
  objs.push(o("fish_crate", 88, 308, 40, { h: h.ri(0, 359), v: h.ri(0, 3) }));
  objs.push(o("fish_crate", 214, 310, 40, { h: h.ri(0, 359), v: h.ri(0, 3) }));
  // 카운터 위
  objs.push(o("fish_scale", 100, 199, 20, { z: 60, h: h.ri(0, 359), v: h.ri(0, 1) }));
  objs.push(o("fish_cat", 205, 199, 18, { z: 60, h: h.ri(0, 359), v: h.ri(0, 2) }));
  objs.push(o("fish_bucket", 268, 199, 18, { z: 60, h: h.ri(0, 359), v: h.ri(0, 2) }));
  objs.push(o("fish_poster", 100, 140, 18, { h: h.ri(0, 359), v: h.ri(0, 2), z: -10 }));
  const addable = [
    { t: "fish_hang", rmin: 22, rmax: 26, zone: [X(slots[2]) - 2, 61, X(slots[2]) + 2, 63] },
    { t: "fish_bucket", rmin: 15, rmax: 18, zone: [X(233), 198, X(240), 200], props: { z: 60 } },
    { t: "fish_poster", rmin: 15, rmax: 18, zone: [X(276), 140, X(292), 144] },
  ];
  return { bgp, objs, addable };
}
