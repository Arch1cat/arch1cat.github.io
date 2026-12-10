/* ═══════════════════════════════════════════
   CYBERCAT — main.js
   Scrollspy чипов, 3D-tilt кейсов, живые тени.
   Всё отключается на тач и prefers-reduced-motion.
   ═══════════════════════════════════════════ */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;

  /* ── scrollspy для чипов услуг ── */
  function initChips() {
    var chips = Array.prototype.slice.call(document.querySelectorAll('.gnav a'));
    if (!chips.length) return;

    var map = {};
    chips.forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (href.charAt(0) !== '#') return;
      var sec = document.getElementById(href.slice(1));
      if (sec) map[sec.id] = a;
    });
    var sections = Object.keys(map).map(function (id) { return document.getElementById(id); });
    if (!sections.length) return;

    function setActive(id) {
      chips.forEach(function (a) {
        a.classList.toggle('on', a === map[id]);
        if (a === map[id]) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        var visible = entries.filter(function (e) { return e.isIntersecting; });
        if (!visible.length) return;
        visible.sort(function (a, b) {
          return Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top);
        });
        setActive(visible[0].target.id);
      }, { rootMargin: '-84px 0px -58% 0px', threshold: 0 });
      sections.forEach(function (s) { io.observe(s); });
    }

    // клик по чипу — плавный скролл с учётом фикс-бара
    chips.forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = (a.getAttribute('href') || '').slice(1);
        var sec = document.getElementById(id);
        if (!sec) return;
        e.preventDefault();
        var top = sec.getBoundingClientRect().top + window.pageYOffset - 70;
        window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
        setActive(id);
        if (history.replaceState) history.replaceState(null, '', '#' + id);
      });
    });
  }

  /* ── 3D-tilt превью кейсов ── */
  function initTilt() {
    if (!fine || reduce) return;
    var shots = document.querySelectorAll('.shot');
    Array.prototype.forEach.call(shots, function (s) {
      s.addEventListener('pointermove', function (e) {
        var r = s.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        s.style.transform = 'perspective(1200px) rotateY(' + (px * 5).toFixed(2) +
          'deg) rotateX(' + (-py * 5).toFixed(2) + 'deg) translateZ(8px)';
      });
      s.addEventListener('pointerleave', function () { s.style.transform = ''; });
    });
  }

  /* ── подсветка строки услуги (spotlight) ── */
  function initRows() {
    if (!fine || reduce) return;
    var rows = document.querySelectorAll('.it');
    Array.prototype.forEach.call(rows, function (row) {
      row.addEventListener('pointermove', function (e) {
        var r = row.getBoundingClientRect();
        row.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        row.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
    });
  }

  function init() {
    initChips();
    initTilt();
    initRows();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
