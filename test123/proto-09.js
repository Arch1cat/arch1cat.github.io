(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 09 · Daylight Triple-Pane (Light 3-Column Terminal + Always-Open Live Dock)
  window.CRM_PROTOS.p9 = function renderProto09(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var opts = { dark: false, accent: 'cyan', radius: 'rounded-xl' };
    var activeTab = st.activeTab === 'feed' ? 'detail' : st.activeTab;
    var secondary = activeTab === 'detail' ? null : S.renderSecondaryTab(store, opts);

    var summaryHtml =
      '<div class="space-y-4">' +
      '  <section class="grid grid-cols-1 md:grid-cols-12 gap-3.5">' +
      '    <div class="md:col-span-6 surface-card overflow-hidden flex flex-col">' +
      '      <div class="relative h-[185px] sm:h-[200px] bg-slate-200"><img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" /><div class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-white/95 text-slate-900 text-[10.5px] font-bold shadow-sm">' + S.esc(deal.badge) + '</div><div class="absolute bottom-2.5 right-2.5 flex gap-1"><button type="button" data-action="photo-prev" class="w-7 h-7 rounded bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-3.5 h-3.5"></i></button><button type="button" data-action="photo-next" class="w-7 h-7 rounded bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></button></div></div>' +
      '      <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar border-t border-slate-100">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#0284c7]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '    </div>' +
      '    <div class="md:col-span-6 surface-card p-4 flex flex-col justify-between gap-2.5">' +
      '      <div class="space-y-2.5">' +
      '        <div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Стоимость</span>' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + '</div>' +
      '        <div class="flex items-baseline gap-2 flex-wrap"><span class="text-2xl font-extrabold font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</span><span class="text-xs font-mono-num text-[#0284c7] font-bold">' + S.esc(deal.pricePerM2) + '</span></div>' +
      '        <div class="grid grid-cols-4 gap-1.5 py-2 border-y border-slate-100 text-center"><div><div class="text-sm font-extrabold font-mono-num">2</div><div class="text-[10px] text-slate-500">комн</div></div><div><div class="text-sm font-extrabold font-mono-num">64</div><div class="text-[10px] text-slate-500">м²</div></div><div><div class="text-sm font-extrabold font-mono-num">9/18</div><div class="text-[10px] text-slate-500">эт</div></div><div><div class="text-sm font-extrabold font-mono-num">2.85</div><div class="text-[10px] text-slate-500">м</div></div></div>' +
      '      </div>' +
      S.renderMarketBar(store, opts) +
      '    </div>' +
      '  </section>' +
      '  <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5"><div class="surface-card p-4">' + S.renderOwnerBlock(store, opts) + '</div><div class="surface-card p-4">' + S.renderAgentBlock(store, opts) + '</div></div>' +
      '  <div class="surface-card p-4 space-y-2.5">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-extrabold text-slate-800">Локация · м. ' + S.esc(loc.metro) + '</span><div class="flex gap-2 text-[11px] font-bold text-[#0284c7]"><button type="button" data-action="set-tab" data-tab="info" class="hover:underline cursor-pointer">Параметры</button><span>·</span><button type="button" data-action="set-tab" data-tab="media" class="hover:underline cursor-pointer">Медиа</button><span>·</span><button type="button" data-action="set-tab" data-tab="location" class="hover:underline cursor-pointer">Карта →</button></div></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-44' })) +
      '  </div>' +
      '</div>';

    var dockTab = st.p9DockTab || 'feed';
    var dockBody = dockTab === 'tasks'
      ? '<div class="space-y-2.5"><form data-action="add-task-form" class="flex gap-1.5"><input type="text" name="taskTitle" data-task-input="true" value="' + S.esc(st.taskDraft) + '" placeholder="Новая задача…" class="flex-1 h-8 rounded-lg px-2.5 text-xs bg-slate-50 border border-slate-200 text-slate-900" /><button type="submit" class="h-8 px-3 rounded-lg bg-[#0284c7] text-white text-xs font-bold cursor-pointer">+</button></form>' +
        st.tasks.map(function (tk) { return '<button type="button" data-action="toggle-task" data-task="' + S.esc(tk.id) + '" class="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 flex items-start gap-2 text-left cursor-pointer"><span class="w-4 h-4 mt-0.5 rounded border shrink-0 flex items-center justify-center ' + (tk.done ? 'bg-[#0284c7] border-[#0284c7] text-white' : 'border-slate-300 bg-white') + '">' + (tk.done ? '<i data-lucide="check" class="w-3 h-3"></i>' : '') + '</span><span class="min-w-0 flex-1"><span class="text-xs font-bold block ' + (tk.done ? 'line-through opacity-50' : 'text-slate-900') + '">' + S.esc(tk.title) + '</span><span class="text-[11px] text-slate-500">' + S.esc(tk.due) + '</span></span></button>'; }).join('') + '</div>'
      : dockTab === 'leads'
      ? '<div class="space-y-2.5">' + st.leads.map(function (l) { return '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2"><div class="flex items-center gap-2.5">' + S.renderMatchRing(l.match, opts) + '<div class="min-w-0 flex-1"><div class="text-xs font-extrabold text-slate-900 truncate">' + S.esc(l.name) + '</div><div class="text-[11px] text-slate-500 truncate">' + S.esc(l.budget) + '</div></div></div><div class="flex gap-1.5"><button type="button" data-action="send-lead-pres" data-lead="' + S.esc(l.id) + '" class="flex-1 h-7 rounded-lg bg-white border border-slate-200 text-slate-700 text-[11px] font-bold cursor-pointer">' + (l.sentPres ? 'PDF ✓' : 'PDF') + '</button><button type="button" data-action="schedule-lead-showing" data-lead="' + S.esc(l.id) + '" class="flex-1 h-7 rounded-lg bg-[#0284c7] text-white text-[11px] font-bold cursor-pointer">' + (l.showingScheduled ? 'Показ ✓' : 'Показ') + '</button></div></div>'; }).join('') + '</div>'
      : S.renderFeedTab(store, Object.assign({}, opts, { compact: true }));

    var rightDock = st.rightDockOpen
      ? '<aside class="w-full xl:w-[340px] shrink-0 bg-white border-t xl:border-t-0 xl:border-l border-slate-200 xl:sticky xl:top-12 xl:h-[calc(100vh-48px)] xl:overflow-y-auto slim-scroll">' +
        '  <div class="p-3.5 border-b border-slate-100">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
        '  <div class="px-3.5 pt-1 border-b border-slate-200 flex gap-1">' +
        [{ id: 'feed', l: 'Лента', c: st.feed.length }, { id: 'tasks', l: 'Задачи', c: openTasks }, { id: 'leads', l: 'Лиды', c: st.leads.length }].map(function (dt) {
          var on = dockTab === dt.id;
          return '<button type="button" data-action="set-p9-dock-tab" data-dock="' + dt.id + '" class="px-2.5 py-2 text-[11.5px] font-bold border-b-2 transition cursor-pointer ' + (on ? 'border-[#0284c7] text-[#0284c7]' : 'border-transparent text-slate-500 hover:text-slate-900') + '">' + dt.l + ' <span class="font-mono-num text-[10px] opacity-75">' + dt.c + '</span></button>';
        }).join('') +
        '  </div>' +
        '  <div class="p-3.5">' + dockBody + '</div>' +
        '</aside>'
      : '';

    return (
      '<div class="font-golos theme-cyan bg-[#f4f7fa] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <aside class="lg:w-[216px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-2 overflow-y-auto slim-scroll">' +
      '    <div class="flex lg:flex-col gap-2 w-full">' +
      '      <div class="hidden lg:flex items-center gap-2 px-1.5 pb-2.5 border-b border-slate-100"><img src="' + S.esc(cover.url) + '" alt="" class="w-10 h-8 rounded-lg object-cover shrink-0" /><div class="min-w-0"><div class="text-xs font-extrabold text-slate-900">' + S.esc(data.objectNumber) + '</div><div class="text-[10.5px] font-mono-num font-bold text-[#0284c7]">' + S.esc(deal.priceMain) + '</div></div></div>' +
      S.renderGroupedNav(store, { accent: 'cyan', navStyle: 'soft', hideIds: ['feed'], activeTab: activeTab }) +
      '    </div>' +
      '    <div class="hidden lg:block pt-2.5 border-t border-slate-100"><button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn w-full h-9 rounded-lg bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold cursor-pointer">Редактировать</button></div>' +
      '  </aside>' +
      '  <div class="flex-1 min-w-0 flex flex-col xl:flex-row">' +
      '    <main class="flex-1 min-w-0 p-4 sm:p-5 space-y-4">' +
      '      <header class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200"><div class="min-w-0 flex-1"><h1 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1><p class="text-[11.5px] text-slate-500 truncate">' + S.esc(loc.compactAddress) + '</p></div><button type="button" data-action="toggle-right-dock" class="hidden xl:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border text-xs font-bold cursor-pointer ' + (st.rightDockOpen ? 'bg-sky-50 border-sky-200 text-[#0284c7]' : 'bg-white border-slate-200 text-slate-600') + '"><i data-lucide="panel-right" class="w-3.5 h-3.5"></i><span>Панель</span></button></header>' +
      (secondary !== null ? '<div class="surface-card p-5">' + secondary + '</div>' : summaryHtml) +
      '    </main>' +
      rightDock +
      '  </div>' +
      '</div>'
    );
  };
})();
