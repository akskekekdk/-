/* 큰 장면 town: 동네 번화가 거리 (960x640). 배치는 src/tpl/scene_town.js
 * 구도: 뒤 상가 건물 열(y<300) / 뒷 인도(300~400) / 도로+횡단보도(400~522) / 앞 인도(532~640) */
(function () {
  var A = window.ART, INK = A.INK, hs = A.hs, TAU = 6.2832, TY = A.types;
  function F(c, col, lw) { c.fillStyle = col; c.fill(); if (lw !== 0) { c.lineWidth = lw || 1.5; c.strokeStyle = INK; c.lineJoin = "round"; c.lineCap = "round"; c.stroke(); } }
  function R(c, x, y, w, h, col, lw, rad) { c.beginPath(); if (rad && c.roundRect) c.roundRect(x, y, w, h, rad); else c.rect(x, y, w, h); F(c, col, lw); }
  function E(c, x, y, rx, ry, col, lw, rot) { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, TAU); F(c, col, lw); }
  function Pl(c, pts, col, lw) { c.beginPath(); pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); F(c, col, lw); }
  function L(c, pts, lw, col, a) { c.save(); if (a != null) c.globalAlpha = a; c.beginPath(); pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.lineWidth = lw || 1.2; c.strokeStyle = col || INK; c.lineCap = "round"; c.lineJoin = "round"; c.stroke(); c.restore(); }
  function shade(c, x, y, w, h, a) { c.fillStyle = "rgba(40,30,70," + (a == null ? 0.12 : a) + ")"; c.fillRect(x, y, w, h); }
  function glare(c, x, y, w, h) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = "rgba(255,255,255,0.3)"; c.beginPath(); c.moveTo(x + w * 0.15, y + h); c.lineTo(x + w * 0.35, y); c.lineTo(x + w * 0.5, y); c.lineTo(x + w * 0.3, y + h); c.fill(); c.beginPath(); c.moveTo(x + w * 0.55, y + h); c.lineTo(x + w * 0.65, y); c.lineTo(x + w * 0.72, y); c.lineTo(x + w * 0.62, y + h); c.fill(); c.restore(); }
  function txt(c, s, x, y, px, col, maxw) { c.save(); c.font = "bold " + px + "px Arial, Helvetica, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; var m = c.measureText(s).width; if (maxw && m > maxw) c.font = "bold " + (px * maxw / m) + "px Arial, Helvetica, sans-serif"; c.fillStyle = col; c.fillText(s, x, y); c.restore(); }
  var WORDS = ["CAFE", "BAKERY", "FLOWER", "OPEN", "PHARMACY", "MARKET", "BOOKS", "PIZZA"];
  var SKIN = [[28, 55, 78], [26, 50, 70], [24, 46, 62]];

  // ---------- 배경 ----------
  function window_(c, x, y, w, h, st, glass, frame, cur) {
    if (st === 1) { c.beginPath(); c.moveTo(x - 2, y + h + 2); c.lineTo(x - 2, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2 + 2, Math.PI, 0); c.lineTo(x + w + 2, y + h + 2); c.closePath(); F(c, frame, 1.3); c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath(); F(c, glass, 1); }
    else { R(c, x - 2, y - 2, w + 4, h + 4, frame, 1.3); R(c, x, y, w, h, glass, 1); }
    L(c, [[x + w / 2, y], [x + w / 2, y + h]], 1, INK, 0.8); if (st !== 1 || 1) L(c, [[x, y + h * 0.45], [x + w, y + h * 0.45]], 1, INK, 0.8);
    if (cur) { R(c, x + 1, y + 1, w * 0.4, h * 0.38, cur, 0.8); }
    glare(c, x, y, w, h); R(c, x - 4, y + h + 2, w + 8, 4, "#e8e0d0", 1.1);
  }
  function interior(c, kind, x, y, w, h, R_) {
    R(c, x, y, w, h, hs(40, 40, 86), 1.3);
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    shade(c, x, y, w, h * 0.22, 0.08); var i, j;
    if (kind === "cafe") { for (i = 0; i < 3; i++) { var lx = x + w * (0.2 + 0.3 * i); L(c, [[lx, y], [lx, y + 14]], 1, INK); c.beginPath(); c.arc(lx, y + 16, 6, 0, Math.PI); F(c, "#f2cf63", 1); } R(c, x, y + h * 0.62, w, h * 0.4, hs(25, 40, 45), 1.2); R(c, x + w * 0.1, y + h * 0.4, 26, h * 0.22, "#b9bcc4", 1); for (i = 0; i < 3; i++) E(c, x + w * (0.45 + 0.15 * i), y + h * 0.58, 4, 3, "#fff", 1); }
    else if (kind === "bakery") { for (j = 0; j < 3; j++) { var sy = y + h * (0.3 + 0.28 * j); R(c, x, sy, w, 3, hs(28, 40, 48), 1); for (i = 0; i < 6; i++) E(c, x + 10 + i * (w - 20) / 5, sy - 4, 7, 4, hs(30 + R_() * 10, 60, 62 + R_() * 10), 1); } }
    else if (kind === "flower") { for (i = 0; i < 7; i++) { var fx = x + 8 + i * (w - 16) / 6; R(c, fx - 5, y + h * 0.7, 10, h * 0.3, hs(200, 20, 80), 1); for (j = 0; j < 3; j++) E(c, fx + (j - 1) * 4, y + h * 0.62 - j * 2, 4, 4, hs(R_() * 360, 65, 66), 1); } L(c, [[x, y + h * 0.3], [x + w, y + h * 0.3]], 1.2, INK); for (i = 0; i < 4; i++) E(c, x + w * (0.15 + 0.23 * i), y + h * 0.4, 6, 8, hs(110, 40, 50), 1); }
    else if (kind === "pharmacy") { Pl(c, [[x + w * .5 - 4, y + 6], [x + w * .5 + 4, y + 6], [x + w * .5 + 4, y + 14], [x + w * .5 + 12, y + 14], [x + w * .5 + 12, y + 22], [x + w * .5 + 4, y + 22], [x + w * .5 + 4, y + 30], [x + w * .5 - 4, y + 30], [x + w * .5 - 4, y + 22], [x + w * .5 - 12, y + 22], [x + w * .5 - 12, y + 14], [x + w * .5 - 4, y + 14]], "#3fae6a", 1.1); for (j = 0; j < 2; j++) { R(c, x, y + h * (0.55 + 0.25 * j), w, 3, "#ccc", 1); for (i = 0; i < 7; i++) R(c, x + 6 + i * (w - 12) / 7, y + h * (0.55 + 0.25 * j) - 9, 7, 9, hs(R_() * 360, 55, 70), 0.9); } }
    else if (kind === "pizza") { c.beginPath(); c.moveTo(x + w * .15, y + h); c.lineTo(x + w * .15, y + h * .5); c.arc(x + w * .4, y + h * .5, w * .25, Math.PI, 0); c.lineTo(x + w * .65, y + h); F(c, hs(12, 50, 48), 1.2); E(c, x + w * .4, y + h * .72, w * .12, h * .1, "#222", 1); E(c, x + w * .8, y + h * .62, 11, 5, "#f0b94d", 1); for (i = 0; i < 3; i++) E(c, x + w * .8 + (i - 1) * 4, y + h * .62, 1.8, 1.4, "#c0392b", 0); }
    else if (kind === "books") { for (j = 0; j < 3; j++) { var by = y + h * (0.32 + 0.3 * j); R(c, x, by, w, 3, hs(25, 35, 40), 1); var bx = x + 3; while (bx < x + w - 6) { var bw = 3 + R_() * 4; R(c, bx, by - 11 - R_() * 3, bw, 12, hs(R_() * 360, 45, 60), 0.8); bx += bw + 0.5; } } }
    else { for (j = 0; j < 3; j++) { var my = y + h * (0.3 + 0.28 * j); R(c, x, my, w, 3, "#bbb", 1); for (i = 0; i < 8; i++) R(c, x + 5 + i * (w - 10) / 8, my - 8, 7, 8, hs(R_() * 360, 55, 66), 0.8); } }
    c.restore(); glare(c, x, y, w, h);
    L(c, [[x + w / 2, y], [x + w / 2, y + h]], 1.3, INK);
  }
  function building(c, b, R_) {
    var x = b.x, w = b.w, top = b.top, col = b.c, wall = hs(col[0], col[1], col[2]), dark = hs(col[0], col[1] + 6, col[2] - 14), light = hs(col[0], col[1], Math.min(92, col[2] + 8)), SY = 190, i, f;
    if (b.roof === 0) { Pl(c, [[x - 4, top], [x + 14, top - 26], [x + w - 14, top - 26], [x + w + 4, top]], hs(10, 28, 46), 1.8); L(c, [[x + 6, top - 9], [x + w - 6, top - 9]], 1, INK, 0.4); L(c, [[x + 10, top - 18], [x + w - 10, top - 18]], 1, INK, 0.4); var dc = x + w * 0.5; Pl(c, [[dc - 16, top - 2], [dc - 16, top - 26], [dc, top - 38], [dc + 16, top - 26], [dc + 16, top - 2]], wall, 1.5); R(c, dc - 8, top - 24, 16, 20, hs(200, 30, 80), 1.2); }
    else if (b.roof === 1) { if (b.ac) { R(c, x + w * 0.2, top - 20, 26, 14, "#c9ccd3", 1.4); R(c, x + w * 0.7, top - 34, 9, 30, dark, 1.4); } R(c, x - 3, top - 9, w + 6, 10, dark, 1.6); }
    else { Pl(c, [[x - 2, top], [x + w / 2, top - 30], [x + w + 2, top]], hs(8, 30, 42), 1.8); E(c, x + w / 2, top - 12, 6, 6, hs(200, 30, 82), 1.3); L(c, [[x + w / 2 - 6, top - 12], [x + w / 2 + 6, top - 12]], 1, INK, 0.8); }
    R(c, x, top, w, 300 - top, wall, 1.8);
    c.save(); c.beginPath(); c.rect(x, top, w, 300 - top); c.clip(); shade(c, x + w - 14, top, 14, 300 - top, 0.1); A.grain(c, x, top, w, 300 - top, b.seed, 90, 0.08);
    if (b.brick) { c.strokeStyle = "rgba(60,30,20,0.18)"; c.lineWidth = 0.8; for (var yy = top + 6; yy < SY; yy += 8) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); } }
    c.restore();
    R(c, x - 3, top - 1, w + 6, 7, light, 1.5); R(c, x, SY - 8, w, 10, dark, 1.5);
    var nc = Math.max(2, Math.round((w - 20) / 40));
    for (f = 0; f < b.fl; f++) for (i = 0; i < nc; i++) {
      var wx = x + 10 + (i + 0.5) * (w - 20) / nc - 11, wy = top + 14 + f * 52;
      var cur = R_() < 0.4 ? hs(R_() * 360, 45, 72) : null;
      if (b.sh) { R(c, wx - 11, wy - 1, 9, 32, hs(b.sh, 30, 50), 1.1); R(c, wx + 24, wy - 1, 9, 32, hs(b.sh, 30, 50), 1.1); }
      window_(c, wx, wy, 22, 30, b.win, hs(200, 35, 80), "#f2ead8", cur);
      if (b.fb && f === b.fl - 1) { R(c, wx - 4, wy + 33, 30, 7, hs(25, 40, 45), 1.1); for (var q = 0; q < 5; q++) E(c, wx - 1 + q * 6, wy + 31, 3, 3.2, hs(b.fbh + q * 25, 65, 62), 0.9); }
    }
    // 상가 1층
    var dw = 34, dx = b.dside ? x + w - dw - 14 : x + 14, wx0 = b.dside ? x + 12 : dx + dw + 6, wx1 = b.dside ? dx - 6 : x + w - 12;
    R(c, x, SY + 2, 7, 98, dark, 1.2); R(c, x + w - 7, SY + 2, 7, 98, dark, 1.2); R(c, x, 290, w, 10, dark, 1.4);
    R(c, dx, 232, dw, 68, hs(col[0] + 150, 28, 40), 1.6); R(c, dx + 5, 238, dw - 10, 40, hs(200, 35, 78), 1.2); glare(c, dx + 5, 238, dw - 10, 40); E(c, dx + dw - 8, 270, 1.8, 1.8, "#e9c46a", 1);
    interior(c, b.kind, wx0, 216, wx1 - wx0, 74, R_);
  }

  A.tpl.town = {
    bg: function (c, rc, bgp) {
      var R_ = A.rnd(bgp.seed || 1), i, g = A.grad(c, 0, 0, 0, 300, [[0, hs(205, 50, 82)], [1, hs(200, 45, 93)]]);
      c.fillStyle = g; c.fillRect(0, 0, 960, 310);
      // 원경
      (bgp.far || []).forEach(function (f) { R(c, f.x, f.top, f.w, 300 - f.top, hs(210, 16, f.l), 1.2); for (var k = 0; k < f.w - 12; k += 14) for (var m = f.top + 8; m < 200; m += 16) R(c, f.x + 6 + k, m, 6, 8, hs(205, 25, 86), 0); });
      if (bgp.tower != null) { var tx = bgp.tower; R(c, tx - 16, 70, 32, 230, hs(30, 20, 76), 1.4); Pl(c, [[tx - 20, 70], [tx, 12], [tx + 20, 70]], hs(8, 22, 58), 1.5); E(c, tx, 92, 11, 11, "#f7f3e6", 1.3); L(c, [[tx, 92], [tx, 86]], 1.2); L(c, [[tx, 92], [tx + 5, 95]], 1.2); }
      (bgp.b || []).forEach(function (b) { building(c, b, A.rnd(b.seed)); });
      // 뒷 인도
      c.fillStyle = hs(40, 14, 80); c.fillRect(0, 300, 960, 100);
      c.fillStyle = hs(40, 10, 72); c.fillRect(0, 300, 960, 5);
      c.strokeStyle = "rgba(70,50,30,0.22)"; c.lineWidth = 1; for (var yy = 330; yy < 392; yy += 30) { c.beginPath(); c.moveTo(0, yy); c.lineTo(960, yy); c.stroke(); }
      for (var xx = 0; xx < 960; xx += 40) { c.beginPath(); c.moveTo(xx, 305); c.lineTo(xx, 332); c.moveTo(xx + 20, 332); c.lineTo(xx + 20, 362); c.moveTo(xx, 362); c.lineTo(xx, 392); c.stroke(); }
      A.grain(c, 0, 300, 960, 100, 4, 200, 0.06);
      R(c, 0, 392, 960, 10, hs(40, 8, 88), 1.5);
      // 도로
      c.fillStyle = hs(220, 9, 63); c.fillRect(0, 402, 960, 120); A.grain(c, 0, 402, 960, 120, 9, 500, 0.07);
      for (i = 0; i < 960; i += 60) { c.fillStyle = "#f4f1e6"; c.fillRect(i + 10, 459, 34, 4); }
      c.fillStyle = "rgba(255,255,255,.85)"; for (i = 0; i < 9; i++) { c.beginPath(); c.rect(bgp.cw + i * 17, 410, 11, 104); c.fill(); }
      c.fillStyle = "rgba(255,255,255,.7)"; c.fillRect(bgp.cw - 12, 408, 3, 108); c.fillRect(bgp.cw + 9 * 17 + 2, 408, 3, 108);
      R(c, 0, 522, 960, 10, hs(40, 8, 86), 1.5);
      c.fillStyle = hs(36, 14, 78); c.fillRect(0, 532, 960, 108); A.grain(c, 0, 532, 960, 108, 6, 220, 0.06);
      c.strokeStyle = "rgba(70,50,30,0.2)"; c.lineWidth = 1; for (var y2 = 570; y2 < 640; y2 += 36) { c.beginPath(); c.moveTo(0, y2); c.lineTo(960, y2); c.stroke(); }
      for (var x3 = 0; x3 < 960; x3 += 48) { c.beginPath(); c.moveTo(x3, 532); c.lineTo(x3, 570); c.moveTo(x3 + 24, 570); c.lineTo(x3 + 24, 606); c.moveTo(x3, 606); c.lineTo(x3, 640); c.stroke(); }
      // 전선
      var P = bgp.poles || [];
      function wire(x0, y0, x1, y1, sag) { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); c.lineWidth = 1.3; c.strokeStyle = INK; c.stroke(); }
      [[-34, 142], [34, 142], [-24, 182], [24, 182]].forEach(function (wv) {
        if (!P.length) return;
        wire(-10, wv[1] + 6, P[0] + wv[0], wv[1], 6);
        for (var k = 0; k < P.length - 1; k++) wire(P[k] + wv[0], wv[1], P[k + 1] + wv[0], wv[1], bgp.sag);
        wire(P[P.length - 1] + wv[0], wv[1], 970, wv[1] + 6, 6);
      });
    }
  };

  // ---------- 물체 ----------
  TY.town_awning = function (c, o) {
    var u = o.r, hw = 1.7 * u, hh = 0.62 * u, v = o.v | 0, n = [9, 6, 12, 7][v & 3], i;
    shade(c, -hw * 0.98, 0, hw * 1.96, 0.3 * u, 0.16);
    var cA = hs(o.h, 55, 58), cB = v === 3 ? hs(o.h + 40, 50, 66) : hs(o.h, 10, 95), sw = hw * 2 / n;
    for (i = 0; i < n; i++) { var xb = -hw + i * sw, xt = xb * 0.9; Pl(c, [[xt, -hh], [xt + sw * 0.9, -hh], [xb + sw, 0], [xb, 0]], v === 1 ? (i % 2 ? hs(o.h, 55, 62) : cA) : (i % 2 ? cB : cA), 0.9); }
    if (v !== 2) for (i = 0; i < n; i++) { var xm = -hw + (i + 0.5) * sw; c.beginPath(); c.ellipse(xm, 0, sw / 2, 0.16 * u, 0, 0, Math.PI); F(c, v === 1 ? (i % 2 ? hs(o.h, 55, 62) : cA) : (i % 2 ? cB : cA), 1.2); }
    else R(c, -hw, -0.02 * u, hw * 2, 0.16 * u, hs(o.h, 55, 50), 1.2);
    if (v === 3) for (i = 0; i < 10; i++) E(c, -hw * 0.9 + i * hw * 0.2, -hh * 0.5 - (i % 2) * 0.12 * u, 2.3, 2.3, "#fff", 0);
    Pl(c, [[-hw * 0.9, -hh], [hw * 0.9, -hh], [hw, 0], [-hw, 0]], "rgba(0,0,0,0)", 1.6);
    L(c, [[-hw * 0.9, -hh], [hw * 0.9, -hh]], 2.4, INK);
  };
  TY.town_sign = function (c, o) {
    var u = o.r, v = (o.v | 0) % 8, hw = 1.3 * u, hh = 0.62 * u, st = v % 3, col = hs(o.h, 45, 36);
    R(c, -hw, -hh, hw * 2, hh, col, 1.8, st === 1 ? hh / 2 : 3); R(c, -hw + 3, -hh + 3, hw * 2 - 6, hh - 6, "rgba(0,0,0,0)", 1, st === 1 ? hh / 2 : 2);
    c.strokeStyle = "#e9c46a"; c.lineWidth = 1.4; c.stroke();
    txt(c, WORDS[v], 0, -hh / 2 + 1, 0.42 * u, st === 2 ? "#ffe08a" : "#fff7e0", hw * 1.7);
  };
  function icon(c, v, s) {
    if (v === 0) { R(c, -0.3 * s, -0.2 * s, 0.6 * s, 0.5 * s, "#fff", 1.2, 3); c.beginPath(); c.arc(0.32 * s, 0.05 * s, 0.17 * s, -1.5, 1.5); c.lineWidth = 1.3; c.strokeStyle = INK; c.stroke(); L(c, [[-0.1 * s, -0.35 * s], [-0.1 * s, -0.5 * s]], 1.2); L(c, [[0.1 * s, -0.35 * s], [0.1 * s, -0.5 * s]], 1.2); }
    else if (v === 1) { E(c, 0, 0, 0.5 * s, 0.28 * s, hs(32, 60, 62), 1.3); L(c, [[-0.2 * s, -0.15 * s], [-0.1 * s, 0.1 * s]], 1, INK, 0.7); L(c, [[0.05 * s, -0.2 * s], [0.15 * s, 0.1 * s]], 1, INK, 0.7); }
    else if (v === 2) { L(c, [[0, 0.5 * s], [0, 0]], 1.5, "#3a7a3a"); for (var i = 0; i < 5; i++) E(c, Math.cos(i * 1.256) * 0.25 * s, -0.15 * s + Math.sin(i * 1.256) * 0.25 * s, 0.17 * s, 0.17 * s, "#f08ab0", 1); E(c, 0, -0.15 * s, 0.1 * s, 0.1 * s, "#f6d860", 0.8); }
    else if (v === 3) { var a = 0.14 * s, b = 0.46 * s; Pl(c, [[-a, -b], [a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]], "#3fae6a", 1.3); }
    else { E(c, -0.2 * s, -0.1 * s, 0.2 * s, 0.2 * s, "#e9c46a", 1.2); L(c, [[-0.05 * s, 0.05 * s], [0.45 * s, 0.4 * s]], 2.4, INK); L(c, [[0.3 * s, 0.3 * s], [0.3 * s, 0.45 * s]], 1.6); }
  }
  TY.town_hang = function (c, o) {
    var u = o.r, v = (o.v | 0) % 5;
    L(c, [[0.9 * u, -1.9 * u], [-0.6 * u, -1.9 * u]], 2, INK); L(c, [[0.8 * u, -1.9 * u], [0.55 * u, -1.5 * u]], 1.4, INK);
    L(c, [[-0.4 * u, -1.9 * u], [-0.4 * u, -1.0 * u]], 1, INK); L(c, [[0.3 * u, -1.9 * u], [0.3 * u, -1.0 * u]], 1, INK);
    R(c, -0.5 * u, -1.1 * u, 1.0 * u, 1.1 * u, hs(o.h, 45, 78), 1.5, 4);
    c.save(); c.translate(0, -0.55 * u); icon(c, v, u * 0.9); c.restore();
  };
  TY.town_lamp = function (c, o) {
    var u = o.r, v = o.v | 0, pc = hs(o.h, 25, 30);
    R(c, -0.28 * u, -0.45 * u, 0.56 * u, 0.45 * u, pc, 1.4, 2); R(c, -0.1 * u, -4.2 * u, 0.2 * u, 3.8 * u, pc, 1.4);
    if (v === 1 || v === 2) { L(c, [[0, -3.9 * u], [0, -4.3 * u]], 2, INK); E(c, 0, -4.7 * u, 0.42 * u, 0.42 * u, "#fff6d6", 1.4); if (v === 2) { L(c, [[0, -3.9 * u], [-0.9 * u, -3.9 * u], [-0.9 * u, -4.1 * u]], 2, INK); E(c, -0.9 * u, -4.4 * u, 0.32 * u, 0.32 * u, "#fff6d6", 1.4); } }
    else { Pl(c, [[-0.34 * u, -4.2 * u], [0.34 * u, -4.2 * u], [0.26 * u, -4.9 * u], [-0.26 * u, -4.9 * u]], "#f6e7a8", 1.4); Pl(c, [[-0.4 * u, -4.9 * u], [0.4 * u, -4.9 * u], [0, -5.3 * u]], pc, 1.4); }
    if (v === 3) { L(c, [[0, -3.6 * u], [0.7 * u, -3.6 * u]], 2, INK); E(c, 0.7 * u, -3.2 * u, 0.4 * u, 0.28 * u, hs(25, 40, 40), 1.2); for (var i = 0; i < 4; i++) E(c, 0.5 * u + i * 0.13 * u, -3.4 * u, 0.1 * u, 0.1 * u, hs(330 + i * 10, 65, 66), 0.8); }
  };
  TY.town_pole = function (c, o) {
    var u = o.r, wood = hs(28, 38, 40);
    Pl(c, [[-0.16 * u, 0], [-0.11 * u, -7 * u], [0.11 * u, -7 * u], [0.16 * u, 0]], wood, 1.6);
    R(c, -1.0 * u, -6.5 * u, 2 * u, 0.16 * u, wood, 1.5); R(c, -0.7 * u, -5.5 * u, 1.4 * u, 0.14 * u, wood, 1.5);
    L(c, [[-0.15 * u, -6.1 * u], [-0.7 * u, -6.5 * u]], 1.4); L(c, [[0.15 * u, -6.1 * u], [0.7 * u, -6.5 * u]], 1.4);
    [[-0.85, -6.5], [0.85, -6.5], [-0.6, -5.5], [0.6, -5.5]].forEach(function (p) { R(c, p[0] * u - 0.04 * u, (p[1] - 0.13) * u, 0.09 * u, 0.13 * u, "#7fa0a8", 1); });
    R(c, 0.14 * u, -5.0 * u, 0.5 * u, 0.9 * u, "#8f969c", 1.5, 3); R(c, -0.3 * u, -2.6 * u, 0.3 * u, 0.5 * u, "#e8e2d0", 1.2);
    for (var i = 0; i < 4; i++) L(c, [[-0.13 * u, -(1.2 + i * 0.5) * u], [-0.3 * u, -(1.2 + i * 0.5) * u]], 1.4);
  };
  TY.town_tree = function (c, o) {
    var u = o.r, v = o.v | 0, Rn = A.rnd((o.k | 0) * 7 + 3), i;
    E(c, 0, -0.05 * u, 0.7 * u, 0.2 * u, hs(30, 15, 45), 1.4);
    Pl(c, [[-0.2 * u, 0], [-0.12 * u, -2.0 * u], [0.12 * u, -2.0 * u], [0.22 * u, 0]], hs(28, 30, 38), 1.6);
    L(c, [[0, -1.7 * u], [-0.6 * u, -2.5 * u]], 2.4, hs(28, 30, 32)); L(c, [[0, -1.6 * u], [0.6 * u, -2.4 * u]], 2.4, hs(28, 30, 32));
    var bl = [], n = v === 3 ? 6 : 9;
    for (i = 0; i < n; i++) { var a = Rn() * TAU, d = Rn(); bl.push(v === 1 ? [Math.sin(i * 1.3) * 0.5 * u, (-2.4 - i * 0.28) * u, (0.85 - i * 0.04) * u] : [Math.cos(a) * d * 1.3 * u, (-3.0 + Math.sin(a) * d * 0.9) * u, (0.7 + Rn() * 0.4) * u]); }
    var col = v === 3 ? hs(34 + (o.h % 30), 60, 58) : hs(o.h, 36, 54), lt = v === 3 ? hs(40, 62, 68) : hs(o.h, 36, 63);
    bl.forEach(function (b) { E(c, b[0], b[1], b[2] + 1.4, b[2] + 1.4, INK, 0); });
    bl.forEach(function (b) { E(c, b[0], b[1], b[2], b[2], col, 0); });
    bl.forEach(function (b) { E(c, b[0] - b[2] * 0.25, b[1] - b[2] * 0.25, b[2] * 0.55, b[2] * 0.5, lt, 0); });
    for (i = 0; i < 12; i++) { var b = bl[i % bl.length], px = b[0] + (Rn() - 0.5) * b[2], py = b[1] + (Rn() - 0.3) * b[2]; L(c, [[px - 3, py], [px, py - 2], [px + 3, py]], 1, INK, 0.45); }
    if (v === 2) for (i = 0; i < 9; i++) { var bb = bl[i % bl.length]; E(c, bb[0] + (Rn() - 0.5) * bb[2] * 1.2, bb[1] + (Rn() - 0.5) * bb[2] * 1.2, 0.1 * u, 0.1 * u, "#e05a6a", 0.9); }
  };
  TY.town_bus = function (c, o) {
    var u = o.r, v = o.v | 0, Rn = A.rnd((o.k | 0) + 5), col = hs(o.h, 48, 60), lo = hs(o.h, 25, 90), i;
    c.beginPath(); c.roundRect(-3.5 * u, -3.1 * u, 7 * u, 2.75 * u, 0.35 * u); c.fillStyle = col; c.fill();
    c.save(); c.clip(); c.fillStyle = lo;
    if (v === 0) c.fillRect(-4 * u, -1.25 * u, 8 * u, 1.2 * u);
    else if (v === 1) { c.beginPath(); c.moveTo(-4 * u, -0.7 * u); c.lineTo(4 * u, -1.5 * u); c.lineTo(4 * u, -0.3 * u); c.lineTo(-4 * u, -0.3 * u); c.fill(); }
    else if (v === 2) { c.fillStyle = hs(o.h + 180, 40, 40); c.fillRect(-4 * u, -1.0 * u, 8 * u, 0.3 * u); c.fillStyle = lo; c.fillRect(-4 * u, -0.7 * u, 8 * u, 0.5 * u); }
    else { c.fillRect(-4 * u, -3.2 * u, 8 * u, 0.4 * u); c.fillStyle = hs(o.h, 50, 45); c.fillRect(-4 * u, -1.3 * u, 8 * u, 0.2 * u); }
    c.restore(); c.beginPath(); c.roundRect(-3.5 * u, -3.1 * u, 7 * u, 2.75 * u, 0.35 * u); c.lineWidth = 1.9; c.strokeStyle = INK; c.stroke();
    R(c, -1.6 * u, -3.45 * u, 2.4 * u, 0.36 * u, v === 3 ? "#9fa6b0" : lo, 1.5, 3);
    for (i = 0; i < 5; i++) {
      var wx = -3.2 * u + i * 0.88 * u; R(c, wx, -2.75 * u, 0.76 * u, 1.05 * u, hs(200, 32, 80), 1.4, 3);
      if (Rn() < 0.65) { c.save(); c.beginPath(); c.rect(wx, -2.75 * u, 0.76 * u, 1.05 * u); c.clip(); E(c, wx + 0.38 * u, -2.2 * u, 0.2 * u, 0.22 * u, hs(SKIN[i % 3][0], SKIN[i % 3][1], SKIN[i % 3][2]), 1); E(c, wx + 0.38 * u, -1.6 * u, 0.36 * u, 0.3 * u, hs(Rn() * 360, 40, 60), 1); c.restore(); }
      glare(c, wx, -2.75 * u, 0.76 * u, 1.05 * u);
    }
    R(c, 1.35 * u, -2.85 * u, 0.5 * u, 2.3 * u, hs(200, 32, 78), 1.4); R(c, 1.85 * u, -2.85 * u, 0.5 * u, 2.3 * u, hs(200, 32, 78), 1.4);
    Pl(c, [[2.5 * u, -2.55 * u], [3.4 * u, -2.55 * u], [3.4 * u, -1.5 * u], [2.5 * u, -1.5 * u]], hs(200, 32, 80), 1.4); glare(c, 2.5 * u, -2.55 * u, 0.9 * u, 1.05 * u);
    R(c, 2.5 * u, -3.0 * u, 0.9 * u, 0.3 * u, "#222", 1.2); for (i = 0; i < 5; i++) E(c, 2.62 * u + i * 0.18 * u, -2.85 * u, 0.04 * u, 0.04 * u, "#f6a21e", 0);
    E(c, 3.38 * u, -0.95 * u, 0.12 * u, 0.2 * u, "#fff3b0", 1.2); R(c, -3.58 * u, -0.6 * u, 7.16 * u, 0.2 * u, "#777", 1.4, 3);
    [-2.2, 2.0].forEach(function (wx) { c.beginPath(); c.arc(wx * u, -0.6 * u, 0.78 * u, Math.PI, 0); c.lineTo(wx * u + 0.78 * u, -0.5 * u); c.lineTo(wx * u - 0.78 * u, -0.5 * u); c.fillStyle = "#3b3b44"; c.fill(); E(c, wx * u, -0.6 * u, 0.6 * u, 0.6 * u, "#2b2b30", 1.6); E(c, wx * u, -0.6 * u, 0.28 * u, 0.28 * u, "#aab", 1.2); });
  };
  TY.town_busstop = function (c, o) {
    var u = o.r, v = o.v | 0, rc = hs(o.h, 40, 55);
    R(c, -2.1 * u, -3.3 * u, 4.2 * u, 0.3 * u, rc, 1.6, 3); R(c, -2.0 * u, -3.0 * u, 0.12 * u, 3.0 * u, "#6b7078", 1.3); R(c, 1.88 * u, -3.0 * u, 0.12 * u, 3.0 * u, "#6b7078", 1.3);
    R(c, -1.9 * u, -3.0 * u, 3.8 * u, 2.5 * u, hs(190, 30, 86, 0.65), 1.2); glare(c, -1.9 * u, -3.0 * u, 3.8 * u, 2.5 * u);
    R(c, -1.5 * u, -2.7 * u, 1.1 * u, 1.7 * u, hs(o.h + 60 + v * 40, 50, 70), 1.3); E(c, -0.95 * u, -2.0 * u, 0.3 * u, 0.3 * u, hs(o.h + 180, 40, 85), 1);
    R(c, 0.3 * u, -1.0 * u, 1.5 * u, 0.12 * u, v & 1 ? hs(25, 40, 45) : "#8b9099", 1.4); L(c, [[0.4 * u, -0.88 * u], [0.4 * u, 0]], 1.5); L(c, [[1.7 * u, -0.88 * u], [1.7 * u, 0]], 1.5);
    R(c, 2.5 * u, -3.4 * u, 0.1 * u, 3.4 * u, "#555", 1.3); E(c, 2.55 * u, -3.5 * u, 0.42 * u, 0.42 * u, "#2a6fb0", 1.6); R(c, 2.38 * u, -3.62 * u, 0.34 * u, 0.2 * u, "#fff", 0.8, 2); E(c, 2.43 * u, -3.3 * u, 0.04 * u, 0.04 * u, "#fff", 0); E(c, 2.67 * u, -3.3 * u, 0.04 * u, 0.04 * u, "#fff", 0);
  };
  TY.town_bike = function (c, o) {
    var u = o.r, v = o.v | 0, fc = hs(o.h, 55, 50), wr = 0.9 * u;
    [-1.15, 1.15].forEach(function (x) { E(c, x * u, -wr, wr, wr, "rgba(0,0,0,0)", 2.2); E(c, x * u, -wr, wr * 0.88, wr * 0.88, "rgba(0,0,0,0)", 0.5); for (var i = 0; i < 8; i++) L(c, [[x * u, -wr], [x * u + Math.cos(i * 0.785) * wr * 0.88, -wr + Math.sin(i * 0.785) * wr * 0.88]], 0.5, INK, 0.5); E(c, x * u, -wr, 0.08 * u, 0.08 * u, INK, 0); });
    var lw = 3.4; L(c, [[-1.15 * u, -wr], [-0.2 * u, -1.55 * u], [0.75 * u, -1.55 * u], [1.15 * u, -wr]], lw + 2, INK); L(c, [[-1.15 * u, -wr], [-0.2 * u, -1.55 * u], [0.75 * u, -1.55 * u], [1.15 * u, -wr]], lw, fc);
    L(c, [[-0.2 * u, -1.55 * u], [0.1 * u, -wr], [-1.15 * u, -wr]], lw + 2, INK); L(c, [[-0.2 * u, -1.55 * u], [0.1 * u, -wr], [-1.15 * u, -wr]], lw, fc);
    if (v !== 1) { L(c, [[-0.2 * u, -1.55 * u], [0.75 * u, -1.55 * u]], lw + 2, INK); L(c, [[-0.2 * u, -1.55 * u], [0.75 * u, -1.55 * u]], lw, fc); }
    L(c, [[0.75 * u, -1.55 * u], [0.95 * u, -2.0 * u], [0.6 * u, -2.05 * u]], 2.4, INK); R(c, -0.5 * u, -1.8 * u, 0.5 * u, 0.12 * u, "#222", 1.2, 2); L(c, [[-0.2 * u, -1.6 * u], [-0.25 * u, -1.8 * u]], 2, INK);
    if (v === 0) { R(c, 0.8 * u, -2.0 * u, 0.7 * u, 0.5 * u, hs(30, 50, 62), 1.3, 3); L(c, [[0.8 * u, -2.0 * u], [1.5 * u, -2.0 * u]], 1.4); }
    else if (v === 1) R(c, -1.5 * u, -1.5 * u, 0.7 * u, 0.5 * u, hs(o.h + 120, 45, 58), 1.3, 3);
    else if (v === 2) { R(c, -1.3 * u, -2.1 * u, 0.6 * u, 0.5 * u, hs(o.h + 90, 50, 62), 1.3, 4); E(c, -1.0 * u, -2.3 * u, 0.18 * u, 0.18 * u, hs(26, 50, 74), 1); }
    else { R(c, -1.4 * u, -1.7 * u, 1.1 * u, 0.14 * u, "#888", 1.2); }
  };
  TY.town_mailbox = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 60, 48);
    if (v === 0) { R(c, -0.5 * u, -2.3 * u, u, 2.3 * u, col, 1.6, 0.3 * u); c.beginPath(); c.ellipse(0, -2.3 * u, 0.5 * u, 0.2 * u, 0, 0, TAU); F(c, hs(o.h, 60, 40), 1.4); R(c, -0.3 * u, -1.8 * u, 0.6 * u, 0.1 * u, "#222", 1); R(c, -0.5 * u, -0.5 * u, u, 0.12 * u, "#f3e6b4", 0.8); }
    else if (v === 1) { R(c, -0.1 * u, -2.0 * u, 0.2 * u, 2.0 * u, "#8a6a4a", 1.4); R(c, -0.6 * u, -2.6 * u, 1.2 * u, 0.7 * u, col, 1.6, 0.3 * u); R(c, 0.5 * u, -3.0 * u, 0.1 * u, 0.5 * u, "#d44", 1.1); }
    else if (v === 2) { R(c, -0.6 * u, -2.0 * u, 1.2 * u, 1.5 * u, col, 1.6, 4); R(c, -0.4 * u, -1.7 * u, 0.8 * u, 0.1 * u, "#222", 1); R(c, -0.1 * u, -0.5 * u, 0.2 * u, 0.5 * u, "#555", 1.2); R(c, -0.4 * u, -1.3 * u, 0.8 * u, 0.5 * u, "#f3e6b4", 0.8); }
    else { Pl(c, [[-0.5 * u, -1.0 * u], [0.5 * u, -1.0 * u], [0.5 * u, -2.0 * u], [-0.5 * u, -2.0 * u]], col, 1.6); c.beginPath(); c.arc(0, -2.0 * u, 0.5 * u, Math.PI, 0); F(c, hs(o.h, 60, 40), 1.5); R(c, -0.1 * u, -1.0 * u, 0.2 * u, 1.0 * u, "#555", 1.3); }
  };
  TY.town_traffic = function (c, o) {
    var u = o.r, v = o.v | 0, i;
    R(c, -0.1 * u, -4.2 * u, 0.2 * u, 4.2 * u, "#4f5560", 1.4); R(c, -0.3 * u, -0.3 * u, 0.6 * u, 0.3 * u, "#4f5560", 1.3);
    R(c, -0.4 * u, -5.4 * u, 0.8 * u, 1.9 * u, "#3a3f48", 1.6, 5);
    ["#d83b3b", "#f1c232", "#3cb371"].forEach(function (cc, k) { E(c, 0, -5.0 * u + k * 0.55 * u, 0.2 * u, 0.2 * u, (v % 3) === k ? cc : "#555b64", 1.2); });
    R(c, -0.55 * u, -3.6 * u, 1.1 * u, 0.9 * u, "#3a3f48", 1.5, 4); E(c, 0, -3.15 * u, 0.28 * u, 0.28 * u, v === 2 ? "#3cb371" : "#d83b3b", 1);
    if (v === 3) for (i = 0; i < 3; i++) E(c, -0.2 * u + i * 0.2 * u, -3.15 * u, 0.04 * u, 0.04 * u, "#fff", 0);
  };
  TY.town_pot = function (c, o) {
    var u = o.r, v = o.v | 0, i, fl = hs(o.h, 70, 64);
    if (v === 0) { Pl(c, [[-0.8 * u, -1.3 * u], [0.8 * u, -1.3 * u], [0.55 * u, 0], [-0.55 * u, 0]], hs(18, 55, 56), 1.5); R(c, -0.9 * u, -1.5 * u, 1.8 * u, 0.3 * u, hs(18, 55, 62), 1.4, 2); for (i = 0; i < 4; i++) E(c, (i - 1.5) * 0.5 * u, -2.0 * u - (i % 2) * 0.3 * u, 0.5 * u, 0.5 * u, hs(115, 40, 46), 1.3); for (i = 0; i < 5; i++) E(c, (i - 2) * 0.4 * u, -2.2 * u - (i % 2) * 0.35 * u, 0.2 * u, 0.2 * u, fl, 1); }
    else if (v === 1) { Pl(c, [[-0.55 * u, -1.7 * u], [0.55 * u, -1.7 * u], [0.4 * u, 0], [-0.4 * u, 0]], hs(210, 18, 70), 1.5); E(c, 0, -2.6 * u, 0.9 * u, 0.9 * u, hs(130, 38, 42), 1.5); E(c, -0.25 * u, -2.9 * u, 0.4 * u, 0.4 * u, hs(130, 38, 52), 0); }
    else if (v === 2) { R(c, -1.4 * u, -0.9 * u, 2.8 * u, 0.9 * u, hs(28, 40, 42), 1.5, 3); for (i = 0; i < 7; i++) { E(c, -1.2 * u + i * 0.4 * u, -1.15 * u, 0.28 * u, 0.28 * u, hs(115, 40, 46), 1); E(c, -1.2 * u + i * 0.4 * u, -1.35 * u - (i % 2) * 0.1 * u, 0.17 * u, 0.17 * u, hs(o.h + i * 20, 70, 66), 1); } }
    else { R(c, -0.7 * u, -1.1 * u, 1.4 * u, 1.1 * u, hs(30, 40, 42), 1.5, 3); L(c, [[-0.7 * u, -0.7 * u], [0.7 * u, -0.7 * u]], 1.2); for (i = 0; i < 5; i++) { L(c, [[(i - 2) * 0.28 * u, -1.1 * u], [(i - 2) * 0.32 * u, -1.9 * u]], 1.4, "#3a7a3a"); E(c, (i - 2) * 0.32 * u, -2.05 * u, 0.2 * u, 0.26 * u, hs(o.h + i * 15, 75, 62), 1.1); } }
  };
  TY.town_cafetable = function (c, o) {
    var u = o.r, v = o.v | 0;
    R(c, -0.08 * u, -1.5 * u, 0.16 * u, 1.5 * u, "#555", 1.3); E(c, 0, -0.04 * u, 0.55 * u, 0.15 * u, "#555", 1.3);
    E(c, 0, -1.55 * u, 1.0 * u, 0.28 * u, hs(o.h, 40, 78), 1.6);
    if (v === 0) { E(c, -0.4 * u, -1.65 * u, 0.2 * u, 0.1 * u, "#fff", 1.1); E(c, 0.4 * u, -1.65 * u, 0.2 * u, 0.1 * u, "#fff", 1.1); }
    else if (v === 1) { E(c, 0, -1.65 * u, 0.4 * u, 0.12 * u, "#fff", 1.1); E(c, 0, -1.7 * u, 0.22 * u, 0.07 * u, hs(30, 60, 60), 0.9); E(c, 0.6 * u, -1.6 * u, 0.15 * u, 0.08 * u, "#fff", 1); }
    else if (v === 2) { Pl(c, [[-0.3 * u, -1.6 * u], [0.3 * u, -1.6 * u], [0.4 * u, -1.8 * u], [-0.2 * u, -1.8 * u]], "#9aa", 1.2); Pl(c, [[-0.2 * u, -1.8 * u], [0.4 * u, -1.8 * u], [0.35 * u, -2.2 * u], [-0.25 * u, -2.2 * u]], "#e8eef2", 1.2); }
    else { R(c, -0.1 * u, -2.1 * u, 0.2 * u, 0.5 * u, hs(200, 40, 80), 1.1, 3); L(c, [[0, -2.1 * u], [0, -2.4 * u]], 1.2, "#3a7a3a"); E(c, 0, -2.45 * u, 0.15 * u, 0.15 * u, hs(o.h + 100, 70, 62), 1); E(c, 0.5 * u, -1.65 * u, 0.18 * u, 0.09 * u, "#fff", 1); }
  };
  TY.town_parasol = function (c, o) {
    var u = o.r, v = o.v | 0, n = 8, i, ca = hs(o.h, 55, 62), cb = hs(o.h, 12, 94);
    R(c, -0.06 * u, -3.5 * u, 0.12 * u, 3.5 * u, "#777", 1.2); R(c, -0.6 * u, -0.12 * u, 1.2 * u, 0.12 * u, "#666", 1.2, 2);
    for (i = 0; i < n; i++) { var a0 = Math.PI + i * Math.PI / n, a1 = a0 + Math.PI / n; c.beginPath(); c.moveTo(0, -4.5 * u); c.lineTo(2.3 * u * Math.cos(a0), -3.5 * u + 0.9 * u * Math.sin(a0)); c.lineTo(2.3 * u * Math.cos(a1), -3.5 * u + 0.9 * u * Math.sin(a1)); c.closePath(); F(c, v === 1 ? ca : (i % 2 ? cb : ca), 1.3); }
    L(c, [[-2.3 * u, -3.5 * u], [2.3 * u, -3.5 * u]], 1.8); if (v === 2) for (i = 0; i < 12; i++) L(c, [[-2.2 * u + i * 0.4 * u, -3.5 * u], [-2.2 * u + i * 0.4 * u, -3.3 * u]], 1.3, ca);
    if (v === 3) for (i = 0; i < 6; i++) E(c, -1.5 * u + i * 0.6 * u, -3.8 * u, 0.1 * u, 0.1 * u, "#fff", 0);
  };
  TY.town_moto = function (c, o) {
    var u = o.r, v = o.v | 0, bc = hs(o.h, 55, 52);
    [-1.3, 1.3].forEach(function (x) { E(c, x * u, -0.5 * u, 0.5 * u, 0.5 * u, "#2b2b30", 1.6); E(c, x * u, -0.5 * u, 0.2 * u, 0.2 * u, "#aab", 1); });
    Pl(c, [[-1.4 * u, -0.9 * u], [-0.6 * u, -1.7 * u], [0.1 * u, -1.7 * u], [0.3 * u, -0.8 * u], [1.0 * u, -0.8 * u], [1.0 * u, -1.8 * u], [1.35 * u, -1.8 * u], [1.45 * u, -0.7 * u], [-0.3 * u, -0.6 * u], [-1.2 * u, -0.6 * u]], bc, 1.6);
    L(c, [[1.1 * u, -1.8 * u], [0.9 * u, -2.5 * u], [0.6 * u, -2.5 * u]], 2.6, INK); R(c, -0.6 * u, -1.95 * u, 1.0 * u, 0.28 * u, "#222", 1.3, 4); E(c, 1.35 * u, -1.9 * u, 0.15 * u, 0.15 * u, "#fff3b0", 1.2); Pl(c, [[0.95 * u, -2.5 * u], [1.15 * u, -3.1 * u], [1.25 * u, -2.5 * u]], hs(200, 30, 85, 0.7), 1.2);
    if (v === 0 || v === 3) { R(c, -2.0 * u, -2.9 * u, 1.5 * u, 1.2 * u, hs(o.h + 150, 60, 56), 1.7, 3); R(c, -2.0 * u, -2.4 * u, 1.5 * u, 0.15 * u, "#fff", 1); E(c, -1.25 * u, -2.2 * u, 0.2 * u, 0.2 * u, "#fff", 1); }
    if (v === 3) R(c, -1.8 * u, -3.8 * u, 1.1 * u, 0.9 * u, hs(o.h + 90, 55, 60), 1.6, 3);
    if (v === 1) { c.beginPath(); c.rect(-2 * u, -2.7 * u, 1.3 * u, 1.0 * u); F(c, hs(30, 40, 60), 1.5); L(c, [[-2 * u, -2.2 * u], [-0.7 * u, -2.2 * u]], 1.2); }
    if (v === 2) { E(c, -1.3 * u, -2.0 * u, 0.4 * u, 0.3 * u, hs(o.h + 40, 60, 55), 1.5); }
  };
  TY.town_cat = function (c, o) {
    var u = o.r, v = o.v | 0, fur = hs(o.h, 38, 60), dk = hs(o.h, 38, 44), k = o.k | 0;
    function head(x, y) { Pl(c, [[x - 0.5 * u, y - 0.2 * u], [x - 0.42 * u, y - 0.85 * u], [x - 0.1 * u, y - 0.5 * u]], fur, 1.3); Pl(c, [[x + 0.5 * u, y - 0.2 * u], [x + 0.42 * u, y - 0.85 * u], [x + 0.1 * u, y - 0.5 * u]], fur, 1.3); E(c, x, y, 0.55 * u, 0.45 * u, fur, 1.4); E(c, x - 0.2 * u, y - 0.05 * u, 0.07 * u, 0.1 * u, "#222", 0); E(c, x + 0.2 * u, y - 0.05 * u, 0.07 * u, 0.1 * u, "#222", 0); E(c, x, y + 0.1 * u, 0.06 * u, 0.04 * u, "#e88", 0); }
    if (v === 0) { c.beginPath(); c.moveTo(-0.7 * u, 0); c.quadraticCurveTo(-0.8 * u, -1.6 * u, 0.2 * u, -1.6 * u); c.quadraticCurveTo(0.8 * u, -1.0 * u, 0.7 * u, 0); c.closePath(); F(c, fur, 1.5); c.beginPath(); c.moveTo(-0.6 * u, -0.1 * u); c.quadraticCurveTo(-1.6 * u, -0.1 * u, -1.5 * u, -1.1 * u); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); c.lineWidth = 1.6; c.strokeStyle = fur; c.stroke(); head(0.15 * u, -1.65 * u); }
    else if (v === 1) { E(c, 0, -0.55 * u, 1.0 * u, 0.55 * u, fur, 1.5); head(0.85 * u, -0.7 * u); L(c, [[-0.9 * u, -0.3 * u], [-1.3 * u, -0.1 * u]], 3, INK); L(c, [[-0.9 * u, -0.3 * u], [-1.3 * u, -0.1 * u]], 1.6, fur); }
    else if (v === 2) { [-0.6, -0.3, 0.5, 0.8].forEach(function (x) { L(c, [[x * u, -0.7 * u], [x * u, 0]], 3.4, INK); L(c, [[x * u, -0.7 * u], [x * u, 0]], 1.8, fur); }); E(c, 0, -1.0 * u, 1.0 * u, 0.42 * u, fur, 1.5); L(c, [[-0.9 * u, -1.1 * u], [-1.3 * u, -1.9 * u]], 3.4, INK); L(c, [[-0.9 * u, -1.1 * u], [-1.3 * u, -1.9 * u]], 1.8, fur); head(1.1 * u, -1.25 * u); }
    else { E(c, 0, -0.5 * u, 0.9 * u, 0.5 * u, fur, 1.5); E(c, 0.55 * u, -0.45 * u, 0.4 * u, 0.3 * u, dk, 1.2); L(c, [[0.4 * u, -0.5 * u], [0.7 * u, -0.5 * u]], 1.2); L(c, [[-0.3 * u, -0.9 * u], [0, -0.7 * u]], 1.2, dk); }
    if (k % 2) { E(c, -0.2 * u, -0.5 * u, 0.2 * u, 0.15 * u, "rgba(255,255,255,0.55)", 0); }
  };
  TY.town_dog = function (c, o) {
    var u = o.r, v = o.v | 0, fur = hs(o.h, 40, 60), dk = hs(o.h, 40, 40), bl = v === 2 ? 1.5 : 1, ly = v === 1 ? 1.1 : 0.7;
    L(c, [[0.8 * u, -(ly + 0.6) * u], [-2.4 * u, -2.5 * u]], 1.2, "#c0392b");
    if (v === 3) { E(c, 0, -0.9 * u, 1.0 * u, 0.8 * u, "#f6f2ea", 1.5); E(c, 0.9 * u, -1.5 * u, 0.55 * u, 0.5 * u, "#f6f2ea", 1.5); E(c, 1.2 * u, -1.5 * u, 0.1 * u, 0.1 * u, "#222", 0); E(c, 1.4 * u, -1.3 * u, 0.1 * u, 0.08 * u, "#222", 0); E(c, -0.9 * u, -1.3 * u, 0.3 * u, 0.5 * u, "#f6f2ea", 1.4, 0.5); [-0.5, 0.5].forEach(function (x) { L(c, [[x * u, -0.3 * u], [x * u, 0]], 3, INK); }); return; }
    [-0.7 * bl, -0.4 * bl, 0.5 * bl, 0.8 * bl].forEach(function (x) { L(c, [[x * u, -ly * u], [x * u, 0]], 3.4, INK); L(c, [[x * u, -ly * u], [x * u, 0]], 1.8, fur); });
    E(c, 0, -(ly + 0.2) * u, 1.0 * bl * u, 0.5 * u, fur, 1.5); L(c, [[-0.95 * bl * u, -(ly + 0.25) * u], [-1.3 * bl * u, -(ly + 0.9) * u]], 3.4, INK); L(c, [[-0.95 * bl * u, -(ly + 0.25) * u], [-1.3 * bl * u, -(ly + 0.9) * u]], 1.8, fur);
    E(c, 1.05 * bl * u, -(ly + 0.6) * u, 0.42 * u, 0.36 * u, fur, 1.5); E(c, 1.4 * bl * u, -(ly + 0.5) * u, 0.24 * u, 0.17 * u, dk, 1.2); E(c, 1.0 * bl * u, -(ly + 0.65) * u, 0.07 * u, 0.07 * u, "#222", 0); E(c, 0.8 * bl * u, -(ly + 0.7) * u, 0.15 * u, 0.28 * u, dk, 1.2, 0.3);
    if (v === 0) E(c, -0.1 * u, -(ly + 0.3) * u, 0.3 * u, 0.2 * u, "#f6f2ea", 0);
  };
  TY.town_stroller = function (c, o) {
    var u = o.r, v = o.v | 0, cc = hs(o.h, 50, 56);
    [-0.9, 0.9].forEach(function (x) { E(c, x * u, -0.45 * u, 0.45 * u, 0.45 * u, "#2b2b30", 1.6); E(c, x * u, -0.45 * u, 0.15 * u, 0.15 * u, "#aab", 1); });
    Pl(c, [[-1.0 * u, -0.9 * u], [1.0 * u, -0.9 * u], [1.0 * u, -1.5 * u], [-1.0 * u, -1.5 * u]], hs(o.h + 180, 20, 85), 1.5);
    if (v === 2) E(c, 0.4 * u, -1.65 * u, 0.25 * u, 0.25 * u, hs(26, 50, 78), 1.2); if (v === 3) R(c, 0, -1.7 * u, 0.9 * u, 0.3 * u, hs(o.h + 90, 50, 75), 1.2, 4);
    c.beginPath(); c.moveTo(-1.0 * u, -1.5 * u); c.quadraticCurveTo(-0.9 * u, -2.5 * u, 0.2 * u, -1.6 * u); c.closePath(); F(c, cc, 1.5);
    if (v === 1) for (var i = 0; i < 3; i++) L(c, [[-0.8 * u + i * 0.25 * u, -1.55 * u], [-0.8 * u + i * 0.2 * u, -2.0 * u]], 1, INK, 0.6);
    L(c, [[-1.0 * u, -1.4 * u], [-1.6 * u, -2.0 * u]], 3.2, INK); L(c, [[-1.0 * u, -1.4 * u], [-1.6 * u, -2.0 * u]], 1.6, "#8f969c"); L(c, [[-1.7 * u, -2.0 * u], [-1.45 * u, -2.0 * u]], 3.4, INK);
  };
  TY.town_flowers = function (c, o) {
    var u = o.r, v = o.v | 0, i, j, Rn = A.rnd((o.k | 0) + 9), rows = v === 3 ? 2 : 3;
    R(c, -1.5 * u, -2.2 * u, 0.1 * u, 2.2 * u, "#8a6a4a", 1.3); R(c, 1.4 * u, -2.2 * u, 0.1 * u, 2.2 * u, "#8a6a4a", 1.3);
    for (j = 0; j < rows; j++) {
      var sy = -(0.5 + j * 0.65) * u; R(c, -1.5 * u, sy, 3 * u, 0.1 * u, hs(28, 40, 50), 1.4);
      var nb = v === 1 ? 3 : v === 2 ? 5 : 4;
      for (i = 0; i < nb; i++) { var bx = (-1.3 + (i + 0.5) * 2.6 / nb) * u; R(c, bx - 0.25 * u, sy - 0.3 * u, 0.5 * u, 0.3 * u, hs(200, 18, 78), 1.2, 2); for (var q = 0; q < 4; q++) E(c, bx + (q - 1.5) * 0.12 * u, sy - 0.4 * u - Rn() * 0.2 * u, 0.12 * u, 0.12 * u, hs(o.h + (Rn() < 0.6 ? 0 : 60 + Rn() * 200), 70, 64), 0.9); }
    }
    Pl(c, [[-1.6 * u, -2.3 * u], [1.6 * u, -2.3 * u], [1.45 * u, -2.0 * u], [-1.45 * u, -2.0 * u]], hs(o.h, 50, 60), 1.4);
  };
  TY.town_bin = function (c, o) {
    var u = o.r, v = o.v | 0;
    if (v === 0) { Pl(c, [[-0.55 * u, -1.5 * u], [0.55 * u, -1.5 * u], [0.45 * u, 0], [-0.45 * u, 0]], hs(o.h, 30, 40), 1.6); R(c, -0.62 * u, -1.75 * u, 1.24 * u, 0.28 * u, hs(o.h, 30, 32), 1.5, 3); L(c, [[-0.5 * u, -0.9 * u], [0.5 * u, -0.9 * u]], 1.1, INK, 0.5); }
    else if (v === 1) { R(c, -0.5 * u, -1.5 * u, u, 1.5 * u, hs(o.h, 25, 50), 1.6, 3); R(c, -0.58 * u, -1.65 * u, 1.16 * u, 0.2 * u, hs(o.h, 25, 36), 1.4, 3); R(c, -0.25 * u, -1.35 * u, 0.5 * u, 0.12 * u, "#222", 1); }
    else if (v === 2) { R(c, -0.95 * u, -1.4 * u, 0.9 * u, 1.4 * u, "#3b78c4", 1.5, 3); R(c, 0.05 * u, -1.4 * u, 0.9 * u, 1.4 * u, "#e1b72a", 1.5, 3); R(c, -0.95 * u, -1.5 * u, 0.9 * u, 0.15 * u, "#2a5a98", 1.2); R(c, 0.05 * u, -1.5 * u, 0.9 * u, 0.15 * u, "#b8921a", 1.2); }
    else { R(c, -0.5 * u, -1.4 * u, u, 1.4 * u, "rgba(120,130,140,0.35)", 1.6, 2); for (var i = 1; i < 4; i++) L(c, [[-0.5 * u + i * 0.25 * u, -1.4 * u], [-0.5 * u + i * 0.25 * u, 0]], 0.8, INK, 0.5); E(c, 0, -0.4 * u, 0.3 * u, 0.3 * u, hs(o.h, 40, 60), 0.9); }
  };
  TY.town_hydrant = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 70, 48);
    R(c, -0.4 * u, -0.2 * u, 0.8 * u, 0.2 * u, col, 1.4); R(c, -0.3 * u, -1.2 * u, 0.6 * u, 1.0 * u, col, 1.5, 2);
    c.beginPath(); c.arc(0, -1.2 * u, 0.3 * u, Math.PI, 0); F(c, col, 1.5); R(c, -0.1 * u, -1.65 * u, 0.2 * u, 0.2 * u, col, 1.2);
    E(c, -0.42 * u, -0.8 * u, 0.15 * u, 0.15 * u, v === 1 ? "#f1c232" : col, 1.2); E(c, 0.42 * u, -0.8 * u, 0.15 * u, 0.15 * u, v === 2 ? "#f1c232" : col, 1.2);
    if (v === 3) L(c, [[0.42 * u, -0.8 * u], [0.5 * u, -0.3 * u]], 1.2);
  };
  var BW = ["OPEN", "SALE", "MENU", "COFFEE", "BREAD", "FRESH"];
  TY.town_board = function (c, o) {
    var u = o.r, v = (o.v | 0) % 6;
    L(c, [[-0.7 * u, 0], [-0.4 * u, -2.0 * u]], 2.4, INK); L(c, [[0.7 * u, 0], [0.4 * u, -2.0 * u]], 2.4, INK);
    Pl(c, [[-0.65 * u, -0.4 * u], [0.65 * u, -0.4 * u], [0.5 * u, -1.9 * u], [-0.5 * u, -1.9 * u]], hs(150, 18, 24), 1.8); R(c, -0.5 * u, -1.8 * u, 1, 1, "rgba(0,0,0,0)", 0);
    txt(c, BW[v], 0, -1.35 * u, 0.28 * u, "#f4f0e0", 1.0 * u); L(c, [[-0.35 * u, -1.0 * u], [0.35 * u, -1.0 * u]], 1.2, "#f4f0e0"); L(c, [[-0.3 * u, -0.8 * u], [0.25 * u, -0.8 * u]], 1.2, hs(o.h, 60, 70));
  };
  TY.town_crates = function (c, o) {
    var u = o.r, v = o.v | 0, i, Rn = A.rnd((o.k | 0) + 2);
    function crate(x, y) { R(c, x, y - 0.9 * u, 1.2 * u, 0.9 * u, hs(32, 40, 56), 1.5, 2); L(c, [[x, y - 0.45 * u], [x + 1.2 * u, y - 0.45 * u]], 1, INK, 0.6); for (var k = 0; k < 6; k++) E(c, x + (0.12 + k * 0.19) * u, y - 0.95 * u - (k % 2) * 0.08 * u, 0.15 * u, 0.15 * u, v === 1 ? hs(30 + Rn() * 8, 90, 55) : v === 2 ? hs(100, 55, 48) : hs(o.h, 70, 52), 1); }
    crate(-1.2 * u, 0); crate(0.0 * u, 0); if (v !== 3) crate(-0.6 * u, -0.9 * u);
  };
  TY.town_vend = function (c, o) {
    var u = o.r, v = o.v | 0, i, j;
    R(c, -0.75 * u, -2.7 * u, 1.5 * u, 2.7 * u, hs(o.h, 55, 50), 1.7, 4); R(c, -0.65 * u, -2.5 * u, 0.95 * u, 1.8 * u, hs(200, 25, 86), 1.3); glare(c, -0.65 * u, -2.5 * u, 0.95 * u, 1.8 * u);
    for (j = 0; j < (v === 1 ? 3 : 4); j++) for (i = 0; i < 3; i++) R(c, -0.58 * u + i * 0.28 * u, -2.4 * u + j * 0.42 * u, 0.2 * u, 0.3 * u, hs(o.h + 40 + i * 70 + j * 30, 60, 62), 0.8);
    R(c, 0.4 * u, -2.4 * u, 0.28 * u, 0.9 * u, "#333", 1.1); R(c, -0.5 * u, -0.6 * u, 1.0 * u, 0.35 * u, "#222", 1.2, 2); R(c, -0.65 * u, -2.7 * u, 1.3 * u, 0.15 * u, v === 2 ? "#fff6c0" : hs(o.h, 60, 70), 1);
  };
  TY.town_balloons = function (c, o) {
    var u = o.r, v = o.v | 0, n = [3, 5, 4, 6][v & 3], i;
    R(c, -0.2 * u, -0.3 * u, 0.4 * u, 0.3 * u, "#777", 1.3);
    for (i = 0; i < n; i++) { var a = (i / (n - 1 || 1) - 0.5) * 1.6, bx = Math.sin(a) * 1.1 * u, by = -(3.2 + Math.cos(a) * 0.6 + (i % 2) * 0.35) * u; L(c, [[0, -0.3 * u], [bx * 0.5, -1.5 * u], [bx, by + 0.5 * u]], 0.8, INK, 0.7); E(c, bx, by, 0.4 * u, 0.5 * u, hs(o.h + i * 55, 65, 62), 1.4); E(c, bx - 0.13 * u, by - 0.17 * u, 0.1 * u, 0.15 * u, "rgba(255,255,255,0.55)", 0); }
  };
  TY.town_pigeon = function (c, o) {
    var u = o.r, v = o.v | 0, bc = hs(o.h, 12, 60), dk = hs(o.h, 14, 44);
    L(c, [[-0.1 * u, -0.5 * u], [-0.1 * u, 0]], 1.5); L(c, [[0.2 * u, -0.5 * u], [0.2 * u, 0]], 1.5);
    if (v === 2) { Pl(c, [[-0.2 * u, -0.9 * u], [-1.0 * u, -1.8 * u], [-0.3 * u, -1.3 * u]], dk, 1.2); Pl(c, [[0.1 * u, -0.9 * u], [0.7 * u, -1.9 * u], [0.5 * u, -1.1 * u]], dk, 1.2); }
    E(c, 0, -0.8 * u, 0.7 * u, v === 3 ? 0.55 * u : 0.4 * u, bc, 1.3); Pl(c, [[-0.5 * u, -0.8 * u], [-1.1 * u, -0.5 * u], [-0.5 * u, -0.6 * u]], dk, 1.1);
    var hx = v === 1 ? 0.7 * u : 0.6 * u, hy = v === 1 ? -0.4 * u : -1.3 * u; E(c, hx, hy, 0.3 * u, 0.28 * u, hs(o.h, 14, 48), 1.2); Pl(c, [[hx + 0.25 * u, hy], [hx + 0.55 * u, hy + 0.05 * u], [hx + 0.25 * u, hy + 0.1 * u]], "#e8a14a", 1); E(c, hx + 0.08 * u, hy - 0.06 * u, 0.04 * u, 0.04 * u, "#111", 0);
    if (v === 0) E(c, 0.1 * u, -0.9 * u, 0.3 * u, 0.15 * u, hs(o.h + 140, 35, 60), 0);
  };
  TY.town_cloud = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 45, 94), B = [[[-1.2, 0, 0.7], [-0.4, -0.4, 0.9], [0.5, -0.2, 0.8], [1.2, 0, 0.6]], [[-0.9, 0, 0.6], [0, -0.5, 1.0], [0.9, 0, 0.7]], [[-1.4, 0, 0.5], [-0.6, -0.3, 0.7], [0.2, -0.6, 0.8], [1.0, -0.2, 0.7], [1.6, 0, 0.5]], [[-0.6, 0, 0.6], [0.2, -0.3, 0.8], [0.9, 0, 0.5]]][v & 3];
    c.save(); B.forEach(function (b) { E(c, b[0] * u, b[1] * u, b[2] * u + 1.2, b[2] * u + 1.2, "rgba(60,80,110,0.5)", 0); }); B.forEach(function (b) { E(c, b[0] * u, b[1] * u, b[2] * u, b[2] * u, col, 0); }); c.restore();
    R(c, -1.8 * u, -0.05 * u, 3.8 * u, 0.7 * u, "rgba(0,0,0,0)", 0);
  };
  TY.town_bunting = function (c, o) {
    var u = o.r, v = o.v | 0, i, n = 9;
    c.beginPath(); c.moveTo(-3 * u, -1.4 * u); c.quadraticCurveTo(0, 0.6 * u, 3 * u, -1.4 * u); c.lineWidth = 1.2; c.strokeStyle = INK; c.stroke();
    for (i = 0; i < n; i++) { var t = (i + 0.5) / n, x = -3 * u + t * 6 * u, y = -1.4 * u + 4 * 1.0 * u * t * (1 - t) * 0.5 * 1.0 + 0.0, fc = hs(o.h + i * 47, 62, 62); y = 2 * t * (1 - t) * 2 * u * 0.5 * 2 / 2 + (-1.4 * u) * (1 - 0) + 0; y = -1.4 * u + 2 * t * (1 - t) * 2.0 * u; var w = 0.25 * u; if (v === 1) R(c, x - w, y, 2 * w, 0.5 * u, fc, 1.1); else if (v === 2) E(c, x, y + 0.25 * u, 0.22 * u, 0.22 * u, fc, 1.1); else Pl(c, [[x - w, y], [x + w, y], [x, y + (v === 3 ? 0.8 : 0.55) * u]], v === 3 && i % 2 ? hs(o.h, 12, 94) : fc, 1.1); }
  };
  TY.town_parcel = function (c, o) {
    var u = o.r, v = o.v | 0, bc = hs(30 + (o.h % 30), 40, 66);
    function box(x, y, w, h) { R(c, x, y - h, w, h, bc, 1.5, 1); R(c, x + w * 0.42, y - h, w * 0.16, h, "rgba(255,255,255,0.5)", 0.8); }
    box(-1.0 * u, 0, 1.2 * u, 0.9 * u); box(0.3 * u, 0, 0.9 * u, 0.7 * u); if (v !== 2) box(-0.8 * u, -0.9 * u, 0.9 * u, 0.7 * u); if (v === 1 || v === 3) box(0.4 * u, -0.7 * u, 0.6 * u, 0.5 * u);
  };
  TY.town_cone = function (c, o) {
    var u = o.r, v = o.v | 0, col = hs(o.h, 85, 56);
    if (v === 3) { R(c, -0.15 * u, -1.5 * u, 0.3 * u, 1.5 * u, hs(o.h, 60, 55), 1.4, 3); L(c, [[-0.15 * u, -1.1 * u], [0.15 * u, -0.9 * u]], 2, "#fff"); L(c, [[-0.15 * u, -0.5 * u], [0.15 * u, -0.3 * u]], 2, "#fff"); return; }
    R(c, -0.65 * u, -0.2 * u, 1.3 * u, 0.2 * u, "#333", 1.3, 2); Pl(c, [[-0.45 * u, -0.2 * u], [-0.12 * u, -1.5 * u], [0.12 * u, -1.5 * u], [0.45 * u, -0.2 * u]], col, 1.5);
    Pl(c, [[-0.32 * u, -0.65 * u], [-0.22 * u, -0.95 * u], [0.22 * u, -0.95 * u], [0.32 * u, -0.65 * u]], "#fff", 1); if (v === 1) Pl(c, [[-0.2 * u, -1.1 * u], [-0.14 * u, -1.3 * u], [0.14 * u, -1.3 * u], [0.2 * u, -1.1 * u]], "#fff", 1);
  };
  TY.town_bench = function (c, o) {
    var u = o.r, v = o.v | 0, wc = v === 1 ? hs(150, 25, 40) : hs(28, 40, 52);
    [-1.3, 1.3].forEach(function (x) { R(c, x * u - 0.08 * u, -0.9 * u, 0.16 * u, 0.9 * u, "#555", 1.3); });
    if (v !== 3) { R(c, -1.5 * u, -1.9 * u, 3 * u, 0.3 * u, wc, 1.4, 2); R(c, -1.5 * u, -1.45 * u, 3 * u, 0.3 * u, wc, 1.4, 2); L(c, [[-1.3 * u, -1.6 * u], [-1.3 * u, -0.9 * u]], 3, "#555"); L(c, [[1.3 * u, -1.6 * u], [1.3 * u, -0.9 * u]], 3, "#555"); }
    R(c, -1.5 * u, -1.0 * u, 3 * u, 0.26 * u, wc, 1.5, 2); if (v === 2) R(c, -0.5 * u, -1.35 * u, 0.5 * u, 0.35 * u, hs(o.h, 50, 60), 1.2, 4);
  };
  ["town_sign", "town_board"].forEach(function (k) { A.info[k] = { noflip: true }; });
})();
