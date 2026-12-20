/* 템플릿 cafe: 아늑한 카페 실내 (카운터, 에스프레소 머신, 케이크 진열장, 칠판 메뉴, 펜던트 조명, 창밖 거리, 테이블). 물체 접두어 cafe_ */
(function () {
  var A = ART, INK = A.INK, hs = A.hs;
  var FF = "'IPAGothic','Noto Sans',sans-serif";
  function ink(ctx, lw) { ctx.lineWidth = lw || 1.5; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function panel(ctx, x, y, w, h, c1, c2, rad, lw) { A.rrect(ctx, x, y, w, h, rad == null ? 2 : rad); ctx.fillStyle = A.grad(ctx, x, y, x, y + h, [[0, c1], [1, c2]]); ctx.fill(); ink(ctx, lw || 1.5); }
  function shadow(ctx, w, h, a) { ctx.save(); ctx.fillStyle = "rgba(30,20,10," + (a || 0.28) + ")"; ctx.beginPath(); ctx.ellipse(0, 0, w, h, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  function txt(ctx, s, x, y, size, col, align, bold) { ctx.fillStyle = col; ctx.textAlign = align || "center"; ctx.textBaseline = "middle"; ctx.font = (bold === false ? "" : "bold ") + size + "px " + FF; ctx.fillText(s, x, y); }
  function circ(ctx, x, y, rad, col, lw) { ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.3); ctx.fillStyle = col; ctx.fill(); if (lw !== 0) ink(ctx, lw || 1.2); }
  function leaf(ctx, x, y, len, ang, hue, w) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.5, -len * (w || 0.34), len, 0); ctx.quadraticCurveTo(len * 0.5, len * (w || 0.34), 0, 0);
    ctx.fillStyle = A.grad(ctx, 0, -len * 0.3, 0, len * 0.3, [[0, hs(hue, 40, 46)], [1, hs(hue, 44, 30)]]); ctx.fill(); ink(ctx, 0.9);
    ctx.beginPath(); ctx.moveTo(1, 0); ctx.lineTo(len * 0.85, 0); ctx.strokeStyle = hs(hue, 30, 62, 0.8); ctx.lineWidth = 0.6; ctx.stroke(); ctx.restore();
  }
  function cup(ctx, x, y, s, col, steam) { // x,y = 바닥 중앙
    ctx.beginPath(); ctx.moveTo(x - s * 0.5, y - s * 0.7); ctx.lineTo(x - s * 0.38, y); ctx.lineTo(x + s * 0.38, y); ctx.lineTo(x + s * 0.5, y - s * 0.7); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ink(ctx, 1.1);
    ctx.beginPath(); ctx.ellipse(x, y - s * 0.7, s * 0.5, s * 0.1, 0, 0, 6.3); ctx.fillStyle = "#5a3a22"; ctx.fill(); ink(ctx, 0.9);
    ctx.beginPath(); ctx.arc(x + s * 0.52, y - s * 0.38, s * 0.2, -1.4, 1.4); ink(ctx, 1.4);
    if (steam) { ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(x - s * 0.12, y - s * 0.85); ctx.bezierCurveTo(x - s * 0.3, y - s * 1.1, x + s * 0.1, y - s * 1.2, x - s * 0.05, y - s * 1.5); ctx.stroke(); }
  }

  // ---------- 배경 ----------
  A.tpl.cafe = {
    bg: function (ctx, rc, p) {
      var W = rc.w, H = rc.h, r = A.rnd(p.seed || 5), wh = p.wall, i, x, y, HOR = 205;
      ctx.save(); ctx.translate(rc.x, rc.y);
      // 벽지
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, HOR, [[0, hs(wh, 32, 50)], [1, hs(wh, 34, 64)]]); ctx.fillRect(0, 0, W, HOR);
      ctx.fillStyle = hs(wh, 30, 74, 0.35);
      for (y = 22; y < 150; y += 22) for (x = ((y / 22) % 2) * 11 - 4; x < W; x += 22) { ctx.beginPath(); ctx.moveTo(x, y - 4); ctx.lineTo(x + 3, y); ctx.lineTo(x, y + 4); ctx.lineTo(x - 3, y); ctx.fill(); }
      ctx.strokeStyle = hs(wh, 30, 36, 0.25); ctx.lineWidth = 1; for (x = 0; x < W; x += 44) { ctx.beginPath(); ctx.moveTo(x, 14); ctx.lineTo(x, 150); ctx.stroke(); }
      A.grain(ctx, 0, 14, W, 140, (p.seed || 1) + 3, 280, 0.06);
      // 벽 아래 판넬
      ctx.fillStyle = A.grad(ctx, 0, 150, 0, HOR, [[0, hs(p.wood, 36, 34)], [1, hs(p.wood, 38, 24)]]); ctx.fillRect(0, 150, W, HOR - 150);
      for (x = 4; x < W; x += 34) { ctx.strokeStyle = "rgba(0,0,0,.45)"; ctx.lineWidth = 1.1; ctx.strokeRect(x, 160, 28, 38); ctx.strokeStyle = "rgba(255,230,190,.14)"; ctx.strokeRect(x + 3, 163, 22, 32); }
      ctx.fillStyle = hs(p.wood, 38, 46); ctx.fillRect(0, 147, W, 6); ctx.fillStyle = "rgba(255,230,190,.35)"; ctx.fillRect(0, 147, W, 1.6);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(0, 147); ctx.lineTo(W, 147); ctx.moveTo(0, 153); ctx.lineTo(W, 153); ctx.stroke();
      ctx.fillStyle = hs(p.wood, 36, 20); ctx.fillRect(0, 197, W, 8); ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(0, 197); ctx.lineTo(W, 197); ctx.stroke();
      // 천장 보
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, 16, [[0, hs(p.wood, 34, 20)], [1, hs(p.wood, 36, 34)]]); ctx.fillRect(0, 0, W, 16);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, 16); ctx.lineTo(W, 16); ctx.stroke();
      ctx.fillStyle = "rgba(0,0,0,.28)"; ctx.fillRect(0, 17, W, 5);
      ctx.fillStyle = "rgba(0,0,0,.18)"; for (x = 40; x < W; x += 90) ctx.fillRect(x, 0, 8, 16);
      // 선반 (오른쪽 벽): 컵, 병, 책
      var sy = 106, sx0 = 186;
      ctx.fillStyle = "rgba(30,20,10,.28)"; ctx.fillRect(sx0, sy + 4, W - sx0, 9);
      panel(ctx, sx0, sy, W - sx0 + 4, 5, hs(p.wood, 38, 42), hs(p.wood, 40, 30), 1, 1.4);
      for (x = sx0 + 6; x < W - 6;) {
        var k = Math.floor(r() * 4), hh = Math.floor(r() * 360), w = 8 + r() * 6;
        if (k === 0) cup(ctx, x + w / 2, sy, w, hs(hh, 30, 70), false);
        else if (k === 1) { panel(ctx, x, sy - 15, w * 0.8, 15, hs(hh, 45, 50), hs(hh, 45, 36), 1, 1.1); ctx.fillStyle = "rgba(255,245,225,.6)"; ctx.fillRect(x + 1, sy - 10, w * 0.8 - 2, 5); }
        else if (k === 2) { circ(ctx, x + w / 2, sy - w * 0.5, w * 0.5, hs(hh, 30, 60), 1.1); ctx.fillStyle = hs(hh, 30, 44); ctx.fillRect(x + w / 2 - 2, sy - w * 1.0 - 4, 4, 5); }
        else { for (var b = 0; b < 3; b++) panel(ctx, x, sy - (b + 1) * 5, w, 5, hs(hh + b * 50, 40, 44), hs(hh + b * 50, 40, 32), 0.5, 0.9); }
        x += w + 5 + r() * 10;
      }
      // 바닥
      ctx.fillStyle = A.grad(ctx, 0, HOR, 0, H, [[0, hs(p.floor, 36, 36)], [1, hs(p.floor, 40, 24)]]); ctx.fillRect(0, HOR, W, H - HOR);
      if (p.checker) {
        for (var rw = 0; rw < 8; rw++) {
          var y0 = HOR + Math.pow(rw / 8, 1.5) * (H - HOR), y1 = HOR + Math.pow((rw + 1) / 8, 1.5) * (H - HOR), n = 10, sc = 1 + rw * 0.12;
          for (i = -n; i < n * 2; i++) { var xa = 160 + (i - 5) * 30 * sc, xb = xa + 30 * sc; if ((i + rw) % 2) { ctx.fillStyle = "rgba(255,240,215,.22)"; ctx.beginPath(); ctx.moveTo(160 + (xa - 160) * 0.8, y0); ctx.lineTo(160 + (xb - 160) * 0.8, y0); ctx.lineTo(xb, y1); ctx.lineTo(xa, y1); ctx.fill(); } }
        }
      } else {
        ctx.strokeStyle = "rgba(20,12,6,.5)"; ctx.lineWidth = 1;
        for (i = 0; i < 9; i++) { y = HOR + Math.pow(i / 8, 1.6) * (H - HOR) + 1; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); var nh = 8 + i * 4, off = (i * 37) % 60; ctx.beginPath(); for (x = -off; x < W; x += 70 + i * 6) { ctx.moveTo(x, y); ctx.lineTo(x + (x - 160) * 0.03, y + nh); } ctx.stroke(); }
        for (i = 0; i < 30; i++) { ctx.fillStyle = "rgba(255,230,190," + (0.04 + r() * 0.07) + ")"; ctx.fillRect(r() * W, HOR + 2 + r() * 110, 20 + r() * 40, 2 + r() * 2); }
      }
      A.grain(ctx, 0, HOR, W, H - HOR, (p.seed || 1) + 9, 320, 0.08);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, HOR); ctx.lineTo(W, HOR); ctx.stroke();
      // 따뜻한 조명
      var lg = ctx.createRadialGradient(W * 0.5, H * 0.38, 40, W * 0.5, H * 0.5, W * 0.85); lg.addColorStop(0, "rgba(255,214,140,.16)"); lg.addColorStop(1, "rgba(30,14,4,.34)"); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
  };

  // ---------- 물체 ----------
  var T = A.types;
  T.cafe_counter = function (ctx, o) { // 카운터 (원점: 앞면 바닥 중앙)
    var r = o.r, W = 2.0 * r, H = 0.82 * r, x = -W / 2, hue = 24 + (o.k % 20), i;
    shadow(ctx, W * 0.55, r * 0.07, 0.3);
    ctx.fillStyle = A.grad(ctx, 0, -H, 0, 0, [[0, hs(hue, 40, 40)], [1, hs(hue, 42, 28)]]); ctx.fillRect(x, -H, W, H);
    for (i = 0; i < 5; i++) { var px = x + 4 + i * (W - 8) / 5; ctx.strokeStyle = "rgba(0,0,0,.4)"; ctx.lineWidth = 1.1; ctx.strokeRect(px, -H + 7, (W - 8) / 5 - 4, H - 14); ctx.strokeStyle = "rgba(255,225,180,.18)"; ctx.strokeRect(px + 2, -H + 9, (W - 8) / 5 - 8, H - 18); }
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.strokeRect(x, -H, W, H);
    ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.fillRect(x, -4, W, 4);
    panel(ctx, x - 4, -H - 7, W + 8, 8, hs(35, 16, 86), hs(35, 14, 68), 2, 1.5); // 대리석 상판
    ctx.strokeStyle = "rgba(110,90,80,.35)"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(x + 14, -H - 5); ctx.quadraticCurveTo(x + 22, -H - 3, x + 40, -H - 6); ctx.moveTo(x + W * 0.6, -H - 4); ctx.quadraticCurveTo(x + W * 0.7, -H - 6, x + W * 0.8, -H - 3); ctx.stroke();
  };
  T.cafe_machine = function (ctx, o) { // 에스프레소 머신 (원점: 카운터 위)
    var r = o.r, v = o.v || 0, W = (v === 1 ? 1.5 : 1.25) * r, H = 0.98 * r, x = -W / 2, hue = o.h, i;
    shadow(ctx, W * 0.55, r * 0.06, 0.28);
    // 본체
    var body = v === 2 ? hs(hue, 55, 44) : "#cfd3d6";
    panel(ctx, x, -H, W, H * 0.82, v === 2 ? hs(hue, 55, 52) : "#dfe3e6", v === 2 ? hs(hue, 58, 34) : "#9ba0a4", 4, 1.8);
    ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(x + 3, -H + 3, 3, H * 0.7);
    // 상단 컵 받침 / 돔
    if (v === 2) { ctx.beginPath(); ctx.arc(0, -H, W * 0.3, Math.PI, 0); ctx.fillStyle = hs(hue, 60, 56); ctx.fill(); ink(ctx, 1.5); }
    else { panel(ctx, x + 2, -H - 5, W - 4, 6, "#b8bcc0", "#80858a", 2, 1.4); for (i = 0; i < 4; i++) cup(ctx, x + 10 + i * 9, -H - 5, 6, "#f3efe6", false); }
    // 색 패널 + 게이지
    ctx.fillStyle = hs(hue, 60, 42); ctx.fillRect(x + 4, -H + 8, W - 8, 8); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(x + 4, -H + 8, W - 8, 8);
    circ(ctx, x + W * 0.22, -H * 0.62, r * 0.12, "#f7f2e0", 1.3); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + W * 0.22, -H * 0.62); ctx.lineTo(x + W * 0.22 + r * 0.07, -H * 0.62 - r * 0.05); ctx.stroke();
    circ(ctx, x + W * 0.78, -H * 0.62, r * 0.12, "#f7f2e0", 1.3); ctx.beginPath(); ctx.moveTo(x + W * 0.78, -H * 0.62); ctx.lineTo(x + W * 0.78 - r * 0.05, -H * 0.62 - r * 0.07); ctx.stroke();
    // 추출구 + 컵
    var nz = v === 1 ? [0] : [-0.2, 0.2];
    for (i = 0; i < nz.length; i++) { var gx = nz[i] * W; panel(ctx, gx - 5, -H * 0.5, 10, 6, "#555", "#2a2a2a", 1, 1); ctx.fillStyle = "#222"; ctx.fillRect(gx - 8, -H * 0.5 + 4, 16, 3); ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.strokeRect(gx - 8, -H * 0.5 + 4, 16, 3); cup(ctx, gx, -H * 0.12, r * 0.22, hs(hue + 30, 10, 94), true); }
    // 스팀봉
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-x - 4, -H * 0.6); ctx.lineTo(-x + 1, -H * 0.2); ctx.stroke(); ctx.strokeStyle = "#cfd3d6"; ctx.lineWidth = 1; ctx.stroke();
    panel(ctx, x - 1, -H * 0.18, W + 2, H * 0.18, "#8b9096", "#555a5f", 2, 1.5); ctx.strokeStyle = "rgba(0,0,0,.5)"; ctx.lineWidth = 0.9; for (i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(x + 4 + i * (W - 8) / 7, -H * 0.15); ctx.lineTo(x + 4 + i * (W - 8) / 7, -H * 0.04); ctx.stroke(); }
    if (v === 1) { // 옆에 그라인더
      var gx2 = W / 2 + r * 0.32; panel(ctx, gx2 - r * 0.28, -r * 0.8, r * 0.56, r * 0.8, hs(hue, 20, 28), hs(hue, 20, 18), 3, 1.6);
      ctx.beginPath(); ctx.moveTo(gx2 - r * 0.22, -r * 0.8); ctx.lineTo(gx2 - r * 0.32, -r * 1.2); ctx.lineTo(gx2 + r * 0.32, -r * 1.2); ctx.lineTo(gx2 + r * 0.22, -r * 0.8); ctx.fillStyle = "rgba(200,170,130,.55)"; ctx.fill(); ink(ctx, 1.3);
      ctx.fillStyle = "#4a2c18"; ctx.fillRect(gx2 - r * 0.24, -r * 1.0, r * 0.48, r * 0.16);
    }
  };
  T.cafe_cakes = function (ctx, o) { // 케이크 진열장 (원점: 카운터 위)
    var r = o.r, v = o.v || 0, W = 1.45 * r, H = 1.05 * r, x = -W / 2, hue = o.h, i, j;
    shadow(ctx, W * 0.55, r * 0.06, 0.28);
    panel(ctx, x, -r * 0.18, W, r * 0.18, hs(30, 40, 36), hs(30, 42, 24), 2, 1.5);
    ctx.fillStyle = "rgba(220,240,250,.28)"; ctx.fillRect(x + 2, -H, W - 4, H - r * 0.18);
    for (j = 0; j < 2; j++) {
      var sy = -r * 0.18 - j * (H - r * 0.18) / 2;
      for (i = 0; i < 3; i++) {
        var cx = x + W * (0.2 + i * 0.3), cc = hs((hue + i * 36 + j * 70) % 360, 50, 70);
        if (v === 0) { // 홀케이크
          panel(ctx, cx - r * 0.18, sy - r * 0.22, r * 0.36, r * 0.22, hs(30, 40, 50), hs(24, 40, 34), 2, 1.1); ctx.beginPath(); ctx.ellipse(cx, sy - r * 0.22, r * 0.18, r * 0.05, 0, 0, 6.3); ctx.fillStyle = cc; ctx.fill(); ink(ctx, 1); circ(ctx, cx, sy - r * 0.27, r * 0.035, "#d83a3a", 0.9);
        } else if (v === 1) { // 타르트
          ctx.beginPath(); ctx.moveTo(cx - r * 0.2, sy - r * 0.12); ctx.lineTo(cx - r * 0.16, sy); ctx.lineTo(cx + r * 0.16, sy); ctx.lineTo(cx + r * 0.2, sy - r * 0.12); ctx.closePath(); ctx.fillStyle = hs(34, 55, 56); ctx.fill(); ink(ctx, 1.1);
          ctx.beginPath(); ctx.ellipse(cx, sy - r * 0.12, r * 0.2, r * 0.05, 0, 0, 6.3); ctx.fillStyle = cc; ctx.fill(); ink(ctx, 1); for (var b = 0; b < 3; b++) circ(ctx, cx - r * 0.1 + b * r * 0.1, sy - r * 0.14, r * 0.035, hs((hue + 180) % 360, 60, 42), 0.7);
        } else if (v === 2) { // 컵케이크
          ctx.beginPath(); ctx.moveTo(cx - r * 0.1, sy - r * 0.12); ctx.lineTo(cx - r * 0.07, sy); ctx.lineTo(cx + r * 0.07, sy); ctx.lineTo(cx + r * 0.1, sy - r * 0.12); ctx.closePath(); ctx.fillStyle = hs(hue + 160, 40, 60); ctx.fill(); ink(ctx, 1);
          ctx.beginPath(); ctx.arc(cx, sy - r * 0.12, r * 0.11, Math.PI, 0); ctx.quadraticCurveTo(cx, sy - r * 0.34, cx - r * 0.02, sy - r * 0.3); ctx.fillStyle = cc; ctx.fill(); ink(ctx, 1); circ(ctx, cx, sy - r * 0.3, r * 0.03, "#d83a3a", 0.7);
        } else { // 크루아상/빵
          ctx.beginPath(); ctx.moveTo(cx - r * 0.2, sy); ctx.quadraticCurveTo(cx - r * 0.22, sy - r * 0.2, cx, sy - r * 0.2); ctx.quadraticCurveTo(cx + r * 0.22, sy - r * 0.2, cx + r * 0.2, sy); ctx.closePath(); ctx.fillStyle = hs(32, 70, 58); ctx.fill(); ink(ctx, 1.1);
          ctx.strokeStyle = hs(26, 60, 36); ctx.lineWidth = 0.9; for (var q = -1; q <= 1; q++) { ctx.beginPath(); ctx.moveTo(cx + q * r * 0.1, sy - r * 0.18); ctx.lineTo(cx + q * r * 0.12, sy - 1); ctx.stroke(); }
        }
      }
      ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(x + 2, sy + 1, W - 4, 1.5);
    }
    ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.beginPath(); ctx.moveTo(x + 3, -H); ctx.lineTo(x + W * 0.4, -H); ctx.lineTo(x + 3, -H * 0.4); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.7; ctx.strokeRect(x + 2, -H, W - 4, H - r * 0.18);
    A.rrect(ctx, x - 1, -H - 4, W + 2, 5, 2); ctx.fillStyle = hs(30, 40, 32); ctx.fill(); ink(ctx, 1.4);
  };
  T.cafe_jar = function (ctx, o) { // 쿠키/원두 병 (원점: 카운터 위)
    var r = o.r, v = o.v || 0, w = 0.78 * r, h = 1.1 * r, hue = o.h, i, rn = A.rnd(o.k);
    shadow(ctx, w * 0.6, r * 0.07, 0.28);
    ctx.beginPath(); ctx.moveTo(-w * 0.45, -h); ctx.lineTo(-w * 0.5, -h * 0.9); ctx.quadraticCurveTo(-w * 0.6, -h * 0.5, -w * 0.5, -2); ctx.lineTo(w * 0.5, -2); ctx.quadraticCurveTo(w * 0.6, -h * 0.5, w * 0.5, -h * 0.9); ctx.lineTo(w * 0.45, -h); ctx.closePath();
    ctx.fillStyle = "rgba(220,238,245,.55)"; ctx.fill(); ctx.save(); ctx.clip();
    for (i = 0; i < 14; i++) { var px = (rn() - 0.5) * w * 0.8, py = -4 - rn() * h * 0.65; if (v === 0) { circ(ctx, px, py, r * 0.1, hs(30, 55, 44 + rn() * 14), 0.8); circ(ctx, px, py, r * 0.025, "#3a2414", 0); } else if (v === 1) { ctx.beginPath(); ctx.ellipse(px, py, r * 0.07, r * 0.045, rn() * 3, 0, 6.3); ctx.fillStyle = hs(24, 50, 20 + rn() * 10); ctx.fill(); } else { circ(ctx, px, py, r * 0.065, hs((hue + rn() * 160) % 360, 70, 55), 0.7); } }
    ctx.restore(); ctx.beginPath(); ctx.moveTo(-w * 0.45, -h); ctx.lineTo(-w * 0.5, -h * 0.9); ctx.quadraticCurveTo(-w * 0.6, -h * 0.5, -w * 0.5, -2); ctx.lineTo(w * 0.5, -2); ctx.quadraticCurveTo(w * 0.6, -h * 0.5, w * 0.5, -h * 0.9); ctx.lineTo(w * 0.45, -h); ctx.closePath(); ink(ctx, 1.5);
    panel(ctx, -w * 0.5, -h - r * 0.16, w, r * 0.18, hs(hue, 40, 50), hs(hue, 40, 34), 2, 1.3);
    ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(-w * 0.4, -h * 0.85, 2, h * 0.5);
  };
  T.cafe_menu = function (ctx, o) { // 칠판 메뉴 (원점: 아래 중앙)
    var r = o.r, v = o.v || 0, W = 1.9 * r, H = 1.5 * r, x = -W / 2, hue = o.h, hang = o.hang || 0;
    if (hang) { ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-W * 0.3, -H); ctx.lineTo(0, -H - hang); ctx.lineTo(W * 0.3, -H); ctx.stroke(); }
    panel(ctx, x, -H, W, H, hs(hue, 36, 46), hs(hue, 38, 30), 3, 1.8);
    ctx.fillStyle = hs(hue + 120, 14, 17); ctx.fillRect(x + 4, -H + 4, W - 8, H - 8); ctx.strokeStyle = "rgba(240,235,215,.6)"; ctx.lineWidth = 0.9; ctx.strokeRect(x + 7, -H + 7, W - 14, H - 14);
    var sets = [["MENU", ["LATTE 4.5", "MOCHA 5.0", "TEA 3.5", "CAKE 6"]], ["TODAY", ["DRIP 3.0", "CHAI 4.8", "SCONE 3", "SODA 3"]], ["CAFE", ["ESPRESSO", "AMERICANO", "FLAT WHITE", "COCOA"]]], S = sets[v % 3], fs = Math.max(5.5, r * 0.17), i;
    txt(ctx, S[0], 0, -H + r * 0.28, fs * 1.35, "#f5efd8"); ctx.strokeStyle = "rgba(240,235,215,.7)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(x + W * 0.2, -H + r * 0.42); ctx.lineTo(-x - W * 0.2, -H + r * 0.42); ctx.stroke();
    for (i = 0; i < 4; i++) txt(ctx, S[1][i], x + 9, -H + r * 0.62 + i * r * 0.23, fs, i % 2 ? "#f2d98a" : "#e9efe0", "left");
    if (v === 0) { ctx.strokeStyle = "#f5efd8"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(-x - 12, -r * 0.3, 4, 0, 3.14); ctx.moveTo(-x - 16, -r * 0.3); ctx.lineTo(-x - 8, -r * 0.3); ctx.stroke(); }
    else if (v === 1) { ctx.strokeStyle = "#f2d98a"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(-x - 12, -r * 0.34, 3.5, 0, 6.3); ctx.stroke(); }
    else { ctx.strokeStyle = "#f08a8a"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(-x - 12, -r * 0.22); ctx.bezierCurveTo(-x - 22, -r * 0.36, -x - 12, -r * 0.44, -x - 12, -r * 0.34); ctx.bezierCurveTo(-x - 12, -r * 0.44, -x - 2, -r * 0.36, -x - 12, -r * 0.22); ctx.stroke(); }
  };
  A.info.cafe_menu = { noflip: true };
  T.cafe_lamp = function (ctx, o) { // 펜던트 조명 (원점: 갓 아래 중앙, 위로 줄)
    var r = o.r, v = o.v || 0, hue = o.h, hang = o.hang || 40;
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, -hang - r * 0.8); ctx.lineTo(0, -r * 0.8); ctx.stroke();
    // 빛 퍼짐
    var g = ctx.createRadialGradient(0, r * 0.2, 2, 0, r * 0.6, r * 3); g.addColorStop(0, "rgba(255,225,150,.45)"); g.addColorStop(1, "rgba(255,225,150,0)"); ctx.fillStyle = g; ctx.fillRect(-r * 3, -r * 0.8, r * 6, r * 4.2);
    if (v === 1) { // 원뿔 갓
      ctx.beginPath(); ctx.moveTo(-r * 0.12, -r * 0.8); ctx.lineTo(-r * 0.62, 0); ctx.lineTo(r * 0.62, 0); ctx.lineTo(r * 0.12, -r * 0.8); ctx.closePath(); ctx.fillStyle = A.grad(ctx, -r * 0.6, 0, r * 0.6, 0, [[0, hs(hue, 55, 34)], [0.4, hs(hue, 60, 54)], [1, hs(hue, 55, 30)]]); ctx.fill(); ink(ctx, 1.6);
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.62, r * 0.08, 0, 0, 6.3); ctx.fillStyle = "#fff1b8"; ctx.fill(); ink(ctx, 1.2);
    } else if (v === 2) { // 유리 구
      circ(ctx, 0, -r * 0.35, r * 0.4, "#fff2c0", 1.5); circ(ctx, -r * 0.12, -r * 0.46, r * 0.1, "rgba(255,255,255,.8)", 0); ctx.fillStyle = hs(hue, 30, 30); ctx.fillRect(-r * 0.1, -r * 0.9, r * 0.2, r * 0.2); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(-r * 0.1, -r * 0.9, r * 0.2, r * 0.2);
    } else { // 돔 갓
      ctx.beginPath(); ctx.arc(0, 0, r * 0.6, Math.PI, 0); ctx.closePath(); ctx.fillStyle = A.grad(ctx, -r * 0.6, 0, r * 0.6, 0, [[0, hs(hue, 55, 30)], [0.35, hs(hue, 58, 52)], [1, hs(hue, 55, 28)]]); ctx.fill(); ink(ctx, 1.6);
      ctx.fillStyle = "rgba(255,240,200,.45)"; ctx.beginPath(); ctx.ellipse(-r * 0.2, -r * 0.34, r * 0.12, r * 0.06, -0.5, 0, 6.3); ctx.fill();
      ctx.fillStyle = "#fff1b8"; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.6, r * 0.07, 0, 0, 6.3); ctx.fill(); ink(ctx, 1.1);
      ctx.fillStyle = hs(hue, 30, 24); ctx.fillRect(-r * 0.09, -r * 0.78, r * 0.18, r * 0.2); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(-r * 0.09, -r * 0.78, r * 0.18, r * 0.2);
    }
  };
  T.cafe_plant = function (ctx, o) { // 매달린 화분 (원점: 화분 바닥)
    var r = o.r, v = o.v || 0, hue = o.h, hang = o.hang || 40, rn = A.rnd(o.k), i;
    ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.55); ctx.lineTo(0, -r * 0.55 - hang); ctx.lineTo(r * 0.4, -r * 0.55); ctx.stroke();
    ctx.strokeStyle = "#cdbb94"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.55); ctx.lineTo(0, -r * 0.55 - hang); ctx.lineTo(r * 0.4, -r * 0.55); ctx.stroke();
    // 늘어진 잎
    var lh = v === 2 ? 118 : 100;
    for (i = 0; i < 9; i++) { var lx = (i - 4) * r * 0.1, ln = r * (0.7 + rn() * 0.9); ctx.strokeStyle = hs(lh + rn() * 20, 36, 30); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(lx, -r * 0.4); ctx.bezierCurveTo(lx + (rn() - 0.5) * 8, -r * 0.2, lx + (rn() - 0.5) * 8, ln * 0.4, lx + (rn() - 0.5) * 5, ln); ctx.stroke(); for (var k = 1; k < 4; k++) leaf(ctx, lx + (rn() - 0.5) * 4, ln * k / 4 - r * 0.2, r * 0.26, 1.2 + (k % 2) * 0.8 + rn() * 0.3, lh + rn() * 30, 0.4); }
    for (i = 0; i < 6; i++) leaf(ctx, (rn() - 0.5) * r * 0.5, -r * 0.5, r * (0.5 + rn() * 0.3), -1.57 + (rn() - 0.5) * 2.3, lh + rn() * 25, 0.3);
    if (v === 2) for (i = 0; i < 5; i++) { var fx = (rn() - 0.5) * r * 0.7, fy = -r * 0.7 - rn() * r * 0.3; for (var pp = 0; pp < 5; pp++) { ctx.beginPath(); ctx.arc(fx + Math.cos(pp * 1.26) * 2.3, fy + Math.sin(pp * 1.26) * 2.3, 1.9, 0, 6.3); ctx.fillStyle = hs(hue, 70, 72); ctx.fill(); } circ(ctx, fx, fy, 1.2, "#f6d86a", 0); }
    // 화분
    ctx.beginPath(); ctx.moveTo(-r * 0.42, -r * 0.6); ctx.lineTo(-r * 0.3, 0); ctx.lineTo(r * 0.3, 0); ctx.lineTo(r * 0.42, -r * 0.6); ctx.closePath(); ctx.fillStyle = A.grad(ctx, -r * 0.4, 0, r * 0.4, 0, [[0, hs(hue, 45, 36)], [0.4, hs(hue, 50, 56)], [1, hs(hue, 45, 30)]]); ctx.fill(); ink(ctx, 1.6);
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1; for (i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * r * 0.12 - r * 0.1, -r * 0.6); ctx.lineTo(i * r * 0.1 + r * 0.1, 0); ctx.stroke(); } ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, -r * 0.6, r * 0.42, r * 0.06, 0, 0, 6.3); ctx.fillStyle = hs(hue, 40, 28); ctx.fill(); ink(ctx, 1.2);
  };
  T.cafe_window = function (ctx, o) { // 창 (원점: 창틀 아래 중앙)
    var r = o.r, v = o.v || 0, W = 2.1 * r, H = 1.85 * r, x = -W / 2, hue = o.h, i, rn = A.rnd(o.k);
    ctx.save(); ctx.beginPath(); ctx.rect(x + 4, -H + 4, W - 8, H - 8); ctx.clip();
    if (v === 0) { ctx.fillStyle = A.grad(ctx, 0, -H, 0, 0, [[0, "#9fd0ea"], [1, "#e6f1e6"]]); ctx.fillRect(x, -H, W, H); }
    else if (v === 1) { ctx.fillStyle = A.grad(ctx, 0, -H, 0, 0, [[0, "#5a5a9a"], [0.55, "#e89a5a"], [1, "#f4d27a"]]); ctx.fillRect(x, -H, W, H); circ(ctx, x + W * 0.7, -H * 0.38, r * 0.2, "#fff0b0", 0); }
    else { ctx.fillStyle = A.grad(ctx, 0, -H, 0, 0, [[0, "#7f8c96"], [1, "#b6c0c4"]]); ctx.fillRect(x, -H, W, H); }
    // 건물
    var bx = x + 2;
    while (bx < x + W) { var bw = r * (0.35 + rn() * 0.3), bh = r * (0.55 + rn() * 0.7), bc = v === 1 ? hs(250 + rn() * 40, 25, 24) : hs(20 + rn() * 40 + (v === 2 ? 180 : 0), v === 2 ? 8 : 28, v === 2 ? 52 : 56 - rn() * 10); ctx.fillStyle = bc; ctx.fillRect(bx, -bh - r * 0.35, bw, bh + r * 0.35); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(bx, -bh - r * 0.35, bw, bh + r * 0.35); ctx.fillStyle = v === 1 ? "#ffd86a" : "rgba(255,255,255,.55)"; for (var wy = -bh - r * 0.25; wy < -r * 0.5; wy += r * 0.22) for (var wx = bx + 3; wx < bx + bw - 4; wx += r * 0.2) ctx.fillRect(wx, wy, r * 0.1, r * 0.12); bx += bw + 1; }
    // 길/가로수/사람
    ctx.fillStyle = v === 1 ? "#4a4256" : "#8d8a80"; ctx.fillRect(x, -r * 0.4, W, r * 0.4); ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fillRect(x, -r * 0.4, W, 2);
    if (v !== 2) { ctx.fillStyle = "#5a3a22"; ctx.fillRect(x + W * 0.2, -r * 0.95, 3, r * 0.6); circ(ctx, x + W * 0.2 + 1.5, -r * 1.05, r * 0.3, v === 1 ? "#3d5a3a" : "#5a9a4a", 1.2); }
    ctx.fillStyle = hs(hue, 60, 50); ctx.beginPath(); ctx.arc(x + W * 0.66, -r * 0.62, r * 0.09, 0, 6.3); ctx.fill(); ctx.fillRect(x + W * 0.66 - r * 0.07, -r * 0.54, r * 0.14, r * 0.22);
    if (v === 2) { ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 0.9; for (i = 0; i < 26; i++) { var rx = x + rn() * W, ry = -H + rn() * H; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 3, ry + 9); ctx.stroke(); } ctx.fillStyle = hs(hue, 60, 52); ctx.beginPath(); ctx.arc(x + W * 0.35, -r * 0.7, r * 0.22, Math.PI, 0); ctx.fill(); ink(ctx, 1); }
    ctx.fillStyle = "rgba(255,255,255,.22)"; ctx.beginPath(); ctx.moveTo(x + 4, -H + 4); ctx.lineTo(x + W * 0.5, -H + 4); ctx.lineTo(x + 4, -H * 0.4); ctx.fill();
    ctx.restore();
    // 창틀
    var fc = hs(hue, 30, 88), fd = hs(hue, 30, 64);
    panel(ctx, x, -H, W, 5, fc, fd, 1, 1.6); panel(ctx, x, -5, W, 5, fc, fd, 1, 1.6); panel(ctx, x, -H, 5, H, fc, fd, 1, 1.6); panel(ctx, -x - 5, -H, 5, H, fc, fd, 1, 1.6);
    panel(ctx, -2.5, -H, 5, H, fc, fd, 1, 1.4); panel(ctx, x, -H * 0.55, W, 4, fc, fd, 1, 1.3);
    panel(ctx, x - 4, 0, W + 8, 5, hs(30, 30, 62), hs(30, 30, 42), 1, 1.5); // 창턱
    // 차양(발란스)
    for (i = 0; i < 6; i++) { var ax = x - 3 + i * (W + 6) / 6, aw = (W + 6) / 6; ctx.beginPath(); ctx.moveTo(ax, -H - 2); ctx.lineTo(ax + aw, -H - 2); ctx.lineTo(ax + aw, -H + r * 0.16); ctx.quadraticCurveTo(ax + aw / 2, -H + r * 0.3, ax, -H + r * 0.16); ctx.closePath(); ctx.fillStyle = i % 2 ? hs(hue, 20, 92) : hs(hue, 56, 44); ctx.fill(); ink(ctx, 1.2); }
  };
  T.cafe_table = function (ctx, o) { // 둥근 테이블 + 위의 물건 (원점: 바닥 중앙). 높이 0.95r
    var r = o.r, v = o.v || 0, hue = o.h, TH = 0.95 * r, TW = 0.95 * r, i;
    shadow(ctx, TW * 0.85, r * 0.12, 0.3);
    ctx.fillStyle = "#3a3632"; ctx.fillRect(-r * 0.04, -TH, r * 0.08, TH); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.strokeRect(-r * 0.04, -TH, r * 0.08, TH);
    ctx.beginPath(); ctx.ellipse(0, -2, r * 0.36, r * 0.06, 0, 0, 6.3); ctx.fillStyle = "#3a3632"; ctx.fill(); ink(ctx, 1.3);
    ctx.beginPath(); ctx.ellipse(0, -TH + 4, TW, r * 0.17, 0, 0, 6.3); ctx.fillStyle = hs(hue, 40, 34); ctx.fill(); ink(ctx, 1.5);
    ctx.beginPath(); ctx.ellipse(0, -TH, TW, r * 0.17, 0, 0, 6.3); ctx.fillStyle = A.grad(ctx, -TW, 0, TW, 0, [[0, hs(hue, 42, 46)], [0.4, hs(hue, 44, 62)], [1, hs(hue, 42, 44)]]); ctx.fill(); ink(ctx, 1.6);
    ctx.strokeStyle = "rgba(255,255,255,.3)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.ellipse(0, -TH, TW * 0.85, r * 0.13, 0, 3.4, 5.6); ctx.stroke();
    var y = -TH - 1;
    if (v === 0) { // 노트북 + 컵
      ctx.beginPath(); ctx.moveTo(-r * 0.5, y); ctx.lineTo(-r * 0.1, y); ctx.lineTo(-r * 0.05, y + r * 0.1); ctx.lineTo(-r * 0.55, y + r * 0.1); ctx.closePath(); ctx.fillStyle = "#b9bcc0"; ctx.fill(); ink(ctx, 1.1);
      panel(ctx, -r * 0.5, y - r * 0.46, r * 0.4, r * 0.46, "#777b80", "#4a4e52", 2, 1.4); ctx.fillStyle = A.grad(ctx, 0, y - r * 0.42, 0, y - r * 0.04, [[0, "#9fd8f2"], [1, "#e4f2f8"]]); ctx.fillRect(-r * 0.46, y - r * 0.42, r * 0.32, r * 0.38); circ(ctx, -r * 0.3, y - r * 0.23, r * 0.05, "#fff", 0);
      cup(ctx, r * 0.38, y + r * 0.04, r * 0.3, hs(hue + 40, 20, 90), true);
    } else if (v === 1) { // 케이크 접시 + 포크 + 컵
      ctx.beginPath(); ctx.ellipse(-r * 0.2, y + 1, r * 0.34, r * 0.07, 0, 0, 6.3); ctx.fillStyle = "#f4efe4"; ctx.fill(); ink(ctx, 1.2);
      ctx.beginPath(); ctx.moveTo(-r * 0.34, y - 2); ctx.lineTo(-r * 0.04, y - 2); ctx.lineTo(-r * 0.2, y - r * 0.28); ctx.closePath(); ctx.fillStyle = hs(hue + 160, 45, 70); ctx.fill(); ink(ctx, 1.1); ctx.fillStyle = hs(24, 50, 34); ctx.fillRect(-r * 0.3, y - r * 0.12, r * 0.2, 2);
      circ(ctx, -r * 0.2, y - r * 0.3, r * 0.04, "#d83a3a", 0.8);
      ctx.strokeStyle = "#b9bcc0"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(r * 0.12, y + 1); ctx.lineTo(r * 0.12, y - r * 0.2); ctx.moveTo(r * 0.09, y - r * 0.2); ctx.lineTo(r * 0.15, y - r * 0.2); ctx.stroke();
      cup(ctx, r * 0.5, y + r * 0.03, r * 0.3, hs(hue + 90, 30, 85), true);
    } else if (v === 2) { // 찻주전자 + 컵 두 개
      ctx.beginPath(); ctx.ellipse(-r * 0.12, y - r * 0.15, r * 0.24, r * 0.19, 0, 0, 6.3); ctx.fillStyle = A.grad(ctx, -r * 0.4, 0, r * 0.1, 0, [[0, hs(hue, 40, 60)], [1, hs(hue, 40, 36)]]); ctx.fill(); ink(ctx, 1.4);
      ctx.beginPath(); ctx.moveTo(r * 0.08, y - r * 0.2); ctx.quadraticCurveTo(r * 0.28, y - r * 0.3, r * 0.3, y - r * 0.36); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 1.2; ctx.strokeStyle = hs(hue, 40, 52); ctx.stroke();
      ctx.beginPath(); ctx.arc(-r * 0.12, y - r * 0.34, r * 0.05, 0, 6.3); ctx.fillStyle = hs(hue, 40, 44); ctx.fill(); ink(ctx, 1);
      ctx.beginPath(); ctx.arc(-r * 0.38, y - r * 0.17, r * 0.1, 1.2, 5.2); ink(ctx, 1.6);
      cup(ctx, r * 0.35, y + r * 0.03, r * 0.24, "#f4efe4", false); cup(ctx, r * 0.6, y + r * 0.06, r * 0.24, "#f4efe4", false);
      ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(r * 0.3, y - r * 0.28); ctx.bezierCurveTo(r * 0.24, y - r * 0.4, r * 0.4, y - r * 0.46, r * 0.32, y - r * 0.6); ctx.stroke();
    } else { // 신문/책 + 컵
      ctx.beginPath(); ctx.moveTo(-r * 0.5, y + r * 0.05); ctx.lineTo(-r * 0.4, y - r * 0.12); ctx.lineTo(r * 0.1, y - r * 0.12); ctx.lineTo(r * 0.0, y + r * 0.05); ctx.closePath(); ctx.fillStyle = "#efe8d4"; ctx.fill(); ink(ctx, 1.2);
      ctx.strokeStyle = "rgba(40,30,20,.55)"; ctx.lineWidth = 0.9; for (i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-r * 0.42 + i * 2.5, y + r * 0.02 - i * 3.5); ctx.lineTo(-r * 0.04 + i * 2.5, y + r * 0.02 - i * 3.5); ctx.stroke(); }
      ctx.fillStyle = hs(hue + 200, 60, 40); ctx.fillRect(-r * 0.32, y - r * 0.1, r * 0.14, r * 0.04);
      cup(ctx, r * 0.4, y + r * 0.04, r * 0.3, hs(hue + 20, 55, 56), true);
    }
  };
  T.cafe_stool = function (ctx, o) { // 빈 바 스툴 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, H = 0.95 * r;
    shadow(ctx, r * 0.4, r * 0.07, 0.3);
    ctx.strokeStyle = INK; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(-r * 0.22, -H); ctx.lineTo(-r * 0.3, 0); ctx.moveTo(r * 0.22, -H); ctx.lineTo(r * 0.3, 0); ctx.stroke(); ctx.strokeStyle = v === 1 ? hs(30, 40, 46) : "#9ca0a4"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(0, -H * 0.38, r * 0.27, r * 0.05, 0, 0, 6.3); ctx.stroke();
    if (v === 2) { panel(ctx, -r * 0.3, -H - r * 0.55, r * 0.6, r * 0.45, hs(hue, 50, 48), hs(hue, 50, 34), 4, 1.5); }
    ctx.beginPath(); ctx.ellipse(0, -H + 2, r * 0.34, r * 0.1, 0, 0, 6.3); ctx.fillStyle = hs(hue, 50, 34); ctx.fill(); ink(ctx, 1.4);
    ctx.beginPath(); ctx.ellipse(0, -H - 1, r * 0.34, r * 0.1, 0, 0, 6.3); ctx.fillStyle = v === 1 ? hs(30, 44, 54) : hs(hue, 54, 50); ctx.fill(); ink(ctx, 1.5);
    ctx.fillStyle = "rgba(255,255,255,.3)"; ctx.beginPath(); ctx.ellipse(-r * 0.1, -H - 2, r * 0.1, r * 0.03, 0, 0, 6.3); ctx.fill();
  };
  T.cafe_pot = function (ctx, o) { // 바닥 화분 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, rn = A.rnd(o.k), i;
    shadow(ctx, r * 0.5, r * 0.08, 0.3);
    for (i = 0; i < 9; i++) { var a = -1.57 + (i - 4) * 0.27 + (rn() - 0.5) * 0.2, ln = r * (v === 1 ? 1.0 : 0.85) * (0.8 + rn() * 0.5); if (v === 0) leaf(ctx, (rn() - 0.5) * r * 0.2, -r * 0.5, ln, a, 108 + rn() * 20, 0.5); else if (v === 1) { ctx.strokeStyle = hs(100, 30, 26); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(0, -r * 0.5); ctx.quadraticCurveTo(Math.cos(a) * ln * 0.5, -r * 0.5 + Math.sin(a) * ln * 0.7, Math.cos(a) * ln, -r * 0.5 + Math.sin(a) * ln); ctx.stroke(); leaf(ctx, Math.cos(a) * ln, -r * 0.5 + Math.sin(a) * ln, r * 0.5, a + 0.4, 112, 0.34); } else leaf(ctx, (rn() - 0.5) * r * 0.3, -r * 0.5, ln * 0.8, a, 90 + rn() * 30, 0.3); }
    if (v === 2) for (i = 0; i < 4; i++) { var fa = -1.57 + (i - 1.5) * 0.4, fl = r * 0.95; circ(ctx, Math.cos(fa) * fl * 0.6, -r * 0.5 + Math.sin(fa) * fl, r * 0.11, hs(hue, 70, 62), 1.1); circ(ctx, Math.cos(fa) * fl * 0.6, -r * 0.5 + Math.sin(fa) * fl, r * 0.04, "#f6d86a", 0); }
    ctx.beginPath(); ctx.moveTo(-r * 0.34, -r * 0.55); ctx.lineTo(-r * 0.26, 0); ctx.lineTo(r * 0.26, 0); ctx.lineTo(r * 0.34, -r * 0.55); ctx.closePath(); ctx.fillStyle = A.grad(ctx, -r * 0.34, 0, r * 0.34, 0, [[0, hs(hue, 44, 34)], [0.4, hs(hue, 50, 52)], [1, hs(hue, 44, 28)]]); ctx.fill(); ink(ctx, 1.6);
    ctx.fillStyle = hs(hue, 44, 40); A.rrect(ctx, -r * 0.38, -r * 0.65, r * 0.76, r * 0.14, 2); ctx.fill(); ink(ctx, 1.4);
  };
  T.cafe_clock = function (ctx, o) { // 벽시계 (원점: 아래 중앙)
    var r = o.r, v = o.v || 0, hue = o.h, c = -r;
    circ(ctx, 0, c, r, v === 1 ? "#26241f" : hs(hue, 45, 42), 1.8); circ(ctx, 0, c, r * 0.8, v === 1 ? "#f2eddc" : (v === 2 ? hs(40, 40, 82) : "#faf6e8"), 1.2);
    ctx.strokeStyle = INK; ctx.lineWidth = 1; for (var i = 0; i < 12; i++) { var a = i * 0.5236; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.62, c + Math.sin(a) * r * 0.62); ctx.lineTo(Math.cos(a) * r * 0.74, c + Math.sin(a) * r * 0.74); ctx.stroke(); }
    var ha = [-0.5, 2.2, 4.1][v % 3], ma = [1.6, -1.2, 0.3][v % 3];
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, c); ctx.lineTo(Math.cos(ha) * r * 0.4, c + Math.sin(ha) * r * 0.4); ctx.stroke(); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(0, c); ctx.lineTo(Math.cos(ma) * r * 0.6, c + Math.sin(ma) * r * 0.6); ctx.stroke();
    circ(ctx, 0, c, 1.6, INK, 0);
  };
})();
