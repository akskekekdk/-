/* 틀린그림찾기 그림 라이브러리 (공통). 전역 ART 에 등록한다.
 * - ART.types[이름] = function (ctx, o) { ... }   물체 그리기. 원점 = 물체의 기준점(발/바닥), x 오른쪽 y 아래쪽, 크기 단위는 px, 기준 크기는 o.r.
 *     o 필드: t,x,y,r,f(좌우반전은 이미 적용됨),h,h2,l,v,k,p,s,w,e + 템플릿이 정한 값
 * - ART.tpl[이름] = { bg(ctx, rect, bgp) }          칸 배경 그리기. rect = {x,y,w,h} (칸 전체)
 * - ART.drawCell(ctx, cell, objs)                     배경 + 물체(y순) 그리기
 * - ART.drawScene(ctx, scene)                         6칸 전체 그리기
 */
(function () {
  var ART = (window.ART = window.ART || { types: {}, tpl: {}, info: {} });
  ART.CW = 320; ART.CH = 320; ART.INK = "#2b2118";
  ART.hs = function (h, s, l, a) { return "hsl(" + (((h % 360) + 360) % 360) + " " + s + "% " + l + "% / " + (a == null ? 1 : a) + ")"; };
  ART.rnd = function (seed) { var a = seed >>> 0; return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  ART.lw = function (o, k) { return Math.max(1.2, (o.r || 40) * (k || 0.045)); };
  // 윤곽선 + 채우기: 현재 path 를 color 로 칠하고 잉크 선을 두른다
  ART.fillInk = function (ctx, color, lw) { ctx.fillStyle = color; ctx.fill(); ctx.lineWidth = lw || 1.5; ctx.strokeStyle = ART.INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); };
  ART.rrect = function (ctx, x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r == null ? Math.min(w, h) * 0.12 : r); else ctx.rect(x, y, w, h); };
  ART.ellipse = function (ctx, x, y, rx, ry, rot) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832); };
  ART.poly = function (ctx, pts) { ctx.beginPath(); pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); };
  ART.grad = function (ctx, x0, y0, x1, y1, stops) { var g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; };
  // 현재 clip 안에 사선 빗금(음영). bbox = [x,y,w,h]
  ART.hatch = function (ctx, bbox, o) {
    o = o || {}; var x = bbox[0], y = bbox[1], w = bbox[2], h = bbox[3], gap = o.gap || 4, d = Math.hypot(w, h);
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(o.ang == null ? -0.7 : o.ang);
    ctx.globalAlpha = o.alpha == null ? 0.22 : o.alpha; ctx.strokeStyle = o.color || ART.INK; ctx.lineWidth = o.lw || 0.9; ctx.beginPath();
    for (var t = -d / 2; t <= d / 2; t += gap) { ctx.moveTo(-d / 2, t); ctx.lineTo(d / 2, t); } ctx.stroke(); ctx.restore();
  };
  // 종이/벽 질감 점무늬
  ART.grain = function (ctx, x, y, w, h, seed, n, alpha) {
    var r = ART.rnd(seed || 1); ctx.save(); ctx.globalAlpha = alpha == null ? 0.07 : alpha;
    for (var i = 0; i < (n || 260); i++) { ctx.fillStyle = r() < 0.5 ? "#000" : "#fff"; ctx.fillRect(x + r() * w, y + r() * h, 1 + r() * 1.5, 1 + r() * 1.5); } ctx.restore();
  };
  ART.stubBg = function (hue) { return function (ctx, rc) { ctx.fillStyle = ART.hs(hue, 25, 62); ctx.fillRect(rc.x, rc.y, rc.w, rc.h); ctx.fillStyle = ART.hs(hue + 20, 20, 48); ctx.fillRect(rc.x, rc.y + rc.h * 0.62, rc.w, rc.h * 0.38); }; };
  // 대체(임시) 사람: char.js 가 ART.types.char 를 덮어쓴다
  ART.types.char = function (ctx, o) {
    var u = o.r; ctx.lineWidth = 1.5; ctx.strokeStyle = ART.INK;
    ART.rrect(ctx, -0.3 * u, -0.95 * u, 0.25 * u, 0.95 * u, 3); ART.fillInk(ctx, ART.hs(o.h2, 30, 30), 1.5);
    ART.rrect(ctx, 0.05 * u, -0.95 * u, 0.25 * u, 0.95 * u, 3); ART.fillInk(ctx, ART.hs(o.h2, 30, 30), 1.5);
    ART.rrect(ctx, -0.5 * u, -1.6 * u, 1.0 * u, 0.8 * u, 8); ART.fillInk(ctx, ART.hs(o.h, 55, o.l || 52), 1.5);
    ctx.beginPath(); ctx.arc(0, -1.95 * u, 0.36 * u, 0, 6.2832); ART.fillInk(ctx, "#e7b896", 1.5);
  };
  // 동물(의인화) 임시 그림: animal.js 가 덮어쓴다
  ART.types.animal = function (ctx, o) { ART.types.char(ctx, o); };
  ART.drawObj = function (ctx, o) {
    var fn = ART.types[o.t]; ctx.save(); ctx.translate(o.x, o.y);
    var info = ART.info[o.t]; if (o.f && !(info && info.noflip)) ctx.scale(-1, 1);
    if (fn) { try { fn(ctx, o); } catch (e) { if (!ART._warned) { ART._warned = {}; } if (!ART._warned[o.t]) { ART._warned[o.t] = 1; console.error("art:" + o.t, e); } } }
    else { ctx.fillStyle = "#c33"; ctx.fillRect(-10, -20, 20, 20); }
    ctx.restore();
  };
  // 칸 하나 그리기. objs 는 같은 좌표계(칸 rect 와 같은 좌표)의 물체 목록
  ART.drawCell = function (ctx, cell, objs) {
    var rc = cell.rect; ctx.save(); ctx.beginPath(); ctx.rect(rc.x, rc.y, rc.w, rc.h); ctx.clip();
    var t = ART.tpl[cell.tpl]; if (t && t.bg) t.bg(ctx, rc, cell.bgp || {}); else { ctx.fillStyle = "#777"; ctx.fillRect(rc.x, rc.y, rc.w, rc.h); }
    var list = objs.slice().sort(function (a, b) { return (a.y + (a.z || 0)) - (b.y + (b.z || 0)); });
    for (var i = 0; i < list.length; i++) ART.drawObj(ctx, list[i]);
    ctx.restore();
  };
  ART.cellRect = function (idx) { return { x: (idx % 3) * ART.CW, y: Math.floor(idx / 3) * ART.CH, w: ART.CW, h: ART.CH }; };
  ART.drawScene = function (ctx, sc) {
    if (sc.big) {   // 큰 장면 하나(960x640): 칸 나누기 없음
      ART.drawCell(ctx, { tpl: sc.cells[0].tpl, bgp: sc.cells[0].bgp, rect: { x: 0, y: 0, w: 960, h: 640 } }, sc.fg);
      return;
    }
    for (var i = 0; i < sc.cells.length; i++) {
      var cell = { tpl: sc.cells[i].tpl, bgp: sc.cells[i].bgp, rect: ART.cellRect(i) };
      ART.drawCell(ctx, cell, sc.fg.filter(function (o) { return o.c === i; }));
    }
    ctx.strokeStyle = "#1d150e"; ctx.lineWidth = 3;   // 칸 사이 경계
    for (var k = 1; k < 3; k++) { ctx.beginPath(); ctx.moveTo(k * ART.CW, 0); ctx.lineTo(k * ART.CW, 2 * ART.CH); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(0, ART.CH); ctx.lineTo(3 * ART.CW, ART.CH); ctx.stroke();
  };
})();
