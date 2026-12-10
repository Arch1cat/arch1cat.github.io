/* ═══════════════════════════════════════════
   CYBERCAT — i18n.js
   Применяет язык к разметке. Тексты в i18n.js
   (генерируются из build_site.py).
   ═══════════════════════════════════════════ */
(function () {
  'use strict';

  var LS_KEY = 'cybercat_lang';
  var DICT = window.I18N || { uk: {}, en: {} };

  // Имя студии — единственное место для переименования
  var BRAND = 'CYBERCAT';
  var BRAND_ACCENT = 'CAT';   // хвост слова, который красится акцентом ('' = без акцента)

  var htmlEl = document.documentElement;

  function pickLang() {
    var saved = null;
    try { saved = localStorage.getItem(LS_KEY); } catch (e) {}
    if (saved === 'uk' || saved === 'en') return saved;
    var nav = (navigator.language || 'uk').toLowerCase();
    return nav.indexOf('uk') === 0 ? 'uk' : (nav.indexOf('ru') === 0 ? 'uk' : 'en');
  }

  function setText(el, val) {
    if (el.hasAttribute('data-i18n-html')) el.innerHTML = val;
    else el.textContent = val;
  }

  function applyLang(lang) {
    var dict = DICT[lang] || DICT.uk;

    document.querySelectorAll('[data-i18n],[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html');
      var v = dict[k];
      if (typeof v === 'string') setText(el, v);
    });

    htmlEl.setAttribute('lang', lang);

    var t = document.querySelector('title');
    if (t && dict.title) t.textContent = dict.title;
    var d = document.querySelector('meta[name="description"]');
    if (d && dict.desc) d.setAttribute('content', dict.desc);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt && dict.title) ogt.setAttribute('content', dict.title);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd && dict.desc) ogd.setAttribute('content', dict.desc);

    document.querySelectorAll('.lg').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    var fl = document.querySelector('footer .fl');
    if (fl) fl.textContent = lang === 'uk' ? 'UA / EN' : 'UA / EN';

    try { localStorage.setItem(LS_KEY, lang); } catch (e) {}
  }

  // ── wordmark: имя в одном месте ──
  function applyBrand() {
    var svg = document.getElementById('wmSvg');
    var text = document.getElementById('wmText');
    if (!svg || !text) return;

    var name = BRAND.replace(/\s+/g, '');
    text.textContent = '';

    var hasAccent = BRAND_ACCENT && name.toUpperCase().slice(-BRAND_ACCENT.length) === BRAND_ACCENT.toUpperCase();
    if (hasAccent) {
      var head = name.slice(0, name.length - BRAND_ACCENT.length);
      var tail = name.slice(name.length - BRAND_ACCENT.length);
      if (head) text.appendChild(document.createTextNode(head));
      var span = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
      span.setAttribute('class', 'one');
      span.textContent = tail;
      text.appendChild(span);
    } else {
      text.appendChild(document.createTextNode(name));
    }
    svg.setAttribute('aria-label', BRAND);

    // подгоняем viewBox под реальную длину начертания
    var fit = function () {
      text.removeAttribute('textLength');
      text.setAttribute('lengthAdjust', 'spacingAndGlyphs');
      var len = 0;
      try { len = text.getComputedTextLength(); } catch (e) {}
      if (len > 0) svg.setAttribute('viewBox', '0 0 ' + Math.ceil(len + 6) + ' 168');
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    fit();
    setTimeout(fit, 350);
    setTimeout(fit, 1200);
  }

  // ── init ──
  function init() {
    applyBrand();
    applyLang(pickLang());
    document.querySelectorAll('.lg').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.CybercatI18n = { apply: applyLang };
})();
