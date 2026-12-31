/* ============================================================
   AR SERVICES — Homepage Smooth Scroll Reveal (SaaS Edition)
   Lightweight, accessible, failsafe: nothing can ever stay hidden.
   ============================================================ */
(function () {
  if (!document.body || !document.body.classList.contains('ar-saas-home')) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var selector = [
    '#order-guide .container > *',
    '#homeProducts .sr-card',
    '.nx-directory .nx-editorial',
    '.nx-market-row',
    '.nx-bundle-copy',
    '.nx-bundle .nx-ticket',
    '.nx-process .nx-editorial',
    '.nx-steps > li',
    '.nx-proof-head',
    '.nx-proof-rules > div',
    '.nx-review-banner',
    '.nx-faq .nx-editorial',
    '.nx-faq-list',
    '.nx-contact-panel'
  ].join(',');

  var targets = [];
  function collect() {
    var nodes = document.querySelectorAll(selector);
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.getAttribute('data-saas-reveal')) continue;
      el.setAttribute('data-saas-reveal', '1');
      el.classList.add('saas-reveal');
      // Light stagger among siblings inside grids/lists
      var idx = 0;
      var prev = el.previousElementSibling;
      while (prev && idx < 5) {
        if (prev.classList.contains('saas-reveal')) idx++;
        prev = prev.previousElementSibling;
      }
      el.style.setProperty('--saas-delay', (idx * 65) + 'ms');
      targets.push(el);
    }
  }

  document.body.classList.add('saas-reveal-on');
  collect();

  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

  function observeNew() {
    collect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    targets.forEach(function (el) {
      if (el.classList.contains('is-visible') || el.getAttribute('data-saas-obs')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add('is-visible');
      } else {
        el.setAttribute('data-saas-obs', '1');
        observer.observe(el);
      }
    });
  }

  observeNew();

  // Catch dynamically rendered Popular Software cards once app.js populates #homeProducts
  var grid = document.getElementById('homeProducts');
  if (grid && 'MutationObserver' in window) {
    var mo = new MutationObserver(function () {
      observeNew();
    });
    mo.observe(grid, { childList: true });
    setTimeout(function () { mo.disconnect(); observeNew(); }, 4000);
  }
  window.addEventListener('load', observeNew, { once: true });
})();

/* Connected Routes Hero — highlight active tool curve on hover/keyboard focus */
(function () {
  var stage = document.querySelector('body.ar-saas-home .ar-rt-stage');
  if (!stage) return;

  function setActive(nodeId) {
    var prev = stage.querySelectorAll('.is-active');
    for (var i = 0; i < prev.length; i++) prev[i].classList.remove('is-active');
    if (!nodeId) {
      stage.classList.remove('is-hovering');
      return;
    }
    stage.classList.add('is-hovering');
    var matched = stage.querySelectorAll('[data-node="' + nodeId + '"]');
    for (var j = 0; j < matched.length; j++) matched[j].classList.add('is-active');
  }

  var nodes = stage.querySelectorAll('.ar-rt-node');
  for (var k = 0; k < nodes.length; k++) {
    (function (node) {
      var id = node.getAttribute('data-node');
      node.addEventListener('mouseenter', function () { setActive(id); });
      node.addEventListener('mouseleave', function () { setActive(null); });
      node.addEventListener('focus', function () { setActive(id); });
      node.addEventListener('blur', function () { setActive(null); });
    })(nodes[k]);
  }
})();

/* Soft-fade header: transition smoothly to crisp white once scrolled */
(function () {
  var nav = document.querySelector('body.ar-saas-home nav.navbar.glass-header');
  if (!nav) return;
  function sync() {
    if (window.scrollY > 40) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  }
  sync();
  window.addEventListener('scroll', sync, { passive: true });
})();


