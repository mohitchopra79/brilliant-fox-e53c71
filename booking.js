/* Booking page for travelpals.us.

   Nothing about the tours is written into this file. The page reads them from the site itself:
     - which tours exist: the "Group Tours" and "Private Journeys" menus in this page's own navigation;
     - each tour's photo: its page's og:image;
     - each group tour's departure dates, from its page, looking in this order:
         1. any element with data-booking-dates="date one | date two"   (the simplest thing to add to a new tour page)
         2. departure cards   (.dep-card with .dep-dates and .dep-year)
         3. departure cells   (.dep-cell with .dep-month and .dep-date; .dep-sold ones are left out)
         4. the tour's card on tours.html   (.dates)
   So a tour added to the navigation, with its dates on its own page, appears here in the tiles and in the form.

   A visitor arriving from an itinerary page (or by booking.html?tour=that-page.html) finds that tour already chosen. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var file = function (href) { return (href || '').split('#')[0].split('?')[0].split('/').pop(); };
  var clean = function (s) { return (s || '').replace(/\s+/g, ' ').trim(); };
  var SKIP = { 'tours.html': 1, 'private.html': 1, 'completed-tours.html': 1 };

  function fromMenu(index, kind) {
    var li = $$('#nav-links > li')[index]; if (!li) return [];
    return $$('.nav-dropdown-menu a', li).filter(function (a) { return !SKIP[file(a.getAttribute('href'))]; }).map(function (a) {
      var dur = $('.nav-dur', a), name = clean(a.childNodes[0] && a.childNodes[0].textContent);
      return { kind: kind, page: file(a.getAttribute('href')), name: name, length: dur ? clean(dur.textContent).replace('◆', '·') : '', dates: [], img: '' };
    });
  }
  var tours = fromMenu(0, 'group').concat(fromMenu(1, 'private'));

  function parse(html) { return new DOMParser().parseFromString(html, 'text/html'); }
  function get(url) { return fetch(url).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }); }
  function year(s) { var m = /(20\d\d)/.exec(s || ''); return m ? m[1] : ''; }

  function datesFrom(doc) {
    var out = [], hook = $('[data-booking-dates]', doc);
    if (hook) return hook.getAttribute('data-booking-dates').split('|').map(clean).filter(Boolean);
    $$('.dep-card', doc).forEach(function (c) {
      var d = clean(($('.dep-dates', c) || {}).textContent), y = year(($('.dep-year', c) || {}).textContent), f = clean(($('.dep-flag', c) || {}).textContent);
      if (d) out.push(d + (y && d.indexOf(y) < 0 ? ' ' + y : '') + (f ? ' · ' + f : ''));
    });
    if (out.length) return out;
    $$('.dep-cell', doc).forEach(function (c) {
      if (c.classList.contains('dep-sold')) return;
      var d = clean(($('.dep-date', c) || {}).textContent), y = year(($('.dep-month', c) || {}).textContent);
      if (d) out.push(d + (y ? ' ' + y : ''));
    });
    return out;
  }

  function load() {
    return get('tours.html').then(function (listHtml) {
      var list = listHtml ? parse(listHtml) : null;
      return Promise.all(tours.map(function (t) {
        return get(t.page).then(function (html) {
          if (!html) return;
          var doc = parse(html), og = $('meta[property="og:image"]', doc);
          if (og) t.img = (og.getAttribute('content') || '').replace(/^https?:\/\/[^/]+\//, '');
          if (!t.img) { var bg = /url\(['"]?(images\/[^'")]+)/.exec(html); if (bg) t.img = bg[1]; }
          if (t.kind !== 'group') return;
          t.dates = datesFrom(doc);
          if (!t.dates.length && list) {
            var card = $$('a.tour-card', list).filter(function (a) { return file(a.getAttribute('href')) === t.page; })[0];
            var d = card && clean(($('.dates', card) || {}).textContent);
            if (d) t.dates = [d];
          }
        });
      }));
    });
  }

  var form = $('#bk-form'), tourSel = $('#bk-tour'), dateSel = $('#bk-date'), dateWrap = $('#bk-date-wrap'), whenWrap = $('#bk-when-wrap');

  function tile(t) {
    var a = document.createElement('article'); a.className = 'bk-tile'; a.setAttribute('data-page', t.page);
    var when = t.kind === 'private' ? 'Any date you choose' : !t.dates.length ? 'Dates on request' : t.dates.length === 1 ? t.dates[0] : t.dates.length + ' departures';
    a.innerHTML = '<div class="bk-tile-img"></div><div class="bk-tile-body"><div class="bk-tile-meta"></div><h3></h3><p class="bk-tile-when"></p>' +
      '<div class="bk-tile-go"><button type="button" class="btn">Book this journey</button><a class="btn-text">View itinerary →</a></div></div>';
    if (t.img) { var i = new Image(); i.src = t.img; i.alt = t.name; i.loading = 'lazy'; $('.bk-tile-img', a).appendChild(i); }
    $('.bk-tile-meta', a).textContent = t.length || (t.kind === 'private' ? 'Private journey' : 'Group tour');
    $('h3', a).textContent = t.name; $('.bk-tile-when', a).textContent = when;
    $('a', a).href = t.page;
    $('button', a).addEventListener('click', function () { choose(t.page, true); });
    return a;
  }

  function fillDates() {
    var t = tours.filter(function (x) { return x.page === tourSel.value; })[0];
    var group = t && t.kind === 'group';
    dateWrap.style.display = group ? '' : 'none'; whenWrap.style.display = t && !group ? '' : 'none';
    dateSel.required = !!group; $('#bk-when').required = !!(t && !group);
    dateSel.textContent = '';
    if (!group) return;
    var opts = t.dates.length ? t.dates : ['Dates to be confirmed with Travel Pals'];
    if (opts.length > 1) dateSel.add(new Option('Please choose', ''));
    opts.forEach(function (d) { dateSel.add(new Option(d, d)); });
    $('#bk-tour-name').value = t.name; $('#bk-kind').value = 'Group tour';
  }

  function choose(page, scroll) {
    if (!tours.some(function (t) { return t.page === page; })) return false;
    tourSel.value = page; fillDates();
    var t = tours.filter(function (x) { return x.page === page; })[0];
    $('#bk-tour-name').value = t.name; $('#bk-kind').value = t.kind === 'group' ? 'Group tour' : 'Private journey';
    $$('.bk-tile').forEach(function (el) { el.classList.toggle('on', el.getAttribute('data-page') === page); });
    var note = $('#bk-chosen'); note.textContent = ''; note.appendChild(document.createTextNode('You are booking: '));
    var b = document.createElement('b'); b.textContent = t.name; note.appendChild(b); note.style.display = 'block';
    if (scroll) $('#booking-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }

  function build() {
    [['group', '#bk-group', 'Group tours'], ['private', '#bk-private', 'Private journeys']].forEach(function (g) {
      var grid = $(g[1]), og = document.createElement('optgroup'); og.label = g[2]; grid.textContent = '';
      tours.filter(function (t) { return t.kind === g[0]; }).forEach(function (t) { grid.appendChild(tile(t)); og.appendChild(new Option(t.name + (t.length ? '  ·  ' + t.length : ''), t.page)); });
      tourSel.appendChild(og);
    });
    tourSel.addEventListener('change', function () { if (tourSel.value) choose(tourSel.value, false); else { fillDates(); $('#bk-chosen').style.display = 'none'; } });
    fillDates();
    /* Arriving from an itinerary: ?tour= wins, then the page the visitor came from. */
    var q = /[?&]tour=([^&#]+)/.exec(location.search), want = q ? decodeURIComponent(q[1]) : '';
    if (!want && document.referrer) { try { var u = new URL(document.referrer); if (u.host === location.host) want = file(u.pathname); } catch (e) {} }
    if (want) choose(want, !!q);
  }

  /* Companions: one name line per extra traveller. */
  var pax = $('#bk-pax'), others = $('#bk-others');
  function companions() {
    var n = Math.max(0, parseInt(pax.value, 10) - 1), have = $$('.field', others).length, i;
    for (i = have; i < n; i++) {
      var f = document.createElement('div'); f.className = 'field';
      f.innerHTML = '<label></label><input type="text" placeholder="Full name, as on passport" autocomplete="off" />';
      $('label', f).textContent = 'Traveller ' + (i + 2) + ' · full name'; $('input', f).name = 'Traveller ' + (i + 2);
      others.appendChild(f);
    }
    $$('.field', others).forEach(function (f, k) { f.style.display = k < n ? '' : 'none'; $('input', f).disabled = k >= n; });
    $('#bk-room-wrap').style.display = '';
  }
  pax.addEventListener('change', companions); companions();

  /* PAN: asked only of guests resident in India. The check is on the format alone
     (five letters, four digits, one letter; the fourth letter is the holder type). It cannot tell whether the PAN is genuine. */
  var country = $('#bk-country'), pan = $('#bk-pan'), panHint = $('#bk-pan-hint'), PAN_HINT = panHint.textContent, PAN_RE = /^[A-Z]{3}[ABCFGHJLPT][A-Z][0-9]{4}[A-Z]$/;
  function panCheck(final) {
    var val = pan.value = pan.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10), ok = PAN_RE.test(val);
    var bad = !ok && !pan.disabled && (final || val.length === 10) && (final || val.length > 0);
    var why = !val ? 'Please enter your PAN.' : val.length < 10 ? 'A PAN has ten characters. You have entered ' + val.length + '.'
      : 'That does not look like a PAN. It should read as five letters, four digits and one letter, for example ABCPK1234F.';
    pan.setCustomValidity(ok || pan.disabled ? '' : why);
    pan.classList.toggle('ok', ok); pan.classList.toggle('bad', bad);
    panHint.classList.toggle('ok', ok); panHint.classList.toggle('bad', bad);
    panHint.textContent = ok ? 'Thank you. That PAN is in the correct format.' : bad ? why : PAN_HINT;
    return ok;
  }
  function panShow() {
    var on = country.value === 'India';
    $('#bk-pan-wrap').style.display = on ? '' : 'none'; pan.disabled = !on; pan.required = on;
    if (!on) pan.value = '';
    panCheck(false);
  }
  pan.addEventListener('input', function () { panCheck(false); });
  pan.addEventListener('blur', function () { if (pan.value) panCheck(true); });
  country.addEventListener('change', panShow); panShow();

  $('#bk-extra').addEventListener('change', function () { $('#bk-extra-wrap').style.display = this.value === 'Yes, please' ? '' : 'none'; });

  /* Every request is filed in the Travel Pals app (Lead Pipeline, stage New, source Website), which also emails the sales desk
     and sends the traveller an acknowledgement. If the app cannot be reached the form is sent by FormSubmit email instead. */
  var INTAKE = 'https://app.travelpals.us/api/leads/intake';
  function fileLead(lead) {
    return fetch(INTAKE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.lead) throw new Error(j.error || 'not saved'); return j; }); });
  }
  /* The app keeps one card for a traveller who writes twice within a month and does not store the second message,
     so in that case the details are also emailed. */
  function emailCopy(form) {
    var o = {}; [].forEach.call(form.elements, function (el) { if (el.name && el.name !== '_honey' && el.name !== '_next' && (el.type !== 'checkbox' || el.checked)) o[el.name] = el.value; });
    try { fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(o) }).catch(function () {}); } catch (e) {}
  }

  /* Spam guards never fail silently: the visitor is told, and a second press sends. */
  var shownAt = Date.now(), tries = 0;
  form.addEventListener('submit', function (e) {
    var hp = form.elements._honey, msg = $('#bk-msg');
    if (tries === 0 && (hp.value || Date.now() - shownAt < 4000)) {
      e.preventDefault(); tries++; hp.value = '';
      msg.textContent = 'One moment. Please press the button once more to send your booking.'; msg.style.display = 'block'; return;
    }
    $('#bk-date-text').value = dateSel.required ? dateSel.value : $('#bk-when').value;
    if (!window.fetch) return;                       /* very old browser: plain email send */
    e.preventDefault();
    var btn = $('#bk-send'); btn.disabled = true; btn.textContent = 'Sending your booking…'; msg.style.display = 'none';
    var v = function (n) { var el = form.elements[n]; return el ? clean(el.value) : ''; };
    var lines = [['Booking form', v('Type')], ['Tour', v('Tour')], ['Departure', v('Departure')], ['Travellers', v('Travellers')]];
    $$('input', others).forEach(function (i) { if (!i.disabled && i.value) lines.push([i.name, clean(i.value)]); });
    lines = lines.concat([['Room sharing', v('Room sharing')], ['Flights', v('Flight arrangements')], ['Requests', v('Additional arrangements') === 'Yes, please' ? v('Additional details') || 'Yes, please ask me' : ''],
      ['Nationality', v('Nationality')], ['PAN', pan.disabled ? '' : v('PAN')], ['Address', [v('Street address'), v('City'), v('State or province'), v('Postal code'), v('Country')].filter(Boolean).join(', ')],
      ['Newsletter', form.elements.Newsletter.checked ? 'Yes' : 'No']]);
    fileLead({
      name: v('Primary traveller'), email: v('Email'), phone: v('Phone'), source: 'Website', source_detail: 'Booking form · ' + (tourSel.value || 'booking.html'),
      destinations: v('Tour'), approx_dates: v('Departure'), party_size: v('Travellers'), trip_type: v('Type'),
      notes: lines.filter(function (l) { return l[1]; }).map(function (l) { return l[0] + ': ' + l[1]; }).join('\n')
    }).then(function (j) {
      if (j.repeat) emailCopy(form);
      form.style.display = 'none'; var th = $('#bk-thanks'); th.style.display = 'block'; th.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }).catch(function () { form.submit(); });
  });

  if (/[?&]sent=1/.test(location.search)) { $('#bk-thanks').style.display = 'block'; $('#bk-thanks').scrollIntoView({ block: 'center' }); }

  load().then(build, build);
})();
