// 템플릿 playground (임시: 에이전트가 덮어쓴다)
export const name = "playground";
export const types = {};
export function layout(r, h) {
  return {
    bgp: { hue: h.ri(0, 359) },
    objs: [h.char(120, 260, 60, { p: 0 }), h.char(220, 270, 56, { p: 1 })],
    addable: [{ t: "char", rmin: 40, rmax: 50, zone: [40, 230, 280, 290] }],
  };
}
