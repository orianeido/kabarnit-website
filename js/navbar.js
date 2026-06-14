/* Kabarnit Pro-Tech — Navbar: scroll shadow + mobile menu toggle (PRD Section 4) */

(function () {
  var navbar = document.getElementById('navbar');
  var hamburger = document.getElementById('navHamburger');
  var mobileMenu = document.getElementById('navMobile');

  if (!navbar) return;

  // Stronger shadow once scrolled past 40px
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile hamburger → slide-down panel
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close the panel when a link is chosen
    mobileMenu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }
})();
