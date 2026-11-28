(function () {
  var params = new URLSearchParams(location.search);
  var q = (params.get('q') || '').trim();
  var input = document.getElementById('q');
  var list = document.getElementById('results');
  var count = document.getElementById('count');
  input.value = q;
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
  function mark(text, term) {
    var i = text.toLowerCase().indexOf(term.toLowerCase());
    if (i < 0) return esc(text.slice(0, 90));
    var s = Math.max(0, i - 30), e = Math.min(text.length, i + term.length + 60);
    return (s > 0 ? '… ' : '') + esc(text.slice(s, i)) + '<mark>' + esc(text.slice(i, i + term.length)) + '</mark>' + esc(text.slice(i + term.length, e)) + (e < text.length ? ' …' : '');
  }
  if (!q) { count.textContent = '검색어를 입력해 주세요.'; return; }
  var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  var hits = (window.SEARCH_DATA || []).filter(function (p) {
    var hay = (p.title + ' ' + p.text).toLowerCase();
    return terms.every(function (t) { return hay.indexOf(t) >= 0; });
  });
  count.textContent = '‘' + q + '’ 검색 결과 ' + hits.length + '건';
  if (!hits.length) { list.innerHTML = '<li class="search-empty">일치하는 페이지가 없습니다.</li>'; return; }
  list.innerHTML = hits.map(function (p) {
    return '<li><a href="' + p.url + '">' + esc(p.title) + '</a><p>' + mark(p.text, terms[0]) + '</p></li>';
  }).join('');
})();
