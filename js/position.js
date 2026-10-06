/* Kabarnit Pro-Tech - Position detail page: render role data + apply form (mailto submit) */

(function () {
  var SALES_EMAIL = 'info@kabarnitltd.com';
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var URL_RE = /^https?:\/\/.+/i;

  var positions = window.KABARNIT_POSITIONS || {};
  var params = new URLSearchParams(window.location.search);
  var slug = params.get('role') || '';
  var position = positions[slug];

  var loadedEls = document.querySelectorAll('.js-position-content');
  var notFoundEl = document.getElementById('positionNotFound');

  function renderList(el, items) {
    el.innerHTML = '';
    items.forEach(function (text) {
      var li = document.createElement('li');
      li.textContent = text;
      el.appendChild(li);
    });
  }

  if (!position) {
    if (notFoundEl) notFoundEl.hidden = false;
  } else {
    document.title = position.title + ', Careers | Kabarnit Pro-Tech';

    var titleEl = document.getElementById('positionTitle');
    var locationEl = document.getElementById('positionLocation');
    var typeEl = document.getElementById('positionType');
    var aboutEl = document.getElementById('positionAbout');
    var respEl = document.getElementById('positionResponsibilities');
    var reqEl = document.getElementById('positionRequirements');
    var formTitleEl = document.getElementById('applyFormTitle');

    if (titleEl) titleEl.textContent = position.title;
    if (locationEl) locationEl.textContent = position.location;
    if (typeEl) typeEl.textContent = position.type;
    if (aboutEl) aboutEl.textContent = position.about;
    if (respEl) renderList(respEl, position.responsibilities);
    if (reqEl) renderList(reqEl, position.requirements);
    if (formTitleEl) formTitleEl.textContent = 'Apply for ' + position.title;

    loadedEls.forEach(function (el) { el.hidden = false; });
  }

  var form = document.getElementById('applyForm');
  if (!form) return;

  var fields = {
    applyName: {
      validate: function (v) {
        if (!v.trim()) return 'Please enter your full name.';
        if (v.trim().length < 2) return 'Name looks too short.';
        return '';
      }
    },
    applyEmail: {
      validate: function (v) {
        if (!v.trim()) return 'Please enter your email address.';
        if (!EMAIL_RE.test(v.trim())) return 'Please enter a valid email address.';
        return '';
      }
    },
    applyPhone: {
      validate: function (v) {
        if (v.trim() && !/^[+\d\s().-]{6,20}$/.test(v.trim())) return 'Please enter a valid phone number.';
        return '';
      }
    },
    applyLinkedin: {
      validate: function (v) {
        if (v.trim() && !URL_RE.test(v.trim())) return 'Please enter a full URL (starting with https://).';
        return '';
      }
    },
    applyGithub: {
      validate: function (v) {
        if (v.trim() && !URL_RE.test(v.trim())) return 'Please enter a full URL (starting with https://).';
        return '';
      }
    },
    applyResume: {
      validate: function (v) {
        if (!v) return 'Please attach your resume.';
        return '';
      }
    }
  };

  function setError(name, msg) {
    var input = document.getElementById(name);
    var errorEl = document.getElementById(name + 'Error');
    if (errorEl) errorEl.textContent = msg;
    if (input) input.closest('.form-field').classList.toggle('invalid', !!msg);
  }

  function validateField(name) {
    var input = document.getElementById(name);
    if (!input) return true;
    var value = input.type === 'file' ? input.files[0] : input.value;
    var msg = fields[name].validate(value);
    setError(name, msg);
    return !msg;
  }

  Object.keys(fields).forEach(function (name) {
    var input = document.getElementById(name);
    if (input) {
      input.addEventListener(input.type === 'file' ? 'change' : 'input', function () {
        validateField(name);
      });
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var valid = Object.keys(fields)
      .map(validateField)
      .every(Boolean);

    if (!valid) {
      var firstInvalid = form.querySelector('.form-field.invalid input, .form-field.invalid textarea');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var resumeFile = document.getElementById('applyResume').files[0];
    var data = {
      name: document.getElementById('applyName').value.trim(),
      email: document.getElementById('applyEmail').value.trim(),
      phone: document.getElementById('applyPhone').value.trim(),
      linkedin: document.getElementById('applyLinkedin').value.trim(),
      github: document.getElementById('applyGithub').value.trim(),
      notes: document.getElementById('applyNotes').value.trim(),
      resumeName: resumeFile ? resumeFile.name : ''
    };

    var roleTitle = position ? position.title : 'Open Position';
    var success = document.getElementById('applySuccess');
    var btn = form.querySelector('[type=submit]');

    var fd = new FormData();
    fd.append('type', 'apply');
    fd.append('position', roleTitle);
    ['name', 'email', 'phone', 'linkedin', 'github', 'notes'].forEach(function (k) { fd.append(k, data[k]); });
    fd.append('resume', resumeFile);
    fd.append('_honey', form.elements._honey.value);
    btn.disabled = true;

    fetch('/send-form.php', { method: 'POST', body: fd })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.ok) throw new Error(j.error);
        success.hidden = false;
        success.querySelector('[data-resume-name]').textContent = data.resumeName;
        form.reset();
      })
      .catch(function (err) {
        setError('applyResume', (err && err.message && err.message.length < 80 ? err.message + ' ' : '') + 'Your application could not be sent. Please email ' + SALES_EMAIL + ' with your resume.');
      })
      .then(function () { btn.disabled = false; });
  });
})();
