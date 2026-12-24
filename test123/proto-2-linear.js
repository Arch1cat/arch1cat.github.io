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
    var opts = { dark: false, accent: 'cobalt', radius: 'rounded-lg' };

    var relCount = st.leads.length + st.deals.length + st.tasks.filter(function (t) { return !t.done; }).length;
    var centerTabs = [
      { id: 'detail', label: 'Обзор и локация', icon: 'layout-dashboard' },
      { id: 'relations', label: 'Связи', icon: 'link-2', count: relCount },
      { id: 'presentation', label: 'Презентация', icon: 'presentation' },
      { id: 'ads', label: 'Реклама', icon: 'megaphone' },
      { id: 'access', label: 'Доступ', icon: 'shield' }
    ];

    var activeCenterTab = st.activeTab === 'feed' ? 'detail' : st.activeTab;
    var secondary = activeCenterTab === 'detail' ? null : S.renderSecondaryTab(store, opts);

    // Compact horizontal segmented funnel stepper for the 48px header
    var stepperHtml =
      '<div class="hidden lg:flex items-center gap-0.5 shrink-0" aria-label="Прогресс воронки">' +
      data.stages.map(function (s, i) {
        var isCur = s.id === st.stageId;
        var isPast = i < stageIdx;
        return (
          '<button type="button" data-action="set-stage" data-stage="' + S.esc(s.id) + '" title="' + S.esc(s.label) + '" ' +
          'class="h-2 w-4 rounded-[2px] transition cursor-pointer hover:h-3" ' +
          'style="background:' + (isCur ? s.color : (isPast ? s.color : '#e2e8f0')) + ';opacity:' + (isCur ? '1' : (isPast ? '0.45' : '0.8')) + '">' +
          '</button>'
        );
      }).join('') +
      '</div>';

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
      '<aside class="bg-white border-b xl:border-b-0 xl:border-r border-[#e5e7eb] xl:sticky xl:top-[100px] xl:max-h-[calc(100vh-100px)] xl:overflow-y-auto slim-scroll">' +
      '  <div class="p-4 space-y-4">' +
      '    <div class="relative aspect-[4/3] rounded-lg overflow-hidden bg-slate-100 border border-[#e5e7eb] group">' +
      '      <img src="' + S.esc(activePhoto.url) + '" alt="' + S.esc(activePhoto.caption) + '" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '      <span class="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-slate-950/70 text-white text-[10.5px] font-mono-num font-bold">' + (st.activePhotoIdx + 1) + '/' + photos.length + '</span>' +
      '      <div class="absolute inset-y-0 left-1.5 flex items-center">' +
      '        <button type="button" data-action="photo-prev" aria-label="Назад" class="w-7 h-7 rounded-md bg-white/90 hover:bg-white text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-4 h-4"></i></button>' +
      '      </div>' +
      '      <div class="absolute inset-y-0 right-1.5 flex items-center">' +
      '        <button type="button" data-action="photo-next" aria-label="Вперёд" class="w-7 h-7 rounded-md bg-white/90 hover:bg-white text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-4 h-4"></i></button>' +
      '      </div>' +
      '      <div class="absolute bottom-2 inset-x-0 flex items-center justify-center gap-1">' +
      photos.map(function (_, i) {
        return '<button type="button" data-action="set-photo" data-idx="' + i + '" aria-label="Фото ' + (i + 1) + '" class="h-1.5 rounded-full transition-all cursor-pointer ' + (i === st.activePhotoIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/55') + '"></button>';
      }).join('') +
      '      </div>' +
      '    </div>' +

      '    <div class="pb-3.5 border-b border-[#e5e7eb] space-y-1.5">' +
      '      <div class="flex items-baseline justify-between gap-2">' +
      '        <span class="text-xl font-extrabold font-mono-num tracking-tight text-[#111827]">' + S.esc(deal.priceMain) + '</span>' +
      '        <span class="text-[10.5px] font-mono-num font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">▼ ' + S.esc(deal.priceChange.label) + '</span>' +
      '      </div>' +
      '      <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono-num text-slate-500">' +
      '        <span>' + S.esc(deal.pricePerM2) + '</span>' +
      deal.conversions.map(function (cv) { return '<span>' + S.esc(cv.code) + ' ' + S.esc(cv.value) + '</span>'; }).join('') +
      '      </div>' +
      '    </div>' +

      '    <div class="pb-3.5 border-b border-[#e5e7eb]">' +
      '      <div class="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-2">Параметры</div>' +
      '      <dl class="divide-y divide-[#f1f5f9]">' +
      kvRows.map(function (row) {
        return '<div class="flex items-center justify-between gap-2 py-1.5 text-xs"><dt class="text-slate-500">' + S.esc(row[0]) + '</dt><dd class="font-semibold text-[#111827] text-right truncate">' + S.esc(row[1]) + '</dd></div>';
      }).join('') +
      '      </dl>' +
      '    </div>' +

      '    <div class="pb-3.5 border-b border-[#e5e7eb]">' + S.renderOwnerBlock(store, opts) + '</div>' +
      '    <div class="pb-3.5 border-b border-[#e5e7eb]">' + S.renderAgentBlock(store, opts) + '</div>' +
      '    <div class="pb-3.5 border-b border-[#e5e7eb]">' + S.renderViewsWidget(store, opts) + '</div>' +

      '    <div class="flex gap-1.5">' +
      '      <button type="button" data-action="copy-link" class="tap-btn flex-1 h-8 rounded-md border border-[#d1d5db] bg-[#f9fafb] hover:bg-slate-100 text-slate-800 text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="link-2" class="w-3.5 h-3.5"></i><span>Ссылка</span></button>' +
      '      <button type="button" data-action="toggle-favorite" class="tap-btn h-8 px-2.5 rounded-md border text-[11.5px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer ' + (st.isFavorite ? 'bg-amber-50 border-amber-200 text-amber-600' : 'border-[#d1d5db] bg-white text-slate-600') + '"><i data-lucide="star" class="w-3.5 h-3.5 ' + (st.isFavorite ? 'fill-amber-400' : '') + '"></i></button>' +
      '    </div>' +
      '  </div>' +
      '</aside>';

    var centerDetail =
      '<div class="space-y-6">' +
      '  <section class="space-y-2.5">' +
      '    <div class="flex items-center justify-between">' +
      '      <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Галерея (' + photos.length + ')</h3>' +
      '      <button type="button" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="text-[11.5px] font-bold text-[#1d4ed8] hover:underline cursor-pointer">На весь экран</button>' +
      '    </div>' +
      '    <div class="grid grid-cols-3 sm:grid-cols-6 gap-2">' +
      photos.map(function (p, i) {
        return (
          '<button type="button" data-action="open-lightbox" data-idx="' + i + '" class="aspect-[4/3] rounded-md overflow-hidden border-2 transition cursor-zoom-in ' +
          (i === st.activePhotoIdx ? 'border-[#1d4ed8]' : 'border-transparent hover:border-slate-300') + '">' +
          '<img src="' + S.esc(p.url) + '" alt="' + S.esc(p.caption) + '" class="w-full h-full object-cover" /></button>'
        );
      }).join('') +
      '    </div>' +
      '  </section>' +

      '  <section class="space-y-2.5 pt-5 border-t border-[#e5e7eb]">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2">' +
      '      <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Адрес и карта</h3>' +
      '      <span class="text-xs font-semibold text-slate-700">' + S.esc(loc.shortAddress) + '</span>' +
      '    </div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-56' })) +
      S.renderPoiList(store, opts) +
      '  </section>' +

      '  <section class="space-y-2 pt-5 border-t border-[#e5e7eb]">' +
      '    <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Описание</h3>' +
      '    <p class="text-[13px] leading-relaxed text-slate-700 max-w-[70ch]">' + S.esc(deal.description) + '</p>' +
      '  </section>' +

      '  <section class="space-y-3 pt-5 border-t border-[#e5e7eb]">' +
      '    <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Технические характеристики</h3>' +
      S.renderSpecsGroups(store, Object.assign({}, opts, { flat: true })) +
      '  </section>' +

      '  <section class="space-y-3 pt-5 border-t border-[#e5e7eb]">' +
      '    <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Удобства и автономность</h3>' +
      S.renderAmenitiesBlock(store, opts) +
      '  </section>' +

      '  <section class="space-y-3 pt-5 border-t border-[#e5e7eb]">' +
      '    <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Документы</h3>' +
      S.renderDocumentsBlock(store, opts) +
      '  </section>' +

      S.renderAuditFooter(store, opts) +
      '</div>';

    var rightDock = st.rightDockOpen
      ? '<aside class="bg-white border-t xl:border-t-0 xl:border-l border-[#e5e7eb] xl:sticky xl:top-[100px] xl:max-h-[calc(100vh-100px)] xl:overflow-y-auto slim-scroll">' +
        '  <div class="p-4 border-b border-[#e5e7eb] bg-[#fafafa]">' +
        S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) +
        '  </div>' +
        '  <div class="p-4 space-y-3">' +
        '    <div class="flex items-center justify-between">' +
        '      <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5"><i data-lucide="activity" class="w-3.5 h-3.5"></i>Живая лента (' + st.feed.length + ')</h3>' +
        '      <button type="button" data-action="toggle-right-dock" class="hidden xl:inline-flex text-[11px] font-semibold text-slate-400 hover:text-slate-700 cursor-pointer">Скрыть</button>' +
        '    </div>' +
        S.renderFeedTab(store, Object.assign({}, opts, { compact: true })) +
        '  </div>' +
        '</aside>'
      : '';

    var gridCols = st.rightDockOpen
      ? 'xl:grid-cols-[290px_minmax(0,1fr)_350px]'
      : 'xl:grid-cols-[290px_minmax(0,1fr)]';

    return (
      '<div class="font-jakarta bg-[#fafafa] text-[#111827] min-h-[calc(100vh-48px)] flex flex-col">' +
      '  <header class="bg-white border-b border-[#e5e7eb] sticky top-12 z-30">' +
      '    <div class="w-full px-3 sm:px-5 min-h-[52px] py-1.5 flex flex-wrap items-center justify-between gap-2.5">' +
      '      <div class="flex items-center gap-2.5 min-w-0 flex-1">' +
      '        <button type="button" data-action="demo-toast" data-msg="Возврат в реестр объектов (демо)" class="w-7 h-7 rounded-md border border-[#e5e7eb] hover:bg-slate-50 flex items-center justify-center shrink-0 text-slate-600 cursor-pointer"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i></button>' +
      '        <span class="text-xs font-semibold text-slate-400 hidden sm:inline whitespace-nowrap">Объекты /</span>' +
      '        <span class="font-mono-num text-xs font-bold text-[#1d4ed8] shrink-0">' + S.esc(data.objectNumber) + '</span>' +
      '        <h1 class="text-xs sm:text-[13.5px] font-bold text-[#111827] truncate">' + S.esc(deal.title) + '</h1>' +
      '      </div>' +
      '      <div class="flex items-center gap-2 shrink-0 flex-wrap">' +
      stepperHtml +
      S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) +
      '        <button type="button" data-action="toggle-right-dock" class="hidden xl:inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border text-[11.5px] font-bold cursor-pointer ' + (st.rightDockOpen ? 'bg-blue-50 border-blue-200 text-[#1d4ed8]' : 'bg-white border-[#e5e7eb] text-slate-600') + '"><i data-lucide="panel-right" class="w-3.5 h-3.5"></i><span>Лента</span></button>' +
      '        <button type="button" data-action="demo-toast" data-msg="Редактирование объекта #904 (демо)" class="tap-btn h-8 px-3 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-xs font-bold cursor-pointer whitespace-nowrap">Изм.</button>' +
      S.renderActionsMenu(store, { dark: false }) +
      '      </div>' +
      '    </div>' +
      '  </header>' +

      '  <div class="flex-1 grid grid-cols-1 ' + gridCols + '">' +
      leftInspector +
      '    <main class="min-w-0 bg-white">' +
      '      <nav class="flex items-center gap-1 px-4 sm:px-6 border-b border-[#e5e7eb] bg-[#fafafa] overflow-x-auto no-scrollbar">' +
      centerTabs.map(function (tb) {
        var on = activeCenterTab === tb.id;
        return (
          '<button type="button" data-action="set-tab" data-tab="' + tb.id + '" ' +
          'class="h-11 px-3 inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 border-b-2 transition cursor-pointer ' +
          (on ? 'border-[#1d4ed8] text-[#1d4ed8]' : 'border-transparent text-slate-500 hover:text-slate-900') + '">' +
          '<i data-lucide="' + tb.icon + '" class="w-3.5 h-3.5"></i><span>' + tb.label + '</span>' +
          (tb.count != null ? '<span class="font-mono-num text-[10.5px] px-1.5 py-0.5 rounded bg-slate-200/70 text-slate-700">' + tb.count + '</span>' : '') +
          '</button>'
        );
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
