(function () {
  var root = document.documentElement;
  var STORAGE_KEY = 'theme';
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(stored, systemDark) {
    if (stored === 'light' || stored === 'dark') {
      root.setAttribute('data-theme', stored);
    } else {
      root.setAttribute('data-theme', systemDark ? 'dark' : 'light');
    }
  }

  applyTheme(localStorage.getItem(STORAGE_KEY), media.matches);

  function bind() {
    var toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var current = root.getAttribute('data-theme');
        var next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
      });
    }

    var backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
      var toggleVisible = function () {
        if (window.scrollY > 100) {
          backToTop.classList.add('visible');
        } else {
          backToTop.classList.remove('visible');
        }
      };
      toggleVisible();
      window.addEventListener('scroll', toggleVisible, { passive: true });
      backToTop.addEventListener('click', function () {
        window.scrollTo(0, 0);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }

  if (media.addEventListener) {
    media.addEventListener('change', function (e) {
      if (!localStorage.getItem(STORAGE_KEY)) {
        root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
      }
    });
  }
})();
