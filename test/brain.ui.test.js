// 화면과 조작: 실제 서버 코드(Brain)를 브라우저 화면에 바로 붙여 확인한다. 실행: npm run test:ui (Playwright 필요)
import { createRequire } from "module"; import fs from "fs"; import { fileURLToPath } from "url";
import { Brain, ENGINE } from "../src/brain.js"; import { GAMES } from "../public/brain-meta.js";
let chromium; try { ({ chromium } = createRequire("/")("playwright")); } catch { console.log("Playwright 가 없어 건너뜀"); process.exit(0); }
const say = console.log; console.log = () => {};
const PUB = fileURLToPath(new URL("../public", import.meta.url)), sl = (t) => new Promise((r) => setTimeout(r, t)), ok = (x, m) => { if (!x) throw new Error(m); }, eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: 실제 ${JSON.stringify(a)} / 기대 ${JSON.stringify(b)}`);
const until = async (f, m, ms = 5000) => { const e = Date.now() + ms; while (Date.now() < e) { if (await f()) return; await sl(30); } throw new Error("시간 초과: " + m); };
const br = await chromium.launch(), PHONE = { viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true };
function mkRoom(game) { const r = new Brain({ storage: { get: async () => null, put: async () => {}, setAlarm: async () => {}, deleteAlarm: async () => {} }, blockConcurrencyWhile: () => {} }); r.open(game); r.fake = (id, name = id) => { const s = { m: null, send(x) { this.m = JSON.parse(x); }, close() {} }; r.join(s, { id, name }); return s; }; return r; }
async function open(room, o = {}) {
  const c = o.ctx || (await br.newContext(o.vp || { viewport: { width: 900, height: 760 } })), p = await c.newPage(); if (o.clock) await p.clock.install(); p.setDefaultTimeout(5000); p.errs = []; p.net = { mode: "ok", tries: 0 }; p.sent = [];
  p.on("pageerror", (e) => p.errs.push(e.message)); p.on("dialog", (d) => d.accept());
  await p.route("**/*", (r) => { const u = new URL(r.request().url()).pathname, f = PUB + (u === "/brain" ? "/brain.html" : u); return fs.existsSync(f) && fs.statSync(f).isFile() ? r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith("js") ? "text/javascript" : f.endsWith("json") ? "application/json" : "text/html" }) : r.fulfill({ status: 404 }); });
  await p.routeWebSocket(/ws-brain/, (ws) => { p.net.tries++; let id = null; if (p.net.mode === "down") { ws.close(); return; } const s = { send: (x) => { if (p.net.mode === "hang") return; if (p.net.lag) setTimeout(() => { try { ws.send(x); } catch {} }, p.net.lag); else ws.send(x); }, close: (a, b) => ws.close({ code: a, reason: b }) }; p.net.cut = () => { ws.close(); };
    ws.onMessage((x) => { if (p.net.mode === "hang") return; const m = JSON.parse(x); p.sent.push(m); if (m.t === "ping") return s.send('{"t":"pong"}'); if (!id) { if (m.t === "join") id = room.join(s, m); } else if (room.ws.get(id) === s) room.message(id, m); }); ws.onClose(() => { if (id && room.ws.get(id) === s) { room.ws.delete(id); room.left(id); } }); });
  await p.goto("http://localhost:9/brain?room=ABCDE"); if (o.stop) return p; if (await p.isVisible("#home")) { await p.fill("#name", o.name ?? "나야"); await p.click("#join"); } await p.waitForSelector("#stage > *"); await sl(60); return p;
}
const begin = (room) => { room.s.st || room.start(true); room.begin(); clearTimeout(room.botTimer); };
const freeze = (room) => { room.bots = () => {}; clearTimeout(room.botTimer); };
const focus = (p) => p.evaluate(() => { const a = document.activeElement; return a.id || a.dataset.i || a.dataset.k || a.dataset.o || a.dataset.f || a.dataset.x || a.tagName; });

const T = {
  async "키보드만으로 방향·칸 선택 후에도 초점이 그 자리에 남는다"() {
    for (const [g, sel] of [["mirror", '[data-i]:not(:disabled)'], ["ranch", '[data-i="7"]'], ["target", "[data-o='+']"], ["bluff", '[data-f="4"]']]) { const r = mkRoom(g), p = await open(r); freeze(r); r.start(true); r.begin(); if (g === "bluff") { r.s.st.turn = 0; r.push(); } await p.waitForSelector(sel); const el = p.locator(sel).first(); await el.focus(); const was = await focus(p); await p.keyboard.press("Enter"); await sl(80); eq(await focus(p), was, g + " 초점"); await p.context().close(); }
  },
  async "키보드만으로 전선 정리를 완성할 수 있다"() {
    const r = mkRoom("wires"), p = await open(r); begin(r); await p.waitForSelector("#stage svg"); const { n } = r.s.st.q, sol = r.s.st.key.sol; await p.focus("#stage svg"); let at = 0;
    const go = async (to) => { while (at !== to) { const [x, y, X, Y] = [at % n, Math.floor(at / n), to % n, Math.floor(to / n)]; const k = X > x ? ["ArrowRight", 1] : X < x ? ["ArrowLeft", -1] : Y > y ? ["ArrowDown", n] : ["ArrowUp", -n]; await p.keyboard.press(k[0]); at += k[1]; } };
    for (const w of sol) { await go(w[0]); await p.keyboard.press("Space"); for (const x of w.slice(1)) await go(x); await p.keyboard.press("Space"); } await until(() => r.s.st.phase === "reveal", "완성"); ok(r.s.st.scores[0] >= 60, "점수"); await p.context().close();
  },
  async "터치로 전선을 끌면 화면이 스크롤되지 않고 이어진다"() {
    const r = mkRoom("wires"), p = await open(r, { vp: PHONE }); begin(r); await p.waitForSelector("#stage svg"); const bx = await p.locator("#stage svg").boundingBox(), n = r.s.st.q.n, P = (i) => ({ x: bx.x + ((i % n) + 0.5) * bx.width / n, y: bx.y + (Math.floor(i / n) + 0.5) * bx.height / n }), cd = await p.context().newCDPSession(p);
    for (const w of r.s.st.key.sol) { await cd.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [P(w[0])] }); for (let k = 1; k < w.length; k++) { const a = P(w[k - 1]), b = P(w[k]); for (const t of [0.5, 1]) await cd.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }] }); } await cd.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); }
    await until(() => r.s.st.phase === "reveal", "터치 완성"); eq(await p.evaluate(() => scrollY), 0, "스크롤"); await p.context().close();
  },
  async "빠르게 전선을 끌어 칸을 건너뛰어도 이어진다"() {
    const r = mkRoom("wires"), p = await open(r); begin(r); r.s.st.q = { n: 5, ends: [[0, 4], [5, 24], [10, 23], [15, 22], [20, 21]] }; r.push(); await sl(80); const bx = await p.locator("#stage svg").boundingBox(), P = (i) => [bx.x + ((i % 5) + 0.5) * bx.width / 5, bx.y + (Math.floor(i / 5) + 0.5) * bx.height / 5]; await p.mouse.move(...P(0)); await p.mouse.down(); await p.mouse.move(...P(4)); await p.mouse.up(); eq((await p.getAttribute("polyline", "points"))?.split(" ").length, 5, "0→4 한 번에 이동"); await p.context().close();
  },
  async "빠른 연속 클릭: 같은 행동을 두 번 보내거나 오류 알림을 띄우지 않는다"() {
    for (const [g, sel] of [["auction", '[data-x="5"]'], ["nerve", '[data-x="1"]'], ["rows", '[data-i="40"]'], ["flags", '[data-i="1"]']]) { const r = mkRoom(g); const p = await open(r); freeze(r); r.start(true); if (g === "flags") r.fake("b"); r.begin(); if (g === "rows") { r.s.st.turn = 0; r.push(); } await p.waitForSelector(sel + ":enabled"); p.net.lag = 150; p.sent.length = 0; await p.evaluate((s) => { for (let k = 0; k < 4; k++) document.querySelector(s)?.click(); }, sel); await sl(500); eq(p.sent.filter((m) => m.t === "act").length, 1, g + " 전송 횟수"); ok(!(await p.isVisible("#toast")), g + " 알림: " + (await p.textContent("#toast"))); await p.context().close(); }
  },
  async "한글을 조합하는 중에 힌트가 나와도 입력이 끊기지 않는다"() {
    const r = mkRoom("chosung"), p = await open(r); begin(r); await p.waitForSelector("#ans"); const cd = await p.context().newCDPSession(p); await p.focus("#ans"); await cd.send("Input.imeSetComposition", { text: "비", selectionStart: 1, selectionEnd: 1 }); await p.evaluate(() => (window.__i = document.querySelector("#ans"))); r.s.st.t0 -= r.s.st.clock / 2 + 50; r.push(); await sl(120); ok(await p.evaluate(() => window.__i.isConnected), "조합 중 입력칸이 바뀜"); await cd.send("Input.insertText", { text: "빔" }); await sl(120); eq(await p.inputValue("#ans"), "빔", "입력값"); ok((await p.textContent("#stage")).includes("첫 글자"), "조합이 끝나면 힌트 표시"); eq(await focus(p), "ans", "초점"); await p.context().close();
  },
  async "입력 도중 힌트가 나와도 글자와 커서 위치가 유지된다"() {
    const r = mkRoom("chosung"), p = await open(r); begin(r); await p.fill("#ans", "가나다라"); await p.evaluate(() => document.querySelector("#ans").setSelectionRange(1, 1)); r.s.st.t0 -= r.s.st.clock / 2 + 50; r.push(); await p.waitForSelector("text=첫 글자"); eq([await p.inputValue("#ans"), await p.evaluate(() => document.querySelector("#ans").selectionStart)], ["가나다라", 1], "커서"); await p.context().close();
  },
  async "다른 사람의 행동은 내가 고르던 칸·식·규칙 창을 지우지 않는다"() {
    const r = mkRoom("target"), p = await open(r), f = r.fake("b"); r.start(true); r.begin(); await p.click('[data-k="0"]'); await p.click('[data-o="+"]'); r.message("b", { t: "act", a: { tk: r.s.st.key.tk } }); r.fake("c"); r.ws.delete("b"); r.left("b"); await sl(100); eq(await p.$$eval("[data-k]:disabled", (x) => x.length), 1, "쓴 숫자 유지"); await p.click("#help"); r.push(); await p.keyboard.press("Escape"); ok(!(await p.isVisible("#gdlg")), "Esc 로 닫힘"); eq(await p.$$eval("[data-k]:disabled", (x) => x.length), 1, "창을 닫은 뒤 유지"); await p.context().close();
  },
  async "연결이 끊기면 알려 주고, 돌아오면 고르던 상태 그대로 이어진다"() {
    const r = mkRoom("ranch"), p = await open(r); begin(r); await p.click('[data-i="3"]'); await p.click('[data-i="4"]'); p.net.mode = "down"; p.net.cut(); await until(async () => (await p.isVisible("#net")), "끊김 표시"); await p.click("#ok"); await sl(100); eq(r.s.st.phase, "play", "끊긴 동안 전송 안 됨"); p.net.mode = "ok"; await until(async () => !(await p.isVisible("#net")), "재접속", 9000); eq(await p.$$eval(".pick", (x) => x.length), 2, "고른 칸"); await p.click("#ok"); await until(() => r.s.st.phase === "reveal", "제출"); await p.context().close();
  },
  async "응답이 멈춘 연결은 스스로 끊고 다시 붙는다"() {
    const r = mkRoom("ranch"), q = await open(r, { clock: true }), c = q.context(); begin(r); q.net.mode = "hang"; const t = q.net.tries; await q.clock.runFor(60000); q.net.mode = "ok"; await q.clock.runFor(20000); ok(q.net.tries > t, "다시 연결을 시도하지 않음"); await c.close();
  },
  async "느린 연결(0.8초)에서도 한 판이 어긋나지 않는다"() {
    const r = mkRoom("heavier"), p = await open(r); p.net.lag = 800; r.start(true); r.begin(); await p.waitForSelector("[data-i]:enabled"); const st = r.s.st; await p.click(`[data-i="${st.key.i}"]`); await p.click('[data-i="0"]', { timeout: 300 }).catch(() => {}); await sl(1100); eq([st.phase, st.p[0].fb.length], ["reveal", 1], "한 번만 반영"); ok(!(await p.isVisible("#toast")), "오류 알림"); await p.context().close();
  },
  async "뒤로 갔다가 앞으로 오면, 새로고침하면 방으로 복귀한다"() {
    const r = mkRoom("vault"), p = await open(r); await p.reload(); await p.waitForSelector(".codebox"); await p.goto("http://localhost:9/version.json"); eq(r.s.people.length, 0, "나감"); await p.goBack(); await p.waitForSelector(".codebox"); eq(r.s.people.length, 1, "복귀"); await p.context().close();
  },
  async "소리 끄기가 저장되고, 끄면 소리를 만들지 않는다"() {
    const r = mkRoom("flags"), c = await br.newContext(); await c.addInitScript(() => { window.__n = 0; const O = AudioContext.prototype.createOscillator; AudioContext.prototype.createOscillator = function () { window.__n++; return O.call(this); }; }); const p = await open(r, { ctx: c }); await p.click('[data-lv="2"]'); ok((await p.evaluate(() => __n)) > 0, "켜짐"); await p.click("#mute"); const n = await p.evaluate(() => __n); await p.click('[data-lv="0"]'); await sl(50); eq(await p.evaluate(() => __n), n, "꺼짐"); await p.reload(); await p.waitForSelector("#go"); eq(await p.getAttribute("#mute", "aria-label"), "소리 켜기", "저장"); await c.close();
  },
  async "특수문자·이모지·긴 이름이 그대로, 안전하게 보인다"() {
    const r = mkRoom("vault"), p = await open(r, { vp: PHONE, name: '<img src=x>"&' }); r.fake("b", "👨‍👩‍👧‍👦👨‍👩‍👧‍👦👨‍👩‍👧‍👦"); r.fake("c", "abc\u202Edcba\u200B"); r.fake("d", "가나다라마바사아자차카😀"); r.fake("e", "   "); await sl(100); const n = await p.$$eval("#people .n", (x) => x.map((e) => e.textContent)); eq(n[0].replace("👑 ", ""), '<img src=x>"'.slice(0, 12), "꺾쇠"); ok(n.every((x) => !/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|\uFFFD/.test(x)), "이모지가 반으로 잘림"); ok(!n.join("").includes("\u202E"), "글자 방향 뒤집기 문자"); eq(n[4], "익명", "빈 이름"); r.fake("f", "\u200B\u200B"); await sl(60); eq((await p.$$eval("#people .n", (x) => x.at(-1).textContent)), "익명", "안 보이는 글자만 있는 이름"); eq(await p.$$eval("img", (x) => x.length), 0, "태그 실행"); await p.context().close();
  },
  async "결과 화면: 최고 기록 갱신·유지, 난이도별로 따로 저장"() {
    const r = mkRoom("flags"), p = await open(r); const fin = async (lv, pts) => { r.s.level = lv; if (r.s.phase !== "lobby") r.message(r.host(), { t: "stop" }); r.start(true); r.begin(); const st = r.s.st; st.round = 10; st.hist = Array(9).fill([0]); st.scores = [pts]; ENGINE.flags.timeout(st); r.after(); ENGINE.flags.timeout(st); r.after(); await p.waitForSelector(".title"); await sl(60); return (await p.textContent(".fin")).replace(/\s+/g, " "); }; ok(/보통 최고 기록 500점 갱신/.test(await fin(1, 500)), "첫 기록"); ok(/보통 최고 기록 500점(?! 갱신)/.test(await fin(1, 300)), "낮은 점수"); ok(/보통 최고 기록 500점(?! 갱신)/.test(await fin(1, 500)), "같은 점수"); ok(/보통 최고 기록 700점 갱신/.test(await fin(1, 700)), "갱신"); ok(/어려움 최고 기록 200점 갱신/.test(await fin(2, 200)), "난이도 분리"); await p.context().close();
  },
  async "방을 나오면 첫 화면 색이 원래대로 돌아온다"() { const r = mkRoom("vault"), p = await open(r); const col = () => p.evaluate(() => getComputedStyle(document.querySelector("#home a")).color); await p.click("#back"); eq(await col(), "rgb(242, 169, 0)", "강조색"); await p.context().close(); },
  async "화면을 내린 상태에서 단계가 바뀌면 맨 위가 보인다"() { const r = mkRoom("mirror"), p = await open(r, { vp: { viewport: { width: 375, height: 500 } } }); await p.evaluate(() => scrollTo(0, 9999)); await p.click("#go"); await p.waitForSelector(".guide"); await sl(80); ok((await p.locator(".gh").boundingBox()).y > 0, "설명 제목이 가려짐"); await p.context().close(); },
  async "공개된 정답 보기가 흐리지 않다"() { const r = mkRoom("heavier"), p = await open(r); begin(r); await p.click(`[data-i="${r.s.st.key.i}"]`); await p.waitForSelector(".right"); eq(await p.evaluate(() => getComputedStyle(document.querySelector(".right")).opacity), "1", "투명도"); await p.context().close(); },
  async "20종 모두: 작은 폰·가로 폰에서 넘침·제목 잘림·판이 화면보다 큰 일이 없다"() {
    const q = GAMES.flatMap((g) => [[320, 568], [375, 667], [740, 360]].map((v) => [g, v])), bad = [];
    await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) { const [g, [width, height]] = q.shift(), r = mkRoom(g.id), p = await open(r, { vp: { viewport: { width, height } }, name: "WWWWWWWWWWWW" }); freeze(r); for (let k = 1; k < g.max; k++) r.fake("f" + k, "WMWMWMWMWMWM");
      const look = async (w) => { await sl(60); for (const x of await p.evaluate(() => { const o = [], t = document.querySelector("#title"), v = document.querySelector("#ver").getBoundingClientRect(), bd = document.querySelector("#stage > .grid, #stage > svg, #stage > div > .grid"); if (document.documentElement.scrollWidth > innerWidth) o.push("가로 넘침"); if (t.scrollWidth > t.clientWidth + 1) o.push("제목 잘림"); const cb = document.querySelector(".codebox"); if (cb && (cb.scrollWidth > cb.clientWidth + 1 || cb.firstElementChild.getBoundingClientRect().height > 30)) o.push("방 코드 꺾임"); if (bd && bd.getBoundingClientRect().height > innerHeight - 60) o.push("판이 화면보다 큼"); if (innerWidth <= 760 && v.width && [...document.querySelectorAll("#stage, .p")].some((e) => { const b = e.getBoundingClientRect(); return b.left < v.right && b.right > v.left && b.top < v.bottom && b.bottom > v.top; })) o.push("버전 표시가 내용을 가림"); return o; })) bad.push(`${g.id} ${width}x${height} ${w} ${x}`); };
      await look("대기실"); r.start(); await look("설명"); r.begin(); await look("진행"); const st = r.s.st, e = ENGINE[g.id]; for (let k = 0; !st.over && k < 900; k++) e.timeout(st); r.after(); await p.waitForSelector(".title"); await look("결과"); bad.push(...p.errs); await p.context().close(); } }));
    eq(bad, [], "배치");
  },
};
const only = process.argv[2], list = Object.entries(T).filter(([n]) => !only || n.includes(only)); let bad = 0;
await Promise.all([0, 1, 2, 3].map(async () => { while (list.length) { const [n, f] = list.shift(); try { await f(); say("  ✓ " + n); } catch (e) { bad++; say("  ✗ " + n + "\n      " + e.message.split("\n")[0].slice(0, 220)); } } }));
say(bad ? `ui: ${bad}개 실패` : "ui ok"); await br.close(); process.exit(bad ? 1 : 0);
