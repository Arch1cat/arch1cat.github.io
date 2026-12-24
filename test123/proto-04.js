(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 04 · Carbon Emerald (Obsidian Graphite + Jade Pro Brokerage)
  window.CRM_PROTOS.p4 = function renderProto04(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var opts = { dark: true, accent: 'jade', radius: 'rounded-xl' };
    var relCount = st.leads.length + st.deals.length + openTasks;

    var navItems = [
      { id: 'detail', label: 'Обзор', icon: 'layout-dashboard' },
      { id: 'relations', label: 'Связи', icon: 'link-2', count: relCount },
      { id: 'feed', label: 'Лента', icon: 'activity', count: st.feed.length },
      { id: 'presentation', label: 'Презентация', icon: 'presentation' },
      { id: 'ads', label: 'Реклама', icon: 'megaphone' },
      { id: 'access', label: 'Доступ', icon: 'shield' }
    ];

    var secondary = S.renderSecondaryTab(store, opts);

    var overviewHtml =
      '<div class="space-y-4">' +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-5 dark-carbon-card overflow-hidden flex flex-col">' +
      '      <div class="relative h-[200px] sm:h-[220px] bg-black">' +
      '        <img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '        <div class="absolute inset-0 bg-gradient-to-t from-[#090c10]/85 via-transparent to-transparent pointer-events-none"></div>' +
      '        <div class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#090c10]/80 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold backdrop-blur-md">' + S.esc(deal.badge) + '</div>' +
      '        <div class="absolute top-3 right-3 flex gap-1.5"><button type="button" data-action="photo-prev" class="w-8 h-8 rounded-lg bg-[#090c10]/80 border border-white/15 text-white flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-4 h-4"></i></button><button type="button" data-action="photo-next" class="w-8 h-8 rounded-lg bg-[#090c10]/80 border border-white/15 text-white flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-4 h-4"></i></button></div>' +
      '        <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-200"><span class="truncate">' + S.esc(activePhoto.caption) + '</span><span class="font-mono-num text-emerald-300 font-bold shrink-0">' + (st.activePhotoIdx + 1) + '/' + photos.length + '</span></div>' +
      '      </div>' +
      '      <div>' +
      '        <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar bg-[#0d1117] border-t border-[#222b38]">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-14 h-9 rounded-lg overflow-hidden border-2 transition cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#10b981]' : 'border-transparent opacity-55 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '        <div class="px-3 py-2 border-t border-[#222b38] bg-[#0d1117] grid grid-cols-4 text-center">' +
      '          <div><div class="text-sm font-extrabold font-mono-num text-white">2</div><div class="text-[10px] text-slate-400">комн</div></div>' +
      '          <div><div class="text-sm font-extrabold font-mono-num text-white">64</div><div class="text-[10px] text-slate-400">м²</div></div>' +
      '          <div><div class="text-sm font-extrabold font-mono-num text-white">9/18</div><div class="text-[10px] text-slate-400">эт</div></div>' +
      '          <div><div class="text-sm font-extrabold font-mono-num text-white">2.85</div><div class="text-[10px] text-slate-400">м</div></div>' +
      '        </div>' +
      '        <div class="px-3 py-2.5 border-t border-[#222b38] bg-[#0d1117]">' + S.renderMarketBar(store, opts) + '</div>' +
      '      </div>' +
      '    </div>' +

      '    <div class="xl:col-span-7 space-y-3">' +
      '      <div class="dark-carbon-card p-4 space-y-2.5">' +
      '        <div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Оценка и воронка</span>' + S.renderStageDropdown(store, { dark: true, align: 'right', compact: true }) + '</div>' +
      '        <div class="flex items-baseline gap-2.5 flex-wrap"><span class="text-3xl font-extrabold font-mono-num text-white">' + S.esc(deal.priceMain) + '</span><span class="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-mono-num font-bold">▼ ' + S.esc(deal.priceChange.pct) + '</span></div>' +
      '        <div class="pt-2 border-t border-[#222b38]">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
      '      </div>' +

      '      <div class="dark-carbon-card p-3.5 space-y-2.5">' +
      '        <div class="flex items-center justify-between"><span class="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Топ заявки на объект</span><button type="button" data-action="set-tab" data-tab="relations" class="text-[11px] font-bold text-slate-300 hover:text-white cursor-pointer">Все ' + st.leads.length + ' →</button></div>' +
      '        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">' +
      st.leads.slice(0, 2).map(function (l) {
        return '<div class="p-2.5 rounded-xl bg-[#0d1117] border border-[#222b38] flex items-center justify-between gap-2"><div class="flex items-center gap-2.5 min-w-0">' + S.renderMatchRing(l.match, opts) + '<div class="min-w-0"><div class="text-xs font-extrabold text-white truncate">' + S.esc(l.name) + '</div><div class="text-[11px] text-slate-400 truncate">' + S.esc(l.status) + '</div></div></div><button type="button" data-action="schedule-lead-showing" data-lead="' + S.esc(l.id) + '" class="px-2.5 py-1 rounded-lg bg-[#10b981] text-[#051b14] text-[11px] font-extrabold shrink-0 cursor-pointer">' + (l.showingScheduled ? 'Показ ✓' : 'Показ') + '</button></div>';
      }).join('') +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-8 space-y-4">' +
      '      <div class="dark-carbon-card p-5 space-y-3"><div class="flex items-center justify-between"><h3 class="text-xs font-extrabold uppercase tracking-wider text-emerald-400">Локация</h3><span class="text-xs text-slate-300">м. ' + S.esc(loc.metro) + ' · 6 мин</span></div>' + S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-56' })) + S.renderPoiList(store, opts) + '</div>' +
      '      <div class="dark-carbon-card p-5 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-emerald-400">Характеристики</h3>' + S.renderSpecsGroups(store, Object.assign({}, opts, { tabbed: true })) + '</div>' +
      '    </div>' +
      '    <div class="xl:col-span-4 space-y-4">' +
      '      <div class="dark-carbon-card p-5 space-y-4">' + S.renderOwnerBlock(store, opts) + '<div class="pt-4 border-t border-[#222b38]">' + S.renderAgentBlock(store, opts) + '</div></div>' +
      '      <div class="dark-carbon-card p-5">' + S.renderViewsWidget(store, opts) + '</div>' +
      '    </div>' +
      '  </section>' +
      '  <div class="dark-carbon-card p-4">' + S.renderAuditFooter(store, opts) + '</div>' +
      '</div>';

    return (
      '<div class="font-manrope theme-dark bg-[#090c10] text-slate-100 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <aside class="lg:w-60 shrink-0 bg-[#0d1117] border-b lg:border-b-0 lg:border-r border-[#222b38] lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-3">' +
      '    <div class="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar w-full">' +
      '      <div class="hidden lg:block p-2.5 mb-2 rounded-xl bg-[#11161d] border border-[#222b38] space-y-2">' +
      '        <div class="flex items-center gap-2.5"><img src="' + S.esc(photos[0].url) + '" alt="" class="w-11 h-9 rounded-lg object-cover shrink-0" /><div class="min-w-0"><div class="text-xs font-extrabold text-white">' + S.esc(data.objectNumber) + '</div><div class="text-[10.5px] font-mono-num text-emerald-400">' + S.esc(deal.priceMain) + '</div></div></div>' +
      '        <div class="px-2 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-[10.5px] font-bold text-emerald-300 flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>' + (st.call.consecutiveMissed > 0 ? 'Недозвон ' + st.call.consecutiveMissed + '/5' : 'Прозвон актуален') + '</div>' +
      '      </div>' +
      navItems.map(function (it) {
        var on = st.activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="h-9 px-3 rounded-lg inline-flex items-center justify-between gap-2 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' + (on ? 'bg-[#11161d] text-emerald-300 border-l-2 border-emerald-400' : 'text-slate-400 hover:bg-[#11161d] hover:text-slate-100 border-l-2 border-transparent') + '"><span class="inline-flex items-center gap-2"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span>' + it.label + '</span></span>' + (it.count != null ? '<span class="font-mono-num text-[10.5px] px-1.5 py-0.5 rounded bg-[#090c10] text-slate-300">' + it.count + '</span>' : '') + '</button>';
      }).join('') +
      '    </div>' +
      '    <div class="hidden lg:block pt-3 border-t border-[#222b38] space-y-2">' +
      '      <button type="button" data-action="set-tab" data-tab="relations" class="w-full h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold flex items-center justify-between px-3 cursor-pointer"><span>Сделка #D-418</span><i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></button>' +
      '      <button type="button" data-action="toggle-cmd-palette" class="w-full h-8 rounded-lg border border-[#222b38] text-slate-300 text-xs font-semibold flex items-center justify-between px-3 cursor-pointer"><span>Команды</span><kbd class="font-mono-num text-[10px]">⌘K</kbd></button>' +
      '      <button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn w-full h-9 rounded-lg bg-[#10b981] hover:bg-[#059669] text-[#051b14] text-xs font-extrabold cursor-pointer">Редактировать</button>' +
      '    </div>' +
      '  </aside>' +
      '  <div class="flex-1 min-w-0 p-4 sm:p-5 space-y-4">' +
      '    <header class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#222b38]">' +
      '      <div class="min-w-0 flex-1"><h1 class="text-base sm:text-lg font-extrabold text-white truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-slate-400">' + S.esc(loc.compactAddress) + ' · м. ' + S.esc(loc.metro) + '</p></div>' +
      S.renderActionsMenu(store, { dark: true }) +
      '    </header>' +
      (secondary !== null ? '<div class="dark-carbon-card p-5">' + secondary + '</div>' : overviewHtml) +
      '  </div>' +
      '</div>'
    );
  };
})();
