/* 큰 장면 harbor: 어촌 항구·선착장 (960x640). 배경(하늘·바다·등대·부두) + 소품 타입 harbor_* */
(function () {
  var A = window.ART, INK = A.INK, hs = A.hs, T = A.types, I = A.info, LW = 1.6;
  function fi(c, col, lw) { A.fillInk(c, col, lw || LW); }
  function rect(c, x, y, w, h, col, rad, lw) { A.rrect(c, x, y, w, h, rad == null ? 1.5 : rad); fi(c, col, lw); }
  function ell(c, x, y, rx, ry, col, rot, lw) { A.ellipse(c, x, y, rx, ry, rot || 0); fi(c, col, lw); }
  function poly(c, pts, col, lw) { A.poly(c, pts); fi(c, col, lw); }
  function ln(c, x0, y0, x1, y1, w, col) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineWidth = w || LW; c.strokeStyle = col || INK; c.lineCap = "round"; c.stroke(); }
  function pl(c, pts, w, col) { c.beginPath(); pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.lineWidth = w || LW; c.strokeStyle = col || INK; c.lineCap = "round"; c.lineJoin = "round"; c.stroke(); }
  function tube(c, fn, w, col) { c.beginPath(); fn(); c.lineWidth = w + LW * 1.4; c.strokeStyle = INK; c.lineCap = "round"; c.lineJoin = "round"; c.stroke(); c.lineWidth = w; c.strokeStyle = col; c.stroke(); }
  function shadow(c, x, y, rx, ry, a) { c.save(); c.globalAlpha = a == null ? 0.2 : a; c.fillStyle = "#4a4338"; A.ellipse(c, x, y, rx, ry); c.fill(); c.restore(); }
  function txt(c, s, x, y, size, fill) { c.save(); c.font = "bold " + size + "px 'DejaVu Sans',Arial,Helvetica,sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = fill || INK; c.fillText(s, x, y); c.restore(); }
  function R(s) { return A.rnd(s); }
  // 생선 (머리 오른쪽, 길이 L)
  function fish(c, x, y, L, col, rot, belly) {
    c.save(); c.translate(x, y); c.rotate(rot || 0); var hh = L * 0.2;
    c.beginPath(); c.moveTo(L * 0.5, 0); c.bezierCurveTo(L * 0.3, -hh * 1.4, -L * 0.2, -hh * 1.1, -L * 0.36, -hh * 0.2); c.lineTo(-L * 0.56, -hh * 0.95); c.lineTo(-L * 0.52, 0); c.lineTo(-L * 0.56, hh * 0.95); c.lineTo(-L * 0.36, hh * 0.2); c.bezierCurveTo(-L * 0.2, hh * 1.1, L * 0.3, hh * 1.4, L * 0.5, 0); c.closePath(); fi(c, col, Math.max(1, LW * 0.8));
    c.save(); c.clip(); c.fillStyle = belly || "rgba(255,255,255,.55)"; c.fillRect(-L * 0.6, hh * 0.15, L * 1.2, hh * 2); c.restore();
    c.beginPath(); c.moveTo(L * 0.5, 0); c.bezierCurveTo(L * 0.3, -hh * 1.4, -L * 0.2, -hh * 1.1, -L * 0.36, -hh * 0.2); c.moveTo(L * 0.5, 0); c.bezierCurveTo(L * 0.3, hh * 1.4, -L * 0.2, hh * 1.1, -L * 0.36, hh * 0.2); c.lineWidth = Math.max(1, LW * 0.8); c.strokeStyle = INK; c.stroke();
    c.beginPath(); c.arc(L * 0.3, -hh * 0.2, Math.max(1, L * 0.045), 0, 6.3); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 0.8; c.stroke(); c.beginPath(); c.arc(L * 0.31, -hh * 0.2, Math.max(0.6, L * 0.02), 0, 6.3); c.fillStyle = INK; c.fill();
    c.beginPath(); c.arc(L * 0.16, 0, hh * 0.9, -1.1, 1.1); c.lineWidth = 0.9; c.strokeStyle = INK; c.stroke();
    for (var i = 0; i < 3; i++) ln(c, -L * 0.05 - i * L * 0.1, -hh * 0.9, -L * 0.1 - i * L * 0.1, -hh * 0.3, 0.9, "rgba(40,30,30,.45)");
    c.restore();
  }
  var FISHC = [hs(205, 28, 70), hs(180, 34, 62), hs(14, 55, 70), hs(40, 30, 72), hs(215, 30, 60), hs(350, 40, 72)];
  function fcol(i) { return FISHC[((i % FISHC.length) + FISHC.length) % FISHC.length]; }
  function cloud(c, x, y, s) {
    c.beginPath(); c.moveTo(x - 60 * s, y); c.quadraticCurveTo(x - 66 * s, y - 16 * s, x - 42 * s, y - 16 * s); c.quadraticCurveTo(x - 38 * s, y - 36 * s, x - 14 * s, y - 28 * s); c.quadraticCurveTo(x + 4 * s, y - 46 * s, x + 26 * s, y - 28 * s); c.quadraticCurveTo(x + 52 * s, y - 34 * s, x + 54 * s, y - 12 * s); c.quadraticCurveTo(x + 70 * s, y - 8 * s, x + 56 * s, y); c.closePath(); fi(c, "#f7f1ee", 1.2);
    c.beginPath(); c.moveTo(x - 50 * s, y - 6 * s); c.quadraticCurveTo(x - 10 * s, y - 2 * s, x + 44 * s, y - 6 * s); c.lineWidth = 6 * s; c.strokeStyle = "rgba(210,190,210,.45)"; c.lineCap = "round"; c.stroke();
  }

  // ================= 배경 =================
  A.tpl.harbor = {
    bg: function (c, rc, b) {
      var r = R(b.seed || 7), E = b.E || 345, H0 = b.H0 || 186, jx = b.jx || 390, JE = b.JE || 236;
      c.save(); if (b.mir) { c.translate(960, 0); c.scale(-1, 1); }
      // 하늘 (평면 띠)
      c.fillStyle = hs(b.sky, 48, 85); c.fillRect(0, 0, 960, H0 + 2);
      c.fillStyle = hs(b.sky, 45, 90); c.fillRect(0, H0 - 70, 960, 72);
      c.fillStyle = hs(b.sky - 8, 42, 93); c.fillRect(0, H0 - 28, 960, 30);
      cloud(c, b.c1x, 52, 0.95); cloud(c, b.c2x, 108, 0.7); cloud(c, b.c3x, 38, 0.6);
      // 먼 산
      var mx = b.mtx;
      c.beginPath(); c.moveTo(mx - 20, H0); c.lineTo(mx + 30, H0 - 40); c.lineTo(mx + 70, H0 - 30); c.lineTo(mx + 120, H0 - 74); c.lineTo(mx + 190, H0 - 36); c.lineTo(mx + 240, H0 - 50); c.lineTo(mx + 300, H0); c.closePath(); fi(c, hs(190, 14, 76), 1.2);
      c.beginPath(); c.moveTo(mx + 120, H0 - 74); c.lineTo(mx + 150, H0 - 46); c.lineTo(mx + 134, H0 - 30); c.lineTo(mx + 110, H0 - 44); c.closePath(); c.fillStyle = "rgba(120,140,150,.25)"; c.fill();
      c.beginPath(); c.moveTo(mx + 150, H0); c.lineTo(mx + 210, H0 - 26); c.lineTo(mx + 280, H0 - 16); c.lineTo(mx + 360, H0); c.closePath(); fi(c, hs(170, 16, 70), 1.2);
      // 먼 마을
      var tx = b.townx;
      for (var i = 0; i < 7; i++) { var hx = tx + i * 22 + r() * 6, hw = 14 + r() * 8, hh = 10 + r() * 10; rect(c, hx, H0 - hh, hw, hh, hs([30, 10, 200, 340, 50][i % 5], 30, 82), 1, 1.1); poly(c, [[hx - 2, H0 - hh], [hx + hw / 2, H0 - hh - 7], [hx + hw + 2, H0 - hh]], hs([10, 20, 5, 200][i % 4], 38, 62), 1.1); }
      // 등대 섬
      var lx = b.lhx, lt = hs(b.lhc, 55, 60);
      c.beginPath(); c.moveTo(lx - 74, H0 + 4); c.quadraticCurveTo(lx - 40, H0 - 22, lx - 6, H0 - 18); c.quadraticCurveTo(lx + 36, H0 - 24, lx + 76, H0 + 4); c.closePath(); fi(c, hs(30, 14, 62), 1.4);
      c.beginPath(); c.moveTo(lx - 62, H0 - 2); c.quadraticCurveTo(lx - 30, H0 - 24, lx - 4, H0 - 20); c.quadraticCurveTo(lx + 30, H0 - 26, lx + 62, H0 - 2); c.quadraticCurveTo(lx, H0 - 10, lx - 62, H0 - 2); c.fillStyle = hs(100, 28, 62); c.fill();
      for (i = 0; i < 6; i++) { A.ellipse(c, lx - 52 + i * 20 + r() * 6, H0 - 6 + r() * 4, 9, 3.5); fi(c, hs(30, 8, 72 - r() * 8), 1); }
      var th = 112;
      c.beginPath(); c.moveTo(lx - 15, H0 - 18); c.lineTo(lx - 10, H0 - 18 - th); c.lineTo(lx + 10, H0 - 18 - th); c.lineTo(lx + 15, H0 - 18); c.closePath(); fi(c, "#f3ece4", 1.5);
      c.save(); c.clip();
      for (i = 0; i < 4; i++) { c.fillStyle = lt; c.fillRect(lx - 20, H0 - 18 - 14 - i * 28 - 14, 40, 14); }
      c.fillStyle = "rgba(70,60,80,.16)"; c.fillRect(lx + 2, H0 - 140, 16, 130); c.restore();
      c.beginPath(); c.moveTo(lx - 15, H0 - 18); c.lineTo(lx - 10, H0 - 18 - th); c.lineTo(lx + 10, H0 - 18 - th); c.lineTo(lx + 15, H0 - 18); c.closePath(); c.lineWidth = 1.5; c.strokeStyle = INK; c.stroke();
      rect(c, lx - 15, H0 - 18 - th - 5, 30, 6, hs(220, 12, 40), 1, 1.3);
      rect(c, lx - 9, H0 - 18 - th - 24, 18, 19, hs(52, 80, 80), 2, 1.4); ln(c, lx - 3, H0 - 18 - th - 24, lx - 3, H0 - 18 - th - 5, 0.9); ln(c, lx + 3, H0 - 18 - th - 24, lx + 3, H0 - 18 - th - 5, 0.9);
      poly(c, [[lx - 13, H0 - 18 - th - 24], [lx, H0 - 18 - th - 40], [lx + 13, H0 - 18 - th - 24]], lt, 1.4); c.beginPath(); c.arc(lx, H0 - 18 - th - 42, 2.2, 0, 6.3); fi(c, "#e6dcc8", 1);
      rect(c, lx - 4, H0 - 18 - 24, 8, 14, hs(30, 30, 40), 1.5, 1.2);
      rect(c, lx + 26, H0 - 28, 26, 16, hs(36, 28, 84), 1, 1.3); poly(c, [[lx + 23, H0 - 28], [lx + 39, H0 - 40], [lx + 55, H0 - 28]], hs(8, 45, 58), 1.3); rect(c, lx + 36, H0 - 22, 6, 10, hs(30, 30, 40), 1, 1);
      // 바다
      c.fillStyle = hs(b.sea, 34, 66); c.fillRect(0, H0, 960, E - H0 + 2);
      c.fillStyle = hs(b.sea, 32, 73); c.fillRect(0, H0, 960, 34);
      c.fillStyle = hs(b.sea, 36, 61); c.fillRect(0, E - 52, 960, 54);
      ln(c, 0, H0, 960, H0, 1.4);
      for (i = 0; i < 130; i++) {
        var wy = H0 + 8 + r() * (E - H0 - 12), wx = r() * 960, ws = 6 + (wy - H0) / (E - H0) * 22 + r() * 8;
        c.beginPath(); c.moveTo(wx, wy); c.quadraticCurveTo(wx + ws * 0.25, wy - ws * 0.12, wx + ws * 0.5, wy); c.quadraticCurveTo(wx + ws * 0.75, wy + ws * 0.12, wx + ws, wy);
        c.lineWidth = r() < 0.5 ? 1.2 : 2; c.strokeStyle = r() < 0.55 ? "rgba(255,255,255,.55)" : "rgba(40,80,110,.22)"; c.lineCap = "round"; c.stroke();
      }
      // 부두(잔교): 바다 쪽으로 뻗은 나무 다리
      var wd = b.wood, jw0 = 58, jw1 = 36;
      c.beginPath(); c.moveTo(jx - jw0 - 8, E + 14); c.lineTo(jx - jw1 - 4, JE + 6); c.lineTo(jx + jw1 + 4, JE + 6); c.lineTo(jx + jw0 + 8, E + 14); c.closePath(); c.fillStyle = "rgba(30,60,80,.3)"; c.fill();
      c.beginPath(); c.moveTo(jx - jw0, E + 12); c.lineTo(jx - jw1, JE); c.lineTo(jx + jw1, JE); c.lineTo(jx + jw0, E + 12); c.closePath(); fi(c, hs(wd, 36, 60), 1.6);
      c.save(); c.clip();
      for (i = 0; i < 22; i++) {
        var ty = JE + 2 + i * ((E + 12 - JE) / 21), wscale = (ty - JE) / (E - JE), hw2 = jw1 + (jw0 - jw1) * wscale;
        c.fillStyle = hs(wd + (i % 2 ? 4 : -3), 34, 58 + ((i * 7) % 5) * 2); c.fillRect(jx - hw2, ty, hw2 * 2, (E + 12 - JE) / 21 - 1);
        ln(c, jx - hw2, ty, jx + hw2, ty, 1.1, "rgba(50,30,15,.7)");
        for (var k = 0; k < 2; k++) { var px = jx - hw2 * 0.7 + r() * hw2 * 1.4; ln(c, px, ty, px, ty + 8, 0.8, "rgba(50,30,15,.35)"); }
      }
      c.restore();
      c.beginPath(); c.moveTo(jx - jw0, E + 12); c.lineTo(jx - jw1, JE); c.lineTo(jx + jw1, JE); c.lineTo(jx + jw0, E + 12); c.closePath(); c.lineWidth = 1.7; c.strokeStyle = INK; c.stroke();
      // 부두 가장자리 보
      pl(c, [[jx - jw0 + 3, E + 8], [jx - jw1 + 2, JE + 2]], 3, hs(wd, 30, 40)); pl(c, [[jx + jw0 - 3, E + 8], [jx + jw1 - 2, JE + 2]], 3, hs(wd, 30, 40));
      // 안벽 + 바닥
      c.fillStyle = hs(wd - 4, 28, 50); c.fillRect(0, E, 960, 16); ln(c, 0, E, 960, E, 2);
      c.fillStyle = hs(34, 12, 70); c.fillRect(0, E + 16, 960, 8); ln(c, 0, E + 16, 960, E + 16, 1.4);
      for (i = 0; i < 40; i++) ln(c, i * 25 + (i % 3) * 3, E + 16, i * 25 + (i % 3) * 3, E + 24, 0.9, "rgba(40,30,20,.45)");
      var PB = b.PB || 470;
      c.fillStyle = hs(wd, 34, 66); c.fillRect(0, E + 24, 960, PB - E - 24);
      var py = E + 24, pi = 0;
      while (py < PB) {
        var ph = 9 + (py - E) * 0.06; c.fillStyle = hs(wd + ((pi * 5) % 9) - 4, 32, 62 + ((pi * 3) % 7)); c.fillRect(0, py, 960, ph);
        ln(c, 0, py, 960, py, 1.1, "rgba(60,36,18,.55)");
        for (var q = (pi % 3) * 40; q < 960; q += 110 + ((pi * 37) % 50)) ln(c, q, py, q, py + ph, 0.9, "rgba(60,36,18,.4)");
        if (r() < 0.5) { var kx = r() * 960; A.ellipse(c, kx, py + ph / 2, 3.5, 1.6); c.strokeStyle = "rgba(60,36,18,.35)"; c.lineWidth = 0.9; c.stroke(); }
        py += ph; pi++;
      }
      // 나무→돌바닥 경계
      c.beginPath(); c.moveTo(0, PB); for (i = 0; i <= 960; i += 24) c.lineTo(i, PB + (i % 48 ? 3 : -2) + r() * 2); c.lineTo(960, 640); c.lineTo(0, 640); c.closePath(); c.fillStyle = hs(38, 24, 78); c.fill();
      ln(c, 0, PB, 960, PB, 2.2, hs(wd, 30, 40));
      var sy = PB + 8, row = 0;
      while (sy < 650) {
        var sh = 15 + (sy - PB) * 0.08, sx = -((row % 2) * 24) - r() * 10;
        while (sx < 970) {
          var sw = 38 + r() * 26; A.rrect(c, sx + 1.5, sy + 1, sw - 3, sh - 2, 5); c.fillStyle = hs(38 + r() * 14, 20, 76 + r() * 6); c.fill(); c.lineWidth = 1; c.strokeStyle = "rgba(90,76,60,.38)"; c.stroke(); sx += sw;
        }
        sy += sh; row++;
      }
      // 바닥 얼룩(물웅덩이)
      for (i = 0; i < 3; i++) { var qx = b.pud[i], qy = 520 + i * 40; c.beginPath(); c.ellipse(qx, qy, 36, 7, 0, 0, 6.3); c.fillStyle = "rgba(120,170,190,.35)"; c.fill(); }
      c.restore();
    }
  };

  // ================= 바다 =================
  function ripples(c, u, w) {
    c.save(); c.lineCap = "round";
    c.beginPath(); c.moveTo(-w, -0.02 * u);
    for (var x = -w; x < w; x += u * 0.45) c.quadraticCurveTo(x + u * 0.11, -0.12 * u, x + u * 0.225, -0.02 * u), c.quadraticCurveTo(x + u * 0.34, 0.08 * u, x + u * 0.45, -0.02 * u);
    c.lineWidth = Math.max(1.4, u * 0.07); c.strokeStyle = "rgba(235,248,252,.9)"; c.stroke();
    c.lineWidth = 1; c.strokeStyle = "rgba(30,70,100,.35)"; c.stroke(); c.restore();
  }
  T.harbor_gull = function (c, o) {
    var u = o.r, v = o.v | 0;
    if (v === 3) { // 서 있는 갈매기
      ln(c, -0.1 * u, -0.4 * u, -0.12 * u, 0, LW, "#d9893a"); ln(c, 0.15 * u, -0.4 * u, 0.15 * u, 0, LW, "#d9893a");
      poly(c, [[-0.8 * u, -0.9 * u], [-1.35 * u, -0.7 * u], [-0.6 * u, -0.55 * u]], hs(215, 8, 50), LW * 0.8);
      ell(c, 0, -0.75 * u, 0.85 * u, 0.5 * u, "#fbfaf6");
      c.beginPath(); c.moveTo(-0.45 * u, -0.8 * u); c.quadraticCurveTo(0.1 * u, -0.5 * u, 0.55 * u, -0.9 * u); c.quadraticCurveTo(0.1 * u, -1.1 * u, -0.45 * u, -0.8 * u); fi(c, hs(215, 12, 72), LW * 0.8);
      A.ellipse(c, 0.7 * u, -1.35 * u, 0.3 * u, 0.28 * u); fi(c, "#fbfaf6");
      poly(c, [[0.95 * u, -1.42 * u], [1.45 * u, -1.3 * u], [0.95 * u, -1.22 * u]], "#e8b23a", LW * 0.8);
      c.beginPath(); c.arc(0.78 * u, -1.4 * u, 0.06 * u + 0.4, 0, 6.3); c.fillStyle = INK; c.fill();
      return;
    }
    var tilt = v === 1 ? 0.5 : 1;
    function wing(s) {
      c.beginPath(); c.moveTo(0, -0.5 * u);
      c.bezierCurveTo(s * 0.6 * u, -1.0 * u * tilt - 0.3 * u, s * 1.4 * u, -1.6 * u * tilt - 0.2 * u, s * 2.3 * u, -1.35 * u * tilt - 0.35 * u);
      c.bezierCurveTo(s * 1.7 * u, -1.1 * u * tilt - 0.3 * u, s * 1.1 * u, -0.7 * u, 0.1 * u * s, -0.2 * u); c.closePath(); fi(c, "#fbfaf6");
      c.save(); c.clip(); c.fillStyle = hs(220, 10, 40); c.beginPath(); c.moveTo(s * 1.7 * u, -3 * u); c.lineTo(s * 3 * u, -3 * u); c.lineTo(s * 3 * u, 1 * u); c.lineTo(s * 1.9 * u, 0); c.closePath(); c.fill(); c.fillStyle = "rgba(120,140,170,.3)"; c.fillRect(s * 0.1 * u, -1.6 * u, s * 1.5 * u, 0.6 * u); c.restore();
    }
    poly(c, [[-0.8 * u, -0.45 * u], [-1.5 * u, -0.3 * u], [-0.8 * u, -0.2 * u]], "#eee9df", LW * 0.8);
    wing(-1); ell(c, 0, -0.4 * u, 0.95 * u, 0.3 * u, "#fbfaf6"); wing(1);
    A.ellipse(c, 0.95 * u, -0.5 * u, 0.28 * u, 0.25 * u); fi(c, "#fbfaf6");
    poly(c, [[1.2 * u, -0.55 * u], [1.7 * u, -0.45 * u], [1.2 * u, -0.38 * u]], "#e8b23a", LW * 0.8);
    c.beginPath(); c.arc(1.0 * u, -0.55 * u, 0.06 * u + 0.4, 0, 6.3); c.fillStyle = INK; c.fill();
    if (v === 2) fish(c, 1.55 * u, -0.32 * u, 0.85 * u, hs(205, 28, 72), 0.4);
  };
  I.harbor_gull = {};
  T.harbor_buoy = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 60, 58);
    ripples(c, u, 1.6 * u);
    if (v === 0) { ell(c, 0, -0.55 * u, 0.65 * u, 0.7 * u, "#f3ece0"); c.save(); A.ellipse(c, 0, -0.55 * u, 0.65 * u, 0.7 * u); c.clip(); c.fillStyle = col; c.fillRect(-u, -0.95 * u, 2 * u, 0.32 * u); c.fillRect(-u, -0.3 * u, 2 * u, 0.32 * u); c.restore(); A.ellipse(c, 0, -0.55 * u, 0.65 * u, 0.7 * u); c.lineWidth = LW; c.strokeStyle = INK; c.stroke(); ln(c, 0, -1.25 * u, 0, -1.7 * u, LW); c.beginPath(); c.arc(0, -1.78 * u, 0.1 * u, 0, 6.3); fi(c, "#e8c85a", 1.2); }
    else if (v === 1) { poly(c, [[-0.55 * u, 0], [-0.4 * u, -1.0 * u], [0.4 * u, -1.0 * u], [0.55 * u, 0]], col); rect(c, -0.3 * u, -1.35 * u, 0.6 * u, 0.35 * u, "#f2e9c8", 2); ln(c, -0.15 * u, -1.35 * u, -0.15 * u, -1.0 * u, 1); ln(c, 0.15 * u, -1.35 * u, 0.15 * u, -1.0 * u, 1); ln(c, 0, -1.35 * u, 0, -1.7 * u); }
    else if (v === 2) { ell(c, 0, -0.35 * u, 0.7 * u, 0.4 * u, col); ln(c, 0, -0.7 * u, 0, -2.0 * u, LW * 1.2, hs(30, 30, 40)); poly(c, [[0, -2.0 * u], [0.8 * u, -1.75 * u], [0, -1.5 * u]], hs(o.h + 150, 60, 62), LW); }
    else { ell(c, -0.5 * u, -0.4 * u, 0.42 * u, 0.4 * u, col); ell(c, 0.55 * u, -0.35 * u, 0.36 * u, 0.34 * u, hs(o.h + 150, 55, 60)); c.beginPath(); c.moveTo(-0.1 * u, -0.45 * u); c.quadraticCurveTo(0.05 * u, -0.1 * u, 0.2 * u, -0.4 * u); c.lineWidth = LW; c.strokeStyle = INK; c.stroke(); }
  };
  I.harbor_buoy = {};

  T.harbor_boat = function (c, o) {
    var u = o.r, v = o.v | 0, hc = hs(o.h, 42, 52), c2 = hs(o.h2, 40, 64), wh = hs(44, 22, 93), glass = hs(200, 40, 82), i;
    shadow(c, 0.2 * u, 0.08 * u, 2.4 * u, 0.12 * u, 0.2);
    if (v === 1) {
      // 선미 크레인과 그물 뭉치
      pl(c, [[-1.6 * u, -0.7 * u], [-1.6 * u, -2.1 * u], [-0.5 * u, -1.9 * u]], LW * 1.5); ln(c, -0.5 * u, -1.9 * u, -0.5 * u, -1.1 * u, LW * 0.7); ell(c, -0.5 * u, -1.0 * u, 0.28 * u, 0.2 * u, hs(130, 30, 58));
    }
    if (v === 0 || v === 3) { ln(c, 1.05 * u, -0.85 * u, 1.05 * u, -2.7 * u, LW * 1.4); ln(c, 1.05 * u, -1.2 * u, 2.15 * u, -1.0 * u, LW); ln(c, 1.05 * u, -2.7 * u, 2.4 * u, -0.9 * u, 0.8); poly(c, [[1.05 * u, -2.7 * u], [1.7 * u, -2.5 * u], [1.05 * u, -2.3 * u]], c2, LW); }
    // 선체
    c.beginPath(); c.moveTo(-2.15 * u, -0.64 * u); c.lineTo(2.55 * u, -0.92 * u); c.quadraticCurveTo(2.2 * u, -0.28 * u, 1.55 * u, 0.02 * u); c.lineTo(-1.75 * u, 0.02 * u); c.quadraticCurveTo(-2.05 * u, -0.3 * u, -2.15 * u, -0.64 * u); c.closePath(); fi(c, hc, LW * 1.15);
    c.save(); c.clip(); c.fillStyle = wh; c.beginPath(); c.moveTo(-2.3 * u, -0.7 * u); c.lineTo(2.7 * u, -0.98 * u); c.lineTo(2.7 * u, -0.82 * u); c.lineTo(-2.3 * u, -0.54 * u); c.closePath(); c.fill(); c.fillStyle = hs(o.h, 30, 28); c.fillRect(-3 * u, -0.17 * u, 6 * u, 0.2 * u); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(-3 * u, -0.5 * u, 6 * u, 0.12 * u); c.restore();
    for (i = 0; i < 3; i++) { A.ellipse(c, -1.2 * u + i * 1.2 * u, -0.38 * u, 0.1 * u, 0.1 * u); fi(c, glass, LW * 0.7); }
    if (v === 0) {
      rect(c, -1.45 * u, -1.6 * u, 1.2 * u, 0.9 * u, wh, 2); rect(c, -1.6 * u, -1.74 * u, 1.5 * u, 0.16 * u, c2, 2);
      rect(c, -1.32 * u, -1.45 * u, 0.4 * u, 0.32 * u, glass, 2, LW * 0.8); rect(c, -0.78 * u, -1.45 * u, 0.4 * u, 0.32 * u, glass, 2, LW * 0.8); rect(c, -1.05 * u, -1.0 * u, 0.3 * u, 0.3 * u, hs(30, 35, 55), 1, LW * 0.8);
      rect(c, -1.2 * u, -2.15 * u, 0.22 * u, 0.42 * u, c2, 1); rect(c, -1.22 * u, -2.2 * u, 0.26 * u, 0.1 * u, hs(220, 10, 32), 1);
      for (i = 0; i < 4; i++) { A.ellipse(c, 0.1 * u + i * 0.5 * u, -0.9 * u, 0.12 * u, 0.12 * u); fi(c, hs(22, 85, 60), LW * 0.7); }
      ell(c, 1.5 * u, -0.95 * u, 0.55 * u, 0.22 * u, hs(130, 22, 60));
    } else if (v === 1) {
      rect(c, 0.55 * u, -1.65 * u, 1.35 * u, 0.95 * u, wh, 2); rect(c, 0.45 * u, -1.8 * u, 1.55 * u, 0.16 * u, c2, 2);
      rect(c, 0.7 * u, -1.5 * u, 0.4 * u, 0.34 * u, glass, 2, LW * 0.8); rect(c, 1.3 * u, -1.5 * u, 0.4 * u, 0.34 * u, glass, 2, LW * 0.8); ln(c, 1.25 * u, -1.8 * u, 1.25 * u, -2.4 * u, LW); poly(c, [[1.25 * u, -2.4 * u], [1.75 * u, -2.3 * u], [1.25 * u, -2.2 * u]], c2, LW * 0.8);
      for (i = 0; i < 3; i++) rect(c, -1.0 * u + i * 0.5 * u, -1.0 * u, 0.44 * u, 0.3 * u, hs(o.h2, 40, 62), 1, LW * 0.8);
    } else if (v === 2) {
      for (i = 0; i < 2; i++) ln(c, -1.0 * u + i * 2.0 * u, -0.8 * u, -1.0 * u + i * 2.0 * u, -1.85 * u, LW * 1.3);
      c.beginPath(); c.moveTo(-1.5 * u, -1.8 * u); c.lineTo(1.5 * u, -1.8 * u); c.lineTo(1.7 * u, -2.2 * u); c.lineTo(-1.7 * u, -2.2 * u); c.closePath(); fi(c, "#f3ece0");
      c.save(); c.clip(); for (i = 0; i < 7; i++) if (i % 2 === 0) { c.fillStyle = c2; c.fillRect(-1.7 * u + i * 0.5 * u, -2.3 * u, 0.5 * u, 0.6 * u); } c.restore();
      A.poly(c, [[-1.5 * u, -1.8 * u], [1.5 * u, -1.8 * u], [1.7 * u, -2.2 * u], [-1.7 * u, -2.2 * u]]); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
      rect(c, -0.7 * u, -1.2 * u, 0.7 * u, 0.42 * u, hs(200, 40, 56), 1); rect(c, 0.1 * u, -1.2 * u, 0.7 * u, 0.42 * u, hs(40, 50, 58), 1); ell(c, -1.55 * u, -0.8 * u, 0.2 * u, 0.3 * u, hs(220, 10, 36));
    } else {
      rect(c, -1.7 * u, -1.45 * u, 2.0 * u, 0.8 * u, wh, 2); rect(c, -1.35 * u, -2.0 * u, 1.3 * u, 0.58 * u, wh, 2); rect(c, -1.5 * u, -2.12 * u, 1.6 * u, 0.14 * u, c2, 2);
      for (i = 0; i < 4; i++) rect(c, -1.55 * u + i * 0.48 * u, -1.32 * u, 0.34 * u, 0.28 * u, glass, 1.5, LW * 0.7);
      for (i = 0; i < 3; i++) rect(c, -1.22 * u + i * 0.42 * u, -1.88 * u, 0.3 * u, 0.28 * u, glass, 1.5, LW * 0.7);
      ln(c, -0.7 * u, -2.12 * u, -0.7 * u, -2.55 * u, LW); ln(c, -1.1 * u, -2.55 * u, -0.3 * u, -2.55 * u, LW * 1.2); A.ellipse(c, 0.8 * u, -1.15 * u, 0.5 * u, 0.2 * u); fi(c, hs(22, 85, 58), LW);
    }
    // 난간
    pl(c, [[0.9 * u, -1.05 * u], [2.35 * u, -1.15 * u]], LW * 0.8);
    ripples(c, u, 2.9 * u);
  };
  I.harbor_boat = {};

  T.harbor_sail = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 52, 62), sail = "#f6efe2", i;
    shadow(c, 0, 0.08 * u, 1.9 * u, 0.1 * u, 0.2);
    if (v === 2) {
      pl(c, [[0, -0.5 * u], [0, -3.2 * u]], LW * 1.4);
      c.beginPath(); c.moveTo(0.1 * u, -3.1 * u); c.lineTo(1.5 * u, -0.7 * u); c.lineTo(0.1 * u, -0.7 * u); c.closePath(); fi(c, sail);
      c.save(); c.clip(); c.fillStyle = col; c.fillRect(0, -2.1 * u, 2 * u, 0.5 * u); c.restore();
      c.beginPath(); c.moveTo(0.1 * u, -3.1 * u); c.lineTo(1.5 * u, -0.7 * u); c.lineTo(0.1 * u, -0.7 * u); c.closePath(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
      c.beginPath(); c.moveTo(-1.5 * u, -0.5 * u); c.lineTo(1.6 * u, -0.6 * u); c.quadraticCurveTo(1.2 * u, 0, 0.6 * u, 0.02 * u); c.lineTo(-1.1 * u, 0.02 * u); c.quadraticCurveTo(-1.5 * u, -0.2 * u, -1.5 * u, -0.5 * u); fi(c, col);
    } else if (v === 3) {
      c.beginPath(); c.moveTo(-2.2 * u, -0.6 * u); c.lineTo(2.4 * u, -0.7 * u); c.quadraticCurveTo(2.0 * u, -0.05 * u, 1.4 * u, 0.02 * u); c.lineTo(-1.9 * u, 0.02 * u); c.quadraticCurveTo(-2.2 * u, -0.25 * u, -2.2 * u, -0.6 * u); c.closePath(); fi(c, "#f6f0e6");
      c.save(); c.clip(); c.fillStyle = col; c.fillRect(-3 * u, -0.28 * u, 6 * u, 0.12 * u); c.restore();
      rect(c, -1.5 * u, -1.35 * u, 2.2 * u, 0.75 * u, "#f6f0e6", 3); rect(c, -1.0 * u, -1.9 * u, 1.3 * u, 0.55 * u, "#f6f0e6", 3);
      rect(c, -1.4 * u, -1.2 * u, 1.9 * u, 0.28 * u, hs(210, 30, 40), 2, LW * 0.8); rect(c, -0.9 * u, -1.75 * u, 1.1 * u, 0.22 * u, hs(210, 30, 40), 2, LW * 0.8);
      ln(c, -0.3 * u, -1.9 * u, -0.3 * u, -2.7 * u, LW * 1.2); poly(c, [[-0.3 * u, -2.7 * u], [0.3 * u, -2.55 * u], [-0.3 * u, -2.4 * u]], col, LW * 0.8);
    } else {
      c.beginPath(); c.moveTo(-1.8 * u, -0.5 * u); c.lineTo(2.1 * u, -0.62 * u); c.quadraticCurveTo(1.7 * u, 0, 0.9 * u, 0.02 * u); c.lineTo(-1.4 * u, 0.02 * u); c.quadraticCurveTo(-1.8 * u, -0.2 * u, -1.8 * u, -0.5 * u); c.closePath(); fi(c, "#f6f0e6");
      c.save(); c.clip(); c.fillStyle = col; c.fillRect(-3 * u, -0.4 * u, 6 * u, 0.16 * u); c.restore();
      rect(c, -0.8 * u, -0.9 * u, 1.0 * u, 0.4 * u, "#f6f0e6", 3);
      pl(c, [[0, -0.5 * u], [0, -4.4 * u]], LW * 1.5);
      if (v === 0) {
        c.beginPath(); c.moveTo(-0.1 * u, -4.2 * u); c.lineTo(-0.1 * u, -0.8 * u); c.lineTo(-1.7 * u, -0.78 * u); c.closePath(); fi(c, sail);
        c.beginPath(); c.moveTo(0.14 * u, -4.1 * u); c.lineTo(0.14 * u, -0.78 * u); c.lineTo(2.0 * u, -0.7 * u); c.closePath(); fi(c, sail);
        pl(c, [[-0.1 * u, -2.5 * u], [-1.0 * u, -0.8 * u]], 0.9, "rgba(80,70,60,.4)"); pl(c, [[0.14 * u, -2.3 * u], [1.2 * u, -0.72 * u]], 0.9, "rgba(80,70,60,.4)");
        poly(c, [[0, -4.4 * u], [0.7 * u, -4.25 * u], [0, -4.1 * u]], col, LW * 0.8);
      } else {
        c.beginPath(); c.moveTo(0.1 * u, -4.3 * u); c.lineTo(1.9 * u, -0.7 * u); c.lineTo(-1.9 * u, -0.75 * u); c.quadraticCurveTo(-0.9 * u, -2.5 * u, -0.1 * u, -4.3 * u); c.closePath(); fi(c, sail);
        c.save(); c.clip(); c.fillStyle = col; c.fillRect(-3 * u, -2.7 * u, 6 * u, 0.5 * u); c.fillRect(-3 * u, -1.7 * u, 6 * u, 0.5 * u); c.restore();
        c.beginPath(); c.moveTo(0.1 * u, -4.3 * u); c.lineTo(1.9 * u, -0.7 * u); c.lineTo(-1.9 * u, -0.75 * u); c.quadraticCurveTo(-0.9 * u, -2.5 * u, -0.1 * u, -4.3 * u); c.closePath(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
      }
    }
    ripples(c, u, 2.3 * u);
  };
  I.harbor_sail = {};

  T.harbor_dinghy = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 45, 56), i;
    shadow(c, 0, 0.05 * u, 1.7 * u, 0.1 * u, 0.2);
    if (v === 2) { ln(c, -1.2 * u, -0.7 * u, -3 * u, -0.35 * u, LW * 0.9, hs(36, 30, 62)); }
    c.beginPath(); c.moveTo(-1.6 * u, -0.7 * u); c.quadraticCurveTo(0, -0.45 * u, 1.9 * u, -0.85 * u); c.quadraticCurveTo(1.4 * u, -0.1 * u, 0.9 * u, 0.02 * u); c.lineTo(-1.0 * u, 0.02 * u); c.quadraticCurveTo(-1.5 * u, -0.3 * u, -1.6 * u, -0.7 * u); c.closePath(); fi(c, col);
    c.save(); c.clip(); c.fillStyle = "#f4ecdc"; c.fillRect(-2 * u, -0.5 * u, 4 * u, 0.13 * u); c.restore();
    ln(c, -1.5 * u, -0.7 * u, 1.8 * u, -0.85 * u, LW * 1.4, hs(32, 40, 46));
    if (v === 1) { for (i = 0; i < 3; i++) fish(c, -0.6 * u + i * 0.5 * u, -0.85 * u - (i % 2) * 0.05 * u, 0.6 * u, fcol(i + o.k), 0.15 * (i - 1)); }
    else if (v === 0) { ln(c, -0.4 * u, -0.7 * u, 0.5 * u, -1.5 * u, LW * 1.2, hs(32, 40, 56)); ell(c, 0.55 * u, -1.55 * u, 0.12 * u, 0.28 * u, hs(32, 40, 56), 0.6); }
    else { ell(c, 0.5 * u, -0.9 * u, 0.4 * u, 0.2 * u, hs(40, 40, 66)); }
    ripples(c, u, 2.1 * u);
  };
  I.harbor_dinghy = {};

  // ================= 부두 소품 =================
  T.harbor_post = function (c, o) {
    var u = o.r, v = o.v | 0, band = hs(o.h, 50, 56), wd = hs(28, 24, 48);
    shadow(c, 0, 0, 0.6 * u, 0.14 * u, 0.25);
    c.beginPath(); c.moveTo(-0.24 * u, 0); c.lineTo(-0.22 * u, -1.15 * u); c.quadraticCurveTo(0, -1.28 * u, 0.22 * u, -1.15 * u); c.lineTo(0.24 * u, 0); c.closePath(); fi(c, wd);
    c.save(); c.clip(); c.fillStyle = "rgba(255,255,255,.12)"; c.fillRect(-0.24 * u, -1.3 * u, 0.12 * u, 1.4 * u); c.fillStyle = band; c.fillRect(-0.3 * u, -0.98 * u, 0.6 * u, 0.2 * u); ln(c, 0.05 * u, -0.7 * u, 0.04 * u, -0.1 * u, 0.9, "rgba(40,25,15,.5)"); c.restore();
    ell(c, 0, -1.16 * u, 0.22 * u, 0.07 * u, hs(32, 22, 62), 0, LW * 0.8);
    rect(c, -0.27 * u, -0.5 * u, 0.54 * u, 0.1 * u, hs(220, 8, 46), 1, LW * 0.8);
    if (v === 1) { for (var i = 0; i < 3; i++) { A.ellipse(c, 0, -1.2 * u + i * 0.09 * u, 0.26 * u, 0.08 * u); c.lineWidth = LW * 1.4; c.strokeStyle = INK; c.stroke(); c.lineWidth = LW * 0.7; c.strokeStyle = hs(42, 40, 68); c.stroke(); } tube(c, function () { c.moveTo(0.24 * u, -1.1 * u); c.quadraticCurveTo(0.7 * u, -0.8 * u, 0.5 * u, -0.1 * u); }, LW * 1.2, hs(42, 40, 68)); }
    else if (v === 2) { ln(c, 0, -1.25 * u, 0, -1.4 * u, LW); rect(c, -0.17 * u, -1.9 * u, 0.34 * u, 0.5 * u, hs(52, 80, 80), 3); ln(c, -0.17 * u, -1.65 * u, 0.17 * u, -1.65 * u, 1); poly(c, [[-0.22 * u, -1.9 * u], [0, -2.1 * u], [0.22 * u, -1.9 * u]], hs(220, 12, 36), LW); }
    else if (v === 3) { A.ellipse(c, 0.3 * u, -0.7 * u, 0.42 * u, 0.42 * u); fi(c, "#f6efe4", LW); c.save(); A.ellipse(c, 0.3 * u, -0.7 * u, 0.42 * u, 0.42 * u); c.clip(); c.fillStyle = hs(8, 70, 54); [0, 1.57, 3.14, 4.71].forEach(function (a, ix) { if (ix % 2 === 0) { c.beginPath(); c.moveTo(0.3 * u, -0.7 * u); c.arc(0.3 * u, -0.7 * u, 0.5 * u, a - 0.4, a + 0.4); c.closePath(); c.fill(); } }); c.restore(); A.ellipse(c, 0.3 * u, -0.7 * u, 0.42 * u, 0.42 * u); c.lineWidth = LW; c.strokeStyle = INK; c.stroke(); A.ellipse(c, 0.3 * u, -0.7 * u, 0.2 * u, 0.2 * u); c.fillStyle = hs(205, 30, 70); c.fill(); c.stroke(); }
  };
  I.harbor_post = {};

  T.harbor_anchor = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 28, 36);
    shadow(c, 0, 0, 0.9 * u, 0.15 * u, 0.25);
    c.save(); if (v === 1) { c.rotate(-1.1); c.translate(0.3 * u, 0.5 * u); }
    tube(c, function () { c.moveTo(0, -1.4 * u); c.lineTo(0, -0.1 * u); }, 0.2 * u, col);
    tube(c, function () { c.moveTo(-0.45 * u, -1.15 * u); c.lineTo(0.45 * u, -1.15 * u); }, 0.14 * u, col);
    tube(c, function () { c.moveTo(-0.85 * u, -0.45 * u); c.quadraticCurveTo(-0.7 * u, 0.05 * u, 0, 0); c.quadraticCurveTo(0.7 * u, 0.05 * u, 0.85 * u, -0.45 * u); }, 0.15 * u, col);
    poly(c, [[-0.95 * u, -0.6 * u], [-0.7 * u, -0.3 * u], [-0.95 * u, -0.28 * u]], col, LW); poly(c, [[0.95 * u, -0.6 * u], [0.7 * u, -0.3 * u], [0.95 * u, -0.28 * u]], col, LW);
    A.ellipse(c, 0, -1.55 * u, 0.15 * u, 0.15 * u); c.lineWidth = 0.08 * u + LW * 1.4; c.strokeStyle = INK; c.stroke(); c.lineWidth = 0.08 * u; c.strokeStyle = col; c.stroke();
    c.restore();
    if (v === 0) tube(c, function () { c.moveTo(0, -1.65 * u); c.bezierCurveTo(-0.5 * u, -1.5 * u, -0.9 * u, -0.5 * u, -1.5 * u, -0.1 * u); }, 0.06 * u, hs(o.h, 12, 40));
  };
  I.harbor_anchor = {};

  T.harbor_rope = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 36, 66), i;
    shadow(c, 0, 0, 1.1 * u, 0.3 * u, 0.22);
    var n = v === 2 ? 2 : 3;
    for (i = 0; i < n; i++) { A.ellipse(c, 0, -0.18 * u - i * 0.18 * u, 0.95 * u - i * 0.05 * u, 0.4 * u); c.lineWidth = 0.24 * u + LW * 1.3; c.strokeStyle = INK; c.stroke(); }
    for (i = 0; i < n; i++) { A.ellipse(c, 0, -0.18 * u - i * 0.18 * u, 0.95 * u - i * 0.05 * u, 0.4 * u); c.lineWidth = 0.24 * u; c.strokeStyle = col; c.stroke(); A.ellipse(c, 0, -0.18 * u - i * 0.18 * u, 0.95 * u - i * 0.05 * u, 0.4 * u); c.lineWidth = 1; c.strokeStyle = "rgba(60,40,20,.3)"; c.setLineDash([3, 4]); c.stroke(); c.setLineDash([]); }
    if (v === 1) tube(c, function () { c.moveTo(0.8 * u, -0.3 * u); c.bezierCurveTo(1.4 * u, -0.5 * u, 1.6 * u, 0.1 * u, 2.0 * u, 0); }, 0.2 * u, col);
    if (v === 2) { ell(c, 0, -0.5 * u, 0.25 * u, 0.12 * u, hs(o.h, 34, 58)); }
  };
  I.harbor_rope = {};

  T.harbor_float = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 70, 56), col2 = hs(o.h + 40, 70, 62), i;
    shadow(c, 0, 0, 1.3 * u, 0.22 * u, 0.22);
    function ball(x, y, rr, cc) { A.ellipse(c, x, y, rr, rr * 0.95); fi(c, cc); c.beginPath(); c.arc(x - rr * 0.35, y - rr * 0.35, rr * 0.22, 0, 6.3); c.fillStyle = "rgba(255,255,255,.55)"; c.fill(); }
    if (v === 0) { ball(-0.55 * u, -0.5 * u, 0.5 * u, col); ball(0.5 * u, -0.45 * u, 0.45 * u, col2); ball(0, -1.05 * u, 0.42 * u, hs(o.h + 160, 50, 62)); tube(c, function () { c.moveTo(-0.5 * u, -0.1 * u); c.quadraticCurveTo(0, 0.1 * u, 0.5 * u, -0.05 * u); }, 0.06 * u, hs(40, 36, 66)); }
    else if (v === 1) { ball(0, -0.85 * u, 0.85 * u, col); c.save(); A.ellipse(c, 0, -0.85 * u, 0.85 * u, 0.81 * u); c.clip(); c.fillStyle = "#f6efe4"; c.fillRect(-u, -1.0 * u, 2 * u, 0.3 * u); c.restore(); A.ellipse(c, 0, -0.85 * u, 0.85 * u, 0.81 * u); c.lineWidth = LW; c.strokeStyle = INK; c.stroke(); A.ellipse(c, 0, -1.78 * u, 0.2 * u, 0.2 * u); c.lineWidth = 0.08 * u + LW * 1.4; c.stroke(); c.lineWidth = 0.08 * u; c.strokeStyle = hs(40, 30, 40); c.stroke(); }
    else { for (i = 0; i < 4; i++) ball(-1.0 * u + i * 0.66 * u, -0.34 * u - (i % 2) * 0.1 * u, 0.32 * u, i % 2 ? col : col2); tube(c, function () { c.moveTo(-1.0 * u, -0.7 * u); c.quadraticCurveTo(0, -0.95 * u, 1.0 * u, -0.7 * u); }, 0.05 * u, hs(40, 36, 66)); }
  };
  I.harbor_float = {};

  T.harbor_trap = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 30, 62), i;
    shadow(c, 0, 0, 1.2 * u, 0.2 * u, 0.22);
    function mesh(x0, y0, w, h) { c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip(); c.strokeStyle = "rgba(50,40,30,.55)"; c.lineWidth = 0.9; for (var q = -h; q < w; q += 0.2 * u) { c.beginPath(); c.moveTo(x0 + q, y0); c.lineTo(x0 + q + h, y0 + h); c.stroke(); c.beginPath(); c.moveTo(x0 + q + h, y0); c.lineTo(x0 + q, y0 + h); c.stroke(); } c.restore(); }
    if (v === 0) { c.beginPath(); c.moveTo(-1.1 * u, 0); c.bezierCurveTo(-1.2 * u, -1.5 * u, 1.2 * u, -1.5 * u, 1.1 * u, 0); c.closePath(); fi(c, col); c.save(); c.clip(); mesh(-1.3 * u, -1.5 * u, 2.6 * u, 1.6 * u); c.restore(); c.beginPath(); c.moveTo(-1.1 * u, 0); c.bezierCurveTo(-1.2 * u, -1.5 * u, 1.2 * u, -1.5 * u, 1.1 * u, 0); c.closePath(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke(); for (i = 0; i < 3; i++) { c.beginPath(); c.ellipse(0, 0, 1.1 * u, 0.2 * u, 0, 0, 3.14); } c.beginPath(); c.moveTo(-1.1 * u, 0); c.quadraticCurveTo(0, 0.4 * u, 1.1 * u, 0); c.stroke(); ell(c, -0.1 * u, -0.7 * u, 0.28 * u, 0.4 * u, hs(30, 20, 30), 0.3); }
    else if (v === 1) { rect(c, -1.2 * u, -0.9 * u, 2.4 * u, 0.9 * u, col, 1); mesh(-1.2 * u, -0.9 * u, 2.4 * u, 0.9 * u); ln(c, -1.2 * u, -0.9 * u, -1.2 * u, 0, LW * 1.6, hs(30, 40, 40)); ln(c, 1.2 * u, -0.9 * u, 1.2 * u, 0, LW * 1.6, hs(30, 40, 40)); ln(c, -1.2 * u, -0.9 * u, 1.2 * u, -0.9 * u, LW * 1.6, hs(30, 40, 40)); ln(c, -1.2 * u, 0, 1.2 * u, 0, LW * 1.6, hs(30, 40, 40)); ln(c, 0, -0.9 * u, 0, 0, LW * 1.2, hs(30, 40, 40)); poly(c, [[-0.2 * u, -0.15 * u], [-0.5 * u, -0.7 * u], [-0.5 * u, -0.1 * u]], hs(30, 20, 30), 1); }
    else { for (i = 0; i < 2; i++) { var yy = -i * 0.8 * u; rect(c, -1.1 * u + i * 0.2 * u, yy - 0.8 * u, 2.2 * u - i * 0.4 * u, 0.8 * u, col, 1); mesh(-1.1 * u + i * 0.2 * u, yy - 0.8 * u, 2.2 * u - i * 0.4 * u, 0.8 * u); A.rrect(c, -1.1 * u + i * 0.2 * u, yy - 0.8 * u, 2.2 * u - i * 0.4 * u, 0.8 * u, 1); c.lineWidth = LW * 1.5; c.strokeStyle = hs(28, 40, 36); c.stroke(); } tube(c, function () { c.moveTo(-0.9 * u, -1.6 * u); c.quadraticCurveTo(0, -1.9 * u, 0.9 * u, -1.6 * u); }, 0.06 * u, hs(40, 36, 66)); ell(c, 0.9 * u, -1.7 * u, 0.22 * u, 0.2 * u, hs(10, 75, 56)); }
  };
  I.harbor_trap = {};

  // ================= 어시장/잡화 소품 =================
  T.harbor_netrack = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 30, 64), i, wd = hs(28, 28, 46);
    shadow(c, 0, 0, 1.9 * u, 0.15 * u, 0.2);
    if (v === 2) { // 바닥에 쌓인 그물
      ell(c, 0.4 * u, -0.45 * u, 1.3 * u, 0.5 * u, col); c.save(); A.ellipse(c, 0.4 * u, -0.45 * u, 1.3 * u, 0.5 * u); c.clip(); c.strokeStyle = "rgba(50,50,40,.5)"; c.lineWidth = 0.9; for (i = -10; i < 12; i++) { ln(c, 0.4 * u + i * 0.18 * u, -1 * u, 0.4 * u + i * 0.18 * u + 0.5 * u, 0.1 * u, 0.9, "rgba(50,50,40,.5)"); ln(c, 0.4 * u + i * 0.18 * u, 0.1 * u, 0.4 * u + i * 0.18 * u + 0.5 * u, -1 * u, 0.9, "rgba(50,50,40,.5)"); } c.restore();
      for (i = 0; i < 4; i++) ell(c, -0.6 * u + i * 0.5 * u, -0.7 * u + (i % 2) * 0.2 * u, 0.15 * u, 0.15 * u, hs(22, 85, 60), 0, LW * 0.8);
      fish(c, 0.9 * u, -0.5 * u, 0.9 * u, fcol(o.k), -0.3); return;
    }
    ln(c, -1.7 * u, 0, -1.7 * u, -2.0 * u, 0.16 * u + LW, INK); ln(c, -1.7 * u, 0, -1.7 * u, -2.0 * u, 0.16 * u, wd);
    ln(c, 1.7 * u, 0, 1.7 * u, -2.0 * u, 0.16 * u + LW, INK); ln(c, 1.7 * u, 0, 1.7 * u, -2.0 * u, 0.16 * u, wd);
    ln(c, -1.8 * u, -1.95 * u, 1.8 * u, -1.95 * u, 0.12 * u + LW, INK); ln(c, -1.8 * u, -1.95 * u, 1.8 * u, -1.95 * u, 0.12 * u, hs(30, 30, 56));
    c.beginPath(); c.moveTo(-1.6 * u, -1.9 * u); c.lineTo(1.6 * u, -1.9 * u);
    var bot = v === 0 ? [[1.5, -0.7], [1.0, -0.4], [0.5, -0.8], [0, -0.35], [-0.5, -0.85], [-1.0, -0.45], [-1.5, -0.75]] : [[1.5, -0.5], [1.1, -0.9], [0.7, -0.45], [0.3, -0.95], [-0.3, -0.5], [-0.8, -1.0], [-1.2, -0.55], [-1.5, -0.9]];
    bot.forEach(function (p) { c.lineTo(p[0] * u, p[1] * u); }); c.closePath(); c.fillStyle = col; c.globalAlpha = 0.9; c.fill(); c.globalAlpha = 1;
    c.save(); c.clip(); c.strokeStyle = "rgba(50,50,40,.55)"; c.lineWidth = 0.9; for (i = -14; i < 16; i++) { ln(c, i * 0.17 * u, -2 * u, i * 0.17 * u + 0.8 * u, -0.2 * u, 0.9, "rgba(50,50,40,.55)"); ln(c, i * 0.17 * u + 0.8 * u, -2 * u, i * 0.17 * u, -0.2 * u, 0.9, "rgba(50,50,40,.55)"); } c.restore();
    c.beginPath(); c.moveTo(-1.6 * u, -1.9 * u); c.lineTo(1.6 * u, -1.9 * u); bot.forEach(function (p) { c.lineTo(p[0] * u, p[1] * u); }); c.closePath(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    for (i = 0; i < 7; i++) ell(c, -1.5 * u + i * 0.5 * u, -1.9 * u, 0.12 * u, 0.12 * u, hs(22 + (i % 2) * 12, 85, 60), 0, LW * 0.8);
    if (v === 0) { fish(c, -0.5 * u, -1.3 * u, 0.8 * u, fcol(o.k), 0.5); fish(c, 0.6 * u, -1.0 * u, 0.7 * u, fcol(o.k + 2), -0.4); }
  };
  I.harbor_netrack = {};

  T.harbor_crate = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 44, 58), i;
    shadow(c, 0, 0, 1.0 * u, 0.15 * u, 0.22);
    function box(x, y, w, h, cc) { rect(c, x, y - h, w, h, cc, 2); for (var q = 1; q < 3; q++) ln(c, x, y - h + q * h / 3, x + w, y - h + q * h / 3, 1, "rgba(30,20,10,.45)"); rect(c, x + w * 0.35, y - h * 0.72, w * 0.3, h * 0.16, "rgba(30,20,10,.35)", 2, 0.8); }
    if (v === 0) { for (i = 0; i < 4; i++) fish(c, -0.55 * u + i * 0.4 * u, -0.85 * u - (i % 2) * 0.08 * u, 0.95 * u, fcol(o.k + i), (i - 1.5) * 0.18); }
    else if (v === 1) { ell(c, 0, -0.9 * u, 0.85 * u, 0.28 * u, "#f3f8fa"); for (i = 0; i < 5; i++) ell(c, -0.6 * u + i * 0.3 * u, -1.1 * u, 0.15 * u, 0.13 * u, "#e4f1f6", 0, 1); fish(c, 0, -1.0 * u, 1.3 * u, fcol(o.k), 0.1); }
    else if (v === 2) { for (i = 0; i < 6; i++) { ell(c, -0.7 * u + i * 0.28 * u, -0.9 * u - (i % 2) * 0.12 * u, 0.2 * u, 0.1 * u, hs(10, 70, 58), 0.4 * (i % 3 - 1), 1); } }
    box(-0.8 * u, 0, 1.6 * u, 0.85 * u, col);
    if (v === 3) { box(-0.62 * u, -0.85 * u, 1.24 * u, 0.7 * u, hs(o.h + 120, 40, 62)); fish(c, 0.1 * u, -1.65 * u, 0.9 * u, fcol(o.k + 1), 0.2); }
  };
  I.harbor_crate = {};

  T.harbor_icebox = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 46, 54), i;
    shadow(c, 0, 0, 1.1 * u, 0.16 * u, 0.22);
    if (v === 3) { // 얼음 양동이
      c.beginPath(); c.moveTo(-0.65 * u, -1.2 * u); c.lineTo(-0.5 * u, 0); c.lineTo(0.5 * u, 0); c.lineTo(0.65 * u, -1.2 * u); c.closePath(); fi(c, col);
      ell(c, 0, -1.25 * u, 0.7 * u, 0.2 * u, "#f3f8fa"); for (i = 0; i < 6; i++) rect(c, -0.5 * u + i * 0.2 * u, -1.5 * u - (i % 2) * 0.1 * u, 0.2 * u, 0.2 * u, "#e1f0f6", 2, 1); fish(c, 0.1 * u, -1.5 * u, 1.0 * u, fcol(o.k), -0.5);
      ln(c, -0.6 * u, -0.7 * u, 0.6 * u, -0.7 * u, 1, "rgba(0,0,0,.3)"); return;
    }
    rect(c, -1.0 * u, -0.95 * u, 2.0 * u, 0.95 * u, col, 3);
    ln(c, -1.0 * u, -0.5 * u, 1.0 * u, -0.5 * u, 1, "rgba(255,255,255,.35)");
    rect(c, 0.95 * u, -0.45 * u, 0.15 * u, 0.2 * u, hs(210, 8, 80), 2, 1.1);
    if (v === 1) { c.save(); c.translate(-0.9 * u, -0.95 * u); c.rotate(-0.7); rect(c, 0, -0.2 * u, 2.0 * u, 0.2 * u, "#f4f0e6", 3); c.restore(); ell(c, 0, -1.05 * u, 0.9 * u, 0.12 * u, "#e7f3f8", 0, 1); fish(c, 0.1 * u, -1.15 * u, 1.1 * u, fcol(o.k), 0.2); }
    else { rect(c, -1.07 * u, -1.15 * u, 2.14 * u, 0.22 * u, "#f4f0e6", 4); rect(c, -0.3 * u, -1.32 * u, 0.6 * u, 0.15 * u, hs(o.h + 30, 20, 40), 3, LW * 0.8); }
    if (v === 2) { rect(c, -0.5 * u, -0.75 * u, 1.0 * u, 0.2 * u, "#f7f3e6", 2, 1); ln(c, -0.4 * u, -0.65 * u, 0.4 * u, -0.65 * u, 1.2, hs(8, 70, 54)); ell(c, -1.0 * u, 0.05 * u, 0.12 * u, 0.12 * u, hs(220, 8, 30)); ell(c, 1.0 * u, 0.05 * u, 0.12 * u, 0.12 * u, hs(220, 8, 30)); }
  };
  I.harbor_icebox = {};

  T.harbor_scale = function (c, o) {
    var u = o.r, v = o.v | 0;
    shadow(c, 0, 0, 1.0 * u, 0.15 * u, 0.22);
    if (v === 0) { // 삼각대 + 매달린 저울
      pl(c, [[-0.8 * u, 0], [0, -2.0 * u], [0.8 * u, 0]], 0.1 * u + LW, INK); pl(c, [[-0.8 * u, 0], [0, -2.0 * u], [0.8 * u, 0]], 0.1 * u, hs(30, 32, 52));
      ln(c, 0, -2.0 * u, 0, -1.7 * u, LW); ell(c, 0, -1.3 * u, 0.4 * u, 0.4 * u, "#f4f0e4"); ell(c, 0, -1.3 * u, 0.3 * u, 0.3 * u, hs(60, 10, 94), 0, 1); ln(c, 0, -1.3 * u, 0.15 * u, -1.45 * u, 1.3);
      ln(c, 0, -0.9 * u, 0, -0.7 * u, LW); fish(c, 0, -0.35 * u, 0.9 * u, fcol(o.k), 1.45);
    } else { rect(c, -0.8 * u, -0.3 * u, 1.6 * u, 0.3 * u, hs(o.h, 12, 60), 3); rect(c, -0.12 * u, -1.4 * u, 0.24 * u, 1.1 * u, hs(o.h, 12, 52), 2); ell(c, 0, -1.55 * u, 0.5 * u, 0.5 * u, "#f4f0e4"); ln(c, 0, -1.55 * u, 0.2 * u, -1.7 * u, 1.4); ell(c, 0, -0.38 * u, 0.7 * u, 0.1 * u, hs(210, 10, 70), 0, 1.2); fish(c, 0, -0.62 * u, 1.0 * u, fcol(o.k + 3), 0.05); }
  };
  I.harbor_scale = {};

  var SIGNT = ["FRESH", "FISH", "NO.1", "SALE", "2", "3", "AUCTION", "TODAY"];
  T.harbor_sign = function (c, o) {
    var u = o.r, v = ((o.v | 0) % SIGNT.length + SIGNT.length) % SIGNT.length, col = hs(o.h, 40, 86), s = SIGNT[v], red = hs(6, 62, 48);
    ln(c, 0, 0, 0, -1.4 * u, 0.1 * u + LW, INK); ln(c, 0, 0, 0, -1.4 * u, 0.1 * u, hs(30, 26, 50));
    var w = s.length > 3 ? 1.5 * u : 0.9 * u;
    rect(c, -w / 2, -2.3 * u, w, 1.0 * u, col, 3);
    A.rrect(c, -w / 2 + 3, -2.3 * u + 3, w - 6, 1.0 * u - 6, 2); c.lineWidth = 0.9; c.strokeStyle = "rgba(60,40,30,.4)"; c.stroke();
    var fs = s.length > 5 ? 0.3 * u : s.length > 3 ? 0.4 * u : 0.7 * u;
    txt(c, s, 0, -1.78 * u, fs, v % 2 ? red : INK);
  };
  I.harbor_sign = { noflip: true };

  var RST = ["CAFE", "GRILL", "FISH", "BAR", "SUSHI"];
  T.harbor_restsign = function (c, o) {
    var u = o.r, v = ((o.v | 0) % RST.length + RST.length) % RST.length, col = hs(o.h, 45, 62);
    pl(c, [[-1.0 * u, 0], [-1.0 * u, -1.3 * u], [0, -1.3 * u]], 0.07 * u + LW, INK); pl(c, [[-1.0 * u, 0], [-1.0 * u, -1.3 * u], [0, -1.3 * u]], 0.07 * u, hs(220, 10, 34));
    ln(c, -0.2 * u, -1.3 * u, -0.2 * u, -1.0 * u, 1); ln(c, 0.9 * u, -1.3 * u, 0.9 * u, -1.0 * u, 1);
    if (v % 2) rect(c, -0.5 * u, -1.05 * u, 1.6 * u, 0.7 * u, col, 5); else { ell(c, 0.3 * u, -0.7 * u, 0.85 * u, 0.38 * u, col); }
    txt(c, RST[v], 0.3 * u, -0.7 * u, 0.32 * u, "#fbf5e6");
  };
  I.harbor_restsign = { noflip: true };

  T.harbor_container = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 44, 50), W = 3.3 * u, Hh = 1.45 * u, i;
    shadow(c, 0, 0, W / 2 + 0.2 * u, 0.2 * u, 0.22);
    function one(y, cc, door) {
      rect(c, -W / 2, y - Hh, W, Hh, cc, 1.5); c.save(); A.rrect(c, -W / 2, y - Hh, W, Hh, 1.5); c.clip();
      for (var q = 1; q < 24; q++) ln(c, -W / 2 + q * W / 24, y - Hh, -W / 2 + q * W / 24, y, 1, "rgba(0,0,0,.22)");
      c.fillStyle = "rgba(255,255,255,.12)"; c.fillRect(-W / 2, y - Hh, W, 0.18 * u); c.fillStyle = "rgba(40,30,50,.12)"; c.fillRect(-W / 2, y - 0.3 * u, W, 0.3 * u); c.restore();
      for (q = -1; q <= 1; q += 2) { rect(c, q > 0 ? W / 2 - 0.16 * u : -W / 2, y - Hh, 0.16 * u, Hh, hs(220, 8, 40), 1, 1); }
      if (door) { for (q = 0; q < 3; q++) ln(c, W / 2 - 0.7 * u - q * 0.35 * u, y - Hh + 0.1 * u, W / 2 - 0.7 * u - q * 0.35 * u, y - 0.1 * u, 1.8, hs(220, 8, 42)); }
    }
    var s = "SEA " + (10 + (o.k | 0) % 80);
    if (v === 2) { one(0, col, false); one(-Hh, hs(o.h2, 42, 56), false); txt(c, s, 0, -Hh - Hh / 2, 0.3 * u, "#fbf5e6"); txt(c, "A" + (o.k % 9), 0, -Hh / 2, 0.3 * u, "#fbf5e6"); }
    else { one(0, col, v === 1); if (v === 0) txt(c, s, 0, -Hh / 2, 0.36 * u, "#fbf5e6"); else if (v === 3) { rect(c, -0.8 * u, -1.1 * u, 1.6 * u, 0.5 * u, "#f4efe0", 2, 1.1); ln(c, -0.6 * u, -0.95 * u, 0.5 * u, -0.95 * u, 1.2, hs(8, 60, 50)); ln(c, -0.6 * u, -0.8 * u, 0.2 * u, -0.8 * u, 1.2, hs(210, 30, 40)); } }
  };
  I.harbor_container = { noflip: true };

  T.harbor_crane = function (c, o) {
    var u = o.r, col = hs(o.h, 62, 56), i;
    shadow(c, 0, 0, 1.3 * u, 0.2 * u, 0.2);
    rect(c, -0.9 * u, -0.5 * u, 1.8 * u, 0.5 * u, hs(220, 10, 44), 2); for (i = 0; i < 3; i++) ell(c, -0.6 * u + i * 0.6 * u, 0.0, 0.18 * u, 0.12 * u, hs(220, 8, 30), 0, 1.2);
    c.beginPath(); c.moveTo(-0.5 * u, -0.5 * u); c.lineTo(-0.3 * u, -5.2 * u); c.lineTo(0.3 * u, -5.2 * u); c.lineTo(0.5 * u, -0.5 * u); c.closePath(); fi(c, col);
    c.save(); c.clip(); for (i = 0; i < 9; i++) { ln(c, -0.5 * u, -0.5 * u - i * 0.52 * u, 0.5 * u, -1.0 * u - i * 0.52 * u, 1.3); ln(c, 0.5 * u, -0.5 * u - i * 0.52 * u, -0.5 * u, -1.0 * u - i * 0.52 * u, 1.3); } c.restore();
    c.beginPath(); c.moveTo(-0.5 * u, -0.5 * u); c.lineTo(-0.3 * u, -5.2 * u); c.lineTo(0.3 * u, -5.2 * u); c.lineTo(0.5 * u, -0.5 * u); c.closePath(); c.lineWidth = LW * 1.2; c.strokeStyle = INK; c.stroke();
    rect(c, -0.6 * u, -3.9 * u, 0.9 * u, 0.7 * u, "#f4f0e4", 2); rect(c, -0.5 * u, -3.8 * u, 0.5 * u, 0.4 * u, hs(200, 40, 80), 2, 1);
    c.beginPath(); c.moveTo(-0.3 * u, -5.1 * u); c.lineTo(-3.8 * u, -4.9 * u); c.lineTo(-3.8 * u, -4.6 * u); c.lineTo(0.3 * u, -4.5 * u); c.closePath(); fi(c, col);
    for (i = 0; i < 6; i++) ln(c, -0.3 * u - i * 0.58 * u, -4.9 * u, -0.6 * u - i * 0.58 * u, -4.6 * u, 1.1);
    rect(c, 0.2 * u, -5.0 * u, 0.9 * u, 0.5 * u, hs(220, 10, 44), 2);
    ln(c, -3.3 * u, -4.6 * u, -3.3 * u, -2.2 * u, 1.3); rect(c, -3.5 * u, -2.2 * u, 0.4 * u, 0.2 * u, hs(220, 8, 30), 1, 1.2);
    rect(c, -3.9 * u, -2.0 * u, 1.2 * u, 0.9 * u, hs(o.h + 150, 40, 54), 2);
    ln(c, 0, -5.2 * u, 0, -5.7 * u, LW * 1.3); ell(c, 0, -5.75 * u, 0.1 * u, 0.1 * u, hs(8, 80, 55), 0, 1.2);
  };
  I.harbor_crane = { noflip: true };

  // 시장 천막 (뒤쪽 구조물) + 판매대(앞)
  T.harbor_tent = function (c, o) {
    var u = o.r, col = hs(o.h, 56, 62), cream = hs(44, 30, 92), i, N = 10, W = 3.7 * u;
    shadow(c, 0, 0.05 * u, W / 2, 0.2 * u, 0.15);
    rect(c, -W / 2 + 0.1 * u, -2.5 * u, W - 0.2 * u, 2.4 * u, hs(o.h2, 14, 80), 1);
    for (i = -1; i <= 1; i += 2) { ln(c, i * (W / 2 - 0.05 * u), -0.1 * u, i * (W / 2 - 0.05 * u), -2.9 * u, 0.12 * u + LW, INK); ln(c, i * (W / 2 - 0.05 * u), -0.1 * u, i * (W / 2 - 0.05 * u), -2.9 * u, 0.12 * u, hs(30, 30, 52)); }
    for (i = 0; i < 4; i++) { ln(c, -1.2 * u + i * 0.8 * u, -2.5 * u, -1.2 * u + i * 0.8 * u, -2.1 * u, 1, "rgba(60,50,40,.4)"); }
    var x0 = -W / 2 - 0.2 * u, wI = W + 0.4 * u;
    c.beginPath(); c.moveTo(x0 + 0.25 * u, -3.5 * u); c.lineTo(x0 + wI - 0.25 * u, -3.5 * u); c.lineTo(x0 + wI, -2.55 * u); c.lineTo(x0, -2.55 * u); c.closePath(); c.save(); c.clip();
    c.fillStyle = cream; c.fillRect(x0, -3.6 * u, wI, 1.2 * u); for (i = 0; i < N; i += 2) { c.fillStyle = col; c.fillRect(x0 + i * wI / N, -3.6 * u, wI / N, 1.2 * u); } c.restore();
    c.beginPath(); c.moveTo(x0 + 0.25 * u, -3.5 * u); c.lineTo(x0 + wI - 0.25 * u, -3.5 * u); c.lineTo(x0 + wI, -2.55 * u); c.lineTo(x0, -2.55 * u); c.closePath(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    for (i = 0; i < N; i++) { var sx = x0 + i * wI / N; c.beginPath(); c.moveTo(sx, -2.55 * u); c.quadraticCurveTo(sx + wI / N / 2, -2.2 * u, sx + wI / N, -2.55 * u); fi(c, i % 2 ? cream : col); }
    c.beginPath(); c.moveTo(0, -3.5 * u); c.lineTo(0, -3.8 * u); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
  };
  I.harbor_tent = { diff: false, movable: false, removable: false };
  T.harbor_counter = function (c, o) {
    var u = o.r, i, W = 3.4 * u;
    shadow(c, 0, 0.03 * u, W / 2, 0.14 * u, 0.2);
    rect(c, -W / 2, -0.95 * u, W, 0.95 * u, hs(o.h, 36, 70), 2);
    c.save(); A.rrect(c, -W / 2, -0.95 * u, W, 0.95 * u, 2); c.clip(); for (i = 0; i < 12; i += 2) { c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(-W / 2 + i * W / 12, -0.95 * u, W / 12, u); } c.restore();
    rect(c, -W / 2 - 0.08 * u, -1.1 * u, W + 0.16 * u, 0.16 * u, hs(30, 34, 64), 2);
    rect(c, -W / 2 + 0.1 * u, -0.8 * u, 0.7 * u, 0.5 * u, "rgba(255,255,255,.2)", 2, 0.9);
  };
  I.harbor_counter = { diff: false, movable: false, removable: false };

  T.harbor_shop = function (c, o) {
    var u = o.r, wall = hs(o.h, 34, 80), roof = hs(o.h2, 42, 56), i, W = 5.0 * u, Hh = 3.2 * u;
    shadow(c, 0, 0.05 * u, W / 2, 0.2 * u, 0.15);
    rect(c, -W / 2, -Hh, W, Hh, wall, 1);
    c.save(); A.rrect(c, -W / 2, -Hh, W, Hh, 1); c.clip(); for (i = 0; i < 20; i++) ln(c, -W / 2 + i * W / 20, -Hh, -W / 2 + i * W / 20, 0, 1, "rgba(80,60,40,.14)"); c.fillStyle = "rgba(60,50,70,.1)"; c.fillRect(-W / 2, -0.4 * u, W, 0.4 * u); c.restore();
    poly(c, [[-W / 2 - 0.25 * u, -Hh], [-W / 2 + 0.5 * u, -Hh - 0.9 * u], [W / 2 - 0.5 * u, -Hh - 0.9 * u], [W / 2 + 0.25 * u, -Hh]], roof, LW * 1.1);
    for (i = 0; i < 7; i++) ln(c, -W / 2 + 0.2 * u + i * (W - 0.4 * u) / 6, -Hh - 0.1 * u, -W / 2 + 0.5 * u + i * (W - 1 * u) / 6, -Hh - 0.88 * u, 1, "rgba(0,0,0,.25)");
    rect(c, -0.45 * u, -2.0 * u, 0.95 * u, 2.0 * u, hs(o.h2, 30, 36), 2); rect(c, -0.35 * u, -1.9 * u, 0.75 * u, 1.1 * u, hs(48, 70, 82), 2, 1.1); ell(c, 0.35 * u, -0.95 * u, 0.05 * u, 0.05 * u, hs(48, 70, 60), 0, 1);
    for (i = -1; i <= 1; i += 2) { rect(c, i * 1.7 * u - 0.7 * u, -2.3 * u, 1.4 * u, 1.1 * u, hs(48, 60, 84), 2); ln(c, i * 1.7 * u, -2.3 * u, i * 1.7 * u, -1.2 * u, 1.3); ln(c, i * 1.7 * u - 0.7 * u, -1.75 * u, i * 1.7 * u + 0.7 * u, -1.75 * u, 1.3); rect(c, i * 1.7 * u - 0.8 * u, -1.2 * u, 1.6 * u, 0.12 * u, hs(30, 30, 50), 1); ell(c, i * 1.7 * u - 0.35 * u, -1.35 * u, 0.2 * u, 0.15 * u, hs(130, 40, 50)); ell(c, i * 1.7 * u + 0.35 * u, -1.35 * u, 0.2 * u, 0.15 * u, hs(350, 55, 62)); }
    // 줄전구
    c.beginPath(); c.moveTo(-W / 2, -2.9 * u); c.quadraticCurveTo(0, -2.55 * u, W / 2, -2.9 * u); c.lineWidth = 1; c.strokeStyle = INK; c.stroke();
    for (i = 1; i < 10; i++) { var tt = i / 10, bx = -W / 2 + tt * W, by = -2.9 * u + (0.35 * u) * 4 * tt * (1 - tt); ell(c, bx, by + 0.06 * u, 0.05 * u, 0.06 * u, hs(50, 90, 74), 0, 0.8); }
  };
  I.harbor_shop = { diff: false, movable: false, removable: false };

  T.harbor_cat = function (c, o) {
    var u = o.r, v = o.v | 0, P = [hs(28, 70, 58), hs(215, 8, 60), hs(220, 10, 28), hs(40, 25, 90), hs(25, 40, 40)], col = P[Math.floor(((o.h % 360) + 360) % 360 / 72) % 5], i;
    shadow(c, 0, 0, 1.0 * u, 0.16 * u, 0.2);
    if (v === 1) { ell(c, 0, -0.45 * u, 1.0 * u, 0.55 * u, col); ell(c, 0.7 * u, -0.5 * u, 0.4 * u, 0.36 * u, col); poly(c, [[0.5 * u, -0.8 * u], [0.55 * u, -1.1 * u], [0.75 * u, -0.85 * u]], col, LW * 0.8); tube(c, function () { c.moveTo(-0.9 * u, -0.3 * u); c.quadraticCurveTo(-1.2 * u, 0, -0.5 * u, -0.05 * u); }, 0.18 * u, col); ln(c, 0.7 * u, -0.5 * u, 0.9 * u, -0.5 * u, 1); return; }
    tube(c, function () { c.moveTo(-0.6 * u, -0.3 * u); c.bezierCurveTo(-1.4 * u, -0.2 * u, -1.1 * u, -1.5 * u, -0.7 * u, -1.5 * u); }, 0.2 * u, col);
    if (v === 2) { ell(c, 0, -0.65 * u, 0.85 * u, 0.5 * u, col); for (i = 0; i < 2; i++) ln(c, -0.4 * u + i * 0.8 * u, -0.3 * u, -0.4 * u + i * 0.8 * u, 0, 0.2 * u, INK); }
    else { c.beginPath(); c.moveTo(-0.7 * u, 0); c.bezierCurveTo(-0.9 * u, -1.0 * u, 0.5 * u, -1.5 * u, 0.55 * u, 0); c.closePath(); fi(c, col); ell(c, 0.35 * u, -0.1 * u, 0.3 * u, 0.12 * u, col); }
    ell(c, 0.5 * u, v === 2 ? -1.15 * u : -1.45 * u, 0.5 * u, 0.42 * u, col); var hy = v === 2 ? -1.15 * u : -1.45 * u;
    poly(c, [[0.15 * u, hy - 0.25 * u], [0.2 * u, hy - 0.68 * u], [0.45 * u, hy - 0.38 * u]], col, LW * 0.8); poly(c, [[0.6 * u, hy - 0.38 * u], [0.82 * u, hy - 0.68 * u], [0.9 * u, hy - 0.2 * u]], col, LW * 0.8);
    ell(c, 0.4 * u, hy - 0.05 * u, 0.06 * u, 0.09 * u, "#e8e0a0", 0, 1); ell(c, 0.7 * u, hy - 0.05 * u, 0.06 * u, 0.09 * u, "#e8e0a0", 0, 1);
    if (v === 2) fish(c, 1.05 * u, hy + 0.15 * u, 0.9 * u, fcol(o.k), 0.1);
    else ln(c, 0.5 * u, hy + 0.15 * u, 0.6 * u, hy + 0.15 * u, 1);
  };
  I.harbor_cat = {};

  T.harbor_bike = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 52, 54), i;
    shadow(c, 0, 0, 1.5 * u, 0.12 * u, 0.2);
    function wheel(x) { A.ellipse(c, x, -0.5 * u, 0.5 * u, 0.5 * u); c.lineWidth = 0.07 * u + LW * 1.4; c.strokeStyle = INK; c.stroke(); c.lineWidth = 0.07 * u; c.strokeStyle = hs(220, 8, 30); c.stroke(); for (var q = 0; q < 8; q++) ln(c, x, -0.5 * u, x + 0.45 * u * Math.cos(q * 0.785), -0.5 * u + 0.45 * u * Math.sin(q * 0.785), 0.7, "rgba(60,60,60,.5)"); }
    wheel(-0.85 * u); wheel(0.85 * u);
    tube(c, function () { c.moveTo(-0.85 * u, -0.5 * u); c.lineTo(-0.2 * u, -1.1 * u); c.lineTo(0.6 * u, -1.1 * u); c.lineTo(0.85 * u, -0.5 * u); c.moveTo(-0.2 * u, -1.1 * u); c.lineTo(0, -0.5 * u); c.lineTo(-0.85 * u, -0.5 * u); c.moveTo(0.6 * u, -1.1 * u); c.lineTo(0.5 * u, -1.5 * u); c.lineTo(0.35 * u, -1.55 * u); }, 0.1 * u, col);
    rect(c, -0.5 * u, -1.28 * u, 0.5 * u, 0.12 * u, hs(30, 30, 30), 3);
    if (v === 1) { rect(c, 0.45 * u, -1.5 * u, 0.95 * u, 0.5 * u, hs(35, 50, 62), 3); fish(c, 0.9 * u, -1.65 * u, 0.9 * u, fcol(o.k), -0.5); ln(c, 1.1 * u, -1.5 * u, 1.35 * u, -1.9 * u, 3, hs(110, 45, 50)); }
    else if (v === 2) { rect(c, -1.3 * u, -1.5 * u, 0.9 * u, 0.55 * u, hs(o.h + 150, 40, 58), 2); }
  };
  I.harbor_bike = {};

  T.harbor_parasol = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 58, 62), cream = hs(44, 30, 93), i;
    shadow(c, 0, 0, 1.3 * u, 0.18 * u, 0.2);
    ln(c, 0, 0, 0, -3.0 * u, 0.1 * u + LW, INK); ln(c, 0, 0, 0, -3.0 * u, 0.1 * u, hs(30, 20, 56));
    ell(c, 0, -0.1 * u, 0.5 * u, 0.15 * u, hs(220, 8, 50));
    // 작은 탁자
    rect(c, -0.8 * u, -1.0 * u, 1.6 * u, 0.12 * u, hs(34, 30, 60), 2); ln(c, -0.5 * u, -0.9 * u, -0.6 * u, 0, 0.1 * u, hs(220, 8, 40)); ln(c, 0.5 * u, -0.9 * u, 0.6 * u, 0, 0.1 * u, hs(220, 8, 40));
    ell(c, -0.35 * u, -1.1 * u, 0.1 * u, 0.12 * u, "#f4efe4", 0, 1); ell(c, 0.4 * u, -1.1 * u, 0.1 * u, 0.12 * u, hs(o.h, 40, 80), 0, 1);
    var cw = 2.0 * u;
    c.beginPath(); c.moveTo(-cw, -2.75 * u); c.quadraticCurveTo(0, -4.0 * u, cw, -2.75 * u); c.quadraticCurveTo(cw * 0.5, -2.95 * u, 0, -2.75 * u); c.quadraticCurveTo(-cw * 0.5, -2.95 * u, -cw, -2.75 * u); c.closePath(); fi(c, v === 1 ? col : cream);
    c.save(); c.clip(); if (v !== 1) for (i = 0; i < 6; i++) { c.fillStyle = i % 2 ? hs(o.h, 20, 94) : col; c.beginPath(); c.moveTo(0, -3.9 * u); c.lineTo(-cw + i * cw / 3, -2.6 * u); c.lineTo(-cw + (i + 1) * cw / 3, -2.6 * u); c.closePath(); if (i % 2 === 0) c.fill(); }
    if (v === 2) { c.fillStyle = "rgba(255,255,255,.55)"; for (i = 0; i < 5; i++) { A.ellipse(c, -1.2 * u + i * 0.6 * u, -3.1 * u, 0.12 * u, 0.12 * u); c.fill(); } }
    c.fillStyle = "rgba(60,50,80,.1)"; c.fillRect(0, -4 * u, 2.2 * u, 1.5 * u); c.restore();
    c.beginPath(); c.moveTo(-cw, -2.75 * u); c.quadraticCurveTo(0, -4.0 * u, cw, -2.75 * u); c.quadraticCurveTo(cw * 0.5, -2.95 * u, 0, -2.75 * u); c.quadraticCurveTo(-cw * 0.5, -2.95 * u, -cw, -2.75 * u); c.closePath(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
  };
  I.harbor_parasol = { noflip: false };

  T.harbor_bucket = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 46, 58), i;
    shadow(c, 0, 0, 0.8 * u, 0.13 * u, 0.22);
    if (v === 0) { fish(c, -0.15 * u, -1.05 * u, 0.9 * u, fcol(o.k), 1.2); fish(c, 0.2 * u, -1.1 * u, 0.9 * u, fcol(o.k + 2), 1.9); }
    if (v === 1) tube(c, function () { c.moveTo(-0.7 * u, -1.0 * u); c.quadraticCurveTo(0, -2.0 * u, 0.7 * u, -1.0 * u); }, 0.05 * u, hs(220, 8, 38));
    c.beginPath(); c.moveTo(-0.7 * u, -1.0 * u); c.lineTo(-0.55 * u, 0); c.lineTo(0.55 * u, 0); c.lineTo(0.7 * u, -1.0 * u); c.closePath(); fi(c, col);
    c.save(); c.clip(); c.fillStyle = "rgba(255,255,255,.2)"; c.fillRect(-0.7 * u, -1.0 * u, 0.25 * u, u); c.fillStyle = "rgba(40,30,60,.12)"; c.fillRect(0.3 * u, -1.0 * u, 0.5 * u, u); c.restore();
    ell(c, 0, -1.0 * u, 0.7 * u, 0.16 * u, v === 1 ? hs(200, 45, 74) : hs(o.h, 30, 36), 0, 1.3);
    if (v === 1) fish(c, 0, -1.02 * u, 0.6 * u, fcol(o.k), 0.1);
    if (v === 2) for (i = 0; i < 3; i++) ell(c, -0.3 * u + i * 0.3 * u, -1.1 * u, 0.17 * u, 0.1 * u, hs(10, 70, 56), 0.2, 1);
    if (v === 3) { ln(c, 0.1 * u, -1.0 * u, 0.6 * u, -1.8 * u, 0.07 * u + LW, INK); ln(c, 0.1 * u, -1.0 * u, 0.6 * u, -1.8 * u, 0.07 * u, hs(30, 40, 56)); ell(c, 0.65 * u, -1.85 * u, 0.2 * u, 0.12 * u, hs(210, 8, 66), 0.5); }
  };
  I.harbor_bucket = {};

  T.harbor_barrel = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 40, 54);
    shadow(c, 0, 0, 0.8 * u, 0.14 * u, 0.22);
    c.beginPath(); c.moveTo(-0.55 * u, 0); c.quadraticCurveTo(-0.8 * u, -0.6 * u, -0.55 * u, -1.2 * u); c.lineTo(0.55 * u, -1.2 * u); c.quadraticCurveTo(0.8 * u, -0.6 * u, 0.55 * u, 0); c.closePath(); fi(c, col);
    c.save(); c.clip(); for (var i = -3; i <= 3; i++) ln(c, i * 0.2 * u, -1.3 * u, i * 0.2 * u, 0.1 * u, 0.9, "rgba(30,20,10,.35)"); c.fillStyle = "rgba(255,255,255,.15)"; c.fillRect(-0.8 * u, -1.3 * u, 0.3 * u, 1.4 * u); c.restore();
    [-0.95, -0.25].forEach(function (y) { rect(c, -0.72 * u, y * u, 1.44 * u, 0.12 * u, hs(220, 8, 40), 1, LW * 0.8); });
    ell(c, 0, -1.2 * u, 0.55 * u, 0.15 * u, v === 1 ? "#e8f4f8" : hs(o.h, 36, 62), 0, LW);
    if (v === 1) { fish(c, 0, -1.25 * u, 0.9 * u, fcol(o.k), 0.3); ell(c, -0.3 * u, -1.25 * u, 0.12 * u, 0.06 * u, "#cfe6ee", 0, 1); }
  };
  I.harbor_barrel = {};

  T.harbor_lamp = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(220, 10, 34);
    shadow(c, 0, 0, 0.5 * u, 0.1 * u, 0.22);
    ln(c, 0, 0, 0, -3.3 * u, 0.12 * u + LW, INK); ln(c, 0, 0, 0, -3.3 * u, 0.12 * u, col);
    rect(c, -0.2 * u, -0.4 * u, 0.4 * u, 0.4 * u, col, 2);
    if (v === 0) { poly(c, [[-0.4 * u, -3.55 * u], [0.4 * u, -3.55 * u], [0.3 * u, -3.9 * u], [-0.3 * u, -3.9 * u]], col, LW); rect(c, -0.3 * u, -3.55 * u, 0.6 * u, 0.5 * u, hs(52, 85, 82), 2); ln(c, 0, -3.55 * u, 0, -3.05 * u, 0.8); }
    else { ell(c, 0, -3.5 * u, 0.4 * u, 0.4 * u, hs(52, 70, 88)); rect(c, -0.15 * u, -3.1 * u, 0.3 * u, 0.12 * u, col, 1); ln(c, 0, 0 - 3.3 * u, 0.5 * u, -3.0 * u, 1); }
  };
  I.harbor_lamp = {};

  T.harbor_fish = function (c, o) {
    var u = o.r, v = o.v | 0;
    shadow(c, 0, 0, 1.0 * u, 0.15 * u, 0.2);
    if (v === 3) { ell(c, 0, -0.1 * u, 1.1 * u, 0.2 * u, hs(130, 30, 40)); }
    fish(c, 0, -0.35 * u, 1.9 * u, fcol(o.k + v * 2), v % 2 ? -0.05 : 0.05);
  };
  I.harbor_fish = {};

  T.harbor_flag = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 60, 58);
    ln(c, 0, 0, 0, -3.2 * u, 0.09 * u + LW, INK); ln(c, 0, 0, 0, -3.2 * u, 0.09 * u, hs(30, 14, 70)); ell(c, 0, -3.25 * u, 0.1 * u, 0.1 * u, hs(48, 70, 60), 0, 1);
    shadow(c, 0, 0, 0.4 * u, 0.08 * u, 0.2);
    if (v === 0) { c.beginPath(); c.moveTo(0, -3.0 * u); c.quadraticCurveTo(0.9 * u, -3.2 * u, 1.7 * u, -2.9 * u); c.lineTo(1.3 * u, -2.5 * u); c.lineTo(1.7 * u, -2.1 * u); c.quadraticCurveTo(0.9 * u, -2.4 * u, 0, -2.2 * u); c.closePath(); fi(c, col); }
    else if (v === 1) { for (var i = 0; i < 2; i++) poly(c, [[0, -3.0 * u + i * 0.8 * u], [1.3 * u, -2.7 * u + i * 0.8 * u], [0, -2.4 * u + i * 0.8 * u]], i ? hs(o.h + 160, 55, 62) : col, LW); }
    else { c.beginPath(); c.rect(0, -3.0 * u, 1.5 * u, 0.9 * u); fi(c, "#f6efe4"); c.save(); c.clip(); c.fillStyle = col; c.fillRect(0, -2.7 * u, 1.5 * u, 0.3 * u); c.fillRect(0.5 * u, -3.0 * u, 0.3 * u, 0.9 * u); c.restore(); c.beginPath(); c.rect(0, -3.0 * u, 1.5 * u, 0.9 * u); c.lineWidth = LW; c.strokeStyle = INK; c.stroke(); }
  };
  I.harbor_flag = {};

  T.harbor_tub = function (c, o) {
    var u = o.r, v = o.v | 0, i;
    shadow(c, 0, 0, 1.2 * u, 0.2 * u, 0.2);
    rect(c, -1.1 * u, -0.28 * u, 2.2 * u, 0.28 * u, hs(34, 40, 66), 3);
    if (v === 0) { fish(c, -0.1 * u, -0.5 * u, 1.5 * u, fcol(o.k), 0.05); ln(c, 0.6 * u, -0.38 * u, 1.2 * u, -0.44 * u, 0.09 * u + LW, INK); ln(c, 0.6 * u, -0.38 * u, 1.2 * u, -0.44 * u, 0.09 * u, "#d6dade"); }
    else if (v === 1) { fish(c, -0.5 * u, -0.45 * u, 1.0 * u, fcol(o.k), 0.0); fish(c, 0.5 * u, -0.5 * u, 1.0 * u, fcol(o.k + 3), 0.1); ell(c, 1.2 * u, -0.45 * u, 0.2 * u, 0.2 * u, hs(60, 70, 66)); }
    else { for (i = 0; i < 4; i++) ell(c, -0.7 * u + i * 0.45 * u, -0.45 * u, 0.2 * u, 0.15 * u, hs(30 + i * 8, 40, 80 - i * 3), 0.2 * i, 1.1); }
  };
  I.harbor_tub = {};

  T.harbor_stool = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 42, 58);
    shadow(c, 0, 0, 0.8 * u, 0.14 * u, 0.2);
    if (v === 0) { rect(c, -0.55 * u, -0.85 * u, 1.1 * u, 0.85 * u, col, 2); for (var i = 1; i < 3; i++) ln(c, -0.55 * u, -0.85 * u + i * 0.28 * u, 0.55 * u, -0.85 * u + i * 0.28 * u, 1, "rgba(30,20,10,.45)"); rect(c, -0.2 * u, -0.7 * u, 0.4 * u, 0.12 * u, "rgba(30,20,10,.35)", 2, 0.8); }
    else if (v === 1) { ln(c, -0.5 * u, 0, 0.3 * u, -0.8 * u, 0.09 * u, hs(220, 8, 36)); ln(c, 0.5 * u, 0, -0.3 * u, -0.8 * u, 0.09 * u, hs(220, 8, 36)); rect(c, -0.6 * u, -0.95 * u, 1.2 * u, 0.18 * u, col, 3); }
    else { rect(c, -1.2 * u, -0.8 * u, 2.4 * u, 0.2 * u, hs(32, 36, 56), 2); ln(c, -0.9 * u, -0.6 * u, -0.9 * u, 0, 0.14 * u, hs(30, 30, 44)); ln(c, 0.9 * u, -0.6 * u, 0.9 * u, 0, 0.14 * u, hs(30, 30, 44)); }
  };
  I.harbor_stool = {};

  T.harbor_sack = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 28, 72), n = v + 1, i;
    shadow(c, 0, 0, 1.2 * u, 0.18 * u, 0.2);
    for (i = 0; i < n; i++) {
      var x = (i - (n - 1) / 2) * 0.85 * u, y = -(i === 1 && n === 3 ? 0.55 * u : 0);
      c.beginPath(); c.moveTo(x - 0.5 * u, y); c.quadraticCurveTo(x - 0.7 * u, y - 0.8 * u, x - 0.3 * u, y - 1.2 * u); c.lineTo(x - 0.15 * u, y - 1.45 * u); c.lineTo(x + 0.15 * u, y - 1.42 * u); c.lineTo(x + 0.3 * u, y - 1.2 * u); c.quadraticCurveTo(x + 0.7 * u, y - 0.8 * u, x + 0.5 * u, y); c.closePath(); fi(c, col);
      ln(c, x - 0.25 * u, y - 1.25 * u, x + 0.25 * u, y - 1.25 * u, 1.4, hs(36, 40, 40)); ln(c, x - 0.2 * u, y - 0.8 * u, x - 0.1 * u, y - 0.5 * u, 0.9, "rgba(60,40,20,.4)");
    }
    if (v === 2) rect(c, -0.2 * u, -0.95 * u, 0.4 * u, 0.28 * u, "#f4f0e0", 1, 1);
  };
  I.harbor_sack = {};

  T.harbor_plant = function (c, o) {
    var u = o.r, v = o.v | 0, i;
    shadow(c, 0, 0, 1.0 * u, 0.14 * u, 0.2);
    for (i = 0; i < 8; i++) { var a = -2.6 + i * 0.32; ell(c, Math.cos(a) * 0.5 * u, -0.9 * u + Math.sin(a) * 0.5 * u, 0.28 * u, 0.12 * u, hs(115 + (i % 3) * 10, 36, 48), a, 1); }
    var fc = v === 1 ? hs(110, 30, 70) : hs(o.h, 66, 62);
    for (i = 0; i < 6; i++) { ell(c, -0.7 * u + i * 0.28 * u, -1.1 * u - (i % 3) * 0.2 * u, 0.13 * u, 0.13 * u, v === 2 ? hs(o.h + (i % 2) * 40, 70, 68) : fc, 0, 1.1); }
    rect(c, -0.9 * u, -0.65 * u, 1.8 * u, 0.65 * u, hs(22, 44, 56), 2); ln(c, -0.9 * u, -0.4 * u, 0.9 * u, -0.4 * u, 1, "rgba(30,20,10,.4)");
  };
  I.harbor_plant = {};

  T.harbor_crab = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(8, 70, 56), i;
    shadow(c, 0, 0, 0.9 * u, 0.12 * u, 0.2);
    for (i = -1; i <= 1; i += 2) for (var q = 0; q < 3; q++) ln(c, i * 0.4 * u, -0.35 * u, i * (0.8 + q * 0.12) * u, -0.1 * u + q * 0.1 * u, 1.6, col);
    ell(c, 0, -0.4 * u, 0.55 * u, 0.36 * u, col);
    for (i = -1; i <= 1; i += 2) { ln(c, i * 0.45 * u, -0.5 * u, i * 0.75 * u, -0.85 * u - (v ? 0.0 : 0.2) * u, 0.1 * u, col); ell(c, i * 0.8 * u, -1.0 * u, 0.22 * u, 0.2 * u, col, i * 0.5); ln(c, i * 0.2 * u, -0.7 * u, i * 0.2 * u, -0.85 * u, 1.2); ell(c, i * 0.2 * u, -0.88 * u, 0.05 * u, 0.05 * u, "#fff", 0, 0.8); }
  };
  I.harbor_crab = {};

  T.harbor_trolley = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 44, 58), i;
    shadow(c, 0, 0, 1.4 * u, 0.15 * u, 0.2);
    if (v === 2) { // 손수레
      c.beginPath(); c.moveTo(-0.9 * u, -1.0 * u); c.lineTo(0.9 * u, -1.0 * u); c.lineTo(0.6 * u, -0.4 * u); c.lineTo(-0.6 * u, -0.4 * u); c.closePath(); fi(c, col); ell(c, 0, -1.02 * u, 0.9 * u, 0.12 * u, "#e8f3f7", 0, 1); fish(c, 0, -1.1 * u, 1.1 * u, fcol(o.k), 0.1);
      ln(c, 0.8 * u, -0.9 * u, 1.9 * u, -1.2 * u, 0.07 * u + LW, INK); ln(c, 0.8 * u, -0.9 * u, 1.9 * u, -1.2 * u, 0.07 * u, hs(30, 30, 50)); ln(c, -0.5 * u, -0.4 * u, -0.7 * u, 0, 1.6); ell(c, -0.2 * u, -0.3 * u, 0.3 * u, 0.3 * u, hs(220, 8, 30)); return;
    }
    rect(c, -1.2 * u, -0.35 * u, 2.2 * u, 0.12 * u, hs(220, 8, 46), 2); ln(c, 1.0 * u, -0.3 * u, 1.3 * u, -1.8 * u, 0.07 * u + LW, INK); ln(c, 1.0 * u, -0.3 * u, 1.3 * u, -1.8 * u, 0.07 * u, hs(220, 8, 46)); ln(c, 1.2 * u, -1.8 * u, 1.7 * u, -1.8 * u, 0.1 * u, hs(220, 8, 30));
    if (v === 0) { rect(c, -1.0 * u, -1.1 * u, 1.1 * u, 0.75 * u, col, 2); rect(c, -0.9 * u, -1.8 * u, 0.9 * u, 0.7 * u, hs(o.h + 140, 40, 62), 2); for (i = 0; i < 2; i++) ln(c, -1.0 * u, -0.8 * u - i * 0.3 * u, 0.1 * u, -0.8 * u - i * 0.3 * u, 1, "rgba(30,20,10,.4)"); }
    else { for (i = 0; i < 3; i++) { var x = -0.8 * u + i * 0.6 * u; c.beginPath(); c.moveTo(x - 0.3 * u, -0.35 * u); c.quadraticCurveTo(x - 0.4 * u, -1.0 * u, x - 0.15 * u, -1.2 * u); c.lineTo(x + 0.15 * u, -1.2 * u); c.quadraticCurveTo(x + 0.4 * u, -1.0 * u, x + 0.3 * u, -0.35 * u); c.closePath(); fi(c, hs(36, 28, 72)); } }
    ell(c, -0.1 * u, -0.25 * u, 0.28 * u, 0.28 * u, hs(220, 8, 30));
  };
  I.harbor_trolley = {};

  T.harbor_rodrack = function (c, o) {
    var u = o.r, v = o.v | 0, n = v === 2 ? 5 : 3, i;
    shadow(c, 0, 0, 1.0 * u, 0.1 * u, 0.2);
    rect(c, -0.9 * u, -0.95 * u, 1.8 * u, 0.14 * u, hs(30, 34, 50), 2);
    ln(c, -0.8 * u, -0.9 * u, -0.8 * u, 0, 0.1 * u + LW, INK); ln(c, -0.8 * u, -0.9 * u, -0.8 * u, 0, 0.1 * u, hs(30, 30, 46)); ln(c, 0.8 * u, -0.9 * u, 0.8 * u, 0, 0.1 * u + LW, INK); ln(c, 0.8 * u, -0.9 * u, 0.8 * u, 0, 0.1 * u, hs(30, 30, 46));
    for (i = 0; i < n; i++) { var x = -0.6 * u + i * 1.2 * u / (n - 1), tx = x + (i - (n - 1) / 2) * 0.35 * u; ln(c, x, -0.9 * u, tx, -3.3 * u, 2.4, INK); ln(c, x, -0.9 * u, tx, -3.3 * u, 1.2, hs(30 + i * 25, 40, 50)); ln(c, x, -0.9 * u, x - 0.02 * u, -1.5 * u, 0.12 * u, hs(o.h + i * 40, 60, 52)); ell(c, x + 0.1 * u, -1.35 * u, 0.1 * u, 0.1 * u, hs(220, 8, 34), 0, 1); }
    if (v === 1) { ell(c, 0.9 * u, -0.5 * u, 0.5 * u, 0.4 * u, hs(130, 24, 64)); }
  };
  I.harbor_rodrack = {};

  T.harbor_bunting = function (c, o) {
    var u = o.r, v = o.v | 0, n = 8 + v * 2, i;
    c.beginPath(); c.moveTo(-3.4 * u, -0.5 * u); c.quadraticCurveTo(0, 0.3 * u, 3.4 * u, -0.5 * u); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    for (i = 0; i < n; i++) { var t = (i + 0.5) / n, x = -3.4 * u + t * 6.8 * u, y = -0.5 * u + 0.8 * u * t * (1 - t), cc = hs(o.h + (i % (v === 2 ? 3 : 2)) * (v === 1 ? 70 : 110), 60, 62); poly(c, [[x - 0.2 * u, y], [x + 0.2 * u, y], [x, y + 0.5 * u]], cc, LW * 0.8); }
  };
  I.harbor_bunting = { movable: false };
  I.harbor_tent.noflip = false;

  // 자동 보정: 전용 타입은 서버의 types 와 맞춘다
})();
