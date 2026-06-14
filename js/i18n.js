/* Kabarnit Pro-Tech — language switcher: EN (default) / HE with RTL support */

(function () {
  var STORAGE_KEY = 'kabarnit-lang';
  var html = document.documentElement;
  var dict = (window.KABARNIT_I18N && window.KABARNIT_I18N.he) || {};
  var ATTRS = ['placeholder', 'aria-label', 'title', 'content', 'alt'];

  function getStoredLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function setStoredLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function applyLanguage(lang) {
    var isHe = lang === 'he';

    html.setAttribute('lang', isHe ? 'he' : 'en');
    html.setAttribute('dir', isHe ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (el.dataset.i18nOriginal === undefined) {
        el.dataset.i18nOriginal = el.innerHTML;
      }
      el.innerHTML = (isHe && dict[key]) ? dict[key] : el.dataset.i18nOriginal;
    });

    ATTRS.forEach(function (attr) {
      var selectorAttr = 'data-i18n-' + attr;
      document.querySelectorAll('[' + selectorAttr + ']').forEach(function (el) {
        var key = el.getAttribute(selectorAttr);
        var originalAttr = selectorAttr + '-original';
        if (el.getAttribute(originalAttr) === null) {
          el.setAttribute(originalAttr, el.getAttribute(attr) || '');
        }
        var original = el.getAttribute(originalAttr);
        el.setAttribute(attr, (isHe && dict[key]) ? dict[key] : original);
      });
    });

    document.querySelectorAll('[data-lang-option]').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang-option') === (isHe ? 'he' : 'en');
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    document.querySelectorAll('[data-lang-current]').forEach(function (el) {
      el.textContent = isHe ? 'עב' : 'EN';
    });
  }

  var initialLang = getStoredLang() || 'en';
  applyLanguage(initialLang);

  document.addEventListener('click', function (e) {
    var option = e.target.closest('[data-lang-option]');
    if (!option) return;
    e.preventDefault();

    var lang = option.getAttribute('data-lang-option');
    setStoredLang(lang);
    applyLanguage(lang);

    var dropdown = option.closest('.navbar__lang');
    if (dropdown) {
      var toggle = dropdown.querySelector('.navbar__lang-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();
