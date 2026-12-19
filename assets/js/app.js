/* app.js — مقاس */
window.afterBind = function () {
  var D = window.DATA, m = window.money, wa = window.waLink;

  document.getElementById('prod-grid').innerHTML = (D.products || []).map(function (p, i) {
    var sizes = (p.sizes || []).map(function (s) { return '<span class="sz">' + s + '</span>'; }).join('');
    var colors = (p.colors || []).map(function (c) { return '<span class="cl">' + c + '</span>'; }).join('');
    return '<article class="prod rv" style="transition-delay:' + (i % 3) * 60 + 'ms">' +
      '<div class="prod-img">' + (p.badge ? '<span class="badge">' + p.badge + '</span>' : '') +
      '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" width="900" height="900"></div>' +
      '<div class="prod-body"><h3>' + p.name + '</h3><p>' + p.desc + '</p>' +
      (sizes ? '<div class="opts"><span class="opts-l">المقاسات</span><div class="szs">' + sizes + '</div></div>' : '') +
      (colors ? '<div class="opts"><span class="opts-l">الألوان</span><div class="cls">' + colors + '</div></div>' : '') +
      '<div class="prod-foot"><span class="price">' + m(p.price) + ' <small>ج.م</small></span>' +
      (p.unit ? '<span class="unit">' + p.unit + '</span>' : '') + '</div>' +
      '<a class="btn small" target="_blank" rel="noopener" href="' + wa('عايز أطلب: ' + p.name) + '">اطلب دي</a>' +
      '</div></article>';
  }).join('');

  var sel = document.getElementById('prod-select');
  if (sel) sel.innerHTML = (D.products || []).map(function (p) {
    return '<option>' + p.name + ' — ' + m(p.price) + ' ج.م</option>';
  }).join('');

  document.getElementById('size-rows').innerHTML = (D.sizes || []).map(function (s) {
    return '<tr><td>' + s.name + '</td><td>' + s.chest + '</td><td>' + s.length + '</td></tr>';
  }).join('');

  document.getElementById('why-list').innerHTML = (D.why || []).map(function (w) {
    return '<div class="why-row"><b>' + w.title + '</b><span>' + w.text + '</span></div>';
  }).join('');

  document.getElementById('faq-list').innerHTML = (D.faq || []).map(function (f) {
    return '<details class="q rv"><summary>' + f.q + '</summary><p>' + f.a + '</p></details>';
  }).join('');

  document.getElementById('ship-list').innerHTML = (D.shipping || []).map(function (s) {
    return '<div class="ship-row"><span>' + s.label + '</span><b>' + (Number(s.price) ? m(s.price) + ' ج.م' : 'مجانًا') +
      '</b><small>' + (s.note || '') + '</small></div>';
  }).join('');
};
