// 확인 창 공통 동작: 뒤 화면은 누르거나 읽히지 않게 하고, 닫으면 보던 자리로 초점을 돌려준다.
// 앞 창이 아직 열려 있으면 취소로 닫고 새 창을 연다. 돌려주는 함수를 부르면 닫힌다
let modalCancel = null;
function openModal(dlg, focusEl, cancel) {
  if (modalCancel) modalCancel();
  const back = document.activeElement, others = [...document.body.children].filter((x) => x !== dlg && x.id !== "cover" && !x.inert);
  others.forEach((x) => { x.inert = true; });
  const key = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); cancel(); } };
  addEventListener("keydown", key, true);
  modalCancel = cancel; focusEl.focus();
  return () => { modalCancel = null; others.forEach((x) => { x.inert = false; }); removeEventListener("keydown", key, true); if (back && back !== document.body && back.isConnected) back.focus({ preventScroll: true }); };
}
