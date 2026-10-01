/* Home hero slideshow: crossfade, dots, pauses for reduced motion. */
(function () {
  var slides = document.querySelectorAll('.hero__slide');
  var dots = document.querySelectorAll('.hero__dot');
  if (slides.length < 2) return;
  var i = 0, timer;
  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
    dots.forEach(function (d, k) { d.classList.toggle('is-active', k === i); });
  }
  function start() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    clearInterval(timer);
    timer = setInterval(function () { show(i + 1); }, 6000);
  }
  dots.forEach(function (d) {
    d.addEventListener('click', function () { show(+d.dataset.slide); start(); });
  });
  start();
})();
