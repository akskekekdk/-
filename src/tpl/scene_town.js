// 큰 장면 "town": 동네 번화가 거리 (960x640). 좌표는 장면 전체 좌표.
export const name = "town";
export const big = true;
export const types = {
  town_awning: { vn: 4, cy: -0.4, rf: 1.25, movable: false },
  town_sign: { vn: 8, cy: -0.3, rf: 1.25, movable: false, noflip: true },
  town_hang: { vn: 5, cy: -1.0, rf: 1.1, movable: false },
  town_lamp: { vn: 4, cy: -2.5, rf: 1.5, movable: false },
  town_pole: { vn: 1, cy: -3, rf: 1, diff: false, movable: false, removable: false },
  town_tree: { vn: 4, cy: -2.6, rf: 1.9, movable: false },
  town_bus: { vn: 4, cy: -1.6, rf: 3.4, movable: false },
  town_busstop: { vn: 4, cy: -1.6, rf: 2.3, movable: false },
  town_bike: { vn: 4, cy: -1.0, rf: 1.6 },
  town_mailbox: { vn: 4, cy: -1.2, rf: 1.3 },
  town_traffic: { vn: 4, cy: -3.4, rf: 1.5, movable: false },
  town_pot: { vn: 4, cy: -1.0, rf: 1.3 },
  town_cafetable: { vn: 4, cy: -1.3, rf: 1.4 },
  town_parasol: { vn: 4, cy: -3.6, rf: 2.2, movable: false },
  town_moto: { vn: 4, cy: -1.4, rf: 2.2 },
  town_cat: { vn: 4, cy: -0.8, rf: 1.2 },
  town_dog: { vn: 4, cy: -1.0, rf: 1.6 },
  town_stroller: { vn: 4, cy: -1.1, rf: 1.6 },
  town_flowers: { vn: 4, cy: -1.2, rf: 1.8 },
  town_bin: { vn: 4, cy: -0.9, rf: 1.2 },
  town_hydrant: { vn: 4, cy: -0.9, rf: 1.3 },
  town_board: { vn: 6, cy: -1.1, rf: 1.3, noflip: true },
  town_crates: { vn: 4, cy: -1.0, rf: 1.5 },
  town_vend: { vn: 4, cy: -1.4, rf: 1.6 },
  town_balloons: { vn: 4, cy: -3, rf: 1.5 },
  town_pigeon: { vn: 4, cy: -0.7, rf: 2.2 },
  town_cloud: { vn: 4, cy: -0.4, rf: 2.0 },
  town_bunting: { vn: 4, cy: -0.9, rf: 2.8, movable: false },
  town_parcel: { vn: 4, cy: -0.8, rf: 1.5 },
  town_cone: { vn: 4, cy: -0.8, rf: 1.5 },
  town_bench: { vn: 4, cy: -1.0, rf: 1.8 },
};

export function layout(r, h) {
  const J = (a) => h.rr(-a, a);
  const roles = h.shuffle(["cafe", "flower", "bus", "delivery", "bakery", "general"]);
  const kindOf = { cafe: "cafe", flower: "flower", bus: "pharmacy", delivery: h.pick(["pizza", "books"]), bakery: "bakery", general: h.pick(["market", "books"]) };
  const wordOf = { cafe: 0, bakery: 1, flower: 2, pharmacy: 4, market: 5, books: 6, pizza: 7 };
  const bnd = [0]; for (let k = 1; k < 6; k++) bnd.push(160 * k + J(14)); bnd.push(960);
  const wallPal = h.shuffle([[12, 38, 62], [40, 45, 80], [160, 25, 76], [20, 55, 80], [40, 55, 68], [210, 22, 74], [95, 22, 70], [350, 40, 82], [15, 35, 50]]);
  const bs = [], seg = [];
  for (let i = 0; i < 6; i++) {
    const x = bnd[i], w = bnd[i + 1] - x, role = roles[i], kind = kindOf[role], fl = h.pick([1, 2, 2, 2]);
    const b = { x: Math.round(x), w: Math.round(w), top: 190 - 52 * fl - 4, c: wallPal[i], roof: h.ri(0, 2), kind, fl, dside: h.chance(0.5) ? 1 : 0, sh: h.chance(0.4) ? h.pick([140, 190, 10]) : 0, fb: h.chance(0.4) ? 1 : 0, fbh: h.ri(0, 359), win: h.ri(0, 2), brick: h.chance(0.4) ? 1 : 0, ac: h.chance(0.5) ? 1 : 0, seed: h.ri(1, 99999) };
    bs.push(b); seg.push({ role, c: x + w / 2, b });
  }
  const busSeg = seg.findIndex((s) => s.role === "bus");
  const cands = [0, 1, 2, 3, 4, 5].filter((i) => Math.abs(i - busSeg) >= 2);
  const cwSeg = h.pick(cands), cw = Math.round(Math.min(780, Math.max(10, seg[cwSeg].c - 80)));
  // 전신주
  const bsel = [h.pick([1, 2]), 3, h.pick([4, 5])];
  const poles = bsel.map((k) => Math.round(bnd[k] + J(4)));
  const far = []; for (let x = -20; x < 960; x += h.ri(50, 90)) far.push({ x, w: h.ri(50, 90), top: h.ri(60, 130), l: h.ri(72, 82) });
  const bgp = { seed: h.ri(1, 99999), b: bs, poles, cw, sag: h.ri(10, 16), far, tower: h.chance(0.7) ? h.ri(100, 860) : null };
  const objs = [];
  const O = (t, x, y, rr, over) => { const o = h.obj(t, x, y, rr, over); objs.push(o); return o; };
  const Pp = (x, y, rr, over) => { const o = h.char(x + J(2), y + J(2), rr, over); objs.push(o); return o; };
  const face = (o, tx) => { o.f = tx < o.x ? 1 : 0; return o; };

  // 상가 차양·간판
  seg.forEach((s) => {
    const b = s.b, wi = wordOf[b.kind];
    O("town_awning", b.x + b.w / 2, 252, (b.w - 12) / 3.4, { f: 0, v: h.ri(0, 3), h: h.pick([0, 15, 35, 100, 150, 200, 340]) });
    O("town_sign", b.x + b.w / 2, 215, 44, { f: 0, v: wi, h: h.ri(0, 359) });
    if (h.chance(0.65)) O("town_hang", b.x + (b.dside ? 20 : b.w - 16), 176, 21, { v: h.ri(0, 4), h: h.pick([40, 100, 200, 340]), f: 0 });
  });
  O("town_bunting", 480 + J(280), 220 + 0, 40, { f: 0, h: h.ri(0, 359), v: h.ri(0, 3) }).y = h.rr(150, 170);
  // 전신주·가로등
  poles.forEach((x) => O("town_pole", x, 398, 40, { f: 0 }));
  const lampXs = [];
  for (let k = 0; k < 3; k++) { const x = 60 + k * 330 + J(60); if (poles.every((p) => Math.abs(p - x) > 90)) lampXs.push(x); }
  lampXs.slice(0, 2).forEach((x) => O("town_lamp", x, 398, 28, { v: h.ri(0, 3), h: h.pick([150, 160, 210, 20]) }));
  // 전선 위 비둘기
  const wy = (x) => { let k = 0; while (k < poles.length - 2 && x > poles[k + 1]) k++; const t = (x - (poles[k] + 34)) / (poles[k + 1] - poles[k]); return 142 + 4 * bgp.sag * 0.5 * t * (1 - t); };
  for (let k = 0; k < 4; k++) { const x = h.rr(poles[0] + 70, poles[2] - 70); if (poles.every((p) => Math.abs(p - x) > 60) && objs.filter((o) => o.t === "town_pigeon").every((o) => Math.abs(o.x - x) > 40)) O("town_pigeon", x, wy(x) + 1, 10, { v: h.ri(0, 3), h: h.pick([210, 220, 30]) }); }
  [[60, 30], [300, 28], [560, 30], [820, 28]].forEach((p) => { if (h.chance(0.75)) O("town_cloud", p[0] + J(50), p[1] + J(5), h.rr(15, 19), { v: h.ri(0, 3), h: h.pick([40, 45, 200]), f: 0 }); });

  // 구역별 배치
  const used = [];
  seg.forEach((s) => {
    const c = s.c, b = s.b, doorX = b.dside ? b.x + b.w - 31 : b.x + 31;
    if (s.role === "cafe") {
      O("town_parasol", c - 6, 352, 30, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 });
      O("town_cafetable", c - 6, 354, 30, { v: h.ri(0, 3), h: h.ri(0, 359) });
      Pp(c - 52, 366, 34, { s: h.pick([0, 1, 3, 5]), p: 6, w: "cup", e: 1, f: 0, v: h.pick([0, 1]) });
      Pp(c + 40, 366, 34, { s: h.pick([3, 0, 5]), p: 6, w: h.pick(["cup", "none"]), e: 2, f: 1, v: h.pick([0, 2]) });
      O("town_board", doorX + (b.dside ? -34 : 34), 322, 18, { v: 2 + h.ri(0, 1), h: h.ri(0, 359) });
      O("town_pot", Math.min(925, b.x + (b.dside ? 10 : b.w - 8)), 318, 12, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 });
      Pp(doorX, 318, 31, { s: 2, p: 7, w: "tray", e: 1, f: b.dside ? 1 : 0, v: 0 });
    } else if (s.role === "flower") {
      O("town_flowers", c - 52, 340, 28, { v: h.ri(0, 3), h: h.ri(0, 359) });
      O("town_flowers", c + 62, 350, 26, { v: h.ri(0, 3), h: h.ri(0, 359) });
      Pp(c - 4, 322, 30, { s: 2, p: 4, w: "none", e: 2, f: 0, v: h.pick([0, 3]) });
      Pp(c + 30, 392, 37, { s: h.pick([3, 5, 1]), p: 5, w: "basket", e: 1, f: 1 });
      O("town_pot", b.x + 12, 318, 13, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 });
      O("town_bike", c - 68, 384, 22, { v: h.ri(0, 3), h: h.ri(0, 359) });
    } else if (s.role === "bus") {
      O("town_busstop", c, 378, 27, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 });
      Pp(c - 20, 386, 34, { s: h.pick([0, 1, 5]), p: 0, w: "newspaper", e: 0, f: 0 });
      Pp(c + 40, 389, 36, { s: h.pick([3, 0]), p: 3, w: "none", e: 2, f: 1 });
      O("town_bus", Math.min(840, Math.max(130, c + J(25))), 510, 30, { v: h.ri(0, 3), h: h.pick([10, 35, 150, 200, 215]), f: h.chance(0.5) ? 1 : 0 });
      O("town_traffic", Math.max(30, c - 100), 397, 22, { v: h.ri(0, 3), f: 0 });
    } else if (s.role === "delivery") {
      O("town_moto", c - 25, 440, 26, { v: h.ri(0, 3), h: h.ri(0, 359), f: h.chance(0.5) ? 1 : 0 });
      Pp(c + 25, 392, 34, { s: h.pick([1, 5, 0]), p: 2, w: "box", e: 1, f: 1, v: 1 });
      O("town_parcel", doorX, 318, 15, { v: h.ri(0, 3), h: h.ri(0, 359) });
      O("town_cat", c - 66, 338, 14, { v: h.ri(0, 3), h: h.pick([30, 25, 0, 200]), f: h.chance(0.5) ? 1 : 0 });
      O("town_vend", b.dside ? b.x + 12 : b.x + b.w - 14, 328, 24, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 });
    } else if (s.role === "bakery") {
      Pp(c - 28, 350, 36, { s: h.pick([0, 1, 5]), p: 9, w: "bread", e: 1, f: 0 });
      Pp(c + 55, 376, 36, { s: h.pick([3, 1, 0]), p: 0, w: "phone", e: 0, f: 1 });
      O("town_crates", b.dside ? b.x + 30 : b.x + b.w - 30, 322, 16, { v: h.ri(0, 3), h: h.pick([0, 100, 25]) });
      O("town_board", c - 66, 328, 18, { v: 4, h: h.ri(0, 359) });
      O("town_pot", Math.min(920, c + 76), 330, 12, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 });
    } else {
      const dg = O("town_dog", c - 20, 376, 18, { v: h.ri(0, 3), h: h.pick([30, 25, 0, 40]), f: 0 });
      Pp(c - 72, 380, 37, { s: h.pick([1, 5, 3]), p: 1, w: "none", e: 1, f: 0 });
      O("town_stroller", c + 60, 352, 24, { v: h.ri(0, 3), h: h.ri(0, 359), f: 0 });
      Pp(c + 9, 352, 36, { s: h.pick([3, 0, 5]), p: 2, w: "none", e: 1, f: 0 });
      O("town_bin", b.x + (b.dside ? b.w - 12 : 12), 322, 17, { v: h.ri(0, 3), h: h.pick([150, 200, 30]) });
      O("town_balloons", doorX, 316, 22, { v: h.ri(0, 3), h: h.ri(0, 359) });
    }
  });
  // 횡단보도 보행자 + 오토바이는 위에서
  Pp(cw + 40, 462, 38, { s: h.pick([0, 1]), p: 1, w: "bag", e: 1, f: 0, v: 1 });
  Pp(cw + 110, 488, 40, { s: h.pick([5, 3]), p: 5, w: "basket", e: 2, f: 1 });
  O("town_cone", Math.max(30, cw - 24), 420, 14, { v: h.ri(0, 3), h: h.pick([20, 25]) });
  O("town_cone", cw + 164, 505, 14, { v: h.ri(0, 3), h: h.pick([20, 25]) });
  // 앞 인도 인물
  const slots = h.shuffle([110, 290, 480, 660, 850]);
  Pp(slots[0], 600, 56, { s: h.pick([1, 5]), p: 4, w: "phone", e: 3, f: 0, v: 2 });
  Pp(slots[0] + 78, 612, 52, { s: h.pick([3, 2]), p: 0, w: "newspaper", e: 1, f: 1, v: 3 });
  Pp(slots[1], 606, 54, { s: h.pick([0, 1]), p: 9, w: "cup", e: 1, f: h.pick([0, 1]) });
  Pp(slots[2], 598, 56, { s: h.pick([3, 5]), p: 5, w: "bag", e: 2, f: h.pick([0, 1]), v: 1 });
  Pp(slots[3], 612, 46, { s: 0, p: 17, w: "none", e: 2, f: h.pick([0, 1]), v: 1 });
  // 앞 인도 가로수·시설
  const treeX = [150, 400, 640, 880].map((x) => x + J(40)).filter((x) => Math.abs(x - seg[busSeg].c) > 150 && Math.abs(x - seg[seg.findIndex((q) => q.role === "delivery")].c) > 110 && Math.abs(x - (cw + 80)) > 120);
  treeX.forEach((x) => O("town_tree", x, 548, 34, { v: h.ri(0, 3), h: h.ri(90, 135), f: 0 }));
  const free = (x, w) => slots.every((s) => Math.abs(s - x) > w) && treeX.every((t) => Math.abs(t - x) > 40);
  const sidePlace = (t, rr, over) => { for (let k = 0; k < 40; k++) { const x = h.rr(40, 920); if (free(x, 85) && objs.filter((o) => o.y > 530 && o.t !== "town_tree" && o.t !== "char" && Math.abs(o.x - x) < 60).length === 0) return O(t, x, 560 + J(6), rr, over); } };
  sidePlace("town_mailbox", 24, { v: h.ri(0, 3), h: h.pick([0, 5, 210, 50]), f: 0 });
  sidePlace("town_bin", 17, { v: h.ri(0, 3), h: h.pick([150, 200, 30]) });
  sidePlace("town_hydrant", 14, { v: h.ri(0, 3), h: h.pick([0, 5, 50]) });
  sidePlace("town_bench", 24, { v: h.ri(0, 3), h: h.ri(0, 359) });
  for (let k = 0; k < 3; k++) sidePlace("town_pigeon", 10, { v: h.ri(0, 3), h: h.pick([210, 220, 30]) });
  const an = h.chance(0.6) ? (() => { const x = h.rr(40, 920); return free(x, 90) ? objs.push(h.animal(x, 586, 40, { a: h.pick([9, 0, 2]), p: 0, w: "none", s: h.pick([0, 1]), e: 1 })) : 0; })() : 0;

  const addable = [
    { t: "town_cloud", rmin: 15, rmax: 19, zone: [30, 24, 930, 34], props: { h: 40, f: 0 } },
    { t: "town_pigeon", rmin: 9, rmax: 11, zone: [30, 560, 930, 630], props: { h: 215 } },
    { t: "town_cone", rmin: 13, rmax: 15, zone: [30, 425, 930, 505], props: { h: 20 } },
    { t: "town_pot", rmin: 12, rmax: 14, zone: [30, 305, 930, 330] },
    { t: "town_bin", rmin: 16, rmax: 18, zone: [30, 550, 930, 580] },
    { t: "char", rmin: 50, rmax: 56, zone: [40, 585, 920, 625], props: { p: 0 } },
    { t: "town_bike", rmin: 20, rmax: 23, zone: [30, 350, 930, 395] },
    { t: "town_cat", rmin: 13, rmax: 15, zone: [30, 330, 930, 395] },
    { t: "town_hydrant", rmin: 13, rmax: 15, zone: [30, 545, 930, 585] },
  ];
  return { bgp, objs, addable };
}
