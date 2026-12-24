(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 06 · Split-50 Studio (Permanent Sticky Left 40% Object Passport + Right 60% Switchable Sections)
  window.CRM_PROTOS.p6 = function renderProto06(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var safe = !!st.clientSafe;
    var counts = S.getNavCounts(store);
    var opts = { dark: false, accent: 'sapphire', radius: 'rounded-2xl', safe: safe };

    var rightTabs = safe
      ? [
          { id: 'info', label: 'Об объекте' },
          { id: 'media', label: 'Медиа (' + counts.media + ')' },
          { id: 'location', label: 'Локация' },
          { id: 'presentation', label: 'PDF' }
        ]
      : [
          { id: 'info', label: 'Об объекте' },
          { id: 'media', label: 'Медиа (' + counts.media + ')' },
          { id: 'location', label: 'Локация' },
          { id: 'contacts', label: 'Контакты' },
          { id: 'relations', label: 'Связи (' + counts.relations + ')' },
          { id: 'feed', label: 'Лента (' + counts.feed + ')' },
          { id: 'presentation', label: 'PDF' },
          { id: 'ads', label: 'Реклама' },
          { id: 'access', label: 'Доступ' }
        ];

    var validIds = rightTabs.map(function (t) { return t.id; });
    var activeTab = validIds.indexOf(st.activeTab) !== -1 ? st.activeTab : 'info';

    var rightContent =
      activeTab === 'info' ? S.renderObjectInfoTab(store, opts)
      : activeTab === 'media' ? S.renderMediaFilesTab(store, opts)
      : activeTab === 'location' ? S.renderLocationTab(store, opts)
      : activeTab === 'contacts' ? S.renderContactsCallTab(store, opts)
      : activeTab === 'relations' ? S.renderRelationsTab(store, opts)
      : activeTab === 'feed' ? S.renderFeedTab(store, opts)
      : activeTab === 'presentation' ? S.renderPresentationTab(store, opts)
      : activeTab === 'ads' ? S.renderAdsTab(store, opts)
      : S.renderAccessTab(store, opts);

    return (
      '<div class="font-manrope theme-sapphire min-h-[calc(100vh-48px)] flex flex-col lg:flex-row" style="background:linear-gradient(155deg,#e2ecf7 0%,#f2f6fb 50%,#e6eff8 100%)">' +
      '  <aside class="lg:w-[400px] xl:w-[430px] shrink-0 glass-surface border-b lg:border-b-0 lg:border-r border-slate-200/80 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] lg:overflow-y-auto slim-scroll p-4 space-y-3.5">' +
      '    <div class="flex items-center justify-between gap-2">' +
      '      <span class="font-mono-num text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-blue-50 text-[#1e40af] border border-blue-200">' + S.esc(data.objectNumber) + ' · Экран 40/60</span>' +
      '      <button type="button" data-action="toggle-client-safe" data-testid="client-safe-toggle" class="tap-btn h-7 px-2.5 rounded-full border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ' + (safe ? 'bg-[#1e40af] border-[#1e40af] text-white' : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50') + '"><i data-lucide="' + (safe ? 'eye' : 'eye-off') + '" class="w-3 h-3"></i><span>' + (safe ? 'Клиент: ВКЛ' : 'Режим клиента') + '</span></button>' +
      '    </div>' +

      '    <div class="rounded-2xl overflow-hidden bg-slate-200 relative h-[185px] shadow-sm">' +
      '      <img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '      <div class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-slate-900 text-[10.5px] font-bold">' + S.esc(deal.badge) + '</div>' +
      '      <div class="absolute bottom-2.5 right-2.5 flex gap-1"><button type="button" data-action="photo-prev" class="w-7 h-7 rounded-full bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-3.5 h-3.5"></i></button><button type="button" data-action="photo-next" class="w-7 h-7 rounded-full bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></button></div>' +
      '    </div>' +
      '    <div class="flex gap-1.5 overflow-x-auto no-scrollbar">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#1e40af]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +

      '    <div class="space-y-1"><h1 class="text-sm font-extrabold text-slate-900 leading-snug">' + S.esc(deal.title) + '</h1><p class="text-[11.5px] text-slate-500">' + S.esc(safe ? (loc.city + ', ' + loc.district) : loc.compactAddress) + ' · м. ' + S.esc(loc.metro) + '</p></div>' +

      '    <div class="p-3.5 rounded-2xl bg-white/90 border border-slate-200/80 space-y-2.5">' +
      '      <div class="flex items-center justify-between gap-2"><span class="font-outfit text-2xl font-extrabold text-slate-900">' + S.esc(deal.priceMain) + '</span>' + (!safe ? S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) : '<span class="px-2 py-0.5 rounded-full bg-blue-50 text-[#1e40af] text-[10.5px] font-bold">Актуально</span>') + '</div>' +
      '      <div class="grid grid-cols-4 gap-1.5 py-2 border-y border-slate-100 text-center text-xs"><div><strong class="font-mono-num">2</strong><div class="text-[10px] text-slate-500">комн</div></div><div><strong class="font-mono-num">64</strong><div class="text-[10px] text-slate-500">м²</div></div><div><strong class="font-mono-num">9/18</strong><div class="text-[10px] text-slate-500">эт</div></div><div><strong class="font-mono-num">2021</strong><div class="text-[10px] text-slate-500">год</div></div></div>' +
      S.renderMarketBar(store, opts) +
      '    </div>' +

      (!safe
        ? '<div class="p-3.5 rounded-2xl bg-white/90 border border-slate-200/80">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
          '<div class="p-3.5 rounded-2xl bg-white/90 border border-slate-200/80 space-y-3">' + S.renderOwnerBlock(store, opts) + '<div class="pt-3 border-t border-slate-100">' + S.renderAgentBlock(store, opts) + '</div></div>'
        : '<div class="p-3.5 rounded-2xl bg-white/90 border border-slate-200/80 space-y-3">' + S.renderAgentBlock(store, opts) + '<button type="button" data-action="demo-toast" data-msg="Запрос на просмотр отправлен агенту (демо)" class="tap-btn w-full h-9 rounded-xl bg-[#1e40af] text-white text-xs font-bold cursor-pointer">Записаться на просмотр</button></div>') +
      '  </aside>' +

      '  <main class="flex-1 min-w-0 p-4 sm:p-5 space-y-4">' +
      (safe
        ? '<div data-testid="client-safe-banner" class="glass-surface rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#1e3a8a]"><span class="inline-flex items-center gap-2"><i data-lucide="shield-check" class="w-4 h-4 text-[#1e40af]"></i>Режим клиента: телефон владельца, прозвон и внутренние вкладки скрыты.</span><button type="button" data-action="toggle-client-safe" class="font-bold underline cursor-pointer">Вернуть режим риелтора</button></div>'
        : '') +
      '    <nav class="glass-surface rounded-2xl p-2 flex flex-wrap gap-1.5" aria-label="Разделы объекта">' +
      rightTabs.map(function (t) {
        var on = activeTab === t.id;
        return '<button type="button" data-action="set-tab" data-tab="' + t.id + '" class="h-8 px-3 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ' +
          (on ? 'bg-[#1e40af] text-white shadow-sm' : 'text-slate-700 hover:bg-white/80') + '">' + S.esc(t.label) + '</button>';
      }).join('') +
      '    </nav>' +
      '    <div class="glass-surface rounded-2xl p-5 sm:p-6">' + rightContent + '</div>' +
      '  </main>' +
      '</div>'
    );
  };
})();
