// 템플릿 공통 도우미 + 공통 물체(사람) 정보
export const CHAR = { vn: 4, pn: 10, cy: -1.15, rf: 1.25, diff: true, movable: true };   // 사람(t:"char")

export const ANIMAL = { vn: 4, pn: 10, cy: -1.15, rf: 1.3, diff: true, movable: true };   // 의인화 동물(t:"animal")

// 레이아웃 함수가 받는 도우미. r = 난수 함수(0~1)
export function helpers(r) {
  const R1 = (n) => Math.round(n * 10) / 10;
  const h = {
    r, R1,
    rr: (a, b) => a + r() * (b - a),
    ri: (a, b) => Math.floor(a + r() * (b - a + 1)),
    pick: (arr) => arr[Math.floor(r() * arr.length)],
    chance: (p) => r() < p,
    shuffle: (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; },
  };
  // 사람 한 명 만들기. over 로 덮어쓰기. 위치(x,y)는 칸 좌표(0~320), y 는 발 위치.
  h.char = (x, y, r0, over = {}) => ({
    t: "char", x: R1(x), y: R1(y), r: R1(r0), f: h.chance(0.5) ? 1 : 0,
    k: h.ri(0, 9999), s: h.ri(0, 5), h: h.ri(0, 359), h2: h.ri(0, 359), l: h.ri(44, 60),
    p: 0, v: h.ri(0, 3), w: "none", e: h.ri(0, 3), ...over,
  });
  // 의인화 동물. a(종): 0 여우 1 곰 2 토끼 3 상어 4 돌고래 5 수달 6 문어 7 거북이 8 펠리컨 9 고양이. 나머지 필드는 사람(char)과 같다.
  h.animal = (x, y, r0, over = {}) => ({
    t: "animal", x: R1(x), y: R1(y), r: R1(r0), f: h.chance(0.5) ? 1 : 0, a: h.ri(0, 9),
    k: h.ri(0, 9999), s: h.ri(0, 5), h: h.ri(0, 359), h2: h.ri(0, 359), l: h.ri(44, 60),
    p: 0, v: h.ri(0, 3), w: "none", e: h.ri(0, 3), ...over,
  });
  // 일반 물체 기본값
  h.obj = (t, x, y, r0, over = {}) => ({ t, x: R1(x), y: R1(y), r: R1(r0), f: h.chance(0.5) ? 1 : 0, h: h.ri(0, 359), h2: h.ri(0, 359), l: h.ri(44, 60), v: 0, k: h.ri(0, 9999), ...over });
  return h;
}
