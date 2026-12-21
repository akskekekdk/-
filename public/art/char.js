/* 사람 그리기 (ART.types.char). 규약: tools/ART.md "사람(char) 규약".
 * 좌표 단위 = o.r (발 = 원점, 키 ≈ 2.3). 몸은 +x 방향을 바라본다(반전은 호출자가 처리). 글자는 그리지 않는다. */
(function () {
  var ART = window.ART; if (!ART) return;
  var INK = ART.INK, hs = ART.hs, PI = Math.PI;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  var SKIN = [[28, 55, 78], [26, 50, 70], [24, 46, 62], [22, 40, 50], [20, 34, 40], [30, 60, 84]];
  var HAIR = [[25, 25, 13], [22, 38, 20], [24, 45, 29], [28, 50, 38], [40, 48, 55], [12, 55, 33]];
  var GREY = [[30, 5, 58], [40, 6, 78]];
  var SHOE = [[22, 35, 20], [0, 0, 16], [30, 30, 30], [0, 0, 88], [10, 45, 36]];

  function look(o) {
    var R = ART.rnd(((o.k | 0) * 2654435761 + 977) >>> 0), L = {};
    L.female = R() < 0.45 || o.s === 3;
    L.skin = SKIN[Math.floor(R() * SKIN.length)];
    var ag = R(); L.age = ag < 0.4 ? 0 : ag < 0.8 ? 1 : 2;
    var st;
    if (L.female) st = [3, 4, 6, 3, 0, 5, 6, 1][Math.floor(R() * 8)];
    else st = [0, 1, 1, 7, 0, 5, 1, 0][Math.floor(R() * 8)];
    if (!L.female && L.age === 2 && R() < 0.55) st = 2; else R();
    L.hstyle = st;
    var hc = HAIR[Math.floor(R() * 6)];
    if (L.age === 2) hc = GREY[R() < 0.5 ? 0 : 1]; else if (L.age === 1 && R() < 0.25) hc = GREY[0]; else R();
    L.hc = hc;
    var q = R(); L.beard = L.female ? 0 : (q < 0.42 ? 0 : q < 0.52 ? 1 : q < 0.72 ? 2 : q < 0.84 ? 3 : 4);
    L.ns = 0.8 + R() * 0.55; L.es = 0.85 + R() * 0.4; L.bt = 0.022 + R() * 0.02;
    L.b = (L.female ? 0.86 + R() * 0.14 : 0.98 + R() * 0.2) * 0.93;
    L.hw = 0.95 + R() * 0.12; L.jaw = 0.8 + R() * 0.4; L.eyeShape = R();
    L.shoe = SHOE[Math.floor(R() * SHOE.length)]; L.sock = R() < 0.5;
    L.irisC = R() < 0.8 ? [24, 40, 16] : [200, 25, 30];
    L.hatType = Math.floor(R() * 3);
    L.round = R() < 0.5; L.stripe = R() < 0.3; L.pocketMode = Math.floor(R() * 4); L.coat = R() < 0.5;
    return L;
  }

  // ---------- 기하 도우미 ----------
  function ik(ax, ay, bx, by, l1, l2, px, py) {
    var dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 0.001, mx = l1 + l2 - 0.003;
    if (d > mx) { bx = ax + dx / d * mx; by = ay + dy / d * mx; d = mx; }
    if (d < 0.08) d = 0.08;
    var ux = dx / (Math.hypot(dx, dy) || 1), uy = dy / (Math.hypot(dx, dy) || 1);
    var a = (d * d + l1 * l1 - l2 * l2) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    var mxp = ax + ux * a, myp = ay + uy * a;
    var c1x = mxp - uy * h, c1y = myp + ux * h, c2x = mxp + uy * h, c2y = myp - ux * h;
    var d1 = Math.hypot(c1x - px, c1y - py), d2 = Math.hypot(c2x - px, c2y - py);
    return d1 < d2 ? [c1x, c1y, bx, by] : [c2x, c2y, bx, by];
  }
  function seg(c, ax, ay, bx, by, w, col, cap) { c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.lineWidth = w; c.strokeStyle = col; c.lineCap = cap || "round"; c.stroke(); }
  function ln(c, pts, w, col, cap, alpha) { c.save(); if (alpha != null) c.globalAlpha = alpha; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.lineWidth = w; c.strokeStyle = col || INK; c.lineCap = cap || "round"; c.lineJoin = "round"; c.stroke(); c.restore(); }
  function fi(c, col, lw) { c.fillStyle = col; c.fill(); c.lineWidth = lw; c.strokeStyle = INK; c.lineJoin = "round"; c.lineCap = "round"; c.stroke(); }
  function ell(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, 6.2832); }
  function shade(c, lw, x0, y0, w, h, a, alpha) {   // 현재 path 를 clip: 평평한 그림자 한 톤 (오른쪽)
    c.save(); c.clip(); c.fillStyle = "rgba(52,36,64," + Math.min(0.2, (alpha == null ? 0.15 : alpha) * 1.05) + ")"; c.fillRect(x0 + 0.04, y0, w, h); c.restore();
  }

  // ---------- 물건 ----------
  var ITEMS = {
    fish: { g: [0.2, 0], hw: 0.22, kind: "big" }, wok: { g: [-0.56, 0], hw: 0.3, kind: "big" }, bag: { g: [0, -0.33], hw: 0.2, kind: "hang" },
    box: { g: [0, 0.1], hw: 0.27, kind: "big" }, cup: { g: [0, 0.01], hw: 0.07, kind: "small" }, bread: { g: [0, 0], hw: 0.24, kind: "small" },
    phone: { g: [0, 0.03], hw: 0.06, kind: "small" }, basket: { g: [0, -0.31], hw: 0.27, kind: "hang" }, tray: { g: [0, 0.06], hw: 0.3, kind: "big" },
    newspaper: { g: [-0.19, 0.05], hw: 0.2, kind: "big" }, ladle: { g: [-0.16, 0], hw: 0.2, kind: "small" }, fruit: { g: [0, 0.03], hw: 0.07, kind: "small" },
    bottle: { g: [0, 0.07], hw: 0.06, kind: "small" },
    rod: { g: [0, 0], hw: 0.1, kind: "small" }, book: { g: [0, 0], hw: 0.17, kind: "small" }, knife: { g: [-0.08, 0], hw: 0.1, kind: "small" },
    ball: { g: [0, 0.02], hw: 0.15, kind: "small" }, guitar: { g: [0.4, 0], hw: 0.2, kind: "small" }, binoc: { g: [0, 0], hw: 0.1, kind: "small" }, shovel: { g: [0, 0], hw: 0.1, kind: "small" }
  };

  function drawItem(c, w, o, LW) {
    var k = o.k | 0, h2 = o.h2 || 0, h = o.h || 0, i, j;
    if (w === "fish") {
      var ft = k % 3, bc = ft === 0 ? [205, 20, 42] : ft === 1 ? [14, 52, 46] : [92, 22, 38];
      var back = hs(bc[0], bc[1], bc[2] - 6), belly = hs(bc[0], bc[1] * 0.5, bc[2] + 30);
      c.beginPath(); c.moveTo(-0.28, -0.015); c.lineTo(-0.47, -0.15); c.quadraticCurveTo(-0.4, 0, -0.47, 0.15); c.lineTo(-0.28, 0.02); c.closePath(); fi(c, hs(bc[0], bc[1], bc[2] - 12), LW);
      ln(c, [-0.3, 0, -0.43, -0.1], LW * 0.5, INK, "round", 0.5); ln(c, [-0.3, 0, -0.43, 0.1], LW * 0.5, INK, "round", 0.5);
      c.beginPath(); c.moveTo(-0.08, -0.14); c.lineTo(-0.02, -0.28); c.lineTo(0.1, -0.27); c.lineTo(0.15, -0.16); c.closePath(); fi(c, hs(bc[0], bc[1], bc[2] - 14), LW);
      c.beginPath(); c.moveTo(-0.31, 0); c.bezierCurveTo(-0.2, -0.17, 0.12, -0.2, 0.34, -0.03); c.bezierCurveTo(0.41, 0, 0.41, 0.04, 0.34, 0.07); c.bezierCurveTo(0.12, 0.21, -0.2, 0.16, -0.31, 0); c.closePath();
      c.fillStyle = ART.grad(c, 0, -0.19, 0, 0.19, [[0, back], [0.5, hs(bc[0], bc[1] * 0.8, bc[2] + 8)], [0.62, belly], [1, belly]]); c.fill();
      c.save(); c.clip();
      c.strokeStyle = INK; c.lineWidth = LW * 0.45; c.globalAlpha = 0.38;
      for (i = 0; i < 6; i++) for (j = 0; j < 12; j++) { var sx = -0.28 + j * 0.052 + (i % 2) * 0.026, sy = -0.12 + i * 0.05; if (sx > 0.17) continue; c.beginPath(); c.arc(sx, sy, 0.03, 0.15 * PI, 0.85 * PI); c.stroke(); }
      c.globalAlpha = 1; ART.hatch(c, [-0.3, -0.2, 0.7, 0.4], { gap: 0.06, alpha: 0.18, lw: LW * 0.4, ang: -0.9 });
      ln(c, [-0.3, 0.0, -0.1, -0.01, 0.15, 0.01], LW * 0.6, "rgba(255,255,255,.55)");
      c.restore();
      c.beginPath(); c.moveTo(-0.31, 0); c.bezierCurveTo(-0.2, -0.17, 0.12, -0.2, 0.34, -0.03); c.bezierCurveTo(0.41, 0, 0.41, 0.04, 0.34, 0.07); c.bezierCurveTo(0.12, 0.21, -0.2, 0.16, -0.31, 0); c.closePath(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
      ln(c, [0.19, -0.13, 0.23, -0.03, 0.19, 0.08, 0.12, 0.15], LW * 0.8);
      circ(c, 0.28, -0.03, 0.036); fi(c, "#f2ead0", LW * 0.7); circ(c, 0.286, -0.03, 0.02); c.fillStyle = INK; c.fill(); circ(c, 0.29, -0.037, 0.008); c.fillStyle = "#fff"; c.fill();
      ln(c, [0.4, 0.03, 0.34, 0.04], LW * 0.6);
      c.beginPath(); c.moveTo(0.12, 0.06); c.lineTo(0.02, 0.15); c.lineTo(0.14, 0.14); c.closePath(); fi(c, hs(bc[0], bc[1], bc[2] - 4), LW * 0.7);
    } else if (w === "wok") {
      var fc = [[100, 45, 42], [28, 70, 52], [48, 70, 55], [8, 60, 48], [100, 45, 42]];
      c.beginPath(); c.moveTo(-0.32, 0.0); c.lineTo(-0.58, -0.03); c.lineWidth = 0.075; c.lineCap = "round"; c.strokeStyle = INK; c.stroke();
      seg(c, -0.31, 0, -0.57, -0.03, 0.06, hs(28, 45, 42), "round");
      seg(c, -0.31, -0.012, -0.55, -0.04, 0.012, hs(28, 45, 62), "round");
      c.beginPath(); c.moveTo(-0.35, 0); c.bezierCurveTo(-0.3, 0.26, 0.3, 0.26, 0.35, 0); c.closePath(); fi(c, hs(220, 8, 26), LW);
      c.beginPath(); c.moveTo(-0.35, 0); c.bezierCurveTo(-0.3, 0.26, 0.3, 0.26, 0.35, 0); c.closePath(); shade(c, LW, 0.0, -0.1, 0.5, 0.45, -0.9, 0.2);
      ln(c, [-0.27, 0.1, -0.2, 0.17], LW * 0.8, "rgba(255,255,255,.35)");
      ell(c, 0, 0, 0.35, 0.075); fi(c, hs(220, 8, 14), LW);
      ell(c, 0, 0.005, 0.29, 0.05); c.fillStyle = hs(24, 40, 22); c.fill();
      c.beginPath(); c.moveTo(0.35, 0); c.lineTo(0.43, -0.03); c.lineWidth = 0.05; c.strokeStyle = INK; c.lineCap = "round"; c.stroke();
      var rr = ART.rnd(k + 5);
      for (i = 0; i < 6; i++) { var fx = -0.22 + i * 0.09 + rr() * 0.04, fy = -0.07 - rr() * 0.17, q = fc[i % 5]; circ(c, fx, fy, 0.03 + rr() * 0.018); fi(c, hs(q[0], q[1], q[2]), LW * 0.6); }
      ln(c, [-0.3, -0.1, -0.25, -0.2], LW * 0.5, "rgba(255,255,255,.6)"); ln(c, [0.3, -0.1, 0.27, -0.22], LW * 0.5, "rgba(255,255,255,.6)");
    } else if (w === "bag") {
      var bcol = hs(h2, 30, 56);
      c.beginPath(); c.moveTo(-0.09, -0.15); c.bezierCurveTo(-0.1, -0.34, 0.1, -0.34, 0.09, -0.15); c.lineWidth = LW * 1.8; c.strokeStyle = INK; c.stroke();
      c.beginPath(); c.moveTo(-0.09, -0.15); c.bezierCurveTo(-0.1, -0.34, 0.1, -0.34, 0.09, -0.15); c.lineWidth = LW * 0.8; c.strokeStyle = hs(35, 30, 80); c.stroke();
      for (i = 0; i < 3; i++) { var lx = -0.1 + i * 0.09; ln(c, [lx, -0.15, lx + 0.02, -0.3 - i * 0.02, lx + 0.06, -0.28], LW * 1.1, "#4c7a3c"); }
      c.beginPath(); c.moveTo(-0.19, -0.15); c.lineTo(0.19, -0.15); c.lineTo(0.22, 0.2); c.lineTo(-0.22, 0.2); c.closePath(); fi(c, bcol, LW);
      c.save(); c.clip(); c.fillStyle = "rgba(40,20,8,.16)"; c.fillRect(0.05, -0.2, 0.3, 0.5); ART.hatch(c, [0.02, -0.2, 0.3, 0.45], { gap: 0.06, alpha: 0.25, lw: LW * 0.45 });
      ln(c, [0, -0.15, 0.0, 0.2], LW * 0.5, "rgba(0,0,0,.25)"); circ(c, -0.03, 0.04, 0.06); c.fillStyle = hs(h2 + 40, 40, 80); c.fill(); c.restore();
      c.beginPath(); c.moveTo(-0.19, -0.15); c.lineTo(0.19, -0.15); c.lineTo(0.22, 0.2); c.lineTo(-0.22, 0.2); c.closePath(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    } else if (w === "box") {
      var cc = hs(32, 42, 58);
      c.beginPath(); c.moveTo(-0.27, -0.12); c.lineTo(-0.2, -0.2); c.lineTo(0.3, -0.2); c.lineTo(0.27, -0.12); c.closePath(); fi(c, hs(32, 42, 68), LW);
      ART.rrect(c, -0.27, -0.12, 0.54, 0.3, 0.015); fi(c, cc, LW);
      ART.rrect(c, -0.27, -0.12, 0.54, 0.3, 0.015); shade(c, LW, 0.1, -0.2, 0.3, 0.4, -0.8, 0.14);
      c.fillStyle = hs(40, 30, 82); c.fillRect(-0.04, -0.2, 0.08, 0.08); c.fillRect(-0.04, -0.12, 0.08, 0.3); c.strokeStyle = INK; c.lineWidth = LW * 0.5; c.strokeRect(-0.04, -0.12, 0.08, 0.3);
      c.fillStyle = "#f1ead6"; c.fillRect(0.08, 0.0, 0.13, 0.09); c.lineWidth = LW * 0.5; c.strokeRect(0.08, 0.0, 0.13, 0.09); ln(c, [0.1, 0.04, 0.19, 0.04], LW * 0.5);
    } else if (w === "cup") {
      var mug = k % 2;
      if (mug) { c.beginPath(); c.arc(0.075, 0.02, 0.04, -1.3, 1.3); c.lineWidth = 0.035; c.strokeStyle = INK; c.stroke(); c.lineWidth = 0.015; c.strokeStyle = hs(h, 30, 82); c.stroke(); }
      c.beginPath(); c.moveTo(-0.065, -0.07); c.lineTo(0.065, -0.07); c.lineTo(0.052, 0.085); c.lineTo(-0.052, 0.085); c.closePath(); fi(c, mug ? hs(h, 38, 66) : "#f3eee0", LW);
      if (!mug) { c.beginPath(); c.moveTo(-0.06, -0.01); c.lineTo(0.06, -0.01); c.lineTo(0.055, 0.05); c.lineTo(-0.055, 0.05); c.closePath(); fi(c, hs(h, 40, 52), LW * 0.6); }
      ell(c, 0, -0.07, 0.065, 0.016); fi(c, mug ? "#4a2c1c" : "#d9d0bc", LW * 0.7);
      ln(c, [-0.02, -0.1, 0.02, -0.15, -0.01, -0.2, 0.03, -0.25], LW * 0.6, "rgba(255,255,255,.7)");
    } else if (w === "bread") {
      c.save(); if (k % 2 === 0) {
        c.rotate(-0.25); c.beginPath(); c.moveTo(-0.3, 0); c.bezierCurveTo(-0.3, -0.09, 0.3, -0.09, 0.3, 0); c.bezierCurveTo(0.3, 0.09, -0.3, 0.09, -0.3, 0); fi(c, hs(34, 62, 56), LW);
        c.beginPath(); c.moveTo(-0.3, 0); c.bezierCurveTo(-0.3, -0.09, 0.3, -0.09, 0.3, 0); c.bezierCurveTo(0.3, 0.09, -0.3, 0.09, -0.3, 0); shade(c, LW, -0.4, 0.01, 0.8, 0.2, -0.3, 0.2);
        for (i = 0; i < 5; i++) { var bx = -0.2 + i * 0.1; c.beginPath(); c.moveTo(bx, 0.03); c.quadraticCurveTo(bx + 0.03, -0.07, bx + 0.08, -0.05); c.quadraticCurveTo(bx + 0.05, 0.0, bx, 0.03); fi(c, hs(40, 70, 74), LW * 0.5); }
      } else {
        c.beginPath(); c.ellipse(0, 0, 0.17, 0.12, 0, 0, 6.2832); fi(c, hs(34, 62, 56), LW);
        c.beginPath(); c.ellipse(0, 0, 0.17, 0.12, 0, 0, 6.2832); shade(c, LW, 0.0, -0.2, 0.3, 0.4, -0.8, 0.2);
        for (i = -1; i <= 1; i++) ln(c, [i * 0.06 - 0.03, -0.06, i * 0.06 + 0.04, 0.05], LW * 0.8, hs(40, 70, 76));
      } c.restore();
    } else if (w === "phone") {
      ART.rrect(c, -0.05, -0.09, 0.1, 0.18, 0.02); fi(c, "#2a2d34", LW * 0.8);
      ART.rrect(c, -0.04, -0.075, 0.08, 0.14, 0.012); c.fillStyle = hs(200, 50, 68); c.fill(); ln(c, [-0.03, -0.05, 0.0, -0.07], LW * 0.5, "rgba(255,255,255,.7)");
    } else if (w === "basket") {
      var sc = hs(38, 48, 54);
      c.beginPath(); c.moveTo(-0.27, -0.08); c.bezierCurveTo(-0.28, -0.4, 0.28, -0.4, 0.27, -0.08); c.lineWidth = LW * 2.2; c.strokeStyle = INK; c.stroke();
      c.lineWidth = LW * 1; c.strokeStyle = hs(38, 50, 66); c.stroke();
      var fr = [[0, 60, 46], [28, 80, 52], [95, 45, 40], [50, 75, 55]];
      for (i = 0; i < 5; i++) { var q2 = fr[(i + k) % 4]; circ(c, -0.18 + i * 0.09, -0.12 - (i % 2) * 0.03, 0.05); fi(c, hs(q2[0], q2[1], q2[2]), LW * 0.7); }
      c.beginPath(); c.moveTo(-0.29, -0.08); c.bezierCurveTo(-0.27, 0.22, 0.27, 0.22, 0.29, -0.08); c.closePath(); fi(c, sc, LW);
      c.save(); c.clip(); c.strokeStyle = "rgba(60,30,8,.5)"; c.lineWidth = LW * 0.5;
      for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-0.3, -0.04 + i * 0.05); c.quadraticCurveTo(0, 0.0 + i * 0.05 + 0.05, 0.3, -0.04 + i * 0.05); c.stroke(); }
      for (i = 0; i < 9; i++) ln(c, [-0.24 + i * 0.06, -0.05, -0.24 + i * 0.06 + 0.01, 0.2], LW * 0.4, "rgba(60,30,8,.35)");
      c.fillStyle = "rgba(40,20,8,.16)"; c.fillRect(0.06, -0.1, 0.3, 0.4); c.restore();
      ell(c, 0, -0.08, 0.29, 0.04); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    } else if (w === "tray") {
      ell(c, 0, 0.03, 0.36, 0.06); fi(c, hs(210, 8, 66), LW);
      ell(c, 0, 0.025, 0.31, 0.04); c.fillStyle = hs(210, 8, 78); c.fill();
      var tk = [-0.17, 0.0, 0.17];
      for (i = 0; i < 3; i++) {
        var tx = tk[i];
        if ((i + k) % 2 === 0) { c.beginPath(); c.moveTo(tx - 0.07, -0.06); c.lineTo(tx + 0.07, -0.06); c.quadraticCurveTo(tx + 0.07, 0.03, tx, 0.04); c.quadraticCurveTo(tx - 0.07, 0.03, tx - 0.07, -0.06); fi(c, hs(h2, 30, 70), LW * 0.8); ell(c, tx, -0.06, 0.07, 0.015); fi(c, hs(35, 70, 55), LW * 0.5); }
        else { circ(c, tx, -0.04, 0.065); fi(c, hs(40, 55, 78), LW * 0.8); ln(c, [tx - 0.03, -0.05, tx + 0.03, -0.07], LW * 0.5, "rgba(120,70,20,.6)"); }
      }
      ln(c, [-0.1, -0.1, -0.07, -0.16, -0.1, -0.22], LW * 0.5, "rgba(255,255,255,.7)");
    } else if (w === "newspaper") {
      c.beginPath(); c.moveTo(-0.21, -0.25); c.lineTo(0, -0.22); c.lineTo(0.21, -0.26); c.lineTo(0.21, 0.24); c.lineTo(0, 0.27); c.lineTo(-0.21, 0.23); c.closePath(); fi(c, hs(44, 28, 84), LW);
      c.save(); c.clip(); c.fillStyle = "rgba(40,20,8,.1)"; c.fillRect(0, -0.3, 0.3, 0.6);
      c.fillStyle = "#3a3126"; c.fillRect(-0.17, -0.19, 0.15, 0.045); c.fillRect(0.04, -0.2, 0.13, 0.04);
      c.fillStyle = "rgba(60,50,40,.35)"; c.fillRect(-0.17, -0.1, 0.12, 0.1);
      for (i = 0; i < 9; i++) { ln(c, [-0.17, -0.12 + i * 0.037, -0.03, -0.12 + i * 0.037], LW * 0.4, "rgba(40,30,20,.5)", "butt"); ln(c, [0.04, -0.13 + i * 0.037, 0.17, -0.13 + i * 0.037], LW * 0.4, "rgba(40,30,20,.5)", "butt"); }
      c.restore(); ln(c, [0, -0.22, 0, 0.27], LW * 0.6, "rgba(0,0,0,.4)");
    } else if (w === "ladle") {
      c.save(); c.rotate(-0.45);
      seg(c, -0.32, 0, 0.22, 0, 0.055, INK); seg(c, -0.32, 0, 0.22, 0, 0.032, hs(28, 40, 46));
      c.beginPath(); c.arc(0.3, 0.015, 0.075, 0, 6.2832); fi(c, hs(210, 8, 64), LW); c.beginPath(); c.arc(0.3, 0.015, 0.05, 0, 6.2832); c.fillStyle = hs(210, 8, 38); c.fill(); c.restore();
    } else if (w === "fruit") {
      var fk = k % 3, fcol = fk === 0 ? [4, 62, 46] : fk === 1 ? [26, 80, 54] : [92, 50, 46];
      circ(c, 0, 0.02, 0.09); fi(c, hs(fcol[0], fcol[1], fcol[2]), LW * 0.9);
      circ(c, 0, 0.02, 0.09); shade(c, LW, 0.02, -0.1, 0.2, 0.25, -0.8, 0.18);
      circ(c, -0.035, -0.015, 0.02); c.fillStyle = "rgba(255,255,255,.55)"; c.fill();
      ln(c, [0, -0.06, 0.01, -0.12], LW * 1.1); ell(c, 0.04, -0.1, 0.04, 0.02, -0.5); fi(c, "#5d8a3c", LW * 0.6);
    } else if (w === "book") {
      var bkc = hs(h2, 34, 40), bkd = hs(h2, 36, 30);
      ART.rrect(c, -0.15, -0.2, 0.31, 0.4, 0.02); fi(c, "#efe7d0", LW);
      ART.rrect(c, -0.17, -0.2, 0.31, 0.4, 0.02); fi(c, bkc, LW);
      ART.rrect(c, -0.17, -0.2, 0.31, 0.4, 0.02); shade(c, LW, 0.0, -0.3, 0.3, 0.6, 0, 0.14);
      ART.rrect(c, -0.17, -0.2, 0.05, 0.4, 0.01); fi(c, bkd, LW * 0.8);
      ln(c, [-0.07, -0.1, 0.07, -0.1], LW * 0.7, "rgba(255,255,255,.55)"); ln(c, [-0.07, -0.05, 0.03, -0.05], LW * 0.6, "rgba(255,255,255,.45)");
    } else if (w === "knife") {
      c.beginPath(); c.moveTo(0.0, -0.03); c.lineTo(0.3, -0.035); c.quadraticCurveTo(0.34, 0.0, 0.3, 0.035); c.lineTo(0.0, 0.03); c.closePath(); fi(c, "#cfd3d6", LW * 0.9);
      ln(c, [0.02, -0.012, 0.28, -0.015], LW * 0.5, "rgba(255,255,255,.8)");
      ART.rrect(c, -0.15, -0.032, 0.16, 0.064, 0.03); fi(c, hs(28, 50, 34), LW * 0.9);
    } else if (w === "ball") {
      circ(c, 0, 0, 0.17); fi(c, "#f3efe2", LW);
      c.save(); circ(c, 0, 0, 0.17); c.clip(); c.lineWidth = 0.05; c.strokeStyle = hs(h, 55, 52); c.beginPath(); c.arc(-0.12, -0.1, 0.24, -0.2, 1.6); c.stroke(); c.strokeStyle = hs(h + 140, 45, 55); c.beginPath(); c.arc(0.2, 0.1, 0.22, 2.6, 4.5); c.stroke();
      c.fillStyle = "rgba(52,36,64,.14)"; c.fillRect(0.05, -0.2, 0.2, 0.4); c.restore();
      circ(c, 0, 0, 0.17); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    } else if (w === "guitar") {
      var gw = hs(28, 58, 46);
      circ(c, -0.13, 0, 0.21); fi(c, gw, LW); circ(c, 0.13, 0, 0.15); fi(c, gw, LW);
      circ(c, 0.0, 0, 0.14); c.fillStyle = gw; c.fill();
      circ(c, -0.13, 0, 0.21); shade(c, LW, -0.1, -0.3, 0.4, 0.6, 0, 0.13);
      circ(c, -0.06, 0, 0.055); fi(c, "#2a1c14", LW * 0.7);
      ART.rrect(c, -0.2, 0.09, 0.14, 0.035, 0.01); fi(c, hs(28, 40, 24), LW * 0.6);
      ART.rrect(c, 0.2, -0.04, 0.72, 0.08, 0.01); fi(c, hs(26, 40, 26), LW * 0.8);
      ART.rrect(c, 0.9, -0.06, 0.15, 0.12, 0.02); fi(c, hs(28, 45, 30), LW * 0.8);
      ln(c, [-0.06, 0, 0.92, 0], LW * 0.35, "rgba(240,235,220,.8)");
      for (i = 0; i < 5; i++) ln(c, [0.32 + i * 0.12, -0.04, 0.32 + i * 0.12, 0.04], LW * 0.35, INK, "butt", 0.5);
    } else if (w === "binoc") {
      ART.rrect(c, -0.03, -0.07, 0.3, 0.14, 0.03); fi(c, "#3a3f46", LW);
      ART.rrect(c, 0.0, -0.075, 0.18, 0.025, 0.01); fi(c, "#2c3036", LW * 0.7);
      ell(c, 0.27, 0, 0.035, 0.085); fi(c, "#1d242e", LW * 0.8); ln(c, [0.0, -0.025, 0.2, -0.025], LW * 0.5, "rgba(255,255,255,.4)");
    } else if (w === "bottle") {
      var bc2 = [[110, 40, 32], [28, 55, 32], [205, 40, 42]][k % 3];
      c.beginPath(); c.moveTo(-0.045, 0.17); c.lineTo(-0.045, -0.03); c.quadraticCurveTo(-0.045, -0.06, -0.022, -0.09); c.lineTo(-0.022, -0.15); c.lineTo(0.022, -0.15); c.lineTo(0.022, -0.09); c.quadraticCurveTo(0.045, -0.06, 0.045, -0.03); c.lineTo(0.045, 0.17); c.closePath(); fi(c, hs(bc2[0], bc2[1], bc2[2]), LW * 0.9);
      c.fillStyle = hs(45, 30, 84); c.fillRect(-0.045, 0.03, 0.09, 0.07); c.strokeStyle = INK; c.lineWidth = LW * 0.5; c.strokeRect(-0.045, 0.03, 0.09, 0.07);
      ln(c, [-0.03, -0.02, -0.03, 0.15], LW * 0.5, "rgba(255,255,255,.5)"); c.fillStyle = hs(40, 60, 50); c.fillRect(-0.024, -0.17, 0.048, 0.03); c.strokeRect(-0.024, -0.17, 0.048, 0.03);
    }
  }

  // ---------- 본체 ----------
  ART.types.char = function (ctx, o) {
    var u = o.r || 34, L = look(o), LW = Math.max(1.0, u * 0.03) / u;
    var kid = u < 42, ks = kid ? 0.86 : 1, hsc = kid ? 1.04 : 0.78;
    if (kid) { if (L.hc[1] < 10) L.hc = HAIR[(o.k | 0) % 6]; L.age = 0; L.beard = 0; L.jaw = 1.25; L.hw = 1.08; L.ns *= 0.6; L.b = Math.min(L.b, 0.98) * 0.92; if (L.hstyle === 2 || L.hstyle === 7) L.hstyle = L.female ? 4 : 0; LW /= ks; }
    var s = o.s | 0, p = o.p | 0, e = o.e | 0, v = o.v | 0, w = ITEMS[o.w] ? o.w : null;
    var lum = clamp(o.l || 52, 40, 60), b = L.b;
    var skin = hs(L.skin[0], L.skin[1], L.skin[2]), skinD = hs(L.skin[0] - 2, L.skin[1], L.skin[2] - 13), skinL = hs(L.skin[0], L.skin[1] - 5, L.skin[2] + 6);
    var hc = hs(L.hc[0], L.hc[1], L.hc[2]), hcD = hs(L.hc[0], L.hc[1], L.hc[2] - 9), hcL = hs(L.hc[0], L.hc[1] * 0.8, L.hc[2] + 14);
    var top = hs(o.h, 32, lum - 2), topD = hs(o.h, 34, lum - 13), topL = hs(o.h, 30, lum + 7);
    var pants = hs(o.h2, 24, 33), pantsD = hs(o.h2, 26, 24), pantsL = hs(o.h2, 22, 42);
    var shoe = hs(L.shoe[0], L.shoe[1], L.shoe[2]), shoeL = L.shoe[2] > 60 ? hs(0, 0, 70) : hs(L.shoe[0], L.shoe[1], L.shoe[2] + 14);
    var legCol = s === 3 ? skin : pants, legD = s === 3 ? skinD : pantsD;
    var T = 0.64, L1 = 0.4, L2 = 0.38, K1 = kid ? 0.43 : 0.5, K2 = kid ? 0.43 : 0.5;
    var k = o.k | 0;

    // ----- 자세 -----
    var hip = [0, -1.04], lean = 0, tilt = 0, g0 = [-0.17, 0, 0, 0], g1 = [0.17, 0, 0, 0];
    var hL = [-0.38, -0.92], hR = [0.38, -0.93], pL = [-1.4, -1.2], pR = [1.4, -1.2], tL = "relax", tR = "relax", frL = false, frR = false;
    var item = null, sit = false, headDx = 0;
    var kind = w ? ITEMS[w].kind : null;
    var big2 = false;
    if (p === 0) { hip[0] = ((k >> 3) % 3 - 1) * 0.03; g0[0] = -0.18 + hip[0]; g1[0] = 0.16 + hip[0]; if (k % 4 === 0) { hL = [-0.3, -1.12]; pL = [-1.3, -1.25]; tL = "fist"; frL = true; } tilt = ((k >> 5) % 3 - 1) * 0.04; }
    if (p === 1) { lean = 0.07; hip[0] = 0.02; g0 = [-0.34, 0, 0.5, 0]; g1 = [0.38, 0, 0, 0]; hL = [0.4, -1.12]; pL = [0.5, -0.8]; hR = [0.08, -0.95]; pR = [-0.4, -1.3]; frL = true; tL = "relax"; tilt = 0.03; hip[1] = -1.03; }
    if (p === 2) { big2 = true; lean = -0.04; g0 = [-0.17, 0, 0, 0]; g1 = [0.17, 0, 0, 0]; }
    if (p === 3) { lean = -0.02; hR = [0.52, -2.2]; pR = [1.3, -1.75]; tR = "open"; frR = true; tilt = -0.07; }
    if (p === 4) { lean = 0.03; hR = [1.0, -1.66]; pR = [0.7, -1.35]; tR = "point"; frR = true; hL = [-0.3, -1.1]; pL = [-1.4, -1.35]; tL = "fist"; frL = true; g0 = [-0.2, 0, 0, 0]; g1 = [0.22, 0, 0, 0]; tilt = 0.04; }
    if (p === 5) { lean = -0.05; hip[0] = -0.02; hR = [0.4, -0.95]; pR = [1.2, -1.1]; tR = "grip"; frR = false; hL = [-0.34, -0.93]; if (k % 2) { hL = [-0.3, -1.12]; pL = [-1.4, -1.25]; tL = "fist"; frL = true; } }
    if (p === 6) { sit = true; hip = [-0.08, -0.56]; g0 = [0.46, 0, 0, 0]; g1 = [0.72, 0, 0, 0]; lean = 0.02; hL = [0.2, -0.66]; pL = [-0.2, -0.95]; hR = [0.5, -0.68]; pR = [0.85, -0.9]; frL = true; frR = true; tL = "relax"; tR = "relax"; }
    if (p === 7) { lean = -0.05; hR = [0.68, -2.32]; pR = [1.3, -1.9]; tR = "grip"; frR = true; hL = [-0.55, -1.4]; pL = [-1.4, -1.6]; tL = "open"; frL = true; tilt = -0.06; g0 = [-0.2, 0, 0, 0]; g1 = [0.2, 0, 0, 0]; }
    if (p === 8) { lean = 0.09; hip[0] = -0.04; g0 = [-0.24, 0, 0, 0]; g1 = [0.24, 0, 0, 0]; hR = [0.66, -1.22]; pR = [0.8, -0.8]; tR = "grip"; frR = true; hL = [0.46, -1.36]; pL = [0.1, -0.9]; tL = "grip"; frL = true; tilt = 0.05; }
    if (p === 9) { lean = 0.03; hR = [0.24, -1.73]; pR = [0.95, -1.4]; tR = "fist"; frR = true; hL = [0.0, -1.27]; pL = [-0.6, -1.05]; tL = "relax"; frL = true; tilt = 0.05; }
    if (p === 10) w = "rod"; else if (p === 11) w = "book"; else if (p === 14) w = "guitar"; else if (p === 15) w = "binoc"; else if (p === 16) w = "shovel"; else if (p === 12 && w !== "knife") w = "fish";
    var sp = null, hurry = false, gsit = false, itm2 = null;
    if (p === 10) { lean = 0.05; g0 = [-0.22, 0, 0, 0]; g1 = [0.26, 0, 0, 0]; hR = [0.42, -1.12]; pR = [0.2, -0.85]; tR = "grip"; hL = [0.8, -1.365]; pL = [0.55, -0.98]; tL = "grip"; frL = frR = true; tilt = 0.04; sp = { t: "rod", x: 0.42, y: -1.12, a: -0.58 }; }
    if (p === 11) { gsit = true; hip = [-0.3, -0.11]; lean = -0.1; g0 = [0.7, -0.2, -1.6, 0, -0.1]; g1 = [0.95, -0.2, -1.6, 0, -0.1]; hR = [0.22, -0.78]; pR = [0.0, -0.3]; tR = "grip"; hL = [0.04, -0.86]; pL = [-0.3, -0.45]; tL = "grip"; frL = frR = true; tilt = 0.12; itm2 = { cx: 0.14, cy: -0.84, rot: -0.15 }; }
    if (p === 12) { hip = [-0.2, -0.5]; lean = 0.17; g0 = [0.1, 0, 0, 0]; g1 = [0.36, 0, 0, 0]; hR = [0.62, -0.38]; pR = [0.3, -0.35]; tR = "grip"; hL = [0.92, -0.34]; pL = [0.5, -0.2]; tL = "grip"; frL = frR = true; tilt = 0.08; itm2 = { cx: 0.76, cy: -0.4, rot: 0.04 }; if (w === "knife") { hR = [0.62, -0.42]; hL = [0.95, -0.26]; tL = "relax"; itm2 = { cx: 0.62, cy: -0.42, rot: 1.05 }; sp = { t: "fishlow", x: 0.92, y: -0.1 }; } }
    if (p === 13) { lean = -0.04; g0 = [-0.2, 0, 0, 0]; g1 = [0.2, 0, 0, 0]; hL = [0.3, -2.28]; hR = [0.62, -2.26]; pL = [-0.15, -1.75]; pR = [0.95, -1.75]; tL = tR = "open"; frL = frR = true; tilt = -0.07; itm2 = { cx: 0.46, cy: -2.45, rot: 0 }; }
    if (p === 14) { lean = 0.0; g0 = [-0.2, 0, 0, 0]; g1 = [0.22, 0, 0, 0]; hR = [0.3, -0.9]; pR = [-0.1, -0.95]; tR = "relax"; hL = [1.0, -1.17]; pL = [0.6, -0.9]; tL = "grip"; frL = frR = true; tilt = 0.06; itm2 = { cx: 0.3, cy: -0.82, rot: -0.45 }; }
    if (p === 15) { lean = 0.02; hL = [0.3, -1.76]; hR = [0.27, -1.95]; pL = [-0.05, -1.35]; pR = [0.6, -1.55]; tL = tR = "grip"; frL = frR = true; tilt = -0.04; itm2 = { cx: 0.2, cy: -1.87, rot: 0 }; }
    if (p === 16) { lean = 0.12; g0 = [-0.28, 0, 0, 0]; g1 = [0.22, 0, 0, 0]; hL = [0.3, -1.21]; pL = [-0.05, -1.0]; hR = [0.55, -0.78]; pR = [0.25, -0.55]; tL = tR = "grip"; frL = frR = true; tilt = 0.06; sp = { t: "shovel", x: 0.1, y: -1.55, a: 1.04, len: 1.8 }; }
    if (p === 17) { lean = 0.15; hip[1] = -1.06; g0 = [-0.7, -0.26, 0.9, 0]; g1 = [0.55, 0, 0, 0]; hL = [0.55, -1.42]; pL = [0.05, -1.1]; hR = [-0.4, -1.3]; pR = [-0.55, -1.0]; tL = tR = "fist"; frL = true; frR = false; tilt = 0.05; }
    if (kid && !sit && !gsit && p !== 12) hip[1] += 0.08;
    var S = [hip[0] + lean, hip[1] - T * Math.sqrt(1 - Math.min(0.5, (lean / T) * (lean / T)))];
    var ang = Math.asin(clamp(lean / T, -0.6, 0.6));
    var cosA = Math.cos(ang), sinA = Math.sin(ang);
    function tw(lx, ly) { return [hip[0] + lx * cosA - ly * sinA, hip[1] + lx * sinA + ly * cosA]; }

    // 물건 배치
    if (w && p < 10) {
      if (big2 || (kind === "big" && (p === 0 || p === 1 || p === 3 || p === 4 || p === 6 || p === 9 || p === 5 || (p === 8 && w !== "wok")))) {
        var cx = S[0] + 0.34, cy = S[1] + (sit ? 0.38 : 0.45), hw = ITEMS[w].hw;
        if (w === "wok") { hw = 0.3; }
        item = { cx: cx, cy: cy, rot: 0 };
        hL = [cx - hw, cy + 0.04]; hR = [cx + hw, cy + 0.04]; pL = [cx - hw - 0.3, cy + 0.6]; pR = [cx + hw + 0.3, cy + 0.6]; tL = tR = "grip"; frL = frR = true;
        if (w === "fish") { item.rot = -0.05; hL = [cx - 0.16, cy + 0.07]; hR = [cx + 0.2, cy + 0.04]; }
        if (w === "newspaper") { item.cy = S[1] + 0.05; hL = [cx - 0.2, item.cy + 0.12]; hR = [cx + 0.2, item.cy + 0.12]; pL = [cx - 0.5, item.cy + 0.7]; pR = [cx + 0.5, item.cy + 0.7]; item.cx = cx - 0.03; }
        if (w === "tray") { hL = [cx - 0.28, cy + 0.08]; hR = [cx + 0.28, cy + 0.08]; }
      } else if (p === 2 && kind !== "big") {
        var cx2 = S[0] + 0.36, cy2 = S[1] + 0.52, hw2 = ITEMS[w].hw; item = { cx: cx2, cy: cy2, rot: 0 };
        if (w === "bread") item.rot = -0.1;
        hL = [cx2 - hw2, cy2 + 0.04]; hR = [cx2 + hw2, cy2 + 0.04]; pL = [cx2 - 0.5, cy2 + 0.7]; pR = [cx2 + 0.5, cy2 + 0.7]; tL = tR = "grip"; frL = frR = true;
        if (kind === "hang") { item.cy = cy2 + 0.05; }
      } else if (p === 7) {
        var gg = ITEMS[w].g, rr7 = w === "fish" ? -PI / 2 + 0.12 : -0.12;
        item = { rot: rr7, hand: "R" };
        if (kind === "hang") item.rot = 0;
        if (w === "wok" || w === "tray") { item.rot = 0; }
      } else if (p === 8) {
        if (w === "wok") { item = { rot: 0.1, hand: "R" }; }
      } else if (p === 9 && kind !== "big") { item = { rot: -0.35, hand: "R" }; }
      else if (p === 5 || p === 0 || p === 1 || p === 3 || p === 4 || p === 6) {
        var hand = (p === 3 || p === 4) ? "L" : "R";
        if (kind === "hang") {
          if (hand === "R") { hR = [S[0] + 0.12, S[1] + 0.7]; if (p === 5) hR = [0.4, -0.95]; pR = [1.4, -1.1]; tR = "grip"; frR = !sit; if (sit) hR = [0.55, -0.85]; item = { rot: 0.05, hand: "R" }; }
          else { hL = [-0.38, -0.95]; pL = [-1.4, -1.1]; tL = "grip"; item = { rot: -0.05, hand: "L" }; }
        } else {
          if (hand === "R") { hR = [S[0] + 0.28, S[1] + 0.34]; pR = [S[0] + 0.7, S[1] + 0.8]; tR = "grip"; frR = true; item = { rot: w === "bread" || w === "ladle" ? -0.5 : 0, hand: "R" }; if (w === "bottle") item.rot = 0.0; }
          else { hL = [S[0] - 0.28, S[1] + 0.34]; pL = [S[0] - 0.7, S[1] + 0.8]; tL = "grip"; frL = true; item = { rot: 0, hand: "L" }; }
        }
      }
      if (item && item.hand) {
        var g = ITEMS[w].g, rt = item.rot, hnd = item.hand === "R" ? hR : hL;
        item.cx = hnd[0] - (g[0] * Math.cos(rt) - g[1] * Math.sin(rt)); item.cy = hnd[1] - (g[0] * Math.sin(rt) + g[1] * Math.cos(rt));
      }
    }
    if (p === 8 && !(w === "wok")) { /* 국자 */ }

    // ----- 그림자 -----
    var gcx = (g0[0] + g1[0]) / 2 + (sit ? 0.0 : 0), gw = sit ? 0.7 : 0.5;
    ctx.save(); ctx.scale(u * ks, u * ks); ctx.lineJoin = "round"; ctx.lineCap = "round";
    if (gsit) { gw = 0.95; gcx = 0.2; } ell(ctx, sit ? 0.4 : gcx + 0.03, 0.02, gw, 0.11); ctx.fillStyle = "rgba(30,18,8,.2)"; ctx.fill();

    if (sit) {
      var sx0 = hip[0] - 0.02;
      ln(ctx, [sx0 - 0.17, -0.5, sx0 - 0.24, 0], LW * 2.2 + 0.06, INK); ln(ctx, [sx0 + 0.17, -0.5, sx0 + 0.24, 0], LW * 2.2 + 0.06, INK);
      ln(ctx, [sx0 - 0.17, -0.5, sx0 - 0.24, 0], 0.055, hs(28, 35, 38)); ln(ctx, [sx0 + 0.17, -0.5, sx0 + 0.24, 0], 0.055, hs(28, 35, 38));
      ell(ctx, sx0, -0.5, 0.3, 0.07); fi(ctx, hs(30, 38, 48), LW); ell(ctx, sx0, -0.52, 0.25, 0.04); ctx.fillStyle = hs(30, 38, 56); ctx.fill();
    }

    var T0 = tw(0, -T);
    var hcx = T0[0] + (sit ? 0.03 : 0.0) + sinA * -0.33, hcy = T0[1] - 0.33 * cosA;
    hcx = T0[0] + 0.38 * hsc * 0.92 * sinA + headDx; hcy = T0[1] - 0.38 * hsc * 0.92 * cosA;

    // 뒤쪽 머리/후드
    var hr = 0.285 * L.hw, hy = 0.31;
    function headT(fn) { ctx.save(); ctx.translate(hcx, hcy); ctx.rotate(tilt + ang * 0.3); ctx.scale(hsc, hsc); fn(); ctx.restore(); }
    if (s === 5 && !L.coat) {  // 후드 뭉치
      ctx.save(); var hdp = tw(0, -T - 0.04); ctx.translate(hdp[0], hdp[1]); ctx.rotate(ang);
      ctx.beginPath(); ctx.moveTo(-0.26 * b, 0.02); ctx.bezierCurveTo(-0.3 * b, -0.2, -0.14, -0.26, 0, -0.22); ctx.bezierCurveTo(0.14, -0.26, 0.3 * b, -0.2, 0.26 * b, 0.02); ctx.closePath(); fi(ctx, topD, LW); ctx.restore();
    }
    if (L.hstyle === 3 || L.hstyle === 6 || L.hstyle === 4) {
      headT(function () {
        if (L.hstyle === 3) {
          ctx.beginPath(); ctx.moveTo(-hr - 0.05, -0.1); ctx.bezierCurveTo(-hr - 0.14, 0.25, -hr - 0.12, 0.55, -hr - 0.04, 0.66); ctx.lineTo(hr + 0.05, 0.64); ctx.bezierCurveTo(hr + 0.14, 0.55, hr + 0.14, 0.25, hr + 0.05, -0.1); ctx.closePath(); fi(ctx, hcD, LW);
          ctx.beginPath(); ctx.moveTo(-hr - 0.05, -0.1); ctx.bezierCurveTo(-hr - 0.14, 0.25, -hr - 0.12, 0.55, -hr - 0.04, 0.66); ctx.lineTo(hr + 0.05, 0.64); ctx.bezierCurveTo(hr + 0.14, 0.55, hr + 0.14, 0.25, hr + 0.05, -0.1); ctx.closePath(); shade(ctx, LW, 0.0, -0.3, 0.5, 1.2, -0.9, 0.12);
        } else if (L.hstyle === 6) {
          ctx.beginPath(); ctx.moveTo(-hr - 0.05, -0.12); ctx.bezierCurveTo(-hr - 0.1, 0.1, -hr - 0.05, 0.28, -hr + 0.03, 0.34); ctx.lineTo(hr - 0.03, 0.34); ctx.bezierCurveTo(hr + 0.05, 0.28, hr + 0.1, 0.1, hr + 0.05, -0.12); ctx.closePath(); fi(ctx, hcD, LW);
        } else { circ(ctx, -0.02, -hy - 0.12, 0.125); fi(ctx, hcD, LW); circ(ctx, -0.02, -hy - 0.12, 0.125); shade(ctx, LW, 0.0, -0.6, 0.3, 0.5, -0.9, 0.15); ln(ctx, [-0.1, -hy - 0.16, 0.05, -hy - 0.19], LW * 0.5, hcL); }
      });
    }

    // ----- 다리 -----
    function hipPt(side) { var q = tw(side * 0.12 * b, 0.0); return q; }
    function leg(side, gnd) {
      var hp = hipPt(side), ax = gnd[0] - 0.02, ay = gnd[4] != null ? gnd[4] : gnd[1] - 0.1 - gnd[2] * 0.25;
      var kk = ik(hp[0], hp[1], ax, ay, K1, K2, hp[0] + 1.2, hp[1] - 0.1);
      var w1 = 0.16 * b, w2 = 0.125 * b;
      seg(ctx, hp[0], hp[1], kk[0], kk[1], w1 + LW * 2, INK); seg(ctx, kk[0], kk[1], kk[2], kk[3], w2 + LW * 2, INK);
      seg(ctx, hp[0], hp[1], kk[0], kk[1], w1, legCol); seg(ctx, kk[0], kk[1], kk[2], kk[3], w2, legCol);
      // 음영 (오른쪽)
      seg(ctx, hp[0] + 0.05 * b, hp[1], kk[0] + 0.05 * b, kk[1], w1 * 0.3, legD, "round"); seg(ctx, kk[0] + 0.04 * b, kk[1], kk[2] + 0.04 * b, kk[3], w2 * 0.3, legD, "round");
      // 무릎 주름
      if (s !== 3) { var kx = kk[0], ky = kk[1]; ln(ctx, [kx - 0.06, ky - 0.04, kx - 0.01, ky - 0.01, kx + 0.05, ky - 0.04], LW * 0.5, INK, "round", 0.55); ln(ctx, [kx - 0.05, ky + 0.04, kx, ky + 0.07, kx + 0.05, ky + 0.04], LW * 0.5, INK, "round", 0.4); }
      // 발목 단
      var ex = kk[2], ey = kk[3];
      if (s === 3 && L.sock) { var ux = ex - kk[0], uy = ey - kk[1], ul = Math.hypot(ux, uy) || 1; ux /= ul; uy /= ul; seg(ctx, ex - ux * 0.12, ey - uy * 0.12, ex, ey, w2 + LW * 2, INK, "butt"); seg(ctx, ex - ux * 0.11, ey - uy * 0.11, ex, ey, w2, hs(40, 20, 90), "butt"); }
      // 신발
      ctx.save(); ctx.translate(gnd[0] + 0.1, gnd[1]); ctx.rotate(gnd[2]); ctx.translate(-(gnd[0] + 0.1), -gnd[1]);
      var gx = ex + 0.02, gy = gnd[1];
      ctx.beginPath(); ctx.moveTo(gx - 0.09, gy - 0.14); ctx.lineTo(gx + 0.07, gy - 0.14); ctx.bezierCurveTo(gx + 0.08, gy - 0.07, gx + 0.18, gy - 0.07, gx + 0.22, gy - 0.02); ctx.bezierCurveTo(gx + 0.24, gy + 0.0, gx + 0.23, gy + 0.025, gx + 0.2, gy + 0.025); ctx.lineTo(gx - 0.1, gy + 0.025); ctx.bezierCurveTo(gx - 0.125, gy + 0.0, gx - 0.12, gy - 0.1, gx - 0.09, gy - 0.14); ctx.closePath(); fi(ctx, shoe, LW);
      ctx.beginPath(); ctx.moveTo(gx - 0.12, gy - 0.025); ctx.lineTo(gx + 0.22, gy - 0.025); ctx.lineTo(gx + 0.23, gy + 0.025); ctx.lineTo(gx - 0.11, gy + 0.025); ctx.closePath(); fi(ctx, shoeL, LW * 0.8);
      ln(ctx, [gx + 0.03, gy - 0.1, gx + 0.09, gy - 0.07], LW * 0.5, INK, "round", 0.6); ln(ctx, [gx + 0.01, gy - 0.07, gx + 0.07, gy - 0.045], LW * 0.5, INK, "round", 0.6);
      ctx.restore();
    }
    // 앞쪽 다리를 나중에 그리도록: g0 가 뒤, g1 이 앞
    leg(-1, g0); leg(1, g1);
    if (s === 6) { }

    // ----- 팔 계산 -----
    var shL = tw(-(0.3 * b - 0.04), -T + 0.1), shR = tw(0.3 * b - 0.04, -T + 0.1);
    var aL = ik(shL[0], shL[1], hL[0], hL[1], L1, L2, pL[0], pL[1]), aR = ik(shR[0], shR[1], hR[0], hR[1], L1, L2, pR[0], pR[1]);
    var sleeveD = [0.34, 0.8, 0.5, 0.18, 0.66, 0.8][s] || 0.34;
    var cuffs = (s === 1 || s === 5 || s === 4);
    var wu = 0.13 * (0.9 + b * 0.1), wf = 0.1 * (0.9 + b * 0.1);
    function arm(sh, a, hand) {
      var ex = a[0], ey = a[1], hx = a[2], hy2 = a[3];
      var l1 = Math.hypot(ex - sh[0], ey - sh[1]), l2 = Math.hypot(hx - ex, hy2 - ey);
      var sd = Math.min(sleeveD * (l1 + l2) / 0.78, l1 + l2 - 0.03);
      // 피부 (앞팔)
      seg(ctx, sh[0], sh[1], ex, ey, wu + LW * 2, INK); seg(ctx, ex, ey, hx, hy2, wf + LW * 2, INK);
      seg(ctx, sh[0], sh[1], ex, ey, wu, skin); seg(ctx, ex, ey, hx, hy2, wf, skin);
      seg(ctx, ex + 0.025, ey, hx + 0.025, hy2, wf * 0.3, skinD, "round");
      // 소매
      var px, py, pts = [sh[0], sh[1], ex, ey];
      if (sd <= l1) { px = sh[0] + (ex - sh[0]) * sd / l1; py = sh[1] + (ey - sh[1]) * sd / l1; pts = [sh[0], sh[1], px, py]; }
      else { px = ex + (hx - ex) * (sd - l1) / l2; py = ey + (hy2 - ey) * (sd - l1) / l2; pts = [sh[0], sh[1], ex, ey, px, py]; }
      var sw1 = wu * 1.1;
      circ(ctx, sh[0], sh[1], sw1 / 2 + LW); ctx.fillStyle = INK; ctx.fill();
      ln(ctx, pts, sw1 + LW * 2, INK, "butt"); circ(ctx, sh[0], sh[1], sw1 / 2); ctx.fillStyle = top; ctx.fill(); ln(ctx, pts, sw1, top, "butt");
      var off = pts.slice(); for (var q = 0; q < off.length; q += 2) off[q] += 0.04;
      ctx.save(); ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); for (q = 2; q < pts.length; q += 2) ctx.lineTo(pts[q], pts[q + 1]); ctx.lineWidth = sw1; ctx.lineCap = "butt"; ctx.lineJoin = "round"; ctx.globalAlpha = 1;
      ln(ctx, off, sw1 * 0.32, topD, "butt", 0.8); ctx.restore();
      // 팔꿈치 주름
      if (sd > l1) { ln(ctx, [ex - 0.05, ey + 0.0, ex - 0.0, ey + 0.03, ex + 0.05, ey + 0.0], LW * 0.5, INK, "round", 0.5); }
      var dx = px - (sd <= l1 ? sh[0] : ex), dy = py - (sd <= l1 ? sh[1] : ey), dl = Math.hypot(dx, dy) || 1, nx = -dy / dl, ny = dx / dl;
      if (cuffs && sd > l1 * 1.2) { seg(ctx, px - dx / dl * 0.07, py - dy / dl * 0.07, px, py, sw1 * 1.03, topD, "butt"); ln(ctx, [px - dx / dl * 0.07 - nx * sw1 / 2, py - dy / dl * 0.07 - ny * sw1 / 2, px - dx / dl * 0.07 + nx * sw1 / 2, py - dy / dl * 0.07 + ny * sw1 / 2], LW * 0.6); }
      ln(ctx, [px - nx * sw1 / 2, py - ny * sw1 / 2, px + nx * sw1 / 2, py + ny * sw1 / 2], LW);
      if (s === 2 || s === 0) { /* 소매 밑단 */ }
    }
    function handDraw(hp, a, type) {
      var hx = hp[0], hy2 = hp[1], ex = a[0], ey = a[1], dx = hx - ex, dy = hy2 - ey, dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl;
      var ang2 = Math.atan2(dy, dx), hsz = kid ? 1.05 : 1, i;
      ctx.save(); ctx.translate(hx, hy2); ctx.rotate(ang2); ctx.scale(hsz, hsz);
      function finger(x, y, len, rot, wd) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); seg(ctx, 0, 0, len, 0, wd + LW * 1.7, INK); seg(ctx, 0, 0, len, 0, wd, skin); ctx.restore(); }
      function thumb(x, y, rot, len) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); seg(ctx, 0, 0, len, 0, 0.05 + LW * 1.7, INK); seg(ctx, 0, 0, len, 0, 0.05, skin); ctx.restore(); }
      if (type === "open") {   // 벙어리장갑 + 엄지
        thumb(0.03, 0.045, 0.9, 0.07);
        ART.rrect(ctx, -0.01, -0.062, 0.19, 0.124, 0.06); fi(ctx, skin, LW * 0.9);
        ln(ctx, [0.1, -0.05, 0.17, -0.045], LW * 0.4, INK, "round", 0.55); ln(ctx, [0.1, -0.012, 0.18, -0.01], LW * 0.4, INK, "round", 0.55); ln(ctx, [0.1, 0.025, 0.17, 0.025], LW * 0.4, INK, "round", 0.55);
      } else if (type === "point") {
        ell(ctx, 0.05, 0.01, 0.07, 0.06); fi(ctx, skin, LW * 0.9);
        finger(0.08, -0.025, 0.2, -0.05, 0.042);
        for (i = 0; i < 3; i++) { circ(ctx, 0.095, 0.0 + i * 0.03, 0.022); fi(ctx, skin, LW * 0.5); }
        thumb(0.0, 0.05, 0.7, 0.06);
      } else if (type === "fist" || type === "grip") {
        var gr = type === "grip" ? 0.07 : 0.08;
        ell(ctx, 0.05, 0, gr, gr * 0.9); fi(ctx, skin, LW * 0.9);
        for (i = 0; i < 4; i++) { ell(ctx, 0.085, -0.06 + i * 0.04, 0.034, 0.024, 0); fi(ctx, skin, LW * 0.55); }
        thumb(-0.01, 0.055, type === "grip" ? 0.2 : -0.35, 0.075);
      } else {   // relax
        ell(ctx, 0.06, 0, 0.075, 0.058); fi(ctx, skin, LW * 0.9);
        finger(0.1, -0.012, 0.06, 0.12, 0.036); finger(0.1, 0.018, 0.06, 0.3, 0.036);
        thumb(0.02, 0.05, 0.9, 0.06);
      }
      ctx.restore();
    }

    // 몸통 전에 그려지는 팔
    if (!frL) arm(shL, aL, hL);
    if (!frR) arm(shR, aR, hR);

    // ----- 목 + 몸통 -----
    ctx.save(); ctx.translate(hip[0], hip[1]); ctx.rotate(ang);
    var fem = L.female, sw = (fem ? 0.27 : 0.3) * b, ww = (fem ? 0.2 : 0.25) * b, hw0 = (fem ? 0.27 : 0.28) * b;
    // 목
    ctx.beginPath(); ctx.rect(-0.07, -T - 0.2, 0.14, 0.3); fi(ctx, skin, LW);
    ctx.beginPath(); ctx.rect(-0.07, -T - 0.2, 0.14, 0.3); ctx.save(); ctx.clip(); ctx.fillStyle = skinD; ctx.fillRect(0.02, -T - 0.2, 0.1, 0.4); ctx.fillStyle = "rgba(60,30,10,.35)"; ctx.fillRect(-0.1, -T - 0.2, 0.3, 0.12); ctx.restore();
    function torsoPath(ext) {
      ctx.beginPath(); ctx.moveTo(-0.085, -T - 0.025); ctx.quadraticCurveTo(-sw + 0.03, -T - 0.01, -sw, -T + 0.12);
      ctx.quadraticCurveTo(-ww - 0.05, -0.36, -ww, -0.24); ctx.quadraticCurveTo(-hw0 - 0.01, -0.1, -hw0 - (ext || 0), 0.03);
      ctx.lineTo(hw0 + (ext || 0), 0.03); ctx.quadraticCurveTo(hw0 + 0.01, -0.1, ww, -0.24); ctx.quadraticCurveTo(ww + 0.05, -0.36, sw, -T + 0.12);
      ctx.quadraticCurveTo(sw - 0.03, -T - 0.01, 0.085, -T - 0.025); ctx.quadraticCurveTo(0, -T + 0.04, -0.085, -T - 0.025); ctx.closePath();
    }
    // 드레스/치마/앞치마/코트 하단은 몸통 앞에
    var hem = 0;
    if (s === 3) hem = 0.52; else if (s === 5) hem = L.coat ? 0.5 : 0.3; else if (s === 2) hem = 0.42; else if (s === 1) hem = 0.1; else if (s === 4) hem = 0.16; else hem = 0.06;
    function skirtPath() {
      var hwid = s === 3 ? 0.44 * b : s === 5 ? 0.36 * b : s === 2 ? 0.3 * b : 0.3 * b;
      ctx.beginPath(); ctx.moveTo(-ww - 0.01, -0.28);
      ctx.quadraticCurveTo(-hw0 - 0.0, -0.1, -hw0 - 0.01, 0.0);
      ctx.quadraticCurveTo(-hwid + 0.02, hem * 0.55, -hwid, hem); ctx.quadraticCurveTo(0, hem + 0.05, hwid, hem);
      ctx.quadraticCurveTo(hwid - 0.02, hem * 0.55, hw0 + 0.01, 0.0); ctx.quadraticCurveTo(hw0, -0.1, ww + 0.01, -0.28); ctx.closePath();
    }
    // 하의(치마/코트 등) 먼저
    var hasSkirt = (s === 3 || (s === 5) || s === 2);
    if (s === 2) {  // 앞치마 아랫자락은 몸통 위에 그림 (아래에서)
    } else if (hasSkirt) {
      skirtPath(); fi(ctx, s === 3 ? hs(o.h2, 32, 46) : topD, LW);
      skirtPath(); shade(ctx, LW, 0.05, -0.3, 0.6, 1, -0.9, 0.14);
      var nf = s === 3 ? 7 : 4;
      for (var fl = 1; fl < nf; fl++) { var fx = -0.4 * b + fl * 0.8 * b / nf; ln(ctx, [fx * 0.4, -0.12, fx * 0.9, hem * 0.55, fx, hem - 0.01], LW * 0.5, INK, "round", 0.35); }
    }
    // 허리선 안쪽 (셔츠)
    torsoPath(); fi(ctx, top, LW);
    torsoPath(); ctx.save(); ctx.clip();
    if (L.stripe && s === 0) { for (var sr = -0.6; sr < 0.05; sr += 0.13) { ctx.fillStyle = topL; ctx.fillRect(-0.4, sr, 0.8, 0.055); } }
    ctx.restore();
    torsoPath(); shade(ctx, LW, 0.07, -T - 0.1, 0.4, T + 0.2, -0.8, 0.15);
    // 주름
    ln(ctx, [-ww + 0.01, -0.4, -0.12, -0.3, -0.06, -0.2], LW * 0.5, INK, "round", 0.35); ln(ctx, [ww - 0.02, -0.38, 0.1, -0.28, 0.04, -0.16], LW * 0.5, INK, "round", 0.35);
    ln(ctx, [-sw + 0.04, -T + 0.2, -sw + 0.1, -T + 0.3], LW * 0.5, INK, "round", 0.35);
    torsoPath(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke();

    var skinNeck = function () { ctx.beginPath(); ctx.moveTo(-0.085, -T - 0.025); ctx.quadraticCurveTo(0, -T + 0.12, 0.085, -T - 0.025); ctx.quadraticCurveTo(0, -T + 0.0, -0.085, -T - 0.025); ctx.closePath(); };
    // 옷 종류별 디테일
    if (s === 0) {   // 티셔츠: 둥근 목
      ctx.beginPath(); ctx.moveTo(-0.1, -T - 0.025); ctx.quadraticCurveTo(0, -T + 0.15, 0.1, -T - 0.025); ctx.quadraticCurveTo(0, -T + 0.08, -0.1, -T - 0.025); ctx.closePath(); fi(ctx, topD, LW * 0.8);
      ctx.beginPath(); ctx.moveTo(-0.085, -T - 0.02); ctx.quadraticCurveTo(0, -T + 0.12, 0.085, -T - 0.02); ctx.closePath(); ctx.fillStyle = skin; ctx.fill();
      ln(ctx, [-ww + 0.03, -0.02, ww - 0.03, -0.02], LW * 0.5, INK, "round", 0.45);
      if (L.pocketMode === 0) { ctx.beginPath(); ctx.rect(0.05, -0.46, 0.13, 0.12); ctx.lineWidth = LW * 0.6; ctx.strokeStyle = INK; ctx.stroke(); }
    } else if (s === 1) {   // 점퍼 + 지퍼
      ctx.beginPath(); ctx.moveTo(-0.07, -T - 0.02); ctx.lineTo(0, -T + 0.2); ctx.lineTo(0.07, -T - 0.02); ctx.closePath(); fi(ctx, hs(40, 22, 80), LW * 0.7);
      ln(ctx, [0.015, -T + 0.17, 0.02, 0.03], LW * 1.0, INK); ln(ctx, [0.0, -T + 0.17, 0.005, 0.03], LW * 0.4, hs(40, 10, 80), "butt");
      circ(ctx, 0.02, -T + 0.22, 0.018); fi(ctx, hs(40, 10, 75), LW * 0.6);
      // 깃
      ctx.beginPath(); ctx.moveTo(-0.09, -T - 0.03); ctx.lineTo(-0.2, -T + 0.04); ctx.lineTo(-0.1, -T + 0.2); ctx.lineTo(-0.02, -T + 0.2); ctx.closePath(); fi(ctx, topL, LW);
      ctx.beginPath(); ctx.moveTo(0.09, -T - 0.03); ctx.lineTo(0.2, -T + 0.04); ctx.lineTo(0.12, -T + 0.2); ctx.lineTo(0.04, -T + 0.2); ctx.closePath(); fi(ctx, top, LW);
      ln(ctx, [-ww + 0.01, -0.18, -0.12, -0.17], LW * 0.8); ln(ctx, [ww - 0.01, -0.18, 0.12, -0.17], LW * 0.8);
      ln(ctx, [-ww, -0.06, ww, -0.06], LW * 0.5, INK, "round", 0.5);
      ctx.beginPath(); ctx.rect(-hw0 + 0.01, -0.03, hw0 * 2 - 0.02, 0.07); fi(ctx, topD, LW * 0.8);
    } else if (s === 2) {   // 앞치마
      var apc = L.stripe ? hs(o.h2, 28, 74) : hs(o.h2, 30, 30), apD = L.stripe ? hs(o.h2, 28, 58) : hs(o.h2, 32, 20);
      ctx.beginPath(); ctx.moveTo(-0.17, -0.5); ctx.lineTo(-0.2, -0.2); ctx.lineTo(-0.3 * b, 0.02); ctx.quadraticCurveTo(-0.3 * b, hem * 0.6, -0.31 * b, hem);
      ctx.lineTo(0.31 * b, hem); ctx.quadraticCurveTo(0.3 * b, hem * 0.6, 0.3 * b, 0.02); ctx.lineTo(0.2, -0.2); ctx.lineTo(0.17, -0.5); ctx.closePath(); fi(ctx, apc, LW);
      ctx.beginPath(); ctx.moveTo(-0.17, -0.5); ctx.lineTo(-0.2, -0.2); ctx.lineTo(-0.3 * b, 0.02); ctx.quadraticCurveTo(-0.3 * b, hem * 0.6, -0.31 * b, hem);
      ctx.lineTo(0.31 * b, hem); ctx.quadraticCurveTo(0.3 * b, hem * 0.6, 0.3 * b, 0.02); ctx.lineTo(0.2, -0.2); ctx.lineTo(0.17, -0.5); ctx.closePath(); shade(ctx, LW, 0.04, -0.6, 0.5, 1.2, -0.9, 0.18);
      ln(ctx, [-0.17, -0.5, -sw + 0.07, -T + 0.04], LW * 1.0, INK); ln(ctx, [0.17, -0.5, sw - 0.07, -T + 0.04], LW * 1.0, INK);
      ln(ctx, [-0.2, -0.17, 0.2, -0.17], LW * 0.8, apD);
      ctx.beginPath(); ctx.rect(-0.14, -0.14, 0.28, 0.17); ctx.lineWidth = LW * 0.7; ctx.strokeStyle = INK; ctx.stroke(); ln(ctx, [0, -0.14, 0, 0.03], LW * 0.5, INK, "round", 0.5);
      ctx.beginPath(); ctx.moveTo(-0.09, -T - 0.03); ctx.quadraticCurveTo(0, -T + 0.12, 0.09, -T - 0.03); ctx.lineWidth = LW * 0.8; ctx.strokeStyle = INK; ctx.stroke();
      if (!L.stripe) { ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = "#e8e0c8"; ell(ctx, 0.12, 0.22, 0.04, 0.025); ctx.fill(); ell(ctx, -0.1, 0.3, 0.03, 0.02); ctx.fill(); ctx.restore(); }
    } else if (s === 3) {   // 원피스: 둥근 목 + 허리띠
      ctx.beginPath(); ctx.moveTo(-0.11, -T - 0.02); ctx.quadraticCurveTo(0, -T + 0.17, 0.11, -T - 0.02); ctx.quadraticCurveTo(0, -T + 0.09, -0.11, -T - 0.02); ctx.closePath(); fi(ctx, topD, LW * 0.7);
      ctx.beginPath(); ctx.moveTo(-0.09, -T - 0.02); ctx.quadraticCurveTo(0, -T + 0.14, 0.09, -T - 0.02); ctx.closePath(); ctx.fillStyle = skin; ctx.fill();
      ctx.beginPath(); ctx.rect(-ww - 0.01, -0.27, ww * 2 + 0.02, 0.07); fi(ctx, hs(o.h2 + 25, 40, 36), LW * 0.8);
      ctx.beginPath(); ctx.rect(-0.04, -0.28, 0.08, 0.09); fi(ctx, hs(45, 60, 60), LW * 0.6);
    } else if (s === 4) {   // 요리사복
      ctx.save(); torsoPath(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0)"; ctx.restore();
      ln(ctx, [-0.14, -T + 0.1, 0.1, -0.02], LW * 0.8, INK, "round", 0.7); ln(ctx, [0.14, -T + 0.1, -0.1, -0.02], LW * 0.4, INK, "round", 0.3);
      for (var bi = 0; bi < 3; bi++) { circ(ctx, -0.09, -T + 0.18 + bi * 0.14, 0.022); fi(ctx, hs(40, 20, 74), LW * 0.5); circ(ctx, 0.09, -T + 0.18 + bi * 0.14, 0.022); fi(ctx, hs(40, 20, 74), LW * 0.5); }
      ctx.beginPath(); ctx.moveTo(-0.09, -T - 0.025); ctx.lineTo(-0.1, -T + 0.06); ctx.lineTo(0.1, -T + 0.06); ctx.lineTo(0.09, -T - 0.025); ctx.closePath(); fi(ctx, topL, LW * 0.8);
      ctx.beginPath(); ctx.moveTo(-0.08, -T + 0.02); ctx.lineTo(0.0, -T + 0.14); ctx.lineTo(0.08, -T + 0.02); ctx.closePath(); fi(ctx, hs(o.h2 + 20, 60, 44), LW * 0.6);
    } else if (s === 5) {   // 후드티 / 코트
      if (L.coat) {
        ctx.beginPath(); ctx.moveTo(-0.09, -T - 0.03); ctx.lineTo(-0.23, -T + 0.12); ctx.lineTo(-0.08, -0.25); ctx.lineTo(0, -T + 0.2); ctx.closePath(); fi(ctx, topL, LW);
        ctx.beginPath(); ctx.moveTo(0.09, -T - 0.03); ctx.lineTo(0.23, -T + 0.12); ctx.lineTo(0.08, -0.25); ctx.lineTo(0, -T + 0.2); ctx.closePath(); fi(ctx, top, LW);
        ln(ctx, [0, -T + 0.2, 0.0, hem], LW * 0.9);
        for (var bj = 0; bj < 3; bj++) { circ(ctx, -0.045, -0.4 + bj * 0.22, 0.022); fi(ctx, hs(30, 40, 28), LW * 0.5); }
      } else {
        ctx.beginPath(); ctx.moveTo(-0.15, -T + 0.04); ctx.bezierCurveTo(-0.13, -T + 0.3, 0.13, -T + 0.3, 0.15, -T + 0.04); ctx.quadraticCurveTo(0, -T + 0.14, -0.15, -T + 0.04); ctx.closePath(); fi(ctx, topD, LW * 0.8);
        ln(ctx, [-0.05, -T + 0.2, -0.06, -0.4], LW * 0.6, hs(40, 20, 85)); ln(ctx, [0.05, -T + 0.2, 0.06, -0.38], LW * 0.6, hs(40, 20, 85));
        ctx.beginPath(); ctx.moveTo(-0.2, -0.18); ctx.lineTo(0.2, -0.18); ctx.lineTo(0.24, 0.02); ctx.lineTo(-0.24, 0.02); ctx.closePath(); ctx.lineWidth = LW * 0.7; ctx.strokeStyle = INK; ctx.stroke();
      }
      ctx.beginPath(); ctx.rect(-hw0 - 0.0, hem - 0.04, hw0 * 2, 0.0); ctx.stroke();
    }
    ctx.restore();   // torso transform

    // 목도리 (v==3, 두건 아님)
    var kerch = v === 3 && (s === 2 || s === 3 || s === 4) && (k % 2 === 0);
    if (v === 3 && !kerch) {
      ctx.save(); ctx.translate(T0[0], T0[1]); ctx.rotate(ang);
      var sc2 = hs(o.h2 + 60, 42, 46);
      ctx.beginPath(); ctx.moveTo(-0.17, -0.07); ctx.quadraticCurveTo(0, 0.05, 0.17, -0.07); ctx.lineTo(0.19, 0.06); ctx.quadraticCurveTo(0, 0.17, -0.19, 0.06); ctx.closePath(); fi(ctx, sc2, LW);
      ctx.beginPath(); ctx.moveTo(-0.17, -0.07); ctx.quadraticCurveTo(0, 0.05, 0.17, -0.07); ctx.lineTo(0.19, 0.06); ctx.quadraticCurveTo(0, 0.17, -0.19, 0.06); ctx.closePath(); shade(ctx, LW, 0.04, -0.2, 0.3, 0.5, -0.8, 0.16);
      ctx.beginPath(); ctx.moveTo(0.06, 0.06); ctx.lineTo(0.17, 0.07); ctx.lineTo(0.2, 0.42); ctx.lineTo(0.08, 0.44); ctx.closePath(); fi(ctx, hs(o.h2 + 60, 42, 40), LW);
      ln(ctx, [0.1, 0.3, 0.19, 0.31], LW * 0.6, hs(45, 50, 80)); ln(ctx, [0.09, 0.37, 0.18, 0.38], LW * 0.6, hs(45, 50, 80));
      ctx.restore();
    }

    // ----- 머리 -----
    var fxo = 0.07, ex0 = fxo - 0.12 * L.es, ex1 = fxo + 0.12 * L.es, eyY = kid ? -0.005 : -0.035;
    headT(function () {
      var ageSkin = skin;
      // 귀
      var ey2 = 0.03;
      [-1, 1].forEach(function (sd2) { ell(ctx, sd2 * (hr - 0.005 - (sd2 > 0 ? 0.02 : 0)), ey2, 0.045 * L.es * (sd2 > 0 ? 0.7 : 1), 0.065 * L.es); fi(ctx, skin, LW * 0.8); ell(ctx, sd2 * (hr - 0.003), ey2, 0.02 * L.es, 0.035 * L.es); ctx.strokeStyle = skinD; ctx.lineWidth = LW * 0.6; ctx.stroke(); });
      // 얼굴
      function facePath() {
        ctx.beginPath(); ctx.moveTo(-hr, -0.03); ctx.bezierCurveTo(-hr, -hy * 1.3, hr, -hy * 1.3, hr, -0.03);
        ctx.bezierCurveTo(hr, 0.14 * L.jaw, 0.2 * L.jaw + 0.04, hy - 0.02, 0.0, hy + 0.025);
        ctx.bezierCurveTo(-0.2 * L.jaw - 0.04, hy - 0.02, -hr, 0.14 * L.jaw, -hr, -0.03); ctx.closePath();
      }
      facePath(); fi(ctx, skin, LW);
      facePath(); shade(ctx, LW, 0.2, -0.4, 0.4, 0.9, -0.9, 0.08);
      // 볼 홍조
      ctx.save(); ell(ctx, ex0 - 0.0, 0.09, 0.05, 0.03); ctx.fillStyle = "rgba(225,110,90,.2)"; ctx.fill(); ell(ctx, ex1, 0.09, 0.05, 0.03); ctx.fill(); ctx.restore();
      // 눈썹
      var br = (e === 3 ? -0.145 : e === 2 ? -0.13 : -0.12) + (kid ? 0.03 : 0), brS = e === 2 ? -0.04 : 0, brC = e === 3 ? -0.025 : -0.012;
      [[ex0, -1], [ex1, 1]].forEach(function (E) {
        var bx = E[0], sd2 = E[1], bw = 0.07 * L.es * (sd2 > 0 ? 0.85 : 1);
        ctx.beginPath(); ctx.moveTo(bx - bw, br + 0.01 + (sd2 < 0 ? brS * -1 : 0)); ctx.quadraticCurveTo(bx, br + brC, bx + bw, br + 0.01 + (sd2 > 0 ? brS * -1 : 0));
        ctx.lineWidth = L.bt * (L.female || kid ? 0.75 : 1.15) + LW * 0.4; ctx.strokeStyle = L.age === 2 ? hs(40, 6, 62) : hs(L.hc[0], L.hc[1], L.hc[2] - 6); ctx.lineCap = "round"; ctx.stroke();
      });
      // 눈
      var squint = e === 2 && (k % 3 !== 0);
      [[ex0, 0], [ex1, 1]].forEach(function (E) {
        var cx3 = E[0];
        if (squint) { ctx.beginPath(); ctx.arc(cx3, eyY + 0.022, 0.04, 1.15 * PI, 1.85 * PI); ctx.lineWidth = LW * 1.4; ctx.strokeStyle = INK; ctx.stroke(); return; }
        var ew = (e === 3 ? 0.052 : 0.04) * (E[1] ? 0.9 : 1.0) * (kid ? 1.15 : 1), eh = e === 3 ? 0.062 : e === 0 ? 0.04 : 0.05;
        if (e === 3) { circ(ctx, cx3, eyY, 0.062); ctx.fillStyle = "#f6f0e2"; ctx.fill(); ctx.lineWidth = LW * 0.7; ctx.strokeStyle = INK; ctx.stroke(); circ(ctx, cx3 + 0.012, eyY, 0.027); ctx.fillStyle = "#1c140e"; ctx.fill(); }
        else { ell(ctx, cx3 + 0.008, eyY, ew, eh); ctx.fillStyle = "#1c140e"; ctx.fill(); circ(ctx, cx3 + 0.0, eyY - 0.016, 0.0095); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fill();
          ctx.beginPath(); ctx.moveTo(cx3 - ew - 0.012, eyY - 0.004); ctx.quadraticCurveTo(cx3 + 0.005, eyY - eh * 1.75, cx3 + ew + 0.022, eyY - 0.008); ctx.lineWidth = LW * 1.2; ctx.strokeStyle = INK; ctx.stroke(); }
        if (L.female && e !== 3) { ln(ctx, [cx3 + ew + 0.02, eyY - 0.008, cx3 + ew + 0.04, eyY - 0.026], LW * 0.9); }
      });
      // 코
      var nsz = L.ns, nx0 = fxo + 0.012;
      ctx.beginPath(); ctx.moveTo(nx0 - 0.015, -0.02); ctx.quadraticCurveTo(nx0 - 0.03 * nsz, 0.045, nx0 - 0.0, 0.065 * nsz + 0.01); ctx.lineWidth = LW * 0.6; ctx.strokeStyle = skinD; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(nx0 - 0.02 * nsz, 0.072); ctx.quadraticCurveTo(nx0 + 0.01, 0.095 + 0.01 * nsz, nx0 + 0.035 * nsz, 0.075); ctx.lineWidth = LW * 0.8; ctx.strokeStyle = skinD; ctx.stroke();
      // 수염
      var bcol = hs(L.hc[0], L.hc[1], L.hc[2] - 3);
      if (L.beard === 4 || L.beard === 3) {
        ctx.beginPath();
        if (L.beard === 4) { ctx.moveTo(-hr + 0.0, 0.0); ctx.bezierCurveTo(-hr, 0.2, -0.2, hy, 0, hy + 0.03); ctx.bezierCurveTo(0.2, hy, hr, 0.2, hr, 0.0); ctx.lineTo(hr - 0.04, 0.05); ctx.quadraticCurveTo(0.16, 0.13, 0.08, 0.145); ctx.quadraticCurveTo(0, 0.12, -0.08, 0.145); ctx.quadraticCurveTo(-0.16, 0.13, -hr + 0.04, 0.05); }
        else { ctx.moveTo(-0.08, 0.2); ctx.quadraticCurveTo(-0.1, hy, 0, hy + 0.03); ctx.quadraticCurveTo(0.1, hy, 0.08, 0.2); ctx.quadraticCurveTo(0, 0.17, -0.08, 0.2); }
        ctx.closePath(); fi(ctx, bcol, LW * 0.8);
        ctx.beginPath(); ctx.moveTo(-hr, -0.03); ctx.bezierCurveTo(-hr, 0.14 * L.jaw, -0.2, hy - 0.02, 0, hy + 0.025); ctx.bezierCurveTo(0.2, hy - 0.02, hr, 0.14 * L.jaw, hr, -0.03); ctx.closePath(); ctx.save(); ctx.clip(); ART.hatch(ctx, [-0.3, 0.0, 0.6, 0.4], { gap: 0.04, alpha: 0.16, lw: LW * 0.35, ang: 1.1 }); ctx.restore();
      } else if (L.beard === 1) {
        ctx.save(); facePath(); ctx.clip(); var rs = ART.rnd(k + 9); ctx.fillStyle = "rgba(40,30,25,.4)"; for (var si = 0; si < 40; si++) { var sx2 = (rs() - 0.5) * 0.5, sy2 = 0.12 + rs() * 0.2; if (Math.abs(sx2) < 0.1 && sy2 < 0.17) continue; ctx.fillRect(sx2, sy2, 0.012, 0.012); } ctx.restore();
      }
      // 입
      var my = 0.185, mx = fxo + 0.015;
      if (L.beard === 4) { ell(ctx, mx, my, 0.1, 0.045); ctx.fillStyle = skinD; ctx.fill(); }
      if (e === 0) { ctx.beginPath(); ctx.moveTo(mx - 0.06, my); ctx.quadraticCurveTo(mx, my + 0.012, mx + 0.06, my - 0.004); ctx.lineWidth = LW * 1.1; ctx.strokeStyle = INK; ctx.stroke(); }
      else if (e === 1) { ctx.beginPath(); ctx.moveTo(mx - 0.08, my - 0.02); ctx.quadraticCurveTo(mx, my + 0.065, mx + 0.08, my - 0.02); ctx.lineWidth = LW * 1.2; ctx.strokeStyle = INK; ctx.stroke(); ln(ctx, [mx + 0.085, my - 0.03, mx + 0.095, my - 0.015], LW * 0.5); ln(ctx, [mx - 0.085, my - 0.03, mx - 0.09, my - 0.015], LW * 0.5); }
      else if (e === 2) {
        ctx.beginPath(); ctx.moveTo(mx - 0.1, my - 0.035); ctx.quadraticCurveTo(mx, my - 0.01, mx + 0.1, my - 0.035); ctx.quadraticCurveTo(mx + 0.09, my + 0.12, mx, my + 0.12); ctx.quadraticCurveTo(mx - 0.09, my + 0.12, mx - 0.1, my - 0.035); ctx.closePath(); fi(ctx, "#6e2220", LW);
        ctx.save(); ctx.clip(); ctx.fillStyle = "#f6f0e2"; ctx.fillRect(mx - 0.1, my - 0.04, 0.2, 0.04); ell(ctx, mx, my + 0.12, 0.06, 0.04); ctx.fillStyle = "#c9605a"; ctx.fill(); ctx.restore();
        ctx.beginPath(); ctx.moveTo(mx - 0.1, my - 0.035); ctx.quadraticCurveTo(mx, my - 0.01, mx + 0.1, my - 0.035); ctx.lineWidth = LW * 0.8; ctx.strokeStyle = INK; ctx.stroke();
      } else { ell(ctx, mx, my + 0.015, 0.032, 0.05); fi(ctx, "#6e2220", LW); }
      if (L.beard === 2 || L.beard === 4 || L.beard === 3) {
        ctx.beginPath(); ctx.moveTo(mx - 0.09, my - 0.04); ctx.quadraticCurveTo(mx - 0.045, my - 0.085, mx, my - 0.06); ctx.quadraticCurveTo(mx + 0.045, my - 0.085, mx + 0.09, my - 0.04); ctx.quadraticCurveTo(mx + 0.045, my - 0.05, mx, my - 0.04); ctx.quadraticCurveTo(mx - 0.045, my - 0.05, mx - 0.09, my - 0.04); ctx.closePath(); fi(ctx, bcol, LW * 0.6);
      }
      // 주름 (노인)
      if (L.age === 2) { ln(ctx, [-0.12, -0.19, 0, -0.205, 0.12, -0.19], LW * 0.4, INK, "round", 0.35); ln(ctx, [-0.1, -0.165, 0, -0.18, 0.1, -0.165], LW * 0.4, INK, "round", 0.3); ln(ctx, [ex1 + 0.07, eyY - 0.01, ex1 + 0.1, eyY - 0.025], LW * 0.4, INK, "round", 0.4); ln(ctx, [ex1 + 0.07, eyY + 0.015, ex1 + 0.1, eyY + 0.03], LW * 0.4, INK, "round", 0.4); ln(ctx, [mx - 0.08, 0.1, mx - 0.1, 0.17], LW * 0.4, INK, "round", 0.4); ln(ctx, [mx + 0.09, 0.1, mx + 0.11, 0.17], LW * 0.4, INK, "round", 0.4); }
      else if (L.age === 1) { ln(ctx, [mx - 0.085, 0.11, mx - 0.1, 0.16], LW * 0.35, INK, "round", 0.3); }
      // 안경
      if (v === 2) {
        var gr2 = 0.076;
        [ex0, ex1].forEach(function (cx3) { circ(ctx, cx3, eyY, gr2); ctx.fillStyle = "rgba(190,225,235,.28)"; ctx.fill(); ctx.lineWidth = LW * 1.3; ctx.strokeStyle = INK; ctx.stroke(); ln(ctx, [cx3 - 0.045, eyY - 0.03, cx3 - 0.02, eyY - 0.05], LW * 0.5, "rgba(255,255,255,.7)"); });
        ln(ctx, [ex0 + gr2, eyY - 0.005, ex1 - gr2, eyY - 0.005], LW * 1.1); ln(ctx, [ex0 - gr2, eyY - 0.005, -hr - 0.0, eyY - 0.01], LW * 1.0); ln(ctx, [ex1 + gr2, eyY - 0.005, hr, eyY - 0.01], LW * 1.0);
      }

      // ----- 머리카락(앞) -----
      var st = L.hstyle, top2 = 0, hl = -0.17, fr = 0;
      function cap(topx, hline, fringe, sideY) {
        var tp = hy + topx;
        ctx.beginPath(); ctx.moveTo(-hr - 0.025, sideY); ctx.bezierCurveTo(-hr - 0.07, -tp * 0.75, -hr * 0.6, -tp * 1.18, 0, -tp * 1.12); ctx.bezierCurveTo(hr * 0.6, -tp * 1.18, hr + 0.07, -tp * 0.75, hr + 0.025, sideY);
        ctx.lineTo(hr - 0.01, sideY - 0.02); ctx.lineTo(hr - 0.02, -0.05);
        if (fringe === 0) { ctx.quadraticCurveTo(hr * 0.5, hline - 0.02, 0.0, hline); ctx.quadraticCurveTo(-hr * 0.5, hline + 0.01, -hr + 0.02, -0.05); }
        else if (fringe === 1) { ctx.quadraticCurveTo(hr * 0.7, hline + 0.05, 0.1, hline - 0.02); ctx.quadraticCurveTo(-0.05, hline - 0.09, -hr + 0.04, hline + 0.06); ctx.lineTo(-hr + 0.02, -0.05); }
        else if (fringe === 2) { ctx.lineTo(hr * 0.75, hline + 0.04); ctx.lineTo(hr * 0.5, hline); ctx.lineTo(hr * 0.25, hline + 0.05); ctx.lineTo(0, hline + 0.0); ctx.lineTo(-hr * 0.25, hline + 0.05); ctx.lineTo(-hr * 0.5, hline); ctx.lineTo(-hr * 0.75, hline + 0.04); ctx.lineTo(-hr + 0.02, -0.05); }
        else { ctx.quadraticCurveTo(hr * 0.55, hline + 0.0, 0, hline - 0.07); ctx.quadraticCurveTo(-hr * 0.55, hline + 0.0, -hr + 0.02, -0.05); }
        ctx.lineTo(-hr + 0.01, sideY - 0.02); ctx.closePath();
        fi(ctx, hc, LW);
        ctx.beginPath(); ctx.moveTo(-hr - 0.025, sideY); ctx.bezierCurveTo(-hr - 0.07, -tp * 0.75, -hr * 0.6, -tp * 1.18, 0, -tp * 1.12); ctx.bezierCurveTo(hr * 0.6, -tp * 1.18, hr + 0.07, -tp * 0.75, hr + 0.025, sideY); ctx.closePath();
        ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(20,10,4,.18)"; ctx.fillRect(0.06, -0.5, 0.4, 0.6); 
        ctx.beginPath(); ctx.moveTo(-hr * 0.7, -tp * 0.85); ctx.quadraticCurveTo(-0.05, -tp * 1.1, hr * 0.3, -tp * 1.0); ctx.lineWidth = LW * 1.8; ctx.strokeStyle = hcL; ctx.globalAlpha = 0.7; ctx.stroke(); ctx.restore();
      }
      function strands(n) { for (var q = 0; q < n; q++) { var t = (q + 0.5) / n, x0 = (t - 0.5) * hr * 1.6; ln(ctx, [x0 * 0.6, -hy - 0.02, x0 * 1.05, -hy * 0.6, x0 * 1.2 + (t - 0.5) * 0.06, hl0 + 0.02], LW * 0.55, INK, "round", 0.55); } }
      var hl0 = -0.2;
      function tufts(n) { var rt = ART.rnd(k * 7 + 1); for (var q = 0; q < n; q++) { var a3 = (rt() - 0.5) * 2.2, bx2 = Math.sin(a3) * hr * 0.95, by2 = -Math.cos(a3) * hy * 1.08, dir = a3 + (rt() - 0.5) * 0.8, tl = 0.07 + rt() * 0.07, nx2 = Math.cos(a3) * 0.07, ny2 = Math.sin(a3) * 0.07; ctx.beginPath(); ctx.moveTo(bx2 - nx2, by2 - ny2 + 0.03); ctx.lineTo(bx2 + Math.sin(dir) * tl, by2 - Math.cos(dir) * tl); ctx.lineTo(bx2 + nx2, by2 + ny2 + 0.03); ctx.closePath(); fi(ctx, hc, LW * 0.9); } }
      var hv = ((k >> 4) % 3) * 0.025, hfr = (k >> 6) % 3, ntf = (k >> 2) % 4;
      var hatOn = (v === 1 && s !== 4) || s === 4 || kerch;
      if (st === 0) { tufts(ntf); cap(0.05 + hv, -0.165, hfr === 2 ? 2 : hfr, 0.0); strands(5); ln(ctx, [-0.08, -hy - 0.0, -0.03, -hy - 0.05], LW * 0.4, INK, "round", 0.5); }
      else if (st === 1) { tufts(1 + (ntf & 1)); cap(0.11 + hv, -0.14, 1, 0.01); strands(4); ln(ctx, [0.05, -hy - 0.12, 0.08, -0.2, 0.15, -0.16], LW * 0.5, INK, "round", 0.6); ln(ctx, [-0.1, -hy - 0.06, -0.04, -0.2], LW * 0.4, INK, "round", 0.45); }
      else if (st === 7) { ctx.save(); ctx.globalAlpha = 0.85; cap(0.015, -0.2, 0, -0.02); ctx.restore(); }
      else if (st === 2) {
        [-1, 1].forEach(function (sd2) { ctx.beginPath(); ctx.moveTo(sd2 * (hr + 0.015), -0.11); ctx.bezierCurveTo(sd2 * (hr + 0.04), -0.0, sd2 * (hr + 0.03), 0.07, sd2 * (hr - 0.02), 0.1); ctx.lineTo(sd2 * (hr - 0.06), 0.03); ctx.quadraticCurveTo(sd2 * (hr - 0.05), -0.07, sd2 * (hr - 0.02), -0.13); ctx.closePath(); fi(ctx, hc, LW * 0.8); });
        ctx.beginPath(); ctx.moveTo(-0.17, -hy * 0.78); ctx.quadraticCurveTo(-0.05, -hy * 1.02, 0.1, -hy * 0.92); ctx.lineWidth = LW * 1.8; ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.stroke();
      } else if (st === 3) { cap(0.06, -0.175, 3, 0.07); strands(6); [-1, 1].forEach(function (sd2) { ctx.beginPath(); ctx.moveTo(sd2 * (hr + 0.02), -0.1); ctx.bezierCurveTo(sd2 * (hr + 0.07), 0.05, sd2 * (hr + 0.05), 0.2, sd2 * (hr - 0.02), 0.28); ctx.lineTo(sd2 * (hr - 0.08), 0.12); ctx.quadraticCurveTo(sd2 * (hr - 0.05), 0.0, sd2 * (hr - 0.08), -0.12); ctx.closePath(); fi(ctx, hc, LW * 0.9); }); ln(ctx, [0, -0.25, 0.0, -0.18], LW * 0.4, INK, "round", 0.6); }
      else if (st === 4) { cap(0.045 + hv, -0.16, hfr === 1 ? 1 : 2, 0.02); strands(5); }
      else if (st === 6) { cap(0.06 + hv, -0.15, hfr === 1 ? 1 : 0, 0.0); strands(5); [-1, 1].forEach(function (sd2) { ctx.beginPath(); ctx.moveTo(sd2 * (hr + 0.02), -0.1); ctx.bezierCurveTo(sd2 * (hr + 0.07), 0.05, sd2 * (hr + 0.05), 0.18, sd2 * (hr - 0.04), 0.3); ctx.lineTo(sd2 * (hr - 0.1), 0.2); ctx.quadraticCurveTo(sd2 * (hr - 0.05), 0.05, sd2 * (hr - 0.06), -0.1); ctx.closePath(); fi(ctx, hc, LW * 0.9); }); }
      else if (st === 5) {
        var rc = ART.rnd(k + 3), pts2 = [];
        for (var ci = 0; ci < 11; ci++) { var a2 = PI * (1.05 + ci * 0.09), rr2 = 0.34 + rc() * 0.03; pts2.push([Math.cos(a2) * (hr + 0.045), Math.sin(a2) * (hy + 0.04) - 0.02, 0.085 + rc() * 0.02]); }
        pts2.push([0, -hy - 0.01, 0.12]); pts2.push([-0.1, -hy + 0.02, 0.1]); pts2.push([0.1, -hy + 0.02, 0.1]);
        ctx.fillStyle = INK; pts2.forEach(function (q) { circ(ctx, q[0], q[1], q[2] + LW * 0.9); ctx.fill(); });
        pts2.forEach(function (q) { circ(ctx, q[0], q[1], q[2]); ctx.fillStyle = hc; ctx.fill(); });
        ctx.beginPath(); ctx.moveTo(-hr, -0.1); ctx.quadraticCurveTo(0, -0.2, hr, -0.1); ctx.lineTo(hr, -0.3); ctx.lineTo(-hr, -0.3); ctx.closePath(); ctx.fillStyle = hc; ctx.fill();
        pts2.forEach(function (q) { ctx.beginPath(); ctx.arc(q[0], q[1], q[2] * 0.6, 0.2 * PI, 0.9 * PI); ctx.lineWidth = LW * 0.4; ctx.strokeStyle = INK; ctx.globalAlpha = 0.4; ctx.stroke(); ctx.globalAlpha = 1; });
        ctx.save(); ctx.beginPath(); ctx.moveTo(-hr - 0.03, 0.0); ctx.lineTo(-hr - 0.1, -0.3); ctx.lineTo(hr + 0.1, -0.3); ctx.lineTo(hr + 0.03, 0.0); ctx.lineTo(hr - 0.0, -0.06); ctx.quadraticCurveTo(0, -0.19, -hr + 0.0, -0.06); ctx.closePath(); ctx.restore();
      }
      // 모자
      if (s === 4) {  // 요리사 모자
        ctx.beginPath(); ctx.moveTo(-hr - 0.01, -0.12); ctx.lineTo(-hr - 0.0, -0.24); ctx.bezierCurveTo(-hr - 0.18, -0.3, -hr - 0.16, -0.62, -0.05, -0.56); ctx.bezierCurveTo(-0.02, -0.7, 0.14, -0.7, 0.15, -0.56); ctx.bezierCurveTo(hr + 0.18, -0.6, hr + 0.17, -0.3, hr + 0.0, -0.24); ctx.lineTo(hr + 0.01, -0.12); ctx.quadraticCurveTo(0, -0.07, -hr - 0.01, -0.12); ctx.closePath(); fi(ctx, "#f2eee0", LW);
        ctx.beginPath(); ctx.moveTo(-hr - 0.01, -0.12); ctx.lineTo(-hr - 0.0, -0.24); ctx.bezierCurveTo(-hr - 0.18, -0.3, -hr - 0.16, -0.62, -0.05, -0.56); ctx.bezierCurveTo(-0.02, -0.7, 0.14, -0.7, 0.15, -0.56); ctx.bezierCurveTo(hr + 0.18, -0.6, hr + 0.17, -0.3, hr + 0.0, -0.24); ctx.lineTo(hr + 0.01, -0.12); ctx.closePath(); shade(ctx, LW, 0.07, -0.8, 0.5, 0.8, -0.9, 0.12);
        ln(ctx, [-0.12, -0.26, -0.13, -0.45], LW * 0.5, INK, "round", 0.4); ln(ctx, [0.0, -0.26, 0.0, -0.5], LW * 0.5, INK, "round", 0.4); ln(ctx, [0.12, -0.26, 0.13, -0.46], LW * 0.5, INK, "round", 0.4);
        ctx.beginPath(); ctx.moveTo(-hr - 0.01, -0.12); ctx.lineTo(-hr - 0.0, -0.24); ctx.quadraticCurveTo(0, -0.21, hr + 0.0, -0.24); ctx.lineTo(hr + 0.01, -0.12); ctx.quadraticCurveTo(0, -0.07, -hr - 0.01, -0.12); ctx.closePath(); fi(ctx, "#e6dfcb", LW * 0.9);
      } else if (kerch) {
        ctx.beginPath(); ctx.moveTo(-hr - 0.03, 0.0); ctx.bezierCurveTo(-hr - 0.08, -hy * 1.2, hr + 0.08, -hy * 1.2, hr + 0.03, 0.0); ctx.lineTo(hr - 0.01, -0.05); ctx.quadraticCurveTo(0, -0.2, -hr + 0.01, -0.05); ctx.closePath(); fi(ctx, hs(o.h2 + 40, 45, 52), LW);
        ctx.save(); ctx.clip(); for (var di = 0; di < 12; di++) { circ(ctx, -0.25 + (di % 4) * 0.15 + (Math.floor(di / 4) % 2) * 0.07, -0.4 + Math.floor(di / 4) * 0.11, 0.015); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fill(); } ctx.fillStyle = "rgba(20,10,4,.18)"; ctx.fillRect(0.07, -0.6, 0.4, 0.7); ctx.restore();
        ctx.beginPath(); ctx.moveTo(-hr - 0.0, -0.02); ctx.lineTo(-hr - 0.14, -0.06); ctx.lineTo(-hr - 0.1, 0.06); ctx.closePath(); fi(ctx, hs(o.h2 + 40, 45, 48), LW * 0.8);
      } else if (v === 1) {
        var hcl = hs(o.h2, 38, 38), hcD = hs(o.h2, 40, 28);
        if (L.hatType === 0) {   // 야구모자
          ctx.beginPath(); ctx.moveTo(-hr - 0.03, -0.08); ctx.bezierCurveTo(-hr - 0.05, -hy * 1.75, hr + 0.05, -hy * 1.75, hr + 0.03, -0.08); ctx.quadraticCurveTo(0, -0.14, -hr - 0.03, -0.08); ctx.closePath(); fi(ctx, hcl, LW);
          ctx.beginPath(); ctx.moveTo(-hr - 0.03, -0.08); ctx.bezierCurveTo(-hr - 0.05, -hy * 1.75, hr + 0.05, -hy * 1.75, hr + 0.03, -0.08); ctx.closePath(); shade(ctx, LW, 0.06, -0.6, 0.5, 0.6, -0.9, 0.18);
          ctx.beginPath(); ctx.moveTo(0.05, -0.1); ctx.quadraticCurveTo(hr + 0.22, -0.12, hr + 0.26, -0.05); ctx.quadraticCurveTo(hr + 0.1, -0.03, 0.03, -0.05); ctx.closePath(); fi(ctx, hcD, LW);
          circ(ctx, 0, -hy - 0.07, 0.018); fi(ctx, hcD, LW * 0.5);
        } else if (L.hatType === 1) {   // 털모자
          ctx.beginPath(); ctx.moveTo(-hr - 0.03, -0.1); ctx.bezierCurveTo(-hr - 0.06, -hy * 1.8, hr + 0.06, -hy * 1.8, hr + 0.03, -0.1); ctx.closePath(); fi(ctx, hcl, LW);
          ctx.beginPath(); ctx.moveTo(-hr - 0.03, -0.1); ctx.bezierCurveTo(-hr - 0.06, -hy * 1.8, hr + 0.06, -hy * 1.8, hr + 0.03, -0.1); ctx.closePath(); shade(ctx, LW, 0.06, -0.7, 0.5, 0.7, -0.9, 0.16);
          ctx.beginPath(); ctx.moveTo(-hr - 0.04, -0.2); ctx.lineTo(hr + 0.04, -0.2); ctx.lineTo(hr + 0.04, -0.08); ctx.quadraticCurveTo(0, -0.04, -hr - 0.04, -0.08); ctx.closePath(); fi(ctx, hcD, LW);
          for (var ri = -3; ri <= 3; ri++) ln(ctx, [ri * 0.07, -0.19, ri * 0.07, -0.07], LW * 0.4, INK, "round", 0.4);
          circ(ctx, 0, -hy - 0.1, 0.055); fi(ctx, hs(o.h2 + 30, 30, 75), LW * 0.8);
        } else {    // 납작모자
          ctx.beginPath(); ctx.moveTo(-hr - 0.04, -0.1); ctx.bezierCurveTo(-hr - 0.03, -hy * 1.2, hr + 0.15, -hy * 1.2, hr + 0.08, -0.12); ctx.quadraticCurveTo(0.1, -0.08, -hr - 0.04, -0.1); ctx.closePath(); fi(ctx, hcl, LW);
          ctx.beginPath(); ctx.moveTo(-hr - 0.04, -0.1); ctx.bezierCurveTo(-hr - 0.03, -hy * 1.2, hr + 0.15, -hy * 1.2, hr + 0.08, -0.12); ctx.closePath(); shade(ctx, LW, 0.06, -0.7, 0.5, 0.7, -0.9, 0.16);
          ctx.beginPath(); ctx.moveTo(hr - 0.02, -0.14); ctx.quadraticCurveTo(hr + 0.12, -0.15, hr + 0.17, -0.09); ctx.quadraticCurveTo(hr + 0.05, -0.07, hr - 0.04, -0.07); ctx.closePath(); fi(ctx, hcD, LW * 0.8);
          ln(ctx, [-0.1, -hy - 0.05, 0.05, -hy - 0.08], LW * 0.4, INK, "round", 0.4);
        }
      }
    });

    // 팔 (앞)
    if (frL) arm(shL, aL, hL);
    if (frR) arm(shR, aR, hR);
    if (sp) {
      ctx.save(); ctx.translate(sp.x, sp.y);
      if (sp.t === "rod") {
        ctx.rotate(sp.a); var RL = 2.15;
        ctx.beginPath(); ctx.moveTo(-0.34, 0); ctx.lineTo(RL, 0); ctx.lineWidth = 0.05; ctx.strokeStyle = INK; ctx.lineCap = "round"; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-0.34, 0); ctx.lineTo(0.5, 0); ctx.lineWidth = 0.044 - LW * 0.4; ctx.strokeStyle = hs(30, 40, 34); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0.5, 0); ctx.lineTo(RL, 0); ctx.lineWidth = 0.02; ctx.strokeStyle = hs(40, 30, 20); ctx.stroke();
        circ(ctx, 0.08, 0.08, 0.06); fi(ctx, hs(210, 8, 62), LW * 0.8); circ(ctx, 0.08, 0.08, 0.022); ctx.fillStyle = INK; ctx.fill();
        ctx.restore(); ctx.save();
        var tx = sp.x + Math.cos(sp.a) * RL, ty = sp.y + Math.sin(sp.a) * RL, ly = Math.min(-0.08, ty + 2.2);
        ln(ctx, [tx, ty, tx + 0.02, ty + (ly - ty) * 0.5, tx, ly - 0.12], LW * 0.45, INK);
        circ(ctx, tx, ly, 0.065); fi(ctx, "#f1ece0", LW * 0.7); ctx.save(); circ(ctx, tx, ly, 0.065); ctx.clip(); ctx.fillStyle = "#c7403a"; ctx.fillRect(tx - 0.08, ly - 0.08, 0.16, 0.085); ctx.restore(); circ(ctx, tx, ly, 0.065); ctx.lineWidth = LW * 0.7; ctx.strokeStyle = INK; ctx.stroke();
      } else if (sp.t === "shovel") {
        ctx.rotate(sp.a); var SL = sp.len;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(SL - 0.3, 0); ctx.lineWidth = 0.065; ctx.strokeStyle = INK; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(SL - 0.3, 0); ctx.lineWidth = 0.04; ctx.strokeStyle = hs(32, 45, 46); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-0.0, -0.13); ctx.lineTo(0, 0.13); ctx.lineWidth = 0.05; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 0.026; ctx.strokeStyle = hs(32, 45, 46); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(SL - 0.34, -0.03); ctx.lineTo(SL - 0.34, 0.03); ctx.lineTo(SL - 0.22, 0.03);
        ctx.beginPath(); ctx.moveTo(SL - 0.34, -0.06); ctx.lineTo(SL - 0.2, -0.17); ctx.quadraticCurveTo(SL + 0.14, -0.2, SL + 0.14, 0); ctx.quadraticCurveTo(SL + 0.14, 0.2, SL - 0.2, 0.17); ctx.lineTo(SL - 0.34, 0.06); ctx.closePath(); fi(ctx, hs(210, 10, 66), LW);
        ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(52,36,64,.16)"; ctx.fillRect(SL - 0.4, 0.0, 0.6, 0.3); ctx.restore();
        ln(ctx, [SL - 0.18, -0.07, SL + 0.06, -0.08], LW * 0.5, "rgba(255,255,255,.7)");
      } else if (sp.t === "fishlow") {
        ctx.scale(0.75, 0.75); drawItem(ctx, "fish", { k: k, h: o.h, h2: o.h2 }, LW / 0.75);
      }
      ctx.restore();
    }
    if (itm2 && w && p >= 10) { ctx.save(); ctx.translate(itm2.cx, itm2.cy); ctx.rotate(itm2.rot || 0); if (w === "guitar" || w === "binoc") { /* 이미 방향 포함 */ } drawItem(ctx, w, o, LW); ctx.restore(); }

    // 물건
    if (item && w) {
      ctx.save(); ctx.translate(item.cx, item.cy); ctx.rotate(item.rot || 0);
      drawItem(ctx, w, o, LW); ctx.restore();
    }
    // 국자 (요리 자세, wok 일 때 왼손)
    if (p === 8 && w === "wok") {
      ctx.save(); ctx.translate(hL[0], hL[1]); ctx.rotate(0.5); ctx.translate(0.14, 0.0); drawItem(ctx, "ladle", o, LW); ctx.restore();
    }
    // 손
    handDraw(hL, aL, tL); handDraw(hR, aR, tR);

    ctx.restore();
  };
})();
