// 방과 접속 흐름: 가짜 시계로 재시작, 정원, 방장 교체, 방 닫힘을 시나리오별로 확인한다
import { Brain } from "../src/brain.js";
const say = console.log; console.log = () => {};
let now = Date.now(); Date.now = () => now;
let timers = []; globalThis.setTimeout = (f, ms) => { const t = { f, at: now + ms }; timers.push(t); return t; }; globalThis.clearTimeout = (t) => { timers = timers.filter((x) => x !== t); };
const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${m}: ${JSON.stringify(a)} !== ${JSON.stringify(b)}`); };
function world(game) {
  const w = { alarm: 0, saved: null, socks: {} };
  const ctx = { storage: { get: async () => structuredClone(w.saved), put: async (k, v) => { w.saved = structuredClone(v); }, setAlarm: async (t) => { w.alarm = t; }, deleteAlarm: async () => { w.alarm = 0; } }, blockConcurrencyWhile: (f) => (w.ready = f()) };
  w.boot = async () => { timers = []; w.socks = {}; w.r = new Brain(ctx); await w.ready; };       // 서버 재시작: 연결은 모두 끊기고 저장된 상태만 남는다
  w.in = (id, name = id) => { const s = { id, m: [], send(x) { this.m.push(JSON.parse(x)); }, close(c, why) { this.why = why; } }; w.socks[id] = s; s.ok = w.r.join(s, { id, name }); return s; };
  w.out = (id) => { w.r.ws.delete(id); w.r.left(id); };
  w.say = (id, m) => w.r.message(id, m);
  w.see = (id) => w.socks[id].m.at(-1);
  w.wait = async (ms) => { const end = now + ms; for (let k = 0; k < 9999; k++) { const t = timers.reduce((a, b) => (!a || b.at < a.at ? b : a), null), n = Math.min(t?.at ?? Infinity, w.alarm || Infinity); if (n > end) break; now = Math.max(now, n); if (t && t.at === n) { timers = timers.filter((x) => x !== t); t.f(); } else { w.alarm = 0; await w.r.alarm(); } await null; } now = end; };
  w.new = async () => { await w.boot(); w.r.open(game); return w; };
  return w.new();
}
const T = {
  async "방장이 대기실에서 새로고침해도 방장이고, 정말 나가면 넘어간다"() {
    const w = await world("vault"); ["a", "b", "c"].forEach((i) => w.in(i)); w.out("a"); await w.wait(2000); w.say("b", { t: "start" }); eq([w.see("b").host, w.r.s.phase], [false, "lobby"], "잠깐 비운 사이"); w.in("a"); eq([w.see("a").host, w.see("b").host], [true, false], "돌아온 방장");
    w.out("a"); await w.wait(8100); eq([w.see("b").host, w.see("c").host], [true, false], "넘어감"); await w.boot(); w.in("c"); w.in("b"); eq([w.see("b").host, w.see("c").host], [true, false], "재시작 뒤 방장"); w.say("b", { t: "leave" }); eq([w.see("c").host, w.see("c").players.length], [true, 1], "나가기를 누르면 바로 넘어감");
  },
  async "관전자가 드나들어도 게임에 영향이 없고 다음 판에는 참가한다"() {
    const w = await world("vault"); ["a", "b", "c"].forEach((i) => w.in(i)); w.say("a", { t: "start", skip: true }); await w.wait(4000); w.in("d"); eq([w.see("d").seat, w.see("a").watchers], [-1, 1], "관전"); w.say("d", { t: "act", a: { x: 1 } }); eq(w.r.s.st.ch, [null, null, null], "관전자의 행동"); w.out("d"); eq([w.see("a").watchers, w.see("a").phase], [0, "play"], "나감"); w.in("d"); w.say("a", { t: "stop" }); w.say("a", { t: "start", skip: true }); await w.wait(4000); eq(w.see("d").seat, 3, "다음 판 참가");
  },
  async "내장 속성 이름은 게임으로 통하지 않는다"() {
    const w = await world("ice"); w.in("a"); for (const g of ["constructor", "__proto__", "toString", ["ice", "x"], null]) { w.say("a", { t: "pick", game: g }); eq(w.r.s.game, "ice", "바꾸기 " + g); }
    const n = await world("constructor"); eq(n.r.s.open, false, "방 만들기");
  },
  async "대기실에서 서버가 재시작돼도 유령 참가자가 남지 않고, 아무도 안 오면 닫힌다"() {
    const w = await world("flags"); w.in("a"); w.in("b"); w.in("c"); await w.boot(); w.in("b"); await w.wait(8100);
    eq(w.see("b").players.map((p) => p.name), ["b"], "대기실 명단"); eq(w.see("b").host, true, "남은 사람이 방장");
    await w.boot(); await w.wait(601000); eq(w.r.s.open, false, "재시작 뒤 빈 방 닫힘");
  },
  async "혼자 하던 사람이 시작 직전·정답 공개 중 새로고침해도 게임이 이어진다"() {
    for (const ph of ["count", "reveal"]) {
      const w = await world("blocks"); w.in("a"); w.say("a", { t: "start", skip: true });
      if (ph === "reveal") { await w.wait(3500); w.say("a", { t: "act", a: { n: 0 } }); eq(w.r.s.st.phase, "reveal", "공개 단계"); await w.wait(5000); } else await w.wait(2500);
      w.out("a"); await w.wait(2500); w.in("a"); await w.wait(100); eq([w.r.s.phase, w.see("a").seat], ["play", 0], ph + " 중 새로고침");
    }
  },
  async "모두 나가고 1분이 지나면 게임은 정리되고 방은 10분까지 열려 있다"() {
    const w = await world("nerve"); w.in("a"); w.say("a", { t: "start", skip: true }); await w.wait(4000); w.out("a"); await w.wait(120000); eq([w.r.s.phase, w.r.s.open], ["lobby", true], "정리");
    await w.wait(470000); w.in("a"); eq(w.see("a").phase, "lobby", "9분 50초에 복귀"); w.out("a"); await w.wait(601000); eq(w.r.s.open, false, "닫힘");
    eq(w.in("a").why, "closed", "닫힌 방"); eq(w.r.open("ice"), true, "같은 코드로 새 방"); w.in("z"); eq([w.see("z").game, w.see("z").players.length, w.see("z").host], ["ice", 1, true], "이전 흔적 없음");
  },
  async "나간 사람 자리 때문에 정원이 찼다고 막히지 않는다"() {
    const w = await world("flags"), ids = [..."abcdefghijkl"]; ids.forEach((i) => w.in(i)); eq(w.in("m").why, "full", "13번째는 거절");
    w.say("a", { t: "start", skip: true }); await w.wait(4000); eq(w.see("a").watchers, 4, "관전 4명"); w.out("l"); eq(!!w.in("m").ok, true, "관전자가 나간 자리"); w.out("b"); eq(w.in("n").why, "full", "참가자 자리는 진행 중 비워 둔다"); eq(!!w.in("b").ok, true, "참가자 복귀"); eq(w.see("b").seat, 1, "같은 자리");
    w.out("b"); await w.wait(400000); eq(w.r.s.phase, "over", "끝"); eq(!!w.in("n").ok, true, "끝난 뒤에는 나간 사람 자리를 내준다");
  },
  async "끝난 뒤 나간 사람은 게임을 바꾸면 명단에서 빠진다"() {
    const w = await world("heavier"); w.in("a"); w.in("b"); w.say("a", { t: "start", skip: true }); await w.wait(400000); eq(w.r.s.phase, "over", "끝"); w.out("b"); w.say("a", { t: "pick", game: "ice" }); eq(w.see("a").players.map((p) => p.name), ["a"], "명단");
  },
  async "이름을 바꿔 다시 들어오면 진행 중 화면에도 새 이름이 보인다"() {
    const w = await world("nerve"); w.in("a"); w.in("b", "옛이름"); w.say("a", { t: "start", skip: true }); await w.wait(4000); w.out("b"); w.in("b", "새이름"); eq(w.see("a").players[1].name, "새이름", "이름");
  },
  async "방장이 차례로 나가면 권한이 다음 사람에게만 넘어간다"() {
    const w = await world("vault"), ids = [..."abcde"]; ids.forEach((i) => w.in(i));
    for (let k = 0; k < 4; k++) { for (const x of ids.slice(k + 1)) { const g = w.r.s.game; w.say(x, { t: "pick", game: "ice" }); w.say(x, { t: "level", level: 0 }); w.say(x, { t: "start" }); eq([w.r.s.game, w.r.s.level, w.r.s.phase], [g, 1, "lobby"], x + " 권한 없음"); } eq(ids.slice(k).filter((x) => w.see(x).host), [ids[k]], "방장 한 명"); w.out(ids[k]); await w.wait(8100); }
    w.in("a"); eq([w.see("a").host, w.see("e").host], [false, true], "돌아온 옛 방장은 방장이 아니다");
  },
  async "진행 중에는 게임·난이도 변경과 재시작이 막히고, 중단 뒤에는 된다"() {
    const w = await world("auction"); w.in("a"); w.in("b");
    for (const [ph, go] of [["intro", () => w.say("a", { t: "start" })], ["count", () => w.say("a", { t: "go" })], ["play", () => w.wait(3300)]]) { await go(); eq(w.r.s.phase, ph, ph); w.say("a", { t: "pick", game: "ice" }); w.say("a", { t: "level", level: 2 }); w.say("a", { t: "start" }); w.say("b", { t: "stop" }); w.say("b", { t: "go" }); eq([w.r.s.phase, w.r.s.game, w.r.s.level], [ph, "auction", 1], ph + " 잠금"); }
    w.say("a", { t: "stop" }); w.say("a", { t: "level", level: 2 }); w.say("a", { t: "pick", game: "ice" }); w.say("a", { t: "start" }); eq([w.r.s.phase, w.r.s.level, w.see("b").seat], ["intro", 2, 1], "다시 시작");
  },
  async "설명 단계: 한 명이 준비 후 나가고 다른 한 명이 새로고침해도 어긋나지 않는다"() {
    const w = await world("vault"); [..."abc"].forEach((i) => w.in(i)); w.say("a", { t: "start" }); w.say("a", { t: "ready" }); w.out("a"); w.out("b"); await w.wait(3000); w.in("b"); await w.wait(5000); eq(w.r.s.phase, "intro", "b, c 가 안 읽음");
    w.say("b", { t: "ready" }); eq(w.r.s.phase, "intro", "c 대기"); w.out("c"); await w.wait(5900); eq(w.r.s.phase, "intro", "6초 전"); await w.wait(200); eq(w.r.s.phase, "count", "6초 뒤 시작"); await w.wait(3300); w.in("c"); eq([w.see("c").seat, w.see("c").phase], [2, "play"], "c 복귀");
  },
  async "준비 직후 방금 끊긴 사람에게도 돌아올 시간을 준다"() {
    const w = await world("nerve"); w.in("a"); w.in("b"); w.say("a", { t: "start" }); w.out("b"); w.say("a", { t: "ready" }); eq(w.r.s.phase, "intro", "b 를 기다린다"); await w.wait(2000); w.in("b"); await w.wait(6000); eq(w.r.s.phase, "intro", "b 가 읽는 중");
  },
  async "진행 중 서버가 재시작돼도 점수와 자리, 차례가 이어진다"() {
    const w = await world("rows"); w.in("a"); w.say("a", { t: "start", skip: true }); await w.wait(4000); for (let k = 0; k < 6; k++) { const s = w.r.s.st; if (s.turn === 0) w.say("a", { t: "act", a: { x: s.b.indexOf(-1) } }); await w.wait(1000); }
    const was = structuredClone(w.r.s.st); await w.boot(); await w.wait(1500); w.in("a"); eq([w.r.s.st.b.filter((x) => x >= 0).length >= was.b.filter((x) => x >= 0).length, w.see("a").seat, w.see("a").phase], [true, 0, "play"], "복원"); const n = () => w.r.s.st.b.filter((x) => x >= 0).length, k = n(); await w.wait(45000); eq(n() > k, true, "멈추지 않음");
  },
};
let bad = 0; for (const [name, f] of Object.entries(T)) { try { await f(); say("  ✓ " + name); } catch (e) { bad++; say("  ✗ " + name + "\n      " + e.message); } }
say(bad ? `room: ${bad}개 실패` : `room ok: ${Object.keys(T).length}개 시나리오`); process.exit(bad ? 1 : 0);
