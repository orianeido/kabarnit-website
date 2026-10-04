/* Image carousel: scroll-snap track, arrows, dots. Slides whose image is missing are removed; no images = section hidden. */
(function () {
  document.querySelectorAll('[data-carousel]').forEach(function (root) {
    var track = root.querySelector('.carousel__track');
    var dotsBox = root.querySelector('.carousel__dots');
    var prev = root.querySelector('.carousel__btn--prev');
    var next = root.querySelector('.carousel__btn--next');
    var section = root.closest('.post__gallery') || root;

    function slides() { return Array.prototype.slice.call(track.children); }
    function build() {
      var list = slides();
      if (!list.length) { section.hidden = true; return; }
      section.hidden = false;
      dotsBox.innerHTML = '';
      list.forEach(function (s, i) {
        var d = document.createElement('button');
        d.type = 'button';
        d.className = 'carousel__dot';
        d.setAttribute('aria-label', 'Show photo ' + (i + 1) + ' of ' + list.length);
        d.addEventListener('click', function () { go(i); });
        dotsBox.appendChild(d);
      });
      var single = list.length < 2;
      prev.hidden = next.hidden = dotsBox.hidden = single;
      sync();
    }
    function index() { return Math.round(track.scrollLeft / track.clientWidth); }
    function go(i) { track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }); }
    function sync() {
      var i = index(), n = slides().length;
      Array.prototype.forEach.call(dotsBox.children, function (d, k) { d.classList.toggle('is-active', k === i); });
      prev.disabled = i <= 0; next.disabled = i >= n - 1;
    }
    prev.addEventListener('click', function () { go(index() - 1); });
    next.addEventListener('click', function () { go(index() + 1); });
    track.addEventListener('scroll', function () { window.requestAnimationFrame(sync); });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') go(index() - 1);
      if (e.key === 'ArrowRight') go(index() + 1);
    });
    slides().forEach(function (s) {
      var img = s.querySelector('img');
      function drop() { s.remove(); build(); }
      img.addEventListener('error', drop);
      if (img.complete && img.naturalWidth === 0) drop();
    });
    build();
  });
})();
