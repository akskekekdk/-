/* 큰 장면 winter (960x640): 겨울 마을 · 스케이트장 · 눈썰매장. 물체 접두어 winter_ */
(function () {
  var A = ART, INK = A.INK, hs = A.hs, T = A.types;
  var FONT = "'IPAGothic','Noto Sans',sans-serif";
  var SNOW = "#f5f8fb", SNOW2 = "#dbe5ef", SNOW3 = "#bccbdc";
  function ink(ctx, lw) { ctx.lineWidth = lw || 1.5; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function fi(ctx, col, lw) { ctx.fillStyle = col; ctx.fill(); ink(ctx, lw); }
  function lw0(o, k) { return Math.max(1.2, (o.r || 40) * (k || 0.04)); }
  function shadow(ctx, w, h, a) { ctx.save(); ctx.fillStyle = "rgba(120,145,180," + (a || 0.3) + ")"; ctx.beginPath(); ctx.ellipse(0, 0, w, h, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  function circ(ctx, x, y, r, col, lw) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); fi(ctx, col, lw); }
  function line(ctx, pts, lw, col) { ctx.beginPath(); pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.strokeStyle = col || INK; ctx.lineWidth = lw; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function text(ctx, s, x, y, size, col) { ctx.save(); ctx.font = "bold " + size + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); }
  function cloud(ctx, x, y, s) {
    ctx.beginPath(); ctx.moveTo(x - s, y);
    ctx.bezierCurveTo(x - s * 1.1, y - s * 0.5, x - s * 0.5, y - s * 0.7, x - s * 0.35, y - s * 0.4);
    ctx.bezierCurveTo(x - s * 0.2, y - s * 1.0, x + s * 0.5, y - s * 1.0, x + s * 0.5, y - s * 0.45);
    ctx.bezierCurveTo(x + s * 0.9, y - s * 0.7, x + s * 1.3, y - s * 0.2, x + s * 1.0, y); ctx.closePath(); fi(ctx, "rgba(255,255,255,.93)", 1.1);
  }
  function bulb(ctx, x, y, r, hue) { ctx.save(); ctx.fillStyle = hs(hue, 90, 70, 0.28); ctx.beginPath(); ctx.arc(x, y, r * 2.1, 0, 6.3); ctx.fill(); ctx.restore(); circ(ctx, x, y, r, hs(hue, 85, 62), Math.max(0.8, r * 0.35)); }
  function bulbString(ctx, x0, y0, x1, y1, sag, n, hue, r) {
    var pts = []; for (var i = 0; i <= 20; i++) { var t = i / 20; pts.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag]); }
    line(ctx, pts, 1, INK);
    for (var j = 1; j < n; j++) { var q = j / n; bulb(ctx, x0 + (x1 - x0) * q, y0 + (y1 - y0) * q + Math.sin(q * Math.PI) * sag + r * 1.2, r, hue + j * 55); }
  }
  // 눈 쌓인 삼각 층
  function tier(ctx, cx, ty, by, hw, col, snowF) {
    ctx.beginPath(); ctx.moveTo(cx, ty); ctx.lineTo(cx + hw, by); ctx.quadraticCurveTo(cx, by + (by - ty) * 0.12, cx - hw, by); ctx.closePath(); fi(ctx, col, 1.3);
    ctx.save(); ctx.clip();
    var sy = ty + (by - ty) * snowF; ctx.beginPath(); ctx.moveTo(cx, ty - 3); ctx.lineTo(cx + hw * 1.1, sy + (by - ty) * 0.15);
    var n = 4; for (var i = 0; i < n; i++) { var xa = cx + hw * 1.1 - (hw * 2.2) * (i + 0.5) / n; ctx.quadraticCurveTo(xa + hw * 0.1, sy + (by - ty) * 0.02 + (i % 2) * (by - ty) * 0.08, cx + hw * 1.1 - (hw * 2.2) * (i + 1) / n, sy + (by - ty) * 0.15); }
    ctx.closePath(); ctx.fillStyle = SNOW; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(cx, ty); ctx.lineTo(cx + hw, by); ctx.quadraticCurveTo(cx, by + (by - ty) * 0.12, cx - hw, by); ctx.closePath(); ink(ctx, 1.3);
  }
  function logs(ctx, x, y, w, h, hue) {
    A.rrect(ctx, x, y, w, h, h * 0.4); fi(ctx, hs(hue, 32, 44), 1.2);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.strokeStyle = "rgba(60,35,15,.45)"; ctx.lineWidth = 0.8;
    for (var yy = y + h * 0.33; yy < y + h; yy += h * 0.33) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); } ctx.restore();
  }
  function snowCapRect(ctx, x, y, w, hh) { ctx.beginPath(); ctx.moveTo(x - hh * 0.3, y + hh * 0.5); ctx.quadraticCurveTo(x, y - hh * 0.3, x + w * 0.15, y - hh * 0.2); ctx.quadraticCurveTo(x + w * 0.5, y - hh * 0.9, x + w * 0.85, y - hh * 0.2); ctx.quadraticCurveTo(x + w, y - hh * 0.3, x + w + hh * 0.3, y + hh * 0.5); ctx.quadraticCurveTo(x + w * 0.9, y + hh * 0.2, x + w * 0.75, y + hh * 0.55); ctx.quadraticCurveTo(x + w * 0.55, y + hh * 0.15, x + w * 0.35, y + hh * 0.55); ctx.quadraticCurveTo(x + w * 0.2, y + hh * 0.2, x - hh * 0.3, y + hh * 0.5); ctx.closePath(); fi(ctx, SNOW, 1.2); }

  // ---------- 배경 ----------
  A.tpl.winter = {
    bg: function (ctx, rc, p) {
      var r = A.rnd(p.seed || 5), sky = p.sky || 206, i, x, y;
      ctx.save();
      if (p.mir) { ctx.translate(960, 0); ctx.scale(-1, 1); }
      var g = A.grad(ctx, 0, 0, 0, 240, [[0, hs(sky, 42, 80)], [1, hs(sky, 40, 92)]]); ctx.fillStyle = g; ctx.fillRect(0, 0, 960, 250);
      cloud(ctx, 150 + r() * 80, 46 + r() * 18, 52); cloud(ctx, 470 + r() * 90, 70 + r() * 14, 44); cloud(ctx, 760 + r() * 80, 38 + r() * 14, 58); cloud(ctx, 20, 96, 36);
      // 먼 산 2겹
      var layers = [[hs(sky + 8, 24, 80), 150, 60], [hs(sky + 14, 22, 72), 175, 52]];
      layers.forEach(function (L, li) {
        var peaks = [], px = -40 + r() * 40; while (px < 1000) { peaks.push([px, L[1] - L[2] * (0.45 + r() * 0.55)]); px += 120 + r() * 110; peaks.push([px - 55 - r() * 30, L[1] - L[2] * (0.1 + r() * 0.2)]); }
        ctx.beginPath(); ctx.moveTo(-50, 240); ctx.lineTo(-50, L[1]); peaks.forEach(function (q) { ctx.lineTo(q[0], q[1]); }); ctx.lineTo(1010, L[1]); ctx.lineTo(1010, 240); ctx.closePath(); fi(ctx, L[0], 1.3);
        ctx.save(); ctx.clip();
        peaks.forEach(function (q, qi) { if (qi % 2 === 0) { var d = 34 + r() * 14; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] + d * 0.8, q[1] + d); ctx.lineTo(q[0] + d * 0.35, q[1] + d * 0.7); ctx.lineTo(q[0] + d * 0.05, q[1] + d * 1.05); ctx.lineTo(q[0] - d * 0.35, q[1] + d * 0.72); ctx.lineTo(q[0] - d * 0.85, q[1] + d); ctx.closePath(); ctx.fillStyle = SNOW; ctx.fill(); ink(ctx, 1); } });
        ctx.restore();
      });
      // 원경 침엽수 숲
      for (i = 0; i < 70; i++) { x = i * 14.5 + r() * 8 - 10; y = 226 + r() * 10; var s = 12 + r() * 12; tier(ctx, x, y - s * 2.2, y - s * 1.1, s * 0.55, hs(168, 22, 50 + r() * 8), 0.5); tier(ctx, x, y - s * 1.6, y, s * 0.72, hs(168, 22, 46 + r() * 8), 0.45); }
      // 눈 덮인 땅
      ctx.beginPath(); ctx.moveTo(-10, 232); ctx.bezierCurveTo(200, 222, 500, 240, 970, 226); ctx.lineTo(970, 650); ctx.lineTo(-10, 650); ctx.closePath(); ctx.fillStyle = hs(210, 30, 95); ctx.fill(); ink(ctx, 1.2);
      ctx.fillStyle = hs(214, 34, 90); for (i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(r() * 960, 246 + r() * 30, 60 + r() * 80, 7 + r() * 5, 0, 0, 6.3); ctx.fill(); }
      // 썰매 언덕
      var hx = p.hillx || 810, hy = p.hilly || 160;
      ctx.beginPath(); ctx.moveTo(520, 338); ctx.bezierCurveTo(590, 330, 650, 270, 720, 215); ctx.bezierCurveTo(770, hy + 10, hx - 40, hy - 4, hx, hy); ctx.bezierCurveTo(hx + 60, hy - 4, 930, 190, 975, 200); ctx.lineTo(975, 346); ctx.bezierCurveTo(800, 360, 640, 356, 520, 338); ctx.closePath();
      ctx.fillStyle = SNOW; ctx.fill(); ink(ctx, 1.3);
      ctx.save(); ctx.clip(); ctx.fillStyle = hs(214, 40, 90); ctx.beginPath(); ctx.moveTo(520, 346); ctx.bezierCurveTo(640, 330, 820, 330, 975, 300); ctx.lineTo(975, 360); ctx.lineTo(520, 360); ctx.fill();
      ctx.strokeStyle = hs(212, 40, 82); ctx.lineWidth = 3; ctx.lineCap = "round";
      [[0, 0], [12, 2], [64, 0], [76, 2]].forEach(function (d) { ctx.beginPath(); ctx.moveTo(hx - 40 + d[0], hy + 20); ctx.bezierCurveTo(hx - 70 + d[0], 250, hx - 160 + d[0], 300, hx - 250 + d[0] * 1.4, 340); ctx.stroke(); });
      ctx.restore();
      // 얼어붙은 호수
      var lx = 330, ly = 398, rx = 292, ry = 96;
      ctx.beginPath(); ctx.ellipse(lx, ly + 4, rx + 12, ry + 9, 0, 0, 6.3); ctx.fillStyle = hs(214, 34, 86); ctx.fill(); ink(ctx, 1.2);
      ctx.beginPath(); ctx.ellipse(lx, ly, rx, ry, 0, 0, 6.3); ctx.fillStyle = A.grad(ctx, 0, ly - ry, 0, ly + ry, [[0, hs(p.lake || 196, 48, 80)], [1, hs(p.lake || 196, 42, 90)]]); ctx.fill(); ink(ctx, 1.4);
      ctx.save(); ctx.beginPath(); ctx.ellipse(lx, ly, rx, ry, 0, 0, 6.3); ctx.clip();
      ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 2; ctx.lineCap = "round";
      for (i = 0; i < 14; i++) { x = 60 + r() * 520; y = 320 + r() * 150; var L = 30 + r() * 60; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y - L * 0.25); ctx.stroke(); }
      ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1.2;
      for (i = 0; i < 9; i++) { x = 80 + r() * 480; y = 330 + r() * 130; var a0 = r() * 3; ctx.beginPath(); ctx.ellipse(x, y, 40 + r() * 80, 10 + r() * 16, (r() - 0.5) * 0.3, a0, a0 + 1.6 + r()); ctx.stroke(); }
      ctx.strokeStyle = hs(205, 40, 62, 0.55); ctx.lineWidth = 1;
      for (i = 0; i < 4; i++) { x = 100 + r() * 460; y = 340 + r() * 110; ctx.beginPath(); ctx.moveTo(x, y); for (var k = 0; k < 4; k++) { x += (r() - 0.3) * 22; y += (r() - 0.5) * 12; ctx.lineTo(x, y); } ctx.stroke(); }
      ctx.restore();
      // 호수 가장자리 눈 덩이 / 갈대
      for (i = 0; i < 22; i++) { var an = r() * 6.28; x = lx + Math.cos(an) * (rx + 8); y = ly + Math.sin(an) * (ry + 6); if (an > 0.2 && an < 2.9 && r() < 0.6) continue; ctx.beginPath(); ctx.ellipse(x, y - 2, 12 + r() * 10, 5 + r() * 3, 0, 0, 6.3); fi(ctx, SNOW, 1.1); }
      // 눈 위 음영·발자국·반짝임
      ctx.fillStyle = hs(214, 32, 88); for (i = 0; i < 12; i++) { x = r() * 960; y = 500 + r() * 140; ctx.beginPath(); ctx.ellipse(x, y, 40 + r() * 70, 5 + r() * 5, 0, 0, 6.3); ctx.fill(); }
      ctx.strokeStyle = "rgba(150,170,200,.55)"; ctx.lineWidth = 1.2; for (i = 0; i < 26; i++) { x = 600 + i * 11; y = 520 + Math.sin(i * 0.7) * 6 + (i % 2) * 4; ctx.beginPath(); ctx.ellipse(x, y, 3.2, 1.6, 0.3, 0, 6.3); ctx.stroke(); }
      ctx.fillStyle = "rgba(255,255,255,.95)"; for (i = 0; i < 70; i++) { ctx.beginPath(); ctx.arc(r() * 960, 20 + r() * 620, 1 + r() * 1.5, 0, 6.3); ctx.fill(); }
      ctx.restore();
    }
  };

  // ---------- 침엽수 ----------
  T.winter_pine = function (ctx, o) {
    var u = o.r, v = o.v | 0; shadow(ctx, u * 0.8, u * 0.14);
    ctx.beginPath(); ctx.rect(-u * 0.09, -u * 0.4, u * 0.18, u * 0.4); fi(ctx, "#8a6544", 1.3);
    var col = hs(o.h || 160, 30, 34), col2 = hs(o.h || 160, 28, 40), n = v === 1 ? 5 : v === 2 ? 2 : 3, tw = v === 1 ? 0.5 : v === 2 ? 0.95 : 0.72, H = v === 1 ? 3.3 : v === 2 ? 1.9 : 2.5;
    for (var i = 0; i < n; i++) { var f = i / n, by = -u * 0.3 - u * H * f * 0.62, ty = by - u * H * (0.62 / n + 0.2) * 1.0; tier(ctx, 0, ty, by, u * tw * (1 - f * 0.5), i % 2 ? col2 : col, v === 3 ? 0.9 : 0.55); }
  };
  A.info.winter_pine = {};

  // ---------- 눈사람 ----------
  T.winter_snowman = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.035), sc = hs(o.h, 62, 50); shadow(ctx, u * 0.62, u * 0.12);
    // 팔
    line(ctx, [[-0.3 * u, -1.0 * u], [-0.75 * u, -1.25 * u]], lw * 1.2, "#6b4a2e"); line(ctx, [[-0.62 * u, -1.18 * u], [-0.7 * u, -1.42 * u]], lw, "#6b4a2e");
    line(ctx, [[0.3 * u, -1.0 * u], [0.78 * u, -0.8 * u]], lw * 1.2, "#6b4a2e"); line(ctx, [[0.62 * u, -0.85 * u], [0.72 * u, -0.6 * u]], lw, "#6b4a2e");
    circ(ctx, 0, -0.34 * u, 0.4 * u, SNOW, lw); circ(ctx, 0, -0.92 * u, 0.3 * u, SNOW, lw); circ(ctx, 0, -1.4 * u, 0.24 * u, SNOW, lw);
    ctx.save(); ctx.beginPath(); ctx.arc(0, -0.34 * u, 0.4 * u, 0.2, 2.2); ctx.strokeStyle = SNOW3; ctx.lineWidth = lw * 2; ctx.stroke(); ctx.restore();
    [-0.78, -0.58].forEach(function (y) { circ(ctx, 0, y * u, 0.03 * u, INK, 0.5); }); circ(ctx, 0, -0.34 * u, 0.03 * u, INK, 0.5);
    circ(ctx, -0.08 * u, -1.46 * u, 0.025 * u, INK, 0.5); circ(ctx, 0.08 * u, -1.46 * u, 0.025 * u, INK, 0.5);
    ctx.beginPath(); ctx.moveTo(0, -1.4 * u); ctx.lineTo(0.2 * u, -1.37 * u); ctx.lineTo(0, -1.34 * u); ctx.closePath(); fi(ctx, "#f08a2a", lw * 0.8);
    for (var i = -2; i <= 2; i++) circ(ctx, i * 0.045 * u, (-1.3 + Math.abs(i) * 0.012) * u, 0.014 * u, INK, 0.4);
    // 목도리
    ctx.beginPath(); ctx.ellipse(0, -1.19 * u, 0.3 * u, 0.07 * u, 0, 0, 6.3); fi(ctx, sc, lw);
    ctx.beginPath(); ctx.moveTo(0.1 * u, -1.15 * u); ctx.lineTo(0.2 * u, -0.8 * u); ctx.lineTo(0.06 * u, -0.8 * u); ctx.lineTo(0.0 * u, -1.12 * u); ctx.closePath(); fi(ctx, sc, lw);
    // 모자
    var top = -1.62 * u;
    if (v === 0) { ctx.beginPath(); ctx.ellipse(0, top, 0.3 * u, 0.06 * u, 0, 0, 6.3); fi(ctx, "#2f2a30", lw); A.rrect(ctx, -0.18 * u, top - 0.42 * u, 0.36 * u, 0.4 * u, 2); fi(ctx, "#2f2a30", lw); ctx.fillStyle = sc; ctx.fillRect(-0.18 * u, top - 0.12 * u, 0.36 * u, 0.07 * u); }
    if (v === 1) { ctx.beginPath(); ctx.arc(0, top + 0.04 * u, 0.25 * u, Math.PI, 0); ctx.closePath(); fi(ctx, hs(o.h + 180, 55, 55), lw); circ(ctx, 0, top - 0.24 * u, 0.07 * u, SNOW, lw); ctx.fillStyle = SNOW; ctx.fillRect(-0.26 * u, top + 0.0 * u, 0.52 * u, 0.08 * u); ctx.strokeRect(-0.26 * u, top, 0.52 * u, 0.08 * u); }
    if (v === 2) { ctx.beginPath(); ctx.ellipse(0, top + 0.04 * u, 0.2 * u, 0.04 * u, 0, 0, 6.3); ctx.moveTo(-0.14 * u, top + 0.02 * u); ctx.lineTo(-0.12 * u, top + 0.3 * u); ctx.lineTo(0.12 * u, top + 0.3 * u); ctx.lineTo(0.14 * u, top + 0.02 * u); ctx.closePath(); fi(ctx, "#9aa7b4", lw); ctx.beginPath(); ctx.ellipse(0, top + 0.3 * u, 0.12 * u, 0.03 * u, 0, 0, 6.3); fi(ctx, "#b9c4cf", lw); }
    if (v === 3) { line(ctx, [[-0.22 * u, top + 0.14 * u], [0, top - 0.04 * u], [0.22 * u, top + 0.14 * u]], lw * 1.6, "#3a3a44"); circ(ctx, -0.23 * u, top + 0.2 * u, 0.08 * u, hs(o.h + 90, 50, 62), lw); circ(ctx, 0.23 * u, top + 0.2 * u, 0.08 * u, hs(o.h + 90, 50, 62), lw); }
  };

  // ---------- 썰매 ----------
  T.winter_sled = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.04), c = hs(o.h, 55, 52); shadow(ctx, u * 0.95, u * 0.12);
    if (v === 0) {
      line(ctx, [[-0.9 * u, -0.06 * u], [0.75 * u, -0.06 * u], [0.98 * u, -0.28 * u]], lw * 1.6, "#6a4a30"); line(ctx, [[-0.7 * u, -0.06 * u], [-0.7 * u, -0.22 * u]], lw, INK); line(ctx, [[0.45 * u, -0.06 * u], [0.45 * u, -0.22 * u]], lw, INK);
      A.rrect(ctx, -0.95 * u, -0.38 * u, 1.9 * u, 0.18 * u, 3); fi(ctx, c, lw); line(ctx, [[-0.4 * u, -0.38 * u], [-0.4 * u, -0.2 * u]], lw * 0.7); line(ctx, [[0.3 * u, -0.38 * u], [0.3 * u, -0.2 * u]], lw * 0.7);
      line(ctx, [[0.98 * u, -0.28 * u], [1.35 * u, -0.1 * u], [1.7 * u, -0.05 * u]], lw * 0.9, "#c0392b");
    } else if (v === 1) {
      ctx.beginPath(); ctx.moveTo(-0.95 * u, -0.08 * u); ctx.lineTo(0.8 * u, -0.08 * u); ctx.quadraticCurveTo(1.15 * u, -0.1 * u, 1.1 * u, -0.5 * u); ctx.quadraticCurveTo(0.9 * u, -0.28 * u, 0.5 * u, -0.28 * u); ctx.lineTo(-0.9 * u, -0.28 * u); ctx.closePath(); fi(ctx, c, lw);
      ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(-0.7 * u, -0.22 * u, 1.2 * u, 0.04 * u);
    } else if (v === 2) {
      ctx.beginPath(); ctx.ellipse(0, -0.2 * u, 0.7 * u, 0.2 * u, 0, 0, 6.3); fi(ctx, c, lw); ctx.beginPath(); ctx.ellipse(0, -0.26 * u, 0.4 * u, 0.09 * u, 0, 0, 6.3); fi(ctx, SNOW2, lw * 0.8);
      ctx.beginPath(); ctx.ellipse(0, -0.14 * u, 0.7 * u, 0.2 * u, 0, 0.1, Math.PI - 0.1); ctx.strokeStyle = "rgba(0,0,0,.18)"; ctx.lineWidth = lw * 2; ctx.stroke();
    } else {
      ctx.beginPath(); ctx.ellipse(0, -0.14 * u, 0.62 * u, 0.15 * u, 0, 0, 6.3); fi(ctx, hs(o.h + 40, 40, 70), lw); ctx.beginPath(); ctx.ellipse(0, -0.2 * u, 0.62 * u, 0.15 * u, 0, 0, 6.3); fi(ctx, c, lw);
      ctx.beginPath(); ctx.ellipse(0, -0.2 * u, 0.3 * u, 0.07 * u, 0, 0, 6.3); fi(ctx, SNOW, lw * 0.7);
    }
  };

  // ---------- 통나무집 ----------
  T.winter_cabin = function (ctx, o) {
    var u = o.r, lw = lw0(o, 0.03), roof = hs(o.h, 32, 42);
    shadow(ctx, 2.5 * u, 0.2 * u);
    logs(ctx, -2.1 * u, -1.5 * u, 4.2 * u, 1.5 * u, 28);
    for (var yy = -1.5; yy < -0.1; yy += 0.25) { circ(ctx, -2.1 * u, (yy + 0.125) * u, 0.12 * u, "#b88a58", lw * 0.8); circ(ctx, 2.1 * u, (yy + 0.125) * u, 0.12 * u, "#b88a58", lw * 0.8); }
    // 굴뚝
    A.rrect(ctx, 0.9 * u, -3.5 * u, 0.5 * u, 1.6 * u, 2); fi(ctx, "#a6a09a", lw); ctx.fillStyle = "rgba(0,0,0,.12)"; for (var b = 0; b < 6; b++) ctx.fillRect(0.9 * u, (-3.4 + b * 0.25) * u, 0.5 * u, 0.02 * u);
    snowCapRect(ctx, 0.84 * u, -3.55 * u, 0.62 * u, 0.2 * u);
    // 지붕
    ctx.beginPath(); ctx.moveTo(-2.45 * u, -1.35 * u); ctx.lineTo(-1.75 * u, -2.6 * u); ctx.lineTo(1.75 * u, -2.6 * u); ctx.lineTo(2.45 * u, -1.35 * u); ctx.closePath(); fi(ctx, roof, lw);
    ctx.beginPath(); ctx.moveTo(-2.55 * u, -1.3 * u); ctx.lineTo(-1.8 * u, -2.7 * u); ctx.quadraticCurveTo(0, -2.98 * u, 1.8 * u, -2.7 * u); ctx.lineTo(2.55 * u, -1.3 * u);
    for (var i = 0; i < 8; i++) { var xx = 2.55 - i * 0.64; ctx.quadraticCurveTo((xx - 0.2) * u, -1.55 * u, (xx - 0.32) * u, -1.42 * u - (i % 2) * 0.08 * u); ctx.quadraticCurveTo((xx - 0.5) * u, -1.2 * u, (xx - 0.64) * u, -1.34 * u); }
    ctx.closePath(); fi(ctx, SNOW, lw);
    // 문과 창
    ctx.beginPath(); ctx.moveTo(-1.2 * u, 0); ctx.lineTo(-1.2 * u, -0.85 * u); ctx.arc(-0.8 * u, -0.85 * u, 0.4 * u, Math.PI, 0); ctx.lineTo(-0.4 * u, 0); ctx.closePath(); fi(ctx, hs(o.h + 10, 40, 36), lw);
    circ(ctx, -0.55 * u, -0.5 * u, 0.04 * u, "#e9c46a", lw * 0.6); circ(ctx, -0.8 * u, -1.0 * u, 0.2 * u, "#2f7d4f", lw); circ(ctx, -0.8 * u, -0.8 * u, 0.04 * u, "#d63a3a", 0.6);
    [[0.2, 0.7], [1.3, 0.55]].forEach(function (w, wi) { var x = w[0] * u, s = w[1] * u; ctx.fillStyle = "#ffe49a"; ctx.fillRect(x, -1.05 * u, s, s * 0.9); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(x, -1.05 * u, s * 0.35, s * 0.9); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.strokeRect(x, -1.05 * u, s, s * 0.9); line(ctx, [[x + s / 2, -1.05 * u], [x + s / 2, -1.05 * u + s * 0.9]], lw * 0.8); line(ctx, [[x, -1.05 * u + s * 0.45], [x + s, -1.05 * u + s * 0.45]], lw * 0.8); ctx.fillStyle = SNOW; ctx.fillRect(x - 0.05 * u, -1.1 * u + s * 0.9 + 0.1 * u, s + 0.1 * u, 0.08 * u); });
    // 처마 전구
    bulbString(ctx, -2.3 * u, -1.28 * u, 2.3 * u, -1.28 * u, 0.2 * u, 12, o.h2 || 20, 0.045 * u);
    // 연기
    for (var s = 0; s < 6; s++) { ctx.fillStyle = "rgba(235,238,244," + (0.9 - s * 0.11) + ")"; ctx.beginPath(); ctx.arc((1.15 + s * 0.26 + Math.sin(s) * 0.1) * u, (-3.8 - s * 0.45) * u, (0.2 + s * 0.07) * u, 0, 6.3); ctx.fill(); ctx.strokeStyle = "rgba(60,70,90,.5)"; ctx.lineWidth = 1; ctx.stroke(); }
  };
  A.info.winter_cabin = {};

  // ---------- 핫초코 매점 ----------
  T.winter_cocoa = function (ctx, o) {
    var u = o.r, lw = lw0(o, 0.03), col = hs(o.h, 55, 55); shadow(ctx, 2.2 * u, 0.18 * u);
    ctx.fillStyle = "#7a5636"; ctx.fillRect(-1.7 * u, -2.0 * u, 0.12 * u, 2.0 * u); ctx.fillRect(1.58 * u, -2.0 * u, 0.12 * u, 2.0 * u); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.strokeRect(-1.7 * u, -2.0 * u, 0.12 * u, 2.0 * u); ctx.strokeRect(1.58 * u, -2.0 * u, 0.12 * u, 2.0 * u);
    ctx.fillStyle = hs(o.h + 20, 20, 30); ctx.fillRect(-1.6 * u, -2.0 * u, 3.2 * u, 1.2 * u);
    // 선반, 메뉴판
    ctx.fillStyle = "#5b4430"; ctx.fillRect(-1.5 * u, -1.35 * u, 1.1 * u, 0.05 * u); [[-1.4, "#e8d9c0"], [-1.1, "#c0875a"], [-0.8, "#e8d9c0"], [-0.55, "#c0875a"]].forEach(function (c) { circ(ctx, c[0] * u, -1.42 * u, 0.07 * u, c[1], lw * 0.7); });
    ctx.fillStyle = "#3a3a3a"; ctx.fillRect(0.2 * u, -1.9 * u, 1.2 * u, 0.7 * u); ctx.strokeStyle = INK; ctx.strokeRect(0.2 * u, -1.9 * u, 1.2 * u, 0.7 * u); text(ctx, "HOT", 0.8 * u, -1.68 * u, 0.22 * u, "#f2e9d0"); text(ctx, "2.50", 0.8 * u, -1.4 * u, 0.2 * u, "#f2e9d0");
    // 카운터
    logs(ctx, -1.9 * u, -0.85 * u, 3.8 * u, 0.85 * u, 26); ctx.fillStyle = "#8c6a46"; ctx.fillRect(-2.0 * u, -0.95 * u, 4.0 * u, 0.12 * u); ctx.strokeStyle = INK; ctx.strokeRect(-2.0 * u, -0.95 * u, 4.0 * u, 0.12 * u);
    // 주전자, 컵
    A.rrect(ctx, 0.75 * u, -1.45 * u, 0.5 * u, 0.5 * u, 3); fi(ctx, "#b4b9c0", lw); ctx.beginPath(); ctx.moveTo(1.25 * u, -1.35 * u); ctx.lineTo(1.45 * u, -1.5 * u); ctx.lineTo(1.4 * u, -1.28 * u); ctx.stroke();
    [-0.2, 0.05, 0.3].forEach(function (x, i) { A.rrect(ctx, x * u, -1.15 * u, 0.17 * u, 0.2 * u, 2); fi(ctx, i === 1 ? "#d9c7a6" : "#f3f0ea", lw * 0.8); });
    ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = lw * 1.3; [[-0.1, -1.3], [0.15, -1.3], [1.0, -1.5]].forEach(function (s) { ctx.beginPath(); ctx.moveTo(s[0] * u, s[1] * u); ctx.bezierCurveTo((s[0] + 0.1) * u, (s[1] - 0.15) * u, (s[0] - 0.1) * u, (s[1] - 0.25) * u, s[0] * u, (s[1] - 0.4) * u); ctx.stroke(); });
    // 차양
    var n = 8, aw = 4.2 * u / n; ctx.beginPath(); ctx.moveTo(-2.3 * u, -2.0 * u); ctx.lineTo(-1.9 * u, -2.7 * u); ctx.lineTo(1.9 * u, -2.7 * u); ctx.lineTo(2.3 * u, -2.0 * u); ctx.closePath(); ctx.fillStyle = SNOW; ctx.fill();
    for (var i = 0; i < n; i++) { var x0 = -2.1 * u + i * aw; ctx.beginPath(); ctx.moveTo(x0 - 0.1 * u + (i < n / 2 ? -0.1 * u : 0), -2.05 * u); ctx.lineTo(x0 + aw + 0.1 * u, -2.05 * u); ctx.lineTo(x0 + aw + 0.1 * u, -1.85 * u); ctx.quadraticCurveTo(x0 + aw * 0.5, -1.6 * u, x0 - 0.1 * u, -1.85 * u); ctx.closePath(); fi(ctx, i % 2 ? SNOW : col, lw); }
    ctx.beginPath(); ctx.moveTo(-2.4 * u, -1.95 * u); ctx.lineTo(-1.9 * u, -2.75 * u); ctx.quadraticCurveTo(0, -3.0 * u, 1.9 * u, -2.75 * u); ctx.lineTo(2.4 * u, -1.95 * u); ctx.quadraticCurveTo(0, -2.2 * u, -2.4 * u, -1.95 * u); ctx.closePath(); fi(ctx, SNOW, lw);
    A.rrect(ctx, -0.9 * u, -2.62 * u, 1.8 * u, 0.4 * u, 3); fi(ctx, "#fff7e6", lw); text(ctx, "COCOA", 0, -2.42 * u, 0.3 * u, hs(o.h, 60, 38));
    bulbString(ctx, -2.2 * u, -1.8 * u, 2.2 * u, -1.8 * u, 0.12 * u, 10, 40, 0.04 * u);
  };
  A.info.winter_cocoa = { noflip: true };

  // ---------- 난로 천막 ----------
  T.winter_tent = function (ctx, o) {
    var u = o.r, lw = lw0(o, 0.03), col = hs(o.h, 34, 52); shadow(ctx, 2.3 * u, 0.2 * u);
    ctx.beginPath(); ctx.moveTo(-2.2 * u, 0); ctx.lineTo(-0.2 * u, -2.5 * u); ctx.lineTo(2.2 * u, 0); ctx.closePath(); fi(ctx, col, lw);
    ctx.beginPath(); ctx.moveTo(-0.6 * u, 0); ctx.lineTo(-0.2 * u, -2.5 * u); ctx.lineTo(1.5 * u, 0); ctx.closePath(); fi(ctx, "#3b2f2a", lw);
    ctx.beginPath(); ctx.moveTo(-0.2 * u, -2.5 * u); ctx.lineTo(-0.2 * u, -1.0 * u); ctx.stroke();
    // 난로
    A.rrect(ctx, 0.2 * u, -0.8 * u, 0.55 * u, 0.7 * u, 4); fi(ctx, "#4a4a52", lw); ctx.fillStyle = "#f29a3a"; ctx.fillRect(0.32 * u, -0.6 * u, 0.3 * u, 0.22 * u); ctx.strokeRect(0.32 * u, -0.6 * u, 0.3 * u, 0.22 * u);
    ctx.fillStyle = "#5a5a64"; ctx.fillRect(0.4 * u, -2.0 * u, 0.14 * u, 1.2 * u); ctx.strokeRect(0.4 * u, -2.0 * u, 0.14 * u, 1.2 * u);
    logs(ctx, -0.5 * u, -0.28 * u, 0.6 * u, 0.12 * u, 30); logs(ctx, -0.45 * u, -0.16 * u, 0.55 * u, 0.12 * u, 24);
    // 눈 덮인 윗부분
    ctx.save(); ctx.beginPath(); ctx.moveTo(-2.2 * u, 0); ctx.lineTo(-0.2 * u, -2.5 * u); ctx.lineTo(2.2 * u, 0); ctx.closePath(); ctx.clip();
    ctx.beginPath(); ctx.moveTo(-0.2 * u, -2.6 * u); ctx.lineTo(-1.5 * u, -1.5 * u); ctx.quadraticCurveTo(-1.1 * u, -1.35 * u, -0.9 * u, -1.55 * u); ctx.quadraticCurveTo(-0.5 * u, -1.25 * u, -0.1 * u, -1.5 * u); ctx.quadraticCurveTo(0.4 * u, -1.15 * u, 0.8 * u, -1.35 * u); ctx.lineTo(1.0 * u, -1.15 * u); ctx.lineTo(2.2 * u, -0.1 * u); ctx.lineTo(2.2 * u, -3 * u); ctx.closePath(); ctx.fillStyle = SNOW; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-2.2 * u, 0); ctx.lineTo(-0.2 * u, -2.5 * u); ctx.lineTo(2.2 * u, 0); ink(ctx, lw);
    for (var s = 0; s < 5; s++) { ctx.fillStyle = "rgba(235,238,244," + (0.9 - s * 0.14) + ")"; ctx.beginPath(); ctx.arc((0.45 + s * 0.12) * u, (-2.1 - s * 0.35) * u, (0.1 + s * 0.06) * u, 0, 6.3); ctx.fill(); }
    ctx.strokeStyle = "#8a6a46"; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(-2.2 * u, 0); ctx.lineTo(-2.5 * u, 0.05 * u); ctx.stroke();
  };

  // ---------- 장갑·모자 가판 ----------
  T.winter_stall = function (ctx, o) {
    var u = o.r, lw = lw0(o, 0.03), col = hs(o.h, 50, 56); shadow(ctx, 1.8 * u, 0.16 * u);
    ctx.fillStyle = "#7a5636"; ctx.fillRect(-1.4 * u, -2.0 * u, 0.1 * u, 2.0 * u); ctx.fillRect(1.3 * u, -2.0 * u, 0.1 * u, 2.0 * u); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.strokeRect(-1.4 * u, -2.0 * u, 0.1 * u, 2.0 * u); ctx.strokeRect(1.3 * u, -2.0 * u, 0.1 * u, 2.0 * u);
    ctx.fillStyle = hs(o.h + 20, 18, 80); ctx.fillRect(-1.3 * u, -2.0 * u, 2.6 * u, 1.3 * u);
    logs(ctx, -1.5 * u, -0.7 * u, 3.0 * u, 0.7 * u, 30);
    ctx.fillStyle = "#8c6a46"; ctx.fillRect(-1.6 * u, -0.78 * u, 3.2 * u, 0.1 * u); ctx.strokeRect(-1.6 * u, -0.78 * u, 3.2 * u, 0.1 * u);
    // 빨랫줄 + 장갑/모자
    line(ctx, [[-1.3 * u, -1.75 * u], [0, -1.6 * u], [1.3 * u, -1.75 * u]], lw * 0.8);
    [-1.0, -0.6, -0.15, 0.3, 0.75, 1.1].forEach(function (x, i) { var y = -1.67 + Math.abs(x) * 0.0; var c = hs(o.h + i * 47, 55, 55); var yy = (-1.74 + (1 - Math.abs(x) / 1.3) * 0.13) * u; if (i % 3 === 1) { ctx.beginPath(); ctx.arc(x * u, yy + 0.2 * u, 0.17 * u, Math.PI, 0); ctx.lineTo(x * u + 0.17 * u, yy + 0.32 * u); ctx.lineTo(x * u - 0.17 * u, yy + 0.32 * u); ctx.closePath(); fi(ctx, c, lw * 0.8); circ(ctx, x * u, yy + 0.02 * u, 0.05 * u, SNOW, lw * 0.6); } else { A.rrect(ctx, x * u - 0.08 * u, yy, 0.16 * u, 0.28 * u, 5); fi(ctx, c, lw * 0.8); circ(ctx, x * u - 0.1 * u, yy + 0.14 * u, 0.045 * u, c, lw * 0.6); } });
    [-0.9, -0.3, 0.3, 0.9].forEach(function (x, i) { var c = hs(o.h + 120 + i * 40, 50, 60); ctx.beginPath(); ctx.ellipse(x * u, -0.9 * u, 0.22 * u, 0.12 * u, 0, 0, 6.3); fi(ctx, c, lw * 0.8); });
    var n = 6, aw = 3.2 * u / n; for (var i = 0; i < n; i++) { var x0 = -1.6 * u + i * aw; ctx.beginPath(); ctx.moveTo(x0, -2.0 * u); ctx.lineTo(x0 + aw, -2.0 * u); ctx.lineTo(x0 + aw, -1.85 * u); ctx.quadraticCurveTo(x0 + aw * 0.5, -1.65 * u, x0, -1.85 * u); ctx.closePath(); fi(ctx, i % 2 ? SNOW : col, lw); }
    ctx.beginPath(); ctx.moveTo(-1.7 * u, -1.95 * u); ctx.lineTo(-1.3 * u, -2.45 * u); ctx.quadraticCurveTo(0, -2.6 * u, 1.3 * u, -2.45 * u); ctx.lineTo(1.7 * u, -1.95 * u); ctx.quadraticCurveTo(0, -2.12 * u, -1.7 * u, -1.95 * u); ctx.closePath(); fi(ctx, SNOW, lw);
    A.rrect(ctx, -0.7 * u, -2.35 * u, 1.4 * u, 0.3 * u, 3); fi(ctx, "#fff7e6", lw); text(ctx, "GLOVES", 0, -2.2 * u, 0.2 * u, hs(o.h, 60, 38));
  };
  A.info.winter_stall = { noflip: true };

  // ---------- 벤치 ----------
  T.winter_bench = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.035), c = v === 2 ? hs(o.h, 40, 38) : v === 1 ? "#a07850" : hs(o.h, 25, 42); shadow(ctx, 1.1 * u, 0.12 * u);
    ctx.fillStyle = "#3a3a3a"; ctx.fillRect(-0.85 * u, -0.45 * u, 0.08 * u, 0.45 * u); ctx.fillRect(0.77 * u, -0.45 * u, 0.08 * u, 0.45 * u);
    if (v !== 1) { A.rrect(ctx, -1.0 * u, -0.95 * u, 2.0 * u, 0.2 * u, 2); fi(ctx, c, lw); A.rrect(ctx, -1.0 * u, -0.7 * u, 2.0 * u, 0.2 * u, 2); fi(ctx, c, lw); }
    else { A.rrect(ctx, -1.0 * u, -0.9 * u, 2.0 * u, 0.28 * u, 2); fi(ctx, c, lw); line(ctx, [[-0.95 * u, -0.9 * u], [-0.95 * u, -0.45 * u]], lw * 2); line(ctx, [[0.95 * u, -0.9 * u], [0.95 * u, -0.45 * u]], lw * 2); }
    A.rrect(ctx, -1.05 * u, -0.5 * u, 2.1 * u, 0.12 * u, 2); fi(ctx, c, lw);
    if (v === 0 || v === 3) snowCapRect(ctx, -1.0 * u, -0.48 * u, 2.1 * u, 0.1 * u);
    if (v === 3) { A.rrect(ctx, -0.5 * u, -0.74 * u, 0.5 * u, 0.2 * u, 4); fi(ctx, hs(o.h + 180, 50, 60), lw * 0.8); }
  };

  // ---------- 모닥불 ----------
  T.winter_fire = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.04), st = hs(o.h, 30, 62); shadow(ctx, 1.0 * u, 0.2 * u);
    for (var i = 0; i < 9; i++) { var a = i / 9 * 6.28; ctx.beginPath(); ctx.ellipse(Math.cos(a) * 0.65 * u, -0.1 * u + Math.sin(a) * 0.2 * u, 0.15 * u, 0.1 * u, 0, 0, 6.3); fi(ctx, i % 2 ? st : hs(o.h, 28, 54), lw); }
    ctx.save(); ctx.translate(0, -0.08 * u); ctx.rotate(0.45); logs(ctx, -0.5 * u, -0.06 * u, 1.0 * u, 0.14 * u, 28); ctx.rotate(-0.9); logs(ctx, -0.5 * u, -0.06 * u, 1.0 * u, 0.14 * u, 24); ctx.restore();
    function flame(s, col) { ctx.beginPath(); ctx.moveTo(-0.3 * s * u, -0.12 * u); ctx.bezierCurveTo(-0.4 * s * u, -0.55 * u * s, -0.1 * s * u, -0.6 * u * s, -0.05 * u, -1.1 * u * s); ctx.bezierCurveTo(0.12 * u * s, -0.7 * u * s, 0.4 * u * s, -0.6 * u * s, 0.3 * u * s, -0.12 * u); ctx.closePath(); fi(ctx, col, lw * 0.8); }
    flame(1, "#f08a2a"); flame(0.62, "#ffd24a");
    if (v === 1) { line(ctx, [[-0.7 * u, 0], [-0.3 * u, -0.9 * u], [0.3 * u, -0.9 * u], [0.7 * u, 0]], lw, INK); A.rrect(ctx, -0.25 * u, -0.78 * u, 0.5 * u, 0.4 * u, 4); fi(ctx, "#3f4146", lw); }
    if (v === 2) { for (var s = 0; s < 4; s++) { ctx.fillStyle = "rgba(235,238,244," + (0.8 - s * 0.18) + ")"; ctx.beginPath(); ctx.arc((0.1 + s * 0.1) * u, (-1.4 - s * 0.3) * u, (0.1 + s * 0.05) * u, 0, 6.3); ctx.fill(); } }
  };

  // ---------- 전구 가로등 ----------
  T.winter_lamp = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.03); shadow(ctx, 0.35 * u, 0.07 * u);
    ctx.fillStyle = "#5b4430"; ctx.fillRect(-0.06 * u, -2.6 * u, 0.12 * u, 2.6 * u); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.strokeRect(-0.06 * u, -2.6 * u, 0.12 * u, 2.6 * u);
    ctx.fillStyle = SNOW; ctx.fillRect(-0.1 * u, -2.66 * u, 0.2 * u, 0.1 * u);
    if (v === 0) { line(ctx, [[0, -2.5 * u], [0.5 * u, -2.5 * u], [0.5 * u, -2.3 * u]], lw); A.rrect(ctx, 0.38 * u, -2.3 * u, 0.24 * u, 0.34 * u, 3); fi(ctx, "#ffe08a", lw); ctx.save(); ctx.fillStyle = "rgba(255,225,130,.25)"; ctx.beginPath(); ctx.arc(0.5 * u, -2.1 * u, 0.55 * u, 0, 6.3); ctx.fill(); ctx.restore(); }
    else if (v === 1) { bulbString(ctx, 0, -2.5 * u, -1.5 * u, -1.7 * u, 0.35 * u, 7, o.h, 0.06 * u); bulbString(ctx, 0, -2.5 * u, 1.5 * u, -1.7 * u, 0.35 * u, 7, o.h + 30, 0.06 * u); }
    else { line(ctx, [[0, -2.4 * u], [0.5 * u, -2.4 * u]], lw); line(ctx, [[0, -2.1 * u], [-0.5 * u, -2.1 * u]], lw); [[0.5, -2.4], [-0.5, -2.1]].forEach(function (q, i) { A.rrect(ctx, q[0] * u - 0.11 * u, q[1] * u, 0.22 * u, 0.3 * u, 3); fi(ctx, hs(o.h + i * 80, 80, 66), lw); }); }
  };

  // ---------- 장식 전구줄 ----------
  T.winter_lights = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.03);
    ctx.fillStyle = "#6a4a30"; ctx.fillRect(-1.6 * u, -1.5 * u, 0.1 * u, 1.5 * u); ctx.fillRect(1.5 * u, -1.5 * u, 0.1 * u, 1.5 * u); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.strokeRect(-1.6 * u, -1.5 * u, 0.1 * u, 1.5 * u); ctx.strokeRect(1.5 * u, -1.5 * u, 0.1 * u, 1.5 * u);
    if (v === 0) bulbString(ctx, -1.55 * u, -1.5 * u, 1.55 * u, -1.5 * u, 0.4 * u, 9, o.h, 0.07 * u);
    else if (v === 1) { var pts = []; for (var i = 0; i <= 20; i++) pts.push([-1.55 * u + 3.1 * u * i / 20, -1.5 * u + Math.sin(i / 20 * Math.PI) * 0.35 * u]); line(ctx, pts, lw); for (var j = 1; j < 8; j++) { var t = j / 8, x = -1.55 * u + 3.1 * u * t, y = -1.5 * u + Math.sin(t * Math.PI) * 0.35 * u; ctx.beginPath(); ctx.moveTo(x - 0.1 * u, y); ctx.lineTo(x + 0.1 * u, y); ctx.lineTo(x, y + 0.26 * u); ctx.closePath(); fi(ctx, hs(o.h + j * 50, 60, 60), lw * 0.7); } }
    else { bulbString(ctx, -1.55 * u, -1.5 * u, 1.55 * u, -1.5 * u, 0.3 * u, 6, o.h, 0.09 * u); }
  };

  // ---------- 얼음낚시 구멍 ----------
  T.winter_hole = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.04);
    ctx.beginPath(); ctx.ellipse(0, 0, 0.5 * u, 0.2 * u, 0, 0, 6.3); fi(ctx, "#f1f7fb", lw); ctx.beginPath(); ctx.ellipse(0, 0, 0.34 * u, 0.12 * u, 0, 0, 6.3); fi(ctx, hs(o.h, 50, 28), lw);
    if (v !== 1) { line(ctx, [[0.2 * u, -0.02 * u], [0.9 * u, -1.1 * u]], lw * 1.3, "#7a5636"); line(ctx, [[0.9 * u, -1.1 * u], [0.2 * u, 0]], lw * 0.5, "#fff"); circ(ctx, 0.9 * u, -1.1 * u, 0.04 * u, INK, 0.5); }
    if (v >= 1) { A.rrect(ctx, -1.1 * u, -0.5 * u, 0.5 * u, 0.5 * u, 4); fi(ctx, hs(o.h + 150, 55, 55), lw); ctx.beginPath(); ctx.ellipse(-0.85 * u, -0.5 * u, 0.25 * u, 0.07 * u, 0, 0, 6.3); fi(ctx, "#3d5566", lw * 0.8); ctx.beginPath(); ctx.ellipse(-0.82 * u, -0.5 * u, 0.12 * u, 0.04 * u, -0.5, 0, 6.3); fi(ctx, "#a9bfcc", lw * 0.6); }
    if (v === 2) { ctx.beginPath(); ctx.ellipse(0.7 * u, 0.1 * u, 0.22 * u, 0.08 * u, 0.2, 0, 6.3); fi(ctx, "#9fb4c4", lw * 0.8); ctx.beginPath(); ctx.moveTo(0.9 * u, 0.1 * u); ctx.lineTo(1.1 * u, 0.0); ctx.lineTo(1.1 * u, 0.2 * u); ctx.closePath(); fi(ctx, "#9fb4c4", lw * 0.8); }
  };

  // ---------- 눈덩이 더미 ----------
  T.winter_balls = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.05); shadow(ctx, 0.9 * u, 0.12 * u);
    A.rrect(ctx, -0.95 * u, -0.45 * u, 0.7 * u, 0.45 * u, 5); fi(ctx, hs(o.h, 55, 52), lw);
    circ(ctx, -0.6 * u, -0.5 * u, 0.2 * u, SNOW, lw); circ(ctx, -0.42 * u, -0.46 * u, 0.17 * u, SNOW, lw);
    var pos = v === 0 ? [[0.0, -0.18, 0.18], [0.35, -0.17, 0.17], [0.7, -0.16, 0.16], [0.17, -0.46, 0.17], [0.52, -0.44, 0.16], [0.35, -0.72, 0.16]] : [[0.1, -0.2, 0.2], [0.5, -0.17, 0.17], [0.28, -0.5, 0.18]];
    pos.forEach(function (q) { circ(ctx, q[0] * u, q[1] * u, q[2] * u, SNOW, lw); ctx.beginPath(); ctx.arc(q[0] * u, q[1] * u, q[2] * u * 0.8, 0.3, 1.8); ctx.strokeStyle = SNOW3; ctx.lineWidth = lw; ctx.stroke(); });
  };

  // ---------- 푯말 ----------
  var SIGNS = [["SKATE", 200], ["SLED", 18], ["WARM", 350], ["COCOA", 28]];
  T.winter_sign = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.035), s = SIGNS[v % 4]; shadow(ctx, 0.5 * u, 0.08 * u);
    ctx.fillStyle = "#7a5636"; ctx.fillRect(-0.05 * u, -1.5 * u, 0.1 * u, 1.5 * u); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.strokeRect(-0.05 * u, -1.5 * u, 0.1 * u, 1.5 * u);
    ctx.beginPath(); ctx.moveTo(-0.8 * u, -1.85 * u); ctx.lineTo(0.55 * u, -1.85 * u); ctx.lineTo(0.85 * u, -1.55 * u); ctx.lineTo(0.55 * u, -1.25 * u); ctx.lineTo(-0.8 * u, -1.25 * u); ctx.closePath(); fi(ctx, hs(o.h, 50, 70), lw);
    text(ctx, s[0], 0, -1.55 * u, 0.3 * u, "#3a2e22"); snowCapRect(ctx, -0.8 * u, -1.86 * u, 1.4 * u, 0.12 * u);
  };
  A.info.winter_sign = { noflip: true };

  // ---------- 장작 ----------
  T.winter_wood = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.04); shadow(ctx, 1.0 * u, 0.12 * u);
    var rows = v === 1 ? 4 : 3, n0 = v === 1 ? 3 : 4;
    for (var j = 0; j < rows; j++) for (var i = 0; i < n0 - (v === 1 ? 0 : j * 0.0) - (j > 1 ? 1 : 0); i++) { var x = (-0.55 + i * 0.3 + (j % 2) * 0.15) * u; circ(ctx, x, (-0.17 - j * 0.3) * u, 0.15 * u, "#b58a5c", lw); ctx.beginPath(); ctx.arc(x, (-0.17 - j * 0.3) * u, 0.07 * u, 0, 6.3); ctx.strokeStyle = "#8c6a46"; ctx.lineWidth = lw * 0.6; ctx.stroke(); }
    if (v !== 2) { ctx.beginPath(); ctx.moveTo(-0.7 * u, -0.95 * u); ctx.lineTo(0.7 * u, -0.95 * u); ctx.lineTo(0.8 * u, -0.3 * u); ctx.lineTo(-0.8 * u, -0.3 * u); ctx.closePath(); }
    if (v === 0 || v === 1) { snowCapRect(ctx, -0.7 * u, -0.38 - u * 0.6 + (v === 1 ? -0.3 * u : 0), 1.4 * u, 0.14 * u); }
    if (v === 2) { ctx.beginPath(); ctx.moveTo(0.5 * u, -0.45 * u); ctx.lineTo(0.5 * u, -0.45 * u); logs(ctx, 0.45 * u, -0.5 * u, 0.7 * u, 0.5 * u, 30); line(ctx, [[0.6 * u, -0.5 * u], [0.95 * u, -1.15 * u]], lw * 1.5, "#7a5636"); ctx.beginPath(); ctx.moveTo(0.9 * u, -1.2 * u); ctx.lineTo(1.15 * u, -1.1 * u); ctx.lineTo(0.98 * u, -0.95 * u); ctx.closePath(); fi(ctx, "#9aa4ae", lw * 0.8); }
  };

  // ---------- 덤불 ----------
  T.winter_bush = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.04), c = hs(o.h, 32, 38); shadow(ctx, 0.9 * u, 0.12 * u);
    if (v === 3) { for (var i = -2; i <= 2; i++) { line(ctx, [[i * 0.12 * u, 0], [i * 0.3 * u, -0.6 * u], [i * 0.5 * u, -1.0 * u]], lw, hs(o.h, 30, 28)); line(ctx, [[i * 0.3 * u, -0.6 * u], [i * 0.1 * u, -0.9 * u]], lw * 0.8, hs(o.h, 30, 28)); } snowCapRect(ctx, -0.5 * u, -0.5 * u, 1.0 * u, 0.12 * u); return; }
    var w = v === 2 ? 1.1 : 0.8, hh = v === 2 ? 0.55 : 0.85;
    ctx.beginPath(); ctx.moveTo(-w * u, 0); ctx.bezierCurveTo(-w * 1.1 * u, -hh * 0.9 * u, -w * 0.3 * u, -hh * 1.1 * u, 0, -hh * u); ctx.bezierCurveTo(w * 0.4 * u, -hh * 1.15 * u, w * 1.15 * u, -hh * 0.8 * u, w * u, 0); ctx.closePath(); fi(ctx, c, lw);
    ctx.save(); ctx.clip(); ctx.beginPath(); ctx.moveTo(-w * u, -hh * 0.9 * u); ctx.quadraticCurveTo(-w * 0.4 * u, -hh * 1.3 * u, 0, -hh * 0.65 * u); ctx.quadraticCurveTo(w * 0.5 * u, -hh * 1.3 * u, w * u, -hh * 0.6 * u); ctx.lineTo(w * u, -hh * 1.5 * u); ctx.lineTo(-w * u, -hh * 1.5 * u); ctx.closePath(); ctx.fillStyle = SNOW; ctx.fill(); ctx.restore();
    if (v === 1) [[-0.4, -0.4], [0.1, -0.3], [0.45, -0.45], [-0.1, -0.55]].forEach(function (q) { circ(ctx, q[0] * u, q[1] * u, 0.06 * u, hs(o.h + 160, 70, 48), lw * 0.7); });
  };

  // ---------- 새 ----------
  T.winter_bird = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.07), c = hs(o.h, 55, 52);
    ctx.beginPath(); ctx.ellipse(0, -0.35 * u, 0.4 * u, 0.3 * u, -0.2, 0, 6.3); fi(ctx, c, lw); circ(ctx, 0.3 * u, -0.6 * u, 0.2 * u, c, lw); ctx.beginPath(); ctx.ellipse(0.05 * u, -0.28 * u, 0.28 * u, 0.2 * u, 0, 0.2, 3); ctx.fillStyle = "#f7eddc"; ctx.fill();
    ctx.beginPath(); ctx.moveTo(0.48 * u, -0.62 * u); ctx.lineTo(0.7 * u, -0.56 * u); ctx.lineTo(0.48 * u, -0.52 * u); ctx.closePath(); fi(ctx, "#f2b33a", lw * 0.7); circ(ctx, 0.35 * u, -0.64 * u, 0.03 * u, INK, 0.4);
    ctx.beginPath(); ctx.moveTo(-0.35 * u, -0.4 * u); ctx.lineTo(-0.7 * u, -0.5 * u); ctx.lineTo(-0.4 * u, -0.25 * u); ctx.closePath(); fi(ctx, c, lw);
    line(ctx, [[-0.05 * u, -0.1 * u], [-0.05 * u, 0]], lw * 0.7); line(ctx, [[0.12 * u, -0.1 * u], [0.12 * u, 0]], lw * 0.7);
    if (v === 1) { ctx.beginPath(); ctx.moveTo(0.7 * u, -0.56 * u); ctx.bezierCurveTo(0.9 * u, -0.5 * u, 0.9 * u, -0.3 * u, 1.0 * u, -0.2 * u); ctx.strokeStyle = "#d0707a"; ctx.lineWidth = lw; ctx.stroke(); }
  };

  // ---------- 그루터기 위 컵 ----------
  T.winter_cup = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.04), c = hs(o.h, 55, 58); shadow(ctx, 0.6 * u, 0.1 * u);
    ctx.beginPath(); ctx.moveTo(-0.45 * u, 0); ctx.lineTo(-0.5 * u, -0.5 * u); ctx.lineTo(0.5 * u, -0.5 * u); ctx.lineTo(0.45 * u, 0); ctx.closePath(); fi(ctx, "#a98258", lw);
    ctx.beginPath(); ctx.ellipse(0, -0.5 * u, 0.5 * u, 0.12 * u, 0, 0, 6.3); fi(ctx, "#cfae82", lw); ctx.beginPath(); ctx.ellipse(0, -0.5 * u, 0.22 * u, 0.05 * u, 0, 0, 6.3); ctx.strokeStyle = "#8a6a46"; ctx.lineWidth = lw * 0.6; ctx.stroke();
    if (v === 2) { A.rrect(ctx, -0.12 * u, -1.15 * u, 0.24 * u, 0.62 * u, 4); fi(ctx, c, lw); A.rrect(ctx, -0.1 * u, -1.3 * u, 0.2 * u, 0.15 * u, 3); fi(ctx, "#d8dde3", lw); }
    else { A.rrect(ctx, -0.3 * u, -0.85 * u, 0.24 * u, 0.32 * u, 3); fi(ctx, c, lw); ctx.beginPath(); ctx.arc(-0.06 * u, -0.7 * u, 0.08 * u, -1.5, 1.5); ctx.stroke(); if (v === 1) { A.rrect(ctx, 0.1 * u, -0.8 * u, 0.22 * u, 0.28 * u, 3); fi(ctx, hs(o.h + 120, 50, 62), lw); } }
    ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = lw * 1.4; ctx.beginPath(); ctx.moveTo(-0.18 * u, -0.9 * u); ctx.bezierCurveTo(-0.1 * u, -1.05 * u, -0.28 * u, -1.1 * u, -0.18 * u, -1.3 * u); ctx.stroke();
  };

  // ---------- 스케이트화 ----------
  T.winter_skates = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.045), c = hs(o.h, 45, 62);
    function one(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, 1); ctx.beginPath(); ctx.moveTo(-0.35 * u, -0.08 * u); ctx.lineTo(-0.35 * u, -0.55 * u); ctx.lineTo(-0.1 * u, -0.55 * u); ctx.lineTo(-0.05 * u, -0.28 * u); ctx.quadraticCurveTo(0.3 * u, -0.28 * u, 0.4 * u, -0.12 * u); ctx.lineTo(0.4 * u, -0.08 * u); ctx.closePath(); fi(ctx, c, lw); line(ctx, [[-0.45 * u, 0.0], [0.55 * u, 0.0]], lw * 1.2, "#aab3bd"); line(ctx, [[-0.3 * u, -0.08 * u], [-0.3 * u, 0], [0.3 * u, -0.08 * u], [0.3 * u, 0]], lw * 0.8); line(ctx, [[-0.35 * u, -0.45 * u], [-0.1 * u, -0.4 * u]], lw * 0.6, "#fff"); ctx.restore(); }
    shadow(ctx, 0.8 * u, 0.1 * u);
    if (v === 0) { one(-0.3 * u, 0, 1); one(0.45 * u, 0, 1); }
    else if (v === 1) { one(-0.3 * u, 0, 1); ctx.save(); ctx.translate(0.5 * u, 0); ctx.rotate(0.5); one(0, 0, 1); ctx.restore(); }
    else { line(ctx, [[0, -1.4 * u], [0, 0]], lw * 2, "#7a5636"); line(ctx, [[-0.35 * u, -1.1 * u], [0.35 * u, -1.1 * u]], lw * 2, "#7a5636"); ctx.save(); ctx.translate(-0.3 * u, -0.9 * u); ctx.rotate(0.15); one(0, 0, 1); ctx.restore(); ctx.save(); ctx.translate(0.4 * u, -0.9 * u); ctx.rotate(-0.15); one(0, 0, -1); ctx.restore(); }
  };

  // ---------- 떨어진 모자/장갑 ----------
  T.winter_hat = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.05), c = hs(o.h, 60, 55); shadow(ctx, 0.5 * u, 0.1 * u);
    if (v === 0) { ctx.beginPath(); ctx.arc(0, -0.1 * u, 0.4 * u, Math.PI, 0); ctx.lineTo(0.4 * u, 0); ctx.lineTo(-0.4 * u, 0); ctx.closePath(); fi(ctx, c, lw); A.rrect(ctx, -0.42 * u, -0.14 * u, 0.84 * u, 0.16 * u, 4); fi(ctx, SNOW, lw); circ(ctx, 0, -0.55 * u, 0.12 * u, SNOW, lw); }
    else if (v === 1) { [[-0.25, 0], [0.25, 0.1]].forEach(function (q, i) { ctx.save(); ctx.translate(q[0] * u, -0.12 * u); ctx.rotate(i ? 0.4 : -0.3); A.rrect(ctx, -0.14 * u, -0.38 * u, 0.28 * u, 0.4 * u, 7); fi(ctx, c, lw); circ(ctx, -0.14 * u * (i ? -1 : 1), -0.15 * u, 0.07 * u, c, lw * 0.8); ctx.fillStyle = SNOW; ctx.fillRect(-0.14 * u, -0.06 * u, 0.28 * u, 0.08 * u); ctx.restore(); }); }
    else if (v === 2) { ctx.beginPath(); ctx.ellipse(0, -0.12 * u, 0.5 * u, 0.2 * u, 0, 0, 6.3); fi(ctx, c, lw); ctx.beginPath(); ctx.moveTo(-0.5 * u, -0.1 * u); ctx.lineTo(-0.8 * u, 0.05 * u); ctx.lineTo(-0.7 * u, -0.1 * u); ctx.lineTo(-0.85 * u, -0.2 * u); ctx.closePath(); fi(ctx, c, lw); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(-0.3 * u, -0.2 * u); ctx.lineTo(0.3 * u, -0.05 * u); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(0, -0.25 * u, 0.4 * u, Math.PI * 1.05, Math.PI * 1.95); ctx.strokeStyle = "#555"; ctx.lineWidth = lw * 2; ctx.stroke(); circ(ctx, -0.36 * u, -0.2 * u, 0.15 * u, c, lw); circ(ctx, 0.36 * u, -0.2 * u, 0.15 * u, c, lw); }
  };

  // ---------- 삽 · 빗자루 ----------
  T.winter_shovel = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.05), c = hs(o.h, 60, 52); ctx.beginPath(); ctx.ellipse(0, 0, 0.5 * u, 0.12 * u, 0, 0, 6.3); fi(ctx, SNOW, lw * 0.8);
    if (v === 0) { line(ctx, [[0, -0.1 * u], [0.12 * u, -1.5 * u]], lw * 1.6, "#7a5636"); ctx.beginPath(); ctx.moveTo(-0.05 * u, -0.1 * u); ctx.lineTo(0.3 * u, -0.1 * u); ctx.lineTo(0.28 * u, -0.5 * u); ctx.lineTo(-0.02 * u, -0.5 * u); ctx.closePath(); fi(ctx, c, lw); A.rrect(ctx, 0.04 * u, -1.6 * u, 0.2 * u, 0.1 * u, 3); fi(ctx, c, lw * 0.8); }
    else { line(ctx, [[0, -0.2 * u], [0.1 * u, -1.7 * u]], lw * 1.5, "#7a5636"); ctx.beginPath(); ctx.moveTo(-0.15 * u, -0.5 * u); ctx.lineTo(0.0 * u, -0.9 * u); ctx.lineTo(0.2 * u, -0.9 * u); ctx.lineTo(0.28 * u, -0.45 * u); ctx.closePath(); fi(ctx, c, lw); }
  };

  // ---------- 통 ----------
  T.winter_barrel = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.04), c = hs(o.h, 50, 50); shadow(ctx, 0.7 * u, 0.1 * u);
    if (v === 2) { A.rrect(ctx, -0.55 * u, -0.6 * u, 1.1 * u, 0.6 * u, 3); fi(ctx, c, lw); line(ctx, [[-0.55 * u, -0.3 * u], [0.55 * u, -0.3 * u]], lw * 0.8); for (var i = 0; i < 5; i++) circ(ctx, (-0.4 + i * 0.2) * u, -0.68 * u, 0.1 * u, i % 2 ? "#f09a30" : "#f2b640", lw * 0.8); return; }
    ctx.beginPath(); ctx.moveTo(-0.5 * u, 0); ctx.quadraticCurveTo(-0.62 * u, -0.45 * u, -0.5 * u, -0.9 * u); ctx.lineTo(0.5 * u, -0.9 * u); ctx.quadraticCurveTo(0.62 * u, -0.45 * u, 0.5 * u, 0); ctx.closePath(); fi(ctx, "#a98258", lw);
    [0.2, 0.7].forEach(function (y) { ctx.fillStyle = c; ctx.fillRect(-0.58 * u, -y * u - 0.04 * u, 1.16 * u, 0.08 * u); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.7; ctx.strokeRect(-0.58 * u, -y * u - 0.04 * u, 1.16 * u, 0.08 * u); });
    snowCapRect(ctx, -0.5 * u, -0.9 * u, 1.0 * u, 0.12 * u);
    if (v === 1) { A.rrect(ctx, -0.15 * u, -1.25 * u, 0.3 * u, 0.3 * u, 3); fi(ctx, "#f3f0ea", lw * 0.8); line(ctx, [[0.2 * u, -0.95 * u], [0.45 * u, -1.35 * u]], lw, "#7a5636"); }
  };

  // ---------- 작은 장식 전나무 ----------
  T.winter_tree = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.04); shadow(ctx, 0.6 * u, 0.1 * u);
    ctx.fillStyle = "#7a5636"; ctx.fillRect(-0.08 * u, -0.3 * u, 0.16 * u, 0.3 * u); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.strokeRect(-0.08 * u, -0.3 * u, 0.16 * u, 0.3 * u);
    for (var i = 0; i < 3; i++) tier(ctx, 0, (-0.9 - i * 0.55) * u, (-0.2 - i * 0.5) * u, (0.62 - i * 0.14) * u, hs(150, 35, 33 + i * 3), 0.35);
    var q = [[-0.3, -0.45], [0.25, -0.65], [-0.15, -0.95], [0.18, -1.2], [-0.05, -1.45]]; q.forEach(function (p, i) { circ(ctx, p[0] * u, p[1] * u, 0.06 * u, hs(o.h + i * 70, 80, 58), lw * 0.7); });
    if (v === 0) { ctx.beginPath(); for (var k = 0; k < 10; k++) { var a = -1.57 + k * 0.628, rr = k % 2 ? 0.07 : 0.16; ctx.lineTo(Math.cos(a) * rr * u, -1.95 * u + Math.sin(a) * rr * u); } ctx.closePath(); fi(ctx, "#f4c542", lw * 0.7); }
    else if (v === 1) { circ(ctx, 0, -1.98 * u, 0.09 * u, hs(o.h, 80, 58), lw * 0.7); }
    else { ctx.beginPath(); ctx.moveTo(0, -2.2 * u); ctx.lineTo(0.08 * u, -1.9 * u); ctx.lineTo(-0.08 * u, -1.9 * u); ctx.closePath(); fi(ctx, hs(o.h, 80, 60), lw * 0.7); }
    if (v === 3) bulbString(ctx, -0.35 * u, -0.7 * u, 0.4 * u, -0.5 * u, 0.1 * u, 5, o.h + 100, 0.035 * u);
  };

  // ---------- 하키 골대 ----------
  T.winter_goal = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.04), c = hs(o.h, 70, 50); shadow(ctx, 1.1 * u, 0.1 * u);
    ctx.beginPath(); ctx.moveTo(-0.9 * u, 0); ctx.lineTo(-0.8 * u, -0.8 * u); ctx.lineTo(0.8 * u, -0.8 * u); ctx.lineTo(0.9 * u, 0); ctx.strokeStyle = c; ctx.lineWidth = lw * 2.2; ctx.stroke(); ink(ctx, lw * 0.5);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-0.8 * u, -0.8 * u); ctx.lineTo(0.8 * u, -0.8 * u); ctx.lineTo(0.9 * u, 0); ctx.lineTo(-0.9 * u, 0); ctx.clip(); ctx.strokeStyle = "rgba(60,70,90,.55)"; ctx.lineWidth = 0.7;
    for (var i = -9; i <= 9; i++) { ctx.beginPath(); ctx.moveTo(i * 0.1 * u, -0.8 * u); ctx.lineTo(i * 0.1 * u * 1.1, 0); ctx.stroke(); } for (var j = 1; j < 6; j++) { ctx.beginPath(); ctx.moveTo(-u, -0.8 * u + j * 0.14 * u); ctx.lineTo(u, -0.8 * u + j * 0.14 * u); ctx.stroke(); } ctx.restore();
    if (v === 1) { line(ctx, [[1.0 * u, -0.2 * u], [1.6 * u, -0.6 * u]], lw * 1.4, "#7a5636"); ctx.beginPath(); ctx.ellipse(1.5 * u, -0.05 * u, 0.1 * u, 0.04 * u, 0, 0, 6.3); fi(ctx, "#2b2b2b", lw * 0.6); }
  };

  // ---------- 하키 스틱 ----------
  T.winter_stick = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.05), c = hs(o.h, 70, 52);
    line(ctx, [[-0.8 * u, -0.1 * u], [0.5 * u, -0.1 * u], [0.75 * u, 0.02 * u]], lw * 1.6, "#7a5636"); line(ctx, [[-0.7 * u, -0.1 * u], [-0.4 * u, -0.1 * u]], lw * 1.8, c);
    if (v === 0) { ctx.beginPath(); ctx.ellipse(1.0 * u, 0.02 * u, 0.12 * u, 0.05 * u, 0, 0, 6.3); fi(ctx, "#2b2b2b", lw * 0.7); }
    else { line(ctx, [[-0.5 * u, 0.12 * u], [0.5 * u, 0.06 * u]], lw * 1.6, "#9a6f4c"); }
  };

  // ---------- 스키 ----------
  T.winter_ski = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.045), c = hs(o.h, 65, 52); ctx.beginPath(); ctx.ellipse(0, 0, 0.5 * u, 0.1 * u, 0, 0, 6.3); fi(ctx, SNOW, lw * 0.8);
    if (v === 0) { [-0.12, 0.12].forEach(function (x, i) { ctx.save(); ctx.translate(x * u, 0); ctx.rotate(i ? 0.1 : -0.06); ctx.beginPath(); ctx.moveTo(-0.05 * u, 0); ctx.lineTo(-0.05 * u, -1.9 * u); ctx.quadraticCurveTo(0, -2.1 * u, 0.05 * u, -1.9 * u); ctx.lineTo(0.05 * u, 0); ctx.closePath(); fi(ctx, i ? c : hs(o.h + 40, 55, 55), lw); ctx.restore(); }); line(ctx, [[0.4 * u, 0], [0.55 * u, -1.5 * u]], lw, "#555"); circ(ctx, 0.4 * u, -0.1 * u, 0.06 * u, "#555", lw * 0.6); }
    else { ctx.save(); ctx.rotate(-0.08); ctx.beginPath(); ctx.ellipse(0, -0.9 * u, 0.2 * u, 0.95 * u, 0, 0, 6.3); fi(ctx, c, lw); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.beginPath(); ctx.ellipse(0, -0.9 * u, 0.1 * u, 0.5 * u, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  };

  // ---------- 얼음 조각/아이스 블록 ----------
  T.winter_ice = function (ctx, o) {
    var u = o.r, v = o.v | 0, lw = lw0(o, 0.05), c = hs(o.h, 55, 82); shadow(ctx, 0.7 * u, 0.1 * u);
    if (v === 0) { A.poly(ctx, [[-0.5 * u, 0], [-0.55 * u, -0.5 * u], [-0.2 * u, -0.9 * u], [0.3 * u, -0.8 * u], [0.55 * u, -0.4 * u], [0.5 * u, 0]]); fi(ctx, c, lw); line(ctx, [[-0.3 * u, -0.5 * u], [0, -0.3 * u], [0.2 * u, -0.6 * u]], lw * 0.7, "rgba(255,255,255,.9)"); }
    else { A.rrect(ctx, -0.45 * u, -0.5 * u, 0.9 * u, 0.5 * u, 4); fi(ctx, c, lw); A.rrect(ctx, -0.3 * u, -0.95 * u, 0.6 * u, 0.45 * u, 4); fi(ctx, hs(o.h, 50, 88), lw); line(ctx, [[-0.35 * u, -0.4 * u], [-0.1 * u, -0.1 * u]], lw * 0.7, "rgba(255,255,255,.9)"); }
  };
})();
