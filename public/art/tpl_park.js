/* 템플릿 park: 맑은 오후의 도시 공원. 물체 접두어 park_ */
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
  // 공원 길 중심선(칸 좌표)
  function pathX(y, p) { var t = Math.max(0, Math.min(1.15, (y - 104) / 216)); return p.px0 + (p.px1 - p.px0) * t + Math.sin(t * 4.2 + p.ph) * 30 * (0.2 + t); }
  function pathHW(y) { var t = Math.max(0, (y - 104) / 216); return 5 + 56 * Math.pow(t, 1.1); }

  // ---------- 배경 ----------
  A.tpl.park = {
    bg: function (ctx, rc, p) {
      var W = 320, H = 320, HOR = 104, r = A.rnd(p.seed || 5), i, x, y;
      ctx.save(); ctx.translate(rc.x, rc.y);
      if (p.m) { ctx.translate(W, 0); ctx.scale(-1, 1); }
      var sk = p.sky == null ? 205 : p.sky, gh = p.gh == null ? 92 : p.gh;
      // 하늘
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, HOR + 4, [[0, hs(sk, 46, 72)], [0.7, hs(sk - 8, 42, 86)], [1, hs(sk - 14, 40, 93)]]); ctx.fillRect(0, 0, W, HOR + 4);
      var sg = ctx.createRadialGradient(p.sx || 90, 8, 6, p.sx || 90, 8, 150); sg.addColorStop(0, "rgba(255,246,200,.75)"); sg.addColorStop(1, "rgba(255,246,200,0)"); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, HOR);
      // 구름
      for (i = 0; i < 4; i++) {
        var cx = 20 + r() * 280, cy = 12 + r() * 50, s = 0.7 + r() * 0.7;
        ctx.fillStyle = "rgba(255,255,255,.88)";
        for (var q = 0; q < 6; q++) { ctx.beginPath(); ctx.ellipse(cx + (q - 2.5) * 11 * s, cy + (q % 2) * -3 * s, 14 * s, 8 * s + (q % 3) * 2 * s, 0, 0, 6.3); ctx.fill(); }
        ctx.fillStyle = "rgba(150,170,200,.35)"; ctx.beginPath(); ctx.ellipse(cx, cy + 8 * s, 34 * s, 4 * s, 0, 0, 6.3); ctx.fill();
      }
      // 먼 도시 윤곽
      x = -4; var bh = hs(sk - 20, 18, 66);
      while (x < W) { var bw = 12 + r() * 20, hh = 14 + r() * 34; ctx.fillStyle = hs(sk - 16 + r() * 10, 16, 62 + r() * 6); ctx.fillRect(x, HOR - hh, bw, hh + 6);
        ctx.fillStyle = "rgba(255,255,255,.35)"; for (var wy = HOR - hh + 4; wy < HOR - 4; wy += 6) for (var wx = x + 2; wx < x + bw - 3; wx += 5) if (r() < 0.55) ctx.fillRect(wx, wy, 2, 3);
        ctx.strokeStyle = "rgba(43,33,24,.4)"; ctx.lineWidth = 0.8; ctx.strokeRect(x, HOR - hh, bw, hh + 6); x += bw + r() * 3; }
      // 먼 숲띠
      for (x = -10; x < W + 10; x += 14) { var tr = 12 + r() * 10; ctx.beginPath(); ctx.arc(x, HOR - 2, tr, 3.14, 6.3); ctx.fillStyle = hs(gh + 10 + r() * 10, 24, 38 + r() * 8); ctx.fill(); }
      ctx.fillStyle = hs(gh + 6, 24, 36); ctx.fillRect(0, HOR - 3, W, 6);
      // 잔디
      ctx.fillStyle = A.grad(ctx, 0, HOR, 0, H, [[0, hs(gh, 30, 58)], [0.5, hs(gh, 36, 48)], [1, hs(gh - 2, 40, 36)]]); ctx.fillRect(0, HOR, W, H - HOR);
      for (i = 0; i < 12; i++) { // 잔디 깎은 줄무늬(원근)
        var y0 = HOR + Math.pow(i / 12, 1.7) * (H - HOR), y1 = HOR + Math.pow((i + 1) / 12, 1.7) * (H - HOR);
        if (i % 2) { ctx.fillStyle = "rgba(255,255,200,.07)"; ctx.fillRect(0, y0, W, y1 - y0); }
      }
      for (i = 0; i < 90; i++) { // 풀잎 터치
        y = HOR + 6 + Math.pow(r(), 0.8) * (H - HOR - 6); x = r() * W; var gs = 2 + (y - HOR) / 40;
        ctx.strokeStyle = hs(gh + (r() - 0.5) * 20, 40, 24 + r() * 14, 0.7); ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - gs * 0.4, y - gs); ctx.moveTo(x, y); ctx.lineTo(x + gs * 0.5, y - gs * 1.1); ctx.moveTo(x, y); ctx.lineTo(x + gs * 0.1, y - gs * 1.3); ctx.stroke();
      }
      // 연못
      var pcx = p.pcx == null ? 84 : p.pcx, pcy = 152, prx = 58, pry = 15;
      ctx.beginPath(); ctx.ellipse(pcx, pcy + 2, prx + 7, pry + 5, 0, 0, 6.3); ctx.fillStyle = "rgba(30,25,10,.25)"; ctx.fill();
      ctx.beginPath(); ctx.ellipse(pcx, pcy, prx + 6, pry + 4, 0, 0, 6.3); ctx.fillStyle = hs(40, 12, 66); ctx.fill(); ink(ctx, 1.6); // 돌 테두리 바탕
      for (i = 0; i < 22; i++) { var a = i / 22 * 6.283, sx = pcx + Math.cos(a) * (prx + 3), sy = pcy + Math.sin(a) * (pry + 2); ctx.beginPath(); ctx.ellipse(sx, sy, 7, 3.4, a * 0.2, 0, 6.3); ctx.fillStyle = hs(35 + r() * 20, 10 + r() * 10, 56 + r() * 18); ctx.fill(); ink(ctx, 0.9); }
      ctx.beginPath(); ctx.ellipse(pcx, pcy, prx - 2, pry - 1, 0, 0, 6.3); ctx.fillStyle = A.grad(ctx, 0, pcy - pry, 0, pcy + pry, [[0, hs(sk + 10, 34, 72)], [1, hs(sk + 5, 40, 40)]]); ctx.fill(); ink(ctx, 1.4);
      ctx.save(); ctx.beginPath(); ctx.ellipse(pcx, pcy, prx - 2, pry - 1, 0, 0, 6.3); ctx.clip();
      ctx.fillStyle = "rgba(60,90,50,.3)"; ctx.beginPath(); ctx.ellipse(pcx - 20, pcy - 4, 30, 5, 0, 0, 6.3); ctx.fill(); // 나무 반영
      ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 1;
      for (i = 0; i < 9; i++) { var rx = pcx - prx + r() * prx * 2, ry = pcy - 8 + r() * 14; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + 8 + r() * 10, ry + (r() - 0.5)); ctx.stroke(); }
      for (i = 0; i < 4; i++) { var lx = pcx - 40 + r() * 80, ly = pcy - 6 + r() * 12; ctx.beginPath(); ctx.ellipse(lx, ly, 6, 2.4, 0, 0, 6.3); ctx.fillStyle = hs(110, 40, 38); ctx.fill(); ink(ctx, 0.8); ctx.fillStyle = "#e9a0b4"; ctx.beginPath(); ctx.arc(lx + 1, ly - 1, 1.3, 0, 6.3); ctx.fill(); }
      ctx.restore();
      // 갈대
      for (i = 0; i < 9; i++) { var rx2 = pcx - prx - 4 + r() * 24, ry2 = pcy + 2 + r() * 8; ctx.strokeStyle = hs(80, 35, 30 + r() * 10); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(rx2, ry2); ctx.quadraticCurveTo(rx2 + 2, ry2 - 12, rx2 + 4 + r() * 4, ry2 - 18 - r() * 6); ctx.stroke(); if (i % 3 === 0) { ctx.fillStyle = "#6b4a2a"; ctx.fillRect(rx2 + 2, ry2 - 24, 2.5, 7); } }
      // 길
      var N = 40, L = [], Rr = [];
      for (i = 0; i <= N; i++) { var yy = HOR + 2 + (H + 10 - HOR - 2) * i / N, px = pathX(yy, p), hw = pathHW(yy); L.push([px - hw, yy]); Rr.push([px + hw, yy]); }
      function pathPoly(grow) { ctx.beginPath(); L.forEach(function (q, k) { k ? ctx.lineTo(q[0] - grow, q[1]) : ctx.moveTo(q[0] - grow, q[1]); }); for (var k2 = Rr.length - 1; k2 >= 0; k2--) ctx.lineTo(Rr[k2][0] + grow, Rr[k2][1]); ctx.closePath(); }
      pathPoly(3.5); ctx.fillStyle = hs(gh - 12, 26, 30); ctx.fill();
      pathPoly(0); ctx.fillStyle = A.grad(ctx, 0, HOR, 0, H, [[0, hs(p.pt || 38, 28, 76)], [1, hs(p.pt || 38, 34, 62)]]); ctx.fill(); ink(ctx, 1.5);
      ctx.save(); pathPoly(0); ctx.clip();
      for (i = 0; i < 160; i++) { // 자갈
        yy = HOR + 4 + Math.pow(r(), 0.9) * (H - HOR); var pxx = pathX(yy, p) + (r() - 0.5) * 2 * pathHW(yy) * 0.95, ps = 0.6 + (yy - HOR) / 60;
        ctx.fillStyle = hs(30 + r() * 20, 10 + r() * 14, 44 + r() * 28, 0.85); ctx.beginPath(); ctx.ellipse(pxx, yy, ps * (0.8 + r() * 0.8), ps * 0.55, r(), 0, 6.3); ctx.fill();
        if (r() < 0.5) { ctx.fillStyle = "rgba(255,255,240,.4)"; ctx.fillRect(pxx - ps * 0.4, yy - ps * 0.4, ps * 0.7, ps * 0.3); }
      }
      A.grain(ctx, 0, HOR, W, H - HOR, (p.seed || 1) + 4, 300, 0.09);
      for (i = 0; i < 7; i++) { var ey = HOR + 20 + i * 32; var ex = pathX(ey, p) + (i % 2 ? 1 : -1) * pathHW(ey) * 0.4; ctx.strokeStyle = "rgba(90,70,40,.25)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ex - 10, ey); ctx.quadraticCurveTo(ex, ey + 5, ex + 12, ey + 1); ctx.stroke(); } // 바큇자국
      ctx.restore();
      // 햇빛 얼룩 / 나무그늘 번짐
      for (i = 0; i < 12; i++) { var dx = r() * W, dy = HOR + 20 + r() * (H - HOR - 20); ctx.fillStyle = "rgba(255,248,190," + (0.07 + r() * 0.06) + ")"; ctx.beginPath(); ctx.ellipse(dx, dy, 14 + r() * 22, 5 + r() * 7, 0, 0, 6.3); ctx.fill(); }
      // 들꽃
      for (i = 0; i < 26; i++) { var fx = r() * W, fy = HOR + 10 + r() * (H - HOR - 10); if (Math.abs(fx - pathX(fy, p)) < pathHW(fy) + 4) continue; ctx.fillStyle = ["#f4e9c9", "#e8c24a", "#d98aa3", "#ffffff"][i % 4]; ctx.beginPath(); ctx.arc(fx, fy, 1 + (fy - HOR) / 150, 0, 6.3); ctx.fill(); }
      // 비네트
      var lg = ctx.createRadialGradient(W * 0.5, H * 0.45, 70, W * 0.5, H * 0.5, W * 0.85); lg.addColorStop(0, "rgba(255,235,170,.06)"); lg.addColorStop(1, "rgba(25,30,10,.28)"); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
  };

  // ---------- 물체 ----------
  var T = A.types;
  T.park_tree = function (ctx, o) { // 큰 나무 (원점: 줄기 밑동)
    var r = o.r, rn = A.rnd(o.k), v = o.v || 0, hue = o.h, lg = o.l || 50;
    var cs = [0.5, 0.58, 0.45][v % 3];
    // 그림자 + 나뭇잎 얼룩
    ctx.save(); ctx.fillStyle = "rgba(20,30,10,.28)"; ctx.beginPath(); ctx.ellipse(r * 0.3, r * 0.04, r * 1.25, r * 0.22, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = "rgba(20,30,10,.15)"; for (var i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(r * (0.4 + rn() * 1.0), r * (0.1 + rn() * 0.2), 5 + rn() * 10, 2 + rn() * 4, 0, 0, 6.3); ctx.fill(); } ctx.restore();
    // 줄기
    var tw = r * 0.2, th = r * 1.3, bx = (v === 2 ? r * 0.1 : 0);
    ctx.beginPath(); ctx.moveTo(-tw * 1.6, 2); ctx.quadraticCurveTo(-tw * 0.9, -th * 0.2, -tw * 0.55 + bx, -th * 0.5); ctx.quadraticCurveTo(-tw * 0.5 + bx, -th * 0.85, -tw * 0.35 + bx, -th * 1.2); ctx.lineTo(tw * 0.4 + bx, -th * 1.2); ctx.quadraticCurveTo(tw * 0.6 + bx, -th * 0.8, tw * 0.6 + bx, -th * 0.5); ctx.quadraticCurveTo(tw * 1.0, -th * 0.2, tw * 1.8, 2); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, -tw * 1.5, 0, tw * 1.8, 0, [[0, hs(28, 28, 44)], [0.45, hs(30, 30, 33)], [1, hs(26, 34, 20)]]); ctx.fill(); ink(ctx, 1.8);
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(25,15,8,.55)"; ctx.lineWidth = 1;
    for (i = 0; i < 9; i++) { var bx2 = -tw * 1.3 + rn() * tw * 2.8, by = -th * 1.1 + rn() * th; ctx.beginPath(); ctx.moveTo(bx2, by); ctx.bezierCurveTo(bx2 + 2, by + 8, bx2 - 2, by + 16, bx2 + 1, by + 24 + rn() * 14); ctx.stroke(); }
    ctx.strokeStyle = "rgba(255,230,180,.3)"; for (i = 0; i < 4; i++) { var hx = -tw * 0.9 + i * tw * 0.35; ctx.beginPath(); ctx.moveTo(hx, -th * 0.9); ctx.lineTo(hx - 1, -th * 0.1); ctx.stroke(); }
    ctx.beginPath(); ctx.ellipse(tw * 0.1, -th * 0.45, 3, 5, 0, 0, 6.3); ctx.fillStyle = "rgba(20,10,5,.7)"; ctx.fill(); // 옹이
    ctx.restore();
    // 가지
    ctx.strokeStyle = hs(28, 28, 28); ctx.lineWidth = r * 0.08; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(bx, -th * 0.95); ctx.quadraticCurveTo(-r * 0.35, -th * 1.1, -r * 0.6, -th * 1.4); ctx.moveTo(bx, -th * 0.95); ctx.quadraticCurveTo(r * 0.3, -th * 1.15, r * 0.55, -th * 1.45); ctx.stroke();
    // 수관
    var cy = -th - r * 0.55, R = r * (1.1 + cs * 0.1);
    var bl = ring(ctx, 0, cy, R * 0.95, rn, 9, 0.8).concat([[-R * 0.7, cy + R * 0.25, R * 0.3], [R * 0.75, cy + R * 0.2, R * 0.32]]);
    foliage(ctx, bl, hue, lg - 6, o.k + 7, true);
    // 햇빛 비침
    ctx.fillStyle = "rgba(255,245,170,.22)"; for (i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(-R * 0.4 + rn() * R * 0.5, cy - R * 0.6 + rn() * R * 0.4, 5 + rn() * 7, 3 + rn() * 4, 0.4, 0, 6.3); ctx.fill(); }
  };
  T.park_bush = function (ctx, o) { // 덤불 / 꽃 / 꽃밭
    var r = o.r, rn = A.rnd(o.k), v = o.v || 0, i;
    shadow(ctx, r * 1.0, r * 0.14, 0.3);
    if (v === 0) { // 둥근 꽃덤불
      var bl = [[-r * 0.6, -r * 0.35, r * 0.42], [r * 0.55, -r * 0.35, r * 0.45], [0, -r * 0.62, r * 0.52], [-r * 0.2, -r * 0.25, r * 0.4]];
      foliage(ctx, bl, 100, 34, o.k, false);
      for (i = 0; i < 16; i++) { var fx = (rn() - 0.5) * r * 1.6, fy = -r * (0.2 + rn() * 0.8); ctx.fillStyle = hs(o.h, 60, 66); ctx.beginPath(); ctx.arc(fx, fy, 2.2, 0, 6.3); ctx.fill(); ink(ctx, 0.7); ctx.fillStyle = "#f5e07a"; ctx.beginPath(); ctx.arc(fx, fy, 0.8, 0, 6.3); ctx.fill(); }
    } else if (v === 1) { // 다듬은 울타리 + 공 모양 토피어리
      ctx.beginPath(); ctx.moveTo(-r * 0.95, 0); ctx.lineTo(-r * 0.95, -r * 0.55); ctx.quadraticCurveTo(-r * 0.9, -r * 0.7, -r * 0.7, -r * 0.7); ctx.lineTo(r * 0.7, -r * 0.7); ctx.quadraticCurveTo(r * 0.9, -r * 0.7, r * 0.95, -r * 0.55); ctx.lineTo(r * 0.95, 0); ctx.closePath();
      ctx.fillStyle = A.grad(ctx, 0, -r * 0.7, 0, 0, [[0, hs(104, 40, 42)], [1, hs(110, 42, 24)]]); ctx.fill(); ink(ctx, 1.7);
      ctx.save(); ctx.clip(); A.hatch(ctx, [-r, -r * 0.7, 2 * r, r * 0.7], { alpha: 0.2, gap: 3.5, ang: 0.6 }); ctx.restore();
      ctx.beginPath(); ctx.arc(0, -r * 0.95, r * 0.34, 0, 6.3); ctx.fillStyle = rg(ctx, -r * 0.1, -r * 1.05, 2, r * 0.4, hs(100, 42, 52), hs(112, 44, 28)); ctx.fill(); ink(ctx, 1.6);
      ctx.beginPath(); ctx.moveTo(0, -r * 0.7); ctx.lineTo(0, -r * 0.62); ink(ctx, 2.4);
    } else { // 튤립 꽃밭
      ctx.beginPath(); ctx.ellipse(0, -r * 0.08, r * 1.0, r * 0.2, 0, 0, 6.3); ctx.fillStyle = hs(24, 30, 26); ctx.fill(); ink(ctx, 1.5);
      for (i = 0; i < 11; i++) { var tx = -r * 0.85 + i * r * 0.17, th = r * (0.55 + rn() * 0.4); ctx.strokeStyle = hs(100, 40, 30); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(tx, -r * 0.1); ctx.quadraticCurveTo(tx + 2, -th * 0.5, tx, -th); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(tx - 3.2, -th + 1); ctx.quadraticCurveTo(tx - 3.5, -th - 6, tx - 1.5, -th - 8); ctx.lineTo(tx, -th - 4); ctx.lineTo(tx + 1.5, -th - 8); ctx.quadraticCurveTo(tx + 3.5, -th - 6, tx + 3.2, -th + 1); ctx.quadraticCurveTo(tx, -th + 4, tx - 3.2, -th + 1);
        ctx.fillStyle = hs(o.h + (i % 3) * 22, 62, 58); ctx.fill(); ink(ctx, 0.9); }
    }
  };
  T.park_bench = function (ctx, o) { // 벤치 (원점: 앞다리 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, W = 1.9 * r, x = -W / 2;
    shadow(ctx, W * 0.56, r * 0.1, 0.3);
    // 철제 다리
    function leg(lx) { ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, -r * 0.5); ctx.lineTo(lx + (lx < 0 ? 3 : -3), -r * 0.95); ctx.strokeStyle = INK; ctx.lineWidth = 4.2; ctx.lineCap = "round"; ctx.stroke(); ctx.strokeStyle = "#4a4d52"; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.beginPath(); ctx.arc(lx + (lx < 0 ? 4 : -4), -r * 0.45, 4, 3.4, 5.6); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke(); }
    leg(x + 5); leg(-x - 5);
    // 등받이
    var nb = v === 1 ? 2 : 3, bh = v === 1 ? r * 0.26 : r * 0.17;
    for (var i = 0; i < nb; i++) { wood(ctx, x, -r * 1.12 + i * (bh + 2.5), W, bh, hue, 38, 42 + (v === 2 ? 8 : 0), o.k + i, 1, false); }
    // 앉는 판
    wood(ctx, x - 2, -r * 0.62, W + 4, r * 0.16, hue, 38, 48, o.k + 9, 1, false);
    wood(ctx, x - 1, -r * 0.46, W + 2, r * 0.1, hue, 36, 34, o.k + 10, 1, false);
    // 팔걸이
    [x, -x].forEach(function (ax) { ctx.beginPath(); ctx.moveTo(ax, -r * 0.62); ctx.lineTo(ax, -r * 0.88); ctx.strokeStyle = INK; ctx.lineWidth = 3.8; ctx.stroke(); ctx.strokeStyle = "#555a60"; ctx.lineWidth = 2; ctx.stroke(); });
    if (v === 1) { ctx.fillStyle = "#c9a74a"; A.rrect(ctx, -r * 0.2, -r * 0.96 + 1, r * 0.4, r * 0.1, 1); ctx.fill(); ink(ctx, 0.8); }
    if (v === 2) { // 재킷이 걸쳐 있음
      ctx.beginPath(); ctx.moveTo(x + W * 0.55, -r * 0.62); ctx.bezierCurveTo(x + W * 0.5, -r * 1.15, x + W * 0.85, -r * 1.2, x + W * 0.9, -r * 0.62); ctx.closePath(); ctx.fillStyle = hs(o.h2, 38, 40); ctx.fill(); ink(ctx, 1.4);
      ctx.beginPath(); ctx.moveTo(x + W * 0.72, -r * 1.1); ctx.lineTo(x + W * 0.7, -r * 0.7); ink(ctx, 0.9);
    }
  };
  T.park_cart = function (ctx, o) { // 핫도그/아이스크림 수레 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, W = 1.5 * r, x = -W / 2, i;
    shadow(ctx, W * 0.62, r * 0.12, 0.32);
    // 바퀴
    function wheel(wx) { ctx.beginPath(); ctx.arc(wx, -r * 0.22, r * 0.22, 0, 6.3); ctx.fillStyle = "#3b3a3a"; ctx.fill(); ink(ctx, 1.6); ctx.beginPath(); ctx.arc(wx, -r * 0.22, r * 0.12, 0, 6.3); ctx.fillStyle = "#c9c1ae"; ctx.fill(); ink(ctx, 1); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; for (var k = 0; k < 6; k++) { var a = k * 1.047; ctx.beginPath(); ctx.moveTo(wx, -r * 0.22); ctx.lineTo(wx + Math.cos(a) * r * 0.12, -r * 0.22 + Math.sin(a) * r * 0.12); ctx.stroke(); } }
    // 손잡이/지지대
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - r * 0.32, -r * 0.62); ctx.lineTo(x + 2, -r * 0.5); ctx.stroke();
    // 몸통
    A.rrect(ctx, x, -r * 0.95, W, r * 0.68, 4); ctx.fillStyle = A.grad(ctx, x, 0, x + W, 0, [[0, hs(hue, 42, 50)], [0.5, hs(hue, 46, 60)], [1, hs(hue, 42, 40)]]); ctx.fill(); ink(ctx, 1.8);
    ctx.save(); A.rrect(ctx, x, -r * 0.95, W, r * 0.68, 4); ctx.clip();
    ctx.fillStyle = "rgba(255,255,255,.55)"; for (i = 0; i < 5; i++) ctx.fillRect(x + i * W / 5 + W / 10, -r * 0.95, W / 10, r * 0.7); // 줄무늬
    ctx.fillStyle = "rgba(0,0,0,.14)"; ctx.fillRect(x, -r * 0.4, W, r * 0.14); ctx.restore();
    wheel(-W * 0.28); wheel(W * 0.3);
    // 작업대
    wood(ctx, x - 3, -r * 1.02, W + 6, r * 0.09, 30, 30, 62, o.k, 1, false);
    // 유리 진열 + 물건
    ctx.beginPath(); ctx.moveTo(x + 4, -r * 1.02); ctx.lineTo(x + 8, -r * 1.34); ctx.lineTo(x + W * 0.55, -r * 1.34); ctx.lineTo(x + W * 0.55 + 4, -r * 1.02); ctx.closePath(); ctx.fillStyle = "rgba(200,235,240,.5)"; ctx.fill(); ink(ctx, 1.3);
    if (v === 0) { // 핫도그
      for (i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(x + 14 + i * 12, -r * 1.12, 6.5, 3, 0, 0, 6.3); ctx.fillStyle = "#e7b569"; ctx.fill(); ink(ctx, 0.9); ctx.beginPath(); ctx.ellipse(x + 14 + i * 12, -r * 1.14, 7, 1.6, 0, 0, 6.3); ctx.fillStyle = "#b8452d"; ctx.fill(); }
      [["#c4352a", W * 0.66], ["#e0b92a", W * 0.8]].forEach(function (b) { A.rrect(ctx, x + b[1], -r * 1.28, 5, r * 0.26, 1.5); ctx.fillStyle = b[0]; ctx.fill(); ink(ctx, 1); ctx.fillRect(x + b[1] + 1.5, -r * 1.34, 2, 4); });
      ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.2; for (i = 0; i < 3; i++) { var sx = x + W * 0.2 + i * 10; ctx.beginPath(); ctx.moveTo(sx, -r * 1.4); ctx.bezierCurveTo(sx + 4, -r * 1.55, sx - 4, -r * 1.7, sx + 2, -r * 1.85); ctx.stroke(); }
    } else { // 아이스크림
      for (i = 0; i < 3; i++) { var cx2 = x + W * 0.66 + i * 9; ctx.beginPath(); ctx.moveTo(cx2 - 3.5, -r * 1.14); ctx.lineTo(cx2, -r * 1.02); ctx.lineTo(cx2 + 3.5, -r * 1.14); ctx.fillStyle = "#d8a458"; ctx.fill(); ink(ctx, 0.9); ctx.beginPath(); ctx.arc(cx2, -r * 1.2, 4.2, 0, 6.3); ctx.fillStyle = hs(o.h2 + i * 70, 55, 78); ctx.fill(); ink(ctx, 0.9); }
      for (i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x + 14 + i * 12, -r * 1.14, 5, 3.14, 6.3); ctx.fillStyle = hs(o.h2 + 40 + i * 60, 55, 76); ctx.fill(); ink(ctx, 0.9); }
    }
    // 간판
    ctx.fillStyle = "#f4ead0"; A.rrect(ctx, x + W * 0.1, -r * 0.84, W * 0.8, r * 0.24, 2); ctx.fill(); ink(ctx, 1.2);
    ctx.fillStyle = hs(hue, 55, 30); ctx.font = FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.save(); if (o.f) ctx.scale(-1, 1); ctx.fillText(v === 0 ? "HOT DOG" : "ICE CREAM", 0, -r * 0.72); ctx.restore();
    // 파라솔
    var py = -r * 1.34, top = -r * 2.35, pw = r * 1.35;
    ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(W * 0.1, -r * 1.0); ctx.lineTo(W * 0.1, top); ctx.stroke(); ctx.strokeStyle = "#8a8a86"; ctx.lineWidth = 1.8; ctx.stroke();
    var px = W * 0.1, n = 7, sh = o.h;
    for (i = 0; i < n; i++) {
      var xa = px - pw + i * (2 * pw / n), xb = xa + 2 * pw / n;
      ctx.beginPath(); ctx.moveTo(px, top); ctx.lineTo(xa, py); ctx.quadraticCurveTo((xa + xb) / 2, py + 7, xb, py); ctx.closePath();
      ctx.fillStyle = i % 2 ? "#f1e7cf" : hs(sh, 55, 46); ctx.fill(); ink(ctx, 1.2);
    }
    ctx.beginPath(); ctx.arc(px, top - 2, 2.4, 0, 6.3); ctx.fillStyle = "#d8b03a"; ctx.fill(); ink(ctx, 1);
    ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.beginPath(); ctx.ellipse(px, py + 6, pw, 5, 0, 0, 3.14); ctx.fill();
  };
  T.park_lamp = function (ctx, o) { // 가로등
    var r = o.r, v = o.v || 0;
    shadow(ctx, r * 0.3, r * 0.06, 0.28);
    ctx.beginPath(); ctx.moveTo(-r * 0.2, 0); ctx.quadraticCurveTo(-r * 0.12, -r * 0.14, -r * 0.07, -r * 0.2); ctx.lineTo(-r * 0.05, -r * 1.7); ctx.lineTo(r * 0.05, -r * 1.7); ctx.lineTo(r * 0.07, -r * 0.2); ctx.quadraticCurveTo(r * 0.12, -r * 0.14, r * 0.2, 0); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, -r * 0.2, 0, r * 0.2, 0, [[0, "#5c6a62"], [0.4, "#7d8c82"], [1, "#3e4842"]]); ctx.fill(); ink(ctx, 1.6);
    ctx.fillStyle = "#4a554e"; ctx.fillRect(-r * 0.1, -r * 0.55, r * 0.2, r * 0.05); ink(ctx, 0);
    function globe(gx, gy, s) {
      ctx.beginPath(); ctx.moveTo(gx - s * 0.6, gy); ctx.lineTo(gx + s * 0.6, gy); ctx.lineTo(gx + s * 0.45, gy + s * 0.15); ctx.lineTo(gx - s * 0.45, gy + s * 0.15); ctx.closePath(); ctx.fillStyle = "#4a554e"; ctx.fill(); ink(ctx, 1.3);
      ctx.beginPath(); ctx.arc(gx, gy - s * 0.55, s * 0.55, 0, 6.3); ctx.fillStyle = rg(ctx, gx - s * 0.1, gy - s * 0.65, 1, s * 0.6, "#fff6c8", "#efd685"); ctx.fill(); ink(ctx, 1.4);
      ctx.beginPath(); ctx.moveTo(gx - s * 0.35, gy - s * 1.0); ctx.lineTo(gx, gy - s * 1.3); ctx.lineTo(gx + s * 0.35, gy - s * 1.0); ctx.closePath(); ctx.fillStyle = "#4a554e"; ctx.fill(); ink(ctx, 1.2);
    }
    if (v === 0) globe(0, -r * 1.7, r * 0.2);
    else { ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(0, -r * 1.55); ctx.quadraticCurveTo(-r * 0.2, -r * 1.55, -r * 0.3, -r * 1.7); ctx.moveTo(0, -r * 1.55); ctx.quadraticCurveTo(r * 0.2, -r * 1.55, r * 0.3, -r * 1.7); ctx.stroke(); globe(-r * 0.3, -r * 1.7, r * 0.15); globe(r * 0.3, -r * 1.7, r * 0.15); }
    if (v === 2) { ctx.fillStyle = hs(o.h, 55, 55); ctx.beginPath(); ctx.moveTo(r * 0.06, -r * 1.3); ctx.lineTo(r * 0.45, -r * 1.25); ctx.lineTo(r * 0.4, -r * 1.1); ctx.lineTo(r * 0.06, -r * 1.15); ctx.fill(); ink(ctx, 1); } // 현수 깃발
  };
  T.park_bin = function (ctx, o) {
    var r = o.r, v = o.v || 0, hue = o.h;
    shadow(ctx, r * 0.5, r * 0.08, 0.3);
    ctx.beginPath(); ctx.moveTo(-r * 0.38, -r * 0.9); ctx.lineTo(-r * 0.3, 0); ctx.lineTo(r * 0.3, 0); ctx.lineTo(r * 0.38, -r * 0.9); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, -r * 0.4, 0, r * 0.4, 0, [[0, hs(hue, 30, 40)], [0.35, hs(hue, 34, 56)], [1, hs(hue, 30, 30)]]); ctx.fill(); ink(ctx, 1.7);
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(20,15,10,.5)"; ctx.lineWidth = 1; for (var i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * r * 0.1, -r * 0.9); ctx.lineTo(i * r * 0.08, 0); ctx.stroke(); } ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.fillRect(-r * 0.4, -r * 0.1, r * 0.8, r * 0.1); ctx.restore();
    ctx.fillStyle = "#3d4440"; ctx.fillRect(-r * 0.4, -r * 0.62, r * 0.8, r * 0.05); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(-r * 0.4, -r * 0.62, r * 0.8, r * 0.05);
    if (v === 1) { // 넘치는 봉투
      ctx.beginPath(); ctx.moveTo(-r * 0.32, -r * 0.9); ctx.bezierCurveTo(-r * 0.4, -r * 1.25, r * 0.2, -r * 1.4, r * 0.3, -r * 0.9); ctx.fillStyle = "#d8dad0"; ctx.fill(); ink(ctx, 1.3);
      ctx.beginPath(); ctx.moveTo(r * 0.12, -r * 1.2); ctx.lineTo(r * 0.26, -r * 1.34); ctx.lineTo(r * 0.3, -r * 1.2); ctx.fillStyle = "#e6cf8a"; ctx.fill(); ink(ctx, 0.9);
    } else { ctx.beginPath(); ctx.ellipse(0, -r * 0.9, r * 0.38, r * 0.07, 0, 0, 6.3); ctx.fillStyle = v === 2 ? "#2b3a2f" : "#222a26"; ctx.fill(); ink(ctx, 1.5); }
    if (v === 2) { ctx.beginPath(); ctx.arc(0, -r * 0.36, r * 0.12, 0, 6.3); ctx.strokeStyle = "#e6efe0"; ctx.lineWidth = 1.5; ctx.stroke(); }
  };
  T.park_sign = function (ctx, o) { // 방향 표지판 (글자 고정)
    var r = o.r, v = o.v || 0, txt = ["PARK", "POND", "CAFE", "EXIT"][v % 4], dir = (v % 2) ? -1 : 1;
    shadow(ctx, r * 0.3, r * 0.05, 0.28);
    wood(ctx, -r * 0.05, -r * 1.3, r * 0.1, r * 1.3, 28, 30, 34, o.k, 1, true);
    ctx.save(); ctx.translate(0, -r * 1.05); ctx.beginPath(); var w = r * 0.9, h = r * 0.3;
    ctx.moveTo(-w * 0.5 * dir, -h / 2); ctx.lineTo(w * 0.35 * dir, -h / 2); ctx.lineTo(w * 0.55 * dir, 0); ctx.lineTo(w * 0.35 * dir, h / 2); ctx.lineTo(-w * 0.5 * dir, h / 2); ctx.closePath();
    ctx.fillStyle = hs(o.h, 36, 40); ctx.fill(); ink(ctx, 1.6);
    ctx.fillStyle = "#f3ead2"; ctx.font = "bold 9px 'DejaVu Sans', sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, -w * 0.06 * dir, 0.5); ctx.restore();
  };
  A.info.park_sign = { noflip: true };
  T.park_pigeons = function (ctx, o) { // 비둘기 무리 + 모이
    var r = o.r, rn = A.rnd(o.k), v = o.v || 0, n = [3, 4, 5][v % 3], i;
    ctx.fillStyle = "#e9d9a0"; for (i = 0; i < 12; i++) { ctx.fillRect((rn() - 0.5) * r * 3, -2 + rn() * 5, 1.4, 1.4); }
    for (i = 0; i < n; i++) {
      var px = (i - (n - 1) / 2) * r * 0.85 + (rn() - 0.5) * r * 0.2, py = (rn() - 0.3) * 7, s = r * (0.45 + rn() * 0.1), dir = i % 2 ? -1 : 1, peck = (i + v) % 2;
      ctx.save(); ctx.translate(px, py); ctx.scale(dir, 1);
      shadow(ctx, s * 0.8, s * 0.2, 0.25);
      ctx.strokeStyle = "#c46b52"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-s * 0.1, -s * 0.2); ctx.lineTo(-s * 0.15, 0); ctx.moveTo(s * 0.1, -s * 0.2); ctx.lineTo(s * 0.1, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(s * 0.7, -s * 0.5); ctx.quadraticCurveTo(s * 0.4, -s * 1.0, -s * 0.2, -s * 0.9); ctx.quadraticCurveTo(-s * 0.9, -s * 0.9, -s * 1.05, -s * 0.55); ctx.lineTo(-s * 1.3, -s * 0.3); ctx.lineTo(-s * 0.7, -s * 0.3); ctx.quadraticCurveTo(0, -s * 0.1, s * 0.7, -s * 0.5);
      ctx.fillStyle = A.grad(ctx, 0, -s, 0, 0, [[0, hs(220, 8, 66)], [1, hs(220, 10, 44)]]); ctx.fill(); ink(ctx, 1.1);
      ctx.beginPath(); ctx.ellipse(-s * 0.1, -s * 0.6, s * 0.3, s * 0.2, -0.4, 0, 6.3); ctx.fillStyle = hs(220, 8, 36); ctx.fill();
      var hy = peck ? -s * 0.35 : -s * 1.15, hx = peck ? s * 0.95 : s * 0.75;
      ctx.beginPath(); ctx.moveTo(s * 0.6, -s * 0.7); ctx.quadraticCurveTo(s * 0.8, -s * 0.85, hx, hy); ctx.strokeStyle = INK; ctx.lineWidth = s * 0.45 + 1.6; ctx.stroke(); ctx.strokeStyle = hs(270, 25, 46); ctx.lineWidth = s * 0.45; ctx.stroke();
      ctx.beginPath(); ctx.arc(hx, hy, s * 0.28, 0, 6.3); ctx.fillStyle = hs(220, 8, 60); ctx.fill(); ink(ctx, 1);
      ctx.beginPath(); ctx.moveTo(hx + s * 0.25, hy - s * 0.04); ctx.lineTo(hx + s * 0.55, hy + s * 0.1); ctx.lineTo(hx + s * 0.25, hy + s * 0.1); ctx.fillStyle = "#d89a4a"; ctx.fill(); ink(ctx, 0.8);
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(hx + s * 0.08, hy - s * 0.05, 0.9, 0, 6.3); ctx.fill();
      ctx.restore();
    }
  };
  T.park_dog = function (ctx, o) { // 산책 중인 강아지 (원점: 발 중앙). lx,ly = 줄 끝(주인 손) 상대좌표
    var r = o.r, v = o.v || 0, coat = hs(o.h, v === 1 ? 6 : 42, v === 1 ? 20 : 52), patch = hs(o.h + 15, 40, v === 2 ? 92 : 28), rn = A.rnd(o.k);
    shadow(ctx, r * 0.95, r * 0.14, 0.3);
    // 줄
    var lx = o.lx == null ? -r * 1.2 : o.lx, ly = o.ly == null ? -r * 1.8 : o.ly;
    ctx.beginPath(); ctx.moveTo(r * 0.66, -r * 0.82); ctx.quadraticCurveTo((lx + r * 0.66) / 2, -r * 0.1 + Math.min(0, ly) * 0.1, lx, ly); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = hs(o.h2, 60, 48); ctx.lineWidth = 1; ctx.stroke();
    // 다리(뒤)
    function lg(gx, d) { ctx.beginPath(); ctx.moveTo(gx, -r * 0.42); ctx.lineTo(gx + d, 0); ctx.strokeStyle = INK; ctx.lineWidth = r * 0.22 + 1.6; ctx.stroke(); ctx.strokeStyle = coat; ctx.lineWidth = r * 0.22; ctx.stroke(); ctx.beginPath(); ctx.ellipse(gx + d + 1.5, -1, r * 0.17, r * 0.07, 0, 0, 6.3); ctx.fillStyle = v === 2 ? patch : coat; ctx.fill(); ink(ctx, 1); }
    lg(-r * 0.45, -3); lg(r * 0.35, 3);
    // 꼬리
    ctx.beginPath(); ctx.moveTo(-r * 0.78, -r * 0.78); ctx.quadraticCurveTo(-r * 1.15, -r * 1.0, -r * 1.05, -r * 1.35); ctx.strokeStyle = INK; ctx.lineWidth = r * 0.2 + 1.6; ctx.stroke(); ctx.strokeStyle = coat; ctx.lineWidth = r * 0.2; ctx.stroke();
    // 몸
    ctx.beginPath(); ctx.ellipse(0, -r * 0.68, r * 0.85, r * 0.4, 0, 0, 6.3); ctx.fillStyle = A.grad(ctx, 0, -r * 1.1, 0, -r * 0.3, [[0, coat], [1, hs(o.h, 40, 36)]]); ctx.fill(); ink(ctx, 1.6);
    ctx.save(); ctx.clip();
    if (v === 0) { ctx.fillStyle = patch; ctx.beginPath(); ctx.ellipse(-r * 0.1, -r * 0.45, r * 0.5, r * 0.18, 0, 0, 6.3); ctx.fill(); }
    if (v === 1) { ctx.fillStyle = hs(o.h + 190, 20, 70, 0.9); for (var i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(-r * 0.7 + rn() * r * 1.4, -r * 1.0 + rn() * r * 0.6, 1.6 + rn() * 2, 0, 6.3); ctx.fill(); } }
    if (v === 2) { ctx.strokeStyle = "rgba(120,100,80,.5)"; ctx.lineWidth = 1; for (i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-r * 0.7 + i * r * 0.17, -r * 0.65, 4, 0.5, 2.6); ctx.stroke(); } }
    ctx.restore();
    lg(-r * 0.2, 2); lg(r * 0.58, -2);
    // 머리
    ctx.beginPath(); ctx.moveTo(r * 0.62, -r * 0.98); ctx.lineTo(r * 0.82, -r * 1.14); ctx.strokeStyle = INK; ctx.lineWidth = r * 0.34 + 1.6; ctx.stroke(); ctx.strokeStyle = coat; ctx.lineWidth = r * 0.34; ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.88, -r * 1.12, r * 0.3, 0, 6.3); ctx.fillStyle = coat; ctx.fill(); ink(ctx, 1.5);
    ctx.beginPath(); ctx.ellipse(r * 1.14, -r * 1.04, r * 0.24, r * 0.15, 0.1, 0, 6.3); ctx.fillStyle = v === 2 ? "#f0e6d2" : patch; ctx.fill(); ink(ctx, 1.3);
    ctx.beginPath(); ctx.arc(r * 1.3, -r * 1.07, r * 0.07, 0, 6.3); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.arc(r * 0.95, -r * 1.2, r * 0.045, 0, 6.3); ctx.fill();
    // 귀
    ctx.beginPath(); if (v === 2) { ctx.moveTo(r * 0.72, -r * 1.32); ctx.lineTo(r * 0.66, -r * 1.62); ctx.lineTo(r * 0.9, -r * 1.38); } else { ctx.moveTo(r * 0.7, -r * 1.3); ctx.quadraticCurveTo(r * 0.45, -r * 1.2, r * 0.55, -r * 0.88); ctx.quadraticCurveTo(r * 0.8, -r * 0.95, r * 0.82, -r * 1.3); }
    ctx.fillStyle = v === 0 ? patch : hs(o.h, 40, 30); ctx.fill(); ink(ctx, 1.3);
    // 목줄 + 혀
    ctx.beginPath(); ctx.moveTo(r * 0.64, -r * 0.92); ctx.lineTo(r * 0.7, -r * 1.12); ctx.strokeStyle = hs(o.h2, 60, 48); ctx.lineWidth = 2.2; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(r * 1.24, -r * 0.9, 2, 3.4, 0, 0, 6.3); ctx.fillStyle = "#e0707c"; ctx.fill(); ink(ctx, 0.8);
  };
  T.park_balloon = function (ctx, o) { // 풍선 (원점: 줄 아랫끝 = 손)
    var r = o.r, v = o.v || 0, n = [1, 2, 3][v % 3], i;
    for (i = 0; i < n; i++) {
      var ang = (i - (n - 1) / 2) * 0.35, len = r * (2.2 + (i % 2) * 0.5), bx = Math.sin(ang) * len, by = -Math.cos(ang) * len, br = r * (n === 1 ? 0.5 : 0.42);
      var col = hs(o.h + i * 80, 62, 56);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(bx * 0.4 + 3, by * 0.5, bx, by + br); ctx.strokeStyle = "rgba(43,33,24,.8)"; ctx.lineWidth = 0.8; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx, by + br + 2); ctx.quadraticCurveTo(bx - br * 1.15, by + br * 0.3, bx - br * 0.9, by - br * 0.4); ctx.quadraticCurveTo(bx - br * 0.4, by - br * 1.2, bx, by - br * 1.1); ctx.quadraticCurveTo(bx + br * 0.6, by - br * 1.15, bx + br * 0.95, by - br * 0.3); ctx.quadraticCurveTo(bx + br * 0.9, by + br * 0.4, bx, by + br + 2);
      ctx.fillStyle = rg(ctx, bx - br * 0.35, by - br * 0.45, 1, br * 1.4, hs(o.h + i * 80, 60, 74), col); ctx.fill(); ink(ctx, 1.4);
      ctx.beginPath(); ctx.moveTo(bx - 2, by + br + 2); ctx.lineTo(bx, by + br + 5); ctx.lineTo(bx + 2, by + br + 2); ctx.fillStyle = col; ctx.fill(); ink(ctx, 0.9);
      ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.beginPath(); ctx.ellipse(bx - br * 0.4, by - br * 0.45, br * 0.15, br * 0.28, 0.5, 0, 6.3); ctx.fill();
    }
  };
  T.park_kite = function (ctx, o) { // 연 (원점: 연 중심). sx,sy = 줄 끝 상대좌표
    var r = o.r, v = o.v || 0, i;
    var sx = o.sx == null ? -r * 2 : o.sx, sy = o.sy == null ? r * 6 : o.sy;
    ctx.beginPath(); ctx.moveTo(0, r * 0.6); ctx.quadraticCurveTo(sx * 0.2 + 10, sy * 0.5, sx, sy); ctx.strokeStyle = "rgba(43,33,24,.65)"; ctx.lineWidth = 0.8; ctx.stroke();
    // 꼬리
    ctx.beginPath(); ctx.moveTo(0, r * 0.7); ctx.bezierCurveTo(-r * 0.5, r * 1.3, r * 0.6, r * 1.7, -r * 0.2, r * 2.3); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
    for (i = 0; i < 3; i++) { var ty = r * (1.1 + i * 0.4), tx = (i % 2 ? 1 : -1) * r * 0.16; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx - 4, ty - 3); ctx.lineTo(tx - 4, ty + 3); ctx.moveTo(tx, ty); ctx.lineTo(tx + 4, ty - 3); ctx.lineTo(tx + 4, ty + 3); ctx.closePath(); ctx.fillStyle = hs(o.h + 120 + i * 40, 60, 56); ctx.fill(); ink(ctx, 0.8); }
    var c1 = hs(o.h, 62, 56), c2 = hs(o.h + 160, 50, 82);
    if (v === 0) { ctx.beginPath(); ctx.moveTo(0, -r * 0.9); ctx.lineTo(r * 0.6, -r * 0.1); ctx.lineTo(0, r * 0.65); ctx.lineTo(-r * 0.6, -r * 0.1); ctx.closePath(); ctx.fillStyle = c1; ctx.fill(); ink(ctx, 1.5);
      ctx.beginPath(); ctx.moveTo(0, -r * 0.9); ctx.lineTo(0, r * 0.65); ctx.moveTo(-r * 0.6, -r * 0.1); ctx.lineTo(r * 0.6, -r * 0.1); ink(ctx, 1);
      ctx.beginPath(); ctx.moveTo(0, -r * 0.1); ctx.lineTo(r * 0.6, -r * 0.1); ctx.lineTo(0, r * 0.65); ctx.closePath(); ctx.fillStyle = c2; ctx.fill(); ink(ctx, 1); }
    else if (v === 1) { ctx.beginPath(); ctx.moveTo(0, -r * 0.9); ctx.lineTo(r * 0.75, r * 0.45); ctx.lineTo(-r * 0.75, r * 0.45); ctx.closePath(); ctx.fillStyle = c1; ctx.fill(); ink(ctx, 1.5);
      ctx.beginPath(); ctx.moveTo(0, -r * 0.9); ctx.lineTo(0, r * 0.45); ink(ctx, 1); ctx.beginPath(); ctx.moveTo(0, -r * 0.1); ctx.lineTo(r * 0.75, r * 0.45); ctx.lineTo(0, r * 0.45); ctx.closePath(); ctx.fillStyle = c2; ctx.fill(); ink(ctx, 1); }
    else { for (i = 0; i < 4; i++) { var a0 = i * 1.57, a1 = a0 + 1.57; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a0 - 0.8) * r * 0.9, Math.sin(a0 - 0.8) * r * 0.9); ctx.lineTo(Math.cos(a1 - 0.8) * r * 0.9, Math.sin(a1 - 0.8) * r * 0.9); ctx.closePath(); ctx.fillStyle = i % 2 ? c1 : c2; ctx.fill(); ink(ctx, 1.2); } }
  };
  T.park_ducks = function (ctx, o) { // 연못 위 오리
    var r = o.r, v = o.v || 0, rn = A.rnd(o.k), i;
    function duck(x, y, s, col, white, dir) {
      ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
      ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(0, 1, s * 1.5, s * 0.3, 0, 0, 6.3); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-s * 1.1, -s * 0.5); ctx.quadraticCurveTo(-s * 0.9, 0, -s * 0.1, 0.5); ctx.quadraticCurveTo(s * 0.9, 0.5, s * 1.0, -s * 0.5); ctx.quadraticCurveTo(s * 0.4, -s * 0.8, -s * 0.4, -s * 0.6); ctx.quadraticCurveTo(-s * 0.9, -s * 0.9, -s * 1.1, -s * 0.5);
      ctx.fillStyle = white ? "#f2ece0" : col; ctx.fill(); ink(ctx, 1.1);
      if (!white) { ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.beginPath(); ctx.ellipse(-s * 0.1, -s * 0.35, s * 0.4, s * 0.12, 0.1, 0, 6.3); ctx.fill(); }
      ctx.beginPath(); ctx.arc(s * 0.85, -s * 1.0, s * 0.38, 0, 6.3); ctx.fillStyle = white ? "#f2ece0" : hs(150, 40, 30); ctx.fill(); ink(ctx, 1);
      ctx.beginPath(); ctx.moveTo(s * 1.15, -s * 1.05); ctx.lineTo(s * 1.6, -s * 0.9); ctx.lineTo(s * 1.15, -s * 0.8); ctx.fillStyle = "#e0a63a"; ctx.fill(); ink(ctx, 0.8);
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(s * 0.95, -s * 1.08, 0.8, 0, 6.3); ctx.fill(); ctx.restore();
    }
    var c = hs(o.h, 25, 44);
    if (v === 0) { duck(-r * 0.5, 0, r * 0.34, c, false, 1); duck(r * 0.5, 3, r * 0.3, hs(o.h + 20, 20, 50), false, -1); }
    else if (v === 1) { duck(-r * 0.4, 0, r * 0.36, c, false, 1); for (i = 0; i < 3; i++) duck(r * (0.1 + i * 0.28), 3 + (i % 2) * 2, r * 0.16, "#e3c25a", false, 1); }
    else { duck(0, 0, r * 0.45, c, true, 1); ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.1); ctx.quadraticCurveTo(-r * 0.7, -r * 0.5, -r * 0.45, -r * 0.7); ink(ctx, 0.8); }
  };
  T.park_bike = function (ctx, o) { // 세워둔 자전거
    var r = o.r, v = o.v || 0, fc = hs(o.h, 52, 46), wr = r * 0.4, i;
    shadow(ctx, r * 0.9, r * 0.09, 0.28);
    function wheel(cx) { ctx.beginPath(); ctx.arc(cx, -wr, wr, 0, 6.3); ctx.strokeStyle = INK; ctx.lineWidth = 3.2; ctx.stroke(); ctx.strokeStyle = "#cfc6b2"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.lineWidth = 0.6; ctx.strokeStyle = "#555"; for (var k = 0; k < 8; k++) { var a = k * 0.785; ctx.beginPath(); ctx.moveTo(cx, -wr); ctx.lineTo(cx + Math.cos(a) * wr, -wr + Math.sin(a) * wr); ctx.stroke(); } }
    wheel(-r * 0.62); wheel(r * 0.62);
    function bar(x0, y0, x1, y1) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); ctx.strokeStyle = fc; ctx.lineWidth = 2.4; ctx.stroke(); }
    bar(-r * 0.62, -wr, -r * 0.1, -r * 0.88); bar(-r * 0.1, -r * 0.88, r * 0.45, -r * 0.88); bar(-r * 0.62, -wr, -r * 0.05, -wr); bar(-r * 0.05, -wr, r * 0.45, -r * 0.88); bar(-r * 0.1, -r * 0.88, -r * 0.05, -wr); bar(r * 0.45, -r * 0.88, r * 0.62, -wr); bar(r * 0.45, -r * 0.88, r * 0.4, -r * 1.05);
    ctx.beginPath(); ctx.moveTo(r * 0.3, -r * 1.07); ctx.lineTo(r * 0.5, -r * 1.07); ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-r * 0.12, -r * 0.96, r * 0.2, r * 0.06, 0, 0, 6.3); ctx.fillStyle = "#3d3430"; ctx.fill(); ink(ctx, 1.2);
    if (v === 1) { A.rrect(ctx, r * 0.5, -r * 1.12, r * 0.32, r * 0.24, 2); ctx.fillStyle = "#c79b52"; ctx.fill(); ink(ctx, 1.2); ctx.strokeStyle = "rgba(60,40,10,.5)"; ctx.lineWidth = 0.7; for (i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(r * 0.5 + i * r * 0.08, -r * 1.12); ctx.lineTo(r * 0.5 + i * r * 0.08, -r * 0.88); ctx.stroke(); } ctx.beginPath(); ctx.arc(r * 0.66, -r * 1.14, r * 0.1, 0, 6.3); ctx.fillStyle = "#e9a0b4"; ctx.fill(); ink(ctx, 0.8); }
    if (v === 2) { ctx.beginPath(); ctx.arc(-r * 0.6, -r * 0.98, r * 0.09, 0, 6.3); ctx.fillStyle = "#e0e0d0"; ctx.fill(); ink(ctx, 1); }
  };
})();
