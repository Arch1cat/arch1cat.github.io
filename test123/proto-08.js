(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 08 · Forest Teal App (Botanical Light Canvas + Deep Teal Executive Sidebar)
  window.CRM_PROTOS.p8 = function renderProto08(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var safe = !!st.clientSafe;
    var opts = { dark: false, accent: 'teal', radius: 'rounded-2xl' };
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var relCount = st.leads.length + st.deals.length + openTasks;

    var navItems = safe
      ? [
          { id: 'detail', label: 'Обзор квартиры', icon: 'layout-dashboard' },
          { id: 'presentation', label: 'PDF-буклет', icon: 'presentation' }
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
        ? '<div data-testid="client-safe-banner" class="bg-teal-50 border border-teal-200 text-teal-950 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold"><span class="inline-flex items-center gap-2"><i data-lucide="shield-check" class="w-4 h-4 text-[#0f766e]"></i>Режим клиента: контакты владельца и служебные данные скрыты.</span><button type="button" data-action="toggle-client-safe" class="font-bold text-[#0f766e] underline cursor-pointer">Вернуть режим риелтора</button></div>'
        : '') +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-5 bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col">' +
      '      <div class="relative h-[200px] sm:h-[220px] bg-slate-200"><img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" /><div class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#0f766e] text-white text-[11px] font-bold">' + S.esc(deal.badge) + '</div><div class="absolute bottom-3 right-3 flex gap-1.5"><button type="button" data-action="photo-prev" class="w-8 h-8 rounded-lg bg-white/95 text-slate-900 flex items-center justify-center shadow cursor-pointer"><i data-lucide="chevron-left" class="w-4 h-4"></i></button><button type="button" data-action="photo-next" class="w-8 h-8 rounded-lg bg-white/95 text-slate-900 flex items-center justify-center shadow cursor-pointer"><i data-lucide="chevron-right" class="w-4 h-4"></i></button></div></div>' +
      '      <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-14 h-9 rounded-lg overflow-hidden border-2 transition cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#0f766e]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '      <div class="px-3 py-2.5 border-t border-slate-100">' + S.renderMarketBar(store, opts) + '</div>' +
      '    </div>' +
      '    <div class="xl:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col justify-between gap-3">' +
      '      <div class="space-y-2.5">' +
      '        <div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Стоимость</span>' + (!safe ? S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) : '') + '</div>' +
      '        <div class="flex items-baseline gap-2 flex-wrap"><span class="text-3xl font-extrabold font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</span><span class="px-2 py-0.5 rounded bg-teal-50 text-[#0f766e] text-xs font-mono-num font-bold">' + S.esc(deal.pricePerM2) + '</span></div>' +
      '        <div class="grid grid-cols-4 gap-2 py-2 border-y border-slate-100 text-center"><div><div class="text-base font-extrabold font-mono-num">2</div><div class="text-[10.5px] text-slate-500">комн</div></div><div><div class="text-base font-extrabold font-mono-num">64</div><div class="text-[10.5px] text-slate-500">м²</div></div><div><div class="text-base font-extrabold font-mono-num">9/18</div><div class="text-[10.5px] text-slate-500">эт</div></div><div><div class="text-base font-extrabold font-mono-num">2.85</div><div class="text-[10.5px] text-slate-500">м</div></div></div>' +
      '      </div>' +
      (!safe ? S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) : '<button type="button" data-action="demo-toast" data-msg="Заявка на показ отправлена (демо)" class="tap-btn w-full h-10 rounded-xl bg-[#0f766e] text-white text-xs font-bold cursor-pointer">Записаться на просмотр</button>') +
      '    </div>' +
      '  </section>' +

      (!safe
        ? '<section class="grid grid-cols-1 md:grid-cols-3 gap-4">' +
          '  <div class="bg-white rounded-2xl border border-slate-200/80 p-4">' + S.renderOwnerBlock(store, opts) + '</div>' +
          '  <div class="bg-white rounded-2xl border border-slate-200/80 p-4">' + S.renderAgentBlock(store, opts) + '</div>' +
          '  <div class="bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col justify-between gap-3"><div class="text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">Активная сделка #D-418</div><div class="text-sm font-extrabold text-slate-900">Ирина Мельник · Показ</div><button type="button" data-action="set-tab" data-tab="relations" class="tap-btn h-8 rounded-xl bg-[#0f766e] text-white text-xs font-bold cursor-pointer">Перейти к сделке →</button></div>' +
          '</section>'
        : '') +

      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4"><h3 class="text-xs font-extrabold uppercase tracking-wider text-[#0f766e]">Локация</h3>' + S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-56' })) + '<p class="text-[13.5px] leading-relaxed text-slate-700">' + S.esc(deal.description) + '</p></div>' +
      '    <div class="xl:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4"><h3 class="text-xs font-extrabold uppercase tracking-wider text-[#0f766e]">Характеристики</h3>' + S.renderSpecsGroups(store, Object.assign({}, opts, { tabbed: true })) + '</div>' +
      '  </section>' +
      '</div>';

    return (
      '<div class="font-manrope theme-teal bg-[#f1f5f4] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <aside class="lg:w-64 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200/90 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3.5 gap-3">' +
      '    <div class="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar w-full">' +
      '      <div class="hidden lg:block p-3 mb-2 rounded-2xl bg-[#0f766e] text-white space-y-1.5">' +
      '        <div class="text-[10.5px] font-bold uppercase tracking-wider text-teal-100">Ближайший показ</div>' +
      '        <div class="text-xs font-extrabold">Завтра, 14:00 · Ирина</div>' +
      '        <div class="text-[11px] text-teal-100/90 font-mono-num">' + S.esc(data.objectNumber) + ' · ' + S.esc(deal.priceMain) + '</div>' +
      '      </div>' +
      navItems.map(function (it) {
        var on = activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="h-9 px-3 rounded-xl inline-flex items-center justify-between gap-2 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' + (on ? 'bg-teal-50 text-[#0f766e] border border-teal-200' : 'text-slate-600 hover:bg-slate-100 border border-transparent') + '"><span class="inline-flex items-center gap-2"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span>' + it.label + '</span></span>' + (it.count != null ? '<span class="font-mono-num text-[10.5px] px-1.5 py-0.5 rounded bg-white text-slate-700 border border-slate-200">' + it.count + '</span>' : '') + '</button>';
      }).join('') +
      '    </div>' +
      '    <div class="hidden lg:block pt-3 border-t border-slate-200 space-y-2">' +
      '      <button type="button" data-action="toggle-client-safe" data-testid="client-safe-toggle" class="tap-btn w-full h-9 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ' + (safe ? 'bg-[#0f766e] border-[#0f766e] text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50') + '"><i data-lucide="' + (safe ? 'eye' : 'eye-off') + '" class="w-3.5 h-3.5"></i><span>' + (safe ? 'Клиент: ВКЛ' : 'Режим клиента') + '</span></button>' +
      (!safe ? '<button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn w-full h-9 rounded-xl bg-[#0f766e] hover:bg-[#0d625b] text-white text-xs font-bold cursor-pointer">Редактировать</button>' : '') +
      '    </div>' +
      '  </aside>' +
      '  <div class="flex-1 min-w-0 p-4 sm:p-6 space-y-4">' +
      '    <header class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200"><div class="min-w-0 flex-1"><h1 class="text-base sm:text-xl font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-slate-500">' + S.esc(safe ? (loc.city + ', ' + loc.district) : loc.compactAddress) + '</p></div><button type="button" data-action="toggle-client-safe" class="lg:hidden h-8 px-2.5 rounded-lg border text-xs font-bold ' + (safe ? 'bg-[#0f766e] text-white border-[#0f766e]' : 'bg-white text-slate-800 border-slate-300') + '">' + (safe ? 'Клиент: ВКЛ' : 'Клиент') + '</button></header>' +
      (secondary !== null ? '<div class="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">' + secondary + '</div>' : overviewHtml) +
      '  </div>' +
      '</div>'
    );
  };
})();
