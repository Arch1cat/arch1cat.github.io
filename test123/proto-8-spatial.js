(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  window.CRM_PROTOS.p8 = function renderProto8(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var owner = data.owners[0];
    var opts = { dark: false, accent: 'sapphire', radius: 'rounded-2xl' };
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var relCount = st.leads.length + st.deals.length + openTasks;

    var tabs = [
      { id: 'detail', label: 'Обзор', icon: 'sparkles' },
      { id: 'relations', label: 'Связи', icon: 'link-2', count: relCount },
      { id: 'feed', label: 'Лента', icon: 'activity', count: st.feed.length },
      { id: 'presentation', label: 'Презентация', icon: 'presentation' },
      { id: 'ads', label: 'Реклама', icon: 'megaphone' },
      { id: 'access', label: 'Доступ', icon: 'shield' }
    ];

    var secondary = S.renderSecondaryTab(store, opts);

    var overviewHtml =
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
      '  <div class="lg:col-span-8 space-y-5">' +
      '    <div class="glass-surface rounded-2xl p-5 sm:p-6 space-y-4">' +
      '      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-slate-200/70">' +
      '        <div><div class="text-[11px] font-semibold text-slate-500">Комнаты</div><div class="font-outfit text-2xl font-bold text-slate-900">2</div></div>' +
      '        <div><div class="text-[11px] font-semibold text-slate-500">Площадь</div><div class="font-outfit text-2xl font-bold text-slate-900">64 <span class="text-xs font-medium text-slate-500">м²</span></div></div>' +
      '        <div><div class="text-[11px] font-semibold text-slate-500">Этаж</div><div class="font-outfit text-2xl font-bold text-slate-900">9 / 18</div></div>' +
      '        <div><div class="text-[11px] font-semibold text-slate-500">Год постройки</div><div class="font-outfit text-2xl font-bold text-slate-900">2021</div></div>' +
      '      </div>' +
      '      <p class="text-[14px] leading-relaxed text-slate-700">' + S.esc(deal.description) + '</p>' +
      '    </div>' +

      '    <div class="glass-surface rounded-2xl p-5 sm:p-6 space-y-4">' +
      '      <div class="flex flex-wrap items-center justify-between gap-2"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-600">Локация и карта</h3><span class="text-xs font-semibold text-[#1e40af]">' + S.esc(loc.shortAddress) + '</span></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-60' })) + S.renderPoiList(store, opts) +
      '    </div>' +

      '    <div class="glass-surface rounded-2xl p-5 sm:p-6 space-y-4"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-600">Характеристики</h3>' + S.renderSpecsGroups(store, Object.assign({}, opts, { tabbed: true })) + '</div>' +
      '    <div class="glass-surface rounded-2xl p-5 sm:p-6 space-y-4"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-600">Удобства и документы</h3>' + S.renderAmenitiesBlock(store, opts) + '<div class="pt-4 border-t border-slate-200/70">' + S.renderDocumentsBlock(store, opts) + '</div>' + S.renderAuditFooter(store, opts) + '</div>' +
      '  </div>' +

      '  <div class="lg:col-span-4 space-y-5">' +
      '    <div class="glass-surface rounded-2xl p-5 space-y-4">' + S.renderMarketBar(store, opts) + '<div class="pt-3 border-t border-slate-200/70">' + S.renderCallCheckBlock(store, opts) + '</div></div>' +
      '    <div class="glass-surface rounded-2xl p-5 space-y-4">' + S.renderOwnerBlock(store, opts) + '<div class="pt-3 border-t border-slate-200/70">' + S.renderAgentBlock(store, opts) + '</div></div>' +
      '    <div class="glass-surface rounded-2xl p-5">' + S.renderViewsWidget(store, opts) + '</div>' +
      '  </div>' +
      '</div>';

    return (
      '<div class="font-manrope theme-sapphire min-h-[calc(100vh-48px)] pb-16" style="background:linear-gradient(180deg,#e4ecf5 0%,#f2f6fb 48%,#e9eff7 100%)">' +
      '  <section class="relative w-full h-[320px] sm:h-[380px] overflow-hidden bg-slate-900">' +
      '    <img src="' + S.esc(activePhoto.url) + '" alt="' + S.esc(activePhoto.caption) + '" class="w-full h-full object-cover" />' +
      '    <div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-slate-950/25"></div>' +
      '    <div class="absolute top-4 right-4 flex items-center gap-1.5">' +
      '      <button type="button" data-action="photo-prev" aria-label="Назад" class="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/20 flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-4 h-4"></i></button>' +
      '      <button type="button" data-action="photo-next" aria-label="Вперёд" class="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/20 flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-4 h-4"></i></button>' +
      '      <button type="button" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="h-9 px-3 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/20 text-xs font-mono-num font-bold cursor-pointer">' + (st.activePhotoIdx + 1) + ' / ' + photos.length + '</button>' +
      '    </div>' +
      '    <div class="absolute inset-x-0 bottom-14 sm:bottom-16 max-w-6xl mx-auto px-4 sm:px-6 text-white space-y-2">' +
      '      <div class="flex flex-wrap items-center gap-2"><span class="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold border border-white/25">' + S.esc(data.objectNumber) + ' · ' + S.esc(deal.badge) + '</span><span class="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-semibold">м. ' + S.esc(loc.metro) + ' · 6 мин</span><span class="px-2.5 py-0.5 rounded-full bg-emerald-500/25 border border-emerald-300/35 text-emerald-100 text-[11px] font-semibold">Генератор</span></div>' +
      '      <h1 class="font-outfit text-2xl sm:text-4xl font-bold tracking-tight max-w-3xl leading-[1.1] drop-shadow">' + S.esc(deal.title) + '</h1>' +
      '      <div class="flex flex-wrap items-baseline gap-3"><span class="font-outfit text-2xl sm:text-3xl font-extrabold tabular-nums">' + S.esc(deal.priceMain) + '</span>' + (deal.priceSuffix ? '<span class="text-sm text-white/80">' + S.esc(deal.priceSuffix) + '</span>' : '') + '<span class="text-xs font-mono-num text-white/80">' + S.esc(deal.pricePerM2) + ' · ' + deal.conversions.map(function (c) { return S.esc(c.value); }).join(' · ') + '</span></div>' +
      '    </div>' +
      '  </section>' +

      '  <div class="max-w-6xl mx-auto px-4 sm:px-6 -mt-9 relative z-20 space-y-5">' +
      '    <div class="glass-surface rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2.5">' +
      '      <div class="flex items-center gap-2 flex-wrap">' +
      S.renderStageDropdown(store, { dark: false, align: 'left', compact: true }) +
      '        <button type="button" data-action="demo-toast" data-msg="Звонок владельцу ' + S.esc(owner.name) + ' (демо)" class="h-8 px-3 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-800 inline-flex items-center gap-1.5 cursor-pointer"><i data-lucide="phone" class="w-3.5 h-3.5 text-emerald-600"></i><span>' + S.esc(owner.phone) + '</span></button>' +
      '      </div>' +
      '      <div class="flex items-center gap-1.5 flex-wrap">' +
      '        <button type="button" data-action="copy-link" class="h-8 px-3 rounded-lg bg-[#1e40af] hover:bg-[#1e3a8a] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"><i data-lucide="share-2" class="w-3.5 h-3.5"></i><span>Поделиться</span></button>' +
      '        <button type="button" data-action="toggle-favorite" aria-label="Избранное" class="h-8 w-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center cursor-pointer ' + (st.isFavorite ? 'text-amber-500' : 'text-slate-500') + '"><i data-lucide="star" class="w-4 h-4 ' + (st.isFavorite ? 'fill-amber-400' : '') + '"></i></button>' +
      S.renderActionsMenu(store, { dark: false }) +
      '      </div>' +
      '    </div>' +

      '    <div class="flex justify-center">' +
      '      <nav class="glass-surface rounded-full p-1 inline-flex items-center gap-0.5 overflow-x-auto no-scrollbar max-w-full">' +
      tabs.map(function (tb) {
        var on = st.activeTab === tb.id;
        return '<button type="button" data-action="set-tab" data-tab="' + tb.id + '" class="h-8 px-3.5 rounded-full inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition ' + (on ? 'bg-[#1e40af] text-white shadow' : 'text-slate-700 hover:bg-white/70') + '"><i data-lucide="' + tb.icon + '" class="w-3.5 h-3.5"></i><span>' + tb.label + '</span>' + (tb.count != null ? '<span class="font-mono-num text-[10px] opacity-80">' + tb.count + '</span>' : '') + '</button>';
      }).join('') +
      '      </nav>' +
      '    </div>' +

      (secondary !== null ? '<div class="glass-surface rounded-2xl p-5 sm:p-6">' + secondary + '</div>' : overviewHtml) +
      '  </div>' +
      '</div>'
    );
  };
})();
