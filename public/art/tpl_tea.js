/* 템플릿 tea: 포장마차(천막 식당). 서버 배치는 src/tpl/tea.js */
(function () {
  var ART = window.ART, INK = ART.INK, hs = ART.hs, grad = ART.grad, fillInk = ART.fillInk, TAU = 6.2832;
  function line(ctx, pts, col, lw, a) { ctx.save(); ctx.globalAlpha = a == null ? 1 : a; ctx.strokeStyle = col || INK; ctx.lineWidth = lw || 1; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore(); }
  function glyphs(ctx, x, y, w, h, col, R, n) {
    var gw = w / n; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, h * 0.13); ctx.lineCap = "round";
    for (var i = 0; i < n; i++) {
      var gx = x + i * gw + gw * 0.12, ww = gw * 0.72, t = (R() * 4) | 0; ctx.beginPath();
      if (t === 0) { ctx.rect(gx, y + h * 0.15, ww, h * 0.4); ctx.moveTo(gx + ww / 2, y + h * 0.55); ctx.lineTo(gx + ww / 2, y + h * 0.85); ctx.moveTo(gx, y + h * 0.85); ctx.lineTo(gx + ww, y + h * 0.85); }
      else if (t === 1) { ctx.arc(gx + ww * 0.32, y + h * 0.35, h * 0.2, 0, TAU); ctx.moveTo(gx + ww, y + h * 0.1); ctx.lineTo(gx + ww, y + h * 0.9); ctx.moveTo(gx + ww, y + h * 0.5); ctx.lineTo(gx + ww * 0.75, y + h * 0.5); ctx.moveTo(gx + ww * 0.1, y + h * 0.85); ctx.lineTo(gx + ww * 0.8, y + h * 0.85); }
      else if (t === 2) { ctx.moveTo(gx, y + h * 0.15); ctx.lineTo(gx + ww, y + h * 0.15); ctx.lineTo(gx + ww * 0.85, y + h * 0.5); ctx.moveTo(gx + ww * 0.5, y + h * 0.5); ctx.lineTo(gx + ww * 0.5, y + h * 0.85); ctx.moveTo(gx, y + h * 0.85); ctx.lineTo(gx + ww, y + h * 0.85); }
      else { ctx.moveTo(gx + ww * 0.1, y + h * 0.15); ctx.lineTo(gx + ww * 0.1, y + h * 0.8); ctx.lineTo(gx + ww * 0.7, y + h * 0.8); ctx.moveTo(gx + ww, y + h * 0.1); ctx.lineTo(gx + ww, y + h * 0.9); ctx.moveTo(gx + ww, y + h * 0.5); ctx.lineTo(gx + ww * 0.8, y + h * 0.5); }
      ctx.stroke();
    }
    ctx.restore();
  }
  function glow(ctx, x, y, r, a, c) { var g = ctx.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, "rgba(" + (c || "255,205,120") + "," + a + ")"); g.addColorStop(1, "rgba(" + (c || "255,205,120") + ",0)"); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }

  ART.tpl.tea = {
    bg: function (ctx, rc, p) {
      var R = ART.rnd(p.seed || 5), H = p.hue == null ? 8 : p.hue, TH = p.tent == null ? 12 : p.tent;
      ctx.save(); ctx.translate(rc.x, rc.y); if (p.mir) { ctx.translate(320, 0); ctx.scale(-1, 1); }
      var GY = 178;
      // 뒷벽 (판자/벽돌 + 비닐)
      var wh = p.wall == null ? 28 : p.wall;
      ctx.fillStyle = grad(ctx, 0, 0, 0, GY, [[0, hs(wh, 22, 26)], [1, hs(wh + 6, 26, 44)]]); ctx.fillRect(0, 0, 320, GY);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 60, 320, GY - 60); ctx.clip(); ctx.strokeStyle = INK;
      for (var py = 62, row = 0; py < GY; py += 7, row++) { ctx.globalAlpha = 0.3; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(320, py); ctx.stroke(); for (var px = (row % 2) * 10; px < 320; px += 20) { ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + 7); ctx.stroke(); if (R() < 0.15) { ctx.globalAlpha = 0.12; ctx.fillStyle = R() < 0.5 ? "#fff" : "#000"; ctx.fillRect(px, py, 20, 7); ctx.globalAlpha = 0.3; } } }
      ctx.restore();
      // 비닐 칸막이 + 메뉴 종이띠
      for (var m = 0; m < 6; m++) { var mx = 12 + m * 52 + R() * 12, my = 96 + R() * 14; ctx.save(); ctx.translate(mx, my); ctx.rotate((R() - 0.5) * 0.06); ctx.fillStyle = hs(45 + R() * 20, 40, 82); ctx.fillRect(0, 0, 11, 34); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(0, 0, 11, 34); glyphs(ctx, 1.5, 3, 8, 26, hs(0, 60, 36), R, 3); ctx.restore(); }
      ctx.fillStyle = "rgba(180,210,215,.16)"; ctx.fillRect(0, 70, 320, GY - 70); line(ctx, [[20, 74], [90, GY - 6]], "#fff", 6, 0.07); line(ctx, [[220, 74], [290, GY - 6]], "#fff", 5, 0.06);
      ART.grain(ctx, 0, 0, 320, GY, 31, 800, 0.1);
      // 바닥
      ctx.fillStyle = grad(ctx, 0, GY, 0, 320, [[0, hs(H + 18, 14, 40)], [1, hs(H + 12, 16, 26)]]); ctx.fillRect(0, GY, 320, 320 - GY);
      ctx.save(); ctx.beginPath(); ctx.rect(0, GY, 320, 320 - GY); ctx.clip();
      for (var yy = GY + 8, st = 6; yy < 320; yy += st, st *= 1.25) line(ctx, [[0, yy], [320, yy]], INK, 0.8, 0.22);
      for (var b = 0; b < 46; b++) { ctx.globalAlpha = 0.07 + R() * 0.1; ctx.fillStyle = R() < 0.5 ? "#fff" : "#000"; ctx.fillRect(R() * 320, GY + R() * (320 - GY), 8 + R() * 30, 3 + R() * 6); }
      ctx.globalAlpha = 1; ART.grain(ctx, 0, GY, 320, 320 - GY, 12, 900, 0.1);
      var wg = ctx.createRadialGradient(160, 250, 10, 160, 250, 200); wg.addColorStop(0, "rgba(255,190,100,.28)"); wg.addColorStop(1, "rgba(255,190,100,0)"); ctx.fillStyle = wg; ctx.fillRect(0, GY, 320, 142);
      ctx.restore();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, GY); ctx.lineTo(320, GY); ctx.stroke();
      // 천막 지붕
      var TY = 72, n = 10, sw = 320 / n;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(320, 0); ctx.lineTo(320, TY); for (var i = n; i > 0; i--) { var x1 = i * sw, x0 = x1 - sw; ctx.quadraticCurveTo((x0 + x1) / 2, TY + 15 + (i % 3) * 2, x0, TY); } ctx.lineTo(0, 0); ctx.closePath();
      ctx.save(); ctx.clip();
      for (var s = 0; s < n; s++) { ctx.fillStyle = grad(ctx, 0, 0, 0, TY + 14, [[0, s % 2 ? hs(TH, 55, 36) : hs(45, 30, 78)], [1, s % 2 ? hs(TH, 55, 46) : hs(45, 32, 88)]]); ctx.fillRect(s * sw, 0, sw + 0.5, TY + 20); }
      for (var f = 0; f < 14; f++) { var fx = R() * 320; ctx.globalAlpha = 0.16; ctx.fillStyle = R() < 0.5 ? "#000" : "#fff"; ctx.beginPath(); ctx.moveTo(fx, 0); ctx.quadraticCurveTo(fx + 10 + R() * 14, TY / 2, fx + (R() - 0.5) * 30, TY + 15); ctx.lineTo(fx + 6 + (R() - 0.5) * 30, TY + 15); ctx.quadraticCurveTo(fx + 16 + R() * 14, TY / 2, fx + 5, 0); ctx.fill(); }
      ctx.globalAlpha = 1; ctx.fillStyle = grad(ctx, 0, 0, 0, TY + 14, [[0, "rgba(0,0,0,.35)"], [0.5, "rgba(0,0,0,.05)"], [1, "rgba(20,10,0,.25)"]]); ctx.fillRect(0, 0, 320, TY + 20);
      ART.hatch(ctx, [0, 0, 320, TY + 20], { gap: 5, alpha: 0.08, ang: 1.1 }); ART.grain(ctx, 0, 0, 320, TY + 20, 77, 500, 0.12);
      ctx.restore();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(0, TY); for (var j = 0; j < n; j++) { var xa = j * sw; ctx.quadraticCurveTo(xa + sw / 2, TY + 15 + ((j + 1) % 3) * 2, xa + sw, TY); } ctx.stroke();
      for (var k = 1; k < n; k++) line(ctx, [[k * sw, 0], [k * sw, TY]], INK, 0.7, 0.35);
      // 지지대 기둥
      [8, 312].forEach(function (px) { ctx.beginPath(); ctx.rect(px - 4, 0, 8, GY + 90); fillInk(ctx, grad(ctx, px - 4, 0, px + 4, 0, [[0, "#6f4f31"], [0.5, "#8c6a44"], [1, "#4f3822"]]), 1.6); for (var g = 0; g < 10; g++) line(ctx, [[px - 3, g * 30], [px + 3, g * 30 + 12]], INK, 0.6, 0.3); });
      var vg = ctx.createRadialGradient(160, 190, 110, 160, 190, 250); vg.addColorStop(0, "rgba(30,15,5,0)"); vg.addColorStop(1, "rgba(30,15,5,.38)"); ctx.fillStyle = vg; ctx.fillRect(0, 0, 320, 320);
      ctx.restore();
    },
  };

  function def(name, info, fn) { ART.types["tea_" + name] = fn; if (info) ART.info["tea_" + name] = info; }

  def("counter", { diff: false, movable: false, removable: false, vn: 1 }, function (ctx, o) {
    var u = o.r, w = 6 * u, hgt = 34;
    ctx.beginPath(); ctx.rect(-w / 2, -hgt, w, hgt); fillInk(ctx, grad(ctx, 0, -hgt, 0, 0, [[0, hs(30, 35, 46)], [1, hs(26, 38, 30)]]), 1.8);
    ctx.save(); ctx.clip(); for (var q = 1; q < 8; q++) line(ctx, [[-w / 2 + q * w / 8, -hgt], [-w / 2 + q * w / 8, 0]], INK, 0.9, 0.45); ART.hatch(ctx, [-w / 2, -hgt, w, hgt], { gap: 4, alpha: 0.18 }); ctx.restore();
    ctx.beginPath(); ctx.rect(-w / 2 - 3, -hgt - 6, w + 6, 7); fillInk(ctx, hs(32, 30, 62), 1.6);
    ctx.fillStyle = "rgba(20,10,0,.3)"; ctx.fillRect(-w / 2, -2, w, 2);
  });

  def("lantern", { vn: 4, cy: -0.55 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, col = hs(o.h, 62, 46), lt = hs(o.h, 78, 68);
    ctx.save(); ctx.globalCompositeOperation = "lighter"; glow(ctx, 0, -0.5 * u, 1.5 * u, 0.3); ctx.restore();
    if (v === 2) { line(ctx, [[0, -2 * u], [0, -0.7 * u]], INK, 1.2); ctx.beginPath(); ctx.moveTo(-0.45 * u, -0.45 * u); ctx.quadraticCurveTo(0, -1.0 * u, 0.45 * u, -0.45 * u); ctx.closePath(); fillInk(ctx, hs(o.h, 40, 36), 1.6); ctx.beginPath(); ctx.arc(0, -0.32 * u, 0.15 * u, 0, TAU); fillInk(ctx, "#fff0b0", 1.3); return; }
    if (v === 3) { for (var i = 0; i < 3; i++) { var x = (i - 1) * 0.5 * u, y = (i % 2) * 0.2 * u; line(ctx, [[x, -2 * u], [x, y - 0.8 * u]], INK, 1); ctx.beginPath(); ctx.arc(x, y - 0.4 * u, 0.32 * u, 0, TAU); fillInk(ctx, i % 2 ? "#ffe6a0" : lt, 1.4); } return; }
    line(ctx, [[0, -2 * u], [0, -1.0 * u]], INK, 1.2);
    ctx.beginPath(); ctx.rect(-0.2 * u, -1.05 * u, 0.4 * u, 0.1 * u); fillInk(ctx, "#2f2820", 1.2);
    ctx.beginPath(); if (v === 0) ctx.ellipse(0, -0.5 * u, 0.42 * u, 0.46 * u, 0, 0, TAU); else ART.rrect(ctx, -0.3 * u, -0.95 * u, 0.6 * u, 0.9 * u, 0.2 * u);
    var g = ctx.createRadialGradient(0, -0.5 * u, 0.05 * u, 0, -0.5 * u, 0.55 * u); g.addColorStop(0, lt); g.addColorStop(1, col); fillInk(ctx, g, 1.6);
    for (var k = -1; k <= 1; k++) line(ctx, [[k * 0.18 * u, -0.95 * u], [k * 0.3 * u, -0.5 * u], [k * 0.18 * u, -0.05 * u]], INK, 0.8, 0.4);
    ctx.beginPath(); ctx.rect(-0.18 * u, -0.07 * u, 0.36 * u, 0.1 * u); fillInk(ctx, "#2f2820", 1.2); line(ctx, [[0, 0.03 * u], [0, 0.35 * u]], col, 1.5);
  });

  def("menu", { vn: 4, movable: false, cy: -0.5, rf: 0.8 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, R = ART.rnd(o.k + 3), w = [1.5, 1.0, 1.2, 1.6][v] * u, hgt = [0.9, 1.2, 0.8, 0.7][v] * u;
    line(ctx, [[-w * 0.4, -hgt - 0.45 * u], [-w * 0.4, -hgt]], INK, 1.2); line(ctx, [[w * 0.4, -hgt - 0.45 * u], [w * 0.4, -hgt]], INK, 1.2);
    ctx.save(); ctx.translate(0, -hgt / 2);
    if (v === 1) { for (var i = 0; i < 4; i++) { ctx.save(); ctx.translate((i - 1.5) * w * 0.26, 0); ctx.beginPath(); ctx.rect(-w * 0.1, -hgt / 2, w * 0.2, hgt); fillInk(ctx, hs(o.h + i * 10, 35, 80), 1.2); glyphs(ctx, -w * 0.08, -hgt * 0.4, w * 0.16, hgt * 0.8, hs(0, 70, 34), R, 3); ctx.restore(); } }
    else { ctx.beginPath(); ART.rrect(ctx, -w / 2, -hgt / 2, w, hgt, v === 2 ? 0.3 * u : 3); fillInk(ctx, grad(ctx, 0, -hgt / 2, 0, hgt / 2, [[0, v === 0 ? "#2f3b34" : hs(o.h, 45, 44)], [1, v === 0 ? "#1d2621" : hs(o.h, 45, 30)]]), 2);
      ctx.strokeStyle = v === 0 ? "#caa66a" : "rgba(255,240,200,.6)"; ctx.lineWidth = 1.2; ctx.strokeRect(-w / 2 + 3, -hgt / 2 + 3, w - 6, hgt - 6);
      for (var r2 = 0; r2 < (v === 3 ? 1 : 3); r2++) glyphs(ctx, -w * 0.38, -hgt * 0.38 + r2 * hgt * 0.27, w * 0.52, hgt * (v === 3 ? 0.5 : 0.2), v === 0 ? "#f1e6c8" : "#f7edd6", R, 3);
      if (v !== 3) for (var r3 = 0; r3 < 3; r3++) line(ctx, [[w * 0.22, -hgt * 0.3 + r3 * hgt * 0.27], [w * 0.38, -hgt * 0.3 + r3 * hgt * 0.27]], "#f1e6c8", 1.5); }
    ctx.restore();
  });

  function tableBase(ctx, u, c) {
    // 둥근 테이블: 윗면 타원 + 다리
    ctx.fillStyle = "rgba(20,12,6,.3)"; ctx.beginPath(); ctx.ellipse(0, 0, 1.0 * u, 0.18 * u, 0, 0, TAU); ctx.fill();
    line(ctx, [[-0.5 * u, -0.1 * u], [-0.12 * u, -0.78 * u]], INK, 3.4); line(ctx, [[0.5 * u, -0.1 * u], [0.12 * u, -0.78 * u]], INK, 3.4);
    line(ctx, [[-0.5 * u, -0.1 * u], [-0.12 * u, -0.78 * u]], "#8a8a82", 1.6); line(ctx, [[0.5 * u, -0.1 * u], [0.12 * u, -0.78 * u]], "#8a8a82", 1.6);
    ctx.beginPath(); ctx.ellipse(0, -0.8 * u, 0.95 * u, 0.28 * u, 0, 0, TAU); ctx.lineWidth = 1.7; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -0.78 * u, 0.95 * u, 0.28 * u, 0, 0, Math.PI); ctx.lineTo(0.95 * u, -0.86 * u); ctx.ellipse(0, -0.86 * u, 0.95 * u, 0.28 * u, 0, Math.PI, 0, true); ctx.closePath(); fillInk(ctx, hs(c, 20, 30), 1.4);
    ctx.beginPath(); ctx.ellipse(0, -0.86 * u, 0.95 * u, 0.28 * u, 0, 0, TAU); fillInk(ctx, grad(ctx, -u, -u, u, -0.6 * u, [[0, hs(c, 40, 74)], [1, hs(c, 40, 58)]]), 1.7);
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(0, -0.86 * u, 0.7 * u, 0.2 * u, 0, 0, TAU); ctx.stroke(); ART.hatch(ctx, [-u, -1.2 * u, 2 * u, 0.7 * u], { gap: 4, alpha: 0.1 }); ctx.restore();
  }
  function plate(ctx, x, y, rx, c, food) { ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.32, 0, 0, TAU); fillInk(ctx, "#efe6d2", 1.1); ctx.beginPath(); ctx.ellipse(x, y - 1, rx * 0.72, rx * 0.22, 0, 0, TAU); fillInk(ctx, hs(c, food ? 60 : 40, 48), 0.9); }
  function bottleShape(ctx, x, y, s, c) { ctx.beginPath(); ctx.moveTo(x - 0.1 * s, y); ctx.lineTo(x - 0.1 * s, y - 0.55 * s); ctx.lineTo(x - 0.04 * s, y - 0.75 * s); ctx.lineTo(x - 0.04 * s, y - 1.0 * s); ctx.lineTo(x + 0.04 * s, y - 1.0 * s); ctx.lineTo(x + 0.04 * s, y - 0.75 * s); ctx.lineTo(x + 0.1 * s, y - 0.55 * s); ctx.lineTo(x + 0.1 * s, y); ctx.closePath(); fillInk(ctx, c, 1.1); ctx.fillStyle = "#f4ecd6"; ctx.fillRect(x - 0.1 * s + 0.5, y - 0.45 * s, 0.2 * s - 1, 0.22 * s); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(x - 0.07 * s, y - 0.95 * s, 0.025 * s + 0.4, 0.9 * s); }
  def("table", { vn: 4, cy: -0.95, rf: 1.0 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, R = ART.rnd(o.k + 8);
    tableBase(ctx, u, o.h);
    var ty = -0.86 * u;
    if (v === 0) { // 불판 전골
      ctx.beginPath(); ctx.ellipse(0, ty - 0.02 * u, 0.42 * u, 0.13 * u, 0, 0, TAU); fillInk(ctx, "#4a4640", 1.4); ctx.beginPath(); ctx.ellipse(0, ty - 0.06 * u, 0.36 * u, 0.1 * u, 0, 0, TAU); fillInk(ctx, hs(5, 70, 40), 1); for (var i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc((R() - 0.5) * 0.5 * u, ty - 0.07 * u + (R() - 0.5) * 0.06 * u, 0.04 * u + 1, 0, TAU); ctx.fillStyle = i % 2 ? "#e8d27a" : "#79a85a"; ctx.fill(); }
      plate(ctx, -0.62 * u, ty + 0.05 * u, 0.2 * u, 40, 1); plate(ctx, 0.62 * u, ty + 0.05 * u, 0.2 * u, 100, 1);
    } else if (v === 1) { // 꼬치/어묵
      for (var s = 0; s < 4; s++) { var x = (s - 1.5) * 0.18 * u; line(ctx, [[x - 0.05 * u, ty - 0.55 * u], [x + 0.02 * u, ty]], "#caa66a", 1.6); [0.15, 0.3, 0.45].forEach(function (t, k) { ctx.beginPath(); ctx.ellipse(x - 0.03 * u + t * 0.07 * u, ty - t * u + 0.1 * u, 0.06 * u, 0.04 * u, 0, 0, TAU); fillInk(ctx, k % 2 ? "#e5c58a" : "#c8825a", 0.8); }); }
      ctx.beginPath(); ART.rrect(ctx, 0.35 * u, ty - 0.18 * u, 0.4 * u, 0.2 * u, 3); fillInk(ctx, "#f2ead8", 1.2); plate(ctx, -0.65 * u, ty + 0.05 * u, 0.2 * u, 20, 1);
    } else if (v === 2) { // 전/튀김 접시 + 그릇
      plate(ctx, -0.2 * u, ty + 0.02 * u, 0.42 * u, 35, 1); for (var k2 = 0; k2 < 4; k2++) { ctx.beginPath(); ctx.ellipse(-0.35 * u + k2 * 0.15 * u, ty - 0.04 * u - (k2 % 2) * 0.03 * u, 0.09 * u, 0.05 * u, 0.2, 0, TAU); fillInk(ctx, hs(32, 70, 56), 0.9); }
      ctx.beginPath(); ctx.ellipse(0.55 * u, ty - 0.02 * u, 0.2 * u, 0.07 * u, 0, 0, TAU); ctx.lineTo(0.5 * u, ty + 0.08 * u); ctx.ellipse(0.55 * u, ty + 0.1 * u, 0.15 * u, 0.05 * u, 0, 0, Math.PI); ctx.closePath(); fillInk(ctx, "#e6dcc8", 1.1);
    } else { // 국그릇 + 반찬
      [-0.5, 0.0, 0.5].forEach(function (dx, i) { ctx.beginPath(); ctx.ellipse(dx * u, ty - 0.01 * u, 0.2 * u, 0.07 * u, 0, 0, Math.PI); ctx.lineTo(dx * u - 0.12 * u, ty + 0.1 * u); ctx.lineTo(dx * u + 0.12 * u, ty + 0.1 * u); ctx.closePath(); fillInk(ctx, i === 1 ? hs(o.h, 30, 78) : "#e6dcc8", 1.1); ctx.beginPath(); ctx.ellipse(dx * u, ty - 0.01 * u, 0.2 * u, 0.07 * u, 0, 0, TAU); fillInk(ctx, hs(i * 40 + 10, 65, 44), 1); });
    }
    // 병 + 컵
    bottleShape(ctx, 0.35 * u, ty + 0.03 * u, 0.55 * u, hs(150, 40, 36)); bottleShape(ctx, 0.5 * u, ty - 0.02 * u, 0.55 * u, hs(150, 40, 40));
    ctx.beginPath(); ctx.rect(-0.1 * u, ty - 0.1 * u, 0.1 * u, 0.12 * u); fillInk(ctx, "#dfe8e4", 1);
  });

  def("stool", { vn: 4, cy: -0.4, rf: 0.7 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, c = hs(o.h, 50, 44);
    ctx.fillStyle = "rgba(20,12,6,.3)"; ctx.beginPath(); ctx.ellipse(0, 0, 0.55 * u, 0.1 * u, 0, 0, TAU); ctx.fill();
    if (v === 0 || v === 3) { line(ctx, [[-0.3 * u, -0.05 * u], [-0.22 * u, -0.5 * u]], INK, 3.4); line(ctx, [[0.3 * u, -0.05 * u], [0.22 * u, -0.5 * u]], INK, 3.4); line(ctx, [[-0.3 * u, -0.05 * u], [-0.22 * u, -0.5 * u]], "#8a8a82", 1.4); line(ctx, [[0.3 * u, -0.05 * u], [0.22 * u, -0.5 * u]], "#8a8a82", 1.4); ctx.beginPath(); ctx.ellipse(0, -0.52 * u, 0.36 * u, 0.1 * u, 0, 0, TAU); fillInk(ctx, c, 1.6); if (v === 3) { ctx.beginPath(); ctx.arc(0, -0.58 * u, 0.2 * u, 3.14, 0); fillInk(ctx, "#e7d8b8", 1.2); } }
    else if (v === 1) { ctx.beginPath(); ctx.rect(-0.3 * u, -0.6 * u, 0.6 * u, 0.6 * u); fillInk(ctx, hs(o.h, 60, 42), 1.6); for (var i = 1; i < 3; i++) line(ctx, [[-0.3 * u, -i * 0.2 * u], [0.3 * u, -i * 0.2 * u]], INK, 0.8, 0.5); ctx.beginPath(); ctx.ellipse(0, -0.6 * u, 0.3 * u, 0.08 * u, 0, 0, TAU); fillInk(ctx, hs(o.h, 50, 56), 1.3); }
    else { ctx.beginPath(); ctx.moveTo(-0.28 * u, -0.5 * u); ctx.lineTo(0.28 * u, -0.5 * u); ctx.lineTo(0.22 * u, 0); ctx.lineTo(-0.22 * u, 0); ctx.closePath(); fillInk(ctx, "#b98a52", 1.5); for (var j = -2; j < 3; j++) line(ctx, [[j * 0.1 * u, -0.5 * u], [j * 0.08 * u, 0]], INK, 0.7, 0.5); ctx.beginPath(); ctx.ellipse(0, -0.5 * u, 0.28 * u, 0.08 * u, 0, 0, TAU); fillInk(ctx, hs(o.h, 45, 50), 1.3); }
  });

  def("pot", { vn: 4, cy: -0.6, rf: 0.9 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, c = hs(o.h, 25, 50), R = ART.rnd(o.k + 6);
    ctx.fillStyle = "rgba(20,12,6,.3)"; ctx.beginPath(); ctx.ellipse(0, 0, 0.85 * u, 0.12 * u, 0, 0, TAU); ctx.fill();
    // 김
    ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 3; ctx.lineCap = "round"; for (var s = -1; s <= 1; s++) { ctx.beginPath(); ctx.moveTo(s * 0.25 * u, -0.85 * u); ctx.bezierCurveTo(s * 0.25 * u + 12, -1.1 * u, s * 0.25 * u - 12, -1.3 * u, s * 0.25 * u + 3, -1.6 * u); ctx.stroke(); } ctx.restore();
    if (v === 0) { // 어묵탕 큰 솥
      ctx.beginPath(); ctx.moveTo(-0.7 * u, -0.9 * u); ctx.lineTo(0.7 * u, -0.9 * u); ctx.lineTo(0.62 * u, -0.05 * u); ctx.lineTo(-0.62 * u, -0.05 * u); ctx.closePath(); fillInk(ctx, grad(ctx, -0.7 * u, 0, 0.7 * u, 0, [[0, "#6f6c66"], [0.5, "#aaa69c"], [1, "#4f4c47"]]), 1.8);
      ctx.beginPath(); ctx.ellipse(0, -0.9 * u, 0.7 * u, 0.14 * u, 0, 0, TAU); fillInk(ctx, hs(30, 55, 46), 1.5); for (var i = 0; i < 6; i++) line(ctx, [[-0.5 * u + i * 0.2 * u, -0.95 * u], [-0.48 * u + i * 0.2 * u, -1.35 * u]], "#caa66a", 1.5);
      for (var k = 0; k < 6; k++) { ctx.beginPath(); ctx.ellipse(-0.5 * u + k * 0.2 * u, -1.0 * u - (k % 2) * 0.05 * u, 0.08 * u, 0.05 * u, 0, 0, TAU); fillInk(ctx, hs(o.h, 40, 62), 0.8); }
      ctx.beginPath(); ctx.rect(-0.55 * u, -0.5 * u, 0.2 * u, 0.12 * u); fillInk(ctx, hs(o.h, 60, 42), 1);
    } else if (v === 1) { // 떡볶이 팬
      ctx.beginPath(); ctx.ellipse(0, -0.25 * u, 0.8 * u, 0.28 * u, 0, 0, TAU); fillInk(ctx, "#3d3a36", 1.7); ctx.beginPath(); ctx.ellipse(0, -0.3 * u, 0.7 * u, 0.22 * u, 0, 0, TAU); fillInk(ctx, hs(o.h, 75, 42), 1.2); for (var t = 0; t < 12; t++) { ctx.beginPath(); ctx.ellipse((R() - 0.5) * 1.0 * u, -0.3 * u + (R() - 0.5) * 0.2 * u, 0.1 * u, 0.04 * u, R() * 3, 0, TAU); fillInk(ctx, hs(o.h + 10, 70, 56), 0.7); }
      line(ctx, [[0.8 * u, -0.25 * u], [1.25 * u, -0.35 * u]], INK, 3);
    } else if (v === 2) { // 주전자(보리차)
      ctx.beginPath(); ctx.moveTo(-0.45 * u, -0.1 * u); ctx.quadraticCurveTo(-0.6 * u, -0.7 * u, -0.25 * u, -0.85 * u); ctx.lineTo(0.25 * u, -0.85 * u); ctx.quadraticCurveTo(0.6 * u, -0.7 * u, 0.45 * u, -0.1 * u); ctx.closePath(); fillInk(ctx, grad(ctx, -0.5 * u, 0, 0.5 * u, 0, [[0, hs(o.h, 30, 40)], [0.45, hs(o.h, 35, 62)], [1, hs(o.h, 30, 32)]]), 1.8);
      ctx.beginPath(); ctx.arc(0, -0.9 * u, 0.1 * u, 0, TAU); fillInk(ctx, "#3a2a1f", 1.2); line(ctx, [[0.42 * u, -0.45 * u], [0.8 * u, -0.7 * u]], INK, 5); line(ctx, [[0.42 * u, -0.45 * u], [0.8 * u, -0.7 * u]], c, 2.5); ctx.beginPath(); ctx.arc(-0.1 * u, -0.9 * u, 0.5 * u, 3.5, 5.9); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    } else { // 찜기 (대나무 단)
      for (var l = 0; l < 3; l++) { ctx.beginPath(); ART.rrect(ctx, -0.5 * u, -0.28 * u * (l + 1) - 0.02 * u, u, 0.28 * u, 3); fillInk(ctx, hs(36, 45, 56 - l * 3), 1.5); for (var b = -3; b <= 3; b++) line(ctx, [[b * 0.14 * u, -0.28 * u * (l + 1)], [b * 0.14 * u, -0.28 * u * l - 0.02 * u]], INK, 0.7, 0.45); }
      ctx.beginPath(); ctx.ellipse(0, -0.86 * u, 0.55 * u, 0.12 * u, 0, 0, TAU); fillInk(ctx, hs(34, 45, 62), 1.5); ctx.beginPath(); ctx.ellipse(0, -0.9 * u, 0.1 * u, 0.04 * u, 0, 0, TAU); fillInk(ctx, "#3a2a1f", 1);
    }
  });

  def("crate", { vn: 4, cy: -0.55, rf: 0.9 }, function (ctx, o) { // 병 상자
    var u = o.r, v = o.v || 0, lb = hs(o.h, 60, 56);
    ctx.fillStyle = "rgba(20,12,6,.3)"; ctx.beginPath(); ctx.ellipse(0, 0, 0.95 * u, 0.12 * u, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.rect(-0.7 * u, -0.38 * u, 1.4 * u, 0.38 * u); fillInk(ctx, v === 1 ? hs(5, 60, 40) : (v === 3 ? "#3d6a8a" : "#a0764a"), 1.7); ctx.save(); ctx.clip(); for (var p = 1; p < 3; p++) line(ctx, [[-0.7 * u, -p * 0.126 * u], [0.7 * u, -p * 0.126 * u]], INK, 0.8, 0.5); ART.hatch(ctx, [-0.7 * u, -0.4 * u, 1.4 * u, 0.4 * u], { gap: 4, alpha: 0.12 }); ctx.restore();
    var n = v === 2 ? 5 : 6;
    for (var i = 0; i < n; i++) { var x = (i / (n - 1) - 0.5) * 1.1 * u; if (v === 2) { ctx.beginPath(); ctx.rect(x - 0.09 * u, -0.9 * u, 0.18 * u, 0.55 * u); fillInk(ctx, hs(o.h + i * 6, 50, 52), 1); ctx.fillStyle = "#f4ecd6"; ctx.fillRect(x - 0.09 * u, -0.7 * u, 0.18 * u, 0.2 * u); } else { bottleShape(ctx, x, -0.3 * u, 0.85 * u, v === 3 ? hs(40, 60, 42) : hs(150, 45, 36)); ctx.fillStyle = lb; ctx.fillRect(x - 0.08 * u, -0.5 * u, 0.16 * u, 0.15 * u); } }
  });

  def("cooler", { vn: 4, cy: -0.9, rf: 1.0 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, c = hs(o.h, 55, 44);
    ctx.fillStyle = "rgba(20,12,6,.3)"; ctx.beginPath(); ctx.ellipse(0, 0, 0.7 * u, 0.1 * u, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ART.rrect(ctx, -0.55 * u, -1.5 * u, 1.1 * u, 1.5 * u, 6); fillInk(ctx, grad(ctx, -0.55 * u, 0, 0.55 * u, 0, [[0, hs(o.h, 50, 36)], [0.5, c], [1, hs(o.h, 55, 30)]]), 2);
    ctx.save(); ctx.clip(); ART.hatch(ctx, [-0.6 * u, -1.5 * u, 1.2 * u, 1.5 * u], { gap: 4, alpha: 0.12 }); ctx.restore();
    ctx.beginPath(); ART.rrect(ctx, -0.42 * u, -1.38 * u, 0.84 * u, 1.05 * u, 4); fillInk(ctx, grad(ctx, 0, -1.4 * u, 0, -0.3 * u, [[0, "#cfe3e6"], [1, "#8fb0b8"]]), 1.4);
    for (var r = 0; r < 3; r++) { line(ctx, [[-0.42 * u, -1.38 * u + (r + 1) * 0.26 * u], [0.42 * u, -1.38 * u + (r + 1) * 0.26 * u]], INK, 1, 0.5); for (var b = 0; b < 4; b++) { if (v === 1 && r === 2) break; bottleShape(ctx, -0.3 * u + b * 0.2 * u, -1.38 * u + (r + 1) * 0.26 * u, 0.28 * u, b % 2 ? hs(150, 45, 40) : (v === 2 ? hs(30, 70, 50) : hs(48, 60, 56))); } }
    ctx.beginPath(); ctx.ellipse(0, -0.2 * u, 0.12 * u, 0.04 * u, 0, 0, TAU); fillInk(ctx, "#2a2a2a", 1); ctx.beginPath(); ctx.rect(0.44 * u, -1.0 * u, 0.04 * u, 0.4 * u); fillInk(ctx, "#d8d2c0", 1);
    glyphs(ctx, -0.35 * u, -1.47 * u, 0.7 * u, 0.1 * u, "#f4ecd6", ART.rnd(o.k), 3);
  });

  def("bowls", { vn: 4, cy: -0.4, rf: 0.7 }, function (ctx, o) { // 그릇 탑 / 수저통
    var u = o.r, v = o.v || 0;
    ctx.fillStyle = "rgba(20,12,6,.25)"; ctx.beginPath(); ctx.ellipse(0, 0, 0.6 * u, 0.08 * u, 0, 0, TAU); ctx.fill();
    if (v === 0) { for (var i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-0.4 * u, -i * 0.14 * u - 0.12 * u); ctx.lineTo(0.4 * u, -i * 0.14 * u - 0.12 * u); ctx.lineTo(0.3 * u, -i * 0.14 * u); ctx.lineTo(-0.3 * u, -i * 0.14 * u); ctx.closePath(); fillInk(ctx, i % 2 ? "#e9e0cc" : hs(o.h, 35, 70), 1.2); } }
    else if (v === 1) { ctx.beginPath(); ART.rrect(ctx, -0.3 * u, -0.7 * u, 0.6 * u, 0.7 * u, 4); fillInk(ctx, hs(o.h, 45, 50), 1.5); for (var s = 0; s < 6; s++) line(ctx, [[-0.2 * u + s * 0.08 * u, -0.7 * u], [-0.22 * u + s * 0.09 * u, -1.0 * u]], "#c9c4b8", 2); }
    else if (v === 2) { for (var j = 0; j < 3; j++) { ctx.beginPath(); ctx.ellipse((j - 1) * 0.36 * u, -0.1 * u, 0.2 * u, 0.1 * u, 0, 0, TAU); fillInk(ctx, hs(o.h + j * 30, 45, 56), 1.2); ctx.beginPath(); ctx.arc((j - 1) * 0.36 * u, -0.12 * u, 0.12 * u, 3.14, 0); fillInk(ctx, hs(o.h + j * 30, 45, 66), 1); } }
    else { ctx.beginPath(); ctx.moveTo(-0.3 * u, -0.5 * u); ctx.lineTo(0.3 * u, -0.5 * u); ctx.lineTo(0.22 * u, 0); ctx.lineTo(-0.22 * u, 0); ctx.closePath(); fillInk(ctx, hs(o.h, 35, 62), 1.5); ctx.beginPath(); ctx.ellipse(0, -0.5 * u, 0.3 * u, 0.08 * u, 0, 0, TAU); fillInk(ctx, hs(o.h, 25, 30), 1.2); ctx.beginPath(); ctx.arc(0, -0.58 * u, 0.12 * u, 0, TAU); fillInk(ctx, "#f1e6c8", 1); }
  });
})();
