/* 템플릿 subway: 지하철 승강장 (타일 벽, 열차, 노란 안전선, 자판기, 벤치, 전광판, 출퇴근 사람들). 물체 접두어 subway_ */
(function () {
  var A = ART, INK = A.INK, hs = A.hs;
  var FF = "'IPAGothic','Noto Sans',sans-serif";
  function ink(ctx, lw) { ctx.lineWidth = lw || 1.5; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  function panel(ctx, x, y, w, h, c1, c2, rad, lw) { A.rrect(ctx, x, y, w, h, rad == null ? 2 : rad); ctx.fillStyle = A.grad(ctx, x, y, x, y + h, [[0, c1], [1, c2]]); ctx.fill(); ink(ctx, lw || 1.5); }
  function shadow(ctx, w, h, a) { ctx.save(); ctx.fillStyle = "rgba(30,20,10," + (a || 0.28) + ")"; ctx.beginPath(); ctx.ellipse(0, 0, w, h, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  function txt(ctx, s, x, y, size, col, align, bold) { ctx.fillStyle = col; ctx.textAlign = align || "center"; ctx.textBaseline = "middle"; ctx.font = (bold === false ? "" : "bold ") + size + "px " + FF; ctx.fillText(s, x, y); }
  function circ(ctx, x, y, rad, col, lw) { ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.3); ctx.fillStyle = col; ctx.fill(); if (lw !== 0) ink(ctx, lw || 1.2); }
  function rod(ctx, x, y0, y1) { ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); ctx.strokeStyle = "#9a9a96"; ctx.lineWidth = 1.4; ctx.stroke(); }

  // ---------- 배경 ----------
  function train(ctx, p, r, W) {
    var th = p.train, top = 100, bot = 182;
    // 몸체
    ctx.beginPath(); ctx.moveTo(-6, bot); ctx.lineTo(-6, top + 10); ctx.quadraticCurveTo(-6, top, 6, top); ctx.lineTo(W - 6, top); ctx.quadraticCurveTo(W + 6, top, W + 6, top + 10); ctx.lineTo(W + 6, bot); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, 0, top, 0, bot, [[0, hs(th, 14, 86)], [0.5, hs(th, 14, 72)], [1, hs(th, 16, 52)]]); ctx.fill(); ink(ctx, 2);
    ctx.save(); ctx.clip();
    // 지붕 하이라이트와 줄무늬
    ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(0, top + 2, W, 3);
    ctx.fillStyle = hs(p.stripe, 62, 44); ctx.fillRect(0, 150, W, 9); ctx.fillStyle = hs(p.stripe, 70, 60); ctx.fillRect(0, 150, W, 2);
    ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, 150); ctx.lineTo(W, 150); ctx.moveTo(0, 159); ctx.lineTo(W, 159); ctx.stroke();
    // 문 + 창
    var dx = p.doors, i, j;
    for (i = 0; i < dx.length; i++) {
      var c = dx[i], dw = 40;
      ctx.fillStyle = hs(th, 12, 58); ctx.fillRect(c - dw / 2 - 2, top + 6, dw + 4, bot - top - 6); ink(ctx, 1.2); ctx.beginPath(); ctx.rect(c - dw / 2 - 2, top + 6, dw + 4, bot - top - 6); ctx.stroke();
      for (j = 0; j < 2; j++) {
        var x0 = c - dw / 2 + j * (dw / 2 + 0.5), ww = dw / 2 - 1.5;
        ctx.beginPath(); ctx.rect(x0, top + 9, ww, 40); ctx.fillStyle = A.grad(ctx, 0, top + 9, 0, top + 49, [[0, hs(48, 90, 88)], [1, hs(40, 85, 68)]]); ctx.fill(); ink(ctx, 1.1);
        ctx.fillStyle = hs(th, 14, 74); ctx.fillRect(x0, top + 52, ww, bot - top - 54); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(x0, top + 52, ww, bot - top - 54);
        ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fillRect(x0 + 2, top + 11, 2, 36);
      }
      // 문 위 램프(초록)
      circ(ctx, c, top + 4, 2.2, "#7fe28a", 0.8);
      // 실루엣
      ctx.fillStyle = "rgba(60,36,20,.55)";
      if (r() < 0.8) { ctx.beginPath(); ctx.arc(c - 8, top + 28, 4.6, 0, 6.3); ctx.fill(); ctx.fillRect(c - 14, top + 33, 12, 16); }
      if (r() < 0.5) { ctx.beginPath(); ctx.arc(c + 9, top + 30, 4, 0, 6.3); ctx.fill(); ctx.fillRect(c + 4, top + 34, 10, 15); }
    }
    // 차창
    var wins = [], x = 4;
    while (x < W) {
      var inDoor = false; for (i = 0; i < dx.length; i++) if (x + 40 > dx[i] - 23 && x < dx[i] + 23) { inDoor = true; x = dx[i] + 26; break; }
      if (inDoor) continue;
      var nx = W + 10; for (i = 0; i < dx.length; i++) if (dx[i] - 24 > x && dx[i] - 24 < nx) nx = dx[i] - 24;
      var span = nx - x; if (span > 40) { var n = Math.max(1, Math.round(span / 46)), ww = span / n - 5; for (j = 0; j < n; j++) wins.push([x + j * (span / n) + 2, ww]); }
      x = nx + 50;
    }
    for (i = 0; i < wins.length; i++) {
      var w0 = wins[i];
      A.rrect(ctx, w0[0], top + 14, w0[1], 28, 4); ctx.fillStyle = A.grad(ctx, 0, top + 14, 0, top + 42, [[0, hs(50, 85, 86)], [1, hs(42, 80, 66)]]); ctx.fill(); ink(ctx, 1.3);
      var cc = w0[0] + w0[1] / 2;
      ctx.save(); A.rrect(ctx, w0[0], top + 14, w0[1], 28, 4); ctx.clip();
      ctx.fillStyle = "rgba(60,36,20,.5)"; if (r() < 0.7) { ctx.beginPath(); ctx.arc(cc + (r() - 0.5) * 8, top + 32, 4.4, 0, 6.3); ctx.fill(); ctx.fillRect(cc - 6, top + 36, 14, 8); }
      if (r() < 0.35) { ctx.beginPath(); ctx.arc(cc + 12, top + 33, 3.6, 0, 6.3); ctx.fill(); }
      ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.fillRect(w0[0] + 2, top + 16, 3, 24); ctx.restore();
    }
    // 아랫 스커트
    ctx.fillStyle = hs(th, 10, 22); ctx.fillRect(0, 170, W, 12); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, 170); ctx.lineTo(W, 170); ctx.stroke();
    A.hatch(ctx, [0, 100, W, 82], { alpha: 0.07, gap: 5 });
    ctx.restore();
    // 열차 번호 / 로고 판
    ctx.fillStyle = hs(p.stripe, 60, 30); ctx.fillRect(0, 0, 0, 0);
  }
  A.tpl.subway = {
    bg: function (ctx, rc, p) {
      var W = rc.w, H = rc.h, r = A.rnd(p.seed || 5), tH = p.tile, i, x, y;
      ctx.save(); ctx.translate(rc.x, rc.y);
      // 맞은편 타일 벽
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, 130, [[0, hs(tH, 20, 66)], [1, hs(tH, 22, 80)]]); ctx.fillRect(0, 0, W, 130);
      for (var row = 0; row < 14; row++) {
        y = 22 + row * 7.5; var off = (row % 2) * 9;
        for (x = -off; x < W; x += 18) if (r() < 0.5) { ctx.fillStyle = hs(tH + r() * 8 - 4, 16 + r() * 10, 66 + r() * 18, 0.5); ctx.fillRect(x + 1, y + 1, 16, 6.5); }
        ctx.strokeStyle = "rgba(60,50,40,.3)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); for (x = -off; x < W; x += 18) { ctx.moveTo(x, y); ctx.lineTo(x, y + 7.5); } ctx.stroke();
      }
      A.grain(ctx, 0, 22, W, 110, (p.seed || 1) + 3, 260, 0.06);
      // 노선색 띠
      ctx.fillStyle = hs(p.line, 58, 42); ctx.fillRect(0, 34, W, 7); ctx.fillStyle = hs(p.line, 60, 58); ctx.fillRect(0, 34, W, 2);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, 34); ctx.lineTo(W, 34); ctx.moveTo(0, 41); ctx.lineTo(W, 41); ctx.stroke();
      // 벽 아래 어두운 띠 + 기둥 이음
      ctx.fillStyle = "rgba(30,24,20,.35)"; ctx.fillRect(0, 98, W, 30);
      // 천장
      ctx.fillStyle = A.grad(ctx, 0, 0, 0, 22, [[0, hs(tH + 20, 8, 20)], [1, hs(tH + 20, 8, 34)]]); ctx.fillRect(0, 0, W, 22);
      ctx.fillStyle = hs(tH, 6, 42); ctx.fillRect(0, 4, W, 6); ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(0, 5, W, 1.5);
      ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(-2, 4, W + 4, 6);
      ctx.fillStyle = "rgba(0,0,0,.25)"; for (x = 20; x < W; x += 60) ctx.fillRect(x, 4, 3, 6);
      // 형광등
      var lights = [38, 140, 242];
      for (i = 0; i < lights.length; i++) {
        var lx = lights[i], gl = ctx.createRadialGradient(lx + 30, 20, 2, lx + 30, 24, 70); gl.addColorStop(0, "rgba(255,248,210,.55)"); gl.addColorStop(1, "rgba(255,248,210,0)"); ctx.fillStyle = gl; ctx.fillRect(lx - 40, 10, 140, 90);
        A.rrect(ctx, lx, 13, 60, 6, 2); ctx.fillStyle = "#fffbe6"; ctx.fill(); ink(ctx, 1.1);
      }
      ctx.fillStyle = "rgba(20,14,10,.5)"; ctx.fillRect(0, 22, W, 2); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, 22); ctx.lineTo(W, 22); ctx.stroke();
      // 열차 진입 속도선 (왼쪽 끝)
      ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.2; for (i = 0; i < 6; i++) { y = 108 + i * 12 + r() * 4; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(10 + r() * 20, y); ctx.stroke(); } ctx.restore();
      // 레일 구덩이
      ctx.fillStyle = A.grad(ctx, 0, 178, 0, 198, [[0, "#2a2623"], [1, "#12100e"]]); ctx.fillRect(0, 178, W, 20);
      ctx.strokeStyle = "#7d776f"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, 187); ctx.lineTo(W, 187); ctx.moveTo(0, 193); ctx.lineTo(W, 193); ctx.stroke();
      ctx.strokeStyle = "#4a443c"; ctx.lineWidth = 3; ctx.beginPath(); for (x = 4; x < W; x += 14) { ctx.moveTo(x, 185); ctx.lineTo(x - 2, 196); } ctx.stroke();
      train(ctx, p, r, W);
      // 승강장 바닥
      ctx.fillStyle = A.grad(ctx, 0, 198, 0, H, [[0, hs(p.floor, 14, 52)], [1, hs(p.floor, 16, 34)]]); ctx.fillRect(0, 198, W, H - 198);
      ctx.strokeStyle = "rgba(25,20,16,.45)"; ctx.lineWidth = 1;
      for (i = -9; i <= 9; i++) { var x0 = 160 + i * 36; ctx.beginPath(); ctx.moveTo(160 + (x0 - 160) * 0.82, 212); ctx.lineTo(160 + (x0 - 160) * 1.9, H); ctx.stroke(); }
      for (i = 0; i < 8; i++) { var yy = 212 + Math.pow(i / 7, 1.7) * (H - 212) + 1; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); }
      for (i = 0; i < 26; i++) { ctx.fillStyle = "rgba(255,245,220," + (0.03 + r() * 0.06) + ")"; ctx.fillRect(r() * W, 214 + r() * 100, 18 + r() * 22, 6 + r() * 8); }
      // 조명 반사
      for (i = 0; i < lights.length; i++) { var rg = ctx.createRadialGradient(lights[i] + 30, 250, 4, lights[i] + 30, 250, 60); rg.addColorStop(0, "rgba(255,245,200,.16)"); rg.addColorStop(1, "rgba(255,245,200,0)"); ctx.save(); ctx.scale(1, 0.55); ctx.fillStyle = rg; ctx.fillRect(lights[i] - 40, 250 / 0.55 - 70, 140, 140); ctx.restore(); }
      A.grain(ctx, 0, 198, W, H - 198, (p.seed || 1) + 9, 340, 0.08);
      // 노란 안전선 + 점자블록
      ctx.fillStyle = "#1a1612"; ctx.fillRect(0, 196, W, 3);
      ctx.fillStyle = A.grad(ctx, 0, 199, 0, 211, [[0, hs(48, 92, 62)], [1, hs(44, 88, 46)]]); ctx.fillRect(0, 199, W, 12);
      ctx.fillStyle = hs(40, 80, 34, 0.7); for (x = 4; x < W; x += 9) { for (var q = 0; q < 2; q++) { ctx.beginPath(); ctx.arc(x + q * 4.5, 202.5 + q * 5, 1.5, 0, 6.3); ctx.fill(); } }
      ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(0, 211); ctx.lineTo(W, 211); ctx.moveTo(0, 199); ctx.lineTo(W, 199); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(0, 213, W, 1.5);
      // 분위기
      var lg = ctx.createRadialGradient(W * 0.5, H * 0.4, 50, W * 0.5, H * 0.5, W * 0.85); lg.addColorStop(0, "rgba(255,238,190,.08)"); lg.addColorStop(1, "rgba(20,12,6,.3)"); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
  };

  // ---------- 물체 ----------
  var T = A.types;
  T.subway_bench = function (ctx, o) { // 원점: 바닥 중앙. 앉는 면 높이 0.5r (사람 p=6 의 의자 높이와 같음)
    var r = o.r, v = o.v || 0, W = 2.5 * r, x = -W / 2, col = hs(o.h, 34, 46), colL = hs(o.h, 34, 58);
    shadow(ctx, W * 0.55, r * 0.12, 0.3);
    // 다리
    [x + 5, -x - 11].forEach(function (lx) { ctx.fillStyle = "#4a4640"; ctx.fillRect(lx, -r * 0.5, 6, r * 0.5); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.strokeRect(lx, -r * 0.5, 6, r * 0.5); });
    // 등받이
    if (v === 1) { // 플라스틱 좌석 3칸
      panel(ctx, x, -r * 1.12, W, r * 0.5, colL, col, 4, 1.6);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(x + W / 3, -r * 1.12); ctx.lineTo(x + W / 3, -r * 0.62); ctx.moveTo(x + 2 * W / 3, -r * 1.12); ctx.lineTo(x + 2 * W / 3, -r * 0.62); ctx.stroke();
    } else if (v === 2) { // 철망 등받이
      panel(ctx, x, -r * 1.12, W, r * 0.5, "#8d8f90", "#6a6c6d", 3, 1.6);
      ctx.save(); A.rrect(ctx, x, -r * 1.12, W, r * 0.5, 3); ctx.clip(); ctx.strokeStyle = "rgba(30,30,30,.55)"; ctx.lineWidth = 0.8; for (var m = -W; m < W * 2; m += 5) { ctx.beginPath(); ctx.moveTo(x + m, -r * 1.12); ctx.lineTo(x + m + r * 0.5, -r * 0.62); ctx.moveTo(x + m + r * 0.5, -r * 1.12); ctx.lineTo(x + m, -r * 0.62); ctx.stroke(); } ctx.restore();
    } else { // 나무살
      for (var s = 0; s < 3; s++) panel(ctx, x, -r * 1.1 + s * r * 0.17, W, r * 0.13, colL, col, 1.5, 1.3);
      ctx.fillStyle = "#4a4640"; ctx.fillRect(x + 4, -r * 1.12, 5, r * 0.6); ctx.fillRect(-x - 9, -r * 1.12, 5, r * 0.6); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(x + 4, -r * 1.12, 5, r * 0.6); ctx.strokeRect(-x - 9, -r * 1.12, 5, r * 0.6);
    }
    // 좌석
    panel(ctx, x - 3, -r * 0.55, W + 6, r * 0.12, hs(o.h, 30, 56), hs(o.h, 32, 40), 3, 1.6);
    ctx.fillStyle = "rgba(255,255,255,.3)"; ctx.fillRect(x, -r * 0.54, W, 1.6);
  };
  T.subway_vending = function (ctx, o) { // 자판기 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, W = 1.15 * r, H = 2.05 * r, x = -W / 2, hue = o.h, label = ["COLA", "SNACK", "COFFEE"][v % 3];
    shadow(ctx, W * 0.7, r * 0.1, 0.32);
    panel(ctx, x, -H, W, H, hs(hue, 58, 48), hs(hue, 60, 30), 4, 1.9);
    // 윗 간판
    panel(ctx, x + 3, -H + 3, W - 6, r * 0.28, "#fffbe6", hs(hue, 20, 82), 2, 1.2);
    txt(ctx, label, 0, -H + 3 + r * 0.14, Math.max(7, r * 0.2), hs(hue, 70, 30));
    // 진열창
    var wx = x + 4, wy = -H + r * 0.38, ww = W - 8 - W * 0.22, wh = r * 1.0;
    ctx.fillStyle = "#1c1a22"; ctx.fillRect(wx, wy, ww, wh); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.strokeRect(wx, wy, ww, wh);
    var rows = 4, i, j, cols = 3;
    for (i = 0; i < rows; i++) {
      ctx.fillStyle = "#cfcac0"; ctx.fillRect(wx + 1, wy + (i + 1) * wh / rows - 2, ww - 2, 1.6);
      for (j = 0; j < cols; j++) {
        var px = wx + 3 + j * (ww - 4) / cols, py = wy + i * wh / rows + 2, pw = (ww - 4) / cols - 3, ph = wh / rows - 5, hh = (hue + i * 40 + j * 90) % 360;
        if (v === 0) { ctx.fillStyle = hs(hh, 60, 52); ctx.fillRect(px, py + 2, pw, ph - 2); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(px + 1, py + 3, 1.5, ph - 5); ctx.fillStyle = "#c8c8c8"; ctx.fillRect(px, py + 2, pw, 1.8); }
        else if (v === 1) { ctx.fillStyle = hs(hh, 70, 55); ctx.beginPath(); ctx.moveTo(px, py + 1); ctx.lineTo(px + pw, py + 1); ctx.lineTo(px + pw - 1, py + ph); ctx.lineTo(px + 1, py + ph); ctx.closePath(); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(px + 2, py + ph * 0.35, pw - 4, ph * 0.28); }
        else { ctx.fillStyle = "#e9e5dc"; ctx.fillRect(px + 1, py + 2, pw - 2, ph - 2); ctx.fillStyle = hs(hh, 60, 40); ctx.fillRect(px + 1, py + ph * 0.45, pw - 2, ph * 0.28); ctx.fillStyle = "#3a2a20"; ctx.fillRect(px + 1, py + 2, pw - 2, 2.5); }
      }
    }
    ctx.fillStyle = "rgba(255,255,255,.14)"; ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + ww * 0.5, wy); ctx.lineTo(wx, wy + wh * 0.6); ctx.fill();
    // 오른쪽 패널(버튼/동전)
    var bx = wx + ww + 3, bw = W - 8 - ww - 3 + 1;
    panel(ctx, bx, wy, bw, wh, "#cfd0cf", "#9a9b9a", 2, 1.1);
    ctx.fillStyle = "#6fe08a"; ctx.fillRect(bx + 2, wy + 3, bw - 4, 5); for (i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? "#d94f3a" : "#f1ede2"; ctx.fillRect(bx + 2 + (i % 2) * (bw / 2 - 1), wy + 13 + Math.floor(i / 2) * 7, bw / 2 - 3, 4.5); }
    ctx.fillStyle = "#1c1a22"; ctx.fillRect(bx + bw / 2 - 3, wy + wh - 12, 6, 2);
    // 배출구
    panel(ctx, x + 5, -r * 0.48, W - 10, r * 0.3, "#171416", "#2a2528", 3, 1.4);
    ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.fillRect(x + 8, -r * 0.46, W - 16, 2);
    ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(x + 3, -H + 2, 2.5, H - 4);
  };
  T.subway_board = function (ctx, o) { // 매달린 전광판 (원점: 판 아래 중앙)
    var r = o.r, v = o.v || 0, W = 2.3 * r, H = 0.9 * r, x = -W / 2, hang = o.hang || 30;
    rod(ctx, -W * 0.3, -H - hang, -H); rod(ctx, W * 0.3, -H - hang, -H);
    panel(ctx, x, -H, W, H, "#26262c", "#111114", 3, 1.8);
    ctx.fillStyle = "#0a0a0c"; ctx.fillRect(x + 3, -H + 3, W - 6, H - 6);
    var sets = [[["1", "CITY HALL", "2 MIN"], ["2", "RIVER PK", "5 MIN"], ["1", "N GATE", "9 MIN"]], [["4", "OLD TOWN", "NOW"], ["3", "AIRPORT", "3 MIN"], ["4", "LAKESIDE", "7 MIN"]], [["2", "STADIUM", "1 MIN"], ["5", "HARBOR", "4 MIN"], ["2", "MARKET", "8 MIN"]]];
    var R = sets[v % 3], fs = Math.max(6, r * 0.17), i;
    for (i = 0; i < 3; i++) {
      var y = -H + H * (0.2 + i * 0.3);
      circ(ctx, x + r * 0.2 + 3, y, r * 0.11, hs((o.h + i * 70) % 360, 70, 48), 0.8); txt(ctx, R[i][0], x + r * 0.2 + 3, y + 0.5, fs * 0.9, "#fff");
      txt(ctx, R[i][1], x + r * 0.44, y, fs, "#ffb347", "left"); txt(ctx, R[i][2], -x - 6, y, fs, i === 0 ? "#ff6a4a" : "#ffd54a", "right");
    }
    ctx.fillStyle = "rgba(255,255,255,.08)"; ctx.fillRect(x + 3, -H + 3, W - 6, 4);
  };
  A.info.subway_board = { noflip: true };
  T.subway_sign = function (ctx, o) { // 매달린 노선 표지 (원점: 아래 중앙)
    var r = o.r, v = o.v || 0, W = 1.9 * r, H = 1.1 * r, x = -W / 2, hang = o.hang || 24, hue = o.h, num = ["1", "2", "4", "7"][v % 4];
    rod(ctx, 0, -H - hang, -H);
    panel(ctx, x, -H, W, H, "#f7f2e4", "#ddd6c2", 4, 1.8);
    circ(ctx, x + r * 0.55, -H / 2, r * 0.36, hs(hue, 62, 44), 1.6); txt(ctx, num, x + r * 0.55, -H / 2 + 0.5, r * 0.46, "#fff");
    txt(ctx, "LINE", x + r * 1.05, -H / 2 - r * 0.2, Math.max(6, r * 0.2), "#2b2118", "left"); txt(ctx, "EXIT", x + r * 1.05, -H / 2 + r * 0.2, Math.max(6, r * 0.2), hs(hue, 60, 36), "left");
    ctx.fillStyle = hs(hue, 62, 44); ctx.fillRect(x + 2, -4, W - 4, 2.5);
  };
  A.info.subway_sign = { noflip: true };
  T.subway_map = function (ctx, o) { // 노선도 (원점: 액자 아래 중앙)
    var r = o.r, v = o.v || 0, W = 2.4 * r, H = 1.3 * r, x = -W / 2, hue = o.h, i, rn = A.rnd(o.k + v * 7);
    panel(ctx, x, -H, W, H, "#7a5a3a", "#4e3820", 2, 1.8);
    ctx.fillStyle = "#f6f1e2"; ctx.fillRect(x + 3, -H + 3, W - 6, H - 6);
    ctx.save(); ctx.beginPath(); ctx.rect(x + 3, -H + 3, W - 6, H - 6); ctx.clip();
    var line = function (col, pts, st) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, r * 0.07); ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(function (q, k) { var px = x + W * q[0], py = -H + H * q[1]; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.stroke(); if (st !== false) pts.forEach(function (q, k) { if (k % 1 === 0) circ(ctx, x + W * q[0], -H + H * q[1], Math.max(1.6, r * 0.05), "#fff", 0.9); }); };
    var L = [
      [[[0.08, 0.5], [0.3, 0.5], [0.5, 0.3], [0.92, 0.3]], [[0.2, 0.9], [0.4, 0.62], [0.62, 0.62], [0.82, 0.88]], [[0.5, 0.1], [0.5, 0.5], [0.7, 0.78]]],
      [[[0.1, 0.25], [0.4, 0.25], [0.6, 0.55], [0.9, 0.55]], [[0.1, 0.8], [0.45, 0.8], [0.6, 0.55], [0.75, 0.2]], [[0.3, 0.1], [0.3, 0.45], [0.55, 0.9]]],
      [[[0.08, 0.7], [0.3, 0.4], [0.7, 0.4], [0.92, 0.2]], [[0.15, 0.2], [0.35, 0.4], [0.55, 0.85]], [[0.45, 0.95], [0.7, 0.4], [0.9, 0.7]]],
    ][v % 3];
    for (i = 0; i < 3; i++) line(hs(i === 0 ? hue : (hue + i * 110 + 20) % 360, 62, 44), L[i]);
    ctx.restore(); ctx.fillStyle = "rgba(246,241,226,.92)"; ctx.fillRect(x + 3, -H + 3, W * 0.36, r * 0.2); txt(ctx, "METRO", x + 3 + W * 0.18, -H + 3 + r * 0.1, Math.max(5, r * 0.14), "#5a4a3a");
    ctx.fillStyle = "rgba(255,255,255,.12)"; ctx.beginPath(); ctx.moveTo(x + 3, -H + 3); ctx.lineTo(x + W * 0.45, -H + 3); ctx.lineTo(x + 3, -H * 0.4); ctx.fill();
  };
  A.info.subway_map = { noflip: true };
  T.subway_poster = function (ctx, o) { // 광고 포스터 (원점: 아래 중앙)
    var r = o.r, v = o.v || 0, W = 1.3 * r, H = 1.7 * r, x = -W / 2, hue = o.h;
    panel(ctx, x - 2, -H - 2, W + 4, H + 4, "#d9d2c0", "#b9b09a", 1, 1.4);
    ctx.save(); ctx.beginPath(); ctx.rect(x, -H, W, H); ctx.clip();
    ctx.fillStyle = A.grad(ctx, 0, -H, 0, 0, [[0, hs(hue, 60, 62)], [1, hs(hue + 30, 62, 40)]]); ctx.fillRect(x, -H, W, H);
    if (v === 0) { circ(ctx, 0, -H * 0.58, r * 0.3, hs(hue + 180, 80, 70), 1.2); ctx.fillStyle = hs(hue + 20, 40, 24); ctx.beginPath(); ctx.moveTo(x, -H * 0.3); ctx.lineTo(-W * 0.15, -H * 0.5); ctx.lineTo(W * 0.1, -H * 0.35); ctx.lineTo(W * 0.5, -H * 0.55); ctx.lineTo(W * 0.5, 0); ctx.lineTo(x, 0); ctx.fill(); }
    else if (v === 1) { circ(ctx, 0, -H * 0.58, r * 0.28, "#f4d8bc", 1.2); ctx.fillStyle = hs(hue + 160, 50, 30); ctx.beginPath(); ctx.arc(0, -H * 0.2, r * 0.5, Math.PI, 0); ctx.fill(); ink(ctx, 1.2); ctx.fillStyle = hs(hue + 40, 30, 20); ctx.beginPath(); ctx.arc(0, -H * 0.62, r * 0.3, Math.PI, 0); ctx.fill(); }
    else { ctx.fillStyle = "#f7f2e0"; for (var i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(x + W * (0.2 + i * 0.15), -H * (0.35 + (i % 2) * 0.2), r * 0.13, 0, 6.3); ctx.fill(); } ctx.strokeStyle = "#f7f2e0"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + W * 0.2, -H * 0.35); ctx.lineTo(x + W * 0.35, -H * 0.55); ctx.lineTo(x + W * 0.5, -H * 0.35); ctx.lineTo(x + W * 0.65, -H * 0.55); ctx.lineTo(x + W * 0.8, -H * 0.35); ctx.stroke(); }
    ctx.restore();
    txt(ctx, ["TRAVEL", "SALE", "LIVE"][v % 3], 0, -H + r * 0.2, Math.max(7, r * 0.26), "#fff"); txt(ctx, ["NOW OPEN", "50% OFF", "FRI 8PM"][v % 3], 0, -r * 0.15, Math.max(5, r * 0.16), "#fffbe0");
    ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(x, -H, W, H);
  };
  A.info.subway_poster = { noflip: true };
  T.subway_trash = function (ctx, o) { // 쓰레기통 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, W = 0.9 * r, H = 1.15 * r, x = -W / 2, col = v === 1 ? hs(130, 40, 40) : (v === 2 ? hs(o.h, 12, 58) : hs(o.h, 8, 62));
    shadow(ctx, W * 0.7, r * 0.09, 0.3);
    ctx.beginPath(); ctx.moveTo(x + 2, -H); ctx.lineTo(x, -3); ctx.quadraticCurveTo(0, 2, -x, -3); ctx.lineTo(-x - 2, -H); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, x, 0, -x, 0, [[0, A.hs(0, 0, 0, 0) && col], [1, col]]); ctx.fillStyle = A.grad(ctx, x, 0, -x, 0, [[0, "rgba(0,0,0,.18)"], [0.35, "rgba(255,255,255,.1)"], [1, "rgba(0,0,0,.28)"]]); ctx.save(); ctx.fillStyle = col; ctx.fill(); ctx.fillStyle = A.grad(ctx, x, 0, -x, 0, [[0, "rgba(0,0,0,.2)"], [0.35, "rgba(255,255,255,.14)"], [1, "rgba(0,0,0,.3)"]]); ctx.fill(); ctx.restore(); ink(ctx, 1.7);
    ctx.fillStyle = "#26262a"; A.rrect(ctx, x - 1, -H - 4, W + 2, 8, 3); ctx.fill(); ink(ctx, 1.5);
    ctx.fillStyle = "#0e0e10"; A.rrect(ctx, -W * 0.3, -H - 1, W * 0.6, 3.4, 1.5); ctx.fill();
    ctx.strokeStyle = "rgba(30,30,30,.55)"; ctx.lineWidth = 0.9; for (var i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + 3, -H + i * H * 0.2); ctx.lineTo(-x - 3, -H + i * H * 0.2); ctx.stroke(); }
    if (v === 1) { txt(ctx, "\u267B", 0, -H * 0.38, r * 0.5, "#e8f5e0"); }
    if (v === 2) { ctx.fillStyle = "#f2ecda"; ctx.beginPath(); ctx.moveTo(-W * 0.3, -H - 3); ctx.lineTo(-W * 0.2, -H - 15); ctx.lineTo(W * 0.1, -H - 10); ctx.lineTo(W * 0.25, -H - 3); ctx.fill(); ink(ctx, 1); }
  };
  T.subway_cone = function (ctx, o) { // 미끄럼 주의 표지 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, w = 0.9 * r, h = 1.35 * r, col = v === 1 ? hs(22, 90, 52) : hs(o.h % 20 + 46, 92, 56);
    shadow(ctx, w * 0.75, r * 0.1, 0.3);
    if (v === 2) { ctx.fillStyle = "rgba(120,160,200,.45)"; ctx.beginPath(); ctx.ellipse(0, -1, w * 1.1, r * 0.12, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 1; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-w * 0.48, 0); ctx.lineTo(-w * 0.16, -h); ctx.lineTo(w * 0.16, -h); ctx.lineTo(w * 0.48, 0); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, -w, 0, w, 0, [[0, A.hs(0, 0, 0, 0) && col], [1, col]]); ctx.fillStyle = col; ctx.fill(); ink(ctx, 1.7);
    ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(0,0,0,.14)"; ctx.fillRect(0, -h, w, h); ctx.restore();
    // 그림: 미끄러지는 사람
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-w * 0.04, -h * 0.74, w * 0.07, 0, 6.3); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-w * 0.04, -h * 0.66); ctx.lineTo(w * 0.04, -h * 0.5); ctx.lineTo(-w * 0.1, -h * 0.4); ctx.moveTo(w * 0.04, -h * 0.5); ctx.lineTo(w * 0.14, -h * 0.36); ctx.moveTo(-w * 0.04, -h * 0.64); ctx.lineTo(-w * 0.16, -h * 0.55); ctx.stroke();
    ctx.fillStyle = INK; ctx.fillRect(-w * 0.15, -h * 0.26, w * 0.3, 1.6);
    ctx.fillStyle = "rgba(255,255,255,.3)"; ctx.fillRect(-w * 0.12, -h + 2, 2, h * 0.3);
  };
  T.subway_case = function (ctx, o) { // 열린 기타 케이스 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, W = 2.2 * r, H = 0.72 * r, x = -W / 2, lin = hs(o.h, 45, 34), rn = A.rnd(o.k);
    shadow(ctx, W * 0.55, r * 0.14, 0.32);
    // 바깥 케이스(위에서 본 열린 모양: 타원형 안쪽)
    ctx.beginPath(); ctx.moveTo(x, -H * 0.4); ctx.quadraticCurveTo(x - 2, -H, x + r * 0.4, -H); ctx.lineTo(-x - r * 0.3, -H); ctx.quadraticCurveTo(-x + 2, -H, -x, -H * 0.4); ctx.lineTo(-x - 3, 0); ctx.lineTo(x + 3, 0); ctx.closePath();
    ctx.fillStyle = "#1e1a18"; ctx.fill(); ink(ctx, 1.8);
    ctx.beginPath(); ctx.moveTo(x + 4, -H * 0.42); ctx.quadraticCurveTo(x + 2, -H + 3, x + r * 0.4, -H + 3); ctx.lineTo(-x - r * 0.3, -H + 3); ctx.quadraticCurveTo(-x - 2, -H + 3, -x - 4, -H * 0.42); ctx.lineTo(-x - 6, -3); ctx.lineTo(x + 6, -3); ctx.closePath();
    ctx.fillStyle = A.grad(ctx, 0, -H, 0, 0, [[0, hs(o.h, 50, 40)], [1, lin]]); ctx.fill(); ink(ctx, 1);
    // 안쪽 기타 모양 홈
    ctx.save(); ctx.beginPath(); ctx.ellipse(-W * 0.12, -H * 0.5, W * 0.22, H * 0.26, 0, 0, 6.3); ctx.ellipse(W * 0.14, -H * 0.5, W * 0.16, H * 0.2, 0, 0, 6.3); ctx.fillStyle = "rgba(0,0,0,.28)"; ctx.fill(); ctx.restore();
    // 잠금쇠
    ctx.fillStyle = "#c9b36a"; ctx.fillRect(x + 4, -H * 0.2, 5, 3); ctx.fillRect(-x - 9, -H * 0.2, 5, 3);
    // 동전/지폐
    for (var i = 0; i < 5 + (v === 1 ? 4 : 0); i++) { var cx = (rn() - 0.5) * W * 0.65, cy = -H * (0.3 + rn() * 0.4); if (v === 1 && i < 3) { ctx.fillStyle = "#9fcf8a"; ctx.save(); ctx.translate(cx, cy); ctx.rotate(rn() - 0.5); ctx.fillRect(-4, -2, 8, 4.4); ctx.strokeStyle = INK; ctx.lineWidth = 0.7; ctx.strokeRect(-4, -2, 8, 4.4); ctx.restore(); } else if (v !== 2) { circ(ctx, cx, cy, 1.5, "#e4c24f", 0.7); } }
    if (v === 2) { ctx.fillStyle = "#efe6cc"; ctx.save(); ctx.translate(0, -H * 0.45); ctx.rotate(-0.04); ctx.fillRect(-W * 0.18, -5, W * 0.36, 10); ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.strokeRect(-W * 0.18, -5, W * 0.36, 10); txt(ctx, "TIPS", 0, 0.5, 6.5, "#2b2118"); ctx.restore(); }
  };
  T.subway_guitar = function (ctx, o) { // 어깨에 멘 기타 (원점: 사람과 같은 발 위치. 몸 앞에 비스듬히)
    var r = o.r, v = o.v || 0, hue = o.h, body = v === 1 ? hs(hue, 10, 18) : (v === 2 ? hs(hue, 70, 46) : hs(28 + (hue % 16), 70, 44));
    ctx.save(); ctx.translate(r * 0.08, -r * 1.0); ctx.rotate(-0.75);
    // 넥
    ctx.fillStyle = "#4a2e1a"; ctx.fillRect(r * 0.3, -r * 0.07, r * 0.8, r * 0.14); ctx.beginPath(); ctx.rect(r * 0.3, -r * 0.07, r * 0.8, r * 0.14); ink(ctx, 1.2);
    ctx.fillStyle = "#3a2414"; ctx.beginPath(); ctx.rect(r * 1.08, -r * 0.1, r * 0.2, r * 0.2); ctx.fill(); ink(ctx, 1.1);
    ctx.strokeStyle = "rgba(230,220,190,.7)"; ctx.lineWidth = 0.7; for (var i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(r * (0.5 + i * 0.22), -r * 0.07); ctx.lineTo(r * (0.5 + i * 0.22), r * 0.07); ctx.stroke(); }
    // 몸통
    ctx.beginPath(); if (v === 1) { ctx.moveTo(-r * 0.4, 0); ctx.bezierCurveTo(-r * 0.4, -r * 0.45, -r * 0.1, -r * 0.4, 0, -r * 0.22); ctx.bezierCurveTo(r * 0.1, -r * 0.05, r * 0.3, -r * 0.2, r * 0.38, -r * 0.1); ctx.lineTo(r * 0.38, r * 0.1); ctx.bezierCurveTo(r * 0.3, r * 0.2, r * 0.1, r * 0.05, 0, r * 0.22); ctx.bezierCurveTo(-r * 0.1, r * 0.4, -r * 0.4, r * 0.45, -r * 0.4, 0); }
    else { ctx.ellipse(-r * 0.22, 0, r * 0.4, r * 0.4, 0, 0, 6.3); ctx.moveTo(r * 0.28, 0); ctx.ellipse(r * 0.12, 0, r * 0.28, r * 0.26, 0, 0, 6.3); }
    ctx.fillStyle = A.grad(ctx, 0, -r * 0.4, 0, r * 0.4, [[0, body], [1, hs(hue, 40, 22)]]); ctx.fill(); ink(ctx, 1.4);
    if (v === 1) { ctx.fillStyle = "#d9d2c0"; ctx.fillRect(-r * 0.2, -r * 0.1, r * 0.2, r * 0.2); ink(ctx, 0.8); } else { circ(ctx, -r * 0.14, 0, r * 0.12, "#2a1a10", 1); circ(ctx, -r * 0.14, 0, r * 0.15, "rgba(0,0,0,0)", 0.8); }
    ctx.restore();
    ctx.strokeStyle = "#2a2018"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-r * 0.2, -r * 1.35); ctx.lineTo(-r * 0.2, -r * 1.08); ctx.stroke();
  };
  T.subway_suitcase = function (ctx, o) { // 여행가방 / 더플백 (원점: 바닥 중앙)
    var r = o.r, v = o.v || 0, hue = o.h;
    shadow(ctx, r * 0.55, r * 0.08, 0.3);
    if (v === 1) { // 더플백
      ctx.beginPath(); ctx.moveTo(-r * 0.48, -r * 0.1); ctx.quadraticCurveTo(-r * 0.5, -r * 0.55, -r * 0.2, -r * 0.55); ctx.lineTo(r * 0.2, -r * 0.55); ctx.quadraticCurveTo(r * 0.5, -r * 0.55, r * 0.48, -r * 0.1); ctx.quadraticCurveTo(r * 0.45, 0, 0, 0); ctx.quadraticCurveTo(-r * 0.45, 0, -r * 0.48, -r * 0.1);
      ctx.fillStyle = A.grad(ctx, -r * 0.5, 0, r * 0.5, 0, [[0, hs(hue, 45, 30)], [0.4, hs(hue, 45, 48)], [1, hs(hue, 45, 26)]]); ctx.fill(); ink(ctx, 1.6);
      ctx.strokeStyle = hs(hue, 30, 20); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.5); ctx.lineTo(-r * 0.3, -r * 0.02); ctx.moveTo(r * 0.3, -r * 0.5); ctx.lineTo(r * 0.3, -r * 0.02); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.25, -r * 0.55); ctx.quadraticCurveTo(0, -r * 0.85, r * 0.25, -r * 0.55); ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke(); ctx.strokeStyle = hs(hue, 30, 55); ctx.lineWidth = 1; ctx.stroke();
    } else { // 바퀴 달린 캐리어
      var w = r * 0.62, h = r * 1.0;
      ctx.strokeStyle = INK; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(-w * 0.35, -h); ctx.lineTo(-w * 0.35, -h - r * 0.32); ctx.moveTo(w * 0.35, -h); ctx.lineTo(w * 0.35, -h - r * 0.32); ctx.moveTo(-w * 0.35, -h - r * 0.32); ctx.lineTo(w * 0.35, -h - r * 0.32); ctx.stroke(); ctx.strokeStyle = "#a8a8a8"; ctx.lineWidth = 1.4; ctx.stroke();
      panel(ctx, -w / 2, -h - 2, w, h, hs(hue, 45, 54), hs(hue, 48, 34), 4, 1.7);
      ctx.strokeStyle = "rgba(20,12,8,.4)"; ctx.lineWidth = 1; for (var i = -1; i <= 1; i += 2) { ctx.beginPath(); ctx.moveTo(i * w * 0.2, -h + 2); ctx.lineTo(i * w * 0.2, -6); ctx.stroke(); }
      circ(ctx, -w * 0.32, -1.5, 2.2, "#222", 1); circ(ctx, w * 0.32, -1.5, 2.2, "#222", 1);
      ctx.fillStyle = "#e8e2d0"; ctx.fillRect(w * 0.1, -h * 0.55, w * 0.28, h * 0.2); ink(ctx, 0.8); ctx.beginPath(); ctx.rect(w * 0.1, -h * 0.55, w * 0.28, h * 0.2); ink(ctx, 0.8);
      if (v === 2) { ctx.fillStyle = hs(hue + 160, 70, 55); ctx.fillRect(-w * 0.5, -h * 0.3, w, 4); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.strokeRect(-w * 0.5, -h * 0.3, w, 4); }
    }
  };
})();
