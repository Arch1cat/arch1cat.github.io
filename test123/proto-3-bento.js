(function () {
  'use strict';

  var S = window.CRM_SHARED;

  window.CRM_PROTOS = window.CRM_PROTOS || {};

  window.CRM_PROTOS.p3 = function renderProto3(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var stageIdx = store.getStageIndex();
    var stage = store.getStage();
    var activeAdsCount = st.ads.filter(function (a) { return a.enabled; }).length;
    var opts = { dark: false, accent: 'blue', radius: 'rounded-2xl' };

    var relCount = st.leads.length + st.deals.length + st.tasks.filter(function (t) { return !t.done; }).length;
    var tabs = [
      { id: 'detail', label: 'Обзор', icon: 'layout-grid' },
      { id: 'feed', label: 'Лента', icon: 'activity', count: st.feed.length },
      { id: 'relations', label: 'Связи', icon: 'link-2', count: relCount },
      { id: 'presentation', label: 'Презентация', icon: 'presentation' },
      { id: 'ads', label: 'Реклама', icon: 'megaphone', count: activeAdsCount },
      { id: 'access', label: 'Доступ', icon: 'shield' }
    ];

    var secondary = S.renderSecondaryTab(store, opts);

    var quickMetrics = [
      { label: 'Комнат', val: '2', icon: 'door-closed' },
      { label: 'Общая', val: '64 м²', icon: 'maximize-2' },
      { label: 'Кухня', val: '14 м²', icon: 'utensils' },
      { label: 'Этаж', val: '9 / 18', icon: 'layers' },
      { label: 'Потолки', val: '2.85 м', icon: 'arrow-up-down' },
      { label: 'Год дома', val: '2021', icon: 'calendar' }
    ];

    var bentoOverview =
      '<div class="space-y-4">' +
      '  <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">' +
      '    <div class="lg:col-span-7 bento-tile overflow-hidden relative min-h-[300px] sm:min-h-[380px] lg:min-h-[420px] flex flex-col justify-between group">' +
      '      <img src="' + S.esc(activePhoto.url) + '" alt="' + S.esc(activePhoto.caption) + '" class="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-[1.02]" />' +
      '      <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/30 pointer-events-none"></div>' +
      '      <div class="relative z-10 p-4 flex items-center justify-between gap-2">' +
      '        <div class="flex items-center gap-2">' +
      '          <span class="px-2.5 py-1 rounded-full bg-white/95 text-slate-900 text-[11px] font-extrabold shadow-xs">' + S.esc(deal.badge) + '</span>' +
      '          <span class="px-2.5 py-1 rounded-full bg-slate-950/65 backdrop-blur-md text-white text-[11px] font-bold inline-flex items-center gap-1"><i data-lucide="play" class="w-3 h-3 fill-rose-500 text-rose-500"></i>' + S.esc(data.videoDuration) + '</span>' +
      '        </div>' +
      '        <div class="flex items-center gap-1.5">' +
      '          <button type="button" data-action="photo-prev" aria-label="Назад" class="w-8 h-8 rounded-full bg-slate-950/65 hover:bg-slate-950/85 text-white flex items-center justify-center cursor-pointer backdrop-blur-md"><i data-lucide="chevron-left" class="w-4 h-4"></i></button>' +
      '          <button type="button" data-action="photo-next" aria-label="Вперёд" class="w-8 h-8 rounded-full bg-slate-950/65 hover:bg-slate-950/85 text-white flex items-center justify-center cursor-pointer backdrop-blur-md"><i data-lucide="chevron-right" class="w-4 h-4"></i></button>' +
      '          <button type="button" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" aria-label="Полный экран" class="w-8 h-8 rounded-full bg-slate-950/65 hover:bg-slate-950/85 text-white flex items-center justify-center cursor-pointer backdrop-blur-md"><i data-lucide="maximize-2" class="w-3.5 h-3.5"></i></button>' +
      '        </div>' +
      '      </div>' +
      '      <div class="relative z-10 p-4 space-y-2.5">' +
      '        <div class="flex items-center justify-between text-white text-xs font-semibold">' +
      '          <span class="truncate pr-2">' + S.esc(activePhoto.caption) + '</span>' +
      '          <span class="font-mono-num shrink-0 opacity-90">' + (st.activePhotoIdx + 1) + ' / ' + photos.length + '</span>' +
      '        </div>' +
      '        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">' +
      photos.map(function (p, i) {
        return (
          '<button type="button" data-action="set-photo" data-idx="' + i + '" ' +
          'class="shrink-0 w-16 h-11 rounded-xl overflow-hidden border-2 transition cursor-pointer ' +
          (i === st.activePhotoIdx ? 'border-white shadow-md scale-[1.03]' : 'border-white/25 opacity-75 hover:opacity-100') + '">' +
          '<img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'
        );
      }).join('') +
      '        </div>' +
      '      </div>' +
      '    </div>' +

      '    <div class="lg:col-span-5 flex flex-col gap-4">' +
      '      <div class="bento-tile p-5 space-y-4">' +
      '        <div class="flex items-start justify-between gap-2">' +
      '          <div>' +
      '            <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Финансы · ' + S.esc(deal.label) + '</div>' +
      '            <div class="flex items-baseline gap-1.5 mt-1">' +
      '              <span class="font-outfit text-3xl font-extrabold tracking-tight text-slate-900 tabular-nums">' + S.esc(deal.priceMain) + '</span>' +
      (deal.priceSuffix ? '<span class="text-xs font-semibold text-slate-500">' + S.esc(deal.priceSuffix) + '</span>' : '') +
      '            </div>' +
      '          </div>' +
      '          <span class="px-2 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold shrink-0">▼ ' + S.esc(deal.priceChange.label) + '</span>' +
      '        </div>' +
      '        <div class="flex flex-wrap gap-1.5 text-xs font-mono-num">' +
      '          <span class="px-2.5 py-1 rounded-lg bg-[#043f88]/8 text-[#043f88] font-bold">' + S.esc(deal.pricePerM2) + '</span>' +
      deal.conversions.map(function (cv) {
        return '<span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">' + S.esc(cv.code) + ' · ' + S.esc(cv.value) + '</span>';
      }).join('') +
      '        </div>' +
      '        <div class="pt-3 border-t border-slate-100 space-y-2">' +
      '          <div class="flex items-center justify-between gap-2">' +
      '            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Воронка</span>' +
      S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) +
      '          </div>' +
      '          <div class="h-1.5 rounded-full bg-slate-100 overflow-hidden">' +
      '            <div class="h-full rounded-full transition-all duration-300" style="width:' + Math.round(((stageIdx + 1) / data.stages.length) * 100) + '%;background:' + S.esc(stage.color) + '"></div>' +
      '          </div>' +
      '        </div>' +
      '      </div>' +

      '      <div class="bento-tile p-5 flex-1 flex flex-col justify-between gap-4">' +
      S.renderOwnerBlock(store, opts) +
      '        <div class="pt-3 border-t border-slate-100">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
      '        <div class="pt-3 border-t border-slate-100">' + S.renderAgentBlock(store, opts) + '</div>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +

      '  <div class="grid grid-cols-1 md:grid-cols-12 gap-4">' +
      '    <div class="md:col-span-6 lg:col-span-4 bento-tile p-5 space-y-3">' +
      '      <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Спецификация</h3>' +
      '      <div class="grid grid-cols-2 gap-2.5">' +
      quickMetrics.map(function (m) {
        return (
          '<div class="p-3 rounded-xl bg-slate-50/90 border border-slate-200/70 space-y-1">' +
          '<div class="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium"><i data-lucide="' + m.icon + '" class="w-3.5 h-3.5 text-[#043f88]"></i><span>' + m.label + '</span></div>' +
          '<div class="font-outfit text-lg font-bold text-slate-900 tabular-nums leading-none">' + m.val + '</div>' +
          '</div>'
        );
      }).join('') +
      '      </div>' +
      '    </div>' +

      '    <div class="md:col-span-6 lg:col-span-5 bento-tile p-5 space-y-3">' +
      '      <div class="flex items-center justify-between gap-2">' +
      '        <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Локация</h3>' +
      '        <span class="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600"><i data-lucide="train-front" class="w-3.5 h-3.5"></i>м. ' + S.esc(loc.metro) + ' · 6 мин</span>' +
      '      </div>' +
      '      <p class="text-xs font-semibold text-slate-700 truncate">' + S.esc(loc.shortAddress) + '</p>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-48' })) +
      '    </div>' +

      '    <div class="md:col-span-12 lg:col-span-3 bento-tile p-5 bg-[#043f88] text-white border-[#03326c] flex flex-col justify-between gap-4" style="background:linear-gradient(155deg,#043f88 0%,#062c5e 100%)">' +
      '      <div class="space-y-1">' +
      '        <div class="text-[11px] font-bold uppercase tracking-wider text-blue-200/90 flex items-center gap-1.5"><i data-lucide="activity" class="w-3.5 h-3.5"></i>Пульс объекта</div>' +
      '        <div class="font-outfit text-4xl font-extrabold tabular-nums leading-none pt-1">' + data.views.views30d + '</div>' +
      '        <div class="text-xs text-blue-100/80">просмотров за 30 дней · всего ' + data.views.totalViews + '</div>' +
      '      </div>' +
      '      <div class="space-y-2">' +
      '        <div class="text-[10.5px] font-bold uppercase tracking-wider text-blue-200/80">Площадки</div>' +
      '        <div class="flex flex-wrap gap-1.5">' +
      st.ads.slice(0, 3).map(function (ad) {
        return '<button type="button" data-action="set-tab" data-tab="ads" class="px-2 py-1 rounded-lg text-[11px] font-bold border inline-flex items-center gap-1 cursor-pointer ' +
          (ad.enabled ? 'bg-emerald-400/20 border-emerald-300/40 text-emerald-100' : 'bg-white/10 border-white/15 text-blue-200/80') + '">' +
          '<span class="w-1.5 h-1.5 rounded-full ' + (ad.enabled ? 'bg-emerald-300' : 'bg-slate-400') + '"></span>' +
          S.esc(ad.id.toUpperCase()) + '</button>';
      }).join('') +
      '        </div>' +
      '      </div>' +
      '      <div class="space-y-2 pt-3 border-t border-white/15">' +
      '        <button type="button" data-action="set-tab" data-tab="relations" class="tap-btn w-full h-9 rounded-xl bg-white text-[#043f88] hover:bg-blue-50 text-xs font-extrabold flex items-center justify-between px-3 cursor-pointer">' +
      '          <span>Подходящие заявки</span><span class="font-mono-num px-1.5 py-0.5 rounded bg-blue-100">' + st.leads.length + '</span>' +
      '        </button>' +
      '        <button type="button" data-action="copy-link" class="tap-btn w-full h-8 rounded-xl bg-white/12 hover:bg-white/20 text-white text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="link-2" class="w-3.5 h-3.5"></i><span>Скопировать ссылку</span></button>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +

      '  <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">' +
      '    <div class="lg:col-span-7 bento-tile p-5 space-y-5">' +
      '      <div class="space-y-2">' +
      '        <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Описание</h3>' +
      '        <p class="text-[13.5px] leading-relaxed text-slate-700">' + S.esc(deal.description) + '</p>' +
      '      </div>' +
      '      <div class="pt-4 border-t border-slate-100 space-y-3">' +
      '        <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Детальные характеристики</h3>' +
      S.renderSpecsGroups(store, Object.assign({}, opts, { tabbed: true })) +
      '      </div>' +
      '    </div>' +
      '    <div class="lg:col-span-5 space-y-4">' +
      '      <div class="bento-tile p-5 space-y-3">' +
      '        <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Удобства и автономность</h3>' +
      S.renderAmenitiesBlock(store, opts) +
      '      </div>' +
      '      <div class="bento-tile p-5 space-y-3">' +
      '        <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Документы</h3>' +
      S.renderDocumentsBlock(store, opts) +
      S.renderAuditFooter(store, opts) +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    return (
      '<div class="font-jakarta bg-[#eef2f6] text-slate-900 min-h-[calc(100vh-48px)] pb-14">' +
      '  <div class="max-w-[1440px] mx-auto px-4 sm:px-6 pt-4 space-y-4">' +
      '    <header class="bento-tile px-4 py-3 flex flex-wrap items-center justify-between gap-3 sticky top-14 z-30 bg-white/95 backdrop-blur-md">' +
      '      <div class="flex items-center gap-2.5 min-w-0 flex-1">' +
      '        <button type="button" data-action="demo-toast" data-msg="Назад в каталог (демо)" class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer"><i data-lucide="arrow-left" class="w-4 h-4"></i></button>' +
      '        <span class="font-mono-num text-[11px] font-bold px-2 py-0.5 rounded-lg bg-slate-900 text-white shrink-0">' + S.esc(data.objectNumber) + '</span>' +
      '        <h1 class="text-xs sm:text-sm font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1>' +
      '      </div>' +
      '      <div class="flex items-center gap-2 shrink-0 flex-wrap">' +
      '        <button type="button" data-action="toggle-favorite" aria-label="В избранное" class="tap-btn h-8 w-8 rounded-xl border ' + (st.isFavorite ? 'bg-amber-50 border-amber-200 text-amber-500' : 'bg-white border-slate-200 text-slate-500') + ' flex items-center justify-center cursor-pointer"><i data-lucide="star" class="w-4 h-4 ' + (st.isFavorite ? 'fill-amber-400' : '') + '"></i></button>' +
      '        <button type="button" data-action="demo-toast" data-msg="Редактирование объекта #904 (демо)" class="tap-btn h-8 px-3.5 rounded-xl bg-[#043f88] hover:bg-[#03326c] text-white text-xs font-bold cursor-pointer whitespace-nowrap">Редактировать</button>' +
      S.renderActionsMenu(store, { dark: false }) +
      '      </div>' +
      '      <div class="w-full flex items-center gap-1 pt-2 border-t border-slate-100 overflow-x-auto no-scrollbar">' +
      tabs.map(function (tb) {
        var on = st.activeTab === tb.id;
        return (
          '<button type="button" data-action="set-tab" data-tab="' + tb.id + '" ' +
          'class="h-8 px-3 rounded-xl inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' +
          (on ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100') + '">' +
          '<i data-lucide="' + tb.icon + '" class="w-3.5 h-3.5"></i><span>' + tb.label + '</span>' +
          (tb.count != null ? '<span class="font-mono-num text-[10.5px] opacity-80">' + tb.count + '</span>' : '') +
          '</button>'
        );
      }).join('') +
      '      </div>' +
      '    </header>' +

      (secondary !== null
        ? '<div class="bento-tile p-5 sm:p-6">' + secondary + '</div>'
        : bentoOverview) +
      '  </div>' +
      '</div>'
    );
  };
})();
