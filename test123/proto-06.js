(function () {
  'use strict';

  var S = window.CRM_SHARED;
  var L = window.CRM_LEAD_UI;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 06 · Split-50 Studio (Permanent Sticky Left 40% Passport + Right 60% Switchable Sections + Client Safe Mode)
  window.CRM_PROTOS.p6 = function renderProto06(store) {
    var st = store.getState();
    var safe = !!st.clientSafe;
    var opts = { dark: false, accent: 'sapphire', radius: 'rounded-2xl', safe: safe };

    if (st.entity === 'lead' && L) {
      var ld = store.getLeadData();
      var primary = ld.clients[0];
      var lCounts = L.getLeadNavCounts(store);
      var lTabs = safe
        ? [
            { id: 'lead_matches', label: 'Подборка (' + lCounts.matches + ')' },
            { id: 'lead_brief', label: 'Параметры' },
            { id: 'lead_location', label: 'Локация' },
            { id: 'lead_presentation', label: 'Подборка клиенту' }
          ]
        : [
            { id: 'lead_matches', label: 'Подборка (' + lCounts.matches + ')' },
            { id: 'lead_brief', label: 'Бриф' },
            { id: 'lead_location', label: 'Локация' },
            { id: 'lead_client', label: 'Клиент' },
            { id: 'lead_relations', label: 'Сделки (' + lCounts.relations + ')' },
            { id: 'lead_feed', label: 'Лента (' + lCounts.feed + ')' },
            { id: 'lead_presentation', label: 'Клиенту' },
            { id: 'lead_access', label: 'Доступ' }
          ];
      var lValid = lTabs.map(function (t) { return t.id; });
      var lActive = lValid.indexOf(st.leadTab) !== -1 ? st.leadTab : 'lead_matches';
      var lContent = L.renderLeadSecondaryTab(store, Object.assign({}, opts, { leadTab: lActive }));

      return (
        '<div class="font-manrope theme-sapphire min-h-[calc(100vh-48px)] flex flex-col lg:flex-row" style="background:linear-gradient(155deg,#e2ecf7 0%,#f2f6fb 50%,#e6eff8 100%)">' +
        '  <aside class="lg:w-[392px] xl:w-[420px] shrink-0 glass-surface border-b lg:border-b-0 lg:border-r border-slate-200/80 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] lg:overflow-y-auto slim-scroll p-4 space-y-3">' +
        '    <div class="flex items-center justify-between gap-2">' +
        '      <span class="font-mono-num text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-blue-50 text-[#1e40af] border border-blue-200">' + S.esc(ld.number) + ' · Экран 40/60</span>' +
        '      <button type="button" data-action="toggle-client-safe" data-testid="client-safe-toggle" class="tap-btn h-7 px-2.5 rounded-full border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ' + (safe ? 'bg-[#1e40af] border-[#1e40af] text-white' : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50') + '"><i data-lucide="' + (safe ? 'eye' : 'eye-off') + '" class="w-3 h-3"></i><span>' + (safe ? 'Клиент: ВКЛ' : 'Режим клиента') + '</span></button>' +
        '    </div>' +
        '    <div class="p-3.5 rounded-2xl bg-white/95 border border-slate-200/80 space-y-2.5">' +
        '      <div class="flex items-center justify-between gap-2"><span class="text-xs font-extrabold text-slate-900 truncate">' + S.esc(safe ? 'Подборка для клиента' : primary.name) + '</span>' + (!safe ? L.renderLeadStageDropdown(store, { align: 'right', compact: true }) : '<span class="px-2 py-0.5 rounded-full bg-blue-50 text-[#1e40af] text-[10.5px] font-bold">Актуально</span>') + '</div>' +
        '      <div class="font-outfit text-2xl font-extrabold text-slate-900 leading-tight">' + S.esc(ld.budgetLabel) + '</div>' +
        '      <div class="text-[11px] text-slate-500">' + S.esc(ld.district) + ' · м. ' + S.esc(ld.metros.join(', ')) + '</div>' +
        '      <div class="grid grid-cols-3 divide-x divide-slate-200/80 py-2 border-y border-slate-100 text-center text-xs"><div><strong class="font-mono-num">2к</strong><div class="text-[10px] text-slate-500">комн</div></div><div><strong class="font-mono-num">55–75</strong><div class="text-[10px] text-slate-500">м²</div></div><div><strong class="font-mono-num">5–16</strong><div class="text-[10px] text-slate-500">эт</div></div></div>' +
        '      <div class="flex flex-wrap gap-1">' + ld.mustHave.slice(0, 3).map(function (t) { return '<span class="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10.5px] font-semibold">' + S.esc(t) + '</span>'; }).join('') + '</div>' +
        '    </div>' +
        (!safe
          ? '<div class="p-3.5 rounded-2xl bg-white/95 border border-slate-200/80">' + L.renderLeadCallBlock(store, { compact: true }) + '</div>' +
            '<div class="p-3.5 rounded-2xl bg-white/95 border border-slate-200/80 space-y-3">' + L.renderLeadClientBlock(store, opts) + '<div class="pt-2.5 border-t border-slate-100">' + S.renderAgentBlock(store, opts) + '</div></div>'
          : '<div class="p-3.5 rounded-2xl bg-white/95 border border-slate-200/80 space-y-3">' + S.renderAgentBlock(store, opts) + '<button type="button" data-action="copy-text" data-text="' + S.esc(ld.presentationUrl) + '" data-msg="Ссылка на подборку скопирована" class="tap-btn w-full h-9 rounded-xl bg-[#1e40af] text-white text-xs font-bold cursor-pointer">Скопировать ссылку</button></div>') +
        '  </aside>' +
        '  <main class="flex-1 min-w-0 p-4 sm:p-5 space-y-3.5">' +
        L.renderLeadArchivedBanner(store) +
        (safe
          ? '<div data-testid="client-safe-banner" class="glass-surface rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#1e3a8a]"><span class="inline-flex items-center gap-2"><i data-lucide="shield-check" class="w-4 h-4 text-[#1e40af]"></i>Режим клиента: контакты, прозвон и внутренние вкладки скрыты — можно ставить 👍/👎.</span><button type="button" data-action="toggle-client-safe" class="font-bold underline cursor-pointer">Вернуть режим риелтора</button></div>'
          : '') +
        '    <nav class="glass-surface rounded-2xl p-2 flex flex-wrap gap-1.5" aria-label="Разделы заявки">' +
        lTabs.map(function (t) {
          var on = lActive === t.id;
          return '<button type="button" data-action="set-lead-tab" data-tab="' + t.id + '" class="h-8 px-3 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ' + (on ? 'bg-[#1e40af] text-white shadow-sm' : 'text-slate-700 hover:bg-white/80') + '">' + S.esc(t.label) + '</button>';
        }).join('') +
        '    </nav>' +
        '    <div class="glass-surface rounded-2xl p-5 sm:p-6">' + lContent + '</div>' +
        '  </main>' +
        '</div>'
      );
    }

    // ── OBJECT MODE (#904) — Streamlined sticky left passport (165px hero) ──
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var counts = S.getNavCounts(store);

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
      '  <aside class="lg:w-[392px] xl:w-[420px] shrink-0 glass-surface border-b lg:border-b-0 lg:border-r border-slate-200/80 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] lg:overflow-y-auto slim-scroll p-4 space-y-3">' +
      '    <div class="flex items-center justify-between gap-2">' +
      '      <span class="font-mono-num text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-blue-50 text-[#1e40af] border border-blue-200">' + S.esc(data.objectNumber) + ' · Экран 40/60</span>' +
      '      <button type="button" data-action="toggle-client-safe" data-testid="client-safe-toggle" class="tap-btn h-7 px-2.5 rounded-full border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ' + (safe ? 'bg-[#1e40af] border-[#1e40af] text-white' : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50') + '"><i data-lucide="' + (safe ? 'eye' : 'eye-off') + '" class="w-3 h-3"></i><span>' + (safe ? 'Клиент: ВКЛ' : 'Режим клиента') + '</span></button>' +
      '    </div>' +

      '    <div class="rounded-2xl overflow-hidden bg-slate-200 relative h-[165px] shadow-sm">' +
      '      <img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '      <div class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-slate-900 text-[10.5px] font-bold">' + S.esc(deal.badge) + '</div>' +
      '      <div class="absolute bottom-2.5 right-2.5 flex gap-1"><button type="button" data-action="photo-prev" class="w-7 h-7 rounded-full bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-3.5 h-3.5"></i></button><button type="button" data-action="photo-next" class="w-7 h-7 rounded-full bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></button></div>' +
      '    </div>' +
      '    <div class="flex gap-1.5 overflow-x-auto no-scrollbar">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-11 h-7 rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#1e40af]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +

      '    <div class="space-y-0.5"><h1 class="text-sm font-extrabold text-slate-900 leading-snug">' + S.esc(deal.title) + '</h1><p class="text-[11px] text-slate-500">' + S.esc(safe ? (loc.city + ', ' + loc.district) : loc.compactAddress) + ' · м. ' + S.esc(loc.metro) + '</p></div>' +

      '    <div class="p-3 rounded-2xl bg-white/95 border border-slate-200/80 space-y-2">' +
      '      <div class="flex items-center justify-between gap-2"><span class="font-outfit text-2xl font-extrabold text-slate-900">' + S.esc(deal.priceMain) + '</span>' + (!safe ? S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) : '<span class="px-2 py-0.5 rounded-full bg-blue-50 text-[#1e40af] text-[10.5px] font-bold">Актуально</span>') + '</div>' +
      '      <div class="grid grid-cols-4 divide-x divide-slate-200/80 py-1.5 border-y border-slate-100 text-center text-xs"><div><strong class="font-mono-num">2</strong><div class="text-[10px] text-slate-500">комн</div></div><div><strong class="font-mono-num">64</strong><div class="text-[10px] text-slate-500">м²</div></div><div><strong class="font-mono-num">9/18</strong><div class="text-[10px] text-slate-500">эт</div></div><div><strong class="font-mono-num">2021</strong><div class="text-[10px] text-slate-500">год</div></div></div>' +
      S.renderMarketBar(store, opts) +
      '    </div>' +

      (!safe
        ? '<div class="p-3 rounded-2xl bg-white/95 border border-slate-200/80">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
          '<div class="p-3 rounded-2xl bg-white/95 border border-slate-200/80 space-y-2.5">' + S.renderOwnerBlock(store, opts) + '<div class="pt-2.5 border-t border-slate-100">' + S.renderAgentBlock(store, opts) + '</div></div>'
        : '<div class="p-3 rounded-2xl bg-white/95 border border-slate-200/80 space-y-2.5">' + S.renderAgentBlock(store, opts) + '<button type="button" data-action="demo-toast" data-msg="Запрос на просмотр отправлен агенту (демо)" class="tap-btn w-full h-9 rounded-xl bg-[#1e40af] text-white text-xs font-bold cursor-pointer">Записаться на просмотр</button></div>') +
      '  </aside>' +

      '  <main class="flex-1 min-w-0 p-4 sm:p-5 space-y-3.5">' +
      (safe
        ? '<div data-testid="client-safe-banner" class="glass-surface rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#1e3a8a]"><span class="inline-flex items-center gap-2"><i data-lucide="shield-check" class="w-4 h-4 text-[#1e40af]"></i>Режим клиента: телефон владельца, прозвон и внутренние вкладки скрыты.</span><button type="button" data-action="toggle-client-safe" class="font-bold underline cursor-pointer">Вернуть режим риелтора</button></div>'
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
