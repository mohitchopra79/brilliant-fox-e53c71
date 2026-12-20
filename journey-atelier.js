/* The Journey Atelier — four questions on the Private Journeys page, answered with a
   suggested itinerary. To change what is recommended, edit JOURNEYS below:
   days     = length as published;  range = lengths it bends to comfortably
   fit      = how strongly it answers each interest, 0 (not at all) to 3 (its whole point)
   pace     = its natural tempo;  tier = the category it is published in */
(function () {
  var root = document.getElementById('atelier');
  if (!root) return;

  var DAYS = {
    d10: { label: 'up to 10 days', mid: 9, note: 'One region, seen properly' },
    d14: { label: '11 to 14 days', mid: 13, note: 'The classic first journey' },
    d18: { label: '15 to 18 days', mid: 17, note: 'North and south together' },
    d22: { label: '19 days or more', mid: 22, note: 'The grand tour' }
  };
  var INTEREST = {
    culture:  { label: 'Culture & Living Traditions', add: 'time with the people behind the places: a home-cooked dinner, a temple at aarti, a market walked with someone who shops there' },
    heritage: { label: 'Heritage & Palaces', add: 'more nights inside the story: palace hotels, old havelis and forts seen before the gates fill' },
    art:      { label: 'Art, Craft & Textiles', add: 'studio visits arranged privately: block printers, miniature painters, weavers and marble inlay workshops' },
    history:  { label: 'History & Empires', add: 'specialist guides at the monuments, so each city is read in order: Rajput, Mughal, the Raj' },
    wildlife: { label: 'Wildlife & Wilderness', add: 'two or three nights in a tiger reserve, folded into the route with two drives a day' },
    wellness: { label: 'Wellness & Stillness', add: 'a closing week of Ayurveda and yoga at Ananda in the Himalayas, or in Kerala' }
  };
  var PACE = {
    leisurely: { label: 'Leisurely', n: 0, note: 'longer stays, fewer hotel changes and mornings left open' },
    balanced:  { label: 'Balanced', n: 1, note: 'full days of discovery with the evenings kept easy' },
    spirited:  { label: 'Spirited', n: 2, note: 'more ground covered, with flights in place of the long drives' }
  };
  var TIER = {
    luxury:  { label: 'Luxury', n: 0, note: 'palace and landmark hotels of the Oberoi and Taj order' },
    deluxe:  { label: 'Deluxe', n: 1, note: 'five-star and boutique heritage hotels' },
    first:   { label: 'First Class', n: 2, note: 'well-chosen four-star hotels with character' }
  };

  var JOURNEYS = [
    { id: 'gt', name: 'The Golden Triangle', url: 'golden-triangle.html', img: 'images/taj-mahal-archway.jpg',
      alt: 'The Taj Mahal framed by a sandstone archway', days: 8, range: [7, 14], pace: 'balanced', tier: 'deluxe',
      length: '7 nights, extendable to 21', route: 'Delhi · Agra · Jaipur',
      blurb: 'Three Mughal cities in eight days, with proper time in each: the Taj at dawn, Amber Fort, the spice lanes of Old Delhi. Varanasi, Udaipur, Ranthambore or Kerala can be added as chapters.',
      fit: { culture: 2, heritage: 3, art: 1, history: 3, wildlife: 1, wellness: 0 } },
    { id: 'exotic', name: 'Exotic Luxury', url: 'exotic-luxury.html', img: 'images/amber-fort-jaipur.jpg',
      alt: 'Amber Fort above Jaipur', days: 14, range: [11, 17], pace: 'leisurely', tier: 'luxury',
      length: '13 nights', route: 'Delhi · Agra · Ranthambore · Jaipur · Udaipur · Mumbai',
      blurb: 'Five thousand years of India told through its landmark hotels: Rajput citadels, the marble of the Mughals, Lutyens\u2019 Delhi and colonial Bombay, with an Oberoi or a Taj in every city.',
      fit: { culture: 1, heritage: 3, art: 1, history: 3, wildlife: 1, wellness: 0 } },
    { id: 'kerala', name: 'North to Kerala', url: 'private-north-kerala.html', img: 'images/kerala-houseboat-backwaters.jpg',
      alt: 'A houseboat on the Kerala backwaters', days: 19, range: [15, 22], pace: 'leisurely', tier: 'luxury',
      length: '18 nights', route: 'Delhi · Agra · Ranthambore · Jaipur · Udaipur · Mumbai · Cochin · Backwaters · Kumarakom',
      blurb: 'Both Indias in one journey: Mughal forts, tiger country and the lake palaces of the north, then a houseboat through the green waterways of the south.',
      fit: { culture: 3, heritage: 2, art: 2, history: 1, wildlife: 1, wellness: 1 } },
    { id: 'quint', name: 'Quintessential India', url: 'private-quintessential.html', img: 'images/varanasi-ghats.jpg',
      alt: 'The ghats of Varanasi on the Ganges', days: 22, range: [17, 24], pace: 'balanced', tier: 'deluxe',
      length: '21 nights', route: 'Delhi · Shimla · Mumbai · Pench · Kanha · Varanasi · Agra · Ranthambore · Jaipur · Udaipur',
      blurb: 'The whole story: Mughal capitals, a Himalayan hill station reached by narrow-gauge train, Kipling\u2019s jungle, the ghats of Varanasi and the lake palaces of Udaipur.',
      fit: { culture: 3, heritage: 2, art: 1, history: 2, wildlife: 2, wellness: 0 } },
    { id: 'kingdoms', name: 'Three Kingdoms', url: 'private-three-kingdoms.html', img: 'images/himalaya-peaks.jpg',
      alt: 'Snow-covered Himalayan peaks', days: 23, range: [19, 26], pace: 'spirited', tier: 'deluxe',
      length: '22 nights', route: 'Delhi · Kathmandu · Pokhara · Paro · Bikaner · Jaisalmer · Jodhpur · Jaipur · Agra · Amritsar',
      blurb: 'India, Nepal and Bhutan: Everest from a mountain flight, Tiger\u2019s Nest above Paro, the desert citadels of Rajasthan and the Golden Temple at Amritsar.',
      fit: { culture: 3, heritage: 3, art: 1, history: 2, wildlife: 0, wellness: 1 } },
    { id: 'safari', name: 'The Great Indian Safari', url: 'wildlife.html', img: 'images/wildlife-tiger.jpg',
      alt: 'A Bengal tiger in the forest', days: 14, range: [9, 18], pace: 'balanced', tier: 'luxury',
      length: '13 nights', route: 'Three forests of central India · Agra',
      blurb: 'Thirteen nights, three forests and one Taj Mahal. Two drives a day in an open 4\u00d74 with your own naturalist, and lodges of a dozen suites rather than sixty rooms.',
      fit: { culture: 0, heritage: 1, art: 0, history: 0, wildlife: 3, wellness: 0 } },
    { id: 'ananda', name: 'Pure Awakening', url: 'pure-awakening.html', img: 'images/munnar-tea-hills.jpg',
      alt: 'Green hills in morning light', days: 10, range: [6, 22], pace: 'leisurely', tier: 'luxury',
      length: '5 to 21 nights', route: 'Ananda in the Himalayas, above Rishikesh',
      blurb: 'A palace estate in the Himalayan foothills and a doctor who writes your week: Ayurveda, yoga and meditation, with the rest of India built around it.',
      fit: { culture: 0, heritage: 1, art: 0, history: 0, wildlife: 0, wellness: 3 } }
  ];

  function score(j, a) {
    var mid = DAYS[a.days].mid, s = j.fit[a.interest] * 10;
    var gap = mid < j.range[0] ? j.range[0] - mid : (mid > j.range[1] ? mid - j.range[1] : 0);
    s += Math.max(-10, 14 - gap * 3);
    s += [6, 3, 0][Math.abs(PACE[j.pace].n - PACE[a.pace].n)];
    s += [4, 2, 0][Math.abs(TIER[j.tier].n - TIER[a.tier].n)];
    return s;
  }

  function reasons(j, a) {
    var out = [], f = j.fit[a.interest], name = INTEREST[a.interest].label;
    out.push(f === 3 ? 'It is built around your interest: ' + name.toLowerCase() + '.'
      : f === 2 ? 'Your interest, ' + name.toLowerCase() + ', runs through most of its chapters.'
      : 'It is the closest of our journeys to your dates, and ' + name.toLowerCase() + ' can be written into it.');
    var mid = DAYS[a.days].mid;
    if (mid >= j.range[0] && mid <= j.range[1]) out.push('At ' + j.length + ', it sits comfortably within your ' + DAYS[a.days].label + '.');
    if (j.pace === a.pace) out.push('Its natural tempo is ' + PACE[a.pace].label.toLowerCase() + ': ' + PACE[a.pace].note + '.');
    if (j.tier === a.tier) out.push('It is already composed in ' + TIER[a.tier].label + ': ' + TIER[a.tier].note + '.');
    return out;
  }

  function tailoring(j, a) {
    var out = [], mid = DAYS[a.days].mid;
    if (mid < j.range[0]) out.push('Published at ' + j.length + '. For ' + DAYS[a.days].label + ' we would keep its essential chapters and let the others go.');
    else if (mid > j.range[1]) out.push('Published at ' + j.length + '. With ' + DAYS[a.days].label + ' in hand, we would add a chapter or lengthen the stays you care about most.');
    if (j.pace !== a.pace) out.push('Re-timed to a ' + PACE[a.pace].label.toLowerCase() + ' pace: ' + PACE[a.pace].note + '.');
    if (j.tier !== a.tier) out.push('Hotels re-cast in ' + TIER[a.tier].label + ': ' + TIER[a.tier].note + '.');
    if (j.fit[a.interest] < 3) out.push('For ' + INTEREST[a.interest].label.toLowerCase() + ', we would add ' + INTEREST[a.interest].add + '.');
    if (!out.length) out.push('Very little. Your dates, your hotels of choice and the small things that make it yours.');
    return out;
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function list(items) { return '<ul>' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>'; }

  var form = root.querySelector('form'), out = root.querySelector('.atelier-result'), hint = root.querySelector('.atelier-hint');
  var fields = ['days', 'interest', 'pace', 'tier'];

  function compose(scroll) {
    var a = {}, missing = false;
    fields.forEach(function (k) {
      var el = form.elements[k];
      a[k] = el.value;
      el.parentNode.classList.toggle('is-missing', !el.value);
      if (!el.value) missing = true;
    });
    if (missing) { hint.textContent = 'Please answer all four, and we will suggest a journey.'; return; }
    hint.textContent = '';

    var ranked = JOURNEYS.map(function (j) { return { j: j, s: score(j, a) }; }).sort(function (x, y) { return y.s - x.s; });
    var top = ranked[0].j, next = ranked[1].j;
    var brief = 'From the Journey Atelier: ' + top.name + ' as a starting point. '
      + 'Time: ' + DAYS[a.days].label + '. Interest: ' + INTEREST[a.interest].label + '. Pace: ' + PACE[a.pace].label + '. Category: ' + TIER[a.tier].label + '.';
    var enquire = 'contact.html?interest=' + encodeURIComponent('A private, tailor-made journey') + '&brief=' + encodeURIComponent(brief);

    out.innerHTML =
      '<div class="atelier-rule"><span>Our suggestion</span></div>' +
      '<article class="atelier-card">' +
        '<div class="atelier-photo"><img src="' + top.img + '" alt="' + esc(top.alt) + '"><span class="atelier-tag">Composed for you</span></div>' +
        '<div class="atelier-body">' +
          '<div class="atelier-meta">' + esc(top.length) + ' · published in ' + TIER[top.tier].label + '</div>' +
          '<h3>' + esc(top.name) + '</h3>' +
          '<p class="atelier-route">' + esc(top.route) + '</p>' +
          '<p class="atelier-blurb">' + esc(top.blurb) + '</p>' +
          '<div class="atelier-cols">' +
            '<div><h4>Why this journey</h4>' + list(reasons(top, a)) + '</div>' +
            '<div><h4>How we would tailor it</h4>' + list(tailoring(top, a)) + '</div>' +
          '</div>' +
          '<div class="atelier-actions"><a class="atelier-btn" href="' + enquire + '">Begin with this journey</a>' +
          '<a class="atelier-link" href="' + top.url + '">Read the itinerary →</a></div>' +
        '</div>' +
      '</article>' +
      '<a class="atelier-also" href="' + next.url + '"><span class="atelier-also-k">Also worth a look</span>' +
        '<span class="atelier-also-n">' + esc(next.name) + '</span>' +
        '<span class="atelier-also-m">' + esc(next.length) + ' · ' + esc(next.route) + '</span><span class="atelier-also-go">→</span></a>' +
      '<p class="atelier-foot">A suggestion, not a package. Every private journey is drawn up by hand once we have spoken.</p>';
    out.hidden = false;
    out.classList.remove('is-in');
    void out.offsetWidth;
    out.classList.add('is-in');
    if (scroll) out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); compose(true); });
  var NOTES = { days: DAYS, interest: {}, pace: PACE, tier: TIER };
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  form.addEventListener('change', function (e) {
    var note = e.target.parentNode.querySelector('.atelier-note'), o = (NOTES[e.target.name] || {})[e.target.value];
    if (note) note.textContent = o && o.note ? cap(o.note) : '';
    if (e.target.value) e.target.parentNode.classList.remove('is-missing');
    if (!out.hidden) compose(false);
  });
})();
