/* 템플릿 wok: 길거리 웍 요리 포장마차 */
(function () {
  var A = ART, INK = A.INK, hs = A.hs;
  function R(s) { return A.rnd(s); }
  function wood(ctx, x, y, w, h, hue, l, seed, vert, lw) {
    var r = R(seed);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h);
    ctx.fillStyle = A.grad(ctx, x, y, vert ? x + w : x, vert ? y : y + h, [[0, hs(hue, 38, l + 7)], [1, hs(hue, 40, l - 6)]]); ctx.fill(); ctx.clip();
    ctx.strokeStyle = hs(hue, 40, l - 18, 0.45); ctx.lineWidth = 0.7;
    var n = Math.max(2, Math.round((vert ? w : h) / 5));
    for (var i = 0; i < n; i++) {
      var t = r(); ctx.beginPath();
      if (!vert) { var yy = y + t * h; ctx.moveTo(x, yy); ctx.bezierCurveTo(x + w * 0.3, yy + (r() - 0.5) * 3, x + w * 0.7, yy + (r() - 0.5) * 3, x + w, yy + (r() - 0.5) * 2); }
      else { var xx = x + t * w; ctx.moveTo(xx, y); ctx.bezierCurveTo(xx + (r() - 0.5) * 3, y + h * 0.3, xx + (r() - 0.5) * 3, y + h * 0.7, xx + (r() - 0.5) * 2, y + h); }
      ctx.stroke();
    }
    if (r() < 0.6 && w > 12 && h > 8) { ctx.strokeStyle = hs(hue, 40, l - 22, 0.5); A.ellipse(ctx, x + r() * w, y + r() * h, 2.2, 1.3, 0); ctx.stroke(); }
    ctx.restore();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.lineWidth = lw || 1.2; ctx.strokeStyle = INK; ctx.stroke();
  }
  function nail(ctx, x, y) { ctx.beginPath(); ctx.arc(x, y, 0.9, 0, 6.3); ctx.fillStyle = "#3a3026"; ctx.fill(); }
  function text(ctx, s, x, y, size, fill) {
    ctx.save(); ctx.font = "bold " + size + "px 'Arial Black', Impact, 'DejaVu Sans', sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.lineWidth = Math.max(1, size * 0.14); ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.strokeText(s, x, y); ctx.fillStyle = fill || "#f4ead0"; ctx.fillText(s, x, y); ctx.restore();
  }
  function shadow(ctx, x, y, rx, ry, a) { ctx.save(); ctx.globalAlpha = a || 0.3; ctx.fillStyle = "#1a120a"; A.ellipse(ctx, x, y, rx, ry); ctx.fill(); ctx.restore(); }

  function bricks(ctx, x0, y0, x1, y1, bw, bh, hue, sat, lt, seed) {
    var r = R(seed); ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
    ctx.fillStyle = hs(hue, sat, lt - 12); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    var row = 0;
    for (var y = y0; y < y1; y += bh, row++) {
      var off = row % 2 ? bw / 2 : 0;
      for (var x = x0 - off; x < x1; x += bw) {
        ctx.fillStyle = hs(hue + (r() - 0.5) * 14, sat + (r() - 0.5) * 8, lt + (r() - 0.5) * 11); ctx.fillRect(x + 1, y + 1, bw - 2, bh - 2);
        ctx.fillStyle = "rgba(255,255,255,.13)"; ctx.fillRect(x + 1, y + 1, bw - 2, 2);
        ctx.fillStyle = "rgba(0,0,0,.14)"; ctx.fillRect(x + 1, y + bh - 3, bw - 2, 2);
        if (r() < 0.12) { ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.fillRect(x + 3 + r() * (bw - 10), y + 3, 4 + r() * 5, 2); }
      }
    }
    ctx.restore();
  }
  function tiles(ctx, x0, y0, x1, y1, s, hue, seed) {
    var r = R(seed); ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
    for (var y = y0; y < y1; y += s) for (var x = x0; x < x1; x += s) {
      var l = 56 + (r() - 0.5) * 8; ctx.fillStyle = hs(hue, 28, l); ctx.fillRect(x + 1, y + 1, s - 2, s - 2);
      ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.fillRect(x + 2, y + 2, s - 5, 2); ctx.fillRect(x + 2, y + 2, 2, s - 5);
      ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.fillRect(x + 2, y + s - 4, s - 4, 2);
    }
    ctx.strokeStyle = hs(hue, 20, 28, 0.6); ctx.lineWidth = 1; ctx.beginPath();
    for (var yy = y0; yy <= y1; yy += s) { ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); } for (var xx = x0; xx <= x1; xx += s) { ctx.moveTo(xx, y0); ctx.lineTo(xx, y1); } ctx.stroke();
    ctx.restore();
  }
  function ground(ctx, hue, seed) {
    var r = R(seed), y0 = 248;
    ctx.fillStyle = A.grad(ctx, 0, y0, 0, 320, [[0, hs(hue, 14, 40)], [1, hs(hue, 16, 58)]]); ctx.fillRect(0, y0, 320, 72);
    ctx.save(); ctx.beginPath(); ctx.rect(0, y0, 320, 72); ctx.clip();
    var y = y0, rh = 7;
    while (y < 324) {
      for (var x = -((r() * 30) | 0); x < 330; x += 22 + r() * 16) { var w = 18 + r() * 16; ctx.fillStyle = hs(hue + (r() - 0.5) * 20, 14, 44 + (y - y0) * 0.18 + (r() - 0.5) * 9); ctx.beginPath(); ctx.moveTo(x + 2, y + 1); ctx.lineTo(x + w, y + 1); ctx.lineTo(x + w - 1, y + rh); ctx.lineTo(x + 1, y + rh); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(20,12,6,.4)"; ctx.lineWidth = 1; ctx.stroke(); }
      y += rh; rh += 1.6;
    }
    // 물웅덩이 + 얼음 녹은 자국
    ctx.fillStyle = "rgba(170,205,215,.35)"; A.ellipse(ctx, 40 + r() * 240, 300 + r() * 8, 26 + r() * 10, 3.5); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(100, 308); ctx.lineTo(125, 308); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = A.grad(ctx, 0, y0, 0, y0 + 26, [[0, "rgba(10,6,2,.5)"], [1, "rgba(10,6,2,0)"]]); ctx.fillRect(0, y0, 320, 26);
    A.grain(ctx, 0, y0, 320, 72, seed + 3, 220, 0.09);
  }
  // ---- 배경 ----
  function boards(ctx, x0, y0, x1, y1, bw, hue, l, seed) {
    var r = R(seed); ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
    for (var x = x0, i = 0; x < x1; x += bw, i++) wood(ctx, x, y0, bw, y1 - y0, hue + (r() - 0.5) * 10, l + (r() - 0.5) * 8, seed + i, true, 1.1);
    ctx.fillStyle = A.grad(ctx, 0, y0, 0, y1, [[0, "rgba(0,0,0,.3)"], [1, "rgba(0,0,0,.05)"]]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    ctx.restore();
  }
  function valance(ctx, hue) {
    var n = 8, w = 40;
    for (var i = 0; i < n; i++) {
      var x = i * w; ctx.beginPath(); ctx.moveTo(x, -2); ctx.lineTo(x + w, -2); ctx.lineTo(x + w, 22); ctx.quadraticCurveTo(x + w / 2, 42, x, 22); ctx.closePath();
      ctx.fillStyle = i % 2 ? hs(hue, 48, 40) : hs(hue + 12, 55, 48); ctx.fill();
      ctx.save(); ctx.clip(); ctx.fillStyle = A.grad(ctx, 0, 0, 0, 40, [[0, "rgba(0,0,0,.35)"], [1, "rgba(0,0,0,.05)"]]); ctx.fillRect(x, -2, w, 44);
      ctx.strokeStyle = "rgba(255,230,180,.35)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + 6, 4); ctx.quadraticCurveTo(x + w / 2, 24, x + w - 6, 4); ctx.stroke(); ctx.restore();
      ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
      ctx.beginPath(); ctx.arc(x + w / 2, 33, 2.5, 0, 6.3); ctx.fillStyle = "#e6c25a"; ctx.fill(); ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.fillStyle = "rgba(0,0,0,.3)"; ctx.fillRect(0, -2, 320, 3);
  }
  A.tpl.wok = {
    bg: function (ctx, rc, p) {
      var hue = p.hue == null ? 36 : p.hue, awn = p.awn == null ? 350 : p.awn, seed = p.seed || 7, wd = p.wood == null ? 28 : p.wood;
      ctx.save(); ctx.translate(rc.x, rc.y);
      if (p.mir) { ctx.translate(320, 0); ctx.scale(-1, 1); }
      // 위: 회벽, 아래: 나무판
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, 200, [[0, hs(hue, 38, 62)], [1, hs(hue, 34, 50)]]); ctx.fillRect(0, 0, 320, 210);
      var r = R(seed);
      ctx.save(); ctx.globalAlpha = 0.25; for (var i = 0; i < 9; i++) { ctx.fillStyle = hs(hue + 10, 30, 40); var bx = r() * 320, by = 40 + r() * 100; ctx.beginPath(); ctx.ellipse(bx, by, 10 + r() * 25, 5 + r() * 12, r() * 3, 0, 6.3); ctx.fill(); } ctx.restore();
      ctx.strokeStyle = "rgba(60,35,15,.4)"; ctx.lineWidth = 1; for (var c = 0; c < 4; c++) { var cx = r() * 300, cy = 50 + r() * 70; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 8, cy + 10); ctx.lineTo(cx + 2, cy + 20); ctx.lineTo(cx + 10, cy + 32); ctx.stroke(); }
      boards(ctx, 0, 140, 320, 252, 18, wd, 38, seed + 2);
      ctx.fillStyle = hs(wd, 40, 26); ctx.fillRect(0, 136, 320, 6); ctx.fillStyle = "rgba(255,230,180,.25)"; ctx.fillRect(0, 136, 320, 1.5); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.strokeRect(-2, 136, 324, 6);
      // 선반 (왼쪽 위)
      wood(ctx, 8, 100, 128, 7, wd, 34, seed + 5, false, 1.5); wood(ctx, 14, 107, 4, 14, wd, 28, seed + 6, true, 1); wood(ctx, 124, 107, 4, 14, wd, 28, seed + 7, true, 1);
      ctx.fillStyle = "rgba(0,0,0,.22)"; ctx.fillRect(12, 107, 120, 5);
      // 그을음
      var gx = p.mir ? 320 - 225 : 225;
      ctx.save(); ctx.translate(320 - 320, 0); ctx.restore();
      var g = ctx.createRadialGradient(225, 150, 5, 225, 130, 120); g.addColorStop(0, "rgba(20,10,3,.5)"); g.addColorStop(1, "rgba(20,10,3,0)"); ctx.fillStyle = g; ctx.fillRect(100, 30, 220, 180);
      A.grain(ctx, 0, 0, 320, 210, seed + 4, 260, 0.08);
      valance(ctx, awn);
      ground(ctx, hue + 6, seed + 5);
      ctx.restore();
    }
  };

  var T = A.types;
  A.info.wok_food = { noflip: true }; A.info.wok_counter = { noflip: true }; A.info.wok_menu = { noflip: true };
  // ---- 카운터 + 화덕 (구조물). 원점 = 바닥 중앙. 상판 y = -58 ----
  T.wok_counter = function (ctx, o) {
    var W = 230, x0 = -W / 2;
    shadow(ctx, 0, 2, W * 0.55, 7, 0.4);
    // 앞면: 벽돌 + 철판
    bricks(ctx, x0, -50, x0 + W, 0, 22, 10, 14, 40, 40, 77);
    ctx.fillStyle = A.grad(ctx, 0, -50, 0, 0, [[0, "rgba(0,0,0,.45)"], [1, "rgba(0,0,0,.15)"]]); ctx.fillRect(x0, -50, W, 50);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.strokeRect(x0, -50, W, 50);
    // 화구 구멍(검은 아궁이)
    ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(-20, -24); ctx.quadraticCurveTo(0, -38, 20, -24); ctx.lineTo(20, 0); ctx.closePath(); ctx.fillStyle = "#1b0d05"; ctx.fill(); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.save(); ctx.clip(); var gl = ctx.createRadialGradient(0, -6, 2, 0, -6, 28); gl.addColorStop(0, "rgba(255,170,40,.8)"); gl.addColorStop(1, "rgba(255,80,0,0)"); ctx.fillStyle = gl; ctx.fillRect(-30, -40, 60, 45); ctx.restore();
    // 상판
    ctx.beginPath(); ctx.moveTo(x0 - 6, -66); ctx.lineTo(x0 + W + 6, -66); ctx.lineTo(x0 + W + 8, -50); ctx.lineTo(x0 - 8, -50); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, 0, -66, 0, -50, [[0, "#6b6a66"], [1, "#46443f"]]); ctx.fill(); ctx.lineWidth = 1.7; ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.22)"; ctx.fillRect(x0 - 6, -66, W + 12, 2);
    // 오른쪽 나무 기둥
    wood(ctx, x0 + W - 4, -150, 10, 150, 26, 30, 3, true, 1.4);
    wood(ctx, x0 - 5, -150, 10, 150, 26, 30, 4, true, 1.4);
    // 화구 링
    ctx.beginPath(); ctx.ellipse(0, -66, 26, 5, 0, 0, 6.3); ctx.fillStyle = "#1a1a1a"; ctx.fill(); ctx.stroke();
  };
  A.info.wok_counter.top = -66;
  // ---- 불꽃 (원점 = 화구 중앙, 위로 솟음) ----
  T.wok_flame = function (ctx, o) {
    var u = o.r, v = (o.v || 0) % 3, n = [3, 5, 7][v], r = R((o.k || 1) + 5), hu = o.h - 28;
    var glow = ctx.createRadialGradient(0, -0.4 * u, 2, 0, -0.4 * u, 1.9 * u); glow.addColorStop(0, hs(30 + hu, 100, 60, 0.45)); glow.addColorStop(1, hs(20 + hu, 100, 50, 0));
    ctx.fillStyle = glow; ctx.fillRect(-2 * u, -2.4 * u, 4 * u, 3 * u);
    for (var pass = 0; pass < 3; pass++) {
      var sc = [1, 0.7, 0.4][pass], cols = [hs(8 + hu, 90, 48), hs(28 + hu, 96, 55), hs(50 + hu, 100, 72)];
      for (var i = 0; i < n; i++) {
        var t = n === 1 ? 0 : (i / (n - 1) - 0.5) * 2, bx = t * 0.95 * u, hh = (1.0 + (r() * 0.7)) * u * sc * (v === 2 ? 1.15 : 1) * (1 - Math.abs(t) * 0.35), w = 0.28 * u * (1.2 - Math.abs(t) * 0.3) * sc + 2, lean = t * 0.5 * u + (r() - 0.5) * 0.3 * u;
        ctx.beginPath(); ctx.moveTo(bx - w, 0); ctx.bezierCurveTo(bx - w * 1.2, -hh * 0.4, bx + lean * 0.4 - w * 0.3, -hh * 0.6, bx + lean, -hh);
        ctx.bezierCurveTo(bx + lean * 0.6 + w * 0.6, -hh * 0.6, bx + w * 1.2, -hh * 0.3, bx + w, 0); ctx.closePath();
        ctx.fillStyle = cols[pass]; ctx.fill(); if (pass === 0) { ctx.lineWidth = 1.4; ctx.strokeStyle = INK; ctx.stroke(); }
      }
    }
    ctx.fillStyle = hs(210 + hu * 0.3, 80, 60, 0.8); ctx.beginPath(); ctx.ellipse(0, -1, 0.9 * u, 0.12 * u, 0, 0, 6.3); ctx.fill();
  };
  // ---- 김 (원점 = 아래, 위로 피어오름) ----
  T.wok_steam = function (ctx, o) {
    var u = o.r, v = (o.v || 0) % 3, r = R((o.k || 1) + 9), n = [3, 4, 2][v];
    ctx.lineCap = "round";
    for (var i = 0; i < n; i++) {
      var bx = (i - (n - 1) / 2) * 0.55 * u + (r() - 0.5) * 0.2 * u, hh = (2.2 + r() * 1.2) * u * (v === 2 ? 1.3 : 1), ph = r() * 3, amp = (0.28 + r() * 0.15) * u * (v === 1 ? 1.4 : 1);
      for (var pass = 0; pass < 2; pass++) {
        ctx.beginPath();
        for (var s = 0; s <= 24; s++) { var t = s / 24, x = bx + Math.sin(t * 5 + ph) * amp * (0.4 + t), y = -t * hh; s ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.lineWidth = pass === 0 ? 0.26 * u : 0.15 * u; ctx.strokeStyle = pass === 0 ? "rgba(40,30,25,.5)" : hs(o.h, 40, 92, 0.85); ctx.stroke();
      }
    }
  };
  // ---- 걸린 FOOD 간판 (원점 = 걸린 곳) ----
  T.wok_food = function (ctx, o) {
    var u = o.r, v = (o.v || 0) % 3, tx = ["FOOD", "NOODLE", "HOT"][v], w = 2.6 * u, hh = 1.05 * u, rope = 0.7 * u;
    ctx.strokeStyle = "#3a3026"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-w * 0.4, rope); ctx.lineTo(-w * 0.4, -2); ctx.moveTo(w * 0.4, rope); ctx.lineTo(w * 0.4, -2); ctx.stroke();
    ctx.save(); ctx.translate(0, rope);
    ctx.fillStyle = "rgba(0,0,0,.3)"; ctx.fillRect(-w / 2 + 3, 3, w, hh);
    ctx.beginPath(); ctx.rect(-w / 2, 0, w, hh); ctx.fillStyle = A.grad(ctx, 0, 0, 0, hh, [[0, hs(o.h, 25, 92)], [1, hs(o.h, 28, 80)]]); ctx.fill();
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(120,90,50,.18)"; ctx.lineWidth = 0.7; for (var i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-w / 2, hh * i / 5); ctx.lineTo(w / 2, hh * i / 5 + 0.8); ctx.stroke(); } ctx.restore();
    ctx.lineWidth = 2.2; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 1.2; ctx.strokeStyle = hs(o.h, 60, 40); ctx.strokeRect(-w / 2 + 3, 3, w - 6, hh - 6);
    text(ctx, tx, 0, hh * 0.54, hh * (tx.length > 4 ? 0.42 : 0.58), hs(o.h, 65, 34));
    ctx.restore();
  };
  // ---- 병 (원점 = 바닥) ----
  T.wok_bottle = function (ctx, o) {
    var u = o.r, v = (o.v || 0) % 4;
    shadow(ctx, 0, 0, 0.45 * u, 0.07 * u, 0.3);
    var gl = hs(o.h, 45, 36);
    if (v === 0) { // 간장병
      ctx.beginPath(); ctx.moveTo(-0.34 * u, 0); ctx.lineTo(-0.34 * u, -1.0 * u); ctx.quadraticCurveTo(-0.34 * u, -1.35 * u, -0.1 * u, -1.5 * u); ctx.lineTo(-0.1 * u, -1.8 * u); ctx.lineTo(0.1 * u, -1.8 * u); ctx.lineTo(0.1 * u, -1.5 * u); ctx.quadraticCurveTo(0.34 * u, -1.35 * u, 0.34 * u, -1.0 * u); ctx.lineTo(0.34 * u, 0); ctx.closePath();
      ctx.fillStyle = A.grad(ctx, -0.34 * u, 0, 0.34 * u, 0, [[0, hs(o.h, 40, 26)], [0.3, hs(o.h, 45, 40)], [1, hs(o.h, 40, 20)]]); ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
      ctx.fillStyle = "#d33"; ctx.fillRect(-0.12 * u, -1.9 * u, 0.24 * u, 0.12 * u); ctx.strokeRect(-0.12 * u, -1.9 * u, 0.24 * u, 0.12 * u);
    } else if (v === 1) { // 기름 항아리
      ctx.beginPath(); ctx.moveTo(-0.3 * u, -1.35 * u); ctx.quadraticCurveTo(-0.62 * u, -0.9 * u, -0.5 * u, -0.3 * u); ctx.quadraticCurveTo(-0.45 * u, 0, -0.25 * u, 0); ctx.lineTo(0.25 * u, 0); ctx.quadraticCurveTo(0.45 * u, 0, 0.5 * u, -0.3 * u); ctx.quadraticCurveTo(0.62 * u, -0.9 * u, 0.3 * u, -1.35 * u); ctx.closePath();
      ctx.fillStyle = A.grad(ctx, -0.5 * u, 0, 0.5 * u, 0, [[0, hs(o.h, 60, 45)], [0.3, hs(o.h, 70, 62)], [1, hs(o.h, 60, 38)]]); ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
      ctx.fillStyle = "#4a3320"; ctx.fillRect(-0.34 * u, -1.55 * u, 0.68 * u, 0.22 * u); ctx.strokeRect(-0.34 * u, -1.55 * u, 0.68 * u, 0.22 * u);
    } else if (v === 2) { // 긴 소스병 + 마개
      ctx.beginPath(); ctx.moveTo(-0.24 * u, 0); ctx.lineTo(-0.24 * u, -1.55 * u); ctx.lineTo(-0.08 * u, -1.8 * u); ctx.lineTo(0.08 * u, -1.8 * u); ctx.lineTo(0.24 * u, -1.55 * u); ctx.lineTo(0.24 * u, 0); ctx.closePath();
      ctx.fillStyle = A.grad(ctx, -0.24 * u, 0, 0.24 * u, 0, [[0, hs(o.h, 70, 38)], [0.35, hs(o.h, 75, 55)], [1, hs(o.h, 65, 32)]]); ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
      ctx.fillStyle = "#e8e0c8"; ctx.fillRect(-0.24 * u, -1.0 * u, 0.48 * u, 0.55 * u); ctx.strokeRect(-0.24 * u, -1.0 * u, 0.48 * u, 0.55 * u);
      ctx.fillStyle = "#e8d070"; ctx.fillRect(-0.09 * u, -2.0 * u, 0.18 * u, 0.22 * u); ctx.strokeRect(-0.09 * u, -2.0 * u, 0.18 * u, 0.22 * u);
    } else { // 뚜껑 있는 양념통
      A.rrect(ctx, -0.45 * u, -1.0 * u, 0.9 * u, 1.0 * u, 4); ctx.fillStyle = A.grad(ctx, -0.45 * u, 0, 0.45 * u, 0, [[0, "#b7cdc9"], [0.3, "#e3f0ee"], [1, "#8fa9a6"]]); ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
      ctx.save(); ctx.clip(); ctx.fillStyle = hs(o.h, 60, 45); ctx.fillRect(-0.45 * u, -0.8 * u, 0.9 * u, 0.6 * u); ctx.restore();
      A.rrect(ctx, -0.5 * u, -1.25 * u, 1.0 * u, 0.28 * u, 3); A.fillInk(ctx, hs(o.h, 20, 55), 1.4);
      ctx.fillStyle = "#f3e8c6"; ctx.fillRect(-0.28 * u, -0.7 * u, 0.56 * u, 0.4 * u); ctx.lineWidth = 1; ctx.strokeRect(-0.28 * u, -0.7 * u, 0.56 * u, 0.4 * u);
      return;
    }
    if (v !== 3) { ctx.fillStyle = "#f2e8c8"; ctx.fillRect(-0.3 * u, -0.9 * u, 0.6 * u, 0.5 * u); ctx.lineWidth = 1; ctx.strokeStyle = INK; ctx.strokeRect(-0.3 * u, -0.9 * u, 0.6 * u, 0.5 * u); ctx.fillStyle = hs(o.h, 60, 40); ctx.fillRect(-0.18 * u, -0.78 * u, 0.36 * u, 0.1 * u); ctx.fillRect(-0.18 * u, -0.6 * u, 0.36 * u, 0.06 * u); }
  };
  // ---- 그릇 쌓기 ----
  T.wok_bowl = function (ctx, o) {
    var u = o.r, v = (o.v || 0) % 3, n = v + 1;
    shadow(ctx, 0, 0, 0.9 * u, 0.12 * u, 0.3);
    for (var i = 0; i < n; i++) {
      var y = -i * 0.42 * u;
      ctx.beginPath(); ctx.moveTo(-0.85 * u, y - 0.55 * u); ctx.quadraticCurveTo(-0.7 * u, y, -0.32 * u, y); ctx.lineTo(0.32 * u, y); ctx.quadraticCurveTo(0.7 * u, y, 0.85 * u, y - 0.55 * u); ctx.closePath();
      ctx.fillStyle = A.grad(ctx, -0.85 * u, 0, 0.85 * u, 0, [[0, "#cfc7b2"], [0.3, "#f6f0dc"], [1, "#b9b19c"]]); ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
      ctx.save(); ctx.clip(); ctx.fillStyle = hs(o.h, 60, 45); ctx.fillRect(-u, y - 0.5 * u, 2 * u, 0.1 * u); ctx.fillRect(-u, y - 0.18 * u, 2 * u, 0.06 * u); ctx.restore();
      ctx.beginPath(); ctx.ellipse(0, y - 0.55 * u, 0.85 * u, 0.14 * u, 0, 0, 6.3); ctx.fillStyle = hs(o.h, 50, 40); ctx.fill(); ctx.stroke();
    }
    if (v === 2) { var y2 = -(n - 1) * 0.42 * u - 0.6 * u; ctx.fillStyle = "#e9c46a"; ctx.beginPath(); ctx.ellipse(0, y2, 0.62 * u, 0.1 * u, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke(); }
  };
  // ---- 종이 등불 (원점 = 매단 곳) ----
  T.wok_lantern = function (ctx, o) {
    var u = o.r, v = (o.v || 0) % 3, rope = 0.5 * u, hh = (v === 1 ? 1.9 : 1.4) * u, w = (v === 1 ? 0.5 : 0.8) * u;
    ctx.strokeStyle = "#3a3026"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(0, rope); ctx.stroke();
    ctx.save(); ctx.translate(0, rope);
    ctx.fillStyle = "#2b2118"; ctx.fillRect(-w * 0.45, -2, w * 0.9, 5);
    ctx.beginPath(); if (v === 2) { ctx.moveTo(-w * 0.8, 3); ctx.lineTo(w * 0.8, 3); ctx.lineTo(w * 0.8, hh); ctx.lineTo(-w * 0.8, hh); ctx.closePath(); } else { ctx.moveTo(-w * 0.45, 3); ctx.bezierCurveTo(-w * 1.5, hh * 0.2, -w * 1.5, hh * 0.8, -w * 0.45, hh); ctx.lineTo(w * 0.45, hh); ctx.bezierCurveTo(w * 1.5, hh * 0.8, w * 1.5, hh * 0.2, w * 0.45, 3); ctx.closePath(); }
    var g = ctx.createRadialGradient(0, hh * 0.5, 2, 0, hh * 0.5, hh * 0.8); g.addColorStop(0, hs(o.h + 25, 90, 70)); g.addColorStop(1, hs(o.h, 75, 42)); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = INK; ctx.stroke();
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(60,20,5,.5)"; ctx.lineWidth = 1; for (var i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-w * 1.6, hh * i / 5); ctx.quadraticCurveTo(0, hh * i / 5 + (v === 2 ? 0 : 5), w * 1.6, hh * i / 5); ctx.stroke(); } ctx.restore();
    ctx.fillStyle = "#f6e6b0"; ctx.font = "bold " + (0.5 * u) + "px serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(["福", "麵", "味"][v], 0, hh * 0.52);
    ctx.fillStyle = "#2b2118"; ctx.fillRect(-w * 0.45, hh, w * 0.9, 4);
    ctx.strokeStyle = hs(o.h, 80, 40); ctx.lineWidth = 1.5; for (var k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(k * 3, hh + 4); ctx.lineTo(k * 4, hh + 0.5 * u); ctx.stroke(); }
    ctx.restore();
  };
  // ---- 의자 (원점 = 바닥) ----
  T.wok_stool = function (ctx, o) {
    var u = o.r, v = (o.v || 0) % 2;
    shadow(ctx, 0, 0, 0.8 * u, 0.12 * u, 0.35);
    ctx.lineWidth = 1.5; ctx.strokeStyle = INK;
    [[-0.5, -0.4], [0.5, 0.4]].forEach(function (a) { ctx.beginPath(); ctx.moveTo(a[0] * u * 0.7, -0.5 * u); ctx.lineTo(a[0] * u * 1.0 + (a[1]) * 0.1 * u, 0); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 2; ctx.strokeStyle = hs(26, 40, 40); ctx.stroke(); });
    ctx.beginPath(); ctx.moveTo(-0.45 * u, -0.25 * u); ctx.lineTo(0.45 * u, -0.25 * u); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -0.52 * u, 0.7 * u, 0.2 * u, 0, 0, 6.3); A.fillInk(ctx, v ? hs(o.h, 50, 45) : hs(28, 40, 48), 1.5);
    ctx.beginPath(); ctx.ellipse(0, -0.56 * u, 0.55 * u, 0.12 * u, 0, 0, 6.3); ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fill();
    if (v === 0) { ctx.strokeStyle = "rgba(60,30,10,.5)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.ellipse(0, -0.52 * u, 0.4 * u, 0.12 * u, 0, 0, 6.3); ctx.stroke(); }
  };
  // ---- 솥/냄비 (카운터 위) ----
  T.wok_pot = function (ctx, o) {
    var u = o.r, v = (o.v || 0) % 3; shadow(ctx, 0, 0, 1.0 * u, 0.13 * u, 0.3);
    var bw = 0.95 * u, bh = (v === 1 ? 1.3 : 1.0) * u;
    ctx.beginPath(); ctx.moveTo(-bw, -bh); ctx.lineTo(bw, -bh); ctx.lineTo(bw * 0.95, 0); ctx.lineTo(-bw * 0.95, 0); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, -bw, 0, bw, 0, [[0, hs(o.h, 12, 50)], [0.3, hs(o.h, 14, 78)], [1, hs(o.h, 12, 36)]]); ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = hs(o.h, 50, 45); ctx.fillRect(-bw, -bh * 0.55, 2 * bw, 0.12 * u); ctx.strokeRect(-bw, -bh * 0.55, 2 * bw, 0.12 * u);
    ctx.beginPath(); ctx.moveTo(-bw * 1.05, -bh * 0.2); ctx.lineTo(-bw * 1.4, -bh * 0.2); ctx.moveTo(bw * 1.05, -bh * 0.2); ctx.lineTo(bw * 1.4, -bh * 0.2); ctx.lineWidth = 3; ctx.stroke();
    if (v === 2) { ctx.beginPath(); ctx.ellipse(0, -bh, bw, 0.18 * u, 0, 0, 6.3); A.fillInk(ctx, "#c98a3a", 1.4); ctx.fillStyle = "#e7b25c"; ctx.beginPath(); ctx.ellipse(0, -bh, bw * 0.8, 0.13 * u, 0, 0, 6.3); ctx.fill(); }
    else { ctx.beginPath(); ctx.ellipse(0, -bh, bw, 0.16 * u, 0, 0, 3.2); ctx.lineTo(-bw, -bh); A.fillInk(ctx, hs(o.h, 12, 60), 1.4); ctx.beginPath(); ctx.arc(0, -bh - 0.2 * u, 0.1 * u, 0, 6.3); A.fillInk(ctx, "#3a2a1a", 1.2); }
  };
  // ---- 접시(요리) ----
  T.wok_dish = function (ctx, o) {
    var u = o.r, v = (o.v || 0) % 3, r = R((o.k || 1) + 2);
    shadow(ctx, 0, 0, 1.05 * u, 0.12 * u, 0.3);
    ctx.beginPath(); ctx.ellipse(0, -0.12 * u, 1.0 * u, 0.28 * u, 0, 0, 6.3); A.fillInk(ctx, "#efe8d2", 1.5);
    ctx.beginPath(); ctx.ellipse(0, -0.15 * u, 0.62 * u, 0.17 * u, 0, 0, 6.3); ctx.strokeStyle = hs(o.h, 55, 50); ctx.lineWidth = 1.4; ctx.stroke();
    var cols = v === 0 ? ["#e0b04a", "#c98a3a", "#e6cf7a"] : v === 1 ? ["#b84a2a", "#7ea04a", "#e8d9a0"] : ["#f2ead0", "#d58a5a", "#7a9a4a"];
    for (var i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(-0.5 * u + r() * u, -0.3 * u - r() * 0.15 * u, 0.2 * u, 0.1 * u, r() * 3, 0, 6.3); ctx.fillStyle = cols[i % 3]; ctx.fill(); ctx.lineWidth = 0.9; ctx.strokeStyle = INK; ctx.stroke(); }
  };
})();
