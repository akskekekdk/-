/* 큰 장면 beach (960x640): 해변. 물체 접두어 beach_. 화풍: 가는 잉크선 + 차분한 평면 채색 */
(function () {
  var A = window.ART; if (!A) return;
  var INK = A.INK, hs = A.hs, T = A.types, I = A.info;
  var PI = Math.PI;
  function lwf(o, k) { return Math.max(1.3, Math.min(2.1, (o.r || 40) * (k || 0.04))); }
  function st(ctx, o, k) { ctx.lineWidth = lwf(o, k); ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function fi(ctx, col, o, k) { ctx.fillStyle = col; ctx.fill(); st(ctx, o, k); }
  function ell(ctx, x, y, rx, ry, rot) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832); }
  function circ(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); }
  function poly(ctx, pts) { ctx.beginPath(); for (var i = 0; i < pts.length; i++) { i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]); } ctx.closePath(); }
  function line(ctx, x0, y0, x1, y1, o, k) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); st(ctx, o, k); }
  function shadow(ctx, w, hh, a) { ctx.fillStyle = "rgba(140,105,55," + (a == null ? 0.22 : a) + ")"; ctx.beginPath(); ctx.ellipse(0, 0, w, hh, 0, 0, 6.2832); ctx.fill(); }
  var SKIN = [[28, 55, 78], [26, 50, 68], [24, 46, 60], [22, 40, 50], [20, 34, 42], [30, 60, 82]];
  var HAIRC = [[25, 25, 18], [22, 38, 26], [28, 50, 38], [40, 48, 55], [12, 55, 38]];
  function skin(k) { var s = SKIN[(k | 0) % 6]; return hs(s[0], s[1], s[2]); }
  function hair(k) { var s = HAIRC[((k | 0) >> 3) % 5]; return hs(s[0], s[1], s[2]); }
  function rnd(k) { return A.rnd((k | 0) * 7919 + 13); }

  // ---------- 해안선 ----------
  function shoreY(x, p) { return 250 - x * 0.145 + Math.sin(x * 0.013 + (p.seed || 0)) * 9 + Math.sin(x * 0.05) * 2.5; }
  function shorePath(ctx, p, off) { ctx.beginPath(); ctx.moveTo(0, 0); for (var x = 0; x <= 960; x += 8) ctx.lineTo(x, shoreY(x, p) + off); ctx.lineTo(960, 0); ctx.closePath(); }

  function cloud(ctx, x, y, s) {
    ctx.beginPath(); ctx.moveTo(x - s, y);
    ctx.bezierCurveTo(x - s * 1.05, y - s * 0.55, x - s * 0.5, y - s * 0.7, x - s * 0.3, y - s * 0.38);
    ctx.bezierCurveTo(x - s * 0.15, y - s * 0.95, x + s * 0.45, y - s * 0.95, x + s * 0.5, y - s * 0.4);
    ctx.bezierCurveTo(x + s * 0.9, y - s * 0.6, x + s * 1.25, y - s * 0.15, x + s, y); ctx.closePath();
    ctx.fillStyle = "#f6f7f4"; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  }

  A.tpl.beach = {
    bg: function (ctx, rc, p) {
      var r = A.rnd(p.seed || 5), HZ = 62;
      var sky = p.sky == null ? 200 : p.sky, sea = p.sea == null ? 182 : p.sea, sand = p.sand == null ? 40 : p.sand;
      ctx.save(); ctx.translate(rc.x, rc.y);
      if (p.m) { ctx.translate(960, 0); ctx.scale(-1, 1); }
      // 하늘
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, HZ, [[0, hs(sky, 40, 80)], [1, hs(sky - 6, 45, 90)]]); ctx.fillRect(0, 0, 960, HZ + 2);
      cloud(ctx, 40, 16, 40); cloud(ctx, 620, 26, 32); cloud(ctx, 330, 10, 24); cloud(ctx, 905, 12, 28);
      // 바다
      ctx.fillStyle = A.grad(ctx, 0, HZ, 0, 260, [[0, hs(sea, 32, 76)], [0.5, hs(sea + 4, 40, 70)], [1, hs(sea + 8, 42, 74)]]); ctx.fillRect(0, HZ, 960, 210);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, HZ); ctx.lineTo(960, HZ); ctx.stroke();
      // 먼 부두(오른쪽)
      ctx.save(); ctx.translate(850, 0);
      ctx.fillStyle = hs(30, 15, 62); ctx.fillRect(0, 46, 110, 6); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.strokeRect(0, 46, 110, 6);
      for (var pi = 0; pi < 7; pi++) { ctx.beginPath(); ctx.moveTo(6 + pi * 16, 52); ctx.lineTo(6 + pi * 16, 66); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(0, 41); ctx.lineTo(110, 41); ctx.stroke();
      for (var qi = 0; qi < 6; qi++) { ctx.beginPath(); ctx.moveTo(4 + qi * 20, 41); ctx.lineTo(4 + qi * 20, 46); ctx.stroke(); }
      [[40, 0], [48, 1], [80, 2], [90, 3]].forEach(function (q) { ctx.fillStyle = hs(q[1] * 80 + 10, 45, 62); ctx.fillRect(q[0] - 2, 34, 4, 8); circ(ctx, q[0], 32, 2.4); ctx.fillStyle = hs(26, 40, 74); ctx.fill(); ctx.stroke(); });
      ctx.restore();
      // 물결선
      ctx.lineCap = "round";
      for (var i = 0; i < 110; i++) {
        var wy = HZ + 6 + r() * 190, wx = r() * 960, sy = shoreY(wx, p); if (wy > sy - 12) continue;
        var t = (wy - HZ) / 190, wl = 8 + t * 26;
        ctx.strokeStyle = r() < 0.55 ? "rgba(255,255,255,.7)" : hs(sea + 6, 35, 56, 0.55); ctx.lineWidth = 1 + t * 0.7;
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + wl * 0.25, wy - 2 - t * 2, wx + wl * 0.5, wy); ctx.quadraticCurveTo(wx + wl * 0.75, wy + 2 + t * 2, wx + wl, wy); ctx.stroke();
      }
      // 모래
      var sg = A.grad(ctx, 0, 100, 0, 640, [[0, hs(sand, 52, 80)], [0.5, hs(sand, 50, 76)], [1, hs(sand, 46, 70)]]);
      ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(0, 0); for (var x = 0; x <= 960; x += 8) ctx.lineTo(x, shoreY(x, p) + 6); ctx.lineTo(960, 640); ctx.lineTo(0, 640); ctx.closePath(); ctx.fill();
      // 젖은 모래 띠 + 거품
      ctx.save(); ctx.beginPath(); ctx.moveTo(0, 640); for (x = 0; x <= 960; x += 8) ctx.lineTo(x, shoreY(x, p) + 6); ctx.lineTo(960, 640); ctx.closePath(); ctx.clip();
      ctx.strokeStyle = hs(sand - 4, 38, 62, 0.8); ctx.lineWidth = 18; ctx.beginPath(); for (x = 0; x <= 960; x += 8) { var yy = shoreY(x, p) + 22; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 5; ctx.beginPath(); for (x = 0; x <= 960; x += 6) { var y1 = shoreY(x, p) + 4 + Math.sin(x * 0.09) * 2.2; x ? ctx.lineTo(x, y1) : ctx.moveTo(x, y1); } ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.beginPath(); for (x = 0; x <= 960; x += 6) { var y2 = shoreY(x, p) + 7 + Math.sin(x * 0.09) * 2.2; x ? ctx.lineTo(x, y2) : ctx.moveTo(x, y2); } ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2; ctx.beginPath(); for (x = 0; x <= 960; x += 6) { var y3 = shoreY(x, p) - 9 + Math.sin(x * 0.07 + 2) * 3; x ? ctx.lineTo(x, y3) : ctx.moveTo(x, y3); } ctx.stroke();
      ctx.strokeStyle = "rgba(60,110,130,.35)"; ctx.lineWidth = 1; ctx.beginPath(); for (x = 0; x <= 960; x += 6) { var y4 = shoreY(x, p) - 15 + Math.sin(x * 0.06 + 4) * 3; x ? ctx.lineTo(x, y4) : ctx.moveTo(x, y4); } ctx.stroke();
      // 오른쪽 아래 물 (수달 자리)
      ctx.save(); ctx.beginPath(); ctx.moveTo(960, 520); ctx.bezierCurveTo(930, 540, 880, 560, 840, 600); ctx.quadraticCurveTo(820, 625, 790, 640); ctx.lineTo(960, 640); ctx.closePath();
      ctx.fillStyle = hs(sea, 38, 72); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 5; ctx.stroke();
      ctx.strokeStyle = hs(sea, 30, 60, 0.6); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(955, 560); ctx.quadraticCurveTo(905, 590, 880, 625); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(960, 590); ctx.quadraticCurveTo(930, 610, 915, 640); ctx.stroke();
      ctx.restore();
      // 모래 질감
      for (i = 0; i < 520; i++) { var gx = r() * 960, gy = 150 + r() * 490; if (gy < shoreY(gx, p) + 24) continue; ctx.fillStyle = r() < 0.5 ? hs(sand - 6, 40, 60, 0.6) : "rgba(255,250,235,.7)"; ctx.fillRect(gx, gy, 1.5, 1.2); }
      ctx.strokeStyle = hs(sand - 4, 40, 64, 0.5); ctx.lineWidth = 1.1;
      for (i = 0; i < 26; i++) { var dx = r() * 900, dy = 280 + r() * 350, dl = 14 + r() * 30; ctx.beginPath(); ctx.moveTo(dx, dy); ctx.quadraticCurveTo(dx + dl / 2, dy - 3, dx + dl, dy); ctx.stroke(); }
      ctx.restore();
    }
  };

  // ---------- 바다 쪽 ----------
  I.beach_boat = {};
  T.beach_boat = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 50, 60);
    ctx.save();
    if (v === 1) {   // 돛단배
      ctx.beginPath(); ctx.moveTo(-1.3 * u, -0.5 * u); ctx.lineTo(1.4 * u, -0.5 * u); ctx.lineTo(1.0 * u, 0); ctx.lineTo(-0.9 * u, 0); ctx.closePath(); fi(ctx, "#f1efe6", o);
      ctx.fillStyle = c; ctx.fillRect(-1.25 * u, -0.5 * u, 2.6 * u, 0.12 * u);
      line(ctx, 0, -0.5 * u, 0, -4.2 * u, o);
      poly(ctx, [[0.1 * u, -4 * u], [1.5 * u, -0.9 * u], [0.1 * u, -0.9 * u]]); fi(ctx, "#fafaf4", o);
      poly(ctx, [[-0.1 * u, -3.2 * u], [-1.2 * u, -0.9 * u], [-0.1 * u, -0.9 * u]]); fi(ctx, hs(o.h, 45, 78), o);
    } else if (v === 2) {   // 모터보트
      ctx.beginPath(); ctx.moveTo(-1.6 * u, -0.75 * u); ctx.lineTo(1.8 * u, -0.9 * u); ctx.lineTo(1.2 * u, 0); ctx.lineTo(-1.2 * u, 0); ctx.closePath(); fi(ctx, "#f2f0e8", o);
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-1.5 * u, -0.6 * u); ctx.lineTo(1.7 * u, -0.72 * u); ctx.lineTo(1.6 * u, -0.5 * u); ctx.lineTo(-1.4 * u, -0.4 * u); ctx.closePath(); ctx.fill();
      poly(ctx, [[-0.3 * u, -0.8 * u], [0.5 * u, -0.85 * u], [0.9 * u, -1.5 * u], [-0.1 * u, -1.5 * u]]); fi(ctx, "#cfe6ec", o);
    } else {   // 유람선
      var L = v === 3 ? 4.6 : 3.8;
      ctx.beginPath(); ctx.moveTo(-L * 0.5 * u, -0.9 * u); ctx.lineTo(L * 0.5 * u, -0.95 * u); ctx.lineTo(L * 0.42 * u, 0); ctx.lineTo(-L * 0.45 * u, 0); ctx.closePath(); fi(ctx, "#f4f3ec", o);
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-L * 0.48 * u, -0.5 * u); ctx.lineTo(L * 0.5 * u, -0.55 * u); ctx.lineTo(L * 0.47 * u, -0.38 * u); ctx.lineTo(-L * 0.47 * u, -0.33 * u); ctx.closePath(); ctx.fill();
      poly(ctx, [[-L * 0.38 * u, -0.9 * u], [L * 0.4 * u, -0.95 * u], [L * 0.35 * u, -1.6 * u], [-L * 0.3 * u, -1.6 * u]]); fi(ctx, "#fbfaf4", o);
      ctx.fillStyle = "#9fc3cf"; for (var i = 0; i < 6; i++) ctx.fillRect((-L * 0.34 + i * L * 0.12) * u, -1.45 * u, L * 0.09 * u, 0.3 * u);
      poly(ctx, [[-L * 0.22 * u, -1.6 * u], [L * 0.24 * u, -1.6 * u], [L * 0.2 * u, -2.2 * u], [-L * 0.15 * u, -2.2 * u]]); fi(ctx, "#fbfaf4", o);
      ctx.fillStyle = "#9fc3cf"; for (i = 0; i < 4; i++) ctx.fillRect((-L * 0.14 + i * L * 0.1) * u, -2.1 * u, L * 0.07 * u, 0.3 * u);
      line(ctx, -L * 0.3 * u, -2.2 * u, -L * 0.3 * u, -2.9 * u, o); line(ctx, 0, -2.2 * u, 0, -2.5 * u, o);
      poly(ctx, [[-L * 0.3 * u, -2.9 * u], [-L * 0.3 * u + 0.5 * u, -2.75 * u], [-L * 0.3 * u, -2.6 * u]]); fi(ctx, c, o);
      for (i = 0; i < 7; i++) { circ(ctx, (-L * 0.3 + i * L * 0.09) * u, -1.78 * u, 0.1 * u); fi(ctx, hs(i * 50, 40, 70), o, 0.02); }
    }
    ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-2.2 * u, 0.05 * u); ctx.quadraticCurveTo(0, 0.25 * u, 2.2 * u, 0.05 * u); ctx.stroke();
    ctx.restore();
  };
  I.beach_whale = {};
  T.beach_whale = function (ctx, o) {
    var u = o.r, v = o.v | 0, body = hs(o.h, 22, 62), bel = hs(o.h, 18, 80);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-1.8 * u, 0); ctx.bezierCurveTo(-1.9 * u, -1.2 * u, -0.9 * u, -1.55 * u, 0.4 * u, -1.5 * u); ctx.bezierCurveTo(1.5 * u, -1.5 * u, 2.1 * u, -0.9 * u, 2.0 * u, 0); ctx.closePath();
    fi(ctx, body, o);
    ctx.save(); ctx.clip(); ctx.fillStyle = bel; ctx.beginPath(); ctx.moveTo(-1.9 * u, -0.45 * u); ctx.quadraticCurveTo(0.2 * u, -0.1 * u, 2.1 * u, -0.5 * u); ctx.lineTo(2.1 * u, 0.1 * u); ctx.lineTo(-1.9 * u, 0.1 * u); ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-1.8 * u, 0); ctx.bezierCurveTo(-1.9 * u, -1.2 * u, -0.9 * u, -1.55 * u, 0.4 * u, -1.5 * u); ctx.bezierCurveTo(1.5 * u, -1.5 * u, 2.1 * u, -0.9 * u, 2.0 * u, 0); st(ctx, o);
    ctx.beginPath(); ctx.arc(-1.05 * u, -0.95 * u, 0.07 * u, 0, 6.3); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-1.5 * u, -0.45 * u); ctx.quadraticCurveTo(-1.0 * u, -0.25 * u, -0.5 * u, -0.5 * u); st(ctx, o);
    ctx.beginPath(); ctx.moveTo(-1.6 * u, -0.55 * u); ctx.lineTo(-1.45 * u, -0.45 * u); st(ctx, o, 0.03);
    ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.beginPath(); ctx.ellipse(-1.1 * u, -0.55 * u, 0.13 * u, 0.07 * u, 0, 0, 6.3); ctx.fill();
    if (v === 0 || v === 2) {   // 밀짚모자
      ctx.beginPath(); ctx.ellipse(-0.1 * u, -1.5 * u, 0.7 * u, 0.15 * u, -0.05, 0, 6.3); fi(ctx, "#d9b872", o);
      ctx.beginPath(); ctx.moveTo(-0.35 * u, -1.55 * u); ctx.quadraticCurveTo(-0.3 * u, -2.0 * u, -0.1 * u, -2.0 * u); ctx.quadraticCurveTo(0.2 * u, -2.0 * u, 0.2 * u, -1.55 * u); ctx.closePath(); fi(ctx, "#e3c785", o);
      ctx.fillStyle = hs(o.h + 150, 45, 55); ctx.fillRect(-0.34 * u, -1.72 * u, 0.55 * u, 0.1 * u);
    }
    if (v === 1 || v === 3) {   // 물줄기
      ctx.strokeStyle = "#e9f6fa"; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-0.2 * u, -1.5 * u); ctx.lineTo(-0.2 * u, -2.2 * u); ctx.moveTo(-0.2 * u, -2.2 * u); ctx.quadraticCurveTo(-0.7 * u, -2.5 * u, -0.8 * u, -2.0 * u); ctx.moveTo(-0.2 * u, -2.2 * u); ctx.quadraticCurveTo(0.3 * u, -2.5 * u, 0.4 * u, -2.0 * u); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
    }
    // 꼬리
    var tx = 2.9 * u;
    ctx.beginPath(); ctx.moveTo(tx - 0.2 * u, 0); ctx.quadraticCurveTo(tx - 0.1 * u, -1.0 * u, tx + 0.05 * u, -1.5 * u); ctx.quadraticCurveTo(tx + 0.25 * u, -1.2 * u, tx + 0.3 * u, 0); ctx.closePath(); fi(ctx, body, o);
    ctx.beginPath(); ctx.moveTo(tx + 0.02 * u, -1.35 * u); ctx.quadraticCurveTo(tx - 0.55 * u, -1.7 * u, tx - 0.7 * u, -1.35 * u); ctx.quadraticCurveTo(tx - 0.4 * u, -1.35 * u, tx + 0.02 * u, -1.1 * u); fi(ctx, body, o);
    ctx.beginPath(); ctx.moveTo(tx + 0.05 * u, -1.35 * u); ctx.quadraticCurveTo(tx + 0.6 * u, -1.7 * u, tx + 0.75 * u, -1.35 * u); ctx.quadraticCurveTo(tx + 0.45 * u, -1.35 * u, tx + 0.05 * u, -1.1 * u); fi(ctx, body, o);
    ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-2.1 * u, 0.05 * u); ctx.quadraticCurveTo(0, 0.28 * u, 2.2 * u, 0.05 * u); ctx.moveTo(tx - 0.6 * u, 0.04 * u); ctx.quadraticCurveTo(tx, 0.2 * u, tx + 0.7 * u, 0.04 * u); ctx.stroke();
    ctx.restore();
  };
  I.beach_sealion = {};
  T.beach_sealion = function (ctx, o) {
    var u = o.r, c = hs(o.h, 32, 46), v = o.v | 0;
    ctx.save();
    // 꼬리 지느러미
    if (v % 2 === 1) { ctx.beginPath(); ctx.moveTo(-1.5 * u, 0); ctx.quadraticCurveTo(-1.9 * u, -0.4 * u, -2.1 * u, -0.9 * u); ctx.quadraticCurveTo(-1.5 * u, -0.9 * u, -1.1 * u, -0.5 * u); ctx.lineTo(-1.1 * u, 0); ctx.closePath(); fi(ctx, c, o); }
    ctx.beginPath(); ctx.moveTo(-1.2 * u, 0); ctx.quadraticCurveTo(-0.7 * u, -0.5 * u, -0.2 * u, -1.1 * u); ctx.quadraticCurveTo(0.0 * u, -1.55 * u, 0.5 * u, -1.55 * u);
    ctx.quadraticCurveTo(1.1 * u, -1.5 * u, 1.35 * u, -1.25 * u); ctx.lineTo(1.5 * u, -1.15 * u); ctx.quadraticCurveTo(1.3 * u, -1.0 * u, 0.9 * u, -1.0 * u); ctx.quadraticCurveTo(0.7 * u, -0.7 * u, 0.7 * u, 0); ctx.closePath(); fi(ctx, c, o);
    ctx.beginPath(); ctx.moveTo(0.4 * u, -0.9 * u); ctx.quadraticCurveTo(0.9 * u, -0.5 * u, 1.0 * u, -0.1 * u); ctx.lineTo(0.7 * u, 0); ctx.closePath(); fi(ctx, hs(o.h, 32, 40), o, 0.03);
    circ(ctx, 0.85 * u, -1.35 * u, 0.06 * u); ctx.fillStyle = INK; ctx.fill();
    circ(ctx, 1.42 * u, -1.2 * u, 0.06 * u); ctx.fill();
    ctx.lineWidth = 0.9; ctx.strokeStyle = INK; ctx.beginPath(); for (var i = -1; i <= 1; i++) { ctx.moveTo(1.25 * u, -1.1 * u); ctx.lineTo(1.55 * u, (-1.0 + i * 0.1) * u); } ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-1.8 * u, 0.04 * u); ctx.quadraticCurveTo(0, 0.25 * u, 1.5 * u, 0.04 * u); ctx.stroke();
    ctx.restore();
  };
  I.beach_swimmer = {};
  T.beach_swimmer = function (ctx, o) {
    var u = o.r, v = o.v | 0, sk = skin(o.k), hc = hair(o.k), c = hs(o.h, 55, 62), fem = (o.k % 3) !== 0;
    ctx.save();
    var arms = function (a0, a1, left) {   // 팔
      var dir = left ? -1 : 1;
      ctx.beginPath(); ctx.moveTo(dir * 0.38 * u, -0.5 * u); ctx.lineTo(dir * a0[0] * u, a0[1] * u); ctx.lineTo(dir * a1[0] * u, a1[1] * u);
      ctx.lineWidth = 0.3 * u + 1; ctx.strokeStyle = INK; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); ctx.lineWidth = 0.3 * u - 0.6; ctx.strokeStyle = sk; ctx.stroke();
    };
    if (v === 0) { arms([0.85, -1.0], [0.9, -1.75], 0); arms([0.7, -0.75], [1.2, -0.5], 1); }
    else if (v === 1) { arms([0.9, -1.2], [0.3, -2.1], 0); arms([0.9, -1.2], [0.3, -2.1], 1); }
    else if (v === 2) { arms([1.0, -0.3], [1.5, -0.3], 0); arms([0.9, -0.9], [1.3, -1.5], 1); }
    else { arms([0.8, -0.5], [1.1, -0.8], 0); arms([0.8, -0.5], [1.1, -0.8], 1); }
    ctx.beginPath(); ctx.moveTo(-0.45 * u, 0); ctx.quadraticCurveTo(-0.5 * u, -0.95 * u, -0.25 * u, -1.05 * u); ctx.lineTo(0.25 * u, -1.05 * u); ctx.quadraticCurveTo(0.5 * u, -0.95 * u, 0.45 * u, 0); ctx.closePath(); fi(ctx, sk, o);
    ctx.beginPath(); ctx.moveTo(-0.46 * u, 0); ctx.quadraticCurveTo(-0.5 * u, -0.7 * u, -0.3 * u, -0.85 * u); ctx.lineTo(0.3 * u, -0.85 * u); ctx.quadraticCurveTo(0.5 * u, -0.7 * u, 0.46 * u, 0); ctx.closePath(); fi(ctx, c, o, 0.03);
    // 머리
    circ(ctx, 0, -1.4 * u, 0.36 * u); fi(ctx, sk, o);
    ctx.beginPath(); ctx.arc(0, -1.45 * u, 0.38 * u, PI, 0); if (fem) { ctx.lineTo(0.38 * u, -1.0 * u); ctx.lineTo(0.2 * u, -1.1 * u); ctx.lineTo(-0.2 * u, -1.1 * u); ctx.lineTo(-0.38 * u, -1.0 * u); } ctx.closePath(); fi(ctx, hc, o, 0.03);
    ctx.fillStyle = INK; circ(ctx, 0.14 * u, -1.35 * u, 0.04 * u); ctx.fill(); circ(ctx, -0.14 * u, -1.35 * u, 0.04 * u); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -1.25 * u, 0.12 * u, 0.2, PI - 0.2); st(ctx, o, 0.025);
    if (v === 3) { ell(ctx, 0, -0.1 * u, 0.95 * u, 0.3 * u); ctx.fillStyle = hs(o.h + 160, 60, 68); ctx.fill(); st(ctx, o); ell(ctx, 0, -0.1 * u, 0.5 * u, 0.13 * u); ctx.fillStyle = "#9fd0dc"; ctx.fill(); st(ctx, o, 0.03); }
    ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-1.1 * u, 0.06 * u); ctx.quadraticCurveTo(0, 0.3 * u, 1.1 * u, 0.06 * u); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-0.8 * u, 0.0); ctx.quadraticCurveTo(-0.5 * u, 0.08 * u, -0.2 * u, 0.0); ctx.moveTo(0.3 * u, 0); ctx.quadraticCurveTo(0.6 * u, 0.08 * u, 0.9 * u, 0); ctx.stroke();
    ctx.restore();
  };
  I.beach_sup = {};
  T.beach_sup = function (ctx, o) {
    var u = o.r, c = hs(o.h, 50, 66), v = o.v | 0;
    ctx.save(); ctx.beginPath(); ctx.moveTo(-2.1 * u, -0.1 * u); ctx.quadraticCurveTo(0, -0.45 * u, 2.2 * u, -0.1 * u); ctx.quadraticCurveTo(1.0 * u, 0.2 * u, -0.2 * u, 0.2 * u); ctx.quadraticCurveTo(-1.5 * u, 0.2 * u, -2.1 * u, -0.1 * u); ctx.closePath(); fi(ctx, "#f1ece0", o);
    ctx.save(); ctx.clip(); ctx.fillStyle = c; if (v === 0) ctx.fillRect(-2.2 * u, -0.25 * u, 4.5 * u, 0.14 * u); else if (v === 1) ctx.fillRect(-0.4 * u, -0.5 * u, 0.9 * u, 0.8 * u); else { ctx.fillRect(-2.2 * u, -0.5 * u, 1 * u, 1 * u); } ctx.restore();
    ctx.beginPath(); ctx.moveTo(-2.1 * u, -0.1 * u); ctx.quadraticCurveTo(0, -0.45 * u, 2.2 * u, -0.1 * u); ctx.quadraticCurveTo(1.0 * u, 0.2 * u, -0.2 * u, 0.2 * u); ctx.quadraticCurveTo(-1.5 * u, 0.2 * u, -2.1 * u, -0.1 * u); st(ctx, o);
    ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-2.4 * u, 0.2 * u); ctx.quadraticCurveTo(0, 0.45 * u, 2.4 * u, 0.2 * u); ctx.stroke();
    ctx.restore();
  };
  I.beach_buoy = {};
  T.beach_buoy = function (ctx, o) {
    var u = o.r, c = hs(o.h, 60, 62);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-0.6 * u, 0); ctx.quadraticCurveTo(-0.7 * u, -0.9 * u, -0.3 * u, -1.2 * u); ctx.lineTo(0.3 * u, -1.2 * u); ctx.quadraticCurveTo(0.7 * u, -0.9 * u, 0.6 * u, 0); ctx.closePath(); fi(ctx, "#f4f1e8", o);
    ctx.save(); ctx.clip(); ctx.fillStyle = c; ctx.fillRect(-1 * u, -0.9 * u, 2 * u, 0.3 * u); ctx.fillRect(-1 * u, -0.3 * u, 2 * u, 0.3 * u); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-0.6 * u, 0); ctx.quadraticCurveTo(-0.7 * u, -0.9 * u, -0.3 * u, -1.2 * u); ctx.lineTo(0.3 * u, -1.2 * u); ctx.quadraticCurveTo(0.7 * u, -0.9 * u, 0.6 * u, 0); st(ctx, o);
    line(ctx, 0, -1.2 * u, 0, -1.9 * u, o); poly(ctx, [[0, -1.9 * u], [0.6 * u, -1.75 * u], [0, -1.6 * u]]); fi(ctx, c, o);
    ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-1 * u, 0.04 * u); ctx.quadraticCurveTo(0, 0.25 * u, 1 * u, 0.04 * u); ctx.stroke();
    ctx.restore();
  };
  I.beach_gull = {};
  T.beach_gull = function (ctx, o) {
    var u = o.r, v = o.v | 0;
    ctx.save();
    if (v === 1) {   // 날아가는
      ctx.beginPath(); ctx.moveTo(-1.6 * u, -0.5 * u); ctx.quadraticCurveTo(-0.9 * u, -1.1 * u, -0.1 * u, -0.25 * u); ctx.quadraticCurveTo(0.9 * u, -1.1 * u, 1.7 * u, -0.5 * u); ctx.quadraticCurveTo(0.9 * u, -0.7 * u, 0, -0.1 * u); ctx.quadraticCurveTo(-0.9 * u, -0.7 * u, -1.6 * u, -0.5 * u); fi(ctx, "#f7f6f1", o, 0.05);
      ell(ctx, 0, -0.15 * u, 0.4 * u, 0.2 * u); fi(ctx, "#f7f6f1", o, 0.05);
      poly(ctx, [[0.35 * u, -0.2 * u], [0.65 * u, -0.15 * u], [0.35 * u, -0.1 * u]]); fi(ctx, "#e9b94d", o, 0.04);
    } else {
      line(ctx, -0.12 * u, -0.5 * u, -0.12 * u, 0, o, 0.03); line(ctx, 0.12 * u, -0.5 * u, 0.12 * u, 0, o, 0.03);
      ctx.beginPath(); ctx.moveTo(-0.9 * u, -0.85 * u); ctx.quadraticCurveTo(-0.5 * u, -0.4 * u, 0.2 * u, -0.5 * u); ctx.quadraticCurveTo(0.6 * u, -0.6 * u, 0.65 * u, -1.0 * u); ctx.quadraticCurveTo(0.5 * u, -1.1 * u, 0.2 * u, -1.0 * u); ctx.quadraticCurveTo(-0.3 * u, -1.0 * u, -0.9 * u, -0.85 * u); fi(ctx, "#f7f6f1", o);
      ctx.beginPath(); ctx.moveTo(-0.9 * u, -0.85 * u); ctx.quadraticCurveTo(-0.4 * u, -0.8 * u, 0.1 * u, -0.7 * u); ctx.quadraticCurveTo(-0.3 * u, -0.55 * u, -0.7 * u, -0.7 * u); fi(ctx, hs(o.h, 8, 70), o, 0.03);
      circ(ctx, 0.6 * u, -1.15 * u, 0.28 * u); fi(ctx, "#f7f6f1", o);
      poly(ctx, [[0.8 * u, -1.2 * u], [1.15 * u, -1.1 * u], [0.82 * u, -1.0 * u]]); fi(ctx, "#e9b94d", o, 0.03);
      circ(ctx, 0.62 * u, -1.2 * u, 0.04 * u); ctx.fillStyle = INK; ctx.fill();
    }
    ctx.restore();
  };
  I.beach_kite = {};
  T.beach_kite = function (ctx, o) {
    var u = o.r, c = hs(o.h, 60, 66), c2 = hs(o.h + 140, 55, 70);
    ctx.save(); ctx.rotate(((o.k | 0) % 5 - 2) * 0.12);
    ctx.beginPath(); ctx.moveTo(0, -1.2 * u); ctx.quadraticCurveTo(0.75 * u, -0.2 * u, 0, 1.3 * u); ctx.quadraticCurveTo(-0.75 * u, -0.2 * u, 0, -1.2 * u);
    ctx.save(); ctx.clip(); ctx.fillStyle = c; ctx.fillRect(-1 * u, -1.5 * u, 2 * u, 3 * u); ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(0, -1.2 * u); ctx.lineTo(0.8 * u, -0.2 * u); ctx.lineTo(0, -0.2 * u); ctx.moveTo(0, 1.3 * u); ctx.lineTo(-0.8 * u, -0.2 * u); ctx.lineTo(0, -0.2 * u); ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(0, -1.2 * u); ctx.quadraticCurveTo(0.75 * u, -0.2 * u, 0, 1.3 * u); ctx.quadraticCurveTo(-0.75 * u, -0.2 * u, 0, -1.2 * u); st(ctx, o, 0.05);
    line(ctx, 0, -1.2 * u, 0, 1.3 * u, o, 0.03); line(ctx, -0.55 * u, -0.2 * u, 0.55 * u, -0.2 * u, o, 0.03);
    ctx.beginPath(); ctx.moveTo(0, 1.3 * u); for (var i = 1; i <= 6; i++) ctx.quadraticCurveTo((i % 2 ? 0.3 : -0.3) * u, (1.3 + i * 0.35 - 0.17) * u, 0, (1.3 + i * 0.35) * u); ctx.strokeStyle = c2; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  };

  // ---------- 모래사장 소품 ----------
  I.beach_umbrella = {};
  T.beach_umbrella = function (ctx, o) {
    var u = o.r, v = o.v | 0, tilt = (((o.k | 0) % 7) - 3) * 0.035;
    var pal;
    if (v === 0) pal = [hs(o.h, 58, 62), hs(o.h + 50, 70, 72), hs(o.h + 190, 45, 64), hs(o.h + 50, 70, 72)];
    else if (v === 1) pal = [hs(o.h, 60, 62), "#f6f1e4"];
    else if (v === 2) pal = [hs(o.h, 55, 66), hs(o.h, 55, 78)];
    else pal = [hs(o.h, 40, 78), hs(o.h + 40, 45, 80), hs(o.h + 120, 40, 78), hs(o.h + 200, 40, 80), hs(o.h + 280, 40, 80)];
    shadow(ctx, 1.1 * u, 0.15 * u, 0.18);
    ctx.save(); ctx.rotate(tilt);
    ctx.fillStyle = "#e6dfcf"; ctx.fillRect(-0.045 * u, -2.7 * u, 0.09 * u, 2.7 * u); ctx.strokeStyle = INK; ctx.lineWidth = lwf(o, 0.03); ctx.strokeRect(-0.045 * u, -2.7 * u, 0.09 * u, 2.7 * u);
    var R = 1.65 * u, cy = -2.3 * u, top = -3.15 * u, n = 8;
    function dome() {
      ctx.beginPath(); ctx.moveTo(-R, cy); ctx.quadraticCurveTo(0, 2 * top - cy, R, cy);
      for (var i = n; i > 0; i--) { var xa = -R + (2 * R) * i / n, xb = -R + (2 * R) * (i - 1) / n; ctx.quadraticCurveTo((xa + xb) / 2, cy + 0.34 * u, xb, cy); }
      ctx.closePath();
    }
    dome(); ctx.fillStyle = pal[0]; ctx.fill();
    ctx.save(); dome(); ctx.clip();
    for (var i2 = 0; i2 < n; i2++) {
      var xa = -R + (2 * R) * i2 / n, xb = -R + (2 * R) * (i2 + 1) / n; ctx.fillStyle = pal[i2 % pal.length];
      ctx.beginPath(); ctx.moveTo(0, top); ctx.lineTo(xa * 1.4, cy + 0.6 * u + (top - cy) * 0.0); ctx.lineTo(xb * 1.4, cy + 0.6 * u); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = "rgba(0,0,0,.07)"; ctx.beginPath(); ctx.moveTo(0, top); ctx.lineTo(R * 1.4, cy + 0.6 * u); ctx.lineTo(R * 0.15, cy + 0.6 * u); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = lwf(o, 0.022); ctx.beginPath(); for (var k = 1; k < n; k++) { ctx.moveTo(0, top); ctx.lineTo((-R + 2 * R * k / n) * 1.0, cy + 0.12 * u); } ctx.stroke();
    dome(); st(ctx, o, 0.04);
    circ(ctx, 0, top - 0.04 * u, 0.07 * u); fi(ctx, "#e6dfcf", o, 0.03);
    ctx.restore();
  };
  I.beach_towel = {};
  T.beach_towel = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 50, 70), c2 = hs(o.h + 50, 55, 78);
    ctx.save();
    var P = [[-1.35 * u, -0.62 * u], [1.25 * u, -0.62 * u], [1.7 * u, 0], [-1.8 * u, 0]];
    poly(ctx, P); ctx.fillStyle = c; ctx.fill();
    ctx.save(); poly(ctx, P); ctx.clip();
    if (v === 0) { ctx.fillStyle = c2; for (var i = 0; i < 4; i++) ctx.fillRect(-2 * u, (-0.62 + i * 0.3) * u, 4 * u, 0.15 * u); }
    else if (v === 1) { ctx.fillStyle = c2; ctx.fillRect(-2 * u, -0.62 * u, 0.5 * u, 0.7 * u); ctx.fillRect(1.0 * u, -0.62 * u, 1 * u, 0.7 * u); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(-1.5 * u, -0.62 * u, 0.12 * u, 0.7 * u); }
    else if (v === 2) { ctx.fillStyle = c2; for (var a = 0; a < 7; a++) for (var b = 0; b < 3; b++) if ((a + b) % 2) ctx.fillRect((-2 + a * 0.55) * u, (-0.66 + b * 0.26) * u, 0.55 * u, 0.26 * u); }
    else { ctx.fillStyle = c2; for (a = 0; a < 8; a++) for (b = 0; b < 3; b++) { circ(ctx, (-1.5 + a * 0.45 + (b % 2) * 0.22) * u, (-0.5 + b * 0.22) * u, 0.07 * u); ctx.fill(); } }
    ctx.restore(); poly(ctx, P); st(ctx, o);
    ctx.restore();
  };
  I.beach_cooler = {};
  T.beach_cooler = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 55, 60);
    shadow(ctx, 1.1 * u, 0.14 * u, 0.2);
    ctx.save();
    if (v === 2) { ctx.beginPath(); ctx.moveTo(-0.7 * u, -1.5 * u); ctx.arc(0, -1.5 * u, 0.7 * u, PI, 0); ctx.stroke(); ctx.lineWidth = lwf(o); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0, -1.15 * u, 0.5 * u, PI, 0); ctx.lineWidth = lwf(o, 0.1); ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = lwf(o, 0.05); ctx.strokeStyle = "#f4f1e6"; ctx.stroke();
    var H = v === 2 ? 1.5 : 1.1;
    ctx.beginPath(); ctx.moveTo(-0.95 * u, -H * u); ctx.lineTo(0.95 * u, -H * u); ctx.lineTo(0.85 * u, 0); ctx.lineTo(-0.85 * u, 0); ctx.closePath(); fi(ctx, v === 1 ? "#f3f0e6" : c, o);
    ctx.beginPath(); ctx.moveTo(-1.05 * u, -H * u); ctx.lineTo(1.05 * u, -H * u); ctx.lineTo(1.0 * u, (-H + 0.32) * u); ctx.lineTo(-1.0 * u, (-H + 0.32) * u); ctx.closePath(); fi(ctx, v === 1 ? c : "#f3f0e6", o);
    ctx.fillStyle = "#d9d3c0"; ctx.fillRect(-0.12 * u, (-H + 0.1) * u, 0.24 * u, 0.14 * u); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(-0.12 * u, (-H + 0.1) * u, 0.24 * u, 0.14 * u);
    if (v === 0) { ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(-0.5 * u, -0.7 * u, 1 * u, 0.12 * u); }
    if (v === 3) { circ(ctx, 0, -0.5 * u, 0.2 * u); fi(ctx, hs(o.h + 120, 50, 80), o, 0.03); }
    ctx.restore();
  };
  I.beach_bag = {};
  T.beach_bag = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 55, 62), c2 = hs(o.h + 160, 50, 78);
    shadow(ctx, 0.9 * u, 0.12 * u, 0.2);
    ctx.save();
    ctx.beginPath(); ctx.moveTo(-0.45 * u, -1.35 * u); ctx.quadraticCurveTo(-0.4 * u, -2.2 * u, 0, -2.2 * u); ctx.quadraticCurveTo(0.4 * u, -2.2 * u, 0.45 * u, -1.35 * u); st(ctx, o, 0.04);
    if (v === 2) { ell(ctx, 0, -0.65 * u, 0.95 * u, 0.65 * u); fi(ctx, "#cda26b", o); ctx.save(); ell(ctx, 0, -0.65 * u, 0.95 * u, 0.65 * u); ctx.clip(); ctx.strokeStyle = "rgba(90,60,25,.5)"; ctx.lineWidth = 1; for (var i = -5; i < 6; i++) { ctx.beginPath(); ctx.moveTo(i * 0.2 * u, -1.4 * u); ctx.lineTo(i * 0.2 * u, 0); ctx.stroke(); } for (i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-1 * u, (-1.1 + i * 0.3) * u); ctx.lineTo(u, (-1.1 + i * 0.3) * u); ctx.stroke(); } ctx.restore(); ell(ctx, 0, -0.65 * u, 0.95 * u, 0.65 * u); st(ctx, o);
      ctx.fillStyle = c; ctx.fillRect(-0.95 * u, -0.95 * u, 1.9 * u, 0.12 * u); }
    else {
      ctx.beginPath(); ctx.moveTo(-0.9 * u, -1.4 * u); ctx.lineTo(0.9 * u, -1.4 * u); ctx.lineTo(0.75 * u, 0); ctx.lineTo(-0.75 * u, 0); ctx.closePath(); ctx.fillStyle = c; ctx.fill();
      ctx.save(); ctx.clip();
      if (v === 0) { ctx.fillStyle = c2; for (i = 0; i < 6; i += 2) ctx.fillRect((-0.9 + i * 0.3) * u, -1.5 * u, 0.3 * u, 1.6 * u); }
      else if (v === 1) { ctx.fillStyle = "#f4f0e2"; ctx.fillRect(-1 * u, -1.4 * u, 2 * u, 0.35 * u); ctx.fillStyle = c2; ctx.fillRect(-0.5 * u, -0.75 * u, 1 * u, 0.55 * u); }
      else { ctx.fillStyle = c2; for (i = 0; i < 6; i++) { circ(ctx, (-0.6 + (i % 3) * 0.6) * u, (-1.0 + Math.floor(i / 3) * 0.6) * u, 0.15 * u); ctx.fill(); } }
      ctx.restore();
      ctx.beginPath(); ctx.moveTo(-0.9 * u, -1.4 * u); ctx.lineTo(0.9 * u, -1.4 * u); ctx.lineTo(0.75 * u, 0); ctx.lineTo(-0.75 * u, 0); ctx.closePath(); st(ctx, o);
    }
    ctx.restore();
  };
  I.beach_tube = {};
  T.beach_tube = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 60, 66), c2 = v === 3 ? "#f6f2e6" : hs(o.h + 160, 50, 82);
    shadow(ctx, 1.2 * u, 0.2 * u, 0.15);
    ctx.save(); ctx.translate(0, -0.45 * u);
    function ring() { ctx.beginPath(); ctx.ellipse(0, 0, 1.25 * u, 0.5 * u, 0, 0, 6.2832); ctx.moveTo(0.62 * u, 0); ctx.ellipse(0, -0.02 * u, 0.62 * u, 0.2 * u, 0, 0, 6.2832, true); }
    ctx.fillStyle = c; ring(); ctx.fill("evenodd");
    ctx.save(); ring(); ctx.clip("evenodd");
    ctx.fillStyle = c2;
    var nn = v === 2 ? 0 : 6;
    for (var i = 0; i < nn; i++) { var a0 = i * PI / 3, a1 = a0 + PI / 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a0) * 2 * u, Math.sin(a0) * u); ctx.lineTo(Math.cos(a1) * 2 * u, Math.sin(a1) * u); ctx.closePath(); ctx.fill(); }
    if (v === 2) { ctx.fillStyle = "#fbe8f0"; ring(); ctx.fill("evenodd"); for (i = 0; i < 14; i++) { ctx.fillStyle = hs(i * 50, 60, 60); var aa = i * 1.7; ctx.fillRect(Math.cos(aa) * 0.95 * u * (i % 2 ? 1 : 0.85), Math.sin(aa) * 0.36 * u, 0.1 * u, 0.04 * u); } }
    ctx.restore();
    ring(); ctx.lineWidth = lwf(o); ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
  };
  I.beach_board = {};
  T.beach_board = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 60, 62), tilt = (((o.k | 0) % 5) - 2) * 0.03;
    ctx.save(); ctx.rotate(tilt);
    function shp() { ctx.beginPath(); ctx.moveTo(0, -3.0 * u); ctx.bezierCurveTo(0.55 * u, -2.4 * u, 0.5 * u, -0.8 * u, 0.4 * u, 0); ctx.lineTo(-0.4 * u, 0); ctx.bezierCurveTo(-0.5 * u, -0.8 * u, -0.55 * u, -2.4 * u, 0, -3.0 * u); ctx.closePath(); }
    shp(); ctx.fillStyle = v === 3 ? "#f6f2e6" : c; ctx.fill();
    ctx.save(); shp(); ctx.clip();
    if (v === 0) { ctx.fillStyle = "#f6f2e6"; ctx.fillRect(-0.12 * u, -3.2 * u, 0.24 * u, 3.3 * u); }
    else if (v === 1) { ctx.fillStyle = hs(o.h + 120, 50, 72); ctx.beginPath(); ctx.moveTo(-0.7 * u, -2.0 * u); ctx.quadraticCurveTo(0, -1.4 * u, 0.7 * u, -2.2 * u); ctx.lineTo(0.7 * u, -1.0 * u); ctx.quadraticCurveTo(0, -0.4 * u, -0.7 * u, -1.1 * u); ctx.fill(); }
    else if (v === 2) { ctx.fillStyle = "#f6f2e6"; for (var i = 0; i < 6; i++) { circ(ctx, ((i % 2) - 0.5) * 0.4 * u, (-0.6 - i * 0.4) * u, 0.1 * u); ctx.fill(); } }
    else { ctx.fillStyle = c; ctx.fillRect(-1 * u, -3.2 * u, 2 * u, 1 * u); ctx.fillRect(-1 * u, -0.5 * u, 2 * u, 0.6 * u); }
    ctx.restore(); shp(); st(ctx, o);
    ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -2.9 * u); ctx.lineTo(0, -0.1 * u); ctx.stroke();
    ctx.restore();
  };
  I.beach_castle = {};
  T.beach_castle = function (ctx, o) {
    var u = o.r, v = o.v | 0, sand = hs(38, 48, 76), dk = hs(36, 45, 66), fc = hs(o.h, 65, 58);
    shadow(ctx, 1.7 * u, 0.2 * u, 0.2);
    ctx.save(); ctx.lineJoin = "round";
    function tower(x, w, hh, cone) {
      ctx.beginPath(); ctx.moveTo(x - w / 2, 0); ctx.lineTo(x - w / 2, -hh); ctx.lineTo(x + w / 2, -hh); ctx.lineTo(x + w / 2, 0); ctx.closePath(); fi(ctx, sand, o);
      ctx.fillStyle = dk; ctx.fillRect(x + w * 0.15, -hh, w * 0.35, hh);
      ctx.strokeStyle = INK; ctx.lineWidth = lwf(o); ctx.beginPath(); ctx.moveTo(x + w * 0.15, -hh); ctx.lineTo(x + w * 0.15, 0); ctx.stroke(); ctx.strokeRect(x - w / 2, -hh, w, hh);
      if (cone) { ctx.beginPath(); ctx.moveTo(x - w * 0.6, -hh); ctx.lineTo(x, -hh - w * 1.1); ctx.lineTo(x + w * 0.6, -hh); ctx.closePath(); fi(ctx, sand, o); }
      else { var m = Math.round(w / (0.22 * u)); for (var i = 0; i < 3; i++) { ctx.fillStyle = sand; ctx.fillRect(x - w / 2 + i * w / 3 + w * 0.03, -hh - 0.2 * u, w / 3 * 0.55, 0.2 * u); ctx.strokeRect(x - w / 2 + i * w / 3 + w * 0.03, -hh - 0.2 * u, w / 3 * 0.55, 0.2 * u); } }
    }
    function flag(x, y, big) { line(ctx, x, y, x, y - 0.9 * u, o, 0.03); poly(ctx, [[x, y - 0.9 * u], [x + 0.5 * u * big, y - 0.75 * u], [x, y - 0.6 * u]]); fi(ctx, fc, o, 0.03); }
    if (v === 0) { tower(-1.2 * u, 0.7 * u, 1.3 * u, 1); tower(1.2 * u, 0.7 * u, 1.3 * u, 1); ctx.beginPath(); ctx.rect(-1.0 * u, -1.0 * u, 2.0 * u, 1.0 * u); fi(ctx, sand, o); tower(0, 1.1 * u, 2.2 * u, 1); flag(0, -2.2 * u - 1.2 * u, 1); flag(-1.2 * u, -1.3 * u - 0.77 * u, 0.8); flag(1.2 * u, -1.3 * u - 0.77 * u, 0.8); }
    else if (v === 1) { ctx.beginPath(); ctx.rect(-1.6 * u, -0.9 * u, 3.2 * u, 0.9 * u); fi(ctx, sand, o); tower(-1.5 * u, 0.8 * u, 1.7 * u, 0); tower(1.5 * u, 0.8 * u, 1.7 * u, 0); tower(0, 1.0 * u, 2.0 * u, 0); flag(0, -2.4 * u, 1); }
    else if (v === 2) { poly(ctx, [[-1.7 * u, 0], [-1.2 * u, -0.8 * u], [1.2 * u, -0.8 * u], [1.7 * u, 0]]); fi(ctx, sand, o); poly(ctx, [[-1.1 * u, -0.8 * u], [-0.7 * u, -1.5 * u], [0.7 * u, -1.5 * u], [1.1 * u, -0.8 * u]]); fi(ctx, sand, o); tower(0, 0.9 * u, 2.3 * u, 1); flag(0, -2.3 * u - 1.0 * u, 1); }
    else { ctx.beginPath(); ctx.rect(-1.3 * u, -1.2 * u, 2.6 * u, 1.2 * u); fi(ctx, sand, o); tower(-1.3 * u, 0.7 * u, 1.9 * u, 1); tower(1.3 * u, 0.7 * u, 1.9 * u, 1); tower(0, 1.0 * u, 2.0 * u, 0); flag(-1.3 * u, -1.9 * u - 0.77 * u, 1); flag(1.3 * u, -1.9 * u - 0.77 * u, 1); }
    // 문 + 창
    ctx.beginPath(); ctx.moveTo(-0.25 * u, 0); ctx.lineTo(-0.25 * u, -0.45 * u); ctx.arc(0, -0.45 * u, 0.25 * u, PI, 0); ctx.lineTo(0.25 * u, 0); ctx.closePath(); fi(ctx, "#8d7351", o, 0.03);
    for (var s = 0; s < 3; s++) { var wx = (s - 1) * 0.85 * u; if (v === 0 && s === 1) continue; ctx.beginPath(); ctx.moveTo(wx - 0.07 * u, -1.5 * u); ctx.arc(wx, -1.5 * u, 0.07 * u, PI, 0); ctx.lineTo(wx + 0.07 * u, -1.25 * u); ctx.lineTo(wx - 0.07 * u, -1.25 * u); ctx.closePath(); ctx.fillStyle = "#8d7351"; ctx.fill(); }
    ctx.restore();
  };
  I.beach_net = {};
  T.beach_net = function (ctx, o) {
    var u = o.r, c = hs(o.h, 40, 60);
    ctx.save();
    // 그물
    var L = -1.9 * u, R = 1.8 * u;
    ctx.beginPath(); ctx.moveTo(L, -3.7 * u); ctx.lineTo(R, -3.1 * u); ctx.lineTo(R, -2.0 * u); ctx.lineTo(L, -2.5 * u); ctx.closePath(); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fill();
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(43,33,24,.7)"; ctx.lineWidth = 0.8;
    for (var i = 0; i <= 28; i++) { var t = i / 28, x = L + (R - L) * t, y0 = -3.7 * u + 0.6 * u * t; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + 1.3 * u); ctx.stroke(); }
    for (i = 0; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(L, -3.7 * u + i * 0.2 * u); ctx.lineTo(R, -3.1 * u + i * 0.2 * u); ctx.stroke(); }
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(L, -3.7 * u); ctx.lineTo(R, -3.1 * u); ctx.strokeStyle = "#f6f2e6"; ctx.lineWidth = lwf(o, 0.1); ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(L, -2.5 * u); ctx.lineTo(R, -2.0 * u); ctx.lineWidth = lwf(o, 0.06); ctx.strokeStyle = "#f6f2e6"; ctx.stroke();
    // 기둥
    ctx.fillStyle = "#d9cfbb"; ctx.fillRect(L - 0.07 * u, -3.9 * u, 0.14 * u, 3.9 * u); ctx.strokeStyle = INK; ctx.lineWidth = lwf(o); ctx.strokeRect(L - 0.07 * u, -3.9 * u, 0.14 * u, 3.9 * u);
    ctx.fillStyle = "#d9cfbb"; ctx.fillRect(R - 0.055 * u, -3.3 * u, 0.11 * u, 3.3 * u); ctx.strokeRect(R - 0.055 * u, -3.3 * u, 0.11 * u, 3.3 * u);
    ctx.fillStyle = c; ctx.fillRect(L - 0.07 * u, -1.0 * u, 0.14 * u, 0.5 * u); ctx.strokeRect(L - 0.07 * u, -1.0 * u, 0.14 * u, 0.5 * u);
    ctx.restore();
  };
  I.beach_ball = {};
  T.beach_ball = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 62, 62), c2 = hs(o.h + 55, 70, 70);
    ctx.save(); ctx.translate(0, -u); ctx.rotate(((o.k | 0) % 12) * 0.5);
    circ(ctx, 0, 0, u); ctx.fillStyle = "#f6f3ea"; ctx.fill();
    ctx.save(); circ(ctx, 0, 0, u); ctx.clip();
    if (v === 0) { for (var i = 0; i < 6; i++) { ctx.fillStyle = i % 3 === 0 ? c : i % 3 === 1 ? c2 : "#f6f3ea"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, u * 1.2, i * PI / 3, (i + 1) * PI / 3); ctx.closePath(); ctx.fill(); } }
    else if (v === 1) { ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(-1.2 * u, -0.5 * u); ctx.quadraticCurveTo(0, -0.1 * u, 1.2 * u, -0.7 * u); ctx.lineTo(1.2 * u, -0.35 * u); ctx.quadraticCurveTo(0, 0.1 * u, -1.2 * u, -0.1 * u); ctx.fill(); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-1.2 * u, 0.4 * u); ctx.quadraticCurveTo(0, 0.8 * u, 1.2 * u, 0.2 * u); ctx.lineTo(1.2 * u, 0.55 * u); ctx.quadraticCurveTo(0, 1.1 * u, -1.2 * u, 0.75 * u); ctx.fill(); }
    else { ctx.fillStyle = c; ctx.fillRect(-u, -u, 2 * u, 2 * u); ctx.fillStyle = "#f6f3ea"; ctx.fillRect(-u, -0.2 * u, 2 * u, 0.4 * u); }
    ctx.fillStyle = "rgba(0,0,0,.07)"; ctx.beginPath(); ctx.arc(0.3 * u, 0.3 * u, 1.3 * u, 0, 6.3); ctx.arc(0, 0, u * 0.8, 0, 6.3, true); ctx.fill();
    ctx.restore(); circ(ctx, 0, 0, u); st(ctx, o, 0.07);
    ctx.restore();
  };
  I.beach_tower = {};
  T.beach_tower = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 55, 62), wood = hs(32, 30, 68), wd = hs(30, 25, 55);
    ctx.save(); ctx.lineJoin = "round";
    // 다리
    ctx.fillStyle = wood; ctx.strokeStyle = INK; ctx.lineWidth = lwf(o);
    [[-1.0, -0.9], [1.0, 0.9]].forEach(function (q) { ctx.beginPath(); ctx.moveTo(q[0] * u - 0.06 * u, -3.2 * u); ctx.lineTo(q[1] * u - 0.06 * u, 0); ctx.lineTo(q[1] * u + 0.06 * u, 0); ctx.lineTo(q[0] * u + 0.06 * u, -3.2 * u); ctx.closePath(); fi(ctx, wood, o); });
    ctx.beginPath(); ctx.moveTo(-0.95 * u, -0.5 * u); ctx.lineTo(0.95 * u, -2.4 * u); ctx.moveTo(0.95 * u, -0.5 * u); ctx.lineTo(-0.95 * u, -2.4 * u); ctx.strokeStyle = wd; ctx.lineWidth = lwf(o, 0.05); ctx.stroke();
    // 사다리
    ctx.strokeStyle = INK; ctx.lineWidth = lwf(o, 0.035);
    ctx.beginPath(); ctx.moveTo(-1.6 * u, 0); ctx.lineTo(-1.2 * u, -3.1 * u); ctx.moveTo(-1.2 * u, 0); ctx.lineTo(-1.05 * u, -3.1 * u); ctx.stroke();
    for (var i = 1; i < 8; i++) { var f = i / 8; line(ctx, (-1.6 + 0.4 * f * 0.0) * u + (-1.6 * (1 - f) + -1.2 * f) * u * 0 , -3.1 * u * f, -1.2 * u + 0.15 * u * f, -3.1 * u * f, o, 0.03); }
    // 바닥판
    ctx.beginPath(); ctx.rect(-1.5 * u, -3.35 * u, 3.0 * u, 0.2 * u); fi(ctx, wood, o);
    // 난간
    ctx.beginPath(); ctx.rect(-1.5 * u, -4.2 * u, 3.0 * u, 0.85 * u); ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = lwf(o, 0.03); ctx.stroke();
    for (i = 1; i < 8; i++) line(ctx, (-1.5 + i * 0.375) * u, -4.2 * u, (-1.5 + i * 0.375) * u, -3.35 * u, o, 0.025);
    // 오두막(뒤쪽)
    ctx.beginPath(); ctx.rect(0.2 * u, -5.5 * u, 1.35 * u, 1.3 * u); fi(ctx, "#f1eadb", o);
    ctx.fillStyle = c; ctx.fillRect(0.2 * u, -4.7 * u, 1.35 * u, 0.28 * u); ctx.strokeRect(0.2 * u, -4.7 * u, 1.35 * u, 0.28 * u);
    ctx.beginPath(); ctx.rect(0.5 * u, -5.25 * u, 0.75 * u, 0.4 * u); fi(ctx, "#a9ccd6", o, 0.03);
    // 지붕
    poly(ctx, [[0.0 * u, -5.5 * u], [1.75 * u, -5.5 * u], [1.6 * u, -5.8 * u], [0.15 * u, -5.8 * u]]); fi(ctx, c, o);
    ctx.beginPath(); ctx.rect(1.25 * u, -5.8 * u, 0.06 * u, 0.0); line(ctx, 1.5 * u, -5.8 * u, 1.5 * u, -6.6 * u, o, 0.03); poly(ctx, [[1.5 * u, -6.6 * u], [2.1 * u, -6.4 * u], [1.5 * u, -6.2 * u]]); fi(ctx, hs(o.h + 160, 70, 55), o, 0.03);
    ctx.restore();
  };
  I.beach_grill = {};
  T.beach_grill = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 45, 45), c2 = hs(o.h, 35, 32);
    shadow(ctx, 1.4 * u, 0.2 * u, 0.2);
    ctx.save(); ctx.lineJoin = "round";
    // 다리 + 바퀴
    line(ctx, -0.55 * u, -1.1 * u, -0.85 * u, 0, o, 0.06); line(ctx, 0.55 * u, -1.1 * u, 0.85 * u, 0, o, 0.06); line(ctx, 0.0, -1.1 * u, 0.1 * u, -0.1 * u, o, 0.05);
    circ(ctx, 0.85 * u, -0.17 * u, 0.17 * u); fi(ctx, "#3f3a34", o, 0.03);
    if (v === 2) { ctx.beginPath(); ctx.rect(-1.0 * u, -1.9 * u, 2.0 * u, 0.9 * u); fi(ctx, c, o); }
    else { ctx.beginPath(); ctx.moveTo(-1.0 * u, -1.65 * u); ctx.quadraticCurveTo(0, -0.7 * u, 1.0 * u, -1.65 * u); ctx.closePath(); fi(ctx, c, o); }
    // 석쇠 + 소시지
    ctx.beginPath(); ctx.ellipse(0, -1.7 * u, 1.05 * u, 0.2 * u, 0, 0, 6.3); fi(ctx, "#5a504a", o, 0.04);
    for (var i = 0; i < 5; i++) { ctx.save(); ctx.translate((-0.7 + i * 0.35) * u, -1.82 * u); ctx.rotate(0.3); ell(ctx, 0, 0, 0.2 * u, 0.08 * u); fi(ctx, i % 2 ? "#a6482f" : "#c15d3c", o, 0.025); ctx.restore(); }
    // 뚜껑(옆에 기대 놓음)
    ctx.save(); ctx.translate(1.25 * u, -0.6 * u); ctx.rotate(-0.15);
    ctx.beginPath(); ctx.moveTo(-0.5 * u, 0.5 * u); ctx.quadraticCurveTo(0, -0.55 * u, 0.5 * u, 0.5 * u); ctx.closePath(); fi(ctx, c2, o);
    circ(ctx, 0, -0.2 * u, 0.06 * u); fi(ctx, "#d9d3c0", o, 0.03); ctx.restore();
    if (v === 1) { ctx.fillStyle = hs(o.h + 160, 50, 66); ctx.fillRect(-0.9 * u, -1.35 * u, 0.3 * u, 0.12 * u); }
    // 연기
    ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 3; ctx.lineCap = "round";
    for (i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo((-0.4 + i * 0.4) * u, -1.95 * u); ctx.bezierCurveTo((-0.6 + i * 0.4) * u, -2.5 * u, (-0.2 + i * 0.4) * u, -2.9 * u, (-0.4 + i * 0.4) * u, -3.4 * u); ctx.stroke(); }
    ctx.strokeStyle = "rgba(43,33,24,.5)"; ctx.lineWidth = 0.9; for (i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo((-0.4 + i * 0.4) * u, -1.95 * u); ctx.bezierCurveTo((-0.6 + i * 0.4) * u, -2.5 * u, (-0.2 + i * 0.4) * u, -2.9 * u, (-0.4 + i * 0.4) * u, -3.4 * u); ctx.stroke(); }
    ctx.restore();
  };
  I.beach_puddle = {};
  T.beach_puddle = function (ctx, o) {
    var u = o.r, rnd1 = rnd(o.k);
    ctx.save();
    function blob(sc) { ctx.beginPath(); var n = 16; for (var i = 0; i <= n; i++) { var a = i / n * 6.2832, rr = 1 + Math.sin(a * 3 + 1) * 0.08 + Math.sin(a * 5) * 0.05; var x = Math.cos(a) * 2.8 * u * rr * sc, y = -1.0 * u + Math.sin(a) * 1.0 * u * rr * sc; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); }
    blob(1.12); ctx.fillStyle = hs(34, 40, 62, 0.8); ctx.fill();
    blob(1); ctx.fillStyle = hs(o.h, 35, 74); ctx.fill(); st(ctx, o, 0.03);
    ctx.save(); blob(1); ctx.clip(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.2; for (var i = 0; i < 7; i++) { var x0 = (rnd1() * 4.6 - 2.3) * u, y0 = (-1.6 + rnd1() * 1.2) * u; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + 0.3 * u, y0 - 0.06 * u, x0 + 0.6 * u, y0); ctx.stroke(); } ctx.restore();
    ctx.restore();
  };
  I.beach_fish = {};
  T.beach_fish = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 45, 64), tilt = (((o.k | 0) % 7) - 3) * 0.12;
    ctx.save(); ctx.translate(0, -0.5 * u); ctx.rotate(tilt);
    ctx.beginPath(); ctx.moveTo(-0.9 * u, 0); ctx.lineTo(-1.5 * u, -0.5 * u); ctx.lineTo(-1.4 * u, 0.5 * u); ctx.closePath(); fi(ctx, hs(o.h + 20, 50, 56), o, 0.05);
    ctx.beginPath(); ctx.moveTo(-0.3 * u, -0.55 * u); ctx.lineTo(0.1 * u, -0.95 * u); ctx.lineTo(0.4 * u, -0.5 * u); ctx.closePath(); fi(ctx, hs(o.h + 20, 50, 56), o, 0.05);
    ell(ctx, 0, 0, 1.0 * u, 0.58 * u); fi(ctx, c, o, 0.05);
    ctx.save(); ell(ctx, 0, 0, 1.0 * u, 0.58 * u); ctx.clip();
    ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.beginPath(); ctx.ellipse(0, 0.35 * u, 1.0 * u, 0.3 * u, 0, 0, 6.3); ctx.fill();
    if (v === 1) { ctx.fillStyle = hs(o.h + 160, 50, 40, 0.7); for (var i = 0; i < 3; i++) ctx.fillRect((-0.5 + i * 0.4) * u, -0.7 * u, 0.12 * u, 1.4 * u); }
    else if (v === 2) { ctx.fillStyle = hs(o.h + 160, 50, 40, 0.6); for (i = 0; i < 5; i++) { circ(ctx, (-0.5 + (i % 3) * 0.4) * u, (-0.15 + (i % 2) * 0.3) * u, 0.07 * u); ctx.fill(); } }
    ctx.restore(); ell(ctx, 0, 0, 1.0 * u, 0.58 * u); st(ctx, o, 0.05);
    circ(ctx, 0.55 * u, -0.12 * u, 0.1 * u); ctx.fillStyle = "#fff"; ctx.fill(); st(ctx, o, 0.03); circ(ctx, 0.57 * u, -0.12 * u, 0.045 * u); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.arc(0.1 * u, 0, 0.45 * u, -0.5, 0.5); ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "rgba(255,255,255,.95)"; for (var j = 0; j < 4; j++) { circ(ctx, (-0.5 + j * 0.35) * u, (-1.5 - (j % 2) * 0.4) * u, 0.1 * u); ctx.fill(); }
  };
  I.beach_buried = {};
  T.beach_buried = function (ctx, o) {
    var u = o.r, v = o.v | 0, sk = skin(o.k), hc = hair(o.k), sand = hs(38, 45, 74);
    ctx.save();
    // 모래 더미
    ctx.beginPath(); ctx.moveTo(-1.2 * u, 0); ctx.bezierCurveTo(-1.2 * u, -0.8 * u, -0.5 * u, -1.0 * u, 0.2 * u, -0.9 * u); ctx.bezierCurveTo(1.2 * u, -1.5 * u, 2.4 * u, -1.3 * u, 3.0 * u, -0.2 * u); ctx.lineTo(3.2 * u, 0); ctx.closePath(); fi(ctx, sand, o);
    ctx.fillStyle = "rgba(150,115,60,.2)"; ctx.beginPath(); ctx.moveTo(1.2 * u, -1.3 * u); ctx.bezierCurveTo(2.0 * u, -1.4 * u, 2.7 * u, -1.0 * u, 3.0 * u, -0.2 * u); ctx.lineTo(1.5 * u, -0.3 * u); ctx.fill();
    // 머리
    circ(ctx, -0.4 * u, -0.95 * u, 0.48 * u); fi(ctx, sk, o);
    ctx.beginPath(); ctx.arc(-0.4 * u, -1.0 * u, 0.5 * u, PI * 1.05, PI * 1.95); ctx.closePath(); fi(ctx, hc, o, 0.03);
    if (v === 0) { ctx.beginPath(); ctx.ellipse(-0.4 * u, -1.35 * u, 0.85 * u, 0.2 * u, 0, 0, 6.3); fi(ctx, hs(o.h, 50, 72), o); ctx.beginPath(); ctx.arc(-0.4 * u, -1.38 * u, 0.4 * u, PI, 0); ctx.closePath(); fi(ctx, hs(o.h, 50, 72), o); }
    if (v === 1) { for (var i = 0; i < 2; i++) { ell(ctx, (-0.62 + i * 0.4) * u, -0.9 * u, 0.17 * u, 0.12 * u); fi(ctx, hs(o.h, 60, 60, 0.7), o, 0.03); } line(ctx, -0.45 * u, -0.9 * u, -0.38 * u, -0.9 * u, o, 0.03); }
    if (v === 2) { ctx.beginPath(); ctx.moveTo(-0.9 * u, -1.0 * u); ctx.quadraticCurveTo(-0.4 * u, -1.8 * u, 0.1 * u, -1.0 * u); ctx.closePath(); fi(ctx, hs(o.h, 60, 60), o); }
    if (v === 3) { ctx.fillStyle = hs(o.h, 60, 66); ctx.fillRect(-0.88 * u, -1.28 * u, 0.96 * u, 0.2 * u); }
    if (v !== 1) { ctx.fillStyle = INK; circ(ctx, -0.22 * u, -0.9 * u, 0.045 * u); ctx.fill(); circ(ctx, -0.58 * u, -0.9 * u, 0.045 * u); ctx.fill(); }
    ctx.beginPath(); ctx.arc(-0.4 * u, -0.72 * u, 0.12 * u, 0.2, PI - 0.2); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
    // 발끝
    ctx.beginPath(); ctx.moveTo(2.2 * u, -0.9 * u); ctx.quadraticCurveTo(2.3 * u, -1.3 * u, 2.45 * u, -0.9 * u); ctx.closePath(); fi(ctx, sk, o, 0.03);
    ctx.restore();
  };
  I.beach_star = {};
  T.beach_star = function (ctx, o) {
    var u = o.r, c = hs(o.h, 65, 62);
    ctx.save(); ctx.rotate(((o.k | 0) % 10) * 0.3);
    ctx.beginPath(); for (var i = 0; i < 10; i++) { var a = -PI / 2 + i * PI / 5, rr = i % 2 ? 0.45 * u : 1.2 * u; i ? ctx.lineTo(Math.cos(a) * rr, -u * 0.4 + Math.sin(a) * rr * 0.75) : ctx.moveTo(Math.cos(a) * rr, -u * 0.4 + Math.sin(a) * rr * 0.75); } ctx.closePath(); fi(ctx, c, o, 0.07);
    ctx.fillStyle = "rgba(255,255,255,.7)"; for (i = 0; i < 5; i++) { var a2 = -PI / 2 + i * 2 * PI / 5; circ(ctx, Math.cos(a2) * 0.6 * u, -u * 0.4 + Math.sin(a2) * 0.45 * u, 0.07 * u); ctx.fill(); }
    ctx.restore();
  };
  I.beach_shell = {};
  T.beach_shell = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 50, 82), c2 = hs(o.h, 45, 68);
    ctx.save(); ctx.translate(0, -0.1 * u); ctx.rotate(((o.k | 0) % 7 - 3) * 0.1);
    if (v === 0) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-1.3 * u, -0.3 * u, -1.1 * u, -1.4 * u, 0, -1.3 * u); ctx.bezierCurveTo(1.1 * u, -1.4 * u, 1.3 * u, -0.3 * u, 0, 0); fi(ctx, c, o, 0.08); for (var i = -2; i <= 2; i++) line(ctx, 0, 0, i * 0.4 * u, -1.15 * u, o, 0.04); ctx.fillStyle = c2; ctx.fillRect(-0.3 * u, 0.0, 0.6 * u, 0.2 * u); ctx.strokeRect(-0.3 * u, 0.0, 0.6 * u, 0.2 * u); }
    else if (v === 1) { ctx.beginPath(); ctx.moveTo(-1.0 * u, 0); ctx.bezierCurveTo(-1.2 * u, -1.2 * u, 0.4 * u, -1.5 * u, 1.0 * u, -0.8 * u); ctx.bezierCurveTo(1.3 * u, -0.3 * u, 0.8 * u, 0, 0.5 * u, 0); closeFill(); ctx.beginPath(); ctx.arc(0.1 * u, -0.6 * u, 0.4 * u, 0, 5); st(ctx, o, 0.05); ctx.beginPath(); ctx.arc(0.1 * u, -0.6 * u, 0.2 * u, 0, 4); st(ctx, o, 0.05); }
    else if (v === 2) { poly(ctx, [[-0.2 * u, 0], [-0.9 * u, -0.7 * u], [0, -1.7 * u], [0.9 * u, -0.7 * u], [0.2 * u, 0]]); fi(ctx, c, o, 0.07); for (i = 1; i < 4; i++) line(ctx, -0.7 * u + i * 0.1 * u, -0.4 * u - i * 0.3 * u, 0.7 * u - i * 0.1 * u, -0.4 * u - i * 0.3 * u, o, 0.04); }
    else { ell(ctx, 0, -0.5 * u, 1.1 * u, 0.55 * u); fi(ctx, c, o, 0.07); ctx.beginPath(); ctx.moveTo(-0.9 * u, -0.5 * u); ctx.quadraticCurveTo(0, -0.1 * u, 0.9 * u, -0.5 * u); st(ctx, o, 0.04); for (i = -1; i < 2; i++) line(ctx, i * 0.4 * u, -0.95 * u, i * 0.2 * u, -0.5 * u, o, 0.035); }
    function closeFill() { ctx.closePath(); fi(ctx, c, o, 0.07); }
    ctx.restore();
  };
  I.beach_crab = {};
  T.beach_crab = function (ctx, o) {
    var u = o.r, c = hs(o.h, 62, 56);
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = lwf(o, 0.07); ctx.lineCap = "round";
    for (var s = -1; s <= 1; s += 2) { for (var i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(s * 0.5 * u, (-0.6 + i * 0.1) * u); ctx.lineTo(s * (1.0 + i * 0.1) * u, (-0.5 + i * 0.3) * u); ctx.lineTo(s * (1.2 + i * 0.1) * u, (0 ) * u); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(s * 0.5 * u, -0.8 * u); ctx.lineTo(s * 0.9 * u, -1.3 * u); ctx.stroke(); circ(ctx, s * 1.0 * u, -1.6 * u, 0.4 * u); fi(ctx, c, o, 0.06); poly(ctx, [[s * 0.95 * u, -1.65 * u], [s * 1.25 * u, -2.0 * u], [s * 1.3 * u, -1.5 * u]]); fi(ctx, "#f1d8c8", o, 0.04); }
    ell(ctx, 0, -0.65 * u, 0.7 * u, 0.5 * u); fi(ctx, c, o, 0.07);
    circ(ctx, -0.2 * u, -1.2 * u, 0.12 * u); fi(ctx, "#fff", o, 0.04); circ(ctx, 0.2 * u, -1.2 * u, 0.12 * u); fi(ctx, "#fff", o, 0.04);
    ctx.fillStyle = INK; circ(ctx, -0.2 * u, -1.2 * u, 0.05 * u); ctx.fill(); circ(ctx, 0.2 * u, -1.2 * u, 0.05 * u); ctx.fill();
    ctx.restore();
  };
  I.beach_bucket = {};
  T.beach_bucket = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 62, 62), c2 = hs(o.h + 150, 55, 66);
    ctx.save(); shadow(ctx, 1.0 * u, 0.14 * u, 0.2);
    function pail(x, col) { ctx.beginPath(); ctx.arc(x, -1.1 * u, 0.62 * u, PI, 0); ctx.lineWidth = lwf(o, 0.04); ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 0.6 * u, -1.1 * u); ctx.lineTo(x + 0.6 * u, -1.1 * u); ctx.lineTo(x + 0.45 * u, 0); ctx.lineTo(x - 0.45 * u, 0); ctx.closePath(); fi(ctx, col, o); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(x - 0.58 * u, -0.9 * u, 1.16 * u, 0.1 * u); ell(ctx, x, -1.1 * u, 0.6 * u, 0.12 * u); fi(ctx, hs(36, 40, 66), o, 0.04); }
    if (v === 2) { pail(-0.55 * u, c); pail(0.6 * u, c2); }
    else if (v === 1) { ctx.save(); ctx.translate(0, -0.6 * u); ctx.rotate(1.35); ctx.translate(0, 0.0); ctx.beginPath(); ctx.moveTo(-0.6 * u, -0.5 * u); ctx.lineTo(0.6 * u, -0.5 * u); ctx.lineTo(0.45 * u, 0.6 * u); ctx.lineTo(-0.45 * u, 0.6 * u); ctx.closePath(); fi(ctx, c, o); ctx.restore(); ctx.fillStyle = hs(38, 48, 70); ctx.beginPath(); ctx.ellipse(-0.9 * u, -0.1 * u, 0.5 * u, 0.2 * u, 0, 0, 6.3); ctx.fill(); }
    else pail(0, c);
    if (v !== 1) { ctx.save(); ctx.translate(1.0 * u, 0); ctx.rotate(0.2); line(ctx, 0, 0, 0, -1.4 * u, o, 0.06); poly(ctx, [[-0.3 * u, -1.4 * u], [0.3 * u, -1.4 * u], [0.25 * u, -2.0 * u], [-0.25 * u, -2.0 * u]]); fi(ctx, c2, o); ctx.restore(); }
    ctx.restore();
  };
  I.beach_hat = {};
  T.beach_hat = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 50, 62);
    ctx.save(); ctx.translate(0, -0.2 * u);
    if (v === 1) { ell(ctx, 0, 0, 1.1 * u, 0.4 * u); fi(ctx, "#e5c88c", o, 0.05); ctx.beginPath(); ctx.moveTo(-0.7 * u, 0); ctx.quadraticCurveTo(-0.6 * u, -0.9 * u, 0, -0.9 * u); ctx.quadraticCurveTo(0.6 * u, -0.9 * u, 0.7 * u, 0); fi(ctx, c, o, 0.05); }
    else { ell(ctx, 0, 0, 1.4 * u, 0.45 * u); fi(ctx, "#e8cf94", o, 0.05); ctx.beginPath(); ctx.moveTo(-0.6 * u, -0.05 * u); ctx.quadraticCurveTo(-0.55 * u, -0.8 * u, 0, -0.8 * u); ctx.quadraticCurveTo(0.55 * u, -0.8 * u, 0.6 * u, -0.05 * u); ctx.closePath(); fi(ctx, "#f0d9a2", o, 0.05); ctx.fillStyle = c; ctx.fillRect(-0.6 * u, -0.35 * u, 1.2 * u, 0.2 * u); }
    ctx.restore();
  };
  I.beach_sandals = {};
  T.beach_sandals = function (ctx, o) {
    var u = o.r, c = hs(o.h, 60, 62);
    ctx.save();
    for (var i = 0; i < 2; i++) { ctx.save(); ctx.translate(i * 1.0 * u, -i * 0.2 * u); ctx.rotate(-0.15 + i * 0.4); ell(ctx, 0, -0.3 * u, 0.3 * u, 0.7 * u); fi(ctx, hs(o.h, 30, 86), o, 0.06); ctx.strokeStyle = c; ctx.lineWidth = lwf(o, 0.1); ctx.beginPath(); ctx.moveTo(-0.25 * u, -0.3 * u); ctx.lineTo(0, -0.7 * u); ctx.lineTo(0.25 * u, -0.3 * u); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  };
  I.beach_lounger = {};
  T.beach_lounger = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 50, 70), c2 = hs(o.h, 35, 86);
    shadow(ctx, 1.9 * u, 0.2 * u, 0.15);
    ctx.save(); ctx.lineJoin = "round";
    function band(p0, p1, th) { var dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy), nx = -dy / l * th, ny = dx / l * th; poly(ctx, [[p0[0] + nx, p0[1] + ny], [p1[0] + nx, p1[1] + ny], [p1[0] - nx, p1[1] - ny], [p0[0] - nx, p0[1] - ny]]); }
    // 다리
    line(ctx, -0.5 * u, -0.7 * u, -0.7 * u, 0, o, 0.07); line(ctx, 1.3 * u, -0.55 * u, 1.5 * u, 0, o, 0.07); line(ctx, 0.3 * u, -0.6 * u, 0.1 * u, 0, o, 0.06);
    // 등받이
    band([-0.45 * u, -0.78 * u], [-1.75 * u, -1.85 * u], 0.34 * u); fi(ctx, c2, o);
    ctx.save(); band([-0.45 * u, -0.78 * u], [-1.75 * u, -1.85 * u], 0.34 * u); ctx.clip(); ctx.fillStyle = c; for (var i = 0; i < 7; i += 2) { var f = i / 7; poly(ctx, [[(-0.45 - 1.3 * f) * u - 0.4 * u, (-0.78 - 1.07 * f) * u + 0.4 * u], [(-0.45 - 1.3 * (f + 0.14)) * u - 0.4 * u, (-0.78 - 1.07 * (f + 0.14)) * u + 0.4 * u], [(-0.45 - 1.3 * (f + 0.14)) * u + 0.4 * u, (-0.78 - 1.07 * (f + 0.14)) * u - 0.4 * u], [(-0.45 - 1.3 * f) * u + 0.4 * u, (-0.78 - 1.07 * f) * u - 0.4 * u]]); ctx.fill(); } ctx.restore();
    band([-0.45 * u, -0.78 * u], [-1.75 * u, -1.85 * u], 0.34 * u); st(ctx, o);
    // 좌판
    band([-0.45 * u, -0.78 * u], [1.7 * u, -0.62 * u], 0.17 * u); fi(ctx, c2, o);
    ctx.save(); band([-0.45 * u, -0.78 * u], [1.7 * u, -0.62 * u], 0.17 * u); ctx.clip(); ctx.fillStyle = c; for (i = 0; i < 5; i += 2) ctx.fillRect((-0.4 + i * 0.45) * u, -1.2 * u, 0.45 * u, 1 * u); ctx.restore();
    band([-0.45 * u, -0.78 * u], [1.7 * u, -0.62 * u], 0.17 * u); st(ctx, o);
    // 발받침
    line(ctx, 1.7 * u, -0.62 * u, 1.9 * u, -0.1 * u, o, 0.07);
    ctx.restore();
  };
  I.beach_drink = {};
  T.beach_drink = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 70, 62);
    ctx.save();
    if (v === 1) { ell(ctx, 0, -0.9 * u, 0.7 * u, 0.85 * u); fi(ctx, "#8d6a43", o); ell(ctx, 0, -1.6 * u, 0.4 * u, 0.1 * u); fi(ctx, "#f1ead6", o, 0.03); line(ctx, 0.1 * u, -1.6 * u, 0.4 * u, -2.4 * u, o, 0.07); ctx.strokeStyle = c; ctx.lineWidth = lwf(o, 0.1); ctx.beginPath(); ctx.moveTo(0.1 * u, -1.6 * u); ctx.lineTo(0.4 * u, -2.4 * u); ctx.stroke(); }
    else if (v === 2) { ctx.beginPath(); ctx.moveTo(-0.5 * u, -1.8 * u); ctx.lineTo(0.5 * u, -1.8 * u); ctx.lineTo(0.5 * u, 0); ctx.lineTo(-0.5 * u, 0); ctx.closePath(); fi(ctx, c, o); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(-0.5 * u, -1.1 * u, 1 * u, 0.4 * u); ell(ctx, 0, -1.8 * u, 0.5 * u, 0.1 * u); fi(ctx, "#cfd2d4", o, 0.04); }
    else { ctx.beginPath(); ctx.moveTo(-0.55 * u, -1.8 * u); ctx.lineTo(0.55 * u, -1.8 * u); ctx.lineTo(0.4 * u, 0); ctx.lineTo(-0.4 * u, 0); ctx.closePath(); ctx.fillStyle = "rgba(220,240,245,.85)"; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = c; ctx.fillRect(-1 * u, -1.4 * u, 2 * u, 1.5 * u); ctx.restore(); ctx.beginPath(); ctx.moveTo(-0.55 * u, -1.8 * u); ctx.lineTo(0.55 * u, -1.8 * u); ctx.lineTo(0.4 * u, 0); ctx.lineTo(-0.4 * u, 0); ctx.closePath(); st(ctx, o); line(ctx, 0.1 * u, -1.5 * u, 0.5 * u, -2.6 * u, o, 0.08); if (v === 3) { circ(ctx, -0.5 * u, -1.8 * u, 0.3 * u); fi(ctx, "#f4c75a", o, 0.04); } }
    ctx.restore();
  };
  I.beach_picnic = {};
  T.beach_picnic = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 50, 70);
    ctx.save();
    if (v === 0) { poly(ctx, [[-1.4 * u, -0.2 * u], [-0.3 * u, -0.5 * u], [-0.1 * u, 0], [-1.2 * u, 0.2 * u]]); fi(ctx, "#2f2d2c", o, 0.05); ctx.beginPath(); ctx.rect(0.2 * u, -0.5 * u, 1.1 * u, 0.4 * u); fi(ctx, "#f2e4bd", o, 0.05); ctx.fillStyle = "#7da060"; ctx.fillRect(0.2 * u, -0.34 * u, 1.1 * u, 0.1 * u); ctx.beginPath(); ctx.rect(0.35 * u, -0.9 * u, 1.1 * u, 0.4 * u); fi(ctx, "#f2e4bd", o, 0.05); }
    else if (v === 1) { poly(ctx, [[-1.2 * u, -0.2 * u], [-0.2 * u, -0.45 * u], [0, 0], [-1.0 * u, 0.2 * u]]); fi(ctx, c, o, 0.05); line(ctx, -0.6 * u, -0.3 * u, -0.5 * u, 0.05 * u, o, 0.03); ctx.beginPath(); ctx.roundRect ? ctx.roundRect(0.4 * u, -0.9 * u, 0.55 * u, 0.9 * u, 3) : ctx.rect(0.4 * u, -0.9 * u, 0.55 * u, 0.9 * u); fi(ctx, "#4a4642", o, 0.04); }
    else if (v === 2) { ell(ctx, 0, -0.25 * u, 1.1 * u, 0.3 * u); fi(ctx, "#f3efe2", o, 0.05); for (var i = 0; i < 4; i++) { circ(ctx, (-0.6 + i * 0.4) * u, -0.5 * u, 0.2 * u); fi(ctx, hs(o.h + i * 40, 65, 60), o, 0.04); } }
    else { ctx.beginPath(); ctx.rect(-0.9 * u, -1.0 * u, 0.55 * u, 1.0 * u); fi(ctx, c, o, 0.05); ctx.fillStyle = "#f3efe2"; ctx.fillRect(-0.9 * u, -1.0 * u, 0.55 * u, 0.2 * u); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0.2 * u, -0.7 * u); ctx.lineTo(1.2 * u, -0.7 * u); ctx.lineTo(1.4 * u, 0); ctx.closePath(); fi(ctx, "#e7c27a", o, 0.05); }
    ctx.restore();
  };
  I.beach_lotion = {};
  T.beach_lotion = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 70, 60);
    ctx.save();
    if (v === 1) { ctx.beginPath(); ctx.rect(-0.35 * u, -1.5 * u, 0.7 * u, 1.5 * u); fi(ctx, c, o); ctx.fillStyle = "#f4f1e6"; ctx.fillRect(-0.35 * u, -1.0 * u, 0.7 * u, 0.5 * u); ctx.beginPath(); ctx.rect(-0.2 * u, -1.9 * u, 0.4 * u, 0.4 * u); fi(ctx, "#f4f1e6", o, 0.04); }
    else { ctx.save(); ctx.rotate(-0.5); ctx.beginPath(); ctx.moveTo(-0.4 * u, 0); ctx.lineTo(0.4 * u, 0); ctx.lineTo(0.3 * u, -1.8 * u); ctx.lineTo(-0.3 * u, -1.8 * u); ctx.closePath(); fi(ctx, c, o); ctx.fillStyle = "#f4f1e6"; ctx.fillRect(-0.32 * u, -1.8 * u, 0.64 * u, 0.3 * u); ctx.restore(); }
    ctx.restore();
  };
  I.beach_flag = {};
  T.beach_flag = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 70, 55);
    ctx.save(); shadow(ctx, 0.7 * u, 0.1 * u, 0.15);
    line(ctx, 0, 0, 0, -3.0 * u, o, 0.05);
    ctx.beginPath(); ctx.moveTo(0, -3.0 * u); ctx.quadraticCurveTo(0.8 * u, -3.0 * u, 1.5 * u, -2.8 * u); ctx.quadraticCurveTo(1.0 * u, -2.5 * u, 1.5 * u, -2.2 * u); ctx.quadraticCurveTo(0.8 * u, -2.2 * u, 0, -2.2 * u); ctx.closePath(); fi(ctx, v === 1 ? "#f2cf5b" : c, o);
    if (v === 2) { ctx.fillStyle = "#f6f2e6"; ctx.fillRect(0.5 * u, -2.95 * u, 0.35 * u, 0.7 * u); }
    ctx.restore();
  };
  I.beach_chair = {};
  T.beach_chair = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 55, 66), c2 = hs(o.h + 120, 40, 86);
    shadow(ctx, 0.9 * u, 0.13 * u, 0.2);
    ctx.save(); ctx.lineJoin = "round";
    line(ctx, -0.5 * u, -1.0 * u, -0.6 * u, 0, o, 0.07); line(ctx, 0.5 * u, -1.0 * u, 0.7 * u, 0, o, 0.07);
    poly(ctx, [[-0.7 * u, -1.05 * u], [0.7 * u, -1.05 * u], [0.7 * u, -0.85 * u], [-0.7 * u, -0.85 * u]]); fi(ctx, c, o);
    poly(ctx, [[-0.7 * u, -1.05 * u], [-0.85 * u, -2.2 * u], [0.1 * u, -2.2 * u], [0.1 * u, -1.05 * u]]); fi(ctx, c2, o);
    ctx.save(); poly(ctx, [[-0.7 * u, -1.05 * u], [-0.85 * u, -2.2 * u], [0.1 * u, -2.2 * u], [0.1 * u, -1.05 * u]]); ctx.clip(); ctx.fillStyle = c; for (var i = 0; i < 4; i++) ctx.fillRect(-1 * u, (-2.2 + i * 0.3) * u, 1.2 * u, 0.15 * u); ctx.restore();
    poly(ctx, [[-0.7 * u, -1.05 * u], [-0.85 * u, -2.2 * u], [0.1 * u, -2.2 * u], [0.1 * u, -1.05 * u]]); st(ctx, o);
    ctx.restore();
  };

  I.beach_lie = {};
  T.beach_lie = function (ctx, o) {
    var u = o.r, v = o.v | 0, sk = skin(o.k), hc = hair(o.k), c = hs(o.h, 55, 64);
    ctx.save();
    // 다리(왼쪽 뒤, 발 꼬고 위로)
    ctx.beginPath(); ctx.moveTo(-2.0 * u, -0.45 * u); ctx.lineTo(-1.0 * u, -0.5 * u); ctx.lineTo(-1.0 * u, -0.1 * u); ctx.lineTo(-2.0 * u, -0.15 * u); ctx.closePath(); fi(ctx, sk, o, 0.04);
    ctx.beginPath(); ctx.moveTo(-2.0 * u, -0.35 * u); ctx.quadraticCurveTo(-2.3 * u, -0.9 * u, -2.5 * u, -1.0 * u); ctx.lineTo(-2.35 * u, -0.45 * u); ctx.closePath(); fi(ctx, sk, o, 0.04);
    // 몸통(수영복)
    ctx.beginPath(); ctx.moveTo(-1.1 * u, -0.1 * u); ctx.lineTo(-1.1 * u, -0.6 * u); ctx.quadraticCurveTo(-0.2 * u, -0.8 * u, 0.5 * u, -0.7 * u); ctx.lineTo(0.5 * u, -0.1 * u); ctx.closePath(); fi(ctx, sk, o, 0.04);
    ctx.beginPath(); ctx.moveTo(-1.15 * u, -0.1 * u); ctx.lineTo(-1.15 * u, -0.6 * u); ctx.lineTo(-0.5 * u, -0.66 * u); ctx.lineTo(-0.5 * u, -0.1 * u); ctx.closePath(); fi(ctx, c, o, 0.04);
    ctx.beginPath(); ctx.moveTo(-0.1 * u, -0.1 * u); ctx.lineTo(-0.1 * u, -0.72 * u); ctx.lineTo(0.2 * u, -0.72 * u); ctx.lineTo(0.2 * u, -0.1 * u); ctx.closePath(); fi(ctx, c, o, 0.03);
    // 팔 + 머리
    ctx.beginPath(); ctx.moveTo(0.3 * u, -0.7 * u); ctx.lineTo(0.8 * u, -0.1 * u); ctx.lineTo(0.55 * u, -0.1 * u); ctx.closePath(); fi(ctx, sk, o, 0.04);
    circ(ctx, 0.85 * u, -0.95 * u, 0.42 * u); fi(ctx, sk, o, 0.04);
    ctx.beginPath(); ctx.arc(0.8 * u, -1.0 * u, 0.44 * u, PI * 0.95, PI * 1.9); ctx.lineTo(0.4 * u, -0.7 * u); ctx.closePath(); fi(ctx, hc, o, 0.03);
    if (v === 1) { ctx.beginPath(); ctx.ellipse(0.85 * u, -1.3 * u, 0.7 * u, 0.14 * u, 0, 0, 6.3); fi(ctx, hs(o.h + 60, 50, 74), o, 0.04); }
    ctx.fillStyle = INK; circ(ctx, 1.1 * u, -0.95 * u, 0.04 * u); ctx.fill();
    if (v === 2) { ctx.beginPath(); ctx.rect(0.9 * u, -0.1 * u, 0.9 * u, 0.1 * u); }
    ctx.restore();
  };
  // ---------- 정보 (vn, cy, rf) 는 src/tpl 쪽과 맞춘다 ----------
})();
