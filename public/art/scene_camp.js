/* 큰 장면 camp: 호숫가 캠핑장 (960x640). 물체 접두어 camp_ */
(function () {
  var A = window.ART; if (!A) return;
  var INK = A.INK, hs = A.hs, T = A.types, I = A.info;
  function ink(ctx, lw) { ctx.lineWidth = lw || 1.5; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function fi(ctx, col, lw) { ctx.fillStyle = col; ctx.fill(); ink(ctx, lw); }
  function ln(ctx, pts, lw, col) { ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]); ctx.strokeStyle = col || INK; ctx.lineWidth = lw || 1.2; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function ell(ctx, x, y, rx, ry, rot) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832); }
  function circ(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); }
  function shadow(ctx, w, h, a) { ctx.save(); ctx.fillStyle = "rgba(90,62,30," + (a == null ? 0.2 : a) + ")"; ell(ctx, 0, 0, w, h); ctx.fill(); ctx.restore(); }
  function poly(ctx, pts) { ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]); ctx.closePath(); }
  function lw(o, k) { return Math.max(1.3, o.r * (k || 0.04)); }
  var LW = 1.6;

  // ---------------- 배경 ----------------
  function shore(ctx, W) {   // 호숫가 기준선 (왼쪽이 물)
    var P = [[300, 196], [262, 214], [226, 246], [196, 290], [206, 332], [214, 380], [196, 418], [176, 452], [150, 492], [140, 528], [172, 560], [214, 596], [250, 640]];
    return P;
  }
  function pathShore(ctx, P, cont) {
    if (cont) ctx.lineTo(P[0][0], P[0][1]); else ctx.moveTo(P[0][0], P[0][1]);
    for (var i = 1; i < P.length - 1; i++) { var mx = (P[i][0] + P[i + 1][0]) / 2, my = (P[i][1] + P[i + 1][1]) / 2; ctx.quadraticCurveTo(P[i][0], P[i][1], mx, my); }
    ctx.lineTo(P[P.length - 1][0], P[P.length - 1][1]);
  }
  function leafy(ctx, x, y, s, col, r) {   // 물결 가장자리의 덤불 덩어리
    ctx.beginPath();
    var n = 9, i, a, rr;
    for (i = 0; i <= n; i++) { a = i / n * 6.2832; rr = s * (0.82 + r() * 0.3); var px = x + Math.cos(a) * rr * 1.25, py = y + Math.sin(a) * rr * 0.8; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.closePath(); fi(ctx, col, 1.2);
  }
  function cloud(ctx, x, y, s, col) {
    ctx.beginPath(); ctx.moveTo(x - s, y);
    ctx.bezierCurveTo(x - s * 1.05, y - s * 0.35, x - s * 0.55, y - s * 0.5, x - s * 0.3, y - s * 0.3);
    ctx.bezierCurveTo(x - s * 0.15, y - s * 0.75, x + s * 0.45, y - s * 0.75, x + s * 0.5, y - s * 0.3);
    ctx.bezierCurveTo(x + s * 0.95, y - s * 0.45, x + s * 1.25, y - s * 0.1, x + s * 1.0, y);
    ctx.closePath(); fi(ctx, col, 1.2);
  }
  A.tpl.camp = {
    bg: function (ctx, rc, p) {
      var r = A.rnd(p.seed || 7), sky = p.sky == null ? 202 : p.sky, sand = p.sand == null ? 36 : p.sand;
      ctx.save(); ctx.translate(rc.x, rc.y);
      if (p.m) { ctx.translate(960, 0); ctx.scale(-1, 1); }
      // 하늘
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, 230, [[0, hs(sky, 42, 84)], [1, hs(sky - 4, 40, 92)]]); ctx.fillRect(0, 0, 960, 260);
      // 구름
      cloud(ctx, 74 + (p.c1 || 0), 62, 62, "#f6eeee"); cloud(ctx, 430 + (p.c2 || 0), 112, 52, "#f5f1f2"); cloud(ctx, 860 + (p.c3 || 0), 40, 46, "#f4f0f0");
      // 먼 산
      var mh = p.mh == null ? 168 : p.mh;
      ctx.beginPath(); ctx.moveTo(0, 215); ctx.lineTo(0, 118 - (p.mp || 0)); ctx.quadraticCurveTo(40, 66 - (p.mp || 0), 96, 82); ctx.lineTo(150, 122); ctx.quadraticCurveTo(200, 150, 232, 182); ctx.lineTo(236, 215); ctx.closePath(); fi(ctx, hs(mh, 14, 66), 1.4);
      ctx.beginPath(); ctx.moveTo(104, 215); ctx.lineTo(120, 150); ctx.quadraticCurveTo(160, 118, 210, 136); ctx.lineTo(272, 178); ctx.quadraticCurveTo(318, 196, 360, 215); ctx.closePath(); fi(ctx, hs(mh + 8, 12, 58), 1.4);
      ctx.save(); ctx.beginPath(); ctx.moveTo(0, 118 - (p.mp || 0)); ctx.quadraticCurveTo(40, 66 - (p.mp || 0), 96, 82); ctx.lineTo(120, 215); ctx.lineTo(0, 215); ctx.clip();
      ctx.strokeStyle = "rgba(60,85,80,.22)"; ctx.lineWidth = 1; for (var i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(10 + i * 8, 100 + i * 4); ctx.lineTo(0 + i * 8, 215); ctx.stroke(); } ctx.restore();
      // 물
      ctx.fillStyle = A.grad(ctx, 0, 205, 0, 640, [[0, hs(190, 22, 72)], [1, hs(186, 26, 66)]]); ctx.fillRect(0, 205, 420, 435);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 205, 420, 435); ctx.clip();
      ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.5; ctx.lineCap = "round";
      for (i = 0; i < 46; i++) { var wx = r() * 330, wy = 225 + r() * 410, wl = 18 + r() * 34; ctx.beginPath(); ctx.moveTo(wx, wy); ctx.bezierCurveTo(wx + wl * 0.3, wy - 3, wx + wl * 0.6, wy + 3, wx + wl, wy); ctx.stroke(); }
      ctx.strokeStyle = "rgba(60,100,110,.32)"; ctx.lineWidth = 1.2;
      for (i = 0; i < 40; i++) { wx = r() * 330; wy = 220 + r() * 415; wl = 14 + r() * 26; ctx.beginPath(); ctx.moveTo(wx, wy); ctx.bezierCurveTo(wx + wl * 0.3, wy - 3, wx + wl * 0.6, wy + 3, wx + wl, wy); ctx.stroke(); }
      ctx.restore();
      // 먼 숲 띠
      ctx.fillStyle = hs(96, 18, 74); ctx.beginPath(); ctx.moveTo(250, 215);
      for (i = 0; i <= 14; i++) ctx.quadraticCurveTo(250 + i * 50 + 14, 150 + (i % 3) * 8 + r() * 12, 250 + i * 50 + 50, 190 - (i % 2) * 8);
      ctx.lineTo(960, 215); ctx.closePath(); ctx.fill();
      ctx.fillStyle = hs(104, 18, 66); ctx.beginPath(); ctx.moveTo(300, 222);
      for (i = 0; i <= 12; i++) ctx.quadraticCurveTo(300 + i * 55 + 20, 174 + r() * 14, 300 + i * 55 + 55, 200 + (i % 2) * 6);
      ctx.lineTo(960, 222); ctx.closePath(); ctx.fill();
      // 땅 (모래색 둔덕)
      var P = shore(ctx), top = p.top == null ? 182 : p.top;
      ctx.beginPath(); ctx.moveTo(960, 640); ctx.lineTo(960, top + 8);
      ctx.bezierCurveTo(800, top - 6, 560, top - 14, 430, top - 2); ctx.bezierCurveTo(380, top + 4, 340, 188, 300, 196);
      pathShore(ctx, P, 1); ctx.lineTo(250, 640); ctx.closePath();
      ctx.fillStyle = A.grad(ctx, 0, 180, 0, 640, [[0, hs(sand + 2, 40, 70)], [0.5, hs(sand, 42, 64)], [1, hs(sand - 4, 40, 60)]]); ctx.fill();
      ctx.save(); ctx.clip();
      // 땅 얼룩
      for (i = 0; i < 34; i++) { ctx.fillStyle = r() < 0.5 ? "rgba(168,128,72,.16)" : "rgba(238,214,160,.28)"; ell(ctx, 260 + r() * 700, 200 + r() * 440, 20 + r() * 50, 6 + r() * 14, (r() - 0.5) * 0.4); ctx.fill(); }
      // 풀밭(상단 초록 기운)
      ctx.fillStyle = "rgba(128,140,70,.28)"; ctx.beginPath(); ctx.moveTo(300, 200); ctx.bezierCurveTo(500, 170, 800, 190, 960, 186); ctx.lineTo(960, 250); ctx.bezierCurveTo(800, 232, 540, 238, 330, 236); ctx.closePath(); ctx.fill();
      // 마른 풀 다발
      for (i = 0; i < 150; i++) {
        var gx = 250 + r() * 720, gy = 200 + r() * 440, gs = 5 + (gy - 200) / 440 * 8 + r() * 4, col = r() < 0.5 ? "#b9854a" : (r() < 0.5 ? "#c9a060" : "#a8924c");
        ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.lineCap = "round";
        for (var j = -2; j <= 2; j++) { ctx.beginPath(); ctx.moveTo(gx + j * 1.5, gy); ctx.quadraticCurveTo(gx + j * 3, gy - gs * 0.6, gx + j * 4.5 + (r() - 0.5) * 3, gy - gs * (0.8 + r() * 0.4)); ctx.stroke(); }
      }
      // 조약돌
      for (i = 0; i < 22; i++) { ctx.fillStyle = "rgba(150,140,125,.5)"; ell(ctx, 250 + r() * 700, 230 + r() * 400, 2 + r() * 3, 1.5 + r() * 2); ctx.fill(); }
      ctx.restore();
      // 물가 윤곽 + 젖은 모래
      ctx.beginPath(); pathShore(ctx, P); ctx.strokeStyle = hs(sand - 2, 30, 50); ctx.lineWidth = 7; ctx.stroke();
      ctx.beginPath(); pathShore(ctx, P); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.beginPath(); pathShore(ctx, P.map(function (q) { return [q[0] - 12, q[1] + 4]; })); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); pathShore(ctx, P.map(function (q) { return [q[0] - 28, q[1] + 8]; })); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1.5; ctx.stroke();
      // 윗 경계선(둔덕 능선)
      ctx.beginPath(); ctx.moveTo(960, top + 8); ctx.bezierCurveTo(800, top - 6, 560, top - 14, 430, top - 2); ctx.bezierCurveTo(380, top + 4, 340, 188, 300, 196); ctx.strokeStyle = "rgba(43,33,24,.55)"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.restore();
    }
  };

  // ---------------- 물체 ----------------
  function leafBlob(ctx, x, y, s, col, k) {
    var r = A.rnd(k), n = 10, i, pts = [];
    ctx.beginPath();
    for (i = 0; i < n; i++) { var a = i / n * 6.2832, rr = s * (0.85 + (i % 2) * 0.22 + r() * 0.1); pts.push([x + Math.cos(a) * rr * 1.3, y + Math.sin(a) * rr * 0.85]); }
    for (i = 0; i < n; i++) { var q = pts[i], q2 = pts[(i + 1) % n]; if (!i) ctx.moveTo((q[0] + q2[0]) / 2, (q[1] + q2[1]) / 2); var q3 = pts[(i + 1) % n], q4 = pts[(i + 2) % n]; ctx.quadraticCurveTo(q3[0], q3[1], (q3[0] + q4[0]) / 2, (q3[1] + q4[1]) / 2); }
    ctx.closePath(); fi(ctx, col, 1.3);
    ctx.strokeStyle = "rgba(43,33,24,.45)"; ctx.lineWidth = 1;
    for (i = 0; i < 6; i++) { var lx = x + (r() - 0.5) * s * 1.6, ly = y + (r() - 0.4) * s * 0.9; ctx.beginPath(); ctx.moveTo(lx - 3, ly + 2); ctx.quadraticCurveTo(lx, ly - 2, lx + 3, ly + 2); ctx.stroke(); }
  }
  T.camp_tree = function (ctx, o) {
    var u = o.r, r = A.rnd(o.k || 1), L = o.len || 220, w = u * 0.52 * (o.tw || 1), lean = o.lean || 0;
    shadow(ctx, w * 1.2, w * 0.22, 0.18);
    var tx = lean * L;
    ctx.beginPath(); ctx.moveTo(-w * 0.8, 0); ctx.quadraticCurveTo(-w * 0.45, -L * 0.08, -w * 0.4, -L * 0.3); ctx.bezierCurveTo(-w * 0.38 + tx * 0.3, -L * 0.6, -w * 0.34 + tx * 0.8, -L * 0.85, -w * 0.3 + tx, -L);
    ctx.lineTo(w * 0.3 + tx, -L); ctx.bezierCurveTo(w * 0.34 + tx * 0.8, -L * 0.85, w * 0.4 + tx * 0.3, -L * 0.6, w * 0.45, -L * 0.3); ctx.quadraticCurveTo(w * 0.5, -L * 0.08, w * 0.95, 0); ctx.closePath();
    fi(ctx, hs(30, 14, 58), LW);
    ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(70,55,40,.3)"; ctx.fillRect(w * 0.02, -L - 4, w, L + 8);
    ctx.strokeStyle = "rgba(43,33,24,.7)"; ctx.lineWidth = 1.2;
    for (var i = 0; i < 9; i++) { var bx = (r() - 0.5) * w * 1.3, by = -r() * L * 0.9, bl = 20 + r() * 40; ctx.beginPath(); ctx.moveTo(bx + tx * (-by / L), by); ctx.quadraticCurveTo(bx - 3 + tx * (-by / L), by - bl * 0.5, bx + 1 + tx * (-by / L), by - bl); ctx.stroke(); }
    ctx.restore();
    // 가지
    var br = o.br || [[0.62, -1, 0.5], [0.8, 1, 0.42], [0.45, 1, 0.3]];
    for (i = 0; i < br.length; i++) {
      var by0 = -L * br[i][0], d = br[i][1], bl2 = u * 1.3 * br[i][2] * 2, bx0 = tx * br[i][0];
      ctx.beginPath(); ctx.moveTo(bx0 - d * w * 0.2, by0 + 6); ctx.quadraticCurveTo(bx0 + d * bl2 * 0.5, by0 - bl2 * 0.2, bx0 + d * bl2, by0 - bl2 * 0.7); ctx.lineTo(bx0 + d * bl2 - d * 4, by0 - bl2 * 0.75); ctx.quadraticCurveTo(bx0 + d * bl2 * 0.45, by0 - bl2 * 0.3 - 8, bx0 + d * w * 0.2, by0 - 14); ctx.closePath(); fi(ctx, hs(30, 14, 56), 1.4);
      if (o.leaf) leafBlob(ctx, bx0 + d * bl2, by0 - bl2 * 0.8, u * 0.4, hs(o.gh || 96, 28, 44), (o.k || 1) + i * 7);
    }
    if (o.leaf) { leafBlob(ctx, tx - w * 1.6, -L + 4, u * 0.62, hs(o.gh || 96, 30, 42), (o.k || 1) + 3); leafBlob(ctx, tx + w * 1.5, -L - 6, u * 0.5, hs((o.gh || 96) + 6, 30, 46), (o.k || 1) + 9); }
  };
  I.camp_tree = { noflip: false };

  T.camp_tent = function (ctx, o) {
    var u = o.r, hue = o.h, v = o.v | 0;
    shadow(ctx, u * 1.9, u * 0.14, 0.2);
    var base = hs(hue, 45, 62), dark = hs(hue, 42, 52), light = hs(hue, 48, 70);
    // 오른쪽 지붕 면
    poly(ctx, [0, -1.5 * u, 1.75 * u, -1.35 * u, 2.65 * u, -0.06 * u, 1.2 * u, 0]); fi(ctx, dark, LW);
    // 앞 삼각 면
    poly(ctx, [-1.3 * u, 0, 0, -1.5 * u, 1.2 * u, 0]); fi(ctx, base, LW);
    // 문
    poly(ctx, [-0.62 * u, 0, -0.08 * u, -0.98 * u, 0.5 * u, 0]); fi(ctx, "#4a3b2c", 1.3);
    poly(ctx, [-0.62 * u, 0, -0.08 * u, -0.98 * u, -0.28 * u, 0]); fi(ctx, light, 1.3);
    if (v === 1) { ln(ctx, [-0.08 * u, -1.42 * u, -0.08 * u, -0.99 * u], 1.2); }
    // 능선 막대 + 로프
    ln(ctx, [0, -1.5 * u, 0.1 * u, -1.6 * u], LW * 1.2);
    ln(ctx, [-1.3 * u, 0, -1.9 * u, 0.1 * u], 1, "rgba(43,33,24,.7)"); ln(ctx, [2.65 * u, -0.06 * u, 3.1 * u, 0.04 * u], 1, "rgba(43,33,24,.7)");
    ctx.strokeStyle = "rgba(43,33,24,.45)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0.9 * u, -0.1 * u); ctx.lineTo(2.1 * u, -1.0 * u); ctx.stroke();
    ln(ctx, [-1.3 * u, 0, -1.3 * u, 6], 2); ln(ctx, [1.2 * u, 0, 1.2 * u, 5], 2);
    for (var i = 1; i < 4; i++) ln(ctx, [0 + i * 0.58 * u, -1.5 * u + i * 0.04 * u, 1.2 * u + i * 0.35 * u, -0.01 * u * i], 0.8, "rgba(43,33,24,.4)");
  };
  I.camp_tent = { noflip: false };

  T.camp_bush = function (ctx, o) {
    var u = o.r, v = o.v | 0, r = A.rnd(o.k || 3), col = hs(o.h, 30, 42), col2 = hs(o.h + 8, 32, 50);
    shadow(ctx, u * 1.3, u * 0.14, 0.18);
    var bl = [[-0.8, -0.5, 0.55], [0, -0.85, 0.7], [0.8, -0.55, 0.6], [-0.35, -0.4, 0.55], [0.4, -0.4, 0.55]];
    if (v === 1) bl = [[-1.0, -0.45, 0.5], [-0.3, -0.7, 0.55], [0.4, -0.9, 0.6], [1.0, -0.5, 0.5], [0, -0.35, 0.6]];
    for (var i = 0; i < bl.length; i++) leafBlob(ctx, bl[i][0] * u, bl[i][1] * u, bl[i][2] * u * 0.95, i % 2 ? col2 : col, (o.k || 3) + i * 11);
    if (v === 2) { for (i = 0; i < 6; i++) { circ(ctx, (r() - 0.5) * u * 1.8, -r() * u * 0.9 - 0.2 * u, u * 0.07); fi(ctx, "#c9503c", 1); } }
    if (v === 3) { for (i = 0; i < 5; i++) { circ(ctx, (r() - 0.5) * u * 1.8, -r() * u * 0.9 - 0.2 * u, u * 0.08); fi(ctx, "#f0e6c8", 1); } }
  };

  T.camp_log = function (ctx, o) {
    var u = o.r, v = o.v | 0, L = 1.7 * u, t = 0.36 * u, c = hs(o.h, 32, 40);
    shadow(ctx, L * 1.05, t * 0.4, 0.2);
    ctx.beginPath(); ctx.moveTo(-L, -t * 0.1); ctx.quadraticCurveTo(-L, -t * 2.05, -L + t * 0.3, -t * 2.05); ctx.lineTo(L - t * 0.2, -t * 2.0); ctx.lineTo(L - t * 0.2, -t * 0.0); ctx.quadraticCurveTo(0, t * 0.12, -L, -t * 0.1); ctx.closePath(); fi(ctx, c, LW);
    ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(60,40,25,.25)"; ctx.fillRect(-L, -t * 0.6, 2 * L, t * 0.7); ctx.restore();
    ctx.strokeStyle = "rgba(43,33,24,.65)"; ctx.lineWidth = 1.1; var r = A.rnd(o.k || 2);
    for (var i = 0; i < 8; i++) { var x = -L + r() * 2 * L, y = -t * (0.3 + r() * 1.5); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 10, y - 2, x + 18 + r() * 14, y + 1); ctx.stroke(); }
    // 단면
    ell(ctx, L - t * 0.15, -t * 1.0, t * 0.55, t * 1.02); fi(ctx, hs(o.h + 4, 40, 70), LW);
    ell(ctx, L - t * 0.15, -t * 1.0, t * 0.36, t * 0.68); ink(ctx, 0.9); ell(ctx, L - t * 0.15, -t * 1.0, t * 0.16, t * 0.32); ink(ctx, 0.9);
    if (v === 1) { poly(ctx, [-0.6 * u, -t * 2.0, -0.45 * u, -t * 3.2, -0.3 * u, -t * 2.0]); fi(ctx, c, 1.4); }
    if (v === 2) { ctx.fillStyle = "rgba(110,140,70,.7)"; for (i = 0; i < 6; i++) { ell(ctx, -0.9 * u + i * 0.18 * u, -t * 2.05, 0.1 * u, 0.05 * u); ctx.fill(); } }
  };

  T.camp_chair = function (ctx, o) {
    var u = o.r, v = o.v | 0, wood = "#c58b52", cv = hs(o.h, 42, 58), cv2 = hs(o.h, 42, 66);
    shadow(ctx, 0.9 * u, 0.1 * u, 0.2);
    var lg = function (x0, y0, x1, y1) { ln(ctx, [x0, y0, x1, y1], LW * 2.4, INK); ln(ctx, [x0, y0, x1, y1], LW * 1.2, wood); };
    lg(-0.5 * u, 0, -0.38 * u, -0.95 * u); lg(0.62 * u, 0, 0.5 * u, -0.9 * u);
    // 등받이 지지대
    lg(-0.48 * u, -0.95 * u, -0.7 * u, -1.95 * u);
    // 등받이
    poly(ctx, [-0.46 * u, -1.0 * u, -0.69 * u, -1.9 * u, -0.38 * u, -1.9 * u, -0.2 * u, -1.0 * u]); fi(ctx, v === 2 ? cv2 : cv, LW);
    if (v === 1) { ln(ctx, [-0.5 * u, -1.35 * u, -0.28 * u, -1.35 * u], 1.2); ln(ctx, [-0.56 * u, -1.6 * u, -0.34 * u, -1.6 * u], 1.2); }
    // 좌석
    poly(ctx, [-0.46 * u, -0.95 * u, 0.6 * u, -0.92 * u, 0.5 * u, -0.8 * u, -0.34 * u, -0.8 * u]); fi(ctx, cv, LW);
    // 앞 다리
    lg(0.62 * u, 0, 0.35 * u, -0.9 * u); lg(-0.5 * u, 0, -0.08 * u, -0.92 * u);
    // 팔걸이
    lg(-0.58 * u, -1.35 * u, 0.58 * u, -1.28 * u); lg(0.58 * u, -1.28 * u, 0.5 * u, -0.92 * u);
    if (v === 2) { ln(ctx, [0.1 * u, -1.3 * u, 0.1 * u, -0.95 * u], 1.2); }
  };

  T.camp_cooler = function (ctx, o) {
    var u = o.r, v = o.v | 0, bc = hs(o.h, 42, 52), lid = "#eef1f2";
    shadow(ctx, 1.1 * u, 0.12 * u, 0.2);
    ctx.beginPath(); ctx.moveTo(-0.95 * u, -0.7 * u); ctx.lineTo(-0.9 * u, -0.05 * u); ctx.quadraticCurveTo(0, 0.02 * u, 0.9 * u, -0.05 * u); ctx.lineTo(0.95 * u, -0.7 * u); ctx.closePath(); fi(ctx, bc, LW);
    ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(-u, -0.7 * u, 2 * u, 0.18 * u); ctx.restore();
    A.rrect(ctx, -1.0 * u, -0.95 * u, 2.0 * u, 0.3 * u, 3); fi(ctx, lid, LW);
    A.rrect(ctx, -0.25 * u, -1.1 * u, 0.5 * u, 0.15 * u, 3); fi(ctx, lid, LW);
    ln(ctx, [-0.95 * u, -0.78 * u, -0.95 * u, -0.7 * u], 1.2); // 걸쇠
    if (v === 1) { ln(ctx, [-0.9 * u, -0.42 * u, 0.92 * u, -0.42 * u], 3, "#eef1f2"); ln(ctx, [-0.9 * u, -0.42 * u, 0.92 * u, -0.42 * u], 1, INK); }
    if (v === 2) { circ(ctx, 0.3 * u, -0.38 * u, 0.14 * u); fi(ctx, "#f2c94c", 1.2); }
    ln(ctx, [-0.98 * u, -0.5 * u, -1.25 * u, -0.45 * u, -1.28 * u, -0.28 * u], 2.4); // 손잡이
  };

  T.camp_bucket = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 12, 78);
    shadow(ctx, 0.75 * u, 0.09 * u, 0.2);
    ctx.beginPath(); ctx.moveTo(-0.62 * u, -1.0 * u); ctx.lineTo(-0.48 * u, 0); ctx.quadraticCurveTo(0, 0.1 * u, 0.48 * u, 0); ctx.lineTo(0.62 * u, -1.0 * u); ctx.closePath(); fi(ctx, c, LW);
    ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(60,60,70,.14)"; ctx.fillRect(0.1 * u, -u, u, u); ctx.restore();
    ln(ctx, [-0.56 * u, -0.7 * u, 0.56 * u, -0.7 * u], 1, "rgba(43,33,24,.45)");
    ell(ctx, 0, -1.0 * u, 0.62 * u, 0.14 * u); fi(ctx, hs(195, 25, 76), LW);
    if (v === 1) { ctx.save(); ctx.translate(0.05 * u, -1.0 * u); ctx.rotate(-0.2); ctx.beginPath(); ctx.moveTo(-0.3 * u, 0); ctx.bezierCurveTo(-0.15 * u, -0.35 * u, 0.2 * u, -0.35 * u, 0.35 * u, -0.05 * u); ctx.closePath(); fi(ctx, "#97aab2", 1.2); ctx.restore(); }
    if (v === 2) { ln(ctx, [-0.2 * u, -1.0 * u, -0.1 * u, -1.5 * u], 2.2); ln(ctx, [0.1 * u, -1.0 * u, 0.25 * u, -1.45 * u], 2.2); }
    ctx.beginPath(); ctx.moveTo(-0.6 * u, -0.98 * u); ctx.bezierCurveTo(-0.5 * u, -1.55 * u, 0.5 * u, -1.55 * u, 0.6 * u, -0.98 * u); ink(ctx, 1.3);
    ln(ctx, [-0.2 * u, 0, 0.0, 0], 0);
  };

  T.camp_net = function (ctx, o) {
    var u = o.r, v = o.v | 0, hc = v ? "#4d6b86" : "#b98c52";
    shadow(ctx, 1.6 * u, 0.1 * u, 0.15);
    ln(ctx, [2.0 * u, -1.0 * u, -0.1 * u, -0.1 * u], LW * 2.5, INK); ln(ctx, [2.0 * u, -1.0 * u, -0.1 * u, -0.1 * u], LW * 1.3, hc);
    ctx.save(); ctx.translate(-0.7 * u, -0.1 * u); ctx.rotate(0.4); ell(ctx, 0, 0, 0.78 * u, 0.52 * u); ctx.fillStyle = "rgba(235,225,200,.55)"; ctx.fill();
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(43,33,24,.7)"; ctx.lineWidth = 0.9;
    for (var i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(i * 0.1 * u, -0.6 * u); ctx.lineTo(i * 0.1 * u + 0.15 * u, 0.6 * u); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-u, i * 0.07 * u); ctx.lineTo(u, i * 0.07 * u + 0.12 * u); ctx.stroke(); }
    ctx.restore(); ell(ctx, 0, 0, 0.78 * u, 0.52 * u); ink(ctx, LW * 1.6); ctx.restore();
  };

  T.camp_bag = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 28, 42), c2 = hs(o.h, 26, 34);
    shadow(ctx, 1.0 * u, 0.1 * u, 0.2);
    if (v === 0) {   // 더플백
      ctx.beginPath(); ctx.moveTo(-0.95 * u, -0.3 * u); ctx.quadraticCurveTo(-1.0 * u, -1.0 * u, -0.5 * u, -1.02 * u); ctx.lineTo(0.6 * u, -1.02 * u); ctx.quadraticCurveTo(1.0 * u, -1.0 * u, 0.95 * u, -0.3 * u); ctx.quadraticCurveTo(0.9 * u, 0, 0.5 * u, 0); ctx.lineTo(-0.5 * u, 0); ctx.quadraticCurveTo(-0.95 * u, 0, -0.95 * u, -0.3 * u); ctx.closePath(); fi(ctx, c, LW);
      A.rrect(ctx, -0.55 * u, -0.7 * u, 0.5 * u, 0.5 * u, 3); fi(ctx, c2, 1.3); ln(ctx, [-0.55 * u, -0.56 * u, -0.05 * u, -0.56 * u], 1.2);
      A.rrect(ctx, 0.1 * u, -0.7 * u, 0.55 * u, 0.5 * u, 3); fi(ctx, "#d9d0b8", 1.3);
      ctx.beginPath(); ctx.moveTo(-0.4 * u, -1.02 * u); ctx.bezierCurveTo(-0.3 * u, -1.5 * u, 0.3 * u, -1.5 * u, 0.4 * u, -1.02 * u); ink(ctx, 2);
    } else if (v === 1) {   // 새첼
      A.rrect(ctx, -0.8 * u, -0.95 * u, 1.6 * u, 0.9 * u, 6); fi(ctx, c, LW);
      ctx.beginPath(); ctx.moveTo(-0.8 * u, -0.95 * u); ctx.lineTo(0.8 * u, -0.95 * u); ctx.lineTo(0.76 * u, -0.45 * u); ctx.quadraticCurveTo(0, -0.3 * u, -0.76 * u, -0.45 * u); ctx.closePath(); fi(ctx, c2, LW);
      circ(ctx, 0, -0.45 * u, 0.07 * u); fi(ctx, "#e6d8a8", 1);
      ctx.beginPath(); ctx.moveTo(-0.78 * u, -0.9 * u); ctx.bezierCurveTo(-0.6 * u, -1.8 * u, 0.7 * u, -1.8 * u, 0.78 * u, -0.9 * u); ink(ctx, 2.4);
    } else {   // 배낭
      A.rrect(ctx, -0.6 * u, -1.5 * u, 1.2 * u, 1.5 * u, 0.4 * u); fi(ctx, c, LW);
      A.rrect(ctx, -0.45 * u, -0.8 * u, 0.9 * u, 0.55 * u, 4); fi(ctx, c2, 1.3);
      ln(ctx, [-0.4 * u, -1.1 * u, 0.4 * u, -1.1 * u], 1.2);
      A.rrect(ctx, -0.25 * u, -1.75 * u, 0.5 * u, 0.28 * u, 5); fi(ctx, c2, 1.2);
      A.rrect(ctx, -0.35 * u, -0.5 * u, 0.7 * u, 0.2 * u, 3); fi(ctx, "#cfc3a4", 1);
    }
  };

  T.camp_table = function (ctx, o) {
    var u = o.r, v = o.v | 0, top = hs(o.h, 6, 74);
    shadow(ctx, 2.0 * u, 0.18 * u, 0.2);
    ln(ctx, [-1.35 * u, 0, -1.1 * u, -1.65 * u], LW * 2.3); ln(ctx, [1.35 * u, 0, 1.1 * u, -1.65 * u], LW * 2.3);
    ln(ctx, [-1.15 * u, -0.05 * u, 1.35 * u, -0.9 * u], LW * 1.8, "#4b4b50"); ln(ctx, [1.15 * u, -0.05 * u, -1.35 * u, -0.9 * u], LW * 1.8, "#4b4b50");
    ln(ctx, [-1.35 * u, 0, -1.1 * u, -1.65 * u], LW * 1.2, "#8e929a"); ln(ctx, [1.35 * u, 0, 1.1 * u, -1.65 * u], LW * 1.2, "#8e929a");
    poly(ctx, [-1.7 * u, -1.65 * u, 1.7 * u, -1.65 * u, 1.55 * u, -1.9 * u, -1.55 * u, -1.9 * u]); fi(ctx, top, LW);
    A.rrect(ctx, -1.7 * u, -1.65 * u, 3.4 * u, 0.12 * u, 2); fi(ctx, hs(o.h, 8, 62), LW);
    if (v === 1) { ln(ctx, [-1.0 * u, -1.8 * u, 1.0 * u, -1.8 * u], 1, "rgba(43,33,24,.3)"); }
  };
  T.camp_stove = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 50, 40);
    A.rrect(ctx, -0.75 * u, -0.5 * u, 1.5 * u, 0.5 * u, 4); fi(ctx, c, LW);
    A.rrect(ctx, -0.55 * u, -0.7 * u, 1.1 * u, 0.2 * u, 3); fi(ctx, "#7c7c80", LW);
    circ(ctx, 0.5 * u, -0.25 * u, 0.1 * u); fi(ctx, "#d7d2c0", 1.1);
    if (v === 1) { ell(ctx, 0, -0.72 * u, 0.4 * u, 0.1 * u); fi(ctx, "#3a3a3e", 1.2); }
  };
  T.camp_pot = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 10, 72);
    if (v === 2) {   // 주전자
      ctx.beginPath(); ctx.moveTo(-0.5 * u, 0); ctx.lineTo(-0.42 * u, -0.8 * u); ctx.lineTo(0.42 * u, -0.8 * u); ctx.lineTo(0.5 * u, 0); ctx.closePath(); fi(ctx, c, LW);
      ctx.beginPath(); ctx.moveTo(0.4 * u, -0.7 * u); ctx.lineTo(0.85 * u, -1.0 * u); ctx.lineTo(0.8 * u, -0.9 * u); ctx.lineTo(0.42 * u, -0.5 * u); ctx.closePath(); fi(ctx, c, 1.2);
      ctx.beginPath(); ctx.moveTo(-0.4 * u, -0.8 * u); ctx.bezierCurveTo(-0.3 * u, -1.5 * u, 0.3 * u, -1.5 * u, 0.4 * u, -0.8 * u); ink(ctx, 1.8);
      circ(ctx, 0, -0.9 * u, 0.08 * u); fi(ctx, "#454548", 1);
      return;
    }
    ctx.beginPath(); ctx.moveTo(-0.62 * u, -0.8 * u); ctx.lineTo(-0.55 * u, 0); ctx.quadraticCurveTo(0, 0.08 * u, 0.55 * u, 0); ctx.lineTo(0.62 * u, -0.8 * u); ctx.closePath(); fi(ctx, c, LW);
    ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(60,70,90,.18)"; ctx.fillRect(0.1 * u, -u, u, u); ctx.restore();
    ell(ctx, 0, -0.8 * u, 0.62 * u, 0.12 * u); fi(ctx, v === 1 ? "#d9a45a" : "#e4e0d0", LW);
    ln(ctx, [-0.62 * u, -0.66 * u, -1.05 * u, -0.7 * u], 2.6); ln(ctx, [0.62 * u, -0.66 * u, 0.82 * u, -0.7 * u], 2.6);
  };

  T.camp_blanket = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 34, 78), c2 = hs(o.h + 20, 38, 64);
    var P = [-2.1 * u, 0, -1.5 * u, -0.9 * u, 1.9 * u, -0.9 * u, 2.4 * u, 0];
    poly(ctx, P); fi(ctx, c, LW);
    ctx.save(); ctx.clip();
    if (v === 1) { ctx.strokeStyle = c2; ctx.lineWidth = 0.11 * u; for (var i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 0.5 * u - 0.5 * u, 0); ctx.lineTo(i * 0.5 * u - 0.1 * u, -0.9 * u); ctx.stroke(); } }
    if (v === 2) { ctx.strokeStyle = c2; ctx.lineWidth = 0.1 * u; for (i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 0.5 * u - 0.5 * u, 0); ctx.lineTo(i * 0.5 * u - 0.1 * u, -0.9 * u); ctx.stroke(); } for (i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-2.3 * u, -i * 0.22 * u); ctx.lineTo(2.5 * u, -i * 0.22 * u); ctx.stroke(); } }
    ctx.fillStyle = "rgba(90,60,30,.12)"; ctx.fillRect(-3 * u, -0.25 * u, 6 * u, 0.3 * u); ctx.restore();
    poly(ctx, P); ink(ctx, LW);
    if (v === 0) { ln(ctx, [-1.95 * u, -0.12 * u, 2.2 * u, -0.12 * u], 1.2, c2); ln(ctx, [-1.8 * u, -0.28 * u, 2.1 * u, -0.28 * u], 1.2, c2); }
  };

  T.camp_hat = function (ctx, o) {
    var u = o.r, v = o.v | 0;
    shadow(ctx, 0.9 * u, 0.1 * u, 0.18);
    if (v === 2) {   // 캡
      ctx.beginPath(); ctx.moveTo(-0.55 * u, 0); ctx.quadraticCurveTo(-0.6 * u, -0.7 * u, 0, -0.72 * u); ctx.quadraticCurveTo(0.6 * u, -0.7 * u, 0.55 * u, 0); ctx.closePath(); fi(ctx, hs(o.h, 40, 48), LW);
      ctx.beginPath(); ctx.moveTo(0.4 * u, -0.1 * u); ctx.quadraticCurveTo(1.0 * u, -0.1 * u, 1.0 * u, 0.04 * u); ctx.lineTo(0.4 * u, 0.0); ctx.closePath(); fi(ctx, hs(o.h, 40, 40), LW);
      return;
    }
    ell(ctx, 0, -0.1 * u, 1.05 * u, 0.3 * u); fi(ctx, v === 1 ? hs(o.h, 25, 78) : "#d9bd7c", LW);
    ctx.beginPath(); ctx.moveTo(-0.55 * u, -0.15 * u); ctx.quadraticCurveTo(-0.55 * u, -0.8 * u, 0, -0.82 * u); ctx.quadraticCurveTo(0.55 * u, -0.8 * u, 0.55 * u, -0.15 * u); ctx.quadraticCurveTo(0, 0.05 * u, -0.55 * u, -0.15 * u); fi(ctx, v === 1 ? hs(o.h, 25, 82) : "#e4cc90", LW);
    ctx.beginPath(); ctx.moveTo(-0.55 * u, -0.22 * u); ctx.quadraticCurveTo(0, -0.05 * u, 0.55 * u, -0.22 * u); ctx.lineTo(0.55 * u, -0.34 * u); ctx.quadraticCurveTo(0, -0.17 * u, -0.55 * u, -0.34 * u); ctx.closePath(); fi(ctx, hs(o.h, 42, 40), 1.2);
  };

  T.camp_towel = function (ctx, o) {
    var u = o.r, c = hs(o.h, 40, 82), c2 = hs(o.h + 160, 45, 56);
    ctx.beginPath(); ctx.moveTo(-0.5 * u, -0.9 * u); ctx.lineTo(0.5 * u, -0.9 * u); ctx.lineTo(0.55 * u, 0); ctx.lineTo(0.3 * u, 0.1 * u); ctx.lineTo(0.1 * u, 0); ctx.lineTo(-0.2 * u, 0.1 * u); ctx.lineTo(-0.55 * u, 0); ctx.closePath(); fi(ctx, c, LW);
    ctx.save(); ctx.clip(); ctx.fillStyle = c2; ctx.fillRect(-u, -0.3 * u, 2 * u, 0.1 * u); ctx.fillRect(-u, -0.12 * u, 2 * u, 0.05 * u); ctx.restore();
    ln(ctx, [0.1 * u, -0.85 * u, 0.12 * u, -0.1 * u], 1, "rgba(43,33,24,.3)");
    ctx.beginPath(); ctx.moveTo(-0.5 * u, -0.9 * u); ctx.lineTo(0.5 * u, -0.9 * u); ink(ctx, 1.4);
  };

  T.camp_rock = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 18, 60), r = A.rnd(o.k || 5);
    shadow(ctx, 1.1 * u, 0.12 * u, 0.2);
    function one(x, y, s, col) {
      ctx.beginPath(); ctx.moveTo(x - s, y); ctx.quadraticCurveTo(x - s * 1.05, y - s * 0.7, x - s * 0.4, y - s * 0.85); ctx.quadraticCurveTo(x + s * 0.2, y - s * 1.1, x + s * 0.8, y - s * 0.6); ctx.quadraticCurveTo(x + s * 1.1, y - s * 0.3, x + s, y); ctx.closePath(); fi(ctx, col, LW);
      ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(60,55,50,.2)"; ctx.fillRect(x + s * 0.1, y - s * 1.2, s, s * 1.3); ctx.restore();
      ln(ctx, [x - s * 0.5, y - s * 0.4, x - s * 0.15, y - s * 0.5, x - s * 0.1, y - s * 0.3], 0.9, "rgba(43,33,24,.7)");
    }
    if (v === 0) one(0, 0, 0.9 * u, c);
    else if (v === 1) { one(-0.5 * u, 0, 0.6 * u, c); one(0.35 * u, 0, 0.8 * u, hs(o.h, 18, 66)); }
    else { one(-0.6 * u, 0, 0.5 * u, c); one(0.1 * u, 0, 0.85 * u, hs(o.h, 18, 56)); one(0.8 * u, 0, 0.4 * u, c); }
  };

  T.camp_reed = function (ctx, o) {
    var u = o.r, v = o.v | 0, r = A.rnd(o.k || 9), n = 9, i;
    for (i = 0; i < n; i++) {
      var x = (i - n / 2) * 0.12 * u + (r() - 0.5) * 0.1 * u, hgt = u * (1.1 + r() * 0.9), bend = (r() - 0.5) * 0.5 * u;
      ctx.beginPath(); ctx.moveTo(x - 1.4, 0); ctx.quadraticCurveTo(x + bend * 0.3, -hgt * 0.5, x + bend, -hgt); ctx.quadraticCurveTo(x + bend * 0.3 + 2.5, -hgt * 0.5, x + 1.8, 0); ctx.closePath(); fi(ctx, hs(o.h, 30, 36 + (i % 3) * 7), 0.9);
      if (v === 0 && i % 4 === 1) { ctx.save(); ctx.translate(x + bend, -hgt); ell(ctx, 0, -0.18 * u, 0.045 * u, 0.2 * u); fi(ctx, "#7a4f2c", 1); ctx.restore(); }
      if (v === 2 && i % 3 === 0) { circ(ctx, x + bend, -hgt - 3, 0.07 * u); fi(ctx, "#e6c84e", 1); }
    }
  };

  T.camp_buoy = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 70, 52);
    if (!o.dry) { ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1.5; ell(ctx, 0, 0, 0.9 * u, 0.22 * u); ctx.stroke(); ell(ctx, 0, 0, 0.55 * u, 0.13 * u); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-0.28 * u, -0.45 * u); ctx.bezierCurveTo(-0.3 * u, 0.1 * u, 0.3 * u, 0.1 * u, 0.28 * u, -0.45 * u); ctx.closePath(); fi(ctx, "#f4f0e6", LW);
    ctx.save(); ctx.clip(); ctx.fillStyle = c; ctx.fillRect(-u, -0.8 * u, 2 * u, 0.5 * u); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-0.28 * u, -0.45 * u); ctx.bezierCurveTo(-0.3 * u, -0.95 * u, 0.3 * u, -0.95 * u, 0.28 * u, -0.45 * u); fi(ctx, c, LW);
    ln(ctx, [0, -0.85 * u, 0, -1.15 * u], 1.6);
    if (v === 1) { ln(ctx, [-0.28 * u, -0.28 * u, 0.28 * u, -0.28 * u], 1.2); }
  };

  T.camp_fish = function (ctx, o) {   // 물 위로 튀어나온 웃는 물고기
    var u = o.r, v = o.v | 0, c = hs(o.h, 30, 72), rot = [-0.5, 0.25, -0.15][v % 3];
    ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.5; ell(ctx, 0, 0, 1.0 * u, 0.22 * u); ctx.stroke();
    ctx.save(); ctx.rotate(rot); ctx.translate(0, -0.35 * u);
    ctx.beginPath(); ctx.moveTo(0.5 * u, 0.1 * u); ctx.lineTo(0.95 * u, -0.25 * u); ctx.lineTo(0.9 * u, 0.3 * u); ctx.closePath(); fi(ctx, c, LW);
    ctx.beginPath(); ctx.moveTo(-0.55 * u, 0.1 * u); ctx.bezierCurveTo(-0.5 * u, -0.45 * u, 0.3 * u, -0.5 * u, 0.6 * u, 0.1 * u); ctx.bezierCurveTo(0.45 * u, 0.55 * u, -0.45 * u, 0.55 * u, -0.55 * u, 0.1 * u); ctx.closePath(); fi(ctx, c, LW);
    ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fillRect(-u, 0.15 * u, 2 * u, u); ctx.fillStyle = "rgba(60,80,90,.2)"; ctx.fillRect(-u, -0.5 * u, 2 * u, 0.2 * u); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-0.1 * u, -0.38 * u); ctx.lineTo(0.05 * u, -0.62 * u); ctx.lineTo(0.3 * u, -0.38 * u); fi(ctx, c, 1.2);
    circ(ctx, -0.28 * u, 0.0, 0.1 * u); fi(ctx, "#fff", 1.1); circ(ctx, -0.3 * u, 0.0, 0.04 * u); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.arc(-0.3 * u, 0.2 * u, 0.2 * u, 0.25, 1.4); ink(ctx, 1.2);
    ctx.restore();
    ctx.fillStyle = "rgba(255,255,255,.9)"; for (var i = 0; i < 5; i++) { circ(ctx, (i - 2) * 0.4 * u, -0.9 * u - (i % 2) * 0.2 * u, 0.05 * u); ctx.fill(); }
  };

  T.camp_rod = function (ctx, o) {   // 낚싯대 + 낚싯줄. 원점 = 잡은 손
    var u = o.r, L = o.rl || 3.2, ly = (o.ly || 3.0) * u, tx = -L * 0.8 * u, ty = -L * 0.55 * u;
    ctx.beginPath(); ctx.moveTo(0.3 * u, 0.2 * u); ctx.lineTo(tx, ty); ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.3 * u, 0.2 * u); ctx.lineTo(tx, ty); ctx.strokeStyle = o.v ? "#6d8a64" : "#7a5a38"; ctx.lineWidth = 1.8; ctx.stroke();
    ln(ctx, [tx, ty, tx - 0.05 * u, ty + ly - ty], 1, "rgba(43,33,24,.85)");
    ln(ctx, [0.1 * u, 0.15 * u, -0.2 * u, 0.38 * u], 2.6);
    circ(ctx, -0.05 * u, 0.28 * u, 0.12 * u); fi(ctx, "#59606a", 1.1);
  };

  T.camp_lantern = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 45, 50);
    shadow(ctx, 0.5 * u, 0.07 * u, 0.2);
    A.rrect(ctx, -0.3 * u, -0.2 * u, 0.6 * u, 0.2 * u, 3); fi(ctx, c, LW);
    A.rrect(ctx, -0.26 * u, -1.0 * u, 0.52 * u, 0.8 * u, 4); fi(ctx, "rgba(250,236,170,.9)", LW);
    ln(ctx, [0, -1.0 * u, 0, -0.2 * u], 1, "rgba(43,33,24,.45)");
    ctx.beginPath(); ctx.moveTo(-0.34 * u, -1.0 * u); ctx.lineTo(0.34 * u, -1.0 * u); ctx.lineTo(0.2 * u, -1.2 * u); ctx.lineTo(-0.2 * u, -1.2 * u); ctx.closePath(); fi(ctx, c, LW);
    ctx.beginPath(); ctx.moveTo(-0.2 * u, -1.2 * u); ctx.bezierCurveTo(-0.15 * u, -1.55 * u, 0.15 * u, -1.55 * u, 0.2 * u, -1.2 * u); ink(ctx, 1.6);
    if (v === 1) ln(ctx, [-0.26 * u, -0.6 * u, 0.26 * u, -0.6 * u], 1.2);
  };

  T.camp_mug = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 50, 60);
    shadow(ctx, 0.5 * u, 0.07 * u, 0.2);
    if (v === 2) {   // 보온병
      A.rrect(ctx, -0.25 * u, -1.1 * u, 0.5 * u, 1.1 * u, 5); fi(ctx, c, LW);
      A.rrect(ctx, -0.25 * u, -1.3 * u, 0.5 * u, 0.22 * u, 4); fi(ctx, "#d6d6da", LW);
      return;
    }
    A.rrect(ctx, -0.3 * u, -0.6 * u, 0.6 * u, 0.6 * u, 4); fi(ctx, v ? "#e8e4d8" : c, LW);
    ctx.beginPath(); ctx.arc(0.32 * u, -0.32 * u, 0.2 * u, -1.4, 1.4); ink(ctx, 2.2);
    ell(ctx, 0, -0.6 * u, 0.3 * u, 0.06 * u); fi(ctx, "#7b4a2a", 1);
  };

  T.camp_catch = function (ctx, o) {   // 천 위의 생선
    var u = o.r, v = o.v | 0, c = hs(o.h, 30, 34);
    ctx.beginPath(); ctx.moveTo(-1.6 * u, -0.1 * u); ctx.quadraticCurveTo(-1.8 * u, -0.9 * u, -1.0 * u, -1.0 * u); ctx.quadraticCurveTo(0, -1.2 * u, 1.3 * u, -0.9 * u); ctx.quadraticCurveTo(1.9 * u, -0.5 * u, 1.5 * u, -0.1 * u); ctx.quadraticCurveTo(0, 0.1 * u, -1.6 * u, -0.1 * u); ctx.closePath(); fi(ctx, c, LW);
    function fish(x, y, s, rot, col) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      ctx.beginPath(); ctx.moveTo(-0.8 * s, 0); ctx.lineTo(-1.2 * s, -0.3 * s); ctx.lineTo(-1.1 * s, 0.3 * s); ctx.closePath(); fi(ctx, col, 1.1);
      ctx.beginPath(); ctx.moveTo(-0.85 * s, 0); ctx.bezierCurveTo(-0.5 * s, -0.5 * s, 0.6 * s, -0.5 * s, 0.9 * s, 0); ctx.bezierCurveTo(0.6 * s, 0.4 * s, -0.5 * s, 0.4 * s, -0.85 * s, 0); ctx.closePath(); fi(ctx, col, 1.2);
      ln(ctx, [0.5 * s, -0.15 * s, 0.5 * s, 0.15 * s], 1); circ(ctx, 0.62 * s, -0.08 * s, 0.07 * s); ctx.fillStyle = INK; ctx.fill(); ctx.restore();
    }
    fish(-0.2 * u, -0.55 * u, 0.6 * u, -0.12, "#a9b8c0");
    if (v === 1) fish(0.55 * u, -0.45 * u, 0.5 * u, 0.2, "#c0b8a2");
    if (v === 2) { ctx.beginPath(); ctx.ellipse(0.5 * u, -0.45 * u, 0.3 * u, 0.2 * u, 0, 0, 6.28); fi(ctx, "#d2765a", 1.2); }
  };

  T.camp_boots = function (ctx, o) {
    var u = o.r, c = hs(o.h, 30, 36);
    shadow(ctx, 0.9 * u, 0.09 * u, 0.2);
    function boot(x) {
      ctx.beginPath(); ctx.moveTo(x - 0.2 * u, -1.0 * u); ctx.lineTo(x - 0.2 * u, -0.2 * u); ctx.quadraticCurveTo(x - 0.2 * u, 0, x + 0.05 * u, 0); ctx.lineTo(x + 0.5 * u, 0); ctx.quadraticCurveTo(x + 0.55 * u, -0.3 * u, x + 0.3 * u, -0.3 * u); ctx.lineTo(x + 0.2 * u, -0.35 * u); ctx.lineTo(x + 0.2 * u, -1.0 * u); ctx.closePath(); fi(ctx, c, LW);
      ln(ctx, [x - 0.2 * u, -0.08 * u, x + 0.5 * u, -0.08 * u], 1.2, "rgba(43,33,24,.5)");
    }
    boot(-0.5 * u); boot(0.15 * u);
  };

  T.camp_fire = function (ctx, o) {
    var u = o.r, v = o.v | 0, r = A.rnd(o.k || 4);
    shadow(ctx, 1.0 * u, 0.2 * u, 0.2);
    for (var i = 0; i < 8; i++) { var a = i / 8 * 6.28; ell(ctx, Math.cos(a) * 0.85 * u, Math.sin(a) * 0.2 * u - 0.05 * u, 0.22 * u, 0.15 * u); fi(ctx, hs(30, 8, 56 + (i % 3) * 5), 1.3); }
    ln(ctx, [-0.5 * u, -0.1 * u, 0.5 * u, -0.35 * u], LW * 3, INK); ln(ctx, [-0.5 * u, -0.1 * u, 0.5 * u, -0.35 * u], LW * 1.8, "#8b5e3a");
    ln(ctx, [0.5 * u, -0.1 * u, -0.5 * u, -0.35 * u], LW * 3, INK); ln(ctx, [0.5 * u, -0.1 * u, -0.5 * u, -0.35 * u], LW * 1.8, "#7a5232");
    if (v !== 1) {
      ctx.beginPath(); ctx.moveTo(-0.4 * u, -0.3 * u); ctx.bezierCurveTo(-0.5 * u, -0.9 * u, -0.1 * u, -0.9 * u, -0.05 * u, -1.5 * u); ctx.bezierCurveTo(0.3 * u, -1.0 * u, 0.5 * u, -0.7 * u, 0.4 * u, -0.3 * u); ctx.closePath(); fi(ctx, "#eb9a46", 1.4);
      ctx.beginPath(); ctx.moveTo(-0.2 * u, -0.3 * u); ctx.bezierCurveTo(-0.2 * u, -0.7 * u, 0, -0.7 * u, 0.02 * u, -1.0 * u); ctx.bezierCurveTo(0.2 * u, -0.7 * u, 0.25 * u, -0.5 * u, 0.2 * u, -0.3 * u); ctx.closePath(); fi(ctx, "#f5d36a", 1.1);
    } else { ctx.strokeStyle = "rgba(120,120,125,.6)"; ctx.lineWidth = 2; for (i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(i * 8 - 4, -0.3 * u); ctx.bezierCurveTo(i * 8 + 10, -0.7 * u, i * 8 - 12, -1.0 * u, i * 8 + 2, -1.5 * u); ctx.stroke(); } }
    if (v === 2) { ln(ctx, [-0.7 * u, 0, -0.7 * u, -1.6 * u, 0.7 * u, -1.6 * u, 0.7 * u, 0], LW * 1.5); }
  };

  T.camp_wood = function (ctx, o) {
    var u = o.r, v = o.v | 0, n = v === 0 ? 6 : v === 1 ? 3 : 10, c = hs(o.h, 34, 48);
    shadow(ctx, 1.0 * u, 0.1 * u, 0.2);
    var rows = v === 0 ? [3, 2, 1] : v === 1 ? [2, 1] : [4, 3, 2, 1], k = 0;
    for (var rI = 0; rI < rows.length; rI++) for (var j = 0; j < rows[rI]; j++) {
      var x = (j - (rows[rI] - 1) / 2) * 0.42 * u, y = -0.2 * u - rI * 0.36 * u;
      ell(ctx, x, y, 0.22 * u, 0.2 * u); fi(ctx, hs(o.h + (k++ % 3) * 4, 40, 58), 1.3); ell(ctx, x, y, 0.11 * u, 0.09 * u); ink(ctx, 0.8);
    }
  };

  T.camp_flower = function (ctx, o) {
    var u = o.r, v = o.v | 0, r = A.rnd(o.k || 8), c = hs(o.h, 60, 66), n = v === 0 ? 3 : v === 1 ? 5 : 2;
    for (var i = 0; i < n; i++) {
      var x = (i - (n - 1) / 2) * 0.35 * u + (r() - 0.5) * 0.1 * u, hh = u * (0.7 + r() * 0.5);
      ln(ctx, [x, 0, x + (r() - 0.5) * 4, -hh], 1.3, "#5d7a3c");
      ell(ctx, x - 0.15 * u, -hh * 0.35, 0.16 * u, 0.06 * u, -0.5); fi(ctx, "#8fa65c", 0.9);
      for (var p = 0; p < 5; p++) { var a = p / 5 * 6.28; circ(ctx, x + Math.cos(a) * 0.09 * u, -hh + Math.sin(a) * 0.09 * u, 0.065 * u); fi(ctx, c, 0.9); }
      circ(ctx, x, -hh, 0.05 * u); fi(ctx, "#f2d65a", 0.9);
    }
  };

  T.camp_mush = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 50, 56);
    function m(x, s) { A.rrect(ctx, x - 0.1 * s, -0.6 * s, 0.2 * s, 0.6 * s, 3); fi(ctx, "#efe6cf", 1.1); ctx.beginPath(); ctx.moveTo(x - 0.45 * s, -0.55 * s); ctx.quadraticCurveTo(x, -1.2 * s, x + 0.45 * s, -0.55 * s); ctx.closePath(); fi(ctx, c, 1.2); circ(ctx, x - 0.12 * s, -0.8 * s, 0.07 * s); ctx.fillStyle = "#f6efe0"; ctx.fill(); circ(ctx, x + 0.14 * s, -0.7 * s, 0.05 * s); ctx.fill(); }
    m(0, u); if (v) m(0.55 * u, u * 0.65);
  };

  T.camp_bird = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 40, 52);
    ln(ctx, [-0.08 * u, -0.2 * u, -0.08 * u, 0], 1.3); ln(ctx, [0.1 * u, -0.2 * u, 0.1 * u, 0], 1.3);
    ctx.beginPath(); ctx.moveTo(-0.55 * u, -0.45 * u); ctx.lineTo(-0.9 * u, -0.5 * u); ctx.lineTo(-0.5 * u, -0.3 * u); ctx.closePath(); fi(ctx, c, 1.1);
    ell(ctx, 0, -0.4 * u, 0.5 * u, 0.3 * u, 0.2); fi(ctx, c, LW);
    ell(ctx, -0.05 * u, -0.38 * u, 0.28 * u, 0.15 * u, 0.3); fi(ctx, hs(o.h, 40, 40), 1);
    circ(ctx, 0.38 * u, -0.72 * u, 0.22 * u); fi(ctx, v ? "#e8dcc0" : c, LW);
    ctx.beginPath(); ctx.moveTo(0.55 * u, -0.74 * u); ctx.lineTo(0.78 * u, -0.68 * u); ctx.lineTo(0.55 * u, -0.64 * u); ctx.closePath(); fi(ctx, "#e8a640", 1);
    circ(ctx, 0.42 * u, -0.77 * u, 0.04 * u); ctx.fillStyle = INK; ctx.fill();
  };

  T.camp_boat = function (ctx, o) {
    var u = o.r, v = o.v | 0, c = hs(o.h, 40, 56);
    ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1.4; ell(ctx, 0, 0, 1.8 * u, 0.2 * u); ctx.stroke(); ell(ctx, 0, 0, 1.3 * u, 0.12 * u); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-1.5 * u, -0.5 * u); ctx.quadraticCurveTo(-1.2 * u, 0.05 * u, -0.6 * u, 0.08 * u); ctx.lineTo(0.9 * u, 0.08 * u); ctx.quadraticCurveTo(1.4 * u, 0.0, 1.7 * u, -0.55 * u); ctx.closePath(); fi(ctx, c, LW);
    ln(ctx, [-1.4 * u, -0.34 * u, 1.55 * u, -0.38 * u], 1.2, "rgba(255,255,255,.7)");
    ln(ctx, [0.2 * u, -0.5 * u, -0.6 * u, -1.1 * u], LW * 2.2); ln(ctx, [0.2 * u, -0.5 * u, -0.6 * u, -1.1 * u], 1.2, "#b98c52");
    if (v === 1) { ln(ctx, [-0.1 * u, -0.5 * u, -0.1 * u, -1.6 * u], LW * 2); poly(ctx, [-0.05 * u, -1.5 * u, 0.9 * u, -0.6 * u, -0.05 * u, -0.6 * u]); fi(ctx, "#f2ecdc", LW); }
  };

  T.camp_sign = function (ctx, o) {
    var u = o.r, v = o.v | 0, txt = ["LAKE", "CAMP", "FISH", "TRAIL"][v % 4];
    shadow(ctx, 0.5 * u, 0.07 * u, 0.2);
    A.rrect(ctx, -0.07 * u, -1.9 * u, 0.14 * u, 1.9 * u, 2); fi(ctx, "#a9835a", LW);
    ctx.beginPath(); ctx.moveTo(-0.75 * u, -1.9 * u); ctx.lineTo(0.7 * u, -1.9 * u); ctx.lineTo(1.0 * u, -1.55 * u); ctx.lineTo(0.7 * u, -1.2 * u); ctx.lineTo(-0.75 * u, -1.2 * u); ctx.closePath(); fi(ctx, "#d4b27a", LW);
    ctx.fillStyle = "#4a3320"; ctx.font = "bold " + Math.round(0.34 * u) + "px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, 0.1 * u, -1.55 * u);
  };
  I.camp_sign = { noflip: true };

  T.camp_butterfly = function (ctx, o) {
    var u = o.r, c = hs(o.h, 70, 62);
    ctx.save(); ctx.rotate(-0.3);
    ell(ctx, -0.35 * u, -0.25 * u, 0.4 * u, 0.28 * u, -0.5); fi(ctx, c, 1.1); ell(ctx, 0.35 * u, -0.25 * u, 0.4 * u, 0.28 * u, 0.5); fi(ctx, c, 1.1);
    ell(ctx, -0.25 * u, 0.15 * u, 0.25 * u, 0.2 * u, 0.5); fi(ctx, c, 1.1); ell(ctx, 0.25 * u, 0.15 * u, 0.25 * u, 0.2 * u, -0.5); fi(ctx, c, 1.1);
    ell(ctx, 0, 0, 0.07 * u, 0.4 * u); ctx.fillStyle = INK; ctx.fill(); ctx.restore();
  };

  T.camp_clothes = function (ctx, o) {   // 빨랫줄에 걸린 옷
    var u = o.r, v = o.v | 0, c = hs(o.h, 45, 62);
    ln(ctx, [-0.6 * u, -2.4 * u, 0.6 * u, -2.4 * u], 1.3);
    if (v === 1) { poly(ctx, [-0.35 * u, -2.4 * u, 0.35 * u, -2.4 * u, 0.4 * u, -1.5 * u, -0.4 * u, -1.5 * u]); fi(ctx, c, LW); }
    else { ctx.beginPath(); ctx.moveTo(-0.45 * u, -2.4 * u); ctx.lineTo(-0.15 * u, -2.4 * u); ctx.lineTo(0, -2.25 * u); ctx.lineTo(0.15 * u, -2.4 * u); ctx.lineTo(0.45 * u, -2.4 * u); ctx.lineTo(0.7 * u, -2.0 * u); ctx.lineTo(0.45 * u, -1.8 * u); ctx.lineTo(0.35 * u, -2.0 * u); ctx.lineTo(0.35 * u, -1.2 * u); ctx.lineTo(-0.35 * u, -1.2 * u); ctx.lineTo(-0.35 * u, -2.0 * u); ctx.lineTo(-0.45 * u, -1.8 * u); ctx.lineTo(-0.7 * u, -2.0 * u); ctx.closePath(); fi(ctx, c, LW); }
  };
})();
