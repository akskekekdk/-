import { GAMES, KINDS } from "/brain-meta.js";
import { DRAW } from "/brain-draw.js";
const $ = (s) => document.querySelector(s), META = Object.fromEntries(GAMES.map((g) => [g.id, g]));
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
let pid = store.get("brPid"); if (!pid) { pid = crypto.randomUUID(); store.set("brPid", pid); }
$("#name").value = store.get("slName") || "";

let room = null, ws = null, st = null, offset = 0, retry = 0, wantGame = null, L = {}, Lkey = "", drawn = "";
const act = (a) => send({ t: "act", a });
const send = (o) => { if (ws?.readyState === 1) ws.send(JSON.stringify(o)); else toast("연결이 끊겼어요. 다시 연결하는 중…"); };
let tt; function toast(m) { $("#toast").textContent = m; $("#toast").style.display = "block"; clearTimeout(tt); tt = setTimeout(() => ($("#toast").style.display = "none"), 2400); }

$("#list").innerHTML = Object.entries(KINDS).map(([k, t]) => `<h2>${t}</h2><div class="cards">${GAMES.filter((g) => g.kind === k).map((g) => `<button class="gcard" data-g="${g.id}"><b>${g.icon} ${g.name}</b><span>${g.desc}</span><small>${players(g)}</small></button>`).join("")}</div>`).join("");
function players(g) { return g.min === g.max ? `${g.min}명` : `${g.min}–${g.max}명`; }
document.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => enter(Array.from(crypto.getRandomValues(new Uint8Array(5)), (x) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[x % 32]).join(""), b.dataset.g)));
$("#join").onclick = () => { const c = $("#code").value.toUpperCase().replace(/[^A-Z0-9]/g, ""); if (c) enter(c); else toast("방 코드를 입력해 주세요"); };
$("#code").onkeydown = (e) => { if (e.key === "Enter") $("#join").click(); };

function enter(code, game) {
  const name = $("#name").value.trim();
  if (!name) { toast("닉네임을 먼저 입력해 주세요"); $("#name").focus(); return; }
  store.set("slName", name); room = code; wantGame = game || null;
  history.replaceState(null, "", "/brain?room=" + code);
  $("#home").style.display = "none"; $("#room").style.display = "block"; $("#stage").innerHTML = '<p class="mut">연결 중…</p>';
  connect();
}
function connect() {
  const mine = room, w = (ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws-brain?room=${mine}`));
  w.onopen = () => w.send(JSON.stringify({ t: "join", id: pid, name: $("#name").value.trim(), game: wantGame }));
  w.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.t === "err") toast(m.msg);
    else if (m.t === "full") { room = null; toast("방이 가득 찼어요"); home(); }
    else if (m.t === "state") { retry = 0; st = m; offset = m.now - Date.now(); render(); }
  };
  w.onclose = (e) => {
    if (w !== ws || room !== mine) return;
    if (e.reason === "replaced") { room = null; toast("다른 탭에서 이 방에 접속했어요"); home(); return; }
    setTimeout(() => { if (w === ws && room === mine) connect(); }, Math.min(8000, 600 * 2 ** retry++));
  };
}
setInterval(() => { if (ws?.readyState === 1) ws.send('{"t":"ping"}'); }, 25000);
function home() { const w = ws; ws = null; room = null; st = null; drawn = ""; w?.close(); history.replaceState(null, "", "/brain"); $("#room").style.display = "none"; $("#home").style.display = "block"; }
$("#back").onclick = () => { if (st?.phase !== "play" || st.seat < 0 || confirm("게임이 진행 중이에요. 나갈까요?")) home(); };
$("#stop").onclick = () => { if (st?.phase !== "play" || confirm("게임을 끝내고 대기실로 돌아갈까요?")) send({ t: "stop" }); };
$("#link").onclick = async () => { const u = location.origin + "/brain?room=" + room; try { await navigator.clipboard.writeText(u); toast("링크를 복사했어요"); } catch { prompt("링크를 복사하세요", u); } };

function render() {
  const g = META[st.game], v = st.v;
  $("#title").textContent = `${g.icon} ${g.name}`; $("#rnd").textContent = v?.round && st.phase === "play" ? (v.rounds ? `${v.round}/${v.rounds}` : `${v.round}라운드`) : "";
  $("#stop").style.display = st.host && st.phase !== "lobby" ? "" : "none";
  $("#people").innerHTML = st.players.map((p, i) => `<div class="p ${p.me ? "me" : ""} ${p.online ? "" : "off"}" ${g.kind === "board" && st.phase !== "lobby" ? `style="border-left-color:var(--s${i})"` : ""}><span class="n">${p.host ? "👑 " : p.bot ? "🤖 " : ""}${esc(p.name)}</span>${st.phase === "play" ? `<i>${p.wait ? "생각 중" : v.phase === "play" && g.kind === "race" ? "완료" : ""}</i>` : ""}${st.phase !== "lobby" ? `<b>${p.score}</b>` : ""}</div>`).join("") + (st.watchers ? `<div class="mut">관전 ${st.watchers}명</div>` : "");
  const sig = JSON.stringify([st.phase, st.game, st.host, st.seat, v, st.phase === "lobby" && st.players.length, st.phase === "over" && st.players]);
  if (sig === drawn) return;                       // 남의 상태만 바뀌면 입력 중인 화면을 건드리지 않는다
  drawn = sig;
  const key = [st.game, st.phase, v?.phase, st.tick].join(); if (key !== Lkey) { Lkey = key; L = {}; }
  const el = $("#stage");
  if (st.phase === "lobby") return lobby(el, g);
  redraw();
}
function redraw() {
  if (!st?.v) return;
  const el = $("#stage"), focus = document.activeElement?.id, seat = st.seat, v = st.v;
  const name = (i) => (i === seat ? "나" : esc(st.players[i].name));
  DRAW[st.game](el, v, { L, act, seat, name, redraw, toast, over: st.phase === "over", n: st.players.length, can: st.phase === "play" && seat >= 0 });
  if (st.phase === "over") over(el); else if (seat < 0) el.insertAdjacentHTML("afterbegin", '<p class="mut">관전 중입니다. 다음 판부터 참여할 수 있어요.</p>');
  if (focus) document.getElementById(focus)?.focus();
}
function lobby(el, g) {
  const n = st.players.length, bots = Math.max(0, g.min - n);
  el.innerHTML = `<p class="big">${g.icon} ${g.name}</p><p class="mut">${g.desc} · ${players(g)}</p><ul class="rules">${g.rules.map((r) => `<li>${r}</li>`).join("")}</ul>
  <p>방 코드 <b class="big">${esc(room)}</b></p>${n > g.max ? `<p class="mut">먼저 들어온 ${g.max}명이 참여하고 나머지는 관전합니다.</p>` : ""}
  ${st.host ? `<button id="go" class="acc" style="min-width:220px;padding:14px">${bots ? `컴퓨터 ${bots}명과 시작` : "시작"}</button><div class="row c"><label for="sel" class="mut">다른 게임</label><select id="sel" style="padding:9px;background:#141a21;color:#fff;border:1px solid #2e3844;font:inherit">${GAMES.map((x) => `<option value="${x.id}" ${x === g ? "selected" : ""}>${x.name}</option>`).join("")}</select></div>` : '<p class="mut">방장이 시작하기를 기다리고 있어요.</p>'}`;
  if (st.host) { $("#go").onclick = () => send({ t: "start" }); $("#sel").onchange = (e) => send({ t: "pick", game: e.target.value }); }
}
function over(el) {
  const s = st.players.map((p) => ({ ...p })).sort((a, b) => b.score - a.score), top = s[0].score, win = s.filter((p) => p.score === top);
  const title = s.length === 1 ? `최종 ${top}점` : win.length > 1 ? "무승부!" : `🏆 ${esc(win[0].name)} 승리!`;
  el.insertAdjacentHTML("afterbegin", `<p class="big">${title}</p>${st.host ? '<div class="row c"><button id="again" class="acc">한 판 더</button><button id="lob">대기실로</button></div>' : '<p class="mut">방장이 다음 판을 고르고 있어요.</p>'}`);
  if (st.host) { $("#again").onclick = () => send({ t: "start" }); $("#lob").onclick = () => send({ t: "stop" }); }
}
setInterval(() => {
  const c = $("#clock"); if (!st?.endsAt || st.phase !== "play") { c.textContent = ""; return; }
  const s = Math.max(0, Math.ceil((st.endsAt - Date.now() - offset) / 1000)); c.textContent = s; c.classList.toggle("low", s <= 5);
}, 200);
fetch("/version.json", { cache: "no-store" }).then((r) => r.json()).then((v) => ($("#ver").textContent = v.version)).catch(() => {});
const q = new URLSearchParams(location.search).get("room"); if (q) { $("#code").value = q.toUpperCase().slice(0, 6); if ($("#name").value) $("#join").click(); }
