(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 05 · App-Hub 3×3 (ZERO Sidebars · iOS/Revolut Home Grid of 9 Live Preview App Tiles + Drill-down)
  window.CRM_PROTOS.p5 = function renderProto05(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var owner = data.owners[0];
    var activeDeal = st.deals[0];
    var counts = S.getNavCounts(store);
    var opts = { dark: false, accent: 'emerald', radius: 'rounded-2xl' };
    var secondary = S.renderSecondaryTab(store, opts);
    var latestEv = st.feed[0];
    var enabledAds = st.ads.filter(function (a) { return a.enabled; }).length;
    var missed = st.call.consecutiveMissed;

    var tabMeta = {
      info: { title: 'Об объекте', sub: 'Паспорт, описание и 27 характеристик' },
      media: { title: 'Медиа и файлы', sub: 'Галерея, видеообзор и документы БТИ' },
      location: { title: 'Локация', sub: 'Карта, POI, адрес и аналоги в ЖК' },
      contacts: { title: 'Контакты и прозвон', sub: 'Собственники, ключи и трекер 5/5' },
      relations: { title: 'Связи и сделки', sub: 'Сделка #D-418, лиды и задачи' },
      feed: { title: 'Лента', sub: 'Таймлайн событий и чат OLX' },
      presentation: { title: 'Презентация', sub: 'A4 PDF-конструктор' },
      ads: { title: 'Реклама и аналитика', sub: 'Площадки, CTR и просмотры' },
      access: { title: 'Доступ и история', sub: 'Права видимости и аудит' }
    };

    var hubHome =
      '<div class="space-y-5">' +
      '  <section class="surface-card p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">' +
      '    <div class="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0 flex-1">' +
      '      <button type="button" data-action="open-lightbox" data-idx="' + (st.coverPhotoIdx || 0) + '" class="relative w-full sm:w-48 h-[140px] sm:h-[124px] rounded-2xl overflow-hidden bg-slate-200 shrink-0 cursor-zoom-in group">' +
      '        <img src="' + S.esc(cover.url) + '" alt="" class="w-full h-full object-cover transition group-hover:scale-[1.03]" />' +
      '        <span class="absolute top-2 left-2 px-2 py-0.5 rounded-lg bg-white/95 text-slate-900 font-mono-num text-[10.5px] font-extrabold">' + S.esc(data.objectNumber) + '</span>' +
      '        <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-slate-950/75 text-white font-mono-num text-[10.5px] font-bold">' + photos.length + ' фото</span>' +
      '      </button>' +
      '      <div class="min-w-0 space-y-2">' +
      '        <h1 class="text-base sm:text-xl font-extrabold text-slate-900 leading-snug">' + S.esc(deal.title) + '</h1>' +
      '        <p class="text-xs text-slate-500">' + S.esc(loc.compactAddress) + ' · м. ' + S.esc(loc.metro) + '</p>' +
      '        <div class="flex flex-wrap items-baseline gap-2.5">' +
      '          <span class="text-2xl font-extrabold font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</span>' +
      '          <span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span>' +
      '          <span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold">' + data.marketBenchmark.deltaPct + '% рынок</span>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '    <div class="flex flex-wrap lg:flex-col items-stretch gap-2 shrink-0 lg:w-52">' +
      S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) +
      '      <div class="grid grid-cols-2 gap-1.5">' +
      '        <button type="button" data-action="call-reached" class="tap-btn h-8 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-bold cursor-pointer">Дозвон</button>' +
      '        <button type="button" data-action="call-missed" class="tap-btn h-8 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-bold cursor-pointer">Недозвон</button>' +
      '      </div>' +
      '      <button type="button" data-action="demo-toast" data-msg="Звонок владельцу ' + S.esc(owner.phone) + '" class="tap-btn h-8 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="phone" class="w-3.5 h-3.5"></i><span>Позвонить</span></button>' +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">' +
      // 1. Об объекте
      '    <button type="button" data-action="set-tab" data-tab="info" data-testid="hub-tile-info" class="surface-card p-4 text-left hover:border-emerald-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center"><i data-lucide="file-sliders" class="w-5 h-5"></i></span><span class="text-xs font-bold text-emerald-700 group-hover:translate-x-0.5 transition">→</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Об объекте</div><div class="text-xs text-slate-500 mt-0.5 font-mono-num">2 комн · 64 м² · 9/18 эт · 2.85 м</div></div>' +
      '      <div class="flex flex-wrap gap-1 text-[10.5px] font-semibold"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">Генератор</span><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">Укрытие</span><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">27 параметров</span></div>' +
      '    </button>' +

      // 2. Медиа и файлы
      '    <button type="button" data-action="set-tab" data-tab="media" class="surface-card p-4 text-left hover:border-emerald-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center"><i data-lucide="images" class="w-5 h-5"></i></span><span class="font-mono-num text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">' + counts.media + '</span></div>' +
      '      <div class="grid grid-cols-4 gap-1.5">' + photos.slice(0, 4).map(function (p) { return '<img src="' + S.esc(p.url) + '" alt="" class="h-11 w-full rounded-lg object-cover" />'; }).join('') + '</div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Медиа и файлы</div><div class="text-xs text-slate-500 mt-0.5">' + photos.length + ' фото · Видео ' + S.esc(data.videoDuration) + ' · ' + data.documents.length + ' PDF</div></div>' +
      '    </button>' +

      // 3. Локация
      '    <button type="button" data-action="set-tab" data-tab="location" class="surface-card p-4 text-left hover:border-emerald-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center"><i data-lucide="map-pin" class="w-5 h-5"></i></span><span class="text-xs font-bold text-emerald-700 group-hover:translate-x-0.5 transition">→</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Локация и аналоги</div><div class="text-xs text-slate-500 mt-0.5">м. ' + S.esc(loc.metro) + ' · ' + S.esc(loc.metroWalk) + '</div></div>' +
      '      <div class="text-[11px] font-semibold text-slate-600 truncate">' + S.esc(loc.district) + ' · ' + data.complexPeers.length + ' аналога в этом ЖК</div>' +
      '    </button>' +

      // 4. Контакты и прозвон
      '    <button type="button" data-action="set-tab" data-tab="contacts" class="surface-card p-4 text-left hover:border-emerald-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center"><i data-lucide="phone-call" class="w-5 h-5"></i></span><span class="text-[10.5px] font-bold px-2 py-0.5 rounded-full ' + (missed >= 3 ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700') + '">' + (missed > 0 ? ('Недозвон ' + missed + '/5') : 'Дозвон ок') + '</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Контакты и прозвон</div><div class="text-xs text-slate-500 mt-0.5">' + S.esc(owner.name) + ' (+1 сособств.)</div></div>' +
      '      <div class="text-[11px] font-semibold text-slate-600 truncate">' + S.esc(data.keysAndViewing.keysLocation) + '</div>' +
      '    </button>' +

      // 5. Связи и сделки
      '    <button type="button" data-action="set-tab" data-tab="relations" class="surface-card p-4 text-left hover:border-emerald-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center"><i data-lucide="link-2" class="w-5 h-5"></i></span><span class="font-mono-num text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">' + counts.relations + '</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Связи и сделки</div><div class="text-xs text-slate-500 mt-0.5">Сделка #' + S.esc(activeDeal.id) + ' · ' + S.esc(activeDeal.nextStep) + '</div></div>' +
      '      <div class="text-[11px] font-bold text-emerald-700">' + st.leads.length + ' подходящих заявок (до 96%)</div>' +
      '    </button>' +

      // 6. Лента
      '    <button type="button" data-action="set-tab" data-tab="feed" class="surface-card p-4 text-left hover:border-emerald-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center"><i data-lucide="activity" class="w-5 h-5"></i></span><span class="font-mono-num text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">' + counts.feed + '</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Лента событий</div><div class="text-xs text-slate-500 mt-0.5 truncate">' + (latestEv ? S.esc(latestEv.title) : 'Пусто') + '</div></div>' +
      '      <div class="text-[11px] font-semibold text-sky-700">Заметки, звонки, чат OLX →</div>' +
      '    </button>' +

      // 7. Презентация
      '    <button type="button" data-action="set-tab" data-tab="presentation" class="surface-card p-4 text-left hover:border-emerald-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-violet-50 border border-violet-200 text-violet-700 flex items-center justify-center"><i data-lucide="presentation" class="w-5 h-5"></i></span><span class="text-[10.5px] font-mono-num font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700">' + S.esc(st.pres.theme) + '</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">PDF-презентация</div><div class="text-xs text-slate-500 mt-0.5">Конструктор A4 для клиентов</div></div>' +
      '      <div class="text-[11px] font-semibold text-slate-600">Выбрано ' + st.pres.photoIds.length + ' фото · Водяной знак ' + (st.pres.watermarks === 'YES' ? 'ВКЛ' : 'ВЫКЛ') + '</div>' +
      '    </button>' +

      // 8. Реклама и аналитика
      '    <button type="button" data-action="set-tab" data-tab="ads" class="surface-card p-4 text-left hover:border-emerald-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center justify-center"><i data-lucide="bar-chart-3" class="w-5 h-5"></i></span><span class="font-mono-num text-xs font-bold text-emerald-700">' + data.marketBenchmark.readinessPct + '%</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Реклама и аналитика</div><div class="text-xs text-slate-500 mt-0.5 font-mono-num">' + data.views.views30d + ' просм. / 30д · ' + data.views.totalViews + ' всего</div></div>' +
      '      <div class="text-[11px] font-semibold text-slate-600">' + enabledAds + ' из ' + st.ads.length + ' площадок активно</div>' +
      '    </button>' +

      // 9. Доступ и история
      '    <button type="button" data-action="set-tab" data-tab="access" class="surface-card p-4 text-left hover:border-emerald-400 hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center"><i data-lucide="shield" class="w-5 h-5"></i></span><span class="text-[10.5px] font-bold px-2 py-0.5 rounded-full ' + (st.isArchived ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700') + '">' + (st.isArchived ? 'Архив' : 'Активен') + '</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Доступ и история</div><div class="text-xs text-slate-500 mt-0.5">Права, аудит и перенос в архив</div></div>' +
      '      <div class="text-[11px] font-semibold text-slate-600">Создал: ' + S.esc(data.audit.createdBy) + '</div>' +
      '    </button>' +
      '  </section>' +
      '</div>';

    var curMeta = tabMeta[st.activeTab] || { title: 'Раздел', sub: '' };
    var drilledScreen =
      '<div class="space-y-4">' +
      '  <header class="surface-card px-4 py-3 flex flex-wrap items-center justify-between gap-3">' +
      '    <div class="flex items-center gap-3 min-w-0">' +
      '      <button type="button" data-action="set-tab" data-tab="detail" data-testid="hub-back-btn" class="tap-btn h-9 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"><i data-lucide="arrow-left" class="w-4 h-4"></i><span>Все разделы</span></button>' +
      '      <div class="min-w-0"><h1 class="text-sm sm:text-base font-extrabold text-slate-900 truncate">' + S.esc(curMeta.title) + '</h1><p class="text-[11px] text-slate-500 truncate">' + S.esc(curMeta.sub) + '</p></div>' +
      '    </div>' +
      '    <div class="flex items-center gap-2 shrink-0"><span class="font-mono-num text-xs font-extrabold text-[#059669] hidden sm:inline">' + S.esc(data.objectNumber) + ' · ' + S.esc(deal.priceMain) + '</span>' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + '</div>' +
      '  </header>' +
      '  <div class="surface-card p-5 sm:p-6">' + secondary + '</div>' +
      '</div>';

    return (
      '<div class="font-onest theme-emerald bg-[#f3f6f4] text-slate-900 min-h-[calc(100vh-48px)] p-4 sm:p-6">' +
      '  <div class="max-w-[1320px] mx-auto">' +
      (secondary !== null ? drilledScreen : hubHome) +
      '  </div>' +
      '</div>'
    );
  };
})();
