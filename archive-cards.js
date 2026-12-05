/* Completed-tour cards (completed-tours.html, tours.html).
   A card marked data-archive="<tour id>" asks the client portal's public feed
   for that tour's approved guest memories and shows the travellers' rating,
   the number of reviews and the number of photographs. With nothing approved
   yet, or the portal out of reach, the card keeps the wording in the page. */
(function () {
  var FEED = 'https://app.travelpals.us/api/feedback?archive=';
  if (!window.fetch) return;
  [].forEach.call(document.querySelectorAll('.past-card[data-archive]'), function (card) {
    fetch(FEED + encodeURIComponent(card.getAttribute('data-archive')))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        var reviews = (d.reviews || []).filter(function (r) { return r && r.text; });
        var photos = (d.photos || []).filter(function (p) { return p && p.src; });
        var rated = reviews.filter(function (r) { return +r.rating > 0; });

        var cnt = card.querySelector('.cnt');
        if (cnt && photos.length) cnt.textContent = photos.length + (photos.length === 1 ? ' photograph' : ' photographs');
        else if (cnt && !cnt.textContent.trim()) cnt.hidden = true;

        var slot = card.querySelector('.ft > span');
        if (!slot || !reviews.length) return;
        var count = reviews.length + (reviews.length === 1 ? ' review' : ' reviews');
        slot.textContent = '';
        if (rated.length) {
          var avg = rated.reduce(function (t, r) { return t + (+r.rating); }, 0) / rated.length;
          var n = Math.max(0, Math.min(5, Math.round(avg)));
          var stars = document.createElement('span');
          stars.className = 'stars';
          stars.setAttribute('aria-label', 'Rated ' + avg.toFixed(1) + ' out of 5 by travellers');
          stars.appendChild(document.createTextNode('★★★★★'.slice(0, n)));
          if (n < 5) { var dim = document.createElement('span'); dim.style.opacity = '0.3'; dim.textContent = '★★★★★'.slice(n); stars.appendChild(dim); }
          slot.appendChild(stars);
          var small = document.createElement('small');
          small.textContent = avg.toFixed(1) + ' · ' + count;
          slot.appendChild(small);
        } else {
          var only = document.createElement('small');
          only.style.margin = '0';
          only.textContent = count;
          slot.appendChild(only);
        }
      })
      .catch(function () { /* the card keeps its own wording */ });
  });
})();
