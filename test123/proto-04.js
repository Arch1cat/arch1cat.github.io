(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 04 · iPadOS Floating (Detached Double-Bezel Sidebar + Contextual Group Pill Bar)
  window.CRM_PROTOS.p4 = function renderProto04(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var owner = data.owners[0];
    var counts = S.getNavCounts(store);
    var opts = { dark: false, accent: 'indigo', radius: 'rounded-2xl' };
    var secondary = S.renderSecondaryTab(store, opts);

    // Find current group for contextual segmented pill switcher
    var activeGroup = data.navGroups[0];
    for (var i = 0; i < data.navGroups.length; i++) {
      for (var j = 0; j < data.navGroups[i].items.length; j++) {
        if (data.navGroups[i].items[j].id === st.activeTab) { activeGroup = data.navGroups[i]; break; }
      }
    }

    var pillItems = activeGroup.id === 'overview'
      ? [
          { id: 'detail', label: 'Сводка' },
          { id: 'info', label: 'Об объекте' },
          { id: 'media', label: 'Медиа (' + counts.media + ')' },
          { id: 'location', label: 'Локация' },
          { id: 'relations', label: 'Связи (' + counts.relations + ')' }
        ]
      : activeGroup.items.map(function (it) {
          var cnt = it.countKey ? counts[it.countKey] : null;
          return { id: it.id, label: it.label + (cnt != null ? ' (' + cnt + ')' : '') };
        });

    var segmentBar =
      '<div class="inline-flex flex-wrap gap-1 p-1 rounded-2xl bg-slate-200/70 border border-slate-300/50">' +
      pillItems.map(function (pi) {
        var on = st.activeTab === pi.id;
        return '<button type="button" data-action="set-tab" data-tab="' + pi.id + '" class="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ' +
          (on ? 'bg-white text-[#4338ca] shadow-sm' : 'text-slate-600 hover:text-slate-900') + '">' + S.esc(pi.label) + '</button>';
      }).join('') +
      '</div>';

    var summaryHtml =
      '<div class="space-y-4">' +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-5 bezel-shell">' +
      '      <div class="bezel-core overflow-hidden flex flex-col">' +
      '        <div class="relative h-[195px] sm:h-[215px] bg-slate-200">' +
      '          <img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '          <div class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/95 text-slate-900 text-[11px] font-bold shadow">' + S.esc(deal.badge) + '</div>' +
      '          <div class="absolute bottom-2.5 right-2.5 flex gap-1"><button type="button" data-action="photo-prev" class="w-7 h-7 rounded-full bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-3.5 h-3.5"></i></button><button type="button" data-action="photo-next" class="w-7 h-7 rounded-full bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></button></div>' +
      '        </div>' +
      '        <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar border-t border-slate-100">' +
      photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#4338ca]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') +
      '        </div>' +
      '        <div class="px-3 py-2.5 border-t border-slate-100">' + S.renderMarketBar(store, opts) + '</div>' +
      '      </div>' +
      '    </div>' +

      '    <div class="xl:col-span-7 bezel-shell">' +
      '      <div class="bezel-core p-5 h-full flex flex-col justify-between gap-4">' +
      '        <div class="space-y-3">' +
      '          <div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Стоимость</span>' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + '</div>' +
      '          <div class="flex items-baseline gap-2.5 flex-wrap"><span class="font-outfit text-3xl font-extrabold text-slate-900 tabular-nums">' + S.esc(deal.priceMain) + '</span><span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span><span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold">▼ ' + S.esc(deal.priceChange.pct) + '</span></div>' +
      '          <div class="flex flex-wrap gap-1.5 text-xs font-mono-num"><span class="px-2.5 py-0.5 rounded-full bg-indigo-50 text-[#4338ca] font-bold">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (c) { return '<span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">' + S.esc(c.value) + '</span>'; }).join('') + '</div>' +
      '          <div class="grid grid-cols-4 gap-2 py-2.5 border-y border-slate-100 text-center"><div><div class="font-outfit text-lg font-bold">2</div><div class="text-[10.5px] text-slate-500">комн</div></div><div><div class="font-outfit text-lg font-bold">64</div><div class="text-[10.5px] text-slate-500">м²</div></div><div><div class="font-outfit text-lg font-bold">9/18</div><div class="text-[10.5px] text-slate-500">эт</div></div><div><div class="font-outfit text-lg font-bold">2.85</div><div class="text-[10.5px] text-slate-500">м</div></div></div>' +
      '        </div>' +
      S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) +
      '      </div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 md:grid-cols-3 gap-4">' +
      '    <div class="bezel-shell"><div class="bezel-core p-4 h-full">' + S.renderOwnerBlock(store, opts) + '</div></div>' +
      '    <div class="bezel-shell"><div class="bezel-core p-4 h-full flex flex-col justify-between gap-2.5"><div class="text-[11px] font-bold uppercase tracking-wider text-[#4338ca]">Ближайший показ</div><div><div class="text-sm font-extrabold text-slate-900">Завтра, 14:00 · Ирина</div><div class="text-xs text-slate-500 mt-0.5">' + S.esc(data.keysAndViewing.keysLocation) + '</div></div><button type="button" data-action="set-tab" data-tab="contacts" class="h-8 rounded-xl bg-indigo-50 border border-indigo-200 text-[#4338ca] text-xs font-bold cursor-pointer">Контакты и ключи</button></div></div>' +
      '    <div class="bezel-shell"><div class="bezel-core p-4 h-full space-y-2.5"><div class="flex items-center justify-between"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Топ заявки</span><button type="button" data-action="set-tab" data-tab="relations" class="text-[11px] font-bold text-[#4338ca] cursor-pointer">Все ' + st.leads.length + ' →</button></div>' +
      st.leads.slice(0, 2).map(function (l) {
        return '<div class="flex items-center justify-between gap-2"><div class="flex items-center gap-2 min-w-0">' + S.renderMatchRing(l.match, opts) + '<div class="min-w-0"><div class="text-xs font-extrabold truncate">' + S.esc(l.name) + '</div><div class="text-[10.5px] text-slate-500 truncate">' + S.esc(l.status) + '</div></div></div></div>';
      }).join('') +
      '    </div></div>' +
      '  </section>' +
      '</div>';

    return (
      '<div class="font-jakarta theme-indigo bg-[#eaf0f6] text-slate-900 min-h-[calc(100vh-48px)] p-3 sm:p-4 flex flex-col lg:flex-row gap-4">' +
      '  <aside class="lg:w-[244px] shrink-0 app-float-sidebar p-3.5 lg:sticky lg:top-16 lg:h-[calc(100vh-80px)] flex lg:flex-col justify-between gap-2 overflow-y-auto slim-scroll">' +
      '    <div class="flex lg:flex-col gap-2 w-full">' +
      '      <div class="hidden lg:block space-y-2 pb-2 border-b border-slate-100">' +
      '        <div class="relative h-20 rounded-xl overflow-hidden bg-slate-200"><img src="' + S.esc(cover.url) + '" alt="" class="w-full h-full object-cover" /><span class="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-slate-950/75 text-white font-mono-num text-[10px] font-bold">' + S.esc(data.objectNumber) + '</span></div>' +
      '        <button type="button" data-action="demo-toast" data-msg="Звонок владельцу ' + S.esc(owner.phone) + '" class="w-full h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-between px-3 cursor-pointer"><span class="inline-flex items-center gap-1.5"><i data-lucide="phone" class="w-3.5 h-3.5 text-emerald-600"></i>' + S.esc(owner.name.split(' ')[0]) + '</span><span class="text-[10.5px] text-slate-500">Вызов</span></button>' +
      '      </div>' +
      S.renderGroupedNav(store, { accent: 'indigo', navStyle: 'pill' }) +
      '    </div>' +
      '    <div class="hidden lg:block pt-2 border-t border-slate-100"><button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn w-full h-9 rounded-xl bg-[#4338ca] hover:bg-[#3730a3] text-white text-xs font-bold cursor-pointer">Редактировать</button></div>' +
      '  </aside>' +

      '  <div class="flex-1 min-w-0">' +
      '    <div class="max-w-[1380px] mx-auto space-y-4">' +
      '      <header class="surface-card px-4 sm:px-5 py-3 flex flex-col gap-3">' +
      '        <div class="flex flex-wrap items-center justify-between gap-2"><div class="min-w-0 flex-1"><h1 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-slate-500 truncate">' + S.esc(loc.compactAddress) + ' · м. ' + S.esc(loc.metro) + '</p></div><div class="flex items-center gap-1.5 shrink-0"><button type="button" data-action="copy-link" class="h-8 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer">Ссылка</button>' + S.renderActionsMenu(store, { dark: false }) + '</div></div>' +
      '        <div>' + segmentBar + '</div>' +
      '      </header>' +
      (secondary !== null ? '<div class="bezel-shell"><div class="bezel-core p-5 sm:p-6">' + secondary + '</div></div>' : summaryHtml) +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  };
})();
