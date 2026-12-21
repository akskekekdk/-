/* 큰 장면 park: 도시 공원의 주말 (960x640). ART.tpl.park 와 ART.types.park_* 구현.
 * 물체 원점 = 발/바닥, 단위 u = o.r. 화풍: 가는 잉크선 + 차분한 평면 채색. */
(function () {
  var ART = window.ART; if (!ART) return;
  var INK = ART.INK, hs = ART.hs, PI = Math.PI, T = ART.types, I = ART.info;

  function lwOf(o) { return Math.max(1.3, Math.min(2, (o.r || 30) * 0.05)); }
  function ink(ctx, col, lw) { ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function circ(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, 2 * PI); }
  function ell(ctx, x, y, rx, ry, rot) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, 2 * PI); }
  function rect(ctx, x, y, w, h, r) { ART.rrect(ctx, x, y, w, h, r == null ? Math.min(Math.abs(w), Math.abs(h)) * 0.2 : r); }
  function poly(ctx, pts) { ctx.beginPath(); pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); }
  function stroke(ctx, lw, col) { ctx.lineWidth = lw; ctx.strokeStyle = col || INK; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); }
  function seg(ctx, x0, y0, x1, y1, lw, col) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); stroke(ctx, lw, col); }
  // 둥근 덩어리 묶음(나무/덤불): 합집합 윤곽선 + 그림자
  function blobs(ctx, cs, col, shade, hi, lw, sh) {
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 2; ctx.lineJoin = "round";
    cs.forEach(function (c) { circ(ctx, c[0], c[1], c[2]); ctx.stroke(); });
    ctx.fillStyle = col; cs.forEach(function (c) { circ(ctx, c[0], c[1], c[2]); ctx.fill(); });
    ctx.save(); ctx.beginPath(); cs.forEach(function (c) { ctx.moveTo(c[0] + c[2], c[1]); ctx.arc(c[0], c[1], c[2], 0, 2 * PI); }); ctx.clip();
    ctx.fillStyle = shade; cs.forEach(function (c) { circ(ctx, c[0] + c[2] * 0.28, c[1] + c[2] * 0.42, c[2] * 0.82); ctx.fill(); });
    ctx.fillStyle = col; cs.forEach(function (c) { circ(ctx, c[0] - c[2] * 0.08, c[1] - c[2] * 0.12, c[2] * 0.72); ctx.fill(); });
    if (hi) { ctx.fillStyle = hi; cs.forEach(function (c) { circ(ctx, c[0] - c[2] * 0.3, c[1] - c[2] * 0.38, c[2] * 0.3); ctx.fill(); }); }
    ctx.restore();
    if (sh !== false) { ctx.globalAlpha = 0.5; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.7; var R = ART.rnd(cs.length * 77 + 5); cs.forEach(function (c) { for (var i = 0; i < 2; i++) { var a = R() * 6.28, d = R() * c[2] * 0.5; ctx.beginPath(); ctx.arc(c[0] + Math.cos(a) * d, c[1] + Math.sin(a) * d, c[2] * 0.18, 3.6, 5.6); ctx.stroke(); } }); ctx.globalAlpha = 1; }
  }
  function shadow(ctx, rx, ry, cx) { ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = "#1e2a12"; ell(ctx, cx || 0, 0, rx, ry); ctx.fill(); ctx.restore(); }
  function wood(o, d) { return hs(o.h, 42, Math.max(25, (o.l || 52) - 2 + (d || 0))); }

  // ---------- 나무 ----------
  T.park_tree = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, lf = hs(o.h, 30, (o.l || 52) + 2), sh = hs(o.h + 6, 34, (o.l || 52) - 12), hi = hs(o.h - 8, 38, (o.l || 52) + 12);
    var tr = hs(28, 26, 40), trD = hs(26, 28, 30);
    shadow(ctx, u * 0.9, u * 0.12);
    var R = ART.rnd(o.k | 0);
    // 줄기
    ctx.beginPath(); ctx.moveTo(-0.17 * u, 0); ctx.bezierCurveTo(-0.1 * u, -0.8 * u, -0.14 * u, -1.5 * u, -0.1 * u, -2.2 * u); ctx.lineTo(0.1 * u, -2.2 * u);
    ctx.bezierCurveTo(0.12 * u, -1.5 * u, 0.1 * u, -0.8 * u, 0.2 * u, 0); ctx.quadraticCurveTo(0, 0.05 * u, -0.17 * u, 0); ink(ctx, tr, lw);
    ctx.save(); ctx.clip(); ctx.fillStyle = trD; ctx.fillRect(0.02 * u, -2.4 * u, 0.3 * u, 2.5 * u); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-0.17 * u, 0); ctx.bezierCurveTo(-0.1 * u, -0.8 * u, -0.14 * u, -1.5 * u, -0.1 * u, -2.2 * u); stroke(ctx, lw);
    ctx.beginPath(); ctx.moveTo(0.2 * u, 0); ctx.bezierCurveTo(0.1 * u, -0.8 * u, 0.12 * u, -1.5 * u, 0.1 * u, -2.2 * u); stroke(ctx, lw);
    seg(ctx, -0.04 * u, -0.5 * u, -0.06 * u, -0.9 * u, lw * 0.7); seg(ctx, 0.05 * u, -1.2 * u, 0.03 * u, -1.6 * u, lw * 0.7);
    var cs;
    if (v === 0) {
      cs = [[-0.75, -2.6, 0.75], [0.75, -2.6, 0.78], [0, -3.2, 0.95], [-0.45, -3.4, 0.7], [0.5, -3.45, 0.7], [0, -2.5, 0.8]];
      ctx.beginPath(); ctx.moveTo(0, -1.9 * u); ctx.lineTo(-0.7 * u, -2.7 * u); ctx.lineTo(-0.55 * u, -2.75 * u); ctx.lineTo(0, -2.1 * u); ctx.lineTo(0.5 * u, -2.8 * u); ctx.lineTo(0.62 * u, -2.7 * u); ctx.lineTo(0.12 * u, -1.9 * u); ink(ctx, tr, lw);
    } else if (v === 1) {
      cs = [[0, -3.9, 0.7], [-0.3, -3.2, 0.78], [0.35, -3.1, 0.8], [-0.4, -2.45, 0.7], [0.4, -2.4, 0.72], [0, -2.9, 0.8]];
    } else {
      cs = [[-0.95, -2.5, 0.65], [0.95, -2.55, 0.68], [0, -3.35, 0.82], [-0.7, -3.2, 0.6], [0.72, -3.25, 0.62], [0, -2.6, 0.78]];
      ctx.beginPath(); ctx.moveTo(-0.05 * u, -1.6 * u); ctx.lineTo(-0.95 * u, -2.3 * u); ctx.lineTo(-0.85 * u, -2.4 * u); ctx.lineTo(0, -1.85 * u); ctx.lineTo(0.8 * u, -2.35 * u); ctx.lineTo(0.92 * u, -2.25 * u); ctx.lineTo(0.12 * u, -1.5 * u); ink(ctx, tr, lw);
    }
    blobs(ctx, cs.map(function (c) { return [c[0] * u, c[1] * u, c[2] * u]; }), lf, sh, hi, lw);
  };
  I.park_tree = { noflip: false };

  T.park_bush = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, lf = hs(o.h, 32, (o.l || 52) + 2), sh = hs(o.h + 6, 34, (o.l || 52) - 12), hi = hs(o.h - 8, 38, (o.l || 52) + 12);
    shadow(ctx, u * 1.1, u * 0.14);
    if (v === 2) { rect(ctx, -1.1 * u, -0.95 * u, 2.2 * u, 0.95 * u, 0.4 * u); ink(ctx, lf, lw); ctx.save(); ctx.clip(); ctx.fillStyle = sh; ctx.fillRect(-1.2 * u, -0.35 * u, 2.4 * u, 0.4 * u); ctx.restore(); rect(ctx, -1.1 * u, -0.95 * u, 2.2 * u, 0.95 * u, 0.4 * u); stroke(ctx, lw); seg(ctx, -0.5 * u, -0.7 * u, -0.3 * u, -0.8 * u, lw * 0.7); seg(ctx, 0.3 * u, -0.55 * u, 0.55 * u, -0.7 * u, lw * 0.7); return; }
    blobs(ctx, [[-0.65 * u, -0.5 * u, 0.5 * u], [0.62 * u, -0.5 * u, 0.52 * u], [0, -0.8 * u, 0.62 * u], [-0.2 * u, -0.4 * u, 0.5 * u], [0.25 * u, -0.4 * u, 0.5 * u]], lf, sh, hi, lw);
    if (v === 1) { var R = ART.rnd(o.k | 0); for (var i = 0; i < 7; i++) { var a = R() * 6.28, d = 0.3 + R() * 0.5; circ(ctx, Math.cos(a) * d * u * 1.2, -0.7 * u + Math.sin(a) * d * u * 0.6, u * 0.1); ink(ctx, hs(o.h2, 55, 70), lw * 0.7); } }
  };

  // ---------- 벤치 ----------
  T.park_bench = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, w = wood(o), wd = wood(o, -14), met = hs(160, 12, 34);
    shadow(ctx, u * 1.2, u * 0.13);
    // 다리
    if (v === 2) { ctx.beginPath(); ctx.moveTo(-0.95 * u, 0); ctx.quadraticCurveTo(-0.9 * u, -0.4 * u, -1.0 * u, -0.5 * u); ctx.moveTo(0.95 * u, 0); ctx.quadraticCurveTo(0.9 * u, -0.4 * u, 1.0 * u, -0.5 * u); stroke(ctx, lw * 2.2, INK); ctx.stroke(); ctx.lineWidth = lw * 1.2; ctx.strokeStyle = met; ctx.stroke(); }
    else { rect(ctx, -0.95 * u, -0.5 * u, 0.14 * u, 0.5 * u, 2); ink(ctx, wd, lw); rect(ctx, 0.81 * u, -0.5 * u, 0.14 * u, 0.5 * u, 2); ink(ctx, wd, lw); }
    // 등받이
    var top = v === 2 ? -1.35 : -1.25;
    for (var i = 0; i < 3; i++) { rect(ctx, -1.1 * u, (top + i * 0.2) * u, 2.2 * u, 0.15 * u, 2); ink(ctx, v === 2 ? hs(o.h, 38, 44) : w, lw); }
    rect(ctx, -1.0 * u, -1.35 * u, 0.1 * u, 0.85 * u, 1); ink(ctx, wd, lw); rect(ctx, 0.9 * u, -1.35 * u, 0.1 * u, 0.85 * u, 1); ink(ctx, wd, lw);
    // 좌석
    rect(ctx, -1.15 * u, -0.62 * u, 2.3 * u, 0.16 * u, 2); ink(ctx, w, lw); rect(ctx, -1.15 * u, -0.46 * u, 2.3 * u, 0.07 * u, 1); ink(ctx, wd, lw * 0.8);
    if (v === 1) { rect(ctx, -1.25 * u, -0.9 * u, 0.2 * u, 0.12 * u, 2); ink(ctx, wd, lw); rect(ctx, 1.05 * u, -0.9 * u, 0.2 * u, 0.12 * u, 2); ink(ctx, wd, lw); seg(ctx, -1.15 * u, -0.78 * u, -1.15 * u, -0.5 * u, lw * 1.2); seg(ctx, 1.15 * u, -0.78 * u, 1.15 * u, -0.5 * u, lw * 1.2); }
  };

  // ---------- 가로등 ----------
  T.park_lamp = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, pc = hs(o.h, 30, 28), pl = hs(o.h, 30, 40), gl = hs(52, 70, 86);
    shadow(ctx, u * 0.5, u * 0.08);
    rect(ctx, -0.22 * u, -0.28 * u, 0.44 * u, 0.28 * u, 3); ink(ctx, pc, lw);
    rect(ctx, -0.08 * u, -2.9 * u, 0.16 * u, 2.65 * u, 2); ink(ctx, pl, lw);
    rect(ctx, -0.14 * u, -0.5 * u, 0.28 * u, 0.12 * u, 2); ink(ctx, pc, lw);
    if (v === 0) { circ(ctx, 0, -3.15 * u, 0.3 * u); ink(ctx, gl, lw); ctx.beginPath(); ctx.arc(-0.08 * u, -3.2 * u, 0.15 * u, 3.5, 4.8); stroke(ctx, lw * 0.6, "rgba(255,255,255,.8)"); rect(ctx, -0.18 * u, -2.92 * u, 0.36 * u, 0.1 * u, 2); ink(ctx, pc, lw); }
    else if (v === 1) { poly(ctx, [[-0.25 * u, -2.95 * u], [0.25 * u, -2.95 * u], [0.2 * u, -3.45 * u], [-0.2 * u, -3.45 * u]]); ink(ctx, gl, lw); poly(ctx, [[-0.32 * u, -3.45 * u], [0.32 * u, -3.45 * u], [0, -3.7 * u]]); ink(ctx, pc, lw); seg(ctx, 0, -3.45 * u, 0, -2.95 * u, lw * 0.6); }
    else { ctx.beginPath(); ctx.moveTo(0, -2.6 * u); ctx.quadraticCurveTo(-0.7 * u, -2.6 * u, -0.75 * u, -3.0 * u); ctx.moveTo(0, -2.6 * u); ctx.quadraticCurveTo(0.7 * u, -2.6 * u, 0.75 * u, -3.0 * u); stroke(ctx, lw * 1.6, pl); circ(ctx, -0.75 * u, -3.1 * u, 0.2 * u); ink(ctx, gl, lw); circ(ctx, 0.75 * u, -3.1 * u, 0.2 * u); ink(ctx, gl, lw); }
  };

  // ---------- 쓰레기통 ----------
  T.park_bin = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 34, (o.l || 52) - 4), cd = hs(o.h, 36, (o.l || 52) - 16);
    shadow(ctx, u * 0.7, u * 0.1);
    if (v === 2) {
      [-0.5, 0.5].forEach(function (dx, i) { rect(ctx, dx * u - 0.4 * u, -1.0 * u, 0.8 * u, 1.0 * u, 3); ink(ctx, i ? hs(o.h + 120, 34, 44) : c, lw); rect(ctx, dx * u - 0.45 * u, -1.15 * u, 0.9 * u, 0.2 * u, 3); ink(ctx, cd, lw); ell(ctx, dx * u, -0.65 * u, 0.18 * u, 0.12 * u); ink(ctx, "#2b2118", lw * 0.6); });
      return;
    }
    if (v === 0) { poly(ctx, [[-0.45 * u, -1.0 * u], [0.45 * u, -1.0 * u], [0.38 * u, 0], [-0.38 * u, 0]]); ink(ctx, c, lw); ctx.save(); ctx.clip(); ctx.fillStyle = cd; ctx.fillRect(0.12 * u, -1.1 * u, 0.5 * u, 1.2 * u); ctx.restore(); for (var i = 1; i < 4; i++) seg(ctx, -0.42 * u + i * 0.02 * u, -1.0 * u + i * 0.22 * u, 0.42 * u - i * 0.02 * u, -1.0 * u + i * 0.22 * u, lw * 0.6);
      ell(ctx, 0, -1.02 * u, 0.5 * u, 0.12 * u); ink(ctx, cd, lw); ell(ctx, 0, -1.04 * u, 0.36 * u, 0.07 * u); ink(ctx, "#2b2118", lw * 0.5); }
    else { rect(ctx, -0.42 * u, -1.0 * u, 0.84 * u, 1.0 * u, 3); ink(ctx, c, lw); poly(ctx, [[-0.48 * u, -1.0 * u], [0.48 * u, -1.0 * u], [0.4 * u, -1.22 * u], [-0.4 * u, -1.22 * u]]); ink(ctx, cd, lw); rect(ctx, -0.22 * u, -0.8 * u, 0.44 * u, 0.22 * u, 2); ink(ctx, "#2b2118", lw * 0.6); }
  };

  // ---------- 안내판 (글자는 반전하지 않는다) ----------
  var SIGNT = ["PARK", "POND", "MAP", "ICE"];
  T.park_sign = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = (o.v | 0) % 4, c = hs(o.h, 36, 76);
    shadow(ctx, u * 0.5, u * 0.08);
    rect(ctx, -0.07 * u, -1.8 * u, 0.14 * u, 1.8 * u, 1); ink(ctx, hs(28, 28, 42), lw);
    if (v === 2) { rect(ctx, -0.8 * u, -2.4 * u, 1.6 * u, 1.2 * u, 4); ink(ctx, c, lw); ctx.beginPath(); ctx.moveTo(-0.5 * u, -1.5 * u); ctx.bezierCurveTo(-0.3 * u, -2.1 * u, 0.1 * u, -1.4 * u, 0.5 * u, -2.0 * u); stroke(ctx, lw * 0.9, hs(205, 40, 50)); circ(ctx, 0.2 * u, -1.8 * u, 0.07 * u); ink(ctx, "#c44", lw * 0.5); ctx.fillStyle = INK; ctx.font = "bold " + Math.round(u * 0.32) + "px sans-serif"; ctx.textAlign = "center"; ctx.fillText("MAP", -0.1 * u, -2.12 * u); return; }
    rect(ctx, -0.75 * u, -1.9 * u, 1.5 * u, 0.62 * u, 4); ink(ctx, c, lw);
    if (v === 1) { poly(ctx, [[0.75 * u, -2.0 * u], [1.15 * u, -1.6 * u], [0.75 * u, -1.3 * u]]); ink(ctx, hs(o.h + 40, 36, 68), lw); }
    ctx.fillStyle = INK; ctx.font = "bold " + Math.round(u * 0.36) + "px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.fillText(SIGNT[v], 0, -1.43 * u);
  };
  I.park_sign = { noflip: true };

  // ---------- 아이스크림 수레 ----------
  T.park_cart = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 42, 70), c2 = hs(o.h, 40, 90), body = hs(o.h + 160, 24, 78), bd = hs(o.h + 160, 24, 66);
    shadow(ctx, u * 1.3, u * 0.14);
    // 바퀴
    circ(ctx, -0.8 * u, -0.28 * u, 0.28 * u); ink(ctx, "#6b625a", lw); circ(ctx, -0.8 * u, -0.28 * u, 0.1 * u); ink(ctx, "#d8d2c8", lw * 0.7);
    circ(ctx, 0.8 * u, -0.28 * u, 0.28 * u); ink(ctx, "#6b625a", lw); circ(ctx, 0.8 * u, -0.28 * u, 0.1 * u); ink(ctx, "#d8d2c8", lw * 0.7);
    // 몸통
    rect(ctx, -1.15 * u, -1.3 * u, 2.3 * u, 1.05 * u, 5); ink(ctx, body, lw); ctx.save(); ctx.clip(); ctx.fillStyle = bd; ctx.fillRect(-1.2 * u, -0.5 * u, 2.4 * u, 0.5 * u); ctx.restore();
    rect(ctx, -1.15 * u, -1.3 * u, 2.3 * u, 1.05 * u, 5); stroke(ctx, lw);
    rect(ctx, -1.05 * u, -1.55 * u, 2.1 * u, 0.28 * u, 3); ink(ctx, c2, lw);
    rect(ctx, -0.9 * u, -1.1 * u, 1.1 * u, 0.5 * u, 3); ink(ctx, hs(200, 40, 88), lw);
    // 콘 그림
    poly(ctx, [[0.55 * u, -0.95 * u], [0.85 * u, -0.95 * u], [0.7 * u, -0.45 * u]]); ink(ctx, hs(34, 50, 66), lw * 0.8); circ(ctx, 0.7 * u, -1.05 * u, 0.2 * u); ink(ctx, hs(o.h, 50, 80), lw * 0.8);
    // 햇빛 가리개
    if (v === 0) {
      seg(ctx, 0, -1.55 * u, 0, -2.7 * u, lw * 1.2);
      ctx.beginPath(); ctx.moveTo(-1.4 * u, -2.5 * u); ctx.quadraticCurveTo(0, -3.6 * u, 1.4 * u, -2.5 * u); ctx.closePath(); ink(ctx, c, lw);
      ctx.save(); ctx.clip(); ctx.fillStyle = c2; for (var i = -3; i <= 3; i += 2) { ctx.beginPath(); ctx.moveTo(i * 0.2 * u, -3.7 * u); ctx.lineTo((i + 1) * 0.2 * u, -3.7 * u); ctx.lineTo((i + 1) * 0.5 * u, -2.4 * u); ctx.lineTo(i * 0.5 * u, -2.4 * u); ctx.fill(); } ctx.restore();
      ctx.beginPath(); ctx.moveTo(-1.4 * u, -2.5 * u); ctx.quadraticCurveTo(0, -3.6 * u, 1.4 * u, -2.5 * u); stroke(ctx, lw);
      for (var j = 0; j < 4; j++) { ctx.beginPath(); ctx.arc(-1.05 * u + j * 0.7 * u, -2.5 * u, 0.35 * u, 0, PI); ink(ctx, j % 2 ? c2 : c, lw * 0.8); }
    } else {
      seg(ctx, -1.0 * u, -1.55 * u, -1.0 * u, -2.5 * u, lw * 1.3); seg(ctx, 1.0 * u, -1.55 * u, 1.0 * u, -2.5 * u, lw * 1.3);
      poly(ctx, [[-1.3 * u, -2.5 * u], [1.3 * u, -2.5 * u], [1.15 * u, -2.0 * u], [-1.15 * u, -2.0 * u]]); ink(ctx, c, lw);
      for (var k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(-1.0 * u + k * 0.4 * u, -2.0 * u, 0.2 * u, 0, PI); ink(ctx, k % 2 ? c2 : c, lw * 0.8); }
    }
    // 손잡이
    seg(ctx, 1.15 * u, -1.0 * u, 1.65 * u, -1.35 * u, lw * 1.5); seg(ctx, 1.65 * u, -1.35 * u, 1.75 * u, -1.0 * u, lw * 1.5);
  };

  // ---------- 자전거 ----------
  T.park_bike = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, fr = hs(o.h, 50, 46), W = 0.62 * u;
    function wheel(x) { circ(ctx, x, -W, W); stroke(ctx, lw * 2.2); circ(ctx, x, -W, W); stroke(ctx, lw * 1.0, "#e8e2d4"); circ(ctx, x, -W, 0.08 * u); ink(ctx, "#bbb", lw * 0.7); for (var i = 0; i < 6; i++) { var a = i * PI / 3; seg(ctx, x, -W, x + Math.cos(a) * W * 0.95, -W + Math.sin(a) * W * 0.95, lw * 0.35); } }
    shadow(ctx, u * 1.4, u * 0.1);
    wheel(-0.95 * u); wheel(0.95 * u);
    ctx.beginPath(); ctx.moveTo(-0.95 * u, -W); ctx.lineTo(-0.2 * u, -1.25 * u); ctx.lineTo(0.55 * u, -1.25 * u); ctx.lineTo(0.95 * u, -W); stroke(ctx, lw * 2.8); ctx.beginPath(); ctx.moveTo(-0.95 * u, -W); ctx.lineTo(-0.2 * u, -1.25 * u); ctx.lineTo(0.55 * u, -1.25 * u); ctx.lineTo(0.95 * u, -W); stroke(ctx, lw * 1.4, fr);
    ctx.beginPath(); ctx.moveTo(-0.2 * u, -1.25 * u); ctx.lineTo(0, -W); ctx.lineTo(-0.95 * u, -W); stroke(ctx, lw * 2.8); ctx.beginPath(); ctx.moveTo(-0.2 * u, -1.25 * u); ctx.lineTo(0, -W); ctx.lineTo(-0.95 * u, -W); stroke(ctx, lw * 1.4, fr);
    seg(ctx, 0.55 * u, -1.25 * u, 0.7 * u, -1.65 * u, lw * 1.5); seg(ctx, 0.55 * u, -1.7 * u, 0.9 * u, -1.65 * u, lw * 1.5);
    rect(ctx, -0.5 * u, -1.58 * u, 0.5 * u, 0.14 * u, 3); ink(ctx, "#4a403a", lw); seg(ctx, -0.25 * u, -1.45 * u, -0.2 * u, -1.25 * u, lw * 1.3);
    circ(ctx, 0, -W, 0.1 * u); ink(ctx, "#888", lw * 0.7);
    if (v === 1) { rect(ctx, 0.7 * u, -1.7 * u, 0.5 * u, 0.4 * u, 3); ink(ctx, hs(36, 45, 62), lw); for (var i = 0; i < 3; i++) seg(ctx, 0.78 * u + i * 0.15 * u, -1.68 * u, 0.78 * u + i * 0.15 * u, -1.32 * u, lw * 0.4); }
    if (v === 2) { rect(ctx, -0.72 * u, -1.95 * u, 0.4 * u, 0.4 * u, 6); ink(ctx, hs(o.h + 150, 45, 62), lw); seg(ctx, -0.5 * u, -1.55 * u, -0.5 * u, -1.35 * u, lw); }
  };

  // ---------- 유모차 ----------
  T.park_stroller = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 40, 70), cd = hs(o.h, 42, 58);
    shadow(ctx, u * 1.0, u * 0.1);
    circ(ctx, -0.6 * u, -0.25 * u, 0.25 * u); ink(ctx, "#6b625a", lw); circ(ctx, 0.6 * u, -0.25 * u, 0.25 * u); ink(ctx, "#6b625a", lw);
    circ(ctx, -0.6 * u, -0.25 * u, 0.08 * u); ink(ctx, "#ddd", lw * 0.6); circ(ctx, 0.6 * u, -0.25 * u, 0.08 * u); ink(ctx, "#ddd", lw * 0.6);
    seg(ctx, -0.6 * u, -0.25 * u, -0.45 * u, -0.7 * u, lw * 1.2); seg(ctx, 0.6 * u, -0.25 * u, 0.4 * u, -0.7 * u, lw * 1.2);
    ctx.beginPath(); ctx.moveTo(-0.85 * u, -0.8 * u); ctx.quadraticCurveTo(-0.8 * u, -0.45 * u, -0.4 * u, -0.45 * u); ctx.lineTo(0.55 * u, -0.45 * u); ctx.quadraticCurveTo(0.8 * u, -0.5 * u, 0.9 * u, -0.85 * u); ctx.closePath(); ink(ctx, c, lw);
    // 아기
    circ(ctx, 0.25 * u, -1.0 * u, 0.28 * u); ink(ctx, hs(26, 50, 82), lw); circ(ctx, 0.18 * u, -1.02 * u, 0.025 * u); ctx.fillStyle = INK; ctx.fill(); circ(ctx, 0.36 * u, -1.0 * u, 0.025 * u); ctx.fill();
    ctx.beginPath(); ctx.arc(0.27 * u, -0.95 * u, 0.06 * u, 0.2, 2.9); stroke(ctx, lw * 0.5);
    // 덮개
    ctx.beginPath(); ctx.moveTo(-0.9 * u, -0.8 * u); ctx.quadraticCurveTo(-0.85 * u, -1.55 * u, 0.2 * u, -1.5 * u); ctx.quadraticCurveTo(0.25 * u, -1.1 * u, -0.1 * u, -0.8 * u); ctx.closePath(); ink(ctx, cd, lw);
    if (v === 1) { ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = lw * 1.2; for (var i = -1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-1 * u + i * 0.25 * u, -1.6 * u); ctx.lineTo(-1.3 * u + i * 0.25 * u, -0.7 * u); ctx.stroke(); } ctx.restore(); }
    // 손잡이
    ctx.beginPath(); ctx.moveTo(-0.85 * u, -0.78 * u); ctx.lineTo(-1.1 * u, -1.4 * u); ctx.lineTo(-1.3 * u, -1.4 * u); stroke(ctx, lw * 1.6);
  };

  // ---------- 돗자리 ----------
  T.park_blanket = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 42, 76), c2 = hs(o.h, 40, 90), c3 = hs(o.h + 150, 30, 78);
    var P = [[-1.45 * u, -0.5 * u], [1.35 * u, -0.5 * u], [1.8 * u, 0], [-1.7 * u, 0]];
    ctx.save(); ctx.globalAlpha = 0.14; ctx.fillStyle = "#1e2a12"; poly(ctx, P.map(function (p) { return [p[0] + 0.05 * u, p[1] + 0.1 * u]; })); ctx.fill(); ctx.restore();
    poly(ctx, P); ink(ctx, c, lw);
    ctx.save(); poly(ctx, P); ctx.clip();
    if (v === 0) { for (var i = -3; i <= 4; i++) { ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(-1.7 * u + i * 0.55 * u, -0.5 * u); ctx.lineTo(-1.7 * u + i * 0.55 * u + 0.27 * u, -0.5 * u); ctx.lineTo(-1.8 * u + i * 0.62 * u + 0.3 * u, 0); ctx.lineTo(-1.8 * u + i * 0.62 * u, 0); ctx.fill(); } for (var j = 0; j < 3; j++) { ctx.fillStyle = "rgba(255,255,255,.3)"; ctx.fillRect(-2 * u, -0.5 * u + j * 0.2 * u, 4 * u, 0.09 * u); } }
    else if (v === 1) { ctx.fillStyle = c2; for (var a = -4; a < 5; a++) for (var b = 0; b < 3; b++) { if ((a + b) % 2) continue; circ(ctx, a * 0.35 * u + 0.1 * u, -0.4 * u + b * 0.2 * u, 0.07 * u); ctx.fill(); } }
    else { ctx.fillStyle = c3; for (var s = -4; s < 5; s++) { ctx.beginPath(); ctx.moveTo(s * 0.5 * u, -0.5 * u); ctx.lineTo(s * 0.5 * u + 0.2 * u, -0.5 * u); ctx.lineTo(s * 0.5 * u + 0.12 * u, 0); ctx.lineTo(s * 0.5 * u - 0.1 * u, 0); ctx.fill(); } }
    ctx.restore(); poly(ctx, P); stroke(ctx, lw);
  };
  T.park_basket = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, wk = hs(34, 48, 58), wd = hs(32, 48, 44), cl = hs(o.h, 48, 74);
    shadow(ctx, u * 0.85, u * 0.1);
    if (v === 0) { ctx.beginPath(); ctx.arc(0, -0.85 * u, 0.75 * u, PI, 0); stroke(ctx, lw * 2.2); ctx.beginPath(); ctx.arc(0, -0.85 * u, 0.75 * u, PI, 0); stroke(ctx, lw * 1.0, wd); }
    poly(ctx, [[-0.9 * u, -0.85 * u], [0.9 * u, -0.85 * u], [0.72 * u, 0], [-0.72 * u, 0]]); ink(ctx, wk, lw);
    ctx.save(); ctx.clip(); for (var i = 0; i < 5; i++) seg(ctx, -1 * u, -0.7 * u + i * 0.17 * u, 1 * u, -0.7 * u + i * 0.17 * u, lw * 0.5, wd); for (var j = -4; j < 5; j++) seg(ctx, j * 0.2 * u, -0.85 * u, j * 0.17 * u, 0, lw * 0.4, wd); ctx.restore();
    if (v === 0) { ctx.beginPath(); ctx.moveTo(-0.95 * u, -0.85 * u); ctx.quadraticCurveTo(-0.5 * u, -1.1 * u, 0, -1.0 * u); ctx.quadraticCurveTo(0.5 * u, -1.1 * u, 0.95 * u, -0.85 * u); ctx.closePath(); ink(ctx, cl, lw); ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,.45)"; for (var k = -3; k < 4; k++) ctx.fillRect(k * 0.28 * u, -1.2 * u, 0.14 * u, 0.4 * u); ctx.restore(); }
    else { ctx.beginPath(); ctx.moveTo(-0.95 * u, -0.85 * u); ctx.lineTo(0.95 * u, -0.85 * u); ctx.lineTo(0.85 * u, -0.95 * u); ctx.lineTo(-0.85 * u, -0.95 * u); ctx.closePath(); ink(ctx, wd, lw);
      ctx.save(); ctx.translate(-0.2 * u, -0.9 * u); ctx.rotate(-0.25); rect(ctx, 0, -1.3 * u, 0.28 * u, 1.3 * u, 0.14 * u); ink(ctx, hs(36, 55, 68), lw); seg(ctx, 0.05 * u, -0.9 * u, 0.23 * u, -0.9 * u, lw * 0.5); ctx.restore();
      rect(ctx, 0.15 * u, -1.7 * u, 0.22 * u, 0.85 * u, 0.08 * u); ink(ctx, hs(o.h + 160, 40, 62), lw); rect(ctx, 0.2 * u, -1.9 * u, 0.12 * u, 0.22 * u, 2); ink(ctx, "#cdbb9a", lw); }
  };
  T.park_lunch = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 40, 80);
    ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = "#1e2a12"; ell(ctx, 0, 0, u * 1.0, u * 0.28); ctx.fill(); ctx.restore();
    if (v === 0) { ell(ctx, 0, -0.1 * u, 1.0 * u, 0.32 * u); ink(ctx, c, lw); [[-0.3, -0.5], [0.3, -0.5], [0, -0.85]].forEach(function (q, i) { poly(ctx, [[q[0] * u - 0.3 * u, q[1] * u + 0.35 * u], [q[0] * u + 0.3 * u, q[1] * u + 0.35 * u], [q[0] * u + 0.25 * u, q[1] * u], [q[0] * u - 0.25 * u, q[1] * u]]); ink(ctx, hs(38, 55, 82), lw * 0.8); seg(ctx, q[0] * u - 0.25 * u, q[1] * u + 0.1 * u, q[0] * u + 0.25 * u, q[1] * u + 0.1 * u, lw * 0.8, hs(100, 40, 52)); seg(ctx, q[0] * u - 0.25 * u, q[1] * u + 0.2 * u, q[0] * u + 0.25 * u, q[1] * u + 0.2 * u, lw * 0.8, hs(5, 50, 60)); }); ell(ctx, 0, -0.12 * u, 1.0 * u, 0.32 * u); ctx.save(); ctx.clip(); ctx.restore(); }
    else if (v === 1) { rect(ctx, -1.0 * u, -0.6 * u, 2.0 * u, 0.6 * u, 4); ink(ctx, c, lw); seg(ctx, 0, -0.6 * u, 0, 0, lw); circ(ctx, -0.5 * u, -0.38 * u, 0.28 * u); ink(ctx, "#f4efe0", lw * 0.8); circ(ctx, 0.5 * u, -0.38 * u, 0.2 * u); ink(ctx, hs(6, 60, 60), lw * 0.8); circ(ctx, 0.55 * u, -0.22 * u, 0.15 * u); ink(ctx, hs(48, 70, 70), lw * 0.8); }
    else { ell(ctx, 0, -0.18 * u, 0.9 * u, 0.2 * u); ink(ctx, c, lw); ctx.beginPath(); ctx.moveTo(-0.9 * u, -0.2 * u); ctx.quadraticCurveTo(0, 0.6 * u, 0.9 * u, -0.2 * u); ctx.closePath(); ink(ctx, c, lw); [[-0.4, -0.45, 6], [0.1, -0.55, 100], [0.45, -0.4, 40], [-0.05, -0.3, 30]].forEach(function (q) { circ(ctx, q[0] * u, q[1] * u, 0.26 * u); ink(ctx, hs(q[2], 55, 58), lw * 0.8); }); }
  };
  T.park_cups = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 45, 66);
    ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = "#1e2a12"; ell(ctx, 0, 0, u * 1.0, u * 0.2); ctx.fill(); ctx.restore();
    if (v === 0) { poly(ctx, [[-0.5 * u, -1.2 * u], [-0.1 * u, -1.2 * u], [-0.15 * u, 0], [-0.45 * u, 0]]); ink(ctx, c, lw); rect(ctx, -0.5 * u, -1.35 * u, 0.4 * u, 0.15 * u, 2); ink(ctx, "#ece6d6", lw); [0.15, 0.62].forEach(function (x) { poly(ctx, [[x * u - 0.22 * u, -0.5 * u], [x * u + 0.22 * u, -0.5 * u], [x * u + 0.16 * u, 0], [x * u - 0.16 * u, 0]]); ink(ctx, "#ece6d6", lw * 0.9); }); }
    else if (v === 1) { rect(ctx, -0.55 * u, -1.1 * u, 0.5 * u, 1.1 * u, 0.12 * u); ink(ctx, c, lw); rect(ctx, -0.5 * u, -1.28 * u, 0.4 * u, 0.2 * u, 2); ink(ctx, hs(o.h, 20, 80), lw); circ(ctx, 0.5 * u, -0.3 * u, 0.3 * u); ink(ctx, "#ece6d6", lw); ctx.beginPath(); ctx.arc(0.78 * u, -0.3 * u, 0.12 * u, -1.4, 1.4); stroke(ctx, lw * 0.9); }
    else { [-0.5, 0.15, 0.7].forEach(function (x, i) { rect(ctx, x * u - 0.2 * u, -0.95 * u, 0.4 * u, 0.95 * u, 0.1 * u); ink(ctx, hs(o.h + i * 70, 45, 64), lw); rect(ctx, x * u - 0.12 * u, -1.15 * u, 0.24 * u, 0.2 * u, 2); ink(ctx, "#ddd", lw * 0.8); }); }
  };
  T.park_book = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 45, 54);
    ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = "#1e2a12"; ell(ctx, 0, 0, u * 1.0, u * 0.22); ctx.fill(); ctx.restore();
    if (v === 0) { poly(ctx, [[-0.9 * u, -0.1 * u], [0, -0.3 * u], [0.9 * u, -0.1 * u], [0.9 * u, -0.02 * u], [0, -0.2 * u], [-0.9 * u, -0.02 * u]]); ink(ctx, c, lw); poly(ctx, [[-0.85 * u, -0.1 * u], [0, -0.32 * u], [0, -0.22 * u], [-0.85 * u, -0.02 * u]]); ink(ctx, "#f4efe0", lw * 0.8); poly(ctx, [[0.85 * u, -0.1 * u], [0, -0.32 * u], [0, -0.22 * u], [0.85 * u, -0.02 * u]]); ink(ctx, "#fbf7ea", lw * 0.8); }
    else if (v === 1) { for (var i = 0; i < 3; i++) { rect(ctx, -0.8 * u + i * 0.1 * u, -0.28 * u * (i + 1), 1.5 * u, 0.26 * u, 2); ink(ctx, hs(o.h + i * 90, 45, 56), lw); seg(ctx, 0.6 * u, -0.28 * u * (i + 1) + 0.05 * u, 0.6 * u, -0.28 * u * i - 0.04 * u, lw * 0.6, "#f4efe0"); } }
    else { poly(ctx, [[-0.8 * u, -0.05 * u], [0.5 * u, -0.05 * u], [0.9 * u, -0.5 * u], [-0.4 * u, -0.5 * u]]); ink(ctx, hs(48, 45, 86), lw); for (var j = 0; j < 4; j++) seg(ctx, -0.5 * u + j * 0.1 * u, -0.4 * u + j * 0.09 * u, 0.5 * u + j * 0.1 * u, -0.4 * u + j * 0.09 * u, lw * 0.4); }
  };
  T.park_hat = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0;
    ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = "#1e2a12"; ell(ctx, 0, 0, u * 1.0, u * 0.2); ctx.fill(); ctx.restore();
    ell(ctx, 0, -0.18 * u, 1.0 * u, 0.3 * u); ink(ctx, v === 1 ? hs(o.h, 35, 70) : hs(42, 52, 72), lw);
    ctx.beginPath(); ctx.moveTo(-0.45 * u, -0.25 * u); ctx.quadraticCurveTo(-0.4 * u, -0.85 * u, 0, -0.85 * u); ctx.quadraticCurveTo(0.4 * u, -0.85 * u, 0.45 * u, -0.25 * u); ctx.closePath(); ink(ctx, v === 1 ? hs(o.h, 35, 70) : hs(42, 52, 72), lw);
    rect(ctx, -0.46 * u, -0.5 * u, 0.92 * u, 0.16 * u, 2); ink(ctx, hs(o.h, 55, 52), lw);
    if (v === 2) { ell(ctx, 0, -0.5 * u, 1.1 * u, 0.3 * u); ctx.fillStyle = "rgba(0,0,0,0)"; }
  };

  // ---------- 연 ----------
  T.park_kite = function (ctx, o) {
    var u = o.r, lw = lwOf(o) * 0.9, v = o.v | 0, c = hs(o.h, 55, 66), c2 = hs(o.h + 150, 50, 70), ax = o.ax || 0, ay = o.ay || 200;
    ctx.beginPath(); ctx.moveTo(0, 0.3 * u); ctx.quadraticCurveTo(ax * 0.2 + 0.1 * u, ay * 0.5, ax, ay); stroke(ctx, 1, "rgba(43,33,24,.75)");
    // 꼬리
    ctx.beginPath(); ctx.moveTo(0, 1.0 * u); ctx.bezierCurveTo(-0.5 * u, 1.5 * u, 0.5 * u, 1.9 * u, -0.1 * u, 2.5 * u); ctx.bezierCurveTo(0.2 * u, 2.8 * u, -0.3 * u, 3.0 * u, 0, 3.2 * u); stroke(ctx, lw, INK);
    [[-0.2, 1.38], [0.12, 1.85], [-0.1, 2.4], [0, 2.9]].forEach(function (q, i) { poly(ctx, [[q[0] * u - 0.2 * u, q[1] * u - 0.12 * u], [q[0] * u, q[1] * u], [q[0] * u - 0.2 * u, q[1] * u + 0.12 * u]]); ink(ctx, i % 2 ? c2 : c, lw * 0.8); poly(ctx, [[q[0] * u + 0.2 * u, q[1] * u - 0.12 * u], [q[0] * u, q[1] * u], [q[0] * u + 0.2 * u, q[1] * u + 0.12 * u]]); ink(ctx, i % 2 ? c2 : c, lw * 0.8); });
    if (v === 1) { poly(ctx, [[0, -1.0 * u], [0.95 * u, 0.9 * u], [-0.95 * u, 0.9 * u]]); ink(ctx, c, lw); poly(ctx, [[0, -1.0 * u], [0, 0.9 * u], [-0.95 * u, 0.9 * u]]); ink(ctx, c2, lw); }
    else { var P = [[0, -1.25 * u], [0.8 * u, -0.1 * u], [0, 1.0 * u], [-0.8 * u, -0.1 * u]]; poly(ctx, P); ink(ctx, c, lw); if (v === 2) { poly(ctx, [[0, -1.25 * u], [0.8 * u, -0.1 * u], [0, -0.1 * u]]); ink(ctx, c2, lw); poly(ctx, [[0, 1.0 * u], [-0.8 * u, -0.1 * u], [0, -0.1 * u]]); ink(ctx, c2, lw); } else { poly(ctx, [[0, -1.25 * u], [0, 1.0 * u], [-0.8 * u, -0.1 * u]]); ink(ctx, c2, lw); } seg(ctx, 0, -1.25 * u, 0, 1.0 * u, lw * 0.8); seg(ctx, -0.8 * u, -0.1 * u, 0.8 * u, -0.1 * u, lw * 0.8); }
  };
  I.park_kite = { noflip: false };

  // ---------- 풍선 (원점 = 손) ----------
  T.park_balloons = function (ctx, o) {
    var u = o.r, lw = lwOf(o) * 0.85, v = o.v | 0, n = 3 + v;
    var pos = [[-0.7, -2.5], [0.1, -3.1], [0.8, -2.4], [-0.1, -2.1], [0.5, -3.0]];
    for (var i = 0; i < n; i++) { var p = pos[i]; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(p[0] * u * 0.3 + 0.1 * u, p[1] * u * 0.5, p[0] * u, p[1] * u + 0.4 * u); stroke(ctx, 1, "rgba(43,33,24,.75)"); }
    for (var j = 0; j < n; j++) { var q = pos[j], cx = q[0] * u, cy = q[1] * u; ell(ctx, cx, cy, 0.38 * u, 0.48 * u); ink(ctx, hs(o.h + j * (360 / n), 55, 66), lw); poly(ctx, [[cx - 0.06 * u, cy + 0.46 * u], [cx + 0.06 * u, cy + 0.46 * u], [cx, cy + 0.55 * u]]); ink(ctx, hs(o.h + j * (360 / n), 55, 56), lw * 0.7); ctx.beginPath(); ctx.arc(cx - 0.12 * u, cy - 0.1 * u, 0.22 * u, 3.6, 4.6); stroke(ctx, lw * 0.9, "rgba(255,255,255,.7)"); }
  };
  T.park_bubbles = function (ctx, o) {
    var u = o.r, lw = lwOf(o) * 0.7, v = o.v | 0, n = 5 + v * 2, R = ART.rnd(o.k | 0);
    for (var i = 0; i < n; i++) { var x = (R() - 0.3) * 2.4 * u, y = -R() * 2.0 * u, r = (0.12 + R() * 0.3) * u * (i === 0 ? 1.5 : 1); circ(ctx, x, y, r); ctx.fillStyle = hs(o.h + R() * 40, 60, 90, 0.35); ctx.fill(); stroke(ctx, lw, "rgba(43,33,24,.65)"); ctx.beginPath(); ctx.arc(x, y, r * 0.65, 3.6, 4.6); stroke(ctx, lw, "rgba(255,255,255,.9)"); }
  };
  // ---------- 오리와 연못 ----------
  T.park_ducks = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 65, 66);
    ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.2; ell(ctx, 0, 0.05 * u, 1.5 * u, 0.28 * u); ctx.stroke(); ell(ctx, 0.3 * u, 0.1 * u, 2.1 * u, 0.4 * u); ctx.globalAlpha = 0.5; ctx.stroke(); ctx.restore();
    function duck(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.beginPath(); ctx.moveTo(-0.7 * u, -0.1 * u); ctx.quadraticCurveTo(-0.95 * u, -0.5 * u, -0.7 * u, -0.6 * u); ctx.quadraticCurveTo(0, -0.2 * u, 0.5 * u, -0.7 * u); ctx.quadraticCurveTo(0.7 * u, -0.1 * u, 0.4 * u, 0.05 * u); ctx.closePath(); ink(ctx, c, lw);
      ctx.beginPath(); ctx.moveTo(-0.3 * u, -0.35 * u); ctx.quadraticCurveTo(0, -0.1 * u, 0.2 * u, -0.45 * u); stroke(ctx, lw * 0.8);
      circ(ctx, 0.5 * u, -0.85 * u, 0.26 * u); ink(ctx, c, lw); poly(ctx, [[0.72 * u, -0.9 * u], [1.05 * u, -0.8 * u], [0.72 * u, -0.72 * u]]); ink(ctx, hs(26, 80, 60), lw * 0.8); circ(ctx, 0.55 * u, -0.9 * u, 0.04 * u); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); }
    if (v === 0) { duck(-0.6 * u, 0, 1); duck(0.9 * u, 0.12 * u, 0.8); }
    else if (v === 1) { duck(-1.0 * u, 0, 0.9); duck(0.2 * u, 0.1 * u, 1); duck(1.3 * u, 0, 0.75); }
    else { duck(-0.5 * u, 0, 1); duck(0.7 * u, 0.06 * u, 0.45); duck(1.2 * u, 0.04 * u, 0.4); duck(1.6 * u, 0.1 * u, 0.4); }
  };
  T.park_boat = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0;
    ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.2; ell(ctx, 0, 0, 1.2 * u, 0.2 * u); ctx.stroke(); ctx.restore();
    poly(ctx, [[-0.8 * u, -0.3 * u], [0.8 * u, -0.3 * u], [0.5 * u, 0.05 * u], [-0.5 * u, 0.05 * u]]); ink(ctx, hs(o.h + 180, 40, 60), lw);
    seg(ctx, 0, -0.3 * u, 0, -1.7 * u, lw * 1.2);
    poly(ctx, [[0.06 * u, -1.65 * u], [0.7 * u, -0.45 * u], [0.06 * u, -0.45 * u]]); ink(ctx, hs(o.h, 55, 76), lw);
    poly(ctx, [[-0.06 * u, -1.35 * u], [-0.5 * u, -0.45 * u], [-0.06 * u, -0.45 * u]]); ink(ctx, v === 1 ? hs(o.h + 40, 50, 74) : "#f1ecde", lw);
  };
  T.park_fountain = function (ctx, o) {
    var u = o.r, lw = lwOf(o), st = hs(35, 12, 76), sd = hs(35, 12, 64), wt = hs(195, 45, 84);
    ell(ctx, 0, 0, 1.6 * u, 0.5 * u); ink(ctx, st, lw); ell(ctx, 0, -0.18 * u, 1.45 * u, 0.4 * u); ink(ctx, wt, lw);
    rect(ctx, -0.14 * u, -1.5 * u, 0.28 * u, 1.3 * u, 2); ink(ctx, st, lw); ell(ctx, 0, -1.0 * u, 0.75 * u, 0.2 * u); ink(ctx, st, lw); ell(ctx, 0, -1.03 * u, 0.62 * u, 0.13 * u); ink(ctx, wt, lw * 0.8);
    ell(ctx, 0, -1.5 * u, 0.4 * u, 0.1 * u); ink(ctx, st, lw);
    ctx.lineCap = "round"; [-1, 1].forEach(function (s) { ctx.beginPath(); ctx.moveTo(0, -1.6 * u); ctx.quadraticCurveTo(s * 0.9 * u, -2.5 * u, s * 1.1 * u, -1.0 * u); stroke(ctx, lw * 1.6, "rgba(43,33,24,.5)"); ctx.beginPath(); ctx.moveTo(0, -1.6 * u); ctx.quadraticCurveTo(s * 0.9 * u, -2.5 * u, s * 1.1 * u, -1.0 * u); stroke(ctx, lw * 0.9, "#f4fbff"); });
    ctx.beginPath(); ctx.moveTo(0, -1.55 * u); ctx.lineTo(0, -2.4 * u); stroke(ctx, lw * 1.6, "rgba(43,33,24,.5)"); ctx.beginPath(); ctx.moveTo(0, -1.55 * u); ctx.lineTo(0, -2.4 * u); stroke(ctx, lw * 0.9, "#f4fbff");
  };
  T.park_rock = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h % 40 + 15, 8, 62);
    function st(x, y, w, h) { ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x - w * 0.9, y - h, x - w * 0.2, y - h * 1.05); ctx.quadraticCurveTo(x + w * 0.7, y - h * 1.1, x + w, y); ctx.closePath(); ink(ctx, c, lw); ctx.save(); ctx.clip(); ctx.fillStyle = hs(o.h % 40 + 15, 8, 52); ctx.fillRect(x + w * 0.1, y - h * 1.2, w, h * 1.3); ctx.restore(); }
    shadow(ctx, u * 1.2, u * 0.15); st(-0.4 * u, 0, 0.7 * u, 0.6 * u); if (v >= 1) st(0.5 * u, 0, 0.5 * u, 0.4 * u); if (v === 2) st(0.05 * u, 0.0, 0.3 * u, 0.9 * u);
  };

  // ---------- 꽃밭 / 화분 ----------
  T.park_flowers = function (ctx, o) {
    var u = o.r, lw = lwOf(o) * 0.8, v = o.v | 0, R = ART.rnd(o.k | 0);
    ctx.beginPath(); ctx.moveTo(-1.5 * u, 0); ctx.quadraticCurveTo(-1.6 * u, -0.45 * u, -1.0 * u, -0.5 * u); ctx.lineTo(1.0 * u, -0.5 * u); ctx.quadraticCurveTo(1.7 * u, -0.45 * u, 1.55 * u, 0); ctx.quadraticCurveTo(0, 0.12 * u, -1.5 * u, 0); ink(ctx, hs(26, 32, 40), lw * 1.2);
    var n = 11; for (var i = 0; i < n; i++) { var x = -1.35 * u + i * 2.7 * u / (n - 1), y = -0.3 * u - R() * 0.15 * u, h = (0.7 + R() * 0.6) * u; seg(ctx, x, y, x + (R() - 0.5) * 0.15 * u, y - h, lw * 1.2, hs(110, 40, 40)); circ(ctx, x, y - h - 0.05 * u, 0.0); }
    for (var j = 0; j < n; j++) { var xx = -1.35 * u + j * 2.7 * u / (n - 1) + (R() - 0.5) * 0.1 * u, hh = (0.75 + R() * 0.55) * u, yy = -0.32 * u - hh; var col = hs(o.h + (j % 3) * (v === 2 ? 50 : 8), 62, v === 1 ? 92 : 66);
      if (v === 0) { ctx.beginPath(); ctx.moveTo(xx - 0.14 * u, yy + 0.1 * u); ctx.lineTo(xx - 0.14 * u, yy - 0.1 * u); ctx.lineTo(xx - 0.06 * u, yy); ctx.lineTo(xx, yy - 0.15 * u); ctx.lineTo(xx + 0.06 * u, yy); ctx.lineTo(xx + 0.14 * u, yy - 0.1 * u); ctx.lineTo(xx + 0.14 * u, yy + 0.1 * u); ctx.quadraticCurveTo(xx, yy + 0.28 * u, xx - 0.14 * u, yy + 0.1 * u); ink(ctx, col, lw); }
      else { for (var a = 0; a < 6; a++) { ell(ctx, xx + Math.cos(a * 1.047) * 0.13 * u, yy + Math.sin(a * 1.047) * 0.13 * u, 0.09 * u, 0.06 * u, a * 1.047); ink(ctx, col, lw * 0.8); } circ(ctx, xx, yy, 0.07 * u); ink(ctx, hs(o.h2 || 50, 80, 62), lw * 0.7); } }
  };
  T.park_planter = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, pot = hs(o.h, 40, 58);
    shadow(ctx, u * 0.8, u * 0.1);
    for (var i = 0; i < (v === 0 ? 1 : 2); i++) { var x = v === 0 ? 0 : (i ? 0.55 : -0.5) * u, s = v === 0 ? 1 : (i ? 0.8 : 1);
      poly(ctx, [[x - 0.4 * u * s, -0.55 * u * s], [x + 0.4 * u * s, -0.55 * u * s], [x + 0.28 * u * s, 0], [x - 0.28 * u * s, 0]]); ink(ctx, i ? hs(o.h + 40, 40, 62) : pot, lw);
      blobs(ctx, [[x - 0.2 * u * s, -0.8 * u * s, 0.28 * u * s], [x + 0.2 * u * s, -0.82 * u * s, 0.28 * u * s], [x, -0.98 * u * s, 0.3 * u * s]], hs(108, 36, 52), hs(112, 38, 40), null, lw * 0.8, false);
      circ(ctx, x - 0.1 * u * s, -1.0 * u * s, 0.1 * u * s); ink(ctx, hs(o.h2 || 340, 60, 70), lw * 0.7); circ(ctx, x + 0.14 * u * s, -0.9 * u * s, 0.1 * u * s); ink(ctx, hs((o.h2 || 340) + 40, 60, 74), lw * 0.7); }
  };

  // ---------- 개 (원점 = 발, 목줄 anchor (ax,ay)) ----------
  T.park_dog = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, fur = hs(o.h, 45, 62), furD = hs(o.h, 45, 50), wh = hs(40, 30, 92), L = v === 2 ? 1.4 : 1.0;
    shadow(ctx, u * 1.1, u * 0.1);
    // 목줄
    if (o.ax != null) { ctx.beginPath(); ctx.moveTo(0.75 * u * L, -1.0 * u); ctx.quadraticCurveTo((0.75 * u * L + o.ax) / 2, Math.max(o.ay, -1.0 * u) + 0.2 * u, o.ax, o.ay); stroke(ctx, 1.2, hs(0, 60, 45)); }
    // 뒷다리/앞다리 (먼쪽)
    rect(ctx, -0.55 * u * L, -0.55 * u, 0.2 * u, 0.55 * u, 3); ink(ctx, furD, lw); rect(ctx, 0.5 * u * L, -0.55 * u, 0.2 * u, 0.55 * u, 3); ink(ctx, furD, lw);
    // 꼬리
    ctx.beginPath(); ctx.moveTo(-0.7 * u * L, -0.9 * u); ctx.quadraticCurveTo(-1.1 * u * L, -1.3 * u, -0.95 * u * L, -1.6 * u); stroke(ctx, lw * 3.4); ctx.beginPath(); ctx.moveTo(-0.7 * u * L, -0.9 * u); ctx.quadraticCurveTo(-1.1 * u * L, -1.3 * u, -0.95 * u * L, -1.6 * u); stroke(ctx, lw * 1.8, v === 0 ? wh : fur);
    ell(ctx, 0, -0.9 * u, 0.85 * u * L, 0.42 * u); ink(ctx, fur, lw);
    ctx.save(); ctx.clip(); ctx.fillStyle = wh; ell(ctx, 0.2 * u * L, -0.6 * u, 0.7 * u * L, 0.28 * u); ctx.fill(); if (v === 1) { ctx.fillStyle = "#2b2118"; [[-0.4, -1.1], [0.1, -1.2], [0.5, -0.9], [-0.1, -0.75]].forEach(function (q) { circ(ctx, q[0] * u * L, q[1] * u, 0.09 * u); ctx.fill(); }); } ctx.restore();
    rect(ctx, -0.35 * u * L, -0.55 * u, 0.2 * u, 0.55 * u, 3); ink(ctx, fur, lw); rect(ctx, 0.3 * u * L, -0.55 * u, 0.2 * u, 0.55 * u, 3); ink(ctx, fur, lw);
    // 머리
    var hx = 0.85 * u * L, hy = -1.3 * u;
    poly(ctx, [[hx - 0.2 * u, hy - 0.2 * u], [hx - 0.05 * u, hy - 0.5 * u], [hx + 0.1 * u, hy - 0.2 * u]]); ink(ctx, furD, lw);
    circ(ctx, hx, hy, 0.38 * u); ink(ctx, fur, lw);
    if (v === 1 || v === 2) { ell(ctx, hx - 0.28 * u, hy + 0.1 * u, 0.13 * u, 0.3 * u, 0.2); ink(ctx, v === 1 ? "#2b2118" : furD, lw); }
    ell(ctx, hx + 0.3 * u, hy + 0.1 * u, 0.24 * u, 0.17 * u); ink(ctx, wh, lw); circ(ctx, hx + 0.46 * u, hy + 0.04 * u, 0.06 * u); ctx.fillStyle = INK; ctx.fill(); circ(ctx, hx + 0.12 * u, hy - 0.06 * u, 0.045 * u); ctx.fill();
    ctx.beginPath(); ctx.arc(hx + 0.3 * u, hy + 0.17 * u, 0.1 * u, 0.2, 2.9); stroke(ctx, lw * 0.6);
    ell(ctx, hx + 0.3 * u, hy + 0.3 * u, 0.06 * u, 0.1 * u); ink(ctx, hs(350, 60, 70), lw * 0.6);
    // 목걸이
    ctx.beginPath(); ctx.moveTo(0.6 * u * L, -1.25 * u); ctx.lineTo(0.65 * u * L, -0.85 * u); stroke(ctx, lw * 1.8, hs(0, 60, 45));
  };

  // ---------- 기타 ----------
  T.park_guitar = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, body = hs(o.h, 52, v === 1 ? 46 : 60), wd = hs(30, 40, 38);
    ctx.save(); ctx.rotate(-0.85);
    if (v === 2) { circ(ctx, 0, -0.5 * u, 0.5 * u); ink(ctx, body, lw); rect(ctx, -0.07 * u, -2.0 * u, 0.14 * u, 1.5 * u, 1); ink(ctx, wd, lw); ctx.restore(); ctx.save(); ctx.rotate(-0.85); circ(ctx, 0, -0.5 * u, 0.12 * u); ink(ctx, "#2b2118", lw * 0.7); ctx.restore(); return; }
    rect(ctx, -0.09 * u, -2.5 * u, 0.18 * u, 1.9 * u, 1); ink(ctx, wd, lw); rect(ctx, -0.14 * u, -2.8 * u, 0.28 * u, 0.36 * u, 3); ink(ctx, wd, lw);
    ctx.beginPath(); ctx.moveTo(0, -1.2 * u); ctx.bezierCurveTo(0.6 * u, -1.3 * u, 0.6 * u, -0.7 * u, 0.5 * u, -0.5 * u); ctx.bezierCurveTo(0.7 * u, -0.2 * u, 0.5 * u, 0.2 * u, 0, 0.2 * u); ctx.bezierCurveTo(-0.5 * u, 0.2 * u, -0.7 * u, -0.2 * u, -0.5 * u, -0.5 * u); ctx.bezierCurveTo(-0.6 * u, -0.7 * u, -0.6 * u, -1.3 * u, 0, -1.2 * u); ink(ctx, body, lw);
    circ(ctx, 0, -0.5 * u, 0.17 * u); ink(ctx, "#2b2118", lw * 0.7); seg(ctx, 0, -0.5 * u, 0, -2.5 * u, lw * 0.4); rect(ctx, -0.14 * u, -0.1 * u, 0.28 * u, 0.07 * u, 1); ink(ctx, wd, lw * 0.8);
    ctx.restore();
  };
  T.park_frisbee = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 60, 62);
    ctx.save(); ctx.rotate(-0.25); ctx.strokeStyle = "rgba(43,33,24,.4)"; ctx.lineWidth = 1; [[-2.2, -0.15], [-2.0, 0.1], [-2.4, 0.3]].forEach(function (q) { ctx.beginPath(); ctx.moveTo(q[0] * u, q[1] * u); ctx.lineTo((q[0] + 0.8) * u, q[1] * u); ctx.stroke(); });
    ell(ctx, 0, 0, 0.9 * u, 0.28 * u); ink(ctx, c, lw); ell(ctx, 0, -0.03 * u, 0.55 * u, 0.15 * u); ink(ctx, hs(o.h, 60, 74), lw * 0.7); if (v === 1) { ell(ctx, 0, -0.03 * u, 0.25 * u, 0.07 * u); ink(ctx, "#fff", lw * 0.5); } ctx.restore();
  };
  T.park_shuttle = function (ctx, o) {
    var u = o.r, lw = lwOf(o);
    ctx.save(); ctx.rotate(0.5); circ(ctx, 0, 0, 0.22 * u); ink(ctx, "#f2ece0", lw); poly(ctx, [[-0.2 * u, 0.1 * u], [-0.55 * u, 0.9 * u], [0.55 * u, 0.9 * u], [0.2 * u, 0.1 * u]]); ink(ctx, "#fbf8f0", lw);
    seg(ctx, -0.1 * u, 0.2 * u, -0.25 * u, 0.88 * u, lw * 0.4); seg(ctx, 0.1 * u, 0.2 * u, 0.25 * u, 0.88 * u, lw * 0.4); ctx.restore();
  };
  T.park_net = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, tape = hs(o.h, 55, 62), pole = v === 1 ? hs(210, 20, 52) : hs(30, 25, 70);
    shadow(ctx, u * 1.8, u * 0.1);
    [-1.5, 1.5].forEach(function (x) { rect(ctx, x * u - 0.05 * u, -1.9 * u, 0.1 * u, 1.9 * u, 1); ink(ctx, pole, lw); circ(ctx, x * u, -1.9 * u, 0.08 * u); ink(ctx, pole, lw * 0.8); });
    rect(ctx, -1.5 * u, -1.75 * u, 3 * u, 0.9 * u, 0); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fill(); ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(43,33,24,.5)"; ctx.lineWidth = 0.7; for (var i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(-1.5 * u + i * 0.2 * u, -1.8 * u); ctx.lineTo(-1.5 * u + i * 0.2 * u, -0.8 * u); ctx.stroke(); } for (var j = 0; j < 6; j++) { ctx.beginPath(); ctx.moveTo(-1.5 * u, -1.75 * u + j * 0.18 * u); ctx.lineTo(1.5 * u, -1.75 * u + j * 0.18 * u); ctx.stroke(); } ctx.restore();
    rect(ctx, -1.5 * u, -1.85 * u, 3 * u, 0.16 * u, 1); ink(ctx, tape, lw); rect(ctx, -1.5 * u, -0.9 * u, 3 * u, 0.06 * u, 1); ink(ctx, tape, lw * 0.7);
  };
  T.park_yogamat = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 46, 66);
    if (v === 1) { ctx.beginPath(); ctx.moveTo(-0.5 * u, 0); ctx.lineTo(0.9 * u, 0); ctx.stroke(); rect(ctx, -0.9 * u, -0.35 * u, 1.8 * u, 0.35 * u, 0.17 * u); ink(ctx, c, lw); circ(ctx, 0.9 * u, -0.175 * u, 0.175 * u); ink(ctx, hs(o.h, 36, 80), lw); ctx.beginPath(); ctx.arc(0.9 * u, -0.175 * u, 0.08 * u, 0, 5); stroke(ctx, lw * 0.5); return; }
    var P = [[-0.6 * u, -0.5 * u], [0.6 * u, -0.5 * u], [0.95 * u, 0.05 * u], [-0.95 * u, 0.05 * u]]; ctx.save(); ctx.globalAlpha = 0.14; ctx.fillStyle = "#1e2a12"; poly(ctx, P.map(function (p) { return [p[0] + 0.04 * u, p[1] + 0.08 * u]; })); ctx.fill(); ctx.restore(); poly(ctx, P); ink(ctx, c, lw); seg(ctx, -0.5 * u, -0.38 * u, 0.5 * u, -0.38 * u, lw * 0.5, "rgba(255,255,255,.5)");
  };
  T.park_cooler = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 50, 56), lid = hs(o.h, 12, 92);
    shadow(ctx, u * 0.9, u * 0.1);
    if (v === 1) { rect(ctx, -0.8 * u, -0.95 * u, 1.6 * u, 0.95 * u, 0.3 * u); ink(ctx, c, lw); ctx.beginPath(); ctx.arc(0, -0.95 * u, 0.4 * u, PI, 0); stroke(ctx, lw * 1.4); rect(ctx, -0.5 * u, -0.65 * u, 1.0 * u, 0.35 * u, 3); ink(ctx, hs(o.h, 30, 78), lw * 0.8); seg(ctx, -0.8 * u, -0.95 * u, 0.8 * u, -0.95 * u, lw); return; }
    rect(ctx, -0.9 * u, -0.9 * u, 1.8 * u, 0.9 * u, 3); ink(ctx, c, lw); rect(ctx, -0.98 * u, -1.15 * u, 1.96 * u, 0.28 * u, 3); ink(ctx, lid, lw); rect(ctx, -0.3 * u, -1.3 * u, 0.6 * u, 0.15 * u, 3); ink(ctx, lid, lw); rect(ctx, -0.12 * u, -0.7 * u, 0.24 * u, 0.1 * u, 2); ink(ctx, lid, lw * 0.7);
  };
  T.park_umbrella = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 55, 66), c2 = hs(o.h + (v === 2 ? 60 : 0), v === 2 ? 55 : 10, v === 2 ? 70 : 94);
    seg(ctx, 0, 0, 0, -2.3 * u, lw * 3.2); seg(ctx, 0, 0, 0, -2.3 * u, lw * 1.6, "#d9d2c0");
    var P = function () { ctx.beginPath(); ctx.moveTo(-1.7 * u, -2.2 * u); ctx.quadraticCurveTo(0, -3.6 * u, 1.7 * u, -2.2 * u); ctx.quadraticCurveTo(1.2 * u, -2.35 * u, 0.85 * u, -2.2 * u); ctx.quadraticCurveTo(0.4 * u, -2.35 * u, 0, -2.2 * u); ctx.quadraticCurveTo(-0.4 * u, -2.35 * u, -0.85 * u, -2.2 * u); ctx.quadraticCurveTo(-1.2 * u, -2.35 * u, -1.7 * u, -2.2 * u); ctx.closePath(); };
    P(); ink(ctx, c, lw); ctx.save(); P(); ctx.clip(); ctx.fillStyle = c2; if (v === 1) { ctx.fillRect(-2 * u, -3.7 * u, 4 * u, 0.6 * u); } else { for (var i = -4; i < 4; i += 2) { ctx.beginPath(); ctx.moveTo(0, -3.0 * u); ctx.lineTo(i * 0.5 * u, -2.0 * u); ctx.lineTo((i + 1) * 0.5 * u, -2.0 * u); ctx.fill(); } } ctx.restore(); P(); stroke(ctx, lw);
    for (var k = -1; k <= 1; k++) seg(ctx, 0, -3.05 * u, k * 0.85 * u, -2.2 * u, lw * 0.5); circ(ctx, 0, -3.1 * u, 0.06 * u); ink(ctx, "#d9d2c0", lw * 0.6);
  };
  T.park_ball = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0;
    shadow(ctx, u * 0.8, u * 0.14);
    circ(ctx, 0, -u * 0.6, u * 0.6); ink(ctx, v === 1 ? hs(o.h, 60, 66) : v === 2 ? hs(o.h % 80 + 50, 70, 72) : "#f4f0e6", lw);
    ctx.save(); circ(ctx, 0, -u * 0.6, u * 0.6); ctx.clip(); ctx.translate(0, -u * 0.6);
    if (v === 0) { ctx.fillStyle = "#2b2118"; poly(ctx, [[0, -0.2 * u], [0.2 * u, -0.05 * u], [0.12 * u, 0.18 * u], [-0.12 * u, 0.18 * u], [-0.2 * u, -0.05 * u]]); ctx.fill(); [[-0.55, -0.1], [0.55, -0.1], [0, -0.58], [0.3, 0.5], [-0.3, 0.5]].forEach(function (q) { circ(ctx, q[0] * u, q[1] * u, 0.13 * u); ctx.fill(); }); }
    else if (v === 1) { ctx.fillStyle = hs(o.h + 150, 50, 90); for (var i = -1; i <= 1; i += 2) { ctx.beginPath(); ctx.moveTo(i * 0.15 * u, -0.7 * u); ctx.lineTo(i * 0.5 * u, -0.7 * u); ctx.lineTo(i * 0.5 * u, 0.7 * u); ctx.lineTo(i * 0.15 * u, 0.7 * u); ctx.fill(); } }
    else { ctx.strokeStyle = "#f4f0e6"; ctx.lineWidth = u * 0.1; ctx.beginPath(); ctx.arc(-0.65 * u, 0, 0.55 * u, -1, 1); ctx.stroke(); ctx.beginPath(); ctx.arc(0.65 * u, 0, 0.55 * u, 2.1, 4.2); ctx.stroke(); }
    ctx.restore(); circ(ctx, 0, -u * 0.6, u * 0.6); stroke(ctx, lw);
  };
  T.park_pigeons = function (ctx, o) {
    var u = o.r, lw = lwOf(o) * 0.9, v = o.v | 0, c = hs(o.h % 30 + 200, 8, 64);
    function bird(x, y, s, peck) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      seg(ctx, -0.05 * u, -0.3 * u, -0.05 * u, 0, lw * 0.9); seg(ctx, 0.1 * u, -0.3 * u, 0.1 * u, 0, lw * 0.9);
      ctx.beginPath(); ctx.moveTo(-0.55 * u, -0.4 * u); ctx.quadraticCurveTo(-0.5 * u, -0.8 * u, 0, -0.75 * u); ctx.quadraticCurveTo(0.45 * u, -0.6 * u, 0.4 * u, -0.35 * u); ctx.quadraticCurveTo(0, -0.2 * u, -0.55 * u, -0.4 * u); ink(ctx, c, lw);
      ctx.beginPath(); ctx.moveTo(-0.3 * u, -0.6 * u); ctx.quadraticCurveTo(0, -0.35 * u, 0.25 * u, -0.55 * u); stroke(ctx, lw * 0.7);
      var hx = 0.5 * u, hy = peck ? -0.45 * u : -0.95 * u; circ(ctx, hx, hy, 0.2 * u); ink(ctx, hs(o.h % 30 + 205, 18, 52), lw); poly(ctx, [[hx + 0.17 * u, hy - 0.04 * u], [hx + 0.42 * u, hy + (peck ? 0.18 : 0.04) * u], [hx + 0.16 * u, hy + 0.06 * u]]); ink(ctx, hs(40, 50, 60), lw * 0.6); circ(ctx, hx + 0.05 * u, hy - 0.05 * u, 0.035 * u); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); }
    bird(-0.9 * u, 0, 1, true); bird(0.1 * u, 0.1 * u, 0.9, false); if (v > 0) bird(1.1 * u, 0.05 * u, 0.95, true); if (v > 1) bird(-1.8 * u, 0.1 * u, 0.85, false);
  };
  T.park_butterfly = function (ctx, o) {
    var u = o.r, lw = lwOf(o) * 0.8, v = o.v | 0, c = hs(o.h, 70, 66);
    ctx.save(); ctx.rotate(-0.3); [[-1, 0], [1, 0]].forEach(function (s) { ell(ctx, s[0] * 0.5 * u, -0.3 * u, 0.5 * u, 0.7 * u, s[0] * 0.5); ink(ctx, c, lw); ell(ctx, s[0] * 0.4 * u, 0.5 * u, 0.3 * u, 0.4 * u, -s[0] * 0.5); ink(ctx, v ? hs(o.h + 40, 70, 74) : c, lw); });
    ell(ctx, 0, 0, 0.1 * u, 0.7 * u); ink(ctx, "#2b2118", lw * 0.7); ctx.restore();
  };
  T.park_bag = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 42, 56), cd = hs(o.h, 44, 44);
    shadow(ctx, u * 0.8, u * 0.1);
    if (v === 0) { rect(ctx, -0.6 * u, -1.2 * u, 1.2 * u, 1.2 * u, 0.3 * u); ink(ctx, c, lw); rect(ctx, -0.45 * u, -0.8 * u, 0.9 * u, 0.5 * u, 3); ink(ctx, cd, lw); seg(ctx, -0.45 * u, -0.55 * u, 0.45 * u, -0.55 * u, lw * 0.7); ctx.beginPath(); ctx.arc(0, -1.2 * u, 0.25 * u, PI, 0); stroke(ctx, lw * 1.2); }
    else if (v === 1) { poly(ctx, [[-0.7 * u, -0.9 * u], [0.7 * u, -0.9 * u], [0.6 * u, 0], [-0.6 * u, 0]]); ink(ctx, c, lw); ctx.beginPath(); ctx.moveTo(-0.4 * u, -0.9 * u); ctx.quadraticCurveTo(-0.4 * u, -1.6 * u, 0, -1.6 * u); ctx.quadraticCurveTo(0.4 * u, -1.6 * u, 0.4 * u, -0.9 * u); stroke(ctx, lw * 1.4); seg(ctx, -0.7 * u, -0.7 * u, 0.7 * u, -0.7 * u, lw * 0.6); }
    else { ctx.save(); ctx.rotate(-0.15); rect(ctx, -0.8 * u, -0.8 * u, 1.6 * u, 0.8 * u, 0.3 * u); ink(ctx, c, lw); rect(ctx, -0.5 * u, -0.65 * u, 0.5 * u, 0.4 * u, 3); ink(ctx, cd, lw); ctx.restore(); }
  };
  T.park_radio = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 40, 52);
    shadow(ctx, u * 0.9, u * 0.1);
    rect(ctx, -0.9 * u, -0.8 * u, 1.8 * u, 0.8 * u, 0.2 * u); ink(ctx, c, lw);
    [-0.5, 0.5].forEach(function (x) { circ(ctx, x * u, -0.4 * u, 0.28 * u); ink(ctx, hs(o.h, 10, 30), lw); circ(ctx, x * u, -0.4 * u, 0.1 * u); ink(ctx, hs(o.h, 10, 52), lw * 0.7); });
    rect(ctx, -0.25 * u, -0.65 * u, 0.5 * u, 0.2 * u, 2); ink(ctx, "#e7e0cf", lw * 0.7); ctx.beginPath(); ctx.arc(0, -0.9 * u, 0.4 * u, PI, 0); stroke(ctx, lw * 1.2);
    if (v === 1) { seg(ctx, 0.6 * u, -0.8 * u, 0.9 * u, -1.5 * u, lw * 0.9); }
  };
  T.park_tripod = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 12, 34);
    shadow(ctx, u * 0.6, u * 0.08);
    seg(ctx, 0, -1.6 * u, -0.6 * u, 0, lw * 1.3); seg(ctx, 0, -1.6 * u, 0.6 * u, 0, lw * 1.3); seg(ctx, 0, -1.6 * u, 0.05 * u, 0, lw * 1.3);
    rect(ctx, -0.35 * u, -2.15 * u, 0.7 * u, 0.5 * u, 4); ink(ctx, hs(o.h, 40, 46), lw); circ(ctx, 0.12 * u, -1.9 * u, 0.18 * u); ink(ctx, c, lw); circ(ctx, 0.12 * u, -1.9 * u, 0.07 * u); ink(ctx, hs(210, 60, 70), lw * 0.6); rect(ctx, -0.25 * u, -2.3 * u, 0.2 * u, 0.15 * u, 2); ink(ctx, c, lw * 0.8);
    if (v === 1) { rect(ctx, -0.5 * u, -2.5 * u, 0.4 * u, 0.5 * u, 2); }
  };
  T.park_skate = function (ctx, o) {
    var u = o.r, lw = lwOf(o), v = o.v | 0, c = hs(o.h, 55, 58);
    shadow(ctx, u * 1.0, u * 0.1);
    if (v === 0) { circ(ctx, -0.6 * u, -0.12 * u, 0.12 * u); ink(ctx, "#f1e8c8", lw * 0.8); circ(ctx, 0.6 * u, -0.12 * u, 0.12 * u); ink(ctx, "#f1e8c8", lw * 0.8); ctx.beginPath(); ctx.moveTo(-1.0 * u, -0.38 * u); ctx.lineTo(0.85 * u, -0.38 * u); ctx.quadraticCurveTo(1.1 * u, -0.45 * u, 1.15 * u, -0.6 * u); ctx.lineTo(1.08 * u, -0.6 * u); ctx.quadraticCurveTo(1.0 * u, -0.5 * u, 0.85 * u, -0.5 * u); ctx.lineTo(-0.85 * u, -0.5 * u); ctx.quadraticCurveTo(-1.0 * u, -0.5 * u, -1.1 * u, -0.65 * u); ctx.lineTo(-1.18 * u, -0.6 * u); ctx.quadraticCurveTo(-1.1 * u, -0.4 * u, -1.0 * u, -0.38 * u); ink(ctx, c, lw); }
    else { circ(ctx, -0.5 * u, -0.17 * u, 0.17 * u); ink(ctx, "#888", lw); circ(ctx, 0.6 * u, -0.17 * u, 0.17 * u); ink(ctx, "#888", lw); rect(ctx, -0.65 * u, -0.45 * u, 1.0 * u, 0.12 * u, 2); ink(ctx, c, lw); seg(ctx, 0.55 * u, -0.2 * u, 0.7 * u, -1.9 * u, lw * 1.5); seg(ctx, 0.45 * u, -1.9 * u, 0.95 * u, -1.9 * u, lw * 1.8); }
  };

  // ---------- 배경 ----------
  function mir(ctx, bgp, fn) { if (bgp.m) { ctx.save(); ctx.translate(960, 0); ctx.scale(-1, 1); fn(); ctx.restore(); } else fn(); }
  function pathX(bgp, y) { return bgp.pa + (y - 214) * bgp.ps + bgp.pm * Math.sin(bgp.pp + (y - 214) / 120); }
  function pathHW(y) { return 16 + (y - 214) * 0.24; }
  ART.parkPathX = pathX; ART.parkPathHW = pathHW;
  ART.tpl.park = {
    bg: function (ctx, rc, bgp) {
      mir(ctx, bgp, function () {
        var R = ART.rnd(bgp.seed || 7), sky = bgp.sky || 200, i, x, y;
        // 하늘 (평면 띠)
        ctx.fillStyle = hs(sky, 50, 84); ctx.fillRect(0, 0, 960, 230);
        ctx.fillStyle = hs(sky, 46, 88); ctx.fillRect(0, 70, 960, 160); ctx.fillStyle = hs(sky - 4, 40, 92); ctx.fillRect(0, 140, 960, 90);
        // 구름
        for (i = 0; i < 5; i++) { var cx = (bgp.cx || 100) + i * 210 + R() * 60, cy = 28 + R() * 70 + (i % 2) * 20, cw = 70 + R() * 60; ctx.save(); ctx.globalAlpha = 0.95; var cs = [[0, 0, 18], [cw * 0.25, -10, 22], [cw * 0.55, -4, 20], [cw * 0.8, 3, 15], [cw * 0.4, 5, 16]]; ctx.fillStyle = "#fff"; ctx.strokeStyle = "rgba(43,33,24,.35)"; ctx.lineWidth = 2.2; cs.forEach(function (c) { circ(ctx, cx + c[0], cy + c[1], c[2]); ctx.stroke(); }); cs.forEach(function (c) { circ(ctx, cx + c[0], cy + c[1], c[2]); ctx.fill(); }); ctx.restore(); }
        // 먼 도시 건물 (두 겹)
        function skyline(base, col, win, hmin, hmax, step, alpha) {
          x = -10; var RR = ART.rnd((bgp.seed || 7) * 3 + base);
          while (x < 970) { var w = 26 + RR() * 38, h = hmin + RR() * (hmax - hmin), kind = RR(); ctx.fillStyle = col; ctx.strokeStyle = "rgba(43,33,24," + alpha + ")"; ctx.lineWidth = 1.3;
            ctx.beginPath(); ctx.rect(x, base - h, w, h); ctx.fill(); ctx.stroke();
            if (kind < 0.22) { ctx.beginPath(); ctx.moveTo(x - 2, base - h); ctx.lineTo(x + w / 2, base - h - 20); ctx.lineTo(x + w + 2, base - h); ctx.closePath(); ctx.fill(); ctx.stroke(); }
            else if (kind < 0.4) { ctx.beginPath(); ctx.rect(x + w * 0.3, base - h - 22, w * 0.4, 22); ctx.fill(); ctx.stroke(); seg(ctx, x + w / 2, base - h - 22, x + w / 2, base - h - 36, 1.3, "rgba(43,33,24,.45)"); }
            else if (kind < 0.5) { ctx.beginPath(); ctx.arc(x + w / 2, base - h, w * 0.36, PI, 0); ctx.fill(); ctx.stroke(); }
            ctx.fillStyle = win; for (var wy = base - h + 8; wy < base - 8; wy += 12) for (var wx = x + 5; wx < x + w - 6; wx += 9) if (RR() < 0.8) ctx.fillRect(wx, wy, 4, 6);
            x += w + (RR() < 0.3 ? 6 : 0); }
        }
        skyline(214, hs(sky + 10, 22, 80), hs(sky, 30, 90), 50, 125, 0, 0.3);
        skyline(222, hs(sky + 14, 18, 72), hs(sky, 28, 84), 28, 82, 0, 0.35);
        // 먼 나무숲
        ctx.fillStyle = hs(104, 22, 56); ctx.strokeStyle = "rgba(43,33,24,.4)"; ctx.lineWidth = 1.4;
        var f = []; for (x = -20; x < 990; x += 22 + R() * 10) f.push([x, 226 - R() * 10, 20 + R() * 14]);
        f.forEach(function (c) { circ(ctx, c[0], c[1], c[2]); ctx.stroke(); }); f.forEach(function (c) { circ(ctx, c[0], c[1], c[2]); ctx.fill(); });
        ctx.fillStyle = hs(102, 20, 62); f.forEach(function (c) { circ(ctx, c[0] - 4, c[1] - 6, c[2] * 0.6); ctx.fill(); });
        // 잔디
        ctx.fillStyle = hs(96, 32, 68); ctx.fillRect(0, 232, 960, 408);
        ctx.fillStyle = hs(100, 30, 72); [[120, 330, 260, 40], [700, 300, 200, 30], [420, 470, 330, 40], [60, 560, 220, 30], [860, 560, 200, 40]].forEach(function (q) { ell(ctx, q[0], q[1], q[2], q[3]); ctx.fill(); });
        ctx.fillStyle = hs(92, 32, 62); [[380, 270, 280, 22], [820, 380, 160, 26], [200, 450, 180, 30], [700, 620, 300, 24]].forEach(function (q) { ell(ctx, q[0], q[1], q[2], q[3]); ctx.fill(); });
        // 호수
        var lw = bgp.lw || 340, ly = bgp.ly || 300;
        ctx.beginPath(); ctx.moveTo(-5, 230); ctx.lineTo(lw * 0.95, 230); ctx.bezierCurveTo(lw * 1.12, 245, lw * 1.05, 270, lw * 0.9, 282); ctx.bezierCurveTo(lw * 0.72, ly + 8, lw * 0.5, ly - 10, lw * 0.3, ly + 6); ctx.bezierCurveTo(lw * 0.15, ly + 12, 40, ly - 2, -5, ly + 6); ctx.closePath();
        ctx.lineWidth = 9; ctx.strokeStyle = hs(38, 36, 80); ctx.stroke(); ctx.fillStyle = hs(192, 38, 78); ctx.fill(); ctx.lineWidth = 1.8; ctx.strokeStyle = INK; ctx.stroke();
        ctx.save(); ctx.clip(); ctx.fillStyle = hs(192, 40, 84); ctx.fillRect(0, 232, lw * 1.2, 24); ctx.strokeStyle = "rgba(255,255,255,.65)"; ctx.lineWidth = 1.4; var RW = ART.rnd(55); for (i = 0; i < 26; i++) { var rx = RW() * lw, ry = 240 + RW() * (ly - 240), rw = 10 + RW() * 18; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.quadraticCurveTo(rx + rw / 2, ry - 3, rx + rw, ry); ctx.stroke(); }
        ctx.fillStyle = "rgba(255,255,255,.3)"; ctx.beginPath(); ctx.ellipse(lw * 0.5, 252, 120, 8, 0, 0, 2 * PI); ctx.fill(); ctx.restore();
        // 호숫가 갈대
        for (i = 0; i < 6; i++) { var gx = lw * 0.75 + i * 14 + R() * 10, gy = 268 + (i % 3) * 5; for (var bl = 0; bl < 4; bl++) seg(ctx, gx + bl * 3, gy, gx + bl * 3 + (bl - 1.5) * 5, gy - 18 - R() * 12, 1.6, hs(90, 30, 40)); }
        // 산책로
        var yy; ctx.beginPath(); ctx.moveTo(pathX(bgp, 214) - pathHW(214), 214); for (yy = 214; yy <= 640; yy += 10) ctx.lineTo(pathX(bgp, yy) - pathHW(yy), yy); for (yy = 640; yy >= 214; yy -= 10) ctx.lineTo(pathX(bgp, yy) + pathHW(yy), yy); ctx.closePath();
        ctx.lineWidth = 7; ctx.strokeStyle = hs(40, 30, 84); ctx.lineJoin = "round"; ctx.stroke(); ctx.fillStyle = hs(38, 36, 80); ctx.fill(); ctx.lineWidth = 1.7; ctx.strokeStyle = INK; ctx.stroke();
        ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(120,90,50,.28)"; ctx.lineWidth = 1.1; var RP = ART.rnd(31); for (yy = 220; yy < 640; yy += 18 + RP() * 6) { var px0 = pathX(bgp, yy), hw0 = pathHW(yy); ctx.beginPath(); ctx.moveTo(px0 - hw0, yy); ctx.quadraticCurveTo(px0, yy + 4, px0 + hw0, yy - 2); ctx.stroke(); }
        ctx.fillStyle = "rgba(255,255,255,.25)"; for (i = 0; i < 60; i++) { var py = 220 + RP() * 420; ctx.fillRect(pathX(bgp, py) + (RP() - 0.5) * 1.8 * pathHW(py), py, 2 + RP() * 2, 1.5); } ctx.restore();
        // 잔디 풀잎, 꽃
        ctx.lineCap = "round"; for (i = 0; i < 160; i++) { var tx = R() * 960, ty = 240 + R() * 400; if (Math.abs(tx - pathX(bgp, ty)) < pathHW(ty) + 6) continue; if (ty < 300 && tx < lw + 20) continue; var th = 4 + (ty - 230) / 60; ctx.strokeStyle = hs(100, 30, 44); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx - 2, ty - th); ctx.moveTo(tx + 1, ty); ctx.lineTo(tx + 2.5, ty - th * 0.9); ctx.moveTo(tx + 3, ty); ctx.lineTo(tx + 4, ty - th * 0.6); ctx.stroke(); }
        for (i = 0; i < 40; i++) { var fx = R() * 960, fy = 250 + R() * 390; if (Math.abs(fx - pathX(bgp, fy)) < pathHW(fy) + 6) continue; if (fy < 306 && fx < lw + 20) continue; circ(ctx, fx, fy, 1.6 + (fy - 240) / 200); ctx.fillStyle = hs([0, 48, 320, 55][i % 4], 60, 88); ctx.fill(); }
      });
    },
  };
  I.park_fountain = { noflip: false };
})();
