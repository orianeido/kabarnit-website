/* Kabarnit Pro-Tech - Contact form validation + mailto submit (PRD Section 8)
 * Validates required fields inline, then opens a pre-filled email to
 * info@kabarnitltd.com and shows an inline success message (no page reload).
 */

(function () {
  var topic = new URLSearchParams(location.search).get('topic');
  var sel = document.getElementById('subject');
  if (sel && topic) [].forEach.call(sel.options, function (o) { if (o.value.toLowerCase() === topic.toLowerCase()) sel.value = o.value; });
  var form = document.getElementById('contactForm');
  if (!form) return;

  var SALES_EMAIL = 'info@kabarnitltd.com';
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var fields = {
    fullName: {
      validate: function (v) {
        if (!v.trim()) return 'Please enter your full name.';
        if (v.trim().length < 2) return 'Name looks too short.';
        return '';
      }
    },
    company: {
      validate: function (v) {
        if (!v.trim()) return 'Please enter your company.';
        return '';
      }
    },
    email: {
      validate: function (v) {
        if (!v.trim()) return 'Please enter your email address.';
        if (!EMAIL_RE.test(v.trim())) return 'Please enter a valid email address.';
        return '';
      }
    },
    phone: {
      validate: function (v) {
        if (v.trim() && !/^[+\d\s().-]{6,20}$/.test(v.trim())) return 'Please enter a valid phone number.';
        return '';
      }
    },
    message: {
      validate: function (v) {
        if (!v.trim()) return 'Please enter a message.';
        if (v.trim().length < 10) return 'Message should be at least 10 characters.';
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
    var msg = fields[name].validate(input.value);
    setError(name, msg);
    return !msg;
  }

  // Clear errors as the user fixes a field
  Object.keys(fields).forEach(function (name) {
    var input = document.getElementById(name);
    if (input) {
      input.addEventListener('input', function () { validateField(name); });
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

    var data = {
      fullName: document.getElementById('fullName').value.trim(),
      company: document.getElementById('company').value.trim(),
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      role: document.getElementById('role').value.trim(),
      orgType: document.getElementById('orgType').value,
      country: document.getElementById('country').value.trim(),
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value.trim()
    };

    var body =
      'Name: ' + data.fullName + '\n' +
      'Company: ' + data.company + '\n' +
      'Email: ' + data.email + '\n' +
      (data.phone ? 'Phone: ' + data.phone + '\n' : '') +
      (data.role ? 'Role: ' + data.role + '\n' : '') +
      (data.orgType ? 'Organisation type: ' + data.orgType + '\n' : '') +
      (data.country ? 'Country: ' + data.country + '\n' : '') +
      '\n' + data.message;

    var success = document.getElementById('contactSuccess');
    var subject = '[' + data.subject + '] ' + data.fullName + ' | ' + data.company;
    var endpoint = form.dataset.endpoint;

    // Backend mode: set data-endpoint on the form (e.g. a Formspree URL). Empty = mailto fallback.
    if (endpoint) {
      if (form.elements.website.value) return; // honeypot
      var btn = form.querySelector('[type=submit]');
      btn.disabled = true;
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.assign({ _subject: subject }, data))
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        success.textContent = 'Thank you, your message was sent. We typically respond within 1 business day.';
        success.hidden = false; form.reset();
      }).catch(function () {
        success.textContent = 'Sorry, the message could not be sent. Please email ' + SALES_EMAIL + ' directly.';
        success.hidden = false;
      }).then(function () { btn.disabled = false; });
      return;
    }

    window.location.href = 'mailto:' + SALES_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    if (success) success.hidden = false;
    form.reset();
  });
})();
