/**
 * MOHO Agency — progressive enhancements
 * Vanilla JavaScript only: mobile navigation, scroll spy, and contact/social configuration.
 */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var config = window.MOHO_CONFIG || {};
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function text(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  function safeExternalUrl(value) {
    var raw = text(value);
    if (!raw) return '';

    try {
      var parsed = new URL(raw);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.href;
      }
    } catch (error) {
      return '';
    }

    return '';
  }

  /* ---------------------------------------------------------------------
     Mobile navigation (disclosure pattern)
     --------------------------------------------------------------------- */
  var header = document.getElementById('site-header');
  var navToggle = header ? header.querySelector('.nav-toggle') : null;
  var navigation = document.getElementById('primary-navigation');
  var mobileQuery = window.matchMedia ? window.matchMedia('(max-width: 1040px)') : null;

  function setNavigation(open) {
    if (!header || !navToggle) return;
    header.classList.toggle('is-nav-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
  }

  if (header && navToggle && navigation) {
    navToggle.addEventListener('click', function () {
      setNavigation(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    navigation.addEventListener('click', function (event) {
      if (event.target.closest('a')) setNavigation(false);
    });

    document.addEventListener('pointerdown', function (event) {
      if (header.classList.contains('is-nav-open') && !header.contains(event.target)) {
        setNavigation(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('is-nav-open')) {
        setNavigation(false);
        navToggle.focus();
      }
    });

    if (mobileQuery) {
      var closeOnDesktop = function (event) {
        if (!event.matches) setNavigation(false);
      };

      if (typeof mobileQuery.addEventListener === 'function') {
        mobileQuery.addEventListener('change', closeOnDesktop);
      } else if (typeof mobileQuery.addListener === 'function') {
        mobileQuery.addListener(closeOnDesktop);
      }
    }
  }

  /* ---------------------------------------------------------------------
     Current-section marker in the navigation
     --------------------------------------------------------------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav-link]'));
  var sections = navLinks
    .map(function (link) {
      var selector = link.getAttribute('href');
      return selector && selector.charAt(0) === '#' ? document.querySelector(selector) : null;
    })
    .filter(Boolean);

  function markCurrent(sectionId) {
    navLinks.forEach(function (link) {
      if (link.getAttribute('href') === '#' + sectionId) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      markCurrent(link.getAttribute('href').slice(1));
    });
  });

  if ('IntersectionObserver' in window && sections.length) {
    var visibility = new Map();

    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visibility.set(entry.target.id, entry.isIntersecting);
        });

        var activeSection = sections.find(function (section) {
          return visibility.get(section.id);
        });

        if (activeSection) markCurrent(activeSection.id);
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ---------------------------------------------------------------------
     Contact configuration
     --------------------------------------------------------------------- */
  var whatsappLinks = Array.prototype.slice.call(document.querySelectorAll('[data-whatsapp]'));
  var whatsappStatus = document.getElementById('whatsapp-status');
  var whatsappNumber = text(config.whatsappNumber).replace(/\D/g, '');
  var pendingMessage = 'قناة واتساب قيد التجهيز حاليًا.';

  function revealPendingStatus() {
    if (!whatsappStatus) return;
    whatsappStatus.textContent = pendingMessage;
    whatsappStatus.hidden = false;
  }

  if (whatsappNumber) {
    var message = text(config.whatsappMessage) || 'مرحبًا، أرغب في الاستفسار عن خدمات وكالة موهو.';
    var whatsappUrl = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message);

    whatsappLinks.forEach(function (link) {
      link.setAttribute('href', whatsappUrl);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });
  } else {
    whatsappLinks.forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        revealPendingStatus();

        var contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  /* ---------------------------------------------------------------------
     Editable social links
     Unconfigured accounts stay as non-clickable, clearly labelled placeholders.
     --------------------------------------------------------------------- */
  var socialNames = {
    x: 'X',
    tiktok: 'TikTok',
    instagram: 'Instagram',
    whatsapp: 'WhatsApp'
  };
  var socialConfig = config.socialLinks || {};

  Array.prototype.slice.call(document.querySelectorAll('[data-social]')).forEach(function (link) {
    var key = link.getAttribute('data-social');
    var url = safeExternalUrl(socialConfig[key]);

    if (!url) return;

    link.setAttribute('href', url);
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
    link.setAttribute('aria-label', 'وكالة موهو على ' + (socialNames[key] || key));
    link.removeAttribute('aria-disabled');
    link.removeAttribute('role');
    link.removeAttribute('title');
  });
})();
