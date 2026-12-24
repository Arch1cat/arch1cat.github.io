(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 06 · Arctic Client-Glass (Frosted Glass Sidebar + 1-Click Client Safe Showcase Mode)
  window.CRM_PROTOS.p6 = function renderProto06(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var safe = !!st.clientSafe;
    var opts = { dark: false, accent: 'sapphire', radius: 'rounded-2xl', safe: safe };
    var activeTab = safe && ['info', 'media', 'location', 'presentation'].indexOf(st.activeTab) === -1 ? 'detail' : st.activeTab;
    var secondary = activeTab === 'detail' ? null : S.renderSecondaryTab(store, Object.assign({}, opts, { activeTab: activeTab }));

    var summaryHtml =
      '<div class="space-y-4">' +
      (safe
        ? '<div data-testid="client-safe-banner" class="glass-surface rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#1e3a8a]"><span class="inline-flex items-center gap-2"><i data-lucide="shield-check" class="w-4 h-4 text-[#1e40af]"></i>Режим клиента: телефон владельца, группа РАБОТА и служебные заметки скрыты.</span><button type="button" data-action="toggle-client-safe" class="font-bold underline cursor-pointer">Вернуть режим риелтора</button></div>'
        : '') +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-5 glass-surface rounded-2xl overflow-hidden flex flex-col">' +
      '      <div class="relative h-[195px] sm:h-[215px] bg-slate-200"><img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" /><div class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-slate-900 text-[11px] font-bold shadow-sm">' + S.esc(deal.badge) + '</div><div class="absolute bottom-2.5 right-2.5 flex gap-1"><button type="button" data-action="photo-prev" class="w-7 h-7 rounded-full bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-3.5 h-3.5"></i></button><button type="button" data-action="photo-next" class="w-7 h-7 rounded-full bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></button></div></div>' +
      '      <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#1e40af]' : 'border-transparent opacity-65') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '      <div class="px-3 py-2.5 border-t border-slate-200/70">' + S.renderMarketBar(store, opts) + '</div>' +
      '    </div>' +
      '    <div class="xl:col-span-7 glass-surface rounded-2xl p-5 flex flex-col justify-between gap-3">' +
      '      <div class="space-y-3">' +
      '        <div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">' + S.esc(deal.label) + '</span>' + (!safe ? S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) : '<span class="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1e40af] text-[11px] font-bold">Актуально</span>') + '</div>' +
      '        <div class="flex items-baseline gap-2.5 flex-wrap"><span class="font-outfit text-3xl font-extrabold text-slate-900">' + S.esc(deal.priceMain) + '</span>' + (deal.priceSuffix ? '<span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span>' : '') + '</div>' +
      '        <div class="flex flex-wrap gap-1.5 text-xs font-mono-num"><span class="px-2.5 py-0.5 rounded-lg bg-blue-50 text-[#1e40af] font-bold">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (c) { return '<span class="px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 text-slate-700">' + S.esc(c.value) + '</span>'; }).join('') + '</div>' +
      '        <div class="grid grid-cols-4 gap-2 py-2.5 border-y border-slate-200/70 text-center"><div><div class="font-outfit text-lg font-bold">2</div><div class="text-[10.5px] text-slate-500">комн</div></div><div><div class="font-outfit text-lg font-bold">64</div><div class="text-[10.5px] text-slate-500">м²</div></div><div><div class="font-outfit text-lg font-bold">9/18</div><div class="text-[10.5px] text-slate-500">эт</div></div><div><div class="font-outfit text-lg font-bold">2021</div><div class="text-[10.5px] text-slate-500">год</div></div></div>' +
      '      </div>' +
      (!safe ? S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) : '<button type="button" data-action="demo-toast" data-msg="Запрос на просмотр отправлен агенту (демо)" class="tap-btn w-full h-10 rounded-xl bg-[#1e40af] hover:bg-[#1e3a8a] text-white text-xs font-bold cursor-pointer">Записаться на просмотр</button>') +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 md:grid-cols-3 gap-4">' +
      (!safe ? '<div class="glass-surface rounded-2xl p-4">' + S.renderOwnerBlock(store, opts) + '</div>' : '<div class="glass-surface rounded-2xl p-4 space-y-2"><div class="text-[11px] font-bold uppercase tracking-wider text-[#1e40af]">Автономность</div><p class="text-xs text-slate-700 leading-relaxed">Генератор на лифты и отопление, подземный паркинг с укрытием, охрана 24/7.</p></div>') +
      '    <div class="glass-surface rounded-2xl p-4">' + S.renderAgentBlock(store, opts) + '</div>' +
      '    <div class="glass-surface rounded-2xl p-4 flex flex-col justify-between gap-2.5">' +
      '      <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Быстрые разделы</div>' +
      '      <div class="grid grid-cols-2 gap-1.5">' +
      '        <button type="button" data-action="set-tab" data-tab="info" class="h-8 rounded-xl bg-white/90 hover:bg-white border border-slate-200 text-slate-800 text-[11px] font-bold cursor-pointer">Об объекте</button>' +
      '        <button type="button" data-action="set-tab" data-tab="media" class="h-8 rounded-xl bg-white/90 hover:bg-white border border-slate-200 text-slate-800 text-[11px] font-bold cursor-pointer">Медиа</button>' +
      '        <button type="button" data-action="set-tab" data-tab="location" class="h-8 rounded-xl bg-white/90 hover:bg-white border border-slate-200 text-slate-800 text-[11px] font-bold cursor-pointer">Локация</button>' +
      '        <button type="button" data-action="set-tab" data-tab="presentation" class="h-8 rounded-xl bg-[#1e40af] text-white text-[11px] font-bold cursor-pointer">PDF</button>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +
      '</div>';

    return (
      '<div class="font-manrope theme-sapphire min-h-[calc(100vh-48px)] p-3 sm:p-4 flex flex-col lg:flex-row gap-4" style="background:linear-gradient(155deg,#e2ecf7 0%,#f2f6fb 50%,#e6eff8 100%)">' +
      '  <aside class="lg:w-[252px] shrink-0 glass-surface rounded-[22px] p-3.5 lg:sticky lg:top-16 lg:h-[calc(100vh-80px)] flex lg:flex-col justify-between gap-2 overflow-y-auto slim-scroll">' +
      '    <div class="flex lg:flex-col gap-2 w-full">' +
      '      <div class="hidden lg:block space-y-2 pb-2 border-b border-slate-200/80"><img src="' + S.esc(cover.url) + '" alt="" class="w-full h-16 rounded-xl object-cover" /><div class="flex items-center justify-between px-0.5"><span class="font-mono-num text-xs font-extrabold text-[#1e40af]">' + S.esc(data.objectNumber) + '</span><span class="text-xs font-mono-num font-bold text-slate-800">' + S.esc(deal.priceMain) + '</span></div></div>' +
      S.renderGroupedNav(store, { accent: 'sapphire', navStyle: 'pill', safe: safe, activeTab: activeTab }) +
      '    </div>' +
      '    <div class="hidden lg:block pt-2.5 border-t border-slate-300/60 space-y-1.5">' +
      '      <button type="button" data-action="toggle-client-safe" data-testid="client-safe-toggle" class="tap-btn w-full h-9 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ' + (safe ? 'bg-[#1e40af] border-[#1e40af] text-white' : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50') + '"><i data-lucide="' + (safe ? 'eye' : 'eye-off') + '" class="w-3.5 h-3.5"></i><span>' + (safe ? 'Режим клиента: ВКЛ' : 'Режим клиента') + '</span></button>' +
      '    </div>' +
      '  </aside>' +
      '  <div class="flex-1 min-w-0">' +
      '    <div class="max-w-[1360px] mx-auto space-y-4">' +
      '      <header class="glass-surface rounded-2xl px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2"><div class="min-w-0 flex-1"><h1 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-slate-500 truncate">' + S.esc(safe ? (loc.city + ', ' + loc.district) : loc.compactAddress) + '</p></div><button type="button" data-action="toggle-client-safe" class="lg:hidden h-8 px-2.5 rounded-lg border text-xs font-bold ' + (safe ? 'bg-[#1e40af] text-white border-[#1e40af]' : 'bg-white text-slate-800 border-slate-300') + '">' + (safe ? 'Клиент: ВКЛ' : 'Клиент') + '</button></header>' +
      (secondary !== null ? '<div class="glass-surface rounded-2xl p-5 sm:p-6">' + secondary + '</div>' : summaryHtml) +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  };
})();
