import { GAMES, KINDS } from "/brain-meta.js";
import { DRAW } from "/brain-draw.js";
import { drawGuide } from "/brain-guide.js";
const $ = (s) => document.querySelector(s), META = Object.fromEntries(GAMES.map((g) => [g.id, g]));
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
let pid = store.get("brPid"); if (!pid) { pid = crypto.randomUUID(); store.set("brPid", pid); }
$("#name").value = store.get("slName") || "";

let room = null, ws = null, st = null, offset = 0, retry = 0, L = {}, Lkey = "", drawn = "";
const LEVEL = ["쉬움", "보통", "어려움"];
// ---- 효과음(파일 없이 합성) ----
let mute = store.get("brMute") === "1", ac = null, prev = {}, lastTick = 0;
function beep(notes, type = "triangle", vol = 0.09) {
  if (mute) return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume();
    notes.forEach(([f, at, len]) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); });
  } catch {}
}
const SND = { tap: () => beep([[520, 0, 0.05]], "sine", 0.05), good: () => beep([[523, 0, 0.12], [659, 0.09, 0.12], [784, 0.18, 0.22]]), bad: () => beep([[220, 0, 0.16], [165, 0.13, 0.25]]), turn: () => beep([[660, 0, 0.1], [880, 0.11, 0.16]]), tick: () => beep([[900, 0, 0.04]], "square", 0.03), go: () => beep([[880, 0, 0.3]]), win: () => beep([[523, 0, 0.14], [659, 0.13, 0.14], [784, 0.26, 0.14], [1047, 0.39, 0.5]]) };
const muteUi = () => { $("#mute").textContent = mute ? "🔇" : "🔊"; $("#mute").setAttribute("aria-label", mute ? "소리 켜기" : "소리 끄기"); };
$("#mute").onclick = () => { mute = !mute; store.set("brMute", mute ? "1" : "0"); muteUi(); SND.tap(); }; muteUi();
$("#stage").addEventListener("click", (e) => { if (e.target.closest("button")) SND.tap(); });
// ---- 규칙 창: 게임 도중에도 볼 수 있다 ----
$("#help").onclick = () => { if (!st) return; drawGuide($("#gbox"), META[st.game], { page: 0 }); $("#gdlg").showModal(); };
$("#gclose").onclick = () => $("#gdlg").close();
$("#gdlg").onclick = (e) => { if (e.target === $("#gdlg")) $("#gdlg").close(); };
let page = { page: 0 };
// 서버의 답이 오기 전에는 같은 행동을 다시 보내지 않는다(연속 클릭 방지). 보냈으면 true
let busy = 0;
const act = (a) => { if (Date.now() < busy) return false; if (!send({ t: "act", a })) return false; busy = Date.now() + 3000; return true; };
const send = (o) => { if (ws?.readyState === 1) { ws.send(JSON.stringify(o)); return true; } toast("연결이 끊겼어요. 다시 연결하는 중…"); return false; };
let tt; function toast(m) { $("#toast").textContent = m; $("#toast").style.display = "block"; clearTimeout(tt); tt = setTimeout(() => ($("#toast").style.display = "none"), 2400); }

$("#list").innerHTML = Object.entries(KINDS).map(([k, t]) => `<h2>${t}</h2><div class="cards">${GAMES.filter((g) => g.kind === k).map((g) => `<button class="gcard" data-g="${g.id}"><b>${g.icon} ${g.name}</b><span>${g.desc}</span><small>${players(g)}</small></button>`).join("")}</div>`).join("");
function players(g) { return g.min === g.max ? `${g.min}명` : `${g.min}–${g.max}명`; }
// 방 만들기: 관리자 비밀번호를 서버가 확인하고 방 코드를 내준다
let picked = null;
document.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => {
  if (!needName()) return;
  picked = b.dataset.g; $("#pwt").textContent = META[picked].name + " 방 만들기"; $("#pw").value = ""; $("#pwm").textContent = ""; $("#pwd").showModal(); $("#pw").focus();
}));
$("#pwx").onclick = () => $("#pwd").close();
$("#pwf").onsubmit = async (e) => {
  e.preventDefault(); if (!$("#pw").value) return; $("#pwo").disabled = true; $("#pwm").textContent = "";
  try {
    const r = await fetch("/api/brain-create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ pw: $("#pw").value, game: picked }) }), m = await r.json();
    if (r.ok) { if ($("#pwd").open) { $("#pwd").close(); enter(m.code); } } else { $("#pwm").textContent = m.msg; $("#pw").select(); }
  } catch { $("#pwm").textContent = "연결하지 못했어요. 다시 시도해 주세요."; }
  $("#pwo").disabled = false;
};
function needName() { if ($("#name").value.trim()) return true; toast("닉네임을 먼저 입력해 주세요"); $("#name").focus(); return false; }
$("#join").onclick = () => { const c = $("#code").value.toUpperCase().replace(/[^A-Z0-9]/g, ""); if (c) enter(c); else toast("방 코드를 입력해 주세요"); };
$("#code").onkeydown = (e) => { if (e.key === "Enter") $("#join").click(); };

function enter(code) {
  const name = $("#name").value.trim();
  if (!needName()) return;
  store.set("slName", name); room = code;
  history.replaceState(null, "", "/brain?room=" + code);
  $("#home").style.display = "none"; $("#room").style.display = "block"; $("#stage").innerHTML = '<p class="mut">연결 중…</p>';
  connect();
}
let pingAt = 0, lag = 0;            // 서버 소식이 오는 데 걸리는 시간(왕복의 절반). 남은 시간을 실제보다 길게 보여 주지 않게 한다
let heard = 0;                       // 마지막으로 서버 소식을 들은 시각
const net = (on) => ($("#net").style.display = on ? "block" : "none");
function connect() {
  heard = Date.now();
  const mine = room, w = (ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws-brain?room=${mine}`));
  w.onopen = () => { ping(); w.send(JSON.stringify({ t: "join", id: pid, name: $("#name").value.trim() })); };
  w.onmessage = (e) => {
    if (w !== ws) return;                        // 떠난 방의 늦은 소식은 버린다
    const m = JSON.parse(e.data); heard = Date.now(); if (m.t !== "pong") busy = 0;
    if (m.t === "pong") { const x = Math.min(2000, (heard - pingAt) / 2); offset += x - lag; lag = x; }
    else if (m.t === "err") toast(m.msg);
    else if (m.t === "closed") { room = null; toast("열려 있지 않은 방이에요. 관리자가 방을 만들어야 들어갈 수 있어요."); home(); }
    else if (m.t === "full") { room = null; toast("방이 가득 찼어요"); home(); }
    else if (m.t === "state") { retry = 0; net(false); st = m; offset = m.now - Date.now() + lag; render(); }
  };
  w.onclose = (e) => {
    if (w !== ws || room !== mine) return;
    if (e.reason === "replaced") { room = null; toast("다른 탭에서 이 방에 접속했어요"); home(); return; }
    net(true); busy = 0;
    setTimeout(() => { if (w === ws && room === mine) connect(); }, Math.min(8000, 600 * 2 ** retry++));
  };
}
// 끊겼다는 신호 없이 멈춘 연결(와이파이 전환 등)도 알아채고 다시 붙는다
const ping = () => { if (ws?.readyState === 1) { pingAt = Date.now(); ws.send('{"t":"ping"}'); } };
function relink() { const w = ws; net(true); busy = 0; connect(); try { w.close(); } catch {} }
setInterval(() => { if (!room || !ws) return; const q = Date.now() - heard; if (q > 30000 && ws.readyState < 2) relink(); else if (q > 14000) ping(); }, 5000);
const wake = () => { if (!room || document.hidden || Date.now() - heard < 5000) return; const w = ws, t = heard; ping(); setTimeout(() => { if (room && w === ws && heard === t && w.readyState < 2) relink(); }, 4000); };
document.addEventListener("visibilitychange", wake); addEventListener("online", wake);
function home() { $("#gdlg").close(); net(false); busy = 0; delete document.body.dataset.kind; const w = ws; ws = null; room = null; st = null; drawn = ""; if (w?.readyState === 1) w.send('{"t":"leave"}'); w?.close(); history.replaceState(null, "", "/brain"); $("#room").style.display = "none"; $("#home").style.display = "block"; }
$("#back").onclick = () => { if (!st || st.phase === "lobby" || st.phase === "over" || st.seat < 0 || confirm("게임이 진행 중이에요. 나갈까요?")) home(); };
$("#stop").onclick = () => { const phase = st?.phase; if (phase !== "play" || confirm("게임을 끝내고 대기실로 돌아갈까요?")) send({ t: "stop", phase }); };
$("#link").onclick = async () => { const u = location.origin + "/brain?room=" + room; try { await navigator.clipboard.writeText(u); toast("링크를 복사했어요"); } catch { prompt("링크를 복사하세요", u); } };

function render() {
  const g = META[st.game], v = st.v;
  $("#title").textContent = `${g.icon} ${g.name}`; $("#rnd").textContent = v?.round && st.phase === "play" ? (v.rounds ? `${v.round}/${v.rounds}` : `${v.round}라운드`) : "";
  $("#stop").style.display = st.host && st.phase !== "lobby" ? "" : "none";
  $("#people").innerHTML = st.players.map((p, i) => `<div class="p ${p.me ? "me" : ""} ${p.online ? "" : "off"}" ${g.kind === "board" && st.phase !== "lobby" ? `style="border-left-color:var(--s${i})"` : ""}><span class="n">${p.host ? "👑 " : p.bot ? "🤖 " : ""}${esc(p.name)}</span>${st.phase === "play" ? `<i>${!p.online ? "자리 비움" : p.wait ? "생각 중" : v.phase === "play" && g.kind === "race" ? "완료" : ""}</i>` : ""}${st.phase === "intro" ? `<i>${p.ready ? "✅ 준비" : "읽는 중"}</i>` : ""}${st.v ? `<b>${p.score}</b>` : ""}</div>`).join("") + (st.watchers ? `<div class="mut">관전 ${st.watchers}명</div>` : "");
  document.body.dataset.kind = g.kind; sounds(v);
  const sig = JSON.stringify([st.phase, st.game, st.level, st.phase === "intro" && st.players, st.host, st.seat, v, st.phase === "lobby" && st.players.length, st.phase === "over" && st.players]);
  const key = [st.game, st.phase, v?.phase, st.tick].join();
  if (composing && key === Lkey) { later = true; return; }   // 한글 조합 중에는 입력칸을 갈아 끼우지 않는다
  if (sig === drawn) return;                       // 남의 상태만 바뀌면 입력 중인 화면을 건드리지 않는다
  drawn = sig;
  if (st.phase !== shown) { shown = st.phase; scrollTo(0, 0); } if (st.phase !== "over") best = {};
  if (key !== Lkey) { Lkey = key; L = {}; }
  const el = $("#stage");
  if (st.phase === "lobby") { page = { page: 0 }; return keepFocus(el, () => lobby(el, g)); }
  if (st.phase === "intro") return keepFocus(el, () => intro(el, g));
  if (st.phase === "count") { el.innerHTML = '<p class="mut">곧 시작합니다</p><p id="cnt" aria-live="assertive"></p>'; return; }
  el.classList.add("fresh"); redraw(); el.offsetWidth; setTimeout(() => el.classList.remove("fresh"), 700);
}
let composing = false, later = false, shown = "";
$("#stage").addEventListener("compositionstart", () => (composing = true));
$("#stage").addEventListener("compositionend", () => { composing = false; if (later) { later = false; setTimeout(() => st && render()); } });
function sounds(v) {
  const k = `${st.phase}|${v?.phase}|${st.tick}`, my = v && st.seat >= 0;
  if (prev.k !== undefined && prev.k !== k) {
    if (st.phase === "over" && prev.phase === "play") SND.win();
    else if (my && v.phase === "reveal") { const s = st.players[st.seat].score; (s > (prev.score ?? 0) ? SND.good : SND.bad)(); }
    else if (my && v.turn === st.seat && prev.turn !== st.seat && st.phase === "play") { SND.turn(); navigator.vibrate?.(40); }
  }
  prev = { k, phase: st.phase, turn: v?.turn, score: my && v.phase !== "reveal" ? st.players[st.seat].score : prev.score };
}
function intro(el, g) {
  const me = st.players[st.seat], left = st.players.filter((p) => !p.ready && p.online).length;
  if (!el.querySelector("#gin")) el.innerHTML = '<div id="gin"></div><div id="gready"></div>';
  if (!el.querySelector(".guide")) drawGuide($("#gin"), g, page);       // 남이 준비를 눌러도 읽던 쪽은 그대로 둔다
  $("#gready").innerHTML = `${me ? `<button id="rdy" class="acc" ${me.ready ? "disabled" : ""}>${me.ready ? "준비 완료! 기다리는 중…" : "규칙을 이해했어요 · 준비 완료"}</button>` : '<p class="mut">관전 중입니다.</p>'}<p class="mut">${left ? `${left}명이 아직 읽고 있어요. 시간이 다 되면 자동으로 시작합니다.` : ""}</p>${st.host && left && me?.ready ? '<button id="force">기다리지 않고 시작</button>' : ""}`;
  if ($("#rdy")) $("#rdy").onclick = () => send({ t: "ready" }); if ($("#force")) $("#force").onclick = () => send({ t: "go" });
}
// 다시 그린 뒤에도 키보드 초점과 커서를 제자리에 둔다
function keepFocus(el, draw) {
  const act0 = el.contains(document.activeElement) ? document.activeElement : null;
  const d = act0 && Object.entries(act0.dataset)[0], find = act0 && (act0.id ? "#" + act0.id : d ? `[data-${d[0]}="${CSS.escape(d[1])}"]` : act0.tagName === "svg" ? "svg[tabindex]" : ""), caret = act0?.type === "text" ? [act0.selectionStart, act0.selectionEnd] : null;
  draw();
  if (act0 && !el.contains(document.activeElement)) {
    const to = find && el.querySelector(find); if (to && !to.disabled) { to.focus({ preventScroll: true }); if (caret && to.type === "text") to.setSelectionRange(...caret); } else el.focus({ preventScroll: true });
  }
}
function redraw() { if (st?.v) keepFocus($("#stage"), () => paint($("#stage"), st.seat, st.v)); }
function paint(el, seat, v) {
  const name = (i) => (i === seat ? "나" : esc(st.players[i].name));
  DRAW[st.game](el, v, { L, act, seat, name, redraw, toast, over: st.phase === "over", n: st.players.length, can: st.phase === "play" && seat >= 0 });
  if (st.phase === "over") over(el); else if (seat < 0) el.insertAdjacentHTML("afterbegin", '<p class="mut">관전 중입니다. 다음 판부터 참여할 수 있어요.</p>');
}
function lobby(el, g) {
  const n = st.players.length, bots = Math.max(0, g.min - n);
  const vs = g.kind !== "race";
  el.innerHTML = `<div class="hero"><span class="gi">${g.icon}</span><h2>${g.name}</h2><p>${g.desc}</p><p class="mut">${KINDS[g.kind]} · ${players(g)}</p></div>
  <div class="codebox"><span class="mut">방 코드</span><b>${esc(room)}</b><button id="inv">초대 링크</button></div>${n > g.max ? `<p class="mut">먼저 들어온 ${g.max}명이 참여하고 나머지는 관전합니다.</p>` : ""}
  <div class="lv" role="group" aria-label="난이도">${LEVEL.map((x, i) => `<button data-lv="${i}" class="${st.level === i ? "on" : ""}" aria-pressed="${st.level === i}" ${st.host ? "" : "disabled"}>${x}</button>`).join("")}</div><p class="mut">${vs ? "난이도는 컴퓨터 상대의 실력입니다." : "난이도에 따라 제한시간이 달라지고, 문제도 어려워지는 게임이 많습니다."}</p>
  ${st.host ? `<button id="go" class="acc">${bots ? `컴퓨터 ${bots}명과 시작` : "시작"}</button><p class="mut">시작하면 규칙 설명이 먼저 나옵니다.</p><div class="row c"><label for="sel" class="mut">다른 게임</label><select id="sel">${GAMES.map((x) => `<option value="${x.id}" ${x === g ? "selected" : ""}>${x.name}</option>`).join("")}</select></div>` : '<p class="mut">방장이 시작하기를 기다리고 있어요.</p>'}`;
  $("#inv").onclick = () => $("#link").click();
  if (st.host) { $("#go").onclick = () => send({ t: "start" }); $("#sel").onchange = (e) => send({ t: "pick", game: e.target.value }); el.querySelectorAll("[data-lv]").forEach((b) => (b.onclick = () => send({ t: "level", level: +b.dataset.lv }))); }
}
let best = {};
function over(el) {
  const g = META[st.game], s = st.players.map((p, i) => ({ ...p, i })).sort((a, b) => b.score - a.score), top = s[0].score, win = s.filter((p) => p.score === top), h = st.v.hist || [];
  let extra = "";
  if (g.kind === "race" && st.seat >= 0) {       // 내 라운드별 점수와 최고 기록
    const mine = st.players[st.seat].score, max = h.length * 100, r = max ? mine / max : 0, key = `brBest:${g.id}:${st.level}`;
    if (best.st !== st.tick || best.key !== key) { const old = +(store.get(key) || 0); best = { st: st.tick, key, old, isNew: mine > old }; if (mine > old) store.set(key, mine); }
    extra = `<p class="stars" aria-label="별 ${r >= 0.8 ? 3 : r >= 0.55 ? 2 : r >= 0.25 ? 1 : 0}개">${[0.25, 0.55, 0.8].map((x) => `<span class="${r >= x ? "on" : ""}">★</span>`).join("")}</p><p>${LEVEL[st.level]} 최고 기록 ${best.isNew ? `<b class="ok">${mine}점 갱신!</b>` : `${best.old}점`}</p><div class="bars" aria-label="라운드별 점수">${h.map((x, i) => `<div><b>${x[st.seat]}</b><i style="height:${Math.max(3, x[st.seat] * 0.6)}px"></i><small>${i + 1}</small></div>`).join("")}</div>`;
  }
  const title = s.length === 1 ? `최종 ${top}점` : win.length > 1 ? (win.length === s.length ? "무승부!" : `공동 1위: ${win.map((p) => esc(p.name)).join(", ")}`) : `${esc(win[0].name)} 승리!`, rank = (p) => 1 + s.filter((x) => x.score > p.score).length;
  const party = win.some((p) => p.me) && s.length > 1 || best.isNew && g.kind === "race";
  el.insertAdjacentHTML("afterbegin", `<div class="fin">${party ? `<div class="conf" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${["#f2a900", "#4fb4ff", "#ff7bb0", "#63d68b"][i % 4]};animation-delay:${(i % 7) * 0.12}s"></i>`).join("")}</div>` : ""}<p class="title">${s.length > 1 && win.length === 1 ? "🏆 " : ""}${title}</p>${s.length > 1 ? `<ol class="podium">${s.map((p) => `<li class="${p.me ? "me" : ""}"><span>${["🥇", "🥈", "🥉"][rank(p) - 1] || rank(p)}</span><b>${esc(p.name)}</b><em>${p.score}</em></li>`).join("")}</ol>` : ""}${extra}${st.host ? '<div class="row c"><button id="again" class="acc">한 판 더</button><button id="lob">대기실로</button></div>' : '<p class="mut">방장이 다음 판을 고르고 있어요.</p>'}</div><p class="mut">마지막 화면</p>`);
  if (st.host) { $("#again").onclick = () => send({ t: "start", skip: true }); $("#lob").onclick = () => send({ t: "stop", phase: "over" }); }
}
let span = [0, 1];
setInterval(() => {
  const c = $("#clock"), bar = $("#tbar"), live = st?.endsAt && ["intro", "count", "play"].includes(st.phase);
  if (!live) { c.textContent = ""; bar.style.width = "0"; return; }
  const ms = Math.max(0, st.endsAt - Date.now() - offset), s = Math.ceil(ms / 1000);
  if (span[0] !== st.endsAt) span = [st.endsAt, Math.max(ms, 1)];
  c.textContent = st.phase === "count" ? "" : s; c.classList.toggle("low", s <= 5); bar.style.width = (100 * ms) / span[1] + "%"; bar.classList.toggle("low", s <= 5);
  if (st.phase === "count" && $("#cnt")) { const t = Math.min(3, s) || "시작!"; if ($("#cnt").textContent !== String(t)) { $("#cnt").textContent = t; SND.tick(); } }
  const urgent = st.phase === "play" && st.seat >= 0 && st.players[st.seat].wait;
  if (urgent && s <= 5 && s > 0 && s !== lastTick) SND.tick(); lastTick = s;
}, 100);
fetch("/version.json", { cache: "no-store" }).then((r) => r.json()).then((v) => ($("#ver").textContent = v.version)).catch(() => {});
const q = new URLSearchParams(location.search).get("room"); if (q) { $("#code").value = q.toUpperCase().slice(0, 6); if ($("#name").value) $("#join").click(); }
