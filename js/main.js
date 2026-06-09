(function () {
  'use strict';

  /* ── Mobile nav toggle ─────────────────────────────────── */
  var hamburger = document.getElementById('hamburger');
  var navList   = document.getElementById('nav-list');

  if (hamburger && navList) {
    hamburger.addEventListener('click', function () {
      var isOpen = navList.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    navList.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navList.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  /* ── Active nav link ───────────────────────────────────── */
  var file = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#nav-list a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === file || (file === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Netlify contact form (AJAX submission) ────────────── */
  var form       = document.getElementById('contact-form');
  var successBox = document.getElementById('form-success');

  if (form && successBox) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new URLSearchParams(new FormData(form)).toString();
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data
      })
        .then(function () {
          form.style.display = 'none';
          successBox.style.display = 'block';
        })
        .catch(function () {
          form.submit();
        });
    });
  }
})();
