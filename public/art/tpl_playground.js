/* 템플릿 playground: 동네 어린이 놀이터. 물체 접두어 pg_ */
(function () {
  var A = ART, INK = A.INK, hs = A.hs;
  var FONT = "bold 8px 'IPAGothic', 'Noto Sans', 'DejaVu Sans', sans-serif";
  function ink(ctx, lw) { ctx.lineWidth = lw || 1.5; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function rg(ctx, x, y, r0, r1, c0, c1) { var g = ctx.createRadialGradient(x, y, r0, x, y, r1); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; }
  function shadow(ctx, w, h, a) { ctx.save(); ctx.fillStyle = "rgba(30,25,10," + (a || 0.28) + ")"; ctx.beginPath(); ctx.ellipse(0, 0, w, h, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  function wood(ctx, x, y, w, h, hue, sat, lig, seed, nplank, vert) {
    var r = A.rnd(seed);
    ctx.save(); A.rrect(ctx, x, y, w, h, 1.5); ctx.clip();
    ctx.fillStyle = A.grad(ctx, x, y, x, y + h, [[0, hs(hue, sat, lig + 8)], [1, hs(hue, sat + 4, lig - 8)]]); ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = hs(hue, sat + 10, lig - 22, 0.5); ctx.lineWidth = 0.7;
    for (var i = 0; i < 6; i++) { var gx = x + r() * w, gy = y + r() * h; ctx.beginPath(); if (vert) { ctx.moveTo(gx, gy); ctx.bezierCurveTo(gx + 1.5, gy + 5, gx - 1.5, gy + 9, gx + 1, gy + 14 + r() * 6); } else { ctx.moveTo(gx, gy); ctx.bezierCurveTo(gx + 6, gy + 1, gx + 10, gy - 1, gx + 14 + r() * 10, gy + 0.4); } ctx.stroke(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 0.9;
    for (var j = 1; j < nplank; j++) { ctx.beginPath(); if (vert) { ctx.moveTo(x + w * j / nplank, y); ctx.lineTo(x + w * j / nplank, y + h); } else { ctx.moveTo(x, y + h * j / nplank); ctx.lineTo(x + w, y + h * j / nplank); } ctx.stroke(); }
    ctx.restore(); A.rrect(ctx, x, y, w, h, 1.5); ink(ctx, 1.4);
  }
  function nail(ctx, x, y) { ctx.fillStyle = "#3a2e22"; ctx.beginPath(); ctx.arc(x, y, 0.8, 0, 6.3); ctx.fill(); }
  // 잎뭉치(나무/덤불): blobs=[[x,y,rad]]. 바깥 윤곽만 잉크선, 안쪽은 명암+잎무늬+햇빛 얼룩
  function foliage(ctx, blobs, hue, lig, seed, dapple) {
    var r = A.rnd(seed), i, b;
    blobs = blobs.slice().sort(function (a, c) { return a[1] - c[1]; });
    ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.lineJoin = "round";
    for (i = 0; i < blobs.length; i++) { b = blobs[i]; ctx.beginPath(); ctx.arc(b[0], b[1], b[2], 0, 6.3); ctx.fill(); ctx.stroke(); }
    for (i = 0; i < blobs.length; i++) {
      b = blobs[i]; var hh = hue + (r() - 0.5) * 14, bl = lig + (r() - 0.5) * 6;
      ctx.beginPath(); ctx.arc(b[0], b[1], b[2], 0, 6.3);
      ctx.fillStyle = rg(ctx, b[0] - b[2] * 0.35, b[1] - b[2] * 0.4, b[2] * 0.1, b[2] * 1.15, hs(hh + 6, 42, bl + 16), hs(hh - 4, 46, bl - 11)); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(b[0], b[1], b[2], 0, 6.3); ctx.clip();
      ctx.strokeStyle = hs(hh - 8, 50, bl - 18, 0.45); ctx.lineWidth = b[2] * 0.3; ctx.beginPath(); ctx.arc(b[0] + b[2] * 0.15, b[1] + b[2] * 0.2, b[2] * 0.95, 0.1, 2.3); ctx.stroke();
      ctx.strokeStyle = hs(hh - 10, 40, bl - 20, 0.5); ctx.lineWidth = 0.9;
      for (var k = 0; k < 7; k++) { var lx = b[0] + (r() - 0.5) * b[2] * 1.5, ly = b[1] + (r() - 0.3) * b[2] * 1.4, ls = 2 + r() * 2.5; ctx.beginPath(); ctx.moveTo(lx - ls, ly); ctx.quadraticCurveTo(lx, ly + ls * 0.9, lx + ls, ly); ctx.stroke(); }
      if (dapple) { ctx.fillStyle = hs(hh + 24, 70, 78, 0.35); for (k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(b[0] - b[2] * 0.3 + r() * b[2] * 0.7, b[1] - b[2] * 0.45 + r() * b[2] * 0.6, 1.5 + r() * 3, 1 + r() * 2, r() * 3, 0, 6.3); ctx.fill(); } }
      ctx.restore();
    }
  }
  function ring(ctx, cx, cy, R, rn, n, vs) { // 둥근 수관 블롭 배치
    var bl = [], i, a, d;
    for (i = 0; i < n; i++) { a = i / n * 6.283 + rn() * 0.4; d = R * (0.55 + rn() * 0.3); bl.push([cx + Math.cos(a) * d * 1.1, cy + Math.sin(a) * d * (vs || 0.85), R * (0.34 + rn() * 0.14)]); }
    for (i = 0; i < Math.ceil(n * 0.6); i++) { a = rn() * 6.283; d = R * rn() * 0.4; bl.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8 - R * 0.1, R * (0.4 + rn() * 0.15)]); }
    return bl;
  }
  function tube(ctx, x0, y0, x1, y1, w, col) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = INK; ctx.lineWidth = w + 2.2; ctx.lineCap = "round"; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = w * 0.3; ctx.beginPath(); ctx.moveTo(x0 - w * 0.2, y0); ctx.lineTo(x1 - w * 0.2, y1); ctx.stroke(); }

  // ---------- 배경 ----------
  A.tpl.playground = {
    bg: function (ctx, rc, p) {
      var W = 320, H = 320, HOR = 106, r = A.rnd(p.seed || 5), i, x, y;
      ctx.save(); ctx.translate(rc.x, rc.y);
      if (p.m) { ctx.translate(W, 0); ctx.scale(-1, 1); }
      var sk = p.sky == null ? 205 : p.sky, gh = p.gh == null ? 92 : p.gh, br = p.brick == null ? 14 : p.brick;
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, HOR, [[0, hs(sk, 46, 74)], [1, hs(sk - 10, 40, 92)]]); ctx.fillRect(0, 0, W, HOR);
      var sg = ctx.createRadialGradient(p.sx || 240, 6, 6, p.sx || 240, 6, 140); sg.addColorStop(0, "rgba(255,246,200,.7)"); sg.addColorStop(1, "rgba(255,246,200,0)"); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, HOR);
      for (i = 0; i < 3; i++) { var cx = 30 + r() * 260, cy = 14 + r() * 30, s = 0.7 + r() * 0.6; ctx.fillStyle = "rgba(255,255,255,.85)"; for (var q = 0; q < 5; q++) { ctx.beginPath(); ctx.ellipse(cx + (q - 2) * 11 * s, cy + (q % 2) * -3 * s, 13 * s, 7 * s + (q % 3) * 2 * s, 0, 0, 6.3); ctx.fill(); } }
      // 뒤편 아파트(벽돌) 건물
      x = -10;
      while (x < W) {
        var bw = 46 + r() * 34, bh = 54 + r() * 30, bhue = br + (r() - 0.5) * 24, by0 = HOR - bh;
        ctx.fillStyle = A.grad(ctx, 0, by0, 0, HOR, [[0, hs(bhue, 32, 54)], [1, hs(bhue, 30, 42)]]); ctx.fillRect(x, by0, bw, bh + 6);
        ctx.strokeStyle = "rgba(43,33,24,.18)"; ctx.lineWidth = 0.6; for (y = by0 + 4; y < HOR; y += 5) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + bw, y); ctx.stroke(); }
        for (var wy = by0 + 8; wy < HOR - 14; wy += 17) for (var wx = x + 7; wx < x + bw - 12; wx += 15) {
          ctx.fillStyle = r() < 0.3 ? hs(48, 70, 76) : hs(sk, 26, 68); ctx.fillRect(wx, wy, 8, 11); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(wx, wy, 8, 11);
          ctx.fillStyle = "#e9dcc0"; ctx.fillRect(wx - 1, wy + 11, 10, 2); ctx.beginPath(); ctx.moveTo(wx + 4, wy); ctx.lineTo(wx + 4, wy + 11); ctx.stroke();
          if (r() < 0.25) { ctx.fillStyle = hs(r() * 360, 50, 70, 0.85); ctx.fillRect(wx + 1, wy + 1, 6, 4); }
        }
        ctx.fillStyle = hs(bhue - 6, 20, 30); ctx.fillRect(x - 2, by0 - 4, bw + 4, 5); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.strokeRect(x, by0 - 4, bw, bh + 10); x += bw + r() * 4;
      }
      // 울타리 뒤 생울타리/나무띠
      for (x = -8; x < W + 10; x += 12) { var tr = 12 + r() * 8; ctx.beginPath(); ctx.arc(x, HOR + 2, tr, 3.14, 6.3); ctx.fillStyle = hs(gh + r() * 16, 34, 30 + r() * 10); ctx.fill(); ctx.strokeStyle = "rgba(20,25,10,.6)"; ctx.lineWidth = 1.2; ctx.stroke(); }
      ctx.fillStyle = hs(gh + 4, 34, 26); ctx.fillRect(0, HOR + 1, W, 16);
      // 땅(놀이터 바닥 모래/우드칩)
      var gt = p.sand == null ? 36 : p.sand;
      ctx.fillStyle = A.grad(ctx, 0, HOR, 0, H, [[0, hs(gt, 26, 66)], [0.5, hs(gt, 30, 60)], [1, hs(gt - 2, 32, 52)]]); ctx.fillRect(0, HOR + 12, W, H - HOR);
      // 풀밭 (좌우 가장자리 + 앞쪽 오른쪽)
      function lawn(x0, y0, x1, y1, bump) { ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0, y0); for (var t = 0; t <= 1.001; t += 0.1) ctx.quadraticCurveTo(x0 + (x1 - x0) * (t - 0.05), y0 + (r() - 0.5) * bump, x0 + (x1 - x0) * t, y0 + (r() - 0.5) * bump * 0.4); ctx.lineTo(x1, y1); ctx.closePath(); ctx.fillStyle = A.grad(ctx, 0, y0, 0, y1, [[0, hs(gh, 32, 52)], [1, hs(gh, 38, 40)]]); ctx.fill(); ctx.strokeStyle = "rgba(43,33,24,.45)"; ctx.lineWidth = 1.2; ctx.stroke(); }
      lawn(0, HOR + 20, W, HOR + 42, 8);
      lawn(188, 246, W, H, 10);
      // 우드칩/모래 질감
      A.grain(ctx, 0, HOR + 14, W, H - HOR, (p.seed || 1) + 3, 520, 0.1);
      for (i = 0; i < 80; i++) { x = r() * W; y = HOR + 46 + r() * (H - HOR - 46); ctx.fillStyle = hs(gt - 4 + r() * 10, 30, 36 + r() * 18, 0.65); ctx.beginPath(); ctx.ellipse(x, y, 1.4 + r() * 1.8, 0.7 + r() * 0.8, r() * 3, 0, 6.3); ctx.fill(); }
      // 잔디 터치
      for (i = 0; i < 70; i++) { x = r() * W; y = HOR + 20 + r() * (H - HOR - 20); if (!(y < HOR + 44 || (x > 188 && y > 248))) continue; ctx.strokeStyle = hs(gh + (r() - 0.5) * 20, 40, 22 + r() * 14, 0.8); ctx.lineWidth = 0.9; var gs = 2 + (y - HOR) / 40; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - gs * 0.4, y - gs); ctx.moveTo(x, y); ctx.lineTo(x + gs * 0.5, y - gs * 1.1); ctx.stroke(); }
      // 보도블록 길 (울타리 문에서 앞쪽으로)
      var gx = p.gate == null ? 150 : p.gate;
      ctx.save(); ctx.beginPath(); ctx.moveTo(gx - 14, HOR + 16); ctx.lineTo(gx + 14, HOR + 16); ctx.lineTo(gx + 40, H); ctx.lineTo(gx - 40, H); ctx.closePath(); ctx.clip();
      ctx.fillStyle = hs(30, 8, 72); ctx.fillRect(0, HOR, W, H);
      for (var rw = 0; rw < 9; rw++) { var yy = HOR + 16 + Math.pow(rw / 9, 1.5) * (H - HOR - 16), nh = 8 + rw * 3.2, wd = 18 + rw * 5; ctx.strokeStyle = "rgba(43,33,24,.45)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); for (var sx = (rw % 2) * wd / 2; sx < W; sx += wd) { ctx.beginPath(); ctx.moveTo(sx, yy); ctx.lineTo(sx, yy + nh); ctx.stroke(); if (r() < 0.3) { ctx.fillStyle = "rgba(255,255,240,.15)"; ctx.fillRect(sx + 1, yy + 1, wd - 2, nh * 0.4); } } }
      // 땅따먹기 분필
      ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1.3; var hy = 238, hw0 = 12;
      for (i = 0; i < 4; i++) { ctx.strokeRect(gx - hw0 + (i % 2 ? 0 : 0), hy + i * 14, hw0 * 2, 12); }
      ctx.restore();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(gx - 14, HOR + 16); ctx.lineTo(gx - 40, H); ctx.moveTo(gx + 14, HOR + 16); ctx.lineTo(gx + 40, H); ctx.stroke();
      // 나무 울타리 (문 열린 부분 제외)
      var fy = HOR + 12;
      for (x = 2; x < W; x += 12) {
        if (x > gx - 16 && x < gx + 14) continue;
        var ph = 26 + (r() - 0.5) * 3, fc = hs(p.fence == null ? 38 : p.fence, p.fsat == null ? 40 : p.fsat, 58 + (r() - 0.5) * 8);
        ctx.beginPath(); ctx.moveTo(x, fy); ctx.lineTo(x, fy - ph + 4); ctx.lineTo(x + 4.5, fy - ph); ctx.lineTo(x + 9, fy - ph + 4); ctx.lineTo(x + 9, fy); ctx.closePath(); ctx.fillStyle = A.grad(ctx, x, 0, x + 9, 0, [[0, fc], [1, hs(p.fence == null ? 38 : p.fence, 38, 40)]]); ctx.fill(); ink(ctx, 1.2);
        ctx.strokeStyle = "rgba(43,25,10,.3)"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(x + 3, fy - ph + 6); ctx.lineTo(x + 3.5, fy - 4); ctx.stroke();
      }
      ctx.fillStyle = hs(p.fence == null ? 38 : p.fence, 38, 36); ctx.fillRect(0, fy - 18, W, 4); ctx.fillRect(0, fy - 7, W, 4); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(0, fy - 18, W, 4); ctx.strokeRect(0, fy - 7, W, 4);
      [gx - 18, gx + 16].forEach(function (px) { wood(ctx, px, fy - 36, 5, 40, 30, 32, 36, px, 1, true); ctx.beginPath(); ctx.arc(px + 2.5, fy - 37, 3.2, 0, 6.3); ctx.fillStyle = "#cdbf9a"; ctx.fill(); ink(ctx, 1); });
      ctx.fillStyle = "rgba(25,20,5,.2)"; ctx.fillRect(0, fy, W, 6);
      // 햇빛 얼룩 / 비네트
      for (i = 0; i < 10; i++) { ctx.fillStyle = "rgba(255,248,190," + (0.06 + r() * 0.06) + ")"; ctx.beginPath(); ctx.ellipse(r() * W, HOR + 30 + r() * (H - HOR - 30), 14 + r() * 24, 5 + r() * 7, 0, 0, 6.3); ctx.fill(); }
      var lg = ctx.createRadialGradient(W * 0.5, H * 0.45, 70, W * 0.5, H * 0.5, W * 0.85); lg.addColorStop(0, "rgba(255,235,170,.06)"); lg.addColorStop(1, "rgba(25,30,10,.26)"); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
  };

  // ---------- 물체 ----------
  var T = A.types;
  T.pg_tree = function (ctx, o) {
    var r = o.r, rn = A.rnd(o.k), v = o.v || 0, i;
    ctx.save(); ctx.fillStyle = "rgba(20,30,10,.26)"; ctx.beginPath(); ctx.ellipse(r * 0.3, r * 0.04, r * 1.2, r * 0.2, 0, 0, 6.3); ctx.fill(); ctx.restore();
    var tw = r * 0.2, th = r * 1.2;
    ctx.beginPath(); ctx.moveTo(-tw * 1.6, 2); ctx.quadraticCurveTo(-tw * 0.9, -th * 0.2, -tw * 0.55, -th * 0.5); ctx.lineTo(-tw * 0.4, -th * 1.2); ctx.lineTo(tw * 0.4, -th * 1.2); ctx.quadraticCurveTo(tw * 0.6, -th * 0.8, tw * 0.6, -th * 0.5); ctx.quadraticCurveTo(tw * 1.0, -th * 0.2, tw * 1.8, 2); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, -tw * 1.5, 0, tw * 1.8, 0, [[0, hs(28, 28, 44)], [0.45, hs(30, 30, 33)], [1, hs(26, 34, 20)]]); ctx.fill(); ink(ctx, 1.8);
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(25,15,8,.55)"; ctx.lineWidth = 1; for (i = 0; i < 8; i++) { var bx2 = -tw * 1.3 + rn() * tw * 2.8, by = -th * 1.1 + rn() * th; ctx.beginPath(); ctx.moveTo(bx2, by); ctx.bezierCurveTo(bx2 + 2, by + 8, bx2 - 2, by + 16, bx2 + 1, by + 24 + rn() * 12); ctx.stroke(); } ctx.restore();
    var cy = -th - r * 0.5, R = r * 1.1, bl = ring(ctx, 0, cy, R * 0.95, rn, 9, 0.8);
    foliage(ctx, bl, o.h, (o.l || 50) - 6, o.k + 7, true);
  };
  T.pg_slide = function (ctx, o) { // 미끄럼틀 (원점: 바닥 중앙). 사다리는 왼쪽, 미끄럼은 오른쪽
    var r = o.r, v = o.v || 0, hue = o.h, platY = -r * 1.15, i;
    shadow(ctx, r * 1.3, r * 0.14, 0.3);
    var frame = hs(o.h2, 50, 46);
    // 뒤 기둥
    tube(ctx, -r * 0.55, platY, -r * 0.55, -3, 4.5, frame); tube(ctx, -r * 0.05, platY, -r * 0.05, -3, 4.5, frame);
    // 사다리
    var lx0 = -r * 0.78, lx1 = -r * 0.5;
    tube(ctx, lx0, -2, lx0 + r * 0.15, platY, 4, "#cfa44a"); tube(ctx, lx1 + 4, -2, lx1 + r * 0.18, platY, 4, "#cfa44a");
    for (i = 1; i < 6; i++) { var t = i / 6.3; tube(ctx, lx0 + r * 0.15 * t + 1, -2 + (platY + 2) * t, lx1 + 4 + (r * 0.18 - 4 + (lx1 - lx0 - 4) * 0 + 0) * t, -2 + (platY + 2) * t, 2.6, "#e2c27a"); }
    // 지붕/난간
    A.rrect(ctx, -r * 0.62, platY - 3, r * 0.64, 5, 1.5); ctx.fillStyle = "#d9b868"; ctx.fill(); ink(ctx, 1.4);
    if (v === 1) { // 지붕
      tube(ctx, -r * 0.58, platY, -r * 0.58, platY - r * 0.6, 3, frame); tube(ctx, -r * 0.02, platY, -r * 0.02, platY - r * 0.6, 3, frame);
      ctx.beginPath(); ctx.moveTo(-r * 0.72, platY - r * 0.56); ctx.lineTo(-r * 0.3, platY - r * 0.9); ctx.lineTo(r * 0.12, platY - r * 0.56); ctx.closePath(); ctx.fillStyle = hs(o.h, 56, 50); ctx.fill(); ink(ctx, 1.5);
      ctx.beginPath(); ctx.moveTo(-r * 0.3, platY - r * 0.9); ctx.lineTo(-r * 0.3, platY - r * 0.56); ink(ctx, 0.9);
    } else { tube(ctx, -r * 0.6, platY - 2, -r * 0.6, platY - r * 0.45, 3, frame); tube(ctx, -r * 0.6, platY - r * 0.45, -r * 0.05, platY - r * 0.45, 3, frame); tube(ctx, -r * 0.05, platY - 2, -r * 0.05, platY - r * 0.45, 3, frame); }
    // 미끄럼 판
    var sx0 = -r * 0.02, sx1 = r * 1.2;
    ctx.beginPath(); ctx.moveTo(sx0, platY - 3); ctx.bezierCurveTo(sx0 + r * 0.5, platY + r * 0.05, sx1 - r * 0.2, -r * 0.45, sx1, -r * 0.14); ctx.lineTo(sx1 + 3, -r * 0.02); ctx.bezierCurveTo(sx1 - r * 0.2, -r * 0.3, sx0 + r * 0.5, platY + r * 0.35, sx0, platY + 8); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, 0, platY, 0, 0, [[0, hs(hue, 24, 78)], [1, hs(hue, 26, 58)]]); ctx.fill(); ink(ctx, 1.7);
    ctx.beginPath(); ctx.moveTo(sx0 + 2, platY + 1); ctx.bezierCurveTo(sx0 + r * 0.5, platY + r * 0.15, sx1 - r * 0.2, -r * 0.35, sx1 - 2, -r * 0.1); ctx.strokeStyle = hs(hue, 60, 52); ctx.lineWidth = 3.5; ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1; ctx.stroke();
    if (v === 2) { ctx.beginPath(); ctx.moveTo(sx0 + r * 0.1, platY + 2); ctx.bezierCurveTo(sx0 + r * 0.55, platY + r * 0.14, sx1 - r * 0.15, -r * 0.4, sx1 - 4, -r * 0.14); ctx.strokeStyle = hs(o.h2, 50, 50); ctx.lineWidth = 3; ctx.stroke(); } // 손잡이 난간
    tube(ctx, sx1 - 1, -r * 0.16, sx1 + 2, -2, 3.5, frame);
  };
  T.pg_swing = function (ctx, o) { // 그네 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, frame = hs(o.h, 50, 46), top = -r * 1.5, w = r * 1.15, i;
    shadow(ctx, w * 1.15, r * 0.12, 0.3);
    // 뒤쪽 다리들
    tube(ctx, -w, -2, -w * 0.62, top, 5, hs(o.h, 44, 34)); tube(ctx, w, -2, w * 0.62, top, 5, hs(o.h, 44, 34));
    tube(ctx, -w * 0.62, top, w * 0.62, top, 5.5, frame);
    var seats = v === 0 ? [-0.32, 0.32] : v === 1 ? [-0.38, 0.0, 0.38] : [-0.3, 0.3];
    seats.forEach(function (sx, idx) {
      var x = sx * w * 1.2, sy = -r * 0.55 + (idx % 2) * 3, sw = r * 0.3;
      if (v === 2 && idx === 1) { // 타이어 그네
        ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(x - 4, top); ctx.lineTo(x - 2, sy - 3); ctx.moveTo(x + 4, top); ctx.lineTo(x + 2, sy - 3); ctx.stroke(); ctx.strokeStyle = "#7a7a72"; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(x, sy + 4, 9, 6, 0, 0, 6.3); ctx.fillStyle = "#2f2d2a"; ctx.fill(); ink(ctx, 1.6); ctx.beginPath(); ctx.ellipse(x, sy + 4, 4.5, 2.6, 0, 0, 6.3); ctx.fillStyle = "#cfc6a8"; ctx.fill(); ink(ctx, 1); return;
      }
      ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(x - sw / 2 + 1, top); ctx.lineTo(x - sw / 2 + 1, sy); ctx.moveTo(x + sw / 2 - 1, top); ctx.lineTo(x + sw / 2 - 1, sy); ctx.stroke(); ctx.strokeStyle = "#8c8c84"; ctx.lineWidth = 1.2; ctx.stroke();
      A.rrect(ctx, x - sw / 2, sy, sw, 5, 2); ctx.fillStyle = hs(o.h2 + idx * 50, 56, 52); ctx.fill(); ink(ctx, 1.5);
    });
    // 앞 다리 (A자)
    tube(ctx, -w * 1.0, -2, -w * 0.5, top, 5, frame); tube(ctx, w * 1.0, -2, w * 0.5, top, 5, frame);
    ctx.beginPath(); ctx.arc(0, top, 0.01, 0, 6.3);
    for (i = -1; i <= 1; i += 2) { ctx.beginPath(); ctx.arc(i * w * 0.55, top, 3, 0, 6.3); ctx.fillStyle = "#cfc6a8"; ctx.fill(); ink(ctx, 1); }
  };
  T.pg_seesaw = function (ctx, o) { // 시소
    var r = o.r, v = o.v || 0, tilt = v === 1 ? -0.22 : v === 2 ? 0.0 : 0.22, col = hs(o.h, 55, 52);
    shadow(ctx, r * 1.15, r * 0.1, 0.3);
    ctx.save(); ctx.translate(0, -r * 0.42); ctx.rotate(tilt);
    A.rrect(ctx, -r * 1.05, -4, r * 2.1, 8, 3); ctx.fillStyle = A.grad(ctx, 0, -4, 0, 4, [[0, hs(o.h, 60, 62)], [1, col]]); ctx.fill(); ink(ctx, 1.6);
    [-1, 1].forEach(function (s) { // 손잡이
      ctx.beginPath(); ctx.moveTo(s * r * 0.78, -3); ctx.lineTo(s * r * 0.78, -r * 0.3); ctx.lineTo(s * r * 0.95, -r * 0.3); ctx.lineTo(s * r * 0.95, -3); ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.stroke(); ctx.strokeStyle = "#a8a8a0"; ctx.lineWidth = 1.6; ctx.stroke();
      if (v === 2) { ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fillRect(s * r * 0.55 - 5, -4, 10, 8); }
    });
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-r * 0.22, 0); ctx.lineTo(0, -r * 0.46); ctx.lineTo(r * 0.22, 0); ctx.closePath(); ctx.fillStyle = "#6a6e74"; ctx.fill(); ink(ctx, 1.6);
    ctx.beginPath(); ctx.arc(0, -r * 0.42, 3.2, 0, 6.3); ctx.fillStyle = "#cfc6a8"; ctx.fill(); ink(ctx, 1);
    [-1, 1].forEach(function (s) { ctx.beginPath(); ctx.ellipse(s * r * 0.9, -r * 0.05, 7, 3, 0, 0, 6.3); ctx.fillStyle = "#2f2d2a"; ctx.fill(); ink(ctx, 1); });
  };
  T.pg_sandbox = function (ctx, o) { // 모래놀이터 (원점: 앞쪽 가운데)
    var r = o.r, v = o.v || 0, rn = A.rnd(o.k), W = r * 1.9, D = r * 0.62, i;
    shadow(ctx, W * 0.56, D * 0.45, 0.25);
    // 뒷면 테두리
    wood(ctx, -W / 2, -D * 1.25, W, 7, 30, 34, 42, o.k, 1, false);
    // 모래
    ctx.beginPath(); ctx.moveTo(-W / 2 + 3, -D * 1.25 + 6); ctx.lineTo(W / 2 - 3, -D * 1.25 + 6); ctx.lineTo(W / 2 + 2, -8); ctx.lineTo(-W / 2 - 2, -8); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, 0, -D * 1.2, 0, -8, [[0, hs(o.h, 36, 66)], [1, hs(o.h, 40, 78)]]); ctx.fill(); ink(ctx, 1.4);
    ctx.save(); ctx.clip(); A.grain(ctx, -W / 2, -D * 1.3, W, D * 1.4, o.k, 90, 0.14); ctx.strokeStyle = "rgba(120,90,40,.3)"; ctx.lineWidth = 0.8; for (i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-W * 0.4 + i * 14, -D * 0.6); ctx.quadraticCurveTo(-W * 0.35 + i * 14, -D * 0.8, -W * 0.3 + i * 14, -D * 0.6); ctx.stroke(); } ctx.restore();
    // 장난감
    if (v === 0) { // 모래성
      var cx = -r * 0.1, base = -D * 0.5;
      ctx.beginPath(); ctx.moveTo(cx - 17, base); ctx.lineTo(cx - 13, base - 14); ctx.lineTo(cx + 13, base - 14); ctx.lineTo(cx + 17, base); ctx.closePath(); ctx.fillStyle = hs(o.h, 36, 62); ctx.fill(); ink(ctx, 1.3);
      for (i = -1; i <= 1; i++) { ctx.fillStyle = hs(o.h, 38, 60); ctx.fillRect(cx + i * 8 - 2.5, base - 19, 5, 5); ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.strokeRect(cx + i * 8 - 2.5, base - 19, 5, 5); }
      ctx.beginPath(); ctx.moveTo(cx - 6, base - 19); ctx.lineTo(cx - 6, base - 30); ctx.lineTo(cx + 6, base - 26); ctx.lineTo(cx - 6, base - 22); ctx.fillStyle = hs(o.h2, 60, 52); ctx.fill(); ink(ctx, 0.9);
      ctx.beginPath(); ctx.arc(cx, base - 3, 2.5, 3.14, 6.3); ctx.fillStyle = "rgba(60,40,20,.6)"; ctx.fill();
    } else if (v === 1) { // 양동이 + 삽
      var bx = -r * 0.35, by = -D * 0.45;
      ctx.beginPath(); ctx.moveTo(bx - 9, by - 13); ctx.lineTo(bx - 7, by); ctx.lineTo(bx + 7, by); ctx.lineTo(bx + 9, by - 13); ctx.closePath(); ctx.fillStyle = hs(o.h2, 62, 54); ctx.fill(); ink(ctx, 1.4);
      ctx.beginPath(); ctx.ellipse(bx, by - 13, 9, 2.6, 0, 0, 6.3); ctx.fillStyle = hs(o.h, 40, 70); ctx.fill(); ink(ctx, 1.2);
      ctx.beginPath(); ctx.arc(bx, by - 13, 9, 3.3, 6.1); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(r * 0.3, -D * 0.3); ctx.lineTo(r * 0.55, -D * 0.95); ctx.stroke(); ctx.strokeStyle = hs(o.h2 + 120, 60, 50); ctx.lineWidth = 1.6; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(r * 0.28, -D * 0.28, 5, 3.4, 0.4, 0, 6.3); ctx.fillStyle = hs(o.h2 + 120, 60, 50); ctx.fill(); ink(ctx, 1);
      for (i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(r * 0.05 + i * 7, -D * 0.2, 4 - i * 0.6, 3.14, 6.3); ctx.fillStyle = hs(o.h, 36, 60); ctx.fill(); ink(ctx, 0.9); }
    } else { // 장난감 트럭
      var tx = -r * 0.2, ty = -D * 0.38;
      ctx.fillStyle = hs(o.h2, 65, 50); A.rrect(ctx, tx - 14, ty - 11, 18, 9, 1.5); ctx.fill(); ink(ctx, 1.2); A.rrect(ctx, tx + 5, ty - 15, 11, 13, 1.5); ctx.fillStyle = "#e0b43a"; ctx.fill(); ink(ctx, 1.2);
      ctx.fillStyle = "#bde0e8"; ctx.fillRect(tx + 8, ty - 13, 6, 5); [tx - 8, tx + 11].forEach(function (wx) { ctx.beginPath(); ctx.arc(wx, ty - 1, 3.6, 0, 6.3); ctx.fillStyle = "#2f2d2a"; ctx.fill(); ink(ctx, 1); });
      ctx.beginPath(); ctx.moveTo(tx - 12, ty - 11); ctx.quadraticCurveTo(tx - 6, ty - 22, tx + 2, ty - 11); ctx.fillStyle = hs(o.h, 36, 64); ctx.fill(); ink(ctx, 1);
    }
    // 앞면 테두리
    wood(ctx, -W / 2 - 2, -9, W + 4, 10, 30, 36, 50, o.k + 4, 1, false);
    ctx.fillStyle = "rgba(0,0,0,.14)"; ctx.fillRect(-W / 2, -2, W, 2);
    wood(ctx, -W / 2 - 2, -D * 1.25 - 1, 6, D * 1.25 + 2, 30, 34, 44, o.k + 5, 1, true); wood(ctx, W / 2 - 4, -D * 1.25 - 1, 6, D * 1.25 + 2, 30, 34, 44, o.k + 6, 1, true);
  };
  T.pg_blanket = function (ctx, o) { // 돗자리 + 바구니 (원점: 앞 가운데)
    var r = o.r, v = o.v || 0, W = r * 2.1, D = r * 0.8, c = hs(o.h, 50, 56), c2 = hs(o.h, 40, 86), i, j;
    ctx.fillStyle = "rgba(25,30,10,.25)"; ctx.beginPath(); ctx.ellipse(0, 1, W * 0.55, D * 0.2, 0, 0, 6.3); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-W * 0.36, -D); ctx.lineTo(W * 0.36, -D); ctx.lineTo(W * 0.52, 0); ctx.lineTo(-W * 0.52, 0); ctx.closePath(); ctx.fillStyle = c2; ctx.fill(); ink(ctx, 1.6);
    ctx.save(); ctx.clip();
    var n = 7;
    for (i = 0; i < n; i++) { var u0 = i / n, u1 = (i + 1) / n; if (i % 2) continue; ctx.beginPath(); ctx.moveTo(-W * 0.36 + W * 0.72 * u0, -D); ctx.lineTo(-W * 0.36 + W * 0.72 * u1, -D); ctx.lineTo(-W * 0.52 + W * 1.04 * u1, 0); ctx.lineTo(-W * 0.52 + W * 1.04 * u0, 0); ctx.closePath(); ctx.fillStyle = hs(o.h, 50, 56, 0.55); ctx.fill(); }
    for (j = 0; j < 4; j++) { if (j % 2) continue; var y0 = -D + j * D / 4, y1 = y0 + D / 4; ctx.fillStyle = hs(o.h, 50, 40, 0.3); ctx.fillRect(-W * 0.6, y0, W * 1.2, y1 - y0); }
    ctx.strokeStyle = "rgba(43,33,24,.25)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-W * 0.2, -D); ctx.quadraticCurveTo(0, -D * 0.5, W * 0.1, 0); ctx.stroke(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-W * 0.52, 0); ctx.lineTo(W * 0.52, 0); ctx.lineTo(W * 0.52, 3); ctx.lineTo(-W * 0.52, 3); ctx.closePath(); ctx.fillStyle = hs(o.h, 40, 36); ctx.fill(); ink(ctx, 1.2);
    // 바구니
    var bx = -W * 0.18, by = -D * 0.55, bw = r * 0.55, bh = r * 0.34;
    ctx.beginPath(); ctx.moveTo(bx - bw * 0.5, by - bh); ctx.lineTo(bx - bw * 0.42, by); ctx.lineTo(bx + bw * 0.42, by); ctx.lineTo(bx + bw * 0.5, by - bh); ctx.closePath(); ctx.fillStyle = A.grad(ctx, bx - bw * 0.5, 0, bx + bw * 0.5, 0, [[0, hs(32, 44, 40)], [0.4, hs(32, 50, 58)], [1, hs(32, 44, 34)]]); ctx.fill(); ink(ctx, 1.5);
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(43,25,10,.4)"; ctx.lineWidth = 0.8; for (i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(bx - bw * 0.5, by - bh * i / 5); ctx.lineTo(bx + bw * 0.5, by - bh * i / 5); ctx.stroke(); } ctx.restore();
    ctx.beginPath(); ctx.moveTo(bx - bw * 0.48, by - bh); ctx.bezierCurveTo(bx - bw * 0.4, by - bh * 2.2, bx + bw * 0.4, by - bh * 2.2, bx + bw * 0.48, by - bh); ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke(); ctx.strokeStyle = hs(32, 50, 56); ctx.lineWidth = 1.2; ctx.stroke();
    // 음식
    var fx = W * 0.14, fy = -D * 0.5;
    if (v === 0) { // 수박 + 사과
      ctx.beginPath(); ctx.arc(fx, fy - 2, 10, 0, 3.14); ctx.closePath(); ctx.fillStyle = "#d85a58"; ctx.fill(); ink(ctx, 1.3); ctx.beginPath(); ctx.arc(fx, fy - 2, 10, 0.05, 3.1); ctx.strokeStyle = "#4b7a3a"; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.fillStyle = INK; for (i = -1; i <= 1; i++) ctx.fillRect(fx + i * 4 - 0.5, fy + 1, 1.4, 2.2);
      ctx.beginPath(); ctx.arc(fx + 22, fy, 5, 0, 6.3); ctx.fillStyle = "#c44636"; ctx.fill(); ink(ctx, 1.1);
    } else if (v === 1) { // 샌드위치 접시
      ctx.beginPath(); ctx.ellipse(fx + 4, fy, 15, 5, 0, 0, 6.3); ctx.fillStyle = "#f3efe2"; ctx.fill(); ink(ctx, 1.3);
      for (i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(fx - 8 + i * 12, fy - 1); ctx.lineTo(fx - 1 + i * 12, fy - 10); ctx.lineTo(fx + 5 + i * 12, fy - 1); ctx.closePath(); ctx.fillStyle = "#e6c98a"; ctx.fill(); ink(ctx, 1.1); ctx.fillStyle = "#6aa04a"; ctx.fillRect(fx - 5 + i * 12, fy - 4, 8, 1.6); }
    } else { // 주전자 + 컵
      ctx.beginPath(); ctx.moveTo(fx - 7, fy); ctx.lineTo(fx - 8, fy - 12); ctx.quadraticCurveTo(fx, fy - 17, fx + 8, fy - 12); ctx.lineTo(fx + 7, fy); ctx.closePath(); ctx.fillStyle = hs(o.h2, 40, 70); ctx.fill(); ink(ctx, 1.4);
      ctx.beginPath(); ctx.moveTo(fx + 8, fy - 9); ctx.lineTo(fx + 14, fy - 13); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.arc(fx - 10, fy - 7, 4, 1.6, 4.7); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(fx + 22, fy - 1, 4, 3, 0, 0, 6.3); ctx.fillStyle = "#f3efe2"; ctx.fill(); ink(ctx, 1);
    }
  };
  T.pg_bench = function (ctx, o) {
    var r = o.r, v = o.v || 0, hue = o.h, W = 1.9 * r, x = -W / 2;
    shadow(ctx, W * 0.56, r * 0.1, 0.3);
    [x + 5, -x - 5].forEach(function (lx) { tube(ctx, lx, 0, lx + (lx < 0 ? 3 : -3), -r * 0.95, 3, "#4a4d52"); });
    var nb = v === 1 ? 2 : 3, bh = v === 1 ? r * 0.26 : r * 0.17;
    for (var i = 0; i < nb; i++) wood(ctx, x, -r * 1.12 + i * (bh + 2.5), W, bh, hue, 38, 44, o.k + i, 1, false);
    wood(ctx, x - 2, -r * 0.62, W + 4, r * 0.16, hue, 38, 50, o.k + 9, 1, false); wood(ctx, x - 1, -r * 0.46, W + 2, r * 0.1, hue, 36, 34, o.k + 10, 1, false);
    [x, -x].forEach(function (ax) { tube(ctx, ax, -r * 0.62, ax, -r * 0.88, 2.4, "#555a60"); });
    if (v === 2) { ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(-r * 0.9, -r * 1.06, 6, 3); }
  };
  T.pg_stroller = function (ctx, o) { // 유모차 (원점: 바닥, 오른쪽이 앞)
    var r = o.r, v = o.v || 0, col = hs(o.h, 50, 52), wr = r * 0.2;
    shadow(ctx, r * 1.0, r * 0.1, 0.28);
    [-r * 0.55, r * 0.6].forEach(function (wx, k) { var rr = k ? wr * 0.85 : wr; ctx.beginPath(); ctx.arc(wx, -rr, rr, 0, 6.3); ctx.fillStyle = "#34322f"; ctx.fill(); ink(ctx, 1.6); ctx.beginPath(); ctx.arc(wx, -rr, rr * 0.45, 0, 6.3); ctx.fillStyle = "#c9c1ae"; ctx.fill(); ink(ctx, 0.9); });
    tube(ctx, -r * 0.55, -wr, -r * 0.3, -r * 0.5, 2.4, "#6a6e74"); tube(ctx, r * 0.6, -wr * 0.85, r * 0.45, -r * 0.5, 2.4, "#6a6e74");
    // 바구니 몸통
    ctx.beginPath(); ctx.moveTo(-r * 0.62, -r * 0.62); ctx.quadraticCurveTo(-r * 0.6, -r * 0.4, -r * 0.2, -r * 0.4); ctx.lineTo(r * 0.55, -r * 0.4); ctx.quadraticCurveTo(r * 0.6, -r * 0.55, r * 0.6, -r * 0.8); ctx.lineTo(-r * 0.62, -r * 0.8); ctx.closePath(); ctx.fillStyle = A.grad(ctx, 0, -r * 0.8, 0, -r * 0.4, [[0, hs(o.h, 50, 66)], [1, col]]); ctx.fill(); ink(ctx, 1.6);
    // 담요 + 아기 머리
    ctx.beginPath(); ctx.ellipse(-r * 0.1, -r * 0.82, r * 0.42, r * 0.09, 0, 0, 6.3); ctx.fillStyle = hs(o.h + 40, 30, 88); ctx.fill(); ink(ctx, 1.1);
    if (v !== 2) { ctx.beginPath(); ctx.arc(-r * 0.28, -r * 0.96, r * 0.15, 0, 6.3); ctx.fillStyle = "#efc4a0"; ctx.fill(); ink(ctx, 1.2); ctx.fillStyle = INK; ctx.fillRect(-r * 0.32, -r * 0.98, 1.4, 1.4); ctx.fillRect(-r * 0.24, -r * 0.98, 1.4, 1.4); }
    // 덮개
    if (v !== 1) { ctx.beginPath(); ctx.moveTo(-r * 0.66, -r * 0.8); ctx.quadraticCurveTo(-r * 0.7, -r * 1.55, -r * 0.05, -r * 1.35); ctx.lineTo(-r * 0.05, -r * 0.8); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ink(ctx, 1.6); ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 1; for (var i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-r * 0.66 + i * r * 0.2, -r * 0.8); ctx.quadraticCurveTo(-r * 0.6 + i * r * 0.15, -r * 1.2, -r * 0.4 + i * r * 0.1, -r * 1.4); ctx.stroke(); } ctx.restore(); }
    else { ctx.beginPath(); ctx.moveTo(-r * 0.62, -r * 0.8); ctx.quadraticCurveTo(-r * 0.7, -r * 1.1, -r * 0.45, -r * 1.1); ctx.lineTo(-r * 0.4, -r * 0.8); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ink(ctx, 1.4); }
    // 손잡이
    ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.65); ctx.lineTo(-r * 0.95, -r * 1.15); ctx.lineTo(-r * 0.78, -r * 1.2); ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.stroke(); ctx.strokeStyle = "#6a6e74"; ctx.lineWidth = 1.8; ctx.stroke();
    if (v === 2) { ctx.beginPath(); ctx.moveTo(r * 0.3, -r * 0.85); ctx.lineTo(r * 0.3, -r * 1.05); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke(); ctx.beginPath(); ctx.arc(r * 0.3, -r * 1.12, 4, 0, 6.3); ctx.fillStyle = hs(o.h2, 60, 60); ctx.fill(); ink(ctx, 1); }
  };
  T.pg_balloons = function (ctx, o) { // 풍선 한 다발 (원점: 줄 아랫끝)
    var r = o.r, v = o.v || 0, n = [4, 5, 6][v % 3], rn = A.rnd(o.k), i;
    for (i = 0; i < n; i++) {
      var ang = (i - (n - 1) / 2) * 0.28 + (rn() - 0.5) * 0.12, len = r * (2.0 + (i % 3) * 0.5 + rn() * 0.3), bx = Math.sin(ang) * len, by = -Math.cos(ang) * len, br = r * 0.42, col = hs(o.h + i * (v === 1 ? 30 : 65), 62, 56);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(bx * 0.4, by * 0.5, bx, by + br); ctx.strokeStyle = "rgba(43,33,24,.75)"; ctx.lineWidth = 0.8; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx, by + br + 2); ctx.quadraticCurveTo(bx - br * 1.15, by + br * 0.3, bx - br * 0.9, by - br * 0.4); ctx.quadraticCurveTo(bx - br * 0.4, by - br * 1.2, bx, by - br * 1.1); ctx.quadraticCurveTo(bx + br * 0.6, by - br * 1.15, bx + br * 0.95, by - br * 0.3); ctx.quadraticCurveTo(bx + br * 0.9, by + br * 0.4, bx, by + br + 2);
      ctx.fillStyle = rg(ctx, bx - br * 0.35, by - br * 0.45, 1, br * 1.4, hs(o.h + i * (v === 1 ? 30 : 65), 60, 76), col); ctx.fill(); ink(ctx, 1.3);
      ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.beginPath(); ctx.ellipse(bx - br * 0.4, by - br * 0.45, br * 0.14, br * 0.26, 0.5, 0, 6.3); ctx.fill();
    }
  };
  T.pg_ball = function (ctx, o) {
    var r = o.r, v = o.v || 0, i;
    shadow(ctx, r * 0.9, r * 0.2, 0.3);
    ctx.beginPath(); ctx.arc(0, -r, r, 0, 6.3); ctx.fillStyle = rg(ctx, -r * 0.35, -r * 1.35, r * 0.1, r * 1.3, v === 1 ? "#fbf6ea" : hs(o.h, 62, 66), v === 1 ? "#cfc7b4" : hs(o.h, 60, 40)); ctx.fill();
    ctx.save(); ctx.clip();
    if (v === 0) { ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = r * 0.22; ctx.beginPath(); ctx.arc(0, -r, r * 0.8, 3.6, 5.2); ctx.stroke(); ctx.strokeStyle = hs(o.h + 150, 60, 52); ctx.beginPath(); ctx.arc(0, -r, r * 0.8, 0.5, 2.1); ctx.stroke(); }
    else if (v === 1) { ctx.fillStyle = "#2b2b2b"; for (i = 0; i < 5; i++) { var a = i * 1.257 - 1.57; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.62, -r + Math.sin(a) * r * 0.62, r * 0.2, 0, 6.3); ctx.fill(); } ctx.beginPath(); ctx.arc(0, -r, r * 0.22, 0, 6.3); ctx.fill(); }
    else { ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = 1; for (i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(-r, -r + i * r * 0.5); ctx.quadraticCurveTo(0, -r + i * r * 0.5 + 3, r, -r + i * r * 0.5); ctx.stroke(); } }
    ctx.restore(); ctx.beginPath(); ctx.arc(0, -r, r, 0, 6.3); ink(ctx, 1.4);
    ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.beginPath(); ctx.ellipse(-r * 0.4, -r * 1.4, r * 0.18, r * 0.12, 0.6, 0, 6.3); ctx.fill();
  };
  T.pg_climber = function (ctx, o) { // 정글짐 + 밧줄 그물 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, col = hs(o.h, 48, 46), W = r * 1.1, Hh = r * 1.35, i;
    shadow(ctx, W * 1.1, r * 0.12, 0.3);
    if (v === 0 || v === 2) { // 사각 틀 + 그물
      tube(ctx, -W, -2, -W, -Hh, 4.2, col); tube(ctx, W, -2, W, -Hh, 4.2, col); tube(ctx, -W, -Hh, W, -Hh, 4.2, col); tube(ctx, -W, -Hh * 0.5, W, -Hh * 0.5, 3.2, col);
      ctx.save(); ctx.strokeStyle = "rgba(43,33,24,.85)"; ctx.lineWidth = 1; for (i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-W + i * W / 3, -Hh); ctx.lineTo(-W + i * W / 3, -2); ctx.stroke(); } for (i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-W, -Hh * i / 5); ctx.lineTo(W, -Hh * i / 5); ctx.stroke(); } ctx.restore();
      if (v === 2) { for (i = 0; i < 3; i++) tube(ctx, -W * 0.8 + i * W * 0.8, -Hh, -W * 0.8 + i * W * 0.8, -Hh - r * 0.25, 3, hs(o.h + 120, 50, 50)); }
    } else { // 돔형
      ctx.beginPath(); ctx.arc(0, -2, W * 1.05, 3.14, 6.3); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 3.4; ctx.stroke();
      for (i = 1; i < 4; i++) { ctx.beginPath(); ctx.ellipse(0, -2, W * 1.05 * i / 4, W * 1.05 * i / 4, 0, 3.14, 6.3); ctx.strokeStyle = INK; ctx.lineWidth = 3.8; ctx.stroke(); ctx.strokeStyle = hs(o.h + i * 40, 48, 50); ctx.lineWidth = 2; ctx.stroke(); }
      for (i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(0, -W * 1.05); ctx.lineTo(i * W * 0.3, -2); ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.stroke(); }
    }
  };
  T.pg_spring = function (ctx, o) { // 스프링 흔들 동물
    var r = o.r, v = o.v || 0, col = hs(o.h, 58, 54), i;
    shadow(ctx, r * 0.7, r * 0.12, 0.3);
    ctx.beginPath(); ctx.ellipse(0, -1, r * 0.55, 4, 0, 0, 6.3); ctx.fillStyle = "#6a6e74"; ctx.fill(); ink(ctx, 1.4);
    ctx.beginPath(); ctx.moveTo(0, -3); for (i = 0; i < 6; i++) { ctx.quadraticCurveTo(i % 2 ? -7 : 7, -3 - i * r * 0.11 - r * 0.05, 0, -3 - (i + 1) * r * 0.11); } ctx.strokeStyle = INK; ctx.lineWidth = 4.2; ctx.stroke(); ctx.strokeStyle = "#9aa0a8"; ctx.lineWidth = 2.2; ctx.stroke();
    var by = -r * 0.95;
    ctx.beginPath(); ctx.ellipse(0, by, r * 0.7, r * 0.34, 0, 0, 6.3); ctx.fillStyle = A.grad(ctx, 0, by - r * 0.3, 0, by + r * 0.3, [[0, hs(o.h, 60, 66)], [1, col]]); ctx.fill(); ink(ctx, 1.6);
    if (v === 0) { // 말
      ctx.beginPath(); ctx.moveTo(r * 0.4, by - r * 0.1); ctx.lineTo(r * 0.62, by - r * 0.7); ctx.lineTo(r * 0.92, by - r * 0.6); ctx.lineTo(r * 1.02, by - r * 0.32); ctx.lineTo(r * 0.72, by - r * 0.22); ctx.lineTo(r * 0.6, by + r * 0.1); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ink(ctx, 1.5);
      ctx.beginPath(); ctx.moveTo(r * 0.6, by - r * 0.7); ctx.lineTo(r * 0.58, by - r * 0.9); ctx.lineTo(r * 0.7, by - r * 0.72); ctx.fillStyle = col; ctx.fill(); ink(ctx, 1.1);
      ctx.beginPath(); ctx.moveTo(r * 0.42, by - r * 0.4); ctx.quadraticCurveTo(r * 0.25, by - r * 0.1, r * 0.4, by + r * 0.05); ctx.strokeStyle = "#f3e4c0"; ctx.lineWidth = 3; ctx.stroke();
    } else if (v === 1) { // 오리
      ctx.beginPath(); ctx.arc(r * 0.5, by - r * 0.4, r * 0.3, 0, 6.3); ctx.fillStyle = col; ctx.fill(); ink(ctx, 1.5); ctx.beginPath(); ctx.moveTo(r * 0.75, by - r * 0.45); ctx.lineTo(r * 1.05, by - r * 0.4); ctx.lineTo(r * 0.75, by - r * 0.3); ctx.fillStyle = "#f0a23a"; ctx.fill(); ink(ctx, 1);
    } else { // 개구리
      ctx.beginPath(); ctx.arc(r * 0.45, by - r * 0.45, r * 0.3, 0, 6.3); ctx.fillStyle = col; ctx.fill(); ink(ctx, 1.5); [0.3, 0.62].forEach(function (ex) { ctx.beginPath(); ctx.arc(r * ex, by - r * 0.74, r * 0.12, 0, 6.3); ctx.fillStyle = "#f3efe2"; ctx.fill(); ink(ctx, 1.1); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(r * ex, by - r * 0.74, 1.4, 0, 6.3); ctx.fill(); });
    }
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(r * 0.72, by - r * (v === 0 ? 0.5 : 0.5), 1.3, 0, 6.3); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-r * 0.15, by - r * 0.2); ctx.lineTo(r * 0.15, by - r * 0.2); ctx.strokeStyle = hs(o.h2, 50, 40); ctx.lineWidth = 4; ctx.stroke();
  };
  T.pg_sign = function (ctx, o) {
    var r = o.r, txt = ["PLAY", "KIDS", "SLOW", "FUN"][(o.v || 0) % 4];
    shadow(ctx, r * 0.4, r * 0.06, 0.25);
    wood(ctx, -r * 0.05, -r * 1.2, r * 0.1, r * 1.2, 28, 30, 34, o.k, 1, true);
    ctx.save(); ctx.translate(0, -r * 1.0); A.rrect(ctx, -r * 0.48, -r * 0.24, r * 0.96, r * 0.48, 4); ctx.fillStyle = hs(o.h, 56, 50); ctx.fill(); ink(ctx, 1.7);
    ctx.fillStyle = "#fff6d8"; ctx.font = "bold 10px 'DejaVu Sans', sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, 0, 1); ctx.restore();
  };
  A.info.pg_sign = { noflip: true };
  T.pg_bin = function (ctx, o) {
    var r = o.r, v = o.v || 0, hue = o.h;
    shadow(ctx, r * 0.5, r * 0.08, 0.3);
    ctx.beginPath(); ctx.moveTo(-r * 0.36, -r * 0.88); ctx.lineTo(-r * 0.3, 0); ctx.lineTo(r * 0.3, 0); ctx.lineTo(r * 0.36, -r * 0.88); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, -r * 0.4, 0, r * 0.4, 0, [[0, hs(hue, 44, 36)], [0.35, hs(hue, 48, 52)], [1, hs(hue, 44, 28)]]); ctx.fill(); ink(ctx, 1.7);
    ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(-r * 0.12, -r * 0.55, r * 0.24, r * 0.12);
    ctx.beginPath(); ctx.ellipse(0, -r * 0.88, r * 0.37, r * 0.07, 0, 0, 6.3); ctx.fillStyle = v === 1 ? "#e6e0cc" : "#262a28"; ctx.fill(); ink(ctx, 1.4);
    if (v === 1) { ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.92); ctx.bezierCurveTo(-r * 0.4, -r * 1.2, r * 0.2, -r * 1.3, r * 0.3, -r * 0.92); ctx.fillStyle = "#d8dad0"; ctx.fill(); ink(ctx, 1.2); }
    if (v === 2) { ctx.beginPath(); ctx.ellipse(0, -r * 0.95, r * 0.4, r * 0.12, 0, 3.14, 6.3); ctx.fillStyle = hs(hue, 40, 40); ctx.fill(); ink(ctx, 1.4); }
  };
  T.pg_trike = function (ctx, o) { // 세발자전거
    var r = o.r, col = hs(o.h, 60, 50), i;
    shadow(ctx, r * 0.8, r * 0.1, 0.28);
    ctx.beginPath(); ctx.arc(r * 0.45, -r * 0.4, r * 0.4, 0, 6.3); ctx.strokeStyle = INK; ctx.lineWidth = 3.2; ctx.stroke(); ctx.strokeStyle = "#e4dcc4"; ctx.lineWidth = 1.5; ctx.stroke();
    [-r * 0.5].forEach(function (wx) { ctx.beginPath(); ctx.arc(wx, -r * 0.22, r * 0.22, 0, 6.3); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); ctx.strokeStyle = "#e4dcc4"; ctx.lineWidth = 1.4; ctx.stroke(); });
    tube(ctx, r * 0.45, -r * 0.4, r * 0.3, -r * 1.0, 3.2, col); tube(ctx, r * 0.3, -r * 1.0, -r * 0.4, -r * 0.7, 3.4, col); tube(ctx, -r * 0.4, -r * 0.7, -r * 0.5, -r * 0.22, 3, col);
    tube(ctx, r * 0.15, -r * 1.07, r * 0.45, -r * 1.07, 2.6, "#cfcfc6");
    A.rrect(ctx, -r * 0.55, -r * 0.82, r * 0.3, r * 0.1, 2); ctx.fillStyle = "#3d3430"; ctx.fill(); ink(ctx, 1.1);
    if (o.v === 1) { ctx.beginPath(); ctx.moveTo(r * 0.45, -r * 1.07); ctx.lineTo(r * 0.7, -r * 1.2); ctx.strokeStyle = hs(o.h2, 60, 56); ctx.lineWidth = 1.6; ctx.stroke(); }
  };
})();
