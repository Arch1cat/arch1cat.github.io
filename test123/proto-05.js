(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 05 · Dual-Rail Light (58px Macro Icon Rail + 212px Sub-Menu Panel + Stage Bar)
  window.CRM_PROTOS.p5 = function renderProto05(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var stageIdx = store.getStageIndex();
    var counts = S.getNavCounts(store);
    var opts = { dark: false, accent: 'blue', radius: 'rounded-xl' };
    var secondary = S.renderSecondaryTab(store, opts);
    var curGroup = st.p5Group || 'overview';

    var macroButtons = data.navGroups.map(function (g) {
      var on = curGroup === g.id;
      return '<button type="button" data-action="set-p5-group" data-group="' + g.id + '" title="' + S.esc(g.title || 'Сводка') + '" class="w-10 h-10 rounded-xl flex items-center justify-center transition cursor-pointer ' +
        (on ? 'bg-[#2563eb] text-white shadow-sm' : 'text-slate-500 hover:bg-white hover:text-slate-900') + '"><i data-lucide="' + g.icon + '" class="w-4 h-4"></i></button>';
    }).join('');

    var subMenuHtml = data.navGroups.map(function (g) {
      var isActiveGroup = curGroup === g.id;
      return (
        '<div class="' + (g.title ? 'pt-2.5' : '') + ' space-y-0.5">' +
        (g.title ? '<div class="px-2 pb-1 text-[10px] font-extrabold uppercase tracking-[0.14em] ' + (isActiveGroup ? 'text-[#2563eb]' : 'text-slate-400') + '">' + S.esc(g.title) + '</div>' : '') +
        g.items.map(function (it) {
          var on = st.activeTab === it.id;
          var cnt = it.countKey ? counts[it.countKey] : null;
          return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="w-full h-8 px-2.5 rounded-lg inline-flex items-center justify-between gap-2 text-[12px] font-semibold whitespace-nowrap transition cursor-pointer ' +
            (on ? 'bg-blue-50 text-[#1d4ed8] border border-blue-200 font-bold' : (isActiveGroup ? 'text-slate-800 hover:bg-slate-100 border border-transparent' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 border border-transparent')) + '">' +
            '<span class="inline-flex items-center gap-2 min-w-0"><i data-lucide="' + it.icon + '" class="w-3.5 h-3.5 shrink-0"></i><span class="truncate">' + S.esc(it.label) + '</span></span>' +
            (cnt != null ? '<span class="font-mono-num text-[10px] px-1.5 py-0.5 rounded ' + (on ? 'bg-white text-[#1d4ed8]' : 'bg-slate-100 text-slate-500') + '">' + cnt + '</span>' : '') +
            '</button>';
        }).join('') +
        '</div>'
      );
    }).join('');

    var summaryHtml =
      '<div class="space-y-4">' +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-8 xl:self-start surface-card overflow-hidden grid grid-cols-1 md:grid-cols-12">' +
      '      <div class="md:col-span-7 relative h-[200px] sm:h-[220px] md:h-full md:min-h-[220px] md:max-h-[245px] bg-slate-200">' +
      '        <img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '        <div class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-white/95 text-slate-900 text-[11px] font-bold shadow-sm">' + S.esc(deal.badge) + '</div>' +
      '        <div class="absolute top-2.5 right-2.5 flex gap-1"><button type="button" data-action="photo-prev" class="w-7 h-7 rounded-lg bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-3.5 h-3.5"></i></button><button type="button" data-action="photo-next" class="w-7 h-7 rounded-lg bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></button></div>' +
      '      </div>' +
      '      <div class="md:col-span-5 p-3 bg-slate-50/70 border-t md:border-t-0 md:border-l border-slate-200/80 flex flex-col justify-between gap-2.5">' +
      '        <div class="grid grid-cols-3 gap-1.5">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="h-12 w-full rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#2563eb]' : 'border-transparent opacity-65 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '        <div class="grid grid-cols-2 gap-1.5 text-xs font-mono-num">' +
      '          <div class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"><strong>2</strong> <span class="text-slate-500">комн</span></div>' +
      '          <div class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"><strong>64</strong> <span class="text-slate-500">м²</span></div>' +
      '          <div class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"><strong>9/18</strong> <span class="text-slate-500">эт</span></div>' +
      '          <div class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"><strong>2.85</strong> <span class="text-slate-500">м</span></div>' +
      '        </div>' +
      '        <div class="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold text-center">' + data.marketBenchmark.deltaPct + '% vs рынок</div>' +
      '      </div>' +
      '    </div>' +

      '    <div class="xl:col-span-4 surface-card p-4 flex flex-col justify-between gap-3">' +
      '      <div class="space-y-2.5">' +
      '        <div class="flex items-center justify-between"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Стоимость</span>' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + '</div>' +
      '        <div class="text-2xl font-extrabold font-mono-num text-slate-900">' + S.esc(deal.priceMain) + ' <span class="text-xs font-normal text-slate-500">' + S.esc(deal.priceSuffix) + '</span></div>' +
      '        <div class="flex flex-wrap gap-1.5 text-[11px] font-mono-num"><span class="px-2 py-0.5 rounded bg-blue-50 text-[#1d4ed8] font-bold">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (c) { return '<span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">' + S.esc(c.value) + '</span>'; }).join('') + '</div>' +
      '      </div>' +
      '      <div class="pt-2.5 border-t border-slate-100">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 md:grid-cols-3 gap-4">' +
      '    <div class="surface-card p-4">' + S.renderOwnerBlock(store, opts) + '</div>' +
      '    <div class="surface-card p-4">' + S.renderAgentBlock(store, opts) + '</div>' +
      '    <div class="surface-card p-4 flex flex-col justify-between gap-3">' +
      '      <div class="space-y-1"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Быстрые разделы</span><p class="text-xs text-slate-600">Все детали вынесены из Сводки в чистые модули:</p></div>' +
      '      <div class="grid grid-cols-2 gap-1.5">' +
      '        <button type="button" data-action="set-tab" data-tab="info" class="h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold cursor-pointer">Об объекте</button>' +
      '        <button type="button" data-action="set-tab" data-tab="media" class="h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold cursor-pointer">Медиа (' + counts.media + ')</button>' +
      '        <button type="button" data-action="set-tab" data-tab="location" class="h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold cursor-pointer">Локация</button>' +
      '        <button type="button" data-action="set-tab" data-tab="relations" class="h-8 rounded-lg bg-[#2563eb] text-white text-[11px] font-bold cursor-pointer">Связи (' + counts.relations + ')</button>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="surface-card p-4 space-y-2.5">' +
      '    <div class="flex items-center justify-between"><span class="text-xs font-extrabold text-slate-800">Локация · ' + S.esc(loc.compactAddress) + '</span><button type="button" data-action="set-tab" data-tab="location" class="text-[11px] font-bold text-[#2563eb] hover:underline cursor-pointer">Карта и аналоги ЖК →</button></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-44' })) +
      '  </section>' +
      '</div>';

    return (
      '<div class="font-onest theme-blue bg-[#f1f5f9] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <div class="hidden lg:flex w-[58px] shrink-0 bg-slate-100 border-r border-slate-200 sticky top-12 h-[calc(100vh-48px)] flex-col items-center justify-between py-3">' +
      '    <div class="flex flex-col items-center gap-1.5">' +
      '      <div class="w-9 h-9 rounded-xl bg-[#2563eb] text-white font-black text-xs flex items-center justify-center mb-1.5">Y</div>' +
      macroButtons +
      '    </div>' +
      '    <div class="flex flex-col items-center gap-1.5">' +
      '      <button type="button" data-action="toggle-favorite" title="Избранное" class="w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer ' + (st.isFavorite ? 'bg-amber-100 text-amber-600' : 'text-slate-500 hover:bg-white') + '"><i data-lucide="star" class="w-4 h-4 ' + (st.isFavorite ? 'fill-amber-500' : '') + '"></i></button>' +
      '      <button type="button" data-action="toggle-cmd-palette" title="Команды ⌘K" class="w-9 h-9 rounded-xl text-slate-500 hover:bg-white flex items-center justify-center cursor-pointer"><i data-lucide="command" class="w-4 h-4"></i></button>' +
      '      <button type="button" data-action="toggle-all-protos" title="Все 10" class="w-9 h-9 rounded-xl text-slate-500 hover:bg-white flex items-center justify-center cursor-pointer"><i data-lucide="layout-grid" class="w-4 h-4"></i></button>' +
      '    </div>' +
      '  </div>' +

      '  <aside class="lg:w-[212px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-2 overflow-y-auto slim-scroll">' +
      '    <div class="w-full">' +
      '      <div class="hidden lg:block px-1.5 pb-3 mb-1 border-b border-slate-100 space-y-2">' +
      '        <div class="flex items-center justify-between"><span class="text-xs font-extrabold text-slate-900">Объект ' + S.esc(data.objectNumber) + '</span><span class="font-mono-num text-[10.5px] font-bold text-[#2563eb]">' + (stageIdx + 1) + '/10</span></div>' +
      '        <div class="flex gap-0.5">' + data.stages.map(function (s, i) { return '<span class="h-1 flex-1 rounded-full" style="background:' + (i <= stageIdx ? s.color : '#e2e8f0') + '"></span>'; }).join('') + '</div>' +
      '      </div>' +
      '      <div class="hidden lg:block">' + subMenuHtml + '</div>' +
      '      <div class="lg:hidden">' + S.renderGroupedNav(store, { accent: 'blue', navStyle: 'soft' }) + '</div>' +
      '    </div>' +
      '    <button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="hidden lg:flex tap-btn w-full h-9 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="pencil" class="w-3.5 h-3.5"></i><span>Редактировать</span></button>' +
      '  </aside>' +

      '  <main class="flex-1 min-w-0 p-4 sm:p-5">' +
      '    <div class="max-w-[1380px] mx-auto space-y-4">' +
      '      <header class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">' +
      '        <div class="min-w-0 flex-1"><h1 class="text-base sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-slate-500">' + S.esc(loc.compactAddress) + '</p></div>' +
      '        <div class="flex items-center gap-1.5 shrink-0"><button type="button" data-action="copy-link" class="h-8 px-3 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer">Ссылка</button>' + S.renderActionsMenu(store, { dark: false }) + '</div>' +
      '      </header>' +
      (secondary !== null ? '<div class="surface-card p-5">' + secondary + '</div>' : summaryHtml) +
      '    </div>' +
      '  </main>' +
      '</div>'
    );
  };
})();
