/* Kabarnit Pro-Tech - Accessibility widget: vision/motion/reading toggles */

(function () {
  var STORAGE_KEY = 'kabarnit-a11y';
  var html = document.documentElement;

  var EXCLUSIVE_VISION = ['bc', 'contrastDark', 'contrastWhite'];
  var TOGGLE_CLASS = {
    bc: 'a11y-bc',
    contrastDark: 'a11y-contrast-dark',
    contrastWhite: 'a11y-contrast-white',
    stopMovement: 'a11y-stop-movement',
    readableFont: 'a11y-readable-font',
    underlineLinks: 'a11y-underline-links'
  };
  var FONT_CLASS = { sm: 'a11y-font-sm', md: '', lg: 'a11y-font-lg' };

  function getState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function setState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function applyState(state) {
    Object.keys(TOGGLE_CLASS).forEach(function (key) {
      html.classList.toggle(TOGGLE_CLASS[key], !!state[key]);
    });

    Object.keys(FONT_CLASS).forEach(function (size) {
      if (FONT_CLASS[size]) html.classList.remove(FONT_CLASS[size]);
    });
    var fontClass = FONT_CLASS[state.fontSize];
    if (fontClass) html.classList.add(fontClass);

    document.querySelectorAll('[data-a11y-toggle]').forEach(function (btn) {
      var key = btn.getAttribute('data-a11y-toggle');
      btn.classList.toggle('is-active', !!state[key]);
      btn.setAttribute('aria-pressed', state[key] ? 'true' : 'false');
    });

    document.querySelectorAll('[data-a11y-fontsize]').forEach(function (btn) {
      var size = btn.getAttribute('data-a11y-fontsize');
      var active = (state.fontSize || 'md') === size;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  var state = getState();
  applyState(state);

  var trigger = document.getElementById('a11yTrigger');
  var panel = document.getElementById('a11yPanel');
  var closeBtn = document.getElementById('a11yClose');
  var cancelBtn = document.getElementById('a11yCancel');

  if (!trigger || !panel) return;

  function openPanel() {
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    trigger.setAttribute('aria-expanded', 'true');
  }

  function closePanel() {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    trigger.setAttribute('aria-expanded', 'false');
  }

  trigger.addEventListener('click', function () {
    if (panel.classList.contains('open')) {
      closePanel();
    } else {
      openPanel();
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closePanel);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.classList.contains('open')) closePanel();
  });

  document.addEventListener('click', function (e) {
    if (!panel.classList.contains('open')) return;
    if (panel.contains(e.target) || trigger.contains(e.target)) return;
    closePanel();
  });

  panel.addEventListener('click', function (e) {
    var toggleBtn = e.target.closest('[data-a11y-toggle]');
    if (toggleBtn) {
      var key = toggleBtn.getAttribute('data-a11y-toggle');
      var next = !state[key];

      if (next && EXCLUSIVE_VISION.indexOf(key) !== -1) {
        EXCLUSIVE_VISION.forEach(function (visionKey) {
          state[visionKey] = false;
        });
      }

      state[key] = next;
      setState(state);
      applyState(state);
      return;
    }

    var sizeBtn = e.target.closest('[data-a11y-fontsize]');
    if (sizeBtn) {
      state.fontSize = sizeBtn.getAttribute('data-a11y-fontsize');
      setState(state);
      applyState(state);
    }
  });

  if (cancelBtn) {
    cancelBtn.addEventListener('click', function () {
      state = {};
      setState(state);
      applyState(state);
      closePanel();
    });
  }
})();
