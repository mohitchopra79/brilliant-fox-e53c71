/* Google Analytics 4, Google Ads measurement and the cookie-consent banner for travelpals.us — loaded on every page.

   Measurement ID: Google Analytics → Admin → Data streams → the web stream.
   With an empty ID this file does nothing at all.

   Google Ads ID (optional): Google Ads → Goals → Conversions → set up the Google tag; it looks like AW-1234567890.
   Leave it empty while conversions are imported from Google Analytics; the linked Analytics property is enough for that.

   Consent (one choice covers both analytics and advertising measurement):
   - Visitors in the UK, EU and the rest of Europe (judged by the browser's time
     zone): nothing is loaded and no cookie is set until they press Accept.
   - Everyone else: analytics and advertising measurement run, and the same banner lets them decline.
   - Decline switches both off and clears the Google Analytics and Google Ads cookies.
   - The choice is remembered in the browser. "Cookie preferences" in the footer
     reopens the banner so the choice can be changed at any time. */
var TP_GA_ID = 'G-3V0J6M56XW';
var TP_ADS_ID = '';

(function () {
  if (!TP_GA_ID || !/^G-[A-Z0-9]+$/.test(TP_GA_ID)) return;
  var KEY = 'tp_cookie_choice';
  var local = location.hostname === 'localhost' || location.protocol === 'file:';
  var loaded = false;

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function optInRegion() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      return /^Europe\//.test(tz) || /^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$/.test(tz) || tz === 'Arctic/Longyearbyen';
    } catch (e) { return true; }
  }
  function gtag() { window.dataLayer.push(arguments); }
  var adsId = /^AW-[0-9]+$/.test(TP_ADS_ID || '') ? TP_ADS_ID : '';
  var ALL_ON = { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' };
  var ALL_OFF = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };

  function loadAnalytics() {
    window['ga-disable-' + TP_GA_ID] = false;
    if (loaded || local) { if (loaded) gtag('consent', 'update', ALL_ON); return; }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = gtag;
    /* This only runs once the visitor is allowed to be measured (see Start, below), so consent starts as granted. */
    gtag('consent', 'default', ALL_ON);
    gtag('js', new Date());
    gtag('config', TP_GA_ID);
    if (adsId) gtag('config', adsId);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(TP_GA_ID);
    document.head.appendChild(s);
  }
  function stopAnalytics() {
    window['ga-disable-' + TP_GA_ID] = true;
    if (loaded) gtag('consent', 'update', ALL_OFF);
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga($|_)/.test(n) || /^_gcl_/.test(n) || /^_gac_/.test(n)) {
        ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }
  function track(name, params) { if (loaded && !window['ga-disable-' + TP_GA_ID]) gtag('event', name, params); }

  /* ---- Banner ---- */
  var CSS = '.tp-cc{position:fixed;left:24px;right:24px;bottom:24px;z-index:2147483000;max-width:760px;margin:0 auto;' +
    'background:#14213D;color:#F4F0E6;border:1px solid rgba(216,194,138,.55);box-shadow:0 30px 70px -24px rgba(10,16,32,.7);' +
    'padding:26px 30px 24px;display:flex;gap:26px;align-items:center;font-family:"Source Sans 3","Segoe UI",Helvetica,Arial,sans-serif;' +
    'opacity:0;transform:translateY(14px);transition:opacity .45s ease,transform .45s ease}' +
    '.tp-cc.in{opacity:1;transform:none}' +
    '.tp-cc:before{content:"";position:absolute;left:30px;right:30px;top:9px;height:1px;background:linear-gradient(90deg,rgba(184,146,74,0),rgba(216,194,138,.9),rgba(184,146,74,0))}' +
    '.tp-cc-t{flex:1;min-width:0}' +
    '.tp-cc-h{font-family:"Libre Baskerville",Baskerville,Georgia,serif;font-size:21px;font-weight:400;letter-spacing:-.01em;margin:0 0 6px;color:#F4F0E6}' +
    '.tp-cc-p{font-size:15.5px;line-height:1.6;margin:0;color:rgba(244,240,230,.82)}' +
    '.tp-cc-p a{color:#D8C28A;text-decoration:underline;text-underline-offset:3px}' +
    '.tp-cc-b{display:flex;gap:10px;flex-shrink:0}' +
    '.tp-cc button{font:600 13px/1 "Source Sans 3","Segoe UI",Helvetica,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;' +
    'padding:14px 22px;border-radius:100px;border:1px solid rgba(216,194,138,.75);background:transparent;color:#F4F0E6;transition:background .2s,color .2s,border-color .2s}' +
    '.tp-cc button:hover,.tp-cc button:focus-visible{background:#F4F0E6;color:#14213D;border-color:#F4F0E6;outline:none}' +
    '.tp-cc-link{background:none;border:0;padding:0;margin:0;font:inherit;letter-spacing:inherit;text-transform:inherit;color:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:3px;opacity:.85}' +
    '.tp-cc-link:hover{opacity:1}' +
    '.tp-cc{left:16px;right:16px;bottom:16px;max-width:920px;gap:16px;padding:12px 16px}' +
    '.tp-cc:before{display:none}.tp-cc-h{display:none}.tp-cc-p{font-size:13.5px;line-height:1.4}' +
    '.tp-cc button{padding:10px 14px}' +
    '@media (max-width:760px){.tp-cc{left:8px;right:8px;bottom:8px;max-width:none;flex-direction:row;align-items:center;gap:8px;padding:6px 8px}' +
    '.tp-cc:before{display:none}.tp-cc-h{display:none}.tp-cc-p{font-size:12px;line-height:1.35}' +
    '.tp-cc-p .tp-cc-full{display:none}.tp-cc-p .tp-cc-short{display:inline}' +
    '.tp-cc-b{gap:6px}.tp-cc button{min-width:44px;min-height:44px;padding:10px 12px;font-size:11px;letter-spacing:.06em}' +
    'body.tpe-has-tab .tp-cc{bottom:56px}}' +
    'html.tpe-open .tp-cc{display:none}.tp-cc-short{display:none}';
  var banner = null;

  function closeBanner() {
    if (!banner) return;
    var b = banner; banner = null;
    b.classList.remove('in');
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 450);
  }
  function choose(v) {
    store(v);
    if (v === 'granted') loadAnalytics(); else stopAnalytics();
    closeBanner();
  }
  function showBanner() {
    if (banner || !document.body) return;
    if (!document.getElementById('tp-cc-style')) {
      var st = document.createElement('style'); st.id = 'tp-cc-style'; st.textContent = CSS; document.head.appendChild(st);
    }
    banner = document.createElement('div');
    banner.className = 'tp-cc';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie preferences');
    banner.innerHTML =
      '<div class="tp-cc-t"><p class="tp-cc-h">A note on cookies</p>' +
      '<p class="tp-cc-p"><span class="tp-cc-full">We use Google Analytics cookies to see which pages our guests find useful, and Google Ads cookies to learn which of our advertisements lead to an enquiry. We never sell your information. </span><span class="tp-cc-short">Cookies help us see which pages and ads are useful. </span><a href="privacy.html">Privacy policy</a></p></div>' +
      '<div class="tp-cc-b"><button type="button" data-v="denied">Decline</button><button type="button" data-v="granted">Accept</button></div>';
    banner.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-v');
      if (v) choose(v);
    });
    document.body.appendChild(banner);
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (banner) banner.classList.add('in'); }); });
  }
  function footerLink() {
    var foot = document.querySelector('.footer-bottom, .wl-foot-bottom');
    if (!foot || foot.querySelector('.tp-cc-link')) return;
    if (!document.getElementById('tp-cc-style')) {
      var st = document.createElement('style'); st.id = 'tp-cc-style'; st.textContent = CSS; document.head.appendChild(st);
    }
    var span = document.createElement('span');
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'tp-cc-link'; btn.textContent = 'Cookie preferences';
    btn.addEventListener('click', showBanner);
    span.appendChild(btn);
    foot.appendChild(span);
  }

  /* ---- Start ---- */
  var choice = stored();
  if (choice === 'granted' || (choice !== 'denied' && !optInRegion())) loadAnalytics();
  function ready() { footerLink(); if (choice !== 'granted' && choice !== 'denied') showBanner(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();

  /* ---- The actions that matter: enquiries and bookings ---- */
  var page = location.pathname.split('/').pop() || 'index.html';
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var name = null;
    if (/^mailto:/i.test(href)) name = 'email_click';
    else if (/^tel:/i.test(href)) name = 'phone_click';
    else if (/wa\.me|whatsapp/i.test(href)) name = 'whatsapp_click';
    else if (/(^|\/)booking\.html/.test(href)) name = 'book_now_click';
    else if (/(^|\/)contact\.html/.test(href)) name = 'enquire_click';
    else if (/(^|\/)evisa\.html/.test(href)) name = 'evisa_click';
    if (name) {
      var params = { link_text: (a.textContent || '').trim().slice(0, 80), from_page: page };
      if (name === 'whatsapp_click') params.link_source = a.classList.contains('tp-wa') ? 'floating_button' : 'in_page';
      track(name, params);
    }
  }, true);
  document.addEventListener('click', function (e) {
    var tab = e.target.closest && e.target.closest('.tpe-tab');
    if (tab) track('sticky_enquiry_click', { link_text: (tab.textContent || '').trim().slice(0, 80), from_page: page });
  }, true);
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f && f.tagName === 'FORM') track('generate_lead', { form_page: page });
  }, true);
})();
