// 퍼즐 레이스: 같은 문제를 동시에 푼다. 정답(key)은 서버에만 두고 공개 단계에서만 내려보낸다.
import { str } from "../text.js";
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[ri(0, a.length - 1)];
export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const REVEAL_MS = 6000;

// gen(round) -> { q, key, pre?, preMs? } / submit(st, me, a, speed) -> { done, pts, fb } | "오류"
const TIME = [1.4, 1, 0.75];          // 난이도별 제한시간 배율 (쉬움·보통·어려움)
function race({ rounds, ms, gen, submit, late, finish, extra }) {
  const limit = (st) => Math.round(ms * TIME[st.lv ?? 1]);
  const start = (st) => {
    const g = gen(st.round, st.lv ?? 1, (st.used ||= []));   // used: 이 판에 이미 나온 문제
    st.q = g.q; st.key = g.key; st.pre = g.pre || null;
    st.p = st.scores.map(() => ({ done: false, pts: 0, fb: [] }));
    if (g.pre) phase(st, "pre", g.preMs); else phase(st, "play", limit(st));
  };
  const phase = (st, name, len) => { st.phase = name; st.clock = len; st.t0 = Date.now(); st.tick++; };
  const reveal = (st) => {
    if (late) for (const me of st.p) if (!me.done) me.pts = late(st, me);
    if (finish) finish(st);
    st.p.forEach((me, i) => { me.pts = Math.max(0, Math.round(me.pts)); st.scores[i] += me.pts; });
    (st.hist ||= []).push(st.p.map((x) => x.pts));
    phase(st, "reveal", REVEAL_MS);
  };
  return {
    create(n, lv = 1) { const st = { lv, hist: [], tick: 0, round: 1, over: false, scores: Array(n).fill(0) }; start(st); return st; },
    pending: (st) => (st.phase === "play" ? st.p.flatMap((me, i) => (me.done ? [] : [i])) : []),
    act(st, i, a) {
      const me = st.p[i];
      if (st.phase !== "play" || me.done) return "지금은 낼 수 없어요";
      if (me.fb.length >= 200) return "너무 많이 냈어요";
      const speed = Math.max(0, 1 - (Date.now() - st.t0) / limit(st));
      const r = submit(st, me, a, speed);
      if (typeof r === "string") return r;
      me.done = !!r.done; if (r.pts != null) me.pts = r.pts;
      if (r.fb) me.fb.push(r.fb);
      if (st.p.every((x) => x.done)) reveal(st);
      return null;
    },
    timeout(st) {
      if (st.phase === "pre") phase(st, "play", limit(st));
      else if (st.phase === "play") reveal(st);
      else if (st.round >= rounds) st.over = true;
      else { st.round++; start(st); }
    },
    view(st, i) {
      const rv = st.phase === "reveal";
      return { phase: st.phase, round: st.round, rounds, q: st.phase === "pre" ? st.pre : st.q, mine: st.p[i] || null,
        key: rv ? st.key : null, gains: rv ? st.p.map((x) => x.pts) : null, hist: st.hist || [], ...(extra ? extra(st, i) : {}) };
    },
  };
}
const good = (speed) => 60 + 40 * speed;
const int = (x) => (Number.isInteger(x) ? x : null);

// 1. 숨은 블록
export function genBlocks(round, lv = 1) {
  const n = lv === 0 || (lv === 1 && round < 3) ? 3 : 4, h = [];
  for (let r = 0; r < n; r++) { h.push([]); for (let c = 0; c < n; c++) {   // 보는 쪽으로 갈수록 낮아져 모든 기둥의 윗면이 보인다
    const lim = Math.min(r ? h[r - 1][c] : n + 1, c ? h[r][c - 1] : n + 1);
    h[r].push(Math.max(0, lim - (Math.random() < 0.5 ? 0 : ri(1, 2))));
  } }
  if (h[0][0] < 2) return genBlocks(round, lv);
  let total = 0, hidden = 0;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) for (let z = 0; z < h[r][c]; z++) {
    total++;
    if (z < h[r][c] - 1 && (h[r + 1]?.[c] ?? 0) > z && (h[r][c + 1] ?? 0) > z) hidden++;
  }
  const ask = round % 2 ? "total" : "hidden";
  return { q: { h, ask }, key: { n: ask === "total" ? total : hidden } };
}
const countSubmit = (st, me, a, sp) => {
  const n = int(a.n); if (n == null || n < 0) return "숫자를 입력해 주세요";
  const d = Math.abs(n - st.key.n);
  return { done: true, pts: d === 0 ? good(sp) : d === 1 ? 30 : 0, fb: { n, ok: d === 0 } };
};
// 2. 별 하나 상자
export function countOne(W, H, stars) {
  let k = 0;
  for (let a = 0; a < H; a++) for (let b = a; b < H; b++) for (let c = 0; c < W; c++) for (let d = c; d < W; d++)
    if (stars.filter(([r, x]) => r >= a && r <= b && x >= c && x <= d).length === 1) k++;
  return k;
}
function genStar(round, lv) {
  const [W, H, s] = [[3, 2, 2], [3, 3, 2], [4, 3, 2], [4, 3, 3], [4, 4, 3], [4, 4, 4], [5, 4, 4]][round - 1 + lv];
  const cells = shuffle(Array.from({ length: W * H }, (_, i) => [Math.floor(i / W), i % W])).slice(0, s);
  return { q: { W, H, stars: cells }, key: { n: countOne(W, H, cells) } };
}
// 3. 빠진 날개
const SYM = { lr: (r, c, n) => [r, n - 1 - c], ud: (r, c, n) => [n - 1 - r, c], diag: (r, c) => [c, r], rot: (r, c, n) => [n - 1 - r, n - 1 - c] };
function genMirror(round, lv) {
  const n = lv === 0 || (lv === 1 && round < 3) ? 6 : 8, type = shuffle(Object.keys(SYM))[0], on = new Set(), miss = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const [r2, c2] = SYM[type](r, c, n), a = r * n + c, b = r2 * n + c2;
    if (a > b || Math.random() > 0.45) continue;
    if (a !== b && Math.random() < 0.4) { const [keep, gone] = shuffle([a, b]); on.add(keep); miss.push(gone); }
    else { on.add(a); on.add(b); }
  }
  if (miss.length < 3) return genMirror(round, lv);
  return { q: { n, type, on: [...on] }, key: { miss: miss.sort((a, b) => a - b) } };
}
// 4. 깃발 감별사: [나라, 형태, 색...]
const FLAGS = `독일 h 111 d00 fc0|네덜란드 h a22 fff 24a|러시아 h fff 03a d22|헝가리 h c33 fff 475|불가리아 h fff 096 d21|에스토니아 h 07c 111 fff|리투아니아 h fb1 064 c12|오스트리아 h e23 fff e23|아르메니아 h d01 03a fa0|가봉 h 094 fd1 37c|시에라리온 h 1b3 fff 07c|예멘 h c12 fff 111|볼리비아 h d21 fe0 073|우크라이나 h 05b fd0|폴란드 h fff d14|인도네시아 h e01 fff|태국 h a12 fff 227 227 fff a12|콜롬비아 h fd1 fd1 038 c12|모리셔스 h e23 126 fd0 0a5|라트비아 h 913 913 fff 913 913|프랑스 v 025 fff e23|이탈리아 v 094 fff c23|아일랜드 v 196 fff f83|벨기에 v 111 fd2 e23|루마니아 v 027 fd1 c12|페루 v d12 fff d12|나이지리아 v 085 fff 085|기니 v c12 fd1 096|말리 v 1b3 fd1 c12|코트디부아르 v f70 fff 096|스웨덴 x 06a fc0|덴마크 x c13 fff|핀란드 x fff 036|노르웨이 x b02 fff 025|아이슬란드 x 049 fff d12|일본 o fff b02|방글라데시 o 064 f43|팔라우 o 4ad fe0|스위스 p d00 fff`
  .split("|").map((s) => { const [name, k, ...c] = s.split(" "); return { name, f: { k, c } }; });
function genFlags(round, lv, used) {
  const t = pick(FLAGS.filter((x) => !used.includes(x.name)));
  used.push(t.name);
  const same = shuffle(FLAGS.filter((x) => x !== t && x.f.k === t.f.k)), rest = shuffle(FLAGS.filter((x) => x !== t && x.f.k !== t.f.k));
  const opts = shuffle([t, ...(lv ? [...same, ...rest] : rest).slice(0, 3)]), byName = round % 2 === 0;
  return { q: byName ? { name: t.name, flags: opts.map((o) => o.f) } : { flag: t.f, names: opts.map((o) => o.name) }, key: { i: opts.indexOf(t), name: t.name } };
}
const choiceSubmit = (st, me, a, sp) => {
  const i = int(a.i); if (i == null || i < 0 || i > 4) return "보기를 골라 주세요";
  return { done: true, pts: i === st.key.i ? good(sp) : st.key.near?.includes(i) ? 30 : 0, fb: { i, ok: i === st.key.i } };
};
// 5. 한가운데 색
// 사람 눈에 느껴지는 색 차이(CIE94). 약 2.3 아래는 나란히 두어도 구별하기 어렵다
export function colorGap(p, q) {
  const lab = (c) => {
    const [r, g, b] = c.map((x) => ((x /= 255) <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)), f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
    const y = f(0.2126 * r + 0.7152 * g + 0.0722 * b);
    return [116 * y - 16, 500 * (f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505) - y), 200 * (y - f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089))];
  };
  const [L1, a1, b1] = lab(p), [L2, a2, b2] = lab(q), C1 = Math.hypot(a1, b1), dC = C1 - Math.hypot(a2, b2), dH2 = Math.max(0, (a1 - a2) ** 2 + (b1 - b2) ** 2 - dC * dC);
  return Math.sqrt((L1 - L2) ** 2 + (dC / (1 + 0.045 * C1)) ** 2 + dH2 / (1 + 0.015 * C1) ** 2);
}
function genMid(round, lv) {
  const rnd = () => [ri(20, 235), ri(20, 235), ri(20, 235)];
  let a = rnd(), b = rnd();
  while (Math.hypot(...a.map((x, i) => x - b[i])) < 170) b = rnd();
  const d = [0.16, 0.13, 0.11, 0.09, 0.075, 0.06][round - 1] * [1.4, 1, 0.75][lv], ts = shuffle([-2, -1, 0, 1, 2]);
  const at = (t) => a.map((x, i) => Math.round(x + (b[i] - x) * t)), mix = (t) => `rgb(${at(t).join(",")})`;
  if (Math.min(colorGap(at(0.5), at(0.5 - d)), colorGap(at(0.5), at(0.5 + d))) < 3.5) return genMid(round, lv);   // 눈으로 가릴 수 없는 문제는 버린다
  return { q: { a: mix(0), b: mix(1), opts: ts.map((k) => mix(0.5 + k * d)) }, key: { i: ts.indexOf(0), near: [ts.indexOf(-1), ts.indexOf(1)] } };
}
// 6. 숫자 과녁: 토큰 배열을 직접 해석한다(eval 사용 안 함)
export function evalTokens(tk) {
  let i = 0;
  const atom = () => {
    if (tk[i] === "(") { i++; const v = sum(); if (tk[i++] !== ")") throw 0; return v; }
    if (typeof tk[i] !== "number") throw 0;
    return tk[i++];
  };
  const prod = () => { let v = atom(); while (tk[i] === "*" || tk[i] === "/") { const o = tk[i++], w = atom(); if (o === "/" && w === 0) throw 0; v = o === "*" ? v * w : v / w; } return v; };
  const sum = () => { let v = prod(); while (tk[i] === "+" || tk[i] === "-") { const o = tk[i++], w = prod(); v = o === "+" ? v + w : v - w; } return v; };
  try { const v = sum(); return i === tk.length && Number.isFinite(v) ? v : null; } catch { return null; }
}
function genTarget() {
  for (;;) {
    const nums = Array.from({ length: 4 }, () => ri(1, 9));
    const o = () => pick(["+", "-", "*", "*", "/"]), [a, b, c, d] = nums;
    const tk = pick([[a, o(), b, o(), c, o(), d], ["(", a, o(), b, ")", o(), c, o(), d], ["(", a, o(), b, ")", o(), "(", c, o(), d, ")"], [a, o(), "(", b, o(), c, ")", o(), d]]);
    const v = evalTokens(tk);
    if (Number.isInteger(v) && v >= 10 && v <= 99) return { q: { nums: shuffle(nums), target: v }, key: { tk } };
  }
}
const targetSubmit = (st, me, a, sp) => {
  const tk = Array.isArray(a.tk) && a.tk.length <= 30 ? a.tk : [];
  const used = tk.filter((x) => typeof x === "number").sort((x, y) => x - y).join();
  if (used !== [...st.q.nums].sort((x, y) => x - y).join()) return "숫자 4개를 모두 한 번씩 써야 해요";
  const v = evalTokens(tk);
  if (v == null) return "식이 올바르지 않아요";
  const ok = Math.abs(v - st.q.target) < 1e-9;
  return { done: ok, pts: ok ? good(sp) : 0, fb: { v: Math.round(v * 100) / 100, d: Math.abs(v - st.q.target), ok } };
};
// 7. 네 자리 자물쇠
const lockSubmit = (st, me, a, sp) => {
  const g = str(a.g);
  if (!/^\d{4}$/.test(g) || new Set(g).size < 4) return "서로 다른 숫자 4개를 입력해 주세요";
  const code = st.key.code, s = [...g].filter((x, i) => x === code[i]).length, b = [...g].filter((x) => code.includes(x)).length - s;
  const k = me.fb.length + 1, ok = s === 4;
  return { done: ok || k >= 10, pts: ok ? Math.min(100, 110 - 8 * k + 20 * sp) : 0, fb: { g, s, b, ok } };
};
// 8. 뒤집힌 카드
function genRecall(round, lv) {
  const deck = shuffle([0, 1, 2, 3].flatMap((c) => [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({ c, n })))).slice(0, 16);
  const pos = shuffle(deck.map((_, i) => i)).slice(0, 3);
  return { pre: { cards: deck }, preMs: [14000, 10000, 7000][lv], q: { ask: pos.map((i) => deck[i]) }, key: { pos, cards: deck } };
}
const recallSubmit = (st, me, a, sp) => {
  const pos = Array.isArray(a.pos) ? a.pos : [];
  if (pos.length !== 3 || pos.some((x) => int(x) == null)) return "카드 3장을 골라 주세요";
  const k = pos.filter((x, i) => x === st.key.pos[i]).length;
  return { done: true, pts: k * 25 + (k === 3 ? 25 * sp : 0), fb: { pos, ok: k === 3 } };
};
// 9. 제일 큰 식
function genHeavier(round, lv) {
  const one = () => { const t = ri(0, 3), a = ri(3, 5 + round + lv * 4), b = ri(3, 9), c = ri(2, 25);
    return t === 0 ? [`${a} × ${b}`, a * b] : t === 1 ? [`${a} × ${b} + ${c}`, a * b + c] : t === 2 ? [`${a} × ${b} − ${c}`, a * b - c] : [`${a * 3 + c} + ${b * 4}`, a * 3 + c + b * 4]; };
  for (;;) {
    const o = [one(), one(), one()], v = o.map((x) => x[1]), s = [...v].sort((x, y) => y - x);
    if (new Set(v).size === 3 && s[0] - s[2] <= [40, 24, 14][lv]) return { q: { ex: o.map((x) => x[0]) }, key: { i: v.indexOf(s[0]), v } };
  }
}
// 10. 초성 탐정
const WORDS = { 음식: "김치찌개 비빔밥 떡볶이 삼겹살 냉면 칼국수 만두 잡채 호떡 샌드위치 볶음밥 계란말이", 동물: "호랑이 고슴도치 다람쥐 코끼리 거북이 두더지 너구리 고래 펭귄 독수리 캥거루 두루미", 탈것: "자전거 비행기 지하철 잠수함 헬리콥터 트럭 유람선 오토바이 기차 케이블카", 직업: "소방관 요리사 간호사 우체부 변호사 건축가 화가 농부 조종사 사육사", 물건: "냉장고 우산 청소기 손전등 망원경 가위 세탁기 연필깎이 베개 돋보기 달력 계산기", 장소: "도서관 놀이터 미술관 수영장 시장 공항 동물원 우체국 영화관 박물관 주차장", 자연: "무지개 소나기 화산 폭포 단풍 번개 안개 갯벌 은하수 해바라기" };
const CHO = [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"];
export const chosung = (w) => [...w].map((x) => CHO[Math.floor((x.charCodeAt(0) - 0xac00) / 588)]).join("");
const ALLW = Object.entries(WORDS).flatMap(([cat, s]) => s.split(" ").map((w) => ({ cat, w })));
const genCho = (round, lv, used) => { const x = pick(ALLW.filter((w) => !used.includes(w.w))); used.push(x.w); return { q: { cat: x.cat, cho: chosung(x.w) }, key: { w: x.w } }; };
const choSubmit = (st, me, a, sp) => {
  const w = str(a.w).replace(/\s/g, "").slice(0, 12); if (!w) return "단어를 입력해 주세요";
  const same = ALLW.some((x) => x.w === w && x.cat === st.q.cat && chosung(w) === st.q.cho);   // 같은 분류에 초성이 같은 단어도 인정
  const ok = w === st.key.w || same;
  if (me.fb.length > 40) return "너무 많이 냈어요";
  return { done: ok, pts: ok ? good(sp) : 0, fb: { w, ok } };
};
// 11. 욕심쟁이 목장
const nb = (i, n) => { const r = Math.floor(i / n), c = i % n; return [r ? i - n : -1, r < n - 1 ? i + n : -1, c ? i - 1 : -1, c < n - 1 ? i + 1 : -1]; };
export function ranchInfo(sel, val, n) {
  const s = new Set(sel); let per = 0, sum = 0;
  for (const i of s) { sum += val[i]; for (const j of nb(i, n)) if (!s.has(j)) per++; }
  const seen = new Set(), q = s.size ? [[...s][0]] : [];
  while (q.length) { const i = q.pop(); if (seen.has(i)) continue; seen.add(i); for (const j of nb(i, n)) if (s.has(j)) q.push(j); }
  return { per, sum, joined: s.size > 0 && seen.size === s.size };
}
export function ranchBest(val, n, L) {   // 직사각형에서 출발해 한 칸씩 더하고 빼며 개선(기준 점수용)
  let best = 0;
  for (let a = 0; a < n; a++) for (let b = a; b < n; b++) for (let c = 0; c < n; c++) for (let d = c; d < n; d++) {
    if (2 * (b - a + d - c + 2) > L) continue;
    let s = []; for (let r = a; r <= b; r++) for (let x = c; x <= d; x++) s.push(r * n + x);
    let cur = ranchInfo(s, val, n).sum;
    for (let go = true; go;) {
      go = false;
      for (let i = 0; i < n * n; i++) {
        const t = s.includes(i) ? s.filter((x) => x !== i) : [...s, i], f = ranchInfo(t, val, n);
        if (f.joined && f.per <= L && f.sum > cur) { s = t; cur = f.sum; go = true; }
      }
    }
    best = Math.max(best, cur);
  }
  return best;
}
function genRanch(round) {
  const n = 6, L = 12 + round * 2, val = Array.from({ length: n * n }, () => (Math.random() < 0.25 ? -ri(2, 7) : ri(1, 9)));
  return { q: { n, L, val }, key: { best: ranchBest(val, n, L) } };
}
const ranchSubmit = (st, me, a) => {
  const { n, L, val } = st.q, sel = Array.isArray(a.sel) ? [...new Set(a.sel)] : [];
  if (!sel.length || sel.some((i) => int(i) == null || i < 0 || i >= n * n)) return "칸을 골라 주세요";
  const f = ranchInfo(sel, val, n);
  if (!f.joined) return "칸들이 한 덩어리로 이어져야 해요";
  if (f.per > L) return `울타리가 모자라요 (${f.per}/${L})`;
  return { done: true, pts: 0, fb: { sel, sum: f.sum, ok: true } };
};
const ranchFinish = (st) => {
  const top = Math.max(1, st.key.best, ...st.p.map((m) => m.fb[0]?.sum ?? 0));
  st.key.top = top;
  for (const m of st.p) m.pts = m.fb.length ? (100 * Math.max(0, m.fb[0].sum)) / top : 0;
};
// 12. 전선 정리: 판 전체를 지나는 한붓길을 섞은 뒤 토막 내어 항상 풀이가 있는 문제를 만든다
function genWires(round, lv) {
  const n = lv === 0 || (lv === 1 && round < 3) ? 5 : 6, k = n;
  let p = []; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) p.push(r * n + (r % 2 ? n - 1 - c : c));
  for (let t = 0; t < n * n * 12; t++) {
    if (Math.random() < 0.5) p.reverse();
    const e = p[p.length - 1], j = p.indexOf(pick(nb(e, n).filter((x) => x >= 0)));
    if (j < p.length - 2) p = [...p.slice(0, j + 1), ...p.slice(j + 1).reverse()];
  }
  const len = Array(k).fill(3); for (let left = n * n - 3 * k; left > 0; left--) len[ri(0, k - 1)]++;
  let at = 0; const sol = len.map((l) => p.slice(at, (at += l)));
  if (sol.some((s) => nb(s[0], n).includes(s[s.length - 1]))) return genWires(round, lv);   // 바로 붙은 단자는 싱거워서 제외
  return { q: { n, ends: sol.map((s) => [s[0], s[s.length - 1]]) }, key: { sol } };
}
export function wiresOk(q, paths) {
  if (!Array.isArray(paths) || paths.length !== q.ends.length) return false;
  const seen = new Set();
  for (let i = 0; i < paths.length; i++) {
    const p = paths[i], [a, b] = q.ends[i];
    if (!Array.isArray(p) || p.length < 2) return false;
    if (!((p[0] === a && p.at(-1) === b) || (p[0] === b && p.at(-1) === a))) return false;
    for (let j = 0; j < p.length; j++) { if (int(p[j]) == null || seen.has(p[j])) return false; seen.add(p[j]); if (j && !nb(p[j - 1], q.n).includes(p[j])) return false; }
  }
  return seen.size === q.n * q.n;
}

export const RACE = {
  blocks: race({ rounds: 6, ms: 45000, gen: genBlocks, submit: countSubmit }),
  starbox: race({ rounds: 5, ms: 75000, gen: genStar, submit: countSubmit }),
  mirror: race({ rounds: 5, ms: 60000, gen: genMirror, submit: (st, me, a, sp) => {
    const got = Array.isArray(a.sel) ? [...new Set(a.sel)].sort((x, y) => x - y) : [], ok = got.join() === st.key.miss.join();
    return { done: ok, pts: ok ? Math.max(10, good(sp) - 15 * me.fb.length) : 0, fb: { ok } };
  } }),
  flags: race({ rounds: 10, ms: 12000, gen: genFlags, submit: choiceSubmit }),
  midtone: race({ rounds: 6, ms: 20000, gen: genMid, submit: choiceSubmit }),
  target: race({ rounds: 5, ms: 90000, gen: genTarget, submit: targetSubmit, late: (st, me) => (me.fb.length ? Math.max(0, 40 - 5 * Math.min(...me.fb.map((f) => f.d))) : 0) }),
  lock: race({ rounds: 2, ms: 240000, gen: () => ({ q: {}, key: { code: shuffle([..."0123456789"]).slice(0, 4).join("") } }), submit: lockSubmit }),
  recall: race({ rounds: 5, ms: 30000, gen: genRecall, submit: recallSubmit }),
  heavier: race({ rounds: 10, ms: 12000, gen: genHeavier, submit: choiceSubmit }),
  chosung: race({ rounds: 8, ms: 30000, gen: genCho, submit: choSubmit,
    extra: (st) => ({ hint: st.phase === "play" && Date.now() - st.t0 >= st.clock / 2 - 100 ? st.key.w[0] : null }) }),
  ranch: race({ rounds: 4, ms: 90000, gen: genRanch, submit: ranchSubmit, finish: ranchFinish }),
  wires: race({ rounds: 4, ms: 120000, gen: genWires, submit: (st, me, a, sp) => (wiresOk(st.q, a.paths) ? { done: true, pts: good(sp), fb: { ok: true } } : "아직 완성되지 않았어요") }),
};
