// 큰 장면 "market" (960x640). 좌표는 장면 전체 좌표. (임시 스텁 — 담당 에이전트가 교체)
export const name = "market";
export const big = true;
export const types = {};
export function layout(r, h) {
  const objs = [];
  for (let i = 0; i < 12; i++) objs.push(h.char(h.rr(60, 900), h.rr(300, 620), h.rr(40, 55), { p: h.ri(0, 9) }));
  const addable = [{ t: "char", rmin: 40, rmax: 50, zone: [60, 300, 900, 620] }];
  return { bgp: { hue: h.ri(0, 359) }, objs, addable };
}
