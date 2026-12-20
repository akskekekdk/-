// 그림 파일 목록 (jan.html 과 art-lab.html 이 공통으로 불러온다). 순서 중요: core → char → 템플릿들
(function () {
  var base = document.currentScript.src.replace(/manifest\.js.*$/, "");
  var files = ["core", "char", "tpl_fish", "tpl_wok", "tpl_fruit", "tpl_bread", "tpl_street", "tpl_tea"];
  files.forEach(function (n) { document.write('<script src="' + base + n + '.js"><\/script>'); });
})();
