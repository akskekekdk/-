import { Jan } from "../src/jan.js";
const store = new Map();
const ctx = { storage: { get: async (k) => store.get(k), put: async (k, v) => { store.set(k, v); }, setAlarm: async () => {}, deleteAlarm: async () => {} }, blockConcurrencyWhile: (f) => f() };
const jan = new Jan(ctx, { SPOT_FAST: "1" });
const mkws = () => { const ws = { msgs: [], send(m) { this.msgs.push(JSON.parse(m)); }, close() { this.closed = true; } }; return ws; };
const eq = (a, b, msg) => { if (a !== b) throw new Error(`${msg}: ${a} !== ${b}`); };
const adm = mkws();
const la = (w) => w.msgs.filter((m) => m.t === "admin").at(-1);
jan.tryAdmin(adm, "0000"); eq(la(adm).ok, false, "bad pw");
jan.tryAdmin(adm, "9537"); eq(la(adm).ok, true, "good pw");
// 5번 틀리면 잠금
const bad = mkws(); for (let i = 0; i < 6; i++) jan.tryAdmin(bad, "1"); eq(la(bad).ok, false, "lock"); eq(/많아요/.test(la(bad).msg), true, "lock msg"); 
// 닫힌 방에는 들어갈 수 없다
const CL = mkws(); let clMe = null; const fake = { send: (m) => CL.msgs.push(JSON.parse(m)) };
eq(jan.s.open, false, "closed initially");
const A = mkws(), B = mkws();
jan.s.open = true;
const pa = jan.doJoin(A, "a", "가"), pb = jan.doJoin(B, "b", "나");
const cl = (p, ws, x, y) => { p.lastClick = 0; jan.click(p, { x, y }, (o) => ws.msgs.push(o)); };
{ const w = () => ({ m: [], send(x) { this.m.push(JSON.parse(x)); }, close() {} }), ok1 = (pw, ip) => { const x = w(); jan.tryAdmin(x, pw, ip); jan.admins.delete(x); return x.m[0].ok; };
  for (let i = 0; i < 6; i++) ok1("no", "9.9.9.9"); eq(ok1(jan.pw, "9.9.9.9"), false, "많이 틀린 주소는 잠시 막힘"); eq(ok1(jan.pw, "1.1.1.1"), true, "다른 주소의 관리자는 들어올 수 있음"); jan.badAt = []; }
jan.adminMsg(adm, { t: "config", total: 2 });
jan.s.open = false;
jan.adminMsg(adm, { t: "start" }); eq(jan.s.phase, "idle", "start before open is ignored");
jan.s.open = true;
jan.adminMsg(adm, { t: "start" }); eq(jan.s.phase, "memorize", "memorize");
eq(JSON.stringify(A.msgs.find((m) => m.t === "scene" && m.kind === "orig") ? 1 : 0), "1", "orig sent");
cl(pa, A, 10, 10); eq(pa.cur.wrong, 0, "click ignored during memorize");
jan.adminMsg(adm, { t: "skip" }); eq(jan.s.phase, "find", "find");
eq(A.msgs.some((m) => m.t === "reveal"), false, "no reveal before result");
const d = jan.s.diffs;
// a: 정답 7개 + 오답 2 → 5점, 같은 정답 중복 클릭은 무시
for (let i = 0; i < 7; i++) cl(pa, A, d[i].regions[0].x, d[i].regions[0].y);
cl(pa, A, d[0].regions[0].x, d[0].regions[0].y); eq(pa.cur.found.length, 7, "dup ignored");
cl(pa, A, 2, 2); cl(pa, A, 955, 635);
// move 유형은 두 번째 영역을 눌러도 정답
const mv = d.findIndex((x) => x.regions.length === 2);
if (mv >= 7) { cl(pb, B, d[mv].regions[1].x, d[mv].regions[1].y); eq(pb.cur.found.includes(mv), true, "move second region hits"); }
// b: 오답만 3번 → 0점(음수 안 됨)
for (let i = 0; i < 3; i++) cl(pb, B, 1 + i, 1);
jan.adminMsg(adm, { t: "skip" }); eq(jan.s.phase, "result", "result");
eq(pa.last.score, 5, "score a"); eq(pb.last.score >= 0, true, "b floor 0"); eq(pa.total, 5, "total a");
eq(A.msgs.at(-1).t === "state" || A.msgs.some((m) => m.t === "reveal"), true, "reveal sent");
// 2라운드 → 끝 → 최종
jan.adminMsg(adm, { t: "start" }); eq(jan.s.round, 2, "round 2");
jan.adminMsg(adm, { t: "skip" }); jan.adminMsg(adm, { t: "skip" });
jan.adminMsg(adm, { t: "start" }); eq(jan.s.round, 2, "no round 3 (total 2)");
jan.adminMsg(adm, { t: "final" }); eq(jan.s.phase, "final", "final");
eq(jan.ranked()[0].id, "a", "winner a");
// ---- 관리자 도구: 일시정지/정답지/직접 찾기/라운드 다시/점수 반영 ----
jan.adminMsg(adm, { t: "open", value: true });
const P = mkws(); const pp = jan.doJoin(P, "pp", "피"); jan.adminMsg(adm, { t: "reset" });
jan.adminMsg(adm, { t: "config", total: 5 });
jan.adminMsg(adm, { t: "start" }); eq(jan.s.round, 1, "r1");
jan.adminMsg(adm, { t: "pause" }); eq(jan.s.paused, true, "paused"); eq(jan.s.endsAt, 0, "endsAt cleared");
jan.adminMsg(adm, { t: "resume" }); eq(jan.s.paused, false, "resumed"); eq(jan.s.endsAt > 0, true, "endsAt back");
adm.msgs.length = 0; P.msgs.length = 0; jan.adminMsg(adm, { t: "peek" });
eq(adm.msgs.some((m) => m.t === "reveal" && m.peek && m.diffs.length === 10), true, "peek gives answers to admin");
eq(P.msgs.some((m) => m.t === "reveal"), false, "players don't get peek");
jan.adminMsg(adm, { t: "skip" });
jan.adminMsg(adm, { t: "pause" });
const q = jan.s.diffs; pp.lastClick = 0; jan.click(pp, { x: q[0].regions[0].x, y: q[0].regions[0].y }, () => {}); eq(pp.cur.found.length, 0, "player click blocked while paused");
adm.msgs.length = 0; jan.adminMsg(adm, { t: "click", x: q[0].regions[0].x, y: q[0].regions[0].y });
eq(adm.msgs.some((m) => m.t === "hit"), true, "admin hit"); eq(pp.cur.found.length, 0, "admin hit not scored");
jan.adminMsg(adm, { t: "click", x: 1, y: 1 }); eq(adm.msgs.at(-1).t, "miss", "admin miss");
jan.adminMsg(adm, { t: "resume" });
pp.lastClick = 0; jan.click(pp, { x: q[1].regions[0].x, y: q[1].regions[0].y }, () => {});
jan.adminMsg(adm, { t: "skip" }); eq(pp.total, 1, "r1 scored");
jan.adminMsg(adm, { t: "redo" }); eq(pp.total, 0, "redo from result cancels score"); eq(jan.s.round, 1, "redo keeps round no"); eq(jan.s.phase, "memorize", "redo restarts");
jan.adminMsg(adm, { t: "redo" }); eq(jan.s.round, 1, "redo while running");
jan.adminMsg(adm, { t: "scoring", value: false }); eq(jan.s.scoreOn, false, "scoring off");
jan.adminMsg(adm, { t: "skip" });
const q2 = jan.s.diffs; pp.lastClick = 0; jan.click(pp, { x: q2[0].regions[0].x, y: q2[0].regions[0].y }, () => {});
jan.adminMsg(adm, { t: "skip" }); eq(pp.total, 0, "unscored round adds 0"); eq(pp.last.found, 1, "still records found");
jan.adminMsg(adm, { t: "scoring", value: true }); pp.ws = null;
// 40명 제한
const ws = []; for (let i = 0; i < 45; i++) { const w = mkws(); ws.push(w); jan.doJoin(w, "x" + i, "p" + i); }
eq(jan.online(), 40, "cap 40"); eq(ws.filter((w) => w.msgs.some((m) => m.t === "full")).length, 7, "7 rejected");
// 닫으면 진행 중 라운드 중단
jan.adminMsg(adm, { t: "reset" }); eq(jan.s.round, 0, "reset");
jan.adminMsg(adm, { t: "start" }); jan.adminMsg(adm, { t: "open", value: false }); eq(jan.s.phase, "idle", "close aborts"); eq(jan.s.round, 0, "round restored");
// 닫으면 모두 내보냄
jan.adminMsg(adm, { t: "open", value: true }); const Z = mkws(); jan.doJoin(Z, "z", "제트");
jan.adminMsg(adm, { t: "open", value: false }); eq(Z.closed, true, "kicked on close"); eq(Z.msgs.some((m) => m.t === "closed"), true, "closed msg"); eq(jan.online(), 0, "nobody online");
// 저장/복원
store.clear(); jan.persist(); await new Promise((r) => setTimeout(r, 10));
const j2 = new Jan(ctx, {}); await new Promise((r) => setTimeout(r, 10)); eq(j2.players.size, jan.players.size, "restore players");
// 재시작: 일시정지·남은 시간·찾은 곳(관리자 포함)이 그대로다. 점수 미반영은 그 라운드에만 적용된다
{ const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${m}: ${JSON.stringify(a)} !== ${JSON.stringify(b)}`); };
  const c = { ...ctx, storage: { ...ctx.storage } }; let sv = null; c.storage.get = async () => structuredClone(sv); c.storage.put = async (k, v) => { sv = structuredClone(v); }; c.storage.setAlarm = async () => {}; c.storage.deleteAlarm = async () => {};
  const T0 = () => new Promise((r) => setTimeout(r, 10)); let j = new Jan(c, {}); await T0(); const A = mkws(), P = mkws(), go = (t, o = {}) => j.adminMsg(A, { t, ...o }), at = (i) => ({ x: j.s.diffs[i].regions[0].x, y: j.s.diffs[i].regions[0].y });
  j.admins.add(A); go("open", { value: true }); go("config", { total: 9 }); const p = j.doJoin(P, "p", "피"); go("start"); go("skip"); j.click(p, at(0), () => {}); go("click", at(1)); go("pause"); const rem = j.s.remain; await T0();
  j = new Jan(c, {}); await T0(); eq([j.s.paused, j.s.remain, j.s.phase, j.players.get("p").cur.found, [...j.af]], [true, rem, "find", [0], [1]], "재시작 복원"); const B = mkws(); j.admins.add(B); const go2 = (t, o = {}) => j.adminMsg(B, { t, ...o }), q = j.doJoin(mkws(), "p", "피");
  go2("resume"); go2("skip"); eq(q.total, 1, "점수"); go2("start"); go2("scoring", { value: false }); go2("skip"); go2("pause"); go2("skip"); eq([q.total, j.s.paused, j.s.scored], [1, false, false], "미반영 라운드"); go2("redo"); eq([q.total, j.s.scoreOn], [1, false], "다시 해도 미반영"); go2("skip"); go2("skip"); go2("start"); eq(j.s.scoreOn, true, "다음 라운드는 다시 반영"); go2("abort"); eq([q.total, j.s.round], [1, 2], "중단"); }
console.log("ok");
