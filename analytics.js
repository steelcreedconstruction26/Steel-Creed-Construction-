(() => {
  'use strict';
  const id = 'G-LEQ2LG63GN';
  const key = 'steelcreed-analytics-choice-v1';
  const disable = 'ga-disable-' + id;
  const production = location.hostname === 'steelcreedconstruction.com';
  const allowedPaths = ['/', '/construction', '/residential', '/commercial', '/storm-damage', '/about', '/service-areas', '/contact', '/privacy'];
  const pathname = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  const page = 'https://steelcreedconstruction.com' + (allowedPaths.includes(pathname) ? pathname : '/');
  let referrer = '';
  try { if (document.referrer) referrer = new URL(document.referrer).origin + '/'; } catch (_) {}
  let choice = null;
  try { choice = localStorage.getItem(key); } catch (_) {}
  if (choice !== 'allow' && choice !== 'deny') choice = null;
  let loaded = false;
  window[disable] = true;

  function enable() {
    if (!production || choice !== 'allow') return;
    window[disable] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('set', {
      page_location: page,
      page_referrer: referrer,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    window.gtag('config', id, {
      page_location: page,
      page_referrer: referrer,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_flags: 'SameSite=Lax;Secure'
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    tag.referrerPolicy = 'no-referrer';
    document.head.appendChild(tag);
  }
  function disableAnalytics() {
    window[disable] = true;
    if (!production) return;
    for (const name of ['_ga', '_ga_LEQ2LG63GN']) {
      document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
      document.cookie = name + '=; Max-Age=0; Path=/; Domain=steelcreedconstruction.com; Secure; SameSite=Lax';
    }
  }
  function track(event) {
    if (!production || choice !== 'allow' || !loaded || window[disable]) return;
    window.gtag('event', event, { send_to: id, page_location: page, page_referrer: referrer });
  }
  const status = document.getElementById('analytics-status');
  const updateStatus = () => {
    if (status) status.textContent = choice === 'allow' ? 'Analytics allowed.' : choice === 'deny' ? 'Analytics declined.' : 'No choice saved; analytics is off.';
  };
  const banner = document.createElement('section');
  banner.className = 'analytics-notice';
  banner.setAttribute('aria-label', 'Optional analytics');
  banner.hidden = true;
  banner.innerHTML = '<p>Help us improve our website with optional Google Analytics. <a href="/privacy">Privacy details</a></p><div class="analytics-notice__actions"><button type="button" class="btn btn--outline" data-analytics-choice="deny">Decline</button><button type="button" class="btn btn--red" data-analytics-choice="allow">Allow analytics</button></div>';
  document.body.appendChild(banner);
  function select(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
    if (value === 'allow') enable(); else disableAnalytics();
    banner.hidden = true;
    updateStatus();
  }
  document.addEventListener('click', event => {
    const option = event.target.closest('[data-analytics-choice]');
    if (option) {
      const value = option.getAttribute('data-analytics-choice');
      if (value === 'allow' || value === 'deny') select(value);
      return;
    }
    const link = event.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href').toLowerCase();
    if (href.startsWith('tel:')) track('call_click');
    else if (href.startsWith('mailto:')) track('email_click');
  }, true);
  window.addEventListener('steelcreed:lead-success', () => track('generate_lead'));
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    choice = event.key === key && (event.newValue === 'allow' || event.newValue === 'deny') ? event.newValue : null;
    if (choice === 'allow') enable(); else disableAnalytics();
    banner.hidden = choice !== null || !!status;
    updateStatus();
  });
  if (choice === 'allow') enable(); else if (choice === 'deny') disableAnalytics();
  banner.hidden = choice !== null || !!status;
  updateStatus();
})();
