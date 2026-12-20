// 그림 파일 목록 (jan.html 과 art-lab.html 이 공통으로 불러온다). 순서 중요: core → char → 템플릿들
(function () {
  var base = document.currentScript.src.replace(/manifest\.js.*$/, "");
  var files = ["core", "char", "animal", "scene_camp", "scene_market", "scene_beach", "scene_park", "scene_town", "scene_harbor", "scene_winter", "scene_fair"];
  files.forEach(function (n) { document.write('<script src="' + base + n + '.js"><\/script>'); });
})();
