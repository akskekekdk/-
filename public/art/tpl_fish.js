/* 템플릿 fish: 생선가게 (빈티지 잉크 일러스트) */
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

  // ---- 생선 (머리 오른쪽, 길이 L, 높이 H) ----
  var FK = [
    { top: [200, 35, 32], bel: [190, 20, 78], stripe: 1, fin: [205, 40, 36], hh: 0.30 },   // 고등어(청록 줄무늬)
    { top: [8, 62, 50], bel: [20, 70, 78], stripe: 0, fin: [6, 60, 42], hh: 0.46 },        // 도미(붉은색)
    { top: [205, 15, 62], bel: [200, 12, 88], stripe: 2, fin: [205, 20, 52], hh: 0.26 },   // 멸치/은빛
    { top: [42, 55, 52], bel: [48, 50, 80], stripe: 3, fin: [38, 55, 44], hh: 0.40 }       // 노랑 (조기/가자미)
  ];
  function fish(ctx, kind, L, ang, hj) {
    var K = FK[kind % 4], H = L * K.hh, hu = hj || 0;
    ctx.save(); ctx.rotate(ang || 0);
    var lw = Math.max(1, L * 0.035);
    // 꼬리
    ctx.beginPath(); ctx.moveTo(-L * 0.28, 0); ctx.lineTo(-L * 0.5, -H * 0.5); ctx.quadraticCurveTo(-L * 0.42, 0, -L * 0.5, H * 0.5); ctx.closePath();
    A.fillInk(ctx, hs(K.fin[0] + hu, K.fin[1], K.fin[2] + 6), lw);
    // 등/배지느러미
    ctx.beginPath(); ctx.moveTo(L * 0.18, -H * 0.46); ctx.lineTo(L * 0.02, -H * 0.82); ctx.lineTo(-L * 0.2, -H * 0.42); ctx.closePath(); A.fillInk(ctx, hs(K.fin[0] + hu, K.fin[1], K.fin[2]), lw);
    ctx.beginPath(); ctx.moveTo(L * 0.0, H * 0.45); ctx.lineTo(-L * 0.12, H * 0.72); ctx.lineTo(-L * 0.2, H * 0.36); ctx.closePath(); A.fillInk(ctx, hs(K.fin[0] + hu, K.fin[1], K.fin[2]), lw);
    // 몸통
    ctx.beginPath(); ctx.moveTo(L * 0.5, 0.04 * H);
    ctx.bezierCurveTo(L * 0.4, -H * 0.55, L * 0.05, -H * 0.62, -L * 0.3, -H * 0.12);
    ctx.lineTo(-L * 0.3, H * 0.12);
    ctx.bezierCurveTo(-L * 0.05, H * 0.58, L * 0.38, H * 0.55, L * 0.5, 0.04 * H); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, 0, -H * 0.6, 0, H * 0.55, [[0, hs(K.top[0] + hu, K.top[1], K.top[2])], [0.55, hs(K.top[0] + hu, K.top[1] - 8, K.top[2] + 12)], [0.62, hs(K.bel[0] + hu, K.bel[1], K.bel[2])], [1, hs(K.bel[0] + hu, K.bel[1], K.bel[2] - 8)]]);
    ctx.fill(); ctx.save(); ctx.clip();
    // 비늘
    ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = Math.max(0.5, L * 0.012);
    var sc = Math.max(3, L * 0.09);
    for (var yy = -H * 0.5; yy < H * 0.5; yy += sc * 0.8) for (var xx = -L * 0.28 + ((yy / sc) % 2 ? sc / 2 : 0); xx < L * 0.42; xx += sc) { ctx.beginPath(); ctx.arc(xx, yy, sc * 0.5, 0.2, 2.9); ctx.stroke(); }
    ctx.strokeStyle = hs(K.top[0] + hu, 40, 18, 0.7); ctx.fillStyle = hs(K.top[0] + hu, 40, 18, 0.6);
    if (K.stripe === 1) { for (var i = 0; i < 7; i++) { var sx = L * 0.3 - i * L * 0.085; ctx.lineWidth = Math.max(1, L * 0.025); ctx.beginPath(); ctx.moveTo(sx, -H * 0.5); ctx.quadraticCurveTo(sx - L * 0.04, -H * 0.3, sx - L * 0.02, -H * 0.05); ctx.stroke(); } }
    if (K.stripe === 2) { ctx.fillStyle = "rgba(40,50,60,.5)"; for (var j = 0; j < 4; j++) { ctx.beginPath(); ctx.arc(L * 0.18 - j * L * 0.1, -H * 0.15, L * 0.018, 0, 6.3); ctx.fill(); } ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(-L * 0.3, -H * 0.02, L * 0.8, H * 0.06); }
    if (K.stripe === 3) { ctx.fillStyle = "rgba(120,70,20,.5)"; for (var q = 0; q < 6; q++) { ctx.beginPath(); ctx.arc(L * 0.25 - q * L * 0.09, -H * 0.2 + (q % 2) * H * 0.18, L * 0.025, 0, 6.3); ctx.fill(); } }
    if (K.stripe === 0) { ctx.strokeStyle = "rgba(255,230,200,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L * 0.38, -H * 0.15); ctx.quadraticCurveTo(L * 0.0, -H * 0.5, -L * 0.28, -H * 0.1); ctx.stroke(); }
    // 윗면 하이라이트
    ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = Math.max(1, L * 0.03); ctx.beginPath(); ctx.moveTo(L * 0.3, -H * 0.38); ctx.quadraticCurveTo(L * 0.05, -H * 0.5, -L * 0.2, -H * 0.2); ctx.stroke();
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(L * 0.5, 0.04 * H);
    ctx.bezierCurveTo(L * 0.4, -H * 0.55, L * 0.05, -H * 0.62, -L * 0.3, -H * 0.12); ctx.lineTo(-L * 0.3, H * 0.12);
    ctx.bezierCurveTo(-L * 0.05, H * 0.58, L * 0.38, H * 0.55, L * 0.5, 0.04 * H); ctx.closePath(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    // 아가미 · 입 · 눈
    ctx.lineWidth = Math.max(0.8, L * 0.022); ctx.beginPath(); ctx.arc(L * 0.2, 0, H * 0.45, -1.1, 1.1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(L * 0.5, H * 0.05); ctx.lineTo(L * 0.43, H * 0.08); ctx.stroke();
    ctx.beginPath(); ctx.arc(L * 0.36, -H * 0.1, Math.max(1.4, H * 0.16), 0, 6.3); ctx.fillStyle = "#f6efd8"; ctx.fill(); ctx.lineWidth = lw * 0.7; ctx.stroke();
    ctx.beginPath(); ctx.arc(L * 0.365, -H * 0.1, Math.max(0.7, H * 0.08), 0, 6.3); ctx.fillStyle = "#111"; ctx.fill();
    // 가슴지느러미
    ctx.beginPath(); ctx.moveTo(L * 0.16, H * 0.12); ctx.quadraticCurveTo(L * 0.0, H * 0.3, -L * 0.04, H * 0.06); ctx.closePath(); A.fillInk(ctx, hs(K.fin[0] + hu, K.fin[1], K.fin[2] + 4), lw * 0.7);
    ctx.restore();
  }
  A.fish = fish;

  // ---- 배경 ----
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
  function awning(ctx, hue, seed) {
    var n = 10, w = 32, yb = 40;
    for (var i = 0; i < n; i++) {
      var x = i * w, c = i % 2 ? hs(hue + 8, 14, 84) : hs(hue, 52, 44);
      ctx.beginPath(); ctx.moveTo(x, -2); ctx.lineTo(x + w, -2); ctx.lineTo(x + w, yb - 6); ctx.quadraticCurveTo(x + w / 2, yb + 14, x, yb - 6); ctx.closePath();
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, yb + 8, [[0, "rgba(0,0,0,.0)"], [1, "rgba(0,0,0,0)"]]); ctx.fillStyle = c; ctx.fill();
      ctx.save(); ctx.clip(); var g = A.grad(ctx, 0, -2, 0, yb + 10, [[0, "rgba(0,0,0,.35)"], [0.5, "rgba(0,0,0,.05)"], [1, "rgba(0,0,0,.18)"]]); ctx.fillStyle = g; ctx.fillRect(x, -2, w, yb + 14);
      ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(x + 3, 0, 3, yb); ctx.restore();
      ctx.lineWidth = 1.4; ctx.strokeStyle = INK; ctx.stroke();
    }
    ctx.fillStyle = "rgba(0,0,0,.3)"; ctx.fillRect(0, -2, 320, 3);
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
  A.tpl.fish = {
    bg: function (ctx, rc, p) {
      var hue = p.hue == null ? 24 : p.hue, awn = p.awn == null ? 8 : p.awn, tl = p.tile == null ? 178 : p.tile, seed = p.seed || 7;
      ctx.save(); ctx.translate(rc.x, rc.y);
      if (p.mir) { ctx.translate(320, 0); ctx.scale(-1, 1); }
      ctx.fillStyle = hs(hue, 25, 55); ctx.fillRect(0, 0, 320, 320);
      bricks(ctx, 0, 30, 320, 150, 28, 12, hue, 34, 54, seed);
      tiles(ctx, 0, 150, 320, 212, 20, tl, seed + 1);
      // 타일 윗 몰딩
      ctx.fillStyle = hs(hue, 20, 34); ctx.fillRect(0, 146, 320, 5); ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fillRect(0, 146, 320, 1.5); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.strokeRect(-2, 146, 324, 5);
      // 벽 그림자
      ctx.fillStyle = A.grad(ctx, 0, 30, 0, 110, [[0, "rgba(10,5,0,.55)"], [1, "rgba(10,5,0,0)"]]); ctx.fillRect(0, 30, 320, 80);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 30, 320, 80); ctx.clip(); A.hatch(ctx, [-100, -40, 520, 300], { gap: 4, alpha: 0.07 }); ctx.restore();
      // 갈고리 봉
      wood(ctx, 90, 56, 240, 6, hue - 5, 30, seed + 9, false, 1.3);
      for (var i = 0; i < 5; i++) nail(ctx, 100 + i * 50, 59);
      awning(ctx, awn, seed + 2);
      ground(ctx, hue, seed + 5);
      A.grain(ctx, 0, 30, 320, 180, seed + 4, 240, 0.07);
      ctx.restore();
    }
  };

  var T = A.types;
  // ---- 카운터 (구조물) ----
  T.fish_counter = function (ctx, o) {
    var u = o.r, hue = (o.h || 24), top = 190 - 252, W = 330;
    // 기둥
    wood(ctx, -168, -230, 12, 230, 24, 30, 11, true, 1.4); wood(ctx, 156, -230, 12, 230, 24, 30, 12, true, 1.4);
    // 앞면
    ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.fillRect(-165, -44, 330, 5);
    for (var i = 0; i < 17; i++) wood(ctx, -165 + i * 19.4, -48, 19.4, 48, 26 + (i % 3) * 3, 28 + (i % 2) * 3, 30 + i, true, 1.1);
    ctx.fillStyle = A.grad(ctx, 0, -48, 0, 0, [[0, "rgba(0,0,0,.35)"], [0.4, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.25)"]]); ctx.fillRect(-165, -48, 330, 48);
    // 철띠
    ctx.fillStyle = "#4a4a4c"; ctx.fillRect(-165, -36, 330, 5); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(-165, -36, 330, 5);
    for (var k = 0; k < 14; k++) nail(ctx, -156 + k * 24, -33.5);
    // 상판
    ctx.beginPath(); ctx.moveTo(-170, -60); ctx.lineTo(170, -60); ctx.lineTo(172, -46); ctx.lineTo(-172, -46); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, 0, -60, 0, -46, [[0, hs(30, 35, 66)], [1, hs(28, 38, 50)]]); ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = INK; ctx.stroke();
    ctx.save(); ctx.clip(); var r = R(5); ctx.strokeStyle = "rgba(80,45,15,.35)"; ctx.lineWidth = 0.7;
    for (var j = 0; j < 14; j++) { var yy = -59 + r() * 12; ctx.beginPath(); ctx.moveTo(-170, yy); ctx.lineTo(170, yy + (r() - 0.5) * 2); ctx.stroke(); }
    ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(-170, -60, 340, 2); ctx.restore();
    // 상판 위 젖은 얼룩
    ctx.fillStyle = "rgba(160,200,215,.3)"; A.ellipse(ctx, -90, -53, 26, 2.6); ctx.fill(); A.ellipse(ctx, 70, -52, 20, 2.4); ctx.fill();
  };
  // ---- 걸린 SALE 판 (원점 = 줄 매단 곳) ----
  T.fish_sale = function (ctx, o) {
    var u = o.r, w = 1.9 * u, hh = 1.0 * u, rope = 0.85 * u, tx = ["SALE", "50%", "FRESH"][(o.v || 0) % 3];
    ctx.rotate(((o.k || 0) % 7 - 3) * 0.012);
    ctx.strokeStyle = "#6b5232"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-w * 0.38, rope); ctx.lineTo(0, -2); ctx.lineTo(w * 0.38, rope); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 0.6; ctx.stroke();
    ctx.save(); ctx.translate(0, rope);
    ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.fillRect(-w / 2 + 3, 3, w, hh);
    ctx.beginPath(); ctx.rect(-w / 2, 0, w, hh); ctx.fillStyle = A.grad(ctx, 0, 0, 0, hh, [[0, hs(o.h, 55, 52)], [1, hs(o.h, 55, 38)]]); ctx.fill();
    ctx.save(); ctx.clip(); A.hatch(ctx, [-w / 2, 0, w, hh], { gap: 3.5, alpha: 0.15 }); ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.lineWidth = 0.7; for (var i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-w / 2, hh * i / 4); ctx.lineTo(w / 2, hh * i / 4 + 1); ctx.stroke(); } ctx.restore();
    ctx.lineWidth = 1.8; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = 1; ctx.strokeStyle = "rgba(255,240,210,.7)"; ctx.strokeRect(-w / 2 + 3, 3, w - 6, hh - 6);
    nail(ctx, -w / 2 + 2, 2); nail(ctx, w / 2 - 2, 2);
    text(ctx, tx, 0, hh * 0.52, hh * 0.52 * (tx.length > 4 ? 0.8 : 1), "#f6ecd2");
    ctx.restore();
  };
  A.info.fish_sale = { noflip: true }; A.info.fish_sign = { noflip: true }; A.info.fish_poster = { noflip: true }; A.info.fish_counter = { noflip: true };
  // ---- FISH 간판 (원점 = 매단 곳) ----
  T.fish_sign = function (ctx, o) {
    var u = o.r, w = 2.5 * u, hh = 1.0 * u, rope = 0.5 * u, v = (o.v || 0) % 3, tx = ["FISH", "FRESH", "FISH"][v];
    ctx.strokeStyle = "#6b5232"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-w * 0.4, rope); ctx.lineTo(-w * 0.4, -2); ctx.moveTo(w * 0.4, rope); ctx.lineTo(w * 0.4, -2); ctx.stroke();
    ctx.save(); ctx.translate(0, rope);
    ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.fillRect(-w / 2 + 3, 3, w, hh);
    ctx.beginPath(); if (v === 1) { ctx.moveTo(-w / 2, 0); ctx.lineTo(w / 2, 0); ctx.lineTo(w / 2 - 6, hh / 2); ctx.lineTo(w / 2, hh); ctx.lineTo(-w / 2, hh); ctx.lineTo(-w / 2 + 6, hh / 2); ctx.closePath(); } else if (v === 2) ctx.ellipse(0, hh / 2, w / 2, hh / 2, 0, 0, 6.3); else ctx.rect(-w / 2, 0, w, hh);
    ctx.fillStyle = A.grad(ctx, 0, 0, 0, hh, [[0, hs(o.h, 42, 90)], [1, hs(o.h, 42, 76)]]); ctx.fill();
    ctx.save(); ctx.clip();  ctx.restore();
    ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = 1.3; ctx.strokeStyle = hs(o.h, 60, 40); if (v !== 2) ctx.strokeRect(-w / 2 + 3, 3, w - 6, hh - 6);
    text(ctx, tx, -w * 0.14, hh * 0.52, hh * (tx.length > 4 ? 0.36 : 0.5), hs(o.h, 60, 38));
    ctx.save(); ctx.translate(w * 0.3, hh * 0.52); ctx.scale(0.5, 0.5); ctx.scale(u / 24, u / 24); fish(ctx, 1, 26, 0, 0); ctx.restore();
    ctx.restore();
  };
  // ---- 갈고리에 걸린 생선 (원점 = 봉에 걸린 곳) ----
  T.fish_hang = function (ctx, o) {
    var u = o.r, kinds = [0, 1, 2, 3], kd = kinds[(o.v || 0) % 4], L = 1.9 * u;
    ctx.strokeStyle = "#444"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 0.5 * u); ctx.arc(0.1 * u, 0.6 * u, 0.12 * u, -1.57, 1.4); ctx.stroke();
    ctx.save(); ctx.translate(0.1 * u, 0.62 * u + L * 0.5); ctx.rotate(-1.5708 + ((o.k || 0) % 5 - 2) * 0.03); fish(ctx, kd, L, 0, ((o.k || 0) % 3 - 1) * 6); ctx.restore();
  };
  // ---- 비스듬한 생선 진열 상자 (원점 = 바닥 중앙) ----
  T.fish_crate = function (ctx, o) {
    var u = o.r, W = 2.3 * u, v = (o.v || 0) % 4, r = R((o.k || 1) * 7 + v), hh = o.h;
    shadow(ctx, 0, -0.02 * u, W * 0.58, 0.16 * u, 0.4);
    var yb = -1.18 * u, yf = -0.6 * u, ins = 0.14 * u;
    // 뒤판
    ctx.beginPath(); ctx.moveTo(-W / 2 + ins - 3, yb); ctx.lineTo(W / 2 - ins + 3, yb); ctx.lineTo(W / 2 - ins + 3, yb - 0.14 * u); ctx.lineTo(-W / 2 + ins - 3, yb - 0.14 * u); ctx.closePath(); A.fillInk(ctx, hs(26, 36, 30), 1.4);
    // 얼음판
    ctx.beginPath(); ctx.moveTo(-W / 2 + ins, yb); ctx.lineTo(W / 2 - ins, yb); ctx.lineTo(W / 2 - 2, yf); ctx.lineTo(-W / 2 + 2, yf); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, 0, yb, 0, yf, [[0, "#9db7bd"], [1, "#e3f0f2"]]); ctx.fill(); ctx.save(); ctx.clip();
    for (var i = 0; i < 26; i++) { ctx.fillStyle = r() < 0.5 ? "rgba(255,255,255,.7)" : "rgba(150,190,205,.5)"; var cx = -W / 2 + r() * W, cy = yb + r() * (yf - yb), s = 2 + r() * 3.5; ctx.beginPath(); ctx.moveTo(cx, cy - s); ctx.lineTo(cx + s, cy - s * 0.2); ctx.lineTo(cx + s * 0.5, cy + s * 0.8); ctx.lineTo(cx - s * 0.8, cy + s * 0.5); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(40,70,90,.4)"; ctx.lineWidth = 0.6; ctx.stroke(); }
    // 생선들 (뒤줄 작게, 앞줄 크게)
    var rows = [[yb + (yf - yb) * 0.24, 0.66, 3], [yb + (yf - yb) * 0.62, 0.82, 3]];
    for (var ri = 0; ri < 2; ri++) {
      var rw = rows[ri], n = rw[2], sp = (W - 0.3 * u) / n;
      for (var j = 0; j < n; j++) {
        var kind = v === 0 ? 0 : v === 1 ? 1 : v === 2 ? 2 : (j % 2 ? 3 : 1), fx = -W / 2 + 0.15 * u + sp * (j + 0.5) + (r() - 0.5) * 0.08 * u;
        ctx.save(); ctx.translate(fx, rw[0] + (r() - 0.5) * 0.04 * u);
        var dir = (ri + j) % 2 ? 1 : -1; if (v === 2) { dir = 1; }
        ctx.scale(dir, 1); ctx.rotate((r() - 0.5) * 0.35 + (v === 2 ? -0.4 + r() * 0.2 : 0));
        fish(ctx, kind, (v === 2 ? 1.2 : 1.45) * rw[1] * sp, 0, (r() - 0.5) * 8); ctx.restore();
        if (v === 3 && ri === 0 && j === 1) { ctx.save(); ctx.translate(fx + sp * 0.5, rw[0]); ctx.fillStyle = "#f2d54a"; A.ellipse(ctx, 0, 0, 0.17 * u, 0.12 * u); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.beginPath(); ctx.moveTo(-0.14 * u, 0); ctx.lineTo(0.14 * u, 0); ctx.moveTo(0, -0.1 * u); ctx.lineTo(0, 0.1 * u); ctx.stroke(); ctx.restore(); }
      }
    }
    ctx.restore(); ctx.lineWidth = 1.4; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(-W / 2 + ins, yb); ctx.lineTo(W / 2 - ins, yb); ctx.lineTo(W / 2 - 2, yf); ctx.lineTo(-W / 2 + 2, yf); ctx.closePath(); ctx.stroke();
    // 옆판
    ctx.beginPath(); ctx.moveTo(-W / 2 + ins, yb - 0.04 * u); ctx.lineTo(-W / 2 + ins - 3, yb - 0.04 * u); ctx.lineTo(-W / 2 - 1, yf + 0.02 * u); ctx.lineTo(-W / 2 + 4, yf + 0.02 * u); ctx.closePath(); A.fillInk(ctx, hs(26, 36, 38), 1.2);
    ctx.beginPath(); ctx.moveTo(W / 2 - ins, yb - 0.04 * u); ctx.lineTo(W / 2 - ins + 3, yb - 0.04 * u); ctx.lineTo(W / 2 + 1, yf + 0.02 * u); ctx.lineTo(W / 2 - 4, yf + 0.02 * u); ctx.closePath(); A.fillInk(ctx, hs(26, 36, 30), 1.2);
    // 앞판
    var fy = yf, fh = -yf;
    wood(ctx, -W / 2, fy, W, fh * 0.5, 28, 46, (o.k || 0) + 1, false, 1.6); wood(ctx, -W / 2, fy + fh * 0.5, W, fh * 0.5, 30, 42, (o.k || 0) + 2, false, 1.6);
    wood(ctx, -W / 2, fy, 0.14 * u, fh, 26, 32, (o.k || 0) + 3, true, 1.6); wood(ctx, W / 2 - 0.14 * u, fy, 0.14 * u, fh, 26, 32, (o.k || 0) + 4, true, 1.6);
    ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(-W / 2, fy, W, 3);
    for (var q = 0; q < 4; q++) { nail(ctx, -W / 2 + 0.07 * u, fy + 0.08 * u + (q % 2) * 0.3 * u); nail(ctx, W / 2 - 0.07 * u, fy + 0.08 * u + (q % 2) * 0.3 * u); }
    // 라벨판 (h 색)
    var lw = W * 0.5, lh = fh * 0.58; ctx.save(); ctx.translate(0, fy + fh * 0.5); A.rrect(ctx, -lw / 2, -lh / 2, lw, lh, 3);
    ctx.fillStyle = A.grad(ctx, 0, -lh / 2, 0, lh / 2, [[0, hs(hh, 55, 56)], [1, hs(hh, 55, 40)]]); ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = INK; ctx.stroke();
    ctx.save(); ctx.scale(0.45 * u / 24, 0.45 * u / 24); ctx.translate(-lw / 2 / (0.45 * u / 24) * 0.45, 0); fish(ctx, v, 26, 0, 0); ctx.restore();
    text(ctx, ["¥480", "¥300", "¥250", "¥690"][v], lw * 0.18, 0, lh * 0.55, "#f6ecd2"); ctx.restore();
    ctx.fillStyle = "rgba(255,255,255,.15)"; ctx.fillRect(-W / 2 + 2, fy + 2, W - 4, 2);
    ctx.save(); ctx.beginPath(); ctx.rect(-W / 2, fy, W, fh); ctx.clip(); A.hatch(ctx, [-W / 2, fy, W, fh], { gap: 4, alpha: 0.08 }); ctx.restore();
  };
  // ---- 양동이 ----
  T.fish_bucket = function (ctx, o) {
    var u = o.r, v = (o.v || 0) % 3, r = R((o.k || 1) + 3);
    shadow(ctx, 0, 0, 0.9 * u, 0.15 * u, 0.35);
    var bw = 0.8 * u, bh = 1.0 * u;
    if (v === 2) { // 바구니+새우
      ctx.beginPath(); ctx.moveTo(-bw, -bh * 0.8); ctx.lineTo(bw, -bh * 0.8); ctx.lineTo(bw * 0.8, 0); ctx.lineTo(-bw * 0.8, 0); ctx.closePath(); A.fillInk(ctx, hs(34, 55, 46), 1.4);
      ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(60,30,5,.6)"; ctx.lineWidth = 1; for (var i = -8; i < 12; i++) { ctx.beginPath(); ctx.moveTo(-bw + i * 0.2 * u, -bh); ctx.lineTo(-bw + i * 0.2 * u + bh * 0.8, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(bw - i * 0.2 * u, -bh); ctx.lineTo(bw - i * 0.2 * u - bh * 0.8, 0); ctx.stroke(); } ctx.restore();
      for (var j = 0; j < 9; j++) { ctx.beginPath(); ctx.arc(-bw * 0.7 + r() * bw * 1.4, -bh * 0.85 - r() * 0.25 * u, 0.14 * u, 3.4, 6.1); ctx.lineWidth = 2.2; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 1.2; ctx.strokeStyle = hs(8, 70, 60); ctx.stroke(); }
      return;
    }
    ctx.beginPath(); ctx.moveTo(-bw, -bh); ctx.lineTo(bw, -bh); ctx.lineTo(bw * 0.78, 0); ctx.lineTo(-bw * 0.78, 0); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, -bw, 0, bw, 0, [[0, hs(o.h, 45, 60)], [0.35, hs(o.h, 45, 68)], [1, hs(o.h, 45, 36)]]); ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = INK; ctx.stroke();
    ctx.save(); ctx.clip(); A.hatch(ctx, [-bw, -bh, 2 * bw, bh], { gap: 3.5, alpha: 0.14 }); ctx.restore();
    ctx.strokeStyle = "rgba(0,0,0,.4)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-bw * 0.95, -bh * 0.7); ctx.lineTo(bw * 0.95, -bh * 0.7); ctx.stroke();
    // 얼음 + 내용물
    ctx.beginPath(); ctx.ellipse(0, -bh, bw, 0.16 * u, 0, 0, 6.3); A.fillInk(ctx, "#dcecef", 1.4);
    if (v === 0) { for (var k = 0; k < 3; k++) { ctx.save(); ctx.translate(-0.45 * u + k * 0.45 * u, -bh - 0.04 * u); ctx.rotate(-1.35 + (r() - 0.5) * 0.4); fish(ctx, k % 3, 1.1 * u, 0, 0); ctx.restore(); } }
    else { for (var k2 = 0; k2 < 4; k2++) { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(-0.5 * u + k2 * 0.33 * u, -bh - 0.02 * u, 0.1 * u, 0, 6.3); ctx.fill(); ctx.strokeStyle = "rgba(40,70,90,.5)"; ctx.stroke(); } ctx.beginPath(); ctx.arc(0, -bh - 0.2 * u, 0.15 * u, 3.1, 6.3); ctx.fillStyle = "#f2d54a"; ctx.fill(); ctx.strokeStyle = INK; ctx.stroke(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, -bh, bw * 1.02, 3.3, 6.1); ctx.stroke();
  };
  // ---- 저울 ----
  T.fish_scale = function (ctx, o) {
    var u = o.r, v = (o.v || 0) % 2;
    shadow(ctx, 0, 0, 0.9 * u, 0.13 * u, 0.3);
    if (v === 0) {
      ctx.beginPath(); ctx.moveTo(-0.7 * u, 0); ctx.lineTo(0.7 * u, 0); ctx.lineTo(0.6 * u, -0.45 * u); ctx.lineTo(-0.6 * u, -0.45 * u); ctx.closePath(); A.fillInk(ctx, hs(o.h, 38, 50), 1.5);
      ctx.beginPath(); ctx.arc(0, -0.25 * u, 0.2 * u, 0, 6.3); A.fillInk(ctx, "#f2ecd8", 1.2); ctx.beginPath(); ctx.moveTo(0, -0.25 * u); ctx.lineTo(0.1 * u, -0.35 * u); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -0.55 * u, 0.85 * u, 0.14 * u, 0, 0, 6.3); A.fillInk(ctx, "#b9bcbd", 1.4);
      ctx.beginPath(); ctx.ellipse(0, -0.6 * u, 0.7 * u, 0.1 * u, 0, 0, 6.3); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fill();
    } else {
      ctx.beginPath(); ctx.moveTo(-0.3 * u, 0); ctx.lineTo(0.3 * u, 0); ctx.lineTo(0.12 * u, -0.25 * u); ctx.lineTo(-0.12 * u, -0.25 * u); ctx.closePath(); A.fillInk(ctx, hs(o.h, 38, 50), 1.4);
      ctx.fillStyle = "#555"; ctx.fillRect(-0.04 * u, -1.5 * u, 0.08 * u, 1.3 * u); ctx.strokeStyle = INK; ctx.strokeRect(-0.04 * u, -1.5 * u, 0.08 * u, 1.3 * u);
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-0.8 * u, -1.35 * u); ctx.lineTo(0.8 * u, -1.35 * u); ctx.stroke();
      [-0.8, 0.8].forEach(function (sx) { ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(sx * u, -1.35 * u); ctx.lineTo(sx * u - 0.25 * u, -0.8 * u); ctx.moveTo(sx * u, -1.35 * u); ctx.lineTo(sx * u + 0.25 * u, -0.8 * u); ctx.stroke(); ctx.beginPath(); ctx.ellipse(sx * u, -0.78 * u, 0.3 * u, 0.07 * u, 0, 0, 3.15); A.fillInk(ctx, "#b9a05a", 1.3); });
      ctx.save(); ctx.translate(0.8 * u, -0.9 * u); ctx.rotate(0.1); ctx.scale(0.8, 0.8); fish(ctx, 1, 0.5 * u, 0, 0); ctx.restore();
    }
  };
  // ---- 고양이 ----
  T.fish_cat = function (ctx, o) {
    var u = o.r, v = (o.v || 0) % 3, c = v === 0 ? [28, 70, 55] : v === 1 ? [30, 8, 24] : [40, 6, 82];
    shadow(ctx, 0, 0, 0.8 * u, 0.12 * u, 0.3);
    var col = hs(c[0] + (o.h % 30), c[1], c[2]);
    ctx.beginPath(); ctx.moveTo(0.5 * u, -0.1 * u); ctx.quadraticCurveTo(1.0 * u, -0.1 * u, 0.95 * u, -0.6 * u); ctx.lineWidth = 0.22 * u; ctx.strokeStyle = INK; ctx.lineCap = "round"; ctx.stroke(); ctx.lineWidth = 0.14 * u; ctx.strokeStyle = col; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -0.45 * u, 0.55 * u, 0.5 * u, 0, 0, 6.3); A.fillInk(ctx, col, 1.5);
    ctx.save(); ctx.clip(); A.hatch(ctx, [-u, -u, 2 * u, u], { gap: 3.5, alpha: 0.18 }); if (v === 0) { ctx.strokeStyle = "rgba(60,25,0,.5)"; ctx.lineWidth = 1.5; for (var i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-0.3 * u + i * 0.2 * u, -0.95 * u); ctx.lineTo(-0.25 * u + i * 0.2 * u, -0.6 * u); ctx.stroke(); } } ctx.restore();
    ctx.beginPath(); ctx.arc(-0.1 * u, -1.05 * u, 0.36 * u, 0, 6.3); A.fillInk(ctx, col, 1.5);
    ctx.beginPath(); ctx.moveTo(-0.4 * u, -1.25 * u); ctx.lineTo(-0.38 * u, -1.55 * u); ctx.lineTo(-0.15 * u, -1.35 * u); A.fillInk(ctx, col, 1.3);
    ctx.beginPath(); ctx.moveTo(0.2 * u, -1.25 * u); ctx.lineTo(0.2 * u, -1.55 * u); ctx.lineTo(-0.02 * u, -1.38 * u); A.fillInk(ctx, col, 1.3);
    ctx.fillStyle = "#d8d84a"; ctx.beginPath(); ctx.ellipse(-0.22 * u, -1.07 * u, 0.07 * u, 0.1 * u, 0, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.ellipse(0.03 * u, -1.07 * u, 0.07 * u, 0.1 * u, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = INK; ctx.fillRect(-0.235 * u, -1.15 * u, 0.03 * u, 0.17 * u); ctx.fillRect(0.015 * u, -1.15 * u, 0.03 * u, 0.17 * u);
    ctx.beginPath(); ctx.moveTo(-0.14 * u, -0.97 * u); ctx.lineTo(-0.06 * u, -0.97 * u); ctx.lineTo(-0.1 * u, -0.92 * u); ctx.fillStyle = "#c77"; ctx.fill();
    ctx.lineWidth = 0.8; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(-0.3 * u, -0.95 * u); ctx.lineTo(-0.55 * u, -0.98 * u); ctx.moveTo(-0.3 * u, -0.9 * u); ctx.lineTo(-0.55 * u, -0.86 * u); ctx.moveTo(0.1 * u, -0.95 * u); ctx.lineTo(0.35 * u, -0.98 * u); ctx.moveTo(0.1 * u, -0.9 * u); ctx.lineTo(0.35 * u, -0.86 * u); ctx.stroke();
  };
  // ---- 벽 칠판/포스터 (원점 = 아래 중앙) ----
  T.fish_poster = function (ctx, o) {
    var u = o.r, v = (o.v || 0) % 3, w = 1.5 * u, hh = 1.9 * u;
    ctx.fillStyle = "rgba(0,0,0,.3)"; ctx.fillRect(-w / 2 + 3, -hh + 3, w, hh);
    wood(ctx, -w / 2 - 3, -hh - 3, w + 6, hh + 6, 28, 34, (o.k || 0) + 1, false, 1.5);
    ctx.fillStyle = v === 1 ? hs(o.h, 45, 80) : hs(o.h, 25, 22); ctx.fillRect(-w / 2, -hh, w, hh); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(-w / 2, -hh, w, hh);
    var ink = v === 1 ? hs(o.h, 60, 30) : "#efe6cc"; ctx.strokeStyle = ink; ctx.lineWidth = 1.2;
    ctx.save(); ctx.translate(0, -hh * 0.68); ctx.scale(0.9, 0.9); ctx.scale(u / 24, u / 24); fish(ctx, v === 1 ? 0 : 2, 30, 0, 0); ctx.restore();
    for (var i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-w * 0.38, -hh * 0.36 + i * hh * 0.16); ctx.lineTo(w * 0.1, -hh * 0.36 + i * hh * 0.16); ctx.moveTo(w * 0.2, -hh * 0.36 + i * hh * 0.16); ctx.lineTo(w * 0.38, -hh * 0.36 + i * hh * 0.16); ctx.stroke(); }
    text(ctx, ["MENU", "TODAY", "FRESH"][v], 0, -hh * 0.9, u * 0.3, ink);
  };

  ART.info.fish_hang = {};
})();
