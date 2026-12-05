/* Journey archive renderer — shared by every completed-tour page.
   Reads window.TP_ARCHIVE — the tour's own archive-<tour>.js, plus the live
   feed of approved guest memories from the client portal, loaded by a
   <script> tag just before this file — and fills the Traveller
   Stories band, the Photo Library and the counts. With no data it leaves the
   page's built-in "opening soon" state untouched. All traveller text is
   inserted as text, never as HTML. */
(function () {
  var A = window.TP_ARCHIVE || {};
  var reviews = (A.reviews || []).filter(function (r) { return r && r.text; });
  var photos = (A.photos || []).filter(function (p) { return p && p.src; });
  var portal = A.portal || 'https://client.app.travelpals.us';

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  /* Photograph addresses arrive ready to use (the portal's are signed links), so they are
     quoted for CSS rather than re-encoded. */
  function bg(node, src) { node.style.backgroundImage = 'url("' + String(src).replace(/[\\"\n\r]/g, function (c) { return encodeURIComponent(c); }) + '")'; }
  function stars(n) {
    n = Math.max(0, Math.min(5, Math.round(n)));
    var s = el('div', 'stars');
    s.style.color = 'var(--gold-soft)';
    s.setAttribute('aria-label', n + ' out of 5 stars');
    s.appendChild(document.createTextNode('★★★★★'.slice(0, n)));
    if (n < 5) { var d = el('span', null, '★★★★★'.slice(n)); d.style.opacity = '0.3'; s.appendChild(d); }
    return s;
  }
  function who(r) {
    var w = el('div', 'rv-who');
    w.appendChild(el('div', 'av', (r.name || '?').trim().charAt(0).toUpperCase()));
    var d = el('div');
    d.appendChild(el('div', 'n', r.name || 'A traveller'));
    var line = el('div', 'w', r.hometown ? r.hometown + ' · ' : '');
    line.appendChild(el('span', 'verified', '✓ Verified traveller'));
    d.appendChild(line); w.appendChild(d);
    return w;
  }

  /* ---------- Photo library + lightbox ---------- */
  var visible = [], pos = 0, current = 'All', lb = document.getElementById('lb');
  function credit(p) { return [p.stop, p.by ? 'Photo by ' + p.by : ''].filter(Boolean).join(' · '); }
  function show() {
    var p = photos[visible[pos]], img = document.getElementById('lbImg');
    img.src = p.src; img.alt = p.caption || '';
    document.getElementById('lbC').textContent = p.caption || '';
    document.getElementById('lbBy').textContent = credit(p);
    document.getElementById('lbCount').textContent = (pos + 1) + ' / ' + visible.length;
  }
  function open(i) {
    if (visible.indexOf(i) < 0) setFilter('All');
    pos = Math.max(0, visible.indexOf(i)); show();
    lb.classList.add('open'); document.body.style.overflow = 'hidden';
  }
  function close() { lb.classList.remove('open'); document.body.style.overflow = ''; }
  function step(d) { pos = (pos + d + visible.length) % visible.length; show(); }
  var grid, chips, shown;
  function setFilter(s) {
    current = s; visible = [];
    [].forEach.call(chips.children, function (c) { c.classList.toggle('on', c.dataset.stop === s); });
    [].forEach.call(grid.children, function (f) {
      var ok = s === 'All' || f.dataset.stop === s;
      f.classList.toggle('hide', !ok);
      if (ok) visible.push(+f.dataset.i);
    });
    shown.textContent = visible.length === photos.length ? photos.length + ' photographs' : visible.length + ' of ' + photos.length + ' photographs';
  }
  function openBySrc(src) {
    for (var i = 0; i < photos.length; i++) if (photos[i].src === src) { open(i); return; }
  }

  if (photos.length && document.getElementById('libBody') && lb) {
    var body = document.getElementById('libBody');
    body.textContent = '';
    var T = function (id, html) { var n = document.getElementById(id); if (n) n.innerHTML = html; };
    T('libEyebrow', 'The Photo Library');
    T('libTitle', 'One journey, <em>through the group\u2019s eyes.</em>');
    T('libLede', photos.some(function (p) { return p.stop; })
      ? 'Photographs contributed by the travellers themselves. Filter by stop, open any frame to see it full-size, and find who took it.'
      : 'Photographs contributed by the travellers themselves. Open any frame to see it full-size, and find who took it.');
    chips = el('div', 'chips'); grid = el('div', 'masonry');
    var foot = el('div', 'lib-foot'); shown = el('span');
    foot.appendChild(shown);
    var add = el('a', 'btn-text', 'Add your photographs →'); add.href = '#share'; foot.appendChild(add);

    photos.forEach(function (p, i) {
      var f = el('figure'); f.tabIndex = 0; f.dataset.stop = p.stop || ''; f.dataset.i = i;
      var img = el('img'); img.loading = 'lazy'; img.src = p.thumb || p.src;
      img.alt = [p.caption, p.stop].filter(Boolean).join(' — ') || 'Photograph from the journey';
      f.appendChild(img);
      var cap = el('figcaption');
      if (p.caption) cap.appendChild(el('div', 'c', p.caption));
      if (credit(p)) cap.appendChild(el('div', 'by', credit(p)));
      if (cap.childNodes.length) f.appendChild(cap);
      f.addEventListener('click', function () { open(i); });
      f.addEventListener('keydown', function (e) { if (e.key === 'Enter') open(i); });
      grid.appendChild(f);
    });
    var order = ['All'].concat((A.stops || []).filter(function (s) { return photos.some(function (p) { return p.stop === s; }); }));
    photos.forEach(function (p) { if (p.stop && order.indexOf(p.stop) < 0) order.push(p.stop); });
    order.forEach(function (s) {
      var n = s === 'All' ? photos.length : photos.filter(function (p) { return p.stop === s; }).length;
      var b = el('button', 'chip', s); b.type = 'button'; b.dataset.stop = s; b.appendChild(el('b', null, n));
      b.addEventListener('click', function () { setFilter(s); });
      chips.appendChild(b);
    });
    if (order.length > 2) body.appendChild(chips);
    body.appendChild(grid); body.appendChild(foot);
    setFilter('All');

    document.getElementById('lbX').onclick = close;
    document.getElementById('lbP').onclick = function () { step(-1); };
    document.getElementById('lbN').onclick = function () { step(1); };
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
    });
    var tp = document.getElementById('tabPhotos'); if (tp) tp.textContent = photos.length;
  }

  /* ---------- Traveller stories ---------- */
  if (reviews.length && document.getElementById('rvBody')) {
    var rb = document.getElementById('rvBody'); rb.textContent = '';
    var band = document.getElementById('stories'); if (band) band.hidden = false;
    var tabLink = document.getElementById('tabStoriesLink'); if (tabLink) tabLink.hidden = false;
    var rated = reviews.filter(function (r) { return +r.rating > 0; });
    var avg = rated.length ? rated.reduce(function (t, r) { return t + (+r.rating); }, 0) / rated.length : 0;
    var avgTxt = avg.toFixed(1);

    var sc = document.getElementById('rvScore');
    if (sc && rated.length) {
      var big = el('div', 'big', avgTxt); big.appendChild(el('small', null, ' / 5')); sc.appendChild(big);
      var st = stars(avg); st.style.fontSize = '16px'; st.style.marginTop = '8px'; sc.appendChild(st);
      sc.appendChild(el('div', 'meta', reviews.length + (reviews.length === 1 ? ' review' : ' reviews')));
      sc.hidden = false;
    }

    var feat = reviews.filter(function (r) { return r.featured; })[0];
    var rest = reviews.filter(function (r) { return r !== feat; });
    if (feat) {
      var fx = el('div', 'rv-feature');
      if (feat.photos && feat.photos[0]) { var pic = el('div', 'pic'); bg(pic, feat.photos[0]); fx.appendChild(pic); }
      else fx.classList.add('nopic');
      var tx = el('div', 'txt');
      tx.appendChild(el('div', 'mark', '“'));
      tx.appendChild(el('p', 'q', feat.text));
      tx.appendChild(who(feat));
      fx.appendChild(tx); rb.appendChild(fx);
    }
    var LIMIT = 6, g = el('div', 'rv-grid');
    rest.forEach(function (r, idx) {
      var c = el('article', 'rv-card');
      if (idx >= LIMIT) c.hidden = true;
      if (+r.rating > 0) c.appendChild(stars(r.rating));
      if (r.title) c.appendChild(el('h4', null, r.title));
      var full = String(r.text), p = el('p');
      if (full.length > 300) {
        p.textContent = full.slice(0, 280).replace(/\s+\S*$/, '') + '…';
        var m = el('button', 'more', 'Read more'); m.type = 'button';
        m.addEventListener('click', function () { p.textContent = full; m.remove(); });
        c.appendChild(p); c.appendChild(m);
      } else { p.textContent = full; c.appendChild(p); }
      if (r.photos && r.photos.length) {
        var th = el('div', 'rv-thumbs');
        r.photos.slice(0, 4).forEach(function (src) {
          var t = el('i'); bg(t, src); t.setAttribute('role', 'button'); t.setAttribute('aria-label', 'View photograph');
          t.addEventListener('click', function () { openBySrc(src); });
          th.appendChild(t);
        });
        if (r.photos.length > 4) th.appendChild(el('i', 'more', '+' + (r.photos.length - 4)));
        c.appendChild(th);
      }
      if (r.reply) { var rp = el('div', 'reply'); rp.appendChild(el('b', null, 'From Travel Pals')); rp.appendChild(document.createTextNode(r.reply)); c.appendChild(rp); }
      c.appendChild(who(r));
      g.appendChild(c);
    });
    if (rest.length) rb.appendChild(g);
    var more = el('div', 'rv-more');
    if (rest.length > LIMIT) {
      var all = el('button', 'btn btn-line', 'Read all ' + reviews.length + ' reviews'); all.type = 'button';
      all.addEventListener('click', function () { [].forEach.call(g.children, function (c) { c.hidden = false; }); all.remove(); });
      more.appendChild(all);
    }
    var w = el('a', 'btn btn-gold', 'Travelled with us? Write yours →'); w.href = portal; w.style.marginLeft = '10px';
    more.appendChild(w); rb.appendChild(more);

    var ts = document.getElementById('tabStories'); if (ts) ts.textContent = reviews.length;
    var led = document.getElementById('arcLedger');
    if (led && rated.length) {
      var cell = el('div', 'cell'); cell.appendChild(el('div', 'k', 'Traveller Rating'));
      var v = el('div', 'v', avgTxt + ' '); v.appendChild(el('small', null, '/ 5')); cell.appendChild(v);
      var s2 = stars(avg); s2.style.color = ''; cell.appendChild(s2); led.appendChild(cell);
    }
  }
  var led2 = document.getElementById('arcLedger');
  if (led2 && photos.length) {
    var c2 = el('div', 'cell'); c2.appendChild(el('div', 'k', 'Photographs Shared')); c2.appendChild(el('div', 'v', photos.length));
    led2.insertBefore(c2, led2.children[4] || null);
  }
})();
