import { GAMES } from "../public/brain-meta.js";
import { RACE } from "./brain/race.js";
import { TABLE } from "./brain/table.js";
import { clean, cleanName } from "./text.js";

export const ENGINE = { ...RACE, ...TABLE };
const META = Object.assign(Object.create(null), Object.fromEntries(GAMES.map((g) => [g.id, g])));   // "constructor" 같은 이름이 게임으로 통하지 않게 프로토타입을 뺀다
const INTRO_MS = 120000, COUNT_MS = 3200, GRACE_MS = 6000, AWAY_MS = 60000, EMPTY_MS = 600000, AUTO_MS = 15000, HOST_MS = 8000;
const MAX_ROOM = 12;               // 관전자 포함
const BOT_NAMES = ["봇 하나", "봇 두리", "봇 세찬", "봇 네모", "봇 다솜", "봇 여울", "봇 일곱"];
const log = (ev, o = {}) => console.log(JSON.stringify({ ev: "brain." + ev, ...o }));

// 두뇌게임 방 하나. 규칙 판정과 숨은 정보는 모두 여기(서버)에만 있다.
export class Brain {
  constructor(ctx, env = {}) {
    this.ctx = ctx;
    this.pw = String(env.ADMIN_PW || "9537");   // 특별방과 같은 관리자 비밀번호
    this.tries = [];               // 비밀번호 오답 기록(문지기 인스턴스에서만 사용)
    this.s = { open: false, emptyAt: 0, game: "blocks", level: 1, phase: "lobby", people: [], seats: [], ready: [], st: null, endsAt: 0, tick: -1, hostId: null };
    this.ws = new Map();           // 사람 id -> WebSocket (id 는 다른 참가자에게 보내지 않는다)
    this.botTimer = null;
    this.awayTimer = this.hostTimer = null; this.bornAt = Date.now();
    this.offAt = new Map();        // 사람 id -> 끊긴 시각
    ctx.blockConcurrencyWhile(async () => { const s = await ctx.storage.get("state"); if (!s) return;
      this.s = { level: 1, ready: [], ...s };
      // 재시작하면 연결은 모두 끊긴 상태다. 돌아오는 사람만 다시 명단에 들어오고, 아무도 안 오면 방이 닫힌다
      if (this.idle() && this.s.open) { if (this.s.phase === "lobby") this.s.people = []; this.s.emptyAt ||= Date.now(); this.alarmSet(); }
    });
  }

  persist() { this.ctx.storage.put("state", this.s).catch((e) => log("persist.err", { e: String(e) })); }

  // 비밀번호 확인은 방 하나하나가 아니라 문지기 인스턴스 한 곳에서 한다(코드를 바꿔 가며 찍어 보는 것 방지)
  checkPw(pw, ip) {
    const now = Date.now(); this.tries = this.tries.filter((t) => now - t.at < 60000);
    if (this.tries.filter((t) => t.ip === ip).length >= 5 || this.tries.length >= 30) return { status: 429, msg: "시도가 너무 많아요. 잠시 후 다시 해 주세요." };
    if (typeof pw !== "string" || pw !== this.pw) { this.tries.push({ ip, at: now }); log("pw.bad"); return { status: 403, msg: "비밀번호가 틀렸어요" }; }
    return { status: 200 };
  }

  open(game) {
    const s = this.s; if (s.open || !META[game]) return false;
    Object.assign(s, { open: true, emptyAt: Date.now(), game, level: 1, phase: "lobby", people: [], seats: [], ready: [], st: null, endsAt: 0, tick: -1, hostId: null });
    log("open", { game }); this.alarmSet(); this.persist();
    return true;
  }

  async fetch(request) {
    const path = new URL(request.url).pathname;            // 아래 두 경로는 워커 내부에서만 부른다
    if (path === "/check") { const m = await request.json(); const r = this.checkPw(m.pw, m.ip); return Response.json(r, { status: r.status }); }
    if (path === "/open") return Response.json({ ok: this.open((await request.json()).game) });
    const [client, server] = Object.values(new WebSocketPair());
    server.accept();
    let id = null;
    server.addEventListener("message", (ev) => {
      if (typeof ev.data !== "string" || ev.data.length > 4000) return;
      let m; try { m = JSON.parse(ev.data); } catch { return; }
      if (!m || typeof m !== "object") return;
      if (m.t === "ping") { try { server.send('{"t":"pong"}'); } catch {} return; }
      if (!id) { if (m.t === "join") id = this.join(server, m); return; }
      if (this.ws.get(id) === server) this.message(id, m);
    });
    const leave = () => { if (id && this.ws.get(id) === server) { this.ws.delete(id); this.left(id); } };
    server.addEventListener("close", leave); server.addEventListener("error", leave);
    return new Response(null, { status: 101, webSocket: client });
  }

  join(ws, m) {
    const s = this.s, id = clean(m.id, 40), name = cleanName(m.name);
    if (!id) return null;
    if (!s.open) { try { ws.send(JSON.stringify({ t: "closed" })); ws.close(1000, "closed"); } catch {} return null; }   // 관리자가 만든 방만 입장 가능
    let p = s.people.find((x) => x.id === id);
    if (!p) {
      if (s.people.length >= MAX_ROOM) this.tidy();      // 나간 사람이 차지한 자리부터 비운다
      if (s.people.length >= MAX_ROOM) { try { ws.send(JSON.stringify({ t: "full" })); ws.close(1000, "full"); } catch {} return null; }
      s.people.push(p = { id, name });
    }
    p.name = name; s.emptyAt = 0; this.offAt.delete(id);
    const seat = s.seats.find((x) => x.id === id); if (seat) seat.name = name;
    const old = this.ws.get(id); this.ws.set(id, ws);
    if (old && old !== ws) { try { old.close(1000, "replaced"); } catch {} }
    this.alarmSet(); this.persist(); this.push(); this.bots();
    return id;
  }

  left(id) {
    const s = this.s;
    if (s.phase === "lobby" || !s.seats.some((x) => x.id === id)) s.people = s.people.filter((p) => p.id !== id);
    this.offAt.set(id, Date.now());
    if (!this.ws.size) { s.emptyAt = Date.now(); this.alarmSet(); }
    this.persist(); this.push(); this.away();
    if (s.phase === "intro") setTimeout(() => this.checkReady(), GRACE_MS + 20);   // 새로고침·순간 끊김이면 돌아올 시간을 준다
  }

  // 방장이 새로고침하거나 잠깐 끊겨도 8초 동안은 방장 자리를 비워 두고, 그 뒤에 접속해 있는 다음 사람에게 넘긴다
  hostFree() { return (this.offAt.get(this.s.hostId) ?? this.bornAt) + HOST_MS; }
  host() {
    const s = this.s;
    if (s.hostId && (this.ws.has(s.hostId) || Date.now() < this.hostFree())) return s.hostId;
    const next = s.people.find((p) => this.ws.has(p.id)); if (next) s.hostId = next.id;
    return (next || s.people[0])?.id;
  }

  message(id, m) {
    const s = this.s, host = this.host() === id;
    if (m.t === "leave") {       // 나가기를 직접 눌렀으면 기다리지 않고 방장을 넘긴다
      const w = this.ws.get(id); this.ws.delete(id); if (s.hostId === id) s.hostId = null; this.left(id);
      try { w.close(1000, "left"); } catch {} return;
    }
    if (m.t === "act") {
      const i = s.phase === "play" ? s.seats.findIndex((x) => x.id === id) : -1;
      if (i < 0) return;
      const err = ENGINE[s.game].act(s.st, i, m.a && typeof m.a === "object" ? m.a : {});
      if (err) { this.send(id, { t: "err", msg: err }); return; }
      this.after();
    } else if (m.t === "ready" && s.phase === "intro") {
      const i = s.seats.findIndex((x) => x.id === id);
      if (i >= 0 && !s.ready.includes(i)) s.ready.push(i);
      this.persist(); this.push(); this.checkReady();
    } else if (!host) return;
    else if (m.t === "pick" && this.idle() && META[m.game]) { s.game = m.game; s.phase = "lobby"; s.st = null; this.tidy(); this.persist(); this.push(); }
    else if (m.t === "level" && this.idle() && [0, 1, 2].includes(m.level)) { s.level = m.level; this.persist(); this.push(); }
    else if (m.t === "start" && this.idle()) this.start(!!m.skip);
    else if (m.t === "go" && s.phase === "intro") this.count();
    else if (m.t === "stop" && m.phase != null && m.phase !== s.phase) return;   // 확인 창을 띄운 사이 게임이 끝났으면 결과 화면을 지우지 않는다
    else if (m.t === "stop" && s.phase !== "lobby") { s.phase = "lobby"; s.st = null; s.endsAt = 0; this.tidy(); this.after(); }
  }

  idle() { return this.s.phase === "lobby" || this.s.phase === "over"; }

  // 접속이 끊긴 사람을 명단에서 뺀다. 진행 중인 게임의 참가자 자리는 돌아올 수 있게 남긴다
  tidy() { const s = this.s, keep = !this.idle(); s.people = s.people.filter((p) => this.ws.has(p.id) || (keep && s.seats.some((x) => x.id === p.id))); }

  // 시작 → 규칙 설명(intro) → 3초 세기(count) → 게임(play). 다시 하기는 설명을 건너뛴다
  start(skip) {
    const s = this.s, g = META[s.game];
    this.tidy();
    s.seats = s.people.slice(0, g.max).map((p) => ({ id: p.id, name: p.name }));
    for (let k = 0; s.seats.length < g.min; k++) s.seats.push({ bot: true, name: BOT_NAMES[k] });
    s.st = null; s.ready = [];
    if (skip) { this.count(); return; }
    s.phase = "intro"; s.endsAt = Date.now() + INTRO_MS;
    this.after();
  }

  checkReady() {   // 접속해 있는 참가자가 모두 준비하면 바로 시작
    const s = this.s; if (s.phase !== "intro") return;
    const need = s.seats.flatMap((x, i) => (!x.bot && (this.ws.has(x.id) || Date.now() - (this.offAt.get(x.id) ?? 0) < GRACE_MS) ? [i] : []));
    if (need.length && need.every((i) => s.ready.includes(i))) this.count();
  }

  count() { this.s.phase = "count"; this.s.endsAt = Date.now() + COUNT_MS; this.after(); }

  begin() {
    const s = this.s;
    s.st = ENGINE[s.game].create(s.seats.length, s.level); s.phase = "play"; s.tick = -1;
    log("start", { game: s.game, level: s.level, seats: s.seats.length });
    this.after();
  }

  // 상태가 바뀐 뒤 공통 처리: 종료 확인, 제한시간 갱신, 저장, 전송, 봇 차례
  after() {
    const s = this.s;
    if (s.phase === "play") {
      if (s.st.over) { s.phase = "over"; s.endsAt = 0; log("over", { game: s.game }); }
      else if (s.tick !== s.st.tick) { s.tick = s.st.tick; s.endsAt = Date.now() + s.st.clock; }
    }
    this.alarmSet(); this.persist(); this.push(); this.bots();
  }

  alarmSet() {
    const s = this.s; let at = this.idle() ? (s.open && !this.ws.size ? (s.emptyAt || Date.now()) + EMPTY_MS : 0) : s.endsAt;
    if (s.phase === "play" && s.game === "chosung" && s.st.phase === "play" && Date.now() < s.st.t0 + s.st.clock / 2) at = s.st.t0 + s.st.clock / 2;   // 힌트 공개 시점
    (at ? this.ctx.storage.setAlarm(at) : this.ctx.storage.deleteAlarm()).catch(() => {});
  }

  async alarm() {
    const s = this.s;
    if (!this.ws.size) {           // 모두 나간 방: 1분 뒤 게임은 정리하고, 10분 동안 아무도 없으면 방을 닫는다
      s.emptyAt ||= Date.now();
      if (!this.idle() && Date.now() < s.emptyAt + AWAY_MS - 50) { this.ctx.storage.setAlarm(s.emptyAt + AWAY_MS).catch(() => {}); this.persist(); return; }   // 새로고침일 수 있으니 잠시 멈춰 둔다
      if (!this.idle()) { s.phase = "lobby"; s.st = null; s.endsAt = 0; s.people = []; }
      if (this.idle() && Date.now() >= s.emptyAt + EMPTY_MS - 50) { s.open = false; s.phase = "lobby"; s.st = null; s.people = []; log("close"); }
      this.alarmSet(); this.persist(); return;
    }
    if (this.idle()) return;
    if (Date.now() < s.endsAt - 50) { this.alarmSet(); this.push(); return; }
    if (s.phase === "intro") { this.count(); return; }
    if (s.phase === "count") { this.begin(); return; }
    ENGINE[s.game].timeout(s.st);
    this.after();
  }

  // 나간 지 15초가 넘은 사람만 남았으면 제한시간까지 기다리지 않고 시간이 다 된 것으로 처리한다
  away() {
    clearTimeout(this.awayTimer);
    const s = this.s; if (s.phase !== "play" || !this.ws.size) return;
    const wait = ENGINE[s.game].pending(s.st).map((i) => s.seats[i]);
    if (!wait.length || wait.some((x) => x.bot || this.ws.has(x.id))) return;
    const at = Math.max(...wait.map((x) => (this.offAt.get(x.id) ?? this.bornAt) + AUTO_MS)), tick = s.st.tick;
    this.awayTimer = setTimeout(() => {
      if (s !== this.s || s.phase !== "play" || s.st.tick !== tick || !this.ws.size) return;
      ENGINE[s.game].timeout(s.st); this.after();
    }, Math.max(900, at - Date.now()));
  }

  bots() {
    this.away();
    clearTimeout(this.botTimer);
    const s = this.s; if (s.phase !== "play") return;
    const e = ENGINE[s.game], who = () => e.pending(s.st).filter((i) => s.seats[i].bot);
    if (!who().length) return;
    this.botTimer = setTimeout(() => {
      if (s !== this.s || s.phase !== "play") return;
      const i = who()[0]; if (i == null) return;
      const err = e.act(s.st, i, e.bot(s.st, i));
      if (err) { log("bot.err", { game: s.game, err }); return; }   // 제한시간이 지나면 자동 진행된다
      this.after();
    }, META[s.game].kind === "board" || s.game === "bluff" ? 900 : 250);
  }

  send(id, o) { try { this.ws.get(id)?.send(JSON.stringify(o)); } catch {} }

  push() {
    const s = this.s, host = this.host();
    if (host && !this.ws.has(host) && this.ws.size) { clearTimeout(this.hostTimer); this.hostTimer = setTimeout(() => { this.push(); this.persist(); }, Math.max(0, this.hostFree() - Date.now()) + 20); }
    const on = s.phase !== "lobby", live = !!s.st && on, e = ENGINE[s.game];
    const wait = s.phase === "play" ? e.pending(s.st) : [];
    const list = on ? s.seats : s.people;
    for (const id of this.ws.keys()) {
      const seat = on ? s.seats.findIndex((x) => x.id === id) : -1;
      this.send(id, { t: "state", game: s.game, level: s.level, phase: s.phase, host: host === id, seat, now: Date.now(), endsAt: s.endsAt, tick: s.tick, watchers: on ? s.people.filter((p) => !s.seats.some((x) => x.id === p.id)).length : 0,
        players: list.map((p, i) => ({ name: p.name, bot: !!p.bot, me: p.id === id, host: p.id === host, online: !!p.bot || this.ws.has(p.id), score: live ? s.st.scores[i] : 0, ready: !!p.bot || s.ready.includes(i), wait: wait.includes(i) })),
        v: live ? e.view(s.st, seat) : null });
    }
  }
}
