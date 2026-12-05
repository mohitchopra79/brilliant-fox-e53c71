/* Guest voices (index.html).
   Reads the same public feed as the journey archive: reviews travellers wrote
   in the client portal and the team approved with "Show on website". The
   section stays hidden until at least one approved review with text exists,
   so nothing is ever shown that a guest did not write.

   The section lists the tours to read in data-archives (comma-separated tour
   ids) and names each one in data-tour-<id>="Tour name|page.html". */
(function () {
  var FEED = 'https://app.travelpals.us/api/feedback?archive=';
  var MAX = 3, LIMIT = 300;

  /* Reviews added by hand — for example ones guests posted on TripAdvisor.
     Copy the guest's words exactly; never write or reword one.
       { text: "…", name: "Linda R.", hometown: "Madison, Wisconsin", rating: 5,
         source: "TripAdvisor · March 2026", url: "https://www.tripadvisor…" }  */
  var CURATED = [];
  var sec = document.getElementById('guest-voices');
  var grid = document.getElementById('voices-grid');
  if (!sec || !grid || !window.fetch) return;
  var ids = (sec.getAttribute('data-archives') || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  if (!ids.length) return;

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function clip(s) {
    s = String(s).replace(/\s+/g, ' ').replace(/\s+([!?.,;:])/g, '$1').trim();
    if (s.length <= LIMIT) return s;
    return s.slice(0, LIMIT).replace(/\s+\S*$/, '') + '…';
  }

  Promise.all(ids.map(function (id) {
    return fetch(FEED + encodeURIComponent(id))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        var tour = (sec.getAttribute('data-tour-' + id) || '').split('|');
        return ((d && d.reviews) || []).filter(function (r) { return r && r.text && String(r.text).trim(); })
          .map(function (r) { return { r: r, tour: tour[0] || '', href: tour[1] || '' }; });
      })
      .catch(function () { return []; });
  })).then(function (lists) {
    var all = [].concat.apply([], lists).concat(CURATED.filter(function (r) { return r && r.text; })
      .map(function (r) { return { r: r, tour: r.source || '', href: r.url || '' }; }));
    if (!all.length) return;
    all.sort(function (a, b) {
      return (b.r.featured ? 1 : 0) - (a.r.featured ? 1 : 0) || (+b.r.rating || 0) - (+a.r.rating || 0) ||
        String(b.r.date || '').localeCompare(String(a.r.date || ''));
    });
    all = all.slice(0, MAX);
    grid.className = 'voices-grid n' + all.length;
    all.forEach(function (x) {
      var card = el('figure', 'voice');
      var n = Math.max(0, Math.min(5, Math.round(+x.r.rating || 0)));
      if (n) {
        var stars = el('div', 'stars', '★★★★★'.slice(0, n));
        stars.setAttribute('aria-label', 'Rated ' + n + ' out of 5');
        card.appendChild(stars);
      }
      card.appendChild(el('blockquote', '', '“' + clip(x.r.text) + '”'));
      var cap = el('figcaption');
      cap.appendChild(el('span', 'who', x.r.name || 'A Travel Pals guest'));
      var meta = [x.r.hometown, x.tour].filter(Boolean).join(' · ');
      if (meta) {
        if (x.href) { var a = el('a', 'trip', meta); a.href = x.href; if (/^https?:/.test(x.href)) { a.target = '_blank'; a.rel = 'noopener'; } cap.appendChild(a); }
        else cap.appendChild(el('span', 'trip', meta));
      }
      card.appendChild(cap);
      grid.appendChild(card);
    });
    sec.hidden = false;
  });
})();
