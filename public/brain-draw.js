// 게임별 화면. DRAW[id](el, v, c): v = 서버가 보내 준 내 시점, c.L = 이번 단계 동안만 유지되는 입력 상태
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const on = (el, sel, f) => el.querySelectorAll(sel).forEach((b) => (b.onclick = () => f(b.dataset, b)));
const rgb = ["#f2a900", "#4fb4ff", "#ff7bb0", "#63d68b", "#e9f3fa", "#fa1e46"];   // 색각 이상이어도 서로 구별되는 여섯 색
const grid = (n, cells, cls = "") => `<div class="grid ${cls}" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${cells.join("")}</div>`;
const cell = (i, cls, txt, dis, label) => `<button class="cell ${cls}" data-i="${i}" aria-label="${label || `${i + 1}번 칸`}" ${dis ? "disabled" : ""}>${txt}</button>`;

// 퍼즐 레이스 공통: 결과 문구 + 제출 여부
function race(body) {
  return (el, v, c) => {
    const open = v.phase === "play" && c.can && !v.mine?.done, rv = v.phase === "reveal";
    const g = rv && c.seat >= 0 ? v.gains[c.seat] : null;
    const msg = rv ? (g == null ? "정답 공개" : `<span class="${g ? "ok" : "bad"}">+${g}점</span>`) : v.mine?.done ? "제출했어요. 다른 사람을 기다리는 중…" : "";
    body(el, v, c, open, rv, msg ? `<p class="big res">${msg}</p>` : "");
    if (rv && v.gains.length > 1) el.insertAdjacentHTML("beforeend", table(v.gains.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]).map(([x, i], k) => [`${k + 1}. ${c.name(i)}`, `<b class="${x ? "ok" : "bad"}">+${x}</b>`])));
  };
}
function numberForm(el, c) {
  const f = el.querySelector("form"); if (!f) return;
  const i = f.querySelector("input"); i.value = c.L.t || ""; i.oninput = () => (c.L.t = i.value);
  f.onsubmit = (e) => { e.preventDefault(); if (i.value !== "") c.act({ n: Number(i.value) }); };
  if (!c.L.f) { c.L.f = 1; i.focus({ preventScroll: true }); }
}
const numHtml = '<form class="row c"><input id="ans" type="number" inputmode="numeric" min="0" max="999" style="width:120px" aria-label="답" autocomplete="off"><button class="acc">제출</button></form>';
const countRes = (v) => `<p>정답 <b class="big ok">${v.key.n}</b>${v.mine?.fb[0] ? ` · 내 답 ${v.mine.fb[0].n}` : ""}</p>`;

function isoSvg(h) {
  const n = h.length, u = 30, out = [], P = (r, c, z) => [(c - r) * u * 0.87, (c + r) * u * 0.5 - z * u], poly = (p, f) => out.push(`<polygon points="${p.map((q) => q.map((x) => x.toFixed(1)).join()).join(" ")}" fill="${f}" stroke="#15110a" stroke-width="1.5" stroke-linejoin="round"/>`);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { poly([P(r, c, 0), P(r, c + 1, 0), P(r + 1, c + 1, 0), P(r + 1, c, 0)], "#1a212a");
    for (let z = 0; z < h[r][c]; z++) {
      poly([P(r + 1, c, z), P(r + 1, c + 1, z), P(r + 1, c + 1, z + 1), P(r + 1, c, z + 1)], "#b87800");
      poly([P(r, c + 1, z), P(r + 1, c + 1, z), P(r + 1, c + 1, z + 1), P(r, c + 1, z + 1)], "#8a5900");
      poly([P(r, c, z + 1), P(r, c + 1, z + 1), P(r + 1, c + 1, z + 1), P(r + 1, c, z + 1)], "#ffc53d");
    } }
  const w = n * u * 0.87 + 6, top = -Math.max(...h.flat()) * u - 6;
  return `<svg viewBox="${-w} ${top} ${w * 2} ${n * u - top + 6}" style="width:min(100%,360px);max-height:46vh" role="img" aria-label="쌓인 블록">${out.join("")}</svg>`;
}
function flagSvg(f) {
  const c = f.c.map((x) => "#" + x), n = c.length, R = (x, y, w, h, k) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${k}"/>`; let s = "";
  if (f.k === "h") s = c.map((k, i) => R(0, (60 / n) * i, 90, 60 / n + 0.3, k)).join("");
  if (f.k === "v") s = c.map((k, i) => R((90 / n) * i, 0, 90 / n + 0.3, 60, k)).join("");
  if (f.k === "x") s = R(0, 0, 90, 60, c[0]) + R(24, 0, 12, 60, c[1]) + R(0, 24, 90, 12, c[1]) + (c[2] ? R(27, 0, 6, 60, c[2]) + R(0, 27, 90, 6, c[2]) : "");
  if (f.k === "o") s = R(0, 0, 90, 60, c[0]) + `<circle cx="${c[0] === "#fff" ? 45 : 41}" cy="30" r="18" fill="${c[1]}"/>`;
  if (f.k === "p") s = R(0, 0, 90, 60, c[0]) + R(39, 12, 12, 36, c[1]) + R(27, 24, 36, 12, c[1]);
  return `<svg viewBox="0 0 90 60" style="width:100%;border:1px solid #394451">${s}</svg>`;
}
const choiceCls = (v, i, rv) => (rv && i === v.key.i ? "right on" : v.mine?.fb[0]?.i === i ? "on" : "");
const card = (x) => `<span style="color:${rgb[x.c]};font-size:1.3em;font-weight:900">${"▲●■◆"[x.c]}${x.n}</span>`;

function drawLock(el, v, c, open, rv, msg) {
  el.innerHTML = `${msg}${rv ? `<p>비밀번호 <b class="big ok">${v.key.code}</b></p>` : ""}${(v.mine?.fb || []).map((f, i) => `<div class="row c"><span class="mut">${i + 1}</span><b class="big" style="letter-spacing:8px">${f.g}</b><span>● ${f.s} ○ ${f.b}</span></div>`).join("")}${open ? `<form class="row c"><input id="ans" inputmode="numeric" maxlength="4" style="width:130px;letter-spacing:6px" aria-label="숫자 4개" autocomplete="off"><button class="acc">열어 보기</button></form><p class="mut">남은 기회 ${10 - v.mine.fb.length}번</p>` : ""}`;
  textForm(el, c, (t) => c.act({ g: t }));
}
function textForm(el, c, go) {
  const f = el.querySelector("form"); if (!f) return; const i = f.querySelector("input");
  i.value = c.L.t || ""; i.oninput = () => (c.L.t = i.value); f.onsubmit = (e) => { e.preventDefault(); if (!i.value.trim()) return; if (go(i.value.trim()) === false) return; c.L.t = ""; i.value = ""; i.focus(); };
  if (!c.L.f) { c.L.f = 1; i.focus({ preventScroll: true }); }
}
const SHOW = { "*": "×", "/": "÷", "-": "−" };
const tkText = (tk) => tk.map((x) => SHOW[x] || x).join(" ");
const AXIS = { lr: "좌우 대칭", ud: "상하 대칭", diag: "대각선(↘) 대칭", rot: "반 바퀴 돌려도 같은 모양" };

// 전선 정리: 드래그로 그린다
function drawWires(el, v, c, open, rv, msg) {
  const { n, ends } = v.q, S = 60, L = c.L;
  if (!L.paths) L.paths = ends.map(() => []);
  const paths = rv ? v.key.sol : L.paths, xy = (i) => [(i % n) * S + S / 2, Math.floor(i / n) * S + S / 2];
  const pic = () => `${Array.from({ length: n * n }, (_, i) => `<rect x="${(i % n) * S + 1}" y="${Math.floor(i / n) * S + 1}" width="${S - 2}" height="${S - 2}" fill="#141a21" stroke="#2b343f"/>`).join("")}${paths.map((p, k) => (p.length > 1 ? `<polyline points="${p.map((i) => xy(i).join()).join(" ")}" fill="none" stroke="${rgb[k]}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>` : "")).join("")}${ends.flatMap((e, k) => e.map((i) => { const [x, y] = xy(i); return `<circle cx="${x}" cy="${y}" r="20" fill="${rgb[k]}"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="900" fill="#10131a">${"ABCDEF"[k]}</text>`; })).join("")}${open && L.kc != null ? `<rect x="${(L.kc % n) * S + 3}" y="${Math.floor(L.kc / n) * S + 3}" width="${S - 6}" height="${S - 6}" fill="none" stroke="#fff" stroke-width="${L.grab ? 5 : 2}"/>` : ""}`;
  el.innerHTML = `${msg}<svg viewBox="0 0 ${n * S} ${n * S}" class="bd" style="touch-action:none;cursor:pointer" ${open ? 'tabindex="0" role="application"' : 'role="img"'} aria-label="전선 판. 화살표로 움직이고 스페이스로 전선을 잡거나 놓습니다">${pic()}</svg>${open ? '<p class="mut">단자에서 끌어서 이으세요. 단자를 다시 누르면 그 전선이 지워집니다. 키보드는 화살표와 스페이스를 씁니다.</p><button id="clr">모두 지우기</button>' : ""}`;
  if (!open) return;
  const svg = el.querySelector("svg"); let cur = -1;
  const at = (e) => { const b = svg.getBoundingClientRect(), x = Math.floor(((e.clientX - b.left) / b.width) * n), y = Math.floor(((e.clientY - b.top) / b.height) * n); return x < 0 || y < 0 || x >= n || y >= n ? -1 : y * n + x; };
  const adj = (a, b) => (Math.abs(a - b) === n || (Math.abs(a - b) === 1 && Math.floor(a / n) === Math.floor(b / n)));
  const paint = () => { svg.innerHTML = pic(); };
  const down = (i) => {
    const k = ends.findIndex((x) => x.includes(i));
    if (k >= 0) { paths[k] = [i]; cur = k; } else { cur = paths.findIndex((p) => p.includes(i)); if (cur >= 0) paths[cur] = paths[cur].slice(0, paths[cur].indexOf(i) + 1); }
    paint();
  };
  const step = (i) => {
    if (cur < 0) return; const p = paths[cur], last = p.at(-1); if (i < 0 || i === last) return;
    const back = p.indexOf(i); if (back >= 0) { paths[cur] = p.slice(0, back + 1); paint(); return; }
    if (!adj(last, i) || (p.length > 1 && ends[cur].includes(last))) return;
    const k = ends.findIndex((x) => x.includes(i)); if (k >= 0 && k !== cur) return;
    paths.forEach((q, j) => { const x = q.indexOf(i); if (j !== cur && x >= 0) paths[j] = q.slice(0, x); });
    p.push(i); paint();
  };
  let px = null;
  svg.onpointerdown = (e) => { if (!e.isPrimary) return; const i = at(e); if (i < 0) return; e.preventDefault(); svg.setPointerCapture(e.pointerId); L.kc = null; px = [e.clientX, e.clientY]; down(i); };
  // 빠르게 움직이면 중간 칸의 신호가 빠지므로 지나온 길을 촘촘히 채운다
  svg.onpointermove = (e) => { if (cur < 0 || !px || !e.isPrimary) return; const [x, y] = px, dx = e.clientX - x, dy = e.clientY - y, m = Math.ceil(Math.hypot(dx, dy) / 8) || 1; for (let t = 1; t <= m; t++) step(at({ clientX: x + (dx * t) / m, clientY: y + (dy * t) / m })); px = [e.clientX, e.clientY]; };
  svg.onkeydown = (e) => {
    const go = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!go && e.key !== " " && e.key !== "Enter") return; e.preventDefault(); L.kc ??= 0;
    if (go) { const x = (L.kc % n) + go[0], y = Math.floor(L.kc / n) + go[1]; if (x < 0 || y < 0 || x >= n || y >= n) return; L.kc = y * n + x; step(L.kc); paint(); }
    else if (L.grab) { L.grab = false; up(); paint(); } else { down(L.kc); L.grab = cur >= 0; paint(); }
  };
  svg.onfocus = () => { if (svg.matches(":focus-visible")) { L.kc ??= 0; paint(); } };
  const up = svg.onpointerup = svg.onpointercancel = (e) => {
    if (cur < 0 || e?.isPrimary === false) return; cur = -1;
    if (paths.reduce((s, p) => s + p.length, 0) === n * n && paths.every((p, k) => ends[k].every((x) => p.includes(x)))) c.act({ paths });
  };
  el.querySelector("#clr").onclick = () => { L.paths = ends.map(() => []); L.grab = false; c.redraw(); };
}

const turnMsg = (v, c) => (c.over ? "" : `<p class="big">${v.turn === c.seat ? '<span class="ok">내 차례</span>' : `${c.name(v.turn)}의 차례`}</p>`);
const PIP = [[], [4], [2, 6], [2, 4, 6], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
const die = (d, s, hot) => `<span class="die ${s ? "s" : ""} ${hot ? "hot" : ""}" role="img" aria-label="주사위 ${d}">${Array.from({ length: 9 }, (_, i) => `<i class="${PIP[d].includes(i) ? "on" : ""}"></i>`).join("")}</span>`;
const stone = (i, t = "") => `<span class="stone" style="--c:${rgb[i]}">${t}</span>`;
// 지난 라운드에 각자 고른 값
const history = (v, c) => (v.hist.length ? `<div class="hist"><p class="mut">지난 선택</p><table><tr><th></th>${v.hist.map((h) => `<th>${h.r}</th>`).join("")}</tr>${v.hist[0].ch.map((_, i) => `<tr><th>${c.name(i)}</th>${v.hist.map((h) => `<td>${h.ch[i]}</td>`).join("")}</tr>`).join("")}</table></div>` : "");
const waitMsg = (v) => (v.my != null && v.phase === "play" ? '<p class="mut">골랐어요. 다른 사람을 기다리는 중…</p>' : "");
const table = (rows) => `<div style="display:grid;gap:4px;width:min(100%,360px)">${rows.map((r) => `<div class="p"><span class="n" style="text-align:left">${r[0]}</span><span>${r[1]}</span></div>`).join("")}</div>`;

export const DRAW = {
  blocks: race((el, v, c, open, rv, msg) => {
    el.innerHTML = `<p class="big">${v.q.ask === "total" ? "블록은 모두 몇 개?" : "어느 면도 보이지 않는 블록은 몇 개?"}</p><div class="row c" style="gap:18px">${isoSvg(v.q.h)}${rv ? `<div class="hmap" style="grid-template-columns:repeat(${v.q.h.length},30px)" aria-label="칸마다 높이">${v.q.h.flat().map((x) => `<span>${x}</span>`).join("")}</div>` : ""}</div>${msg}${rv ? countRes(v) : open ? numHtml : ""}`; numberForm(el, c);
  }),
  starbox: race((el, v, c, open, rv, msg) => {
    const { W, H, stars } = v.q, S = 70;
    el.innerHTML = `<p class="big">별이 딱 1개 들어가는 직사각형은 몇 개?</p><svg viewBox="-2 -2 ${W * S + 4} ${H * S + 4}" style="width:min(100%,${W * 90}px);max-height:44vh" role="img" aria-label="별 격자">${Array.from({ length: W * H }, (_, i) => `<rect x="${(i % W) * S}" y="${Math.floor(i / W) * S}" width="${S}" height="${S}" fill="#141a21" stroke="#7f8a97" stroke-width="2"/>`).join("")}${stars.map(([r, x]) => `<text x="${x * S + S / 2}" y="${r * S + S / 2 + 14}" font-size="40" text-anchor="middle" fill="#ffc53d">★</text>`).join("")}</svg>${msg}${rv ? countRes(v) : open ? numHtml : ""}`; numberForm(el, c);
  }),
  mirror: race((el, v, c, open, rv, msg) => {
    const { n, on: fill, type } = v.q, sel = (c.L.sel ||= new Set()), bad = v.mine?.fb.filter((f) => !f.ok).length;
    el.innerHTML = `<p class="big">${AXIS[type]}이 되도록 채우세요</p>${grid(n, Array.from({ length: n * n }, (_, i) => cell(i, fill.includes(i) ? "fill" : rv ? (v.key.miss.includes(i) ? "right" : "") : sel.has(i) ? "pick" : "", "", !open || fill.includes(i))))}${msg}${open ? `<button id="ok" class="acc">제출</button>${bad ? `<p class="bad">아직 아니에요 (오답 ${bad}번)</p>` : ""}` : ""}`;
    on(el, "[data-i]", (d) => { const i = +d.i; sel.has(i) ? sel.delete(i) : sel.add(i); c.redraw(); });
    on(el, "#ok", () => c.act({ sel: [...sel] }));
  }),
  flags: race((el, v, c, open, rv, msg) => {
    const q = v.q, o = q.flags || q.names;
    el.innerHTML = `<p class="big">${q.name ? `${q.name}의 국기는?` : "어느 나라 국기일까요?"}</p>${q.flag ? `<div style="width:min(80%,280px)">${flagSvg(q.flag)}</div>` : ""}<div class="grid" style="grid-template-columns:1fr 1fr;gap:10px">${o.map((x, i) => `<button data-i="${i}" aria-label="보기 ${i + 1}" class="cell ${choiceCls(v, i, rv)}" style="aspect-ratio:auto;padding:12px" ${open ? "" : "disabled"}>${q.flags ? flagSvg(x) : x}</button>`).join("")}</div>${msg}${rv ? `<p>정답: ${v.key.name}</p>` : ""}`;
    on(el, "[data-i]", (d) => c.act({ i: +d.i }));
  }),
  midtone: race((el, v, c, open, rv, msg) => {
    el.innerHTML = `<p class="big">두 색의 한가운데 색은?</p><div class="grid" style="grid-template-columns:1fr 1fr 1fr"><div class="sw" style="background:${v.q.a}"></div><div class="sw" style="background:${rv ? v.q.opts[v.key.i] : "#141a21"};display:grid;place-items:center;font-size:30px">${rv ? "" : "?"}</div><div class="sw" style="background:${v.q.b}"></div></div><div class="grid" style="grid-template-columns:repeat(5,1fr);gap:8px;margin-top:14px">${v.q.opts.map((k, i) => `<button data-i="${i}" aria-label="색 ${i + 1}" class="cell ${rv && i === v.key.i ? "right" : ""}" style="background:${k};${v.mine?.fb[0]?.i === i ? "border:4px solid #fff" : ""}" ${open ? "" : "disabled"}></button>`).join("")}</div>${msg}`;
    on(el, "[data-i]", (d) => c.act({ i: +d.i }));
  }),
  target: race((el, v, c, open, rv, msg) => {
    const L = c.L; L.s ||= []; const used = L.s.filter((x) => x.k != null).map((x) => x.k), last = v.mine?.fb.at(-1);
    el.innerHTML = `<p class="mut">목표</p><p class="big" style="font-size:52px;color:var(--acc)">${v.q.target}</p>${rv ? `<p>예시 답: <b>${tkText(v.key.tk)}</b></p>` : `<p class="big" style="min-height:44px;border-bottom:2px solid #39434f;min-width:240px;padding:6px">${tkText(L.s.map((x) => x.v))}</p>`}${open ? `<div class="row c">${v.q.nums.map((x, k) => `<button class="big" data-k="${k}" ${used.includes(k) ? "disabled" : ""}>${x}</button>`).join("")}</div><div class="row c">${["+", "-", "*", "/", "(", ")"].map((o) => `<button class="big" data-o="${o}">${SHOW[o] || o}</button>`).join("")}</div><div class="row c"><button id="del">지우기</button><button id="ok" class="acc">제출</button></div>` : ""}${last && !last.ok ? `<p class="bad">방금 낸 답은 ${last.v}</p>` : ""}${msg}`;
    on(el, "[data-k]", (d) => { L.s.push({ v: v.q.nums[+d.k], k: +d.k }); c.redraw(); });
    on(el, "[data-o]", (d) => { if (L.s.length < 28) L.s.push({ v: d.o }); c.redraw(); });
    on(el, "#del", () => { L.s.pop(); c.redraw(); }); on(el, "#ok", () => c.act({ tk: L.s.map((x) => x.v) }));
  }),
  lock: race(drawLock),
  recall: race((el, v, c, open, rv, msg) => {
    const pre = v.phase === "pre", pos = (c.L.pos ||= []), mine = v.mine?.fb[0]?.pos || pos, cards = pre ? v.q.cards : rv ? v.key.cards : null;
    el.innerHTML = `<p class="big">${pre ? "위치를 외우세요!" : `${v.q.ask.map(card).join(" → ")} 순서로 누르세요`}</p>${grid(4, Array.from({ length: 16 }, (_, i) => cell(i, (rv && v.key.pos.includes(i) ? "right " : "") + (mine.includes(i) ? "on" : ""), cards ? card(cards[i]) : mine.includes(i) ? mine.indexOf(i) + 1 : "", !open)))}${msg}`;
    on(el, "[data-i]", (d) => { const i = +d.i, k = pos.indexOf(i); if (k >= 0) pos.splice(k, 1); else pos.push(i); if (pos.length === 3) c.act({ pos }); c.redraw(); });
  }),
  heavier: race((el, v, c, open, rv, msg) => {
    el.innerHTML = `<p class="big">가장 큰 식은?</p>${v.q.ex.map((x, i) => `<button data-i="${i}" class="big ${choiceCls(v, i, rv)}" style="width:min(100%,340px);padding:18px" ${open ? "" : "disabled"}>${x}${rv ? ` = ${v.key.v[i]}` : ""}</button>`).join("")}${rv ? `<p>정답: ${v.q.ex[v.key.i]}</p>` : ""}${msg}`;
    on(el, "[data-i]", (d) => c.act({ i: +d.i }));
  }),
  chosung: race((el, v, c, open, rv, msg) => {
    const last = v.mine?.fb.at(-1);
    el.innerHTML = `<p class="mut">분류: ${v.q.cat}</p><p style="font-size:52px;font-weight:900;letter-spacing:10px;color:var(--acc)">${v.q.cho}</p>${v.hint && !rv ? `<p>첫 글자는 <b class="big">${v.hint}</b></p>` : ""}${rv ? `<p>정답 <b class="big ok">${v.key.w}</b></p>` : open ? '<form class="row c"><input id="ans" maxlength="12" aria-label="단어" autocomplete="off"><button class="acc">제출</button></form>' : ""}${last && !last.ok && !rv ? `<p class="bad">${esc(last.w)} — 아니에요</p>` : ""}${msg}`;
    textForm(el, c, (t) => c.act({ w: t }));
  }),
  ranch: race((el, v, c, open, rv, msg) => {
    const { n, L: lim, val } = v.q, sel = new Set(v.mine?.fb[0]?.sel || (c.L.sel ||= [])); let per = 0, sum = 0;
    for (const i of sel) { sum += val[i]; for (const [j, ok] of [[i - n, i >= n], [i + n, i < n * n - n], [i - 1, i % n > 0], [i + 1, i % n < n - 1]]) if (!ok || !sel.has(j)) per++; }
    el.innerHTML = `<p class="big">울타리 <span class="${per > lim ? "bad" : "ok"}">${per}/${lim}</span> · 합계 ${sum}</p>${grid(n, val.map((x, i) => cell(i, sel.has(i) ? "pick" : "", `<span class="${x < 0 && !sel.has(i) ? "bad" : ""}">${x}</span>`, !open)))}${open ? '<button id="ok" class="acc">목장 확정</button>' : ""}${msg}${rv ? `<p class="mut">기준 최고 합계 ${v.key.top}</p>` : ""}`;
    on(el, "[data-i]", (d) => { const a = c.L.sel, k = a.indexOf(+d.i); k >= 0 ? a.splice(k, 1) : a.push(+d.i); c.redraw(); }); on(el, "#ok", () => c.act({ sel: c.L.sel }));
  }),
  wires: race(drawWires),

  auction(el, v, c) {
    const rv = v.phase === "reveal", pickable = c.can && !rv && v.my == null;
    el.innerHTML = `<p class="mut">이번 상품</p><p style="font-size:56px;font-weight:900;color:var(--acc)">${v.prize}점</p>${rv ? `<p class="big">${v.win == null ? "모두 겹쳐서 아무도 못 가져갔어요" : `${c.name(v.win)} 낙찰!`}</p>${table(v.ch.map((x, i) => [c.name(i), x]))}` : waitMsg(v)}${c.over || c.seat < 0 ? "" : `<p class="mut">내 카드</p><div class="row c">${v.hand.map((x) => `<button class="pcard ${v.my === x ? "on" : ""}" data-x="${x}" ${pickable ? "" : "disabled"}>${x}</button>`).join("")}</div>`}<div class="left"><p class="mut">남은 카드</p>${v.hands.map((h, i) => `<div><span>${c.name(i)}</span>${Array.from({ length: 13 }, (_, k) => `<i class="${h.includes(k + 1) ? "" : "x"}">${k + 1}</i>`).join("")}</div>`).join("")}</div>`;
    on(el, "[data-x]", (d) => c.act({ x: +d.x }));
  },
  nerve(el, v, c) {
    const rv = v.phase === "reveal", me = c.can && v.inn[c.seat];
    el.innerHTML = `<p class="mut">쌓인 상금</p><p style="font-size:56px;font-weight:900;color:${v.bust ? "var(--bad)" : "var(--acc)"}">${v.bust ? "꽝!" : v.pot}</p><div class="row c" style="min-height:44px">${v.dice ? v.dice.map((d) => die(d, 0, d === 1)).join("") : ""}</div>${me && !rv && v.my == null ? '<div class="row c"><button class="acc big" data-x="1">계속</button><button class="big" data-x="0">멈춤</button></div>' : waitMsg(v)}${table(v.inn.map((x, i) => [c.name(i), x ? "도전 중" : v.got[i] ? `<span class="ok">+${v.got[i]}</span>` : '<span class="bad">0</span>']))}`;
    on(el, "[data-x]", (d) => c.act({ x: +d.x }));
  },
  vault(el, v, c) {
    const rv = v.phase === "reveal", l = v.last;
    el.innerHTML = rv ? `<p class="big">${l.broke ? `<span class="bad">${l.sum}개뿐이라 금고가 부서졌어요</span>` : `${l.sum}개가 모여 각자 ${l.each}개씩 돌려받아요`}</p>${table(v.ch.map((x, i) => [c.name(i), `${x}개 넣음 → <b class="ok">+${5 - x + l.each}</b>`]))}`
      : `<p class="big">금고에 동전을 몇 개 넣을까요?</p><p class="mut">모두 합쳐 ${v.n * 2}개 이상이어야 금고가 버팁니다</p><div class="row c">${[0, 1, 2, 3, 4, 5].map((x) => `<button class="big ${v.my === x ? "on" : ""}" data-x="${x}" ${c.can && v.my == null ? "" : "disabled"}>${x}</button>`).join("")}</div>${waitMsg(v)}`;
    el.insertAdjacentHTML("beforeend", history(v, c));
    on(el, "[data-x]", (d) => c.act({ x: +d.x }));
  },
  alone(el, v, c) {
    const rv = v.phase === "reveal";
    el.innerHTML = rv ? `<p class="big">결과</p>${table(v.ch.map((x, i) => [c.name(i), `${x} → <b class="${v.gain[i] ? "ok" : "bad"}">+${v.gain[i]}</b>`]))}`
      : `<p class="big">아무도 안 고를 숫자는?${v.round === 8 ? ' <span class="ok">(점수 2배)</span>' : ""}</p><div class="grid" style="grid-template-columns:repeat(4,1fr);gap:8px">${[1, 2, 3, 4, 5, 6, 7, 8].map((x) => `<button class="cell big ${v.my === x ? "on" : ""}" data-x="${x}" ${c.can && v.my == null ? "" : "disabled"}>${x}</button>`).join("")}</div>${waitMsg(v)}`;
    el.insertAdjacentHTML("beforeend", history(v, c));
    on(el, "[data-x]", (d) => c.act({ x: +d.x }));
  },
  bluff(el, v, c) {
    const rv = v.phase === "reveal", total = v.cnt.reduce((a, b) => a + b, 0), L = c.L, mine = c.can && !rv && v.turn === c.seat;
    if (L.q == null) { L.q = v.bid ? Math.min(total, v.bid.f === 6 ? v.bid.q + 1 : v.bid.q) : 1; L.f = v.bid ? (v.bid.f === 6 ? 2 : v.bid.f + 1) : 2; }
    const r = v.res;
    el.innerHTML = `${rv ? "" : turnMsg(v, c)}<p>${v.bid ? `${c.name(v.bid.by)}의 선언: <b class="big">${v.bid.f}눈이 ${v.bid.q}개 이상</b>` : "첫 선언을 기다리는 중"}</p>${v.log.length > 1 && !rv ? `<p class="mut">${v.log.slice(-4).map((b) => `${c.name(b.by)} ${b.f}눈×${b.q}`).join(" → ")}</p>` : ""}${rv ? `<p class="big">${c.name(r.caller)}: "거짓말!" — 실제 ${r.total}개</p><p class="bad">${c.name(r.loser)} 주사위 하나를 잃음</p>` : ""}${table(v.cnt.map((n, i) => [c.name(i), rv ? v.all[i].map((d) => die(d, 1, d === 1 || d === v.bid.f)).join(" ") || "탈락" : i === c.seat && n ? v.dice.map((d) => die(d, 1)).join(" ") : n ? "🎲".repeat(n) : "탈락"]))}${mine ? `<div class="row c"><span>눈</span>${[2, 3, 4, 5, 6].map((f) => `<button data-f="${f}" class="${L.f === f ? "on" : ""}">${f}</button>`).join("")}</div><div class="row c"><span>개수</span><button data-q="-1" aria-label="줄이기">−</button><b class="big">${L.q}</b><button data-q="1" aria-label="늘리기">+</button><span class="mut">/ 전체 ${total}</span></div><div class="row c"><button id="bid" class="acc">선언하기</button>${v.bid ? '<button id="call">거짓말!</button>' : ""}</div>` : ""}`;
    on(el, "[data-f]", (d) => { L.f = +d.f; c.redraw(); }); on(el, "[data-q]", (d) => { L.q = Math.max(1, Math.min(total, L.q + +d.q)); c.redraw(); });
    on(el, "#bid", () => c.act({ q: L.q, f: L.f })); on(el, "#call", () => c.act({ call: true }));
  },
  ice(el, v, c) {
    const L = c.L, me = v.pos[c.seat], mine = c.can && v.turn === c.seat, pos = v.pos.map((p, i) => (i === c.seat && L.to != null ? L.to : p));
    const near = (a, b) => a !== b && Math.abs(Math.floor(a / 7) - Math.floor(b / 7)) < 2 && Math.abs((a % 7) - (b % 7)) < 2;
    const free = (i) => !v.broken.includes(i) && !pos.includes(i), can = (i) => mine && free(i) && (L.to != null || near(me, i));
    el.innerHTML = `${turnMsg(v, c)}${mine ? `<p class="mut">${L.to == null ? "① 옮길 칸을 고르세요" : "② 깰 얼음을 고르세요"}</p>` : ""}${grid(7, Array.from({ length: 49 }, (_, i) => { const p = pos.indexOf(i); return cell(i, `${v.broken.includes(i) ? "gone" : ""} ${can(i) && L.to == null ? "can" : ""} ${v.last === i ? "last" : ""}`, p >= 0 ? stone(p) : "", !can(i)); }), "ice")}${L.to != null ? '<button id="undo">이동 취소</button>' : ""}`;
    on(el, "[data-i]", (d) => { if (L.to == null) { L.to = +d.i; c.redraw(); } else c.act({ to: L.to, brk: +d.i }); }); on(el, "#undo", () => { L.to = null; c.redraw(); });
  },
  rows(el, v, c) {
    const mine = c.can && v.turn === c.seat;
    el.innerHTML = `${turnMsg(v, c)}<p class="mut">남은 돌 ${v.left.map((x, i) => `${c.name(i)} ${x}`).join(" · ")}${v.lastGain ? ` · 방금 +${v.lastGain}점` : ""}</p>${grid(9, v.b.map((x, i) => `<button class="cell ${v.last === i ? "last" : ""}" data-i="${i}" aria-label="${Math.floor(i / 9) + 1}행 ${(i % 9) + 1}열" style="${v.bonus.includes(i) ? "background:#ffd23f;border-color:#fff0a8" : ""}" ${mine && x < 0 ? "" : "disabled"}>${x >= 0 ? stone(x) : ""}</button>`), "wood")}`;
    on(el, "[data-i]", (d) => c.act({ x: +d.i }));
  },
  march(el, v, c) {
    const L = c.L, flip = c.seat === 1, mine = c.can && v.turn === c.seat, to = L.f != null ? v.moves[L.f] || [] : [];
    const order = Array.from({ length: 30 }, (_, i) => (flip ? 29 - i : i));
    el.innerHTML = `${turnMsg(v, c)}<p class="mut">${v.ply}/80수 · 내 말은 위쪽으로 나아갑니다</p><div style="width:min(100%,360px,max(220px,83dvh - 125px))">${grid(5, order.map((i) => { const p = v.b[i]; return cell(i, `${(Math.floor(i / 5) + i % 5) % 2 ? "dk" : ""} ${L.f === i ? "on" : ""} ${to.includes(i) ? "can" : ""} ${v.last?.includes(i) ? "last" : ""}`, p ? stone(p[0], p[1] || "왕") : "", !(mine && (to.includes(i) || p?.[0] === c.seat))); }), "check")}</div>`;
    on(el, "[data-i]", (d) => { const i = +d.i; if (to.includes(i)) c.act({ f: L.f, t: i }); else { L.f = i; c.redraw(); } });
  },
};
