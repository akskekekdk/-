/* 큰 장면 market (재래시장, 960x640). ART.tpl.market + ART.types.market_*  — 화풍: 가는 잉크선 + 바랜 파스텔 평면 채색 */
(function () {
  var ART = window.ART, T = ART.types, INK = ART.INK, hs = ART.hs;
  function pth(ctx, pts) { ctx.beginPath(); for (var i = 0; i < pts.length; i++) i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]); ctx.closePath(); }
  function fi(ctx, c, w) { ART.fillInk(ctx, c, w); }
  function rect(ctx, x, y, w, h, c, lw, rad) { ART.rrect(ctx, x, y, w, h, rad == null ? 1.5 : rad); fi(ctx, c, lw); }
  function ell(ctx, x, y, rx, ry, c, lw, rot) { ART.ellipse(ctx, x, y, rx, ry, rot); fi(ctx, c, lw); }
  function ln(ctx, x0, y0, x1, y1, w, c) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineWidth = w; ctx.strokeStyle = c || INK; ctx.lineCap = "round"; ctx.stroke(); }
  function ink(ctx, w) { ctx.lineWidth = w; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  var WOOD = hs(33, 40, 64), WOOD2 = hs(30, 38, 52), WOODL = hs(36, 42, 72);
  function L(o, k) { return Math.max(1.3, o.r * (k || 0.04)); }

  // 나무 상자(앞면)
  function crate(ctx, x, y, w, hh, lw, tone) {
    rect(ctx, x, y, w, hh, tone || WOOD, lw, 1.2);
    var n = hh > 26 ? 3 : 2;
    for (var i = 1; i < n; i++) { ctx.beginPath(); ctx.moveTo(x, y + hh * i / n); ctx.lineTo(x + w, y + hh * i / n); ink(ctx, lw * 0.7); }
    ln(ctx, x + w * 0.06, y, x + w * 0.06, y + hh, lw * 0.7); ln(ctx, x + w * 0.94, y, x + w * 0.94, y + hh, lw * 0.7);
  }
  // 과일. kind 0 사과 1 배 2 귤 3 토마토 4 레몬
  function fruit(ctx, x, y, rd, kind, hue, lw) {
    if (kind === 1) {
      ctx.beginPath(); ctx.moveTo(x, y - rd * 1.05); ctx.bezierCurveTo(x + rd * 0.5, y - rd * 1.0, x + rd * 0.55, y - rd * 0.2, x + rd * 0.95, y + rd * 0.25);
      ctx.bezierCurveTo(x + rd * 0.95, y + rd * 0.95, x - rd * 0.95, y + rd * 0.95, x - rd * 0.95, y + rd * 0.25);
      ctx.bezierCurveTo(x - rd * 0.55, y - rd * 0.2, x - rd * 0.5, y - rd * 1.0, x, y - rd * 1.05); fi(ctx, hs(hue, 52, 66), lw);
    } else if (kind === 4) { ell(ctx, x, y, rd * 1.1, rd * 0.8, hs(52, 70, 68), lw); }
    else ell(ctx, x, y, rd, rd * 0.95, kind === 2 ? hs(30, 80, 60) : kind === 3 ? hs(8, 62, 54) : hs(hue, 52, 52), lw);
    ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(x - rd * 0.35, y - rd * 0.3, rd * 0.22, rd * 0.14, -0.6, 0, 6.28); ctx.fill();
    if (kind === 0 || kind === 1 || kind === 3) ln(ctx, x, y - rd * 0.85, x + rd * 0.12, y - rd * 1.2, lw * 0.9);
  }
  // 과일 더미(돔). cx,cy = 아랫변 중앙
  function pile(ctx, cx, cy, w, hh, kind, hue, lw, R, mix) {
    var rd = Math.max(3, w / 7.5), rows = Math.max(2, Math.round(hh / (rd * 1.5)));
    for (var j = 0; j < rows; j++) {
      var t = j / (rows - 0.4), ww = w * (1 - t * t * 0.9), n = Math.max(1, Math.floor(ww / (rd * 1.85)));
      for (var i = 0; i < n; i++) {
        var px = cx - ww / 2 + (i + 0.5) * ww / n + (R() - 0.5) * 1.4, py = cy - rd * 0.9 - j * rd * 1.45;
        var kk = kind, hh2 = hue; if (mix && R() < 0.3) { kk = mix[0]; hh2 = mix[1]; }
        fruit(ctx, px, py, rd * (0.92 + R() * 0.16), kk, hh2 + (R() - 0.5) * 14, lw);
      }
    }
  }
  // 푸른 잎채소 한 단
  function greens(ctx, x, y, s, hue, lw, tilt) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(tilt || 0);
    for (var i = -3; i <= 3; i++) {
      ctx.save(); ctx.rotate(i * 0.2); ctx.beginPath(); ctx.moveTo(-s * 0.05, 0);
      ctx.bezierCurveTo(-s * 0.4, -s * 0.5, -s * 0.35, -s * 1.15, 0, -s * 1.35); ctx.bezierCurveTo(s * 0.35, -s * 1.15, s * 0.4, -s * 0.5, s * 0.05, 0); ctx.closePath();
      fi(ctx, hs(hue + (i % 2) * 8, 38, 40 + (i + 3) * 2.5), lw); ln(ctx, 0, -s * 0.1, 0, -s * 1.1, lw * 0.6, hs(hue, 30, 62)); ctx.restore();
    }
    rect(ctx, -s * 0.17, -s * 0.18, s * 0.34, s * 0.16, hs(40, 30, 78), lw, 1); ctx.restore();
  }
  // 물고기(옆모습, 머리 왼쪽)
  function fish(ctx, x, y, s, tone, lw, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
    ctx.beginPath(); ctx.moveTo(s * 0.9, 0); ctx.lineTo(s * 1.35, -s * 0.38); ctx.lineTo(s * 1.28, 0); ctx.lineTo(s * 1.35, s * 0.38); ctx.closePath(); fi(ctx, hs(tone + 6, 18, 60), lw);
    ctx.beginPath(); ctx.moveTo(-s, 0); ctx.bezierCurveTo(-s * 0.7, -s * 0.5, s * 0.4, -s * 0.5, s * 0.95, -s * 0.02); ctx.bezierCurveTo(s * 0.4, s * 0.45, -s * 0.7, s * 0.42, -s, 0); fi(ctx, hs(tone, 16, 72), lw);
    ctx.beginPath(); ctx.moveTo(-s * 0.85, -s * 0.08); ctx.bezierCurveTo(-s * 0.4, -s * 0.5, s * 0.4, -s * 0.5, s * 0.95, -s * 0.02); ctx.bezierCurveTo(s * 0.4, -s * 0.22, -s * 0.5, -s * 0.2, -s * 0.85, -s * 0.08); ctx.fillStyle = hs(tone + 10, 22, 52); ctx.fill();
    ctx.beginPath(); ctx.arc(-s * 0.62, -s * 0.1, Math.max(1, s * 0.07), 0, 6.28); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.arc(-s * 0.45, s * 0.02, s * 0.28, -0.9, 0.9); ink(ctx, lw * 0.6);
    ctx.restore();
  }
  function ice(ctx, x, y, w, hh, R, lw) {
    ctx.beginPath(); ctx.ellipse(x, y, w / 2, hh / 2, 0, 0, 6.28); fi(ctx, hs(200, 40, 90), lw * 0.7);
    for (var i = 0; i < 6; i++) { var px = x + (R() - 0.5) * w * 0.8, py = y + (R() - 0.5) * hh * 0.6, s = 2 + R() * 3; ART.rrect(ctx, px - s, py - s, s * 2, s * 1.7, 1); fi(ctx, hs(200, 55, 94), lw * 0.5); }
  }
  function steam(ctx, x, y, h, w, n, R, lw) {
    ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = lw * 2.2;
    for (var i = 0; i < n; i++) {
      var sx = x + (i - (n - 1) / 2) * w / n, ph = R() * 6;
      ctx.beginPath(); ctx.moveTo(sx, y);
      for (var t = 1; t <= 8; t++) ctx.lineTo(sx + Math.sin(t * 0.9 + ph) * w * 0.28, y - h * t / 8);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(43,33,24,0.55)"; ctx.lineWidth = lw * 0.7;
    for (var i2 = 0; i2 < n; i2++) {
      var sx2 = x + (i2 - (n - 1) / 2) * w / n, ph2 = R() * 6; ctx.beginPath(); ctx.moveTo(sx2, y);
      for (var t2 = 1; t2 <= 8; t2++) ctx.lineTo(sx2 + Math.sin(t2 * 0.9 + ph2) * w * 0.28 + lw, y - h * t2 / 8);
      ctx.stroke();
    }
    ctx.restore();
  }
  // 천 차양(줄무늬)
  function stripes(ctx, pts, c1, c2, n, lw) {
    ctx.save(); pth(ctx, pts); ctx.clip();
    var x0 = Math.min.apply(null, pts.map(function (p) { return p[0]; })), x1 = Math.max.apply(null, pts.map(function (p) { return p[0]; }));
    var y0 = Math.min.apply(null, pts.map(function (p) { return p[1]; })), y1 = Math.max.apply(null, pts.map(function (p) { return p[1]; }));
    ctx.fillStyle = c1; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.fillStyle = c2; var w = (x1 - x0) / n;
    for (var i = 0; i < n; i += 2) ctx.fillRect(x0 + i * w, y0, w, y1 - y0);
    ctx.restore(); pth(ctx, pts); ink(ctx, lw);
  }

  /* ───────── 푯말 ───────── */
  ART.info.market_sign = { noflip: true };
  T.market_sign = function (ctx, o) {
    var u = o.r, lw = L(o, 0.05), txt = o.txt || "SALE", v = o.v | 0, fs = u * 0.78, hue = o.h;
    ctx.font = "bold " + fs + "px 'DejaVu Sans', Arial, sans-serif";
    var tw = ctx.measureText(txt).width, w = tw + u * 0.9, hh = u * 1.35;
    var board = v === 2 ? hs(hue, 25, 90) : "#efe6cf";
    if (v === 1) {  // 매다는 푯말
      ln(ctx, -w * 0.35, -hh, -w * 0.35, -hh - u * 0.9, lw * 0.8); ln(ctx, w * 0.35, -hh, w * 0.35, -hh - u * 0.9, lw * 0.8);
      rect(ctx, -w / 2, -hh, w, hh, board, lw, 2);
    } else {
      rect(ctx, -w * 0.05, -u * 0.5, w * 0.1, u * 0.5, WOOD2, lw, 1);
      rect(ctx, -w / 2, -hh - u * 0.45, w, hh, board, lw, 2);
    }
    var by = v === 1 ? 0 : -u * 0.45;
    if (v === 2) { ctx.strokeStyle = hs(hue, 45, 45); ctx.lineWidth = lw * 1.2; ART.rrect(ctx, -w / 2 + u * 0.12, -hh + by + u * 0.12, w - u * 0.24, hh - u * 0.24, 1); ctx.stroke(); }
    ctx.fillStyle = v === 0 || v === 1 ? (o.red ? hs(5, 62, 42) : "#33291f") : hs(hue, 50, 34); ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(txt, 0, -hh / 2 + by + u * 0.04);
    if (o.red || v === 0) { ctx.beginPath(); ctx.moveTo(-tw / 2, -hh / 2 + by + fs * 0.5); ctx.lineTo(tw / 2, -hh / 2 + by + fs * 0.42); ctx.strokeStyle = o.red ? hs(5, 62, 42) : "#33291f"; ctx.lineWidth = lw * 0.9; ctx.stroke(); }
  };
  ART.info.market_menu = { noflip: true };
  T.market_menu = function (ctx, o) {   // 칠판 메뉴
    var u = o.r, lw = L(o, 0.05), R = ART.rnd(o.k + 5);
    ln(ctx, -u * 0.5, -u * 0.2, -u * 0.75, 0, lw * 1.2); ln(ctx, u * 0.5, -u * 0.2, u * 0.75, 0, lw * 1.2);
    rect(ctx, -u * 0.7, -u * 1.9, u * 1.4, u * 1.7, hs(o.h, 12, 24), lw, 2);
    ctx.strokeStyle = WOODL; ctx.lineWidth = lw * 1.6; ART.rrect(ctx, -u * 0.7, -u * 1.9, u * 1.4, u * 1.7, 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = lw * 0.8;
    for (var i = 0; i < 4; i++) { var w = u * (0.5 + R() * 0.5); ctx.beginPath(); ctx.moveTo(-u * 0.5, -u * 1.65 + i * u * 0.3); ctx.lineTo(-u * 0.5 + w, -u * 1.65 + i * u * 0.3); ctx.stroke(); }
    if (o.v === 1) ell(ctx, u * 0.2, -u * 0.5, u * 0.18, u * 0.14, "#e7c4c4", lw * 0.6);
  };

  /* ───────── 책 가판 ───────── */
  T.market_books = function (ctx, o) {
    var u = o.r, lw = L(o, 0.035), R = ART.rnd(o.k + 11), v = o.v | 0, w = 2.6 * u;
    rect(ctx, -w, -u * 1.45, w * 2, u * 1.45, hs(o.h, 26, 74), lw, 1.5);   // 천 덮은 탁자
    ctx.beginPath(); ctx.moveTo(-w, -u * 1.45); ctx.lineTo(-w, -u * 0.5); ctx.lineTo(-w + u * 0.35, -u * 0.5); ctx.lineTo(-w + u * 0.5, -u * 1.45); ctx.fillStyle = "rgba(0,0,0,0.06)"; ctx.fill();
    var cols = [210, 20, 130, 45, 350, 180, 70];
    // 책 더미들
    var piles = [[-w * 0.78, 4], [-w * 0.35, 3], [w * 0.1, 5], [w * 0.55, 3]];
    for (var p = 0; p < piles.length; p++) {
      var px = piles[p][0], yy = -u * 1.45;
      if (v === 1 && p % 2 === 0) { for (var s = 0; s < 6; s++) { var bw = u * 0.2, hh = u * (0.62 + R() * 0.22); rect(ctx, px - u * 0.55 + s * bw, yy - hh, bw, hh, hs(cols[(p + s) % 7] + (R() * 12), 32, 52 + R() * 12), lw * 0.8, 0.6); } continue; }
      for (var s2 = 0; s2 < piles[p][1] + (v === 2 ? 1 : 0); s2++) {
        var bw2 = u * (0.8 + R() * 0.35), bh = u * (0.15 + R() * 0.07); rect(ctx, px - bw2 / 2 + (R() - 0.5) * u * 0.1, yy - bh, bw2, bh, hs(cols[(p * 2 + s2) % 7] + R() * 14, 34, 50 + R() * 14), lw * 0.8, 0.6); yy -= bh;
        ln(ctx, px - bw2 / 2 + u * 0.06, yy + bh * 0.5, px + bw2 / 2 - u * 0.06, yy + bh * 0.5, lw * 0.4, "rgba(255,255,255,0.7)");
      }
    }
    // 펼쳐진 책(뒤쪽 경사 진열대)
    pth(ctx, [[-w * 0.95, -u * 1.45], [-w * 0.7, -u * 2.1], [w * 0.95, -u * 2.1], [w * 0.95, -u * 1.45]]); fi(ctx, hs(o.h + 20, 20, 68), lw * 0.8);
    for (var b = 0; b < 8; b++) { var bx = -w * 0.55 + b * u * 0.42; if (b === 3 || b === 4) continue; pth(ctx, [[bx, -u * 1.5], [bx + u * 0.3, -u * 1.5], [bx + u * 0.34, -u * 2.0], [bx + u * 0.04, -u * 2.0]]); fi(ctx, hs(cols[b % 7] + R() * 14, 32, 58), lw * 0.7); }
  };
  /* ───────── 옷걸이 ───────── */
  T.market_rack = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0, R = ART.rnd(o.k + 3);
    ln(ctx, -u * 0.9, 0, -u * 0.7, -u * 3, lw * 1.3); ln(ctx, u * 0.9, 0, u * 0.7, -u * 3, lw * 1.3);
    ln(ctx, -u * 1.1, 0, -u * 0.7, 0, lw * 1.3); ln(ctx, u * 1.1, 0, u * 0.7, 0, lw * 1.3);
    ln(ctx, -u * 0.8, -u * 2.9, u * 0.8, -u * 2.9, lw * 1.4, hs(30, 10, 45));
    var n = 5 + (v === 1 ? 1 : 0);
    for (var i = 0; i < n; i++) {
      var x = -u * 0.62 + i * u * 1.24 / (n - 1), hue = i === 0 ? o.h : [200, 40, 350, 150, 25, 280][(i + v) % 6], len = u * (1.0 + R() * 0.8), wd = u * 0.4;
      ln(ctx, x, -u * 2.9, x, -u * 2.75, lw * 0.8);
      pth(ctx, [[x - wd * 0.4, -u * 2.75], [x + wd * 0.4, -u * 2.75], [x + wd * 0.6, -u * 2.75 + len], [x - wd * 0.6, -u * 2.75 + len]]);
      fi(ctx, hs(hue, 32, 56 + (i % 3) * 7), lw * 0.8);
      if (v === 2 && i % 2) ln(ctx, x - wd * 0.5, -u * 2.75 + len * 0.5, x + wd * 0.5, -u * 2.75 + len * 0.5, lw * 0.6, hs(hue, 20, 85));
    }
  };
  /* ───────── 과일 상자 쌓기 ───────── */
  T.market_stack = function (ctx, o) {
    var u = o.r, lw = L(o, 0.035), v = o.v | 0, R = ART.rnd(o.k + 21), rows = 3 + (v % 2), w = 1.9 * u, ch = u * 0.85;
    for (var j = 0; j < rows; j++) {
      var y = -j * ch, off = (j % 2 ? 1 : -1) * u * 0.1 * (j > 0 ? 1 : 0), kind = (j + v) % 3 === 0 ? 1 : 0, hue = j === 0 ? o.h : (kind ? 70 : (o.h + j * 25));
      // 과일 윗면
      if (j === rows - 1 || true) {
        ctx.save(); ctx.beginPath(); ctx.rect(-w + off, y - ch - u * 0.45, w * 2, u * 0.5); ctx.clip();
        for (var i = 0; i < 7; i++) fruit(ctx, -w + off + u * 0.3 + i * u * 0.52, y - ch - u * 0.08 - (i % 2) * u * 0.1, u * 0.27, kind, hue + R() * 12, lw * 0.8); ctx.restore();
      }
      crate(ctx, -w + off, y - ch, w * 2, ch, lw, j % 2 ? WOOD : hs(30, 36, 60));
    }
  };
  /* ───────── 손수레 ───────── */
  T.market_cart = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0, w = 1.95 * u;
    ln(ctx, w * 0.8, -u * 0.8, u * 3.6, -u * 1.75, lw * 2.2, WOOD2); ln(ctx, w * 0.8, -u * 0.8, u * 3.6, -u * 1.75, lw * 0.7, INK);
    ln(ctx, u * 3.6, -u * 1.75, u * 3.6, -u * 0.1, lw * 1.6, hs(30, 10, 40));
    rect(ctx, -w, -u * 0.9, w * 2, u * 0.32, WOOD, lw, 1);
    rect(ctx, -w, -u * 0.58, w * 2, u * 0.08, WOOD2, lw * 0.5, 0);
    ln(ctx, -w * 0.8, -u * 0.58, -w * 0.8, -u * 0.05, lw * 1.4, hs(30, 10, 40));
    ART.ellipse(ctx, w * 0.35, -u * 0.5, u * 0.5, u * 0.5); fi(ctx, hs(210, 8, 28), lw); ART.ellipse(ctx, w * 0.35, -u * 0.5, u * 0.22, u * 0.22); fi(ctx, hs(40, 20, 62), lw * 0.8);
    for (var i = 0; i < 6; i++) { var a = i * 1.047; ln(ctx, w * 0.35, -u * 0.5, w * 0.35 + Math.cos(a) * u * 0.46, -u * 0.5 + Math.sin(a) * u * 0.46, lw * 0.5); }
    if (v === 1) { ell(ctx, -w * 0.4, -u * 1.15, u * 0.55, u * 0.38, hs(o.h, 25, 62), lw); ln(ctx, -w * 0.4 - u * 0.2, -u * 1.45, -w * 0.4 + u * 0.1, -u * 1.5, lw); }
  };
  /* ───────── 생선 상자 ───────── */
  T.market_fishbox = function (ctx, o) {
    var u = o.r, lw = L(o, 0.03), R = ART.rnd(o.k + 31), v = o.v | 0, hw = 2.25 * u, hh = 1.45 * u;
    // 윗면(칸 3개)
    pth(ctx, [[-hw * 0.92, -hh - u * 1.0], [hw * 0.98, -hh - u * 1.0], [hw, -hh], [-hw, -hh]]); fi(ctx, WOODL, lw);
    var xs = [-hw, -hw / 3, hw / 3, hw];
    for (var i = 0; i < 3; i++) {
      var a = xs[i], b = xs[i + 1], ta = a * 0.93, tb = b * 0.93 + (i === 2 ? 0.05 * u : 0), pad = u * 0.12;
      pth(ctx, [[ta + pad, -hh - u * 0.92], [tb - pad, -hh - u * 0.92], [b - pad * 1.1, -hh - u * 0.08], [a + pad * 1.1, -hh - u * 0.08]]); fi(ctx, hs(205, 30, 80), lw * 0.8);
      var cx = (a + b) / 2, cy = -hh - u * 0.5; ice(ctx, cx, cy, (b - a) * 0.82, u * 0.7, R, lw);
      var nf = i === 0 ? 0 : (v === 1 && i === 2 ? 5 : (i === 1 ? 2 : 4));
      if (i === 0 && v !== 2) nf = 1;
      for (var f = 0; f < nf; f++) { var big = i === 1 ? u * 0.58 : u * 0.38; fish(ctx, cx + (f - (nf - 1) / 2) * (b - a) * 0.2 * (nf > 3 ? 1 : 1.6) + (R() - 0.5) * 3, cy + (f % 2 ? -u * 0.08 : u * 0.1), big, o.h, lw * 0.7, (R() - 0.5) * 0.35); }
    }
    // 앞면
    rect(ctx, -hw, -hh, hw * 2, hh, WOOD, lw, 1);
    for (var k = 1; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-hw, -hh * k / 3); ctx.lineTo(hw, -hh * k / 3); ink(ctx, lw * 0.7); }
    for (var q = 0; q < 4; q++) ln(ctx, xs[q] + (q === 0 ? u * 0.1 : q === 3 ? -u * 0.1 : 0), -hh, xs[q] + (q === 0 ? u * 0.1 : q === 3 ? -u * 0.1 : 0), 0, lw * 0.8);
    ln(ctx, -hw * 0.98, -hh * 0.98, hw * 0.98, -hh * 0.98, lw * 1.0);
  };
  /* ───────── 과일 가판 ───────── */
  T.market_fruitstall = function (ctx, o) {
    var u = o.r, lw = L(o, 0.03), R = ART.rnd(o.k + 41), v = o.v | 0, hw = 2.7 * u;
    // 뒤 경사 선반
    pth(ctx, [[-hw, -u * 2.0], [hw, -u * 2.0], [hw * 1.02, -u * 1.5], [-hw * 1.02, -u * 1.5]]); fi(ctx, WOODL, lw);
    var cnt = 4, seg = hw * 2 / cnt, kinds = [[0, o.h], [1, 70], [0, 100], [2, 30], [3, 8]];
    for (var i = 0; i < cnt; i++) {
      var kd = kinds[(i + v) % 5], cx = -hw + seg * (i + 0.5);
      if (i === 0) kd = [0, o.h];
      ctx.save(); ctx.beginPath(); ctx.rect(-hw, -u * 2.9, hw * 2, u * 1.4); ctx.clip();
      pile(ctx, cx, -u * 1.9, seg * 0.86, u * 0.85, kd[0], kd[1], lw * 0.8, R, i % 2 ? null : [0, kd[1] + 40]);
      ctx.restore();
    }
    // 앞 상자(경사 아래)
    rect(ctx, -hw * 1.02, -u * 1.5, hw * 2.04, u * 1.5, WOOD, lw, 1);
    ln(ctx, -hw * 1.02, -u * 0.75, hw * 1.02, -u * 0.75, lw * 0.7);
    for (var q = 0; q <= cnt; q++) ln(ctx, -hw * 1.0 + q * hw * 2 / cnt, -u * 1.5, -hw * 1.0 + q * hw * 2 / cnt, 0, lw * 0.8);
    // 앞 하단 낮은 바구니
    for (var j = 0; j < 2; j++) {
      var bx = -hw * 0.5 + j * hw;
      ctx.save(); ctx.beginPath(); ctx.rect(bx - u * 1.2, -u * 1.9, u * 2.4, u * 0.8); ctx.clip();
      pile(ctx, bx, -u * 1.08, u * 1.8, u * 0.45, 2 + (j + v) % 2, j ? 30 : 8, lw * 0.8, R); ctx.restore();
      rect(ctx, bx - u * 1.05, -u * 1.1, u * 2.1, u * 0.45, hs(35, 40, 54), lw, 2);
    }
  };
  /* ───────── 채소 저울 ───────── */
  T.market_scale = function (ctx, o) {
    var u = o.r, lw = L(o, 0.035), v = o.v | 0, R = ART.rnd(o.k + 51);
    rect(ctx, -u * 1.5, -u * 1.15, u * 3, u * 1.15, hs(o.h, 28, 58), lw, 1.5);
    pth(ctx, [[-u * 1.55, -u * 1.15], [u * 1.55, -u * 1.15], [u * 1.4, -u * 1.4], [-u * 1.4, -u * 1.4]]); fi(ctx, WOODL, lw);
    greens(ctx, -u * 0.9, -u * 1.38, u * 0.62, 105, lw * 0.8, -0.2); greens(ctx, -u * 0.35, -u * 1.38, u * 0.55, 95, lw * 0.8, 0.12);
    // 저울
    rect(ctx, u * 0.35, -u * 1.9, u * 0.9, u * 0.5, hs(5, 38, 40), lw, 3);
    ell(ctx, u * 0.8, -u * 2.35, u * 0.42, u * 0.42, "#f0e8d8", lw); ctx.beginPath(); ctx.arc(u * 0.8, -u * 2.35, u * 0.3, 0, 6.28); ink(ctx, lw * 0.5);
    ln(ctx, u * 0.8, -u * 2.35, u * 0.92, -u * 2.55, lw * 0.9, hs(5, 60, 42)); ln(ctx, u * 0.8, -u * 1.9, u * 0.8, -u * 2.0, lw * 1.2);
    ell(ctx, u * 0.8, -u * 1.55, u * 0.55, u * 0.12, hs(210, 10, 70), lw);
    if (v === 1) greens(ctx, u * 0.8, -u * 1.65, u * 0.5, 110, lw * 0.8, 0.1);
    if (v === 2) fruit(ctx, u * 0.8, -u * 1.75, u * 0.2, 3, 8, lw * 0.8);
  };
  /* ───────── 채소 한 단 ───────── */
  T.market_veg = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0;
    if (v === 2) { crate(ctx, -u * 0.9, -u * 0.8, u * 1.8, u * 0.8, lw, WOOD); for (var i = 0; i < 4; i++) greens(ctx, -u * 0.6 + i * u * 0.4, -u * 0.7, u * 0.7, o.h, lw * 0.8, (i - 1.5) * 0.12); return; }
    greens(ctx, 0, 0, u * 1.3, o.h, lw, v ? 0.2 : -0.15);
  };
  /* ───────── 웍 화덕 ───────── */
  T.market_wokstove = function (ctx, o) {
    var u = o.r, lw = L(o, 0.035), R = ART.rnd(o.k + 61), v = o.v | 0, hw = 2.0 * u, top = -u * 1.9;
    rect(ctx, -hw, top, hw * 2, -top, hs(o.h, 8, 70), lw, 2);
    rect(ctx, -hw, top, hw * 2, u * 0.2, hs(o.h, 6, 82), lw, 1);
    rect(ctx, -hw * 0.9, top + u * 0.5, hw * 0.8, u * 1.1, hs(o.h, 8, 60), lw, 2); ell(ctx, -hw * 0.5, top + u * 0.9, u * 0.12, u * 0.12, "#555", lw * 0.7);
    for (var i = 0; i < 3; i++) ell(ctx, hw * 0.25 + i * u * 0.35, top + u * 0.8, u * 0.11, u * 0.11, hs(0, 0, 80), lw * 0.7);
    rect(ctx, hw * 0.12, top + u * 0.45, hw * 0.8, u * 0.12, hs(o.h, 6, 52), lw * 0.7, 1);
    // 화구 + 웍
    rect(ctx, -u * 0.75, top - u * 0.2, u * 1.5, u * 0.22, "#51463d", lw, 1);
    var fl = v === 2 ? 1.0 : v === 1 ? 1.45 : 1.25;
    for (var f = -2; f <= 2; f++) { var fx = f * u * 0.28, fh = u * (0.4 + R() * 0.2) * fl; ctx.beginPath(); ctx.moveTo(fx - u * 0.12, top - u * 0.18); ctx.quadraticCurveTo(fx - u * 0.12, top - fh * 0.7, fx + (R() - 0.5) * 6, top - fh); ctx.quadraticCurveTo(fx + u * 0.14, top - fh * 0.6, fx + u * 0.12, top - u * 0.18); fi(ctx, hs(28 + Math.abs(f) * 6, 90, 62), lw * 0.7); }
    ctx.beginPath(); ctx.moveTo(-u * 1.35, top - u * 0.85); ctx.quadraticCurveTo(0, top - u * 0.1, u * 1.35, top - u * 0.85); ctx.closePath(); fi(ctx, "#4a4a4c", lw);
    ell(ctx, 0, top - u * 0.85, u * 1.35, u * 0.22, "#6a6a6e", lw);
    ell(ctx, 0, top - u * 0.88, u * 1.12, u * 0.14, hs(40, 55, 66), lw * 0.7);
    for (var n = 0; n < 9; n++) { ctx.beginPath(); var nx = (R() - 0.5) * u * 1.7, ny = top - u * 0.88 + (R() - 0.5) * u * 0.1; ctx.moveTo(nx, ny); ctx.quadraticCurveTo(nx + u * 0.2, ny - u * 0.35 - R() * u * 0.2, nx + u * 0.4, ny - u * 0.05); ctx.strokeStyle = hs(42, 62, 62); ctx.lineWidth = lw * 1.3; ctx.stroke(); ink(ctx, lw * 0.35); }
    ln(ctx, u * 1.35, top - u * 0.9, u * 2.3, top - u * 1.2, lw * 1.6, "#444");
    steam(ctx, u * 0.95, top - u * 1.1, u * 2.8, u * 1.3, 3, R, lw);
  };
  /* ───────── 장바구니/토트백 ───────── */
  T.market_tote = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0, c = v === 1 ? hs(o.h, 25, 66) : "#e8dfc6";
    ctx.beginPath(); ctx.moveTo(-u * 0.55, -u * 1.0); ctx.bezierCurveTo(-u * 0.5, -u * 1.9, u * 0.5, -u * 1.9, u * 0.55, -u * 1.0); ink(ctx, lw * 1.2);
    ctx.beginPath(); ctx.moveTo(-u * 0.65, -u * 1.05); ctx.lineTo(u * 0.65, -u * 1.05); ctx.lineTo(u * 0.75, 0); ctx.lineTo(-u * 0.75, 0); ctx.closePath(); fi(ctx, c, lw);
    ctx.fillStyle = hs(o.h, 40, 55); ctx.fillRect(-u * 0.7, -u * 0.6, u * 1.4, u * 0.14); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.5; ctx.strokeRect(-u * 0.7, -u * 0.6, u * 1.4, u * 0.14);
    if (v === 2) greens(ctx, 0, -u * 1.05, u * 0.7, 105, lw * 0.8, 0);
    if (v === 0) { ctx.beginPath(); ctx.moveTo(-u * 0.2, -u * 1.05); ctx.lineTo(-u * 0.12, -u * 1.35); ctx.lineTo(u * 0.1, -u * 1.3); ctx.lineTo(u * 0.25, -u * 1.05); fi(ctx, hs(35, 50, 70), lw * 0.7); }
  };
  /* ───────── 바구니 ───────── */
  T.market_basket = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0, R = ART.rnd(o.k + 71);
    ctx.save(); ctx.beginPath(); ctx.rect(-u, -u * 1.6, u * 2, u * 1.0); ctx.clip();
    if (v === 2) { for (var i = 0; i < 3; i++) greens(ctx, -u * 0.4 + i * u * 0.4, -u * 0.6, u * 0.7, 105 + i * 5, lw * 0.7, (i - 1) * 0.25); }
    else pile(ctx, 0, -u * 0.58, u * 1.5, u * 0.7, v === 1 ? 2 : 0, v === 1 ? 30 : o.h, lw * 0.8, R);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-u * 0.95, -u * 0.75); ctx.lineTo(u * 0.95, -u * 0.75); ctx.lineTo(u * 0.72, 0); ctx.lineTo(-u * 0.72, 0); ctx.closePath(); fi(ctx, hs(36, 50, 58), lw);
    for (var k = 1; k < 4; k++) ln(ctx, -u * 0.9 + k * u * 0.45, -u * 0.75, -u * 0.7 + k * u * 0.35, 0, lw * 0.4);
    ln(ctx, -u * 0.85, -u * 0.38, u * 0.85, -u * 0.38, lw * 0.5);
  };
  /* ───────── 양동이 ───────── */
  T.market_bucket = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0, R = ART.rnd(o.k + 81);
    if (v === 1) { for (var i = 0; i < 5; i++) { var a = -0.5 + i * 0.25; ln(ctx, 0, -u * 0.7, Math.sin(a) * u * 0.9, -u * 1.5 - Math.cos(a) * u * 0.3, lw * 0.8, hs(110, 30, 40)); ell(ctx, Math.sin(a) * u * 0.9, -u * 1.55 - Math.cos(a) * u * 0.3, u * 0.17, u * 0.17, hs([350, 45, 55, 30, 300][i] , 55, 66), lw * 0.8); } }
    ctx.beginPath(); ctx.moveTo(-u * 0.7, -u * 1.0); ctx.lineTo(u * 0.7, -u * 1.0); ctx.lineTo(u * 0.55, 0); ctx.lineTo(-u * 0.55, 0); ctx.closePath(); fi(ctx, v === 1 ? hs(o.h, 25, 66) : hs(o.h, 12, 72), lw);
    ctx.beginPath(); ctx.ellipse(0, -u * 1.0, u * 0.7, u * 0.16, 0, 0, 6.28); fi(ctx, v === 0 ? hs(200, 40, 76) : hs(30, 20, 40), lw);
    ctx.beginPath(); ctx.arc(0, -u * 1.0, u * 0.7, Math.PI * 1.05, Math.PI * 1.95); ink(ctx, lw * 0.8);
    if (v === 2) fish(ctx, 0, -u * 1.05, u * 0.34, 205, lw * 0.6, -0.3);
  };
  /* ───────── 자루 ───────── */
  T.market_sack = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0;
    ctx.beginPath(); ctx.moveTo(-u * 0.55, -u * 1.25); ctx.bezierCurveTo(-u * 0.95, -u * 0.8, -u * 0.9, -u * 0.1, -u * 0.7, 0); ctx.lineTo(u * 0.7, 0); ctx.bezierCurveTo(u * 0.9, -u * 0.1, u * 0.95, -u * 0.8, u * 0.55, -u * 1.25); ctx.closePath(); fi(ctx, hs(o.h, 32, 70), lw);
    ctx.beginPath(); ctx.ellipse(0, -u * 1.25, u * 0.55, u * 0.12, 0, 0, 6.28); fi(ctx, v === 1 ? hs(40, 60, 70) : v === 2 ? hs(10, 50, 50) : hs(45, 30, 80), lw * 0.8);
    ln(ctx, -u * 0.3, -u * 0.6, u * 0.2, -u * 0.5, lw * 0.5, "rgba(43,33,24,0.5)"); ln(ctx, -u * 0.2, -u * 0.3, u * 0.35, -u * 0.25, lw * 0.5, "rgba(43,33,24,0.5)");
  };
  /* ───────── 파라솔 ───────── */
  T.market_parasol = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0;
    ln(ctx, 0, 0, 0, -u * 3.2, lw * 1.8, WOOD2); ln(ctx, 0, 0, 0, -u * 3.2, lw * 0.5);
    var pts = [[-u * 2.3, -u * 2.35], [0, -u * 3.35], [u * 2.3, -u * 2.35]];
    ctx.beginPath(); ctx.moveTo(-u * 2.3, -u * 2.35); ctx.quadraticCurveTo(0, -u * 3.7, u * 2.3, -u * 2.35); ctx.quadraticCurveTo(u * 1.15, -u * 2.0, 0, -u * 2.3); ctx.quadraticCurveTo(-u * 1.15, -u * 2.0, -u * 2.3, -u * 2.35); ctx.closePath(); ctx.save(); ctx.clip();
    ctx.fillStyle = hs(o.h, 42, 68); ctx.fillRect(-u * 2.4, -u * 4, u * 4.8, u * 2);
    if (v !== 1) { ctx.fillStyle = hs(o.h + (v === 2 ? 160 : 0), v === 2 ? 40 : 10, 92); for (var i = -4; i < 4; i += 2) { ctx.beginPath(); ctx.moveTo(0, -u * 3.4); ctx.lineTo(i * u * 0.58, -u * 2); ctx.lineTo((i + 1) * u * 0.58, -u * 2); ctx.closePath(); ctx.fill(); } }
    ctx.restore(); ctx.beginPath(); ctx.moveTo(-u * 2.3, -u * 2.35); ctx.quadraticCurveTo(0, -u * 3.7, u * 2.3, -u * 2.35); ctx.quadraticCurveTo(u * 1.15, -u * 2.0, 0, -u * 2.3); ctx.quadraticCurveTo(-u * 1.15, -u * 2.0, -u * 2.3, -u * 2.35); ink(ctx, lw);
  };
  /* ───────── 과일 한두 개(바닥) / 수박 ───────── */
  T.market_melons = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0, hue = v === 2 ? 40 : 120;
    var pos = [[-u * 0.8, -u * 0.55], [u * 0.55, -u * 0.5], [-u * 0.1, -u * 1.35]];
    for (var i = 0; i < 3; i++) {
      var p = pos[i]; ctx.beginPath(); ctx.ellipse(p[0], p[1], u * 0.82, u * 0.62, 0, 0, 6.28); fi(ctx, v === 2 ? hs(40, 60, 66) : hs(hue + i * 4, 32, 40 + i * 3), lw);
      if (v !== 2) { ctx.save(); ctx.clip(); for (var s = -3; s <= 3; s++) { ctx.beginPath(); ctx.moveTo(p[0] + s * u * 0.2, p[1] - u * 0.7); ctx.quadraticCurveTo(p[0] + s * u * 0.32, p[1], p[0] + s * u * 0.2, p[1] + u * 0.7); ctx.strokeStyle = hs(hue, 40, 28); ctx.lineWidth = lw * 1.1; ctx.stroke(); } ctx.restore(); }
      else { ctx.save(); ctx.clip(); ctx.strokeStyle = hs(40, 30, 50); ctx.lineWidth = lw * 0.6; for (var t = -2; t <= 2; t++) { ctx.beginPath(); ctx.moveTo(p[0] + t * u * 0.25, p[1] - u * 0.6); ctx.lineTo(p[0] + t * u * 0.25, p[1] + u * 0.6); ctx.stroke(); } ctx.restore(); }
      ctx.beginPath(); ctx.ellipse(p[0], p[1], u * 0.82, u * 0.62, 0, 0, 6.28); ink(ctx, lw);
    }
    if (v === 1) { var cx = u * 1.05, cy = -u * 1.5; pth(ctx, [[cx - u * 0.5, cy], [cx + u * 0.45, cy - u * 0.15], [cx + u * 0.1, cy + u * 0.6]]); fi(ctx, hs(5, 60, 62), lw); ctx.beginPath(); ctx.arc(cx + u * 0.05, cy + u * 0.12, u * 0.03, 0, 6.28); ctx.fillStyle = INK; ctx.fill(); }
  };
  /* ───────── 자전거 ───────── */
  T.market_bike = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0, c = hs(o.h, 40, 50);
    function wheel(x) { ctx.beginPath(); ctx.arc(x, -u * 0.8, u * 0.8, 0, 6.28); ink(ctx, lw * 1.4); ctx.beginPath(); ctx.arc(x, -u * 0.8, u * 0.7, 0, 6.28); ink(ctx, lw * 0.4); for (var i = 0; i < 6; i++) { var a = i * 0.52; ln(ctx, x + Math.cos(a) * u * 0.7, -u * 0.8 + Math.sin(a) * u * 0.7, x - Math.cos(a) * u * 0.7, -u * 0.8 - Math.sin(a) * u * 0.7, lw * 0.3); } }
    wheel(-u * 1.1); wheel(u * 1.1);
    ctx.beginPath(); ctx.moveTo(-u * 1.1, -u * 0.8); ctx.lineTo(-u * 0.2, -u * 1.6); ctx.lineTo(u * 0.7, -u * 1.6); ctx.lineTo(u * 1.1, -u * 0.8); ctx.moveTo(-u * 0.2, -u * 1.6); ctx.lineTo(0, -u * 0.8); ctx.lineTo(-u * 1.1, -u * 0.8); ctx.moveTo(0, -u * 0.8); ctx.lineTo(u * 0.7, -u * 1.6); ctx.lineWidth = lw * 2; ctx.strokeStyle = c; ctx.stroke(); ink(ctx, lw * 0.4);
    ln(ctx, u * 0.9, -u * 1.65, u * 1.0, -u * 2.0, lw * 1.2); ln(ctx, u * 0.7, -u * 2.0, u * 1.3, -u * 2.0, lw * 1.2); rect(ctx, -u * 0.6, -u * 1.85, u * 0.6, u * 0.2, hs(20, 40, 24), lw, 2);
    if (v !== 1) { ctx.beginPath(); ctx.moveTo(u * 1.1, -u * 2.0); ctx.lineTo(u * 1.8, -u * 2.0); ctx.lineTo(u * 1.7, -u * 1.45); ctx.lineTo(u * 1.15, -u * 1.45); ctx.closePath(); fi(ctx, hs(36, 45, 58), lw * 0.8); if (v === 2) greens(ctx, u * 1.45, -u * 2.0, u * 0.5, 105, lw * 0.7, 0); }
  };
  /* ───────── 빈 상자 / 의자 ───────── */
  T.market_crate = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0, R = ART.rnd(o.k + 91), w = u * 1.6;
    if (v === 1) { ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -u * 1.2, w, u); ctx.clip(); pile(ctx, 0, -u * 0.72, w * 0.9, u * 0.55, 3, 8, lw * 0.7, R); ctx.restore(); }
    if (v === 2) { ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -u * 1.2, w, u); ctx.clip(); pile(ctx, 0, -u * 0.72, w * 0.9, u * 0.55, 1, 75, lw * 0.7, R); ctx.restore(); }
    crate(ctx, -w / 2, -u * 0.85, w, u * 0.85, lw, hs(o.h % 40 + 20, 38, 62));
  };
  T.market_stool = function (ctx, o) {
    var u = o.r, lw = L(o, 0.045), v = o.v | 0;
    ln(ctx, -u * 0.5, -u * 0.9, -u * 0.65, 0, lw * 1.6, WOOD2); ln(ctx, u * 0.5, -u * 0.9, u * 0.65, 0, lw * 1.6, WOOD2); ln(ctx, -u * 0.5, -u * 0.9, -u * 0.65, 0, lw * 0.5); ln(ctx, u * 0.5, -u * 0.9, u * 0.65, 0, lw * 0.5);
    ln(ctx, -u * 0.58, -u * 0.4, u * 0.58, -u * 0.4, lw);
    ART.ellipse(ctx, 0, -u * 0.95, u * 0.75, u * 0.2); fi(ctx, v === 1 ? hs(o.h, 40, 60) : v === 2 ? hs(200, 10, 78) : WOODL, lw);
  };
  /* ───────── 병/항아리 선반 ───────── */
  T.market_jars = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0, R = ART.rnd(o.k + 101);
    rect(ctx, -u * 1.3, -u * 0.16, u * 2.6, u * 0.16, WOOD, lw, 1);
    var n = 4 + (v === 1 ? 1 : 0);
    for (var i = 0; i < n; i++) {
      var x = -u * 1.05 + i * u * (2.1 / (n - 1)), hh = u * (0.9 + R() * 0.5), w = u * 0.34, hue = [o.h, 40, 10, 100, 200][i % 5];
      if (v === 2 && i % 2) { rect(ctx, x - w * 1.1, -u * 0.16 - hh * 0.7, w * 2.2, hh * 0.7, hs(hue, 45, 62), lw * 0.8, 2); rect(ctx, x - w * 1.2, -u * 0.16 - hh * 0.78, w * 2.4, hh * 0.1, hs(30, 25, 56), lw * 0.7, 1); continue; }
      ART.rrect(ctx, x - w, -u * 0.16 - hh, w * 2, hh, w * 0.6); fi(ctx, hs(hue, 40, 65, 0.9), lw * 0.8);
      rect(ctx, x - w * 0.55, -u * 0.16 - hh - u * 0.14, w * 1.1, u * 0.18, hs(40, 25, 55), lw * 0.7, 1);
      rect(ctx, x - w * 0.6, -u * 0.16 - hh * 0.6, w * 1.2, hh * 0.28, "#efe6cf", lw * 0.5, 1);
    }
  };
  /* ───────── 빵 종이봉투 / 박스 ───────── */
  T.market_bag = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0;
    if (v === 1) { ctx.save(); ctx.translate(0, -u * 0.5); for (var i = 0; i < 3; i++) { ctx.save(); ctx.rotate(-0.25 + i * 0.22); ART.rrect(ctx, -u * 0.15, -u * 1.1, u * 0.3, u * 1.3, u * 0.15); fi(ctx, hs(34, 65, 62), lw * 0.8); ln(ctx, -u * 0.1, -u * 0.8, u * 0.1, -u * 0.7, lw * 0.4); ln(ctx, -u * 0.1, -u * 0.5, u * 0.1, -u * 0.4, lw * 0.4); ctx.restore(); } ctx.restore(); }
    ctx.beginPath(); ctx.moveTo(-u * 0.6, -u * 1.0); ctx.lineTo(u * 0.6, -u * 1.0); ctx.lineTo(u * 0.65, 0); ctx.lineTo(-u * 0.65, 0); ctx.closePath(); fi(ctx, hs(o.h % 30 + 28, 40, 66), lw);
    ctx.beginPath(); ctx.moveTo(-u * 0.6, -u * 1.0); ctx.lineTo(-u * 0.3, -u * 1.15); ctx.lineTo(u * 0.3, -u * 1.15); ctx.lineTo(u * 0.6, -u * 1.0); ctx.closePath(); fi(ctx, hs(o.h % 30 + 28, 36, 58), lw * 0.8);
    if (v === 2) { ell(ctx, 0, -u * 0.55, u * 0.2, u * 0.2, hs(o.h, 50, 55), lw * 0.7); }
  };
  /* ───────── 현수막 줄깃발 (장식) ───────── */
  ART.info.market_flags = { noflip: true };
  T.market_flags = function (ctx, o) {
    var u = o.r, lw = L(o, 0.03), n = 8, v = o.v | 0, W = u * 6;
    ctx.beginPath(); ctx.moveTo(-W / 2, 0); ctx.quadraticCurveTo(0, u * 1.0, W / 2, 0); ink(ctx, lw);
    for (var i = 0; i < n; i++) {
      var t = (i + 0.5) / n, x = -W / 2 + W * t, y = u * 1.0 * 2 * t * (1 - t) * 1.0;
      pth(ctx, [[x - u * 0.28, y], [x + u * 0.28, y], [x, y + u * (v === 1 ? 0.6 : 0.85)]]); fi(ctx, hs(o.h + i * (v === 2 ? 0 : 45) , 45, 68), lw * 0.7);
    }
  };
  /* ───────── 매달린 전구/등 ───────── */
  T.market_lantern = function (ctx, o) {
    var u = o.r, lw = L(o, 0.045), v = o.v | 0;
    ln(ctx, 0, -u * 2.2, 0, -u * 1.2, lw * 0.8);
    if (v === 1) { pth(ctx, [[-u * 0.3, -u * 1.2], [u * 0.3, -u * 1.2], [u * 0.45, -u * 0.5], [-u * 0.45, -u * 0.5]]); fi(ctx, hs(o.h, 25, 80), lw); ln(ctx, -u * 0.22, -u * 1.2, -u * 0.3, -u * 0.5, lw * 0.4); ln(ctx, u * 0.22, -u * 1.2, u * 0.3, -u * 0.5, lw * 0.4); return; }
    ART.ellipse(ctx, 0, -u * 0.8, u * 0.45, u * 0.55); fi(ctx, hs(o.h, 60, 62), lw);
    ln(ctx, 0, -u * 1.35, 0, -u * 0.25, lw * 0.4); ln(ctx, -u * 0.4, -u * 0.8, u * 0.4, -u * 0.8, lw * 0.4);
    rect(ctx, -u * 0.18, -u * 1.38, u * 0.36, u * 0.15, hs(30, 15, 30), lw * 0.7, 1);
  };
  /* ───────── 접시/그릇(요리 옆 소품) ───────── */
  T.market_bowl = function (ctx, o) {
    var u = o.r, lw = L(o, 0.05), v = o.v | 0, R = ART.rnd(o.k + 111);
    ctx.beginPath(); ctx.moveTo(-u * 0.9, -u * 0.5); ctx.quadraticCurveTo(0, u * 0.5, u * 0.9, -u * 0.5); ctx.closePath(); fi(ctx, hs(o.h, 12, 78), lw);
    ctx.beginPath(); ctx.ellipse(0, -u * 0.5, u * 0.9, u * 0.2, 0, 0, 6.28); fi(ctx, v === 1 ? hs(38, 60, 62) : v === 2 ? hs(105, 40, 48) : hs(20, 60, 58), lw * 0.8);
    for (var i = 0; i < 4; i++) ell(ctx, (R() - 0.5) * u * 1.0, -u * 0.5 + (R() - 0.5) * u * 0.14, u * 0.14, u * 0.09, hs(30 + R() * 30, 55, 52), lw * 0.4);
  };
  /* ───────── 작은 사과 바구니(들고 팔기) -> 없음; 풍선 ───────── */
  T.market_balloon = function (ctx, o) {
    var u = o.r, lw = L(o, 0.04), v = o.v | 0;
    for (var i = 0; i < (v === 1 ? 2 : 3); i++) {
      var bx = (i - 1) * u * 0.55, by = -u * (3.2 + (i % 2) * 0.4);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(bx * 0.3, by * 0.5, bx, by + u * 0.5); ctx.lineWidth = lw * 0.5; ctx.strokeStyle = INK; ctx.stroke();
      ell(ctx, bx, by, u * 0.5, u * 0.62, hs(o.h + i * 110, 55, 68), lw);
      ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.beginPath(); ctx.ellipse(bx - u * 0.17, by - u * 0.2, u * 0.1, u * 0.18, 0.4, 0, 6.28); ctx.fill();
    }
  };
  /* ───────── 도마/칼 -> 참기름 병 / 저울추 대신: 우산통 ───────── */
  T.market_cat = function (ctx, o) {
    var u = o.r, lw = L(o, 0.045), c = hs(o.h % 40 + 15, 50, 62);
    ctx.beginPath(); ctx.ellipse(0, -u * 0.5, u * 0.75, u * 0.5, 0, 0, 6.28); fi(ctx, c, lw);
    ART.ellipse(ctx, u * 0.55, -u * 1.0, u * 0.4, u * 0.36); fi(ctx, c, lw);
    pth(ctx, [[u * 0.3, -u * 1.25], [u * 0.38, -u * 1.65], [u * 0.58, -u * 1.3]]); fi(ctx, c, lw); pth(ctx, [[u * 0.62, -u * 1.3], [u * 0.8, -u * 1.65], [u * 0.88, -u * 1.15]]); fi(ctx, c, lw);
    ctx.beginPath(); ctx.arc(u * 0.45, -u * 1.02, u * 0.04, 0, 6.28); ctx.arc(u * 0.7, -u * 1.02, u * 0.04, 0, 6.28); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-u * 0.7, -u * 0.3); ctx.quadraticCurveTo(-u * 1.3, -u * 0.5, -u * 1.1, -u * 1.2); ctx.lineWidth = lw * 2.4; ctx.strokeStyle = c; ctx.stroke(); ink(ctx, lw * 0.5);
    ln(ctx, -u * 0.2, -u * 0.9, -u * 0.1, -u * 0.4, lw * 0.5, "rgba(43,33,24,.5)");
  };

  /* ───────── 배경 ───────── */
  ART.tpl.market = {
    bg: function (ctx, rc, bgp) {
      var R = ART.rnd((bgp.seed || 7) * 31 + 5), lw = 1.6, mir = bgp.mir, wall = bgp.wall == null ? 38 : bgp.wall, awn = bgp.awn == null ? 42 : bgp.awn;
      ctx.save(); if (mir) { ctx.translate(960, 0); ctx.scale(-1, 1); }
      // 땅
      ctx.fillStyle = hs(38, 36, 79); ctx.fillRect(0, 0, 960, 640);
      // 뒷 벽(건물 정면)
      var wy = 232; ctx.fillStyle = hs(wall + 8, 18, 83); ctx.fillRect(0, 0, 960, wy);
      ctx.fillStyle = hs(wall + 12, 14, 77); ctx.fillRect(0, 0, 960, 60);
      // 왼쪽 어두운 점포 입구(책방)
      rect(ctx, 150, 30, 190, wy - 30, hs(wall - 6, 20, 30), lw, 2); rect(ctx, 156, 36, 178, 14, hs(wall, 22, 38), 0.01, 0);
      ctx.fillStyle = hs(wall, 25, 36); ctx.fillRect(160, 60, 170, wy - 60);
      for (var sh = 0; sh < 4; sh++) { ln(ctx, 160, 80 + sh * 38, 330, 80 + sh * 38, lw, hs(wall, 25, 50)); for (var bk = 0; bk < 9; bk++) { ctx.fillStyle = hs([20, 200, 120, 45, 350][bk % 5], 28, 52 - (bk % 3) * 6); ctx.fillRect(166 + bk * 18 + R() * 3, 56 + sh * 38 + (bk % 2) * 4, 12, 22 - (bk % 2) * 4); } }
      // 가운데 창문 + 덧문
      var wins = [[10, 40], [370, 40], [545, 36]];
      for (var wi = 0; wi < wins.length; wi++) {
        var wx = wins[wi][0], wyy = wins[wi][1], ww = wi === 1 ? 100 : 94, wh = 120;
        rect(ctx, wx, wyy, ww, wh, hs(200, 20, 80), lw, 2); ln(ctx, wx + ww / 2, wyy, wx + ww / 2, wyy + wh, lw); ln(ctx, wx, wyy + wh * 0.5, wx + ww, wyy + wh * 0.5, lw);
        rect(ctx, wx - 24, wyy, 22, wh, hs(bgp.shut == null ? 170 : bgp.shut, 25, 62), lw, 1); rect(ctx, wx + ww + 2, wyy, 22, wh, hs(bgp.shut == null ? 170 : bgp.shut, 25, 62), lw, 1);
        for (var sl = 0; sl < 6; sl++) { ln(ctx, wx - 22, wyy + 8 + sl * 18, wx - 4, wyy + 8 + sl * 18, lw * 0.5); ln(ctx, wx + ww + 4, wyy + 8 + sl * 18, wx + ww + 22, wyy + 8 + sl * 18, lw * 0.5); }
        rect(ctx, wx - 6, wyy + wh, ww + 12, 7, hs(35, 15, 68), lw, 1);
        if (wi === 2) { for (var fl = 0; fl < 3; fl++) { ell(ctx, wx + 14 + fl * 30, wyy + wh - 5, 9, 8, hs([350, 45, 300][fl], 50, 66), lw * 0.7); } }
      }
      // 빨랫줄/전선
      ctx.beginPath(); ctx.moveTo(0, 18); ctx.quadraticCurveTo(300, 40, 600, 12); ink(ctx, 1.1);
      // 벽 아래 띠
      ctx.fillStyle = hs(wall - 4, 16, 64); ctx.fillRect(0, wy - 10, 960, 10); ln(ctx, 0, wy, 960, wy, lw);
      // 바닥 타일
      ctx.save(); ctx.beginPath(); ctx.rect(0, wy, 960, 640 - wy); ctx.clip();
      for (var i = 0; i < 60; i++) { ctx.fillStyle = "rgba(" + (R() < 0.5 ? "120,90,50" : "255,248,220") + "," + (0.1 + R() * 0.1) + ")"; ctx.beginPath(); ctx.ellipse(R() * 960, wy + 20 + R() * 400, 20 + R() * 55, 5 + R() * 12, 0, 0, 6.28); ctx.fill(); }
      ctx.strokeStyle = "rgba(90,66,40,0.2)"; ctx.lineWidth = 1.1;
      var yy = wy + 14, step = 12; while (yy < 650) { ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(960, yy); ctx.stroke(); yy += step; step *= 1.22; }
      for (var vx = -8; vx <= 8; vx++) { ctx.beginPath(); ctx.moveTo(480 + vx * 40, wy); ctx.lineTo(480 + vx * 140, 650); ctx.stroke(); }
      ctx.restore();
      // 오른쪽: 벽돌 벽 + 굴뚝 + 진열장
      var bx0 = 790; ctx.save(); ctx.beginPath(); ctx.rect(bx0, 90, 170, 250); ctx.clip();
      ctx.fillStyle = hs(32, 36, 82); ctx.fillRect(bx0, 90, 170, 250);
      for (var rr = 0; rr < 12; rr++) for (var cc = 0; cc < 7; cc++) { var rx = bx0 + cc * 26 - (rr % 2) * 13; ctx.strokeStyle = "rgba(90,66,40,.45)"; ctx.lineWidth = 1; ctx.strokeRect(rx, 92 + rr * 21, 26, 21); }
      ctx.restore(); ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.strokeRect(bx0, 90, 170, 250);
      // 굴뚝 기둥
      rect(ctx, 735, 70, 60, 272, hs(14, 42, 58), lw, 1); for (var cl = 0; cl < 4; cl++) ln(ctx, 735, 150 + cl * 45, 795, 150 + cl * 45, 1, "rgba(43,33,24,.35)"); rect(ctx, 725, 130, 80, 16, hs(14, 35, 48), lw, 1);
      ln(ctx, 757, 70, 757, 342, 1, "rgba(255,255,255,.2)");
      // 진열 유리장(오른쪽 끝)
      rect(ctx, 903, 150, 57, 190, hs(200, 18, 74), lw, 1); for (var sf = 0; sf < 3; sf++) { ln(ctx, 903, 190 + sf * 50, 960, 190 + sf * 50, lw); ell(ctx, 934, 186 + sf * 50, 14, 6, hs(32, 55, 66), lw * 0.7); ell(ctx, 918, 183 + sf * 50, 8, 5, hs(20, 60, 60), lw * 0.7); }
      rect(ctx, 896, 142, 64, 12, hs(30, 12, 55), lw, 1);
      // 큰 차양
      ctx.save();
      pth(ctx, [[640, -4], [964, -4], [964, 132], [602, 160]]); var g = ctx.createLinearGradient(640, 0, 640, 160); g.addColorStop(0, hs(awn, 35, 93)); g.addColorStop(1, hs(awn, 35, 84)); fi(ctx, g, lw * 1.2);
      for (var f = 0; f < 5; f++) { ctx.beginPath(); ctx.moveTo(680 + f * 70, -2); ctx.lineTo(641 + f * 76, 154 - f * 5); ctx.strokeStyle = "rgba(90,66,40,.28)"; ctx.lineWidth = 1.2; ctx.stroke(); }
      pth(ctx, [[602, 160], [964, 132], [964, 160], [602, 186]]); fi(ctx, hs(awn, 28, 78), lw * 1.2);
      for (var sc = 0; sc < 12; sc++) { var sx = 602 + sc * 30.2; ctx.beginPath(); ctx.moveTo(sx, 186 - sc * 2.15 - 0); ctx.lineTo(sx + 30.2, 186 - (sc + 1) * 2.15); ctx.strokeStyle = "rgba(90,66,40,.5)"; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.restore();
      // 차양 기둥
      rect(ctx, 616, 176, 11, 175, WOOD, lw, 1); ln(ctx, 616, 250, 590, 295, lw * 1.6, WOOD2); ln(ctx, 616, 250, 590, 295, lw * 0.4);
      rect(ctx, 940, 160, 10, 170, WOOD, lw, 1);
      // 차양 아래 그늘
      ctx.fillStyle = "rgba(90,66,40,0.10)"; pth(ctx, [[600, 232], [960, 232], [960, 420], [560, 420]]); ctx.fill();
      // 줄 전구/깃발은 물체로
      ART.grain(ctx, 0, 0, 960, 640, 11, 700, 0.05);
      ctx.restore();
    }
  };
})();
