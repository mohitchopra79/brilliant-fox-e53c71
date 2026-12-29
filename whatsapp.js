/* Floating WhatsApp button and page-ready messages for travelpals.us.
   Loaded on public pages. The number stays +1 587 586 5189 (wa.me/15875865189).
   analytics.js records whatsapp_click; this file does not send events. */
(function () {
  if (window.tpWhatsApp) return;
  window.tpWhatsApp = true;

  var PHONE = '15875865189';
  var PAGE = location.pathname.split('/').pop() || 'index.html';
  var SKIP_BUTTON = {
    'booking.html': 1,
    'thank-you.html': 1,
    'evisa.html': 1,
    'india-magazine.html': 1
  };

  var MESSAGES = {
    'index.html': "Hi, I'm interested in travelling to India with Travel Pals.",
    'golden-triangle.html': "Hi, I'm interested in a private Golden Triangle tour of India.",
    'golden-triangle-itinerary.html': "Hi, I'm interested in a Golden Triangle itinerary in India.",
    'private-north-kerala.html': "Hi, I'm interested in a private North to Kerala tour of India.",
    'kerala-backwaters-guide.html': "Hi, I'm interested in Kerala and the backwaters of India.",
    'private-quintessential.html': "Hi, I'm interested in a private Quintessential India tour.",
    'private-three-kingdoms.html': "Hi, I'm interested in a private Three Kingdoms tour of India, Nepal and Bhutan.",
    'private-exotic-luxury.html': "Hi, I'm interested in a private Exotic Luxury tour of India.",
    'exotic-luxury.html': "Hi, I'm interested in the Exotic Luxury group tour of India.",
    'wildlife.html': "Hi, I'm interested in a private wildlife safari in India.",
    'pure-awakening.html': "Hi, I'm interested in the Pure Awakening wellness journey in India.",
    'renewal-retreat.html': "Hi, I'm interested in The Renewal Retreat in Costa Rica.",
    'private-india-tours.html': "Hi, I'm interested in a private tour of India.",
    'private.html': "Hi, I'm interested in a private journey through India.",
    'tour-feb-2027.html': "Hi, I'm interested in the Spirit of Rajasthan group tour in February 2027.",
    'tour-feb-2027-stitching.html': "Hi, I'm interested in the Stitching Tracks group tour in February 2027.",
    'tour-incredible-india-2027.html': "Hi, I'm interested in the Incredible India group tour for 2027-28.",
    'tour-nov-2026.html': "Hi, I'm interested in the November 2026 India tour.",
    'tour-nov-2026-rail.html': "Hi, I'm interested in the November 2026 rail tour of India.",
    'tours.html': "Hi, I'm interested in a small-group tour of India.",
    'best-time-to-visit-rajasthan.html': "Hi, I'm interested in travelling to Rajasthan.",
    'best-places-to-visit-in-india.html': "Hi, I'm interested in planning a trip to India.",
    'india.html': "Hi, I'm interested in travelling to India with Travel Pals.",
    'india-visa-for-tourists.html': "Hi, I have a question about travelling to India.",
    'india-train-travel-guide.html': "Hi, I have a question about travelling around India.",
    'is-india-safe-for-tourists.html': "Hi, I have a question about travelling to India.",
    'what-to-pack-for-india.html': "Hi, I have a question about travelling to India.",
    'guides.html': "Hi, I'm interested in travelling to India with Travel Pals.",
    'about.html': "Hi, I'm interested in travelling to India with Travel Pals.",
    'contact.html': "Hi, I'd like to talk about a journey to India.",
    'travel-shows.html': "Hi, I'd like to talk about travelling to India.",
    'completed-tours.html': "Hi, I'm interested in travelling to India with Travel Pals.",
    'privacy.html': "Hi, I have a question for Travel Pals.",
    '404.html': "Hi, I'm interested in travelling to India with Travel Pals.",
    'booking.html': "Hi, I have a question about booking a Travel Pals tour.",
    'thank-you.html': "Hi, I just sent an enquiry and would like to follow up."
  };
  var GENERAL = "Hi, I'm interested in travelling to India with Travel Pals.";

  function message() { return MESSAGES[PAGE] || GENERAL; }
  function href() { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message()); }

  function stampLinks() {
    var links = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.classList.contains('tp-wa')) continue;
      a.setAttribute('href', href());
    }
  }

  var CSS =
    '.tp-wa{position:fixed;z-index:880;right:calc(16px + env(safe-area-inset-right,0px));' +
    'bottom:calc(var(--tp-wa-bottom,16px) + env(safe-area-inset-bottom,0px));width:52px;height:52px;border-radius:50%;' +
    'display:flex;align-items:center;justify-content:center;background:#128C7E;color:#fff;' +
    'border:1px solid rgba(216,194,138,.75);box-shadow:0 10px 28px -12px rgba(10,16,32,.55);' +
    'text-decoration:none;transition:transform .2s ease,background .2s ease,box-shadow .2s ease}' +
    '.tp-wa:hover{background:#0E7A6E;transform:translateY(-1px)}' +
    '.tp-wa:focus{outline:none}' +
    '.tp-wa:focus-visible{outline:2px solid #D8C28A;outline-offset:3px}' +
    '.tp-wa svg{display:block;width:26px;height:26px}' +
    '.tp-wa-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}' +
    'html.tpe-open .tp-wa,html.tpe-cal-open .tp-wa,body.nav-open .tp-wa,body.rr-why-open .tp-wa,' +
    'body:has(.nav-links.open) .tp-wa,body:has(#nav-links.open) .tp-wa{display:none!important}' +
    '@media (min-width:761px){.tp-wa{right:calc(22px + env(safe-area-inset-right,0px))}}' +
    '@media (max-width:760px){' +
    'body.tp-wa-page:not(.tpe-has-tab){padding-bottom:calc(80px + env(safe-area-inset-bottom,0px))}' +
    'body.tp-wa-page.tpe-has-tab{padding-bottom:calc(120px + env(safe-area-inset-bottom,0px))}' +
    'body.tp-wa-page .form-card,body.tp-wa-page .atelier-form{padding-right:76px}' +
    'body.tp-wa-page .form-card input,body.tp-wa-page .form-card select,body.tp-wa-page .form-card textarea,' +
    'body.tp-wa-page .atelier-form input,body.tp-wa-page .atelier-form select,body.tp-wa-page .atelier-form textarea{max-width:100%}' +
    '}' +
    '@media (prefers-reduced-motion:reduce){.tp-wa{transition:none}.tp-wa:hover{transform:none}}';

  var ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path fill="currentColor" d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.38-1.4a10 10 0 0 0 4.66 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.99c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.14-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.93-4.36-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.16-.3.37-.42.49-.14.14-.28.29-.12.56.16.28.71 1.17 1.53 1.9 1.05.93 1.94 1.22 2.21 1.36.28.14.44.12.6-.07.17-.19.7-.81.89-1.09.19-.28.37-.23.64-.14.26.1 1.67.79 1.96.93.28.14.47.21.54.33.07.12.07.68-.17 1.36z"/>' +
    '</svg>';

  var btn = null;

  function menuOpen() {
    var nav = document.getElementById('nav-links');
    return document.body.classList.contains('nav-open') ||
      document.documentElement.classList.contains('tpe-open') ||
      document.documentElement.classList.contains('tpe-cal-open') ||
      document.body.classList.contains('rr-why-open') ||
      !!(nav && nav.classList.contains('open'));
  }

  function place() {
    if (!btn) return;
    if (menuOpen()) { btn.hidden = true; return; }
    btn.hidden = false;
    var mobile = window.matchMedia && window.matchMedia('(max-width:760px)').matches;
    var gap = 12;
    var bottom = mobile ? 16 : 22;
    if (mobile && document.body.classList.contains('tpe-has-tab')) {
      var tab = document.querySelector('.tpe-tab');
      var tabH = tab ? tab.getBoundingClientRect().height : 52;
      bottom = tabH + gap;
    }
    var cookie = document.querySelector('.tp-cc');
    if (cookie) {
      var cr = cookie.getBoundingClientRect();
      if (cr.height > 0) {
        var clear = window.innerHeight - cr.top + gap;
        if (clear > bottom) bottom = clear;
      }
    }
    var dream = document.querySelector('.dream-float.is-on');
    if (dream && !dream.hidden) {
      var dr = dream.getBoundingClientRect();
      if (dr.height > 0 && dr.bottom > 0) {
        var dClear = window.innerHeight - dr.top + gap;
        if (dClear > bottom) bottom = dClear;
      }
    }
    document.documentElement.style.setProperty('--tp-wa-bottom', Math.round(bottom) + 'px');
  }

  function placeSoon() {
    place();
    requestAnimationFrame(function () { place(); requestAnimationFrame(place); });
    setTimeout(place, 480);
  }

  function mount() {
    stampLinks();
    if (SKIP_BUTTON[PAGE] || !document.body) return;
    if (!document.getElementById('tp-wa-style')) {
      var st = document.createElement('style');
      st.id = 'tp-wa-style';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    document.body.classList.add('tp-wa-page');
    if (document.querySelector('.tp-wa')) { btn = document.querySelector('.tp-wa'); place(); return; }
    btn = document.createElement('a');
    btn.className = 'tp-wa';
    btn.href = href();
    btn.target = '_blank';
    btn.rel = 'noopener';
    btn.setAttribute('aria-label', 'Chat with Travel Pals on WhatsApp');
    btn.innerHTML = ICON + '<span class="tp-wa-label">WhatsApp</span>';
    document.body.appendChild(btn);
    placeSoon();
  }

  function ready() {
    mount();
    window.addEventListener('resize', placeSoon);
    window.addEventListener('scroll', place, { passive: true });
    if (window.MutationObserver) {
      var obs = new MutationObserver(placeSoon);
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      obs.observe(document.body, { attributes: true, attributeFilter: ['class'], childList: true });
    }
    document.addEventListener('click', function () { setTimeout(placeSoon, 0); }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
