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
