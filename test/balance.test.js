// 설명과 실제 규칙이 같은지, 컴퓨터 실력이 난이도대로 나뉘는지 확인한다. 실행: node test/balance.test.js [게임]
import { ENGINE } from "../src/brain.js";
import { GAMES } from "../public/brain-meta.js";
import { TABLE } from "../src/brain/table.js";
import { readFileSync } from "node:fs";
let bad = 0; const ok = (x, m) => { console.log(`  ${x ? "✓" : "✗"} ${m}`); if (!x) bad++; }, only = process.argv[2];
const src = readFileSync(new URL("../public/brain-guide.js", import.meta.url), "utf8");
const info = (id) => JSON.parse(src.match(new RegExp(`\\n  ${id}: \\{[^]*?info: (\\[[^\\]]*\\])`))[1]);

// 난이도가 섞인 한 판: lv[i] 는 i번 자리 컴퓨터의 실력. 모든 수가 규칙에 맞아야 한다
function match(id, lv) {
  const e = ENGINE[id], st = e.create(lv.length, 1); let k = 0;
  while (!st.over) {
    if (++k > 6000) throw new Error(id + " 끝나지 않음");
    const w = e.pending(st); if (!w.length) { e.timeout(st); continue; }
    const i = w[0]; st.lv = lv[i]; const a = e.bot(st, i), err = e.act(st, i, a);
    if (err) throw new Error(`${id} 난이도 ${lv[i]} 잘못된 수 ${JSON.stringify(a)}: ${err}`);
  }
  return st.scores;
}
// hi 한 명 대 lo 나머지: 1등(공동은 나눔) 비율을 실력이 같을 때의 1/n 로 나눈 값
function edge(id, hi, lo, n, games) {
  let w = 0;
  for (let g = 0; g < games; g++) { const s = g % n, lv = Array(n).fill(lo); lv[s] = hi; const r = match(id, lv), top = Math.max(...r); if (r[s] === top) w += 1 / r.filter((x) => x === top).length; }
  return (w / games) * n;
}
for (const g of GAMES) {
  if (only && g.id !== only) continue;
  const e = ENGINE[g.id], I = info(g.id).join(" "), sec = (s) => { const m = s.match(/(문제당|답하기|입찰|선택|차례당) (\d+)(초|분)/); return m ? m[2] * (m[3] === "분" ? 60 : 1) : null; };
  const t = [0, 1, 2].map((lv) => { const st = e.create(g.min, lv); if (st.phase === "pre") e.timeout(st); return st.clock / 1000; }), v = (() => { const st = e.create(g.min, 1); return e.view(st, 0).rounds; })();
  const r = I.match(/(\d+)라운드/); ok(sec(I) === t[1] && (!r || +r[1] === v), `${g.id} 설명 = 실제 (${I} / ${t[1]}초, ${v ?? "-"}라운드)`);
  if (g.kind === "race") ok(t[0] > t[1] && t[1] > t[2], `${g.id} 난이도별 시간 ${t.join(" > ")}`);
  if (TABLE[g.id]) {
    const n = Math.max(g.min, Math.min(3, g.max)), N = { march: [60, 30], ice: [300, 200], nerve: [20000, 20000] }[g.id] || [1500, 1500];
    const a = edge(g.id, 1, 0, n, N[0]), b = edge(g.id, 2, 1, n, N[1]);
    ok(a > 1.1 && b > 1.1, `${g.id} 실력 차이: 보통/쉬움 ${a.toFixed(2)}배, 어려움/보통 ${b.toFixed(2)}배`);
    for (let m = g.min; m <= g.max; m++) for (const lv of [0, 1, 2]) match(g.id, Array(m).fill(lv));
  }
}
if (!only) {
  let hit = 0; for (let a = 1; a < 7; a++) for (let b = 1; b < 7; b++) hit += a === 1 || b === 1; ok(hit === 11 && Math.round((hit / 36) * 100) === 31, "버티기 꽝 확률 31%");
  const V = ENGINE.vault, one = (x) => { const st = V.create(4, 1); for (let i = 0; i < 4; i++) V.act(st, i, { x }); return st.scores.join(); }; ok(one(5) === "8,8,8,8" && one(0) === "5,5,5,5", "금고 8점/5점");
  for (const [id, a] of [["target", (st) => ({ tk: [st.q.nums[0], "+", st.q.nums[1], "+", st.q.nums[2], "+", st.q.nums[3]] })], ["mirror", () => ({ sel: [] })], ["chosung", () => ({ w: "가" })]]) {
    let st; do st = ENGINE[id].create(2, 1); while (id === "target" && st.q.nums.reduce((x, y) => x + y) === st.q.target);
    for (let k = 0; k < 5000; k++) ENGINE[id].act(st, 0, a(st)); ok(JSON.stringify(st).length < 20000, `${id} 5000번 제출 뒤 상태 ${JSON.stringify(st).length}자`);
  }
}
console.log(bad ? `balance: ${bad}개 실패` : "balance ok"); process.exitCode = bad ? 1 : 0;
