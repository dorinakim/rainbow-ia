// 콘텐츠 영역(메인 688px / 하위 608px)이 1440px 화면에서 TARGET(px)이 되도록 비율을 맞춥니다.
// 개선 IA 시안(1440px 캔버스를 화면 폭에 맞춰 확대)과 비슷한 크기감으로 비교 테스트하기 위함입니다.
var TARGET = 1100; // 콘텐츠 영역 목표 폭(1440px 화면 기준). 크기를 바꾸려면 이 값만 조절하세요.
(function () {
  var stage = document.querySelector('.stage');
  var page = stage && stage.querySelector('.page');
  if (!page) return;
  var wc = parseFloat(page.dataset.wc) || 688;
  var h = parseFloat(page.style.height);
  function fit() {
    var cw = document.documentElement.clientWidth;
    var z = (cw / 1440) * (TARGET / wc);
    page.style.transform = 'scale(' + z + ')';
    stage.style.height = h * z + 'px';
  }
  fit();
  window.addEventListener('resize', fit);
})();
