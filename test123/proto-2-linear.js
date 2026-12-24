(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  window.CRM_PROTOS.p2 = function renderProto2(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var stageIdx = store.getStageIndex();
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var opts = { dark: false, accent: 'cobalt', radius: 'rounded-lg' };

    var relCount = st.leads.length + st.deals.length + openTasks;
    var centerTabs = [
      { id: 'detail', label: 'Обзор и карта', icon: 'layout-dashboard' },
      { id: 'relations', label: 'Связи', icon: 'link-2', count: relCount },
      { id: 'presentation', label: 'Презентация', icon: 'presentation' },
      { id: 'ads', label: 'Реклама', icon: 'megaphone' },
      { id: 'access', label: 'Доступ', icon: 'shield' }
    ];

    var activeCenterTab = st.activeTab === 'feed' ? 'detail' : st.activeTab;
    var secondary = activeCenterTab === 'detail' ? null : S.renderSecondaryTab(store, opts);

    var stepperHtml =
      '<div class="hidden xl:flex items-center gap-0.5 shrink-0" aria-label="Воронка">' +
      data.stages.map(function (s, i) {
        var isCur = s.id === st.stageId;
        var isPast = i < stageIdx;
        return '<button type="button" data-action="set-stage" data-stage="' + S.esc(s.id) + '" title="' + S.esc(s.label) + '" class="h-2 w-3.5 rounded-[2px] transition cursor-pointer hover:h-3" style="background:' + (isCur || isPast ? s.color : '#e2e8f0') + ';opacity:' + (isCur ? '1' : isPast ? '0.45' : '0.85') + '"></button>';
      }).join('') + '</div>';

    var kvRows = [
      ['Тип сделки', deal.label],
      ['Комнат', '2'],
      ['Площадь', '64 / 36 / 14 м²'],
      ['Этаж', '9 / 18'],
      ['Потолки', '2.85 м'],
      ['Год / класс', '2021 · Бизнес'],
      ['Метро', loc.metro + ' (6 мин)'],
      ['Автономность', 'Генератор · Укрытие']
    ];

    var leftInspector =
      '<aside class="bg-white border-b xl:border-b-0 xl:border-r border-[#e5e7eb] xl:h-[calc(100vh-100px)] xl:overflow-y-auto slim-scroll">' +
      '  <div class="p-4 space-y-4">' +
      '    <div class="relative aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 border border-[#e5e7eb]">' +
      '      <img src="' + S.esc(activePhoto.url) + '" alt="' + S.esc(activePhoto.caption) + '" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '      <span class="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-slate-950/75 text-white text-[10.5px] font-mono-num font-bold">' + (st.activePhotoIdx + 1) + '/' + photos.length + '</span>' +
      '      <div class="absolute inset-y-0 left-1.5 flex items-center"><button type="button" data-action="photo-prev" aria-label="Назад" class="w-7 h-7 rounded-md bg-white/90 hover:bg-white text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-4 h-4"></i></button></div>' +
      '      <div class="absolute inset-y-0 right-1.5 flex items-center"><button type="button" data-action="photo-next" aria-label="Вперёд" class="w-7 h-7 rounded-md bg-white/90 hover:bg-white text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-4 h-4"></i></button></div>' +
      '    </div>' +
      '    <div class="pb-3.5 border-b border-[#e5e7eb] space-y-2">' +
      '      <div class="flex items-baseline justify-between gap-2"><span class="text-xl font-extrabold font-mono-num text-[#111827]">' + S.esc(deal.priceMain) + '</span><span class="text-[10.5px] font-mono-num font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">▼ ' + S.esc(deal.priceChange.pct) + '</span></div>' +
      '      <div class="flex flex-wrap gap-x-3 text-[11px] font-mono-num text-slate-500"><span>' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (cv) { return '<span>' + S.esc(cv.value) + '</span>'; }).join('') + '</div>' +
      S.renderMarketBar(store, opts) +
      '    </div>' +
      '    <div class="pb-3.5 border-b border-[#e5e7eb]">' +
      '      <div class="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Инспектор полей</div>' +
      '      <dl class="divide-y divide-[#f1f5f9]">' + kvRows.map(function (r) { return '<div class="flex items-center justify-between gap-2 py-1.5 text-xs"><dt class="text-slate-500">' + S.esc(r[0]) + '</dt><dd class="font-semibold text-[#111827] text-right truncate">' + S.esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '    </div>' +
      '    <div class="pb-3.5 border-b border-[#e5e7eb]">' + S.renderOwnerBlock(store, opts) + '</div>' +
      '    <div class="pb-3.5 border-b border-[#e5e7eb]">' + S.renderAgentBlock(store, opts) + '</div>' +
      S.renderViewsWidget(store, opts) +
      '  </div>' +
      '</aside>';

    var centerDetail =
      '<div class="space-y-6">' +
      '  <section class="space-y-2.5">' +
      '    <div class="flex items-center justify-between"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Галерея (' + photos.length + ')</h3><button type="button" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="text-[11.5px] font-bold text-[#1d4ed8] hover:underline cursor-pointer">Весь экран</button></div>' +
      '    <div class="grid grid-cols-3 sm:grid-cols-6 gap-2">' + photos.map(function (p, i) { return '<button type="button" data-action="open-lightbox" data-idx="' + i + '" class="aspect-[4/3] rounded-md overflow-hidden border-2 transition cursor-zoom-in ' + (i === st.activePhotoIdx ? 'border-[#1d4ed8]' : 'border-transparent hover:border-slate-300') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '  </section>' +
      '  <section class="space-y-2.5 pt-5 border-t border-[#e5e7eb]">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Адрес и карта</h3><span class="text-xs font-semibold text-slate-700">' + S.esc(loc.shortAddress) + '</span></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-56' })) + S.renderPoiList(store, opts) +
      '  </section>' +
      '  <section class="space-y-2 pt-5 border-t border-[#e5e7eb]"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Описание</h3><p class="text-[13px] leading-relaxed text-slate-700 max-w-[70ch]">' + S.esc(deal.description) + '</p></section>' +
      '  <section class="space-y-3 pt-5 border-t border-[#e5e7eb]"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Характеристики</h3>' + S.renderSpecsGroups(store, Object.assign({}, opts, { flat: true })) + '</section>' +
      '  <section class="space-y-3 pt-5 border-t border-[#e5e7eb]"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Удобства</h3>' + S.renderAmenitiesBlock(store, opts) + '</section>' +
      '  <section class="space-y-3 pt-5 border-t border-[#e5e7eb]"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Документы</h3>' + S.renderDocumentsBlock(store, opts) + '</section>' +
      S.renderAuditFooter(store, opts) +
      '</div>';

    var dockTab = st.p2DockTab || 'feed';
    var dockBody = '';
    if (dockTab === 'tasks') {
      dockBody =
        '<div class="space-y-3">' +
        '  <form data-action="add-task-form" class="flex gap-1.5"><input type="text" name="taskTitle" data-task-input="true" value="' + S.esc(st.taskDraft) + '" placeholder="Добавить задачу…" class="flex-1 h-8 rounded-lg px-2.5 text-xs bg-white border border-slate-300" /><button type="submit" class="h-8 px-3 rounded-lg bg-[#1d4ed8] text-white text-xs font-bold cursor-pointer">+</button></form>' +
        st.tasks.map(function (tk) {
          return '<button type="button" data-action="toggle-task" data-task="' + S.esc(tk.id) + '" class="w-full p-2.5 rounded-lg border border-[#e5e7eb] bg-[#fafafa] flex items-start gap-2 text-left cursor-pointer"><span class="w-4 h-4 mt-0.5 rounded border shrink-0 flex items-center justify-center ' + (tk.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white') + '">' + (tk.done ? '<i data-lucide="check" class="w-3 h-3"></i>' : '') + '</span><span class="min-w-0 flex-1"><span class="text-xs font-bold block ' + (tk.done ? 'line-through opacity-50' : '') + '">' + S.esc(tk.title) + '</span><span class="text-[11px] text-slate-500">' + S.esc(tk.due) + '</span></span></button>';
        }).join('') +
        '</div>';
    } else if (dockTab === 'leads') {
      dockBody =
        '<div class="space-y-2.5">' +
        st.leads.map(function (l) {
          return '<div class="p-3 rounded-lg border border-[#e5e7eb] bg-[#fafafa] space-y-2">' +
            '<div class="flex items-center gap-2.5">' + S.renderMatchRing(l.match, opts) +
            '<div class="min-w-0 flex-1"><div class="text-xs font-extrabold truncate">' + S.esc(l.name) + '</div><div class="text-[11px] text-slate-500 truncate">' + S.esc(st.dealMode === 'sale' ? l.budgetSale : l.budget) + '</div></div></div>' +
            '<div class="flex gap-1.5"><button type="button" data-action="send-lead-pres" data-lead="' + S.esc(l.id) + '" class="flex-1 h-7 rounded bg-white border border-slate-200 text-[11px] font-bold hover:bg-slate-100 cursor-pointer">' + (l.sentPres ? 'PDF ✓' : 'Отпр. PDF') + '</button>' +
            '<button type="button" data-action="schedule-lead-showing" data-lead="' + S.esc(l.id) + '" class="flex-1 h-7 rounded bg-[#1d4ed8] text-white text-[11px] font-bold cursor-pointer">' + (l.showingScheduled ? 'Показ ✓' : 'Показ') + '</button></div></div>';
        }).join('') +
        '<button type="button" data-action="set-tab" data-tab="relations" class="w-full py-1.5 text-[11.5px] font-bold text-[#1d4ed8] hover:underline cursor-pointer">Все связи →</button>' +
        '</div>';
    } else {
      dockBody = S.renderFeedTab(store, Object.assign({}, opts, { compact: true }));
    }

    var rightDock = st.rightDockOpen
      ? '<aside class="bg-white border-t xl:border-t-0 xl:border-l border-[#e5e7eb] xl:h-[calc(100vh-100px)] xl:overflow-y-auto slim-scroll">' +
        '  <div class="p-3.5 border-b border-[#e5e7eb] bg-[#fafafa]">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
        '  <div class="px-3.5 pt-2.5 border-b border-[#e5e7eb] flex items-center gap-1">' +
        [{ id: 'feed', l: 'Лента', c: st.feed.length }, { id: 'tasks', l: 'Задачи', c: openTasks }, { id: 'leads', l: 'Лиды', c: st.leads.length }].map(function (dt) {
          var on = dockTab === dt.id;
          return '<button type="button" data-action="set-p2-dock-tab" data-dock="' + dt.id + '" class="px-2.5 py-2 text-[11.5px] font-bold border-b-2 transition cursor-pointer whitespace-nowrap ' + (on ? 'border-[#1d4ed8] text-[#1d4ed8]' : 'border-transparent text-slate-500 hover:text-slate-900') + '">' + dt.l + ' <span class="font-mono-num text-[10px] opacity-70">' + dt.c + '</span></button>';
        }).join('') +
        '  </div>' +
        '  <div class="p-3.5">' + dockBody + '</div>' +
        '</aside>'
      : '';

    return (
      '<div class="font-jakarta bg-[#fafafa] text-[#111827] min-h-[calc(100vh-48px)] flex flex-col">' +
      '  <header class="bg-white border-b border-[#e5e7eb] sm:sticky sm:top-12 z-30">' +
      '    <div class="w-full px-3 sm:px-5 min-h-[52px] py-1.5 flex flex-wrap items-center justify-between gap-2.5">' +
      '      <div class="flex items-center gap-2 min-w-0 flex-1">' +
      '        <button type="button" data-action="demo-toast" data-msg="Реестр объектов (демо)" class="w-7 h-7 rounded-md border border-[#e5e7eb] hover:bg-slate-50 flex items-center justify-center shrink-0 text-slate-600 cursor-pointer"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i></button>' +
      '        <button type="button" data-action="copy-text" data-text="' + S.esc(data.objectNumber) + '" data-msg="ID скопирован" class="font-mono-num text-xs font-bold text-[#1d4ed8] shrink-0 cursor-pointer">' + S.esc(data.objectNumber) + '</button>' +
      '        <h1 class="text-xs sm:text-[13.5px] font-bold text-[#111827] truncate">' + S.esc(deal.title) + '</h1>' +
      '      </div>' +
      '      <div class="flex items-center gap-2 shrink-0 flex-wrap">' +
      stepperHtml +
      '        <button type="button" data-action="toggle-cmd-palette" class="hidden md:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-[#e5e7eb] bg-[#fafafa] hover:bg-slate-100 text-[11px] font-semibold text-slate-600 cursor-pointer"><i data-lucide="search" class="w-3.5 h-3.5"></i><span>Команды</span><kbd class="font-mono-num text-[10px] px-1 rounded bg-white border border-slate-200">⌘K</kbd></button>' +
      S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) +
      '        <button type="button" data-action="toggle-right-dock" class="hidden xl:inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border text-[11.5px] font-bold cursor-pointer ' + (st.rightDockOpen ? 'bg-blue-50 border-blue-200 text-[#1d4ed8]' : 'bg-white border-[#e5e7eb] text-slate-600') + '"><i data-lucide="panel-right" class="w-3.5 h-3.5"></i><span>Док</span></button>' +
      S.renderActionsMenu(store, { dark: false }) +
      '      </div>' +
      '    </div>' +
      '  </header>' +

      '  <div class="flex-1 grid grid-cols-1 ' + (st.rightDockOpen ? 'xl:grid-cols-[292px_minmax(0,1fr)_358px]' : 'xl:grid-cols-[292px_minmax(0,1fr)]') + '">' +
      leftInspector +
      '    <main class="min-w-0 bg-white xl:h-[calc(100vh-100px)] xl:overflow-y-auto slim-scroll">' +
      '      <nav class="flex items-center gap-1 px-4 sm:px-6 border-b border-[#e5e7eb] bg-[#fafafa] overflow-x-auto no-scrollbar sticky top-0 z-10">' +
      centerTabs.map(function (tb) {
        var on = activeCenterTab === tb.id;
        return '<button type="button" data-action="set-tab" data-tab="' + tb.id + '" class="h-11 px-3 inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 border-b-2 transition cursor-pointer ' + (on ? 'border-[#1d4ed8] text-[#1d4ed8]' : 'border-transparent text-slate-500 hover:text-slate-900') + '"><i data-lucide="' + tb.icon + '" class="w-3.5 h-3.5"></i><span>' + tb.label + '</span>' + (tb.count != null ? '<span class="font-mono-num text-[10.5px] px-1.5 py-0.5 rounded bg-slate-200/70 text-slate-700">' + tb.count + '</span>' : '') + '</button>';
      }).join('') +
      '      </nav>' +
      '      <div class="p-5 sm:p-6">' + (secondary !== null ? secondary : centerDetail) + '</div>' +
      '    </main>' +
      rightDock +
      '  </div>' +
      '</div>'
    );
  };
})();
