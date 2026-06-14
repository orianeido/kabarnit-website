/* Kabarnit Pro-Tech — ORION gallery lightbox: open, close, prev/next navigation */

(function () {
  var lightbox = document.getElementById('galleryLightbox');
  var image = document.getElementById('lightboxImage');
  var closeBtn = document.getElementById('lightboxClose');
  var prevBtn = document.getElementById('lightboxPrev');
  var nextBtn = document.getElementById('lightboxNext');

  if (!lightbox || !image) return;

  var currentIndex = -1;

  function getItems() {
    return Array.prototype.filter.call(
      document.querySelectorAll('.orion-gallery__item'),
      function (item) { return item.querySelector('img'); }
    );
  }

  function show(index) {
    var items = getItems();
    if (!items.length) return;

    currentIndex = (index + items.length) % items.length;
    var img = items[currentIndex].querySelector('img');
    image.src = img.src;
    image.alt = img.alt;
  }

  function open(index) {
    show(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function close() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    image.src = '';
    currentIndex = -1;
  }

  getItems().forEach(function (item, index) {
    item.addEventListener('click', function () { open(index); });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(index);
      }
    });
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', function () { show(currentIndex - 1); });
  nextBtn.addEventListener('click', function () { show(currentIndex + 1); });

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;

    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(currentIndex - 1);
    if (e.key === 'ArrowRight') show(currentIndex + 1);
  });
})();
