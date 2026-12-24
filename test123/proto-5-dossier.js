(function () {
  'use strict';

  var S = window.CRM_SHARED;

  window.CRM_PROTOS = window.CRM_PROTOS || {};

  window.CRM_PROTOS.p5 = function renderProto5(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var owner = data.owners[0];
    var agent = store.getAgent();
    var safe = !!st.clientSafe;
    var opts = { dark: false, accent: 'teal', radius: 'rounded-xl' };

    var relCount = st.leads.length + st.deals.length + st.tasks.filter(function (t) { return !t.done; }).length;
    var tabs = safe
      ? [
          { id: 'detail', label: 'Досье объекта', icon: 'file-text' },
          { id: 'presentation', label: 'Презентация', icon: 'presentation' }
        ]
      : [
          { id: 'detail', label: 'Досье', icon: 'file-text' },
          { id: 'feed', label: 'Лента', icon: 'activity', count: st.feed.length },
          { id: 'relations', label: 'Связи', icon: 'link-2', count: relCount },
          { id: 'presentation', label: 'Презентация', icon: 'presentation' },
          { id: 'ads', label: 'Реклама', icon: 'megaphone' },
          { id: 'access', label: 'Доступ', icon: 'shield' }
        ];

    var activeTab = safe && st.activeTab !== 'presentation' ? 'detail' : st.activeTab;
    var secondary = activeTab === 'detail' ? null : S.renderSecondaryTab(store, opts);

    var safeBanner = safe
      ? '<div data-testid="client-safe-banner" class="bg-teal-50 border border-teal-200 text-teal-900 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">' +
        '  <span class="inline-flex items-center gap-2"><i data-lucide="shield-check" class="w-4 h-4 text-[#0f766e]"></i>Режим показа клиенту: телефон владельца, история прозвонов и внутренние заметки скрыты.</span>' +
        '  <button type="button" data-action="toggle-client-safe" class="text-[#0f766e] font-extrabold underline cursor-pointer">Вернуть режим риелтора</button>' +
        '</div>'
      : '';

    var realtorStrip = !safe
      ? '<section class="bg-[#f5f7f8] border border-[#e4e8ec] rounded-xl p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">' +
        '  <div class="lg:col-span-4 space-y-1.5 lg:pr-4 lg:border-r border-[#dce1e7]">' +
        '    <div class="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">Владелец</div>' +
        '    <div class="flex items-center justify-between gap-2">' +
        '      <div class="min-w-0"><div class="text-xs font-extrabold text-slate-900 truncate">' + S.esc(owner.name) + '</div>' +
        '      <div class="text-xs font-mono-num font-bold text-slate-700">' + S.esc(owner.phone) + '</div></div>' +
        S.renderMessengerIcons(owner.phone, { dark: false }) +
        '    </div>' +
        '  </div>' +
        '  <div class="lg:col-span-4 lg:px-4 lg:border-r border-[#dce1e7]">' +
        S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) +
        '  </div>' +
        '  <div class="lg:col-span-4 space-y-1.5 lg:pl-2">' +
        S.renderAgentBlock(store, opts) +
        '  </div>' +
        '</section>'
      : '';

    var dossierContent =
      '<div class="space-y-10">' +
      '  <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">' +
      '    <div class="lg:col-span-4 space-y-2">' +
      '      <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Об объекте</h3>' +
      '      <p class="text-[11.5px] text-slate-400">Ключевое описание для показа и публикации.</p>' +
      '    </div>' +
      '    <div class="lg:col-span-8">' +
      '      <p class="text-[15px] leading-relaxed text-slate-800 max-w-[65ch]">' + S.esc(deal.description) + '</p>' +
      '    </div>' +
      '  </section>' +

      '  <section class="pt-8 border-t border-[#e4e8ec] space-y-5">' +
      '    <div class="flex items-baseline justify-between gap-2">' +
      '      <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Паспорт характеристик</h3>' +
      '      <span class="text-[11px] font-mono-num text-slate-400">Объект ' + S.esc(data.objectNumber) + '</span>' +
      '    </div>' +
      S.renderSpecsGroups(store, Object.assign({}, opts, { flat: true })) +
      '  </section>' +

      '  <section class="pt-8 border-t border-[#e4e8ec] space-y-4">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2">' +
      '      <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Локация и инфраструктура</h3>' +
      '      <span class="text-xs font-semibold text-slate-700">' + S.esc(safe ? (loc.city + ', ' + loc.district + ' (дом скрыт в режиме клиента)') : loc.shortAddress) + '</span>' +
      '    </div>' +
      '    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
      '      <div class="lg:col-span-7">' + S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-64' })) + '</div>' +
      '      <div class="lg:col-span-5">' + S.renderPoiList(store, opts) + '</div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="pt-8 border-t border-[#e4e8ec] space-y-4">' +
      '    <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Удобства и автономность</h3>' +
      S.renderAmenitiesBlock(store, opts) +
      '  </section>' +

      (!safe
        ? '  <section class="pt-8 border-t border-[#e4e8ec] space-y-4">' +
          '    <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Документы и аналитика</h3>' +
          '    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
          '      <div class="lg:col-span-7">' + S.renderDocumentsBlock(store, opts) + '</div>' +
          '      <div class="lg:col-span-5 bg-[#f5f7f8] border border-[#e4e8ec] rounded-xl p-4">' + S.renderViewsWidget(store, opts) + '</div>' +
          '    </div>' +
          '  </section>' +
          S.renderAuditFooter(store, opts)
        : '  <div class="pt-6 border-t border-[#e4e8ec] flex flex-wrap items-center justify-between gap-3 text-xs">' +
          '    <div><span class="text-slate-500">Ваш консультант:</span> <strong class="text-slate-900">' + S.esc(agent.name) + '</strong></div>' +
          '    <span class="font-mono-num font-bold text-[#0f766e]">' + S.esc(agent.phone) + '</span>' +
          '  </div>') +
      '</div>';

    return (
      '<div class="font-manrope theme-teal bg-white text-[#111827] min-h-[calc(100vh-48px)] pb-16">' +
      '  <header class="bg-white/95 backdrop-blur-md border-b border-[#e4e8ec] sticky top-12 z-30">' +
      '    <div class="max-w-6xl mx-auto px-4 sm:px-6 min-h-[56px] py-2 flex flex-wrap items-center justify-between gap-3">' +
      '      <div class="flex items-center gap-2.5">' +
      '        <button type="button" data-action="demo-toast" data-msg="Возврат к списку объектов (демо)" class="w-8 h-8 rounded-lg border border-[#e4e8ec] hover:bg-slate-50 text-slate-600 flex items-center justify-center cursor-pointer"><i data-lucide="arrow-left" class="w-4 h-4"></i></button>' +
      '        <span class="font-mono-num text-xs font-bold text-slate-500">' + S.esc(data.objectNumber) + '</span>' +
      (!safe ? S.renderStageDropdown(store, { dark: false, align: 'left', compact: true }) : '<span class="px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 text-[#0f766e] text-xs font-bold">Публичное досье</span>') +
      '      </div>' +
      '      <div class="flex items-center gap-2 flex-wrap">' +
      '        <button type="button" data-action="toggle-client-safe" data-testid="client-safe-toggle" ' +
      '        class="tap-btn h-8 px-3 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition ' +
      (safe ? 'bg-[#0f766e] border-[#0f766e] text-white' : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50') + '">' +
      '          <i data-lucide="' + (safe ? 'eye' : 'eye-off') + '" class="w-3.5 h-3.5"></i>' +
      '          <span>' + (safe ? 'Режим клиента: ВКЛ' : 'Режим клиента') + '</span>' +
      '        </button>' +
      '        <button type="button" data-action="copy-link" class="tap-btn h-8 px-3 rounded-lg border border-[#e4e8ec] bg-[#f5f7f8] hover:bg-slate-100 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"><i data-lucide="link-2" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Ссылка</span></button>' +
      (!safe
        ? '<button type="button" data-action="demo-toast" data-msg="Редактирование объекта #904 (демо)" class="tap-btn h-8 px-3 rounded-lg bg-[#0f766e] hover:bg-[#0d625b] text-white text-xs font-bold cursor-pointer hidden sm:inline-flex items-center gap-1.5"><i data-lucide="pencil" class="w-3.5 h-3.5"></i><span>Ред.</span></button>' +
          S.renderActionsMenu(store, { dark: false })
        : '') +
      '      </div>' +
      '    </div>' +
      '  </header>' +

      '  <div class="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">' +
      safeBanner +

      '    <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">' +
      '      <div class="lg:col-span-6 space-y-5">' +
      '        <div class="flex flex-wrap items-center gap-2">' +
      '          <span class="px-2.5 py-1 rounded-full bg-teal-50 text-[#0f766e] border border-teal-200 text-[11px] font-bold">' + S.esc(deal.badge) + '</span>' +
      '          <span class="text-xs font-medium text-slate-500">ЖК «Парковый Квартал»</span>' +
      '        </div>' +
      '        <h1 class="text-2xl sm:text-[32px] font-extrabold tracking-tight leading-[1.15] text-[#111827]">' + S.esc(deal.title) + '</h1>' +
      '        <p class="text-sm text-slate-600 flex items-center gap-2 flex-wrap"><i data-lucide="map-pin" class="w-4 h-4 text-[#0f766e] shrink-0"></i><span>' + S.esc(loc.city + ', ' + loc.district) + '</span><span class="text-slate-300">·</span><span class="inline-flex items-center gap-1 text-slate-700 font-semibold"><i data-lucide="train-front" class="w-3.5 h-3.5 text-[#0f766e]"></i>м. ' + S.esc(loc.metro) + ' (6 мин)</span></p>' +
      '        <div class="pt-4 border-t border-[#e4e8ec] flex flex-wrap items-baseline gap-x-4 gap-y-2">' +
      '          <span class="text-3xl font-extrabold font-mono-num tracking-tight text-[#111827]">' + S.esc(deal.priceMain) + '</span>' +
      (deal.priceSuffix ? '<span class="text-sm font-medium text-slate-500">' + S.esc(deal.priceSuffix) + '</span>' : '') +
      '          <span class="text-xs font-mono-num font-bold text-[#0f766e] bg-teal-50 px-2 py-0.5 rounded-md">' + S.esc(deal.pricePerM2) + '</span>' +
      '          <span class="text-xs font-mono-num text-slate-500">' + deal.conversions.map(function (c) { return S.esc(c.value); }).join(' · ') + '</span>' +
      '        </div>' +
      '        <div class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-slate-800">' +
      '          <span>2 комнаты</span><span class="text-slate-300">/</span><span>64 / 36 / 14 м²</span><span class="text-slate-300">/</span><span>9 / 18 этаж</span><span class="text-slate-300">/</span><span>2021 г.</span>' +
      '        </div>' +
      '      </div>' +

      '      <div class="lg:col-span-6 space-y-2.5">' +
      '        <div class="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 group">' +
      '          <img src="' + S.esc(activePhoto.url) + '" alt="' + S.esc(activePhoto.caption) + '" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in transition duration-500 group-hover:scale-[1.02]" />' +
      '          <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between">' +
      '            <span class="px-2.5 py-1 rounded-lg bg-slate-950/65 backdrop-blur-md text-white text-[11px] font-mono-num font-bold">' + (st.activePhotoIdx + 1) + ' / ' + photos.length + '</span>' +
      '            <div class="flex items-center gap-1.5">' +
      '              <button type="button" data-action="photo-prev" aria-label="Предыдущее" class="w-8 h-8 rounded-lg bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow cursor-pointer"><i data-lucide="chevron-left" class="w-4 h-4"></i></button>' +
      '              <button type="button" data-action="photo-next" aria-label="Следующее" class="w-8 h-8 rounded-lg bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow cursor-pointer"><i data-lucide="chevron-right" class="w-4 h-4"></i></button>' +
      '            </div>' +
      '          </div>' +
      '        </div>' +
      '        <div class="grid grid-cols-6 gap-2">' +
      photos.map(function (p, i) {
        return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="aspect-[4/3] rounded-lg overflow-hidden border-2 transition cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#0f766e]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>';
      }).join('') +
      '        </div>' +
      '      </div>' +
      '    </section>' +

      realtorStrip +

      '    <nav class="flex items-center gap-2 border-b border-[#e4e8ec] overflow-x-auto no-scrollbar">' +
      tabs.map(function (tb) {
        var on = activeTab === tb.id;
        return (
          '<button type="button" data-action="set-tab" data-tab="' + tb.id + '" ' +
          'class="relative h-11 px-3 inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition ' +
          (on ? 'text-[#0f766e]' : 'text-slate-500 hover:text-slate-900') + '">' +
          '<i data-lucide="' + tb.icon + '" class="w-3.5 h-3.5"></i><span>' + tb.label + '</span>' +
          (tb.count != null ? '<span class="font-mono-num text-[10.5px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">' + tb.count + '</span>' : '') +
          (on ? '<span class="absolute bottom-0 left-1 right-1 h-0.5 bg-[#0f766e]"></span>' : '') +
          '</button>'
        );
      }).join('') +
      '    </nav>' +

      '    <div>' + (secondary !== null ? secondary : dossierContent) + '</div>' +
      '  </div>' +
      '</div>'
    );
  };
})();
