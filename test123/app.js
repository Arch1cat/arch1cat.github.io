(function () {
  'use strict';

  var store = window.CRM_PROTO_STORE;
  var S = window.CRM_SHARED;
  var appEl = document.getElementById('app');
  if (!appEl || !store || !S) return;

  var PROTO_ORDER = ['p1', 'p2', 'p3', 'p4', 'p5'];

  function readHashProto() {
    var h = String(window.location.hash || '').replace('#', '').toLowerCase();
    if (PROTO_ORDER.indexOf(h) !== -1) return h;
    return null;
  }

  var initialProto = readHashProto();
  if (initialProto) {
    store.getState().proto = initialProto;
  }

  function renderShellBar(st) {
    var meta = store.getData().protoMeta;
    var protoBtns = PROTO_ORDER.map(function (id) {
      var m = meta[id];
      var active = st.proto === id;
      return (
        '<button type="button" data-action="set-proto" data-proto="' + id + '" ' +
        'title="' + S.esc(m.title) + ' (клавиша ' + m.num.replace(/^0/, '') + ')" ' +
        'class="tap-btn h-7 px-2.5 rounded-lg text-[11.5px] font-bold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition cursor-pointer ' +
        (active
          ? 'bg-white text-slate-950 shadow-sm'
          : 'text-slate-300 hover:text-white hover:bg-white/10') + '">' +
        '<span class="font-mono-num text-[10px] ' + (active ? 'text-blue-700' : 'text-slate-400') + '">' + m.num + '</span>' +
        '<span>' + S.esc(m.shortName) + '</span>' +
        '</button>'
      );
    }).join('');

    var isRent = st.dealMode === 'rent';
    return (
      '<div class="proto-shell-bar sticky top-0 z-50 min-h-12 sm:h-12 px-3 sm:px-4 py-1.5 sm:py-0 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-2 gap-y-1.5 text-white">' +
      '  <div class="flex items-center gap-2 shrink-0 order-1">' +
      '    <span class="inline-flex items-center gap-1.5 font-extrabold text-[11.5px] tracking-tight whitespace-nowrap">' +
      '      <span class="w-5 h-5 rounded-md bg-blue-600 text-white text-[10px] font-black inline-flex items-center justify-center">Y</span>' +
      '      <span>YOTEI · CARD LAB</span>' +
      '    </span>' +
      '    <span class="hidden md:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-mono-num font-bold whitespace-nowrap">' +
      '      <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>DEMO DATA' +
      '    </span>' +
      '  </div>' +

      '  <nav class="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 order-3 sm:order-2 w-full sm:w-auto" aria-label="Выбор прототипа">' +
      protoBtns +
      '  </nav>' +

      '  <div class="flex items-center gap-1.5 shrink-0 order-2 sm:order-3">' +
      '    <div class="inline-flex p-0.5 rounded-lg bg-white/10 border border-white/10">' +
      '      <button type="button" data-action="set-deal-mode" data-mode="rent" class="h-6 px-2 rounded-md text-[11px] font-bold transition cursor-pointer whitespace-nowrap ' + (isRent ? 'bg-white text-slate-950' : 'text-slate-300 hover:text-white') + '">Аренда</button>' +
      '      <button type="button" data-action="set-deal-mode" data-mode="sale" class="h-6 px-2 rounded-md text-[11px] font-bold transition cursor-pointer whitespace-nowrap ' + (!isRent ? 'bg-white text-slate-950' : 'text-slate-300 hover:text-white') + '">Продажа</button>' +
      '    </div>' +
      '    <button type="button" data-action="toggle-info" title="Что изменено в этом прототипе" class="hidden sm:inline-flex items-center gap-1 h-7 px-2.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-slate-200 text-[11px] font-bold whitespace-nowrap cursor-pointer">' +
      '      <i data-lucide="info" class="w-3.5 h-3.5"></i><span class="hidden lg:inline">Что изменено?</span>' +
      '    </button>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderToast(st) {
    if (!st.toast) return '';
    var tone = st.toast.tone;
    var cls =
      tone === 'success'
        ? 'bg-emerald-950/95 border-emerald-500/40 text-emerald-100'
        : tone === 'danger'
        ? 'bg-rose-950/95 border-rose-500/45 text-rose-100'
        : tone === 'warning'
        ? 'bg-amber-950/95 border-amber-500/45 text-amber-100'
        : 'bg-slate-900/95 border-slate-700 text-slate-100';
    return (
      '<div role="status" class="proto-toast fixed bottom-5 left-1/2 -translate-x-1/2 z-[120] px-4 py-2 rounded-xl border shadow-2xl text-xs font-bold whitespace-nowrap max-w-[92vw] truncate ' + cls + '">' +
      S.esc(st.toast.message) +
      '</div>'
    );
  }

  var lastProto = null;

  function render() {
    var st = store.getState();
    var protoFn = window.CRM_PROTOS && window.CRM_PROTOS[st.proto];
    var protoChanged = lastProto !== st.proto;
    lastProto = st.proto;

    var protoHtml = protoFn ? protoFn(store) : '<div class="p-8 text-center">Прототип не найден</div>';
    appEl.innerHTML =
      renderShellBar(st) +
      '<div data-proto-root="' + st.proto + '" class="' + (protoChanged ? 'proto-enter' : '') + '">' +
      protoHtml +
      '</div>' +
      S.renderLightbox(store) +
      S.renderInfoModal(store) +
      renderToast(st);

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  store.subscribe(render);

  // Event delegation
  document.addEventListener('click', function (e) {
    var target = e.target;
    var actionEl = target.closest('[data-action]');

    if (!actionEl) {
      if (!target.closest('[data-menu-root]')) {
        store.closeMenus();
      }
      return;
    }

    var action = actionEl.getAttribute('data-action');
    if (action === 'submit-comment') return;

    if (action === 'close-lightbox-backdrop') {
      if (target === actionEl) store.closeLightbox();
      return;
    }
    if (action === 'close-info-backdrop') {
      if (target === actionEl) store.toggleInfoModal(false);
      return;
    }

    e.preventDefault();
    switch (action) {
      case 'set-proto':
        store.setProto(actionEl.getAttribute('data-proto'));
        break;
      case 'set-deal-mode':
        store.setDealMode(actionEl.getAttribute('data-mode'));
        break;
      case 'toggle-info':
        store.toggleInfoModal();
        break;
      case 'close-info':
        store.toggleInfoModal(false);
        break;
      case 'set-stage':
        store.setStage(actionEl.getAttribute('data-stage'));
        break;
      case 'set-tab':
        store.setTab(actionEl.getAttribute('data-tab'));
        break;
      case 'set-spec-tab':
        store.setSpecTab(actionEl.getAttribute('data-spectab'));
        break;
      case 'set-photo':
        store.setPhoto(Number(actionEl.getAttribute('data-idx') || 0));
        break;
      case 'photo-prev':
        store.setPhoto(store.getState().activePhotoIdx - 1);
        break;
      case 'photo-next':
        store.setPhoto(store.getState().activePhotoIdx + 1);
        break;
      case 'open-lightbox':
        store.openLightbox(Number(actionEl.getAttribute('data-idx') || 0));
        break;
      case 'close-lightbox':
        store.closeLightbox();
        break;
      case 'toggle-menu':
        store.toggleMenu(actionEl.getAttribute('data-menu'));
        break;
      case 'toggle-favorite':
        store.toggleFavorite();
        break;
      case 'toggle-coowners':
        store.toggleCoOwners();
        break;
      case 'toggle-client-safe':
        store.toggleClientSafe();
        break;
      case 'toggle-right-dock':
        store.toggleRightDock();
        break;
      case 'call-reached':
        store.recordCall('REACHED');
        break;
      case 'call-missed':
        store.recordCall('NO_ANSWER');
        break;
      case 'archive-object':
        store.archiveObject();
        break;
      case 'restore-object':
        store.restoreObject();
        break;
      case 'transfer-agent':
        store.transferAgent(actionEl.getAttribute('data-agent'));
        break;
      case 'select-poi':
        store.selectPoi(actionEl.getAttribute('data-poi'));
        break;
      case 'set-feed-filter':
        store.setFeedFilter(actionEl.getAttribute('data-filter'));
        break;
      case 'reply-inquiry':
        store.markInquiryReplied(actionEl.getAttribute('data-event'));
        break;
      case 'toggle-task':
        store.toggleTask(actionEl.getAttribute('data-task'));
        break;
      case 'toggle-ad':
        store.toggleAd(actionEl.getAttribute('data-ad'));
        break;
      case 'toggle-access':
        store.toggleAccess(actionEl.getAttribute('data-field'));
        break;
      case 'copy-link':
        store.copyText(store.getData().shareUrl, 'Демо-ссылка на объект скопирована');
        break;
      case 'copy-xml':
        store.copyText(
          'https://arch1cat.github.io/test123' + (actionEl.getAttribute('data-path') || ''),
          'Ссылка на демо XML-фид скопирована'
        );
        break;
      case 'demo-toast':
        store.showToast(actionEl.getAttribute('data-msg') || 'Демо-действие выполнено', 'info');
        break;
      default:
        break;
    }
  });

  // Live in-place input updates (no full re-render -> zero focus loss!)
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.matches('[data-pres-input]')) {
      var field = t.getAttribute('data-pres-input');
      store.updatePresField(field, t.value);
      var previewEl = document.querySelector('[data-pres-preview="' + field + '"]');
      if (previewEl) previewEl.textContent = t.value;
      return;
    }
    if (t.matches('textarea[name="comment"]')) {
      store.getState().commentDraft = t.value;
    }
  });

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('select[data-action="set-comment-type"]')) {
      store.getState().commentType = t.value;
      return;
    }
    if (t.matches('select[data-action="pres-select"]')) {
      var f = t.getAttribute('data-field');
      store.updatePresField(f, t.value);
      render();
    }
  });

  document.addEventListener('submit', function (e) {
    var form = e.target.closest('form[data-action="submit-comment"]');
    if (!form) return;
    e.preventDefault();
    var ta = form.querySelector('textarea[name="comment"]');
    var val = ta ? ta.value : '';
    var typeSel = form.querySelector('select[data-action="set-comment-type"]');
    var kind = typeSel ? typeSel.value : 'COMMENT';
    store.addComment(val, kind);
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    var inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    var st = store.getState();

    if (e.key === 'Escape') {
      if (st.lightboxOpen) { store.closeLightbox(); return; }
      if (st.infoModalOpen) { store.toggleInfoModal(false); return; }
      store.closeMenus();
      return;
    }

    if (st.lightboxOpen) {
      if (e.key === 'ArrowLeft') { store.setPhoto(st.activePhotoIdx - 1); return; }
      if (e.key === 'ArrowRight') { store.setPhoto(st.activePhotoIdx + 1); return; }
    }

    if (inField || e.ctrlKey || e.metaKey || e.altKey) return;
    var numIdx = ['1', '2', '3', '4', '5'].indexOf(e.key);
    if (numIdx !== -1) {
      store.setProto(PROTO_ORDER[numIdx]);
    }
  });

  window.addEventListener('hashchange', function () {
    var p = readHashProto();
    if (p && p !== store.getState().proto) {
      store.setProto(p);
    }
  });

  render();
})();
