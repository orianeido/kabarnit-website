/* Kabarnit Pro-Tech - FAQ accordion, single open at a time (PRD 6.8) */

(function () {
  var items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  function close(item) {
    var answer = item.querySelector('.faq-item__answer');
    var button = item.querySelector('.faq-item__question');
    item.classList.remove('open');
    answer.style.maxHeight = '0';
    button.setAttribute('aria-expanded', 'false');
  }

  function open(item) {
    var answer = item.querySelector('.faq-item__answer');
    var button = item.querySelector('.faq-item__question');
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
    button.setAttribute('aria-expanded', 'true');
  }

  items.forEach(function (item) {
    var button = item.querySelector('.faq-item__question');
    if (!button) return;

    button.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      items.forEach(close);
      if (!isOpen) open(item);
    });
  });
})();
