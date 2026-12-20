// 템플릿 street: 시장 골목 (상점·전신주·자전거·고양이 + 사람 6명)
export const name = "street";
export const types = {
  street_pole: { vn: 1, cy: -2.5, rf: 1, diff: false, movable: false, removable: false },
  street_sign: { vn: 4, cy: -0.5, rf: 0.8, movable: false },
  street_lantern: { vn: 4, cy: -0.55, rf: 0.8 },
  street_bunting: { vn: 4, cy: -0.25, rf: 1.5, movable: false },
  street_laundry: { vn: 4, cy: -0.4, rf: 1.2, movable: false },
  street_bike: { vn: 4, cy: -0.8, rf: 1.3 },
  street_cat: { vn: 4, cy: -0.5, rf: 0.9 },
  street_pot: { vn: 4, cy: -0.6, rf: 0.9 },
  street_crate: { vn: 4, cy: -0.55, rf: 1.0 },
  street_puddle: { vn: 3, cy: -0.05, rf: 1.0, movable: false },
  street_awning: { vn: 4, cy: -0.3, rf: 1.0, movable: false, removable: false },
};

export function layout(r, h) {
  const mir = h.chance(0.5);
  const X = (x) => (mir ? 320 - x : x);
  const J = (a) => h.rr(-a, a);
  const H = h.ri(15, 50);
  const kinds = h.shuffle([0, 1, 2]);
  const bgp = { seed: h.ri(1, 99999), mir: mir ? 1 : 0, hue: H, kinds, sky: h.ri(-20, 20), wh: [H + h.ri(-12, 12), H + h.ri(15, 40), H - h.ri(8, 30)], fh: [h.ri(0, 359), h.ri(0, 359), h.ri(0, 359)] };
  const P = (x, y, rr, over) => h.char(X(x + J(5)), y + J(3), rr, over);
  const objs = [];
  const face = (xx, towardX) => ((mir ? 320 - xx : xx) < (mir ? 320 - towardX : towardX) ? 0 : 1);   // 대상 쪽을 본다(기본 오른쪽 보기)
  // 건물 쪽 소품
  objs.push(h.obj("street_pole", X(212), 234, 40, { f: 0 }));
  objs.push(h.obj("street_awning", X(264 + J(4)), 150, 50, { f: 0, v: h.ri(0, 3) }));
  objs.push(h.obj("street_sign", X(128 + J(4)), 176, 24, { v: h.ri(0, 3) }));
  objs.push(h.obj("street_bunting", X(150 + J(8)), 118, 40, { v: h.ri(0, 3), h: h.ri(0, 359) }));
  objs.push(h.obj("street_laundry", X(52 + J(6)), 66, 22, { f: 0, v: h.ri(0, 3) }));
  objs.push(h.obj("street_lantern", X(176 + J(6)), 108, 14, { v: h.ri(0, 3), h: h.pick([0, 8, 15, 28]) }));
  objs.push(h.obj("street_crate", X(72 + J(4)), 236, 20, { v: h.ri(0, 3), h: h.ri(0, 359) }));
  objs.push(h.obj("street_pot", X(240 + J(4)), 236, 15, { v: h.ri(0, 3), f: 0 }));
  // 상점 앞 흥정 장면
  const vx = 150 + J(6);
  objs.push(P(vx, 240, 30, { s: 2, p: h.pick([4, 4, 7]), e: 2, w: "none", f: 0, v: h.pick([0, 1, 3]) }));
  objs.push(P(vx + 38, 248, 32, { s: h.pick([3, 5, 0]), p: 5, e: 1, w: h.pick(["bag", "basket"]), f: 1 }));
  objs[objs.length - 2].f = mir ? 1 : 0; objs[objs.length - 1].f = mir ? 0 : 1;
  // 신문 보는 아저씨
  objs.push(P(98, 266, 36, { s: h.pick([1, 5, 0]), p: 0, w: "newspaper", e: 0, v: h.pick([0, 2, 2]) }));
  // 장바구니 든 아주머니
  objs.push(P(205, 286, 38, { s: h.pick([3, 5]), p: h.pick([5, 5, 1]), w: "bag", e: 1 }));
  // 손 흔드는 아이
  objs.push(P(132, 296, 25, { s: h.pick([0, 1, 5]), p: 3, e: 2, w: "none", v: 0 }));
  // 상자 나르는 행인
  objs.push(P(52, 292, 34, { s: h.pick([0, 1, 5]), p: h.pick([2, 1]), w: h.pick(["box", "basket"]), e: h.ri(0, 1) }));
  // 자전거, 고양이, 웅덩이
  objs.push(h.obj("street_bike", X(274 + J(4)), 276, 30, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 }));
  objs.push(h.obj("street_cat", X(176 + J(6)), 308, 12, { v: h.ri(0, 3), h: h.pick([25, 30, 40, 200, 20]) }));
  objs.push(h.obj("street_puddle", X(102 + J(4)), 306, 24, { v: h.ri(0, 2), h: h.pick([200, 205, 190, 210]) }));
  const A = (a) => (mir ? [320 - a[2], a[1], 320 - a[0], a[3]] : a);
  return {
    bgp, objs,
    addable: [
      { t: "street_lantern", rmin: 12, rmax: 16, zone: A([236, 72, 262, 84]), props: {} },
      { t: "street_cat", rmin: 10, rmax: 13, zone: A([222, 304, 246, 312]), props: {} },
      { t: "street_pot", rmin: 12, rmax: 15, zone: A([282, 236, 300, 244]), props: {} },
      { t: "street_crate", rmin: 14, rmax: 18, zone: A([8, 300, 24, 312]), props: {} },
    ],
  };
}
