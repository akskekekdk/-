import { generateRound, NDIFF } from "./spotgen.js";

const MAX_PLAYERS = 40;
const MEM_MS = 180000;   // 그림 보여주는 시간 3분
const FIND_MS = 60000;   // 찾는 시간 1분
const HIT_TOL = 12;

const log = (ev, o = {}) => console.log(JSON.stringify({ ev: "jan." + ev, ...o }));
const clean = (s, n) => String(s ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);

// 1월 방: 관리자가 비밀번호로 열면 입장 가능. 틀린그림찾기 라운드를 진행하고 점수를 누적한다.
export class Jan {
  constructor(ctx, env) {
    this.ctx = ctx; this.env = env;
    this.fast = !!env.SPOT_FAST;               // 로컬 테스트용 단축 모드
    this.memMs = this.fast ? 5000 : MEM_MS;
    this.findMs = this.fast ? 6000 : FIND_MS;
    this.pw = String(env.ADMIN_PW || "9537");
    this.s = { open: false, total: 3, round: 0, phase: "idle", endsAt: 0, findStart: 0, orig: null, mod: null, diffs: null, paused: false, remain: 0, pausedAt: 0, scoreOn: true, scored: true, hintOn: false };
    this.af = new Set();        // 관리자가 직접 찾아본 정답(점수 없음)
    this.players = new Map();   // id -> player
    this.waiting = new Map();   // ws -> {id,name}  (방이 열리기 전에 접속한 사람)
    this.admins = new Set();
    this.badAt = [];
    ctx.blockConcurrencyWhile(async () => {
      const d = await ctx.storage.get("state");
      if (!d) return;
      Object.assign(this.s, d.s);
      for (const p of d.players) this.players.set(p.id, { ...p, ws: null });
      log("restore", { phase: this.s.phase, round: this.s.round, players: this.players.size });
    });
  }

  persist() {
    this.ctx.storage.put("state", {
      s: this.s,
      players: [...this.players.values()].map(({ ws, lastClick, lastFlag, ...p }) => p),
    }).catch((e) => log("persist.err", { e: String(e) }));
  }

  online() { return [...this.players.values()].filter((p) => p.ws).length; }

  async fetch(request) {
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.accept();
    let me = null;
    const send = (o) => { try { server.send(JSON.stringify(o)); } catch {} };

    server.addEventListener("message", (ev) => {
      let m;
      try { m = JSON.parse(ev.data); } catch { return; }
      if (m.t === "admin") { this.tryAdmin(server, m.pw); return; }
      if (this.admins.has(server)) { this.adminMsg(server, m); return; }
      if (!me) {
        if (m.t !== "join") return;
        const id = clean(m.id, 40) || crypto.randomUUID();
        const name = clean(m.name, 12) || "익명";
        if (!this.s.open) {                       // 관리자가 열기 전에는 입장 불가
          send({ t: "closed" });
          try { server.close(1000, "closed"); } catch {}
          return;
        }
        me = this.doJoin(server, id, name);
        return;
      }
      switch (m.t) {
        case "click": this.click(me, m, send); break;
        case "flag": this.flag(me, m.why); break;
        case "hint": this.hint(me, m, send); break;
      }
    });

    const leave = () => {
      this.waiting.delete(server);
      this.admins.delete(server);
      if (me && me.ws === server) { me.ws = null; me.offlineAt = Date.now(); this.broadcast(); }
    };
    server.addEventListener("close", leave);
    server.addEventListener("error", leave);

    return new Response(null, { status: 101, webSocket: client });
  }

  doJoin(ws, id, name) {
    const existing = this.players.get(id);
    if (!existing && this.online() >= MAX_PLAYERS) {
      try { ws.send(JSON.stringify({ t: "full", max: MAX_PLAYERS })); ws.close(1000, "full"); } catch {}
      return null;
    }
    if (existing?.ws && existing.ws !== ws) { try { existing.ws.close(1000, "replaced"); } catch {} }
    const p = existing || { id, total: 0, timeSum: 0, cur: { found: [], wrong: 0, lastHit: 0 }, last: null, cap: 0, blur: 0, joinedAt: Date.now() };
    p.name = name; p.ws = ws; p.offlineAt = 0;
    this.players.set(id, p);
    log("join", { id: id.slice(0, 6), name, again: !!existing, phase: this.s.phase, online: this.online() });
    try { ws.send(JSON.stringify({ t: "hello", id })); } catch {}
    this.sendPhaseData(ws, p);
    this.persist();
    this.broadcast();
    return p;
  }

  tryAdmin(ws, pw) {
    const now = Date.now();
    this.badAt = this.badAt.filter((t) => now - t < 60000);
    const send = (o) => { try { ws.send(JSON.stringify(o)); } catch {} };
    if (this.badAt.length >= 5) { send({ t: "admin", ok: false, msg: "시도가 너무 많아요. 잠시 후 다시 해 주세요." }); return; }
    if (String(pw) !== this.pw) { this.badAt.push(now); log("admin.bad"); send({ t: "admin", ok: false, msg: "비밀번호가 틀렸어요" }); return; }
    this.admins.add(ws);
    log("admin.ok");
    send({ t: "admin", ok: true });
    this.sendPhaseData(ws, null);
    this.broadcast();
  }

  adminMsg(ws, m) {
    const s = this.s;
    switch (m.t) {
      case "open":
        s.open = !!m.value;
        if (!s.open && (s.phase === "memorize" || s.phase === "find")) this.abort();
        log("open", { open: s.open });
        if (!s.open) {                            // 닫으면 참가자는 모두 내보낸다(점수는 유지)
          for (const p of this.players.values()) {
            if (p.ws) { try { p.ws.send(JSON.stringify({ t: "closed" })); p.ws.close(1000, "closed"); } catch {} p.ws = null; p.offlineAt = Date.now(); }
          }
        }
        this.persist(); this.broadcast();
        break;
      case "click": this.adminClick(ws, m); break;
      case "pause": this.pause(); break;
      case "resume": this.resume(); break;
      case "peek": if (s.diffs && (s.phase === "memorize" || s.phase === "find")) { try { ws.send(JSON.stringify({ t: "reveal", round: s.round, orig: s.orig, mod: s.mod, diffs: s.diffs, peek: true })); } catch {} } break;
      case "peekoff": this.sendPhaseData(ws, null); break;
      case "hintmode":
        if (s.phase !== "memorize" && s.phase !== "find") { s.hintOn = !!m.value; log("hintmode", { on: s.hintOn }); this.persist(); this.broadcast(); }
        break;
      case "scoring":
        if (s.phase === "idle" || s.phase === "memorize" || s.phase === "find") { s.scoreOn = !!m.value; log("scoring", { on: s.scoreOn }); this.persist(); this.broadcast(); }
        break;
      case "redo":
        if (!s.open) break;
        if (s.phase === "memorize" || s.phase === "find") { this.abort(); this.startRound(); log("redo"); }
        else if (s.phase === "result" && s.round > 0) {
          for (const p of this.players.values()) { if (p.last) { p.total -= p.last.score; p.timeSum -= p.lastTime || 0; p.last = null; p.lastTime = 0; } }
          s.round--; s.phase = "idle"; this.startRound(); log("redo.result");
        }
        break;
      case "config":
        s.total = Math.max(Math.max(1, s.round), Math.min(30, Number(m.total) | 0 || s.total));
        this.persist(); this.broadcast();
        break;
      case "start":
        if (s.open && ["idle", "result", "final"].includes(s.phase) && s.round < s.total) this.startRound();
        break;
      case "skip":
        if (s.phase === "memorize") this.toFind();
        else if (s.phase === "find") this.finish();
        break;
      case "abort": if (s.phase === "memorize" || s.phase === "find") { this.abort(); this.persist(); this.broadcast(); } break;
      case "final":
        if (s.phase === "result") { s.phase = "final"; this.persist(); this.broadcast(); }
        break;
      case "reset":
        s.round = 0; s.phase = "idle"; s.paused = false; this.af.clear(); s.orig = s.mod = s.diffs = null; s.endsAt = 0;
        for (const [id, p] of this.players) {
          if (!p.ws) this.players.delete(id);
          else { p.total = 0; p.timeSum = 0; p.last = null; p.cap = 0; p.blur = 0; p.cur = { found: [], wrong: 0, lastHit: 0 }; }
        }
        this.sendAll({ t: "scene", round: 0, kind: "none" });
        for (const p of this.players.values()) this.sendMine(p);
        log("reset");
        this.persist(); this.broadcast();
        break;
    }
  }

  startRound() {
    const s = this.s;
    const g = generateRound();
    s.round++; s.phase = "memorize"; s.orig = g.orig; s.mod = g.mod; s.diffs = g.diffs;
    s.endsAt = Date.now() + this.memMs; s.findStart = 0; s.paused = false; s.scored = s.scoreOn; this.af.clear();
    for (const [id, p] of this.players) {
      if (!p.ws && p.total === 0 && !p.last) { this.players.delete(id); continue; }
      p.cur = { found: [], wrong: 0, lastHit: 0 };
    }
    log("round.start", { round: s.round, total: s.total, players: this.players.size });
    this.sendAll({ t: "scene", round: s.round, kind: "orig", scene: s.orig });
    for (const p of this.players.values()) this.sendMine(p);
    this.schedule(); this.persist(); this.broadcast();
  }

  toFind() {
    const s = this.s;
    s.phase = "find"; s.endsAt = Date.now() + this.findMs; s.findStart = Date.now(); s.paused = false;
    this.sendAll({ t: "scene", round: s.round, kind: "mod", scene: s.mod });
    this.schedule(); this.persist(); this.broadcast();
  }

  finish() {
    const s = this.s;
    for (const p of this.players.values()) {
      const found = p.cur.found.length, wrong = p.cur.wrong;
      const score = s.scoreOn ? Math.max(0, found - wrong) : 0;
      const add = s.scoreOn ? (found ? p.cur.lastHit : this.findMs) : 0;
      p.total += score; p.timeSum += add; p.lastTime = add;
      p.last = { found, wrong, score };
    }
    s.scored = s.scoreOn; s.paused = false;
    s.phase = "result"; s.endsAt = 0;
    log("round.end", { round: s.round, top: this.ranked().slice(0, 3).map((p) => [p.name, p.total]) });
    this.sendAll({ t: "reveal", round: s.round, orig: s.orig, mod: s.mod, diffs: s.diffs });
    this.schedule(); this.persist(); this.broadcast();
  }

  abort() {
    const s = this.s;
    s.round = Math.max(0, s.round - 1); s.phase = "idle"; s.endsAt = 0; s.paused = false; this.af.clear(); s.orig = s.mod = s.diffs = null;
    for (const p of this.players.values()) p.cur = { found: [], wrong: 0, lastHit: 0 };
    this.sendAll({ t: "scene", round: s.round, kind: "none" });
    log("abort");
    this.schedule();
  }

  pause() {
    const s = this.s;
    if (s.paused || !(s.phase === "memorize" || s.phase === "find")) return;
    s.paused = true; s.remain = Math.max(0, s.endsAt - Date.now()); s.pausedAt = Date.now(); s.endsAt = 0;
    log("pause", { phase: s.phase, remain: s.remain });
    this.schedule(); this.persist(); this.broadcast();
  }

  resume() {
    const s = this.s;
    if (!s.paused) return;
    const now = Date.now();
    s.paused = false; s.endsAt = now + s.remain;
    if (s.phase === "find") s.findStart += now - s.pausedAt;
    log("resume", { phase: s.phase });
    this.schedule(); this.persist(); this.broadcast();
  }

  adminClick(ws, m) {
    const s = this.s;
    const send = (o) => { try { ws.send(JSON.stringify(o)); } catch {} };
    if (s.phase !== "find" || !s.diffs) return;
    const x = Number(m.x), y = Number(m.y);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    for (let i = 0; i < s.diffs.length; i++) {
      for (const g of s.diffs[i].regions) {
        if (Math.hypot(g.x - x, g.y - y) <= Math.max(g.r, 18) + HIT_TOL) {
          if (this.af.has(i)) { send({ t: "dup", idx: i }); return; }
          this.af.add(i);
          send({ t: "hit", idx: i, found: this.af.size, regions: s.diffs[i].regions, note: s.diffs[i].note });
          return;
        }
      }
    }
    send({ t: "miss", wrong: 0 });
  }

  schedule() {
    const s = this.s;
    if ((s.phase === "memorize" || s.phase === "find") && s.endsAt) this.ctx.storage.setAlarm(s.endsAt).catch(() => {});
    else this.ctx.storage.deleteAlarm().catch(() => {});
  }

  async alarm() {
    const s = this.s;
    if (!s.endsAt) return;
    if (Date.now() < s.endsAt - 100) { this.schedule(); return; }
    if (s.phase === "memorize") this.toFind();
    else if (s.phase === "find") this.finish();
  }

  click(p, m, send) {
    const s = this.s;
    if (s.phase !== "find" || s.paused || Date.now() > s.endsAt + 600) return;
    const now = Date.now();
    if (now - (p.lastClick || 0) < 120) return;
    p.lastClick = now;
    const x = Number(m.x), y = Number(m.y);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    for (let i = 0; i < s.diffs.length; i++) {
      for (const g of s.diffs[i].regions) {
        if (Math.hypot(g.x - x, g.y - y) <= Math.max(g.r, 18) + HIT_TOL) {
          if (p.cur.found.includes(i)) { send({ t: "dup", idx: i }); return; }
          p.cur.found.push(i); p.cur.lastHit = now - s.findStart;
          send({ t: "hit", idx: i, found: p.cur.found.length, regions: s.diffs[i].regions, note: s.diffs[i].note });
          this.broadcast();
          this.persist();
          return;
        }
      }
    }
    p.cur.wrong++;
    send({ t: "miss", wrong: p.cur.wrong });
    this.persist();
    this.sendAdm();
  }

  // 힌트: 그림을 2x2 로 나눈 구역 하나를 골라 그 구역(경계에 걸친 것 포함)의 틀린 곳 위치를 알려준다. 라운드마다 1인 1회.
  hint(p, m, send) {
    const s = this.s;
    if (!s.hintOn || s.phase !== "find" || s.paused || p.cur.hint) return;
    const q = Number(m.q) | 0;
    if (q < 0 || q > 3) return;
    const x0 = (q % 2) * 480, y0 = Math.floor(q / 2) * 320, x1 = x0 + 480, y1 = y0 + 320;
    const items = [];
    s.diffs.forEach((d, idx) => {
      if (p.cur.found.includes(idx)) return;
      let touch = false, inside = false;
      for (const g of d.regions) {
        const rr = Math.max(g.r, 18);
        if (g.x + rr >= x0 && g.x - rr <= x1 && g.y + rr >= y0 && g.y - rr <= y1) {
          touch = true;
          if (g.x - rr >= x0 && g.x + rr <= x1 && g.y - rr >= y0 && g.y + rr <= y1) inside = true;
        }
      }
      if (touch) items.push({ idx, regions: d.regions, edge: !inside });
    });
    p.cur.hint = { q, items };
    log("hint", { id: p.id.slice(0, 6), q, n: items.length });
    send({ t: "hint", ...p.cur.hint });
    this.persist();
  }

  flag(p, why) {
    const s = this.s;
    if (s.phase !== "memorize" && s.phase !== "find") return;
    const now = Date.now();
    if (now - (p.lastFlag || 0) < 1500) return;
    p.lastFlag = now;
    if (why === "cap") p.cap++; else if (why === "blur") p.blur++; else return;
    log("flag", { id: p.id.slice(0, 6), name: p.name, why, round: s.round, phase: s.phase });
    this.persist();
    this.sendAdm();
  }

  ranked() {
    return [...this.players.values()].sort((a, b) => b.total - a.total || a.timeSum - b.timeSum || a.joinedAt - b.joinedAt);
  }

  stateMsg() {
    const s = this.s;
    const showFound = s.phase === "find" || s.phase === "result" || s.phase === "final";
    return {
      t: "state", open: s.open, total: s.total, round: s.round, phase: s.phase, endsAt: s.endsAt, paused: s.paused, remain: s.remain, scoreOn: s.scoreOn, scored: s.scored, hintOn: s.hintOn, now: Date.now(), max: MAX_PLAYERS, ndiff: NDIFF,
      players: this.ranked().map((p) => ({ id: p.id, name: p.name, total: p.total, online: !!p.ws,
        found: showFound ? p.cur.found.length : 0, last: s.phase === "result" || s.phase === "final" ? p.last : null })),
    };
  }

  admMsg() {
    const o = {};
    for (const p of this.players.values()) o[p.id] = { cap: p.cap, blur: p.blur, wrong: p.cur.wrong };
    return { t: "adm", players: o, waiting: this.waiting.size };
  }

  sendAdm() {
    if (!this.admins.size) return;
    const msg = JSON.stringify(this.admMsg());
    for (const w of this.admins) { try { w.send(msg); } catch {} }
  }

  sendAll(o) {
    const msg = JSON.stringify(o);
    for (const p of this.players.values()) { try { p.ws?.send(msg); } catch {} }
    for (const w of this.admins) { try { w.send(msg); } catch {} }
  }

  sendMine(p) {
    try { p.ws?.send(JSON.stringify({ t: "mine", round: this.s.round, found: p.cur.found, wrong: p.cur.wrong, hint: p.cur.hint || null })); } catch {}
  }

  sendPhaseData(ws, p) {
    const s = this.s, send = (o) => { try { ws.send(JSON.stringify(o)); } catch {} };
    if (s.phase === "memorize" && s.orig) send({ t: "scene", round: s.round, kind: "orig", scene: s.orig });
    else if (s.phase === "find" && s.mod) send({ t: "scene", round: s.round, kind: "mod", scene: s.mod });
    else if ((s.phase === "result" || s.phase === "final") && s.mod) send({ t: "reveal", round: s.round, orig: s.orig, mod: s.mod, diffs: s.diffs });
    else send({ t: "scene", round: s.round, kind: "none" });
    if (p) send({ t: "mine", round: s.round, found: p.cur.found, wrong: p.cur.wrong, hint: p.cur.hint || null });
    else if (s.phase === "find") send({ t: "mine", round: s.round, found: [...this.af], wrong: 0 });
  }

  broadcast() {
    const msg = JSON.stringify(this.stateMsg());
    for (const p of this.players.values()) { try { p.ws?.send(msg); } catch {} }
    for (const w of this.waiting.keys()) { try { w.send(msg); } catch {} }
    for (const w of this.admins) { try { w.send(msg); } catch {} }
    this.sendAdm();
  }
}
