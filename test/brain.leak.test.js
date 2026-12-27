// 숨은 정보: 비밀(정답·남의 패·남의 선택)만 바꿔치기해도 내 화면 데이터가 똑같아야 한다
import { ENGINE } from "../src/brain.js"; import { GAMES } from "../public/brain-meta.js";
let bad = 0, n = 0; const J = JSON.stringify, T0 = Date.now(); let now = T0; Date.now = () => now;
for (const g of GAMES) { const e = ENGINE[g.id], why = new Set();
  for (let k = 0; k < 12; k++) { const np = Math.max(g.min, Math.min(g.max, 2 + (k % 3))), st = e.create(np, k % 3);
    for (let s = 0; s < 400 && !st.over; s++) { now += 10; const seats = [-1, ...Array(np).keys()];
      const same = (what, me, f) => { const c = structuredClone(st), a = J(e.view(st, me)); f(c); n++; if (a !== J(e.view(c, me))) why.add(what); };
      for (const me of seats) {
        if (st.phase === "play" || st.phase === "pre") {
          if ("key" in st) { same("정답", me, (c) => { c.key = structuredClone(e.create(np, k % 3).key); c.used = ["x"]; }); same("남의 답", me, (c) => c.p.forEach((p, i) => { if (i !== me) { p.fb.push({ x: "비밀" }); p.pts = 77; } })); }
          if ("ch" in st) same("남의 선택", me, (c) => c.ch.forEach((x, i) => { if (i !== me && x != null) c.ch[i] = x + 1; }));
        }
        if (g.id === "recall" && st.phase === "play" && J(e.view(st, me)).includes('"cards"')) why.add("카드 위치");
        if (g.id === "bluff" && st.phase === "play") same("남의 주사위", me, (c) => c.dice.forEach((d, i) => { if (i !== me) c.dice[i] = d.map((x) => (x % 6) + 1); }));
        if (g.id === "auction") same("다음 상품", me, (c) => { for (let i = c.round; i < 13; i++) c.prizes[i] = 99; });
      }
      const w = e.pending(st); if (w.length && Math.random() < 0.7) { const i = w[Math.floor(Math.random() * w.length)]; if (e.bot) e.act(st, i, e.bot(st, i)); else if (Math.random() < 0.5) e.act(st, i, { i: 0, n: 3, g: "0123", w: "가", pos: [0, 1, 2], sel: [0] }); else e.timeout(st); } else e.timeout(st);
    } }
  if (why.size) { bad++; console.log("  ✗", g.id, [...why].join(", ")); } }
console.log(bad ? `leak: ${bad}종 실패` : `leak ok: ${GAMES.length}종, 비교 ${n}회`); process.exit(bad ? 1 : 0);
