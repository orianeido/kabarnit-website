/* Console screens: click a monitor to show its panel. */
(function () {
  var tabs = document.querySelectorAll('.db-mon');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (o) {
        var on = o === t;
        o.setAttribute('aria-selected', on);
        document.getElementById('p-' + o.dataset.panel).hidden = !on;
      });
    });
  });
})();

/* Supported drones: click a logo to open its dialog. */
document.querySelectorAll('[data-dialog]').forEach(function (b) {
  var d = document.getElementById(b.dataset.dialog);
  b.addEventListener('click', function () { d.showModal(); });
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
});

/* Generic card-left / image-right switcher: click a card, show its image. */
(function () {
  var groups = {};
  document.querySelectorAll('[data-switch]').forEach(function (btn) {
    var key = btn.dataset.switch;
    (groups[key] = groups[key] || []).push(btn);
  });
  Object.keys(groups).forEach(function (key) {
    var buttons = groups[key];
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) {
          var on = b === btn;
          b.setAttribute('aria-selected', on);
          var panel = document.getElementById(b.getAttribute('aria-controls'));
          if (panel) panel.hidden = !on;
        });
      });
    });
  });
})();

/* Specifications: Software / Case and hardware tabs (ARIA tabs, arrow keys). */
(function () {
  var tabs = document.querySelectorAll('[data-spec-tab]');
  if (!tabs.length) return;
  function show(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(t); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (n === null) return;
      var target = tabs[(n + tabs.length) % tabs.length];
      show(target); target.focus(); e.preventDefault();
    });
  });
})();

/* Downloads: a button whose file is not published yet shows "Coming soon" instead of a broken link. */
(function () {
  document.querySelectorAll('[data-download]').forEach(function (a) {
    fetch(a.getAttribute('href'), { method: 'HEAD' }).then(function (r) {
      if (!r.ok) throw new Error('missing');
    }).catch(function () {
      a.removeAttribute('href'); a.removeAttribute('download');
      a.setAttribute('aria-disabled', 'true'); a.classList.add('is-soon');
      a.querySelector('span').textContent += ' (coming soon)';
    });
  });
})();
