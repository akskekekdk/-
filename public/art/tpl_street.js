/* 템플릿 street: 시장 골목 사거리 (빈티지 잉크 일러스트). 서버 배치는 src/tpl/street.js */
(function () {
  var ART = window.ART, INK = ART.INK, hs = ART.hs, grad = ART.grad, fillInk = ART.fillInk;
  var TAU = 6.2832;
  function line(ctx, pts, col, lw, a) { ctx.save(); ctx.globalAlpha = a == null ? 1 : a; ctx.strokeStyle = col || INK; ctx.lineWidth = lw || 1; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore(); }
  function glyphs(ctx, x, y, w, h, col, R, n) {
    var gw = w / n; ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = Math.max(1, h * 0.13); ctx.lineCap = "round";
    for (var i = 0; i < n; i++) {
      var gx = x + i * gw + gw * 0.12, ww = gw * 0.72, t = (R() * 5) | 0;
      ctx.beginPath();
      if (t === 0) { ctx.rect(gx, y + h * 0.15, ww, h * 0.4); ctx.moveTo(gx + ww / 2, y + h * 0.55); ctx.lineTo(gx + ww / 2, y + h * 0.85); ctx.moveTo(gx, y + h * 0.85); ctx.lineTo(gx + ww, y + h * 0.85); }
      else if (t === 1) { ctx.arc(gx + ww * 0.32, y + h * 0.35, h * 0.2, 0, TAU); ctx.moveTo(gx + ww, y + h * 0.1); ctx.lineTo(gx + ww, y + h * 0.9); ctx.moveTo(gx + ww, y + h * 0.5); ctx.lineTo(gx + ww * 0.75, y + h * 0.5); ctx.moveTo(gx + ww * 0.1, y + h * 0.85); ctx.lineTo(gx + ww * 0.8, y + h * 0.85); }
      else if (t === 2) { ctx.moveTo(gx, y + h * 0.15); ctx.lineTo(gx + ww, y + h * 0.15); ctx.lineTo(gx + ww * 0.85, y + h * 0.5); ctx.moveTo(gx + ww * 0.5, y + h * 0.5); ctx.lineTo(gx + ww * 0.5, y + h * 0.85); ctx.moveTo(gx, y + h * 0.85); ctx.lineTo(gx + ww, y + h * 0.85); }
      else if (t === 3) { ctx.moveTo(gx + ww * 0.1, y + h * 0.15); ctx.lineTo(gx + ww * 0.1, y + h * 0.8); ctx.lineTo(gx + ww * 0.7, y + h * 0.8); ctx.moveTo(gx + ww, y + h * 0.1); ctx.lineTo(gx + ww, y + h * 0.9); ctx.moveTo(gx + ww, y + h * 0.5); ctx.lineTo(gx + ww * 0.8, y + h * 0.5); }
      else { ctx.moveTo(gx + ww * 0.5, y + h * 0.1); ctx.lineTo(gx + ww * 0.5, y + h * 0.5); ctx.moveTo(gx, y + h * 0.5); ctx.lineTo(gx + ww, y + h * 0.5); ctx.arc(gx + ww * 0.5, y + h * 0.75, h * 0.14, 0, TAU); }
      ctx.stroke();
    }
    ctx.restore();
  }
  function stains(ctx, x, y, w, h, R, n, a) {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    for (var i = 0; i < n; i++) { var sx = x + R() * w, sw = 3 + R() * 10, sl = 12 + R() * h * 0.5; var yy = y + (R() < 0.5 ? 0 : R() * h * 0.3); ctx.fillStyle = grad(ctx, 0, yy, 0, yy + sl, [[0, "rgba(40,28,18," + (a || 0.18) + ")"], [1, "rgba(40,28,18,0)"]]); ctx.fillRect(sx, yy, sw, sl); }
    ctx.restore();
  }
  function bricks(ctx, x, y, w, h, R, a) {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.strokeStyle = INK; ctx.lineWidth = 0.7;
    var bh = 6.5, bw = 14;
    for (var ry = 0, row = 0; ry < h; ry += bh, row++) {
      ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(x, y + ry); ctx.lineTo(x + w, y + ry); ctx.stroke();
      for (var bx = (row % 2) * bw / 2; bx < w; bx += bw) { ctx.beginPath(); ctx.moveTo(x + bx, y + ry); ctx.lineTo(x + bx, y + ry + bh); ctx.stroke(); if (R() < 0.18) { ctx.globalAlpha = 0.1 + R() * 0.12; ctx.fillStyle = R() < 0.5 ? "#fff" : "#000"; ctx.fillRect(x + bx + 0.5, y + ry + 0.5, bw - 1, bh - 1); ctx.globalAlpha = a; } }
    }
    ctx.restore();
  }
  function wallFill(ctx, x, y, w, h, hue, sat, lit, R, brick, seed) {
    ctx.fillStyle = grad(ctx, x, y, x, y + h, [[0, hs(hue, sat, lit + 5)], [1, hs(hue, sat + 4, lit - 9)]]); ctx.fillRect(x, y, w, h);
    if (brick) bricks(ctx, x, y, w, h, R, 0.22);
    stains(ctx, x, y, w, h, R, 6, 0.16);
    ART.grain(ctx, x, y, w, h, seed, Math.round(w * h / 45), 0.11);
  }
  function corrugated(ctx, x, y, w, h, hue, R) {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.fillStyle = grad(ctx, x, y, x + w, y, [[0, hs(hue, 12, 52)], [0.5, hs(hue, 10, 62)], [1, hs(hue, 12, 48)]]); ctx.fillRect(x, y, w, h);
    for (var yy = y + 2; yy < y + h; yy += 3.2) { line(ctx, [[x, yy], [x + w, yy]], INK, 0.7, 0.35); line(ctx, [[x, yy + 1.2], [x + w, yy + 1.2]], "#fff", 0.6, 0.22); }
    for (var i = 0; i < 3; i++) { ctx.globalAlpha = 0.18; ctx.fillStyle = hs((R() * 360) | 0, 40, 40); ctx.beginPath(); ctx.ellipse(x + R() * w, y + R() * h, 5 + R() * 12, 2 + R() * 5, R(), 0, TAU); ctx.fill(); }
    ctx.globalAlpha = 1; stains(ctx, x, y, w, h, R, 5, 0.25);
    ctx.restore(); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = hs(hue, 10, 36); ctx.fillRect(x - 1, y + h - 4, w + 2, 4); ctx.strokeRect(x - 1, y + h - 4, w + 2, 4);
    ctx.beginPath(); ctx.arc(x + w * 0.5, y + h - 2, 2, 0, TAU); ctx.fillStyle = "#2a2a2a"; ctx.fill();
  }
  function shelves(ctx, x, y, w, h, R, hue) {
    ctx.fillStyle = grad(ctx, x, y, x, y + h, [[0, "#3a2a1f"], [1, "#1f1610"]]); ctx.fillRect(x, y, w, h);
    var rows = 3, rh = h / rows;
    for (var r = 0; r < rows; r++) {
      var yy = y + (r + 1) * rh - 3; ctx.fillStyle = "#5c4430"; ctx.fillRect(x, yy, w, 3); line(ctx, [[x, yy + 3], [x + w, yy + 3]], INK, 0.8);
      for (var bx = x + 4; bx < x + w - 6; bx += 7 + R() * 8) {
        var jh = 6 + R() * (rh - 14), jw = 5 + R() * 6, c = ((hue + R() * 120) | 0);
        ctx.fillStyle = hs(c, 35 + R() * 20, 38 + R() * 22); ctx.beginPath(); ctx.rect(bx, yy - jh, jw, jh); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fillRect(bx + 1, yy - jh + 1, 1.2, jh - 2);
      }
    }
  }
  function lampGlow(ctx, x, y, r, a) { var g = ctx.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, "rgba(255,220,130," + a + ")"); g.addColorStop(1, "rgba(255,200,100,0)"); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
  function windowUp(ctx, x, y, w, h, R, hue, lit) {
    ctx.fillStyle = hs(hue, 20, 28); ctx.fillRect(x - 3, y - 3, w + 6, h + 6); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.strokeRect(x - 3, y - 3, w + 6, h + 6);
    ctx.fillStyle = lit ? grad(ctx, x, y, x, y + h, [[0, "#f6d98a"], [1, "#e0a85a"]]) : grad(ctx, x, y, x + w, y + h, [[0, "#6f8f9c"], [0.5, "#a9c0c4"], [1, "#58727c"]]); ctx.fillRect(x, y, w, h);
    if (!lit) line(ctx, [[x + w * 0.2, y + h], [x + w * 0.65, y]], "#fff", 2.2, 0.28);
    else { ctx.fillStyle = hs((hue + 160) % 360, 40, 40, 0.7); ctx.fillRect(x, y, w * 0.28, h); ctx.fillRect(x + w * 0.72, y, w * 0.28, h); }
    ctx.lineWidth = 1.4; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h * 0.5); ctx.lineTo(x + w, y + h * 0.5); ctx.stroke(); ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = hs(hue, 18, 34); ctx.fillRect(x - 5, y + h + 3, w + 10, 4); ctx.strokeRect(x - 5, y + h + 3, w + 10, 4);
  }

  ART.tpl.street = {
    bg: function (ctx, rc, p) {
      var R = ART.rnd(p.seed || 77);
      ctx.save(); ctx.translate(rc.x, rc.y); if (p.mir) { ctx.translate(320, 0); ctx.scale(-1, 1); }
      var H = p.hue == null ? 30 : p.hue, kinds = p.kinds || [0, 1, 2], hv = p.wh || [H, H + 25, H - 18];
      ctx.fillStyle = grad(ctx, 0, 0, 0, 40, [[0, hs(195 + (p.sky || 0), 22, 72)], [1, hs(40, 35, 82)]]); ctx.fillRect(0, 0, 320, 40);
      ctx.fillStyle = hs(215, 10, 58); ctx.beginPath(); ctx.moveTo(0, 38); for (var i = 0; i <= 8; i++) ctx.lineTo(i * 40, 14 + R() * 18); ctx.lineTo(320, 38); ctx.fill();
      var xs = [0, 104, 212, 320], WALLY = 22, GY = 222;
      for (var s = 0; s < 3; s++) {
        var x0 = xs[s], x1 = xs[s + 1], w = x1 - x0, hue = hv[s], brick = s === 1 ? R() < 0.5 : R() < 0.25, kind = kinds[s];
        var top = WALLY + (s === 1 ? 6 : s === 0 ? 0 : 10);
        wallFill(ctx, x0, top, w, GY - top, hue, 28 + R() * 12, 62 - s * 3, R, brick, 100 + s);
        ctx.fillStyle = hs(hue, 25, 30); ctx.fillRect(x0, top - 6, w, 7); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.strokeRect(x0, top - 6, w, 7);
        for (var t = x0 + 3; t < x1; t += 7) line(ctx, [[t, top - 6], [t + 3, top + 1]], INK, 0.7, 0.4);
        var nw = s === 1 ? 2 : (R() < 0.5 ? 2 : 1), ww = 22, wy = top + 14;
        for (var k = 0; k < nw; k++) { var wx = x0 + w * (k + 0.5) / nw - ww / 2; windowUp(ctx, wx, wy, ww, 28, R, hue, R() < 0.3); }
        var fy = top + 56, fh = 18, fc = (p.fh && p.fh[s] != null) ? p.fh[s] : hue + 150;
        ctx.fillStyle = grad(ctx, 0, fy, 0, fy + fh, [[0, hs(fc, 40, 36)], [1, hs(fc, 40, 26)]]); ctx.fillRect(x0 + 5, fy, w - 10, fh);
        ctx.strokeStyle = INK; ctx.lineWidth = 1.7; ctx.strokeRect(x0 + 5, fy, w - 10, fh); ctx.strokeStyle = "rgba(255,240,200,.4)"; ctx.lineWidth = 0.8; ctx.strokeRect(x0 + 7.5, fy + 2.5, w - 15, fh - 5);
        glyphs(ctx, x0 + 12, fy + 3, w - 24, fh - 6, "#f2e3b8", R, 3 + ((R() * 3) | 0));
        var ox = x0 + 8, ow = w - 16, oy = fy + fh + 2, oh = GY - oy;
        ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.fillStyle = "#2a1d14"; ctx.fillRect(ox - 3, oy - 2, ow + 6, oh + 2); ctx.strokeRect(ox - 3, oy - 2, ow + 6, oh + 2);
        if (kind === 0) {
          shelves(ctx, ox, oy, ow, oh, R, hue); lampGlow(ctx, ox + ow / 2, oy + 8, 50, 0.5);
          corrugated(ctx, ox, oy, ow, oh * (0.45 + R() * 0.15), 150 + hue * 0.1, R);
        } else if (kind === 1) {
          shelves(ctx, ox, oy, ow, oh, R, hue + 90); lampGlow(ctx, ox + ow * 0.5, oy + 6, 60, 0.7);
          ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ox + ow * 0.5, oy); ctx.lineTo(ox + ow * 0.5, oy + 8); ctx.stroke(); ctx.fillStyle = "#ffe9a8"; ctx.beginPath(); ctx.arc(ox + ow * 0.5, oy + 10, 3.2, 0, TAU); ctx.fill(); ctx.stroke();
          ctx.fillStyle = grad(ctx, 0, GY - 20, 0, GY, [[0, hs(28, 40, 46)], [1, hs(26, 40, 34)]]); ctx.fillRect(ox - 3, GY - 20, ow + 6, 20); ctx.lineWidth = 1.5; ctx.strokeRect(ox - 3, GY - 20, ow + 6, 20);
          ART.hatch(ctx, [ox, GY - 20, ow, 20], { gap: 4, alpha: 0.2 });
        } else {
          corrugated(ctx, ox, oy, ow, oh, 165 + hue * 0.1, R);
          for (var q = 0; q < 2; q++) { var px = ox + 6 + R() * (ow - 30), py = oy + 6 + R() * (oh - 40); ctx.save(); ctx.translate(px, py); ctx.rotate((R() - 0.5) * 0.2); ctx.fillStyle = hs((R() * 360) | 0, 35, 78); ctx.fillRect(0, 0, 14, 19); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(0, 0, 14, 19); glyphs(ctx, 2, 2, 10, 7, INK, R, 2); ctx.restore(); }
        }
        // 처마 그림자, 아래쪽 때, 에어컨 실외기
        ctx.fillStyle = grad(ctx, 0, top, 0, top + 20, [[0, "rgba(30,18,8,.35)"], [1, "rgba(30,18,8,0)"]]); ctx.fillRect(x0, top, w, 20);
        ctx.save(); ctx.beginPath(); ctx.rect(x0, GY - 30, w, 30); ctx.clip(); ART.hatch(ctx, [x0, GY - 30, w, 30], { gap: 3, alpha: 0.12, ang: 0.4 }); ctx.restore();
        if (R() < 0.7) { var ax = x0 + 8 + R() * (w - 50), ay = top + 36; ctx.fillStyle = "#b9b6aa"; ctx.fillRect(ax, ay, 24, 16); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.strokeRect(ax, ay, 24, 16); ctx.beginPath(); ctx.arc(ax + 12, ay + 8, 6, 0, TAU); ctx.fillStyle = "#6b6a62"; ctx.fill(); ctx.stroke(); for (var fl = -4; fl <= 4; fl += 4) line(ctx, [[ax + 12 + fl, ay + 3], [ax + 12 + fl, ay + 13]], INK, 0.6, 0.6); line(ctx, [[ax + 20, ay + 16], [ax + 22, ay + 70]], INK, 1.4, 0.7); }
        if (s > 0) { ctx.fillStyle = hs(hue, 22, 36); ctx.fillRect(x0 - 3, top - 6, 6, GY - top + 6); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.strokeRect(x0 - 3, top - 6, 6, GY - top + 6); }
      }
      var g0 = GY; ctx.fillStyle = grad(ctx, 0, g0, 0, 320, [[0, hs(H + 5, 14, 55)], [0.35, hs(H, 14, 46)], [1, hs(H - 5, 14, 34)]]); ctx.fillRect(0, g0, 320, 320 - g0);
      ctx.save(); ctx.beginPath(); ctx.rect(0, g0, 320, 320 - g0); ctx.clip();
      for (var yy = g0 + 6, st = 5; yy < 320; yy += st, st *= 1.28) line(ctx, [[0, yy], [320, yy]], INK, 0.8, 0.26);
      for (var vx = -200; vx <= 520; vx += 34) line(ctx, [[160 + (vx - 160) * 0.3, g0], [vx, 320]], INK, 0.8, 0.24);
      for (var b = 0; b < 40; b++) { ctx.globalAlpha = 0.08 + R() * 0.1; ctx.fillStyle = R() < 0.5 ? "#fff" : "#000"; ctx.fillRect(R() * 320, g0 + R() * (320 - g0), 8 + R() * 24, 3 + R() * 5); }
      ctx.globalAlpha = 1; ART.grain(ctx, 0, g0, 320, 320 - g0, 9, 700, 0.09);
      ctx.fillStyle = grad(ctx, 0, g0, 0, g0 + 22, [[0, "rgba(30,20,14,.5)"], [1, "rgba(30,20,14,0)"]]); ctx.fillRect(0, g0, 320, 22);
      ctx.fillStyle = "#3a352f"; ctx.fillRect(250, 304, 28, 7); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(250, 304, 28, 7); for (var gx = 254; gx < 276; gx += 4) line(ctx, [[gx, 305], [gx, 310]], "#8a8478", 1);
      line(ctx, [[0, 300 + R() * 6], [100, 294], [200, 308]], INK, 3, 0.07);
      ctx.restore();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, g0); ctx.lineTo(320, g0); ctx.stroke();
      var vg = ctx.createRadialGradient(160, 170, 120, 160, 170, 260); vg.addColorStop(0, "rgba(40,25,10,0)"); vg.addColorStop(1, "rgba(40,25,10,.28)"); ctx.fillStyle = vg; ctx.fillRect(0, 0, 320, 320);
      ctx.restore();
    },
  };

  function def(name, info, fn) { ART.types["street_" + name] = fn; if (info) ART.info["street_" + name] = info; }

  def("pole", null, function (ctx, o) {
    var u = o.r, H = 5.4 * u, R = ART.rnd(o.k + 5), w0 = 0.2 * u, w1 = 0.13 * u;
    var wy = [-H + 8, -H + 16, -H + 24, -H + 31];
    for (var side = -1; side <= 1; side += 2) for (var i = 0; i < 4; i++) {
      var ex = side * (170 + R() * 30), ey = wy[i] + 18 + R() * 20 - (i === 3 ? 20 : 0), sag = 12 + R() * 16;
      ctx.strokeStyle = INK; ctx.lineWidth = 1 + (i === 0) * 0.5; ctx.beginPath(); ctx.moveTo(side * w1, wy[i]); ctx.quadraticCurveTo(ex * 0.5, (wy[i] + ey) / 2 + sag, ex, ey); ctx.stroke();
    }
    ctx.strokeStyle = INK; ctx.lineWidth = 1;
    for (var k = 0; k < 3; k++) { ctx.beginPath(); var cx = (R() - 0.5) * 40, cy = -H + 40 + R() * 18; ctx.moveTo(w1, cy); ctx.bezierCurveTo(cx + 30, cy + 22, cx - 30, cy - 20, -w1, cy + 6 + k * 3); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-w0, 0); ctx.lineTo(-w1, -H); ctx.lineTo(w1, -H); ctx.lineTo(w0, 0); ctx.closePath();
    fillInk(ctx, grad(ctx, -w0, 0, w0, 0, [[0, "#8f877a"], [0.45, "#b3aa9b"], [1, "#6c6558"]]), 2);
    ctx.save(); ctx.clip(); ART.hatch(ctx, [-w0, -H, w0 * 2, H], { gap: 4, alpha: 0.16, ang: 1.2 });
    for (var j = 0; j < 12; j++) line(ctx, [[-w0, -j * H / 12 - 6], [w0, -j * H / 12 - 4]], INK, 0.7, 0.2);
    ctx.restore();
    [[-H + 8, 0.9], [-H + 30, 0.7]].forEach(function (a) { ctx.beginPath(); ctx.rect(-a[1] * u * 0.5, a[0] - 2.5, a[1] * u, 5); fillInk(ctx, "#6a4b30", 1.5); for (var s = -1; s <= 1; s += 2) { ctx.beginPath(); ctx.arc(s * a[1] * u * 0.4, a[0] - 5, 2.4, 0, TAU); fillInk(ctx, "#cfd8d4", 1); } });
    ctx.beginPath(); ART.rrect(ctx, w1 * 1.1, -H + 44, 0.32 * u, 0.5 * u, 4); fillInk(ctx, "#6d7774", 1.6);
    ctx.beginPath(); ctx.rect(-w0 * 0.5, -1.8 * u, w0, 0.28 * u); fillInk(ctx, "#e8e0c8", 1); glyphs(ctx, -w0 * 0.4, -1.76 * u, w0 * 0.8, 0.2 * u, INK, R, 2);
    ctx.save(); ctx.translate(0, -1.2 * u); ctx.rotate(0.05); ctx.fillStyle = hs(o.h, 45, 78); ctx.fillRect(-w0 * 0.7, 0, w0 * 1.4, 0.3 * u); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(-w0 * 0.7, 0, w0 * 1.4, 0.3 * u); ctx.restore();
    ctx.fillStyle = "rgba(30,20,12,.3)"; ctx.beginPath(); ctx.ellipse(0, 1, 0.5 * u, 0.1 * u, 0, 0, TAU); ctx.fill();
  });

  def("sign", { vn: 4 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, R = ART.rnd(o.k + 11), col = hs(o.h, 50, 48), dk = hs(o.h, 50, 30);
    var bw = [1.1, 0.8, 0.55, 0.9][v] * u, bh = [0.6, 0.8, 1.2, 0.8][v] * u;
    var top = -bh - 0.35 * u;
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-0.7 * u, top - 0.15 * u); ctx.lineTo(bw * 0.6, top); ctx.moveTo(-0.5 * u, top + 0.2 * u); ctx.lineTo(-0.1 * u, top); ctx.stroke();
    line(ctx, [[-bw * 0.35, top], [-bw * 0.35, -bh]], INK, 1.1); line(ctx, [[bw * 0.35, top], [bw * 0.35, -bh]], INK, 1.1);
    ctx.save(); ctx.translate(0, -bh / 2);
    ctx.beginPath();
    if (v === 0) ART.rrect(ctx, -bw / 2, -bh / 2, bw, bh, 5);
    else if (v === 1) ART.ellipse(ctx, 0, 0, bw / 2, bh / 2);
    else if (v === 2) ART.rrect(ctx, -bw / 2, -bh / 2, bw, bh, 3);
    else ART.poly(ctx, [[-bw / 2, -bh / 2], [bw / 2, -bh / 2], [bw / 2, bh * 0.15], [0, bh / 2], [-bw / 2, bh * 0.15]]);
    fillInk(ctx, grad(ctx, 0, -bh / 2, 0, bh / 2, [[0, col], [1, dk]]), 2);
    ctx.save(); ctx.clip(); ART.hatch(ctx, [-bw / 2, -bh / 2, bw, bh], { gap: 4, alpha: 0.15 }); ctx.restore();
    if (v === 0 || v === 2) { ctx.strokeStyle = "rgba(255,240,200,.55)"; ctx.lineWidth = 1; ctx.strokeRect(-bw / 2 + 3, -bh / 2 + 3, bw - 6, bh - 6); }
    if (v === 2) { for (var i = 0; i < 3; i++) glyphs(ctx, -bw * 0.3, -bh / 2 + 5 + i * bh * 0.3, bw * 0.6, bh * 0.22, "#f6ead0", R, 1); }
    else glyphs(ctx, -bw * 0.38, -bh * 0.22, bw * 0.76, bh * 0.4, "#f6ead0", R, v === 1 ? 2 : 3);
    ctx.restore();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-bw * 0.35, -bh, 1.8, 0, TAU); ctx.arc(bw * 0.35, -bh, 1.8, 0, TAU); ctx.fill();
  });

  def("lantern", { vn: 4, cy: -0.6 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, col = hs(o.h, 58, 46), light = hs(o.h, 75, 66);
    function one(x, y, s) {
      ctx.save(); ctx.translate(x, y);
      line(ctx, [[0, -1.2 * s], [0, -0.85 * s]], INK, 1.2);
      ctx.beginPath(); ctx.rect(-0.18 * s, -0.9 * s, 0.36 * s, 0.1 * s); fillInk(ctx, "#2f2820", 1.2);
      ctx.beginPath(); ctx.ellipse(0, -0.45 * s, 0.4 * s, 0.45 * s, 0, 0, TAU);
      var g = ctx.createRadialGradient(0, -0.4 * s, 0.05 * s, 0, -0.4 * s, 0.5 * s); g.addColorStop(0, light); g.addColorStop(1, col); fillInk(ctx, g, 1.6);
      for (var i = -1; i <= 1; i++) line(ctx, [[i * 0.17 * s, -0.88 * s], [i * 0.3 * s, -0.45 * s], [i * 0.17 * s, -0.02 * s]], INK, 0.8, 0.45);
      ctx.beginPath(); ctx.rect(-0.16 * s, -0.04 * s, 0.32 * s, 0.1 * s); fillInk(ctx, "#2f2820", 1.2);
      line(ctx, [[0, 0.06 * s], [0, 0.4 * s]], hs(o.h, 60, 35), 1.4); line(ctx, [[-0.05 * s, 0.4 * s], [0.05 * s, 0.4 * s]], hs(o.h, 60, 35), 3);
      ctx.restore();
    }
    ctx.save(); ctx.globalCompositeOperation = "lighter"; var rg = ctx.createRadialGradient(0, -0.5 * u, 2, 0, -0.5 * u, 1.3 * u); rg.addColorStop(0, "rgba(255,190,90,.28)"); rg.addColorStop(1, "rgba(255,190,90,0)"); ctx.fillStyle = rg; ctx.fillRect(-1.4 * u, -1.9 * u, 2.8 * u, 2.8 * u); ctx.restore();
    if (v === 0) one(0, 0, u);
    else if (v === 1) { one(-0.55 * u, 0.15 * u, 0.7 * u); one(0.1 * u, -0.1 * u, 0.9 * u); one(0.7 * u, 0.2 * u, 0.65 * u); line(ctx, [[-0.55 * u, -0.45 * u], [0.1 * u, -0.9 * u], [0.7 * u, -0.45 * u]], INK, 1.1); }
    else if (v === 2) {
      line(ctx, [[0, -1.2 * u], [0, -0.7 * u]], INK, 1.3);
      ctx.beginPath(); ctx.moveTo(-0.45 * u, -0.45 * u); ctx.quadraticCurveTo(0, -1.0 * u, 0.45 * u, -0.45 * u); ctx.closePath(); fillInk(ctx, hs(o.h, 45, 42), 1.6);
      ctx.beginPath(); ctx.arc(0, -0.32 * u, 0.15 * u, 0, TAU); fillInk(ctx, "#fff0b0", 1.3);
    } else { one(-0.3 * u, 0, 0.8 * u); one(0.3 * u, 0.3 * u, 0.8 * u); }
  });

  def("bunting", { vn: 4, movable: false, cy: -0.3, rf: 1.5 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, W = 1.7 * u, n = 9;
    function pt(t) { return [(t - 0.5) * 2 * W, -0.35 * u * (4 * (t - 0.5) * (t - 0.5))]; }
    ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.beginPath(); for (var i = 0; i <= 20; i++) { var q = pt(i / 20); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke();
    for (var j = 0; j < n; j++) {
      var t = (j + 0.6) / (n + 0.2), q = pt(t), t2 = pt(t + 0.5 / n), c = hs(o.h + (j % 3) * (v === 3 ? 50 : 45), 42, 50 + (j % 2) * 6), s = 0.16 * u;
      ctx.save(); ctx.translate(q[0], q[1]); ctx.beginPath();
      if (v === 0) ART.poly(ctx, [[0, 0], [t2[0] - q[0], t2[1] - q[1]], [(t2[0] - q[0]) / 2, 0.42 * u]]);
      else if (v === 1) ART.poly(ctx, [[0, 0], [t2[0] - q[0], t2[1] - q[1]], [t2[0] - q[0], 0.34 * u], [0, 0.34 * u]]);
      else if (v === 2) ctx.arc(0, s * 0.8, s * 0.8, 0, TAU);
      else ctx.arc((t2[0] - q[0]) / 2, 0.2 * u, 0.15 * u, 0, TAU);
      fillInk(ctx, v === 2 ? (j % 2 ? "#ffe9a0" : hs(o.h, 70, 62)) : c, 1.3); if (v !== 2) { ctx.save(); ctx.clip(); ART.hatch(ctx, [-5, 0, 40, 40], { gap: 3, alpha: 0.18 }); ctx.restore(); }
      ctx.restore();
    }
  });

  def("laundry", { vn: 4, cy: -0.4, rf: 1.2 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, W = 1.2 * u;
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-W, -0.62 * u); ctx.lineTo(-W, -0.9 * u); ctx.moveTo(W, -0.62 * u); ctx.lineTo(W, -0.9 * u); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-W, -0.88 * u); ctx.quadraticCurveTo(0, -0.74 * u, W, -0.88 * u); ctx.stroke();
    var n = [4, 3, 6, 2][v];
    for (var i = 0; i < n; i++) {
      var t = (i + 0.5) / n, x = -W + t * 2 * W, y = -0.8 * u + 0.1 * u * Math.sin(t * 3.14), c = hs(o.h + i * [28, 18, 44, 10][v], [55, 25, 60, 45][v], 52 + (i % 2) * 10);
      ctx.save(); ctx.translate(x, y);
      if (v === 0) {
        ctx.beginPath(); ART.poly(ctx, [[-0.12 * u, 0], [-0.28 * u, 0.1 * u], [-0.34 * u, 0.3 * u], [-0.24 * u, 0.34 * u], [-0.2 * u, 0.24 * u], [-0.18 * u, 0.62 * u], [0.18 * u, 0.62 * u], [0.2 * u, 0.24 * u], [0.24 * u, 0.34 * u], [0.34 * u, 0.3 * u], [0.28 * u, 0.1 * u], [0.12 * u, 0]]); fillInk(ctx, c, 1.4);
        ctx.beginPath(); ctx.moveTo(-0.1 * u, 0); ctx.lineTo(0, 0.1 * u); ctx.lineTo(0.1 * u, 0); ctx.stroke();
      } else if (v === 1) {
        ctx.beginPath(); ART.poly(ctx, [[-0.24 * u, 0], [0.24 * u, 0], [0.26 * u, 0.55 * u + (i % 2) * 0.12 * u], [-0.26 * u, 0.5 * u]]); fillInk(ctx, c, 1.4);
        for (var s = -1; s <= 1; s++) line(ctx, [[s * 0.12 * u, 0.04 * u], [s * 0.12 * u, 0.45 * u]], "#fff", 1.5, 0.3);
      } else if (v === 2) {
        if (i % 2) { ctx.beginPath(); ctx.moveTo(-0.07 * u, 0); ctx.lineTo(0.07 * u, 0); ctx.lineTo(0.07 * u, 0.22 * u); ctx.lineTo(0.2 * u, 0.3 * u); ctx.lineTo(0.12 * u, 0.36 * u); ctx.lineTo(-0.07 * u, 0.26 * u); ctx.closePath(); fillInk(ctx, c, 1.2); }
        else { ctx.beginPath(); ART.poly(ctx, [[-0.2 * u, 0], [0.2 * u, 0], [0.12 * u, 0.1 * u], [0.1 * u, 0.4 * u], [-0.1 * u, 0.4 * u], [-0.12 * u, 0.1 * u]]); fillInk(ctx, c, 1.2); }
      } else {
        ctx.beginPath(); ART.poly(ctx, [[-0.45 * u, 0], [0.45 * u, 0], [0.5 * u, 0.62 * u], [-0.5 * u, 0.66 * u]]); fillInk(ctx, c, 1.5);
        ctx.save(); ctx.clip(); for (var q = -4; q < 5; q++) line(ctx, [[q * 0.12 * u, 0], [q * 0.12 * u, 0.7 * u]], "#fff", 1.4, 0.28); for (var q2 = 1; q2 < 4; q2++) line(ctx, [[-0.5 * u, q2 * 0.16 * u], [0.5 * u, q2 * 0.16 * u]], INK, 0.8, 0.3); ctx.restore();
      }
      ctx.fillStyle = "#e9e0c9"; ctx.fillRect(-2, -3, 4, 5); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.strokeRect(-2, -3, 4, 5);
      ctx.restore();
      if (v === 3 && i === 1) break;
    }
  });

  def("bike", { vn: 4, cy: -0.8, rf: 1.3 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, R = ART.rnd(o.k + 21), rr = 0.5 * u, bx = -0.8 * u, fx = 0.8 * u, wy = -rr;
    var fr = hs(o.h, 38, 36);
    ctx.fillStyle = "rgba(30,20,12,.3)"; ctx.beginPath(); ctx.ellipse(0, 0, 1.35 * u, 0.12 * u, 0, 0, TAU); ctx.fill();
    function wheel(cx) {
      ctx.beginPath(); ctx.arc(cx, wy, rr, 0, TAU); ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.stroke(); ctx.strokeStyle = "#8a7e6a"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.lineWidth = 0.6; ctx.strokeStyle = "#4a4338"; ctx.beginPath(); for (var a = 0; a < 16; a++) { ctx.moveTo(cx, wy); ctx.lineTo(cx + Math.cos(a * 0.3927) * rr, wy + Math.sin(a * 0.3927) * rr); } ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, wy, 2.2, 0, TAU); fillInk(ctx, "#b8b0a0", 1);
    }
    var cargoY = wy - 0.34 * u;
    ctx.save();
    if (v === 0) {
      for (var i = 0; i < 2; i++) { ctx.beginPath(); ctx.rect(bx - 0.42 * u, cargoY - 0.38 * u * (i + 1), 0.84 * u, 0.38 * u); fillInk(ctx, hs(30 + i * 6, 40, 52 - i * 4), 1.5); for (var p = 1; p < 3; p++) line(ctx, [[bx - 0.42 * u, cargoY - 0.38 * u * (i + 1) + p * 0.127 * u], [bx + 0.42 * u, cargoY - 0.38 * u * (i + 1) + p * 0.127 * u]], INK, 0.8, 0.6); }
      for (var c = 0; c < 5; c++) { ctx.beginPath(); ctx.arc(bx - 0.3 * u + c * 0.15 * u, cargoY - 0.76 * u - 0.03 * u, 0.09 * u, 3.14, 0); fillInk(ctx, hs(o.h + c * 14, 65, 50), 1); }
    } else if (v === 1) {
      for (var s = 0; s < 2; s++) { ctx.beginPath(); ctx.moveTo(bx - 0.4 * u + s * 0.4 * u, cargoY); ctx.bezierCurveTo(bx - 0.55 * u + s * 0.4 * u, cargoY - 0.5 * u, bx - 0.1 * u + s * 0.4 * u, cargoY - 0.7 * u, bx + s * 0.4 * u, cargoY - 0.62 * u); ctx.bezierCurveTo(bx + 0.2 * u + s * 0.4 * u, cargoY - 0.6 * u, bx + 0.45 * u + s * 0.4 * u, cargoY - 0.4 * u, bx + 0.4 * u + s * 0.4 * u, cargoY); ctx.closePath(); fillInk(ctx, hs(o.h + s * 20, 35, 66 - s * 6), 1.5); }
    } else if (v === 2) {
      ctx.beginPath(); ctx.moveTo(bx - 0.45 * u, cargoY - 0.45 * u); ctx.lineTo(bx + 0.45 * u, cargoY - 0.45 * u); ctx.lineTo(bx + 0.36 * u, cargoY); ctx.lineTo(bx - 0.36 * u, cargoY); ctx.closePath(); fillInk(ctx, "#b98a52", 1.5); for (var w2 = -3; w2 < 4; w2++) line(ctx, [[bx + w2 * 0.12 * u, cargoY - 0.45 * u], [bx + w2 * 0.1 * u, cargoY]], INK, 0.7, 0.5);
      for (var c2 = 0; c2 < 3; c2++) { ctx.beginPath(); ctx.arc(bx - 0.27 * u + c2 * 0.27 * u, cargoY - 0.5 * u, 0.2 * u, 0, TAU); fillInk(ctx, hs(o.h, 50, 56), 1.3); line(ctx, [[bx - 0.27 * u + c2 * 0.27 * u, cargoY - 0.68 * u], [bx - 0.27 * u + c2 * 0.27 * u, cargoY - 0.35 * u]], INK, 0.8, 0.5); }
    } else {
      ctx.beginPath(); ART.rrect(ctx, bx - 0.45 * u, cargoY - 0.62 * u, 0.9 * u, 0.62 * u, 4); fillInk(ctx, hs(o.h, 55, 45), 1.6); ctx.save(); ctx.clip(); ART.hatch(ctx, [bx - 0.5 * u, cargoY - 0.7 * u, u, 0.8 * u], { gap: 4, alpha: 0.15 }); ctx.restore(); glyphs(ctx, bx - 0.3 * u, cargoY - 0.5 * u, 0.6 * u, 0.3 * u, "#f6ead0", R, 2);
    }
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(bx - 0.5 * u, cargoY + 0.02 * u); ctx.lineTo(bx + 0.5 * u, cargoY + 0.02 * u); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); line(ctx, [[bx, wy], [bx - 0.1 * u, cargoY]], INK, 1.5);
    wheel(bx); wheel(fx);
    var cr = [0.05 * u, wy], seat = [-0.15 * u, wy - 0.78 * u], head = [0.62 * u, wy - 0.75 * u];
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    function tube(a, b, w) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.strokeStyle = INK; ctx.lineWidth = w + 2.2; ctx.stroke(); ctx.strokeStyle = fr; ctx.lineWidth = w; ctx.stroke(); }
    tube([bx, wy], cr, 3); tube([bx, wy], seat, 3); tube(cr, seat, 3); tube(seat, head, 3); tube(cr, head, 3); tube([fx, wy], head, 3);
    ctx.beginPath(); ctx.arc(cr[0], cr[1], 4.5, 0, TAU); fillInk(ctx, "#a49a88", 1.2); line(ctx, [[cr[0], cr[1]], [cr[0] - 7, cr[1] + 6]], INK, 2); line(ctx, [[cr[0], cr[1]], [cr[0] + 7, cr[1] - 6]], INK, 2);
    ctx.beginPath(); ctx.ellipse(seat[0], seat[1] - 3, 0.2 * u, 0.06 * u, 0, 0, TAU); fillInk(ctx, "#2a2520", 1.2);
    line(ctx, [[head[0], head[1]], [head[0] - 0.05 * u, head[1] - 0.18 * u]], INK, 2.5); line(ctx, [[head[0] - 0.2 * u, head[1] - 0.22 * u], [head[0] + 0.12 * u, head[1] - 0.2 * u]], INK, 2.8);
    if (v !== 1) { ctx.beginPath(); ctx.moveTo(fx - 0.1 * u, head[1] - 0.18 * u); ctx.lineTo(fx + 0.3 * u, head[1] - 0.18 * u); ctx.lineTo(fx + 0.25 * u, head[1] + 0.1 * u); ctx.lineTo(fx - 0.05 * u, head[1] + 0.1 * u); ctx.closePath(); fillInk(ctx, "#a98456", 1.3); }
  });

  def("cat", { vn: 4, cy: -0.55, rf: 0.9 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, fur = hs(o.h, 32, 52), dk = hs(o.h, 36, 32), lt = hs(o.h, 25, 78);
    ctx.fillStyle = "rgba(30,20,12,.3)"; ctx.beginPath(); ctx.ellipse(0, 0, 1.1 * u, 0.15 * u, 0, 0, TAU); ctx.fill();
    function head(x, y, s) {
      ctx.beginPath(); ART.poly(ctx, [[x - 0.3 * s, y - 0.1 * s], [x - 0.28 * s, y - 0.55 * s], [x - 0.08 * s, y - 0.3 * s], [x + 0.08 * s, y - 0.3 * s], [x + 0.28 * s, y - 0.55 * s], [x + 0.3 * s, y - 0.1 * s]]); fillInk(ctx, fur, 1.5);
      ctx.beginPath(); ctx.ellipse(x, y, 0.36 * s, 0.3 * s, 0, 0, TAU); fillInk(ctx, fur, 1.6);
      [-1, 1].forEach(function (d) { ctx.fillStyle = "#e8e07a"; ctx.beginPath(); ctx.ellipse(x + d * 0.14 * s, y - 0.02 * s, 0.07 * s, 0.09 * s, 0, 0, TAU); ctx.fill(); ctx.lineWidth = 0.8; ctx.strokeStyle = INK; ctx.stroke(); ctx.fillStyle = INK; ctx.fillRect(x + d * 0.14 * s - 0.5, y - 0.09 * s, 1, 0.14 * s); });
      ctx.fillStyle = "#e08a8a"; ctx.beginPath(); ctx.arc(x, y + 0.08 * s, 0.03 * s + 0.4, 0, TAU); ctx.fill();
      [-1, 1].forEach(function (d) { for (var i = -1; i <= 1; i++) line(ctx, [[x + d * 0.08 * s, y + 0.1 * s], [x + d * 0.5 * s, y + 0.08 * s + i * 0.07 * s]], INK, 0.6, 0.7); });
    }
    ctx.lineCap = "round";
    function tail(pts, w) { ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); ctx.bezierCurveTo(pts[2], pts[3], pts[4], pts[5], pts[6], pts[7]); ctx.strokeStyle = INK; ctx.lineWidth = w + 2; ctx.stroke(); ctx.strokeStyle = fur; ctx.lineWidth = w; ctx.stroke(); }
    if (v === 0) {
      tail([0.35 * u, -0.05 * u, 0.9 * u, 0, 1.0 * u, -0.5 * u, 0.8 * u, -0.75 * u], 0.17 * u);
      ctx.beginPath(); ctx.moveTo(-0.45 * u, 0); ctx.bezierCurveTo(-0.55 * u, -0.7 * u, -0.1 * u, -0.95 * u, 0.1 * u, -0.7 * u); ctx.bezierCurveTo(0.35 * u, -0.5 * u, 0.4 * u, -0.1 * u, 0.4 * u, 0); ctx.closePath(); fillInk(ctx, grad(ctx, 0, -u, 0, 0, [[0, fur], [1, dk]]), 1.7);
      head(-0.05 * u, -0.92 * u, 0.7 * u); ctx.beginPath(); ctx.ellipse(-0.05 * u, -0.05 * u, 0.12 * u, 0.06 * u, 0, 0, TAU); fillInk(ctx, lt, 1.2);
    } else if (v === 1) {
      tail([-0.55 * u, -0.55 * u, -1.0 * u, -0.6 * u, -0.9 * u, -1.0 * u, -0.7 * u, -1.0 * u], 0.14 * u);
      ctx.beginPath(); ctx.ellipse(0, -0.45 * u, 0.62 * u, 0.28 * u, 0, 0, TAU); fillInk(ctx, grad(ctx, 0, -0.8 * u, 0, -0.2 * u, [[0, fur], [1, dk]]), 1.7);
      [[-0.45, 0.1], [-0.25, -0.1], [0.3, 0.1], [0.5, -0.1]].forEach(function (l) { ctx.beginPath(); ctx.rect(l[0] * u - 0.06 * u, -0.3 * u, 0.12 * u, 0.3 * u + l[1] * 0.2 * u); fillInk(ctx, fur, 1.3); });
      ctx.beginPath(); ctx.ellipse(0, -0.45 * u, 0.62 * u, 0.28 * u, 0, 0, TAU); fillInk(ctx, fur, 1.7);
      ctx.save(); ctx.clip(); for (var s = -2; s < 3; s++) line(ctx, [[s * 0.18 * u, -0.75 * u], [s * 0.18 * u + 0.08 * u, -0.5 * u]], INK, 1.4, 0.35); ctx.restore();
      head(0.62 * u, -0.6 * u, 0.62 * u);
    } else if (v === 2) {
      ctx.beginPath(); ctx.ellipse(0, -0.28 * u, 0.7 * u, 0.3 * u, 0, 0, TAU); fillInk(ctx, grad(ctx, 0, -0.6 * u, 0, 0, [[0, fur], [1, dk]]), 1.7);
      ctx.save(); ctx.clip(); for (var s2 = -3; s2 < 4; s2++) line(ctx, [[s2 * 0.18 * u, -0.55 * u], [s2 * 0.18 * u + 0.1 * u, -0.2 * u]], INK, 1.3, 0.3); ctx.restore();
      ctx.beginPath(); ctx.arc(0, -0.28 * u, 0.62 * u, 0.4, 1.9); ctx.strokeStyle = INK; ctx.lineWidth = 0.14 * u + 2; ctx.stroke(); ctx.strokeStyle = fur; ctx.lineWidth = 0.14 * u; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(-0.45 * u, -0.25 * u, 0.28 * u, 0.24 * u, 0, 0, TAU); fillInk(ctx, fur, 1.5);
      line(ctx, [[-0.55 * u, -0.28 * u], [-0.45 * u, -0.25 * u]], INK, 1.3); line(ctx, [[-0.42 * u, -0.27 * u], [-0.33 * u, -0.3 * u]], INK, 1.3);
      ctx.beginPath(); ART.poly(ctx, [[-0.65 * u, -0.42 * u], [-0.62 * u, -0.6 * u], [-0.5 * u, -0.46 * u]]); fillInk(ctx, fur, 1.3);
      ctx.fillStyle = INK; ctx.font = "bold " + (0.3 * u) + "px sans-serif"; ctx.fillText("z", 0.1 * u, -0.8 * u); ctx.font = "bold " + (0.22 * u) + "px sans-serif"; ctx.fillText("z", 0.3 * u, -1.0 * u);
    } else {
      tail([0.5 * u, -0.3 * u, 0.9 * u, -0.5 * u, 0.7 * u, -1.1 * u, 0.9 * u, -1.2 * u], 0.14 * u);
      ctx.beginPath(); ctx.moveTo(-0.55 * u, 0); ctx.bezierCurveTo(-0.55 * u, -0.9 * u, 0.5 * u, -0.9 * u, 0.55 * u, 0); ctx.lineTo(0.35 * u, 0); ctx.bezierCurveTo(0.3 * u, -0.45 * u, -0.3 * u, -0.45 * u, -0.35 * u, 0); ctx.closePath(); fillInk(ctx, fur, 1.7);
      head(-0.55 * u, -0.45 * u, 0.62 * u);
    }
  });

  def("pot", { vn: 4, cy: -0.7 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, R = ART.rnd(o.k + 4), bl = hs(o.h, 70, 56);
    ctx.fillStyle = "rgba(30,20,12,.3)"; ctx.beginPath(); ctx.ellipse(0, 0, 0.95 * u, 0.12 * u, 0, 0, TAU); ctx.fill();
    function pot(x, w, h, c) { ctx.beginPath(); ctx.moveTo(x - w / 2, -h); ctx.lineTo(x + w / 2, -h); ctx.lineTo(x + w * 0.38, 0); ctx.lineTo(x - w * 0.38, 0); ctx.closePath(); fillInk(ctx, grad(ctx, x - w / 2, 0, x + w / 2, 0, [[0, c], [0.5, hs(25, 50, 52)], [1, hs(20, 45, 36)]]), 1.5); ctx.beginPath(); ctx.rect(x - w * 0.56, -h - 0.1 * u, w * 1.12, 0.12 * u); fillInk(ctx, hs(22, 48, 50), 1.4); }
    function leaf(x, y, a, l, c) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(l * 0.35, -l * 0.28, l, 0); ctx.quadraticCurveTo(l * 0.35, l * 0.28, 0, 0); fillInk(ctx, c, 1.1); ctx.restore(); }
    function flower(x, y, s, c) { for (var i = 0; i < 6; i++) { ctx.save(); ctx.translate(x, y); ctx.rotate(i * 1.047); ctx.beginPath(); ctx.ellipse(s * 0.6, 0, s * 0.55, s * 0.3, 0, 0, TAU); fillInk(ctx, c, 0.9); ctx.restore(); } ctx.beginPath(); ctx.arc(x, y, s * 0.35, 0, TAU); fillInk(ctx, "#f0c64a", 0.9); }
    if (v === 0) { [-0.5, 0, 0.5].forEach(function (dx, i) { pot(dx * u, 0.5 * u, 0.4 * u, hs(20 + i * 5, 55, 50)); for (var l = 0; l < 5; l++) leaf(dx * u, -0.42 * u, -2.6 + l * 0.55, 0.45 * u, hs(115, 38, 34 + l * 2)); flower(dx * u + (i - 1) * 4, -0.85 * u - (i % 2) * 6, 0.2 * u, bl); flower(dx * u + 10, -0.7 * u, 0.15 * u, bl); }); }
    else if (v === 1) {
      ctx.beginPath(); ART.rrect(ctx, -0.5 * u, -0.5 * u, u, 0.5 * u, 4); fillInk(ctx, grad(ctx, -0.5 * u, 0, 0.5 * u, 0, [[0, "#9a7143"], [0.5, "#b88a58"], [1, "#6b4a2a"]]), 1.7); for (var b = -1; b <= 1; b++) line(ctx, [[b * 0.3 * u, -0.5 * u], [b * 0.3 * u, 0]], INK, 1);
      line(ctx, [[0, -0.5 * u], [0, -1.1 * u]], "#5a3d24", 4); line(ctx, [[0, -0.8 * u], [-0.3 * u, -1.05 * u]], "#5a3d24", 2.5);
      for (var l2 = 0; l2 < 7; l2++) { ctx.beginPath(); ctx.arc((R() - 0.5) * 0.8 * u, -1.15 * u - R() * 0.4 * u, 0.2 * u + R() * 0.1 * u, 0, TAU); fillInk(ctx, hs(105 + R() * 25, 40, 30 + R() * 12), 1.2); }
    } else if (v === 2) {
      pot(-0.3 * u, 0.5 * u, 0.45 * u, hs(30, 40, 56)); ctx.beginPath(); ART.rrect(ctx, -0.42 * u, -1.05 * u, 0.24 * u, 0.6 * u, 6); fillInk(ctx, hs(130, 40, 38), 1.4);
      ctx.beginPath(); ART.rrect(ctx, -0.2 * u, -0.9 * u, 0.12 * u, 0.3 * u, 4); fillInk(ctx, hs(130, 40, 40), 1.2); ctx.beginPath(); ART.rrect(ctx, -0.56 * u, -0.85 * u, 0.15 * u, 0.28 * u, 4); fillInk(ctx, hs(130, 40, 40), 1.2);
      ctx.beginPath(); ctx.rect(0.15 * u, -0.5 * u, 0.5 * u, 0.5 * u); fillInk(ctx, hs(o.h, 25, 55), 1.5); ctx.beginPath(); ctx.arc(0.4 * u, -0.5 * u, 0.1 * u, 0, TAU); ctx.fillStyle = "#5a3d24"; ctx.fill(); for (var l3 = 0; l3 < 4; l3++) leaf(0.4 * u, -0.5 * u, -2.5 + l3 * 0.6, 0.5 * u, hs(100, 45, 36));
    } else {
      pot(0, 0.7 * u, 0.55 * u, hs(15, 50, 48));
      [-0.25, 0.15, 0.4].forEach(function (dx, i) { var hy = -1.5 * u + i * 0.15 * u; line(ctx, [[dx * u * 0.3, -0.5 * u], [dx * u, hy]], hs(110, 40, 30), 3); leaf(dx * u * 0.6, -0.9 * u, -0.6 + i, 0.3 * u, hs(110, 40, 36)); ctx.save(); ctx.translate(dx * u, hy); for (var p = 0; p < 10; p++) { ctx.save(); ctx.rotate(p * 0.628); ctx.beginPath(); ctx.ellipse(0.28 * u, 0, 0.14 * u, 0.06 * u, 0, 0, TAU); fillInk(ctx, bl, 0.9); ctx.restore(); } ctx.beginPath(); ctx.arc(0, 0, 0.14 * u, 0, TAU); fillInk(ctx, "#5a3a1a", 1); ctx.restore(); });
    }
  });

  def("crate", { vn: 4, cy: -0.6 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, R = ART.rnd(o.k + 15);
    ctx.fillStyle = "rgba(30,20,12,.3)"; ctx.beginPath(); ctx.ellipse(0, 0, 1.0 * u, 0.12 * u, 0, 0, TAU); ctx.fill();
    function crate(x, y, w, h, tint) {
      ctx.beginPath(); ctx.rect(x - w / 2, y - h, w, h); fillInk(ctx, grad(ctx, x - w / 2, 0, x + w / 2, 0, [[0, hs(32, 40, 54 + tint)], [1, hs(28, 42, 42 + tint)]]), 1.6);
      ctx.save(); ctx.clip(); for (var p = 1; p < 3; p++) line(ctx, [[x - w / 2, y - h + p * h / 3], [x + w / 2, y - h + p * h / 3]], INK, 1, 0.7); for (var g = 0; g < 8; g++) line(ctx, [[x - w / 2 + R() * w, y - h + R() * h], [x - w / 2 + R() * w + 6, y - h + R() * h]], INK, 0.6, 0.3); ctx.restore();
      ctx.fillStyle = INK; [[x - w / 2 + 3, y - h + 3], [x + w / 2 - 3, y - h + 3], [x - w / 2 + 3, y - 3], [x + w / 2 - 3, y - 3]].forEach(function (q) { ctx.fillRect(q[0] - 0.8, q[1] - 0.8, 1.6, 1.6); });
    }
    crate(-0.35 * u, 0, 0.8 * u, 0.42 * u, 0); crate(0.5 * u, 0, 0.7 * u, 0.42 * u, 3); crate(0.0 * u, -0.42 * u, 0.8 * u, 0.4 * u, -2);
    function top(x, y, n) { for (var i = 0; i < n; i++) { var px = x + (i / (n - 1) - 0.5) * 0.62 * u, py = y - 0.02 * u - (i % 2) * 0.05 * u; if (v === 0) { ctx.beginPath(); ctx.arc(px, py - 0.08 * u, 0.12 * u, 0, TAU); fillInk(ctx, hs(o.h, 65, 50), 1.1); ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fillRect(px - 0.04 * u, py - 0.14 * u, 0.04 * u, 0.04 * u); } else if (v === 1) { ctx.beginPath(); ctx.arc(px, py - 0.1 * u, 0.14 * u, 0, TAU); fillInk(ctx, hs(o.h, 45, 58), 1.1); line(ctx, [[px - 0.1 * u, py - 0.1 * u], [px + 0.08 * u, py - 0.14 * u]], INK, 0.8, 0.5); } else if (v === 2) { ctx.beginPath(); ART.rrect(ctx, px - 0.05 * u, py - 0.38 * u, 0.1 * u, 0.38 * u, 3); fillInk(ctx, hs(o.h, 55, 38), 1.1); ctx.fillStyle = "#f2e6c0"; ctx.fillRect(px - 0.05 * u, py - 0.22 * u, 0.1 * u, 0.1 * u); } else { ctx.beginPath(); ctx.ellipse(px, py - 0.06 * u, 0.15 * u, 0.07 * u, 0.3, 0, TAU); fillInk(ctx, hs(o.h, 25, 68), 1.1); ctx.beginPath(); ctx.arc(px + 0.07 * u, py - 0.08 * u, 0.015 * u + 0.6, 0, TAU); ctx.fillStyle = INK; ctx.fill(); } } }
    top(0, -0.82 * u, 4); top(-0.35 * u, -0.42 * u, 3); top(0.5 * u, -0.42 * u, 3);
  });

  def("puddle", { vn: 3, cy: -0.05, rf: 1.0 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, R = ART.rnd(o.k + 2);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 1.2 * u, 0.28 * u, 0, 0, TAU);
    ctx.fillStyle = grad(ctx, 0, -0.3 * u, 0, 0.3 * u, [[0, hs(o.h, 30, 72)], [1, hs(o.h + 20, 35, 48)]]); ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = INK; ctx.stroke(); ctx.clip();
    for (var i = 0; i < 5; i++) line(ctx, [[(R() - 0.8) * u, (R() - 0.5) * 0.4 * u], [(R() + 0.2) * u, (R() - 0.5) * 0.4 * u]], "#fff", 1.2, 0.35);
    ctx.globalAlpha = 0.5; ctx.fillStyle = hs(o.h + 150, 60, 55); ctx.fillRect(-0.7 * u, -0.1 * u, 0.2 * u, 0.2 * u); ctx.globalAlpha = 1;
    if (v === 0) { for (var k = 1; k < 3; k++) { ctx.beginPath(); ctx.ellipse(0.2 * u, 0, k * 0.25 * u, k * 0.07 * u, 0, 0, TAU); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1; ctx.stroke(); } }
    else if (v === 1) { ctx.beginPath(); ctx.ellipse(0.3 * u, 0, 0.18 * u, 0.06 * u, 0.3, 0, TAU); fillInk(ctx, hs(30, 70, 46), 1); }
    else { var g = ctx.createLinearGradient(-u, 0, u, 0); ["#f55", "#fd5", "#5d8", "#58f", "#d5f"].forEach(function (c, ii) { g.addColorStop(ii / 4, c); }); ctx.globalAlpha = 0.28; ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(-0.1 * u, 0.02 * u, 0.7 * u, 0.14 * u, 0.1, 0, TAU); ctx.fill(); }
    ctx.restore();
  });

  def("awning", { vn: 4, movable: false, rf: 1.0, cy: -0.25 }, function (ctx, o) {
    var u = o.r, v = o.v || 0, W = 1.05 * u, hgt = 0.55 * u, n = 9, c1 = hs(o.h, 55, 46), c2 = v === 2 ? hs(o.h + 30, 40, 40) : "#e8dcc0";
    ctx.beginPath(); ctx.moveTo(-W * 0.92, -hgt); ctx.lineTo(W * 0.92, -hgt); ctx.lineTo(W, 0); ctx.lineTo(-W, 0); ctx.closePath(); ctx.save(); ctx.clip();
    var sw = 2 * W / n;
    for (var i = 0; i < n; i++) { ctx.fillStyle = v === 3 ? hs(o.h + i * 28, 55, 50) : (i % 2 ? c2 : c1); ctx.fillRect(-W + i * sw, -hgt, sw + 0.5, hgt); }
    ctx.fillStyle = grad(ctx, 0, -hgt, 0, 0, [[0, "rgba(255,255,255,.18)"], [1, "rgba(30,15,5,.28)"]]); ctx.fillRect(-W, -hgt, 2 * W, hgt); ART.hatch(ctx, [-W, -hgt, 2 * W, hgt], { gap: 5, alpha: 0.1 }); ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-W, 0); ctx.lineTo(-W * 0.92, -hgt); ctx.lineTo(W * 0.92, -hgt); ctx.lineTo(W, 0); ctx.stroke();
    for (var j2 = 0; j2 < n; j2++) { var xx = -W + (j2 + 0.5) * sw; ctx.beginPath(); ctx.moveTo(xx - sw / 2, 0); ctx.quadraticCurveTo(xx, v === 1 ? 0.1 * u : 0.14 * u, xx + sw / 2, 0); ctx.fillStyle = v === 3 ? hs(o.h + j2 * 28, 55, 50) : (j2 % 2 ? c2 : c1); ctx.fill(); ctx.stroke(); }
  });
})();
