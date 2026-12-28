// 심리전과 보드 게임. bot(st, i) 은 컴퓨터 상대이자, 시간이 다 된 사람의 자동 행동으로도 쓰인다.
import { shuffle } from "./race.js";
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const int = (x) => (Number.isInteger(x) ? x : null);
const next = (st, phase, clock) => { st.phase = phase; st.clock = clock; st.tick++; };
const base = (n) => ({ tick: 0, round: 1, over: false, scores: Array(n).fill(0) });

// ---- 모두 동시에 고르는 게임 ----
function simul({ ms, revealMs = 5000, init, eligible = () => true, valid, resolve, advance, view, bot }) {
  const g = {
    create(n, lv = 1) { const st = base(n); st.lv = lv; st.hist = []; st.ch = Array(n).fill(null); init(st, n); next(st, "play", ms); return st; },
    pending: (st) => (st.phase === "play" ? st.ch.flatMap((c, i) => (c == null && eligible(st, i) ? [i] : [])) : []),
    act(st, i, a) {
      if (st.phase !== "play" || st.ch[i] != null || !eligible(st, i)) return "지금은 고를 수 없어요";
      const x = int(a.x); if (x == null || !valid(st, i, x)) return "고를 수 없는 선택이에요";
      st.ch[i] = x;
      if (!g.pending(st).length) { const was = [...st.scores]; resolve(st); st.hist.push({ r: st.round, ch: [...st.ch], d: st.scores.map((s, k) => s - was[k]) }); next(st, "reveal", revealMs); }
      return null;
    },
    timeout(st) {
      if (st.phase === "play") { for (const i of g.pending(st)) g.act(st, i, g.bot(st, i)); return; }
      if (advance(st)) { st.over = true; return; }
      st.ch.fill(null); next(st, "play", ms);
    },
    view: (st, i) => ({ phase: st.phase, round: st.round, my: st.ch[i] ?? null, ch: st.phase === "reveal" ? st.ch : null, hist: st.hist || [], ...view(st, i) }),
    bot: (st, i) => ({ x: bot(st, i) }),
  };
  return g;
}
const auction = simul({
  ms: 40000,
  init(st, n) { st.prizes = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]); st.hands = Array.from({ length: n }, () => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]); st.win = null; },
  valid: (st, i, x) => st.hands[i].includes(x),
  resolve(st) {
    st.win = null;
    for (const x of [...st.ch].sort((a, b) => b - a)) if (st.ch.filter((y) => y === x).length === 1) { st.win = st.ch.indexOf(x); break; }
    if (st.win != null) st.scores[st.win] += st.prizes[st.round - 1];
    st.ch.forEach((x, i) => { st.hands[i] = st.hands[i].filter((y) => y !== x); });
  },
  advance: (st) => ++st.round > 13,
  view: (st, i) => ({ rounds: 13, prize: st.prizes[Math.min(12, st.round - 1)], hand: st.hands[i] || [], win: st.phase === "reveal" ? st.win : null, hands: st.hands }),
  bot(st, i) {
    if (st.lv === 2) {              // 어려움: 공개된 남은 카드로 상대의 입찰을 그려 보고, 이길 확률과 카드값을 저울질한다
      const prize = st.prizes[st.round - 1], near = (h) => { const p = prize + ri(-2, 2); return [...h].sort((a, b) => Math.abs(a - p) - Math.abs(b - p))[0]; };
      const foes = st.hands.filter((_, k) => k !== i), sims = Array.from({ length: 60 }, () => foes.map(near));
      const wins = (c) => sims.filter((s) => { const all = [...s, c]; return !s.includes(c) && !s.some((x) => x > c && all.filter((y) => y === x).length === 1); }).length / sims.length;
      return [...st.hands[i]].map((c) => [c, wins(c) * prize - 0.45 * c + Math.random() * 0.5]).sort((a, b) => b[1] - a[1])[0][0];
    }
    if (st.lv === 0 && Math.random() < 0.8) return st.hands[i][ri(0, st.hands[i].length - 1)]; const p = st.prizes[st.round - 1] + ri(-2, 2); return [...st.hands[i]].sort((a, b) => Math.abs(a - p) - Math.abs(b - p))[0]; },
});
const nerve = simul({
  ms: 20000, revealMs: 3500,
  init(st, n) { st.pot = 0; st.inn = Array(n).fill(true); st.dice = null; st.bust = false; st.got = Array(n).fill(0); },
  eligible: (st, i) => st.inn[i],
  valid: (st, i, x) => x === 0 || x === 1,   // 1 계속, 0 멈춤
  resolve(st) {
    const out = st.ch.flatMap((x, i) => (x === 0 && st.inn[i] ? [i] : []));
    for (const i of out) { st.got[i] = st.pot + (out.length === 1 && st.pot ? 5 : 0); st.scores[i] += st.got[i]; st.inn[i] = false; }
    st.dice = null; st.bust = false;
    if (st.inn.some(Boolean)) {
      st.dice = [ri(1, 6), ri(1, 6)];
      if (st.dice.includes(1)) { st.bust = true; st.inn.fill(false); } else st.pot += st.dice[0] + st.dice[1];
    }
  },
  advance(st) {
    if (!st.inn.some(Boolean)) { if (st.round >= 5) return true; st.round++; st.pot = 0; st.inn.fill(true); st.got.fill(0); st.dice = null; st.bust = false; }
    return false;
  },
  view: (st) => ({ rounds: 5, pot: st.pot, inn: st.inn, dice: st.dice, bust: st.bust, got: st.got }),
  bot(st, i) {
    if (st.pot === 0) return 1;
    if (st.lv === 0) return Math.random() < 0.88 ? 1 : 0;      // 쉬움: 욕심을 부리다 꽝을 자주 맞는다
    if (st.lv === 2) {              // 어려움: 기대값과 점수 차로 정한 선까지 굴린다(여러 값을 대전시켜 가장 많이 이긴 값)
      const gap = Math.max(...st.scores.filter((_, k) => k !== i)) - st.scores[i];
      return (st.round === 5 ? st.pot <= gap : st.pot < 22 + 0.4 * gap) ? 1 : 0;
    }
    return Math.random() < 0.72 ? 1 : 0;
  },
});
const vault = simul({
  ms: 30000,
  init(st) { st.last = null; },
  valid: (st, i, x) => x >= 0 && x <= 5,
  resolve(st) {
    const n = st.ch.length, sum = st.ch.reduce((a, b) => a + b, 0), broke = sum < n * 2, each = broke ? 0 : Math.floor((sum * 1.6) / n);
    st.last = { sum, broke, each }; st.ch.forEach((x, i) => { st.scores[i] += 5 - x + each; });
  },
  advance: (st) => ++st.round > 8,
  view: (st) => ({ rounds: 8, n: st.ch.length, last: st.last }),
  bot(st, i) {
    const n = st.ch.length, h = st.hist;
    if (st.lv === 0) return [2, 3, 3, 4, 4, 5][ri(0, 5)];      // 쉬움: 잘 믿고 많이 넣는다
    if (st.lv === 2) {              // 어려움: 지난 라운드들로 남들이 넣을 양을 어림해 내 몫이 가장 큰 수를 고른다
      const past = h.slice(-3), rest = past.length ? past.reduce((a, r) => a + r.ch.reduce((x, y, k) => x + (k === i ? 0 : y), 0), 0) / past.length : 2.5 * (n - 1);
      const mine = (x) => { const sum = Math.floor(rest) + x; return 5 - x + (sum < n * 2 ? 0 : Math.floor((sum * 1.6) / n)); };
      return [0, 1, 2, 3, 4, 5].sort((a, b) => mine(b) - mine(a) || a - b)[0];
    }
    return [0, 1, 2, 3, 3, 4, 4, 5][ri(0, 7)];
  },
});
const alone = simul({
  ms: 25000,
  init(st) { st.gain = null; },
  valid: (st, i, x) => x >= 1 && x <= 8,
  resolve(st) { st.gain = st.ch.map((x) => (st.ch.filter((y) => y === x).length === 1 ? x * (st.round === 8 ? 2 : 1) : 0)); st.gain.forEach((g, i) => { st.scores[i] += g; }); },
  advance: (st) => ++st.round > 8,
  view: (st) => ({ rounds: 8, gain: st.phase === "reveal" ? st.gain : null }),
  bot(st, i) {
    if (st.lv === 0) return [1, 2, 2, 3, 3, 4, 4, 5, 6, 7][ri(0, 9)];      // 쉬움: 겹칠까 봐 작은 수를 자주 고른다
    if (st.lv === 2) {              // 어려움: 상대마다 자주 고른 수를 세어, 겹치지 않을 확률 × 숫자가 큰 쪽을 고른다
      const free = (x) => st.ch.reduce((p, _, k) => { if (k === i) return p; const c = st.hist.filter((r) => r.ch[k] === x).length; return p * (1 - (c + 0.05 * x) / (st.hist.length + 1.8)); }, 1);
      return [1, 2, 3, 4, 5, 6, 7, 8].map((x) => [x, x * free(x) * (0.75 + Math.random() * 0.5)]).sort((a, b) => b[1] - a[1])[0][0];
    }
    return [1, 2, 3, 4, 5, 5, 6, 6, 7, 7, 8, 8][ri(0, 11)];
  },
});

// ---- 차례대로 두는 게임 ----
function turns(g, ms) {
  g.pending = (st) => (st.phase === "play" && !st.over ? [st.turn] : []);
  const act = g.act;
  g.act = (st, i, a) => (st.phase !== "play" || st.turn !== i ? "내 차례가 아니에요" : act(st, i, a));
  g.timeout = g.timeout || ((st) => { g.act(st, st.turn, g.bot(st, st.turn)); });
  g.ms = ms;
  return g;
}
const bluff = turns({
  create(n, lv = 1) { const st = base(n); st.lv = lv; st.cnt = Array(n).fill(4); st.turn = ri(0, n - 1); st.out = 0; roll(st); return st; },
  act(st, i, a) {
    if (a.call) {
      if (!st.bid) return "아직 선언이 없어요";
      const total = st.dice.flat().filter((d) => d === st.bid.f || d === 1).length, liar = total < st.bid.q, loser = liar ? st.bid.by : i;
      st.res = { total, liar, loser, caller: i }; st.cnt[loser]--;
      if (!st.cnt[loser]) st.scores[loser] = st.out++;                 // 먼저 탈락할수록 낮은 점수
      next(st, "reveal", 7000); return null;
    }
    const q = int(a.q), f = int(a.f), all = st.dice.flat().length;
    if (q == null || f == null || f < 2 || f > 6 || q < 1 || q > all) return "선언할 수 없는 값이에요";
    if (st.bid && !(q > st.bid.q || (q === st.bid.q && f > st.bid.f))) return "앞 선언보다 높아야 해요";
    st.bid = { q, f, by: i }; (st.log ||= []).push(st.bid); st.turn = alive(st, i + 1); next(st, "play", 45000); return null;
  },
  timeout(st) {
    if (st.phase === "play") { this.act(st, st.turn, this.bot(st, st.turn)); return; }
    const left = st.cnt.filter(Boolean).length;
    if (left <= 1) { st.scores[st.cnt.findIndex(Boolean)] = st.out; st.over = true; return; }
    st.turn = alive(st, st.res.loser); st.round++; roll(st);
  },
  view: (st, i) => ({ phase: st.phase, round: st.round, turn: st.turn, bid: st.bid, log: st.log || [], cnt: st.cnt, all: st.phase === "reveal" ? st.dice : null, dice: st.dice[i] || [], res: st.phase === "reveal" ? st.res : null }),
  bot(st, i) {
    const mine = st.dice[i], rest = st.dice.flat().length - mine.length, est = (f) => mine.filter((d) => d === f || d === 1).length + rest / 3;
    if (st.lv === 2) {   // 어려움: 앞 선언이 맞을 확률과 내가 올릴 선언이 맞을 확률을 견준다. 남이 부른 눈은 조금 더 많다고 본다
      const have = (f) => mine.filter((d) => d === f || d === 1).length, heard = (f) => { const by = new Set(st.log.filter((x) => x.f === f && x.by !== i).map((x) => x.by)); return Math.min(rest, by.size * 0.7); };
      const p = (q, f) => { const need = q - have(f) - heard(f); return need <= 0 ? 1 : q - have(f) > rest ? 0 : tail(rest, Math.ceil(need)) * (Math.ceil(need) - need) + tail(rest, Math.floor(need)) * (1 - Math.ceil(need) + need) || tail(rest, need); };
      const max = rest + mine.length, opts = [2, 3, 4, 5, 6].flatMap((f) => { const q = !st.bid ? Math.max(1, have(f) + Math.floor(rest / 3)) : f > st.bid.f ? st.bid.q : st.bid.q + 1; return q > max ? [] : [{ q, f, p: p(q, f) }]; }).sort((a, b) => b.p - a.p || b.q - a.q);
      if (!st.bid) return { q: opts[0].q, f: opts[0].f };
      return !opts.length || 1 - p(st.bid.q, st.bid.f) > 0.35 + 0.65 * opts[0].p ? { call: true } : { q: opts[0].q, f: opts[0].f };
    } else if (st.lv === 0 && st.bid && Math.random() < 0.15) return { call: true };
    if (st.bid && (st.bid.q > est(st.bid.f) + 0.7 || st.bid.q >= st.dice.flat().length)) return { call: true };
    const f = [2, 3, 4, 5, 6].sort((a, b) => est(b) - est(a))[0];
    if (!st.bid) return { q: Math.max(1, Math.floor(est(f)) - ri(0, 1)), f };
    return f > st.bid.f ? { q: st.bid.q, f } : { q: st.bid.q + 1, f };
  },
});
const alive = (st, i) => { const n = st.cnt.length; i %= n; while (!st.cnt[i]) i = (i + 1) % n; return i; };
// 주사위 n개 중 k개 이상이 맞을 확률(한 개당 1/3)
const tail = (n, k) => { let s = 0, c = 1; for (let j = 0; j <= n; j++) { if (j >= k) s += c * (1 / 3) ** j * (2 / 3) ** (n - j); c = (c * (n - j)) / (j + 1); } return s; };
function roll(st) { st.log = []; st.dice = st.cnt.map((c) => Array.from({ length: c }, () => ri(1, 6)).sort()); st.bid = null; st.res = null; next(st, "play", 45000); }

// 얼음 깨기 (7×7)
const N = 7;
const around = (p) => { const r = Math.floor(p / N), c = p % N, o = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if ((a || b) && r + a >= 0 && r + a < N && c + b >= 0 && c + b < N) o.push((r + a) * N + c + b); return o; };
const free = (st, x) => !st.broken.includes(x) && !st.pos.includes(x);
const iceMoves = (st, i) => around(st.pos[i]).filter((x) => free(st, x));
// 내가 남보다 먼저 닿는 얼음 수 − 남이 먼저 닿는 얼음 수
function land(st, i) {
  const own = Array(N * N).fill(-1), shut = new Set([...st.broken, ...st.pos]); let q = st.pos.flatMap((p, k) => (p >= 0 ? [[p, k]] : [])), s = 0;
  while (q.length) {
    const nx = new Map(); for (const [p, k] of q) for (const x of around(p)) if (!shut.has(x) && own[x] < 0) nx.set(x, nx.has(x) && nx.get(x) !== k ? 9 : k);
    q = []; for (const [x, k] of nx) { own[x] = k; if (k !== 9) { q.push([x, k]); s += k === i ? 1 : -1; } }
  }
  return s;
}
function iceTurn(st, from) {      // 다음 차례를 찾는다. 움직일 곳이 없는 사람은 탈락
  const n = st.pos.length; let i = from % n;
  while (st.pos.filter((p) => p >= 0).length > 1) {
    if (st.pos[i] >= 0) { if (iceMoves(st, i).length) { st.turn = i; next(st, "play", 40000); return; } st.broken.push(st.pos[i]); st.pos[i] = -1; st.scores[i] = st.out++; }
    i = (i + 1) % n;
  }
  st.scores[st.pos.findIndex((p) => p >= 0)] = st.out; st.over = true; st.tick++;
}
const ice = turns({
  create(n, lv = 1) { const st = base(n); st.lv = lv; st.pos = (n === 2 ? [3, 45] : [3, 45, 21, 27].slice(0, n)); st.broken = []; st.out = 0; st.phase = "play"; iceTurn(st, ri(0, n - 1)); return st; },
  act(st, i, a) {
    if (!iceMoves(st, i).includes(a.to)) return "갈 수 없는 칸이에요";
    const b = int(a.brk), old = st.pos[i]; st.pos[i] = a.to;
    if (b == null || b < 0 || b >= N * N || !free(st, b)) { st.pos[i] = old; return "깰 수 없는 칸이에요"; }
    st.broken.push(b); st.lastBrk = b; iceTurn(st, i + 1); return null;
  },
  view: (st) => ({ phase: "play", turn: st.turn, pos: st.pos, broken: st.broken, last: st.lastBrk ?? null }),
  bot(st, i) {
    if (st.lv === 0 && Math.random() < 0.45) { const to = iceMoves(st, i), t = to[ri(0, to.length - 1)], s = { ...st, pos: st.pos.map((p, k) => (k === i ? t : p)) }, f = Array.from({ length: N * N }, (_, x) => x).filter((x) => free(s, x)); return { to: t, brk: f[ri(0, f.length - 1)] }; }
    let best = null, bs = -1e9; const foes = st.pos.flatMap((p, k) => (p >= 0 && k !== i ? [k] : [])), top = [];
    for (const to of iceMoves(st, i)) {
      const s2 = { ...st, pos: st.pos.map((p, k) => (k === i ? to : p)) };
      const cand = new Set(foes.flatMap((k) => iceMoves(s2, k))); if (!cand.size) cand.add(st.pos[i]);
      for (const brk of cand) {
        const s3 = { ...s2, broken: [...st.broken, brk] };
        let v = iceMoves(s3, i).length - 1.3 * Math.min(...foes.map((k) => iceMoves(s3, k).length)); if (st.lv === 2) { top.push([v + 0.6 * land(s3, i), to, brk, s3]); continue; }
        v += Math.random() * 0.5;
        if (v > bs) { bs = v; best = { to, brk }; }
      }
    }
    if (st.lv === 2) for (const [v0, to, brk, s3] of top.sort((a, b) => b[0] - a[0]).slice(0, 10)) {   // 어려움: 좋아 보이는 수마다 다음 상대의 가장 아픈 대답까지 본다
      let foe = i; do foe = (foe + 1) % st.pos.length; while (st.pos[foe] < 0);
      let worst = foe === i ? 0 : iceMoves(s3, foe).length ? 1e9 : 50;
      for (const t2 of iceMoves(s3, foe)) { const s4 = { ...s3, pos: s3.pos.map((p, k) => (k === foe ? t2 : p)) }; for (const b2 of iceMoves(s4, i)) { const s5 = { ...s4, broken: [...s4.broken, b2] }, m = iceMoves(s5, i).length; worst = Math.min(worst, m ? m - iceMoves(s5, foe).length + 0.6 * land(s5, i) : -50); } }
      if (worst === 1e9) worst = 20;
      const v = worst + 0.3 * v0 + Math.random() * 0.3; if (v > bs) { bs = v; best = { to, brk }; }
    }
    return best;
  },
});

// 줄 농사 (9×9)
const M = 9, DIR = [[0, 1], [1, 0], [1, 1], [1, -1]];
export function lineScore(b, w) {
  let s = 0; const at = (r, c) => r >= 0 && r < M && c >= 0 && c < M && b[r * M + c] === w;
  for (let r = 0; r < M; r++) for (let c = 0; c < M; c++) if (at(r, c)) for (const [a, d] of DIR) {
    if (at(r - a, c - d)) continue;
    let l = 1; while (at(r + a * l, c + d * l)) l++;
    if (l > 2) s += (l - 2) ** 2;
  }
  return s;
}
const gain = (st, x, w) => { const b = [...st.b]; const o = lineScore(b, w); b[x] = w; return (lineScore(b, w) - o) * (st.bonus.includes(x) ? 2 : 1); };
const rows = turns({
  create(n, lv = 1) { const st = base(2); st.lv = lv; st.b = Array(M * M).fill(-1); st.bonus = shuffle(st.b.map((_, i) => i)).slice(0, 6); st.left = [20, 20]; st.turn = ri(0, 1); st.last = null; next(st, "play", 40000); return st; },
  act(st, i, a) {
    const x = int(a.x); if (x == null || st.b[x] !== -1) return "놓을 수 없는 칸이에요";
    const g = gain(st, x, i); st.b[x] = i; st.scores[i] += g; st.last = x; st.lastGain = g; st.left[i]--; st.turn = 1 - i;
    if (!st.left[0] && !st.left[1]) st.over = true;
    next(st, "play", 40000); return null;
  },
  view: (st) => ({ phase: "play", turn: st.turn, b: st.b, bonus: st.bonus, left: st.left, last: st.last, lastGain: st.lastGain ?? 0 }),
  bot(st, i) {
    let best = 0, bs = -1;
    st.b.forEach((c, x) => {
      if (c !== -1) return;
      const r = Math.floor(x / M), k = x % M; let near = 0;
      for (const [a, d] of DIR) for (const s of [1, -1]) { const y = r + a * s, z = k + d * s; if (y >= 0 && y < M && z >= 0 && z < M && st.b[y * M + z] === i) near += 0.3; }
      const v = gain(st, x, i) + 0.9 * gain(st, x, 1 - i) + near + Math.random() * [7, 1, 0.1][st.lv ?? 1] - 0.03 * (Math.abs(r - 4) + Math.abs(k - 4)) + 1;
      if (v > bs) { bs = v; best = x; }
    });
    return { x: best };
  },
});

// 숫자 행군 (가로 5 × 세로 6). 말: [주인, 종류] 종류 0 = 왕
const W = 5, H = 6;
export function marchMoves(b, x) {
  const [o, k] = b[x], r = Math.floor(x / W), c = x % W, out = [];
  for (let a = -1; a < 2; a++) for (let d = -1; d < 2; d++) {
    if (!a && !d) continue;
    const dia = a && d; if (dia && k > 1) continue;
    for (let s = 1; s <= Math.max(1, k); s++) {
      const y = r + a * s, z = c + d * s; if (y < 0 || y >= H || z < 0 || z >= W) break;
      const t = b[y * W + z]; if (t && t[0] === o) break;
      out.push(y * W + z); if (t) break;
    }
  }
  return out;
}
const goal = (w) => (w === 0 ? 0 : H - 1);   // 0번은 아래에서 위로
function winner(b) {
  for (const w of [0, 1]) { const k = b.findIndex((p) => p && p[0] === w && p[1] === 0); if (k < 0) return 1 - w; if (Math.floor(k / W) === goal(w)) return w; }
  return -1;
}
const step = (b, f, t) => { const n = [...b]; n[t] = n[f]; n[f] = null; return n; };
const all = (b, w) => b.flatMap((p, f) => (p && p[0] === w ? marchMoves(b, f).map((t) => [f, t]) : []));
const worth = (b, w) => { const z = winner(b); if (z >= 0) return z === w ? 1000 : -1000; let v = 0; b.forEach((p, x) => { if (p) { const adv = p[1] === 0 ? Math.abs(Math.floor(x / W) - (H - 1 - goal(p[0]))) * 0.4 : 0; v += (p[0] === w ? 1 : -1) * (p[1] * 2 + 1 + adv); } }); return v; };
const deep = (b, w, d, al, be) => {   // 알파베타 탐색
  if (!d || winner(b) >= 0) return worth(b, w) * (1 + d / 10);
  for (const [f, t] of all(b, w)) { al = Math.max(al, -deep(step(b, f, t), 1 - w, d - 1, -be, -al)); if (al >= be) break; }
  return al;
};
const march = turns({
  create(n, lv = 1) {
    const st = base(2), line = [3, 1, 0, 1, 2]; st.b = Array(W * H).fill(null);
    line.forEach((k, c) => { st.b[(H - 1) * W + c] = [0, k]; st.b[W - 1 - c] = [1, k]; });
    st.turn = ri(0, 1); st.ply = 0; st.lv = lv; st.last = null; next(st, "play", 60000); return st;
  },
  act(st, i, a) {
    const f = int(a.f), p = f == null ? null : st.b[f];
    if (!p || p[0] !== i || !marchMoves(st.b, f).includes(a.t)) return "그렇게 움직일 수 없어요";
    st.b = step(st.b, f, a.t); st.last = [f, a.t]; st.ply++; st.turn = 1 - i;
    const w = winner(st.b), cnt = (z) => st.b.filter((q) => q && q[0] === z).length;
    if (w >= 0) { st.scores[w] = 1; st.over = true; }
    else if (st.ply >= 80 || !all(st.b, st.turn).length) { st.scores = [cnt(0), cnt(1)]; st.over = true; }
    next(st, "play", 60000); return null;
  },
  view: (st, i) => ({ phase: "play", turn: st.turn, b: st.b, last: st.last, ply: st.ply, moves: st.turn === i && !st.over ? Object.fromEntries(st.b.flatMap((p, x) => (p && p[0] === i ? [[x, marchMoves(st.b, x)]] : []))) : {} }),
  bot(st, i) {
    const lv = st.lv ?? 1, mv = all(st.b, i).sort((x, y) => (st.b[y[1]] ? 1 : 0) - (st.b[x[1]] ? 1 : 0)); let best = null, bs = -Infinity;
    if (lv === 0 && Math.random() < 0.3) { const [f, t] = mv[ri(0, mv.length - 1)]; return { f, t }; }
    for (const [f, t] of mv) { const v = -deep(step(st.b, f, t), 1 - i, lv + 1, -1e9, 0.5 - bs) + Math.random() * 0.4; if (v > bs) { bs = v; best = { f, t }; } }
    return best;
  },
});
export const TABLE = { auction, nerve, vault, alone, bluff, ice, rows, march };
