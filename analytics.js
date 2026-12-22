// Не ставьте 2! Счётчик школы. Значение 0 полностью отключает модуль.
(() => {
  'use strict';
  const counter = 115254999;
  if (!counter) return;

  const sites = new Map([
    ['nestavte2.ru', 'main'], ['www.nestavte2.ru', 'main'],
    ['passhhik-nestavtedva-site-1fd0.twc1.net', 'preview']
  ]);
  const pages = new Map([
    ['/', 'home'], ['/obshchestvoznanie/zadanie-19/', 'task19']
  ]);
  const site = sites.get(location.hostname);
  const path = location.pathname.replace(/\/index\.html$/, '/');
  const page = pages.get(path);
  if (location.protocol !== 'https:' || !site || !page) return;
  const documents = page === 'home' ? 'legal/' : '../../legal/';

  // Closed lists keep invite codes, names, answers and arbitrary URL fields out of analytics.
  const campaigns = new Map([
    ['utm_source', ['telegram','tg','vk','max','yandex','google','teacher','school','qr']],
    ['utm_medium', ['social','post','referral','organic','qr','cpc','partner']],
    ['utm_campaign', ['beta','launch','task19','task24','task25','k_doske','school']],
    ['utm_content', ['post','reel','story','link','qr','demo','teacher']]
  ]);
  const fragments = ['', '#home','#about','#tutor','#steps','#launch','#contacts','#community',
    '#lesson','#teachers','#test-heading'];
  function safeLocation() {
    if (!fragments.includes(location.hash)) return false;
    for (const [k,v] of new URLSearchParams(location.search)) {
      if (!campaigns.get(k)?.includes(v)) return false;
    }
    return true;
  }
  const key = 'ns2.analytics.v1';
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      if (value?.until > Date.now() && ['yes','no'].includes(value.answer)) return value.answer;
    } catch {}
    return null;
  };
  const globalOptOut = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  let enabled = false;
  let started = false;
  const once = new Set();

  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'ns-privacy-settings';
  settings.textContent = 'Настроить аналитику';
  settings.setAttribute('aria-controls', 'ns-privacy');
  const anchor = document.querySelector('.legal') || document.querySelector('main');
  if (!anchor || globalOptOut) return;
  anchor.append(settings);
  const box = document.createElement('section');
  box.id = 'ns-privacy';
  box.setAttribute('aria-label', 'Аналитика сайта');
  box.setAttribute('data-nosnippet', '');
  box.innerHTML = `
    <div>Можно включить Яндекс Метрику? По просмотрам и нажатиям мы узнаем, какие разборы полезны.
      <button type="button" class="ns-info" aria-controls="ns-info" aria-expanded="false">Подробнее</button>
    </div>
    <div id="ns-info" hidden>Яндекс получает данные о браузере, устройстве, источнике визита и действиях на сайте, использует cookie и обрабатывает IP-адрес. Запись экрана выключена. Выбор можно изменить внизу страницы.
      <a href="https://yandex.ru/legal/confidential/" target="_blank" rel="noopener noreferrer">Политика Яндекса</a>
      <a href="${documents}privacy.html#cookies">Cookies на сайте</a>
    </div>
    <p class="ns-consent"><a href="${documents}analytics-consent.html">Текст согласия на аналитику</a></p>
    <div class="ns-choices">
      <button type="button" value="no">Без аналитики</button>
      <button type="button" value="yes">Разрешить</button>
    </div>`;
  document.body.append(box);
  const details = box.querySelector('#ns-info');
  const info = box.querySelector('.ns-info');
  info.onclick = () => {
    details.hidden = !details.hidden;
    info.setAttribute('aria-expanded', String(!details.hidden));
    info.textContent = details.hidden ? 'Подробнее' : 'Свернуть';
  };
  let fromSettings = false;
  function panel(open) {
    box.hidden = !open;
    settings.setAttribute('aria-expanded', String(open));
    if (open) {
      const choice = read();
      for (const b of box.querySelectorAll('[value]')) b.setAttribute('aria-pressed', String(b.value === choice));
    }
  }
  settings.onclick = () => {
    fromSettings = true;
    panel(true);
    info.focus({preventScroll:true});
  };

  function call(method, ...args) {
    if (!enabled || !safeLocation()) return;
    try { window.ym(counter, method, ...args); } catch {} // Never block the destination.
  }
  function event(name, place) {
    if (!enabled || !safeLocation()) return;
    const id = name + '/' + place;
    if (once.has(id)) return;
    once.add(id);
    const params = {school: {site, page, surface:'landing', [name]: place}};
    // Visit parameters are available independently of manually configured goals.
    call('params', params);
    call('reachGoal', name);
  }

  function begin() {
    if (started || !safeLocation()) return;
    started = enabled = true;
    // Standard async tag loader. No tracking pixel or preconnect before opt-in.
    (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
      m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
      (window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
    call('init', {defer:true, webvisor:false, clickmap:false, trackLinks:false, trackHash:false,
      accurateTrackBounce:false, sendTitle:false, ecommerce:false, disableYtm:true});
    let referer = '';
    try {
      const source = new URL(document.referrer);
      if (source.protocol === 'https:') referer = source.origin + '/';
    } catch {}
    call('hit', location.origin + path + location.search, {referer, params:{school:{site,page,surface:'landing'}}});
    listen();
  }

  function stop() {
    if (!started) return;
    enabled = false;
    try { window.ym(counter, 'destruct'); } catch {}
    location.reload();
  }
  function choose(answer) {
    try { localStorage.setItem(key, JSON.stringify({answer, until:Date.now()+180*86400000})); } catch {}
    panel(false);
    if (fromSettings) settings.focus({preventScroll:true});
    if (answer === 'yes') begin();
    else stop();
    fromSettings = false;
  }
  for (const b of box.querySelectorAll('[value]')) b.onclick = () => choose(b.value);
  box.onkeydown = e => {
    if (e.key === 'Escape') {
      if (fromSettings) { panel(false); settings.focus({preventScroll:true}); fromSettings = false; }
      else choose('no');
    }
  };
  function syncChoice() {
    const choice = read();
    panel(!choice && safeLocation());
    if (choice === 'yes') begin();
    else stop();
  }
  addEventListener('storage', e => { if (e.key === key || e.key === null) syncChoice(); });
  addEventListener('pageshow', e => { if (e.persisted) syncChoice(); });
  syncChoice();

  function listen() {
    function click(e) {
      if (e.type === 'auxclick' && e.button !== 1) return;
      const a = e.target.closest('a, button');
      if (!a) return;
      if (a.matches('a[href="https://t.me/NeStavteDvaBot"]')) {
        const placement = a.closest('header') ? 'header' : a.closest('dialog') ? 'dialog' :
          a.closest('aside') ? 'after_lesson' : 'launch';
        event('product_click', page + '_' + placement + '_telegram');
      } else if (a.matches('.intro a[href="#launch"]')) event('try_click','hero');
      else if (a.matches('#tutor .guide-link')) event('lesson_click','task19');
      else if (a.matches('.teacher-link')) event('lesson_click','teachers');
      else if (a.matches('[data-link="contact"]')) event('contact_interest','footer');
      else if (a.matches('[data-link="max"]')) event('max_interest','launch');
    }
    document.addEventListener('click', click, true);
    document.addEventListener('auxclick', click, true);
    const answer = document.querySelector('.practice details');
    answer?.addEventListener('toggle', () => { if (answer.open) event('answer_reveal',page); });
    if (!('IntersectionObserver' in window)) return;
    // Count only sustained visibility in the active tab, never a completed viewing.
    function view(el, name, marker, ms) {
      if (!el) return;
      let visible = false, timer;
      const reset = () => {
        clearTimeout(timer);
        if (visible && !document.hidden && !document.querySelector('dialog[open]')) {
          timer = setTimeout(() => {
            if (!visible || document.hidden || !el.isConnected || document.querySelector('dialog[open]')) return;
            event(name, marker);
            observer.disconnect();
            document.removeEventListener('visibilitychange', reset);
          }, ms);
        }
      };
      const observer = new IntersectionObserver(entries => {
        visible = entries[entries.length-1].intersectionRatio >= 0.5;
        reset();
      }, {threshold:[0.5]});
      observer.observe(el);
      document.addEventListener('visibilitychange', reset);
    }
    view(document.querySelector('#tutor .focus-copy'), 'example_view', 'task19', 1200);
    view(document.querySelector('#launch .actions, aside .btn'), 'offer_view', page, 1000);
    function demo() {
      const phone = document.querySelector('#steps .ns-phone');
      if (!phone) return false;
      view(phone, 'demo_view', 'visible_3s', 3000);
      return true;
    }
    if (page === 'home' && !demo()) {
      const replacement = new MutationObserver(() => { if (demo()) replacement.disconnect(); });
      replacement.observe(document.querySelector('main'),{childList:true});
    }
  }
})();
