/* 템플릿 fruit: 과일·채소 가게. 물체 접두어 fruit_ */
(function () {
  var A = ART, INK = A.INK, hs = A.hs;
  var FONT = "bold 10px 'IPAGothic', 'Noto Sans', sans-serif";
  function ink(ctx, lw) { ctx.lineWidth = lw || 1.5; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function rg(ctx, x, y, r0, r1, c0, c1) { var g = ctx.createRadialGradient(x, y, r0, x, y, r1); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; }
  // 나무판: 그라데이션 + 판자 이음선 + 나뭇결 + 외곽선
  function wood(ctx, x, y, w, h, hue, sat, lig, seed, nplank, vert) {
    var r = A.rnd(seed);
    ctx.save(); A.rrect(ctx, x, y, w, h, 2); ctx.clip();
    ctx.fillStyle = A.grad(ctx, x, y, x, y + h, [[0, hs(hue, sat, lig + 7)], [1, hs(hue, sat + 4, lig - 7)]]); ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = hs(hue, sat + 10, lig - 20, 0.5); ctx.lineWidth = 0.8;
    for (var i = 0; i < 9; i++) { var gx = x + r() * w, gy = y + r() * h; ctx.beginPath(); if (vert) { ctx.moveTo(gx, gy); ctx.bezierCurveTo(gx + 2, gy + 6, gx - 2, gy + 12, gx + 1, gy + 18 + r() * 8); } else { ctx.moveTo(gx, gy); ctx.bezierCurveTo(gx + 8, gy + 1.5, gx + 14, gy - 1.5, gx + 20 + r() * 12, gy + 0.5); } ctx.stroke(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 1;
    for (var j = 1; j < nplank; j++) { ctx.beginPath(); if (vert) { ctx.moveTo(x + w * j / nplank, y); ctx.lineTo(x + w * j / nplank, y + h); } else { ctx.moveTo(x, y + h * j / nplank); ctx.lineTo(x + w, y + h * j / nplank); } ctx.stroke(); }
    ctx.restore(); A.rrect(ctx, x, y, w, h, 2); ink(ctx, 1.6);
  }
  function nail(ctx, x, y) { ctx.fillStyle = "#3a2e22"; ctx.beginPath(); ctx.arc(x, y, 0.9, 0, 6.3); ctx.fill(); }
  function leaf(ctx, x, y, len, ang, hue, w) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.5, -len * (w || 0.34), len, 0); ctx.quadraticCurveTo(len * 0.5, len * (w || 0.34), 0, 0);
    ctx.fillStyle = A.grad(ctx, 0, -len * 0.3, 0, len * 0.3, [[0, hs(hue, 38, 46)], [1, hs(hue, 42, 32)]]); ctx.fill(); ink(ctx, 1);
    ctx.beginPath(); ctx.moveTo(1, 0); ctx.lineTo(len * 0.85, 0); ctx.strokeStyle = hs(hue, 30, 62, 0.8); ctx.lineWidth = 0.7; ctx.stroke(); ctx.restore();
  }
  // ---- 낱개 농산물 (중심 x,y 크기 s) ----
  var PROD = {
    0: function (ctx, x, y, s, r, hj) { // 사과
      var hue = 2 + hj; ctx.beginPath(); ctx.moveTo(x, y - s * 0.7); ctx.bezierCurveTo(x + s * 0.5, y - s * 1.05, x + s * 1.1, y - s * 0.4, x + s * 0.8, y + s * 0.25); ctx.bezierCurveTo(x + s * 0.6, y + s * 0.95, x + s * 0.2, y + s * 0.85, x, y + s * 0.78); ctx.bezierCurveTo(x - s * 0.2, y + s * 0.85, x - s * 0.6, y + s * 0.95, x - s * 0.8, y + s * 0.25); ctx.bezierCurveTo(x - s * 1.1, y - s * 0.4, x - s * 0.5, y - s * 1.05, x, y - s * 0.7);
      ctx.fillStyle = rg(ctx, x - s * 0.3, y - s * 0.3, s * 0.1, s * 1.2, hs(hue + 8, 55, 58), hs(hue, 52, 32)); ctx.fill(); ink(ctx, 1.1);
      ctx.beginPath(); ctx.moveTo(x, y - s * 0.62); ctx.quadraticCurveTo(x + s * 0.1, y - s * 1.0, x + s * 0.28, y - s * 1.15); ink(ctx, 1.1);
      ctx.fillStyle = "rgba(255,240,220,.55)"; ctx.beginPath(); ctx.ellipse(x - s * 0.42, y - s * 0.3, s * 0.13, s * 0.22, 0.5, 0, 6.3); ctx.fill();
      if (r() < 0.5) leaf(ctx, x + s * 0.2, y - s * 0.95, s * 0.7, -0.4, 100, 0.4);
    },
    1: function (ctx, x, y, s, r, hj) { // 오렌지
      ctx.beginPath(); ctx.arc(x, y, s * 0.92, 0, 6.3); ctx.fillStyle = rg(ctx, x - s * 0.3, y - s * 0.35, s * 0.1, s * 1.1, hs(32 + hj, 85, 62), hs(24 + hj, 80, 38)); ctx.fill(); ink(ctx, 1.1);
      ctx.fillStyle = "rgba(120,50,0,.28)"; for (var i = 0; i < 7; i++) { var a = r() * 6.3, d = r() * s * 0.7; ctx.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d, 1, 1); }
      ctx.fillStyle = "#4f6d2c"; ctx.beginPath(); ctx.arc(x + s * 0.05, y - s * 0.85, s * 0.17, 0, 6.3); ctx.fill();
      ctx.fillStyle = "rgba(255,245,220,.5)"; ctx.beginPath(); ctx.ellipse(x - s * 0.4, y - s * 0.35, s * 0.14, s * 0.2, 0.6, 0, 6.3); ctx.fill();
    },
    2: function (ctx, x, y, s, r, hj) { // 잎채소
      for (var i = -2; i <= 2; i++) leaf(ctx, x + i * s * 0.28, y + s * 0.7, s * (1.5 + r() * 0.5), -1.57 + i * 0.32, 95 + hj + r() * 22, 0.3);
    },
    3: function (ctx, x, y, s, r, hj) { // 무/래디시
      leaf(ctx, x, y, s * 1.3, -1.9, 100, 0.3); leaf(ctx, x, y, s * 1.3, -1.2, 110, 0.3);
      ctx.beginPath(); ctx.moveTo(x, y + s * 1.05); ctx.bezierCurveTo(x - s * 0.9, y + s * 0.5, x - s * 0.8, y - s * 0.5, x, y - s * 0.4); ctx.bezierCurveTo(x + s * 0.8, y - s * 0.5, x + s * 0.9, y + s * 0.5, x, y + s * 1.05);
      ctx.fillStyle = A.grad(ctx, x, y - s * 0.4, x, y + s, [[0, hs(345 + hj, 60, 52)], [0.7, hs(350 + hj, 50, 42)], [0.75, "#efe4d2"], [1, "#d9cdb6"]]); ctx.fill(); ink(ctx, 1.1);
    },
    4: function (ctx, x, y, s, r, hj) { // 배
      ctx.beginPath(); ctx.moveTo(x, y - s * 0.95); ctx.bezierCurveTo(x + s * 0.35, y - s * 0.95, x + s * 0.3, y - s * 0.3, x + s * 0.75, y + s * 0.1); ctx.bezierCurveTo(x + s * 1.05, y + s * 0.7, x + s * 0.3, y + s * 1.0, x, y + s * 0.95); ctx.bezierCurveTo(x - s * 0.3, y + s * 1.0, x - s * 1.05, y + s * 0.7, x - s * 0.75, y + s * 0.1); ctx.bezierCurveTo(x - s * 0.3, y - s * 0.3, x - s * 0.35, y - s * 0.95, x, y - s * 0.95);
      ctx.fillStyle = rg(ctx, x - s * 0.25, y, s * 0.1, s * 1.2, hs(68 + hj, 55, 62), hs(60 + hj, 50, 38)); ctx.fill(); ink(ctx, 1.1);
      ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y - s * 0.9); ctx.lineTo(x + s * 0.1, y - s * 1.3); ctx.stroke();
    },
    5: function (ctx, x, y, s, r, hj) { // 토마토
      ctx.beginPath(); ctx.ellipse(x, y, s * 1.0, s * 0.82, 0, 0, 6.3); ctx.fillStyle = rg(ctx, x - s * 0.3, y - s * 0.3, s * 0.1, s * 1.2, hs(8 + hj, 70, 55), hs(358 + hj, 65, 33)); ctx.fill(); ink(ctx, 1.1);
      ctx.fillStyle = "#4b6a2a"; ctx.beginPath(); for (var i = 0; i < 5; i++) { var a = i * 1.257 - 1.57; ctx.lineTo(x + Math.cos(a) * s * 0.5, y - s * 0.7 + Math.sin(a) * s * 0.2); ctx.lineTo(x + Math.cos(a + 0.6) * s * 0.18, y - s * 0.7); } ctx.fill(); ink(ctx, 0.8);
    },
    6: function (ctx, x, y, s, r, hj) { // 양배추
      ctx.beginPath(); ctx.arc(x, y, s * 1.05, 0, 6.3); ctx.fillStyle = rg(ctx, x - s * 0.3, y - s * 0.4, s * 0.1, s * 1.3, hs(92 + hj, 40, 66), hs(100 + hj, 38, 38)); ctx.fill(); ink(ctx, 1.2);
      ctx.strokeStyle = hs(100 + hj, 30, 28, 0.7); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x - s * 0.2, y, s * 0.7, -1.2, 1.6); ctx.stroke(); ctx.beginPath(); ctx.arc(x + s * 0.4, y + s * 0.1, s * 0.55, 1.8, 4.6); ctx.stroke();
    },
    7: function (ctx, x, y, s, r, hj) { // 레몬
      ctx.beginPath(); ctx.ellipse(x, y, s * 1.05, s * 0.78, -0.25, 0, 6.3); ctx.fillStyle = rg(ctx, x - s * 0.3, y - s * 0.3, s * 0.1, s * 1.2, hs(52 + hj, 85, 66), hs(46 + hj, 75, 42)); ctx.fill(); ink(ctx, 1.1);
      ctx.fillStyle = "rgba(255,250,210,.55)"; ctx.beginPath(); ctx.ellipse(x - s * 0.35, y - s * 0.25, s * 0.15, s * 0.2, 0.2, 0, 6.3); ctx.fill();
    }
  };
  var KIND_SETS = [[0, 0, 0, 5], [1, 1, 7, 1], [2, 6, 2, 2], [3, 3, 5, 3], [4, 4, 0, 4], [6, 6, 2, 6]];
  function mound(ctx, cx, topY, halfW, rows, s, kind, r) {
    for (var j = 0; j < rows; j++) {
      var y = topY + j * s * 0.95, off = (j % 2) * s * 0.9, step = s * 1.75;
      for (var x = -halfW + s + off; x <= halfW - s * 0.6; x += step) {
        var k = KIND_SETS[kind][Math.floor(r() * 4)], big = (k === 2) ? 1.0 : 1;
        PROD[k](ctx, cx + x + (r() - 0.5) * s * 0.4, y + (r() - 0.5) * s * 0.3 + (k === 2 ? -s * 0.2 : 0), s * 0.95 * big, r, ((r() - 0.5) * 14) | 0);
      }
    }
  }
  // 그림자(바닥)
  function shadow(ctx, w, h, a) { ctx.save(); ctx.fillStyle = "rgba(30,20,10," + (a || 0.28) + ")"; ctx.beginPath(); ctx.ellipse(0, 0, w, h, 0, 0, 6.3); ctx.fill(); ctx.restore(); }

  // ---------- 배경 ----------
  A.tpl.fruit = {
    bg: function (ctx, rc, p) {
      var x0 = rc.x, y0 = rc.y, W = rc.w, H = rc.h, r = A.rnd(p.seed || 7), wh = p.wall == null ? 40 : p.wall, gh = p.gh == null ? 30 : p.gh;
      ctx.save(); ctx.translate(x0, y0);
      // 뒷벽 (세로 판자 + 석회 얼룩)
      var HOR = 196;
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, HOR, [[0, hs(wh, 26, 40)], [1, hs(wh, 30, 62)]]); ctx.fillRect(0, 0, W, HOR);
      var pw = 26 + ((p.seed || 0) % 3) * 4;
      for (var x = 0; x < W; x += pw) {
        ctx.fillStyle = hs(wh + r() * 8 - 4, 24 + r() * 8, 50 + r() * 14, 0.35); ctx.fillRect(x, 0, pw, HOR);
        ctx.strokeStyle = "rgba(43,33,24,.55)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, HOR); ctx.stroke();
        ctx.strokeStyle = "rgba(43,33,24,.2)"; ctx.lineWidth = 0.8;
        for (var g = 0; g < 4; g++) { var gx = x + 3 + r() * (pw - 6), gy = r() * HOR; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.bezierCurveTo(gx + 2, gy + 14, gx - 2, gy + 30, gx + 1, gy + 50); ctx.stroke(); }
        if (r() < 0.35) { var ky = 70 + r() * 110; ctx.beginPath(); ctx.ellipse(x + pw / 2, ky, 2.5, 4, 0, 0, 6.3); ctx.fillStyle = "rgba(43,33,24,.35)"; ctx.fill(); }
      }
      A.grain(ctx, 0, 0, W, HOR, (p.seed || 1) + 3, 420, 0.07);
      // 선반 + 병/항아리 (벽에 걸린 배경 소품)
      var sy = 166;
      ctx.fillStyle = "rgba(30,20,10,.25)"; ctx.fillRect(0, sy + 5, W, 10);
      wood(ctx, 0, sy, W, 6, wh - 6, 32, 38, 91, 1, false);
      for (var q = 0, cx = 10; cx < W - 10; q++) {
        var kind = Math.floor(r() * 4), jw = 10 + r() * 8, jh = 12 + r() * 12, hu = Math.floor(r() * 360);
        if (kind < 2) { A.rrect(ctx, cx, sy - jh, jw, jh, 3); ctx.fillStyle = A.grad(ctx, cx, 0, cx + jw, 0, [[0, hs(hu, 26, 52)], [1, hs(hu, 30, 34)]]); ctx.fill(); ink(ctx, 1.2); A.rrect(ctx, cx + 1, sy - jh - 3, jw - 2, 4, 1); ctx.fillStyle = "#6b5338"; ctx.fill(); ink(ctx, 1); ctx.fillStyle = "rgba(255,245,225,.65)"; ctx.fillRect(cx + 2, sy - jh * 0.7, jw - 4, jh * 0.3); }
        else if (kind === 2) { var by = sy - jh; ctx.beginPath(); ctx.moveTo(cx + jw * 0.35, sy); ctx.lineTo(cx + jw * 0.35, by + 6); ctx.lineTo(cx + jw * 0.4, by); ctx.lineTo(cx + jw * 0.6, by); ctx.lineTo(cx + jw * 0.65, by + 6); ctx.lineTo(cx + jw * 0.65, sy); ctx.fillStyle = hs(hu, 25, 38); ctx.fill(); ink(ctx, 1.2); jw *= 0.6; }
        else { A.rrect(ctx, cx, sy - 12, jw + 8, 12, 2); ctx.fillStyle = hs(hu, 20, 44); ctx.fill(); ink(ctx, 1.2); jw += 8; }
        cx += jw + 6 + r() * 16;
      }
      // 걸린 자루/건조 양파 줄(벽 장식)
      // 바닥
      ctx.fillStyle = A.grad(ctx, 0, HOR, 0, H, [[0, hs(gh, 20, 46)], [1, hs(gh + 6, 26, 30)]]); ctx.fillRect(0, HOR, W, H - HOR);
      for (var rw = 0; rw < 9; rw++) { // 원근 포석
        var yy = HOR + Math.pow(rw / 8, 1.6) * (H - HOR) + 2, nh = 10 + rw * 3.6, xo = (rw % 2) * nh * 1.2, wd = 24 + rw * 8;
        ctx.strokeStyle = "rgba(25,18,12,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke();
        for (var sx = -xo; sx < W; sx += wd) { ctx.beginPath(); ctx.moveTo(sx, yy); ctx.lineTo(sx + (sx - 160) * 0.02, yy + nh); ctx.stroke(); if (r() < 0.4) { ctx.fillStyle = "rgba(255,240,210," + (r() * 0.1) + ")"; ctx.fillRect(sx + 2, yy + 2, wd - 4, nh * 0.4); } }
      }
      A.grain(ctx, 0, HOR, W, H - HOR, (p.seed || 1) + 9, 380, 0.09);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, HOR); ctx.lineTo(W, HOR); ctx.stroke();
      // 천막(차양) 아래 그림자
      var sh = ctx.createLinearGradient(0, 60, 0, 130); sh.addColorStop(0, "rgba(20,12,5,.5)"); sh.addColorStop(1, "rgba(20,12,5,0)"); ctx.fillStyle = sh; ctx.fillRect(0, 60, W, 70);
      // 천막 줄무늬 + 물결 가장자리
      var n = p.stripes || 9, sw = (W + 20) / n, c1 = p.c1 == null ? 8 : p.c1, c2 = p.c2 == null ? 40 : p.c2, edge = 58;
      for (var i = 0; i < n; i++) {
        var xa = -10 + i * sw, xb = xa + sw, col = i % 2 ? hs(c2, 34, 82) : hs(c1, 52, 40), col2 = i % 2 ? hs(c2, 30, 62) : hs(c1, 50, 28);
        ctx.beginPath(); ctx.moveTo(xa, -2); ctx.lineTo(xb, -2); ctx.lineTo(xb, edge); ctx.quadraticCurveTo((xa + xb) / 2, edge + 24, xa, edge); ctx.closePath();
        ctx.fillStyle = A.grad(ctx, 0, 0, 0, edge + 14, [[0, col2], [0.55, col], [1, col2]]); ctx.fill(); ink(ctx, 1.5);
        ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(20,12,5,.18)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xa + sw * 0.5, 0); ctx.lineTo(xa + sw * 0.5 + (r() - 0.5) * 4, edge + 16); ctx.stroke(); ctx.restore();
      }
      ctx.fillStyle = "rgba(255,240,200,.12)"; ctx.fillRect(0, 0, W, 6);
      // 지지대
      [4, W - 8].forEach(function (px) { wood(ctx, px, 0, 7, HOR + 40, 28, 30, 36, px + 5, 1, true); });
      var lg = ctx.createRadialGradient(W * 0.5, H * 0.45, 40, W * 0.5, H * 0.5, W * 0.8); lg.addColorStop(0, 'rgba(255,225,160,.14)'); lg.addColorStop(1, 'rgba(30,15,5,.28)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
  };

  // ---------- 물체 ----------
  var T = A.types;
  T.fruit_counter = function (ctx, o) { // 가판대 (원점: 앞면 바닥 중앙)
    var r = o.r, W = 2.4 * r, H = 0.82 * r, x = -W / 2;
    shadow(ctx, W * 0.56, r * 0.1, 0.3);
    wood(ctx, x, -H, W, H, 28, 38, 42, o.k, 3, false);
    for (var i = 1; i < 6; i++) { nail(ctx, x + W * i / 6, -H * 0.5); }
    ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.fillRect(x + 1, -H + 1, W - 2, 5);
    wood(ctx, x - 5, -H - 6, W + 10, 8, 30, 40, 52, o.k + 3, 1, false); // 상판
    // 앞면 가로 현수막 천(고정)
    ctx.save(); ctx.beginPath(); ctx.rect(x, -H + 8, W, H - 8); ctx.clip(); A.hatch(ctx, [x, -H, W, H], { alpha: 0.12, gap: 5 }); ctx.restore();
  };
  T.fruit_crate = function (ctx, o) { // 계단식 과일 상자 (원점: 바닥 중앙)
    var r = o.r, rn = A.rnd(o.k), hue = o.h, W = 1.9 * r, H = 0.58 * r, v = o.v || 0;
    shadow(ctx, W * 0.58, r * 0.09, 0.3);
    var paint = hs(hue, 36, 46);
    function box(cx, base, bw, bh, kind, sd) {
      var x = cx - bw / 2;
      // 뒤판 + 농산물 + 앞판
      ctx.fillStyle = hs(hue, 25, 22); ctx.fillRect(x + 2, base - bh - 4, bw - 4, 6);
      var sr = A.rnd(sd); ctx.save(); ctx.beginPath(); ctx.rect(x - 4, base - bh - 40, bw + 8, 40 + bh - 4); ctx.clip();
      mound(ctx, cx, base - bh - r * 0.28, bw / 2 + 2, 3, r * 0.17, kind, sr); ctx.restore();
      wood(ctx, x, base - bh, bw, bh, hue, 34, 44, sd, 2, false);
      ctx.fillStyle = hs(hue, 40, 58, 0.45); ctx.fillRect(x + 2, base - bh + 2, bw - 4, 3);
      nail(ctx, x + 4, base - bh + 5); nail(ctx, x + bw - 4, base - bh + 5); nail(ctx, x + 4, base - 5); nail(ctx, x + bw - 4, base - 5);
      // 라벨
      ctx.fillStyle = "#e9dcc0"; A.rrect(ctx, cx - bw * 0.12, base - bh * 0.72, bw * 0.24, bh * 0.44, 1.5); ctx.fill(); ink(ctx, 0.9);
    }
    var k1 = v % 6, k2 = (v + 1 + Math.floor(rn() * 4)) % 6;
    box(0.06 * W, -H * 0.95, W * 0.82, H, k2, o.k + 11); // 윗 단 (뒤)
    // 뒤 단 받침 나무
    box(0, 0, W, H, k1, o.k + 5);
    // 앞쪽 다리
    ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.fillRect(-W / 2, -3, W, 3);
  };
  T.fruit_basket = function (ctx, o) { // 바닥 광주리 (원점: 바닥 중앙)
    var r = o.r, rn = A.rnd(o.k), v = o.v || 0, w = 0.9 * r, h = 0.62 * r;
    shadow(ctx, w * 1.05, r * 0.14, 0.3);
    var hue = 32 + (o.h % 30);
    ctx.save(); ctx.beginPath(); ctx.rect(-w - 4, -h - r * 0.7, 2 * w + 8, r * 0.7 + 2); ctx.clip();
    mound(ctx, 0, -h - r * 0.05, w * 0.95, 2, r * 0.2, [0, 1, 4][v % 3] + (v > 2 ? 1 : 0), rn); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-w, -h); ctx.lineTo(-w * 0.78, 0); ctx.lineTo(w * 0.78, 0); ctx.lineTo(w, -h); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, -w, 0, w, 0, [[0, hs(hue, 45, 38)], [0.4, hs(hue, 50, 58)], [1, hs(hue, 45, 32)]]); ctx.fill(); ink(ctx, 1.6);
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(43,25,10,.45)"; ctx.lineWidth = 0.9;
    for (var i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-w, -h * i / 6); ctx.bezierCurveTo(-w * 0.3, -h * i / 6 + 3, w * 0.3, -h * i / 6 - 3, w, -h * i / 6); ctx.stroke(); }
    for (var j = -5; j <= 5; j++) { ctx.beginPath(); ctx.moveTo(j * w / 5.5, -h); ctx.lineTo(j * w / 7, 0); ctx.stroke(); } ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, -h, w, r * 0.07, 0, 0, 6.3); ctx.fillStyle = hs(hue, 40, 44); ctx.fill(); ink(ctx, 1.5);
    ctx.beginPath(); ctx.moveTo(-w, -h); ctx.bezierCurveTo(-w * 0.9, -h - r * 0.95, w * 0.9, -h - r * 0.95, w, -h); ink(ctx, 2.2);
    ctx.strokeStyle = hs(hue, 50, 62); ctx.lineWidth = 1; ctx.stroke();
  };
  T.fruit_sack = function (ctx, o) { // 자루 (감자/양파/곡식)
    var r = o.r, v = o.v || 0, rn = A.rnd(o.k), w = 0.62 * r, h = 1.0 * r, tone = [[34, 36, 60], [30, 30, 54], [48, 22, 62]][v % 3];
    shadow(ctx, w * 1.15, r * 0.12, 0.3);
    ctx.beginPath(); ctx.moveTo(-w * 0.8, 0); ctx.bezierCurveTo(-w * 1.3, -h * 0.4, -w * 1.1, -h * 0.75, -w * 0.5, -h * 0.88); ctx.lineTo(-w * 0.4, -h); ctx.quadraticCurveTo(-w * 0.2, -h * 1.1, 0, -h * 1.0); ctx.quadraticCurveTo(w * 0.3, -h * 1.1, w * 0.5, -h); ctx.lineTo(w * 0.52, -h * 0.88); ctx.bezierCurveTo(w * 1.1, -h * 0.75, w * 1.3, -h * 0.4, w * 0.8, 0); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, -w, 0, w, 0, [[0, hs(tone[0], tone[1], tone[2] - 12)], [0.4, hs(tone[0], tone[1], tone[2] + 6)], [1, hs(tone[0], tone[1], tone[2] - 16)]]); ctx.fill(); ink(ctx, 1.7);
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(43,25,10,.3)"; ctx.lineWidth = 0.7; for (var y = -h; y < 0; y += 3) { ctx.beginPath(); ctx.moveTo(-w * 1.3, y); ctx.lineTo(w * 1.3, y + (rn() - 0.5) * 1.5); ctx.stroke(); }
    ctx.fillStyle = "rgba(255,240,200,.18)"; ctx.fillRect(-w * 0.5, -h, w * 0.4, h); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-w * 0.5, -h * 0.86); ctx.quadraticCurveTo(0, -h * 0.78, w * 0.5, -h * 0.86); ink(ctx, 2); ctx.strokeStyle = "#8b6a3c"; ctx.lineWidth = 1.6; ctx.stroke();
    // 내용물이 입구로 살짝
    ctx.save(); ctx.beginPath(); ctx.rect(-w, -h * 1.6, 2 * w, h * 0.78); ctx.clip();
    var off = [-0.25, 0.15, 0.4]; for (var i = 0; i < 3; i++) { if (v === 2) { ctx.fillStyle = hs(44, 50, 68 - i * 4); ctx.beginPath(); ctx.ellipse(-w * 0.3 + i * w * 0.3, -h * 1.0, w * 0.4, h * 0.14, 0, 0, 6.3); ctx.fill(); ink(ctx, 0.9); } else PROD[v === 0 ? 6 : 1 + 0](ctx, off[i] * w * 1.6, -h * 0.98 + (i % 2) * 3, r * 0.17, rn, v === 0 ? -50 : 0); } ctx.restore();
  };
  T.fruit_pile = function (ctx, o) { // 수박/호박/양배추 더미 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, rn = A.rnd(o.k); shadow(ctx, r * 1.05, r * 0.15, 0.32);
    function melon(x, y, s) {
      if (v === 0) { ctx.beginPath(); ctx.ellipse(x, y, s * 1.15, s, 0, 0, 6.3); ctx.fillStyle = rg(ctx, x - s * 0.3, y - s * 0.4, s * 0.1, s * 1.4, hs(120, 38, 46), hs(130, 40, 22)); ctx.fill(); ink(ctx, 1.5);
        ctx.save(); ctx.clip(); ctx.strokeStyle = hs(135, 40, 18, 0.7); ctx.lineWidth = 2; for (var i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(x + i * s * 0.3, y - s); ctx.quadraticCurveTo(x + i * s * 0.5, y, x + i * s * 0.3, y + s); ctx.stroke(); } ctx.restore(); }
      else if (v === 1) { ctx.beginPath(); ctx.ellipse(x, y, s * 1.2, s * 0.9, 0, 0, 6.3); ctx.fillStyle = rg(ctx, x - s * 0.3, y - s * 0.4, s * 0.1, s * 1.4, hs(30, 85, 58), hs(22, 78, 34)); ctx.fill(); ink(ctx, 1.5);
        ctx.strokeStyle = "rgba(100,40,0,.5)"; ctx.lineWidth = 1; for (var j = -2; j <= 2; j++) { ctx.beginPath(); ctx.moveTo(x, y - s * 0.88); ctx.quadraticCurveTo(x + j * s * 0.7, y, x, y + s * 0.88); ctx.stroke(); }
        ctx.fillStyle = "#5a4a28"; ctx.fillRect(x - 2, y - s * 1.15, 4, s * 0.3); ink(ctx, 1); }
      else PROD[6](ctx, x, y, s * 1.05, rn, 0);
    }
    var s = r * 0.42;
    melon(-s * 1.2, -s * 0.9, s); melon(s * 1.25, -s * 0.95, s * 0.95); melon(0, -s * 0.92, s * 1.0); melon(-s * 0.6, -s * 2.4, s * 0.92); melon(s * 0.7, -s * 2.35, s * 0.9);
    ctx.strokeStyle = INK; ctx.lineWidth = 0;
  };
  T.fruit_sign = function (ctx, o) { // 손글씨 작은 푯말 (원점: 꽂힌 바닥)
    var r = o.r, v = o.v || 0, txt = ["APPLE", "FRESH", "SALE!", "2.5", "PEAR", "HOT 3"][v % 6], hue = o.h, rot = ((o.k % 7) - 3) * 0.025;
    ctx.fillStyle = "#6b4d2c"; ctx.fillRect(-1.5, -r * 0.55, 3, r * 0.6); ink(ctx, 1);
    ctx.save(); ctx.translate(0, -r * 0.75); ctx.rotate(rot);
    var w = r * 1.1, h = r * 0.62; A.rrect(ctx, -w / 2, -h / 2, w, h, 3); ctx.fillStyle = hs(hue, 40, 80); ctx.fill(); ink(ctx, 1.6);
    A.rrect(ctx, -w / 2 + 2.5, -h / 2 + 2.5, w - 5, h - 5, 2); ctx.strokeStyle = hs(hue, 55, 38); ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = hs(hue + 180, 50, 24); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "bold " + Math.max(8, r * 0.27) + "px 'IPAGothic','Noto Sans',sans-serif"; ctx.fillText(txt, 0, 1);
    ctx.restore();
  };
  A.info.fruit_sign = { noflip: true };
  T.fruit_board = function (ctx, o) { // 매달린 가격판 (원점: 판 아래쪽 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, w = 1.5 * r, h = 1.0 * r, sway = ((o.k % 5) - 2) * 0.012;
    ctx.save(); ctx.rotate(sway);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.beginPath(); var hg = o.hang || 40; ctx.moveTo(-w * 0.35, -h); ctx.lineTo(-w * 0.35, -h - hg); ctx.moveTo(w * 0.35, -h); ctx.lineTo(w * 0.35, -h - hg); ctx.stroke();
    wood(ctx, -w / 2, -h, w, h, hue, 30, 28, o.k, 1, false);
    ctx.fillStyle = hs(hue, 18, 22); ctx.fillRect(-w / 2 + 3, -h + 3, w - 6, h - 6);
    ctx.strokeStyle = "rgba(240,230,205,.75)"; ctx.lineWidth = 1; ctx.strokeRect(-w / 2 + 5, -h + 5, w - 10, h - 10);
    ctx.fillStyle = "rgba(240,232,210,.92)"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; var fs = Math.max(7, r * 0.2); ctx.font = "bold " + fs + "px 'IPAGothic','Noto Sans',sans-serif";
    var rows = [["APPLE", "3.0"], ["PEAR", "2.5"], ["RADISH", "1.0"]], rows2 = [["ONION", "0.8"], ["KALE", "1.2"], ["PLUM", "4.0"]], rows3 = [["MELON", "7"], ["LEMON", "2"], ["PEACH", "5"]];
    var R = [rows, rows2, rows3][v % 3];
    for (var i = 0; i < 3; i++) { var y = -h + h * (0.28 + i * 0.26); ctx.textAlign = "left"; ctx.fillText(R[i][0], -w / 2 + 8, y); ctx.textAlign = "right"; ctx.fillText(R[i][1], w / 2 - 8, y); ctx.strokeStyle = "rgba(240,230,205,.35)"; ctx.setLineDash([2, 2]); ctx.beginPath(); ctx.moveTo(-w / 2 + 8, y + fs * 0.7); ctx.lineTo(w / 2 - 8, y + fs * 0.7); ctx.stroke(); ctx.setLineDash([]); }
    ctx.restore();
  };
  A.info.fruit_board = { noflip: true };
  T.fruit_scale = function (ctx, o) { // 매달린 저울 (원점: 아래 접시 바닥)
    var r = o.r, v = o.v || 0, hue = 40 + ((o.h % 40) - 20), brass = function (l) { return hs(hue, 60, l); };
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -r * 2.2); ctx.lineTo(0, -r * 1.95); ctx.stroke(); // 고리 줄
    ctx.beginPath(); ctx.arc(0, -r * 1.9, 3, 0, 6.3); ink(ctx, 1.5);
    // 눈금판
    var dy = -r * 1.5; ctx.beginPath(); ctx.arc(0, dy, r * 0.28, 0, 6.3); ctx.fillStyle = "#efe4c8"; ctx.fill(); ink(ctx, 1.6);
    ctx.strokeStyle = INK; ctx.lineWidth = 0.8; for (var i = 0; i < 12; i++) { var a = i * 0.5236; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.2, dy + Math.sin(a) * r * 0.2); ctx.lineTo(Math.cos(a) * r * 0.25, dy + Math.sin(a) * r * 0.25); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(0, dy); ctx.lineTo(Math.cos(1 + v) * r * 0.2, dy + Math.sin(1 + v) * r * 0.2); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.rect(-r * 0.07, -r * 1.85, r * 0.14, r * 0.12); ctx.fillStyle = brass(40); ctx.fill(); ink(ctx, 1.2);
    ctx.beginPath(); ctx.arc(0, -r * 1.2, r * 0.14, 0, 6.3); ctx.fillStyle = brass(46); ctx.fill(); ink(ctx, 1.4);
    // 쇠사슬 + 접시
    ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 0.55); ctx.lineTo(0, -r * 1.08); ctx.lineTo(r * 0.5, -r * 0.55); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.setLineDash([2, 1.5]); ctx.stroke(); ctx.setLineDash([]);
    // 접시 위 내용물
    var rn = A.rnd(o.k); if (v === 1) { PROD[0](ctx, -r * 0.2, -r * 0.62, r * 0.17, rn, 0); PROD[1](ctx, r * 0.2, -r * 0.62, r * 0.17, rn, 0); }
    ctx.beginPath(); ctx.moveTo(-r * 0.62, -r * 0.5); ctx.quadraticCurveTo(0, r * 0.05, r * 0.62, -r * 0.5); ctx.closePath(); ctx.fillStyle = A.grad(ctx, -r * 0.6, 0, r * 0.6, 0, [[0, brass(36)], [0.4, brass(66)], [1, brass(32)]]); ctx.fill(); ink(ctx, 1.6);
    ctx.beginPath(); ctx.ellipse(0, -r * 0.5, r * 0.62, r * 0.07, 0, 0, 6.3); ctx.fillStyle = brass(54); ctx.fill(); ink(ctx, 1.4);
  };
  T.fruit_bunting = function (ctx, o) { // 깃발 줄 (원점: 줄 가운데 늘어진 지점)
    var r = o.r, v = o.v || 0, n = 6, rn = A.rnd(o.k);
    ctx.beginPath(); ctx.moveTo(-r * 1.6, -r * 0.35); ctx.quadraticCurveTo(0, r * 0.18, r * 1.6, -r * 0.35); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
    for (var i = 0; i < n; i++) {
      var t = (i + 0.5) / n, x = -r * 1.6 + t * r * 3.2, y = -r * 0.35 + (r * 0.53) * 4 * t * (1 - t) * 0.5 + 0;
      var yy = (1 - t) * (1 - t) * -r * 0.35 + 2 * t * (1 - t) * r * 0.18 + t * t * -r * 0.35;
      var hue = (o.h + (i % 3) * 50 + (v ? i * 20 : 0)) % 360, w = r * 0.28;
      ctx.beginPath(); if (v === 1) { ctx.arc(x, yy + w * 0.8, w * 0.8, 0, 6.3); } else { ctx.moveTo(x - w, yy); ctx.lineTo(x + w, yy); ctx.lineTo(x, yy + w * 2); ctx.closePath(); }
      ctx.fillStyle = hs(hue, 48, 50 + rn() * 8); ctx.fill(); ink(ctx, 1.2);
    }
  };
  A.info.fruit_bunting = { noflip: false };
  // 기타: 벽에 걸린 양파 줄/고양이 대신 작은 화분
  T.fruit_pot = function (ctx, o) { // 화분
    var r = o.r, v = o.v || 0, rn = A.rnd(o.k); shadow(ctx, r * 0.6, r * 0.09, 0.3);
    ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.7); ctx.lineTo(-r * 0.28, 0); ctx.lineTo(r * 0.28, 0); ctx.lineTo(r * 0.4, -r * 0.7); ctx.closePath(); ctx.fillStyle = A.grad(ctx, -r * 0.4, 0, r * 0.4, 0, [[0, hs(18, 50, 36)], [0.4, hs(20, 55, 52)], [1, hs(16, 50, 30)]]); ctx.fill(); ink(ctx, 1.5);
    ctx.fillStyle = hs(18, 45, 42); A.rrect(ctx, -r * 0.45, -r * 0.82, r * 0.9, r * 0.16, 2); ctx.fill(); ink(ctx, 1.4);
    for (var i = 0; i < 7; i++) leaf(ctx, (rn() - 0.5) * r * 0.4, -r * 0.8, r * (0.55 + rn() * 0.4), -1.57 + (rn() - 0.5) * 2.2, 95 + rn() * 25, 0.3);
    if (v === 1) for (var j = 0; j < 3; j++) { var a = -1.57 + (j - 1) * 0.7; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.55, -r * 0.8 + Math.sin(a) * r * 0.55, r * 0.09, 0, 6.3); ctx.fillStyle = hs(o.h, 60, 55); ctx.fill(); ink(ctx, 1); }
  };
})();
