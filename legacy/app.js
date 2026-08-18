/* ============================================================
   For Fun FC — tiny hash router
   Three sections behave like three pages: no reload, real
   browser history, and focus moved deliberately on every change.
   Without JavaScript the <noscript> rule reveals all sections,
   so no content is ever locked away.
   ============================================================ */
(function () {
  'use strict';

  var ROUTES = {
    home:         'Home',
    volunteering: 'Volunteering',
    contact:      'Contact'
  };
  var DEFAULT_ROUTE = 'home';

  var pages   = document.querySelectorAll('.page');
  var navLnks = document.querySelectorAll('.site-nav a[data-nav]');
  var status  = document.querySelector('.route-status');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function routeFromHash() {
    var key = (location.hash || '').replace(/^#\/?/, '');
    return Object.prototype.hasOwnProperty.call(ROUTES, key) ? key : DEFAULT_ROUTE;
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }

  function render(route, moveFocus) {
    var target = null;

    pages.forEach(function (page) {
      var isActive = page.id === route;
      page.hidden = !isActive;
      page.classList.remove('is-entering');
      if (isActive) {
        target = page;
        // restart the entrance animation (no-op under reduced motion)
        void page.offsetWidth;
        page.classList.add('is-entering');
      }
    });

    navLnks.forEach(function (link) {
      if (link.dataset.nav === route) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    document.title = (route === DEFAULT_ROUTE ? '' : ROUTES[route] + ' — ') +
                     'For Fun FC — a welcoming community for disabled people';

    if (target && moveFocus) {
      var heading = target.querySelector('h1');
      if (heading) heading.focus({ preventScroll: true });
      scrollToTop();
      if (status) status.textContent = ROUTES[route] + ' page';
    }
  }

  function go(route) {
    if (routeFromHash() === route) {
      render(route, true);              // same route: still re-announce and refocus
    } else {
      location.hash = '#' + route;      // hashchange does the rest
    }
  }

  /* Back buttons and any other <button data-nav="..."> */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-nav]');
    if (btn) {
      e.preventDefault();
      go(btn.dataset.nav);
      return;
    }

    /* Placeholder links: don't navigate, don't lie about it. */
    var ph = e.target.closest('[data-placeholder]');
    if (ph) {
      e.preventDefault();
      if (status) {
        status.textContent = 'This is a placeholder. Sign-up for ' +
          ph.textContent.replace(/placeholder/i, '').trim() +
          ' is not available yet — please use the contact page.';
      }
    }
  });

  window.addEventListener('hashchange', function () {
    render(routeFromHash(), true);
  });

  /* Initial paint: show the right section, but don't steal focus on load. */
  render(routeFromHash(), false);

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
