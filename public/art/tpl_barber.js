/* 템플릿 barber: 옛날 이발소. 물체 접두어 barber_ */
(function () {
  var A = ART, INK = A.INK, hs = A.hs, T = A.types;
  var FONT = "'IPAGothic','Noto Sans',sans-serif";
  function ink(ctx, lw) { ctx.lineWidth = lw || 1.5; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function rg(ctx, x, y, r0, r1, c0, c1) { var g = ctx.createRadialGradient(x, y, r0, x, y, r1); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; }
  function shadow(ctx, w, h, a) { ctx.save(); ctx.fillStyle = "rgba(20,12,5," + (a || 0.3) + ")"; ctx.beginPath(); ctx.ellipse(0, 0, w, h, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  function wood(ctx, x, y, w, h, hue, sat, lig, seed, nplank, vert) {
    var r = A.rnd(seed);
    ctx.save(); A.rrect(ctx, x, y, w, h, 2); ctx.clip();
    ctx.fillStyle = A.grad(ctx, x, y, x, y + h, [[0, hs(hue, sat, lig + 7)], [1, hs(hue, sat + 4, lig - 7)]]); ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = hs(hue, sat + 10, lig - 20, 0.5); ctx.lineWidth = 0.8;
    for (var i = 0; i < 7; i++) { var gx = x + r() * w, gy = y + r() * h; ctx.beginPath(); ctx.moveTo(gx, gy); if (vert) ctx.bezierCurveTo(gx + 2, gy + 6, gx - 2, gy + 12, gx + 1, gy + 18 + r() * 8); else ctx.bezierCurveTo(gx + 8, gy + 1.5, gx + 14, gy - 1.5, gx + 20 + r() * 12, gy + 0.5); ctx.stroke(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 1;
    for (var j = 1; j < nplank; j++) { ctx.beginPath(); if (vert) { ctx.moveTo(x + w * j / nplank, y); ctx.lineTo(x + w * j / nplank, y + h); } else { ctx.moveTo(x, y + h * j / nplank); ctx.lineTo(x + w, y + h * j / nplank); } ctx.stroke(); }
    ctx.restore(); A.rrect(ctx, x, y, w, h, 2); ink(ctx, 1.5);
  }
  function chrome(ctx, x0, w) { return A.grad(ctx, x0, 0, x0 + w, 0, [[0, "#7f8a92"], [0.35, "#f1f4f5"], [0.6, "#aab4ba"], [1, "#6c767d"]]); }
  function brass(ctx, x0, w) { return A.grad(ctx, x0, 0, x0 + w, 0, [[0, "#8a6a28"], [0.4, "#f0d27a"], [1, "#7a5a1e"]]); }
  function leather(ctx, y0, y1, hue) { return A.grad(ctx, 0, y0, 0, y1, [[0, hs(hue, 48, 40)], [0.5, hs(hue, 50, 30)], [1, hs(hue, 46, 20)]]); }
  function textBoard(ctx, w, h, lines, bg, fg, fs) {
    wood(ctx, -w / 2, -h, w, h, 28, 32, 30, 3, 1, false);
    ctx.fillStyle = bg; A.rrect(ctx, -w / 2 + 3, -h + 3, w - 6, h - 6, 2); ctx.fill(); ink(ctx, 1);
    ctx.fillStyle = fg; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "bold " + (fs || Math.min(h * 0.3, w / 6)) + "px " + FONT;
    lines.forEach(function (t, i) { ctx.fillText(t, 0, -h + (h * (i + 0.5)) / lines.length + 1); });
  }

  // ---------- 배경 ----------
  A.tpl.barber = {
    bg: function (ctx, rc, p) {
      var r = A.rnd(p.seed || 5), W = rc.w, H = rc.h, FL = 196, wh = p.wall == null ? 18 : p.wall, tile = p.tile == null ? 0 : p.tile;
      ctx.save(); ctx.translate(rc.x, rc.y);
      // 벽지
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, FL, [[0, hs(wh, 32, 36)], [1, hs(wh, 34, 52)]]); ctx.fillRect(0, 0, W, FL);
      var sw = p.stripe || 20;
      for (var x = 0; x < W; x += sw) { ctx.fillStyle = x / sw % 2 ? "rgba(255,235,200,.1)" : "rgba(20,8,0,.12)"; ctx.fillRect(x, 0, sw / 2, FL); }
      ctx.fillStyle = hs(wh + 20, 30, 58, 0.35);
      for (var yy = 12; yy < 140; yy += 24) for (var xx = ((yy / 24) % 2) * 10; xx < W; xx += 20) { ctx.beginPath(); ctx.moveTo(xx, yy - 4); ctx.lineTo(xx + 3, yy); ctx.lineTo(xx, yy + 4); ctx.lineTo(xx - 3, yy); ctx.closePath(); ctx.fill(); }
      A.grain(ctx, 0, 0, W, FL, (p.seed || 1) + 3, 420, 0.07);
      // 위쪽 몰딩
      wood(ctx, 0, 0, W, 9, 26, 38, 30, 11, 1, false); ctx.fillStyle = "rgba(0,0,0,.22)"; ctx.fillRect(0, 9, W, 5);
      // 하단 벽널(웨인스코트)
      var wy = 142; ctx.fillStyle = A.grad(ctx, 0, wy, 0, FL, [[0, hs(p.panel == null ? 28 : p.panel, 42, 30)], [1, hs(p.panel == null ? 28 : p.panel, 44, 22)]]); ctx.fillRect(0, wy, W, FL - wy);
      for (var px = 4; px < W; px += 44) { ctx.strokeStyle = "rgba(255,225,170,.28)"; ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, wy + 12.5, 36, FL - wy - 22); ctx.strokeStyle = "rgba(0,0,0,.4)"; ctx.strokeRect(px + 3.5, wy + 15.5, 30, FL - wy - 28); }
      wood(ctx, 0, wy - 3, W, 7, 26, 40, 36, 21, 1, false);
      wood(ctx, 0, FL - 8, W, 10, 26, 38, 22, 23, 1, false);
      // 바닥 체크 타일 (원근)
      ctx.fillStyle = A.grad(ctx, 0, FL, 0, H, [[0, "#d9cdb4"], [1, "#e8dcc2"]]); ctx.fillRect(0, FL, W, H - FL);
      var rows = 7, y0 = FL + 2;
      for (var ro = 0; ro < rows; ro++) {
        var ya = FL + 2 + Math.pow(ro / rows, 1.5) * (H - FL), yb = FL + 2 + Math.pow((ro + 1) / rows, 1.5) * (H - FL), n = 12;
        for (var c = -4; c < n + 4; c++) {
          var xa0 = (c / n) * W, xb0 = ((c + 1) / n) * W, sa = 1 + (ro / rows) * 0.55, sb = 1 + ((ro + 1) / rows) * 0.55;
          var cx = W / 2; var ax = cx + (xa0 - cx) * sa, bx = cx + (xb0 - cx) * sa, ax2 = cx + (xa0 - cx) * sb, bx2 = cx + (xb0 - cx) * sb;
          ctx.beginPath(); ctx.moveTo(ax, ya); ctx.lineTo(bx, ya); ctx.lineTo(bx2, yb); ctx.lineTo(ax2, yb); ctx.closePath();
          ctx.fillStyle = (c + ro) % 2 ? hs(tile, 26, 24) : "#e6dac0"; ctx.fill(); ctx.strokeStyle = "rgba(25,18,12,.45)"; ctx.lineWidth = 0.8; ctx.stroke();
        }
      }
      A.grain(ctx, 0, FL, W, H - FL, (p.seed || 1) + 9, 380, 0.08);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, FL); ctx.lineTo(W, FL); ctx.stroke();
      // 중앙 러그 (의자 아래)
      var rgx = p.rugx == null ? 160 : p.rugx; ctx.beginPath(); ctx.ellipse(rgx, 268, 82, 20, 0, 0, 6.3); ctx.fillStyle = hs(p.rug == null ? 0 : p.rug, 45, 30, 0.8); ctx.fill(); ink(ctx, 1.2);
      ctx.beginPath(); ctx.ellipse(rgx, 268, 68, 14, 0, 0, 6.3); ctx.strokeStyle = "rgba(240,215,150,.7)"; ctx.lineWidth = 1.4; ctx.stroke();
      // 천장등 빛
      var lg = ctx.createRadialGradient(W * 0.5, H * 0.3, 40, W * 0.5, H * 0.5, W * 0.85); lg.addColorStop(0, "rgba(255,225,150,.16)"); lg.addColorStop(1, "rgba(25,10,0,.34)"); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
  };

  // ---------- 물체 ----------
  T.barber_pole = function (ctx, o) { // 이발소 간판 기둥 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, w = r * 0.42, H = r * 2.3, x = -w / 2;
    shadow(ctx, r * 0.55, r * 0.1, 0.3);
    var cols = [["#d4372c", "#f4ede0", "#2f5fa8"], ["#d4372c", "#f4ede0", null], [hs(hue, 60, 42), "#f4ede0", null], ["#2f5fa8", "#f4ede0", null]][v % 4];
    // 바닥 받침
    A.rrect(ctx, -r * 0.4, -r * 0.2, r * 0.8, r * 0.2, 3); ctx.fillStyle = brass(ctx, -r * 0.4, r * 0.8); ctx.fill(); ink(ctx, 1.4);
    A.rrect(ctx, -w * 0.7, -r * 0.34, w * 1.4, r * 0.16, 3); ctx.fillStyle = brass(ctx, -w * 0.7, w * 1.4); ctx.fill(); ink(ctx, 1.3);
    // 유리통
    var top = -H, bot = -r * 0.34;
    ctx.save(); A.rrect(ctx, x, top, w, bot - top, w * 0.25); ctx.clip();
    ctx.fillStyle = "#f4ede0"; ctx.fillRect(x, top, w, H);
    var step = r * 0.34;
    for (var k = -4; k < 11; k++) {
      var yb = top + k * step, col = cols[k % (cols[2] ? 3 : 2)] || cols[0];
      ctx.beginPath(); ctx.moveTo(x - 2, yb + w * 0.55); ctx.lineTo(x + w + 2, yb - w * 0.55 + 0); ctx.lineTo(x + w + 2, yb - w * 0.55 + step * 0.6); ctx.lineTo(x - 2, yb + w * 0.55 + step * 0.6); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    }
    ctx.fillStyle = A.grad(ctx, x, 0, x + w, 0, [[0, "rgba(0,0,0,.3)"], [0.3, "rgba(255,255,255,.35)"], [0.55, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.35)"]]); ctx.fillRect(x, top, w, H);
    ctx.restore(); A.rrect(ctx, x, top, w, bot - top, w * 0.25); ink(ctx, 1.6);
    // 위아래 뚜껑 + 구
    A.rrect(ctx, x - 2, top - 5, w + 4, 8, 2); ctx.fillStyle = brass(ctx, x, w); ctx.fill(); ink(ctx, 1.4);
    A.rrect(ctx, x - 2, bot - 3, w + 4, 8, 2); ctx.fillStyle = brass(ctx, x, w); ctx.fill(); ink(ctx, 1.4);
    ctx.beginPath(); ctx.arc(0, top - 12, w * 0.55, 0, 6.3); ctx.fillStyle = rg(ctx, -w * 0.15, top - 15, 1, w * 0.7, "#fbf3d4", v === 2 ? hs(hue, 50, 50) : "#d4372c"); ctx.fill(); ink(ctx, 1.4);
  };

  T.barber_mirror = function (ctx, o) { // 벽 거울 (원점: 아래 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, W = r * 2.5, H = r * 2.1, x = -W / 2;
    var path = function (m) { ctx.beginPath(); if (v === 1) { ctx.ellipse(0, -H / 2, W / 2 - m, H / 2 - m, 0, 0, 6.3); } else if (v === 2) { ctx.moveTo(x + m, -m); ctx.lineTo(x + m, -H * 0.72); ctx.quadraticCurveTo(x + m, -H + m, 0, -H + m); ctx.quadraticCurveTo(x + W - m, -H + m, x + W - m, -H * 0.72); ctx.lineTo(x + W - m, -m); ctx.closePath(); } else { A.rrect(ctx, x + m, -H + m, W - 2 * m, H - 2 * m, 4); } };
    ctx.save(); ctx.translate(3, 3); path(0); ctx.fillStyle = "rgba(10,5,0,.3)"; ctx.fill(); ctx.restore();
    path(0); ctx.fillStyle = A.grad(ctx, x, -H, x + W, 0, [[0, hs(hue, 50, 52)], [0.5, hs(hue + 8, 52, 34)], [1, hs(hue, 48, 28)]]); ctx.fill(); ink(ctx, 2);
    path(r * 0.11); ctx.strokeStyle = "rgba(255,225,150,.6)"; ctx.lineWidth = 1.2; ctx.stroke();
    path(r * 0.2); ctx.fillStyle = A.grad(ctx, x, -H, x + W, 0, [[0, "#cfe3e1"], [0.5, "#7fa8ad"], [1, "#a6c6c8"]]); ctx.fill(); ink(ctx, 1.4);
    ctx.save(); path(r * 0.2); ctx.clip();
    // 거울에 비친 방(흐릿한 형태)
    ctx.fillStyle = "rgba(60,40,30,.28)"; ctx.fillRect(x, -H * 0.28, W, H * 0.3);
    ctx.fillStyle = "rgba(220,190,120,.3)"; ctx.beginPath(); ctx.arc(x + W * 0.7, -H * 0.62, r * 0.25, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.arc(x + W * 0.28, -H * 0.55, r * 0.18, 0, 6.3); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.35)";
    ctx.beginPath(); ctx.moveTo(x + W * 0.12, -H); ctx.lineTo(x + W * 0.3, -H); ctx.lineTo(x + W * 0.08, 0); ctx.lineTo(x - W * 0.04, 0); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + W * 0.34, -H); ctx.lineTo(x + W * 0.4, -H); ctx.lineTo(x + W * 0.2, 0); ctx.lineTo(x + W * 0.14, 0); ctx.fill();
    ctx.restore();
    // 장식 램프(v0,2) / 꽃무늬 상단
    if (v !== 1) { [-1, 1].forEach(function (s) { var lx = s * (W / 2 + r * 0.05); ctx.beginPath(); ctx.moveTo(lx, -H * 0.5); ctx.lineTo(lx + s * r * 0.12, -H * 0.5); ink(ctx, 2); ctx.beginPath(); ctx.arc(lx + s * r * 0.2, -H * 0.56, r * 0.1, 0, 6.3); ctx.fillStyle = "#fff0b0"; ctx.fill(); ink(ctx, 1.1); }); }
    ctx.beginPath(); ctx.arc(0, -H + (v === 1 ? 2 : r * 0.04), r * 0.1, 0, 6.3); ctx.fillStyle = brass(ctx, -r * 0.1, r * 0.2); ctx.fill(); ink(ctx, 1.1);
  };

  T.barber_chair = function (ctx, o) { // 이발 의자 (원점: 바닥 중앙, +x 방향이 앞)
    var r = o.r, v = o.v || 0, hue = o.h, sy = -r * 0.62;
    shadow(ctx, r * 1.1, r * 0.16, 0.32);
    // 받침 + 유압 기둥
    ctx.beginPath(); ctx.ellipse(0, -r * 0.05, r * 0.5, r * 0.1, 0, 0, 6.3); ctx.fillStyle = A.grad(ctx, -r * 0.5, 0, r * 0.5, 0, [[0, "#5a6168"], [0.4, "#dfe4e6"], [1, "#4b5258"]]); ctx.fill(); ink(ctx, 1.5);
    ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.08); ctx.quadraticCurveTo(-r * 0.1, -r * 0.3, -r * 0.1, sy + r * 0.1); ctx.lineTo(r * 0.1, sy + r * 0.1); ctx.quadraticCurveTo(r * 0.1, -r * 0.3, r * 0.4, -r * 0.08); ctx.closePath(); ctx.fillStyle = chrome(ctx, -r * 0.4, r * 0.8); ctx.fill(); ink(ctx, 1.4);
    // 발받침
    ctx.save(); ctx.translate(r * 0.55, sy + r * 0.36); ctx.rotate(0.35); A.rrect(ctx, -r * 0.05, 0, r * 0.5, r * 0.1, 2); ctx.fillStyle = chrome(ctx, 0, r * 0.5); ctx.fill(); ink(ctx, 1.3); ctx.restore();
    ctx.beginPath(); ctx.moveTo(r * 0.4, sy + r * 0.12); ctx.lineTo(r * 0.55, sy + r * 0.4); ink(ctx, 2.4);
    ctx.strokeStyle = "#cfd6d9"; ctx.lineWidth = 1.2; ctx.stroke();
    // 등받이
    ctx.beginPath(); ctx.moveTo(-r * 0.52, sy); ctx.lineTo(-r * 0.7, -r * 1.3); ctx.quadraticCurveTo(-r * 0.7, -r * 1.55, -r * 0.46, -r * 1.55); ctx.lineTo(-r * 0.3, -r * 1.55); ctx.quadraticCurveTo(-r * 0.2, -r * 1.55, -r * 0.2, -r * 1.3); ctx.lineTo(-r * 0.15, sy); ctx.closePath();
    ctx.fillStyle = leather(ctx, -r * 1.55, sy, hue); ctx.fill(); ink(ctx, 1.8);
    ctx.beginPath(); ctx.moveTo(-r * 0.5, sy - r * 0.15); ctx.lineTo(-r * 0.6, -r * 1.2); ctx.strokeStyle = "rgba(255,230,190,.35)"; ctx.lineWidth = 1.2; ctx.stroke();
    // 버튼 박음질
    ctx.fillStyle = "rgba(0,0,0,.45)"; for (var i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-r * 0.44 + i * 0.01, -r * 0.45 - i * r * 0.28, 1.4, 0, 6.3); ctx.fill(); }
    // 머리받침
    A.rrect(ctx, -r * 0.62, -r * 1.78, r * 0.36, r * 0.3, 5); ctx.fillStyle = leather(ctx, -r * 1.8, -r * 1.5, hue); ctx.fill(); ink(ctx, 1.5);
    ctx.beginPath(); ctx.moveTo(-r * 0.44, -r * 1.5); ctx.lineTo(-r * 0.44, -r * 1.55); ink(ctx, 2); ctx.strokeStyle = "#cfd6d9"; ctx.lineWidth = 2; ctx.stroke();
    // 좌석
    ctx.beginPath(); ctx.moveTo(-r * 0.55, sy); ctx.lineTo(-r * 0.5, sy + r * 0.2); ctx.quadraticCurveTo(0, sy + r * 0.3, r * 0.55, sy + r * 0.16); ctx.lineTo(r * 0.62, sy + r * 0.02); ctx.quadraticCurveTo(r * 0.0, sy - r * 0.12, -r * 0.55, sy); ctx.closePath();
    ctx.fillStyle = leather(ctx, sy - r * 0.1, sy + r * 0.3, hue); ctx.fill(); ink(ctx, 1.8);
    ctx.beginPath(); ctx.moveTo(-r * 0.45, sy + r * 0.06); ctx.quadraticCurveTo(0, sy - r * 0.05, r * 0.5, sy + r * 0.05); ctx.strokeStyle = "rgba(255,230,190,.35)"; ctx.lineWidth = 1.2; ctx.stroke();
    // 팔걸이
    if (v !== 1) { wood(ctx, -r * 0.35, sy - r * 0.42, r * 0.7, r * 0.1, 26, 40, 30, o.k, 1, false); ctx.beginPath(); ctx.moveTo(-r * 0.25, sy - r * 0.34); ctx.lineTo(-r * 0.25, sy); ctx.moveTo(r * 0.3, sy - r * 0.34); ctx.lineTo(r * 0.3, sy + r * 0.08); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); ctx.strokeStyle = "#cfd6d9"; ctx.lineWidth = 1.4; ctx.stroke(); }
    if (v === 2) { A.rrect(ctx, -r * 0.4, -r * 1.2, r * 0.18, r * 0.05, 2); ctx.fillStyle = "#e9dcc0"; ctx.fill(); ink(ctx, 0.8); }
    if (v === 3) { ctx.beginPath(); ctx.arc(-r * 0.3, -r * 1.0, r * 0.12, 0, 6.3); ctx.fillStyle = brass(ctx, -r * 0.4, r * 0.2); ctx.fill(); ink(ctx, 1.1); }
  };

  T.barber_bench = function (ctx, o) { // 대기 의자 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, W = r * 2.5, sy = -r * 0.58;
    shadow(ctx, W * 0.55, r * 0.14, 0.3);
    var dk = v === 1 ? [28, 20, 20] : [24, 36, 28];
    // 등받이
    wood(ctx, -W / 2, -r * 1.55, r * 0.14, r * 1.0, dk[0], dk[1], dk[2], o.k, 1, true); wood(ctx, W / 2 - r * 0.14, -r * 1.55, r * 0.14, r * 1.0, dk[0], dk[1], dk[2], o.k + 1, 1, true);
    var by = -r * 1.5, bh = r * 0.8;
    A.rrect(ctx, -W / 2 + r * 0.1, by, W - r * 0.2, bh, 4); ctx.fillStyle = leather(ctx, by, by + bh, hue); ctx.fill(); ink(ctx, 1.7);
    ctx.save(); A.rrect(ctx, -W / 2 + r * 0.1, by, W - r * 0.2, bh, 4); ctx.clip(); ctx.strokeStyle = "rgba(0,0,0,.4)"; ctx.lineWidth = 1; for (var i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-W / 2 + i * W / 5, by); ctx.lineTo(-W / 2 + i * W / 5, by + bh); ctx.stroke(); } if (v === 2) { ctx.strokeStyle = "rgba(255,230,190,.3)"; ctx.beginPath(); ctx.moveTo(-W / 2, by + bh * 0.5); ctx.lineTo(W / 2, by + bh * 0.5); ctx.stroke(); } ctx.restore();
    // 좌석 쿠션
    A.rrect(ctx, -W / 2, sy - r * 0.14, W, r * 0.2, 4); ctx.fillStyle = leather(ctx, sy - r * 0.14, sy + r * 0.06, hue); ctx.fill(); ink(ctx, 1.7);
    wood(ctx, -W / 2 + 2, sy + r * 0.06, W - 4, r * 0.12, dk[0], dk[1], dk[2] + 4, o.k + 2, 1, false);
    // 다리
    [-1, 1].forEach(function (s) { wood(ctx, s * (W / 2 - r * 0.2) - r * 0.06, sy + r * 0.18, r * 0.12, -sy - r * 0.18, dk[0], dk[1], dk[2], o.k + 3 + s, 1, true); });
    wood(ctx, -W / 2 + 4, -r * 0.18, W - 8, r * 0.06, dk[0], dk[1], dk[2], o.k + 9, 1, false);
  };

  T.barber_booster = function (ctx, o) { // 어린이용 보조 의자 (좌석 높이 ≈ 1.05r)
    var r = o.r, v = o.v || 0, hue = o.h, sy = -r * 1.0;
    shadow(ctx, r * 0.85, r * 0.13, 0.3);
    // 기둥 + 받침
    ctx.beginPath(); ctx.ellipse(0, -r * 0.04, r * 0.55, r * 0.1, 0, 0, 6.3); ctx.fillStyle = chrome(ctx, -r * 0.5, r); ctx.fill(); ink(ctx, 1.4);
    A.rrect(ctx, -r * 0.1, sy, r * 0.2, -sy - r * 0.05, 2); ctx.fillStyle = chrome(ctx, -r * 0.1, r * 0.2); ctx.fill(); ink(ctx, 1.3);
    // 판 (말/자동차 모양)
    if (v === 0) { // 말 모양
      ctx.beginPath(); ctx.moveTo(-r * 0.5, sy); ctx.lineTo(-r * 0.5, sy - r * 0.35); ctx.lineTo(-r * 0.2, sy - r * 0.35); ctx.lineTo(0, sy - r * 0.2); ctx.lineTo(r * 0.35, sy - r * 0.6); ctx.lineTo(r * 0.6, sy - r * 0.55); ctx.lineTo(r * 0.68, sy - r * 0.2); ctx.lineTo(r * 0.5, sy - r * 0.05); ctx.lineTo(r * 0.5, sy + r * 0.1); ctx.lineTo(-r * 0.5, sy + r * 0.1); ctx.closePath();
      ctx.fillStyle = A.grad(ctx, 0, sy - r * 0.6, 0, sy + r * 0.1, [[0, hs(hue, 60, 56)], [1, hs(hue, 60, 38)]]); ctx.fill(); ink(ctx, 1.6);
      ctx.beginPath(); ctx.arc(r * 0.5, sy - r * 0.38, r * 0.04, 0, 6.3); ctx.fillStyle = INK; ctx.fill();
    } else if (v === 1) { // 쿠션 판
      A.rrect(ctx, -r * 0.55, sy - r * 0.18, r * 1.1, r * 0.28, 5); ctx.fillStyle = A.grad(ctx, 0, sy - r * 0.2, 0, sy + r * 0.1, [[0, hs(hue, 60, 58)], [1, hs(hue, 60, 38)]]); ctx.fill(); ink(ctx, 1.6);
      ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.strokeRect(-r * 0.48, sy - r * 0.12, r * 0.96, r * 0.16); ctx.setLineDash([]);
    } else { // 자동차
      A.rrect(ctx, -r * 0.6, sy - r * 0.3, r * 1.2, r * 0.4, 6); ctx.fillStyle = hs(hue, 65, 50); ctx.fill(); ink(ctx, 1.6);
      A.rrect(ctx, -r * 0.35, sy - r * 0.55, r * 0.5, r * 0.3, 5); ctx.fillStyle = hs(hue, 60, 60); ctx.fill(); ink(ctx, 1.4);
      [[-0.35], [0.35]].forEach(function (w) { ctx.beginPath(); ctx.arc(r * w[0], sy + r * 0.1, r * 0.12, 0, 6.3); ctx.fillStyle = "#333"; ctx.fill(); ink(ctx, 1.1); });
    }
  };

  T.barber_stand = function (ctx, o) { // 구두닦이 틀 + 작은 의자 (원점: 바닥 중앙. 틀은 왼쪽, 의자는 오른쪽)
    var r = o.r, v = o.v || 0, hue = o.h; shadow(ctx, r * 1.2, r * 0.15, 0.3);
    var bx = -r * 1.0, bw = r * 0.95;
    wood(ctx, bx, -r * 0.5, bw, r * 0.5, 26, 40, 36, o.k, 1, false);
    ctx.fillStyle = hs(hue, 50, 46); ctx.fillRect(bx + 3, -r * 0.38, bw - 6, r * 0.1); ink(ctx, 0.8);
    // 발판
    ctx.beginPath(); ctx.moveTo(bx + r * 0.05, -r * 0.5); ctx.lineTo(bx + r * 0.2, -r * 0.85); ctx.lineTo(bx + r * 0.55, -r * 0.85); ctx.lineTo(bx + r * 0.7, -r * 0.5); ctx.closePath(); ctx.fillStyle = brass(ctx, bx, bw); ctx.fill(); ink(ctx, 1.4);
    if (v < 2) { ctx.save(); ctx.translate(bx + r * 0.4, -r * 0.9); ctx.beginPath(); ctx.moveTo(-r * 0.25, 0); ctx.quadraticCurveTo(-r * 0.2, -r * 0.2, -r * 0.1, -r * 0.4); ctx.lineTo(r * 0.0, -r * 0.4); ctx.lineTo(r * 0.0, -r * 0.1); ctx.quadraticCurveTo(r * 0.25, -r * 0.05, r * 0.35, 0); ctx.closePath(); ctx.fillStyle = v ? "#6b3a1a" : "#222"; ctx.fill(); ink(ctx, 1.2); ctx.restore(); }
    // 솔과 구두약
    ctx.beginPath(); ctx.ellipse(bx + r * 0.85, -r * 0.52, r * 0.08, r * 0.045, 0, 0, 6.3); ctx.fillStyle = "#d4a63c"; ctx.fill(); ink(ctx, 1);
    A.rrect(ctx, bx + r * 0.72, -r * 0.62, r * 0.28, r * 0.07, 3); ctx.fillStyle = "#5c3a1e"; ctx.fill(); ink(ctx, 1);
    // 작은 스툴
    var sx = r * 0.45; ctx.beginPath(); ctx.ellipse(sx, -r * 0.56, r * 0.4, r * 0.1, 0, 0, 6.3); ctx.fillStyle = leather(ctx, -r * 0.66, -r * 0.46, hue + 10); ctx.fill(); ink(ctx, 1.5);
    [-1, 1].forEach(function (s) { ctx.beginPath(); ctx.moveTo(sx + s * r * 0.3, -r * 0.52); ctx.lineTo(sx + s * r * 0.34, 0); ink(ctx, 2.6); });
  };

  T.barber_desk = function (ctx, o) { // 계산대 (원점: 앞면 바닥 중앙)
    var r = o.r, hue = o.h, W = r * 2.2, H = r * 0.95, x = -W / 2;
    shadow(ctx, W * 0.56, r * 0.1, 0.3);
    wood(ctx, x, -H, W, H, 24, 40, 26, o.k, 1, false);
    for (var i = 0; i < 3; i++) { var px = x + 6 + i * (W - 12) / 3; ctx.strokeStyle = "rgba(255,220,160,.3)"; ctx.lineWidth = 1; ctx.strokeRect(px, -H + 7, (W - 12) / 3 - 4, H - 14); ctx.strokeStyle = "rgba(0,0,0,.4)"; ctx.strokeRect(px + 3, -H + 10, (W - 12) / 3 - 10, H - 20); }
    wood(ctx, x - 5, -H - 6, W + 10, 8, 26, 44, 40, o.k + 3, 1, false);
    // 금전 등록기
    var rx = x + W * 0.58; A.rrect(ctx, rx, -H - 12, r * 0.62, r * 0.3, 2); ctx.fillStyle = brass(ctx, rx, r * 0.62); ctx.fill(); ink(ctx, 1.3);
    A.rrect(ctx, rx + 4, -H - 25, r * 0.54, r * 0.22, 2); ctx.fillStyle = brass(ctx, rx, r * 0.62); ctx.fill(); ink(ctx, 1.3);
    ctx.fillStyle = "#f4ede0"; ctx.fillRect(rx + r * 0.1, -H - 21, r * 0.34, r * 0.1); ink(ctx, 0.8);
    ctx.fillStyle = "rgba(60,30,0,.6)"; for (var k = 0; k < 6; k++) ctx.fillRect(rx + 5 + (k % 3) * r * 0.16, -H - 6 + Math.floor(k / 3) * 5, 4, 3);
    // 팁 병
    var tx = x + W * 0.15; A.rrect(ctx, tx, -H - 24, r * 0.22, r * 0.28, 3); ctx.fillStyle = "rgba(190,225,225,.6)"; ctx.fill(); ink(ctx, 1.1); ctx.fillStyle = "#6fb36a"; ctx.fillRect(tx + 3, -H - 16, r * 0.22 - 6, 5);
    // 종
    ctx.beginPath(); ctx.arc(x + W * 0.38, -H - 4, 5, Math.PI, 0); ctx.closePath(); ctx.fillStyle = brass(ctx, x + W * 0.38 - 5, 10); ctx.fill(); ink(ctx, 1);
  };

  T.barber_shelf = function (ctx, o) { // 벽 선반 + 병 (원점: 선반 아래 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, rn = A.rnd(o.k + v * 7), W = r * 1.9;
    ctx.save(); ctx.translate(2, 3); ctx.fillStyle = "rgba(10,5,0,.28)"; ctx.fillRect(-W / 2, -r * 0.2, W, r * 0.2); ctx.restore();
    wood(ctx, -W / 2, -r * 0.2, W, r * 0.2, 26, 40, 34, o.k, 1, false);
    var N = [5, 4, 6, 3][v % 4], x = -W / 2 + r * 0.12, gap = (W - r * 0.24) / N;
    for (var i = 0; i < N; i++) {
      var cx = x + gap * (i + 0.5), kind = (i + v) % 4, hu = (hue + i * 47 + v * 20) % 360, h = r * (0.5 + rn() * 0.35), bw = gap * 0.34;
      if (kind === 0) { // 어깨 있는 병
        ctx.beginPath(); ctx.moveTo(cx - bw, -r * 0.2); ctx.lineTo(cx - bw, -r * 0.2 - h * 0.6); ctx.quadraticCurveTo(cx - bw, -r * 0.2 - h * 0.78, cx - bw * 0.35, -r * 0.2 - h * 0.82); ctx.lineTo(cx - bw * 0.3, -r * 0.2 - h); ctx.lineTo(cx + bw * 0.3, -r * 0.2 - h); ctx.lineTo(cx + bw * 0.35, -r * 0.2 - h * 0.82); ctx.quadraticCurveTo(cx + bw, -r * 0.2 - h * 0.78, cx + bw, -r * 0.2 - h * 0.6); ctx.lineTo(cx + bw, -r * 0.2); ctx.closePath();
        ctx.fillStyle = A.grad(ctx, cx - bw, 0, cx + bw, 0, [[0, hs(hu, 50, 32)], [0.4, hs(hu, 55, 52)], [1, hs(hu, 50, 26)]]); ctx.fill(); ink(ctx, 1.2);
        ctx.fillStyle = "#e9dcc0"; ctx.fillRect(cx - bw, -r * 0.2 - h * 0.5, bw * 2, h * 0.22); ink(ctx, 0.7); ctx.fillStyle = "#7c5a2c"; ctx.fillRect(cx - bw * 0.35, -r * 0.2 - h - 4, bw * 0.7, 4);
      } else if (kind === 1) { // 스프레이/향수 (둥근)
        ctx.beginPath(); ctx.arc(cx, -r * 0.2 - h * 0.28, bw * 1.15, 0, 6.3); ctx.fillStyle = rg(ctx, cx - bw * 0.4, -r * 0.2 - h * 0.4, 1, bw * 1.5, hs(hu, 40, 72), hs(hu, 50, 38)); ctx.fill(); ink(ctx, 1.2);
        A.rrect(ctx, cx - bw * 0.3, -r * 0.2 - h * 0.28 - bw * 1.7, bw * 0.6, bw * 0.7, 1); ctx.fillStyle = brass(ctx, cx - bw, bw * 2); ctx.fill(); ink(ctx, 1);
      } else if (kind === 2) { // 항아리 + 솔
        A.rrect(ctx, cx - bw * 1.2, -r * 0.2 - h * 0.45, bw * 2.4, h * 0.45, 3); ctx.fillStyle = A.grad(ctx, cx - bw, 0, cx + bw, 0, [[0, "#c9d4d6"], [0.4, "#f4f7f6"], [1, "#a4b2b4"]]); ctx.fill(); ink(ctx, 1.2);
        ctx.fillStyle = hs(hu, 40, 60); ctx.fillRect(cx - bw * 1.1, -r * 0.2 - h * 0.28, bw * 2.2, h * 0.1);
        ctx.beginPath(); ctx.moveTo(cx - 2, -r * 0.2 - h * 0.45); ctx.lineTo(cx - 3, -r * 0.2 - h * 0.85); ctx.lineTo(cx + 3, -r * 0.2 - h * 0.85); ctx.lineTo(cx + 2, -r * 0.2 - h * 0.45); ctx.fillStyle = "#c19a5c"; ctx.fill(); ink(ctx, 1);
        ctx.beginPath(); ctx.ellipse(cx, -r * 0.2 - h * 0.92, bw * 0.9, h * 0.12, 0, 0, 6.3); ctx.fillStyle = "#f3e9d2"; ctx.fill(); ink(ctx, 1);
      } else { // 빗 꽂힌 컵 (원통)
        A.rrect(ctx, cx - bw, -r * 0.2 - h * 0.5, bw * 2, h * 0.5, 3); ctx.fillStyle = hs(hu, 20, 82); ctx.fill(); ink(ctx, 1.2);
        for (var q = 0; q < 3; q++) { ctx.beginPath(); ctx.moveTo(cx - bw * 0.6 + q * bw * 0.6, -r * 0.2 - h * 0.5); ctx.lineTo(cx - bw * 0.6 + q * bw * 0.6 + (q - 1) * 3, -r * 0.2 - h * 0.85); ink(ctx, 3); ctx.strokeStyle = ["#2a2a2a", "#a62f2f", "#2f5fa8"][q]; ctx.lineWidth = 2; ctx.stroke(); }
      }
    }
    // 받침 브래킷
    [-1, 1].forEach(function (s) { ctx.beginPath(); ctx.moveTo(s * W * 0.35, 0); ctx.lineTo(s * W * 0.35, r * 0.18); ctx.lineTo(s * W * 0.2, 0); ink(ctx, 1.6); });
  };

  T.barber_clock = function (ctx, o) { // 벽시계 (원점: 아래 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, cy = -r * 1.0;
    if (v === 2) { // 진자 시계
      wood(ctx, -r * 0.55, -r * 2.2, r * 1.1, r * 2.2, 26, 40, 28, o.k, 1, false);
      ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 2.2); ctx.quadraticCurveTo(0, -r * 2.55, r * 0.3, -r * 2.2); ctx.fillStyle = hs(26, 40, 28); ctx.fill(); ink(ctx, 1.4);
      ctx.save(); ctx.translate(0, -r * 1.65); ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, 6.3); ctx.fillStyle = "#f6efdb"; ctx.fill(); ink(ctx, 1.4); clockFace(ctx, r * 0.42, 3, 40); ctx.restore();
      A.rrect(ctx, -r * 0.32, -r * 1.1, r * 0.64, r * 0.85, 2); ctx.fillStyle = "rgba(40,25,15,.9)"; ctx.fill(); ink(ctx, 1.2);
      ctx.beginPath(); ctx.moveTo(0, -r * 1.05); ctx.lineTo(r * 0.06, -r * 0.5); ink(ctx, 1.2); ctx.beginPath(); ctx.arc(r * 0.06, -r * 0.45, r * 0.12, 0, 6.3); ctx.fillStyle = brass(ctx, -r * 0.1, r * 0.3); ctx.fill(); ink(ctx, 1.1);
      return;
    }
    // 걸이 줄
    ctx.beginPath(); ctx.moveTo(0, cy - r * 0.55); ctx.lineTo(0, cy - r * 1.0); ink(ctx, 1);
    if (v === 1) { A.rrect(ctx, -r * 0.55, cy - r * 0.55, r * 1.1, r * 1.1, 4); ctx.fillStyle = hs(hue, 50, 40); ctx.fill(); ink(ctx, 1.8); A.rrect(ctx, -r * 0.43, cy - r * 0.43, r * 0.86, r * 0.86, 3); ctx.fillStyle = "#f6efdb"; ctx.fill(); ink(ctx, 1.1); }
    else { ctx.beginPath(); ctx.arc(0, cy, r * 0.58, 0, 6.3); ctx.fillStyle = brass(ctx, -r * 0.6, r * 1.2); ctx.fill(); ink(ctx, 1.8); ctx.beginPath(); ctx.arc(0, cy, r * 0.47, 0, 6.3); ctx.fillStyle = "#f6efdb"; ctx.fill(); ink(ctx, 1.1); }
    ctx.save(); ctx.translate(0, cy); clockFace(ctx, r * 0.47, 1 + v * 2, hue); ctx.restore();
  };
  function clockFace(ctx, R, t, hue) {
    for (var i = 0; i < 12; i++) { var a = i * 0.5236; ctx.beginPath(); ctx.moveTo(Math.sin(a) * R * 0.82, -Math.cos(a) * R * 0.82); ctx.lineTo(Math.sin(a) * R * 0.95, -Math.cos(a) * R * 0.95); ctx.strokeStyle = INK; ctx.lineWidth = i % 3 ? 0.8 : 1.5; ctx.stroke(); }
    var ah = (t % 12) * 0.5236 + 0.35, am = (t * 5 % 12) * 0.5236 + 0.9; ctx.strokeStyle = INK; ctx.lineCap = "round";
    ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ah) * R * 0.5, -Math.cos(ah) * R * 0.5); ctx.stroke();
    ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(am) * R * 0.78, -Math.cos(am) * R * 0.78); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, R * 0.08, 0, 6.3); ctx.fillStyle = INK; ctx.fill();
  }

  T.barber_board = function (ctx, o) { // 가격표 (원점: 아래 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, w = r * 1.5, h = r * 1.65;
    ctx.beginPath(); ctx.moveTo(-w * 0.3, -h); ctx.lineTo(-w * 0.3, -h - r * 0.22); ctx.lineTo(w * 0.3, -h - r * 0.22); ctx.lineTo(w * 0.3, -h); ink(ctx, 1);
    var L = [["PRICES", "CUT   $8", "SHAVE $5", "KIDS  $5"], ["MENU", "HAIR  $9", "BEARD $4", "TRIM  $3"], ["OPEN", "CUT   $7", "WASH  $2", "STYLE $6"]][v % 3];
    textBoard(ctx, w, h, L, v === 1 ? hs(hue, 20, 90) : "#2c3a33", v === 1 ? hs(hue + 190, 60, 24) : "#f1ead2", r * 0.2);
    
  };
  A.info.barber_board = { noflip: true };

  T.barber_frame = function (ctx, o) { // 벽 액자 (원점: 아래 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, rn = A.rnd(o.k);
    if (v === 3) { for (var i = 0; i < 3; i++) { ctx.save(); ctx.translate((i - 1) * r * 0.75, -r * 0.45 - (i % 2) * r * 0.3); frame(ctx, r * 0.6, r * 0.7, hue + i * 40, i, rn); ctx.restore(); } return; }
    ctx.save(); ctx.translate(0, -r * 0.0); frame(ctx, r * (v === 2 ? 1.1 : 1.0), r * (v === 1 ? 1.5 : 1.1), hue, v, rn); ctx.restore();
  };
  function frame(ctx, w, h, hue, kind, rn) {
    ctx.save(); ctx.translate(2, 2); ctx.fillStyle = "rgba(10,5,0,.28)"; ctx.fillRect(-w / 2, -h, w, h); ctx.restore();
    wood(ctx, -w / 2, -h, w, h, 28, 45, 26, kind + 3, 1, false);
    var iw = w - 8, ih = h - 8, x = -iw / 2, y = -h + 4;
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, iw, ih); ctx.clip();
    if (kind === 0) { ctx.fillStyle = A.grad(ctx, 0, y, 0, y + ih, [[0, hs(hue, 45, 78)], [0.6, hs(hue + 30, 40, 84)], [0.6, hs(110, 30, 44)], [1, hs(100, 34, 30)]]); ctx.fillRect(x, y, iw, ih); ctx.beginPath(); ctx.moveTo(x, y + ih * 0.6); ctx.lineTo(x + iw * 0.3, y + ih * 0.3); ctx.lineTo(x + iw * 0.6, y + ih * 0.6); ctx.fillStyle = hs(hue + 160, 20, 55); ctx.fill(); ctx.beginPath(); ctx.arc(x + iw * 0.8, y + ih * 0.22, iw * 0.08, 0, 6.3); ctx.fillStyle = "#f9e7a3"; ctx.fill(); }
    else if (kind === 1) { ctx.fillStyle = hs(hue, 30, 72); ctx.fillRect(x, y, iw, ih); ctx.fillStyle = "#e3b490"; ctx.beginPath(); ctx.ellipse(0, y + ih * 0.42, iw * 0.24, ih * 0.22, 0, 0, 6.3); ctx.fill(); ink(ctx, 0.9); ctx.fillStyle = "#3a2a1e"; ctx.beginPath(); ctx.moveTo(-iw * 0.15, y + ih * 0.5); ctx.quadraticCurveTo(0, y + ih * 0.44, iw * 0.15, y + ih * 0.5); ctx.quadraticCurveTo(0, y + ih * 0.56, -iw * 0.15, y + ih * 0.5); ctx.fill(); ctx.fillStyle = hs(hue + 180, 40, 30); ctx.fillRect(-iw * 0.34, y + ih * 0.7, iw * 0.68, ih * 0.3); }
    else { ctx.fillStyle = "#efe4c8"; ctx.fillRect(x, y, iw, ih); ctx.fillStyle = "rgba(40,30,20,.6)"; for (var i = 0; i < 4; i++) ctx.fillRect(x + iw * 0.12, y + ih * (0.22 + i * 0.16), iw * (0.76 - (i % 2) * 0.2), 1.6); ctx.beginPath(); ctx.arc(x + iw * 0.7, y + ih * 0.82, iw * 0.09, 0, 6.3); ctx.fillStyle = "#b03a2e"; ctx.fill(); }
    ctx.restore(); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(x, y, iw, ih);
  }

  T.barber_towel = function (ctx, o) { // 수건 걸이 (원점: 걸이 아래 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, n = [2, 3, 4][v % 3], W = r * 1.5;
    ctx.beginPath(); ctx.moveTo(-W / 2, -r * 0.9); ctx.lineTo(W / 2, -r * 0.9); ctx.strokeStyle = INK; ctx.lineWidth = 4.4; ctx.stroke(); ctx.strokeStyle = "#d9c070"; ctx.lineWidth = 2.6; ctx.stroke();
    [-1, 1].forEach(function (s) { ctx.beginPath(); ctx.arc(s * W / 2, -r * 0.9, 3.2, 0, 6.3); ctx.fillStyle = brass(ctx, s * W / 2 - 3, 6); ctx.fill(); ink(ctx, 1); });
    for (var i = 0; i < n; i++) {
      var tx = -W / 2 + (i + 0.6) * W / (n + 0.2), tw = W / (n + 0.2) * 0.8, len = r * (0.85 + (i % 2) * 0.25);
      ctx.beginPath(); ctx.moveTo(tx - tw / 2, -r * 0.92); ctx.lineTo(tx + tw / 2, -r * 0.92); ctx.lineTo(tx + tw / 2 + 1, -r * 0.92 + len); ctx.lineTo(tx - tw / 2 - 1, -r * 0.92 + len); ctx.closePath();
      ctx.fillStyle = A.grad(ctx, tx - tw / 2, 0, tx + tw / 2, 0, [[0, "#e9e3d3"], [0.5, "#fbf8ee"], [1, "#d2cab6"]]); ctx.fill(); ink(ctx, 1.2);
      ctx.save(); ctx.clip(); ctx.fillStyle = hs((hue + i * 50) % 360, 55, 50); ctx.fillRect(tx - tw, -r * 0.92 + len - r * 0.22, tw * 2, r * 0.07); ctx.fillRect(tx - tw, -r * 0.92 + len - r * 0.12, tw * 2, r * 0.04); ctx.restore();
    }
  };

  T.barber_trolley = function (ctx, o) { // 도구 카트 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h; shadow(ctx, r * 0.9, r * 0.13, 0.3);
    var W = r * 1.2;
    [-1, 1].forEach(function (s) { ctx.beginPath(); ctx.moveTo(s * W * 0.4, -r * 0.2); ctx.lineTo(s * W * 0.42, -r * 0.95); ink(ctx, 3.4); ctx.strokeStyle = "#cfd6d9"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.beginPath(); ctx.arc(s * W * 0.42, -r * 0.08, r * 0.09, 0, 6.3); ctx.fillStyle = "#333"; ctx.fill(); ink(ctx, 1.1); });
    [-r * 0.2, -r * 0.8].forEach(function (y, i) { A.rrect(ctx, -W * 0.5, y, W, r * 0.1, 2); ctx.fillStyle = i ? hs(hue, 45, 58) : "#e5eaec"; ctx.fill(); ink(ctx, 1.4); });
    // 위: 빗 컵, 스프레이, 가위, 가죽 띠
    A.rrect(ctx, -W * 0.38, -r * 1.18, r * 0.2, r * 0.38, 3); ctx.fillStyle = "rgba(200,230,230,.7)"; ctx.fill(); ink(ctx, 1.1);
    for (var q = 0; q < 3; q++) { ctx.beginPath(); ctx.moveTo(-W * 0.34 + q * 3, -r * 1.18); ctx.lineTo(-W * 0.34 + q * 3 + (q - 1) * 2, -r * 1.4); ctx.strokeStyle = ["#222", "#a62f2f", "#2f5fa8"][q]; ctx.lineWidth = 2; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-W * 0.05, -r * 0.8); ctx.lineTo(-W * 0.05, -r * 1.05); ctx.quadraticCurveTo(-W * 0.05, -r * 1.2, 0, -r * 1.2); ctx.lineTo(r * 0.14, -r * 1.2); ctx.lineTo(r * 0.14, -r * 1.12); ctx.lineTo(r * 0.04, -r * 1.12); ctx.lineTo(r * 0.04, -r * 0.8); ctx.closePath(); ctx.fillStyle = hs(hue + 160, 55, 52); ctx.fill(); ink(ctx, 1.2);
    ctx.beginPath(); ctx.moveTo(W * 0.2, -r * 0.82); ctx.lineTo(W * 0.4, -r * 0.96); ctx.moveTo(W * 0.2, -r * 0.96); ctx.lineTo(W * 0.4, -r * 0.82); ink(ctx, 1.4);
    if (v === 1) { A.rrect(ctx, W * 0.12, -r * 0.8, r * 0.28, r * 0.12, 2); ctx.fillStyle = "#f3e9d2"; ctx.fill(); ink(ctx, 1); }
    // 아래 칸: 수건/바리캉 통
    A.rrect(ctx, -W * 0.3, -r * 0.35, r * 0.5, r * 0.15, 2); ctx.fillStyle = "#fbf8ee"; ctx.fill(); ink(ctx, 1.1); A.rrect(ctx, W * 0.0, -r * 0.45, r * 0.32, r * 0.25, 3); ctx.fillStyle = hs(hue + 20, 50, 40); ctx.fill(); ink(ctx, 1.1);
  };

  T.barber_lamp = function (ctx, o) { // 천장 매달린 램프 (원점: 전구 아래 끝, 위쪽으로 줄이 올라감)
    var r = o.r, v = o.v || 0, hue = o.h, up = o.hang || 40;
    ctx.beginPath(); ctx.moveTo(0, -up); ctx.lineTo(0, -r * 0.7); ink(ctx, 1.1);
    if (v === 1) { ctx.beginPath(); ctx.arc(0, -r * 0.35, r * 0.4, 0, 6.3); ctx.fillStyle = rg(ctx, -r * 0.1, -r * 0.45, 1, r * 0.5, "#fff6c8", "rgba(255,230,150,.8)"); ctx.fill(); ink(ctx, 1.4); A.rrect(ctx, -r * 0.14, -r * 0.82, r * 0.28, r * 0.14, 2); ctx.fillStyle = brass(ctx, -r * 0.14, r * 0.28); ctx.fill(); ink(ctx, 1.1); }
    else { ctx.beginPath(); ctx.moveTo(-r * 0.12, -r * 0.7); ctx.lineTo(r * 0.12, -r * 0.7); ctx.lineTo(r * 0.55, -r * (v === 2 ? 0.1 : 0.2)); ctx.lineTo(-r * 0.55, -r * (v === 2 ? 0.1 : 0.2)); ctx.closePath(); ctx.fillStyle = A.grad(ctx, -r * 0.55, 0, r * 0.55, 0, [[0, hs(hue, 55, 34)], [0.4, hs(hue, 60, 52)], [1, hs(hue, 55, 28)]]); ctx.fill(); ink(ctx, 1.5); ctx.beginPath(); ctx.ellipse(0, -r * 0.18, r * 0.2, r * 0.1, 0, 0, 6.3); ctx.fillStyle = "#fff3b8"; ctx.fill(); ink(ctx, 1); }
    ctx.fillStyle = "rgba(255,240,170,.18)"; ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 0.1); ctx.lineTo(r * 0.5, -r * 0.1); ctx.lineTo(r * 1.1, r * 0.7); ctx.lineTo(-r * 1.1, r * 0.7); ctx.fill();
  };

  T.barber_plant = function (ctx, o) { // 화분 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, rn = A.rnd(o.k); shadow(ctx, r * 0.6, r * 0.1, 0.3);
    ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.7); ctx.lineTo(-r * 0.28, 0); ctx.lineTo(r * 0.28, 0); ctx.lineTo(r * 0.4, -r * 0.7); ctx.closePath(); ctx.fillStyle = A.grad(ctx, -r * 0.4, 0, r * 0.4, 0, [[0, hs(o.h, 45, 38)], [0.4, hs(o.h, 50, 54)], [1, hs(o.h, 45, 32)]]); ctx.fill(); ink(ctx, 1.4);
    ctx.fillStyle = hs(o.h, 45, 36); A.rrect(ctx, -r * 0.45, -r * 0.82, r * 0.9, r * 0.16, 2); ctx.fill(); ink(ctx, 1.4);
    for (var i = 0; i < (v ? 9 : 7); i++) { var a = -1.57 + (rn() - 0.5) * 2.4, len = r * (0.7 + rn() * 0.7); ctx.save(); ctx.translate((rn() - 0.5) * r * 0.3, -r * 0.8); ctx.rotate(a + 1.57); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.25, -len * 0.5, 0, -len); ctx.quadraticCurveTo(-len * 0.25, -len * 0.5, 0, 0); ctx.fillStyle = hs(100 + rn() * 25, 42, 34 + rn() * 12); ctx.fill(); ink(ctx, 1); ctx.restore(); }
  };
  A.info.barber_board = { noflip: true };
})();
