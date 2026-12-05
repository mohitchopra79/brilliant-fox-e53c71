/* Google Analytics 4 for travelpals.us — loaded on every page.

   TO SWITCH IT ON: paste your Measurement ID between the quotes below
   (Google Analytics → Admin → Data streams → your web stream; it looks like
   G-AB12CD34EF). While it is empty this file does nothing at all. */
var TP_GA_ID = 'G-3V0J6M56XW';

(function () {
  if (!TP_GA_ID || !/^G-[A-Z0-9]+$/.test(TP_GA_ID)) return;
  if (location.hostname === 'localhost' || location.protocol === 'file:') return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(TP_GA_ID);
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', TP_GA_ID);

  /* The actions that matter: enquiries and bookings. */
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
    if (name) gtag('event', name, { link_text: (a.textContent || '').trim().slice(0, 80), from_page: page });
  }, true);
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f && f.tagName === 'FORM') gtag('event', 'generate_lead', { form_page: page });
  }, true);
})();
