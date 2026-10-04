/* Kabarnit Pro-Tech - Cookie consent banner + manage preferences modal */

(function () {
  var STORAGE_KEY = 'kabarnit-cookie-consent';
  var DEFAULT_CATEGORIES = { functional: false, analytics: false, marketing: false };

  var banner = document.getElementById('cookieBanner');
  var modal = document.getElementById('cookieModal');
  if (!banner || !modal) return;

  var acceptBtn = document.getElementById('cookieAcceptBtn');
  var manageBtns = document.querySelectorAll('[data-cookie-manage-trigger]');
  var modalClose = document.getElementById('cookieModalClose');
  var modalOverlay = document.getElementById('cookieModalOverlay');
  var rejectBtn = document.getElementById('cookieRejectBtn');
  var saveBtn = document.getElementById('cookieSaveBtn');
  var toggles = document.querySelectorAll('[data-cookie-category]');

  function getConsent() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch (e) {
      return null;
    }
  }

  function setConsent(categories) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
    } catch (e) {}
  }

  function showBanner() {
    banner.hidden = false;
    requestAnimationFrame(function () {
      banner.classList.add('open');
    });
  }

  function hideBanner() {
    banner.classList.remove('open');
    setTimeout(function () {
      banner.hidden = true;
    }, 350);
  }

  function openModal(categories) {
    toggles.forEach(function (toggle) {
      var key = toggle.getAttribute('data-cookie-category');
      var on = categories ? !!categories[key] : false;
      toggle.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function readToggles() {
    var categories = {};
    toggles.forEach(function (toggle) {
      var key = toggle.getAttribute('data-cookie-category');
      categories[key] = toggle.getAttribute('aria-checked') === 'true';
    });
    return categories;
  }

  var stored = getConsent();
  if (!stored) {
    showBanner();
  }

  if (acceptBtn) {
    acceptBtn.addEventListener('click', function () {
      setConsent({ functional: true, analytics: true, marketing: true });
      hideBanner();
    });
  }

  manageBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(getConsent() || DEFAULT_CATEGORIES);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  toggles.forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      var on = toggle.getAttribute('aria-checked') === 'true';
      toggle.setAttribute('aria-checked', on ? 'false' : 'true');
    });
  });

  if (rejectBtn) {
    rejectBtn.addEventListener('click', function () {
      setConsent({ functional: false, analytics: false, marketing: false });
      closeModal();
      hideBanner();
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener('click', function () {
      setConsent(readToggles());
      closeModal();
      hideBanner();
    });
  }
})();
