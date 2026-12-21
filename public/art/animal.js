/* 의인화 동물 그리기 (ART.types.animal). 규약: tools/ART.md "동물(animal) 규약".
 * 좌표 단위 = o.r (발 = 원점, 키 ≈ 2.2). 몸은 +x 방향을 바라본다(반전은 호출자가 처리). 글자는 그리지 않는다.
 * 종 a: 0 여우 1 곰 2 토끼 3 상어 4 돌고래 5 수달 6 문어 7 거북이 8 펠리컨 9 고양이 */
(function () {
  var ART = window.ART; if (!ART) return;
  var INK = ART.INK, hs = ART.hs, PI = Math.PI, LW = 0.04;
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ik(ax, ay, bx, by, l1, l2, px, py) {
    var dx = bx - ax, dy = by - ay, d0 = Math.hypot(dx, dy) || 0.001, d = d0, mx = l1 + l2 - 0.003;
    if (d > mx) { bx = ax + dx / d0 * mx; by = ay + dy / d0 * mx; d = mx; }
    if (d < 0.1) d = 0.1;
    var ux = dx / d0, uy = dy / d0, a = (d * d + l1 * l1 - l2 * l2) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    var mxp = ax + ux * a, myp = ay + uy * a, c1x = mxp - uy * h, c1y = myp + ux * h, c2x = mxp + uy * h, c2y = myp - ux * h;
    return Math.hypot(c1x - px, c1y - py) < Math.hypot(c2x - px, c2y - py) ? [c1x, c1y, bx, by] : [c2x, c2y, bx, by];
  }
  function ln(c, pts, w, col, cap, alpha) { c.save(); if (alpha != null) c.globalAlpha = alpha; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.lineWidth = w; c.strokeStyle = col || INK; c.lineCap = cap || "round"; c.lineJoin = "round"; c.stroke(); c.restore(); }
  function fi(c, col, lw) { c.fillStyle = col; c.fill(); c.lineWidth = lw == null ? LW : lw; c.strokeStyle = INK; c.lineJoin = "round"; c.lineCap = "round"; c.stroke(); }
  function ell(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, 6.2832); }
  function poly(c, p) { c.beginPath(); c.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); }
  function inkln(c, pts, w, col, cap) { ln(c, pts, w + LW * 2, INK, cap); ln(c, pts, w, col, cap); }
  function bez(p0, p1, p2, n) { var o = []; for (var i = 0; i <= n; i++) { var t = i / n, u = 1 - t; o.push([u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]); } return o; }
  // 가늘어지는 띠(꼬리·촉수): pts = [[x,y],...] 중심선
  function taper(c, pts, w0, w1, col) {
    var L = [], R = [], n = pts.length, i;
    for (i = 0; i < n; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * i / (n - 1)) / 2;
      L.push([pts[i][0] - dy / d * w, pts[i][1] + dx / d * w]); R.push([pts[i][0] + dy / d * w, pts[i][1] - dx / d * w]);
    }
    c.beginPath(); c.moveTo(L[0][0], L[0][1]); for (i = 1; i < n; i++) c.lineTo(L[i][0], L[i][1]);
    var e = pts[n - 1], w2 = w1 / 2; c.arc(e[0], e[1], w2, Math.atan2(L[n - 1][1] - e[1], L[n - 1][0] - e[0]), Math.atan2(R[n - 1][1] - e[1], R[n - 1][0] - e[0]), true);
    for (i = n - 1; i >= 0; i--) c.lineTo(R[i][0], R[i][1]); c.closePath(); fi(c, col);
    return [L, R];
  }
  function shadeClip(c, col, x0, y0, w, h) { c.save(); c.clip(); c.fillStyle = col; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + w, y0); c.lineTo(x0 + w, y0 + h); c.lineTo(x0 - 0.06, y0 + h); c.quadraticCurveTo(x0 + 0.08, y0 + h * 0.5, x0, y0); c.fill(); c.restore(); }

  // ---------- 종 설정 ----------
  var SP = [
    { fur: [22, 78, 56], bel: [38, 50, 93], dk: [18, 40, 24], bw: 0.9, hw: 0.4, hh: 0.34, foot: "shoe" },     // 여우
    { fur: [26, 42, 38], bel: [32, 36, 62], dk: [22, 40, 20], bw: 1.3, hw: 0.5, hh: 0.42, foot: "shoe" },     // 곰
    { fur: [32, 10, 91], bel: [0, 0, 98], dk: [350, 45, 82], bw: 0.84, hw: 0.37, hh: 0.35, foot: "shoe" },    // 토끼
    { fur: [205, 17, 58], bel: [200, 12, 91], dk: [210, 25, 30], bw: 1.12, hw: 0.5, hh: 0.4, shorts: 1, foot: "bare" },   // 상어
    { fur: [203, 30, 62], bel: [200, 16, 91], dk: [210, 30, 36], bw: 0.96, hw: 0.45, hh: 0.4, shorts: 1, foot: "bare" },  // 돌고래
    { fur: [25, 42, 36], bel: [34, 40, 72], dk: [22, 40, 20], bw: 0.98, hw: 0.43, hh: 0.37, shorts: 1, foot: "bare" },    // 수달
    { fur: [14, 62, 56], bel: [20, 60, 76], dk: [10, 50, 38], bw: 1, hw: 0.5, hh: 0.5 },                      // 문어
    { fur: [96, 32, 52], bel: [58, 38, 78], dk: [100, 36, 28], bw: 1.04, hw: 0.4, hh: 0.34, shorts: 1, foot: "bare" },    // 거북이
    { fur: [48, 8, 96], bel: [48, 8, 98], dk: [215, 10, 52], bw: 0.9, hw: 0.31, hh: 0.31, shorts: 1, foot: "bare" },      // 펠리컨
    { fur: [28, 72, 58], bel: [40, 40, 93], dk: [20, 40, 26], bw: 0.88, hw: 0.4, hh: 0.35, foot: "shoe" }     // 고양이
  ];
  var SHOE = [[22, 38, 24], [100, 22, 28], [0, 0, 92], [8, 50, 40], [210, 30, 34]];

  // ---------- 물건 (원점 = 쥐는 곳 / 중심) ----------
  var ITEM = { fish: "s", bag: "h", box: "t", cup: "s", bread: "s", phone: "s", basket: "h", tray: "t", newspaper: "t", ladle: "s", fruit: "s", bottle: "s", rod: "r", book: "t", binoc: "b", ball: "s", tongs: "s" };
  function drawItem(c, w, o) {
    var k = o.k | 0, h = o.h || 0, h2 = o.h2 || 0, i;
    if (w === "fish") {
      var bc = [[205, 22, 52], [18, 50, 50], [95, 24, 44]][k % 3];
      c.beginPath(); c.moveTo(-0.3, 0); c.lineTo(-0.5, -0.15); c.quadraticCurveTo(-0.43, 0, -0.5, 0.15); c.closePath(); fi(c, hs(bc[0], bc[1], bc[2] - 8), LW * 0.8);
      c.beginPath(); c.moveTo(-0.32, 0); c.bezierCurveTo(-0.2, -0.2, 0.15, -0.2, 0.36, -0.03); c.bezierCurveTo(0.42, 0, 0.42, 0.04, 0.36, 0.06); c.bezierCurveTo(0.15, 0.2, -0.2, 0.17, -0.32, 0); c.closePath(); fi(c, hs(bc[0], bc[1], bc[2]), LW);
      c.save(); c.clip(); c.fillStyle = hs(bc[0], bc[1] * 0.4, bc[2] + 30); c.fillRect(-0.4, 0.03, 0.9, 0.3); c.fillStyle = "rgba(40,25,15,.14)"; c.fillRect(-0.4, -0.3, 0.9, 0.12); c.restore();
      ln(c, [0.2, -0.13, 0.24, 0, 0.2, 0.1], LW * 0.8); circ(c, 0.29, -0.03, 0.03); fi(c, "#f4efdc", LW * 0.7); circ(c, 0.295, -0.03, 0.015); c.fillStyle = INK; c.fill();
      c.beginPath(); c.moveTo(-0.05, -0.15); c.lineTo(0.02, -0.27); c.lineTo(0.12, -0.17); c.closePath(); fi(c, hs(bc[0], bc[1], bc[2] - 10), LW * 0.7);
    } else if (w === "bag") {
      c.beginPath(); c.moveTo(-0.09, 0.0); c.bezierCurveTo(-0.1, -0.2, 0.1, -0.2, 0.09, 0.0); c.lineWidth = LW * 1.6; c.strokeStyle = INK; c.stroke();
      c.beginPath(); c.moveTo(-0.2, 0.06); c.lineTo(0.2, 0.06); c.lineTo(0.23, 0.46); c.lineTo(-0.23, 0.46); c.closePath(); fi(c, hs(h2, 34, 62), LW);
      c.save(); c.clip(); c.fillStyle = "rgba(40,25,15,.14)"; c.fillRect(0.05, 0, 0.3, 0.6); c.fillStyle = hs(h2 + 30, 30, 84); c.fillRect(-0.2, 0.2, 0.4, 0.07); c.restore();
      ln(c, [-0.2, 0.06, 0.2, 0.06], LW);
    } else if (w === "box") {
      c.beginPath(); c.moveTo(-0.27, -0.15); c.lineTo(-0.2, -0.23); c.lineTo(0.3, -0.23); c.lineTo(0.27, -0.15); c.closePath(); fi(c, hs(32, 42, 68), LW);
      ART.rrect(c, -0.27, -0.15, 0.54, 0.34, 0.02); fi(c, hs(32, 40, 58), LW);
      ART.rrect(c, -0.27, -0.15, 0.54, 0.34, 0.02); shadeClip(c, "rgba(40,25,15,.14)", 0.1, -0.2, 0.3, 0.45);
      c.fillStyle = hs(40, 30, 82); c.fillRect(-0.04, -0.15, 0.08, 0.34); c.lineWidth = LW * 0.6; c.strokeStyle = INK; c.strokeRect(-0.04, -0.15, 0.08, 0.34);
    } else if (w === "cup") {
      var mug = k % 2; if (mug) { c.beginPath(); c.arc(0.07, 0.01, 0.04, -1.3, 1.3); c.lineWidth = LW * 2.4; c.strokeStyle = INK; c.stroke(); }
      c.beginPath(); c.moveTo(-0.065, -0.08); c.lineTo(0.065, -0.08); c.lineTo(0.052, 0.08); c.lineTo(-0.052, 0.08); c.closePath(); fi(c, mug ? hs(h, 38, 66) : "#f3eee0", LW);
      if (!mug) { c.save(); c.clip(); c.fillStyle = hs(h, 40, 52); c.fillRect(-0.07, -0.02, 0.14, 0.06); c.restore(); }
      ell(c, 0, -0.08, 0.065, 0.016); fi(c, "#4a2c1c", LW * 0.6);
      ln(c, [-0.02, -0.11, 0.02, -0.16, -0.01, -0.21], LW * 0.6, "rgba(255,255,255,.75)");
    } else if (w === "bread") {
      c.save(); c.rotate(-0.25); c.beginPath(); c.moveTo(-0.3, 0); c.bezierCurveTo(-0.3, -0.1, 0.3, -0.1, 0.3, 0); c.bezierCurveTo(0.3, 0.1, -0.3, 0.1, -0.3, 0); fi(c, hs(34, 62, 58), LW);
      for (i = 0; i < 4; i++) { var bx = -0.2 + i * 0.12; ln(c, [bx, 0.04, bx + 0.06, -0.06], LW * 0.9, hs(36, 70, 76)); }
      c.restore();
    } else if (w === "phone") {
      ART.rrect(c, -0.05, -0.09, 0.1, 0.18, 0.02); fi(c, "#2a2d34", LW * 0.8); ART.rrect(c, -0.04, -0.075, 0.08, 0.14, 0.012); c.fillStyle = hs(200, 50, 68); c.fill();
    } else if (w === "basket") {
      c.beginPath(); c.moveTo(-0.26, 0.04); c.bezierCurveTo(-0.28, -0.34, 0.28, -0.34, 0.26, 0.04); c.lineWidth = LW * 2.2; c.strokeStyle = INK; c.stroke(); c.lineWidth = LW * 0.9; c.strokeStyle = hs(38, 50, 66); c.stroke();
      var fr = [[0, 60, 46], [28, 80, 52], [95, 45, 40], [50, 75, 55]];
      for (i = 0; i < 4; i++) { var q = fr[(i + k) % 4]; circ(c, -0.15 + i * 0.1, 0.02 - (i % 2) * 0.03, 0.055); fi(c, hs(q[0], q[1], q[2]), LW * 0.7); }
      c.beginPath(); c.moveTo(-0.3, 0.06); c.lineTo(0.3, 0.06); c.lineTo(0.24, 0.34); c.lineTo(-0.24, 0.34); c.closePath(); fi(c, hs(38, 48, 54), LW);
      c.save(); c.clip(); for (i = 0; i < 4; i++) ln(c, [-0.3, 0.12 + i * 0.06, 0.3, 0.12 + i * 0.06], LW * 0.45, "rgba(60,30,8,.4)"); c.fillStyle = "rgba(40,25,15,.14)"; c.fillRect(0.06, 0, 0.3, 0.5); c.restore();
    } else if (w === "tray") {
      ell(c, 0, 0.03, 0.38, 0.06); fi(c, hs(210, 8, 68), LW);
      for (i = 0; i < 3; i++) {
        var tx = -0.17 + i * 0.17;
        if ((i + k) % 2 === 0) { c.beginPath(); c.moveTo(tx - 0.07, -0.07); c.lineTo(tx + 0.07, -0.07); c.quadraticCurveTo(tx + 0.07, 0.03, tx, 0.04); c.quadraticCurveTo(tx - 0.07, 0.03, tx - 0.07, -0.07); fi(c, hs(h2, 30, 72), LW * 0.8); }
        else { circ(c, tx, -0.04, 0.065); fi(c, hs(40, 55, 78), LW * 0.8); ln(c, [tx - 0.03, -0.05, tx + 0.03, -0.07], LW * 0.6, "rgba(120,70,20,.6)"); }
      }
    } else if (w === "newspaper") {
      c.beginPath(); c.moveTo(-0.3, -0.34); c.lineTo(0, -0.3); c.lineTo(0.3, -0.35); c.lineTo(0.3, 0.3); c.lineTo(0, 0.34); c.lineTo(-0.3, 0.3); c.closePath(); fi(c, hs(44, 28, 86), LW);
      c.save(); c.clip(); c.fillStyle = "rgba(40,25,15,.1)"; c.fillRect(0, -0.4, 0.4, 0.8); c.fillStyle = "#3a3126"; c.fillRect(-0.24, -0.26, 0.2, 0.06); c.fillRect(0.06, -0.27, 0.18, 0.05);
      c.fillStyle = "rgba(60,50,40,.35)"; c.fillRect(-0.24, -0.15, 0.16, 0.14);
      for (i = 0; i < 6; i++) { ln(c, [-0.24, 0.04 + i * 0.045, -0.04, 0.04 + i * 0.045], LW * 0.5, "rgba(40,30,20,.5)", "butt"); ln(c, [0.06, -0.15 + i * 0.045, 0.24, -0.15 + i * 0.045], LW * 0.5, "rgba(40,30,20,.5)", "butt"); }
      c.restore(); ln(c, [0, -0.3, 0, 0.34], LW * 0.7, "rgba(0,0,0,.4)");
    } else if (w === "ladle" || w === "tongs") {
      c.save(); c.rotate(-0.3);
      if (w === "ladle") { ln(c, [-0.3, 0, 0.26, 0], 0.05 + LW * 2, INK); ln(c, [-0.3, 0, 0.26, 0], 0.05, hs(28, 40, 48)); c.beginPath(); c.arc(0.33, 0.01, 0.08, 0, 6.2832); fi(c, hs(210, 8, 64), LW); c.beginPath(); c.arc(0.33, 0.01, 0.05, 0, 6.2832); c.fillStyle = hs(210, 8, 36); c.fill(); }
      else { ln(c, [-0.28, -0.015, 0.3, -0.05], 0.04 + LW * 2, INK); ln(c, [-0.28, 0.025, 0.3, 0.05], 0.04 + LW * 2, INK); ln(c, [-0.28, -0.015, 0.3, -0.05], 0.04, hs(210, 8, 72)); ln(c, [-0.28, 0.025, 0.3, 0.05], 0.04, hs(210, 8, 62)); }
      c.restore();
    } else if (w === "fruit") {
      var fk = k % 3, fc = fk === 0 ? [4, 62, 46] : fk === 1 ? [26, 80, 54] : [92, 50, 46];
      circ(c, 0, 0.02, 0.09); fi(c, hs(fc[0], fc[1], fc[2]), LW * 0.9); c.save(); c.clip(); c.fillStyle = "rgba(40,25,15,.16)"; c.fillRect(0.03, -0.1, 0.2, 0.25); c.restore();
      circ(c, -0.035, -0.015, 0.02); c.fillStyle = "rgba(255,255,255,.55)"; c.fill(); ln(c, [0, -0.06, 0.01, -0.12], LW * 1.1); ell(c, 0.04, -0.1, 0.04, 0.02, -0.5); fi(c, "#5d8a3c", LW * 0.6);
    } else if (w === "bottle") {
      var b2 = [[110, 40, 32], [28, 55, 32], [205, 40, 42]][k % 3];
      c.beginPath(); c.moveTo(-0.045, 0.17); c.lineTo(-0.045, -0.03); c.quadraticCurveTo(-0.045, -0.06, -0.022, -0.09); c.lineTo(-0.022, -0.15); c.lineTo(0.022, -0.15); c.lineTo(0.022, -0.09); c.quadraticCurveTo(0.045, -0.06, 0.045, -0.03); c.lineTo(0.045, 0.17); c.closePath(); fi(c, hs(b2[0], b2[1], b2[2]), LW * 0.9);
      c.save(); c.clip(); c.fillStyle = hs(45, 30, 84); c.fillRect(-0.05, 0.03, 0.1, 0.07); c.restore(); ln(c, [-0.03, -0.02, -0.03, 0.15], LW * 0.6, "rgba(255,255,255,.5)");
      c.fillStyle = hs(40, 60, 50); c.fillRect(-0.025, -0.17, 0.05, 0.03);
    } else if (w === "rod") {
      ln(c, [-0.5, 0.14, 0.2, -0.04], 0.06 + LW * 2, INK); ln(c, [-0.5, 0.14, 0.2, -0.04], 0.06, hs(28, 45, 40));
      ln(c, [0.2, -0.04, 1.2, -0.3, 2.0, -0.12], 0.024 + LW * 1.6, INK); ln(c, [0.2, -0.04, 1.2, -0.3, 2.0, -0.12], 0.024, hs(30, 30, 56));
      ln(c, [2.0, -0.12, 2.0, 0.9], LW * 0.5, "rgba(40,30,20,.7)");
      ell(c, 2.0, 0.96, 0.04, 0.06); fi(c, "#d94a3a", LW * 0.7);
      ell(c, -0.04, 0.07, 0.1, 0.075); fi(c, hs(215, 12, 40), LW * 0.8); circ(c, -0.04, 0.07, 0.03); c.fillStyle = hs(210, 8, 70); c.fill();
    } else if (w === "book") {
      c.beginPath(); c.moveTo(-0.33, -0.2); c.lineTo(0, -0.15); c.lineTo(0.33, -0.2); c.lineTo(0.33, 0.24); c.lineTo(0, 0.28); c.lineTo(-0.33, 0.24); c.closePath(); fi(c, hs(h2 + 20, 38, 40), LW);
      c.beginPath(); c.moveTo(-0.29, -0.16); c.lineTo(0, -0.12); c.lineTo(0.29, -0.16); c.lineTo(0.29, 0.2); c.lineTo(0, 0.24); c.lineTo(-0.29, 0.2); c.closePath(); fi(c, hs(44, 30, 90), LW * 0.7);
      ln(c, [0, -0.12, 0, 0.24], LW * 0.7); for (i = 0; i < 4; i++) { ln(c, [-0.23, -0.06 + i * 0.07, -0.06, -0.04 + i * 0.07], LW * 0.5, "rgba(60,50,40,.5)"); ln(c, [0.06, -0.04 + i * 0.07, 0.23, -0.06 + i * 0.07], LW * 0.5, "rgba(60,50,40,.5)"); }
    } else if (w === "binoc") {
      for (i = -1; i <= 1; i += 2) { ART.rrect(c, i * 0.1 - 0.06, -0.13, 0.12, 0.26, 0.04); fi(c, "#3c4a44", LW); ell(c, i * 0.1, 0.14, 0.075, 0.04); fi(c, "#26302c", LW * 0.8); }
      ART.rrect(c, -0.06, -0.06, 0.12, 0.08, 0.02); fi(c, "#4c5c54", LW * 0.8);
    } else if (w === "ball") {
      circ(c, 0, 0, 0.17); fi(c, "#f3eee0", LW); c.save(); c.clip();
      var cols = ["#d8513f", "#e8b53c", "#3f86b8"]; for (i = 0; i < 3; i++) { c.fillStyle = cols[i]; c.beginPath(); c.moveTo(0, -0.2); c.quadraticCurveTo(-0.2 + i * 0.2, 0, 0.02 + i * 0.07, 0.2); c.lineTo(0.08 + i * 0.07, 0.2); c.quadraticCurveTo(-0.12 + i * 0.2, 0, 0.06, -0.2); c.fill(); }
      c.fillStyle = "rgba(40,25,15,.14)"; c.fillRect(0.06, -0.2, 0.2, 0.4); c.restore(); circ(c, 0, 0, 0.17); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    }
  }

  // ---------- 본체 ----------
  ART.types.animal = function (ctx, o) {
    var u = o.r || 40, a = ((o.a | 0) % 10 + 10) % 10, A = SP[a], k = o.k | 0, R = ART.rnd((k * 2654435761 + a * 977 + 13) >>> 0);
    LW = cl(u * 0.036, 1.3, 2.1) / u;
    var s = o.s | 0, p = o.p | 0, e = o.e | 0, v = o.v | 0, w = ITEM[o.w] ? o.w : null, lum = cl(o.l || 52, 42, 60);
    var iclass = w ? ITEM[w] : null;
    // 색
    var fur = A.fur.slice(), bel = A.bel.slice(), dk = A.dk.slice(), j = R(), j2 = R(), j3 = R();
    if (a === 2) { var rv = k % 3; if (rv === 1) { fur = [30, 32, 68]; bel = [34, 30, 88]; } else if (rv === 2) { fur = [220, 6, 72]; bel = [0, 0, 96]; } }
    if (a === 9) { var cv = k % 3; if (cv === 1) { fur = [215, 8, 58]; bel = [0, 0, 92]; } else if (cv === 2) { fur = [28, 12, 24]; bel = [0, 0, 94]; dk = [0, 0, 14]; } }
    if (a === 1) { if (k % 2) { fur = [28, 38, 46]; bel = [32, 36, 68]; } }
    if (a === 0) fur[2] += (j - 0.5) * 8; else fur[2] += (j - 0.5) * 6;
    fur[0] += (j2 - 0.5) * 6;
    function F(d) { return hs(fur[0], fur[1], fur[2] + (d || 0)); }
    function B(d) { return hs(bel[0], bel[1], bel[2] + (d || 0)); }
    function D(d) { return hs(dk[0], dk[1], dk[2] + (d || 0)); }
    var furC = F(), furD = F(-12), belC = B(), dkC = D();
    var top = hs(o.h, 40, lum), topD = hs(o.h, 42, lum - 14), topL = hs(o.h, 38, lum + 9);
    var pants = hs(o.h2, 28, 34), pantsD = hs(o.h2, 30, 25);
    var shoeC = SHOE[k % 5]; var shoe = hs(shoeC[0], shoeC[1], shoeC[2]), shoeL = hs(shoeC[0], shoeC[1] * 0.6, shoeC[2] + 22);
    var sit = p === 6, kid = u < 34;

    // ----- 자세 -----
    var HY = sit ? -0.5 : -0.93, TL = 0.58, SY = HY - TL, bw = A.bw, sw = 0.36 * bw + 0.07;
    if (a === 6) { SY = -1.38; sw = 0.42; }
    var lean = 0, tilt = 0, g0 = [-0.2, 0, 0], g1 = [0.2, 0, 0];
    var hl, hr, tl = "relax", tr = "relax", hipx = 0;
    var hang = sw + 0.07;
    hl = [-hang, SY + 0.8]; hr = [hang, SY + 0.8];
    if (p === 0) { hipx = ((k >> 3) % 3 - 1) * 0.03; tilt = ((k >> 5) % 3 - 1) * 0.04; if (k % 4 === 0) { hl = [-sw + 0.0, SY + 0.7]; tl = "fist"; } }
    else if (p === 1) { lean = 0.06; g0 = [-0.34, 0, 0.0]; g1 = [0.36, 0, 0.1]; hl = [-hang + 0.3, SY + 0.74]; hr = [hang - 0.25, SY + 0.8]; tilt = 0.03; }
    else if (p === 3) { hr = [sw + 0.34, SY - 0.72]; tr = "open"; tilt = -0.06; }
    else if (p === 4) { hr = [1.2, SY + 0.08]; tr = "point"; hl = [-sw + 0.02, SY + 0.7]; tl = "fist"; tilt = 0.04; }
    else if (p === 5) { hr = [sw + 0.16, SY + 0.82]; tr = "grip"; if (k % 2) { hl = [-sw + 0.02, SY + 0.7]; tl = "fist"; } }
    else if (p === 6) { g0 = [0.46, 0, 0]; g1 = [0.7, 0, 0]; hipx = -0.08; hl = [0.08, SY + 0.66]; hr = [0.5, SY + 0.62]; }
    else if (p === 7) { hr = [0.5, SY - 0.9]; tr = "grip"; hl = [-sw - 0.28, SY + 0.4]; tl = "open"; tilt = -0.05; }
    else if (p === 8) { lean = 0.07; hr = [0.66, SY + 0.58]; hl = [0.36, SY + 0.64]; tr = tl = "grip"; tilt = 0.05; }
    else if (p === 9) { hr = [0.4, SY - 0.2]; tr = "fist"; hl = [-sw + 0.02, SY + 0.7]; tl = "fist"; tilt = 0.05; }
    var item = null, noL = false;   // item {x,y,rot}
    var Fc = [0.38, SY + (sit ? 0.42 : 0.52)];
    function twoHand(hw0) { hl = [Fc[0] - hw0, Fc[1] + 0.05]; hr = [Fc[0] + hw0, Fc[1] + 0.05]; tl = tr = "grip"; }
    if (w) {
      var K = iclass;
      if (w === "binoc") { Fc = [0.45 + lean, SY - 0.22]; item = { x: Fc[0], y: Fc[1], rot: 0 }; hl = [Fc[0] - 0.12, Fc[1] + 0.12]; hr = [Fc[0] + 0.14, Fc[1] + 0.12]; tl = tr = "grip"; tilt = -0.05; }
      else if (w === "rod") { hr = [0.5, SY + 0.6]; hl = [0.26, SY + 0.74]; tl = tr = "grip"; item = { x: hr[0], y: hr[1], rot: -0.85 }; }
      else if ((w === "ladle" || w === "tongs") && p === 8) { hr = [0.78, SY + 0.5]; tr = "grip"; hl = [0.42, SY + 0.7]; tl = "grip"; item = { x: hr[0], y: hr[1], rot: 0.5 }; }
      else if (p === 2) { var hw2 = K === "t" ? 0.3 : K === "h" ? 0.28 : 0.1; if (w === "newspaper") Fc = [0.36, SY + 0.3]; twoHand(hw2); item = { x: Fc[0], y: Fc[1] + (K === "h" ? -0.04 : 0.04), rot: 0 }; if (w === "bread") item.rot = -0.1; }
      else if (p === 8) { var hw8 = K === "t" ? 0.3 : 0.1; twoHand(hw8); item = { x: Fc[0], y: Fc[1] + 0.04, rot: 0 }; }
      else if (K === "t" && p !== 3 && p !== 4 && p !== 7) { if (w === "newspaper") Fc = [0.36, SY + 0.3]; twoHand(w === "box" || w === "tray" ? 0.3 : 0.24); item = { x: Fc[0], y: Fc[1] + (w === "tray" ? 0.08 : 0.02), rot: w === "book" ? -0.1 : 0 }; if (p === 9) { } }
      else if (p === 9 && K !== "h") { item = { x: hr[0], y: hr[1], rot: w === "bottle" ? -0.9 : -0.3 }; }
      else if (p === 7) { item = { x: hr[0], y: hr[1], rot: w === "fish" ? -1.0 : 0 }; }
      else if (p === 3 || p === 4) { var gl = hl; if (K === "h") { hl = [-hang, SY + 0.82]; } else { hl = [-sw - 0.18, SY + 0.72]; } tl = "grip"; item = { x: hl[0], y: hl[1], rot: K === "h" ? 0 : (w === "fish" ? 0.5 : -0.3) }; }
      else if (K === "h") { hr = [p === 6 ? 0.58 : hang, p === 6 ? SY + 0.72 : SY + 0.84]; tr = "grip"; item = { x: hr[0], y: hr[1], rot: 0 }; }
      else { if (p !== 1) hr = [0.52, SY + 0.66]; else hr = [0.4, SY + 0.7]; tr = "grip"; item = { x: hr[0], y: hr[1], rot: w === "fish" ? -0.5 : w === "bread" ? -0.3 : w === "bottle" ? 0.0 : w === "ladle" || w === "tongs" ? 0.5 : w === "rod" ? 0 : -0.1 }; }
    } else if (p === 8) { /* 프라이팬 */ item = { pan: true }; hr = [0.66, SY + 0.6]; hl = [0.3, SY + 0.7]; }

    ctx.save(); ctx.scale(u, u); ctx.lineJoin = "round"; ctx.lineCap = "round";
    // 땅 그림자
    ell(ctx, sit ? 0.35 : 0.02, 0.02, sit ? 0.78 : 0.62, 0.1); ctx.fillStyle = "rgba(30,18,8,.18)"; ctx.fill();
    if (a === 6) { octo(ctx, o, { fur: fur, h: o.h, hl: hl, hr: hr, tl: tl, tr: tr, item: item, w: w, e: e, v: v, p: p, sit: sit, SY: SY, tilt: tilt, k: k, lum: lum, R: R }); ctx.restore(); return; }
    var hip = [hipx, HY], ang = lean / TL, ca = Math.cos(ang), sa = Math.sin(ang);
    var S0 = [hip[0] + sa * TL, hip[1] - ca * TL];   // 어깨 중심
    SY = S0[1];
    var hx = S0[0] + 0.06 + sa * 0.3, hy = SY - 0.3 * ca;
    var hw = A.hw, hh = A.hh; if (kid) { hw *= 1.08; hh *= 1.1; }

    // 의자 (앉기)
    if (sit) {
      ART.rrect(ctx, hipx - 0.3, -0.52, 0.6, 0.07, 0.03); fi(ctx, hs(28, 38, 50), LW);
      ln(ctx, [hipx - 0.24, -0.46, hipx - 0.26, 0], LW * 2.6, INK); ln(ctx, [hipx + 0.24, -0.46, hipx + 0.26, 0], LW * 2.6, INK);
      ln(ctx, [hipx - 0.24, -0.46, hipx - 0.26, 0], LW * 1.1, hs(28, 38, 40)); ln(ctx, [hipx + 0.24, -0.46, hipx + 0.26, 0], LW * 1.1, hs(28, 38, 40));
    }

    // ----- 뒤쪽 부속 (꼬리·지느러미·등껍질) -----
    var TC = [hip[0] - 0.2, HY - 0.1];
    if (a === 0) { c0(); ctx.beginPath(); ctx.moveTo(TC[0], TC[1] + 0.02); ctx.bezierCurveTo(TC[0] - 0.5, TC[1] + 0.18, TC[0] - 1.0, TC[1] - 0.3, TC[0] - 0.82, TC[1] - 0.95); ctx.bezierCurveTo(TC[0] - 0.62, TC[1] - 0.6, TC[0] - 0.4, TC[1] - 0.5, TC[0] + 0.02, TC[1] - 0.3); ctx.closePath(); fi(ctx, F(), LW);
      ctx.save(); ctx.clip(); ctx.fillStyle = "#f7f1e6"; ctx.fillRect(TC[0] - 1.3, TC[1] - 1.4, 1.2, 0.95); ctx.fillStyle = "rgba(40,25,15,.14)"; ctx.fillRect(TC[0] - 1.3, TC[1] - 0.1, 1.5, 0.4); ctx.restore(); }
    else if (a === 9) { var tp = [[TC[0], TC[1] + 0.02], [TC[0] - 0.4, TC[1] + 0.1], [TC[0] - 0.7, TC[1] - 0.2], [TC[0] - 0.68, TC[1] - 0.68]]; var tb = bez(tp[0], [TC[0] - 0.85, TC[1] + 0.2], tp[3], 10); taper(ctx, tb, 0.14, 0.11, F()); }
    else if (a === 1) { circ(ctx, TC[0] - 0.1, TC[1] + 0.05, 0.13); fi(ctx, furD, LW); }
    else if (a === 2) { circ(ctx, TC[0] - 0.12, TC[1], 0.15); fi(ctx, "#fbf8f2", LW); }
    else if (a === 5) { var ot = bez([TC[0], TC[1] + 0.12], [TC[0] - 0.8, TC[1] + 0.5], [TC[0] - 1.2, HY + 0.72], 12); taper(ctx, ot, 0.3, 0.06, F(-4)); }
    else if (a === 3) { ctx.beginPath(); ctx.moveTo(TC[0] + 0.05, TC[1] + 0.2); ctx.quadraticCurveTo(TC[0] - 0.4, TC[1] + 0.1, TC[0] - 0.78, TC[1] - 0.55); ctx.quadraticCurveTo(TC[0] - 0.6, TC[1] + 0.0, TC[0] - 0.82, TC[1] + 0.45); ctx.quadraticCurveTo(TC[0] - 0.3, TC[1] + 0.25, TC[0] + 0.05, TC[1] + 0.35); ctx.closePath(); fi(ctx, F(-6), LW); }
    else if (a === 4) { var dt = bez([TC[0], TC[1] + 0.2], [TC[0] - 0.55, TC[1] + 0.2], [TC[0] - 0.75, TC[1] - 0.3], 8); taper(ctx, dt, 0.18, 0.1, F(-4)); ctx.beginPath(); ctx.moveTo(TC[0] - 0.75, TC[1] - 0.3); ctx.quadraticCurveTo(TC[0] - 0.62, TC[1] - 0.45, TC[0] - 0.4, TC[1] - 0.55); ctx.quadraticCurveTo(TC[0] - 0.58, TC[1] - 0.3, TC[0] - 0.75, TC[1] - 0.3); ctx.quadraticCurveTo(TC[0] - 0.95, TC[1] - 0.35, TC[0] - 1.1, TC[1] - 0.55); ctx.quadraticCurveTo(TC[0] - 0.95, TC[1] - 0.2, TC[0] - 0.75, TC[1] - 0.3); fi(ctx, F(-4), LW); }
    else if (a === 7) { poly(ctx, [TC[0] + 0.05, TC[1] + 0.1, TC[0] - 0.4, TC[1] + 0.22, TC[0] + 0.05, TC[1] + 0.32]); fi(ctx, F(-4), LW); }
    else if (a === 8) { ell(ctx, TC[0] - 0.12, TC[1] + 0.12, 0.2, 0.06, 0.3); fi(ctx, "#d9d6cf", LW * 0.8); ell(ctx, TC[0] - 0.1, TC[1] + 0.2, 0.2, 0.06, 0.1); fi(ctx, "#cfccc5", LW * 0.8); }
    function c0() { }
    if (a === 3 || a === 4) {   // 등지느러미
      var fx = S0[0] - 0.22, fy = SY + 0.18;
      ctx.beginPath(); ctx.moveTo(fx + 0.12, fy + 0.05); ctx.quadraticCurveTo(fx - 0.02, fy - 0.45, fx - 0.4, fy - 0.78); ctx.quadraticCurveTo(fx - 0.38, fy - 0.2, fx - 0.34, fy + 0.2); ctx.closePath(); fi(ctx, F(-8), LW);
    }
    if (a === 7) {   // 등껍질
      var shx = S0[0] - 0.26, shy = (SY + HY) / 2 - 0.1;
      ell(ctx, shx, shy, 0.66, 0.6); fi(ctx, hs(36, 38, 36), LW);
      ctx.save(); ctx.clip(); ctx.strokeStyle = INK; ctx.lineWidth = LW * 0.8; ctx.globalAlpha = 0.5;
      for (var hi = 0; hi < 3; hi++) { ctx.beginPath(); ctx.arc(shx - 0.45 + hi * 0.0, shy - 0.28 + hi * 0.28, 0.2, 0, 6.2832); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(shx - 0.52, shy + 0.05, 0.24, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.arc(shx - 0.2, shy - 0.5, 0.2, 0, 6.2832); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(255,255,255,.1)"; ctx.fillRect(shx - 0.7, shy - 0.65, 0.5, 0.4); ctx.restore();
      ell(ctx, shx, shy, 0.66, 0.6); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke();
    }

    // ----- 다리 -----
    var wl = 0.2 * cl(bw, 0.86, 1.2);
    var longPants = !A.shorts && s !== 3;
    var shortLen = 0.5;
    function leg(g, back) {
      var hp = [hip[0] + (back ? -1 : 1) * 0.15 * bw, HY], gx = g[0] + (back ? 0 : 0), ax = gx - 0.02 + (sit ? 0 : hip[0] * 0), ay = -0.1 - g[2];
      if (!sit) ax = g[0] + hip[0] - 0.01;
      var kk = ik(hp[0], hp[1], ax, ay, 0.45, 0.43, hp[0] + 1.2, hp[1] - 0.1), pts = [hp[0], hp[1], kk[0], kk[1], kk[2], kk[3]];
      var wd = a === 8 ? 0.09 : wl, lc = a === 8 ? hs(34, 80, 58) : furC;
      ln(ctx, pts, wd + LW * 2, INK); ln(ctx, pts, wd * 0.98, a === 8 ? lc : furC);
      ln(ctx, [kk[0] + 0.03, kk[1] - 0.03, kk[2] + 0.03, kk[3]], wd * 0.28, furD, "round", 0.5);
      // 바지
      if (s !== 3 || sit === false && false) {
        var pc = pants, ww = (a === 8 ? 0.2 : wl) + 0.035;
        if (longPants) {
          ln(ctx, pts, ww + LW * 2, INK, "butt"); ln(ctx, pts, ww, pc, "butt");
          ln(ctx, [kk[0] + 0.05, kk[1], kk[2] + 0.05, kk[3] - 0.04], ww * 0.28, pantsD, "round", 0.6);
          var dx = kk[2] - kk[0], dy = kk[3] - kk[1], dl = Math.hypot(dx, dy) || 1; ln(ctx, [kk[2] - dy / dl * ww / 2, kk[3] + dx / dl * ww / 2, kk[2] + dy / dl * ww / 2, kk[3] - dx / dl * ww / 2], LW, INK, "butt");
        } else {
          var t = shortLen / 0.45, ex = hp[0] + (kk[0] - hp[0]) * t, ey = hp[1] + (kk[1] - hp[1]) * t, p2 = [hp[0], hp[1], ex, ey];
          ln(ctx, p2, ww + LW * 2, INK, "butt"); ln(ctx, p2, ww, pc, "butt"); ln(ctx, [hp[0] + 0.05, hp[1], ex + 0.05, ey], ww * 0.28, pantsD, "round", 0.6);
          var dx2 = ex - hp[0], dy2 = ey - hp[1], dl2 = Math.hypot(dx2, dy2) || 1; ln(ctx, [ex - dy2 / dl2 * ww / 2, ey + dx2 / dl2 * ww / 2, ex + dy2 / dl2 * ww / 2, ey - dx2 / dl2 * ww / 2], LW, INK, "butt");
        }
      }
      // 발
      var fx = kk[2], fyb = g[2] ? -g[2] : 0;
      ctx.save(); ctx.translate(fx - 0.01, fyb);
      if (A.foot === "shoe") {
        ctx.beginPath(); ctx.moveTo(-0.1, -0.16); ctx.lineTo(0.07, -0.16); ctx.bezierCurveTo(0.08, -0.08, 0.2, -0.08, 0.25, -0.02); ctx.bezierCurveTo(0.27, 0.0, 0.26, 0.03, 0.22, 0.03); ctx.lineTo(-0.11, 0.03); ctx.bezierCurveTo(-0.14, 0.0, -0.14, -0.1, -0.1, -0.16); ctx.closePath(); fi(ctx, shoe, LW);
        ctx.beginPath(); ctx.moveTo(-0.13, -0.03); ctx.lineTo(0.25, -0.03); ctx.lineTo(0.26, 0.03); ctx.lineTo(-0.12, 0.03); ctx.closePath(); fi(ctx, shoeL, LW * 0.8);
      } else if (a === 8) {   // 물갈퀴
        ctx.beginPath(); ctx.moveTo(-0.04, -0.1); ctx.lineTo(0.05, -0.1); ctx.lineTo(0.34, 0.03); ctx.lineTo(0.18, 0.05); ctx.lineTo(0.1, 0.02); ctx.lineTo(-0.04, 0.03); ctx.closePath(); fi(ctx, hs(34, 80, 58), LW);
      } else {
        ctx.beginPath(); ctx.moveTo(-0.09, -0.15); ctx.lineTo(0.07, -0.15); ctx.bezierCurveTo(0.1, -0.07, 0.2, -0.05, 0.26, 0.0); ctx.bezierCurveTo(0.27, 0.03, 0.24, 0.04, 0.2, 0.04); ctx.lineTo(-0.1, 0.04); ctx.bezierCurveTo(-0.14, 0.0, -0.12, -0.1, -0.09, -0.15); ctx.closePath(); fi(ctx, furC, LW);
        ln(ctx, [0.15, 0.0, 0.14, 0.04], LW * 0.6); ln(ctx, [0.2, -0.02, 0.2, 0.04], LW * 0.6);
      }
      ctx.restore();
    }
    var gg0 = [g0[0], 0, g0[2]], gg1 = [g1[0], 0, g1[2]];
    leg(gg0, true); leg(gg1, false);

    // ----- 몸통 -----
    var hwd = 0.33 * bw + 0.06, sw2 = sw;
    ctx.save(); ctx.translate(hip[0], hip[1]); ctx.rotate(ang);   // 몸통 좌표: 원점=엉덩이, 위쪽 = -y
    function bodyPath(ex) {
      ex = ex || 0; var bulge = (a === 1 || a === 5 || a === 7) ? 0.08 : 0.03;
      ctx.beginPath(); ctx.moveTo(-sw2 - ex, -TL); ctx.quadraticCurveTo(0, -TL - 0.08, sw2 + ex, -TL);
      ctx.bezierCurveTo(sw2 + ex + bulge + 0.04, -TL * 0.6, hwd + ex + bulge, -0.2, hwd + ex, 0.02);
      ctx.lineTo(-hwd - ex, 0.02); ctx.bezierCurveTo(-hwd - ex - bulge, -0.2, -sw2 - ex - bulge - 0.04, -TL * 0.6, -sw2 - ex, -TL); ctx.closePath();
    }
    bodyPath(); fi(ctx, a === 8 ? "#f4f1ea" : furC, LW);
    if (s === 1 || s === 3 + 99 || A.bel) { /* 배 */ }
    // 배 색(옷이 열린 부분에 보임)
    bodyPath(); ctx.save(); ctx.clip(); ctx.fillStyle = belC; ctx.beginPath(); ctx.ellipse(0.04, -0.3, 0.3 * bw, 0.4, 0, 0, 6.2832); ctx.fill(); ctx.restore();
    var shirtC = hs(o.h2 + 160, 18, 86);
    var hemY = -0.1;
    if (s === 0 || s === 4 || s === 2 || s === 5) {
      var main = s === 4 ? hs(o.h, 22, 90) : s === 2 ? hs(o.h2 + 170, 22, 86) : top;
      bodyPath(); ctx.save(); ctx.clip(); ctx.fillStyle = main; ctx.fillRect(-1, -TL - 0.2, 2, TL + 0.2 + (s === 4 ? hemY + 0.1 : hemY));
      if (s === 0 && k % 3 === 0) { ctx.fillStyle = topL; for (var si = 0; si < 5; si++) ctx.fillRect(-1, -TL + 0.06 + si * 0.14, 2, 0.06); }
      ctx.restore();
      bodyPath(); shadeClip(ctx, "rgba(40,25,15,.14)", 0.12 * bw, -TL - 0.1, 0.5, TL + 0.2);
      var hemy = s === 4 ? hemY + 0.1 : hemY; ln(ctx, [-hwd - 0.02, hemy, hwd + 0.02, hemy], LW, INK, "butt");
      // 목선
      ctx.beginPath(); ctx.moveTo(-0.2, -TL + 0.0); ctx.quadraticCurveTo(0.0, -TL + (s === 4 ? 0.26 : 0.17), 0.2, -TL + 0.0); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke();
      if (s === 4) {
        ln(ctx, [0, -TL + 0.15, 0, hemY + 0.0], LW * 0.8, INK, "butt", 0.6);
        for (var bi = 0; bi < 3; bi++) { circ(ctx, -0.08, -TL + 0.28 + bi * 0.14, 0.03); fi(ctx, hs(o.h, 40, 60), LW * 0.6); circ(ctx, 0.09, -TL + 0.28 + bi * 0.14, 0.03); fi(ctx, hs(o.h, 40, 60), LW * 0.6); }
        poly(ctx, [-0.17, -TL + 0.02, 0.17, -TL + 0.02, 0.0, -TL + 0.3]); fi(ctx, hs(o.h, 55, 52), LW * 0.8);
      }
      if (s === 5) {   // 후드 주머니 + 끈
        ctx.beginPath(); ctx.moveTo(-0.25 * bw, -0.38); ctx.lineTo(0.25 * bw + 0.05, -0.38); ctx.lineTo(0.3 * bw + 0.06, -0.12); ctx.lineTo(-0.3 * bw - 0.04, -0.12); ctx.closePath(); fi(ctx, topD, LW * 0.8);
        ln(ctx, [-0.08, -TL + 0.14, -0.08, -TL + 0.4], LW * 1.2, "#f0e8d8"); ln(ctx, [0.08, -TL + 0.14, 0.08, -TL + 0.4], LW * 1.2, "#f0e8d8");
      }
      if (s === 2) {   // 앞치마
        var ah = 0.3;
        ctx.beginPath(); ctx.moveTo(-0.22 * bw, -TL + 0.14); ctx.lineTo(0.22 * bw, -TL + 0.14); ctx.lineTo(0.3 * bw + 0.04, -0.25); ctx.lineTo(hwd + 0.08, ah); ctx.lineTo(-hwd - 0.08, ah); ctx.lineTo(-0.3 * bw - 0.04, -0.25); ctx.closePath(); fi(ctx, top, LW);
        ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(40,25,15,.14)"; ctx.fillRect(0.08, -TL, 0.5, TL + 0.5); ctx.restore();
        ART.rrect(ctx, -0.14, -0.28, 0.28, 0.2, 0.02); ctx.lineWidth = LW * 0.8; ctx.strokeStyle = INK; ctx.stroke();
        ln(ctx, [-0.22 * bw, -TL + 0.14, -0.12, -TL - 0.02], LW * 1.3, topD); ln(ctx, [0.22 * bw, -TL + 0.14, 0.12, -TL - 0.02], LW * 1.3, topD);
      }
    } else if (s === 1) {   // 조끼 / 점퍼 열림
      bodyPath(); ctx.save(); ctx.clip();
      ctx.fillStyle = shirtC; ctx.beginPath(); ctx.moveTo(-0.14, -TL); ctx.lineTo(0.14, -TL); ctx.lineTo(0.12, -0.1); ctx.lineTo(-0.12, -0.1); ctx.fill();
      ctx.fillStyle = top; ctx.beginPath(); ctx.moveTo(-1, -TL - 0.2); ctx.lineTo(-0.15, -TL - 0.2); ctx.lineTo(-0.1, -0.12); ctx.lineTo(-1, -0.12); ctx.fill();
      ctx.beginPath(); ctx.moveTo(1, -TL - 0.2); ctx.lineTo(0.15, -TL - 0.2); ctx.lineTo(0.11, -0.12); ctx.lineTo(1, -0.12); ctx.fill();
      ctx.fillStyle = "rgba(40,25,15,.15)"; ctx.beginPath(); ctx.moveTo(1, -TL - 0.2); ctx.lineTo(0.15, -TL - 0.2); ctx.lineTo(0.11, -0.12); ctx.lineTo(1, -0.12); ctx.fill(); ctx.restore();
      ln(ctx, [-0.15, -TL + 0.0, -0.1, -0.12], LW, INK, "butt"); ln(ctx, [0.15, -TL + 0.0, 0.11, -0.12], LW, INK, "butt"); ln(ctx, [-hwd - 0.02, -0.12, hwd + 0.02, -0.12], LW, INK, "butt");
      ART.rrect(ctx, 0.14, -0.36, 0.16 * bw, 0.14, 0.02); ctx.lineWidth = LW * 0.8; ctx.strokeStyle = INK; ctx.stroke(); ART.rrect(ctx, -0.3 * bw - 0.1, -0.36, 0.16 * bw, 0.14, 0.02); ctx.stroke();
    } else if (s === 3) {   // 원피스
      ctx.beginPath(); ctx.moveTo(-sw2, -TL); ctx.quadraticCurveTo(0, -TL - 0.08, sw2, -TL); ctx.bezierCurveTo(sw2 + 0.04, -TL * 0.6, hwd + 0.04, -0.3, hwd + 0.26, 0.3); ctx.quadraticCurveTo(0, 0.4, -hwd - 0.26, 0.3); ctx.bezierCurveTo(-hwd - 0.04, -0.3, -sw2 - 0.04, -TL * 0.6, -sw2, -TL); ctx.closePath(); fi(ctx, top, LW);
      ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(40,25,15,.14)"; ctx.fillRect(0.1 * bw, -TL, 0.6, TL + 0.6); ctx.fillStyle = topL; ctx.fillRect(-1, -0.2, 2, 0.06); ctx.restore();
      ctx.beginPath(); ctx.moveTo(-0.2, -TL); ctx.quadraticCurveTo(0, -TL + 0.17, 0.2, -TL); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke();
    }
    ctx.restore();   // 몸통 변환 해제
    // 목도리
    if (v === 3) {
      var nx = hx - 0.06, ny = SY + 0.03;
      ell(ctx, nx, ny, sw * 0.92, 0.12); fi(ctx, hs(o.h2, 50, 52), LW);
      ln(ctx, [nx - sw * 0.7, ny - 0.0, nx - sw * 0.9, ny + 0.0], LW, INK);
      ctx.beginPath(); ctx.moveTo(nx + 0.06, ny + 0.06); ctx.lineTo(nx + 0.26, ny + 0.1); ctx.lineTo(nx + 0.3, ny + 0.42); ctx.lineTo(nx + 0.12, ny + 0.42); ctx.closePath(); fi(ctx, hs(o.h2, 50, 58), LW);
      ln(ctx, [nx + 0.13, ny + 0.3, nx + 0.29, ny + 0.3], LW * 1.5, hs(o.h2 + 60, 40, 84), "butt");
    }
    // 후드 뭉치
    if (s === 5) { ell(ctx, hx - 0.08, SY + 0.03, sw * 0.95, 0.13); fi(ctx, topD, LW); }

    // ----- 머리 -----
    var nkx = hx - 0.04, nky = SY + 0.02;
    if (a === 8 || a === 5) { }
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(tilt + ang * 0.4); ctx.translate(-hx, -hy);
    head(ctx, a, { x: hx, y: hy, hw: hw, hh: hh, e: e, v: v, k: k, R: R, F: F, B: B, D: D, fur: fur, o: o, kid: kid, s: s });
    ctx.restore();

    // ----- 팔 -----
    var aw = (a === 1 ? 0.2 : a === 8 ? 0.13 : 0.16) * (kid ? 1 : 1);
    var shL = [S0[0] - sw * 0.88, SY + 0.1], shR = [S0[0] + sw * 0.88, SY + 0.1];
    var slv = s === 0 || s === 3 ? 0.5 : s === 2 ? 1.0 : (s === 4 || s === 5) ? 2.0 : 0;
    var slc = s === 4 ? hs(o.h, 22, 90) : s === 3 ? top : s === 2 ? hs(o.h2 + 170, 22, 86) : top;
    function armF(sh, hnd, side) {
      var e1 = ik(sh[0], sh[1], hnd[0], hnd[1], 0.43, 0.44, sh[0] + side * 0.12, sh[1] + 1.0), pts = [sh[0], sh[1], e1[0], e1[1], e1[2], e1[3]];
      var fc = a === 8 ? "#f4f1ea" : furC, awx = aw;
      ln(ctx, pts, awx + LW * 2, INK); ln(ctx, pts, awx, fc); ln(ctx, [sh[0] + 0.04, sh[1], e1[0] + 0.04, e1[1], e1[2] + 0.04, e1[3]], awx * 0.28, furD, "round", 0.45);
      if (a === 8) { ln(ctx, [e1[0] + (e1[2] - e1[0]) * 0.55, e1[1] + (e1[3] - e1[1]) * 0.55, e1[2], e1[3]], awx, hs(215, 10, 40), "butt"); }
      if (slv > 0) {
        var sp = [sh[0], sh[1]], tt;
        if (slv <= 1) { tt = slv * (a === 1 ? 0.9 : 1); sp = [sh[0], sh[1], sh[0] + (e1[0] - sh[0]) * tt * 0.75, sh[1] + (e1[1] - sh[1]) * tt * 0.75]; }
        else { tt = Math.min(1, slv - 1) * 0.92; sp = [sh[0], sh[1], e1[0], e1[1], e1[0] + (e1[2] - e1[0]) * tt, e1[1] + (e1[3] - e1[1]) * tt]; }
        var sw3 = awx + 0.045; ln(ctx, sp, sw3 + LW * 2, INK, "butt"); ln(ctx, sp, sw3, slc, "butt"); ln(ctx, [sp[0] + 0.05, sp[1], sp[2] + 0.05, sp[3]], sw3 * 0.28, topD, "round", 0.5);
        var n2 = sp.length, ddx = sp[n2 - 2] - sp[n2 - 4], ddy = sp[n2 - 1] - sp[n2 - 3], dd = Math.hypot(ddx, ddy) || 1;
        ln(ctx, [sp[n2 - 2] - ddy / dd * sw3 / 2, sp[n2 - 1] + ddx / dd * sw3 / 2, sp[n2 - 2] + ddy / dd * sw3 / 2, sp[n2 - 1] - ddx / dd * sw3 / 2], LW * 1.1, INK, "butt");
      }
      return [e1[2], e1[3]];
    }
    var pL = armF(shL, hl, -1), pR = armF(shR, hr, 1);
    // 물건
    if (item && item.pan) {
      ctx.save(); ctx.translate(pL[0] + 0.12, pL[1] + 0.02); ell(ctx, 0.1, 0.0, 0.3, 0.07); fi(ctx, hs(220, 8, 22), LW); ell(ctx, 0.1, -0.01, 0.24, 0.04); ctx.fillStyle = hs(30, 30, 30); ctx.fill();
      ctx.restore();
    } else if (item && w) { ctx.save(); ctx.translate(item.x, item.y); ctx.rotate(item.rot); drawItem(ctx, w, o); ctx.restore(); }
    if (p === 8 && w && (w === "ladle" || w === "tongs")) { ctx.save(); ctx.translate(pL[0] + 0.08, pL[1] + 0.05); ell(ctx, 0.1, 0.0, 0.28, 0.065); fi(ctx, hs(220, 8, 22), LW); ell(ctx, 0.1, -0.01, 0.22, 0.04); ctx.fillStyle = hs(30, 30, 30); ctx.fill(); ctx.restore(); }
    var hcol = a === 8 ? hs(215, 10, 48) : furC;
    hand(ctx, pL[0], pL[1], tl, hcol, 1, furD); hand(ctx, pR[0], pR[1], tr, hcol, 1, furD);
    ctx.restore();
  };

  function hand(c, x, y, tag, col, side, dcol) {
    var r = 0.105;
    if (tag === "point") { ln(c, [x, y, x + 0.2, y - 0.05], 0.07 + LW * 2, INK); ln(c, [x, y, x + 0.2, y - 0.05], 0.07, col); }
    circ(c, x, y, r); fi(c, col, LW);
    if (tag === "open") { for (var i = -1; i <= 1; i++) { ln(c, [x + i * 0.05, y - r + 0.02, x + i * 0.065, y - r - 0.06], 0.045 + LW * 2, INK); ln(c, [x + i * 0.05, y - r + 0.02, x + i * 0.065, y - r - 0.06], 0.045, col); } circ(c, x, y, r - LW * 0.4); c.fillStyle = col; c.fill(); }
    else if (tag === "grip" || tag === "fist") { ln(c, [x - 0.03, y - 0.04, x + 0.07, y - 0.04], LW * 0.7); ln(c, [x - 0.03, y + 0.02, x + 0.07, y + 0.02], LW * 0.7); }
    else if (tag === "relax") { ln(c, [x + 0.02, y + 0.03, x + 0.06, y + 0.06], LW * 0.6, INK, "round", 0.7); }
  }

  // ---------- 머리 ----------
  function eyes(c, P, ex1, ex2, ey, sz, big) {
    var e = P.e, i, xs = [ex1, ex2];
    for (i = 0; i < 2; i++) {
      var x = xs[i], z = sz * (i ? 0.92 : 1);
      if (e === 2) { c.beginPath(); c.arc(x, ey + 0.02, z * 1.1, PI * 1.12, PI * 1.88); c.lineWidth = LW * 1.5; c.strokeStyle = INK; c.stroke(); }
      else if (e === 3 || big) { circ(c, x, ey, z * 1.5); fi(c, "#fbf8f0", LW * 0.8); circ(c, x + 0.015, ey, z * 0.8); c.fillStyle = INK; c.fill(); circ(c, x + 0.025, ey - 0.02, z * 0.3); c.fillStyle = "#fff"; c.fill(); }
      else { ell(c, x, ey, z * 0.75, z * 1.1); c.fillStyle = INK; c.fill(); circ(c, x + 0.012, ey - 0.02, z * 0.3); c.fillStyle = "#fff"; c.fill(); }
    }
  }
  function mouthSmall(c, P, mx, my, wdt) {   // 코 아래 작은 입
    var e = P.e;
    if (e === 2) { c.beginPath(); c.moveTo(mx - wdt, my); c.quadraticCurveTo(mx, my + 0.02, mx + wdt, my); c.quadraticCurveTo(mx + wdt * 0.8, my + wdt * 1.8, mx, my + wdt * 1.9); c.quadraticCurveTo(mx - wdt * 0.8, my + wdt * 1.8, mx - wdt, my); c.closePath(); fi(c, "#6a2a2a", LW * 0.8); ell(c, mx, my + wdt * 1.5, wdt * 0.55, wdt * 0.35); c.fillStyle = "#e48a8a"; c.fill(); }
    else if (e === 3) { ell(c, mx, my + 0.05, wdt * 0.45, wdt * 0.6); fi(c, "#6a2a2a", LW * 0.8); }
    else if (e === 1) { c.beginPath(); c.moveTo(mx - wdt, my + 0.01); c.quadraticCurveTo(mx - wdt * 0.5, my + wdt * 0.9, mx, my + 0.02); c.quadraticCurveTo(mx + wdt * 0.5, my + wdt * 0.9, mx + wdt, my + 0.01); c.lineWidth = LW * 0.9; c.strokeStyle = INK; c.stroke(); }
    else { ln(c, [mx - wdt * 0.6, my + 0.04, mx + wdt * 0.6, my + 0.04], LW * 0.9); }
  }
  function earsRound(c, P, col, inner) {
    var x = P.x, y = P.y, hw = P.hw, hh = P.hh;
    [[-hw * 0.72, -hh * 0.82], [hw * 0.55, -hh * 0.9]].forEach(function (q, i) { circ(c, x + q[0], y + q[1], hw * 0.32); fi(c, col, LW); circ(c, x + q[0] + 0.01, y + q[1] + 0.01, hw * 0.17); c.fillStyle = inner; c.fill(); });
  }
  function hat(c, P, a) {
    var v = P.v; if (v !== 1) return; var o = P.o, k = P.k, x = P.x + (a === 8 ? -0.04 : 0), y = P.y - P.hh + (a === 6 ? 0.0 : 0.06), W = P.hw * 1.1;
    if (a === 6) y = P.y - P.hh + 0.04;
    var col = hs(o.h2, 48, 52), colL = hs(o.h2, 44, 64), kind = P.s === 4 ? 3 : k % 3;
    if (kind === 0) {   // 밀짚모자
      ell(c, x, y - 0.0, W * 1.5, 0.1); fi(c, hs(42, 52, 72), LW);
      c.beginPath(); c.moveTo(x - W * 0.75, y); c.bezierCurveTo(x - W * 0.75, y - 0.36, x + W * 0.75, y - 0.36, x + W * 0.75, y); c.closePath(); fi(c, hs(44, 54, 76), LW);
      c.save(); c.clip(); c.fillStyle = col; c.fillRect(x - 1, y - 0.12, 2, 0.08); c.restore(); ln(c, [x - W * 0.74, y - 0.04, x + W * 0.74, y - 0.04], LW * 0.6, INK, "round", 0.0);
    } else if (kind === 1) {   // 야구모자
      c.beginPath(); c.moveTo(x - W * 0.82, y + 0.04); c.bezierCurveTo(x - W * 0.8, y - 0.4, x + W * 0.8, y - 0.4, x + W * 0.82, y + 0.04); c.closePath(); fi(c, col, LW);
      c.save(); c.clip(); c.fillStyle = "rgba(40,25,15,.14)"; c.fillRect(x + 0.1, y - 0.5, 0.8, 0.7); c.restore();
      c.beginPath(); c.moveTo(x + W * 0.5, y + 0.0); c.quadraticCurveTo(x + W * 1.0, y - 0.04, x + W * 1.35, y + 0.08); c.quadraticCurveTo(x + W * 0.9, y + 0.1, x + W * 0.4, y + 0.06); c.closePath(); fi(c, colL, LW);
      circ(c, x - 0.02, y - 0.28, 0.025); c.fillStyle = colL; c.fill();
    } else if (kind === 2) {   // 털모자
      c.beginPath(); c.moveTo(x - W * 0.85, y + 0.06); c.bezierCurveTo(x - W * 0.9, y - 0.5, x + W * 0.9, y - 0.5, x + W * 0.85, y + 0.06); c.closePath(); fi(c, col, LW);
      c.save(); c.clip(); c.fillStyle = "rgba(40,25,15,.14)"; c.fillRect(x + 0.1, y - 0.5, 0.8, 0.7); c.restore();
      ART.rrect(c, x - W * 0.88, y - 0.06, W * 1.76, 0.14, 0.05); fi(c, colL, LW); circ(c, x, y - 0.4, 0.07); fi(c, colL, LW);
    } else {   // 요리사 모자
      ART.rrect(c, x - W * 0.7, y - 0.12, W * 1.4, 0.16, 0.03); fi(c, "#f5f1e8", LW);
      c.beginPath(); c.moveTo(x - W * 0.65, y - 0.1); c.bezierCurveTo(x - W * 1.1, y - 0.5, x - W * 0.5, y - 0.7, x - 0.0, y - 0.55); c.bezierCurveTo(x + W * 0.5, y - 0.72, x + W * 1.1, y - 0.5, x + W * 0.65, y - 0.1); c.closePath(); fi(c, "#f8f5ee", LW);
      c.save(); c.clip(); c.fillStyle = "rgba(40,25,15,.1)"; c.fillRect(x + 0.1, y - 0.8, 0.8, 0.8); c.restore();
    }
  }
  function glasses(c, P, ex1, ex2, ey, r) {
    if (P.v !== 2) return; var dark = P.k % 2 === 1;
    [ex1, ex2].forEach(function (x, i) { circ(c, x, ey, r * (i ? 0.95 : 1)); c.lineWidth = LW * 1.2; c.strokeStyle = INK; if (dark) { c.fillStyle = "rgba(30,30,40,.82)"; c.fill(); } else { c.fillStyle = "rgba(220,235,245,.35)"; c.fill(); } c.stroke(); });
    ln(c, [ex1 + r, ey - 0.01, ex2 - r, ey - 0.01], LW * 1.2); ln(c, [ex1 - r, ey, ex1 - r - 0.1, ey - 0.03], LW * 1.1);
  }

  function head(c, a, P) {
    var x = P.x, y = P.y, hw = P.hw, hh = P.hh, F = P.F, B = P.B, D = P.D, k = P.k, e = P.e, R = P.R, hat1 = P.v === 1;
    var furC = F(), belC = B();
    var ex1 = x + 0.04, ex2 = x + 0.32, ey = y - 0.04;
    if (a === 0) {   // 여우
      ear(c, [x - 0.3, y - 0.2, x - 0.4, y - 0.78, x - 0.04, y - 0.38], [x - 0.27, y - 0.26, x - 0.36, y - 0.62, x - 0.1, y - 0.38], D(), F(), D(10));
      ear(c, [x + 0.1, y - 0.36, x + 0.32, y - 0.86, x + 0.44, y - 0.2], [x + 0.14, y - 0.38, x + 0.3, y - 0.7, x + 0.38, y - 0.26], D(), F(), D(10));
      fox(c, P, F, B); eyes(c, P, ex1 + 0.02, ex2 - 0.02, ey, 0.04); P.nose = [x + 0.7, y + 0.11, 0.045]; nose(c, P.nose, "#2a2224");
      mouthSmall(c, P, x + 0.5, y + 0.2, 0.07);
      glasses(c, P, ex1 + 0.02, ex2 - 0.02, ey, 0.1); hat(c, P, a); return;
    }
    if (a === 1) earsRound(c, P, F(-4), B(8));
    if (a === 5) earsRound(c, P, F(-4), B(0));
    if (a === 8) { /* 깃털 볏 */ ln(c, [x - 0.2, y - hh + 0.04, x - 0.4, y - hh - 0.12], 0.1 + LW * 2, INK); ln(c, [x - 0.2, y - hh + 0.04, x - 0.4, y - hh - 0.12], 0.1, furC); }
    if (a === 3) { /* 상어 */ shark(c, P, F, B); eyes2(c, P, [x + 0.14, y - 0.1], [x + 0.4, y - 0.08], 0.042); glasses(c, P, x + 0.14, x + 0.4, y - 0.09, 0.1); hat(c, P, a); return; }
    if (a === 4) { dolphin(c, P, F, B); glasses(c, P, x + 0.12, x + 0.34, y - 0.06, 0.09); hat(c, P, a); return; }
    if (a === 8) { pelican(c, P, F, B); glasses(c, P, x + 0.12, x + 0.34, y - 0.06, 0.08); hat(c, P, a); return; }
    if (a === 7) { turtle(c, P, F, B); glasses(c, P, x + 0.04, x + 0.3, y - 0.05, 0.1); hat(c, P, a); return; }
    // 둥근 머리 (곰·토끼·수달·고양이)
    if (a === 2) { ear(c, [x - 0.28, y - 0.2, x - 0.32, y - 1.0, x - 0.02, y - 0.32], [x - 0.26, y - 0.26, x - 0.3, y - 0.84, x - 0.08, y - 0.34], F(), D(), D(), 1); ear(c, [x + 0.0, y - 0.3, x + 0.2, y - 1.04, x + 0.4, y - 0.2], [x + 0.04, y - 0.34, x + 0.2, y - 0.86, x + 0.34, y - 0.26], F(), D(), D(), 1); }
    if (a === 9) { ear(c, [x - 0.36, y - 0.1, x - 0.38, y - 0.62, x - 0.0, y - 0.3], [x - 0.32, y - 0.16, x - 0.34, y - 0.5, x - 0.1, y - 0.3], F(), F(), hs(350, 50, 78)); ear(c, [x + 0.08, y - 0.3, x + 0.36, y - 0.66, x + 0.44, y - 0.12], [x + 0.14, y - 0.32, x + 0.34, y - 0.54, x + 0.38, y - 0.18], F(), F(), hs(350, 50, 78)); }
    var shapeW = hw * (a === 9 ? 1.08 : 1);
    ell(c, x + 0.02, y, shapeW, hh); fi(c, furC, LW);
    if (a === 9 || a === 0) { }
    c.save(); ell(c, x + 0.02, y, shapeW, hh); c.clip();
    c.fillStyle = "rgba(40,25,15,.13)"; c.beginPath(); c.moveTo(x + 0.3, y - 1); c.lineTo(x + 1, y - 1); c.lineTo(x + 1, y + 1); c.lineTo(x + 0.28, y + 1); c.quadraticCurveTo(x + 0.4, y, x + 0.3, y - 1); c.fill();
    if (a === 9) {   // 줄무늬/점박이
      var cv = k % 3; if (cv === 0) { c.strokeStyle = D(); c.lineWidth = 0.04; c.globalAlpha = 0.55; for (var ti = 0; ti < 3; ti++) { c.beginPath(); c.moveTo(x - 0.12 + ti * 0.12, y - hh); c.lineTo(x - 0.12 + ti * 0.12 + 0.02, y - hh + 0.14); c.stroke(); } c.globalAlpha = 1; }
      else if (cv === 2) { c.fillStyle = "#f3efe6"; c.beginPath(); c.ellipse(x + 0.28, y + 0.14, 0.26, 0.3, 0, 0, 6.2832); c.fill(); }
    }
    if (a === 2 && k % 3 === 2) { c.fillStyle = hs(30, 20, 52); c.beginPath(); c.ellipse(x - 0.12, y - 0.1, 0.12, 0.14, 0, 0, 6.2832); c.fill(); }
    c.restore(); ell(c, x + 0.02, y, shapeW, hh); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    // 주둥이
    var mxx = x + 0.34, myy = y + 0.12, mrx = a === 1 ? 0.22 : a === 2 ? 0.14 : a === 5 ? 0.21 : 0.14, mry = a === 1 ? 0.16 : a === 2 ? 0.1 : a === 5 ? 0.14 : 0.1;
    var mcol = a === 1 ? B(6) : a === 5 ? B(2) : a === 2 ? "#fbf8f2" : a === 9 ? B() : B();
    ell(c, mxx, myy, mrx, mry); fi(c, mcol, LW * 0.9);
    var ncol = a === 2 ? "#e89a9a" : a === 9 ? "#e89a9a" : "#2a2224";
    var nsz = a === 1 ? 0.055 : a === 5 ? 0.055 : 0.04;
    if (a === 5) { ell(c, mxx + 0.08, myy - 0.06, 0.07, 0.045); c.fillStyle = "#3a2a24"; c.fill(); }
    else { poly(c, [mxx + 0.08 - nsz, myy - 0.07, mxx + 0.08 + nsz, myy - 0.07, mxx + 0.08, myy - 0.07 + nsz * 1.1]); fi(c, ncol, LW * 0.7); }
    var mox = mxx + 0.06;
    if (a === 2) { ln(c, [mox, myy - 0.03, mox, myy + 0.04], LW * 0.8); if (e !== 2 && e !== 3) { ART.rrect(c, mox - 0.04, myy + 0.04, 0.035, 0.05, 0.008); fi(c, "#fffdf6", LW * 0.6); ART.rrect(c, mox + 0.005, myy + 0.04, 0.035, 0.05, 0.008); fi(c, "#fffdf6", LW * 0.6); } }
    if (a !== 2 || e === 2 || e === 3) mouthSmall(c, P, mox, myy + (a === 2 ? 0.02 : 0.03), a === 1 ? 0.07 : 0.06);
    else if (a === 2) { }
    if (a === 9 || a === 2) { for (var wi = -1; wi <= 1; wi += 2) { ln(c, [mxx + 0.2, myy + wi * 0.02 + 0.0, mxx + 0.44, myy + wi * 0.05 - 0.02], LW * 0.5, INK, "round", 0.6); ln(c, [mxx - 0.08, myy + wi * 0.02, mxx - 0.3, myy + wi * 0.05 - 0.02], LW * 0.5, INK, "round", 0.6); } }
    if (a === 5) { for (var wj = 0; wj < 3; wj++) { circ(c, mxx + 0.1 + wj * 0.04, myy + 0.05 + (wj % 2) * 0.03, 0.008); c.fillStyle = "rgba(40,25,15,.5)"; c.fill(); } }
    var ez = a === 1 ? 0.034 : 0.04;
    eyes(c, P, ex1 + (a === 1 ? 0.02 : 0), ex2 - (a === 1 ? 0.04 : 0.02), ey, ez);
    if (a === 1 || a === 5) { if (e !== 2) { ln(c, [ex1 - 0.05, ey - 0.09, ex1 + 0.05, ey - 0.07 - (e === 3 ? 0.03 : 0)], LW * 0.7, INK, "round", 0.6); ln(c, [ex2 - 0.05, ey - 0.07 - (e === 3 ? 0.03 : 0), ex2 + 0.05, ey - 0.09], LW * 0.7, INK, "round", 0.6); } }
    glasses(c, P, ex1 + 0.01, ex2 - 0.02, ey, 0.1);
    hat(c, P, a);
    if (a === 9 && P.v === 1) { }
  }
  function nose(c, n, col) { ell(c, n[0], n[1], n[2], n[2] * 0.75); fi(c, col, LW * 0.7); circ(c, n[0] - 0.012, n[1] - 0.012, 0.01); c.fillStyle = "rgba(255,255,255,.7)"; c.fill(); }
  function ear(c, outer, inner, col, innerCol, dark, noDark) {
    poly(c, outer); fi(c, noDark ? col : col, LW);
    if (!noDark) { c.save(); poly(c, outer); c.clip(); c.fillStyle = dark; c.fillRect(Math.min(outer[0], outer[2], outer[4]), Math.min(outer[1], outer[3], outer[5]), 1, (outer[1] + outer[5]) / 2 - Math.min(outer[1], outer[3], outer[5])); c.restore(); }
    poly(c, outer); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    poly(c, inner); c.fillStyle = noDark ? innerCol : (typeof dark === "string" ? dark : innerCol); c.fill();
  }
  function eyes2(c, P, p1, p2, r) { eyesRaw(c, P, p1, p2, r); }
  function eyesRaw(c, P, p1, p2, r) { eyes(c, P, p1[0], p2[0], p1[1], r); }

  function fox(c, P, F, B) {
    var x = P.x, y = P.y;
    c.beginPath(); c.moveTo(x - 0.4, y + 0.05); c.bezierCurveTo(x - 0.42, y - 0.34, x + 0.18, y - 0.4, x + 0.36, y - 0.14);
    c.bezierCurveTo(x + 0.52, y - 0.04, x + 0.66, y + 0.04, x + 0.74, y + 0.12); c.bezierCurveTo(x + 0.55, y + 0.22, x + 0.32, y + 0.26, x + 0.2, y + 0.36);
    c.lineTo(x - 0.02, y + 0.4); c.lineTo(x - 0.16, y + 0.32); c.lineTo(x - 0.26, y + 0.46); c.lineTo(x - 0.38, y + 0.3); c.lineTo(x - 0.48, y + 0.2); c.closePath(); fi(c, F(), LW);
    c.save(); c.clip();
    c.fillStyle = "#f8f2e8"; c.beginPath(); c.moveTo(x + 0.85, y + 0.14); c.lineTo(x + 0.5, y + 0.12); c.quadraticCurveTo(x + 0.2, y + 0.06, x + 0.0, y + 0.12); c.lineTo(x - 0.2, y + 0.28); c.lineTo(x - 0.6, y + 0.3); c.lineTo(x - 0.6, y + 0.7); c.lineTo(x + 0.85, y + 0.7); c.fill();
    c.fillStyle = "rgba(40,25,15,.12)"; c.fillRect(x + 0.3, y - 0.5, 0.6, 1);
    c.restore();
    c.beginPath(); c.moveTo(x - 0.4, y + 0.05); c.bezierCurveTo(x - 0.42, y - 0.34, x + 0.18, y - 0.4, x + 0.36, y - 0.14);
    c.bezierCurveTo(x + 0.52, y - 0.04, x + 0.66, y + 0.04, x + 0.74, y + 0.12); c.bezierCurveTo(x + 0.55, y + 0.22, x + 0.32, y + 0.26, x + 0.2, y + 0.36);
    c.lineTo(x - 0.02, y + 0.4); c.lineTo(x - 0.16, y + 0.32); c.lineTo(x - 0.26, y + 0.46); c.lineTo(x - 0.38, y + 0.3); c.lineTo(x - 0.48, y + 0.2); c.closePath(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
  }
  function shark(c, P, F, B) {
    var x = P.x, y = P.y, e = P.e, i;
    var path = function () { c.beginPath(); c.moveTo(x - 0.44, y + 0.08); c.bezierCurveTo(x - 0.46, y - 0.4, x + 0.2, y - 0.46, x + 0.5, y - 0.16); c.bezierCurveTo(x + 0.62, y - 0.06, x + 0.72, y + 0.04, x + 0.76, y + 0.12); c.bezierCurveTo(x + 0.7, y + 0.34, x + 0.4, y + 0.44, x + 0.1, y + 0.42); c.bezierCurveTo(x - 0.2, y + 0.42, x - 0.42, y + 0.34, x - 0.44, y + 0.08); c.closePath(); };
    path(); fi(c, F(), LW); c.save(); path(); c.clip();
    c.fillStyle = B(); c.beginPath(); c.moveTo(x + 0.9, y + 0.18); c.quadraticCurveTo(x + 0.3, y + 0.34, x - 0.1, y + 0.22); c.lineTo(x - 0.6, y + 0.16); c.lineTo(x - 0.6, y + 0.7); c.lineTo(x + 0.9, y + 0.7); c.fill();
    c.fillStyle = "rgba(40,25,15,.12)"; c.fillRect(x + 0.32, y - 0.6, 0.6, 1.3); c.restore();
    path(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    for (i = 0; i < 3; i++) ln(c, [x - 0.32 + i * 0.05, y + 0.02 + i * 0.0, x - 0.28 + i * 0.05, y + 0.16], LW * 0.8, INK, "round", 0.6);
    // 입
    var m0 = [x + 0.74, y + 0.14], m1 = [x + 0.3, y + 0.36], m2 = [x - 0.08, y + 0.14];
    if (e === 2 || e === 3) {   // 크게 벌린 입
      c.beginPath(); c.moveTo(m0[0], m0[1]); c.quadraticCurveTo(m1[0], m1[1] + 0.1, m2[0], m2[1]); c.quadraticCurveTo(m1[0] + 0.05, m1[1] - 0.1, m0[0], m0[1]); fi(c, "#7a2e32", LW * 0.9);
      c.save(); c.clip(); ell(c, x + 0.36, y + 0.34, 0.16, 0.07); c.fillStyle = "#e07a80"; c.fill(); c.restore();
    }
    var pts = bez(m0, m1, m2, 12), n = 7;
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.lineWidth = LW * 1.1; c.strokeStyle = INK; c.stroke();
    for (i = 0; i < n; i++) {
      var t = (i + 0.5) / n * 0.92 + 0.03, q = bez(m0, m1, m2, 100)[Math.round(t * 100)], q2 = bez(m0, m1, m2, 100)[Math.min(100, Math.round(t * 100) + 5)], tw = 0.05;
      var dxx = q2[0] - q[0], dyy = q2[1] - q[1], dl = Math.hypot(dxx, dyy) || 1;
      c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(q2[0], q2[1]); c.lineTo((q[0] + q2[0]) / 2 + dyy / dl * 0.0, (q[1] + q2[1]) / 2 + (e === 2 || e === 3 ? 0.09 : 0.07)); c.closePath(); fi(c, "#fbfaf4", LW * 0.7);
    }
    P.noseP = 1; ell(c, x + 0.66, y + 0.04, 0.025, 0.015); c.fillStyle = "rgba(30,30,40,.6)"; c.fill();
  }
  function dolphin(c, P, F, B) {
    var x = P.x, y = P.y, e = P.e;
    // 부리
    c.beginPath(); c.moveTo(x + 0.2, y - 0.02); c.bezierCurveTo(x + 0.45, y - 0.06, x + 0.75, y + 0.0, x + 0.86, y + 0.12); c.bezierCurveTo(x + 0.88, y + 0.2, x + 0.8, y + 0.24, x + 0.7, y + 0.24); c.lineTo(x + 0.2, y + 0.3); c.closePath(); fi(c, F(6), LW);
    c.save(); c.clip(); c.fillStyle = B(); c.beginPath(); c.moveTo(x + 0.95, y + 0.14); c.quadraticCurveTo(x + 0.5, y + 0.14, x + 0.1, y + 0.1); c.lineTo(x + 0.1, y + 0.5); c.lineTo(x + 0.95, y + 0.4); c.fill(); c.restore();
    c.beginPath(); c.moveTo(x + 0.2, y - 0.02); c.bezierCurveTo(x + 0.45, y - 0.06, x + 0.75, y + 0.0, x + 0.86, y + 0.12); c.bezierCurveTo(x + 0.88, y + 0.2, x + 0.8, y + 0.24, x + 0.7, y + 0.24); c.lineTo(x + 0.2, y + 0.3); c.closePath(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    // 머리통
    var path = function () { c.beginPath(); c.moveTo(x - 0.42, y + 0.1); c.bezierCurveTo(x - 0.46, y - 0.42, x + 0.1, y - 0.5, x + 0.3, y - 0.18); c.bezierCurveTo(x + 0.4, y - 0.04, x + 0.3, y + 0.1, x + 0.28, y + 0.22); c.bezierCurveTo(x + 0.2, y + 0.42, x - 0.1, y + 0.44, x - 0.28, y + 0.38); c.bezierCurveTo(x - 0.4, y + 0.3, x - 0.42, y + 0.2, x - 0.42, y + 0.1); c.closePath(); };
    path(); fi(c, F(), LW); c.save(); path(); c.clip(); c.fillStyle = B(); c.beginPath(); c.moveTo(x + 0.4, y + 0.14); c.quadraticCurveTo(x, y + 0.16, x - 0.3, y + 0.24); c.lineTo(x - 0.6, y + 0.7); c.lineTo(x + 0.4, y + 0.7); c.fill(); c.fillStyle = "rgba(40,25,15,.12)"; c.fillRect(x + 0.2, y - 0.6, 0.6, 1.3); c.restore();
    path(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    // 입
    if (e === 2 || e === 3) { c.beginPath(); c.moveTo(x + 0.84, y + 0.16); c.quadraticCurveTo(x + 0.5, y + 0.36, x + 0.2, y + 0.18); c.quadraticCurveTo(x + 0.5, y + 0.2, x + 0.84, y + 0.16); fi(c, "#7a2e32", LW * 0.8); }
    else { c.beginPath(); c.moveTo(x + 0.84, y + 0.15); c.quadraticCurveTo(x + 0.5, y + (e === 1 ? 0.28 : 0.2), x + 0.2, y + (e === 1 ? 0.18 : 0.15)); c.lineWidth = LW; c.strokeStyle = INK; c.stroke(); }
    eyes(c, P, x + 0.12, x + 0.34, y - 0.06, 0.036);
    ell(c, x + 0.78, y + 0.07, 0.025, 0.014); c.fillStyle = "rgba(30,30,40,.6)"; c.fill();
  }
  function pelican(c, P, F, B) {
    var x = P.x, y = P.y, e = P.e, bc = hs(38, 88, 62), bc2 = hs(40, 80, 72), bd = hs(36, 80, 48);
    // 머리
    ell(c, x, y, P.hw, P.hh + 0.01); fi(c, "#f7f4ee", LW);
    c.save(); ell(c, x, y, P.hw, P.hh); c.clip(); c.fillStyle = "rgba(40,25,15,.1)"; c.fillRect(x + 0.1, y - 0.5, 0.6, 1); c.restore();
    ln(c, [x - 0.12, y - P.hh + 0.02, x - 0.4, y - P.hh + 0.02], 0.07 + LW * 2, INK); ln(c, [x - 0.12, y - P.hh + 0.02, x - 0.4, y - P.hh + 0.02], 0.07, "#efece4");
    ell(c, x, y, P.hw, P.hh + 0.01); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    // 부리 (위턱 + 주머니)
    var bx = x + 0.2, by = y + 0.0;
    c.beginPath(); c.moveTo(bx, by - 0.07); c.lineTo(bx + 0.75, by + 0.0); c.quadraticCurveTo(bx + 0.88, by + 0.02, bx + 0.84, by + 0.12); c.lineTo(bx + 0.78, by + 0.1); c.lineTo(bx, by + 0.12); c.closePath(); fi(c, bc, LW);
    c.beginPath(); c.moveTo(bx, by + 0.12); c.lineTo(bx + 0.78, by + 0.1); c.quadraticCurveTo(bx + 0.5, by + (e === 2 || e === 3 ? 0.5 : 0.36), bx + 0.04, by + 0.26); c.closePath();
    fi(c, e === 2 || e === 3 ? "#7a2e32" : bc2, LW);
    if (e === 2 || e === 3) { c.save(); c.clip(); ell(c, bx + 0.35, by + 0.34, 0.25, 0.08); c.fillStyle = "#e28088"; c.fill(); c.restore(); }
    else { c.save(); c.clip(); c.fillStyle = "rgba(40,25,15,.1)"; c.fillRect(bx, by + 0.18, 1, 0.4); c.restore(); }
    ln(c, [bx + 0.06, by + 0.14, bx + 0.7, by + 0.12], LW * 0.6, INK, "round", 0.6);
    ln(c, [bx + 0.82, by + 0.02, bx + 0.86, by + 0.1], LW * 0.9, bd);
    eyes(c, P, x + 0.12, x + 0.12, y - 0.07, 0.034, false);
    ell(c, x + 0.1, y - 0.07, 0.055, 0.055); fi(c, "#fbf8ee", LW * 0.7); circ(c, x + 0.115, y - 0.07, 0.025); c.fillStyle = INK; c.fill(); circ(c, x + 0.125, y - 0.08, 0.008); c.fillStyle = "#fff"; c.fill();
  }
  function turtle(c, P, F, B) {
    var x = P.x, y = P.y, e = P.e;
    var path = function () { c.beginPath(); c.moveTo(x - 0.42, y + 0.08); c.bezierCurveTo(x - 0.44, y - 0.36, x + 0.2, y - 0.4, x + 0.44, y - 0.12); c.bezierCurveTo(x + 0.54, y - 0.02, x + 0.56, y + 0.1, x + 0.48, y + 0.22); c.bezierCurveTo(x + 0.34, y + 0.42, x - 0.1, y + 0.44, x - 0.3, y + 0.36); c.bezierCurveTo(x - 0.4, y + 0.3, x - 0.42, y + 0.2, x - 0.42, y + 0.08); c.closePath(); };
    path(); fi(c, F(), LW); c.save(); path(); c.clip(); c.fillStyle = B(); c.beginPath(); c.ellipse(x + 0.3, y + 0.3, 0.3, 0.18, 0, 0, 6.2832); c.fill(); c.fillStyle = "rgba(40,25,15,.12)"; c.fillRect(x + 0.26, y - 0.6, 0.6, 1.2); c.restore(); path(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    eyes(c, P, x + 0.08, x + 0.34, y - 0.05, 0.04);
    ln(c, [x + 0.12, y - 0.13, x + 0.04, y - 0.16], LW * 0.8, INK, "round", 0.7); ln(c, [x + 0.34, y - 0.13, x + 0.42, y - 0.15], LW * 0.8, INK, "round", 0.7);
    ell(c, x + 0.5, y + 0.06, 0.02, 0.012); c.fillStyle = INK; c.fill();
    var mx = x + 0.28, my = y + 0.2;
    if (e === 2) { c.beginPath(); c.moveTo(mx - 0.2, my - 0.02); c.quadraticCurveTo(mx, my + 0.04, mx + 0.2, my - 0.02); c.quadraticCurveTo(mx + 0.16, my + 0.2, mx, my + 0.2); c.quadraticCurveTo(mx - 0.16, my + 0.2, mx - 0.2, my - 0.02); fi(c, "#6a2a2a", LW * 0.8); }
    else if (e === 3) { ell(c, mx, my + 0.06, 0.06, 0.08); fi(c, "#6a2a2a", LW * 0.8); }
    else { c.beginPath(); c.moveTo(mx - 0.2, my); c.quadraticCurveTo(mx, my + (e === 1 ? 0.14 : 0.04), mx + 0.2, my - 0.01); c.lineWidth = LW; c.strokeStyle = INK; c.stroke(); }
    ln(c, [x - 0.3, y + 0.38, x - 0.12, y + 0.42], LW * 0.6, INK, "round", 0.5);
  }

  // ---------- 문어 ----------
  function octo(c, o, Q) {
    var u = o.r, e = Q.e, v = Q.v, SY = Q.SY, i, col = hs(Q.h, 52, 56), colD = hs(Q.h, 52, 44), colL = hs(Q.h, 50, 70), k = Q.k, lean = Q.p === 1 ? 0.06 : 0;
    var by = Q.sit ? 0.14 : 0;   // 앉기: 살짝 낮게
    // 촉수 (바닥)
    var baseY = -0.82 + by, ends = [[-1.0, -0.05], [-0.78, 0.0], [-0.52, 0.02], [0.5, 0.0], [0.8, -0.04], [1.02, -0.02]];
    if (Q.p === 1) { ends[0] = [-1.1, -0.15]; ends[5] = [1.1, -0.2]; ends[2] = [-0.4, -0.02]; }
    function tent(sx, sy, pts, w0, w1, curl) {
      var path = bez([sx, sy], pts[0], pts[1], 14);
      taper(c, path, w0, w1, col);
      c.save(); c.globalAlpha = 0.9; for (var j = 2; j < path.length - 3; j += 2) { circ(c, path[j][0], path[j][1] + 0.0, 0.025 * (1 - j / path.length * 0.5)); c.fillStyle = colL; c.fill(); } c.restore();
      if (curl) { var e2 = path[path.length - 1]; c.beginPath(); c.arc(e2[0] + curl * 0.04, e2[1] - 0.03, 0.05, 0, 6.2832); c.lineWidth = LW; c.strokeStyle = INK; c.stroke(); }
    }
    var sx = [-0.5, -0.36, -0.2, 0.2, 0.36, 0.5];
    for (i = 0; i < 6; i++) { var en = ends[i], dx = en[0] - sx[i]; tent(sx[i] + lean, baseY, [[sx[i] + dx * 0.15, baseY + 0.4], [en[0], en[1]]], 0.27, 0.06, i % 2 ? -1 : 1); }
    // 몸 (머리)
    var cy = -1.5 + by, cx = lean * 0.5;
    ell(c, cx, cy + 0.1, 0.5, 0.46); fi(c, col, LW);   // 아랫부분 (얼굴)
    c.beginPath(); c.moveTo(cx - 0.56, cy + 0.15); c.bezierCurveTo(cx - 0.66, cy - 0.7, cx + 0.66, cy - 0.7, cx + 0.56, cy + 0.15); c.bezierCurveTo(cx + 0.45, cy + 0.5, cx - 0.45, cy + 0.5, cx - 0.56, cy + 0.15); c.closePath(); fi(c, col, LW);
    c.save(); c.clip(); c.fillStyle = "rgba(40,25,15,.13)"; c.beginPath(); c.moveTo(cx + 0.3, cy - 1); c.lineTo(cx + 1, cy - 1); c.lineTo(cx + 1, cy + 1); c.lineTo(cx + 0.22, cy + 1); c.quadraticCurveTo(cx + 0.36, cy, cx + 0.3, cy - 1); c.fill();
    c.fillStyle = colD; var rr = ART.rnd(k * 31 + 7); for (i = 0; i < 8; i++) { circ(c, cx - 0.4 + rr() * 0.8, cy - 0.5 + rr() * 0.4, 0.02 + rr() * 0.03); c.globalAlpha = 0.5; c.fill(); c.globalAlpha = 1; }
    c.restore();
    c.beginPath(); c.moveTo(cx - 0.56, cy + 0.15); c.bezierCurveTo(cx - 0.66, cy - 0.7, cx + 0.66, cy - 0.7, cx + 0.56, cy + 0.15); c.bezierCurveTo(cx + 0.45, cy + 0.5, cx - 0.45, cy + 0.5, cx - 0.56, cy + 0.15); c.closePath(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
    // 얼굴
    var ey = cy + 0.04, ex1 = cx - 0.2, ex2 = cx + 0.22;
    if (Q.e === 2) { eyesO(c, ex1, ex2, ey, 2); }
    else { [ex1, ex2].forEach(function (x, ii) { ell(c, x + 0.05, ey, 0.13, 0.16); fi(c, "#fbf8f0", LW * 0.9); circ(c, x + 0.08, ey + 0.01, 0.065 + (e === 3 ? -0.02 : 0)); c.fillStyle = INK; c.fill(); circ(c, x + 0.1, ey - 0.03, 0.02); c.fillStyle = "#fff"; c.fill(); ln(c, [x - 0.07, ey - 0.2, x + 0.17, ey - (ii ? 0.2 : 0.17)], LW * 0.8, INK, "round", 0.0); }); }
    var mx = cx + 0.04, my = ey + 0.3;
    if (e === 2) { c.beginPath(); c.moveTo(mx - 0.14, my - 0.02); c.quadraticCurveTo(mx, my + 0.04, mx + 0.14, my - 0.02); c.quadraticCurveTo(mx + 0.1, my + 0.15, mx, my + 0.15); c.quadraticCurveTo(mx - 0.1, my + 0.15, mx - 0.14, my - 0.02); fi(c, "#6a2a2a", LW * 0.8); }
    else if (e === 3) { ell(c, mx, my + 0.04, 0.05, 0.065); fi(c, "#6a2a2a", LW * 0.8); }
    else { c.beginPath(); c.moveTo(mx - 0.14, my); c.quadraticCurveTo(mx, my + (e === 1 ? 0.12 : 0.03), mx + 0.14, my); c.lineWidth = LW; c.strokeStyle = INK; c.stroke(); }
    // 장신구
    var P2 = { v: v, k: k, o: o, x: cx, y: cy - 0.1, hw: 0.5, hh: 0.62, s: o.s | 0 };
    if (v === 2) { var dark = k % 2; [ex1 + 0.05, ex2 + 0.05].forEach(function (x) { circ(c, x, ey, 0.17); c.lineWidth = LW * 1.2; c.strokeStyle = INK; c.fillStyle = dark ? "rgba(30,30,40,.8)" : "rgba(220,235,245,.4)"; c.fill(); c.stroke(); }); ln(c, [ex1 + 0.22, ey - 0.02, ex2 - 0.12, ey - 0.02], LW * 1.2); }
    if (v === 3) { ell(c, cx, cy + 0.52, 0.42, 0.09); fi(c, hs(o.h2, 50, 52), LW); }
    if (v === 1) { P2.hh = 0.55; P2.y = cy - 0.04; hatO(c, P2); }
    // 팔(촉수) + 물건
    var shL = [cx - 0.42, baseY + 0.05], shR = [cx + 0.42, baseY + 0.05], it = Q.item;
    function armT(sh, hnd, side) {
      var mid = [(sh[0] + hnd[0]) / 2 + side * 0.18, (sh[1] + hnd[1]) / 2 + 0.28];
      var path = bez(sh, mid, hnd, 14); taper(c, path, 0.2, 0.08, col);
      c.save(); for (var j = 3; j < path.length - 1; j += 2) { circ(c, path[j][0], path[j][1] + 0.02, 0.022); c.fillStyle = colL; c.fill(); } c.restore();
      return hnd;
    }
    var hlL = Q.hl, hrR = Q.hr;
    if (!it && !Q.p) { /* 휴식 */ hlL = [-0.95, -0.28]; hrR = [0.95, -0.28]; }
    if (Q.p === 0 || Q.p === 6 || Q.p === 1 || Q.p === 5 || Q.p === 9) { if (!it || (it && !it.x)) { hlL = hlL; } }
    var hL2 = [hlL[0], Math.max(hlL[1], -1.8) + 0.0], hR2 = [hrR[0], Math.max(hrR[1], -2.0)];
    if (Q.p === 0 || Q.p === 5 || Q.p === 6) { if (!(it && it.x != null && o.w && (ITEM[o.w] === "t" || ITEM[o.w] === "b"))) { hL2 = [-0.95, -0.35]; if (!it) hR2 = [0.95, -0.35]; } }
    if (Q.p === 1) { hL2 = [-0.8, -0.3]; if (!it) hR2 = [0.9, -0.5]; }
    // 팔 끝 높이 보정: 촉수는 어깨 기준
    var both = it && (Q.tl === "grip" && Q.tr === "grip");
    var aL = armT(shL, hL2, -1), aR = armT(shR, hR2, 1);
    if (it && it.x != null && o.w) { c.save(); c.translate(it.x, it.y); c.rotate(it.rot); drawItem(c, o.w, o); c.restore(); }
    // 팔 끝 말림
    [aL, aR].forEach(function (q) { circ(c, q[0], q[1], 0.075); fi(c, col, LW); });
  }
  function eyesO(c, ex1, ex2, ey) { [ex1, ex2].forEach(function (x) { c.beginPath(); c.arc(x + 0.05, ey + 0.04, 0.12, PI * 1.1, PI * 1.9); c.lineWidth = LW * 1.6; c.strokeStyle = INK; c.stroke(); }); }
  function hatO(c, P) { hat(c, P, 6); }
})();
