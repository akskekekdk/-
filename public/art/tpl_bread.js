/* 템플릿 bread: 빵집/간식 카운터. 물체 접두어 bread_ */
(function () {
  var A = ART, INK = A.INK, hs = A.hs;
  var TF = "'IPAGothic','Noto Sans',sans-serif";
  function ink(ctx, lw) { ctx.lineWidth = lw || 1.5; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function rg(ctx, x, y, r0, r1, c0, c1) { var g = ctx.createRadialGradient(x, y, r0, x, y, r1); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; }
  function shadow(ctx, w, h, a) { ctx.save(); ctx.fillStyle = "rgba(30,20,10," + (a || 0.28) + ")"; ctx.beginPath(); ctx.ellipse(0, 0, w, h, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  function wood(ctx, x, y, w, h, hue, sat, lig, seed, n, vert) {
    var r = A.rnd(seed); ctx.save(); A.rrect(ctx, x, y, w, h, 2); ctx.clip();
    ctx.fillStyle = A.grad(ctx, x, y, x, y + h, [[0, hs(hue, sat, lig + 7)], [1, hs(hue, sat + 4, lig - 7)]]); ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = hs(hue, sat + 10, lig - 20, 0.5); ctx.lineWidth = 0.8;
    for (var i = 0; i < 9; i++) { var gx = x + r() * w, gy = y + r() * h; ctx.beginPath(); ctx.moveTo(gx, gy); if (vert) ctx.bezierCurveTo(gx + 2, gy + 6, gx - 2, gy + 12, gx + 1, gy + 20 + r() * 8); else ctx.bezierCurveTo(gx + 8, gy + 1.5, gx + 14, gy - 1.5, gx + 20 + r() * 12, gy + 0.5); ctx.stroke(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 1;
    for (var j = 1; j < n; j++) { ctx.beginPath(); if (vert) { ctx.moveTo(x + w * j / n, y); ctx.lineTo(x + w * j / n, y + h); } else { ctx.moveTo(x, y + h * j / n); ctx.lineTo(x + w, y + h * j / n); } ctx.stroke(); }
    ctx.restore(); A.rrect(ctx, x, y, w, h, 2); ink(ctx, 1.6);
  }
  // ---- 빵 낱개 (중심 x,y, 크기 s) ----
  var BR = {
    loaf: function (ctx, x, y, s, r, hj) { // 둥근 빵/식빵
      var w = s * 1.25, h = s * 0.8; ctx.beginPath(); ctx.moveTo(x - w, y + h * 0.5); ctx.bezierCurveTo(x - w * 1.15, y - h * 0.9, x - w * 0.4, y - h * 1.25, x, y - h * 1.2); ctx.bezierCurveTo(x + w * 0.5, y - h * 1.25, x + w * 1.15, y - h * 0.9, x + w, y + h * 0.5); ctx.quadraticCurveTo(x, y + h * 0.85, x - w, y + h * 0.5);
      ctx.fillStyle = rg(ctx, x - w * 0.3, y - h * 0.7, s * 0.1, w * 1.5, hs(34 + hj, 65, 62), hs(26 + hj, 60, 34)); ctx.fill(); ink(ctx, 1.2);
      ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(255,235,190,.75)"; ctx.lineWidth = 1.3; for (var i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(x + i * w * 0.5 - w * 0.12, y - h * 0.95); ctx.quadraticCurveTo(x + i * w * 0.5, y - h * 0.4, x + i * w * 0.5 + w * 0.12, y - h * 0.05); ctx.stroke(); } ctx.restore();
    },
    bagu: function (ctx, x, y, s, r, hj, ang) { // 바게트
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang || 0); var L = s * 2.6, W = s * 0.34;
      ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.bezierCurveTo(-L / 2, -W * 1.1, -L * 0.3, -W * 1.2, 0, -W * 1.15); ctx.bezierCurveTo(L * 0.3, -W * 1.2, L / 2, -W * 1.1, L / 2, 0); ctx.bezierCurveTo(L / 2, W * 1.1, L * 0.3, W * 1.2, 0, W * 1.15); ctx.bezierCurveTo(-L * 0.3, W * 1.2, -L / 2, W * 1.1, -L / 2, 0);
      ctx.fillStyle = A.grad(ctx, 0, -W, 0, W, [[0, hs(40 + hj, 68, 66)], [0.55, hs(33 + hj, 62, 48)], [1, hs(26 + hj, 58, 32)]]); ctx.fill(); ink(ctx, 1.2);
      ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(255,238,200,.85)"; ctx.lineWidth = 1.5; for (var i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * L * 0.13 - 2.5, W * 0.55); ctx.quadraticCurveTo(i * L * 0.13, 0, i * L * 0.13 + 3, -W * 0.7); ctx.stroke(); } ctx.restore(); ctx.restore();
    },
    cro: function (ctx, x, y, s, r, hj) { // 크루아상
      ctx.save(); ctx.translate(x, y); var segs = [[-1.25, 0.25, 0.22, 0.38], [-0.85, -0.05, 0.3, 0.5], [-0.4, -0.2, 0.36, 0.6], [0.1, -0.25, 0.38, 0.65], [0.6, -0.15, 0.34, 0.58], [1.0, 0.1, 0.26, 0.45], [1.3, 0.35, 0.17, 0.3]];
      segs.forEach(function (g, i) { ctx.beginPath(); ctx.ellipse(g[0] * s * 0.85, g[1] * s * 0.7, g[2] * s * 0.95, g[3] * s * 0.7, (i - 3) * 0.28, 0, 6.3); ctx.fillStyle = rg(ctx, g[0] * s * 0.8 - 2, g[1] * s * 0.6 - 4, 1, s * 0.8, hs(38 + hj, 70, 62 - Math.abs(i - 3) * 1.5), hs(28 + hj, 62, 36)); ctx.fill(); ink(ctx, 1.1); }); ctx.restore();
    },
    donut: function (ctx, x, y, s, r, hj, hue) {
      ctx.beginPath(); ctx.ellipse(x, y, s * 1.0, s * 0.78, 0, 0, 6.3); ctx.fillStyle = hs(32, 60, 48); ctx.fill(); ink(ctx, 1.2);
      ctx.beginPath(); ctx.ellipse(x, y - s * 0.08, s * 0.9, s * 0.66, 0, 0, 6.3); ctx.fillStyle = hs(hue == null ? 330 : hue, 55, 70); ctx.fill(); ink(ctx, 0.9);
      ctx.beginPath(); ctx.ellipse(x, y - s * 0.08, s * 0.28, s * 0.2, 0, 0, 6.3); ctx.fillStyle = "#5b4630"; ctx.fill(); ink(ctx, 0.9);
      for (var i = 0; i < 7; i++) { var a = r() * 6.3, d = 0.45 + r() * 0.35; ctx.fillStyle = ["#f4e3b0", "#8fc1b0", "#d9544c"][i % 3]; ctx.fillRect(x + Math.cos(a) * s * d, y - s * 0.08 + Math.sin(a) * s * d * 0.7, 2, 1); }
    },
    roll: function (ctx, x, y, s, r, hj) { ctx.beginPath(); ctx.arc(x, y, s * 0.88, 0, 6.3); ctx.fillStyle = rg(ctx, x - s * 0.3, y - s * 0.35, 1, s * 1.1, hs(36 + hj, 62, 62), hs(26 + hj, 58, 34)); ctx.fill(); ink(ctx, 1.1); ctx.strokeStyle = "rgba(255,235,190,.7)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(x - s * 0.5, y - s * 0.25); ctx.quadraticCurveTo(x, y + s * 0.1, x + s * 0.5, y - s * 0.25); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - s * 0.1, y - s * 0.6); ctx.quadraticCurveTo(x + s * 0.1, y - s * 0.1, x, y + s * 0.4); ctx.stroke(); },
    pretz: function (ctx, x, y, s) {
      function path() { ctx.beginPath(); ctx.moveTo(x - s * 0.55, y + s * 0.85); ctx.bezierCurveTo(x - s * 1.4, y - s * 0.2, x - s * 0.6, y - s * 1.1, x, y - s * 0.3); ctx.bezierCurveTo(x + s * 0.6, y - s * 1.1, x + s * 1.4, y - s * 0.2, x + s * 0.55, y + s * 0.85); ctx.bezierCurveTo(x + s * 0.3, y + s * 0.4, x - s * 0.3, y + s * 0.4, x - s * 0.55, y + s * 0.85); }
      path(); ctx.strokeStyle = INK; ctx.lineWidth = s * 0.42; ctx.lineJoin = "round"; ctx.stroke(); path(); ctx.strokeStyle = hs(28, 58, 40); ctx.lineWidth = s * 0.3; ctx.stroke(); path(); ctx.strokeStyle = "rgba(255,225,170,.55)"; ctx.lineWidth = s * 0.08; ctx.stroke();
      ctx.fillStyle = "#fff"; for (var i = 0; i < 6; i++) ctx.fillRect(x - s * 0.8 + i * s * 0.3, y - s * 0.25 - (i % 2) * s * 0.25, 1.4, 1);
    },
    cup: function (ctx, x, y, s, r, hj, hue) { // 컵케이크
      ctx.beginPath(); ctx.moveTo(x - s * 0.7, y - s * 0.1); ctx.lineTo(x - s * 0.5, y + s * 0.8); ctx.lineTo(x + s * 0.5, y + s * 0.8); ctx.lineTo(x + s * 0.7, y - s * 0.1); ctx.closePath(); ctx.fillStyle = hs(hue == null ? 200 : hue + 140, 40, 60); ctx.fill(); ink(ctx, 1.1);
      var c = hs(hue == null ? 335 : hue, 55, 72); ctx.beginPath(); ctx.moveTo(x - s * 0.8, y - s * 0.1); ctx.bezierCurveTo(x - s * 1.0, y - s * 0.7, x - s * 0.4, y - s * 0.65, x - s * 0.5, y - s * 0.9); ctx.bezierCurveTo(x - s * 0.3, y - s * 1.3, x + s * 0.3, y - s * 1.3, x + s * 0.5, y - s * 0.9); ctx.bezierCurveTo(x + s * 0.4, y - s * 0.65, x + s * 1.0, y - s * 0.7, x + s * 0.8, y - s * 0.1); ctx.quadraticCurveTo(x, y + s * 0.15, x - s * 0.8, y - s * 0.1); ctx.fillStyle = c; ctx.fill(); ink(ctx, 1.1);
      ctx.beginPath(); ctx.arc(x, y - s * 1.3, s * 0.17, 0, 6.3); ctx.fillStyle = "#b8342f"; ctx.fill(); ink(ctx, 0.9);
    }
  };
  var SETS = [["loaf", "roll", "bagu", "cro"], ["cro", "cro", "donut", "roll"], ["donut", "cup", "cro", "pretz"], ["roll", "loaf", "roll", "pretz"]];
  function item(ctx, k, x, y, s, r, hj, hue, ang) { BR[k](ctx, x, y, s, r, hj, k === "bagu" ? ang : hue); }
  // ---------- 배경 ----------
  A.tpl.bread = {
    bg: function (ctx, rc, p) {
      var W = rc.w, H = rc.h, r = A.rnd(p.seed || 5), HOR = 200, bh = p.brick == null ? 14 : p.brick;
      ctx.save(); ctx.translate(rc.x, rc.y);
      var stucco = p.stucco;
      ctx.fillStyle = hs(bh, stucco ? 18 : 36, stucco ? 70 : 42); ctx.fillRect(0, 0, W, HOR);
      if (!stucco) {
        for (var by = 0, row = 0; by < HOR; by += 10, row++) for (var bx = -(row % 2) * 14; bx < W; bx += 28) {
          ctx.fillStyle = hs(bh + r() * 14 - 6, 34 + r() * 12, 36 + r() * 12, 0.9); ctx.fillRect(bx + 1, by + 1, 26, 8);
          ctx.fillStyle = "rgba(255,230,190," + (r() * 0.12) + ")"; ctx.fillRect(bx + 1, by + 1, 26, 2);
          ctx.fillStyle = "rgba(20,10,5," + (r() * 0.18) + ")"; ctx.fillRect(bx + 1, by + 6, 26, 3);
        }
        ctx.strokeStyle = "rgba(30,20,12,.35)"; ctx.lineWidth = 0.8; for (var yy = 0; yy < HOR; yy += 10) { ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); }
      } else {
        A.grain(ctx, 0, 0, W, HOR, (p.seed || 1) + 5, 700, 0.1);
        ctx.strokeStyle = "rgba(60,40,20,.25)"; ctx.lineWidth = 1; for (var i = 0; i < 12; i++) { var sx = r() * W, sy = 40 + r() * 140; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + 8, sy + 10, sx + 4 + r() * 10, sy + 24); ctx.stroke(); }
        ctx.fillStyle = hs(bh + 15, 28, 40); ctx.fillRect(0, 150, W, 50); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.strokeRect(-2, 150, W + 4, 50);
        for (var q = 0; q < W; q += 22) { ctx.strokeStyle = "rgba(20,10,5,.4)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(q, 150); ctx.lineTo(q, 200); ctx.stroke(); }
      }
      // 쇼윈도 (아치, 따뜻한 불빛)
      function win(x, y, w, h, arch, seedv) {
        var rr = A.rnd(seedv), fr = 6;
        ctx.save(); ctx.beginPath(); ctx.moveTo(x - fr, y + h + fr); ctx.lineTo(x - fr, y + (arch ? w / 2 : 0)); if (arch) ctx.arc(x + w / 2, y + w / 2, w / 2 + fr, Math.PI, 0); else { ctx.lineTo(x - fr, y - fr); ctx.lineTo(x + w + fr, y - fr); } ctx.lineTo(x + w + fr, y + h + fr); ctx.closePath(); ctx.fillStyle = hs(24, 40, 22); ctx.fill(); ink(ctx, 2);
        ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + (arch ? w / 2 : 0)); if (arch) ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); else { ctx.lineTo(x, y); ctx.lineTo(x + w, y); } ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.clip();
        ctx.fillStyle = rg(ctx, x + w / 2, y + h * 0.6, 4, w * 0.95, "#ffe5a0", hs(p.glow == null ? 28 : p.glow, 80, 48)); ctx.fillRect(x, y, w, h);
        // 안쪽 선반과 빵 실루엣
        for (var sh = 0; sh < 3; sh++) { var shy = y + h * (0.38 + sh * 0.25); ctx.fillStyle = hs(24, 45, 24); ctx.fillRect(x, shy, w, 3);
          for (var bx2 = x + 4; bx2 < x + w - 6; bx2 += 11 + rr() * 10) { var bw2 = 8 + rr() * 8; ctx.beginPath(); ctx.ellipse(bx2 + bw2 / 2, shy - 3, bw2 / 2, 3 + rr() * 3, 0, Math.PI, 0); ctx.fillStyle = hs(28 + rr() * 12, 55, 30 + rr() * 8); ctx.fill(); } }
        ctx.fillStyle = "rgba(255,255,255,.14)"; ctx.beginPath(); ctx.moveTo(x + w * 0.1, y + h); ctx.lineTo(x + w * 0.55, y); ctx.lineTo(x + w * 0.7, y); ctx.lineTo(x + w * 0.25, y + h); ctx.fill();
        ctx.restore();
        ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x + w / 2, y + (arch ? 0 : 0)); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h * 0.55); ctx.lineTo(x + w, y + h * 0.55); ctx.stroke();
        wood(ctx, x - fr - 3, y + h + fr - 2, w + 2 * fr + 6, 8, 24, 40, 36, seedv + 1, 1, false);
      }
      win(22, 70, 104, 100, true, 31);
      // 문 (오른쪽)
      var dx = 246, dw = 58; ctx.fillStyle = hs(24, 40, 22); ctx.fillRect(dx - 6, 66, dw + 12, 134); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(dx - 6, 66, dw + 12, 134);
      ctx.fillStyle = rg(ctx, dx + dw / 2, 140, 3, 70, "#ffd88a", hs(p.glow == null ? 28 : p.glow, 70, 40)); ctx.fillRect(dx, 74, dw, 82); ink(ctx, 0); ctx.strokeRect(dx, 74, dw, 82);
      wood(ctx, dx, 156, dw, 44, 24, 40, 32, 77, 2, false); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(dx + dw / 2, 74); ctx.lineTo(dx + dw / 2, 156); ctx.stroke();
      ctx.fillStyle = "#c9a24a"; ctx.beginPath(); ctx.arc(dx + dw - 8, 180, 2.4, 0, 6.3); ctx.fill(); ink(ctx, 1);
      // 간판 띠 (글자 없음)
      A.grain(ctx, 0, 0, W, HOR, (p.seed || 1) + 2, 260, 0.06);
      // 바닥: 체크 타일 (원근)
      ctx.fillStyle = hs(40, 18, 50); ctx.fillRect(0, HOR, W, H - HOR);
      var rows = 8, ys = []; for (var rr2 = 0; rr2 <= rows; rr2++) ys.push(HOR + Math.pow(rr2 / rows, 1.55) * (H - HOR));
      for (var ri = 0; ri < rows; ri++) {
        var ya = ys[ri], yb = ys[ri + 1], ka = (ya - 110) / 90, kb = (yb - 110) / 90, tw = 26;
        for (var ci = -12; ci < 14; ci++) {
          ctx.beginPath(); ctx.moveTo(160 + ci * tw * ka, ya); ctx.lineTo(160 + (ci + 1) * tw * ka, ya); ctx.lineTo(160 + (ci + 1) * tw * kb, yb); ctx.lineTo(160 + ci * tw * kb, yb); ctx.closePath();
          ctx.fillStyle = (ci + ri) % 2 ? hs(p.tile == null ? 30 : p.tile, 26, 60) : hs(p.tile == null ? 30 : p.tile, 20, 40); ctx.fill();
          ctx.strokeStyle = "rgba(20,12,6,.45)"; ctx.lineWidth = 0.9; ctx.stroke();
        }
      }
      A.grain(ctx, 0, HOR, W, H - HOR, (p.seed || 1) + 8, 360, 0.09);
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, HOR); ctx.lineTo(W, HOR); ctx.stroke();
      // 창에서 새는 따뜻한 빛이 바닥에
      ctx.fillStyle = "rgba(255,200,110,.13)"; ctx.beginPath(); ctx.moveTo(10, HOR); ctx.lineTo(140, HOR); ctx.lineTo(190, H); ctx.lineTo(-30, H); ctx.fill();
      // 차양
      var sh2 = ctx.createLinearGradient(0, 50, 0, 120); sh2.addColorStop(0, "rgba(20,10,5,.5)"); sh2.addColorStop(1, "rgba(20,10,5,0)"); ctx.fillStyle = sh2; ctx.fillRect(0, 50, W, 70);
      var n = p.stripes || 8, sw = (W + 16) / n, c1 = p.c1 == null ? 150 : p.c1, edge = 50;
      for (var i2 = 0; i2 < n; i2++) {
        var xa = -8 + i2 * sw, xb = xa + sw, col = i2 % 2 ? hs(44, 30, 84) : hs(c1, 42, 36), col2 = i2 % 2 ? hs(40, 26, 62) : hs(c1, 40, 24);
        ctx.beginPath(); ctx.moveTo(xa - 3, -2); ctx.lineTo(xb + 3, -2); ctx.lineTo(xb, edge); ctx.lineTo((xa + xb) / 2 + sw * 0.25, edge + 14); ctx.lineTo((xa + xb) / 2 - sw * 0.25, edge + 14); ctx.lineTo(xa, edge); ctx.closePath();
        ctx.fillStyle = A.grad(ctx, 0, 0, 0, edge + 14, [[0, col2], [0.6, col], [1, col2]]); ctx.fill(); ink(ctx, 1.5);
      }
      ctx.fillStyle = "rgba(255,240,200,.12)"; ctx.fillRect(0, 0, W, 6);
      var lg = ctx.createRadialGradient(W * 0.5, H * 0.5, 40, W * 0.5, H * 0.5, W * 0.8); lg.addColorStop(0, "rgba(255,225,160,.1)"); lg.addColorStop(1, "rgba(30,15,5,.3)"); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
  };
  // ---------- 물체 ----------
  var T = A.types;
  T.bread_counter = function (ctx, o) { // 유리 진열장 카운터 (원점: 앞 바닥 중앙)
    var r = o.r, W = 2.4 * r, H1 = 0.4 * r, H2 = 0.56 * r, x = -W / 2, rn = A.rnd(o.k);
    shadow(ctx, W * 0.57, r * 0.1, 0.32);
    // 유리 속 (뒤)
    ctx.fillStyle = "#f0d9a2"; ctx.fillRect(x + 4, -H1 - H2, W - 8, H2); ctx.fillStyle = A.grad(ctx, 0, -H1 - H2, 0, -H1, [[0, "rgba(255,220,140,.95)"], [1, "rgba(230,170,90,.95)"]]); ctx.fillRect(x + 4, -H1 - H2, W - 8, H2);
    var rows = [-H1 - H2 * 0.45, -H1 - 2];
    for (var ri = 0; ri < 2; ri++) {
      var yy = rows[ri]; ctx.fillStyle = hs(28, 40, 36); ctx.fillRect(x + 4, yy + 1, W - 8, 3);
      for (var bx = x + 14; bx < x + W - 14; bx += r * 0.3 + rn() * 4) { var k = SETS[(o.k + ri) % 4][Math.floor(rn() * 4)]; item(ctx, k, bx, yy - r * 0.07, r * 0.1 + rn() * 2, rn, (rn() * 12) | 0, [330, 40, 200][Math.floor(rn() * 3)], rn() * 0.4 - 0.2); }
    }
    // 유리 반사 + 프레임
    ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.beginPath(); ctx.moveTo(x + W * 0.1, -H1); ctx.lineTo(x + W * 0.3, -H1 - H2); ctx.lineTo(x + W * 0.4, -H1 - H2); ctx.lineTo(x + W * 0.2, -H1); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.beginPath(); ctx.moveTo(x + W * 0.55, -H1); ctx.lineTo(x + W * 0.7, -H1 - H2); ctx.lineTo(x + W * 0.75, -H1 - H2); ctx.lineTo(x + W * 0.6, -H1); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.strokeRect(x + 4, -H1 - H2, W - 8, H2);
    for (var i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + 4 + (W - 8) * i / 4, -H1 - H2); ctx.lineTo(x + 4 + (W - 8) * i / 4, -H1); ctx.lineWidth = 1.2; ctx.stroke(); }
    wood(ctx, x, -H1, W, H1, 24, 36, 38, o.k, 1, false); // 아래 나무장
    for (var j = 0; j < 4; j++) { var px = x + 8 + j * (W - 16) / 4; wood(ctx, px, -H1 + 5, (W - 16) / 4 - 4, H1 - 9, 24, 34, 44, o.k + j, 1, false); ctx.fillStyle = "#c9a24a"; ctx.beginPath(); ctx.arc(px + (W - 16) / 8 - 2, -H1 + H1 * 0.4, 1.8, 0, 6.3); ctx.fill(); ink(ctx, 0.8); }
    wood(ctx, x - 4, -H1 - H2 - 7, W + 8, 8, 28, 40, 54, o.k + 9, 1, false); // 상판
    ctx.fillStyle = "#c9a24a"; ctx.fillRect(x + W * 0.5 - 14, -H1 - H2 - 3, 28, 2); // 가격표 띠
  };
  A.info.bread_counter = { noflip: false };
  T.bread_basket = function (ctx, o) { // 바게트 바구니 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, rn = A.rnd(o.k), w = 0.62 * r, h = 0.9 * r; shadow(ctx, w * 1.3, r * 0.14, 0.3);
    ctx.save(); ctx.beginPath(); ctx.rect(-w * 1.3, -h - r * 1.6, w * 2.6, r * 1.6 + 2); ctx.clip();
    if (v === 0) for (var i = 0; i < 5; i++) BR.bagu(ctx, -w * 0.6 + i * w * 0.3, -h - r * 0.25 - (i % 2) * r * 0.08, r * 0.6, rn, (rn() * 8) | 0, -1.4 + (i - 2) * 0.13);
    else if (v === 1) for (var j = 0; j < 8; j++) BR.roll(ctx, -w * 0.62 + (j % 4) * w * 0.42, -h - (j < 4 ? 0.02 : 0.28) * r, r * 0.21, rn, (rn() * 10) | 0);
    else for (var m = 0; m < 3; m++) BR.loaf(ctx, -w * 0.55 + m * w * 0.55, -h - r * (0.02 + (m % 2) * 0.22), r * 0.3, rn, (rn() * 8) | 0);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-w, -h); ctx.lineTo(-w * 0.8, 0); ctx.lineTo(w * 0.8, 0); ctx.lineTo(w, -h); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, -w, 0, w, 0, [[0, hs(32, 48, 36)], [0.4, hs(34, 52, 56)], [1, hs(30, 46, 30)]]); ctx.fill(); ink(ctx, 1.7);
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(43,25,10,.45)"; ctx.lineWidth = 0.9; for (var a = 1; a < 7; a++) { ctx.beginPath(); ctx.moveTo(-w, -h * a / 7); ctx.bezierCurveTo(-w * 0.3, -h * a / 7 + 3, w * 0.3, -h * a / 7 - 3, w, -h * a / 7); ctx.stroke(); }
    for (var b = -5; b <= 5; b++) { ctx.beginPath(); ctx.moveTo(b * w / 5.5, -h); ctx.lineTo(b * w / 7, 0); ctx.stroke(); } ctx.restore();
    // 헝겊 띠 (h)
    ctx.fillStyle = hs(o.h, 45, 52); ctx.fillRect(-w * 0.93, -h * 0.62, w * 1.86 * 0.97, h * 0.2); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.strokeRect(-w * 0.93, -h * 0.62, w * 1.8, h * 0.2);
    ctx.fillStyle = "rgba(255,255,255,.35)"; for (var c = 0; c < 8; c++) ctx.fillRect(-w * 0.9 + c * w * 0.23, -h * 0.62, w * 0.1, h * 0.2);
    ctx.beginPath(); ctx.ellipse(0, -h, w, r * 0.07, 0, Math.PI, 0); ink(ctx, 1.6);
  };
  T.bread_crate = function (ctx, o) { // 롤빵 상자 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, rn = A.rnd(o.k), W = 1.6 * r, H = 0.5 * r, hue = o.h; shadow(ctx, W * 0.58, r * 0.09, 0.3);
    ctx.save(); ctx.beginPath(); ctx.rect(-W / 2, -H - r * 0.7, W, r * 0.7 + 4); ctx.clip();
    for (var rowi = 0; rowi < 2; rowi++) for (var i = 0; i < 4; i++) { var k = [["roll", "loaf", "roll", "roll"], ["cro", "roll", "cro", "cro"], ["donut", "roll", "donut", "cup"]][v % 3][i]; item(ctx, k, -W * 0.36 + i * W * 0.24 + rowi * 7, -H - r * (0.08 + rowi * 0.2), r * 0.17, rn, (rn() * 10) | 0, 330 + rowi * 40); }
    ctx.restore();
    wood(ctx, -W / 2, -H, W, H, hue, 32, 48, o.k, 2, false); nail(ctx, -W / 2 + 4, -H + 5); nail(ctx, W / 2 - 4, -H + 5); nail(ctx, -W / 2 + 4, -5); nail(ctx, W / 2 - 4, -5);
    ctx.fillStyle = "#efe3c4"; A.rrect(ctx, -W * 0.14, -H * 0.8, W * 0.28, H * 0.55, 2); ctx.fill(); ink(ctx, 0.9);
    function nail(c, x, y) { c.fillStyle = "#3a2e22"; c.beginPath(); c.arc(x, y, 0.9, 0, 6.3); c.fill(); }
  };
  T.bread_cake = function (ctx, o) { // 케이크 돔 (원점: 받침 바닥)
    var r = o.r, v = o.v || 0, hue = o.h, rn = A.rnd(o.k);
    shadow(ctx, r * 0.7, r * 0.1, 0.3);
    ctx.fillStyle = hs(40, 20, 80); ctx.beginPath(); ctx.ellipse(0, -r * 0.08, r * 0.62, r * 0.1, 0, 0, 6.3); ctx.fill(); ink(ctx, 1.3);
    ctx.fillStyle = hs(40, 18, 70); ctx.fillRect(-r * 0.1, -r * 0.3, r * 0.2, r * 0.2); ink(ctx, 1);
    var by = -r * 0.32;
    if (v === 0) { // 층 케이크
      [[0.5, 0.2, 38], [0.42, 0.2, 20]].forEach(function (L, i) { var w = r * L[0], y = by - i * r * 0.22; ctx.fillStyle = hs(hue, 45, 76 - i * 4); ctx.fillRect(-w, y - r * 0.22, w * 2, r * 0.22); ink(ctx, 0); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.strokeRect(-w, y - r * 0.22, w * 2, r * 0.22); ctx.fillStyle = "#f5ead0"; ctx.fillRect(-w, y - r * 0.12, w * 2, r * 0.03); });
      ctx.beginPath(); ctx.ellipse(0, by - r * 0.44, r * 0.42, r * 0.08, 0, 0, 6.3); ctx.fillStyle = hs(hue, 50, 82); ctx.fill(); ink(ctx, 1.2);
      ctx.beginPath(); ctx.arc(0, by - r * 0.52, r * 0.07, 0, 6.3); ctx.fillStyle = "#c0332f"; ctx.fill(); ink(ctx, 1); }
    else if (v === 1) { // 파이
      ctx.beginPath(); ctx.ellipse(0, by - r * 0.1, r * 0.55, r * 0.22, 0, 0, 6.3); ctx.fillStyle = hs(hue, 50, 52); ctx.fill(); ink(ctx, 1.4);
      ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(255,230,170,.8)"; ctx.lineWidth = 2; for (var i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * r * 0.14 - r * 0.2, by - r * 0.35); ctx.lineTo(i * r * 0.14 + r * 0.2, by + r * 0.15); ctx.stroke(); ctx.beginPath(); ctx.moveTo(i * r * 0.14 + r * 0.2, by - r * 0.35); ctx.lineTo(i * r * 0.14 - r * 0.2, by + r * 0.15); ctx.stroke(); } ctx.restore();
      ctx.fillStyle = hs(34, 55, 48); ctx.fillRect(-r * 0.55, by - r * 0.08, r * 1.1, r * 0.1); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.strokeRect(-r * 0.55, by - r * 0.08, r * 1.1, r * 0.1); }
    else if (v === 2) { for (var a = 0; a < 3; a++) BR.cup(ctx, -r * 0.3 + a * r * 0.3, by - r * 0.1, r * 0.17, rn, 0, (hue + a * 40) % 360); BR.cup(ctx, 0, by - r * 0.52, r * 0.16, rn, 0, hue); }
    else { for (var d = 0; d < 3; d++) BR.donut(ctx, 0, by - r * 0.08 - d * r * 0.14, r * 0.3, rn, 0, (hue + d * 30) % 360); }
    // 유리 돔
    ctx.beginPath(); ctx.moveTo(-r * 0.58, -r * 0.14); ctx.bezierCurveTo(-r * 0.62, -r * 1.1, r * 0.62, -r * 1.1, r * 0.58, -r * 0.14); ctx.closePath(); ctx.fillStyle = "rgba(220,240,245,.25)"; ctx.fill(); ink(ctx, 1.4);
    ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-r * 0.42, -r * 0.4); ctx.quadraticCurveTo(-r * 0.46, -r * 0.7, -r * 0.2, -r * 0.82); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -r * 0.99, r * 0.06, 0, 6.3); ctx.fillStyle = hs(40, 60, 50); ctx.fill(); ink(ctx, 1);
  };
  T.bread_tray = function (ctx, o) { // 쟁반 위 빵들 (카운터 위)
    var r = o.r, v = o.v || 0, rn = A.rnd(o.k), hue = o.h; shadow(ctx, r * 0.8, r * 0.1, 0.28);
    var ks = [["cro", 0], ["donut", 1], ["roll", 2], ["pretz", 3]][v % 4][0];
    for (var i = 0; i < 4; i++) { var x = -r * 0.5 + i * r * 0.33, y = -r * 0.12 - (i % 2) * r * 0.08; item(ctx, ks, x, y - r * 0.12, r * 0.19, rn, (rn() * 10) | 0, (330 + i * 30) % 360); }
    ctx.beginPath(); ctx.moveTo(-r * 0.78, -r * 0.1); ctx.lineTo(-r * 0.7, 0); ctx.lineTo(r * 0.7, 0); ctx.lineTo(r * 0.78, -r * 0.1); ctx.closePath(); ctx.fillStyle = A.grad(ctx, 0, -r * 0.1, 0, 0, [[0, hs(hue, 40, 62)], [1, hs(hue, 42, 40)]]); ctx.fill(); ink(ctx, 1.5);
    ctx.beginPath(); ctx.ellipse(0, -r * 0.1, r * 0.78, r * 0.06, 0, 0, 6.3); ctx.fillStyle = hs(hue, 30, 78); ctx.fill(); ink(ctx, 1.1);
  };
  T.bread_lamp = function (ctx, o) { // 매달린 램프 (원점: 램프 아래)
    var r = o.r, v = o.v || 0, hue = o.h, hang = o.hang || 40;
    var g = ctx.createRadialGradient(0, -r * 0.3, 2, 0, -r * 0.3, r * 2.2); g.addColorStop(0, "rgba(255,225,140,.55)"); g.addColorStop(1, "rgba(255,200,90,0)"); ctx.fillStyle = g; ctx.fillRect(-r * 2.2, -r * 2.5, r * 4.4, r * 4.4);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -r * 0.9); ctx.lineTo(0, -r * 0.9 - hang); ctx.stroke();
    if (v === 0) { ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.2); ctx.bezierCurveTo(-r * 0.7, -r * 0.9, -r * 0.2, -r * 0.95, 0, -r * 0.95); ctx.bezierCurveTo(r * 0.2, -r * 0.95, r * 0.7, -r * 0.9, r * 0.7, -r * 0.2); ctx.closePath(); ctx.fillStyle = A.grad(ctx, -r * 0.7, 0, r * 0.7, 0, [[0, hs(hue, 45, 32)], [0.4, hs(hue, 50, 56)], [1, hs(hue, 45, 28)]]); ctx.fill(); ink(ctx, 1.6); ctx.beginPath(); ctx.ellipse(0, -r * 0.2, r * 0.7, r * 0.08, 0, 0, 6.3); ctx.fillStyle = "#ffe9a8"; ctx.fill(); ink(ctx, 1.2); }
    else if (v === 1) { ctx.beginPath(); ctx.arc(0, -r * 0.45, r * 0.5, 0, 6.3); ctx.fillStyle = rg(ctx, -r * 0.15, -r * 0.6, 2, r * 0.6, "#fff4cc", hs(hue, 60, 74)); ctx.fill(); ink(ctx, 1.5); ctx.fillStyle = hs(40, 30, 30); ctx.fillRect(-r * 0.18, -r * 1.0, r * 0.36, r * 0.12); ink(ctx, 1.1); }
    else { ctx.beginPath(); ctx.moveTo(-r * 0.35, -r * 0.1); ctx.lineTo(-r * 0.45, -r * 0.8); ctx.lineTo(r * 0.45, -r * 0.8); ctx.lineTo(r * 0.35, -r * 0.1); ctx.closePath(); ctx.fillStyle = "#ffe6a0"; ctx.fill(); ink(ctx, 1.5); ctx.fillStyle = hs(hue, 40, 30); ctx.fillRect(-r * 0.5, -r * 0.92, r, r * 0.14); ink(ctx, 1.2); ctx.fillRect(-r * 0.4, -r * 0.12, r * 0.8, r * 0.1); ink(ctx, 1.2); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -r * 0.8); ctx.lineTo(0, -r * 0.1); ctx.stroke(); }
  };
  T.bread_sign = function (ctx, o) { // 매달린 둥근 간판 (그림만)
    var r = o.r, v = o.v || 0, hue = o.h, hang = o.hang || 30, rn = A.rnd(o.k);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 1.1); ctx.lineTo(-r * 0.15, -r * 2.1 - hang + 30); ctx.moveTo(r * 0.5, -r * 1.1); ctx.lineTo(r * 0.15, -r * 2.1 - hang + 30); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -r * 0.6, r * 0.6, 0, 6.3); ctx.fillStyle = hs(hue, 42, 46); ctx.fill(); ink(ctx, 1.8); ctx.beginPath(); ctx.arc(0, -r * 0.6, r * 0.5, 0, 6.3); ctx.strokeStyle = "#f0e2bc"; ctx.lineWidth = 1.2; ctx.stroke();
    if (v === 0) BR.pretz(ctx, 0, -r * 0.6, r * 0.32); else if (v === 1) BR.cro(ctx, 0, -r * 0.6, r * 0.34, rn, 0); else BR.loaf(ctx, 0, -r * 0.5, r * 0.3, rn, 0);
  };
  T.bread_board = function (ctx, o) { // 칠판 메뉴 (A자 입간판, 원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, w = 0.95 * r, h = 1.35 * r; shadow(ctx, w * 0.7, r * 0.09, 0.3);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-w * 0.45, -h * 0.9); ctx.lineTo(-w * 0.62, 0); ctx.moveTo(w * 0.45, -h * 0.9); ctx.lineTo(w * 0.62, 0); ctx.stroke(); ctx.strokeStyle = hs(24, 40, 40); ctx.lineWidth = 1.2; ctx.stroke();
    wood(ctx, -w / 2, -h - 4, w, h * 0.92, hue, 36, 36, o.k, 1, false);
    ctx.fillStyle = A.grad(ctx, 0, -h, 0, -h * 0.15, [[0, "#2c3a34"], [1, "#222d29"]]); ctx.fillRect(-w / 2 + 4, -h, w - 8, h * 0.84);
    ctx.fillStyle = "rgba(255,255,255,.06)"; for (var i = 0; i < 4; i++) ctx.fillRect(-w / 2 + 5, -h + 4 + i * h * 0.2, w - 10, 6);
    ctx.fillStyle = "#efe6cf"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "bold " + Math.max(8, r * 0.2) + "px " + TF; ctx.fillText(["MENU", "TODAY", "FRESH"][v % 3], 0, -h * 0.88);
    ctx.strokeStyle = hs(hue, 55, 70); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-w * 0.38, -h * 0.78); ctx.lineTo(w * 0.38, -h * 0.78); ctx.stroke();
    ctx.font = "bold " + Math.max(7, r * 0.16) + "px " + TF; ctx.fillStyle = "#efe6cf"; ctx.textAlign = "left"; var L = [["BREAD", "2"], ["CAKE", "4"], ["TEA", "1"]]; if (v === 1) L = [["ROLL", "1"], ["PIE", "3"], ["MILK", "1"]]; if (v === 2) L = [["TOAST", "2"], ["BUN", "1"], ["COFFEE", "2"]];
    for (var k = 0; k < 3; k++) { var y = -h * (0.64 - k * 0.14); ctx.textAlign = "left"; ctx.fillText(L[k][0], -w * 0.38, y); ctx.textAlign = "right"; ctx.fillText(L[k][1], w * 0.38, y); }
    var rn = A.rnd(o.k); ctx.save(); ctx.globalAlpha = 0.9; if (v === 0) BR.cro(ctx, 0, -h * 0.17, r * 0.2, rn, 0); else if (v === 1) BR.loaf(ctx, 0, -h * 0.18, r * 0.18, rn, 0); else BR.pretz(ctx, 0, -h * 0.17, r * 0.15); ctx.restore();
  };
  A.info.bread_board = { noflip: true };
  T.bread_pot = function (ctx, o) { // 화분
    var r = o.r, v = o.v || 0, rn = A.rnd(o.k); shadow(ctx, r * 0.6, r * 0.09, 0.3);
    ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.7); ctx.lineTo(-r * 0.28, 0); ctx.lineTo(r * 0.28, 0); ctx.lineTo(r * 0.4, -r * 0.7); ctx.closePath(); ctx.fillStyle = A.grad(ctx, -r * 0.4, 0, r * 0.4, 0, [[0, hs(18, 50, 36)], [0.4, hs(20, 55, 52)], [1, hs(16, 50, 30)]]); ctx.fill(); ink(ctx, 1.5);
    A.rrect(ctx, -r * 0.45, -r * 0.82, r * 0.9, r * 0.16, 2); ctx.fillStyle = hs(18, 45, 42); ctx.fill(); ink(ctx, 1.4);
    for (var i = 0; i < 8; i++) { var a = -1.57 + (rn() - 0.5) * 2.4, len = r * (0.6 + rn() * 0.5); ctx.save(); ctx.translate((rn() - 0.5) * r * 0.3, -r * 0.8); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.5, -len * 0.3, len, 0); ctx.quadraticCurveTo(len * 0.5, len * 0.3, 0, 0); ctx.fillStyle = hs(100 + rn() * 30, 40, 36 + rn() * 12); ctx.fill(); ink(ctx, 1); ctx.restore(); }
    if (v === 1) for (var j = 0; j < 4; j++) { ctx.beginPath(); ctx.arc((j - 1.5) * r * 0.25, -r * (1.1 + (j % 2) * 0.25), r * 0.1, 0, 6.3); ctx.fillStyle = hs(o.h, 60, 62); ctx.fill(); ink(ctx, 1); }
  };
})();
