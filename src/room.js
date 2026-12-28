import { DurableObject } from "cloudflare:workers";
import { generate, verify, MIN_SIZE, MAX_SIZE, hId, vId } from "./puzzle.js";
import { num, clean, cleanName, cleanId, newPub, pub8, forMe } from "./text.js";

export const MAX_PLAYERS = 40;
const GRACE_MS = 30 * 60e3;       // keep an empty room (and its puzzle) this long so reconnects resume
const HOST_GRACE_MS = 8000;
const BEAT_MS = 5 * 60e3;         // 사람이 있는 동안에도 알람을 걸어 둔다: 재시작으로 연결이 모두 사라진 방을 깨워 목록에서 지운다
const PRUNE_MS = 120000;          // an unsolved player who stays offline this long disappears from the list
const log = (ev, d = {}) => console.log(JSON.stringify({ ev, ...d }));

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.players = new Map(); // id -> {id,name,lines,solvedAt,ws,joinedAt}
    this.phase = "lobby";
    this.puzzle = null;
    this.startedAt = 0;
    this.round = 0;
    this.hostId = null;
    this.code = "";
    this.lastPub = "";
    this.listed = null;       // 목록에 올라 있는 인원(모르면 null)
    this.emptyAt = 0;
    this.hostLeftAt = 0;
    this.pubOf = new Map();   // id -> 공개용 값. 명단에서 빠졌다 돌아와도 같은 값을 써야 채팅 기록의 "내 말"이 이어진다
    this.chat = [];   // recent chat messages
    this.hintOn = false; this.hintSet = false;   // 방을 만들 때 정하는 힌트방 옵션
    // survive Durable Object eviction (e.g. everyone refreshes at once)
    ctx.blockConcurrencyWhile(async () => {
      const d = await ctx.storage.get("state");
      if (!d) return;
      this.phase = d.phase; this.puzzle = d.puzzle; this.round = d.round;
      this.startedAt = d.startedAt; this.hostId = d.hostId; this.code = d.code || ""; this.hintOn = !!d.hintOn; this.hintSet = !!d.hintSet; this.chat = d.chat || [];
      for (const p of d.players) this.players.set(p.id, { ...p, pub: this.pub(p.id, p.pub), ws: null, offlineAt: p.offlineAt || Date.now() });
      this.emptyAt = d.emptyAt || Date.now(); this.hostLeftAt = Date.now();
      this.persist(); this.scheduleAlarm();   // 비기 시작한 시각을 남겨야 다시 깨어나도 정리 시점이 밀리지 않는다
      log("restore", { room: this.code, phase: this.phase, round: this.round, players: this.players.size, emptyForMs: Date.now() - this.emptyAt });
    });
  }

  pub(id, old) { if (!this.pubOf.has(id)) this.pubOf.set(id, old || newPub()); return this.pubOf.get(id); }

  persist() {
    this.ctx.storage.put("state", {
      phase: this.phase, puzzle: this.puzzle, round: this.round, startedAt: this.startedAt,
      hostId: this.hostId, code: this.code, emptyAt: this.emptyAt, hintOn: this.hintOn, hintSet: this.hintSet, chat: this.chat,
      players: [...this.players.values()].map((p) => ({ id: p.id, pub: p.pub, name: p.name, lines: p.lines, solvedAt: p.solvedAt, joinedAt: p.joinedAt, offlineAt: p.offlineAt, gaveUp: !!p.gaveUp, hint: p.hint || null })),
    }).catch((e) => log("persist.err", { e: String(e) }));
  }

  setAlarmIn(ms) { this.ctx.storage.setAlarm(Date.now() + ms).catch(() => {}); }

  // one alarm serves three timers: host seat grace, offline-player pruning, empty-room cleanup
  scheduleAlarm() {
    const now = Date.now();
    const online = [...this.players.values()].filter((p) => p.ws).length;
    let at = Infinity;
    if (!online) at = Math.min(at, this.emptyAt + GRACE_MS); else at = now + BEAT_MS;
    if (!online && this.listed !== 0) at = Math.min(at, now + PRUNE_MS);   // 빈 방인데 목록에 아직 남아 있을 수 있다(재시작·갱신 실패)
    if (online && !this.players.get(this.hostId)?.ws) at = Math.min(at, this.hostLeftAt + HOST_GRACE_MS);
    for (const p of this.players.values()) if (!p.ws && p.solvedAt == null) at = Math.min(at, (p.offlineAt || now) + PRUNE_MS);
    if (at < Infinity) this.ctx.storage.setAlarm(Math.max(at, now + 500)).catch(() => {});
  }

  async alarm() {
    const now = Date.now();
    let changed = false;
    for (const [id, p] of this.players) {
      if (!p.ws && p.solvedAt == null && now - (p.offlineAt || 0) >= PRUNE_MS) { this.players.delete(id); changed = true; log("prune", { room: this.code, id: id.slice(0, 6) }); }
    }
    const online = [...this.players.values()].filter((p) => p.ws);
    if (!online.length) {
      if (now - this.emptyAt >= GRACE_MS) {
        log("cleanup", { room: this.code, phase: this.phase, round: this.round });
        this.players.clear(); this.pubOf.clear(); this.phase = "lobby"; this.puzzle = null; this.hostId = null; this.lastPub = ""; this.chat = []; this.hintOn = false; this.hintSet = false;
        await this.ctx.storage.deleteAll();
        return;
      }
    } else if (!this.players.get(this.hostId)?.ws) {
      this.hostId = online[0].id;
      log("host.reassign", { room: this.code, host: this.hostId.slice(0, 6) });
      changed = true;
    }
    if (changed) { this.persist(); this.broadcast(); } else this.publish();
    this.scheduleAlarm();
  }

  publish() {
    if (!this.code) return;
    const online = [...this.players.values()].filter((p) => p.ws).length;
    const body = JSON.stringify({
      code: this.code, host: this.players.get(this.hostId)?.name || "", count: online,
      max: MAX_PLAYERS, phase: this.phase, size: this.puzzle?.w || null, hint: this.hintOn,
    });
    if (body === this.lastPub) return;
    this.lastPub = body;
    const fail = () => { if (this.lastPub === body) { this.lastPub = ""; this.listed = null; } };   // 다음 알람 때 다시 보낸다
    this.listed = online;
    try {
      const lobby = this.env.LOBBY.get(this.env.LOBBY.idFromName("main"));
      this.ctx.waitUntil(lobby.fetch("https://lobby/update", { method: "POST", body }).then((r) => { if (r && r.ok === false) fail(); }, fail));
    } catch { fail(); }
  }

  async fetch(request) {
    this.code = request.headers.get("x-room-code") || this.code;
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.accept();
    let me = null;

    server.addEventListener("message", (ev) => {
      if (typeof ev.data !== "string" || ev.data.length > 20000) return;
      let m;
      try { m = JSON.parse(ev.data); } catch { return; }
      if (!m || typeof m !== "object") return;
      if (m.t === "ping") { try { server.send('{"t":"pong"}'); } catch {} return; }
      if (!me) {
        if (m.t !== "join") return;
        const id = cleanId(m.id);
        const name = cleanName(m.name);
        if (!this.hintSet) { this.hintSet = true; this.hintOn = !!m.hint; }   // 방을 처음 만든 사람이 정한다
        const existing = this.players.get(id);
        if (!existing && [...this.players.values()].filter((p) => p.ws).length >= MAX_PLAYERS) {
          log("full", { room: this.code });
          server.send(JSON.stringify({ t: "full", max: MAX_PLAYERS }));
          server.close(1000, "full");
          return;
        }
        if (existing?.ws && existing.ws !== server) { try { existing.ws.close(1000, "replaced"); } catch {} }
        me = existing || { id, pub: this.pub(id), lines: 0, solvedAt: null, joinedAt: Date.now() };
        me.name = name;
        me.ws = server;
        me.offlineAt = 0;
        this.players.set(id, me);
        const h = this.players.get(this.hostId);
        if (!this.hostId || (!h?.ws && Date.now() - this.hostLeftAt > HOST_GRACE_MS)) this.hostId = id;
        this.emptyAt = 0; this.persist(); this.scheduleAlarm();
        log("join", { room: this.code, id: id.slice(0, 6), name, again: !!existing, phase: this.phase, round: this.round, online: [...this.players.values()].filter((p) => p.ws).length });
        server.send(JSON.stringify({ t: "hello", id }));
        server.send(forMe(me, JSON.stringify({ t: "chatlog", msgs: this.chat })));
        this.broadcast();
        if (me.hint && this.phase === "playing") server.send(JSON.stringify({ t: "hint", round: this.round, ...me.hint }));
        if (me.gaveUp && this.phase === "playing" && this.puzzle?.solution) server.send(JSON.stringify({ t: "answer", round: this.round, edges: this.puzzle.solution }));
        return;
      }
      // 확인 창을 띄워 둔 사이나 연타 중에 문제가 바뀌었으면, 지난 문제를 두고 한 행동은 버린다(round 를 보내지 않는 옛 화면은 그대로 받는다)
      if (m.round != null && num(m.round) !== this.round) return;
      switch (m.t) {
        case "giveup":
          if (this.phase !== "playing" || me.solvedAt != null) return;
          if (!this.puzzle?.solution) { server.send(JSON.stringify({ t: "noanswer" })); return; }
          me.gaveUp = true; this.persist();
          log("giveup", { room: this.code, id: me.id.slice(0, 6), round: this.round });
          server.send(JSON.stringify({ t: "answer", round: this.round, edges: this.puzzle.solution }));
          this.broadcast();
          break;
        case "hint": {   // 2x2 칸 영역 힌트: 영역 안쪽과 경계(바깥 둘레)의 선 12개가 정답인지 알려준다. 라운드마다 1인 1회.
          if (!this.hintOn || this.phase !== "playing" || me.solvedAt != null || me.gaveUp || me.hint || !this.puzzle?.solution) return;
          const { w: W, h: H } = this.puzzle, r = num(m.r), c = num(m.c);
          if (W < 2 || H < 2 || r < 0 || c < 0 || r > H - 2 || c > W - 2) return;
          const sol = new Set(this.puzzle.solution), ids = [];
          for (let i = 0; i <= 2; i++) for (let j = 0; j < 2; j++) ids.push(hId(W, r + i, c + j));
          for (let i = 0; i < 2; i++) for (let j = 0; j <= 2; j++) ids.push(vId(W, H, r + i, c + j));
          me.hint = { r, c, edges: ids.map((id) => [id, sol.has(id) ? 1 : 0]) };
          this.persist();
          log("hint", { room: this.code, id: me.id.slice(0, 6), round: this.round, r, c });
          server.send(JSON.stringify({ t: "hint", round: this.round, ...me.hint }));
          break;
        }
        case "start":
          if (me.id !== this.hostId) return;
          log("start", { room: this.code, by: me.id.slice(0, 6), size: m.size, prevRound: this.round, players: this.players.size });
          this.start(m.size);
          break;
        case "progress":
          if (this.phase === "playing" && me.solvedAt == null && !me.gaveUp) {
            me.lines = Math.max(0, Math.min(1000, num(m.lines)));
            this.broadcast();
          }
          break;
        case "submit":
          if (this.phase !== "playing" || me.solvedAt != null || me.gaveUp || !Array.isArray(m.edges)) return;
          if (verify(this.puzzle, m.edges)) {
            me.solvedAt = Date.now() - this.startedAt;
            this.persist();
            this.broadcast();
          } else {
            if (!m.auto) server.send(JSON.stringify({ t: "wrong" }));
          }
          break;
        case "chat": {
          const now = Date.now();
          if (now - (me.lastChat || 0) < 700) return;           // rate limit
          const text = clean(m.text, 200);
          if (!text) return;
          me.lastChat = now;
          const msg = { t: "chat", p: pub8(me), n: me.name, x: text, at: now };
          this.chat.push(msg);
          if (this.chat.length > 60) this.chat.shift();
          this.persist();
          log("chat", { room: this.code, id: me.id.slice(0, 6), len: text.length, online: [...this.players.values()].filter((p) => p.ws).length });
          const out = JSON.stringify({ ...msg, k: clean(m.k, 12) });
          for (const pl of this.players.values()) { try { pl.ws?.send(forMe(pl, out)); } catch {} }
          break;
        }
        case "lobby":
          if (me.id === this.hostId) { this.phase = "lobby"; this.puzzle = null; this.persist(); this.broadcast(); }
          break;
      }
    });

    const leave = (ev) => {
      if (!me || me.ws !== server) return;
      log("leave", { room: this.code, id: me.id.slice(0, 6), code: ev?.code, reason: ev?.reason, wasClean: ev?.wasClean, phase: this.phase, lines: me.lines });
      me.ws = null;
      // drop offline players unless they're mid-round with progress
      if (this.phase === "lobby" || me.solvedAt == null && me.lines === 0 && !me.gaveUp && !me.hint) this.players.delete(me.id);
      if (this.hostId === me.id) this.hostLeftAt = Date.now();
      me.offlineAt = Date.now();
      const online = [...this.players.values()].filter((p) => p.ws).length;
      if (!online) { this.emptyAt = Date.now(); this.persist(); }
      this.scheduleAlarm();
      this.broadcast();
    };
    server.addEventListener("close", leave);
    server.addEventListener("error", leave);

    return new Response(null, { status: 101, webSocket: client });
  }

  start(size) {
    size = num(size);
    if (size < MIN_SIZE || size > MAX_SIZE) size = 11;
    this.puzzle = generate(size, true);
    this.phase = "playing";
    this.round++;
    this.startedAt = Date.now();
    for (const [id, p] of this.players) { if (!p.ws) this.players.delete(id); else { p.lines = 0; p.solvedAt = null; p.gaveUp = false; p.hint = null; } }
    this.persist();
    this.broadcast();
  }

  broadcast() {
    this.publish();
    const players = [...this.players.values()]
      .sort((a, b) => a.joinedAt - b.joinedAt)
      .map((p) => ({ id: p.pub, name: p.name, lines: p.lines, solvedAt: p.solvedAt, online: !!p.ws, g: !!p.gaveUp }));
    const base = { t: "state", phase: this.phase, round: this.round, hostId: this.players.get(this.hostId)?.pub ?? null,
      startedAt: this.startedAt, now: Date.now(), max: MAX_PLAYERS, hint: this.hintOn, players };
    if (this.phase === "playing") { const { solution, ...pz } = this.puzzle; base.puzzle = pz; }
    const msg = JSON.stringify(base);
    for (const p of this.players.values()) { try { p.ws?.send(forMe(p, msg)); } catch {} }
  }
}
