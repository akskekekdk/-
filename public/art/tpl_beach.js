/* 템플릿 beach: 여름 해변 산책로. 물체 접두어 beach_ */
(function () {
  var A = ART, INK = A.INK, hs = A.hs, T = A.types;
  var FONT = "'IPAGothic','Noto Sans',sans-serif";
  function ink(ctx, lw) { ctx.lineWidth = lw || 1.5; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function rg(ctx, x, y, r0, r1, c0, c1) { var g = ctx.createRadialGradient(x, y, r0, x, y, r1); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; }
  function shadow(ctx, w, h, a) { ctx.save(); ctx.fillStyle = "rgba(60,40,15," + (a || 0.28) + ")"; ctx.beginPath(); ctx.ellipse(0, 0, w, h, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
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
  function nail(ctx, x, y) { ctx.fillStyle = "#3a2e22"; ctx.beginPath(); ctx.arc(x, y, 0.9, 0, 6.3); ctx.fill(); }
  function cloud(ctx, x, y, s) {
    ctx.beginPath(); ctx.moveTo(x - s, y);
    ctx.bezierCurveTo(x - s * 1.1, y - s * 0.5, x - s * 0.5, y - s * 0.7, x - s * 0.35, y - s * 0.4);
    ctx.bezierCurveTo(x - s * 0.2, y - s * 1.0, x + s * 0.5, y - s * 1.0, x + s * 0.5, y - s * 0.45);
    ctx.bezierCurveTo(x + s * 0.9, y - s * 0.7, x + s * 1.3, y - s * 0.2, x + s * 1.0, y);
    ctx.closePath(); ctx.fillStyle = A.grad(ctx, 0, y - s, 0, y, [[0, "rgba(255,255,250,.97)"], [1, "rgba(226,232,236,.97)"]]); ctx.fill(); ink(ctx, 1.1);
  }

  // ---------- 배경 ----------
  A.tpl.beach = {
    bg: function (ctx, rc, p) {
      var r = A.rnd(p.seed || 5), W = rc.w, H = rc.h, HZ = p.hz || 92, SH = p.sh || 150;
      var sky = p.sky == null ? 205 : p.sky, sea = p.sea == null ? 190 : p.sea, sand = p.sand == null ? 40 : p.sand;
      ctx.save(); ctx.translate(rc.x, rc.y);
      // 하늘
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, HZ, [[0, hs(sky, 55, 58)], [1, hs(sky - 8, 60, 86)]]); ctx.fillRect(0, 0, W, HZ + 2);
      var sx = p.sunx == null ? 240 : p.sunx;
      ctx.fillStyle = rg(ctx, sx, 28, 4, 62, "rgba(255,240,170,.9)", "rgba(255,240,170,0)"); ctx.fillRect(0, 0, W, HZ);
      ctx.beginPath(); ctx.arc(sx, 28, 13, 0, 6.3); ctx.fillStyle = "#fff3b8"; ctx.fill(); ink(ctx, 1.2);
      for (var rr = 0; rr < 12; rr++) { var a = rr * 0.5236; ctx.beginPath(); ctx.moveTo(sx + Math.cos(a) * 17, 28 + Math.sin(a) * 17); ctx.lineTo(sx + Math.cos(a) * 24, 28 + Math.sin(a) * 24); ctx.strokeStyle = "rgba(255,225,120,.9)"; ctx.lineWidth = 1.6; ctx.stroke(); }
      var cn = 3; for (var c = 0; c < cn; c++) cloud(ctx, 30 + c * 105 + r() * 30, 20 + r() * 34, 16 + r() * 12);
      // 먼 갑(곶)
      var hx = p.hillx == null ? 40 : p.hillx;
      ctx.beginPath(); ctx.moveTo(hx - 70, HZ + 1); ctx.quadraticCurveTo(hx - 20, HZ - 26, hx + 20, HZ - 14); ctx.quadraticCurveTo(hx + 50, HZ - 6, hx + 70, HZ + 1); ctx.closePath();
      ctx.fillStyle = hs(sea + 20, 22, 62); ctx.fill(); ink(ctx, 1);
      // 바다
      ctx.fillStyle = A.grad(ctx, 0, HZ, 0, SH, [[0, hs(sea, 45, 62)], [0.6, hs(sea + 6, 52, 52)], [1, hs(sea + 12, 56, 62)]]); ctx.fillRect(0, HZ, W, SH - HZ + 2);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, HZ); ctx.lineTo(W, HZ); ctx.stroke();
      // 물결선
      ctx.lineCap = "round";
      for (var i = 0; i < 44; i++) {
        var t = r(), wy = HZ + 5 + t * (SH - HZ - 14), wx = r() * W, wl = 8 + t * 22;
        ctx.strokeStyle = r() < 0.5 ? "rgba(255,255,255,.62)" : hs(sea + 10, 40, 36, 0.5); ctx.lineWidth = 0.8 + t * 0.9;
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + wl * 0.25, wy - 2.5 - t * 2, wx + wl * 0.5, wy); ctx.quadraticCurveTo(wx + wl * 0.75, wy + 2.5 + t * 2, wx + wl, wy); ctx.stroke();
      }
      // 햇빛 반짝임
      ctx.strokeStyle = "rgba(255,248,200,.7)"; ctx.lineWidth = 1.2; for (var q = 0; q < 8; q++) { var qy = HZ + 4 + q * 5; ctx.beginPath(); ctx.moveTo(sx - 10 + r() * 6 - q * 0.6, qy); ctx.lineTo(sx + 8 + r() * 8 + q, qy); ctx.stroke(); }
      // 해안선: 거품 + 젖은 모래
      function shore(off) { ctx.beginPath(); ctx.moveTo(0, SH + off); for (var x = 0; x <= W; x += 16) ctx.lineTo(x + 8, SH + off + Math.sin(x * 0.045 + (p.seed || 0)) * 5 + Math.sin(x * 0.11) * 2); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); }
      ctx.fillStyle = A.grad(ctx, 0, SH, 0, H, [[0, hs(sand, 38, 64)], [0.18, hs(sand, 44, 74)], [1, hs(sand + 4, 46, 66)]]);
      shore(0); ctx.fill();
      // 젖은 모래 띠
      ctx.save(); shore(0); ctx.clip(); ctx.fillStyle = hs(sand, 34, 52, 0.55); ctx.fillRect(0, SH - 8, W, 22); ctx.restore();
      // 거품
      shore(-2); ctx.save(); ctx.clip(); ctx.restore();
      ctx.beginPath(); ctx.moveTo(0, SH - 3); for (var x2 = 0; x2 <= W; x2 += 16) ctx.lineTo(x2 + 8, SH - 3 + Math.sin(x2 * 0.045 + (p.seed || 0)) * 5 + Math.sin(x2 * 0.11) * 2);
      ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.85)"; for (var b = 0; b < 16; b++) { ctx.beginPath(); ctx.arc(r() * W, SH - 4 + r() * 8, 1 + r() * 1.6, 0, 6.3); ctx.fill(); }
      // 모래 질감: 잔물결, 점, 조개, 발자국
      ctx.strokeStyle = hs(sand, 34, 50, 0.35); ctx.lineWidth = 0.9;
      for (var m = 0; m < 22; m++) { var my = SH + 22 + r() * (H - SH - 30), mx = r() * W, ml = 14 + r() * 26; ctx.beginPath(); ctx.moveTo(mx, my); ctx.quadraticCurveTo(mx + ml * 0.5, my - 2.2, mx + ml, my + 0.4); ctx.stroke(); }
      A.grain(ctx, 0, SH, W, H - SH, (p.seed || 1) + 4, 700, 0.11);
      ctx.fillStyle = hs(sand, 30, 44, 0.45); for (var d = 0; d < 26; d++) { ctx.beginPath(); ctx.ellipse(r() * W, SH + 18 + r() * (H - SH - 20), 1.2 + r() * 1.8, 0.7 + r() * 0.8, 0, 0, 6.3); ctx.fill(); }
      for (var s = 0; s < 6; s++) { // 작은 조개
        var qx = r() * W, qy2 = SH + 40 + r() * (H - SH - 60); ctx.beginPath(); ctx.moveTo(qx - 2.5, qy2); ctx.quadraticCurveTo(qx, qy2 - 4, qx + 2.5, qy2); ctx.closePath(); ctx.fillStyle = hs(r() < 0.5 ? 20 : 340, 40, 82); ctx.fill(); ink(ctx, 0.7);
      }
      for (var f = 0; f < 5; f++) { var fx = 150 + f * 11 + r() * 3, fy = 296 - f * 7; ctx.fillStyle = hs(sand, 30, 52, 0.5); ctx.beginPath(); ctx.ellipse(fx + (f % 2) * 7, fy, 2.6, 4.2, 0.2, 0, 6.3); ctx.fill(); }
      // 앞쪽 산책로 널빤지 띠
      var by = 304; ctx.fillStyle = "rgba(60,40,15,.25)"; ctx.fillRect(0, by - 4, W, 4);
      wood(ctx, -4, by, W + 8, H - by + 4, p.wd == null ? 30 : p.wd, 36, 48, (p.seed || 1) + 7, 2, false);
      ctx.strokeStyle = "rgba(43,33,24,.7)"; ctx.lineWidth = 1; for (var k = 0; k < 10; k++) { var kx = ((k * 41 + (p.seed || 0) % 20) % W); ctx.beginPath(); ctx.moveTo(kx, by); ctx.lineTo(kx - 3, H); ctx.stroke(); nail(ctx, kx + 4, by + 5); }
      // 비네팅
      var lg = ctx.createRadialGradient(W * 0.5, H * 0.45, 70, W * 0.5, H * 0.5, W * 0.85); lg.addColorStop(0, "rgba(255,235,170,.08)"); lg.addColorStop(1, "rgba(60,30,5,.22)"); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
  };

  // ---------- 물체 ----------
  T.beach_boat = function (ctx, o) { // 요트 (원점: 물선 중앙)
    var r = o.r, v = o.v || 0, hue = o.h;
    ctx.save(); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.beginPath(); ctx.ellipse(0, 0.04 * r, r * 1.05, r * 0.07, 0, 0, 6.3); ctx.fill(); ctx.restore();
    var hull = function (c) { ctx.beginPath(); ctx.moveTo(-r * 0.95, -r * 0.3); ctx.lineTo(r * 0.95, -r * 0.3); ctx.quadraticCurveTo(r * 0.75, r * 0.12, r * 0.4, r * 0.12); ctx.lineTo(-r * 0.55, r * 0.12); ctx.quadraticCurveTo(-r * 0.85, 0, -r * 0.95, -r * 0.3); ctx.closePath(); ctx.fillStyle = A.grad(ctx, 0, -r * 0.3, 0, r * 0.12, [[0, c], [1, hs(hue + 10, 40, 28)]]); ctx.fill(); ink(ctx, 1.4); };
    if (v === 3) { // 작은 어선 + 오두막
      hull(hs(hue, 48, 44)); ctx.fillStyle = "#f1e8d2"; ctx.fillRect(-r * 0.9, -r * 0.4, r * 1.8, r * 0.1); ink(ctx, 0.8);
      A.rrect(ctx, -r * 0.1, -r * 0.85, r * 0.55, r * 0.55, 2); ctx.fillStyle = "#efe3c6"; ctx.fill(); ink(ctx, 1.2); ctx.fillStyle = hs(hue, 50, 40); ctx.fillRect(-r * 0.14, -r * 0.92, r * 0.63, r * 0.1); ink(ctx, 1);
      ctx.fillStyle = "#6fa6c4"; ctx.fillRect(r * 0.0, -r * 0.7, r * 0.18, r * 0.18); ink(ctx, 0.8);
      ctx.beginPath(); ctx.moveTo(-r * 0.55, -r * 0.3); ctx.lineTo(-r * 0.55, -r * 1.2); ink(ctx, 1.3);
      ctx.beginPath(); ctx.moveTo(-r * 0.55, -r * 1.2); ctx.lineTo(-r * 0.3, -r * 1.12); ctx.lineTo(-r * 0.55, -r * 1.02); ctx.closePath(); ctx.fillStyle = hs(hue + 160, 55, 50); ctx.fill(); ink(ctx, 0.9);
      return;
    }
    ctx.beginPath(); ctx.moveTo(0, -r * 0.3); ctx.lineTo(0, -r * 2.2); ink(ctx, 1.6);
    var sc1 = hs(hue, 55, 62), sc2 = hs(hue, 25, 94);
    // 메인 돛
    ctx.beginPath(); ctx.moveTo(r * 0.06, -r * 2.15); ctx.quadraticCurveTo(r * 0.75, -r * 1.2, r * 0.85, -r * 0.4); ctx.lineTo(r * 0.06, -r * 0.4); ctx.closePath();
    ctx.fillStyle = v === 2 ? sc1 : sc2; ctx.fill(); ink(ctx, 1.3);
    if (v === 2) { ctx.save(); ctx.clip(); ctx.fillStyle = sc2; for (var i = 0; i < 3; i++) ctx.fillRect(0, -r * 1.9 + i * r * 0.55, r, r * 0.22); ctx.restore(); }
    if (v === 0) { ctx.save(); ctx.clip(); ctx.fillStyle = sc1; ctx.fillRect(0, -r * 0.8, r, r * 0.4); ctx.restore(); ctx.beginPath(); ctx.moveTo(r * 0.06, -r * 0.8); ctx.lineTo(r * 0.8, -r * 0.8); ink(ctx, 0.8); }
    // 앞 돛
    ctx.beginPath(); ctx.moveTo(-r * 0.06, -r * 2.0); ctx.quadraticCurveTo(-r * 0.4, -r * 1.0, -r * 0.8, -r * 0.4); ctx.lineTo(-r * 0.06, -r * 0.4); ctx.closePath(); ctx.fillStyle = v === 1 ? hs(hue + 40, 60, 60) : sc2; ctx.fill(); ink(ctx, 1.2);
    ctx.beginPath(); ctx.moveTo(0, -r * 2.2); ctx.lineTo(r * 0.28, -r * 2.12); ctx.lineTo(0, -r * 2.02); ctx.closePath(); ctx.fillStyle = "#d8453a"; ctx.fill(); ink(ctx, 0.9);
    hull(hs(hue + 190, 35, 42));
    ctx.fillStyle = "#f1e8d2"; ctx.fillRect(-r * 0.93, -r * 0.34, r * 1.86, r * 0.07); ink(ctx, 0.7);
    for (var w = 0; w < 3; w++) { ctx.beginPath(); ctx.arc(-r * 0.4 + w * r * 0.3, -r * 0.18, r * 0.04, 0, 6.3); ctx.fillStyle = "#f6efd8"; ctx.fill(); ink(ctx, 0.6); }
  };

  T.beach_umbrella = function (ctx, o) { // 파라솔 (원점: 기둥 바닥)
    var r = o.r, v = o.v || 0, hue = o.h, n = v === 3 ? 10 : 8, tilt = (v === 2 ? -0.17 : 0.1);
    ctx.save(); ctx.translate(r * 0.3, 0); shadow(ctx, r * 1.25, r * 0.22, 0.22); ctx.restore();
    ctx.save(); ctx.rotate(tilt);
    var ph = r * 2.0; wood(ctx, -r * 0.035, -ph, r * 0.07, ph, 32, 20, 82, o.k, 1, true);
    var cy = -ph + r * 0.12, W = r * 1.35, Hh = r * 0.62;
    for (var i = 0; i < n; i++) {
      var a0 = -1 + 2 * i / n, a1 = -1 + 2 * (i + 1) / n, xa = a0 * W, xb = a1 * W;
      ctx.beginPath(); ctx.moveTo(0, cy - Hh);
      ctx.quadraticCurveTo(xa * 0.8, cy - Hh * 0.85 + 0.0, xa, cy + Math.abs(a0) * 0.0);
      ctx.quadraticCurveTo((xa + xb) / 2, cy + r * 0.2, xb, cy);
      ctx.quadraticCurveTo(xb * 0.8, cy - Hh * 0.85, 0, cy - Hh); ctx.closePath();
      var odd = i % 2, col = v === 1 ? (odd ? hs(hue, 60, 58) : hs(hue + 28, 70, 70)) : (odd ? hs(hue, 62, 52) : hs(48, 30, 92));
      if (v === 3) col = (i % 3 === 0) ? hs(hue, 60, 52) : (i % 3 === 1 ? hs(hue + 160, 45, 52) : hs(48, 30, 92));
      ctx.fillStyle = col; ctx.fill(); ink(ctx, 1.2);
    }
    ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.beginPath(); ctx.ellipse(-W * 0.35, cy - Hh * 0.5, W * 0.25, Hh * 0.2, -0.4, 0, 6.3); ctx.fill();
    // 가장자리 장식
    if (v === 1) { for (var t = 0; t < 9; t++) { var tx = -W + t * W / 4.5; ctx.beginPath(); ctx.arc(tx, cy + 4, 2.2, 0, 6.3); ctx.fillStyle = hs(hue, 60, 48); ctx.fill(); ink(ctx, 0.7); } }
    ctx.beginPath(); ctx.arc(0, cy - Hh - 1, r * 0.06, 0, 6.3); ctx.fillStyle = "#8d6b3d"; ctx.fill(); ink(ctx, 1);
    ctx.restore();
  };

  T.beach_lounger = function (ctx, o) { // 선베드 (원점: 바닥 중앙, 오른쪽 방향이 발쪽)
    var r = o.r, v = o.v || 0, hue = o.h, L = r * 2.0;
    shadow(ctx, L * 0.55, r * 0.12, 0.25);
    var leg = function (x) { ctx.beginPath(); ctx.moveTo(x, -r * 0.3); ctx.lineTo(x + 3, 0); ink(ctx, 2.2); ctx.strokeStyle = "#8d6b3d"; ctx.lineWidth = 1.5; ctx.stroke(); };
    leg(-L * 0.4); leg(L * 0.4); leg(-L * 0.3); leg(L * 0.32);
    // 등받이 + 좌판
    ctx.beginPath(); ctx.moveTo(-L * 0.5, -r * 0.42); ctx.lineTo(-L * 0.28, -r * 1.12); ctx.lineTo(-L * 0.2, -r * 1.06); ctx.lineTo(-L * 0.36, -r * 0.34); ctx.closePath();
    var c1 = hs(hue, 55, 52), c2 = hs(hue, 22, 92);
    ctx.fillStyle = v === 1 ? hs(hue, 52, 58) : c1; ctx.fill(); ink(ctx, 1.4);
    ctx.beginPath(); ctx.moveTo(-L * 0.4, -r * 0.34); ctx.lineTo(L * 0.5, -r * 0.34); ctx.lineTo(L * 0.5, -r * 0.5); ctx.lineTo(-L * 0.4, -r * 0.42); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, 0, -r * 0.5, 0, -r * 0.34, [[0, hs(hue, 50, 60)], [1, hs(hue, 55, 44)]]); ctx.fill(); ink(ctx, 1.4);
    if (v !== 1) { ctx.save(); ctx.clip(); ctx.fillStyle = c2; for (var i = -3; i < 8; i++) { ctx.beginPath(); ctx.moveTo(-L * 0.4 + i * 10, -r * 0.55); ctx.lineTo(-L * 0.4 + i * 10 + 5, -r * 0.55); ctx.lineTo(-L * 0.4 + i * 10 + 5, -r * 0.3); ctx.lineTo(-L * 0.4 + i * 10, -r * 0.3); ctx.fill(); } ctx.restore(); }
    if (v === 0 || v === 2) { ctx.save(); ctx.beginPath(); ctx.moveTo(-L * 0.5, -r * 0.42); ctx.lineTo(-L * 0.28, -r * 1.12); ctx.lineTo(-L * 0.2, -r * 1.06); ctx.lineTo(-L * 0.36, -r * 0.34); ctx.closePath(); ctx.clip(); ctx.fillStyle = c2; for (var j = 0; j < 4; j++) { ctx.fillRect(-L * 0.55, -r * 1.2 + j * r * 0.22, L * 0.4, r * 0.1); } ctx.restore(); }
    if (v === 1) { A.rrect(ctx, -L * 0.45, -r * 0.74, L * 0.18, r * 0.2, 3); ctx.fillStyle = "#f1e8d2"; ctx.fill(); ink(ctx, 1); }
    if (v === 3) { ctx.beginPath(); ctx.moveTo(L * 0.05, -r * 0.5); ctx.quadraticCurveTo(L * 0.2, -r * 0.62, L * 0.35, -r * 0.5); ctx.lineTo(L * 0.38, -r * 0.2); ctx.lineTo(L * 0.1, -r * 0.2); ctx.closePath(); ctx.fillStyle = hs(hue + 150, 55, 55); ctx.fill(); ink(ctx, 1.1); }
  };

  T.beach_towel = function (ctx, o) { // 모래 위 수건 (원점: 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, w = r * 1.2, d = r * 0.46;
    ctx.save(); ctx.translate(2, 3); ctx.fillStyle = "rgba(60,40,15,.22)"; ctx.beginPath(); ctx.moveTo(-w, d); ctx.lineTo(-w * 0.8, -d); ctx.lineTo(w * 0.8, -d); ctx.lineTo(w, d); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-w, d * 0.6); ctx.lineTo(-w * 0.82, -d); ctx.lineTo(w * 0.82, -d * 0.9); ctx.lineTo(w, d * 0.7); ctx.closePath();
    ctx.fillStyle = hs(hue, 55, 58); ctx.fill(); ctx.save(); ctx.clip();
    if (v === 0) { ctx.fillStyle = hs(48, 30, 92); for (var i = 0; i < 6; i++) ctx.fillRect(-w + i * w / 3, -d * 1.2, w / 6, d * 3); }
    else if (v === 1) { for (var a = 0; a < 7; a++) for (var b = 0; b < 3; b++) { if ((a + b) % 2) { ctx.fillStyle = hs(hue + 20, 30, 92); ctx.fillRect(-w + a * w / 3.5, -d + b * d * 0.8, w / 3.5, d * 0.8); } } }
    else if (v === 2) { ctx.fillStyle = hs(hue + 160, 50, 85); for (var k = 0; k < 14; k++) { ctx.beginPath(); ctx.arc(-w * 0.8 + (k % 7) * w * 0.27, -d * 0.4 + Math.floor(k / 7) * d * 0.9, 2.4, 0, 6.3); ctx.fill(); } }
    else { ctx.fillStyle = hs(hue + 160, 50, 85); ctx.fillRect(-w, -d * 0.2, w * 2, d * 0.35); }
    ctx.restore(); ctx.beginPath(); ctx.moveTo(-w, d * 0.6); ctx.lineTo(-w * 0.82, -d); ctx.lineTo(w * 0.82, -d * 0.9); ctx.lineTo(w, d * 0.7); ctx.closePath(); ink(ctx, 1.4);
    ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 1; for (var f = 0; f < 8; f++) { var fx = -w + f * w * 0.25; ctx.beginPath(); ctx.moveTo(fx, d * 0.65); ctx.lineTo(fx - 1, d * 0.9); ctx.stroke(); }
    if (v === 2) { // 선크림 + 책
      ctx.beginPath(); ctx.moveTo(w * 0.1, 0); ctx.lineTo(w * 0.6, -d * 0.2); ctx.lineTo(w * 0.62, d * 0.3); ctx.lineTo(w * 0.12, d * 0.4); ctx.closePath(); ctx.fillStyle = "#f1e8d2"; ctx.fill(); ink(ctx, 1);
    }
    if (v === 0 || v === 3) { ctx.beginPath(); ctx.ellipse(w * 0.42, -d * 0.1, r * 0.1, r * 0.2, 0.2, 0, 6.3); ctx.fillStyle = hs(20, 85, 55); ctx.fill(); ink(ctx, 1); ctx.fillStyle = "#fff"; ctx.fillRect(w * 0.37, -d * 0.35, r * 0.1, r * 0.1); }
  };

  T.beach_ball = function (ctx, o) { // 비치볼 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, cy = -r; shadow(ctx, r * 0.9, r * 0.2, 0.25);
    ctx.save(); ctx.beginPath(); ctx.arc(0, cy, r, 0, 6.3); ctx.clip(); ctx.fillStyle = "#f6efe0"; ctx.fillRect(-r, cy - r, r * 2, r * 2);
    var n = v === 1 ? 4 : 6;
    for (var i = 0; i < n; i++) {
      var a0 = i * 6.2832 / n, a1 = (i + 1) * 6.2832 / n;
      if (v === 2) { ctx.fillStyle = (i % 2) ? hs(hue, 70, 55) : "#f6efe0"; }
      else ctx.fillStyle = (i % 2) ? hs(hue + (i * 40) % 240, 68, 55) : "#f6efe0";
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.ellipse(0, cy, r * 1.4, r * 0.55, a0 + 0.3, 0, 0); ctx.lineTo(Math.cos(a0 + 0.3) * r * 1.5, cy + Math.sin(a0 + 0.3) * r * 1.5); ctx.lineTo(Math.cos(a1 + 0.3) * r * 1.5, cy + Math.sin(a1 + 0.3) * r * 1.5); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = rg(ctx, -r * 0.3, cy - r * 0.35, r * 0.05, r * 1.1, "rgba(255,255,255,.4)", "rgba(40,20,0,.18)"); ctx.fillRect(-r, cy - r, r * 2, r * 2); ctx.restore();
    ctx.beginPath(); ctx.arc(0, cy, r, 0, 6.3); ink(ctx, 1.5);
    ctx.beginPath(); ctx.arc(0, cy, r * 0.12, 0, 6.3); ctx.fillStyle = "#fff"; ctx.fill(); ink(ctx, 0.9);
  };

  function flag(ctx, x, y, h, col) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ink(ctx, 1.3); ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(x + h * 0.55, y - h * 0.8); ctx.lineTo(x, y - h * 0.6); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ink(ctx, 1); }
  T.beach_castle = function (ctx, o) { // 모래성 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, rn = A.rnd(o.k), sh = [32, 38, 28];
    shadow(ctx, r * 1.25, r * 0.2, 0.25);
    var sand = function (x0, y0, w, h) { return A.grad(ctx, x0, y0, x0 + w, y0 + h, [[0, hs(40, 52, 76)], [0.6, hs(38, 50, 66)], [1, hs(34, 48, 52)]]); };
    function tower(cx, base, w, h, top) {
      ctx.beginPath(); ctx.moveTo(cx - w / 2, base); ctx.lineTo(cx - w * 0.44, base - h); ctx.lineTo(cx + w * 0.44, base - h); ctx.lineTo(cx + w / 2, base); ctx.closePath(); ctx.fillStyle = sand(cx - w / 2, base - h, w, h); ctx.fill(); ink(ctx, 1.4);
      ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(120,80,30,.35)"; ctx.lineWidth = 0.9; for (var y = base - 5; y > base - h; y -= 6) { ctx.beginPath(); ctx.moveTo(cx - w, y); ctx.lineTo(cx + w, y); ctx.stroke(); } ctx.restore();
      var n = Math.max(2, Math.round(w / 8));
      for (var i = 0; i < n; i++) { var bx = cx - w * 0.44 + i * (w * 0.88 / n); if (i % 2 === 0) { ctx.beginPath(); ctx.rect(bx, base - h - 5, w * 0.88 / n, 5.5); ctx.fillStyle = sand(bx, base - h, 6, 6); ctx.fill(); ink(ctx, 1.1); } }
      if (top === 1) { ctx.beginPath(); ctx.moveTo(cx - w * 0.52, base - h - 4); ctx.lineTo(cx, base - h - w * 0.8); ctx.lineTo(cx + w * 0.52, base - h - 4); ctx.closePath(); ctx.fillStyle = hs(hue, 60, 54); ctx.fill(); ink(ctx, 1.3); }
      ctx.beginPath(); ctx.moveTo(cx - 2.5, base - h * 0.45); ctx.lineTo(cx - 2.5, base - h * 0.6); ctx.arc(cx, base - h * 0.6, 2.5, Math.PI, 0); ctx.lineTo(cx + 2.5, base - h * 0.45); ctx.closePath(); ctx.fillStyle = "rgba(80,50,15,.8)"; ctx.fill();
    }
    // 해자
    if (v === 1) { ctx.beginPath(); ctx.ellipse(0, -r * 0.05, r * 1.2, r * 0.2, 0, 0, 6.3); ctx.fillStyle = hs(195, 50, 62); ctx.fill(); ink(ctx, 1.2); }
    ctx.beginPath(); ctx.moveTo(-r * 1.0, 0); ctx.lineTo(-r * 0.9, -r * 0.5); ctx.lineTo(r * 0.9, -r * 0.5); ctx.lineTo(r * 1.0, 0); ctx.closePath(); ctx.fillStyle = sand(-r, -r * 0.5, r * 2, r * 0.5); ctx.fill(); ink(ctx, 1.5);
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(120,80,30,.3)"; ctx.lineWidth = 0.9; for (var y = -3; y > -r * 0.5; y -= 5) { ctx.beginPath(); ctx.moveTo(-r, y); ctx.lineTo(r, y); ctx.stroke(); } ctx.restore();
    tower(-r * 0.62, -r * 0.45, r * 0.5, r * 0.55, v === 2 ? 1 : 0);
    tower(r * 0.62, -r * 0.45, r * 0.5, r * 0.55, v === 2 ? 1 : 0);
    tower(0, -r * 0.45, r * 0.7, v === 0 ? r * 1.0 : r * 0.75, v === 0 ? 0 : 1);
    flag(ctx, 0, -r * 0.45 - (v === 0 ? r * 1.0 : r * 0.75) - (v === 0 ? 6 : r * 0.6), r * 0.45, hs(hue, 70, 52));
    if (v === 1) for (var i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-r * 0.9 + i * r * 0.45, -r * 0.08, 2.4, 0, 6.3); ctx.fillStyle = hs(rn() * 60 + 330, 40, 85); ctx.fill(); ink(ctx, 0.7); }
    if (v === 3) { // 양동이 + 불가사리
      ctx.beginPath(); ctx.moveTo(r * 0.9, -r * 0.1); ctx.lineTo(r * 1.05, -r * 0.5); ctx.lineTo(r * 1.45, -r * 0.5); ctx.lineTo(r * 1.3, -r * 0.1); ctx.closePath(); ctx.fillStyle = hs(hue + 180, 60, 55); ctx.fill(); ink(ctx, 1.3);
    }
    if (v !== 3) { ctx.save(); ctx.translate(-r * 1.1, -r * 0.1); ctx.fillStyle = hs(15, 70, 62); ctx.beginPath(); for (var s = 0; s < 10; s++) { var a = s * 0.628 - 1.57, rr = s % 2 ? r * 0.08 : r * 0.2; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ink(ctx, 1); ctx.restore(); }
  };

  T.beach_rack = function (ctx, o) { // 서프보드 거치대 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, rn = A.rnd(o.k), n = [3, 5, 4, 2][v];
    shadow(ctx, r * 1.0, r * 0.14, 0.25);
    var boards = [];
    for (var i = 0; i < n; i++) boards.push({ x: -r * 0.55 + (n === 1 ? 0 : i * r * 1.1 / (n - 1)), lean: -0.1 + (i % 2) * 0.06 + (i - n / 2) * 0.035, hue: (hue + i * (v === 2 ? 70 : 38)) % 360, len: r * (v === 3 ? 2.9 : 2.5 + (i % 2) * 0.3), w: r * (v === 1 ? 0.2 : 0.26), st: (i + v) % 3 });
    boards.forEach(function (b) {
      ctx.save(); ctx.translate(b.x, -r * 0.1); ctx.rotate(b.lean);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(b.w, -b.len * 0.2, b.w * 0.9, -b.len * 0.75, 0, -b.len); ctx.bezierCurveTo(-b.w * 0.9, -b.len * 0.75, -b.w, -b.len * 0.2, 0, 0); ctx.closePath();
      ctx.fillStyle = A.grad(ctx, -b.w, 0, b.w, 0, [[0, hs(b.hue, 60, 50)], [0.5, hs(b.hue, 65, 64)], [1, hs(b.hue, 60, 46)]]); ctx.fill();
      ctx.save(); ctx.clip(); ctx.fillStyle = hs(b.hue + 150, 20, 94);
      if (b.st === 0) ctx.fillRect(-b.w, -b.len * 0.55, b.w * 2, b.len * 0.08); else if (b.st === 1) { ctx.fillRect(-b.w * 0.18, -b.len, b.w * 0.36, b.len); } else { ctx.beginPath(); ctx.arc(0, -b.len * 0.45, b.w * 0.5, 0, 6.3); ctx.fill(); }
      ctx.restore(); ink(ctx, 1.5);
      ctx.beginPath(); ctx.moveTo(0, -b.len * 0.05); ctx.lineTo(0, -b.len * 0.95); ctx.strokeStyle = "rgba(43,33,24,.4)"; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.restore();
    });
    // 프레임
    wood(ctx, -r * 0.85, -r * 1.2, r * 0.1, r * 1.2, 30, 36, 40, o.k, 1, true); wood(ctx, r * 0.75, -r * 1.2, r * 0.1, r * 1.2, 30, 36, 40, o.k + 1, 1, true);
    wood(ctx, -r * 0.88, -r * 1.28, r * 1.76, r * 0.12, 30, 40, 48, o.k + 2, 1, false);
    wood(ctx, -r * 0.88, -r * 0.62, r * 1.76, r * 0.1, 30, 40, 48, o.k + 3, 1, false);
  };

  T.beach_tower = function (ctx, o) { // 안전요원 탑 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, legH = r * 1.45;
    shadow(ctx, r * 0.85, r * 0.14, 0.25);
    [[-0.5, -0.38], [0.5, 0.38]].forEach(function (p) { ctx.beginPath(); ctx.moveTo(p[0] * r, 0); ctx.lineTo(p[1] * r, -legH); ctx.strokeStyle = INK; ctx.lineWidth = 5.2; ctx.stroke(); ctx.strokeStyle = "#e7dcc2"; ctx.lineWidth = 3; ctx.stroke(); });
    ctx.beginPath(); ctx.moveTo(-r * 0.47, -legH * 0.45); ctx.lineTo(r * 0.47, -legH * 0.78); ctx.moveTo(r * 0.47, -legH * 0.45); ctx.lineTo(-r * 0.47, -legH * 0.78); ctx.strokeStyle = "#7a6648"; ctx.lineWidth = 1.5; ctx.stroke();
    // 사다리
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(r * 0.6, 0); ctx.lineTo(r * 0.42, -legH); ctx.moveTo(r * 0.82, 0); ctx.lineTo(r * 0.6, -legH); ctx.stroke();
    for (var i = 1; i < 6; i++) { var t = i / 6; ctx.beginPath(); ctx.moveTo(r * (0.6 + 0.22 * (1 - t) - 0.18 * t * 0 ), -legH * t); ctx.lineTo(r * (0.42 + 0.18 * (1 - t)), -legH * t); ctx.stroke(); }
    // 뒷벽 + 지붕 기둥
    var W = r * 1.35, bx = -W / 2, pl = -legH;
    wood(ctx, bx, pl - r * 1.5, W, r * 1.5, hue, 55, 52, o.k, 4, false);
    ctx.save(); A.rrect(ctx, bx, pl - r * 1.5, W, r * 1.5, 2); ctx.clip(); ctx.fillStyle = "rgba(255,248,230,.5)"; ctx.fillRect(bx, pl - r * 1.1, W, r * 0.14); ctx.restore();
    wood(ctx, bx - 3, pl - 4, W + 6, 6, 32, 38, 56, o.k + 4, 1, false);
    // 난간
    ctx.strokeStyle = INK; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(bx - 2, pl - r * 0.55); ctx.lineTo(bx + W + 2, pl - r * 0.55); ctx.stroke(); ctx.strokeStyle = "#f1e8d2"; ctx.lineWidth = 2; ctx.stroke();
    // 십자 표지 + 깃발 + 지붕
    A.rrect(ctx, -r * 0.2, pl - r * 1.35, r * 0.4, r * 0.4, 2); ctx.fillStyle = "#f4ede0"; ctx.fill(); ink(ctx, 1); ctx.fillStyle = "#d4372c"; ctx.fillRect(-r * 0.04, pl - r * 1.31, r * 0.08, r * 0.32); ctx.fillRect(-r * 0.16, pl - r * 1.19, r * 0.32, r * 0.08);
    ctx.beginPath(); ctx.moveTo(bx - r * 0.2, pl - r * 1.5); ctx.lineTo(0, pl - r * 2.15); ctx.lineTo(bx + W + r * 0.2, pl - r * 1.5); ctx.closePath();
    ctx.fillStyle = v === 1 ? hs(hue + 180, 50, 48) : "#d4372c"; if (v === 2) ctx.fillStyle = hs(hue, 20, 90); ctx.fill(); ink(ctx, 1.6);
    if (v !== 1) { ctx.save(); ctx.clip(); ctx.fillStyle = v === 2 ? hs(hue, 60, 50) : "#f4ede0"; for (var s = -3; s < 4; s++) { ctx.beginPath(); ctx.moveTo(s * r * 0.3, pl - r * 2.2); ctx.lineTo(s * r * 0.3 + r * 0.12, pl - r * 2.2); ctx.lineTo(s * r * 0.3 + r * 0.3, pl - r * 1.45); ctx.lineTo(s * r * 0.3 + r * 0.18, pl - r * 1.45); ctx.fill(); } ctx.restore(); }
    flag(ctx, 0, pl - r * 2.13, r * 0.45, hs(50, 80, 55));
    // 구명 튜브
    ctx.beginPath(); ctx.arc(bx + W * 0.2, pl - r * 0.55 - r * 0.0, r * 0.01, 0, 1); ctx.save(); ctx.translate(bx + 2, pl - r * 0.95); ctx.beginPath(); ctx.arc(0, 0, r * 0.2, 0, 6.3); ctx.arc(0, 0, r * 0.08, 0, 6.3, true); ctx.fillStyle = "#f4ede0"; ctx.fill("evenodd"); ink(ctx, 1.1);
    ctx.fillStyle = "#d4372c"; for (var q = 0; q < 4; q++) { ctx.beginPath(); ctx.arc(0, 0, r * 0.2, q * 1.5708 + 0.3, q * 1.5708 + 0.8); ctx.arc(0, 0, r * 0.08, q * 1.5708 + 0.8, q * 1.5708 + 0.3, true); ctx.fill(); } ctx.restore();
  };

  T.beach_net = function (ctx, o) { // 배구 네트 (원점: 중앙 바닥)
    var r = o.r, v = o.v || 0, W = r * 1.5, H = r * 1.45;
    shadow(ctx, W * 1.05, r * 0.13, 0.22);
    [-W, W].forEach(function (x) { wood(ctx, x - 2.5, -H * 1.1, 5, H * 1.1, 30, 30, 62, o.k + x, 1, true); });
    var ny = -H * 1.05, nh = r * 0.6;
    ctx.beginPath(); ctx.moveTo(-W, ny); ctx.quadraticCurveTo(0, ny + 7, W, ny); ctx.lineTo(W, ny + nh); ctx.quadraticCurveTo(0, ny + nh + 6, -W, ny + nh); ctx.closePath(); ctx.fillStyle = "rgba(246,240,225,.22)"; ctx.fill();
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(43,33,24,.55)"; ctx.lineWidth = 0.7; for (var x = -W; x <= W; x += 5) { ctx.beginPath(); ctx.moveTo(x, ny); ctx.lineTo(x, ny + nh + 8); ctx.stroke(); } for (var y = ny; y <= ny + nh + 8; y += 5) { ctx.beginPath(); ctx.moveTo(-W, y); ctx.lineTo(W, y); ctx.stroke(); } ctx.restore();
    ctx.beginPath(); ctx.moveTo(-W, ny); ctx.quadraticCurveTo(0, ny + 7, W, ny); ctx.lineTo(W, ny + 5); ctx.quadraticCurveTo(0, ny + 12, -W, ny + 5); ctx.closePath(); ctx.fillStyle = "#f4ede0"; ctx.fill(); ink(ctx, 1.3);
    ctx.beginPath(); ctx.moveTo(-W, ny + nh); ctx.quadraticCurveTo(0, ny + nh + 6, W, ny + nh); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    // 경계 줄 + 안테나
    ctx.strokeStyle = hs(o.h, 65, 52); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-W - 14, 3); ctx.lineTo(W + 14, 3); ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 0.6; ctx.stroke();
  };

  T.beach_cooler = function (ctx, o) { // 아이스박스/아이스크림 카트 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h; shadow(ctx, r * 1.1, r * 0.17, 0.28);
    if (v === 1) { // 카트
      A.rrect(ctx, -r * 0.8, -r * 1.1, r * 1.6, r * 0.8, 3); ctx.fillStyle = A.grad(ctx, 0, -r * 1.1, 0, -r * 0.3, [[0, hs(hue, 55, 62)], [1, hs(hue, 55, 44)]]); ctx.fill(); ink(ctx, 1.6);
      ctx.fillStyle = "#f4ede0"; ctx.fillRect(-r * 0.74, -r * 0.85, r * 1.48, r * 0.14); ink(ctx, 0.8);
      ctx.beginPath(); ctx.arc(-r * 0.45, -r * 0.2, r * 0.22, 0, 6.3); ctx.fillStyle = "#554"; ctx.fill(); ink(ctx, 1.4); ctx.beginPath(); ctx.arc(-r * 0.45, -r * 0.2, r * 0.07, 0, 6.3); ctx.fillStyle = "#ddd"; ctx.fill();
      ctx.beginPath(); ctx.arc(r * 0.45, -r * 0.2, r * 0.22, 0, 6.3); ctx.fillStyle = "#554"; ctx.fill(); ink(ctx, 1.4); ctx.beginPath(); ctx.arc(r * 0.45, -r * 0.2, r * 0.07, 0, 6.3); ctx.fillStyle = "#ddd"; ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, -r * 1.1); ctx.lineTo(0, -r * 1.9); ink(ctx, 1.5);
      ctx.beginPath(); ctx.moveTo(-r * 0.85, -r * 1.65); ctx.quadraticCurveTo(0, -r * 2.35, r * 0.85, -r * 1.65); ctx.quadraticCurveTo(0, -r * 1.8, -r * 0.85, -r * 1.65); ctx.fillStyle = hs(hue + 180, 60, 55); ctx.fill(); ink(ctx, 1.4);
      return;
    }
    var W = r * 1.5, H = r * 0.95;
    ctx.beginPath(); ctx.moveTo(-W / 2, -H); ctx.lineTo(W / 2, -H); ctx.lineTo(W * 0.45, 0); ctx.lineTo(-W * 0.45, 0); ctx.closePath(); ctx.fillStyle = A.grad(ctx, -W / 2, 0, W / 2, 0, [[0, hs(hue, 60, 44)], [0.4, hs(hue, 64, 56)], [1, hs(hue, 60, 38)]]); ctx.fill(); ink(ctx, 1.7);
    if (v === 2) { ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,.4)"; for (var i = 0; i < 4; i++) ctx.fillRect(-W / 2 + i * W / 3, -H, W * 0.1, H); ctx.restore(); }
    ctx.beginPath(); ctx.moveTo(-W * 0.54, -H); ctx.lineTo(W * 0.54, -H); ctx.lineTo(W * 0.52, -H - r * 0.2); ctx.lineTo(-W * 0.52, -H - r * 0.2); ctx.closePath(); ctx.fillStyle = "#f1e8d6"; ctx.fill(); ink(ctx, 1.5);
    A.rrect(ctx, -r * 0.2, -H - r * 0.32, r * 0.4, r * 0.1, 3); ctx.fillStyle = "#d8cfba"; ctx.fill(); ink(ctx, 1.2);
    ctx.fillStyle = "#f4ede0"; ctx.beginPath(); ctx.ellipse(0, -H * 0.5, r * 0.28, r * 0.22, 0, 0, 6.3); ctx.fill(); ink(ctx, 1);
    ctx.fillStyle = hs(hue + 190, 70, 48); ctx.beginPath(); ctx.moveTo(-r * 0.12, -H * 0.4); ctx.lineTo(0, -H * 0.72); ctx.lineTo(r * 0.12, -H * 0.4); ctx.closePath(); ctx.fill();
    if (v === 0) { for (var b = 0; b < 3; b++) { var bx = -W * 0.25 + b * W * 0.25; ctx.beginPath(); ctx.moveTo(bx - 3, -H - r * 0.2); ctx.lineTo(bx - 3, -H - r * 0.5); ctx.lineTo(bx - 1.5, -H - r * 0.6); ctx.lineTo(bx + 1.5, -H - r * 0.6); ctx.lineTo(bx + 3, -H - r * 0.5); ctx.lineTo(bx + 3, -H - r * 0.2); ctx.closePath(); ctx.fillStyle = hs(b * 70 + 20, 60, 45); ctx.fill(); ink(ctx, 1); } }
  };

  // 간판 글자 헬퍼
  function textBoard(ctx, w, h, lines, bg, fg) {
    wood(ctx, -w / 2, -h, w, h, 30, 30, 36, 3, 1, false);
    ctx.fillStyle = bg; A.rrect(ctx, -w / 2 + 3, -h + 3, w - 6, h - 6, 2); ctx.fill(); ink(ctx, 1);
    ctx.fillStyle = fg; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "bold " + Math.min(h * 0.38, w / 5) + "px " + FONT;
    lines.forEach(function (t, i) { ctx.fillText(t, 0, -h + (h * (i + 0.5)) / lines.length + 1); });
  }
  T.beach_sign = function (ctx, o) { // 푯말 (원점: 기둥 바닥)
    var r = o.r, v = o.v || 0, hue = o.h; shadow(ctx, r * 0.6, r * 0.1, 0.25);
    wood(ctx, -r * 0.06, -r * 1.5, r * 0.12, r * 1.5, 28, 30, 36, o.k, 1, true);
    var txt = [["SWIM", "ZONE"], ["ICE", "CREAM"], ["SURF", "RENT"], ["SHADE", "$2"]][v % 4], bgc = [hs(hue, 55, 86), hs(hue, 45, 90), hs(hue, 50, 84), hs(hue, 40, 88)][v % 4];
    ctx.save(); ctx.translate(0, -r * 0.72); ctx.rotate(v === 2 ? -0.07 : 0.03); textBoard(ctx, r * 1.55, r * 0.8, txt, bgc, hs(hue + 190, 70, 26)); ctx.restore();
    if (v === 1) { ctx.beginPath(); ctx.moveTo(-r * 0.2, -r * 1.55); ctx.lineTo(0, -r * 1.85); ctx.lineTo(r * 0.2, -r * 1.55); ctx.closePath(); ctx.fillStyle = hs(hue, 60, 60); ctx.fill(); ink(ctx, 1); }
  };

  T.beach_toy = function (ctx, o) { // 모래놀이 장난감 (원점: 바닥)
    var r = o.r, v = o.v || 0, hue = o.h; shadow(ctx, r * 1.0, r * 0.2, 0.25);
    if (v === 1) { // 튜브
      ctx.beginPath(); ctx.ellipse(0, -r * 0.45, r * 1.0, r * 0.62, 0, 0, 6.3); ctx.ellipse(0, -r * 0.45, r * 0.45, r * 0.25, 0, 0, 6.3, true); ctx.fillStyle = hs(hue, 65, 55); ctx.fill("evenodd"); ink(ctx, 1.5);
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, -r * 0.45, r * 1.0, r * 0.62, 0, 0, 6.3); ctx.ellipse(0, -r * 0.45, r * 0.45, r * 0.25, 0, 0, 6.3, true); ctx.clip(); ctx.fillStyle = "#f4ede0"; for (var i = 0; i < 6; i++) { var a = i * 1.0472; ctx.beginPath(); ctx.moveTo(0, -r * 0.45); ctx.arc(0, -r * 0.45, r * 1.1, a, a + 0.5); ctx.fill(); } ctx.restore();
      return;
    }
    if (v === 2) { // 오리 튜브
      ctx.beginPath(); ctx.ellipse(0, -r * 0.5, r * 0.9, r * 0.5, 0, 0, 6.3); ctx.fillStyle = "#f3d030"; ctx.fill(); ink(ctx, 1.5);
      ctx.beginPath(); ctx.arc(r * 0.55, -r * 1.05, r * 0.38, 0, 6.3); ctx.fill(); ink(ctx, 1.5);
      ctx.beginPath(); ctx.moveTo(r * 0.88, -r * 1.05); ctx.lineTo(r * 1.25, -r * 0.98); ctx.lineTo(r * 0.88, -r * 0.88); ctx.closePath(); ctx.fillStyle = "#e8742c"; ctx.fill(); ink(ctx, 1);
      ctx.beginPath(); ctx.arc(r * 0.62, -r * 1.12, r * 0.05, 0, 6.3); ctx.fillStyle = INK; ctx.fill();
      return;
    }
    // 양동이 (+삽)
    ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.95); ctx.lineTo(r * 0.6, -r * 0.95); ctx.lineTo(r * 0.45, 0); ctx.lineTo(-r * 0.45, 0); ctx.closePath(); ctx.fillStyle = A.grad(ctx, -r * 0.6, 0, r * 0.6, 0, [[0, hs(hue, 65, 50)], [0.4, hs(hue, 70, 62)], [1, hs(hue, 65, 42)]]); ctx.fill(); ink(ctx, 1.5);
    ctx.beginPath(); ctx.ellipse(0, -r * 0.95, r * 0.6, r * 0.12, 0, 0, 6.3); ctx.fillStyle = hs(hue, 40, 36); ctx.fill(); ink(ctx, 1.3);
    ctx.beginPath(); ctx.moveTo(-r * 0.58, -r * 0.93); ctx.bezierCurveTo(-r * 0.5, -r * 1.7, r * 0.5, -r * 1.7, r * 0.58, -r * 0.93); ctx.strokeStyle = "#555"; ctx.lineWidth = 1.5; ctx.stroke();
    if (v === 0) { ctx.save(); ctx.translate(r * 0.95, 0); ctx.rotate(0.25); ctx.fillStyle = hs(hue + 160, 60, 55); A.rrect(ctx, -r * 0.04, -r * 1.0, r * 0.08, r * 0.7, 2); ctx.fill(); ink(ctx, 1); ctx.beginPath(); ctx.moveTo(-r * 0.2, -r * 1.0); ctx.lineTo(r * 0.2, -r * 1.0); ctx.lineTo(r * 0.12, -r * 1.4); ctx.lineTo(-r * 0.12, -r * 1.4); ctx.closePath(); ctx.fill(); ink(ctx, 1); ctx.restore(); }
    if (v === 3) flag(ctx, 0, -r * 0.95, r * 0.9, hs(hue + 160, 65, 55));
  };

  T.beach_gull = function (ctx, o) { // 갈매기 (원점: 몸 중심 아래)
    var r = o.r, v = o.v || 0;
    if (v === 1) { ctx.beginPath(); ctx.moveTo(-r * 1.5, -r * 0.2); ctx.quadraticCurveTo(-r * 0.7, -r * 1.0, 0, -r * 0.1); ctx.quadraticCurveTo(r * 0.7, -r * 1.0, r * 1.5, -r * 0.2); ctx.quadraticCurveTo(r * 0.7, -r * 0.5, 0, 0.1 * r); ctx.quadraticCurveTo(-r * 0.7, -r * 0.5, -r * 1.5, -r * 0.2); ctx.fillStyle = "#fbf8f0"; ctx.fill(); ink(ctx, 1.4); ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 0.25, 0, 6.3); ctx.fill(); ink(ctx, 1.2); return; }
    shadow(ctx, r * 0.7, r * 0.12, 0.25);
    ctx.beginPath(); ctx.moveTo(-r * 0.8, -r * 0.6); ctx.quadraticCurveTo(-r * 0.3, -r * 1.0, r * 0.45, -r * 0.8); ctx.quadraticCurveTo(r * 0.7, -r * 0.4, 0, -r * 0.2); ctx.quadraticCurveTo(-r * 0.6, -r * 0.2, -r * 0.8, -r * 0.6); ctx.fillStyle = "#fbf8f0"; ctx.fill(); ink(ctx, 1.4);
    ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.8); ctx.quadraticCurveTo(-r * 0.5, -r * 0.5, -r * 0.75, -r * 0.55); ctx.quadraticCurveTo(-r * 0.3, -r * 0.4, 0, -r * 0.6); ctx.fillStyle = "#a9b1b8"; ctx.fill(); ink(ctx, 0.9);
    ctx.beginPath(); ctx.arc(r * 0.52, -r * 0.95, r * 0.22, 0, 6.3); ctx.fillStyle = "#fbf8f0"; ctx.fill(); ink(ctx, 1.2);
    ctx.beginPath(); ctx.moveTo(r * 0.7, -r * 0.98); ctx.lineTo(r * 1.0, -r * 0.92); ctx.lineTo(r * 0.7, -r * 0.88); ctx.closePath(); ctx.fillStyle = "#e8a82c"; ctx.fill(); ink(ctx, 0.8);
    ctx.beginPath(); ctx.arc(r * 0.56, -r * 1.0, r * 0.04, 0, 6.3); ctx.fillStyle = INK; ctx.fill();
    ctx.strokeStyle = "#d89a3a"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-r * 0.05, -r * 0.2); ctx.lineTo(-r * 0.05, 0); ctx.moveTo(r * 0.15, -r * 0.2); ctx.lineTo(r * 0.15, 0); ctx.stroke();
  };

  // 해변 가게: 뒷벽 오두막 (diff 아님) + 앞 카운터
  T.beach_kiosk = function (ctx, o) { // 원점: 바닥 중앙
    var r = o.r, hue = o.h, W = r * 2.5, H = r * 2.3, x = -W / 2;
    shadow(ctx, W * 0.56, r * 0.12, 0.26);
    // 안쪽 벽
    wood(ctx, x, -H, W, H, 28, 30, 40, o.k, 1, true);
    ctx.save(); ctx.beginPath(); ctx.rect(x + 4, -H + r * 0.55, W - 8, H - r * 0.55 - 4); ctx.clip();
    ctx.fillStyle = "rgba(25,15,8,.55)"; ctx.fillRect(x, -H, W, H);
    // 선반과 병
    var rn = A.rnd(o.k + 9);
    for (var s = 0; s < 2; s++) {
      var sy = -H + r * 1.0 + s * r * 0.55; ctx.fillStyle = "#6b4e30"; ctx.fillRect(x + 4, sy, W - 8, 3); ink(ctx, 0.8);
      for (var b = x + 10; b < x + W - 14; b += 11 + rn() * 7) { var bh = 11 + rn() * 7, bw = 5 + rn() * 3, hu = Math.floor(rn() * 360); A.rrect(ctx, b, sy - bh, bw, bh, 2); ctx.fillStyle = hs(hu, 55, 45); ctx.fill(); ink(ctx, 0.9); ctx.fillStyle = "#e9dcc0"; ctx.fillRect(b + 1, sy - bh * 0.6, bw - 2, bh * 0.25); }
    }
    ctx.restore();
    // 기둥
    wood(ctx, x - 3, -H, 7, H, 30, 30, 36, o.k + 1, 1, true); wood(ctx, x + W - 4, -H, 7, H, 30, 30, 36, o.k + 2, 1, true);
    // 차양
    var ay = -H + r * 0.55, n = 8, sw = (W + 18) / n;
    for (var i = 0; i < n; i++) {
      var xa = x - 9 + i * sw, xb = xa + sw; ctx.beginPath(); ctx.moveTo(xa, -H - r * 0.2); ctx.lineTo(xb, -H - r * 0.2); ctx.lineTo(xb + 2, ay); ctx.quadraticCurveTo((xa + xb) / 2 + 1, ay + r * 0.3, xa + 2, ay); ctx.closePath();
      ctx.fillStyle = A.grad(ctx, 0, -H, 0, ay + 10, [[0, i % 2 ? hs(48, 30, 76) : hs(hue, 58, 36)], [1, i % 2 ? hs(48, 28, 90) : hs(hue, 58, 54)]]); ctx.fill(); ink(ctx, 1.3);
    }
    ctx.beginPath(); ctx.moveTo(x - 12, -H - r * 0.18); ctx.lineTo(x + W / 2, -H - r * 0.6); ctx.lineTo(x + W + 12, -H - r * 0.18); ctx.lineTo(x + W + 8, -H - r * 0.02); ctx.lineTo(x - 8, -H - r * 0.02); ctx.closePath(); ctx.fillStyle = hs(hue, 45, 40); ctx.fill(); ink(ctx, 1.5);
    // 전구 줄
    ctx.beginPath(); ctx.moveTo(x + 4, ay + r * 0.38); ctx.quadraticCurveTo(0, ay + r * 0.75, x + W - 4, ay + r * 0.38); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
    for (var l = 0; l < 6; l++) { var t = (l + 0.5) / 6, lx = x + 4 + t * (W - 8), ly = (1 - t) * (1 - t) * (ay + r * 0.38) + 2 * t * (1 - t) * (ay + r * 0.75) + t * t * (ay + r * 0.38); ctx.beginPath(); ctx.arc(lx, ly + 3, 2.6, 0, 6.3); ctx.fillStyle = hs(l % 2 ? 48 : 22, 90, 70); ctx.fill(); ink(ctx, 0.7); }
    // 메뉴판 (옆에 걸림)
    ctx.save(); ctx.translate(x + W * 0.8, -r * 0.78); textBoard(ctx, r * 0.95, r * 1.0, ["MENU", "ICE $2", "COLA $1"], "#2d3d36", "#f1ead2"); ctx.restore();
    ctx.save(); ctx.translate(x + W * 0.5, -H - r * 0.1 + 0); ctx.restore();
  };
  A.info.beach_kiosk = { noflip: true };

  T.beach_counter = function (ctx, o) { // 가게 카운터 (원점: 앞면 바닥 중앙)
    var r = o.r, hue = o.h, W = r * 2.4, H = r * 0.82, x = -W / 2;
    shadow(ctx, W * 0.55, r * 0.1, 0.28);
    wood(ctx, x, -H, W, H, 28, 38, 46, o.k, 3, false);
    ctx.save(); ctx.beginPath(); ctx.rect(x, -H + 4, W, H - 4); ctx.clip(); ctx.fillStyle = hs(hue, 50, 52, 0.75); for (var i = 0; i < 10; i++) if (i % 2 === 0) ctx.fillRect(x + i * W / 10, -H + 4, W / 10, H - 4); ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.strokeRect(x + 0.5, -H + 4, W - 1, H - 4);
    wood(ctx, x - 5, -H - 6, W + 10, 8, 30, 40, 58, o.k + 3, 1, false);
    // 컵/아이스크림 소품
    for (var c = 0; c < 4; c++) { var cx = x + W * 0.12 + c * W * 0.1; ctx.beginPath(); ctx.moveTo(cx - 3, -H - 6); ctx.lineTo(cx - 2, -H - 17); ctx.lineTo(cx + 2, -H - 17); ctx.lineTo(cx + 3, -H - 6); ctx.closePath(); ctx.fillStyle = hs(c * 60 + 10, 55, 62); ctx.fill(); ink(ctx, 0.9); }
    ctx.beginPath(); ctx.arc(x + W * 0.78, -H - 17, 4.5, 0, 6.3); ctx.fillStyle = "#f7d9e4"; ctx.fill(); ink(ctx, 1); ctx.beginPath(); ctx.moveTo(x + W * 0.78 - 4, -H - 14); ctx.lineTo(x + W * 0.78, -H - 6); ctx.lineTo(x + W * 0.78 + 4, -H - 14); ctx.closePath(); ctx.fillStyle = "#d9a85a"; ctx.fill(); ink(ctx, 0.9);
  };
  A.info.beach_sign = { noflip: true };
})();
