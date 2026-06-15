(function () {
  var modal = document.getElementById('videoModal');
  var player = document.getElementById('videoModalPlayer');
  var closeBtn = document.getElementById('videoModalClose');

  function openModal(src) {
    if (!modal || !player) return;
    player.setAttribute('src', src);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    player.play().catch(function () {});
  }

  function closeModal() {
    if (!modal || !player) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    player.pause();
    player.removeAttribute('src');
    player.load();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-video-trigger]'), function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      openModal(trigger.getAttribute('data-video-src'));
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeModal();
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('.video-player'), function (wrap) {
    var video = wrap.querySelector('.video-player__media');
    var playBtn = wrap.querySelector('.video-player__play');
    if (!video || !playBtn) return;

    playBtn.addEventListener('click', function () {
      video.play();
    });

    video.addEventListener('play', function () {
      wrap.classList.add('is-playing');
    });

    video.addEventListener('pause', function () {
      wrap.classList.remove('is-playing');
    });
  });
})();
