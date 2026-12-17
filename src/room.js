import { DurableObject } from "cloudflare:workers";
import { generate, verify, MIN_SIZE, MAX_SIZE } from "./puzzle.js";

export const MAX_PLAYERS = 40;

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.players = new Map(); // id -> {id,name,pct,solvedAt,ws,joinedAt}
    this.phase = "lobby";
    this.puzzle = null;
    this.startedAt = 0;
    this.round = 0;
    this.hostId = null;
    this.code = "";
    this.lastPub = "";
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
        me = existing || { id, pct: 0, solvedAt: null, joinedAt: Date.now() };
        me.name = name;
        me.ws = server;
        this.players.set(id, me);
        if (!this.hostId || !this.players.get(this.hostId)?.ws) this.hostId = id;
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
            me.pct = Math.max(0, Math.min(99, Number(m.pct) | 0));
            this.broadcast();
          }
          break;
        case "submit":
          if (this.phase !== "playing" || me.solvedAt != null || !Array.isArray(m.edges)) return;
          if (verify(this.puzzle, m.edges)) {
            me.solvedAt = Date.now() - this.startedAt;
            me.pct = 100;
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
      if (this.phase === "lobby" || me.solvedAt == null && me.pct === 0) this.players.delete(me.id);
      if (this.hostId === me.id) {
        const next = [...this.players.values()].find((p) => p.ws);
        this.hostId = next ? next.id : null;
      }
      if (![...this.players.values()].some((p) => p.ws)) {
        this.players.clear(); this.phase = "lobby"; this.puzzle = null; this.hostId = null;
      }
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
    for (const p of this.players.values()) { p.pct = 0; p.solvedAt = null; }
    this.broadcast();
  }

  broadcast() {
    this.publish();
    const players = [...this.players.values()]
      .sort((a, b) => a.joinedAt - b.joinedAt)
      .map((p) => ({ id: p.id, name: p.name, pct: p.pct, solvedAt: p.solvedAt, online: !!p.ws }));
    const base = { t: "state", phase: this.phase, round: this.round, hostId: this.hostId,
      startedAt: this.startedAt, now: Date.now(), max: MAX_PLAYERS, players };
    if (this.phase === "playing") base.puzzle = this.puzzle;
    const msg = JSON.stringify(base);
    for (const p of this.players.values()) { try { p.ws?.send(msg); } catch {} }
  }
}
