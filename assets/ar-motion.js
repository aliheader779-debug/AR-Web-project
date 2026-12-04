(() => {
 'use strict';
 if (!window.matchMedia || !('IntersectionObserver' in window)) return;
 const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
 const wide = window.matchMedia('(min-width: 761px)');
 function start() {
  if (reduce.matches) return;
  const seen = new WeakSet();
  let watcher;
  function stop() { if (watcher) watcher.disconnect(); }
  if (reduce.addEventListener) reduce.addEventListener('change', e => { if (e.matches) stop(); });
  watcher = new IntersectionObserver((entries) => {
   if (reduce.matches) { stop(); return; }
   for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    watcher.unobserve(entry.target);
    if (entry.target.hasAttribute('data-ar-motion-step')) entry.target.classList.add('ar-motion-step-on');
    entry.target.classList.add('ar-motion-in');
   }
  }, { rootMargin: '0px 0px -4% 0px', threshold: 0 });
  function watch(nodes, limit = 12, kind = 'entry') {
   Array.from(nodes).slice(0, limit).forEach((el, i) => {
    if (seen.has(el) || reduce.matches) return;
    seen.add(el);
    const delay = (wide.matches ? i % 4 : Math.floor(i / 2) % 2) * 45;
    el.style.setProperty('--ar-motion-delay', delay + 'ms');
    el.setAttribute('data-ar-motion', '');
    if (kind === 'steps') el.setAttribute('data-ar-motion-step','');
    watcher.observe(el);
   });
  }
  const select = (q, n, type) => watch(document.querySelectorAll(q), n, type);
  function dynamic(root, q, count) {
   if (!root) return;
   const apply = () => {
    if (!root.querySelector(q) || reduce.matches) return false;
    watch(root.querySelectorAll(q), count); return true;
   };
   if (apply() || !('MutationObserver' in window)) return;
   const updates = new MutationObserver(() => { if (apply() || reduce.matches) updates.disconnect(); });
   updates.observe(root, {childList:true,subtree:true});
   window.setTimeout(() => updates.disconnect(), 5000);
  }
  select('.hero-review .hero-stage', 1);
  select('.nx-market .nx-market-row', 4);
  select('.nx-bundle .nx-ticket', 1);
  select('#ar-how .nx-steps > li', 4, 'steps');
  select('.nx-proof .nx-review-banner', 1);
  select('main .category-card', 8);
  select('main .blog-featured', 1);
  select('main article.blog-card', 6);
  select('main .ar-motion-about .glass-card', 3);
  select('main .ar-motion-guide-step', 4, 'steps');
  dynamic(document.querySelector('#storeGrid'), '.product-item', 6);
  dynamic(document.querySelector('#reviewsGrid'), ':scope > div', 6);
  dynamic(document.querySelector('#productPage'), '.product-about-grid > .product-inner-card', 3);
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
 else start();
})();
