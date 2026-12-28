// 무작위 플레이 + 엉뚱한 입력 + 시간 초과 + 방 이탈/재접속을 섞어 규칙이 깨지지 않는지 본다
import { GAMES } from "../public/brain-meta.js";
import { ENGINE, Brain } from "../src/brain.js";
import { wiresOk, ranchInfo } from "../src/brain/race.js";
const say = console.log; console.log = () => {};
const R = (n) => Math.floor(Math.random() * n), ok = (x, m) => { if (!x) throw new Error(m); };
const junk = [undefined, null, -1, 0, 1.5, 99, 1e9, NaN, "x", "", {}, [], [1, 2, 3], [null], "__proto__", true, ["(", ")"]];
const bad = () => Object.fromEntries(["n", "i", "x", "q", "f", "t", "g", "w", "to", "brk", "sel", "pos", "paths", "tk"].map((k) => [k, junk[R(junk.length)]]));
const only = process.argv[2]?.split(",");
let runs = 0, steps = 0; const until = Date.now() + 20000;
const list = GAMES.filter((g) => !only || only.includes(g.id));
while (Date.now() < until) for (const g of list) {
  const e = ENGINE[g.id], n = g.min + R(g.max - g.min + 1), lv = R(3); let st = e.create(n, lv), guard = 0; runs++;
  while (!st.over) {
    ok(++guard < 6000, g.id + " 끝나지 않음"); steps++;
    if (R(6) === 0) st = JSON.parse(JSON.stringify(st));
    const w = e.pending(st), i = R(n), was = JSON.stringify(st);
    for (let k = -1; k < n; k++) {
      const v = e.view(st, k), open = st.phase !== "reveal";
      if (open) { ok(!v.key && !v.ch && !v.all, g.id + " 비밀 노출"); if (st.key?.code) ok(!JSON.stringify(v).includes(st.key.code) || v.mine?.fb.some((f) => f.g === st.key.code), "번호 노출"); }
      if (g.id === "bluff" && k < 0) ok(!v.dice.length || !open, "관전자에게 주사위 노출");
    }
    if (R(4) === 0) { let r; const a = bad(); r = e.act(st, i, a); if (r) { ok(typeof r === "string", "오류 문구"); ok(JSON.stringify(st) === was, g.id + " 거절된 입력이 상태를 바꿈 " + JSON.stringify(a)); } continue; }
    if (!w.length || R(12) === 0) { e.timeout(st); continue; }
    if (!w.includes(i)) { ok(e.act(st, i, e.bot ? { x: 1, q: 1, f: 2 } : { n: 1 }) !== null, g.id + " 차례가 아닌데 허용"); ok(JSON.stringify(st) === was, "차례 아님 변경"); continue; }
    if (g.kind === "race") {
      const k = st.key, a = { n: k.n, i: k.i, sel: k.miss || [R(36)], tk: k.tk, g: k.code, pos: k.pos, w: k.w, paths: k.sol };
      if (g.id === "wires") ok(wiresOk(st.q, k.sol), "전선 풀이");
      if (g.id === "ranch") { const f = ranchInfo([0], st.q.val, 6); ok(f.per === 4, "둘레"); }
      const r = e.act(st, i, a); ok(r === null, `${g.id} 정답 거부 ${r}`);
      ok(st.scores.every((x) => x >= 0 && x <= st.round * 100), g.id + " 점수 범위 " + st.scores);
    } else {
      const before = [...st.scores], r = e.act(st, i, e.bot(st, i)); ok(r === null, `${g.id} 봇 수 거부 ${r}`);
      if (g.id === "auction" && st.phase === "reveal") { const top = st.ch.filter((x) => st.ch.filter((y) => y === x).length === 1).sort((a, b) => b - a)[0]; ok((st.win == null) === (top == null) && (top == null || st.ch[st.win] === top), "낙찰"); }
      if (g.id === "vault" && st.phase === "reveal") { const s = st.ch.reduce((a, b) => a + b); st.ch.forEach((x, k) => ok(st.scores[k] - before[k] === 5 - x + (s < 2 * n ? 0 : Math.floor((s * 16) / 10 / n)), `금고 ${s} ${n}`)); }
    }
  }
  const s = st.scores; ok(s.length === n && s.every(Number.isFinite), g.id + " 최종 점수");
  if (g.id === "auction") ok(s.reduce((a, b) => a + b) <= 91 && st.hands.every((h) => !h.length), "경매 합계");
  if (g.id === "bluff" || g.id === "ice") ok([...s].sort((a, b) => a - b).join() === Array.from({ length: n }, (_, k) => k).join(), g.id + " 순위 " + s);
  if (g.id === "rows") ok(st.left.join() === "0,0" && st.b.filter((x) => x >= 0).length === 40, "돌 수");
}

// ---- 방: 가짜 시계로 이탈·재접속·방장 교체를 섞는다 ----
const real = Date.now; let now = real(), rooms = 0; Date.now = () => now;
const seen = [];
globalThis.setTimeout = (f) => { seen.push(f); return seen.length; }; globalThis.clearTimeout = (k) => { if (k) seen[k - 1] = null; };
const drain = () => { const f = seen.splice(0).filter(Boolean); f.forEach((x) => x()); };
for (let t = 0; t < 400; t++) {
  let alarm = 0, saved = null; const ctx = { storage: { get: async () => null, put: async (k, v) => { saved = structuredClone(v); }, setAlarm: async (x) => { alarm = x; }, deleteAlarm: async () => { alarm = 0; } }, blockConcurrencyWhile: () => {} };
  let room = new Brain(ctx); const g = list[t % list.length], ws = {}; rooms++; ok(room.open(g.id), "방 열기");
  const inn = (id) => { ws[id] = { last: null, send(x) { this.last = JSON.parse(x); ok(!/id-\d/.test(x), "id 노출"); }, close() {} }; return room.join(ws[id], { id, name: id.slice(-1)  }); };
  const out = (id) => { if (!room.ws.has(id)) return; room.ws.delete(id); room.left(id); };
  const ids = Array.from({ length: 1 + R(5) }, (_, k) => "id-" + k); ids.forEach(inn);
  ok(room.s.game === g.id, "방 만든 사람의 게임");
  room.message("id-0", { t: "start", skip: R(4) === 0 }); ok(["intro", "count"].includes(room.s.phase), "시작 단계");
  for (let k = 0; k < 700 && room.s.phase !== "over"; k++) {
    if (!room.ws.size) { if (R(2) && alarm) { now = Math.max(now, alarm); await room.alarm(); if (!room.s.open) { ok(inn("id-0") === null, "닫힌 방 입장"); room.open(g.id); } } inn("id-0"); }
    if (room.s.phase === "lobby") { room.message([...room.ws.keys()][0], { t: "start" }); ok(room.s.phase !== "lobby", "다시 시작"); }
    const id = ids[R(ids.length)];
    if (R(25) === 0) out(id); else if (!room.ws.has(id) && R(3) === 0 && room.s.people.length < 12) inn(id);
    if (R(120) === 0) { const old = room; seen.length = 0; room = new Brain(ctx); room.s = { ...old.s, ...saved }; room.ws = old.ws; }   // 서버 재시작 복원(예약해 둔 작업은 재시작과 함께 사라진다)
    const s = room.s;
    ok(s.phase === "over" || s.phase === "lobby" || (s.endsAt && alarm), g.id + " 타이머 없음 → 멈춤 " + s.phase);
    if (s.phase === "intro" && room.ws.has(id)) room.message(id, { t: "ready" });
    else if (s.phase === "play" && room.ws.has(id) && R(2)) { const i = s.seats.findIndex((x) => x.id === id), e = ENGINE[s.game]; if (i >= 0) room.message(id, { t: "act", a: e.bot && e.pending(s.st).includes(i) ? e.bot(s.st, i) : bad() }); }
    else if (R(3) === 0) drain(); else if (alarm) { now = Math.max(now, alarm); await room.alarm(); }
    now += 40; steps++;
  }
  ok(room.s.phase === "over" || g.id === "march" || g.id === "rows" || room.s.phase !== "count", g.id + " 방이 끝나지 않음 " + room.s.phase);
}
Date.now = real; say(`fuzz ok: 게임 ${runs}판, 방 ${rooms}개, ${steps}단계`); process.exit(0);
