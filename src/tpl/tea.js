// 템플릿 tea: 포장마차 (천막, 둥근 테이블, 조리대, 사람 6명)
export const name = "tea";
export const types = {
  tea_counter: { vn: 1, diff: false, movable: false, removable: false },
  tea_lantern: { vn: 4, cy: -0.6, rf: 0.8 },
  tea_menu: { vn: 4, cy: -0.5, rf: 0.8, movable: false },
  tea_table: { vn: 4, cy: -0.95, rf: 1.0 },
  tea_stool: { vn: 4, cy: -0.4, rf: 0.7 },
  tea_pot: { vn: 4, cy: -0.6, rf: 0.9 },
  tea_crate: { vn: 4, cy: -0.55, rf: 0.9 },
  tea_cooler: { vn: 4, cy: -0.9, rf: 1.0 },
  tea_bowls: { vn: 4, cy: -0.4, rf: 0.7 },
};

export function layout(r, h) {
  const mir = h.chance(0.5);
  const X = (x) => (mir ? 320 - x : x);
  const J = (a) => h.rr(-a, a);
  const T = h.pick([0, 5, 10, 18, 28, 200, 210, 140]);
  const bgp = { seed: h.ri(1, 99999), mir: mir ? 1 : 0, hue: h.ri(0, 30), tent: T, wall: h.ri(15, 45), cx0: h.ri(140, 170) };
  const P = (x, y, rr, over) => h.char(X(x + J(4)), y + J(3), rr, over);
  const toward = (a, b) => ((mir ? (a < b) : (a > b)) ? 1 : 0);   // 기본은 오른쪽을 본다(f=0). 보이는 방향으로 b 를 향하게
  const objs = [];
  const faceTo = (o, tx) => { o.f = (X(tx) < o.x) ? 1 : 0; return o; };
  // 천막 아래 매달린 등
  [70, 160, 250].forEach((x, i) => objs.push(h.obj("tea_lantern", X(x + J(10)), 78 + 14 + J(3) + (i === 1 ? 4 : 0), 13, { v: h.ri(0, 3), h: h.pick([2, 8, 15, 30, 40]), f: 0 })));
  objs.push(h.obj("tea_menu", X(98 + J(6)), 142, 26, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 }));
  objs.push(h.obj("tea_cooler", X(36 + J(3)), 184, 26, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 }));
  objs.push(h.obj("tea_counter", X(232), 180, 27, { f: 0 }));
  // 조리대 위 솥
  objs.push(h.obj("tea_pot", X(190 + J(6)), 142, 18, { v: h.ri(0, 3), h: h.ri(0, 359), z: 60 }));
  objs.push(h.obj("tea_pot", X(272 + J(4)), 142, 18, { v: h.ri(0, 3), h: h.ri(0, 359), z: 60 }));
  objs.push(h.obj("tea_bowls", X(228 + J(4)), 142, 14, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0, z: 60 }));
  // 요리사
  objs.push(faceTo(P(232, 172, 29, { s: 4, p: 8, w: h.pick(["ladle", "wok"]), e: h.ri(1, 2), v: 0 }), 200));
  // 테이블1 + 마주 앉은 두 사람
  const t1 = 84 + J(6);
  objs.push(h.obj("tea_table", X(t1), 262, 34, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 }));
  objs.push(faceTo(P(t1 - 44, 248, 32, { s: h.pick([0, 1, 5]), p: 6, w: "cup", e: 1 }), t1));
  objs.push(faceTo(P(t1 + 44, 248, 32, { s: h.pick([0, 3, 5]), p: 6, w: "bottle", e: 2 }), t1));
  // 테이블2 + 혼자 앉은 사람 + 빈 의자
  const t2 = 238 + J(6);
  objs.push(h.obj("tea_table", X(t2), 292, 34, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 }));
  objs.push(faceTo(P(t2 + 42, 280, 32, { s: h.pick([0, 1, 3]), p: 6, w: h.pick(["cup", "bottle", "none"]), e: h.ri(1, 2) }), t2));
  objs.push(h.obj("tea_stool", X(t2 - 44), 286, 26, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 }));
  // 서빙
  objs.push(P(192, 246, 33, { s: h.pick([2, 2, 3]), p: 2, w: "tray", e: 1 }));
  // 카운터 앞 주문 손님
  objs.push(faceTo(P(146, 204, 30, { s: h.pick([1, 5, 0]), p: 9, w: "cup", e: h.ri(1, 3), v: h.pick([0, 1, 2]) }), 190));
  // 병 상자
  objs.push(h.obj("tea_crate", X(24 + J(3)), 308, 20, { v: h.ri(0, 3), h: h.ri(0, 359) }));
  const A = (a) => (mir ? [320 - a[2], a[1], 320 - a[0], a[3]] : a);
  return {
    bgp, objs,
    addable: [
      { t: "tea_lantern", rmin: 11, rmax: 14, zone: A([116, 94, 140, 104]), props: {} },
      { t: "tea_crate", rmin: 15, rmax: 19, zone: A([282, 300, 304, 312]), props: {} },
      { t: "tea_stool", rmin: 20, rmax: 24, zone: A([150, 290, 180, 304]), props: {} },
      { t: "tea_bowls", rmin: 12, rmax: 15, zone: A([282, 166, 300, 174]), props: {} },
    ],
  };
}
