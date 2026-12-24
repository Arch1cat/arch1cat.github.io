(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 03 · Pure Light App (Detached Floating White Sidebar + Royal Blue)
  window.CRM_PROTOS.p3 = function renderProto03(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var owner = data.owners[0];
    var topLead = st.leads[0];
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var opts = { dark: false, accent: 'blue', radius: 'rounded-2xl' };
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
      '    <div class="xl:col-span-5 bg-white rounded-[20px] border border-slate-200/80 overflow-hidden shadow-sm flex flex-col">' +
      '      <div class="relative h-[200px] sm:h-[220px] bg-slate-200">' +
      '        <img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '        <div class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-slate-900 text-[11px] font-bold shadow">' + S.esc(deal.badge) + '</div>' +
      '        <div class="absolute top-3 right-3 flex gap-1.5"><button type="button" data-action="photo-prev" class="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-4 h-4"></i></button><button type="button" data-action="photo-next" class="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-4 h-4"></i></button></div>' +
      '        <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs"><span class="px-2.5 py-1 rounded-full bg-slate-950/65 backdrop-blur-md">' + S.esc(activePhoto.caption) + '</span><span class="px-2.5 py-1 rounded-full bg-slate-950/65 font-mono-num font-bold">' + (st.activePhotoIdx + 1) + '/' + photos.length + '</span></div>' +
      '      </div>' +
      '      <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-14 h-9 rounded-lg overflow-hidden border-2 transition cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#043f88]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '      <div class="px-3 py-2.5 border-t border-slate-100">' + S.renderMarketBar(store, opts) + '</div>' +
      '    </div>' +

      '    <div class="xl:col-span-7 bg-white rounded-[20px] border border-slate-200/80 p-4 shadow-sm flex flex-col justify-between gap-3">' +
      '      <div class="space-y-3">' +
      '        <div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Стоимость</span>' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + '</div>' +
      '        <div><div class="flex items-baseline gap-2 flex-wrap"><span class="font-outfit text-3xl font-extrabold text-slate-900 tabular-nums">' + S.esc(deal.priceMain) + '</span>' + (deal.priceSuffix ? '<span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span>' : '') + '<span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold">▼ ' + S.esc(deal.priceChange.pct) + '</span></div>' +
      '          <div class="flex flex-wrap gap-1.5 mt-2 text-xs font-mono-num"><span class="px-2 py-0.5 rounded-lg bg-blue-50 text-[#043f88] font-bold">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (c) { return '<span class="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700">' + S.esc(c.value) + '</span>'; }).join('') + '</div></div>' +
      '        <div class="grid grid-cols-4 gap-2 py-2 border-y border-slate-100 text-center">' +
      '          <div><div class="font-outfit text-lg font-bold">2</div><div class="text-[10.5px] text-slate-500">комн</div></div>' +
      '          <div><div class="font-outfit text-lg font-bold">64</div><div class="text-[10.5px] text-slate-500">м²</div></div>' +
      '          <div><div class="font-outfit text-lg font-bold">9/18</div><div class="text-[10.5px] text-slate-500">эт</div></div>' +
      '          <div><div class="font-outfit text-lg font-bold">2.85</div><div class="text-[10.5px] text-slate-500">м</div></div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="pt-2 border-t border-slate-100">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 md:grid-cols-3 gap-4">' +
      '    <div class="bg-white rounded-[20px] border border-slate-200/80 p-4 shadow-sm">' + S.renderOwnerBlock(store, opts) + '</div>' +
      '    <div class="bg-white rounded-[20px] border border-slate-200/80 p-4 shadow-sm">' + S.renderAgentBlock(store, opts) + '</div>' +
      '    <div class="bg-white rounded-[20px] border border-slate-200/80 p-4 shadow-sm flex flex-col justify-between gap-3">' +
      '      <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Горячий лид</div>' +
      '      <div class="flex items-center gap-3">' + S.renderMatchRing(topLead.match, opts) + '<div class="min-w-0"><div class="text-xs font-extrabold truncate">' + S.esc(topLead.name) + '</div><div class="text-[11px] text-slate-500">' + S.esc(topLead.status) + '</div></div></div>' +
      '      <button type="button" data-action="set-tab" data-tab="relations" class="tap-btn h-8 rounded-xl bg-[#043f88] text-white text-xs font-bold cursor-pointer">Открыть Связи (' + relCount + ')</button>' +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-7 bg-white rounded-[20px] border border-slate-200/80 p-5 shadow-sm space-y-4"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Локация и описание</h3><p class="text-xs font-semibold text-slate-700">' + S.esc(loc.shortAddress) + '</p>' + S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-56' })) + '<p class="text-[13.5px] leading-relaxed text-slate-700">' + S.esc(deal.description) + '</p></div>' +
      '    <div class="xl:col-span-5 bg-white rounded-[20px] border border-slate-200/80 p-5 shadow-sm space-y-4"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Характеристики</h3>' + S.renderSpecsGroups(store, Object.assign({}, opts, { tabbed: true })) + '<div class="pt-3 border-t border-slate-100">' + S.renderViewsWidget(store, opts) + '</div></div>' +
      '  </section>' +
      '  <div class="bg-white rounded-[20px] border border-slate-200/80 p-4 shadow-sm">' + S.renderAuditFooter(store, opts) + '</div>' +
      '</div>';

    return (
      '<div class="font-jakarta bg-[#eff3f8] text-slate-900 min-h-[calc(100vh-48px)] p-3 sm:p-4 flex flex-col lg:flex-row gap-4">' +
      '  <aside class="lg:w-64 shrink-0 app-float-sidebar p-3.5 lg:sticky lg:top-16 lg:h-[calc(100vh-80px)] flex lg:flex-col justify-between gap-3">' +
      '    <div class="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar w-full">' +
      '      <div class="hidden lg:block mb-3 space-y-2.5">' +
      '        <div class="relative h-20 rounded-xl overflow-hidden bg-slate-200"><img src="' + S.esc(photos[0].url) + '" alt="" class="w-full h-full object-cover" /><span class="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-slate-950/75 text-white font-mono-num text-[10.5px] font-bold">' + S.esc(data.objectNumber) + '</span></div>' +
      '        <button type="button" data-action="demo-toast" data-msg="Звонок владельцу ' + S.esc(owner.phone) + '" class="w-full h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-between px-3 cursor-pointer"><span class="inline-flex items-center gap-1.5 truncate"><i data-lucide="phone" class="w-3.5 h-3.5 text-emerald-600 shrink-0"></i><span class="truncate">' + S.esc(owner.name.split(' ')[0]) + '</span></span><span class="font-mono-num text-[10.5px] text-slate-500">Вызов</span></button>' +
      '      </div>' +
      navItems.map(function (it) {
        var on = st.activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="h-10 px-3 rounded-xl inline-flex items-center justify-between gap-2 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' + (on ? 'bg-[#043f88] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100') + '"><span class="inline-flex items-center gap-2"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span>' + it.label + '</span></span>' + (it.count != null ? '<span class="font-mono-num text-[10.5px] px-1.5 py-0.5 rounded-full ' + (on ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600') + '">' + it.count + '</span>' : '') + '</button>';
      }).join('') +
      '    </div>' +
      '    <div class="hidden lg:block pt-3 border-t border-slate-100 space-y-2">' +
      '      <button type="button" data-action="toggle-cmd-palette" class="w-full h-8 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold flex items-center justify-between px-3 cursor-pointer"><span>Команды</span><kbd class="font-mono-num text-[10px]">⌘K</kbd></button>' +
      '      <button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn w-full h-9 rounded-xl bg-[#043f88] hover:bg-[#03326c] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="pencil" class="w-3.5 h-3.5"></i><span>Редактировать</span></button>' +
      '    </div>' +
      '  </aside>' +
      '  <div class="flex-1 min-w-0 space-y-4">' +
      '    <header class="bg-white rounded-[20px] border border-slate-200/80 px-4 sm:px-5 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3">' +
      '      <div class="min-w-0 flex-1"><h1 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-slate-500 truncate">' + S.esc(loc.compactAddress) + ' · м. ' + S.esc(loc.metro) + '</p></div>' +
      '      <div class="flex items-center gap-2 shrink-0"><button type="button" data-action="copy-link" class="h-8 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"><i data-lucide="link-2" class="w-3.5 h-3.5"></i><span>Ссылка</span></button>' + S.renderActionsMenu(store, { dark: false }) + '</div>' +
      '    </header>' +
      (secondary !== null ? '<div class="bg-white rounded-[20px] border border-slate-200/80 p-5 sm:p-6 shadow-sm">' + secondary + '</div>' : overviewHtml) +
      '  </div>' +
      '</div>'
    );
  };
})();
