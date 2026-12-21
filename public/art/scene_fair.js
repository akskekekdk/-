/* 큰 장면 fair: 동네 축제 · 놀이공원 광장 (960x640). 물체 접두어 fair_ */
(function () {
  var A = window.ART; if (!A) return;
  var INK = A.INK, hs = A.hs, PI = Math.PI;
  var FONT = "'IPAGothic','Noto Sans','DejaVu Sans',sans-serif";
  var CREAM = "#f4e9cf", WOOD = "#c79a62", WOODD = "#a67a46", STEEL = "#b9c3c8", GLASS = "rgba(200,232,240,.65)";
  function def(n, info, fn) { A.types["fair_" + n] = fn; if (info) A.info["fair_" + n] = info; }
  function ink(ctx, w) { ctx.lineWidth = w || 1.6; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function fi(ctx, col, w) { ctx.fillStyle = col; ctx.fill(); ink(ctx, w); }
  function rect(ctx, x, y, w, h, col, rad, lw) { A.rrect(ctx, x, y, w, h, rad == null ? 1.5 : rad); fi(ctx, col, lw); }
  function circ(ctx, x, y, r, col, lw) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); fi(ctx, col, lw); }
  function ell(ctx, x, y, rx, ry, col, lw, rot) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832); fi(ctx, col, lw); }
  function poly(ctx, pts, col, lw) { A.poly(ctx, pts); fi(ctx, col, lw); }
  function line(ctx, x0, y0, x1, y1, w, col) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineWidth = w || 1.5; ctx.strokeStyle = col || INK; ctx.lineCap = "round"; ctx.stroke(); }
  function shadow(ctx, w, h) { ctx.fillStyle = "rgba(70,55,30,.17)"; ctx.beginPath(); ctx.ellipse(0, 0, w, h, 0, 0, 6.2832); ctx.fill(); }
  function text(ctx, s, x, y, px, col) { ctx.font = "bold " + px + "px " + FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = col || INK; ctx.fillText(s, x, y); }
  function P(h, l, s) { return hs(h, s == null ? 46 : s, l == null ? 70 : l); }

  // 줄무늬 차양(아래가 물결 모양)
  function awning(ctx, x0, x1, yt, yb, hue, n, col2) {
    var w = (x1 - x0) / n, i, c1 = P(hue, 64, 52), c2 = col2 || CREAM;
    function tx(f) { return x0 + (x1 - x0) * (0.07 + f * 0.86); }
    for (i = 0; i < n; i++) {
      var f0 = i / n, f1 = (i + 1) / n;
      ctx.beginPath(); ctx.moveTo(tx(f0), yt); ctx.lineTo(tx(f1), yt); ctx.lineTo(x0 + (x1 - x0) * f1, yb); ctx.lineTo(x0 + (x1 - x0) * f0, yb); ctx.closePath();
      ctx.fillStyle = i % 2 ? c2 : c1; ctx.fill();
    }
    for (i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(x0 + w * (i + 0.5), yb, w / 2, 0, PI); ctx.fillStyle = i % 2 ? c2 : c1; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(tx(0), yt); ctx.lineTo(tx(1), yt); ctx.lineTo(x1, yb); ctx.lineTo(x0, yb); ctx.closePath(); ink(ctx, 1.6);
    for (i = 1; i < n; i++) line(ctx, tx(i / n), yt, x0 + w * i, yb, 0.8, "rgba(43,33,24,.5)");
  }
  function fluff(ctx, x, y, r, col) { // 솜사탕 덩어리
    var i; ctx.beginPath();
    for (i = 0; i < 9; i++) { var a = i / 9 * 6.2832; ctx.arc(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.6, r * 0.5, 0, 6.2832); }
    ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, r * 0.72, 0, 6.2832); ctx.fillStyle = col; ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x - r * 0.2, y - r * 0.2, r * 0.45, 3.4, 4.9); ctx.stroke();
  }
  function popcorn(ctx, x, y, w, n, seed) {
    var r = A.rnd(seed || 3), i;
    for (i = 0; i < n; i++) { circ(ctx, x + (r() - 0.5) * w, y - r() * w * 0.22, 2.3 + r() * 1.8, r() < 0.2 ? "#f2d27a" : "#fbf3d6", 0.9); }
  }
  function candyDraw(ctx, u, h) { // 원점=막대 아래
    line(ctx, 0, 0, 0, -u * 1.2, Math.max(1.2, u * 0.12), "#e9dcc0"); ctx.lineWidth = 0.9; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(-u * 0.06, 0); ctx.lineTo(-u * 0.06, -u * 1.2); ctx.stroke();
    fluff(ctx, 0, -u * 1.9, u * 1.0, P(h, 80, 62));
  }

  // ---------- 배경 ----------
  A.tpl.fair = {
    bg: function (ctx, rc, p) {
      var W = 960, H = 640, HOR = 236, r = A.rnd(p.seed || 7), i, x, y, sk = p.sky == null ? 200 : p.sky, gh = p.gh == null ? 98 : p.gh, th = p.tile == null ? 38 : p.tile;
      ctx.save(); ctx.translate(rc.x, rc.y);
      if (p.m) { ctx.translate(W, 0); ctx.scale(-1, 1); }
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, HOR, [[0, hs(sk, 52, 80)], [0.75, hs(sk - 6, 48, 90)], [1, hs(sk - 10, 40, 95)]]); ctx.fillRect(0, 0, W, HOR + 4);
      // 구름
      for (i = 0; i < 5; i++) {
        var cx = 60 + r() * 840, cy = 24 + r() * 110, s = 0.8 + r() * 0.9;
        ctx.beginPath(); for (var q = 0; q < 6; q++) ctx.ellipse(cx + (q - 2.5) * 17 * s, cy + (q % 2) * -5 * s, 22 * s, 11 * s + (q % 3) * 3 * s, 0, 0, 6.2832);
        ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx, cy + 12 * s, 62 * s, 5 * s, 0, 0, 6.2832); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.fill();
        ctx.strokeStyle = "rgba(43,33,24,.22)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(cx - 52 * s, cy + 13 * s); ctx.quadraticCurveTo(cx, cy + 20 * s, cx + 55 * s, cy + 12 * s); ctx.stroke();
      }
      // 먼 언덕 두 겹
      for (var L = 0; L < 2; L++) {
        ctx.beginPath(); ctx.moveTo(0, HOR + 2); var ph = r() * 6;
        for (x = 0; x <= W; x += 20) ctx.lineTo(x, HOR - 22 - L * 14 + Math.sin(x / 120 + ph + L * 2) * 16 + Math.sin(x / 47 + ph) * 4);
        ctx.lineTo(W, HOR + 2); ctx.closePath(); ctx.fillStyle = hs(gh + 40 - L * 16, 16 + L * 4, 78 - L * 8); ctx.fill();
        ctx.strokeStyle = "rgba(43,33,24,.28)"; ctx.lineWidth = 1.1; ctx.stroke();
      }
      // 먼 건물 실루엣
      for (x = 8; x < W; x += 30 + r() * 50) { var bw = 22 + r() * 26, bh = 18 + r() * 26; ctx.fillStyle = hs(sk - 10 + r() * 20, 14, 78 + r() * 5); ctx.fillRect(x, HOR - bh - 6, bw, bh + 8); ctx.strokeStyle = "rgba(43,33,24,.3)"; ctx.lineWidth = 1; ctx.strokeRect(x, HOR - bh - 6, bw, bh + 8); if (r() < 0.5) { ctx.beginPath(); ctx.moveTo(x - 2, HOR - bh - 6); ctx.lineTo(x + bw / 2, HOR - bh - 18); ctx.lineTo(x + bw + 2, HOR - bh - 6); ctx.closePath(); ctx.fillStyle = hs(10 + r() * 20, 30, 68); ctx.fill(); ctx.stroke(); } }
      // 먼 나무 띠
      for (x = -10; x < W + 10; x += 18) { var tr = 14 + r() * 10; ctx.beginPath(); ctx.arc(x, HOR - 2, tr, PI, 6.2832); ctx.fillStyle = hs(gh + r() * 16 - 4, 28, 54 + r() * 8); ctx.fill(); ctx.strokeStyle = "rgba(43,33,24,.35)"; ctx.lineWidth = 1; ctx.stroke(); }
      // 먼 잔디밭
      var GR = 300;
      ctx.fillStyle = A.grad(ctx, 0, HOR - 4, 0, GR, [[0, hs(gh, 32, 66)], [1, hs(gh, 34, 56)]]); ctx.fillRect(0, HOR - 4, W, GR - HOR + 4);
      ctx.fillStyle = "rgba(255,255,210,.1)"; for (i = 0; i < 6; i++) ctx.fillRect(0, HOR + i * 11, W, 5);
      for (i = 0; i < 120; i++) { x = r() * W; y = HOR + r() * (GR - HOR); var gs = 2 + (y - HOR) / 30; ctx.strokeStyle = hs(gh + (r() - 0.5) * 20, 38, 30 + r() * 12, 0.65); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - gs * 0.4, y - gs); ctx.moveTo(x, y); ctx.lineTo(x + gs * 0.5, y - gs * 1.1); ctx.stroke(); }
      // 울타리(원경 말뚝)
      ctx.fillStyle = hs(40, 30, 82); ctx.fillRect(0, GR - 16, W, 5); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.strokeRect(0, GR - 16, W, 5);
      for (x = 6; x < W; x += 26) { ctx.fillStyle = hs(40, 30, 84); ctx.fillRect(x, GR - 24, 5, 17); ctx.strokeRect(x, GR - 24, 5, 17); }
      // 광장 바닥 (타일)
      var PT = GR - 6;
      ctx.fillStyle = A.grad(ctx, 0, PT, 0, H, [[0, hs(th, 26, 80)], [1, hs(th, 30, 70)]]); ctx.fillRect(0, PT, W, H - PT);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, PT); ctx.lineTo(W, PT); ctx.stroke();
      ctx.strokeStyle = "rgba(90,70,45,.3)"; ctx.lineWidth = 1;
      var rowsN = 11;
      for (i = 0; i < rowsN; i++) { var ty = PT + Math.pow(i / rowsN, 1.75) * (H - PT) + 2; ctx.beginPath(); ctx.moveTo(0, ty); ctx.lineTo(W, ty); ctx.stroke(); }
      for (i = -14; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(480 + i * 30, PT); ctx.lineTo(480 + i * 92, H); ctx.stroke(); }
      // 색 타일 몇 장
      for (i = 0; i < 46; i++) {
        var row = Math.floor(r() * (rowsN - 1)), t0 = PT + Math.pow(row / rowsN, 1.75) * (H - PT) + 2, t1 = PT + Math.pow((row + 1) / rowsN, 1.75) * (H - PT) + 2, col = Math.floor((r() - 0.5) * 24);
        var f0 = (t0 - PT) / (H - PT), f1 = (t1 - PT) / (H - PT);
        function gx(c, f) { return 480 + c * (30 + 62 * f); }
        ctx.beginPath(); ctx.moveTo(gx(col, f0), t0); ctx.lineTo(gx(col + 1, f0), t0); ctx.lineTo(gx(col + 1, f1), t1); ctx.lineTo(gx(col, f1), t1); ctx.closePath();
        ctx.fillStyle = hs([8, 30, 160, 200, 350][Math.floor(r() * 5)], 28, 78, 0.5); ctx.fill();
      }
      // 중앙 원형 문양
      ctx.save(); ctx.translate(p.mx || 470, 520); ctx.scale(1, 0.26);
      ctx.beginPath(); ctx.arc(0, 0, 330, 0, 6.2832); ctx.strokeStyle = "rgba(120,80,50,.35)"; ctx.lineWidth = 9; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 300, 0, 6.2832); ctx.strokeStyle = "rgba(120,80,50,.28)"; ctx.lineWidth = 2.5; ctx.stroke();
      for (i = 0; i < 12; i++) { var a = i / 12 * 6.2832; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 120, Math.sin(a) * 120); ctx.lineTo(Math.cos(a) * 296, Math.sin(a) * 296); ctx.strokeStyle = "rgba(120,80,50,.2)"; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.restore();
      // 앞 모서리 잔디
      function lawn(cx, cy, rx, ry) {
        ctx.beginPath(); ctx.ellipse(cx, cy, rx + 6, ry + 4, 0, 0, 6.2832); ctx.fillStyle = hs(th, 20, 86); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 6.2832); ctx.fillStyle = hs(gh, 36, 56); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 6.2832); ctx.clip();
        for (var k = 0; k < 40; k++) { var gx2 = cx + (r() - 0.5) * rx * 2, gy2 = cy + (r() - 0.5) * ry * 2; ctx.strokeStyle = hs(gh + (r() - 0.5) * 20, 40, 28 + r() * 12, 0.7); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(gx2, gy2); ctx.lineTo(gx2 - 2, gy2 - 6); ctx.moveTo(gx2, gy2); ctx.lineTo(gx2 + 2.5, gy2 - 7); ctx.stroke(); }
        ctx.restore();
      }
      lawn(-10, 560, 120, 70); lawn(980, 585, 130, 60);
      // 바닥 자잘한 것: 종이조각, 얼룩
      for (i = 0; i < 60; i++) { x = r() * W; y = PT + 10 + r() * (H - PT - 10); ctx.save(); ctx.translate(x, y); ctx.rotate(r() * 3); ctx.fillStyle = hs(Math.floor(r() * 360), 55, 70, 0.7); ctx.fillRect(-2, -1, 3 + r() * 2, 2); ctx.restore(); }
      for (i = 0; i < 12; i++) { x = r() * W; y = PT + 20 + r() * (H - PT - 30); ctx.fillStyle = "rgba(90,70,45,.13)"; ctx.beginPath(); ctx.ellipse(x, y, 6 + r() * 10, 2 + r() * 3, 0, 0, 6.2832); ctx.fill(); }
      A.grain(ctx, 0, PT, W, H - PT, (p.seed || 1) + 9, 500, 0.06);
      ctx.restore();
    }
  };

  // ---------- 큰 구조물 ----------
  def("wheel", { noflip: true }, function (ctx, o) {
    var u = o.r, R = 2.35 * u, hy = -(R + 0.5 * u), i, n = 12, rot = (o.k % 360) * PI / 180;
    shadow(ctx, 1.6 * u, 0.2 * u);
    // 다리 A-frame
    ctx.lineJoin = "round";
    [[-1.2, 0.0], [1.2, 0.0]].forEach(function (s) { ctx.beginPath(); ctx.moveTo(s[0] * u - 0.14 * u, 0); ctx.lineTo(0, hy); ctx.lineTo(s[0] * u + 0.14 * u, 0); ctx.closePath(); fi(ctx, P(o.h2 || 200, 78, 18), 1.5); });
    line(ctx, -0.95 * u, -0.45 * u, 0.95 * u, -0.45 * u, 2.4, INK); line(ctx, -0.95 * u, -0.45 * u, 0.95 * u, -0.45 * u, 1.2, P(o.h2 || 200, 86, 20));
    // 바퀴
    ctx.beginPath(); ctx.arc(0, hy, R, 0, 6.2832); ctx.lineWidth = 3.2; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 1.6; ctx.strokeStyle = P(o.h, 90, 24); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, hy, R * 0.62, 0, 6.2832); ctx.lineWidth = 1.2; ctx.strokeStyle = "rgba(43,33,24,.7)"; ctx.stroke();
    for (i = 0; i < n; i++) { var a = rot + i / n * 6.2832; line(ctx, 0, hy, Math.cos(a) * R, hy + Math.sin(a) * R, 1.2, "rgba(43,33,24,.75)"); }
    // 곤돌라
    for (i = 0; i < n; i++) {
      var a2 = rot + i / n * 6.2832, gx = Math.cos(a2) * R, gy = hy + Math.sin(a2) * R, c = P(o.h + i * 33, 76, 44);
      line(ctx, gx, gy, gx, gy + 0.2 * u, 1.2); rect(ctx, gx - 0.17 * u, gy + 0.18 * u, 0.34 * u, 0.26 * u, c, 2, 1.3);
      ctx.beginPath(); ctx.moveTo(gx - 0.2 * u, gy + 0.2 * u); ctx.lineTo(gx, gy + 0.1 * u); ctx.lineTo(gx + 0.2 * u, gy + 0.2 * u); ctx.closePath(); fi(ctx, P(o.h + i * 33 + 20, 64, 52), 1.2);
    }
    circ(ctx, 0, hy, 0.2 * u, P(o.h, 70, 50), 1.6); circ(ctx, 0, hy, 0.08 * u, CREAM, 1);
  });
  def("carousel", { noflip: true }, function (ctx, o) {
    var u = o.r, i, nst = 8 + (o.v % 3) * 2, hr = (o.v === 1) ? [0, 1, 1, 0, 1] : [0, 0, 0, 0, 0];
    shadow(ctx, 2.0 * u, 0.32 * u);
    ell(ctx, 0, -0.18 * u, 1.9 * u, 0.42 * u, P(o.h2 || 30, 55, 44), 1.6); ell(ctx, 0, -0.3 * u, 1.9 * u, 0.42 * u, P(o.h2 || 30, 40, 64), 1.6);
    // 가운데 기둥
    rect(ctx, -0.22 * u, -2.3 * u, 0.44 * u, 2.0 * u, P(o.h, 36, 76), 3, 1.5);
    for (i = 0; i < 3; i++) line(ctx, -0.2 * u, -(0.6 + i * 0.5) * u, 0.2 * u, -(0.45 + i * 0.5) * u, 1, "rgba(43,33,24,.5)");
    // 말과 기둥
    var xs = [-1.5, -0.8, 0.8, 1.5, 0], ys = [-0.5, -0.38, -0.38, -0.5, -0.2];
    for (i = 0; i < 5; i++) {
      var px = xs[i] * u, py = ys[i] * u, bob = (i % 2) * 0.2 * u;
      line(ctx, px, py - 1.9 * u, px, py + 0.06 * u, 2.4, INK); line(ctx, px, py - 1.9 * u, px, py + 0.06 * u, 1.1, "#e8d9a8");
      var hc = P(o.h + 40 + i * 71, 80, 50);
      // 말
      ctx.save(); ctx.translate(px, py - 0.85 * u - bob);
      ell(ctx, 0, 0, 0.4 * u, 0.2 * u, hc, 1.3);
      poly(ctx, [[0.25 * u, -0.1 * u], [0.45 * u, -0.34 * u], [0.62 * u, -0.28 * u], [0.6 * u, -0.1 * u], [0.4 * u, 0.04 * u]], hc, 1.3);
      ctx.beginPath(); ctx.moveTo(0.3 * u, -0.12 * u); ctx.quadraticCurveTo(0.2 * u, -0.32 * u, 0.4 * u, -0.34 * u); ctx.lineWidth = 2.4; ctx.strokeStyle = P(o.h + 200, 60, 80); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-0.38 * u, -0.05 * u); ctx.quadraticCurveTo(-0.6 * u, 0.1 * u, -0.5 * u, 0.28 * u); ctx.lineWidth = 3; ctx.strokeStyle = P(o.h + 200, 60, 80); ctx.stroke();
      line(ctx, -0.25 * u, 0.12 * u, -0.28 * u, 0.4 * u, 1.8); line(ctx, 0.22 * u, 0.12 * u, 0.26 * u, 0.4 * u, 1.8);
      circ(ctx, 0.52 * u, -0.2 * u, 1.1, INK, 0.5);
      ctx.restore();
    }
    // 지붕
    var ry = -2.15 * u;
    ctx.beginPath(); ctx.moveTo(-2.05 * u, ry); ctx.lineTo(0, -3.25 * u); ctx.lineTo(2.05 * u, ry); ctx.ellipse(0, ry, 2.05 * u, 0.42 * u, 0, 0, PI); ctx.closePath(); ctx.fillStyle = CREAM; ctx.fill();
    for (i = 0; i < nst; i++) {
      if (i % 2) continue;
      var a0 = i / nst * 2 - 1, a1 = (i + 1) / nst * 2 - 1; // 앞면만(-1..1)
      var xa = a0 * 2.05 * u, xb = a1 * 2.05 * u, ya = ry + Math.sqrt(Math.max(0, 1 - a0 * a0)) * 0.42 * u, yb = ry + Math.sqrt(Math.max(0, 1 - a1 * a1)) * 0.42 * u;
      ctx.beginPath(); ctx.moveTo(0, -3.25 * u); ctx.lineTo(xa, ya); ctx.lineTo(xb, yb); ctx.closePath(); ctx.fillStyle = P(o.h, 66, 52); ctx.fill();
    }
    ctx.beginPath(); ctx.moveTo(-2.05 * u, ry); ctx.lineTo(0, -3.25 * u); ctx.lineTo(2.05 * u, ry); ctx.ellipse(0, ry, 2.05 * u, 0.42 * u, 0, 0, PI); ctx.closePath(); ink(ctx, 1.7);
    // 처마 장식
    for (i = 0; i < 12; i++) { var fx = (i / 11 * 2 - 1) * 1.95 * u, fy = ry + Math.sqrt(Math.max(0, 1 - Math.pow(fx / (2.05 * u), 2))) * 0.42 * u; circ(ctx, fx, fy + 3, 2.6, i % 2 ? "#fff4c0" : P(o.h + 150, 80, 66), 1); }
    line(ctx, 0, -3.25 * u, 0, -3.8 * u, 1.6); poly(ctx, [[0, -3.8 * u], [0.5 * u, -3.65 * u], [0, -3.5 * u]], P(o.h + 180, 76, 56), 1.3);
  });
  def("bigtop", { noflip: true }, function (ctx, o) {
    var u = o.r, i, n = 8;
    shadow(ctx, 2.7 * u, 0.3 * u);
    rect(ctx, -2.3 * u, -1.0 * u, 4.6 * u, 1.0 * u, CREAM, 1, 1.6);
    for (i = 0; i < 9; i++) if (i % 2 === 0) { ctx.fillStyle = P(o.h, 66, 54); ctx.fillRect(-2.3 * u + i * 4.6 * u / 9, -1.0 * u, 4.6 * u / 9, 1.0 * u); }
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.strokeRect(-2.3 * u, -1.0 * u, 4.6 * u, 1.0 * u);
    poly(ctx, [[-0.4 * u, 0], [-0.3 * u, -0.8 * u], [0.3 * u, -0.8 * u], [0.4 * u, 0]], P(o.h, 30, 28), 1.5);
    for (i = 0; i < n; i++) {
      var f0 = i / n, f1 = (i + 1) / n, xa = -2.6 * u + 5.2 * u * f0, xb = -2.6 * u + 5.2 * u * f1;
      ctx.beginPath(); ctx.moveTo(0, -3.4 * u); ctx.lineTo(xa, -1.0 * u); ctx.lineTo(xb, -1.0 * u); ctx.closePath(); ctx.fillStyle = i % 2 ? CREAM : P(o.h, 66, 54); ctx.fill();
      ctx.beginPath(); ctx.arc((xa + xb) / 2, -1.0 * u, (xb - xa) / 2, 0, PI); ctx.fillStyle = i % 2 ? CREAM : P(o.h, 66, 54); ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = INK; ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(0, -3.4 * u); ctx.lineTo(-2.6 * u, -1.0 * u); ctx.lineTo(2.6 * u, -1.0 * u); ctx.closePath(); ink(ctx, 1.7);
    line(ctx, 0, -3.4 * u, 0, -3.95 * u, 1.6); poly(ctx, [[0, -3.95 * u], [0.6 * u, -3.78 * u], [0, -3.6 * u]], P(o.h + 170, 76, 56), 1.3);
  });
  def("flags", { noflip: true }, function (ctx, o) {
    var L = o.r * 10, dy = o.dy || 0, sag = o.sag || 14, n = Math.round(L / 24), i, v = o.v % 3, pts = [];
    function B(t) { var x = -L / 2 + L * t, y = dy * t + 4 * sag * t * (1 - t); return [x, y]; }
    if (o.pole) { line(ctx, -L / 2, 0, -L / 2, 90, 2.4); line(ctx, L / 2, dy, L / 2, dy + 90, 2.4); }
    for (i = 0; i < n; i++) {
      var t = (i + 0.5) / n, p0 = B(t - 0.4 / n), p1 = B(t + 0.4 / n), pm = B(t), c = P(o.h + i * 52, 76, 58);
      if (v === 0) poly(ctx, [p0, p1, [pm[0], pm[1] + 17]], c, 1.1);
      else if (v === 1) { poly(ctx, [p0, p1, [p1[0], p1[1] + 14], [pm[0], p1[1] + 8], [p0[0], p0[1] + 14]], c, 1.1); }
      else { circ(ctx, pm[0], pm[1] + 8, 7, c, 1.1); line(ctx, pm[0], pm[1], pm[0], pm[1] + 2, 1); }
    }
    ctx.beginPath(); for (i = 0; i <= 24; i++) { var q = B(i / 24); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.lineWidth = 1.4; ctx.strokeStyle = INK; ctx.stroke();
  });
  def("banner", { noflip: true }, function (ctx, o) {
    var u = o.r, txt = ["FAIR", "FUN"][o.v % 2];
    line(ctx, -3.2 * u, 0, -3.2 * u, 1.4 * u, 2.4); line(ctx, 3.2 * u, 0, 3.2 * u, 1.4 * u, 2.4);
    ctx.beginPath(); ctx.moveTo(-3.2 * u, 0); ctx.quadraticCurveTo(0, 0.5 * u, 3.2 * u, 0); ctx.lineTo(3.2 * u, 0.9 * u); ctx.quadraticCurveTo(0, 1.4 * u, -3.2 * u, 0.9 * u); ctx.closePath(); fi(ctx, P(o.h, 74, 56), 1.6);
    ctx.save(); ctx.translate(0, 0.55 * u); text(ctx, txt, 0, 0, 0.62 * u, "#fff7da"); ctx.restore();
    var i; for (i = 0; i < 7; i++) circ(ctx, -2.8 * u + i * 0.93 * u, 0.12 * u + Math.sin(i / 6 * PI) * 0.2 * u, 3, "#fff4c0", 0.9);
  });

  // ---------- 노점/부스 ----------
  var STALL_TXT = ["CANDY", "POPCORN", "HOT DOG", "DRINKS"];
  function stallF(ctx, o, part) {
    var u = o.r, v = o.v % 4, i;
    if (part !== 2) {
    shadow(ctx, 1.9 * u, 0.22 * u);
    rect(ctx, -1.5 * u, -2.4 * u, 3.0 * u, 1.6 * u, P(o.h2 || 40, 24, 86), 1, 1.4);
    line(ctx, -1.55 * u, -0.9 * u, -1.55 * u, -3.0 * u, 3); line(ctx, 1.55 * u, -0.9 * u, 1.55 * u, -3.0 * u, 3);
    line(ctx, -1.55 * u, -0.9 * u, -1.55 * u, -3.0 * u, 1.4, WOOD); line(ctx, 1.55 * u, -0.9 * u, 1.55 * u, -3.0 * u, 1.4, WOOD);
    }
    if (part === 1) return;
    // 내용물
    var cy0 = -0.92 * u;
    if (v === 0) {
      ell(ctx, -0.6 * u, cy0 - 0.12 * u, 0.55 * u, 0.2 * u, STEEL, 1.4); fluff(ctx, -0.6 * u, cy0 - 0.45 * u, 0.5 * u, P(o.h + 20, 80, 64));
      for (i = 0; i < 4; i++) { ctx.save(); ctx.translate(0.35 * u + i * 0.34 * u, cy0); candyDraw(ctx, 0.32 * u, o.h + i * 55); ctx.restore(); }
      rect(ctx, 0.2 * u, cy0 - 0.05 * u, 1.3 * u, 0.06 * u, WOODD, 1, 1);
    } else if (v === 1) {
      rect(ctx, -1.2 * u, cy0 - 1.2 * u, 1.3 * u, 1.2 * u, GLASS, 3, 1.5); popcorn(ctx, -0.55 * u, cy0 - 0.2 * u, 1.1 * u, 30, o.k); popcorn(ctx, -0.55 * u, cy0 - 0.6 * u, 0.9 * u, 14, o.k + 1);
      rect(ctx, -1.3 * u, cy0 - 1.38 * u, 1.5 * u, 0.2 * u, P(o.h, 64, 52), 2, 1.4);
      for (i = 0; i < 3; i++) { ctx.save(); ctx.translate(0.5 * u + i * 0.32 * u, cy0); popbox(ctx, 0.26 * u, o.h + i * 40, i); ctx.restore(); }
    } else if (v === 2) {
      rect(ctx, -1.1 * u, cy0 - 0.5 * u, 1.3 * u, 0.5 * u, STEEL, 2, 1.5); rect(ctx, -0.9 * u, cy0 - 0.62 * u, 0.9 * u, 0.14 * u, "#9aa6ac", 1, 1.2);
      rect(ctx, 0.5 * u, cy0 - 0.9 * u, 0.12 * u, 0.5 * u, "#9aa6ac", 1, 1.2);
      for (i = 0; i < 3; i++) { var sx = -0.8 * u + i * 0.4 * u; ctx.beginPath(); ctx.moveTo(sx, cy0 - 0.7 * u); ctx.quadraticCurveTo(sx - 4, cy0 - 0.95 * u, sx + 1, cy0 - 1.15 * u); ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2; ctx.stroke(); }
      for (i = 0; i < 4; i++) { var bx = 0.55 * u + i * 0.25 * u; ell(ctx, bx, cy0 - 0.1 * u, 0.12 * u, 0.07 * u, "#e2b46c", 1); ell(ctx, bx, cy0 - 0.13 * u, 0.14 * u, 0.03 * u, "#c0392b", 0.8); }
    } else {
      for (i = 0; i < 2; i++) { var jx = -0.9 * u + i * 0.8 * u; rect(ctx, jx - 0.28 * u, cy0 - 0.95 * u, 0.56 * u, 0.95 * u, GLASS, 4, 1.5); rect(ctx, jx - 0.24 * u, cy0 - 0.6 * u, 0.48 * u, 0.56 * u, P(o.h + i * 130, 82, 60), 3, 1); rect(ctx, jx - 0.32 * u, cy0 - 1.05 * u, 0.64 * u, 0.12 * u, STEEL, 2, 1.2); circ(ctx, jx, cy0 - 0.2 * u, 3, "#fff", 0.8); }
      for (i = 0; i < 3; i++) { var cx2 = 0.62 * u + i * 0.28 * u; poly(ctx, [[cx2 - 0.1 * u, cy0 - 0.3 * u], [cx2 + 0.1 * u, cy0 - 0.3 * u], [cx2 + 0.07 * u, cy0], [cx2 - 0.07 * u, cy0]], i === 1 ? P(o.h, 70, 66) : "#fff", 1); }
    }
    // 카운터
    rect(ctx, -1.65 * u, -0.92 * u, 3.3 * u, 0.12 * u, P(o.h2 || 36, 46, 74), 1, 1.6);
    rect(ctx, -1.55 * u, -0.8 * u, 3.1 * u, 0.8 * u, P(o.h, 52, 74), 1, 1.6);
    for (i = 0; i < 4; i++) { rect(ctx, -1.4 * u + i * 0.78 * u, -0.7 * u, 0.62 * u, 0.6 * u, P(o.h, 44, 82), 2, 1); }
    // 차양과 간판
    awning(ctx, -1.8 * u, 1.8 * u, -3.0 * u, -2.35 * u, o.h, 6, v === 3 ? P(o.h + 160, 60, 84) : CREAM);
    rect(ctx, -0.95 * u, -3.55 * u, 1.9 * u, 0.5 * u, P(o.h + 180, 30, 92), 3, 1.5);
    text(ctx, STALL_TXT[v], 0, -3.3 * u, 0.3 * u, INK);
  }
  def("stall", { noflip: true }, function (ctx, o) { stallF(ctx, o, o.part || 0); });
  def("stallb", { noflip: true }, function (ctx, o) { stallF(ctx, o, 1); });
  function popbox(ctx, u, h, v) {
    poly(ctx, [[-u * 0.55, 0], [-u * 0.7, -u * 1.2], [u * 0.7, -u * 1.2], [u * 0.55, 0]], CREAM, 1.2);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-u * 0.55, 0); ctx.lineTo(-u * 0.7, -u * 1.2); ctx.lineTo(u * 0.7, -u * 1.2); ctx.lineTo(u * 0.55, 0); ctx.closePath(); ctx.clip();
    for (var i = -3; i < 4; i += 2) { ctx.fillStyle = P(h, 66, 56); ctx.fillRect(i * u * 0.2 - u * 0.1, -u * 1.3, u * 0.2, u * 1.4); } ctx.restore();
    ctx.beginPath(); ctx.moveTo(-u * 0.55, 0); ctx.lineTo(-u * 0.7, -u * 1.2); ctx.lineTo(u * 0.7, -u * 1.2); ctx.lineTo(u * 0.55, 0); ctx.closePath(); ink(ctx, 1.2);
    for (var k = 0; k < 6; k++) circ(ctx, (-0.55 + k * 0.22) * u + (k % 2) * 1.5, -u * 1.3 - (k % 3) * 1.5, u * 0.22, v === 1 ? "#f6dc8d" : "#fbf3d6", 0.9);
  }
  def("popbox", { noflip: true }, function (ctx, o) { shadow(ctx, o.r * 0.6, o.r * 0.14); popbox(ctx, o.r, o.h, o.v); });

  var BOOTH_TXT = ["GAME", "WIN", "DARTS", "TOSS"];
  def("booth", { noflip: true }, function (ctx, o) {
    var u = o.r, v = o.v % 4, i, bc = P(o.h, 58, 60); shadow(ctx, 1.9 * u, 0.22 * u);
    rect(ctx, -1.6 * u, -2.6 * u, 3.2 * u, 2.2 * u, P(o.h2 || 200, 36, 84), 1, 1.5);
    line(ctx, -1.7 * u, -0.9 * u, -1.7 * u, -3.1 * u, 3.2); line(ctx, 1.7 * u, -0.9 * u, 1.7 * u, -3.1 * u, 3.2);
    line(ctx, -1.7 * u, -0.9 * u, -1.7 * u, -3.1 * u, 1.5, P(o.h, 60, 62)); line(ctx, 1.7 * u, -0.9 * u, 1.7 * u, -3.1 * u, 1.5, P(o.h, 60, 62));
    if (v === 0) { // 사격: 오리 과녁 줄
      for (i = 0; i < 5; i++) { var ax = -1.2 * u + i * 0.6 * u; rect(ctx, ax - 0.2 * u, -1.9 * u, 0.4 * u, 0.06 * u, "#8a6a40", 1, 1); circ(ctx, ax, -2.1 * u, 0.17 * u, "#f6d96a", 1.3); poly(ctx, [[ax + 0.14 * u, -2.12 * u], [ax + 0.3 * u, -2.07 * u], [ax + 0.14 * u, -2.02 * u]], "#e98a3a", 1); circ(ctx, ax + 0.07 * u, -2.15 * u, 1.1, INK, 0.5); }
      for (i = 0; i < 3; i++) { circ(ctx, -1.0 * u + i * 1.0 * u, -1.25 * u, 0.28 * u, "#fff", 1.4); circ(ctx, -1.0 * u + i * 1.0 * u, -1.25 * u, 0.17 * u, P(0, 70, 60), 1); circ(ctx, -1.0 * u + i * 1.0 * u, -1.25 * u, 0.06 * u, "#fff", 0.8); }
      line(ctx, 0.6 * u, -1.0 * u, 1.4 * u, -1.15 * u, 4, INK); line(ctx, 0.6 * u, -1.0 * u, 1.4 * u, -1.15 * u, 2, "#a0724a");
    } else if (v === 1) { // 고리 던지기: 병
      for (i = 0; i < 6; i++) { var bx = -1.25 * u + i * 0.5 * u; rect(ctx, bx - 0.1 * u, -1.75 * u, 0.2 * u, 0.8 * u, P(o.h + i * 60, 60, 66), 4, 1.2); rect(ctx, bx - 0.05 * u, -2.0 * u, 0.1 * u, 0.3 * u, P(o.h + i * 60, 60, 66), 2, 1.2); }
      for (i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(-0.7 * u + i * 0.7 * u, -1.0 * u, 0.2 * u, 0.08 * u, 0, 0, 6.2832); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 1.2; ctx.strokeStyle = P(o.h + i * 90, 80, 58); ctx.stroke(); }
    } else if (v === 2) { // 풍선 다트
      for (i = 0; i < 12; i++) { var bx2 = -1.3 * u + (i % 6) * 0.52 * u, by2 = -2.2 * u + Math.floor(i / 6) * 0.55 * u; ell(ctx, bx2, by2, 0.2 * u, 0.24 * u, P(o.h + i * 41, 72, 62), 1.1); }
      poly(ctx, [[0.9 * u, -1.0 * u], [1.4 * u, -1.1 * u], [1.4 * u, -0.95 * u]], "#d85a4a", 1.2);
    } else { // 깡통 쌓기
      var cc = 0; for (var rw = 0; rw < 3; rw++) for (var cl = 0; cl <= 2 - rw; cl++) { var cx = (-0.3 + cl * 0.42 + rw * 0.21) * u, cyy = -0.95 * u - rw * 0.4 * u; rect(ctx, cx - 0.17 * u, cyy - 0.4 * u, 0.34 * u, 0.4 * u, P(o.h + cc * 60, 66, 62), 2, 1.2); cc++; }
      circ(ctx, 1.1 * u, -1.05 * u, 0.12 * u, "#f08f3c", 1.2); circ(ctx, 1.4 * u, -1.05 * u, 0.12 * u, "#f4d03a", 1.2);
    }
    // 경품 선반(좌측 인형)
    rect(ctx, -1.6 * u, -2.62 * u, 3.2 * u, 0.1 * u, WOODD, 1, 1.2);
    // 카운터
    rect(ctx, -1.75 * u, -0.92 * u, 3.5 * u, 0.12 * u, WOOD, 1, 1.6);
    rect(ctx, -1.65 * u, -0.8 * u, 3.3 * u, 0.8 * u, bc, 1, 1.6);
    for (i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? "rgba(255,255,255,.35)" : "rgba(255,255,255,0)"; ctx.fillRect(-1.65 * u + i * 0.55 * u, -0.8 * u, 0.55 * u, 0.8 * u); }
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.strokeRect(-1.65 * u, -0.8 * u, 3.3 * u, 0.8 * u);
    // 간판 지붕
    poly(ctx, [[-1.95 * u, -3.0 * u], [1.95 * u, -3.0 * u], [1.8 * u, -3.45 * u], [-1.8 * u, -3.45 * u]], P(o.h, 64, 54), 1.6);
    for (i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-1.8 * u + i * 0.72 * u, -3.45 * u); ctx.lineTo(-1.8 * u + (i + 1) * 0.72 * u, -3.45 * u); ctx.lineTo(-1.95 * u + (i + 1) * 0.78 * u, -3.0 * u); ctx.lineTo(-1.95 * u + i * 0.78 * u, -3.0 * u); ctx.closePath(); if (i % 2) { ctx.fillStyle = CREAM; ctx.fill(); } }
    poly(ctx, [[-1.95 * u, -3.0 * u], [1.95 * u, -3.0 * u], [1.8 * u, -3.45 * u], [-1.8 * u, -3.45 * u]], "rgba(0,0,0,0)", 1.6);
    rect(ctx, -1.0 * u, -3.95 * u, 2.0 * u, 0.56 * u, P(o.h + 170, 36, 90), 3, 1.5);
    text(ctx, BOOTH_TXT[v], 0, -3.67 * u, 0.4 * u, P(o.h, 70, 38));
    for (i = 0; i < 5; i++) circ(ctx, -0.8 * u + i * 0.4 * u, -3.06 * u, 2, "#fff6c8", 0.8);
  });
  def("ticket", { noflip: true }, function (ctx, o) {
    var u = o.r, v = o.v % 2; shadow(ctx, 1.4 * u, 0.2 * u);
    rect(ctx, -1.1 * u, -2.1 * u, 2.2 * u, 2.1 * u, P(o.h, 40, 80), 1, 1.6);
    rect(ctx, -0.8 * u, -1.7 * u, 1.6 * u, 0.95 * u, P(o.h + 160, 30, 30), 2, 1.5); rect(ctx, -0.74 * u, -1.64 * u, 1.48 * u, 0.83 * u, "rgba(255,230,160,.9)", 1.5, 1);
    rect(ctx, -0.95 * u, -0.78 * u, 1.9 * u, 0.1 * u, WOOD, 1, 1.4);
    for (var i = 0; i < 3; i++) rect(ctx, -0.9 * u + i * 0.62 * u, -0.5 * u, 0.5 * u, 0.5 * u, P(o.h, 44, 70), 2, 1);
    if (v === 0) { poly(ctx, [[-1.35 * u, -2.1 * u], [0, -2.95 * u], [1.35 * u, -2.1 * u]], P(o.h + 10, 62, 54), 1.6); }
    else { poly(ctx, [[-1.35 * u, -2.1 * u], [-1.2 * u, -2.5 * u], [1.2 * u, -2.5 * u], [1.35 * u, -2.1 * u]], P(o.h + 10, 62, 54), 1.6); poly(ctx, [[-1.2 * u, -2.5 * u], [-0.9 * u, -2.9 * u], [0.9 * u, -2.9 * u], [1.2 * u, -2.5 * u]], P(o.h + 10, 70, 62), 1.4); }
    rect(ctx, -0.85 * u, -2.0 * u, 1.7 * u, 0.3 * u, "#fff7da", 2, 1.2); text(ctx, "TICKET", 0, -1.85 * u, 0.2 * u, INK);
    rect(ctx, 1.2 * u, -1.5 * u, 0.5 * u, 0.5 * u, "#fff7da", 1, 1.2); text(ctx, "$", 1.45 * u, -1.25 * u, 0.3 * u, P(o.h, 70, 40));
  });
  def("claw", { noflip: true }, function (ctx, o) {
    var u = o.r, i, pl = [[-0.55, -0.35], [0.1, -0.3], [0.62, -0.33], [-0.25, -0.75], [0.35, -0.72]]; shadow(ctx, 1.1 * u, 0.18 * u);
    rect(ctx, -0.95 * u, -0.7 * u, 1.9 * u, 0.7 * u, P(o.h, 56, 60), 1, 1.6);
    rect(ctx, -0.95 * u, -2.5 * u, 1.9 * u, 1.85 * u, P(o.h, 50, 70), 3, 1.6);
    rect(ctx, -0.82 * u, -2.3 * u, 1.64 * u, 1.4 * u, "rgba(224,242,248,.8)", 2, 1.3);
    for (i = 0; i < 5; i++) { var px = pl[i][0] * u, py = -0.95 * u + pl[i][1] * u * 0.6; plushDraw(ctx, px, py, 0.26 * u, o.h + i * 63, (i + o.v) % 3); }
    line(ctx, 0.0 * u, -2.3 * u, 0.0 * u, -1.8 * u, 1.4); poly(ctx, [[-0.2 * u, -1.78 * u], [0.2 * u, -1.78 * u], [0.1 * u, -1.5 * u], [-0.1 * u, -1.5 * u]], "#9aa6ac", 1.2);
    rect(ctx, -0.95 * u, -2.75 * u, 1.9 * u, 0.3 * u, P(o.h + 180, 60, 70), 2, 1.4); text(ctx, "CLAW", 0, -2.6 * u, 0.22 * u, INK);
    circ(ctx, -0.5 * u, -0.45 * u, 0.1 * u, "#e04a4a", 1.2); rect(ctx, 0.1 * u, -0.5 * u, 0.5 * u, 0.12 * u, "#2f3a40", 1, 1);
  });

  // ---------- 인형·소품 ----------
  function plushDraw(ctx, x, y, u, h, kind) {
    ctx.save(); ctx.translate(x, y);
    var bc = P(h, 62, 62);
    if (kind === 0) { circ(ctx, -u * 0.55, -u * 1.15, u * 0.3, bc, 1.1); circ(ctx, u * 0.55, -u * 1.15, u * 0.3, bc, 1.1); ell(ctx, 0, -u * 0.5, u * 0.75, u * 0.65, bc, 1.2); circ(ctx, 0, -u * 1.0, u * 0.62, bc, 1.2); ell(ctx, 0, -u * 0.85, u * 0.28, u * 0.2, CREAM, 0.9); circ(ctx, -u * 0.22, -u * 1.08, 1, INK, 0.4); circ(ctx, u * 0.22, -u * 1.08, 1, INK, 0.4); }
    else if (kind === 1) { ell(ctx, -u * 0.2, -u * 1.4, u * 0.2, u * 0.55, bc, 1.1, -0.15); ell(ctx, u * 0.2, -u * 1.4, u * 0.2, u * 0.55, bc, 1.1, 0.15); ell(ctx, 0, -u * 0.5, u * 0.65, u * 0.6, bc, 1.2); circ(ctx, 0, -u * 0.95, u * 0.5, bc, 1.2); circ(ctx, -u * 0.17, -u * 1.0, 1, INK, 0.4); circ(ctx, u * 0.17, -u * 1.0, 1, INK, 0.4); }
    else { ell(ctx, 0, -u * 0.45, u * 0.72, u * 0.5, "#f7d95a", 1.2); circ(ctx, u * 0.35, -u * 1.0, u * 0.4, "#f7d95a", 1.2); poly(ctx, [[u * 0.65, -u * 1.0], [u * 0.95, -u * 0.9], [u * 0.65, -u * 0.8]], "#ee8f3a", 1); circ(ctx, u * 0.42, -u * 1.08, 1, INK, 0.4); }
    ctx.restore();
  }
  def("plush", null, function (ctx, o) { var u = o.r; shadow(ctx, u * 0.8, u * 0.18); plushDraw(ctx, 0, 0, u * 0.95, o.h, o.v % 3); });
  def("candy", null, function (ctx, o) { candyDraw(ctx, o.r, o.h); });
  def("balloons", null, function (ctx, o) {
    var u = o.r, n = 5 + (o.v % 3) * 1, i; var seed = A.rnd(o.k || 1);
    var bl = [];
    for (i = 0; i < n; i++) { var a = -1.15 + i / (n - 1) * 2.3 + (o.v === 1 ? 0.0 : (seed() - 0.5) * 0.2), hh = (2.2 + seed() * 1.1) * u; bl.push({ x: Math.sin(a) * (1.4 + seed() * 0.9) * u, y: -hh * (0.65 + 0.35 * Math.cos(a)) - 0.4 * u, c: P(o.h + i * 47 + (o.v === 2 ? 20 : 0), 74, 62) }); }
    bl.sort(function (p, q) { return q.y - p.y; });
    bl.forEach(function (b) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(b.x * 0.2, b.y * 0.5, b.x, b.y + 0.55 * u); ctx.lineWidth = 0.9; ctx.strokeStyle = INK; ctx.stroke(); });
    bl.forEach(function (b, i) {
      ell(ctx, b.x, b.y, 0.46 * u, 0.56 * u, b.c, 1.4); poly(ctx, [[b.x - 3, b.y + 0.62 * u], [b.x + 3, b.y + 0.62 * u], [b.x, b.y + 0.54 * u]], b.c, 1);
      ctx.beginPath(); ctx.ellipse(b.x - 0.16 * u, b.y - 0.2 * u, 0.09 * u, 0.17 * u, 0.5, 0, 6.2832); ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fill();
      if (o.v === 2 && i === 1) { ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.font = "bold " + 0.5 * u + "px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("*", b.x, b.y + 0.1 * u); }
    });
  });
  def("bench", { noflip: true }, function (ctx, o) {
    var u = o.r, v = o.v % 3, c = P(o.h, v === 1 ? 40 : 54, v === 1 ? 74 : 64), i; shadow(ctx, 1.6 * u, 0.2 * u);
    [-1.25, 1.2].forEach(function (x) { line(ctx, x * u, -0.8 * u, x * u, 0, 3); line(ctx, x * u, -0.8 * u, x * u, 0, 1.4, "#5c6670"); line(ctx, x * u - 0.1 * u, -0.5 * u, x * u + 0.2 * u, -0.2 * u, 2.4); });
    for (i = 0; i < (v === 2 ? 2 : 3); i++) rect(ctx, -1.5 * u, -1.75 * u + i * 0.28 * u, 3.0 * u, 0.22 * u, c, 1, 1.4);
    if (v === 2) rect(ctx, -1.5 * u, -1.05 * u, 3.0 * u, 0.2 * u, c, 1, 1.4);
    rect(ctx, -1.5 * u, -0.95 * u + (v === 2 ? 0.2 * u : 0), 3.0 * u, 0.26 * u, c, 1, 1.5); line(ctx, -1.48 * u, -0.75 * u, 1.48 * u, -0.75 * u, 0.8, "rgba(43,33,24,.4)");
    if (v === 1) { line(ctx, -1.5 * u, -1.75 * u, -1.5 * u, -0.7 * u, 3); line(ctx, 1.5 * u, -1.75 * u, 1.5 * u, -0.7 * u, 3); }
  });
  def("bin", null, function (ctx, o) {
    var u = o.r, v = o.v % 3, c = P(o.h, 42, 62); shadow(ctx, 0.9 * u, 0.16 * u);
    poly(ctx, [[-0.62 * u, -1.5 * u], [0.62 * u, -1.5 * u], [0.5 * u, 0], [-0.5 * u, 0]], c, 1.5);
    for (var i = 1; i < 4; i++) line(ctx, -0.57 * u + i * 0.285 * u * 0.9, -1.4 * u, -0.45 * u + i * 0.225 * u, -0.1 * u, 0.8, "rgba(43,33,24,.45)");
    rect(ctx, -0.7 * u, -1.72 * u, 1.4 * u, 0.26 * u, P(o.h, 36, 50), 4, 1.5);
    if (v === 1) { poly(ctx, [[-0.45 * u, -1.72 * u], [0.45 * u, -1.72 * u], [0.3 * u, -2.0 * u], [-0.3 * u, -2.0 * u]], P(o.h, 36, 44), 1.4); }
    if (v === 2) { poly(ctx, [[0, -1.25 * u], [0.22 * u, -0.85 * u], [-0.22 * u, -0.85 * u]], "#6fbf73", 1.2); }
    else rect(ctx, -0.3 * u, -1.15 * u, 0.6 * u, 0.26 * u, "#fff6d6", 2, 1);
    if (v === 1) { rect(ctx, -0.3 * u, -1.15 * u, 0.6 * u, 0.26 * u, "#fff6d6", 2, 1); }
  });
  var SIGN_TXT = [["RIDES", "FOOD"], ["EXIT", "WC"], ["GAMES", "SHOW"], ["MAP", "INFO"]];
  def("sign", { noflip: true }, function (ctx, o) {
    var u = o.r, t = SIGN_TXT[o.v % 4]; shadow(ctx, 0.6 * u, 0.12 * u);
    line(ctx, 0, 0, 0, -3.0 * u, 4.6); line(ctx, 0, 0, 0, -3.0 * u, 2.4, "#7a6a52");
    circ(ctx, 0, -3.1 * u, 0.15 * u, P(o.h, 60, 60), 1.3);
    poly(ctx, [[-0.9 * u, -2.7 * u], [0.65 * u, -2.7 * u], [1.0 * u, -2.45 * u], [0.65 * u, -2.2 * u], [-0.9 * u, -2.2 * u]], P(o.h, 62, 62), 1.5); text(ctx, t[0], -0.1 * u, -2.45 * u, 0.28 * u, "#fff7da");
    poly(ctx, [[0.9 * u, -1.95 * u], [-0.65 * u, -1.95 * u], [-1.0 * u, -1.7 * u], [-0.65 * u, -1.45 * u], [0.9 * u, -1.45 * u]], P(o.h + 120, 56, 60), 1.5); text(ctx, t[1], 0.1 * u, -1.7 * u, 0.28 * u, "#fff7da");
  });
  def("aframe", { noflip: true }, function (ctx, o) {
    var u = o.r, t = ["MENU", "SALE", "OPEN"][o.v % 3]; shadow(ctx, 0.8 * u, 0.14 * u);
    poly(ctx, [[-0.55 * u, 0], [-0.4 * u, -1.5 * u], [0.4 * u, -1.5 * u], [0.55 * u, 0]], "#4a5a50", 1.5); rect(ctx, -0.38 * u, -1.3 * u, 0.76 * u, 0.95 * u, "#52645a", 1, 0.8);
    text(ctx, t, 0, -0.95 * u, 0.26 * u, P(o.h, 30, 92)); line(ctx, -0.25 * u, -0.5 * u, 0.25 * u, -0.5 * u, 1, "rgba(255,255,255,.7)");
  });
  def("lamp", null, function (ctx, o) {
    var u = o.r, v = o.v % 3; shadow(ctx, 0.5 * u, 0.1 * u);
    rect(ctx, -0.2 * u, -0.35 * u, 0.4 * u, 0.35 * u, "#59646b", 2, 1.4); line(ctx, 0, -0.3 * u, 0, -3.3 * u, 4.2); line(ctx, 0, -0.3 * u, 0, -3.3 * u, 2, "#6c7a82");
    if (v === 1) { line(ctx, 0, -2.6 * u, -0.7 * u, -2.9 * u, 3); line(ctx, 0, -2.6 * u, 0.7 * u, -2.9 * u, 3); circ(ctx, -0.7 * u, -3.1 * u, 0.24 * u, "#fff2b8", 1.4); circ(ctx, 0.7 * u, -3.1 * u, 0.24 * u, "#fff2b8", 1.4); }
    if (v === 0) { circ(ctx, 0, -3.55 * u, 0.32 * u, "#fff2b8", 1.5); rect(ctx, -0.18 * u, -3.9 * u, 0.36 * u, 0.1 * u, "#59646b", 1, 1.2); }
    if (v === 2) { poly(ctx, [[-0.26 * u, -3.3 * u], [0.26 * u, -3.3 * u], [0.3 * u, -3.8 * u], [-0.3 * u, -3.8 * u]], "#fff2b8", 1.4); poly(ctx, [[-0.38 * u, -3.8 * u], [0.38 * u, -3.8 * u], [0, -4.1 * u]], "#59646b", 1.3); }
    // 걸린 전구줄 고리
    circ(ctx, 0, -3.2 * u, 0.06 * u, "#59646b", 1);
  });
  def("tree", { noflip: true }, function (ctx, o) {
    var u = o.r, r = A.rnd(o.k + 5), i;
    shadow(ctx, 0.8 * u, 0.15 * u);
    poly(ctx, [[-0.2 * u, 0], [-0.13 * u, -1.8 * u], [0.13 * u, -1.8 * u], [0.22 * u, 0]], P(30, 34, 46), 1.6);
    var bl = [[0, -2.5], [-0.8, -2.1], [0.8, -2.15], [-0.45, -3.0], [0.5, -3.0], [0, -3.4]];
    bl.forEach(function (b) { ctx.beginPath(); ctx.arc(b[0] * u, b[1] * u, 0.8 * u, 0, 6.2832); ctx.fillStyle = INK; ctx.fill(); ctx.lineWidth = 3; ctx.stroke(); });
    bl.forEach(function (b, k) { ctx.beginPath(); ctx.arc(b[0] * u, b[1] * u, 0.8 * u, 0, 6.2832); ctx.fillStyle = hs(o.h + k * 4, 36, 58 + (k % 3) * 3); ctx.fill(); });
    ctx.fillStyle = hs(o.h - 10, 40, 46, 0.5); for (i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse((r() - 0.5) * 1.8 * u, (-2.0 - r() * 1.2) * u, 0.5 * u, 0.2 * u, r(), 0, 6.2832); ctx.fill(); }
    ctx.fillStyle = hs(o.h + 20, 60, 80, 0.4); for (i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc((r() - 0.7) * 1.4 * u, (-2.4 - r() * 1.2) * u, 0.15 * u, 0, 6.2832); ctx.fill(); }
    // 매달린 전구
    if (o.v === 1) for (i = 0; i < 6; i++) { var bx = (r() - 0.5) * 1.6 * u, by = (-2.0 - r() * 1.4) * u; circ(ctx, bx, by, 2.3, P(i * 60, 80, 74), 0.8); }
  });
  def("bush", null, function (ctx, o) {
    var u = o.r, v = o.v % 3, r = A.rnd(o.k + 3), i; shadow(ctx, 1.0 * u, 0.16 * u);
    if (v === 0) { // 화분 상자
      rect(ctx, -0.85 * u, -0.7 * u, 1.7 * u, 0.7 * u, P(30, 38, 66), 2, 1.5); line(ctx, -0.85 * u, -0.45 * u, 0.85 * u, -0.45 * u, 0.9, "rgba(43,33,24,.4)");
      for (i = 0; i < 5; i++) { circ(ctx, (-0.7 + i * 0.35) * u, -0.9 * u - (i % 2) * 0.1 * u, 0.3 * u, hs(130 + r() * 20, 38, 50), 1.3); }
      for (i = 0; i < 6; i++) circ(ctx, (-0.75 + i * 0.3) * u, (-1.1 - (i % 2) * 0.12) * u, 0.12 * u, P(o.h + i * 14, 72, 70), 1);
    } else if (v === 1) { // 둥근 덤불
      var bl = [[-0.5, -0.5, 0.5], [0.45, -0.5, 0.52], [0, -0.9, 0.55], [0, -0.4, 0.6]];
      bl.forEach(function (b) { circ(ctx, b[0] * u, b[1] * u, b[2] * u, hs(120 + r() * 20, 36, 46), 1.4); });
      for (i = 0; i < 4; i++) circ(ctx, (r() - 0.5) * 1.3 * u, (-0.4 - r() * 0.7) * u, 0.1 * u, P(o.h, 76, 72), 0.9);
    } else { // 화분 + 키 큰 풀
      poly(ctx, [[-0.4 * u, -0.6 * u], [0.4 * u, -0.6 * u], [0.3 * u, 0], [-0.3 * u, 0]], P(15, 54, 64), 1.5);
      for (i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(0, -0.6 * u); ctx.quadraticCurveTo((i - 3) * 0.2 * u, -1.2 * u, (i - 3) * 0.32 * u, -(1.5 + (i % 3) * 0.2) * u); ctx.lineWidth = 3.4; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 1.8; ctx.strokeStyle = hs(115 + i * 5, 40, 52); ctx.stroke(); }
    }
  });
  def("instr", null, function (ctx, o) {
    var u = o.r, v = o.v % 3;
    if (v === 0) { // 기타
      ctx.save(); ctx.rotate(-0.55); ell(ctx, 0.12 * u, -0.95 * u, 0.3 * u, 0.28 * u, P(o.h, 64, 56), 1.5); ell(ctx, 0.12 * u, -0.62 * u, 0.24 * u, 0.22 * u, P(o.h, 64, 56), 1.5); circ(ctx, 0.12 * u, -0.8 * u, 0.09 * u, "#2a1f18", 0.8);
      rect(ctx, 0.07 * u, -1.9 * u, 0.1 * u, 1.0 * u, "#6a4a30", 1, 1.2); rect(ctx, 0.04 * u, -2.05 * u, 0.16 * u, 0.2 * u, "#4a3220", 1, 1.2); ctx.restore();
    } else if (v === 1) { // 아코디언
      rect(ctx, -0.35 * u, -1.35 * u, 0.28 * u, 0.7 * u, P(o.h, 60, 48), 2, 1.4); rect(ctx, 0.28 * u, -1.35 * u, 0.28 * u, 0.7 * u, P(o.h, 60, 48), 2, 1.4);
      for (var i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? "#f1e5c8" : "#d6c8a4"; ctx.fillRect(-0.07 * u + i * 0.057 * u, -1.33 * u + (i % 2) * 0.03 * u, 0.058 * u, 0.66 * u); }
      ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.strokeRect(-0.07 * u, -1.33 * u, 0.35 * u, 0.66 * u);
      for (i = 0; i < 3; i++) circ(ctx, 0.42 * u, -1.2 * u + i * 0.18 * u, 1.4, "#f4f0e0", 0.7);
    } else { // 바이올린 + 활
      ctx.save(); ctx.translate(0.0, -1.55 * u); ctx.rotate(0.9); ell(ctx, 0, 0, 0.17 * u, 0.28 * u, P(o.h, 66, 44), 1.4); rect(ctx, -0.03 * u, -0.7 * u, 0.06 * u, 0.5 * u, "#3a2a1c", 1, 1); ctx.restore();
      line(ctx, -0.3 * u, -0.8 * u, 0.5 * u, -1.9 * u, 1.4);
    }
  });
  def("crate", null, function (ctx, o) {
    var u = o.r, v = o.v % 3; shadow(ctx, 1.0 * u, 0.18 * u);
    if (v === 2) { // 통
      rect(ctx, -0.6 * u, -1.1 * u, 1.2 * u, 1.1 * u, P(o.h, 50, 56), 5, 1.5); line(ctx, -0.6 * u, -0.8 * u, 0.6 * u, -0.8 * u, 1.4); line(ctx, -0.6 * u, -0.3 * u, 0.6 * u, -0.3 * u, 1.4);
      ell(ctx, 0, -1.1 * u, 0.6 * u, 0.16 * u, P(o.h, 40, 70), 1.3);
    } else {
      rect(ctx, -0.8 * u, -1.0 * u, 1.6 * u, 1.0 * u, v ? P(o.h, 42, 72) : WOOD, 1, 1.6);
      line(ctx, -0.8 * u, -0.5 * u, 0.8 * u, -0.5 * u, 1.1); line(ctx, -0.8 * u, -1.0 * u, 0.8 * u, 0, 1.1, "rgba(43,33,24,.55)");
      if (v === 1) { for (var i = 0; i < 4; i++) circ(ctx, (-0.5 + i * 0.33) * u, -1.1 * u, 0.2 * u, P(o.h + i * 90, 76, 62), 1.2); }
    }
  });
  def("stroller", { noflip: false }, function (ctx, o) {
    var u = o.r; shadow(ctx, 1.1 * u, 0.15 * u);
    circ(ctx, -0.7 * u, -0.3 * u, 0.3 * u, "#d9d9d0", 1.5); circ(ctx, 0.7 * u, -0.3 * u, 0.24 * u, "#d9d9d0", 1.5); circ(ctx, -0.7 * u, -0.3 * u, 0.06 * u, INK, 0.5);
    ctx.beginPath(); ctx.moveTo(-1.0 * u, -0.95 * u); ctx.lineTo(0.85 * u, -0.95 * u); ctx.quadraticCurveTo(0.8 * u, -0.45 * u, 0.0 * u, -0.45 * u); ctx.lineTo(-0.8 * u, -0.45 * u); ctx.closePath(); fi(ctx, P(o.h, 52, 68), 1.5);
    ctx.beginPath(); ctx.arc(-0.45 * u, -0.95 * u, 0.7 * u, PI, 0); ctx.closePath(); fi(ctx, P(o.h + 10, 60, 58), 1.5);
    line(ctx, -1.0 * u, -0.95 * u, -1.35 * u, -1.9 * u, 3); line(ctx, -1.0 * u, -0.95 * u, -1.35 * u, -1.9 * u, 1.4, "#59646b"); line(ctx, -1.5 * u, -1.9 * u, -1.15 * u, -1.9 * u, 3);
  });
  def("pigeon", null, function (ctx, o) {
    var u = o.r, n = 1 + (o.v % 3), i; shadow(ctx, u * 1.6, u * 0.25);
    for (i = 0; i < n; i++) {
      ctx.save(); ctx.translate((i - (n - 1) / 2) * u * 2.0, 0);
      var peck = (o.v === 2 && i === 0);
      line(ctx, -0.2 * u, -0.5 * u, -0.2 * u, 0, 1.3); line(ctx, 0.2 * u, -0.5 * u, 0.2 * u, 0, 1.3);
      ell(ctx, 0, -1.0 * u, 0.8 * u, 0.5 * u, P(220, 12, 70, 1), 1.3, -0.1); poly(ctx, [[-0.7 * u, -0.9 * u], [-1.3 * u, -0.7 * u], [-0.7 * u, -1.3 * u]], P(220, 10, 58), 1.2);
      if (peck) { circ(ctx, 0.75 * u, -0.55 * u, 0.3 * u, P(280, 20, 62), 1.2); poly(ctx, [[0.9 * u, -0.45 * u], [1.25 * u, -0.2 * u], [0.9 * u, -0.35 * u]], "#e8a24a", 1); }
      else { circ(ctx, 0.7 * u, -1.5 * u, 0.3 * u, P(280, 20, 62), 1.2); poly(ctx, [[0.95 * u, -1.52 * u], [1.3 * u, -1.45 * u], [0.95 * u, -1.38 * u]], "#e8a24a", 1); circ(ctx, 0.76 * u, -1.55 * u, 0.9, INK, 0.4); }
      ctx.restore();
    }
  });
  def("icecream", null, function (ctx, o) {
    var u = o.r; ell(ctx, 0.2 * u, 0, 1.3 * u, 0.4 * u, P(o.h, 60, 82), 1.2);
    poly(ctx, [[-1.1 * u, -0.3 * u], [-0.3 * u, -0.1 * u], [-0.85 * u, -0.9 * u]], "#d9a85e", 1.2); circ(ctx, -1.0 * u, -0.5 * u, 0.5 * u, P(o.h, 66, 72), 1.2);
  });
  def("pinwheel", null, function (ctx, o) {
    var u = o.r, i; line(ctx, 0, 0, 0, -2.1 * u, 2.6); line(ctx, 0, 0, 0, -2.1 * u, 1.2, "#e8d7a0");
    for (i = 0; i < 4; i++) { ctx.save(); ctx.translate(0, -2.3 * u); ctx.rotate(i * PI / 2 + 0.3); poly(ctx, [[0, 0], [0.8 * u, -0.1 * u], [0.7 * u, -0.8 * u]], P(o.h + i * 80, 76, 62), 1.2); ctx.restore(); }
    circ(ctx, 0, -2.3 * u, 0.12 * u, "#fff", 1);
  });
  def("tip", null, function (ctx, o) {
    var u = o.r, v = o.v % 3, i;
    if (v === 0) { ell(ctx, 0, -0.3 * u, 0.9 * u, 0.3 * u, "#2c2a2a", 1.4); poly(ctx, [[-0.6 * u, -0.6 * u], [0.6 * u, -0.6 * u], [0.65 * u, -2.0 * u], [-0.65 * u, -2.0 * u]], "#2c2a2a", 1.4); ell(ctx, 0, -2.0 * u, 0.65 * u, 0.2 * u, "#3a3838", 1.2); rect(ctx, -0.65 * u, -1.0 * u, 1.3 * u, 0.2 * u, P(o.h, 70, 50), 1, 1); }
    else if (v === 1) { rect(ctx, -1.4 * u, -0.5 * u, 2.8 * u, 0.5 * u, "#7a5436", 2, 1.5); rect(ctx, -1.3 * u, -0.45 * u, 2.6 * u, 0.4 * u, "#c0392b", 1, 1); for (i = 0; i < 5; i++) circ(ctx, (-0.8 + i * 0.4) * u, -0.3 * u, 0.1 * u, "#f4d03a", 0.8); }
    else { poly(ctx, [[-0.7 * u, 0], [-0.8 * u, -1.0 * u], [0.8 * u, -1.0 * u], [0.7 * u, 0]], P(o.h, 52, 60), 1.5); ell(ctx, 0, -1.0 * u, 0.8 * u, 0.18 * u, "#4a3a2a", 1.2); for (i = 0; i < 4; i++) circ(ctx, (-0.4 + i * 0.27) * u, -1.05 * u, 0.1 * u, "#f4d03a", 0.8); }
  });
  def("juggle", null, function (ctx, o) {
    var u = o.r, i; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.ellipse(0, -1.4 * u, 1.6 * u, 1.0 * u, 0, 0, 6.2832); ctx.strokeStyle = "rgba(43,33,24,.3)"; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
    for (i = 0; i < 4; i++) { var a = i / 4 * 6.2832 + 0.5; circ(ctx, Math.cos(a) * 1.6 * u, -1.4 * u + Math.sin(a) * 1.0 * u, 0.42 * u, P(o.h + i * 90, 78, 60), 1.4); }
  });
  def("table", null, function (ctx, o) {
    var u = o.r, v = o.v % 3; shadow(ctx, 1.4 * u, 0.2 * u);
    line(ctx, 0, 0, 0, -1.0 * u, 3.4); line(ctx, 0, 0, 0, -1.0 * u, 1.6, "#59646b"); ell(ctx, 0, 0, 0.55 * u, 0.12 * u, "#59646b", 1.2);
    line(ctx, 0, -1.0 * u, 0, -3.0 * u, 2.4);
    ell(ctx, 0, -1.0 * u, 1.0 * u, 0.22 * u, P(o.h2 || 40, 30, 88), 1.5);
    // 파라솔
    var n = 6, r = 1.8 * u;
    ctx.beginPath(); ctx.moveTo(-r, -2.6 * u); ctx.quadraticCurveTo(0, -3.8 * u, r, -2.6 * u); ctx.closePath(); ctx.fillStyle = CREAM; ctx.fill();
    for (var i = 0; i < n; i += 2) { var x0 = -r + 2 * r * i / n, x1 = -r + 2 * r * (i + 1) / n; ctx.beginPath(); ctx.moveTo(0, -3.35 * u); ctx.lineTo(x0, -2.6 * u); ctx.lineTo(x1, -2.6 * u); ctx.closePath(); ctx.fillStyle = P(o.h, 68, 58); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(-r, -2.6 * u); ctx.quadraticCurveTo(0, -3.8 * u, r, -2.6 * u); ctx.quadraticCurveTo(0, -2.9 * u, -r, -2.6 * u); ink(ctx, 1.6);
    // 컵/병
    rect(ctx, -0.6 * u, -1.5 * u, 0.28 * u, 0.5 * u, P(o.h + 150, 70, 64), 2, 1.2); if (v > 0) { rect(ctx, 0.2 * u, -1.4 * u, 0.25 * u, 0.4 * u, "#fff", 2, 1.2); line(ctx, 0.35 * u, -1.4 * u, 0.55 * u, -1.65 * u, 1.2); }
    if (v === 2) { circ(ctx, 0.62 * u, -1.15 * u, 0.2 * u, P(40, 60, 72), 1.2); }
  });
  def("coinride", null, function (ctx, o) {
    var u = o.r, v = o.v % 3, c = P(o.h, 70, 62); shadow(ctx, 1.0 * u, 0.16 * u);
    rect(ctx, -0.7 * u, -0.5 * u, 1.4 * u, 0.5 * u, P(o.h + 160, 50, 56), 2, 1.5);
    line(ctx, 0.5 * u, -0.5 * u, 0.5 * u, -2.0 * u, 3.5); line(ctx, 0.5 * u, -0.5 * u, 0.5 * u, -2.0 * u, 1.6, "#9aa6ac");
    if (v === 0) { ell(ctx, -0.05 * u, -1.05 * u, 0.75 * u, 0.42 * u, c, 1.4); circ(ctx, 0.65 * u, -1.6 * u, 0.34 * u, c, 1.4); poly(ctx, [[0.8 * u, -1.9 * u], [0.9 * u, -2.2 * u], [0.62 * u, -1.95 * u]], P(o.h + 200, 60, 80), 1.1); circ(ctx, 0.74 * u, -1.65 * u, 1.2, INK, 0.5); }
    else if (v === 1) { rect(ctx, -0.85 * u, -1.5 * u, 1.7 * u, 0.9 * u, c, 6, 1.5); rect(ctx, -0.3 * u, -2.0 * u, 0.9 * u, 0.6 * u, "#d8f0f8", 5, 1.4); circ(ctx, -0.55 * u, -0.6 * u, 0.2 * u, "#59646b", 1.3); circ(ctx, 0.55 * u, -0.6 * u, 0.2 * u, "#59646b", 1.3); }
    else { poly(ctx, [[-0.5 * u, -0.5 * u], [-0.3 * u, -2.4 * u], [0.3 * u, -2.4 * u], [0.5 * u, -0.5 * u]], c, 1.5); poly(ctx, [[-0.3 * u, -2.4 * u], [0, -3.0 * u], [0.3 * u, -2.4 * u]], P(o.h + 180, 70, 60), 1.4); circ(ctx, 0, -1.7 * u, 0.2 * u, "#d8f0f8", 1.3); }
    rect(ctx, 0.55 * u, -0.9 * u, 0.5 * u, 0.5 * u, "#2f3a40", 2, 1.2); circ(ctx, 0.8 * u, -0.65 * u, 0.1 * u, "#f4d03a", 1);
  });
  def("hatbox", null, function (ctx, o) { // 마술사 모자+토끼 귀(바닥 소품)
    var u = o.r; shadow(ctx, 0.9 * u, 0.16 * u);
    rect(ctx, -0.55 * u, -1.0 * u, 1.1 * u, 1.0 * u, "#2c2a2a", 2, 1.5); rect(ctx, -0.55 * u, -0.4 * u, 1.1 * u, 0.2 * u, P(o.h, 66, 50), 1, 1);
    ell(ctx, 0, -1.0 * u, 0.75 * u, 0.18 * u, "#3a3838", 1.4);
    if (o.v % 2) { ell(ctx, -0.2 * u, -1.55 * u, 0.12 * u, 0.4 * u, "#f3ece0", 1.2, -0.2); ell(ctx, 0.2 * u, -1.55 * u, 0.12 * u, 0.4 * u, "#f3ece0", 1.2, 0.2); }
  });
  def("kite", null, function (ctx, o) { // 하늘 연
    var u = o.r; ctx.save(); ctx.rotate(0.3);
    poly(ctx, [[0, -1.2 * u], [0.8 * u, 0], [0, 1.4 * u], [-0.8 * u, 0]], P(o.h, 76, 62), 1.5);
    line(ctx, 0, -1.2 * u, 0, 1.4 * u, 1, INK); line(ctx, -0.8 * u, 0, 0.8 * u, 0, 1, INK); ctx.restore();
    ctx.beginPath(); ctx.moveTo(0, 1.4 * u); ctx.bezierCurveTo(10, 2.5 * u, -14, 3.5 * u, 6, 5 * u); ctx.lineWidth = 1; ctx.strokeStyle = INK; ctx.stroke();
    for (var i = 0; i < 3; i++) poly(ctx, [[-2 + i * 2, (2.4 + i * 0.9) * u], [3 + i * 2, (2.2 + i * 0.9) * u], [1 + i * 2, (2.8 + i * 0.9) * u]], P(o.h + 120, 76, 64), 0.8);
  });
})();
