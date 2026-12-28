// 떠난 사람과 점수의 경계: 가짜 시계로 확인한다
import { Brain, ENGINE } from "../src/brain.js"; import { Jan } from "../src/jan.js"; import { GAMES } from "../public/brain-meta.js";
const say = console.log; console.log = () => {}; let bad = 0;
const T = async (n, f) => { try { await f(); say("  ✓ " + n); } catch (e) { bad++; say("  ✗ " + n + " " + e.message); } }, eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${m}: 실제 ${JSON.stringify(a)} / 기대 ${JSON.stringify(b)}`); };
let now = 1e12, q = [], n = 0, alarm = 0; Date.now = () => now;
globalThis.setTimeout = (f, ms = 0) => { q.push({ id: ++n, at: now + ms, f }); return n; }; globalThis.clearTimeout = (id) => { q = q.filter((x) => x.id !== id); };
const ctx = () => ({ storage: { get: async () => null, put: async () => {}, setAlarm: async (x) => { alarm = x; }, deleteAlarm: async () => { alarm = 0; } }, blockConcurrencyWhile: () => {} });
// 시간을 흘려보낸다: 예약 작업과 알람을 순서대로 실행
async function run(room, ms, stop = () => false) { const end = now + ms; while (!stop()) { const t = q.sort((a, b) => a.at - b.at)[0], at = Math.min(t?.at ?? Infinity, alarm || Infinity); if (at > end) { now = end; return; } now = Math.max(now, at); if (t && t.at <= now) { q.shift(); t.f(); } else { alarm = 0; await room.alarm(); } } }
const sock = () => ({ m: null, send(x) { this.m = JSON.parse(x); }, close() {} });
function open(game, ids) { q = []; alarm = 0; const r = new Brain(ctx()); r.open(game); r.go = (id) => r.join(sock(), { id, name: id }); r.out = (id) => { r.ws.delete(id); r.left(id); }; ids.forEach(r.go); return r; }
for (const g of GAMES) await T(`${g.id}: 한 명이 나가도 게임이 멈추지 않음`, async () => {
  const r = open(g.id, ["a", "b"]), s = r.s; r.message("a", { t: "start", skip: true }); await run(r, 4000); eq(s.phase, "play", "시작"); if (s.st.phase === "pre") await run(r, s.st.clock + 100);
  r.out("b"); await run(r, 16000, () => s.phase !== "play"); const lim = Math.max(...[s.st.clock, 0]); let waited = 0, longest = 0;
  // a 는 자기 차례마다 바로 둔다. 남은 사람이 b 때문에 기다린 시간만 잰다
  for (let k = 0; k < 400 && s.phase === "play" && waited < 30000; k++) {
    const e = ENGINE[g.id], w = e.pending(s.st); if (w.includes(0)) { if (e.bot) { const err = e.act(s.st, 0, e.bot(s.st, 0)); if (err) throw new Error(err); } else { s.st.p[0].done = true; if (s.st.p.every((x) => x.done)) e.timeout(s.st); } r.after(); continue; }
    const t0 = now, tick = s.st.tick, waiting = w.length > 0; await run(r, 1000); waited = waiting && s.st.tick === tick ? waited + now - t0 : 0; longest = Math.max(longest, waited); if (k > 60 && g.kind === "race") break;
  }
  if (longest > 2000) throw new Error(`나간 사람을 한 번에 ${Math.round(longest / 1000)}초 넘게 기다림`);
});
await T("돌아오면 자리와 점수를 되찾음", async () => { const r = open("vault", ["a", "b", "c"]), s = r.s; r.message("a", { t: "start", skip: true }); await run(r, 4000); r.out("b"); await run(r, 20000); r.message("a", { t: "act", a: { x: 0 } }); r.message("c", { t: "act", a: { x: 0 } }); await run(r, 7000); eq([s.st.round, s.st.scores[1] > 0], [2, true], "자동 진행"); r.go("b"); eq(s.st.ch[1], null, "돌아온 사람은 직접 고름"); await run(r, 5000); eq(s.st.ch[1], null, "자동으로 두지 않음"); r.message("b", { t: "act", a: { x: 5 } }); eq(s.st.ch[1], 5, "직접 선택"); });
await T("잠깐 끊긴 사람은 기다려 준다", async () => { const r = open("vault", ["a", "b", "c"]), s = r.s; r.message("a", { t: "start", skip: true }); await run(r, 4000); r.out("b"); await run(r, 8000); eq(s.st.ch[1], null, "8초"); });
await T("모두 나가면 혼자 진행하지 않음", async () => { const r = open("vault", ["a", "b", "c"]), s = r.s; r.message("a", { t: "start", skip: true }); await run(r, 4000); ["a", "b", "c"].forEach(r.out); await run(r, 28000); eq([s.st.round, s.st.ch.every((x) => x == null)], [1, true], "그대로"); });
await T("끝난 뒤 도착한 '그만하기'는 결과 화면을 지우지 않음", async () => { const r = open("ice", ["a", "b"]), s = r.s; r.message("a", { t: "start", skip: true }); await run(r, 4000); s.st.over = true; r.after(); eq(s.phase, "over", "끝"); r.message("a", { t: "stop", phase: "play" }); eq(s.phase, "over", "결과 유지"); r.message("a", { t: "stop" }); eq(s.phase, "lobby", "대기실로"); });
await T("특별방: 동점이면 늦게 들어온 사람이 앞서지 않음", async () => {
  q = []; alarm = 0; const j = new Jan(ctx(), {}), W = sock(), adm = (t, o = {}) => j.adminMsg(W, { t, ...o }), join = (id) => j.doJoin(sock(), id, id), set = (p, k, at) => { p.cur.found = Array.from({ length: k }, (_, i) => i); p.cur.lastHit = at; };
  adm("open", { value: true }); const a = join("a"); adm("start"); adm("skip"); set(a, 0, 0); adm("skip"); const b = join("b"); adm("start"); adm("skip"); set(a, 5, 20000); set(b, 5, 20000); adm("skip"); eq([a.total, b.total], [5, 5], "동점"); if (b.timeSum < a.timeSum) throw new Error(`늦게 온 사람이 앞섬 (${a.timeSum} / ${b.timeSum})`);
  const before = [a.timeSum, b.timeSum]; adm("redo"); adm("skip"); set(a, 5, 20000); set(b, 5, 20000); adm("skip"); eq([a.timeSum, b.timeSum], before, "다시 하기 후 같은 값"); const c = join("c"); eq(c.timeSum, a.timeSum - 20000 + 60000, "두 라운드를 놓친 사람"); adm("reset"); eq(join("d").timeSum, 0, "초기화 뒤");
});
say(bad ? `away: ${bad}개 실패` : "away ok"); process.exit(bad ? 1 : 0);
