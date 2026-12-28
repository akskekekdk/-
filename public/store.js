// 쿠키·저장소를 막아 둔 브라우저에서도 멈추지 않게, 막혀 있으면 이 화면 안에서만 유지되는 저장소로 바꾼다
["localStorage", "sessionStorage"].forEach(function (k) {
  try { window[k].getItem("_"); } catch (e) {
    var m = new Map();
    try { Object.defineProperty(window, k, { configurable: true, value: { getItem: function (x) { return m.has(x) ? m.get(x) : null; }, setItem: function (x, v) { m.set(x, String(v)); }, removeItem: function (x) { m.delete(x); } } }); } catch (e2) {}
  }
});
