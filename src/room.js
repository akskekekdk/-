import { DurableObject } from "cloudflare:workers";
import { generate, verify, MIN_SIZE, MAX_SIZE } from "./puzzle.js";

export const MAX_PLAYERS = 40;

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
    this.emptyAt = 0;
    this.hostLeftAt = 0;
    // survive Durable Object eviction (e.g. everyone refreshes at once)
    ctx.blockConcurrencyWhile(async () => {
      const d = await ctx.storage.get("state");
      if (!d) return;
      this.phase = d.phase; this.puzzle = d.puzzle; this.round = d.round;
      this.startedAt = d.startedAt; this.hostId = d.hostId; this.code = d.code || "";
      for (const p of d.players) this.players.set(p.id, { ...p, ws: null });
      this.emptyAt = Date.now(); this.hostLeftAt = Date.now();
    });
  }

  persist() {
    this.ctx.storage.put("state", {
      phase: this.phase, puzzle: this.puzzle, round: this.round, startedAt: this.startedAt,
      hostId: this.hostId, code: this.code,
      players: [...this.players.values()].map((p) => ({ id: p.id, name: p.name, lines: p.lines, solvedAt: p.solvedAt, joinedAt: p.joinedAt })),
    }).catch(() => {});
  }

  setAlarmIn(ms) { this.ctx.storage.setAlarm(Date.now() + ms).catch(() => {}); }

  // keep the room (and the host seat) for a short while so a page refresh resumes seamlessly
  async alarm() {
    const online = [...this.players.values()].filter((p) => p.ws);
    if (!online.length) {
      const left = 90000 - (Date.now() - this.emptyAt);
      if (left > 1000) { this.setAlarmIn(left); return; }
      this.players.clear(); this.phase = "lobby"; this.puzzle = null; this.hostId = null; this.lastPub = "";
      await this.ctx.storage.deleteAll();
      return;
    }
    if (!this.players.get(this.hostId)?.ws) {
      this.hostId = online[0].id;
      this.persist();
      this.broadcast();
    }
  }

  publish() {
    if (!this.code) return;
    const online = [...this.players.values()].filter((p) => p.ws).length;
    const body = JSON.stringify({
      code: this.code, host: this.players.get(this.hostId)?.name || "", count: online,
      max: MAX_PLAYERS, phase: this.phase, size: this.puzzle?.w || null,
    });
    if (body === this.lastPub) return;
    this.lastPub = body;
    try {
      const lobby = this.env.LOBBY.get(this.env.LOBBY.idFromName("main"));
      this.ctx.waitUntil(lobby.fetch("https://lobby/update", { method: "POST", body }).catch(() => {}));
    } catch {}
  }

  async fetch(request) {
    this.code = request.headers.get("x-room-code") || this.code;
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.accept();
    let me = null;

    server.addEventListener("message", (ev) => {
      let m;
      try { m = JSON.parse(ev.data); } catch { return; }
      if (!me) {
        if (m.t !== "join") return;
        const id = String(m.id || "").slice(0, 40) || crypto.randomUUID();
        const name = String(m.name || "익명").trim().slice(0, 12) || "익명";
        const existing = this.players.get(id);
        if (!existing && this.players.size >= MAX_PLAYERS) {
          server.send(JSON.stringify({ t: "full", max: MAX_PLAYERS }));
          server.close(1000, "full");
          return;
        }
        if (existing?.ws && existing.ws !== server) { try { existing.ws.close(1000, "replaced"); } catch {} }
        me = existing || { id, lines: 0, solvedAt: null, joinedAt: Date.now() };
        me.name = name;
        me.ws = server;
        this.players.set(id, me);
        const h = this.players.get(this.hostId);
        if (!this.hostId || (!h?.ws && Date.now() - this.hostLeftAt > 8000)) this.hostId = id;
        server.send(JSON.stringify({ t: "hello", id }));
        this.broadcast();
        return;
      }
      switch (m.t) {
        case "start":
          if (me.id !== this.hostId) return;
          this.start(m.size);
          break;
        case "progress":
          if (this.phase === "playing" && me.solvedAt == null) {
            me.lines = Math.max(0, Math.min(1000, Number(m.lines) | 0));
            this.broadcast();
          }
          break;
        case "submit":
          if (this.phase !== "playing" || me.solvedAt != null || !Array.isArray(m.edges)) return;
          if (verify(this.puzzle, m.edges)) {
            me.solvedAt = Date.now() - this.startedAt;
            this.persist();
            this.broadcast();
          } else {
            if (!m.auto) server.send(JSON.stringify({ t: "wrong" }));
          }
          break;
        case "lobby":
          if (me.id === this.hostId) { this.phase = "lobby"; this.puzzle = null; this.broadcast(); }
          break;
      }
    });

    const leave = () => {
      if (!me || me.ws !== server) return;
      me.ws = null;
      // drop offline players unless they're mid-round with progress
      if (this.phase === "lobby" || me.solvedAt == null && me.lines === 0) this.players.delete(me.id);
      if (this.hostId === me.id) this.hostLeftAt = Date.now();
      const online = [...this.players.values()].filter((p) => p.ws).length;
      if (!online) { this.emptyAt = Date.now(); this.persist(); this.setAlarmIn(90000); }
      else if (!this.players.get(this.hostId)?.ws) this.setAlarmIn(8000);
      this.broadcast();
    };
    server.addEventListener("close", leave);
    server.addEventListener("error", leave);

    return new Response(null, { status: 101, webSocket: client });
  }

  start(size) {
    size = Number(size) | 0;
    if (size < MIN_SIZE || size > MAX_SIZE) size = 10;
    this.puzzle = generate(size);
    this.phase = "playing";
    this.round++;
    this.startedAt = Date.now();
    for (const p of this.players.values()) { p.lines = 0; p.solvedAt = null; }
    this.persist();
    this.broadcast();
  }

  broadcast() {
    this.publish();
    const players = [...this.players.values()]
      .sort((a, b) => a.joinedAt - b.joinedAt)
      .map((p) => ({ id: p.id, name: p.name, lines: p.lines, solvedAt: p.solvedAt, online: !!p.ws }));
    const base = { t: "state", phase: this.phase, round: this.round, hostId: this.hostId,
      startedAt: this.startedAt, now: Date.now(), max: MAX_PLAYERS, players };
    if (this.phase === "playing") base.puzzle = this.puzzle;
    const msg = JSON.stringify(base);
    for (const p of this.players.values()) { try { p.ws?.send(msg); } catch {} }
  }
}
