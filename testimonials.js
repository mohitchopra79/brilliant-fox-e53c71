/* Guest voices (index.html).
   Reads the same public feed as the journey archive: reviews travellers wrote
   in the client portal and the team approved with "Show on website". The
   section stays hidden until at least one approved review with text exists,
   so nothing is ever shown that a guest did not write.

   The section lists the tours to read in data-archives (comma-separated tour
   ids) and names each one in data-tour-<id>="Tour name|page.html". */
(function () {
  var FEED = 'https://app.travelpals.us/api/feedback?archive=';
  var MAX = 12, LIMIT = 300;

  /* Reviews added by hand — for example ones guests posted on TripAdvisor.
     Copy the guest's words exactly; never write or reword one.
       { text: "…", name: "Linda R.", hometown: "Madison, Wisconsin", rating: 5,
         source: "TripAdvisor · March 2026", url: "https://www.tripadvisor…" }  */
  var TA = 'https://www.tripadvisor.ca/Attraction_Review-g304551-d13321942-Reviews-Travel_Pals_India-New_Delhi_National_Capital_Territory_of_Delhi.html';
  /* Copied word for word from the Travel Pals page on TripAdvisor. `date` only sets the order (newest first). */
  var CURATED = [
    { name: "Catherine", hometown: "Tel Aviv, Israel", rating: 5, source: "TripAdvisor · December 2026", date: "2026-12-15", url: TA,
      text: "We had an absolutely wonderful trip to India, made truly unforgettable thanks to the outstanding organisation and professionalism of Jagdeep, our travel organiser, Everything was perfectly planned and coordinated, with an exceptional level of attention to detail. The choice of hotels and lodges was excellent, and the guides and drivers were simply outstanding. A very special mention goes to Raj, whose knowledge, kindness and passion made our experience even more memorable. From start to finish, everything ran seamlessly. We felt in very good hands throughout the journey. A huge thank you for organising such an incredible trip with such care, dedication and expertise. We could not have asked for a better experience and would wholeheartedly recommend your services to anyone planning a trip to India!" },
    { name: "Kay H", hometown: "", rating: 5, source: "TripAdvisor · November 2026", date: "2026-11-28", url: TA,
      text: "Travel Pals coordinated all the logistics in superior, outstanding fashion! Our guide was second to none! The personal attention from him and the agency made the experience so very special. I highly recommend them!" },
    { name: "Laura B", hometown: "", rating: 5, source: "TripAdvisor · November 2026", date: "2026-11-15", url: TA,
      text: "Travel Pals covered every detail of our 16 day, 5 city trip from Delhi to Mumbai. Hotel, airport, train and car transfers were seamless and we always had someone a phone call away to help us if needed. The hotels were top-notch and the service was far beyond our expectations. There was great attention paid to our personal safety and we never felt locked into our itinerary. We had world class guides which allowed us to extract so much more information about India. A special thank you to the whole Travel Pals family, Mohit Chopra who communicated with us through our entire trip, Jagdeep for keeping us on task and confirming every move/change we made, and all of our guides. Our most memorable guides were Rani, Sangita, Atul, and Kamal. They all brought the history and culture of India to life for us. We are grateful for them. We also spent several days with one of our drivers, Rakesh. He not only exceeded our expectations as a driver, he acted as our guide to the local culture between our destinations. What a gift to us! Thank you Travel Pals and all the Oberoi Hotel employees for going above and beyond. While every single Oberoi Hotel employee has impacted us in a positive way, one will live in our minds and hearts forever. Endrea with Oberoi in Jaipur spent a good amount of time with us answering all of our questions and giving us clarity into the culture and human condition of the Indian people. Again, thank you Travel Pals, Oberoi Hotels, Our guides, and the entire country of India for your gracious gift of travel. You will see us again." },
    { name: "A & A Staffs", hometown: "", rating: 5, source: "TripAdvisor · February 2026", date: "2026-02-15", url: TA,
      text: "We've now done three tours in India with Travel Pals and once again they've shown us that they're masters of their art! In addition to joining their brilliantly crafted group tour itinerary under the auspices of Darjeeling Tours UK Ltd, which encompassed visits to the three Himalayan Narrow Gauge railways (plus numerous cultural highlights including visits to Dharamshala and Chandigargh), we chose to extend our holiday by adding extra days both in Punjab and, at the conclusion of the main tour, in Kolkata. Travel Pals' locally appointed representatives ensured that everything also worked seamlessly once we were nominally left to our own devices; the point being that you can have complete confidence in fulfilling any ambitions that go beyond simply adhering to a group tour itinerary. The main tour itself nonetheless also demonstrated just how professionally and positively Travel Pals (and their tireless Tour Manager Jagdeep Patel) respond when the 'hiccups' that invariably occur 'on the ground' in India threaten to 'derail' proceedings! So whilst not everything 'went to plan' we were never in danger of being short changed! Thoroughly recommended, be it for group arrangements and / or individual travel!" },
    { name: "Beverlyd313", hometown: "Toronto, Canada", rating: 5, source: "TripAdvisor · May 2025", date: "2025-05-15", url: TA,
      text: "We worked with Travel Pals for our trip to India. We booked a journey through the Golden Triangle with them and included a safari in Rathambore. From the time of contact to boarding our departure flight, Travel Pals took care of every single detail. When we arrived in India we received a warm welcome. There was daily communication to ensure we were ok with the day's activities. Any changes we requested were immediately implemented. We enjoyed each hotel we stayed at. Our driver was the best. He anticipated our every need ahead of time making our journey as smooth as ever. We plan to return to India and would definitely book again with Travel Pals" },
    { name: "Farringford", hometown: "United Kingdom", rating: 5, source: "TripAdvisor · April 2023", date: "2023-04-15", url: TA,
      text: "Travel Pals were simply amazing. They planned and organised our trip to perfection. Their attention to detail was great and they really listened to our concerns and ideas. When we were there, the team were incredibly friendly wherever we went and no issue was too big for them. They were lovely to our family and looked after us brilliantly. I cannot rate them highly enough and would recommend them to anyone looking to book a trip to India. My parents used them and recommended them to us and we will recommend them to our friends and family in turn. Thank you to the whole team,!" },
    { name: "2love2hike", hometown: "", rating: 5, source: "TripAdvisor · September 2022", date: "2022-09-15", url: TA,
      text: "We've just returned from spending 2 weeks in India with Travel Pals India. It is not an exaggeration to say that every option was well thought out and executed. We stayed at beautiful Oberoi properties, had tremendous guides, enjoyed delicious cuisine and in every way had a seamless experience. Our holiday began with a luxury transfer to the Oberoi Delhi after a 15 hour flight from New York. From our first dinner to our last breakfast our meals were incredible. Every new location had a top level local guide. We traveled by car, train, airplane and boat and a bicycle rickshaw in Old Delhi. When checking in for flights or trains there was always someone there who spoke the language and could smooth over any travel wrinkles. We experienced the Taj Mahal at first light with a guide who knew all the best spots for photos. Our guides helped us navigate areas with pushy street touts and shared the best places to purchase souvenirs. We learned how hand tied rugs are made as well as hand stamped fabric. There was a demonstration on marble inlay before we went to the Taj Mahal so we could truly appreciate the time consuming effort of the artisans who built the Taj. I never would have realized that all the art and script on the Taj was hand carved and inlaid stone. Our hotel in Agra had an amazing view of the Taj from our room. We stayed in a luxury tent in Ranthambhore and even though we didn't see a tiger on either safari drive, morning or evening we still saw so much wildlife and learned about the national park. The open Jeep drive allowed us to fully experience the controlled chaos of the streets. The honking, driving and cows were all a big part of why we fell in love with India. I could go on. But, YOU should just go! Travel Pals have more than 30 years of experience. Go with the best, you won't regret it!" },
    { name: "Thomas M", hometown: "McLean, Virginia", rating: 5, source: "TripAdvisor · November 2019", date: "2019-11-15", url: TA,
      text: "Travel Pals designed a 3 week excursion through India for us visiting key cities and Tiger Preserves. The goals of our trip were to see at least one Tiger, visit the Taj Mahal, and learn more about Indian history and culture. We saw 12 tigers (don't expect this – we were very lucky) and the Taj Mahal, and plenty of other historic sites. Travel Pals' planning and execution were outstanding and we heartily recommend them to anyone planning a trip to India. They are the best travel agency we've ever worked with; and we travel extensively. We were escorted by drivers and expert guides, most of whom were outstanding (the others were very good). The accommodations were top-of-the-line (Taj and Oberoi hotels and wildlife camps) as were the travel arrangements (we did travel economy class on flights but none were very long). If we venture to India or Asia again we will definitely use Travel Pals. They are THE BEST." },
    { name: "AdamandEve1", hometown: "Edinburgh, United Kingdom", rating: 5, source: "TripAdvisor · January 2017", date: "2017-01-15", url: TA,
      text: "20 trips in 20 years, to all parts of India, with groups of all sizes, all faultless, is a record anyone can be proud of. In addition, we have recommended Travel Pals to countless friends, in the sure knowledge that they can concentrate on enjoying India as the practicalities are taken care of so well. Things happen and whatever the situation, Travel Pals have always found a good solution." }
  ];
  var sec = document.getElementById('guest-voices');
  var grid = document.getElementById('voices-grid');
  if (!sec || !grid || !window.fetch) return;
  var ids = (sec.getAttribute('data-archives') || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  if (!ids.length) return;

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function clip(s) {
    s = String(s).replace(/\s+/g, ' ').replace(/\s+([!?.,;:])/g, '$1').trim();
    if (s.length <= LIMIT) return s;
    /* Too long for a card: stop at the end of the last whole sentence that fits. */
    var cut = s.slice(0, LIMIT), m = cut.match(/^[\s\S]{80,}[.!?](?=\s)/);
    return (m ? m[0] : cut.replace(/\s+\S*$/, '')) + ' …';
  }

  /* More than three reviews: one row that scrolls sideways — by swipe, by the
     arrows, and slowly on its own until the visitor touches it. */
  function carousel(total) {
    grid.setAttribute('tabindex', '0');
    grid.setAttribute('aria-label', 'Guest reviews');
    var nav = el('div', 'voices-nav'), prev = el('button', '', '←'), next = el('button', '', '→'), count = el('span', 'voices-count');
    prev.type = next.type = 'button';
    prev.setAttribute('aria-label', 'Previous reviews'); next.setAttribute('aria-label', 'More reviews');
    /* Arrows sit on either side of the row; the counter stays beneath it. */
    var wrap = el('div', 'voices-wrap');
    grid.parentNode.insertBefore(wrap, grid);
    wrap.appendChild(prev); wrap.appendChild(grid); wrap.appendChild(next);
    prev.className = 'voices-arrow va-prev'; next.className = 'voices-arrow va-next';
    nav.appendChild(count);
    wrap.parentNode.insertBefore(nav, wrap.nextSibling);
    function step() { var c = grid.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : grid.clientWidth; }
    function atEnd() { return grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 4; }
    function show() {
      var first = Math.round(grid.scrollLeft / step()) + 1, per = Math.max(1, Math.round(grid.clientWidth / step()));
      var last = atEnd() ? total : Math.min(total, first + per - 1);
      count.textContent = (per > 1 ? Math.min(first, last) + '–' + last : last) + ' of ' + total;
    }
    function go(dir) {
      if (dir > 0 && atEnd()) grid.scrollTo({ left: 0 });
      else if (dir < 0 && grid.scrollLeft < 4) grid.scrollTo({ left: grid.scrollWidth });
      else grid.scrollBy({ left: dir * step() });
    }
    var timer = null, stopped = false;
    function stop() { stopped = true; clearInterval(timer); }
    prev.addEventListener('click', function () { stop(); go(-1); });
    next.addEventListener('click', function () { stop(); go(1); });
    ['pointerdown', 'wheel', 'keydown', 'touchstart'].forEach(function (e) { grid.addEventListener(e, stop, { passive: true }); });
    grid.addEventListener('scroll', show, { passive: true });
    window.addEventListener('resize', show);
    show();
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(function () {
      if (stopped || document.hidden || grid.matches(':hover')) return;
      var r = sec.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) go(1);
    }, 6000);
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
    var scroll = all.length > 3;
    grid.className = scroll ? 'voices-grid scroll' : 'voices-grid n' + all.length;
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
    if (scroll) carousel(all.length);
  });
})();
