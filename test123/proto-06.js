(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 06 · Arctic Glass (Frosted Glass Floating Sidebar + Sapphire + Client Mode)
  window.CRM_PROTOS.p6 = function renderProto06(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var safe = !!st.clientSafe;
    var opts = { dark: false, accent: 'sapphire', radius: 'rounded-2xl' };
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var relCount = st.leads.length + st.deals.length + openTasks;

    var navItems = safe
      ? [
          { id: 'detail', label: 'Обзор объекта', icon: 'layout-dashboard' },
          { id: 'presentation', label: 'PDF-версия', icon: 'presentation' }
        ]
      : [
          { id: 'detail', label: 'Обзор', icon: 'layout-dashboard' },
          { id: 'relations', label: 'Связи', icon: 'link-2', count: relCount },
          { id: 'feed', label: 'Лента', icon: 'activity', count: st.feed.length },
          { id: 'presentation', label: 'Презентация', icon: 'presentation' },
          { id: 'ads', label: 'Реклама', icon: 'megaphone' },
          { id: 'access', label: 'Доступ', icon: 'shield' }
        ];

    var activeTab = safe && st.activeTab !== 'presentation' ? 'detail' : st.activeTab;
    var secondary = activeTab === 'detail' ? null : S.renderSecondaryTab(store, opts);

    var overviewHtml =
      '<div class="space-y-4">' +
      (safe
        ? '<div data-testid="client-safe-banner" class="glass-surface rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#1e3a8a]"><span class="inline-flex items-center gap-2"><i data-lucide="shield-check" class="w-4 h-4 text-[#1e40af]"></i>Режим клиента: телефон владельца, прозвон и внутренние заметки скрыты.</span><button type="button" data-action="toggle-client-safe" class="font-bold underline cursor-pointer">Вернуть режим риелтора</button></div>'
        : '') +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-5 glass-surface rounded-2xl overflow-hidden flex flex-col">' +
      '      <div class="relative h-[200px] sm:h-[220px] bg-slate-200"><img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" /><div class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-slate-900 text-[11px] font-bold backdrop-blur-md">' + S.esc(deal.badge) + '</div><div class="absolute bottom-3 right-3 flex gap-1.5"><button type="button" data-action="photo-prev" class="w-8 h-8 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow cursor-pointer"><i data-lucide="chevron-left" class="w-4 h-4"></i></button><button type="button" data-action="photo-next" class="w-8 h-8 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow cursor-pointer"><i data-lucide="chevron-right" class="w-4 h-4"></i></button></div></div>' +
      '      <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-14 h-9 rounded-lg overflow-hidden border-2 transition cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#1e40af]' : 'border-transparent opacity-65') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '      <div class="px-3 py-2.5 border-t border-slate-200/70">' + S.renderMarketBar(store, opts) + '</div>' +
      '    </div>' +
      '    <div class="xl:col-span-7 glass-surface rounded-2xl p-4 flex flex-col justify-between gap-3">' +
      '      <div class="space-y-2.5">' +
      '        <div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">' + S.esc(deal.label) + '</span>' + (!safe ? S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) : '<span class="px-2 py-0.5 rounded-full bg-blue-50 text-[#1e40af] text-[11px] font-bold">Доступно</span>') + '</div>' +
      '        <div class="flex items-baseline gap-2 flex-wrap"><span class="font-outfit text-3xl font-extrabold text-slate-900">' + S.esc(deal.priceMain) + '</span>' + (deal.priceSuffix ? '<span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span>' : '') + '</div>' +
      '        <div class="flex flex-wrap gap-1.5 text-xs font-mono-num"><span class="px-2 py-0.5 rounded-lg bg-blue-50 text-[#1e40af] font-bold">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (c) { return '<span class="px-2 py-0.5 rounded-lg bg-white/80 border border-slate-200 text-slate-700">' + S.esc(c.value) + '</span>'; }).join('') + '</div>' +
      '        <div class="grid grid-cols-4 gap-2 py-2 border-y border-slate-200/70 text-center"><div><div class="font-outfit text-lg font-bold">2</div><div class="text-[10.5px] text-slate-500">комн</div></div><div><div class="font-outfit text-lg font-bold">64</div><div class="text-[10.5px] text-slate-500">м²</div></div><div><div class="font-outfit text-lg font-bold">9/18</div><div class="text-[10.5px] text-slate-500">эт</div></div><div><div class="font-outfit text-lg font-bold">2021</div><div class="text-[10.5px] text-slate-500">год</div></div></div>' +
      '      </div>' +
      (!safe ? S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) : '<button type="button" data-action="demo-toast" data-msg="Запрос на просмотр отправлен агенту (демо)" class="tap-btn w-full h-10 rounded-xl bg-[#1e40af] hover:bg-[#1e3a8a] text-white text-xs font-bold cursor-pointer">Записаться на просмотр</button>') +
      '    </div>' +
      '  </section>' +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-8 glass-surface rounded-2xl p-5 space-y-4"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-600">Локация и описание</h3><p class="text-xs font-semibold text-slate-700">' + S.esc(safe ? (loc.city + ', ' + loc.district) : loc.shortAddress) + '</p>' + S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-56' })) + '<p class="text-[13.5px] leading-relaxed text-slate-700">' + S.esc(deal.description) + '</p>' + S.renderSpecsGroups(store, Object.assign({}, opts, { tabbed: true })) + '</div>' +
      '    <div class="xl:col-span-4 space-y-4">' +
      (!safe ? '<div class="glass-surface rounded-2xl p-5 space-y-4">' + S.renderOwnerBlock(store, opts) + '<div class="pt-4 border-t border-slate-200/70">' + S.renderAgentBlock(store, opts) + '</div></div>' : '<div class="glass-surface rounded-2xl p-5">' + S.renderAgentBlock(store, opts) + '</div>') +
      '      <div class="glass-surface rounded-2xl p-5 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-600">Автономность</h3>' + S.renderAmenitiesBlock(store, opts) + '</div>' +
      (!safe ? '<div class="glass-surface rounded-2xl p-5">' + S.renderViewsWidget(store, opts) + '</div>' : '') +
      '    </div>' +
      '  </section>' +
      '</div>';

    return (
      '<div class="font-manrope theme-sapphire min-h-[calc(100vh-48px)] p-3 sm:p-4 flex flex-col lg:flex-row gap-4" style="background:linear-gradient(155deg,#dfe9f5 0%,#eef3fa 50%,#e3ecf7 100%)">' +
      '  <aside class="lg:w-64 shrink-0 glass-surface rounded-[22px] p-3.5 lg:sticky lg:top-16 lg:h-[calc(100vh-80px)] flex lg:flex-col justify-between gap-3">' +
      '    <div class="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar w-full">' +
      '      <div class="hidden lg:block mb-2 space-y-2"><img src="' + S.esc(photos[0].url) + '" alt="" class="w-full h-16 rounded-xl object-cover" /><div class="flex items-center justify-between px-1"><span class="font-mono-num text-xs font-extrabold text-[#1e40af]">' + S.esc(data.objectNumber) + '</span><span class="text-xs font-mono-num font-bold text-slate-800">' + S.esc(deal.priceMain) + '</span></div></div>' +
      navItems.map(function (it) {
        var on = activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="h-9 px-3 rounded-xl inline-flex items-center justify-between gap-2 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' + (on ? 'bg-[#1e40af] text-white shadow' : 'text-slate-700 hover:bg-white/75') + '"><span class="inline-flex items-center gap-2"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span>' + it.label + '</span></span>' + (it.count != null ? '<span class="font-mono-num text-[10.5px] opacity-80">' + it.count + '</span>' : '') + '</button>';
      }).join('') +
      '    </div>' +
      '    <div class="hidden lg:block pt-3 border-t border-slate-300/60 space-y-2">' +
      '      <button type="button" data-action="toggle-client-safe" data-testid="client-safe-toggle" class="tap-btn w-full h-9 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ' + (safe ? 'bg-[#1e40af] border-[#1e40af] text-white' : 'bg-white/90 border-slate-300 text-slate-800 hover:bg-white') + '"><i data-lucide="' + (safe ? 'eye' : 'eye-off') + '" class="w-3.5 h-3.5"></i><span>' + (safe ? 'Режим клиента: ВКЛ' : 'Режим клиента') + '</span></button>' +
      (!safe ? '<button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn w-full h-9 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer">Редактировать</button>' : '') +
      '    </div>' +
      '  </aside>' +
      '  <div class="flex-1 min-w-0 space-y-4">' +
      '    <header class="glass-surface rounded-2xl px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3"><div class="min-w-0 flex-1"><h1 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-slate-500 truncate">' + S.esc(safe ? (loc.city + ', ' + loc.district) : loc.compactAddress) + '</p></div><button type="button" data-action="toggle-client-safe" class="lg:hidden h-8 px-2.5 rounded-lg border text-xs font-bold ' + (safe ? 'bg-[#1e40af] text-white border-[#1e40af]' : 'bg-white text-slate-800 border-slate-300') + '">' + (safe ? 'Клиент: ВКЛ' : 'Клиент') + '</button></header>' +
      (secondary !== null ? '<div class="glass-surface rounded-2xl p-5 sm:p-6">' + secondary + '</div>' : overviewHtml) +
      '  </div>' +
      '</div>'
    );
  };
})();
