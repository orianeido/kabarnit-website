/* Events: one list feeds the top bar, the home "Where to find us" card and events.html.
   Add an event here; it moves to "Past events" after its end date. Dates are YYYY-MM-DD. */
(function () {
  var EVENTS = [
    { name: 'UVID 2026', full: 'The 14th International Conference on Unmanned Systems', place: 'Expo Tel Aviv, Israel',
      start: '2026-11-12', end: '2026-11-12', dateText: '12 Nov 2026', url: 'https://www.uvidtech.com', image: 'images/events/uvid-2026.webp' }
  ];
  var today = new Date().toISOString().slice(0, 10);
  var upcoming = EVENTS.filter(function (e) { return e.end >= today; }).sort(function (a, b) { return a.start < b.start ? -1 : 1; });
  var past = EVENTS.filter(function (e) { return e.end < today; }).sort(function (a, b) { return a.start < b.start ? 1 : -1; });
  var meet = 'contact.html?topic=Meeting';

  function card(ev, isPast) {
    return '<div class="events__card reveal">' +
      (ev.image ? '<img class="events__img" src="' + ev.image + '" alt="' + ev.name + '" loading="lazy" onerror="this.remove()">' : '') +
      '<div class="events__text"><h3>' + ev.name + '</h3><p>' + ev.full + '</p>' +
      '<dl class="events__meta"><div><dt>Date</dt><dd>' + ev.dateText + '</dd></div><div><dt>Where</dt><dd>' + ev.place + '</dd></div></dl></div>' +
      '<div class="events__ctas">' + (isPast ? '' : '<a class="btn btn--primary" href="' + meet + '">Book a meeting</a>') +
      '<a class="btn btn--secondary" href="' + ev.url + '" target="_blank" rel="noopener noreferrer">Event website</a></div></div>';
  }

  // events.html
  var up = document.getElementById('upcoming-list'), pa = document.getElementById('past-list');
  if (up) up.innerHTML = upcoming.length ? upcoming.map(function (e) { return card(e); }).join('') : '<p class="events__empty">No upcoming events right now. Follow us on LinkedIn or get in touch to hear where we will be next.</p>';
  if (pa) pa.innerHTML = past.length ? past.map(function (e) { return card(e, true); }).join('') : '<p class="events__empty">Nothing here yet.</p>';

  // home card
  var host = document.getElementById('events');
  var ev = upcoming[0];
  if (host) {
    if (!ev) host.hidden = true;
    else host.innerHTML = '<div class="container"><div class="section-header section-header--center reveal"><span class="eyebrow">Events</span><h2>Where to find us.</h2></div>' +
      card(ev) + '<p class="events__all reveal"><a class="text-link" href="events.html">All events &rarr;</a></p></div>';
  }

  // top bar
  if (!ev) return;
  var key = 'kabarnit-news-' + ev.name, closed = false;
  try { closed = localStorage.getItem(key) === '1'; } catch (e) {}
  if (closed) return;
  var bar = document.createElement('div');
  bar.className = 'news-bar';
  bar.innerHTML = '<p><span class="news-bar__tag">Event</span> Meet Kabarnit at <strong>' + ev.name + '</strong>, ' + ev.place + ', ' + ev.dateText +
    ' <a href="' + meet + '">Book a meeting <span aria-hidden="true">&rarr;</span></a></p>' +
    '<button type="button" class="news-bar__x" aria-label="Dismiss announcement">&times;</button>';
  document.body.insertBefore(bar, document.body.firstChild);
  document.body.classList.add('has-news');
  bar.querySelector('button').onclick = function () {
    bar.remove(); document.body.classList.remove('has-news');
    try { localStorage.setItem(key, '1'); } catch (e) {}
  };
})();
