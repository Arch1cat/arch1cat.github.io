(function () {
  'use strict';

  var S = window.CRM_SHARED;
  var L = window.CRM_LEAD_UI;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 01 · Yotei Command (Light 3-Column Cockpit: Left Grouped Menu + Right Sticky Action Rail)
  window.CRM_PROTOS.p1 = function renderProto01(store) {
    var st = store.getState();
    var opts = { dark: false, accent: 'blue', radius: 'rounded-xl' };

    if (st.entity === 'lead' && L) {
      var ld = store.getLeadData();
      var lStage = store.getLeadStage();
      var lSec = L.renderLeadSecondaryTab(store, opts);
      var lTitles = L.getLeadTabTitles();
      var primary = ld.clients[0];

      var leadSummary =
        '<div class="space-y-4">' +
        L.renderLeadArchivedBanner(store) +
        '  <div class="bezel-shell"><div class="bezel-core p-4 space-y-3">' +
        '    <div class="flex items-center justify-between gap-2"><span class="text-xs font-bold text-slate-500">Воронка заявки (8 шагов)</span><span class="font-mono-num text-[11px] font-bold text-[#043f88]">' + (store.getLeadStageIndex() + 1) + ' / ' + ld.stages.length + '</span></div>' +
        L.renderLeadFunnelBar(store, opts) +
        '  </div></div>' +
        '  <div class="bezel-shell"><div class="bezel-core p-5">' + L.renderLeadBriefSummary(store, opts) + '</div></div>' +
        '  <div class="surface-card p-4 sm:p-5">' + L.renderLeadShortlistPreview(store, opts, 3) + '</div>' +
        '  <div class="surface-card p-4 space-y-2.5">' +
        '    <div class="flex items-center justify-between gap-2"><span class="text-xs font-extrabold text-slate-800">Зона поиска · ' + S.esc(ld.district) + '</span><button type="button" data-action="set-lead-tab" data-tab="lead_location" class="text-[11.5px] font-bold text-[#043f88] hover:underline cursor-pointer">Карта поиска →</button></div>' +
        L.renderLeadSearchMap(store, Object.assign({}, opts, { heightClass: 'h-48' })) +
        '  </div>' +
        '</div>';

      var leadRightRail =
        '<aside class="w-full xl:w-[316px] shrink-0 bg-white border-t xl:border-t-0 xl:border-l border-slate-200/90 xl:sticky xl:top-12 xl:h-[calc(100vh-48px)] xl:overflow-y-auto slim-scroll p-4 space-y-4">' +
        '  <div class="space-y-2.5">' +
        '    <div class="flex items-center justify-between gap-2"><span class="font-mono-num text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-[#043f88]">' + S.esc(ld.number) + '</span>' + L.renderLeadStageDropdown(store, { align: 'right', compact: true }) + '</div>' +
        '    <div><div class="text-[11px] font-semibold text-slate-500">Бюджет клиента</div>' +
        '      <div class="text-2xl font-extrabold font-mono-num text-slate-900 mt-0.5 leading-tight">' + S.esc(ld.budgetShort) + '</div>' +
        '      <div class="text-[11px] font-mono-num text-slate-500 mt-0.5">' + S.esc(ld.budgetLabel) + ' · ' + S.esc(ld.budgetUsd) + '</div></div>' +
        '  </div>' +
        '  <div class="pt-3.5 border-t border-slate-100">' + L.renderLeadCallBlock(store, { compact: true }) + '</div>' +
        '  <div class="pt-3.5 border-t border-slate-100">' + L.renderLeadClientBlock(store, opts) + '</div>' +
        '  <div class="pt-3.5 border-t border-slate-100 space-y-2">' +
        '    <button type="button" data-action="set-lead-tab" data-tab="lead_matches" class="tap-btn w-full h-9 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="sparkles" class="w-3.5 h-3.5"></i><span>Подбор объектов (' + st.leadMatches.length + ')</span></button>' +
        '    <button type="button" data-action="open-property-from-lead" class="tap-btn w-full h-9 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="building-2" class="w-3.5 h-3.5 text-[#043f88]"></i><span>Перейти к объекту #904 →</span></button>' +
        '  </div>' +
        '</aside>';

      return (
        '<div class="font-onest theme-blue bg-[#f3f6fb] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
        '  <aside class="lg:w-[238px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200/90 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-2 overflow-y-auto slim-scroll">' +
        '    <div class="flex lg:flex-col gap-2 w-full">' +
        '      <div class="hidden lg:flex items-center gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-200/80">' +
        '        <div class="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-[#043f88] text-xs font-extrabold flex items-center justify-center shrink-0">' + S.esc(primary.initials) + '</div>' +
        '        <div class="min-w-0"><div class="text-xs font-extrabold text-slate-900 truncate">' + S.esc(primary.name) + '</div><div class="text-[10.5px] font-semibold text-slate-500 flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full" style="background:' + lStage.color + '"></span><span class="truncate">Заявка ' + S.esc(ld.shortNumber) + '</span></div></div>' +
        '      </div>' +
        L.renderLeadGroupedNav(store, { accent: 'blue', navStyle: 'soft' }) +
        '    </div>' +
        '    <div class="hidden lg:block pt-2.5 border-t border-slate-100">' +
        '      <button type="button" data-action="toggle-cmd-palette" class="w-full h-8 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 text-[11.5px] font-semibold flex items-center justify-between px-2.5 cursor-pointer"><span>Быстрый переход</span><kbd class="font-mono-num text-[10px]">⌘K</kbd></button>' +
        '    </div>' +
        '  </aside>' +
        '  <div class="flex-1 min-w-0 flex flex-col xl:flex-row">' +
        '    <main class="flex-1 min-w-0 p-4 sm:p-5 space-y-4">' +
        '      <header class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/80">' +
        '        <div class="min-w-0 flex-1">' +
        '          <div class="text-[11px] font-bold text-[#043f88]">' + S.esc(lTitles[st.leadTab] || 'Сводка заявки') + ' · ' + S.esc(ld.number) + '</div>' +
        '          <h1 class="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight truncate">' + S.esc(ld.title) + '</h1>' +
        '        </div>' +
        '        <div class="flex items-center gap-1.5 shrink-0">' + L.renderLeadActionsMenu(store, opts) + '</div>' +
        '      </header>' +
        (lSec !== null ? '<div class="space-y-4">' + L.renderLeadArchivedBanner(store) + '<div class="surface-card p-5">' + lSec + '</div></div>' : leadSummary) +
        '    </main>' +
        leadRightRail +
        '  </div>' +
        '</div>'
      );
    }

    // ── OBJECT MODE (#904) ──
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var stage = store.getStage();
    var topLead = st.leads[0];
    var secondary = S.renderSecondaryTab(store, opts);

    var navTitles = {
      detail: 'Сводка объекта',
      info: 'Об объекте',
      media: 'Медиа и файлы',
      location: 'Локация и аналоги',
      contacts: 'Контакты и прозвон',
      relations: 'Связи и сделки',
      feed: 'Лента событий',
      presentation: 'PDF-презентация',
      ads: 'Реклама и аналитика',
      access: 'Доступ и история'
    };

    var summaryHtml =
      '<div class="space-y-4">' +
      '  <div class="bezel-shell">' +
      '    <div class="bezel-core overflow-hidden">' +
      '      <div class="relative h-[195px] sm:h-[220px] bg-slate-200 group">' +
      '        <img src="' + S.esc(activePhoto.url) + '" alt="' + S.esc(activePhoto.caption) + '" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in transition duration-500 group-hover:scale-[1.02]" />' +
      '        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/20 pointer-events-none"></div>' +
      '        <div class="absolute top-3 left-3 flex items-center gap-1.5">' +
      '          <span class="px-2.5 py-1 rounded-lg bg-white/95 text-slate-900 text-[11px] font-bold shadow-sm">' + S.esc(deal.badge) + '</span>' +
      '          <span class="px-2 py-1 rounded-lg bg-slate-950/75 text-white text-[11px] font-bold inline-flex items-center gap-1"><i data-lucide="video" class="w-3 h-3"></i>' + S.esc(data.videoDuration) + '</span>' +
      '        </div>' +
      '        <div class="absolute top-3 right-3 flex gap-1.5">' +
      '          <button type="button" data-action="photo-prev" aria-label="Назад" class="w-8 h-8 rounded-lg bg-white/90 hover:bg-white text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-4 h-4"></i></button>' +
      '          <button type="button" data-action="photo-next" aria-label="Вперёд" class="w-8 h-8 rounded-lg bg-white/90 hover:bg-white text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-4 h-4"></i></button>' +
      '        </div>' +
      '        <div class="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">' +
      '          <span class="text-xs font-semibold truncate">' + S.esc(activePhoto.caption) + '</span>' +
      '          <button type="button" data-action="set-tab" data-tab="media" class="px-2.5 py-1 rounded-lg bg-white/90 hover:bg-white text-slate-900 text-[11px] font-mono-num font-bold shrink-0 cursor-pointer">Все ' + photos.length + ' фото →</button>' +
      '        </div>' +
      '      </div>' +
      '      <div class="p-2.5 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70 border-t border-slate-200/70">' +
      '        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">' +
      photos.map(function (p, i) {
        return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-14 h-9 rounded-lg overflow-hidden border-2 transition cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#043f88]' : 'border-transparent opacity-65 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>';
      }).join('') +
      '        </div>' +
      '        <button type="button" data-action="set-tab" data-tab="media" class="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-[#043f88] hover:underline cursor-pointer"><span>Медиа и документы</span><i data-lucide="arrow-right" class="w-3 h-3"></i></button>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +

      '  <div class="spec-strip">' +
      [
        { l: 'Комнат', v: '2', s: 'раздельная' },
        { l: 'Площадь', v: '64 м²', s: '36 / 14 м²' },
        { l: 'Этаж', v: '9 / 18', s: '2 лифта' },
        { l: 'Потолки', v: '2.85 м', s: 'дом 2021' }
      ].map(function (k) {
        return '<div><div class="text-[11px] font-medium text-slate-500">' + k.l + '</div><div class="text-lg font-extrabold font-mono-num text-slate-900 mt-0.5">' + k.v + '</div><div class="text-[10.5px] text-slate-400">' + k.s + '</div></div>';
      }).join('') +
      '  </div>' +

      '  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
      '    <div class="surface-card p-4 space-y-3">' +
      '      <div class="flex items-center justify-between"><span class="text-xs font-extrabold text-slate-800">Ключевое об объекте</span><button type="button" data-action="set-tab" data-tab="info" class="text-[11px] font-bold text-[#043f88] hover:underline cursor-pointer">Все 27 параметров →</button></div>' +
      '      <div class="flex flex-wrap gap-1.5 text-[11px] font-semibold">' +
      '        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800"><i data-lucide="zap" class="w-3 h-3"></i>Генератор</span>' +
      '        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-[#043f88]"><i data-lucide="shield-check" class="w-3 h-3"></i>Укрытие</span>' +
      '        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700"><i data-lucide="paw-print" class="w-3 h-3"></i>С питомцами</span>' +
      '        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700"><i data-lucide="wifi" class="w-3 h-3"></i>GPON</span>' +
      '      </div>' +
      '      <div class="pt-2 border-t border-slate-100 text-xs text-slate-600 flex items-center gap-2"><i data-lucide="key-round" class="w-3.5 h-3.5 text-[#043f88] shrink-0"></i><span class="truncate">' + S.esc(data.keysAndViewing.keysLocation) + '</span></div>' +
      '    </div>' +

      '    <div class="surface-card p-4 space-y-3">' +
      '      <div class="flex items-center justify-between"><span class="text-xs font-extrabold text-slate-800">Ближайший показ и заявка</span><button type="button" data-action="set-tab" data-tab="relations" class="text-[11px] font-bold text-[#043f88] hover:underline cursor-pointer">Все заявки (' + st.leads.length + ') →</button></div>' +
      '      <div class="flex items-center justify-between gap-3">' +
      '        <div class="flex items-center gap-3 min-w-0">' + S.renderMatchRing(topLead.match, opts) + '<div class="min-w-0"><div class="text-xs font-extrabold text-slate-900 truncate">' + S.esc(topLead.name) + '</div><div class="text-[11px] text-slate-500">Завтра, 14:00 · Сделка #D-418</div></div></div>' +
      '        <button type="button" data-action="open-lead-from-property" class="tap-btn h-8 px-3 rounded-lg bg-[#043f88] text-white text-[11px] font-bold shrink-0 cursor-pointer">Заявка #312</button>' +
      '      </div>' +
      '      <div class="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between"><span>Совпадение: бюджет, Печерск, генератор</span><span class="font-mono-num font-bold text-emerald-700">' + S.esc(topLead.budget) + '</span></div>' +
      '    </div>' +
      '  </div>' +

      '  <div class="surface-card p-4 space-y-2.5">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-extrabold text-slate-800">Локация · м. ' + S.esc(loc.metro) + ' (' + S.esc(loc.metroWalk) + ')</span><button type="button" data-action="set-tab" data-tab="location" class="text-[11px] font-bold text-[#043f88] hover:underline cursor-pointer">Карта и аналоги ЖК →</button></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-40' })) +
      '  </div>' +
      '</div>';

    var rightRail =
      '<aside class="w-full xl:w-[316px] shrink-0 bg-white border-t xl:border-t-0 xl:border-l border-slate-200/90 xl:sticky xl:top-12 xl:h-[calc(100vh-48px)] xl:overflow-y-auto slim-scroll p-4 space-y-4">' +
      '  <div class="space-y-3">' +
      '    <div class="flex items-center justify-between gap-2"><span class="font-mono-num text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-[#043f88]">' + S.esc(data.objectNumber) + '</span>' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + '</div>' +
      '    <div><div class="text-[11px] font-semibold text-slate-500">Стоимость аренды</div>' +
      '      <div class="flex items-baseline gap-2 flex-wrap mt-0.5"><span class="text-2xl font-extrabold font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</span><span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span></div>' +
      '      <div class="flex flex-wrap gap-1.5 mt-2 text-[11px] font-mono-num"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-bold">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (c) { return '<span class="px-2 py-0.5 rounded border border-slate-200 text-slate-600">' + S.esc(c.value) + '</span>'; }).join('') + '</div></div>' +
      S.renderMarketBar(store, opts) +
      '  </div>' +
      '  <div class="pt-3.5 border-t border-slate-100">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
      '  <div class="pt-3.5 border-t border-slate-100">' + S.renderOwnerBlock(store, opts) + '</div>' +
      '  <div class="pt-3.5 border-t border-slate-100 space-y-2">' +
      '    <button type="button" data-action="copy-link" class="tap-btn w-full h-9 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="link-2" class="w-3.5 h-3.5 text-[#043f88]"></i><span>Скопировать ссылку</span></button>' +
      '    <button type="button" data-action="demo-toast" data-msg="Открыт редактор #904 (демо)" class="tap-btn w-full h-9 rounded-xl bg-[#043f88] hover:bg-[#03326c] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="pencil" class="w-3.5 h-3.5"></i><span>Редактировать объект</span></button>' +
      '  </div>' +
      '</aside>';

    return (
      '<div class="font-onest theme-blue bg-[#f3f6fb] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <aside class="lg:w-[238px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200/90 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-2 overflow-y-auto slim-scroll">' +
      '    <div class="flex lg:flex-col gap-2 w-full">' +
      '      <div class="hidden lg:flex items-center gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-200/80">' +
      '        <img src="' + S.esc(cover.url) + '" alt="" class="w-11 h-9 rounded-lg object-cover shrink-0" />' +
      '        <div class="min-w-0"><div class="text-xs font-extrabold text-slate-900 truncate">Объект ' + S.esc(data.objectNumber) + '</div><div class="text-[10.5px] font-semibold text-slate-500 flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full" style="background:' + stage.color + '"></span><span class="truncate">' + S.esc(stage.label) + '</span></div></div>' +
      '      </div>' +
      S.renderGroupedNav(store, { accent: 'blue', navStyle: 'soft' }) +
      '    </div>' +
      '    <div class="hidden lg:block pt-2.5 border-t border-slate-100">' +
      '      <button type="button" data-action="toggle-cmd-palette" class="w-full h-8 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 text-[11.5px] font-semibold flex items-center justify-between px-2.5 cursor-pointer"><span>Быстрый переход</span><kbd class="font-mono-num text-[10px]">⌘K</kbd></button>' +
      '    </div>' +
      '  </aside>' +
      '  <div class="flex-1 min-w-0 flex flex-col xl:flex-row">' +
      '    <main class="flex-1 min-w-0 p-4 sm:p-5 space-y-4">' +
      '      <header class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/80">' +
      '        <div class="min-w-0 flex-1">' +
      '          <div class="text-[11px] font-bold text-[#043f88]">' + S.esc(navTitles[st.activeTab] || 'Сводка') + '</div>' +
      '          <h1 class="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight truncate">' + S.esc(deal.title) + '</h1>' +
      '        </div>' +
      '        <div class="flex items-center gap-1.5 shrink-0">' +
      '          <button type="button" data-action="toggle-favorite" aria-label="Избранное" class="h-8 w-8 rounded-lg border ' + (st.isFavorite ? 'border-amber-300 bg-amber-50 text-amber-600' : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50') + ' flex items-center justify-center cursor-pointer"><i data-lucide="star" class="w-4 h-4 ' + (st.isFavorite ? 'fill-amber-500' : '') + '"></i></button>' +
      S.renderActionsMenu(store, { dark: false }) +
      '        </div>' +
      '      </header>' +
      (secondary !== null ? '<div class="surface-card p-5">' + secondary + '</div>' : summaryHtml) +
      '    </main>' +
      rightRail +
      '  </div>' +
      '</div>'
    );
  };
})();
