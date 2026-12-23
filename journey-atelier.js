/* The journey planner ("Let us help you begin your planning"): a few questions answered with a
   suggested itinerary. It runs twice:
     index.html    five questions, including Group or Private, over every journey
     private.html  four questions, private journeys only (data-mode="private" on the section)
   To change what is recommended, edit JOURNEYS below:
   img      = one photo, or a list of three for a collage (with a matching list in alt)
   modes    = 'group' (fixed small-group departure), 'private', or both
   when     = dates line, shown for group departures;  group = who travels
   days     = length as published;  range = lengths it bends to comfortably
   fit      = how strongly it answers each interest, 0 (not at all) to 3 (its whole point); 2 or more
              keeps it on the list. History, culture and heritage are 2+ on every journey,
              so ticking those keeps them all; art, wildlife and wellness single out the specialists.
   pace     = its natural tempo;  tier = the category it is published in (a list when the same
              itinerary is offered in more than one);  first = favoured for a first visit to India
   core     = for a specialist journey, the one interest it is really about: it still appears under
              the others, ranked a little lower and described honestly */
(function () {
  var root = document.getElementById('atelier');
  if (!root) return;

  var DAYS = {
    d7:  { label: 'about a week', mid: 7, note: 'A first taste of India' },
    d10: { label: '8 to 10 days', mid: 9, note: 'One region, seen properly' },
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
    deluxe:  { label: 'Deluxe', n: 1, note: 'five-star and boutique heritage hotels' }
  };

  var MODE = {
    group:   { label: 'Small group', note: 'A handful of fellow travellers, one trusted guide, set dates' },
    'private': { label: 'Private', note: 'Your own dates, your own car and guide' }
  };

  var JOURNEYS = [
    { id: 'nagaur', name: 'Spirit of Rajasthan & the Nagaur Fair', url: 'tour-feb-2027.html', img: 'images/nagaur-cattle-fair.jpg',
      alt: 'Decorated cattle and turbaned herders at the Nagaur fair', days: 14, range: [12, 16], pace: 'balanced', tier: 'deluxe',
      modes: ['group'], when: '8 to 21 February 2027', group: '10 to 15 travellers, hosted by Mary Crave', enquiry: 'Nagaur Cattle Fair · February 2027',
      length: '13 nights', route: 'Delhi · Agra · Jaipur · Nagaur · Jodhpur · Ghanerao · Udaipur · Mumbai',
      blurb: 'Rajasthan timed to the second-largest cattle fair in India: moustaches, marigolds, camel races and the Mirchi Bazaar, the country\u2019s largest red-chilli market.',
      fit: { culture: 3, heritage: 2, art: 1, history: 2, wildlife: 0, wellness: 0 } },
    { id: 'stitching', name: 'Stitching Tracks', url: 'tour-feb-2027-stitching.html', img: 'images/stitching-kantha-circle.jpg',
      alt: 'Women stitching kantha embroidery', days: 18, range: [16, 20], pace: 'balanced', tier: 'deluxe',
      modes: ['group'], when: '10 to 27 February 2027', group: '10 to 15 travellers, hosted by Pat Archibald', enquiry: 'Stitching Tracks · February 2027',
      length: '17 nights', route: 'Kolkata · Varanasi · Lucknow · Chandigarh · Shimla · Amritsar',
      blurb: 'A textile journey across India: kantha, brocade, chikankari, Himachali knit and phulkari, joined by vintage railways and the narrow-gauge climb to Shimla.',
      fit: { culture: 2, heritage: 2, art: 3, history: 2, wildlife: 0, wellness: 0 } },
    { id: 'incredible', name: 'Incredible India', url: 'tour-incredible-india-2027.html', img: 'images/udaipur-lake-night.jpg',
      alt: 'Lake Pichola at Udaipur by night', days: 14, range: [12, 16], pace: 'balanced', tier: 'deluxe', first: true,
      modes: ['group'], when: 'Five departures, September 2027 to March 2028', group: 'A small group, with Pushkar Fair and Holi departures', enquiry: 'General enquiry',
      length: '13 nights', route: 'Delhi · Agra · Jaipur · Pushkar · Jodhpur · Ghanerao · Udaipur · Mumbai',
      blurb: 'The Mughal north and princely Rajasthan to the Arabian Sea: the Taj at dawn, a lodge in leopard country, a sunset boat on Lake Pichola, and a home-cooked lunch with a Jaipur family.',
      fit: { culture: 3, heritage: 3, art: 1, history: 2, wildlife: 2, wellness: 0 } },
    { id: 'gt', name: 'The Golden Triangle', url: 'golden-triangle.html', img: 'images/taj-mahal-archway.jpg',
      alt: 'The Taj Mahal framed by a sandstone archway', days: 7, range: [6, 10], pace: 'balanced', tier: ['luxury', 'deluxe'], first: true, modes: ['private'],
      length: '6 nights, extendable to 21', route: 'Delhi · Agra · Jaipur',
      blurb: 'Delhi the capital, Mughal Agra and Rajput Jaipur with two nights in each, leaving whenever you want: Old Delhi by cycle rickshaw, the Taj at dawn, Amber Fort by open jeep. Varanasi, Udaipur, Ranthambore or Kerala can be added as chapters.',
      fit: { culture: 2, heritage: 3, art: 1, history: 3, wildlife: 0, wellness: 0 } },
    { id: 'exotic', name: 'Exotic Luxury', url: 'exotic-luxury.html', img: 'images/amber-fort-jaipur.jpg',
      alt: 'Amber Fort above Jaipur', days: 14, range: [11, 17], pace: 'leisurely', tier: 'luxury', first: true,
      modes: ['group'], when: 'Year-round, guaranteed with two travellers', group: 'Escorted, with private guides at every stop', enquiry: 'Exotic Luxury · Bespoke Departures',
      length: '13 nights', route: 'Delhi · Agra · Ranthambore · Jaipur · Udaipur · Mumbai',
      blurb: 'Five thousand years of India told through its landmark hotels: Rajput citadels, the marble of the Mughals, Lutyens\u2019 Delhi and colonial Bombay, with an Oberoi or a Taj in every city.',
      fit: { culture: 2, heritage: 3, art: 1, history: 3, wildlife: 2, wellness: 0 } },
    { id: 'exotic-private', name: 'Exotic Luxury', url: 'private-exotic-luxury.html', img: 'images/amber-fort-jaipur.jpg',
      alt: 'Amber Fort above Jaipur', days: 14, range: [11, 17], pace: 'leisurely', tier: 'luxury', first: true,
      modes: ['private'],
      length: '13 nights', route: 'Delhi · Agra · Ranthambore · Jaipur · Udaipur · Mumbai',
      blurb: 'Five thousand years of India told through its landmark hotels: Rajput citadels, the marble of the Mughals, Lutyens\u2019 Delhi and colonial Bombay, with an Oberoi or a Taj in every city.',
      fit: { culture: 2, heritage: 3, art: 1, history: 3, wildlife: 2, wellness: 0 } },
    { id: 'kerala', name: 'North to Kerala', url: 'private-north-kerala.html', img: 'images/kerala-houseboat-backwaters.jpg',
      alt: 'A houseboat on the Kerala backwaters', days: 19, range: [15, 22], pace: 'leisurely', tier: 'luxury', first: true, modes: ['private'],
      length: '18 nights', route: 'Delhi · Agra · Ranthambore · Jaipur · Udaipur · Mumbai · Cochin · Backwaters · Kumarakom',
      blurb: 'Both Indias in one journey: Mughal forts, tiger country and the lake palaces of the north, then a houseboat through the green waterways of the south.',
      fit: { culture: 3, heritage: 2, art: 2, history: 2, wildlife: 2, wellness: 1 } },
    { id: 'quint', name: 'Quintessential India', url: 'private-quintessential.html', img: 'images/varanasi-ghats.jpg',
      alt: 'The ghats of Varanasi on the Ganges', days: 22, range: [17, 24], pace: 'balanced', tier: ['luxury', 'deluxe'], modes: ['private'],
      length: '21 nights', route: 'Delhi · Shimla · Mumbai · Pench · Kanha · Varanasi · Agra · Ranthambore · Jaipur · Udaipur',
      blurb: 'The whole story: Mughal capitals, a Himalayan hill station reached by narrow-gauge train, Kipling\u2019s jungle, the ghats of Varanasi and the lake palaces of Udaipur.',
      fit: { culture: 3, heritage: 2, art: 1, history: 2, wildlife: 2, wellness: 0 } },
    { id: 'kingdoms', name: 'Three Kingdoms', url: 'private-three-kingdoms.html', img: 'images/himalaya-peaks.jpg',
      alt: 'Snow-covered Himalayan peaks', days: 23, range: [19, 26], pace: 'balanced', tier: ['luxury', 'deluxe'], modes: ['private'],
      length: '22 nights', route: 'Delhi · Kathmandu · Pokhara · Paro · Bikaner · Jaisalmer · Jodhpur · Jaipur · Agra · Amritsar',
      blurb: 'India, Nepal and Bhutan: Everest from a mountain flight, Tiger\u2019s Nest above Paro, the desert citadels of Rajasthan and the Golden Temple at Amritsar.',
      fit: { culture: 3, heritage: 3, art: 1, history: 2, wildlife: 0, wellness: 1 } },
    { id: 'safari', name: 'The Great Indian Safari', url: 'wildlife.html', img: 'images/wildlife-tiger.jpg',
      alt: 'A Bengal tiger in the forest', days: 14, range: [9, 18], pace: 'balanced', tier: 'luxury', modes: ['private'], core: 'wildlife',
      length: '13 nights', route: 'Three forests of central India · Agra',
      blurb: 'Thirteen nights, three forests and one Taj Mahal. Two drives a day in an open 4\u00d74 with your own naturalist, and lodges of a dozen suites rather than sixty rooms.',
      fit: { culture: 2, heritage: 2, art: 0, history: 2, wildlife: 3, wellness: 0 } },
    { id: 'ananda', name: 'Pure Awakening', url: 'pure-awakening.html', img: ['images/ananda/Wellness_Yoga_Meditation_1.jpg', 'images/ananda/Wellness_Yoga_3.jpg', 'images/ananda/Wellness_Ayurveda_therapy_2.jpg'],
      alt: ['Meditation between the palace columns at Ananda in the Himalayas', 'A yoga session at Ananda', 'An Ayurvedic oil treatment at Ananda'], days: 10, range: [6, 22], pace: 'leisurely', tier: 'luxury', modes: ['private'], core: 'wellness',
      length: '5 to 21 nights', route: 'Ananda in the Himalayas, above Rishikesh',
      blurb: 'A palace estate in the Himalayan foothills and a doctor who writes your week: Ayurveda, yoga and meditation, with the rest of India built around it.',
      fit: { culture: 2, heritage: 2, art: 0, history: 2, wildlife: 0, wellness: 3 } }
  ];

  /* Interests are tick-boxes: a journey answers them if it answers any one that is ticked.
     pick() is the ticked interest a given journey answers best. */
  function pick(j, a) { return a.interests.slice().sort(function (x, y) { return j.fit[y] - j.fit[x]; })[0]; }
  function fitOf(j, a) { return j.fit[pick(j, a)]; }
  function names(keys, joiner) { return keys.map(function (k) { return INTEREST[k].label; }).join(joiner); }

  function tiers(j) { return [].concat(j.tier); }
  function tierGap(j, t) { return Math.min.apply(null, tiers(j).map(function (x) { return Math.abs(TIER[x].n - TIER[t].n); })); }
  function hasTier(j, t) { return tiers(j).indexOf(t) > -1; }
  function tierNames(j) { return tiers(j).map(function (x) { return TIER[x].label; }).join(' or '); }

  /* Scoring and narrowing both cope with questions not yet answered. */
  function score(j, a) {
    var s = 0;
    if (a.interest) s += fitOf(j, a) * 10 + a.interests.filter(function (k) { return j.fit[k] >= 2; }).length;
    if (a.days) {
      var mid = DAYS[a.days].mid, gap = mid < j.range[0] ? j.range[0] - mid : (mid > j.range[1] ? mid - j.range[1] : 0);
      s += Math.max(-10, 14 - gap * 3);
    }
    if (a.pace) s += [6, 3, 0][Math.abs(PACE[j.pace].n - PACE[a.pace].n)];
    if (a.tier) s += [4, 2, 0][tierGap(j, a.tier)];
    if (j.first) s += 3;
    if (j.core && a.interest && a.interests.indexOf(j.core) < 0) s -= 6;
    return s;
  }

  /* Does a journey survive the answers given so far? Each answer can only narrow the field. */
  /* Pure Awakening is a wellness retreat, not a tour: it is offered only when wellness is the one interest ticked. */
  function allowed(j, a) {
    return j.id !== 'ananda' || !a.interest || (a.interests.length === 1 && a.interests[0] === 'wellness');
  }
  function fits(j, a) {
    if (!allowed(j, a)) return false;
    if (a.mode && j.modes.indexOf(a.mode) < 0) return false;
    if (a.days && (DAYS[a.days].mid < j.range[0] || DAYS[a.days].mid > j.range[1])) return false;
    if (a.interest && fitOf(j, a) < 2) return false;
    /* a private journey is re-timed and re-cast to order, so pace and category only rule out fixed departures */
    if (a.mode === 'private') return true;
    if (a.pace && Math.abs(PACE[j.pace].n - PACE[a.pace].n) > 1) return false;
    if (a.tier && tierGap(j, a.tier) > 1) return false;
    return true;
  }

  function reasons(j, a) {
    var it = pick(j, a), out = [], f = j.fit[it], name = INTEREST[it].label;
    var fixed = a.as === 'group';
    if (j.core && a.interests.indexOf(j.core) < 0) out.push('This is a ' + INTEREST[j.core].label.toLowerCase() + ' journey first. The ' + name.toLowerCase() + ' comes from the India we build around it.');
    else out.push(f === 3 ? 'It is built around your interest: ' + name.toLowerCase() + '.'
      : f === 2 ? 'Your interest, ' + name.toLowerCase() + ', runs through most of its chapters.'
      : fixed ? 'It is the closest of our group departures to your answers, though ' + name.toLowerCase() + ' is only a small part of it.'
      : 'It is the closest of our journeys to your dates, and ' + name.toLowerCase() + ' can be written into it.');
    var mid = DAYS[a.days].mid;
    if (mid >= j.range[0] && mid <= j.range[1]) out.push('At ' + j.length + ', it sits comfortably within the time you have (' + DAYS[a.days].label + ').');
    if (j.pace === a.pace) out.push('Its natural tempo is ' + PACE[a.pace].label.toLowerCase() + ': ' + PACE[a.pace].note + '.');
    if (hasTier(j, a.tier)) out.push((tiers(j).length > 1 ? 'The same itinerary is offered in ' + tierNames(j) + '. Yours would be ' : fixed ? 'It stays in ' : 'It is already composed in ') + TIER[a.tier].label + ': ' + TIER[a.tier].note + '.');
    return out;
  }

  function goodToKnow(j, a) {
    var out = [j.when + '. ' + j.group + '.'], mid = DAYS[a.days].mid;
    if (mid < j.range[0]) out.push('It runs ' + j.length + ' and cannot be shortened, so it needs a little more than your ' + DAYS[a.days].label + '.');
    else if (mid > j.range[1]) out.push('It runs ' + j.length + '. With ' + DAYS[a.days].label + ' in hand, an extension before or after fills the rest.');
    if (j.pace !== a.pace || !hasTier(j, a.tier)) out.push('On a group departure the pace (' + PACE[j.pace].label.toLowerCase() + ') and the hotels (' + tierNames(j) + ') are set. To change either, travel privately and we will build it your way.');
    return out;
  }

  function tailoring(j, a) {
    var out = [], mid = DAYS[a.days].mid;
    if (mid < j.range[0]) out.push('Published at ' + j.length + '. For ' + DAYS[a.days].label + ' we would keep its essential chapters and let the others go.');
    else if (mid > j.range[1]) out.push('Published at ' + j.length + '. With ' + DAYS[a.days].label + ' in hand, we would add a chapter or lengthen the stays you care about most.');
    if (j.pace !== a.pace) out.push('Re-timed to a ' + PACE[a.pace].label.toLowerCase() + ' pace: ' + PACE[a.pace].note + '.');
    if (!hasTier(j, a.tier)) out.push('Hotels re-cast in ' + TIER[a.tier].label + ': ' + TIER[a.tier].note + '.');
    a.interests.filter(function (k) { return j.fit[k] < 3; }).slice(0, 2).forEach(function (k) {
      out.push('For ' + INTEREST[k].label.toLowerCase() + ', we would add ' + INTEREST[k].add + '.');
    });
    if (!out.length) out.push('Very little. Your dates, your hotels of choice and the small things that make it yours.');
    return out;
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function list(items) { return '<ul>' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>'; }

  var form = root.querySelector('form'), out = root.querySelector('.atelier-result'), hint = root.querySelector('.atelier-hint');
  /* "Begin with this journey" opens the request itinerary and price form in place, with the suggested journey chosen and the
     planner's answers attached. Without the form script on the page, the link still goes to the contact page. */
  out.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('a.atelier-btn');
    if (!btn || !window.tpEnquire || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    var brief = ''; try { brief = new URL(btn.getAttribute('href'), location.href).searchParams.get('brief') || ''; } catch (err) {}
    var h = out.querySelector('.atelier-card h3');
    window.tpEnquire.open({ journey: h ? h.textContent : '', brief: brief });
  });
  var fields = ['days', 'interest', 'pace', 'tier'];
  if (form.elements.mode) fields.unshift('mode');
  var fixedMode = root.getAttribute('data-mode');   /* private.html: private journeys only */

  var field = root.querySelector('.atelier-field-list'), count = root.querySelector('.atelier-count');
  function runs(j, m) { return j.modes.indexOf(m) > -1; }
  var POOL = JOURNEYS.filter(function (j) { return !fixedMode || runs(j, fixedMode); });
  var WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
  function word(n) { return WORDS[n] || String(n); }

  if (field) field.innerHTML = POOL.map(function (j) {
    var k = fixedMode ? '' : (j.modes.length > 1 ? 'Group or private' : j.modes[0] === 'group' ? 'Small group' : 'Private');
    return '<li data-id="' + j.id + '"><a href="' + j.url + '"><span class="n">' + esc(j.name) + '</span><span class="m">' + esc(j.length) + (k ? ' · ' + k : '') + '</span></a></li>';
  }).join('');

  function answers() {
    var a = {};
    fields.forEach(function (k) { if (k !== 'interest') a[k] = form.elements[k].value; });
    a.interests = Array.prototype.map.call(form.querySelectorAll('input[name="interest"]:checked'), function (c) { return c.value; });
    a.interest = a.interests.join(',');
    if (fixedMode) a.mode = fixedMode;
    return a;
  }

  /* Pick the suggestion: the best of what survives; if nothing survives, the closest. */
  function choose(a) {
    var mode = a.mode;
    var ranked = POOL.filter(function (j) { return allowed(j, a); }).map(function (j) { return { j: j, s: score(j, a) }; }).sort(function (x, y) { return y.s - x.s; });
    var left = ranked.filter(function (r) { return fits(r.j, a); });
    var mine = mode ? ranked.filter(function (r) { return runs(r.j, mode); }) : ranked;
    var top, crossed = false;
    if (left.length) top = left[0].j;
    else {
      top = mine[0].j;
      /* nothing of the kind they asked for is built around their interest: cross over, and say so */
      var better = ranked.filter(function (r) { return a.interest && fitOf(r.j, a) >= 2; })[0];
      if (a.interest && fitOf(top, a) < 2 && better) { top = better.j; crossed = mode && !runs(top, mode); }
    }
    var rest = (left.length > 1 ? left : ranked).filter(function (r) { return r.j !== top; });
    return { top: top, next: rest[0].j, left: left.map(function (r) { return r.j; }), crossed: crossed };
  }

  function narrow() {
    var a = answers(), c = choose(a), answered = fields.filter(function (k) { return a[k]; }).length;
    var keep = c.left.length ? c.left : (answered ? [c.top] : POOL);
    if (field) Array.prototype.forEach.call(field.children, function (li) {
      var on = keep.some(function (j) { return j.id === li.getAttribute('data-id'); });
      li.classList.toggle('is-out', !on);
    });
    if (count) count.textContent = !answered ? word(POOL.length) + ' journeys to begin with. Each answer narrows the list.'
      : c.left.length === 0 ? 'Nothing fits every answer, so here is the closest.'
      : c.left.length === 1 ? 'One journey fits.'
      : word(c.left.length) + ' of ' + word(POOL.length).toLowerCase() + ' journeys still fit.';
    return answered === fields.length;
  }
  narrow();

  function compose(scroll) {
    var a = answers(), missing = false;
    fields.forEach(function (k) {
      var cell = k === 'interest' ? form.querySelector('.atelier-ticks').parentNode : form.elements[k].parentNode;
      cell.classList.toggle('is-missing', !a[k]);
      if (!a[k]) missing = true;
    });
    if (missing) { hint.textContent = 'Please answer every question, and we will suggest a journey.'; return; }
    hint.textContent = '';

    var mode = a.mode, c = choose(a), top = c.top, next = c.next, crossed = c.crossed;
    a.as = runs(top, mode) ? mode : top.modes[0];
    var nextAs = runs(next, mode) ? mode : next.modes[0];

    var brief = 'From the journey planner: ' + top.name + ' as a starting point. '
      + 'Travelling: ' + MODE[mode].label + '. Time: ' + DAYS[a.days].label + '. Interests: ' + names(a.interests, ', ') + '. Pace: ' + PACE[a.pace].label + '. Category: ' + TIER[a.tier].label + '.';
    var topic = a.as === 'group' && top.enquiry ? top.enquiry : 'A private, tailor-made journey';
    var enquire = 'contact.html?interest=' + encodeURIComponent(topic) + '&brief=' + encodeURIComponent(brief);
    var kind = { group: 'Small-group departure', 'private': 'Private journey' };
    var cross = crossed ? '<p class="atelier-cross">We have no ' + (mode === 'group' ? 'group departure' : 'private journey') + ' built around '
      + esc(names(a.interests, ' or ').toLowerCase()) + ', so this one is a ' + kind[a.as].toLowerCase() + '.</p>' : '';

    out.innerHTML =
      '<div class="atelier-rule"><span>Our suggestion</span></div>' +
      '<article class="atelier-card">' +
        '<div class="atelier-photo' + (top.img.join ? ' is-collage' : '') + '">' + [].concat(top.img).map(function (src, n) { return '<img src="' + src + '" alt="' + esc([].concat(top.alt)[n]) + '">'; }).join('') + '<span class="atelier-tag">' + kind[a.as] + '</span></div>' +
        '<div class="atelier-body">' +
          '<div class="atelier-meta">' + esc(top.length) + ' · ' + (a.as === 'group' ? '' : 'published in ') + tierNames(top) + '</div>' +
          '<h3>' + esc(top.name) + '</h3>' +
          '<p class="atelier-route">' + esc(top.route) + '</p>' +
          '<p class="atelier-blurb">' + esc(top.blurb) + '</p>' + cross +
          '<div class="atelier-cols">' +
            '<div><h4>Why this journey</h4>' + list(reasons(top, a)) + '</div>' +
            (a.as === 'group' ? '<div><h4>Good to know</h4>' + list(goodToKnow(top, a)) + '</div>'
                              : '<div><h4>How we would tailor it</h4>' + list(tailoring(top, a)) + '</div>') +
          '</div>' +
          '<div class="atelier-actions"><a class="atelier-btn" href="' + enquire + '">Begin with this journey</a>' +
          '<a class="atelier-link" href="' + top.url + '">Read the itinerary →</a></div>' +
        '</div>' +
      '</article>' +
      '<a class="atelier-also" href="' + next.url + '"><span class="atelier-also-k">Also worth a look' + (fixedMode ? '' : ' · ' + kind[nextAs]) + '</span>' +
        '<span class="atelier-also-n">' + esc(next.name) + '</span>' +
        '<span class="atelier-also-m">' + esc(next.length) + ' · ' + esc(next.route) + '</span><span class="atelier-also-go">→</span></a>' +
      (fixedMode ? '' : '<ol class="atelier-next"><li><b>We talk.</b> Send us these answers and tell us who is travelling.</li>' +
        '<li><b>We propose.</b> Within a week, an itinerary with hotels, guides and a price.</li>' +
        '<li><b>You travel.</b> Met at the airport, with our team on call across India.</li></ol>') +
      '<p class="atelier-foot">' + (fixedMode ? 'A suggestion, not a package. Every private journey is drawn up by hand once we have spoken.'
        : 'A suggestion to begin from. The rest we work out together, once we have spoken.') + '</p>';
    out.hidden = false;
    out.classList.remove('is-in');
    void out.offsetWidth;
    out.classList.add('is-in');
    if (scroll) out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); compose(true); });
  var NOTES = { mode: MODE, days: DAYS, interest: {}, pace: PACE, tier: TIER };
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  form.addEventListener('change', function (e) {
    var note = e.target.parentNode.querySelector('.atelier-note'), o = (NOTES[e.target.name] || {})[e.target.value];
    if (note) note.textContent = o && o.note ? cap(o.note) : '';
    var cellOf = e.target.closest('.atelier-field');
    if (cellOf && e.target.value) cellOf.classList.remove('is-missing');
    var done = narrow();
    if (done) compose(out.hidden);
    else if (!out.hidden) { out.hidden = true; }
  });
})();
