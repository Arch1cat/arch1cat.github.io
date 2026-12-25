(function () {
  'use strict';

  var store = window.CRM_PROTO_STORE;
  var S = window.CRM_SHARED;
  var L = window.CRM_LEAD_UI;
  var appEl = document.getElementById('app');
  if (!appEl || !store || !S) return;

  var PROTO_ORDER = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'p10'];

  function parseHash() {
    var raw = String(window.location.hash || '').replace(/^#/, '').toLowerCase();
    var parts = raw.split('/');
    var p = PROTO_ORDER.indexOf(parts[0]) !== -1 ? parts[0] : null;
    var ent = parts[1] === 'lead' || parts[0] === 'lead' ? 'lead' : 'property';
    return { proto: p, entity: ent };
  }

  var initial = parseHash();
  if (initial.proto) store.getState().proto = initial.proto;
  if (initial.entity) store.getState().entity = initial.entity;

  function renderShellBar(st) {
    var meta = store.getData().protoMeta;
    var isLead = st.entity === 'lead';

    var protoBtns = PROTO_ORDER.map(function (id, idx) {
      var m = meta[id];
      var active = st.proto === id;
      var divider = idx === 5
        ? '<span class="w-px h-4 bg-white/20 mx-0.5 shrink-0" aria-hidden="true"></span>'
        : '';
      return divider +
        '<button type="button" data-action="set-proto" data-proto="' + id + '" ' +
        'title="' + S.esc(m.title) + ' (клавиша ' + (idx === 9 ? '0' : (idx + 1)) + ')" ' +
        'class="tap-btn h-7 px-2 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 inline-flex items-center gap-1 transition cursor-pointer ' +
        (active ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white hover:bg-white/10') + '">' +
        '<span class="font-mono-num text-[10px] ' + (active ? 'text-blue-700' : 'text-slate-400') + '">' + m.num + '</span>' +
        (active ? '<span class="hidden xl:inline">' + S.esc(m.shortName) + '</span>' : '') +
        '</button>';
    }).join('');

    var curIdx = PROTO_ORDER.indexOf(st.proto);
    var prevId = PROTO_ORDER[(curIdx - 1 + PROTO_ORDER.length) % PROTO_ORDER.length];
    var nextId = PROTO_ORDER[(curIdx + 1) % PROTO_ORDER.length];

    return (
      '<div class="proto-shell-bar sticky top-0 z-50 min-h-12 px-2.5 sm:px-4 py-1.5 lg:py-0 flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-2 gap-y-1.5 text-white">' +
      '  <div class="flex items-center gap-2 shrink-0 order-1">' +
      '    <span class="inline-flex items-center gap-1.5 font-extrabold text-[11.5px] tracking-tight whitespace-nowrap">' +
      '      <span class="w-5 h-5 rounded-md bg-blue-600 text-white text-[10px] font-black inline-flex items-center justify-center">Y</span>' +
      '      <span class="hidden sm:inline">YOTEI · LAB</span>' +
      '    </span>' +
      '    <div class="inline-flex p-0.5 rounded-lg bg-white/10 border border-white/15 shrink-0" role="group" aria-label="Тип карточки">' +
      '      <button type="button" data-action="set-entity" data-entity="property" data-testid="entity-switch-property" class="h-6 px-2 sm:px-2.5 rounded-md text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition ' + (!isLead ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white') + '"><i data-lucide="building-2" class="w-3 h-3 shrink-0"></i><span>Объект</span><span class="hidden 2xl:inline font-mono-num text-[10px] opacity-65">#904</span></button>' +
      '      <button type="button" data-action="set-entity" data-entity="lead" data-testid="entity-switch-lead" class="h-6 px-2 sm:px-2.5 rounded-md text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition ' + (isLead ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white') + '"><i data-lucide="user-search" class="w-3 h-3 shrink-0"></i><span>Заявка</span><span class="hidden 2xl:inline font-mono-num text-[10px] opacity-65">#312</span></button>' +
      '    </div>' +
      '  </div>' +

      '  <nav class="flex items-center gap-0.5 overflow-x-auto no-scrollbar py-0.5 order-3 lg:order-2 w-full lg:w-auto justify-start lg:justify-center" aria-label="Выбор прототипа">' +
      '    <button type="button" data-action="set-proto" data-proto="' + prevId + '" aria-label="Предыдущий" class="hidden sm:inline-flex h-7 w-7 rounded-lg hover:bg-white/10 text-slate-300 items-center justify-center shrink-0 cursor-pointer"><i data-lucide="chevron-left" class="w-3.5 h-3.5"></i></button>' +
      protoBtns +
      '    <button type="button" data-action="set-proto" data-proto="' + nextId + '" aria-label="Следующий" class="hidden sm:inline-flex h-7 w-7 rounded-lg hover:bg-white/10 text-slate-300 items-center justify-center shrink-0 cursor-pointer"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></button>' +
      '  </nav>' +

      '  <div class="flex items-center gap-1.5 shrink-0 order-2 lg:order-3">' +
      '    <button type="button" data-action="toggle-all-protos" class="h-7 px-2 rounded-lg border border-white/15 bg-white/10 hover:bg-white/20 text-slate-100 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"><i data-lucide="layout-grid" class="w-3 h-3"></i><span>Все 10</span></button>' +
      '    <button type="button" data-action="toggle-cmd-palette" title="Команды (Ctrl+K)" class="hidden md:inline-flex h-7 px-2 rounded-lg border border-white/15 bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-mono-num font-bold items-center gap-1 whitespace-nowrap cursor-pointer">⌘K</button>' +
      '    <button type="button" data-action="toggle-info" title="Что изменено?" class="hidden sm:inline-flex items-center justify-center h-7 w-7 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-slate-200 cursor-pointer"><i data-lucide="info" class="w-3.5 h-3.5"></i></button>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderToast(st) {
    if (!st.toast) return '';
    var tone = st.toast.tone;
    var cls =
      tone === 'success' ? 'bg-emerald-950/95 border-emerald-500/40 text-emerald-100'
        : tone === 'danger' ? 'bg-rose-950/95 border-rose-500/45 text-rose-100'
        : tone === 'warning' ? 'bg-amber-950/95 border-amber-500/45 text-amber-100'
        : 'bg-slate-900/95 border-slate-700 text-slate-100';
    return '<div role="status" class="proto-toast fixed bottom-5 left-1/2 -translate-x-1/2 z-[120] px-4 py-2 rounded-xl border shadow-2xl text-xs font-bold whitespace-nowrap max-w-[92vw] truncate ' + cls + '">' + S.esc(st.toast.message) + '</div>';
  }

  var lastViewKey = null;

  function render() {
    var st = store.getState();
    var protoFn = window.CRM_PROTOS && window.CRM_PROTOS[st.proto];
    var viewKey = st.proto + ':' + st.entity;
    var viewChanged = lastViewKey !== viewKey;
    lastViewKey = viewKey;

    var protoHtml = protoFn ? protoFn(store) : '<div class="p-8 text-center">Прототип не найден</div>';
    appEl.innerHTML =
      renderShellBar(st) +
      '<div data-proto-root="' + st.proto + '" data-entity-root="' + st.entity + '" class="' + (viewChanged ? 'proto-enter' : '') + '">' +
      protoHtml +
      '</div>' +
      S.renderLightbox(store) +
      S.renderInfoModal(store) +
      S.renderAllProtosModal(store) +
      S.renderCmdPalette(store) +
      (L ? L.renderLeadCancelModal(store) : '') +
      renderToast(st);

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    if (st.cmdPaletteOpen) {
      var ci = appEl.querySelector('[data-cmd-input]');
      if (ci && document.activeElement !== ci) ci.focus();
    }
  }

  store.subscribe(render);

  function runCommand(cmdId) {
    store.getState().cmdPaletteOpen = false;
    if (cmdId.indexOf('proto_') === 0) {
      store.setProto(cmdId.replace('proto_', ''));
      return;
    }
    if (cmdId.indexOf('lead_') === 0 && cmdId !== 'lead_call_ok' && cmdId !== 'lead_call_miss') {
      store.setEntity('lead');
      store.setLeadTab(cmdId);
      return;
    }
    switch (cmdId) {
      case 'switch_lead': store.setEntity('lead'); break;
      case 'switch_property': store.setEntity('property'); break;
      case 'lead_call_ok': store.recordLeadCall('REACHED'); break;
      case 'lead_call_miss': store.recordLeadCall('NO_ANSWER'); break;
      case 'call_ok': store.recordCall('REACHED'); break;
      case 'call_miss': store.recordCall('NO_ANSWER'); break;
      case 'go_detail': store.setEntity('property'); store.setTab('detail'); break;
      case 'go_info': store.setEntity('property'); store.setTab('info'); break;
      case 'go_media': store.setEntity('property'); store.setTab('media'); break;
      case 'go_location': store.setEntity('property'); store.setTab('location'); break;
      case 'go_contacts': store.setEntity('property'); store.setTab('contacts'); break;
      case 'go_rel': store.setEntity('property'); store.setTab('relations'); break;
      case 'go_feed': store.setEntity('property'); store.setTab('feed'); break;
      case 'go_pres': store.setEntity('property'); store.setTab('presentation'); break;
      case 'go_ads': store.setEntity('property'); store.setTab('ads'); break;
      case 'go_access': store.setEntity('property'); store.setTab('access'); break;
      case 'toggle_safe':
        if (store.getState().proto !== 'p6' && store.getState().proto !== 'p8') store.setProto('p6');
        store.toggleClientSafe();
        break;
      case 'copy_link': store.copyText(store.getData().shareUrl, 'Демо-ссылка скопирована'); break;
      default: render(); break;
    }
  }

  document.addEventListener('click', function (e) {
    var target = e.target;
    var actionEl = target.closest('[data-action]');
    if (!actionEl) {
      if (!target.closest('[data-menu-root]')) store.closeMenus();
      return;
    }

    var action = actionEl.getAttribute('data-action');
    if (
      action === 'submit-comment' ||
      action === 'add-task-form' ||
      action === 'reply-inquiry-form' ||
      action === 'save-lead-note-form' ||
      action === 'add-lead-offer-form' ||
      action === 'add-lead-task-form' ||
      action === 'submit-lead-comment'
    ) return;

    if (action === 'toggle-lead-access') return; // handled in change event

    if (action === 'close-lightbox-backdrop') { if (target === actionEl) store.closeLightbox(); return; }
    if (action === 'close-info-backdrop') { if (target === actionEl) store.toggleInfoModal(false); return; }
    if (action === 'close-all-protos-backdrop') { if (target === actionEl) store.toggleAllProtos(false); return; }
    if (action === 'close-cmd-backdrop') { if (target === actionEl) store.toggleCmdPalette(false); return; }
    if (action === 'close-mobile-drawer-backdrop') { if (target === actionEl) store.toggleMobileDrawer(false); return; }
    if (action === 'close-lead-cancel-backdrop') { if (target === actionEl) store.toggleLeadCancelModal(false); return; }

    e.preventDefault();
    switch (action) {
      case 'set-proto': store.setProto(actionEl.getAttribute('data-proto')); break;
      case 'set-entity': store.setEntity(actionEl.getAttribute('data-entity')); break;
      case 'jump-proto-entity':
        store.getState().entity = actionEl.getAttribute('data-entity') === 'lead' ? 'lead' : 'property';
        store.setProto(actionEl.getAttribute('data-proto'));
        break;
      case 'toggle-info': store.toggleInfoModal(); break;
      case 'close-info': store.toggleInfoModal(false); break;
      case 'toggle-all-protos': store.toggleAllProtos(); break;
      case 'close-all-protos': store.toggleAllProtos(false); break;
      case 'toggle-cmd-palette': store.toggleCmdPalette(); break;
      case 'cmd-run': runCommand(actionEl.getAttribute('data-cmd')); break;
      case 'set-stage': store.setStage(actionEl.getAttribute('data-stage')); break;
      case 'set-tab': store.setTab(actionEl.getAttribute('data-tab')); break;
      case 'set-spec-tab': store.setSpecTab(actionEl.getAttribute('data-spectab')); break;
      case 'set-relations-filter': store.setRelationsFilter(actionEl.getAttribute('data-filter')); break;
      case 'set-photo-filter': store.setPhotoFilter(actionEl.getAttribute('data-filter')); break;
      case 'set-desc-mode': store.setDescMode(actionEl.getAttribute('data-mode')); break;
      case 'set-cover-photo': store.setCoverPhoto(Number(actionEl.getAttribute('data-idx') || 0)); break;
      case 'set-p5-group': store.setP5Group(actionEl.getAttribute('data-group')); break;
      case 'toggle-mobile-drawer': store.toggleMobileDrawer(); break;
      case 'close-mobile-drawer': store.toggleMobileDrawer(false); break;
      case 'toggle-dock-more': store.toggleDockMore(); break;
      case 'close-dock-more': store.toggleDockMore(false); break;
      case 'set-p2-dock-tab': store.setP2DockTab(actionEl.getAttribute('data-dock')); break;
      case 'set-p6-right-mode': store.setP6RightMode(actionEl.getAttribute('data-mode')); break;
      case 'set-p7-left-tab': store.setP7LeftTab(actionEl.getAttribute('data-tab')); break;
      case 'set-p9-tab': store.setP9Tab(actionEl.getAttribute('data-tab')); break;
      case 'set-p9-dock-tab': store.setP9DockTab(actionEl.getAttribute('data-dock')); break;
      case 'set-p10-tab': store.setP10Tab(actionEl.getAttribute('data-tab')); break;
      case 'set-photo': store.setPhoto(Number(actionEl.getAttribute('data-idx') || 0)); break;
      case 'photo-prev': store.setPhoto(store.getState().activePhotoIdx - 1); break;
      case 'photo-next': store.setPhoto(store.getState().activePhotoIdx + 1); break;
      case 'open-lightbox': store.openLightbox(Number(actionEl.getAttribute('data-idx') || 0)); break;
      case 'close-lightbox': store.closeLightbox(); break;
      case 'toggle-menu': store.toggleMenu(actionEl.getAttribute('data-menu')); break;
      case 'toggle-favorite': store.toggleFavorite(); break;
      case 'toggle-coowners': store.toggleCoOwners(); break;
      case 'toggle-client-safe': store.toggleClientSafe(); break;
      case 'toggle-right-dock': store.toggleRightDock(); break;
      case 'call-reached': store.recordCall('REACHED'); break;
      case 'call-missed': store.recordCall('NO_ANSWER'); break;
      case 'archive-object': store.archiveObject(); break;
      case 'restore-object': store.restoreObject(); break;
      case 'transfer-agent': store.transferAgent(actionEl.getAttribute('data-agent')); break;
      case 'select-poi': store.selectPoi(actionEl.getAttribute('data-poi')); break;
      case 'set-feed-filter': store.setFeedFilter(actionEl.getAttribute('data-filter')); break;
      case 'set-comment-type-pill':
        store.getState().commentType = actionEl.getAttribute('data-type');
        render();
        break;
      case 'apply-quick-note':
        store.getState().commentDraft = actionEl.getAttribute('data-tpl') || '';
        render();
        break;
      case 'send-lead-pres': store.sendLeadPresentation(actionEl.getAttribute('data-lead')); break;
      case 'schedule-lead-showing': store.scheduleLeadShowing(actionEl.getAttribute('data-lead')); break;
      case 'advance-deal': store.advanceDealStage(actionEl.getAttribute('data-deal')); break;
      case 'set-proposal-status':
        store.setProposalStatus(actionEl.getAttribute('data-prop'), actionEl.getAttribute('data-status'), actionEl.getAttribute('data-tone'));
        break;
      case 'toggle-task': store.toggleTask(actionEl.getAttribute('data-task')); break;
      case 'toggle-ad': store.toggleAd(actionEl.getAttribute('data-ad')); break;
      case 'set-pres-theme': store.setPresTheme(actionEl.getAttribute('data-theme')); break;
      case 'toggle-pres-photo': store.togglePresPhoto(actionEl.getAttribute('data-photo')); break;
      case 'toggle-access': store.toggleAccess(actionEl.getAttribute('data-field')); break;
      case 'copy-link': store.copyText(store.getData().shareUrl, 'Демо-ссылка на объект скопирована'); break;
      case 'copy-text': store.copyText(actionEl.getAttribute('data-text') || '', actionEl.getAttribute('data-msg') || 'Скопировано'); break;
      case 'copy-xml': store.copyText('https://arch1cat.github.io/test123' + (actionEl.getAttribute('data-path') || ''), 'Ссылка на демо XML-фид скопирована'); break;
      case 'demo-toast': store.showToast(actionEl.getAttribute('data-msg') || 'Демо-действие выполнено', 'info'); break;

      // Lead actions
      case 'set-lead-stage': store.setLeadStage(actionEl.getAttribute('data-stage')); break;
      case 'set-lead-tab': store.setLeadTab(actionEl.getAttribute('data-tab')); break;
      case 'set-lead-group': store.setLeadGroup(actionEl.getAttribute('data-group')); break;
      case 'lead-call-reached': store.recordLeadCall('REACHED'); break;
      case 'lead-call-missed': store.recordLeadCall('NO_ANSWER'); break;
      case 'toggle-lead-note-edit': store.toggleLeadNoteEdit(); break;
      case 'toggle-lead-automatch': store.toggleLeadAutoMatch(); break;
      case 'add-lead-candidate': store.addLeadCandidate(actionEl.getAttribute('data-prop')); break;
      case 'remove-lead-match': store.removeLeadMatch(actionEl.getAttribute('data-prop')); break;
      case 'pin-main-match': store.pinMainLeadMatch(actionEl.getAttribute('data-prop')); break;
      case 'schedule-match-showing': store.scheduleMatchShowing(actionEl.getAttribute('data-prop')); break;
      case 'complete-match-showing': store.completeMatchShowingAndOffer(actionEl.getAttribute('data-prop')); break;
      case 'set-lead-offer-status':
        store.setLeadOfferStatus(actionEl.getAttribute('data-offer'), actionEl.getAttribute('data-status'), actionEl.getAttribute('data-tone'));
        break;
      case 'toggle-lead-task': store.toggleLeadTask(actionEl.getAttribute('data-task')); break;
      case 'set-lead-feed-filter': store.setLeadFeedFilter(actionEl.getAttribute('data-filter')); break;
      case 'set-lead-comment-type':
        store.getState().leadCommentType = actionEl.getAttribute('data-type');
        render();
        break;
      case 'apply-lead-quick-note':
        store.getState().leadCommentDraft = actionEl.getAttribute('data-tpl') || '';
        render();
        break;
      case 'toggle-lead-pres-prop': store.toggleLeadPresProp(actionEl.getAttribute('data-prop')); break;
      case 'toggle-lead-pres-opt': store.toggleLeadPresOption(actionEl.getAttribute('data-field')); break;
      case 'set-match-reaction': store.setMatchReaction(actionEl.getAttribute('data-prop'), actionEl.getAttribute('data-reaction')); break;
      case 'toggle-lead-cancel-modal': store.toggleLeadCancelModal(); break;
      case 'confirm-lead-cancel': store.cancelLead(actionEl.getAttribute('data-reason')); break;
      case 'restore-lead': store.restoreLead(); break;
      case 'open-lead-from-property': store.openLeadFromProperty(); break;
      case 'open-property-from-lead': store.openPropertyFromLead(); break;
      case 'toggle-lead-co-client': store.toggleLeadCoClient(); break;
      case 'set-lead-dock-tab': store.setLeadDockTab(actionEl.getAttribute('data-dock')); break;
      case 'set-lead-matches-filter': store.setLeadMatchesFilter(actionEl.getAttribute('data-filter')); break;
      case 'select-lead-map-pin': store.setLeadMapPin(actionEl.getAttribute('data-pin')); break;
      default: break;
    }
  });

  // In-place updates during typing (zero focus loss!)
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.matches('[data-pres-input]')) {
      var field = t.getAttribute('data-pres-input');
      store.updatePresField(field, t.value);
      var previewEl = document.querySelector('[data-pres-preview="' + field + '"]');
      if (previewEl) previewEl.textContent = t.value;
      return;
    }
    if (t.matches('textarea[name="comment"]')) { store.getState().commentDraft = t.value; return; }
    if (t.matches('[data-task-input]')) { store.getState().taskDraft = t.value; return; }
    if (t.matches('[data-lead-task-input]')) { store.getState().leadTaskDraft = t.value; return; }
    if (t.matches('[data-lead-comment-input]')) { store.getState().leadCommentDraft = t.value; return; }
    if (t.matches('[data-reply-input]')) { store.getState().replyDrafts[t.getAttribute('data-reply-input')] = t.value; return; }
    if (t.matches('[data-cmd-input]')) {
      store.getState().cmdQuery = t.value;
      var q = t.value.toLowerCase();
      var listEl = document.querySelector('[data-cmd-list]');
      if (listEl) {
        var items = S.getCmdItems(store).filter(function (it) {
          return !q || it.label.toLowerCase().indexOf(q) !== -1 || it.hint.toLowerCase().indexOf(q) !== -1;
        });
        listEl.innerHTML = items.length
          ? items.map(function (it) {
              return '<button type="button" data-action="cmd-run" data-cmd="' + S.esc(it.id) + '" class="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-xs font-semibold hover:bg-slate-100 transition cursor-pointer"><span class="flex items-center gap-2.5 min-w-0"><i data-lucide="' + it.icon + '" class="w-3.5 h-3.5 text-slate-500 shrink-0"></i><span class="truncate">' + S.esc(it.label) + '</span></span><span class="text-[10.5px] font-mono-num text-slate-400 shrink-0">' + S.esc(it.hint) + '</span></button>';
            }).join('')
          : '<div class="py-6 text-center text-xs text-slate-400">Ничего не найдено</div>';
        if (window.lucide) window.lucide.createIcons();
      }
    }
  });

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('select[data-action="pres-select"]')) {
      store.updatePresField(t.getAttribute('data-field'), t.value);
      render();
      return;
    }
    if (t.matches('input[data-action="toggle-lead-access"]')) {
      store.toggleLeadAccess(t.getAttribute('data-row'), t.getAttribute('data-col'));
    }
  });

  document.addEventListener('submit', function (e) {
    var commentForm = e.target.closest('form[data-action="submit-comment"]');
    if (commentForm) {
      e.preventDefault();
      var ta = commentForm.querySelector('textarea[name="comment"]');
      store.addComment(ta ? ta.value : '', store.getState().commentType);
      return;
    }
    var taskForm = e.target.closest('form[data-action="add-task-form"]');
    if (taskForm) {
      e.preventDefault();
      var ti = taskForm.querySelector('input[name="taskTitle"]');
      store.addTask(ti ? ti.value : '');
      return;
    }
    var replyForm = e.target.closest('form[data-action="reply-inquiry-form"]');
    if (replyForm) {
      e.preventDefault();
      var evId = replyForm.getAttribute('data-event');
      var ri = replyForm.querySelector('input[name="reply"]');
      store.replyToInquiry(evId, ri ? ri.value : '');
      return;
    }
    var leadNoteForm = e.target.closest('form[data-action="save-lead-note-form"]');
    if (leadNoteForm) {
      e.preventDefault();
      var ln = leadNoteForm.querySelector('textarea[name="leadNote"]');
      store.saveLeadNote(ln ? ln.value : '');
      return;
    }
    var leadOfferForm = e.target.closest('form[data-action="add-lead-offer-form"]');
    if (leadOfferForm) {
      e.preventDefault();
      var op = leadOfferForm.querySelector('select[name="offerPropId"]');
      var oa = leadOfferForm.querySelector('input[name="offerAmount"]');
      var oc = leadOfferForm.querySelector('input[name="offerComment"]');
      store.addLeadOffer(op ? op.value : 'mp_904', oa ? oa.value : '', oc ? oc.value : '');
      return;
    }
    var leadTaskForm = e.target.closest('form[data-action="add-lead-task-form"]');
    if (leadTaskForm) {
      e.preventDefault();
      var lt = leadTaskForm.querySelector('input[name="leadTaskTitle"]');
      store.addLeadTask(lt ? lt.value : '');
      return;
    }
    var leadCommentForm = e.target.closest('form[data-action="submit-lead-comment"]');
    if (leadCommentForm) {
      e.preventDefault();
      var lc = leadCommentForm.querySelector('textarea[name="leadComment"]');
      store.addLeadComment(lc ? lc.value : '', store.getState().leadCommentType);
    }
  });

  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    var inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    var st = store.getState();

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      store.toggleCmdPalette();
      return;
    }
    if (e.key === 'Escape') {
      if (st.lightboxOpen) { store.closeLightbox(); return; }
      if (st.cmdPaletteOpen) { store.toggleCmdPalette(false); return; }
      if (st.allProtosOpen) { store.toggleAllProtos(false); return; }
      if (st.infoModalOpen) { store.toggleInfoModal(false); return; }
      if (st.leadCancelModalOpen) { store.toggleLeadCancelModal(false); return; }
      if (st.mobileDrawerOpen) { store.toggleMobileDrawer(false); return; }
      if (st.dockMoreOpen) { store.toggleDockMore(false); return; }
      if (st.leadAutoMatchOpen) { store.toggleLeadAutoMatch(false); return; }
      store.closeMenus();
      return;
    }
    if (st.lightboxOpen) {
      if (e.key === 'ArrowLeft') { store.setPhoto(st.activePhotoIdx - 1); return; }
      if (e.key === 'ArrowRight') { store.setPhoto(st.activePhotoIdx + 1); return; }
    }
    if (inField || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.toLowerCase() === 'e') {
      store.setEntity(st.entity === 'lead' ? 'property' : 'lead');
      return;
    }
    var keyMap = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    var kIdx = keyMap.indexOf(e.key);
    if (kIdx !== -1) store.setProto(PROTO_ORDER[kIdx]);
  });

  window.addEventListener('hashchange', function () {
    var parsed = parseHash();
    var st = store.getState();
    var changed = false;
    if (parsed.entity !== st.entity) { st.entity = parsed.entity; changed = true; }
    if (parsed.proto && parsed.proto !== st.proto) { st.proto = parsed.proto; changed = true; }
    if (changed) render();
  });

  render();
})();
