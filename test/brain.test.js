import { GAMES } from "../public/brain-meta.js";
import { ENGINE, Brain } from "../src/brain.js";
import { genBlocks, countOne, evalTokens, ranchInfo, wiresOk, chosung } from "../src/brain/race.js";
import { lineScore, marchMoves } from "../src/brain/table.js";
console.log = ((l) => (x) => (String(x).startsWith("{") ? 0 : l(x)))(console.log);
const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${m}: ${JSON.stringify(a)} !== ${JSON.stringify(b)}`); };
eq(GAMES.map((g) => g.id).sort(), Object.keys(ENGINE).sort(), "meta matches engine");
eq(countOne(2, 2, [[0, 0]]), 4, "rects with one star");
eq(evalTokens(["(", 1, "+", 2, ")", "*", 3, "-", 8, "/", 4]), 7, "eval"); eq(evalTokens([1, "+"]), null, "bad expr"); eq(evalTokens([1, "/", 0]), null, "div 0");
eq(chosung("김치찌개"), "ㄱㅊㅉㄱ", "chosung");
eq(ranchInfo([0, 1, 6], Array(36).fill(2), 6), { per: 8, sum: 6, joined: true }, "ranch"); eq(ranchInfo([0, 2], Array(36).fill(1), 6).joined, false, "ranch split");
const b = Array(81).fill(-1); b[0] = b[1] = b[2] = b[3] = 0; b[9] = b[18] = 0; eq(lineScore(b, 0), 5, "lines 4+3");
const mb = Array(30).fill(null); mb[25] = [0, 3]; mb[15] = [1, 1]; eq(marchMoves(mb, 25).sort((a, b) => a - b), [15, 20, 26, 27, 28], "march slide/capture");
for (let i = 0; i < 200; i++) { const g = genBlocks(1 + (i % 6)); if (!(g.key.n >= 0)) throw new Error("blocks"); }

// 정답을 아는 상태로 제출하면 정답 처리되는지
const answer = { blocks: (k) => ({ n: k.n }), starbox: (k) => ({ n: k.n }), mirror: (k) => ({ sel: k.miss }), flags: (k) => ({ i: k.i }), midtone: (k) => ({ i: k.i }), heavier: (k) => ({ i: k.i }), target: (k) => ({ tk: k.tk }), lock: (k) => ({ g: k.code }), recall: (k) => ({ pos: k.pos }), chosung: (k) => ({ w: k.w }), wires: (k) => ({ paths: k.sol }), ranch: (k, q) => ({ sel: [q.val.indexOf(Math.max(...q.val))] }) };
for (const g of GAMES) {
  const e = ENGINE[g.id];
  for (let t = 0; t < (g.id === "march" ? 4 : g.id === "ranch" ? 5 : 40); t++) for (let n = g.min; n <= Math.min(g.max, g.min + 2); n++) {
    let st = e.create(n), guard = 0;
    while (!st.over) {
      if (++guard > 3000) throw new Error(g.id + " never ends");
      st = JSON.parse(JSON.stringify(st));                          // 저장·복원해도 이어져야 한다
      for (let i = -1; i < n; i++) { const v = e.view(st, i); if (st.phase !== "reveal" && v.key) throw new Error(g.id + " leaks answer"); }
      const w = e.pending(st);
      if (!w.length) { e.timeout(st); continue; }
      if (g.kind === "race") {
        const a = answer[g.id](st.key, st.q);
        if (n > 1 && w[0] === 1) { e.timeout(st); eq(st.phase, "reveal", "timeout reveals"); eq(st.p[1].pts, 0, g.id + " no answer = 0"); continue; }
        const err = e.act(st, w[0], a); eq(err, null, g.id + " accepts answer");
        if (g.id !== "ranch" && !(st.p[w[0]].pts >= 60)) throw new Error(g.id + " score " + st.p[w[0]].pts);
      } else { const err = e.act(st, w[0], e.bot(st, w[0])); eq(err, null, g.id + " bot move legal"); }
    }
    if (st.scores.some((x) => !Number.isFinite(x))) throw new Error(g.id + " scores");
  }
}
eq(wiresOk({ n: 2, ends: [[0, 1], [2, 3]] }, [[0, 1], [2, 3]]), true, "wires"); eq(wiresOk({ n: 2, ends: [[0, 1], [2, 3]] }, [[0, 1], [2]]), false, "wires bad");

// 방: 방장 권한, 봇 채우기, 다른 사람의 id·패가 새지 않는지
const ctx = { storage: { get: async () => null, put: async () => {}, setAlarm: async () => {}, deleteAlarm: async () => {} }, blockConcurrencyWhile: (f) => f() };
const room = new Brain(ctx), mk = () => ({ m: [], send(x) { this.m.push(JSON.parse(x)); }, close() {} }), A = mk(), B = mk();
room.join(A, { id: "id-a", name: "가", game: "auction" }); room.join(B, { id: "id-b", name: "나" });
room.message("id-b", { t: "start" }); eq(room.s.phase, "lobby", "only host starts");
room.message("id-a", { t: "start" }); eq(room.s.phase, "play", "host starts");
room.message("id-a", { t: "act", a: { x: 13 } });
eq(B.m.at(-1).v.ch, null, "bid hidden"); eq(JSON.stringify(B.m).includes("id-a"), false, "id hidden");
room.message("id-b", { t: "act", a: { x: 99 } }); eq(B.m.at(-1).t, "err", "bad move rejected");
room.message("id-b", { t: "act", a: { x: 1 } }); eq(B.m.at(-1).v.win, 0, "winner shown");
room.message("id-a", { t: "stop" }); room.message("id-a", { t: "pick", game: "vault" }); room.message("id-a", { t: "start" });
eq(room.s.seats.length, 3, "bot fills seat"); clearTimeout(room.botTimer);
console.log("brain ok");
