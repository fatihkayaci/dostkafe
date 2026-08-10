document.addEventListener('DOMContentLoaded', function () {
  var header = document.querySelector('.site-header');
  if (header) {
    var updateHeaderBg = function () {
      header.classList.toggle('scrolled', window.scrollY > 40);
    };
    updateHeaderBg();
    window.addEventListener('scroll', updateHeaderBg, { passive: true });
  }

  var toggle = document.querySelector('.nav-toggle');
  var mobileNav = document.querySelector('.nav-mobile');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length) {
    var cards = document.querySelectorAll('[data-cat]');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        cards.forEach(function (card) {
          card.style.display = (cat === 'Tümü' || card.getAttribute('data-cat') === cat) ? '' : 'none';
        });
      });
    });
  }
});
