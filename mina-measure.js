/* MINA Official • 2026-12-28. One explicitly opted-in stream, no automatic page views. */
(() => {
  'use strict';
  const host = 'https://djnaoyaman.github.io';
  const measurement = 'G-H8FLV1B8H1';
  const container = 'GTM-5C8NB8QH';
  const site = 'beforeweeat', category = 'culture';
  // Fixed public paths only. Keep this list in sync with the published edition.
  const pages = new Set(["/beforeweeat/","/beforeweeat/mina.html","/beforeweeat/start.html","/beforeweeat/editorial.html","/beforeweeat/animals.html","/beforeweeat/welfare.html","/beforeweeat/hens.html","/beforeweeat/chicks.html","/beforeweeat/pig-rest.html","/beforeweeat/sows.html","/beforeweeat/calves.html","/beforeweeat/feet.html","/beforeweeat/cuts.html","/beforeweeat/loin.html","/beforeweeat/pork-round.html","/beforeweeat/ribs.html","/beforeweeat/beef-shank.html","/beforeweeat/beef-round.html","/beforeweeat/chicken-cuts.html","/beforeweeat/cooking.html","/beforeweeat/stew.html","/beforeweeat/bbq-ribs.html","/beforeweeat/crispy-chicken.html","/beforeweeat/ginger-pork.html","/beforeweeat/pork-cutlet.html","/beforeweeat/grain.html","/beforeweeat/heat.html","/beforeweeat/miso-soup.html","/beforeweeat/shopping.html","/beforeweeat/eggs.html","/beforeweeat/buy-bone.html","/beforeweeat/people.html","/beforeweeat/rest-questions.html","/beforeweeat/lessons.html","/beforeweeat/lesson-pork.html","/beforeweeat/ask-shop.html","/beforeweeat/thanks.html","/beforeweeat/food-diary.html","/beforeweeat/sources.html","/beforeweeat/corrections.html","/beforeweeat/cow.html","/beforeweeat/pig.html","/beforeweeat/hen.html","/beforeweeat/field-cases.html","/beforeweeat/case-shimane.html","/beforeweeat/case-devon.html","/beforeweeat/case-cambridge.html","/beforeweeat/case-ibaraki.html","/beforeweeat/case-footpad.html","/beforeweeat/case-keel.html","/beforeweeat/beef-cuts.html","/beforeweeat/pig-cuts.html","/beforeweeat/chicken-guide.html","/beforeweeat/nutrition.html","/beforeweeat/storage.html","/beforeweeat/lesson-beef.html","/beforeweeat/lesson-chicken.html","/beforeweeat/plate-01.html","/beforeweeat/plate-02.html","/beforeweeat/plate-03.html","/beforeweeat/plate-04.html","/beforeweeat/plate-05.html","/beforeweeat/plate-06.html","/beforeweeat/plate-07.html","/beforeweeat/plate-08.html","/beforeweeat/plate-09.html","/beforeweeat/plate-10.html","/beforeweeat/plate-11.html","/beforeweeat/plate-12.html","/beforeweeat/plate-13.html","/beforeweeat/plate-14.html","/beforeweeat/plate-15.html","/beforeweeat/plate-16.html","/beforeweeat/plate-17.html","/beforeweeat/plate-18.html","/beforeweeat/plate-19.html","/beforeweeat/plate-20.html","/beforeweeat/plate-21.html","/beforeweeat/plate-22.html","/beforeweeat/plate-23.html","/beforeweeat/plate-24.html","/beforeweeat/plate-25.html","/beforeweeat/plate-26.html","/beforeweeat/plate-27.html","/beforeweeat/plate-28.html","/beforeweeat/plate-29.html","/beforeweeat/plate-30.html","/beforeweeat/ninzuubun/","/beforeweeat/ninzuubun/morning.html","/beforeweeat/ninzuubun/lunch.html","/beforeweeat/ninzuubun/after-lunch.html","/beforeweeat/ninzuubun/screen.html","/beforeweeat/ninzuubun/delivery.html","/beforeweeat/ninzuubun/beans.html","/beforeweeat/ninzuubun/after-closing.html","/beforeweeat/ninzuubun/invitation.html","/beforeweeat/ninzuubun/night-before.html","/beforeweeat/ninzuubun/debate.html","/beforeweeat/ninzuubun/after-debate.html","/beforeweeat/ninzuubun/farm.html","/beforeweeat/ninzuubun/farm-office.html","/beforeweeat/ninzuubun/small-pot.html","/beforeweeat/ninzuubun/kitchen-visit.html","/beforeweeat/ninzuubun/friday-prep.html","/beforeweeat/ninzuubun/cooking-class.html","/beforeweeat/ninzuubun/cleaning.html","/beforeweeat/ninzuubun/back-at-diner.html","/beforeweeat/ninzuubun/one-month-later.html","/beforeweeat/ninzuubun/next-order.html","/beforeweeat/ninzuubun/one-bean.html","/beforeweeat/news.html","/beforeweeat/shop-week.html","/beforeweeat/events.html","/beforeweeat/field-changes.html"]);
  const normalize = () => location.pathname.replace(/\/index\.html$/, '/');
  const path = normalize();
  if (location.origin !== host || !pages.has(path) || window.top !== window.self || window.__minaOfficial) return;
  const panel = document.querySelector('[data-mina-consent]');
  if (!panel || window.gtag || window.google_tag_manager ||
      document.querySelector('script[src*="googletagmanager.com/"]')) return;
  window.__minaOfficial = true;
  const consent = 'mina:consent:' + site + ':v1';
  const disable = 'ga-disable-' + measurement;
  const internal = ['mina:production','mina:opt-out','mina_internal','mina_analytics_disabled',
                    'mina.kpp.internal','kpp_internal','mina.kikizake.internal','buncho.analytics.qa'];
  const item = path.slice('/beforeweeat/'.length).replace(/\.html$|\/$/, '') || 'home';
  const novel = item === 'ninzuubun' || item.startsWith('ninzuubun/');
  const recipePattern = /^(stew|bbq-ribs|crispy-chicken|ginger-pork|pork-cutlet|miso-soup|plate-\d+)$/;
  const animalPattern = /^(animals|welfare|cow|pig|hen|hens|chicks|pig-rest|sows|calves|feet)$/;
  const fieldPattern = /^(field-cases|case-[a-z-]+)$/;
  const lessonPattern = /^(lessons|lesson-[a-z-]+)$/;
  const cutPattern = /^(cuts|loin|pork-round|ribs|beef-shank|beef-round|chicken-cuts|beef-cuts|pig-cuts|chicken-guide|nutrition|buy-bone)$/;
  const group = novel ? 'novel'
    : recipePattern.test(item) ? 'recipe'
    : fieldPattern.test(item) ? 'field_case'
    : lessonPattern.test(item) ? 'lesson'
    : animalPattern.test(item) ? 'animal_life'
    : cutPattern.test(item) ? 'cut'
    : /^(start|cooking|sources|editorial|mina|shopping|people)$/.test(item) ? 'index'
    : 'article';
  const animal = /pig|pork|loin|sows/.test(item) ? 'pig'
    : /cow|beef|calves/.test(item) ? 'cow'
    : /hen|chicken|chicks/.test(item) ? 'hen'
    : 'none';

  const page = Object.freeze({
    site_id: site, site_category: category, content_group: group, content_id: item,
    bwe_animal: animal, bwe_page_path: path,
    page_location: host + path, page_title: 'Before We Eat' + ' | ' + item, page_referrer: ''
  });
  let started = false, stopped = false, failed = false;
  const on = value => value === '1' || value === 'true';
  function choice() {
    try {
      const query = new URLSearchParams(location.search);
      if (query.get('mina_no_track') === '1' || query.get('mina_internal') === '1') {
        localStorage.setItem('mina:production','1');
        return 'blocked';
      }
      if (location.origin !== host || normalize() !== path || navigator.webdriver ||
          navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1' ||
          window.minaOptOut || window.__MINA_INTERNAL__ || window['ga-disable-G-HBPDX2M5HR'] ||
          (window[disable] && !stopped) ||
          Object.keys(window).some(k => k.startsWith('ga-disable-') && k !== disable && window[k]) ||
          internal.some(k => on(localStorage.getItem(k)) || on(sessionStorage.getItem(k))) ||
          localStorage.getItem('analytics_consent') === 'denied' ||
          /(?:^|;\s*)(?:(?:mina_internal|mina_analytics_disabled|kpp_internal|mina:production|mina:opt-out)=(?:1|true)|analytics_consent=denied)(?:;|$)/.test(document.cookie) ||
          [...query.keys()].some(k => /^(?:(?:qa|debug|preview|test|analytics|release|mina_preview|mina_internal|mina_no_track)(?:$|[_-])|gtm_)/i.test(k)) ||
          query.get('via') === 'test' || /^#(?:preview|debug|qa|test|gtm_)/i.test(location.hash)) return 'blocked';
      return localStorage.getItem(consent) === 'granted' ? 'granted' : 'denied';
    } catch { return 'blocked'; }
  }
  function stop() {
    if (started) {
      window[disable] = true;
      stopped = true;
    }
  }
  // Explicit lists prevent raw search terms, names and arbitrary URLs entering events.
  function params(name, p) {
    if (name === 'bwe_core_view' && p.bwe_block === 'main' && !['index','novel'].includes(group))
      return {bwe_block:'main'};
    if (item === 'home') {
      if (name === 'bwe_detail_view' && ['welfare','space','rest','care','cooking'].includes(p.bwe_detail_id))
        return {bwe_detail_id:p.bwe_detail_id};
      if (name === 'bwe_animal_reveal' && ['pig','cow','hen'].includes(p.bwe_animal) &&
          ['keyboard','pointer','control'].includes(p.bwe_interaction))
        return {bwe_animal:p.bwe_animal,bwe_interaction:p.bwe_interaction};
      if (name === 'bwe_novel_promo_view') return {bwe_work_id:'ninzuubun',bwe_placement:'homepage'};
    }
    if (novel) {
      if (name === 'bwe_novel_resume') return {bwe_work_id:'ninzuubun'};
      if (item.startsWith('ninzuubun/') && ['bwe_novel_read','bwe_novel_scene_end'].includes(name) &&
          p.bwe_scene_id === item.slice('ninzuubun/'.length) && typeof p.bwe_chapter === 'string' &&
          /^ch0[1-8]$/.test(p.bwe_chapter)) {
        const data = {bwe_work_id:'ninzuubun',bwe_scene_id:p.bwe_scene_id,bwe_chapter:p.bwe_chapter};
        if (name === 'bwe_novel_scene_end') data.is_final_scene = p.bwe_scene_id === 'one-bean';
        return data;
      }
    }
    if (name === 'bwe_search_results' && ['zero','one','two_to_ten','eleven_plus'].includes(p.bwe_result_count) &&
        (item === 'start' || item === 'field-cases'))
      return {bwe_search_location:item === 'start' ? 'catalog' : 'field_cases',bwe_result_count:p.bwe_result_count};
    if (name === 'bwe_case_open' && item === 'field-cases' && typeof p.bwe_case_id === 'string' &&
        /^record-(?:[1-9]|[1-7]\d)$/.test(p.bwe_case_id)) return {bwe_case_id:p.bwe_case_id};
    if (name === 'bwe_print_request') return {bwe_page_path:path};
    if (name === 'select_content' && typeof p.content_id === 'string' &&
        ['novel_promo','navigation','article','site'].includes(p.bwe_placement)) {
      const target = '/beforeweeat/' + (p.content_id === 'home' ? '' :
        p.content_id === 'ninzuubun' ? 'ninzuubun/' : p.content_id);
      if (pages.has(target) && target !== path && p.content_id !== '')
        return {content_type:target.includes('/ninzuubun/') ? 'novel' : 'article',
          content_id:p.content_id,bwe_placement:p.bwe_placement};
    }
    return null;
  }
  function tag() { window.dataLayer.push(arguments); }
  function publish(name, fields) {
    if (stopped || failed || document.prerendering || choice() !== 'granted') {
      if (started && choice() !== 'granted') stop();
      return false;
    }
    tag('event', name, {...page, ...fields, send_to:measurement});
    return true;
  }
  window.minaTrack = (name, p = {}) => {
    try {
      if (!started || name === 'page_view') return false;
      const safe = params(name, p);
      return safe !== null && publish(name, safe);
    } catch { return false; }
  };
  // Never time a view or bind the search listener before this site's opt-in.
  let afterConsent = null;
  function bindEvents() {
    if (!afterConsent || !started || stopped || failed || choice() !== 'granted') return;
    const ready = afterConsent;
    afterConsent = null;
    try { ready(group); } catch { /* The reader remains usable if an observer fails. */ }
  }
  window.minaWhenReady = ready => {
    afterConsent = ready;
    bindEvents();
  };
  function start() {
    if (started || stopped || failed || document.prerendering || choice() !== 'granted') return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    tag('consent','default',{analytics_storage:'granted', ad_storage:'denied',
      ad_user_data:'denied', ad_personalization:'denied', personalization_storage:'denied'});
    tag('set',{...page, send_page_view:false, allow_google_signals:false,
      allow_ad_personalization_signals:false, ads_data_redaction:true, url_passthrough:false});
    window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
    const tagScript = document.createElement('script');
    tagScript.async = true;
    tagScript.referrerPolicy = 'no-referrer';
    tagScript.src = 'https://www.googletagmanager.com/gtm.js?id=' + container;
    tagScript.onerror = () => { failed = true; stop(); refresh(); };
    document.head.appendChild(tagScript);
    if (publish('page_view', {})) bindEvents();
  }
  function button(label) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'mina-choice';
    b.textContent = label;
    return b;
  }
  const toggle = button('アクセス解析の設定');
  const details = document.createElement('span');
  details.className = 'mina-details';
  details.hidden = true;
  details.id = 'mina-analytics-details';
  toggle.setAttribute('aria-controls',details.id);
  toggle.setAttribute('aria-expanded','false');
  const yes = button('許可する'), no = button('許可しない');
  details.append(' このサイトの閲覧と操作を、サイト改善のためGoogle アナリティクスで集計します。許可するとCookieを使います。広告には利用しません。いつでも変更できます。 ',yes,' ',no);
  panel.append(toggle,details);
  function refresh() {
    const state = choice();
    if (state !== 'granted') stop();
    else try { start(); } catch { failed = true; stop(); }
    yes.disabled = state === 'blocked';
    toggle.setAttribute('aria-pressed',String(state === 'granted' && !failed && !stopped));
    toggle.textContent = 'アクセス解析の設定　' + (failed ? '読込失敗' : state !== 'granted' ? 'オフ' :
      stopped ? '次の表示からオン' : 'オン');
  }
  toggle.addEventListener('click', () => {
    details.hidden = !details.hidden;
    toggle.setAttribute('aria-expanded',String(!details.hidden));
    refresh();
  });
  function choose(value) {
    try {
      if (value === 'denied' || choice() !== 'blocked') localStorage.setItem(consent,value);
    } catch { stop(); }
    details.hidden = true;
    toggle.setAttribute('aria-expanded','false');
    refresh();
    toggle.focus();
  }
  yes.addEventListener('click', () => choose('granted'));
  no.addEventListener('click', () => choose('denied'));
  ['pageshow','storage','popstate','hashchange'].forEach(e => window.addEventListener(e,refresh));
  ['visibilitychange','prerenderingchange'].forEach(e => document.addEventListener(e,refresh));
  refresh();
})();
