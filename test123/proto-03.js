(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 03 · Executive Action-Bar (Unified Sticky Top Action Strip + Clean Daylight Workspace)
  window.CRM_PROTOS.p3 = function renderProto03(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var topLead = st.leads[0];
    var owner = data.owners[0];
    var counts = S.getNavCounts(store);
    var opts = { dark: false, accent: 'cobalt', radius: 'rounded-xl' };
    var secondary = S.renderSecondaryTab(store, opts);
    var missed = st.call.consecutiveMissed;

    var summaryHtml =
      '<div class="space-y-4">' +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-5 flex flex-col gap-2.5">' +
      '      <div class="grid grid-cols-2 gap-2">' +
      '        <div class="col-span-2 relative h-[175px] sm:h-[190px] rounded-2xl overflow-hidden bg-slate-200 cursor-pointer group" data-action="open-lightbox" data-idx="0">' +
      '          <img src="' + S.esc(cover.url) + '" alt="" class="w-full h-full object-cover transition duration-500 group-hover:scale-[1.02]" />' +
      '          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none"></div>' +
      '          <div class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-white/95 text-slate-900 text-[11px] font-bold shadow-sm">' + S.esc(deal.badge) + '</div>' +
      '          <div class="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold"><span>' + S.esc(cover.caption) + '</span><span class="px-2 py-0.5 rounded bg-slate-950/75 font-mono-num text-[11px]">' + photos.length + ' фото</span></div>' +
      '        </div>' +
      [1, 2].map(function (idx) {
        return '<div class="relative h-[74px] sm:h-[80px] rounded-xl overflow-hidden bg-slate-200 cursor-pointer group" data-action="open-lightbox" data-idx="' + idx + '"><img src="' + S.esc(photos[idx].url) + '" alt="" class="w-full h-full object-cover transition duration-300 group-hover:scale-[1.04]" />' +
          (idx === 2 ? '<div class="absolute inset-0 bg-slate-950/50 flex items-center justify-center text-white text-xs font-extrabold font-mono-num">+' + (photos.length - 3) + ' фото</div>' : '') + '</div>';
      }).join('') +
      '      </div>' +
      '      <div class="surface-card p-3">' + S.renderMarketBar(store, opts) + '</div>' +
      '    </div>' +

      '    <div class="xl:col-span-7 surface-card p-5 flex flex-col justify-between gap-4">' +
      '      <div class="space-y-3.5">' +
      '        <div class="flex flex-wrap items-center justify-between gap-2">' +
      '          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Финансы и паспорт объекта</span>' +
      '          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ' + (missed >= 3 ? 'bg-rose-50 border-rose-200 text-rose-700' : missed > 0 ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-emerald-50 border-emerald-200 text-emerald-700') + '">' + (missed > 0 ? ('Недозвон ' + missed + '/5') : ('Прозвон ок · ' + st.call.lastCalledAt)) + '</span>' +
      '        </div>' +
      '        <div class="flex flex-wrap items-baseline gap-2.5"><span class="text-3xl font-extrabold font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</span><span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span><span class="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold">▼ ' + S.esc(deal.priceChange.pct) + '</span></div>' +
      '        <div class="flex flex-wrap gap-1.5 text-xs font-mono-num"><span class="px-2.5 py-1 rounded-lg bg-blue-50 text-[#1d4ed8] font-bold">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (c) { return '<span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">' + S.esc(c.code) + ' ' + S.esc(c.value) + '</span>'; }).join('') + '</div>' +
      '        <div class="grid grid-cols-4 gap-2 py-3 border-y border-slate-100 text-center">' +
      '          <div><div class="text-lg font-extrabold font-mono-num">2</div><div class="text-[11px] text-slate-500">комн</div></div>' +
      '          <div><div class="text-lg font-extrabold font-mono-num">64</div><div class="text-[11px] text-slate-500">м² общ</div></div>' +
      '          <div><div class="text-lg font-extrabold font-mono-num">9/18</div><div class="text-[11px] text-slate-500">этаж</div></div>' +
      '          <div><div class="text-lg font-extrabold font-mono-num">2.85</div><div class="text-[11px] text-slate-500">м пот</div></div>' +
      '        </div>' +
      '        <div class="flex flex-wrap items-center gap-2 text-xs text-slate-600"><i data-lucide="key-round" class="w-4 h-4 text-[#1d4ed8] shrink-0"></i><span>' + S.esc(data.keysAndViewing.keysLocation) + '</span><span class="text-slate-300">·</span><span>' + S.esc(data.keysAndViewing.viewingWindow) + '</span></div>' +
      '      </div>' +
      '      <div class="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">' +
      '        <button type="button" data-action="set-tab" data-tab="info" class="h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer">Об объекте →</button>' +
      '        <button type="button" data-action="set-tab" data-tab="media" class="h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer">Медиа (' + counts.media + ') →</button>' +
      '        <button type="button" data-action="set-tab" data-tab="location" class="h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer">Локация →</button>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 md:grid-cols-3 gap-4">' +
      '    <div class="surface-card p-4">' + S.renderOwnerBlock(store, opts) + '</div>' +
      '    <div class="surface-card p-4">' + S.renderAgentBlock(store, opts) + '</div>' +
      '    <div class="surface-card p-4 flex flex-col justify-between gap-3">' +
      '      <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Горячий лид</div>' +
      '      <div class="flex items-center gap-3">' + S.renderMatchRing(topLead.match, opts) + '<div class="min-w-0"><div class="text-xs font-extrabold truncate">' + S.esc(topLead.name) + '</div><div class="text-[11px] text-slate-500">Завтра, 14:00 · #D-418</div></div></div>' +
      '      <button type="button" data-action="set-tab" data-tab="relations" class="tap-btn h-8 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-xs font-bold cursor-pointer">Открыть Связи (' + counts.relations + ')</button>' +
      '    </div>' +
      '  </section>' +

      '  <section class="surface-card p-4 space-y-2.5">' +
      '    <div class="flex items-center justify-between"><span class="text-xs font-extrabold text-slate-800">Локация · ' + S.esc(loc.compactAddress) + '</span><button type="button" data-action="set-tab" data-tab="location" class="text-[11px] font-bold text-[#1d4ed8] hover:underline cursor-pointer">Карта и аналоги ЖК →</button></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-48' })) +
      '  </section>' +
      '</div>';

    return (
      '<div class="font-manrope theme-blue bg-[#f4f7fa] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <aside class="lg:w-[238px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200/90 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-2 overflow-y-auto slim-scroll">' +
      '    <div class="flex lg:flex-col gap-2 w-full">' +
      '      <div class="hidden lg:block p-2.5 rounded-xl bg-blue-50/70 border border-blue-200/70 space-y-1.5">' +
      '        <div class="flex items-center justify-between"><span class="font-mono-num text-xs font-extrabold text-[#1d4ed8]">' + S.esc(data.objectNumber) + '</span><span class="text-[11px] font-mono-num font-bold text-slate-800">' + S.esc(deal.priceMain) + '</span></div>' +
      '        <div class="text-[11px] text-slate-600 truncate">ЖК «Парковый Квартал»</div>' +
      '      </div>' +
      S.renderGroupedNav(store, { accent: 'cobalt', navStyle: 'pill' }) +
      '    </div>' +
      '    <div class="hidden lg:block pt-2.5 border-t border-slate-100">' +
      '      <button type="button" data-action="toggle-cmd-palette" class="w-full h-8 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 text-[11.5px] font-semibold flex items-center justify-between px-2.5 cursor-pointer"><span>Команды</span><kbd class="font-mono-num text-[10px]">⌘K</kbd></button>' +
      '    </div>' +
      '  </aside>' +

      '  <div class="flex-1 min-w-0 flex flex-col">' +
      '    <header class="bg-white border-b border-slate-200/90 sticky top-12 z-30 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5 shadow-sm">' +
      '      <div class="min-w-0 flex-1"><h1 class="text-sm sm:text-base font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1><p class="text-[11px] text-slate-500 truncate">' + S.esc(loc.compactAddress) + ' · м. ' + S.esc(loc.metro) + '</p></div>' +
      '      <div class="flex flex-wrap items-center gap-1.5 shrink-0">' +
      S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) +
      '        <button type="button" data-action="call-reached" class="tap-btn h-8 px-2.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"><i data-lucide="phone-call" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Дозвонился</span></button>' +
      '        <button type="button" data-action="call-missed" class="tap-btn h-8 px-2.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"><i data-lucide="phone-missed" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Недозвон</span></button>' +
      '        <button type="button" data-action="demo-toast" data-msg="Звонок владельцу ' + S.esc(owner.phone) + '" class="tap-btn h-8 px-2.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"><i data-lucide="phone" class="w-3.5 h-3.5 text-[#1d4ed8]"></i><span class="hidden md:inline">Позвонить</span></button>' +
      '        <button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn h-8 px-3 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"><i data-lucide="pencil" class="w-3 h-3"></i><span class="hidden md:inline">Изменить</span></button>' +
      S.renderActionsMenu(store, { dark: false }) +
      '      </div>' +
      '    </header>' +

      '    <main class="flex-1 min-w-0 p-4 sm:p-6">' +
      '      <div class="max-w-[1360px] mx-auto">' +
      (secondary !== null ? '<div class="surface-card p-5 sm:p-6">' + secondary + '</div>' : summaryHtml) +
      '      </div>' +
      '    </main>' +
      '  </div>' +
      '</div>'
    );
  };
})();
