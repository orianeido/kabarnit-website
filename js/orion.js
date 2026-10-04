/* Capabilities: click an item, show its image. */
(function () {
  var items = document.querySelectorAll('.orion-switch__item');
  items.forEach(function (it) {
    it.addEventListener('click', function () {
      items.forEach(function (o) {
        var on = o === it;
        o.setAttribute('aria-selected', on);
        document.getElementById(o.getAttribute('aria-controls')).hidden = !on;
      });
    });
  });
})();
