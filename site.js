window.SITE_CFG = {
 "key": "maqas.data.v1",
 "itemFields": {
  "name": "h3",
  "meta": "p.meta",
  "price": ".price",
  "img": "img",
  "sizes": ".szs",
  "order": ".order",
  "badge": ".badge"
 },
 "priceTpl": "{p} <small>ج.م</small>"
};
/* يقرا بيانات الموقع من السحابة (عن طريق cloud.js) ويرسمها على الصفحة */
(function () {
  'use strict';
  var CFG = window.SITE_CFG || {};
  var KEY = CFG.key;
  var BASE = window.SITE_DATA || {};

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function get() {
    var d = clone(BASE);
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return d;
      var s = JSON.parse(raw);
      if (!s || typeof s !== 'object') return d;
      d.settings = Object.assign({}, d.settings || {}, s.settings || {});
      ['cats', 'items', 'shipping', 'offers'].forEach(function (k) { if (Array.isArray(s[k])) d[k] = s[k]; });
      d.texts = Object.assign({}, d.texts || {}, s.texts || {});
      d.images = Object.assign({}, d.images || {}, s.images || {});
      if (s.meta) d.meta = Object.assign({}, d.meta || {}, s.meta);
    } catch (e) {}
    return d;
  }

  function money(n) { return Number(n || 0).toLocaleString('en-US'); }

  function apply() {
    var d = get();

    /* نصوص */
    Array.prototype.forEach.call(document.querySelectorAll('[data-t]'), function (el) {
      var k = el.getAttribute('data-t');
      var v = d.texts && d.texts[k];
      if (typeof v === 'string' && v !== '') {
        if (v.indexOf('\n') > -1) el.innerHTML = v.split('\n').map(function (x) { return x.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }).join('<br>');
        else el.textContent = v;
      }
    });

    /* صور */
    Array.prototype.forEach.call(document.querySelectorAll('[data-img]'), function (el) {
      var k = el.getAttribute('data-img');
      var v = d.images && d.images[k];
      if (v) { el.removeAttribute('srcset'); el.setAttribute('src', v); }
    });

    /* عنوان الصفحة والوصف */
    if (d.meta) {
      if (d.meta.title) document.title = d.meta.title;
      var md = document.querySelector('meta[name="description"]');
      if (md && d.meta.description) md.setAttribute('content', d.meta.description);
    }

    /* أقسام (شرائح الفلتر) */
    var cats = d.cats || [];
    Array.prototype.forEach.call(document.querySelectorAll('[data-filter]'), function (el) {
      var id = el.getAttribute('data-filter');
      if (id === 'all') return;
      var c = cats.filter(function (x) { return x.id === id; })[0];
      if (c) el.textContent = c.name;
    });

    /* منتجات / عناصر */
    var items = d.items || [];
    Array.prototype.forEach.call(document.querySelectorAll('[data-prod]'), function (root) {
      var id = root.getAttribute('data-prod');
      var it = items.filter(function (x) { return x.id === id; })[0];
      if (!it) { root.hidden = true; return; }
      if (it.hidden) { root.hidden = true; return; }
      root.hidden = false;
      var F = CFG.itemFields || {};
      function q(f) { return F[f] ? root.querySelector(F[f]) : null; }
      var nEl = q('name'); if (nEl && it.name != null) nEl.textContent = it.name;
      var dEl = q('meta'); if (dEl && it.meta != null && it.meta !== '') dEl.innerHTML = it.meta;
      var pEl = q('price');
      if (pEl && it.price != null) {
        var tpl = it.priceTpl || '{p}';
        pEl.innerHTML = tpl.replace('{p}', money(it.price));
      }
      var iEl = q('img');
      if (iEl) {
        if (it.img) { iEl.removeAttribute('srcset'); iEl.setAttribute('src', it.img); }
        if (it.alt) iEl.setAttribute('alt', it.alt);
      }
      var sEl = q('sizes');
      if (sEl && Array.isArray(it.sizes) && it.sizes.length) {
        sEl.innerHTML = it.sizes.map(function (s) {
          return '<button type="button" class="sz" aria-pressed="false">' + String(s).replace(/[<>&]/g, '') + '</button>';
        }).join('');
      }
      var oEl = q('order');
      if (oEl) {
        if (it.name != null) oEl.setAttribute('data-name', it.name);
        if (it.price != null) oEl.setAttribute('data-price', it.price);
        if (Array.isArray(it.sizes) && it.sizes.length) oEl.setAttribute('data-sizes', it.sizes.join(','));
      }
      var bEl = q('badge');
      if (bEl) {
        if (it.badge) { bEl.textContent = it.badge; bEl.hidden = false; }
        else { bEl.hidden = true; }
      }
      var oldEl = q('oldPrice');
      if (oldEl) {
        if (it.oldPrice) { oldEl.textContent = money(it.oldPrice); oldEl.hidden = false; }
        else { oldEl.hidden = true; }
      }
    });

    /* أرقام التليفون والواتساب */
    var s = d.settings || {};
    if (s.phone) {
      var tel = String(s.phone).replace(/[^\d+]/g, '');
      Array.prototype.forEach.call(document.querySelectorAll('a[href^="tel:"]'), function (a) {
        a.setAttribute('href', 'tel:' + tel);
        var sp = a.querySelector('span');
        if (sp) sp.textContent = s.phone; else if (!a.children.length) a.textContent = s.phone;
      });
    }
    if (s.whatsapp) {
      var wa = String(s.whatsapp).replace(/\D/g, '');
      Array.prototype.forEach.call(document.querySelectorAll('a[href*="wa.me/"]'), function (a) {
        a.setAttribute('href', a.getAttribute('href').replace(/wa\.me\/\d+/, 'wa.me/' + wa));
      });
    }

    /* التوصيل / الشحن */
    var ship = d.shipping || [];
    Array.prototype.forEach.call(document.querySelectorAll('[data-ship]'), function (el) {
      var id = el.getAttribute('data-ship');
      var z = ship.filter(function (x) { return x.id === id; })[0];
      if (!z) return;
      var n = el.querySelector('[data-f="name"]'), p = el.querySelector('[data-f="price"]'), e2 = el.querySelector('[data-f="eta"]');
      if (n) n.textContent = z.name;
      if (p) p.textContent = money(z.price) + ' ج.م';
      if (e2) e2.textContent = z.eta || '';
    });
  }

  if (document.body) apply();
  else document.addEventListener('DOMContentLoaded', apply);
  window.SiteApply = apply;
})();
