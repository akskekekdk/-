// 규칙과 점수: 게임 코드와 따로 짠 계산기로 결과를 대조하고, 설명서 내용과 실제 동작을 맞춰 본다
import { GAMES } from "../public/brain-meta.js";
import { GUIDE } from "../public/brain-guide.js";
import { ENGINE } from "../src/brain.js";
import { evalTokens, colorGap } from "../src/brain/race.js";
import { marchMoves } from "../src/brain/table.js";
let now = Date.now(); Date.now = () => now;
const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${m}: 실제 ${JSON.stringify(a)} / 기대 ${JSON.stringify(b)}`); };
const ok = (x, m) => { if (!x) throw new Error(m); }, R = (n) => Math.floor(Math.random() * n), G = Object.fromEntries(GAMES.map((g) => [g.id, g]));
const play = (e, st) => { if (st.phase === "pre") e.timeout(st); };
const next = (e, st) => { while (st.phase !== "reveal") e.timeout(st); e.timeout(st); play(e, st); };
// 모든 난이도·라운드를 여러 번 돌며 문제마다 f 를 부른다
const each = (id, times, f) => { const e = ENGINE[id]; for (let t = 0; t < times; t++) for (const lv of [0, 1, 2]) { const st = e.create(1, lv); while (!st.over) { play(e, st); f(st, lv); next(e, st); } } };
const T = {
  "숨은 블록: 광선을 쏘아 본 결과와 정답 비교, 가려져 셀 수 없는 기둥 없음"() {
    each("blocks", 60, ({ q: { h, ask }, key }) => {
      const n = h.length, full = (x, y, z) => x >= 0 && y >= 0 && x < n && y < n && z >= 0 && z < h[Math.floor(x)][Math.floor(y)];
      const seen = (x, y, z) => { for (let t = 0.01; t < 8; t += 0.02) if (full(x + t, y + t, z + t)) return false; return true; };
      let all = 0, hid = 0; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) for (let z = 0; z < h[r][c]; z++) { all++; let v = false;
        for (const [u, w] of [[0.3, 0.6], [0.6, 0.3], [0.15, 0.85], [0.85, 0.15]]) v ||= (z === h[r][c] - 1 && seen(r + u, c + w, z + 1)) || seen(r + 1, c + u, z + w) || seen(r + u, c + 1, z + w); if (!v) hid++;
        if (z === h[r][c] - 1) ok([[0.3, 0.6], [0.6, 0.3]].every(([u, w]) => seen(r + u, c + w, z + 1)), "윗면이 가려진 기둥"); }
      eq(key.n, ask === "total" ? all : hid, ask + JSON.stringify(h)); });
  },
  "별 하나 상자: 누적합 방식 계산기와 비교"() {
    each("starbox", 60, ({ q: { W, H, stars }, key }) => { const P = Array.from({ length: H + 1 }, () => Array(W + 1).fill(0)); for (let y = 1; y <= H; y++) for (let x = 1; x <= W; x++) P[y][x] = P[y - 1][x] + P[y][x - 1] - P[y - 1][x - 1] + stars.some(([r, c]) => r === y - 1 && c === x - 1); let k = 0; for (let a = 0; a < H; a++) for (let b = a + 1; b <= H; b++) for (let c = 0; c < W; c++) for (let d = c + 1; d <= W; d++) if (P[b][d] - P[a][d] - P[b][c] + P[a][c] === 1) k++; eq(key.n, k, "개수"); ok(k > 0, "답이 0"); });
  },
  "빠진 날개: 좌표 회전으로 만든 거울상과 비교, 칸 하나만 달라도 오답"() {
    const M = { lr: ([x, y]) => [-x, y], ud: ([x, y]) => [x, -y], diag: ([x, y]) => [y, x], rot: ([x, y]) => [-x, -y] };
    each("mirror", 40, (st) => { const { n, type, on } = st.q, h = (n - 1) / 2, p = (i) => [(i % n) - h, Math.floor(i / n) - h], id = ([x, y]) => (y + h) * n + x + h, s = new Set(on), need = on.map((i) => id(M[type](p(i)))).filter((i) => !s.has(i)).sort((a, b) => a - b); eq(st.key.miss, need, type); const e = ENGINE.mirror; e.act(st, 0, { sel: need.slice(1) }); ok(!st.p[0].done, "하나 모자라도 통과"); e.act(st, 0, { sel: [...need, on[0]] }); ok(!st.p[0].done, "쓸데없는 칸"); });
  },
  "깃발 감별사: 정답이 유일하고 보기가 모두 다르며, 한 판에 같은 나라가 두 번 나오지 않는다"() {
    const flagOf = {}; const e = ENGINE.flags; for (let t = 0; t < 300; t++) { const st = e.create(1, t % 3), names = []; while (!st.over) { const o = st.q.flags || st.q.names; eq(new Set(o.map((x) => JSON.stringify(x))).size, 4, "보기 중복"); const f = JSON.stringify(st.q.flag || st.q.flags[st.key.i]); flagOf[st.key.name] ??= f; eq(f, flagOf[st.key.name], "나라와 국기"); if (st.q.names) eq(st.q.names[st.key.i], st.key.name, "정답 이름"); names.push(st.key.name); next(e, st); } eq(new Set(names).size, 10, "같은 문제 반복 " + names); }
    eq(new Set(Object.values(flagOf)).size, Object.keys(flagOf).length, "국기 그림이 같은 나라");
  },
  "한가운데 색: 정답이 실제 중간색이고 양옆 보기만 30점"() {
    const rgb = (s) => s.match(/\d+/g).map(Number); each("midtone", 60, ({ q, key }) => { const a = rgb(q.a), b = rgb(q.b), d = q.opts.map((o) => Math.hypot(...rgb(o).map((x, i) => x - (a[i] + b[i]) / 2))), ord = [0, 1, 2, 3, 4].sort((x, y) => d[x] - d[y]); eq(key.i, ord[0], "중간색"); eq([...key.near].sort(), ord.slice(1, 3).sort(), "바로 옆"); eq(new Set(q.opts).size, 5, "같은 보기"); for (const n of key.near) if (colorGap(rgb(q.opts[key.i]), rgb(q.opts[n])) < 3.5) throw new Error("눈으로 구별할 수 없는 보기"); });
  },
  "숫자 과녁: 자바스크립트 계산과 비교, 목표는 항상 만들 수 있다"() {
    for (let t = 0; t < 20000; t++) { const o = () => "+-*/"[R(4)], d = () => 1 + R(9), tk = [d()]; for (let k = 0; k < 3; k++) tk.push(o(), d()); if (R(2)) { const a = [0, 2, 4][R(3)], b = [2, 4, 6].filter((x) => x > a)[0]; tk.splice(b + 1, 0, ")"); tk.splice(a, 0, "("); } const v = Function("return " + tk.join(" "))(), w = evalTokens(tk); Number.isFinite(v) ? ok(w !== null && Math.abs(v - w) < 1e-9, tk.join("") + " " + v + " " + w) : eq(w, null, "0으로 나누기"); }
    each("target", 40, ({ q, key }) => { ok(Math.abs(Function("return " + key.tk.join(" "))() - q.target) < 1e-9, "예시 답"); eq(key.tk.filter((x) => typeof x === "number").sort(), [...q.nums].sort(), "쓰는 숫자"); });
    const e = ENGINE.target, st = e.create(1); st.q = { nums: [8, 5, 2, 3], target: 34 }; e.act(st, 0, { tk: [8, "*", 5, "-", 2, "-", 3] }); e.act(st, 0, { tk: [8, "+", 5, "+", 2, "+", 3] }); e.timeout(st); eq(st.scores, [35], "1 차이면 35점(가장 가까운 답)");
    const s2 = e.create(1); s2.q = { nums: [8, 3, 8, 3], target: 24 }; eq(e.act(s2, 0, { tk: [8, "/", "(", 3, "-", 8, "/", 3, ")"] }), null, "분수를 거치는 답"); eq(s2.phase, "reveal", "분수 답 인정"); ok(e.act(e.create(1), 0, { tk: [1, 1, 1, 1] }), "연산 없음 거절");
  },
  "네 자리 자물쇠: 모든 번호 조합으로 ●○ 계산 비교, 10번 실패하면 0점"() {
    const e = ENGINE.lock, st = e.create(1), all = []; for (let i = 0; i < 1e4; i++) { const g = String(i).padStart(4, "0"); if (new Set(g).size === 4) all.push(g); } eq(all.length, 5040, "가능한 번호");
    for (const g of all) { st.p[0] = { done: false, pts: 0, fb: [] }; st.phase = "play"; e.act(st, 0, { g }); const f = st.p[0].fb[0]; let s = 0, m = 0; for (let k = 0; k < 10; k++) if (g.includes(k) && st.key.code.includes(k)) g.indexOf(k) === st.key.code.indexOf(k) ? s++ : m++; eq([f.s, f.b], [s, m], g + "/" + st.key.code); if (g !== st.key.code) st.scores[0] = 0; }
    const s2 = e.create(1), w = all.filter((g) => g !== s2.key.code); for (let k = 0; k < 10; k++) { eq(e.act(s2, 0, { g: w[k] }), null, "시도"); } eq([s2.phase, s2.scores[0]], ["reveal", 0], "10번 실패");
    const s3 = e.create(1); for (let k = 0; k < 9; k++) e.act(s3, 0, { g: all.filter((g) => g !== s3.key.code)[k] }); now += 240000; e.act(s3, 0, { g: s3.key.code }); eq(s3.scores[0], 30, "10번째에 성공(시간 끝)"); now -= 240000;
  },
  "뒤집힌 카드: 카드 중복 없음, 맞힌 장수별 점수"() { for (const k of [0, 1, 2, 3]) { const e = ENGINE.recall, st = e.create(1); eq(new Set(st.pre.cards.map((c) => c.c + "," + c.n)).size, 16, "중복 카드"); play(e, st); eq(st.q.ask, st.key.pos.map((i) => st.key.cards[i]), "묻는 카드"); const w = [...Array(16).keys()].filter((i) => !st.key.pos.includes(i)); e.act(st, 0, { pos: st.key.pos.map((x, i) => (i < k ? x : w[i])) }); eq(st.scores[0], [0, 25, 50, 100][k], k + "장"); } },
  "제일 큰 식: 표시된 식을 직접 계산해 비교"() { each("heavier", 60, ({ q, key }) => { const v = q.ex.map((x) => Function("return " + x.replace(/×/g, "*").replace(/−/g, "-"))()); eq(key.v, v, "값"); eq(key.i, v.indexOf(Math.max(...v)), "정답"); eq(new Set(v).size, 3, "동점 식"); }); },
  "초성 탐정: 유니코드 분해로 초성 비교, 한 판에 같은 단어 반복 없음, 힌트는 절반 뒤에만"() {
    const J = [..."ᄀᄁᄂᄃᄄᄅᄆᄇᄈᄉᄊᄋᄌᄍᄎᄏᄐᄑᄒ"], K = [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"], e = ENGINE.chosung;
    for (let t = 0; t < 200; t++) { const st = e.create(1, t % 3), ws = []; while (!st.over) { eq(st.q.cho, [...st.key.w].map((c) => K[J.indexOf(c.normalize("NFD")[0])]).join(""), st.key.w); ws.push(st.key.w); const t0 = now; eq(e.view(st, 0).hint, null, "처음"); now = t0 + st.clock / 2 - 200; eq(e.view(st, 0).hint, null, "절반 전"); now = t0 + st.clock / 2; eq(e.view(st, 0).hint, st.key.w[0], "절반"); now = t0; next(e, st); } eq(new Set(ws).size, 8, "단어 반복 " + ws); }
  },
  "욕심쟁이 목장: 둘레·연결을 따로 계산, 기준 최고점이 실제로 가능한 값"() {
    const calc = (sel, n) => { const s = new Set(sel); let e = 0; for (let y = 0; y <= n; y++) for (let x = 0; x <= n; x++) { const at = (a, b) => a >= 0 && b >= 0 && a < n && b < n && s.has(a * n + b); if (at(y, x) !== at(y - 1, x)) e++; if (at(y, x) !== at(y, x - 1)) e++; } const par = sel.map((_, i) => i), f = (i) => (par[i] === i ? i : f(par[i])); sel.forEach((a, i) => sel.forEach((b, j) => { if (Math.abs(a - b) === n || (Math.abs(a - b) === 1 && Math.floor(a / n) === Math.floor(b / n))) par[f(i)] = f(j); })); return { e, one: new Set(sel.map((_, i) => f(i))).size === 1 }; };
    each("ranch", 4, (st, lv) => { const { n, L, val } = st.q; for (let t = 0; t < 60; t++) { const sel = []; let c = R(36); for (let k = 0; k < 1 + R(14); k++) { if (!sel.includes(c)) sel.push(c); const m = [c - n, c + n, c % n ? c - 1 : -1, c % n < n - 1 ? c + 1 : -1].filter((x) => x >= 0 && x < 36); c = R(9) ? m[R(m.length)] : R(36); } const x = structuredClone(st), r = ENGINE.ranch.act(x, 0, { sel }), z = calc(sel, n); eq(r === null, z.one && z.e <= L, `판정 ${sel} 둘레 ${z.e}/${L}`); if (r === null) { const sum = sel.reduce((a, i) => a + val[i], 0), top = Math.max(1, st.key.best, sum); eq(x.scores[0], Math.round((100 * Math.max(0, sum)) / top), "점수"); } } ok(st.key.best >= Math.max(...val), "기준 최고점이 너무 낮음"); });
  },
  "전선 정리: 문제마다 해답이 규칙을 지키고, 빈칸·끊김·겹침은 거절"() {
    each("wires", 40, (st) => { const { n, ends } = st.q, s = st.key.sol, c = s.flat(); eq([c.length, new Set(c).size], [n * n, n * n], "빈칸 없음"); s.forEach((p, k) => { eq([p[0], p.at(-1)], ends[k], "단자"); for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]].map((x) => [x % n, Math.floor(x / n)]); eq(Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]), 1, "이웃"); } }); const e = ENGINE.wires, bad = (f) => { const q = structuredClone(s); f(q); ok(typeof e.act(structuredClone(st), 0, { paths: q }) === "string", "잘못된 전선 통과"); }; bad((q) => q[0].splice(1, 1)); bad((q) => q.pop()); bad((q) => (q[0] = q[1])); bad((q) => (q[0] = [q[0][0]])); eq(e.act(structuredClone(st), 0, { paths: s.map((p) => [...p].reverse()) }), null, "거꾸로 그려도 정답"); });
  },
  "퍼즐 점수: 빠르기 60~100점, 제한시간 직전·직후, 동시 제출은 같은 점수"() {
    for (const lv of [0, 1, 2]) { const at = (f) => { const e = ENGINE.blocks, st = e.create(3, lv), t0 = now; now = t0 + st.clock * f; e.act(st, 0, { n: st.key.n }); e.act(st, 1, { n: st.key.n }); e.act(st, 2, { n: st.key.n + 1 }); now = t0; return st.scores; }; eq(at(0), [100, 100, 30], "즉시"); eq(at(0.5), [80, 80, 30], "절반"); eq(at(1), [60, 60, 30], "마지막 순간"); eq(at(1.01), [60, 60, 30], "마감과 겹친 제출도 음수가 되지 않음"); }
    const e = ENGINE.mirror, st = e.create(1); for (let k = 0; k < 9; k++) e.act(st, 0, { sel: [] }); e.act(st, 0, { sel: st.key.miss }); eq(st.scores[0], 10, "오답 9번이면 최소 10점"); const s2 = e.create(1); e.act(s2, 0, { sel: [] }); e.act(s2, 0, { sel: s2.key.miss }); eq(s2.scores[0], 85, "오답 1번 −15");
  },
  "퍼즐: 최대 인원, 일부만 답, 라운드 합계와 최종 점수 일치"() {
    for (const g of GAMES.filter((x) => x.kind === "race")) { const e = ENGINE[g.id], st = e.create(g.max, 1); while (!st.over) { play(e, st); const k = st.key; for (const i of [7, 2, 5]) e.act(st, i, { n: k.n, i: k.i, sel: k.miss || [0], tk: k.tk, g: k.code, pos: k.pos, w: k.w, paths: k.sol }); next(e, st); } eq(st.scores, st.hist.reduce((a, r) => a.map((x, i) => x + r[i]), Array(8).fill(0)), g.id + " 합계"); eq([0, 1, 3, 4, 6].map((i) => st.scores[i]), [0, 0, 0, 0, 0], g.id + " 무응답"); if (g.id !== "ranch") eq([2, 5, 7].map((i) => st.scores[i]), [1, 1, 1].map(() => st.hist.length * 100), g.id + " 만점"); }
  },
  "설명서의 라운드 수·제한시간이 실제와 같다"() {
    for (const g of GAMES) { const e = ENGINE[g.id], st = e.create(g.min, 1), v = e.view(st, 0), [a, b] = GUIDE[g.id].info, sec = (s) => { const m = [...s.matchAll(/(\d+)(초|분)/g)].map((x) => +x[1] * (x[2] === "분" ? 60 : 1)); return m; }, real = g.id === "recall" ? [st.clock / 1000, (e.timeout(st), st.clock / 1000)] : [st.clock / 1000]; eq(sec(b), real, g.id + " 시간"); const r = a.match(/(\d+)라운드/); if (r) eq(v.rounds, +r[1], g.id + " 라운드"); if (v.rounds) { let n = 1; while (!st.over) { e.timeout(st); n = Math.max(n, st.over ? n : st.round); } eq(n, v.rounds, g.id + " 실제 진행 라운드"); } }
  },
  "열세 번의 경매: 겹침 규칙을 모든 조합으로 비교(4명)"() {
    const e = ENGINE.auction; for (let c = 0; c < 6 ** 4; c++) { const b = [c % 6, Math.floor(c / 6) % 6, Math.floor(c / 36) % 6, Math.floor(c / 216)].map((x) => x + 1), st = e.create(4), p = st.prizes[0]; b.forEach((x, i) => e.act(st, i, { x })); const cnt = {}; b.forEach((x) => (cnt[x] = (cnt[x] || 0) + 1)); let w = null; b.forEach((x, i) => { if (cnt[x] === 1 && (w === null || x > b[w])) w = i; }); eq([st.win, st.scores], [w, b.map((_, i) => (i === w ? p : 0))], "입찰 " + b); ok(b.every((x, i) => !st.hands[i].includes(x) && st.hands[i].length === 12), "쓴 카드"); }
  },
  "주사위 배짱: 혼자 멈춤 보너스, 상금 0에서 멈추면 0점, 꽝"() {
    const e = ENGINE.nerve, rnd = Math.random, dice = (...d) => { let k = 0; Math.random = () => (d[k++] - 0.5) / 6; }; try {
      let st = e.create(3); e.act(st, 0, { x: 0 }); dice(3, 4); e.act(st, 1, { x: 1 }); e.act(st, 2, { x: 1 }); eq(st.scores, [0, 0, 0], "상금이 0일 때 멈추면 0점"); eq(st.pot, 7, "쌓임"); e.timeout(st); eq(e.pending(st), [1, 2], "남은 사람만 선택"); e.act(st, 1, { x: 0 }); dice(2, 1); e.act(st, 2, { x: 1 }); eq([st.scores, st.bust], [[0, 12, 0], true], "혼자 멈춤 7+5, 남은 사람 꽝"); e.timeout(st); eq([st.round, st.pot, st.inn], [2, 0, [true, true, true]], "다음 라운드");
      st = e.create(2); dice(6, 6); e.act(st, 0, { x: 1 }); e.act(st, 1, { x: 1 }); e.timeout(st); e.act(st, 0, { x: 0 }); e.act(st, 1, { x: 0 }); eq(st.scores, [12, 12], "함께 멈추면 보너스 없음");
    } finally { Math.random = rnd; }
  },
  "모두의 금고: 3~8명, 가능한 모든 합계에서 정수 계산과 비교"() {
    const e = ENGINE.vault; for (let n = 3; n <= 8; n++) for (let s = 0; s <= 5 * n; s++) { const c = Array(n).fill(0); for (let k = 0; k < s; k++) c[k % n]++; const st = e.create(n); c.forEach((x, i) => e.act(st, i, { x })); const back = s < 2 * n ? 0 : Math.floor((s * 8) / (5 * n)); eq(st.scores, c.map((x) => 5 - x + back), `${n}명 ${s}개`); }
  },
  "나만의 숫자: 겹침, 전원 같은 숫자, 마지막 라운드 2배"() {
    const e = ENGINE.alone, st = e.create(4); let want = [0, 0, 0, 0]; for (let r = 1; r <= 8; r++) { const b = r === 3 ? [8, 8, 8, 8] : [8, 8, 7, r]; b.forEach((x, i) => e.act(st, i, { x })); want = want.map((w, i) => w + (b.filter((y) => y === b[i]).length > 1 ? 0 : b[i] * (r === 8 ? 2 : 1))); eq(st.scores, want, r + "라운드"); e.timeout(st); } eq(st.over, true, "8라운드에 끝");
  },
  "허풍 주사위: 선언 순서 규칙 전수, 거짓말 판정, 탈락 순위"() {
    const e = ENGINE.bluff; for (let q = 1; q <= 8; q++) for (let f = 2; f <= 6; f++) for (let q2 = 0; q2 <= 9; q2++) for (let f2 = 1; f2 <= 7; f2++) { const st = e.create(2); st.turn = 0; e.act(st, 0, { q, f }); const legal = q2 >= 1 && q2 <= 8 && f2 >= 2 && f2 <= 6 && (q2 > q || (q2 === q && f2 > f)); eq(e.act(st, 1, { q: q2, f: f2 }) === null, legal, `${q}×${f} 뒤 ${q2}×${f2}`); }
    for (const [d, q, f, lose] of [[[[1, 1, 2, 3], [4, 4, 5, 6]], 4, 4, 1], [[[1, 1, 2, 3], [4, 4, 5, 6]], 5, 4, 0], [[[2, 2, 2, 2], [2, 2, 2, 2]], 8, 2, 1], [[[3, 3, 3, 3], [5, 5, 5, 5]], 1, 6, 0]]) { const st = e.create(2); st.dice = d; st.turn = 0; e.act(st, 0, { q, f }); e.act(st, 1, { call: true }); eq(st.res.loser, lose, `실제 판정 ${q}×${f}`); }
    const st = e.create(3); ok(e.act(st, st.turn, { call: true }), "선언 없이 거짓말"); st.cnt = [1, 4, 4]; st.dice = [[3], [2, 2, 2, 2], [2, 2, 2, 2]]; st.turn = 0; e.act(st, 0, { q: 9, f: 6 }); e.act(st, 1, { call: true }); e.timeout(st); eq([st.cnt, st.scores, st.turn, st.over], [[0, 4, 4], [0, 0, 0], 1, false], "탈락자를 건너뜀");
  },
  "얼음 깨기: 갇히면 탈락, 연속 탈락, 이동 전에 깰 수 없는 칸"() {
    const e = ENGINE.ice, st = e.create(2); st.turn = 0; st.pos = [0, 48]; st.broken = [7, 8]; ok(e.act(st, 0, { to: 2, brk: 3 }), "두 칸 이동"); ok(e.act(st, 0, { to: 1, brk: 48 }), "말이 있는 칸 깨기"); ok(e.act(st, 0, { to: 1, brk: 1 }), "내가 선 칸 깨기"); eq(st.pos, [0, 48], "거절 후 원위치"); st.broken.push(40, 41); eq(e.act(st, 0, { to: 1, brk: 47 }), null, "마지막 길을 막음"); eq([st.over, st.scores], [true, [1, 0]], "상대 갇힘");
    const s = e.create(4); s.turn = 0; s.pos = [24, 0, 6, 48]; s.broken = [1, 7, 8, 5, 12, 13, 40, 41]; e.act(s, 0, { to: 25, brk: 47 }); eq([s.over, s.scores], [true, [3, 0, 1, 2]], "세 명이 한꺼번에 갇힘");
    const z = e.create(2); z.turn = 0; z.pos = [0, 48]; z.broken = [...Array(49).keys()].filter((i) => ![0, 1, 48, 47].includes(i)); eq(e.act(z, 0, { to: 1, brk: 0 }), null, "방금 떠난 칸 깨기"); eq(z.turn, 1, "상대는 아직 움직일 수 있음");
  },
  "줄 농사: 줄마다 문자열로 바꿔 센 점수와 비교, 노란 칸 2배"() {
    const line = (b, w) => { const L = []; for (let i = 0; i < 9; i++) { L.push([...Array(9).keys()].map((k) => b[i * 9 + k]), [...Array(9).keys()].map((k) => b[k * 9 + i])); } for (let d = -8; d <= 8; d++) { const a = [], c = []; for (let r = 0; r < 9; r++) { if (r + d >= 0 && r + d < 9) a.push(b[r * 9 + r + d]); if (8 - r + d >= 0 && 8 - r + d < 9) c.push(b[r * 9 + 8 - r + d]); } L.push(a, c); } let s = 0; for (const l of L) for (const m of l.map((x) => (x === w ? "o" : ".")).join("").matchAll(/o{3,}/g)) s += (m[0].length - 2) ** 2; return s; };
    const e = ENGINE.rows; for (let t = 0; t < 150; t++) { const st = e.create(2, t % 3); while (!st.over) { const i = st.turn, was = line(st.b, i), sc = st.scores[i], a = R(3) ? e.bot(st, i) : { x: st.b.indexOf(-1) }; eq(e.act(st, i, a), null, "두기"); eq(st.scores[i] - sc, (line(st.b, i) - was) * (st.bonus.includes(a.x) ? 2 : 1), "얻은 점수"); } }
  },
  "숫자 행군: 이동 규칙 비교, 왕 잡기·끝줄·80수·막힌 상황"() {
    const mine = (b, x) => { const [o, k] = b[x], out = [], X = x % 5, Y = Math.floor(x / 5); for (let t = 0; t < 30; t++) { if (t === x || (b[t] && b[t][0] === o)) continue; const dx = (t % 5) - X, dy = Math.floor(t / 5) - Y, d = Math.max(Math.abs(dx), Math.abs(dy)); if (k < 2) { if (d === 1) out.push(t); continue; } if ((dx && dy) || d > k) continue; let clear = true; for (let s = 1; s < d; s++) if (b[(Y + Math.sign(dy) * s) * 5 + X + Math.sign(dx) * s]) clear = false; if (clear) out.push(t); } return out; };
    const s = (a, b) => a - b; for (let t = 0; t < 4000; t++) { const b = Array.from({ length: 30 }, () => (R(3) ? null : [R(2), R(4)])); b.forEach((p, x) => { if (p) eq(marchMoves(b, x).sort(s), mine(b, x), JSON.stringify(p) + x); }); }
    const e = ENGINE.march, set = (o, turn = 0) => { const st = e.create(2); st.b = Array(30).fill(null); for (const [x, p] of Object.entries(o)) st.b[x] = p; st.turn = turn; return st; };
    let st = set({ 27: [0, 0], 12: [0, 3], 2: [1, 0] }); e.act(st, 0, { f: 12, t: 2 }); eq([st.over, st.scores], [true, [1, 0]], "왕 잡기"); st = set({ 6: [0, 0], 4: [1, 0] }); e.act(st, 0, { f: 6, t: 1 }); eq([st.over, st.scores], [true, [1, 0]], "왕이 끝줄"); st = set({ 6: [0, 0], 21: [1, 0] }, 1); e.act(st, 1, { f: 21, t: 26 }); eq(st.scores, [0, 1], "위쪽 왕의 끝줄은 아래"); st = set({ 12: [0, 0], 7: [0, 3], 24: [1, 0] }); e.act(st, 0, { f: 7, t: 2 }); eq(st.over, false, "숫자 말이 끝줄에 가도 끝나지 않음");
    st = set({ 27: [0, 0], 25: [0, 1], 2: [1, 0] }); st.ply = 79; e.act(st, 0, { f: 25, t: 20 }); eq([st.over, st.scores], [true, [2, 1]], "80수 판정"); st = set({ 27: [0, 0], 2: [1, 0] }); st.ply = 79; e.act(st, 0, { f: 27, t: 22 }); eq(st.scores, [1, 1], "말 수가 같으면 무승부");
  },
};
const only = process.argv[2]; let bad = 0;
for (const [name, f] of Object.entries(T)) { if (only && !name.includes(only)) continue; try { f(); console.log("  ✓ " + name); } catch (e) { bad++; console.log("  ✗ " + name + "\n      " + e.message.slice(0, 300)); } }
console.log(bad ? `rules: ${bad}개 실패` : "rules ok"); process.exit(bad ? 1 : 0);
