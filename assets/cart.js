/* ==========================================================================
   AR SERVICES — Cart + Checkout funnel (Phase A, 2026-10-19)
   Vanilla JS, zero dependencies. Loaded AFTER assets/app.js on:
   index.html, tools.html and all product-*.html pages.

   Pixel events fired here: ViewContent (product pages), AddToCart,
   InitiateCheckout (checkout modal open).
   NOTE on Lead: the site's existing helper (in every page <head>) wraps
   window.open and fires fbq('track','Lead') automatically for any wa.me
   URL. The checkout below opens WhatsApp via window.open, so Lead fires
   exactly ONCE through that wrapper. We deliberately do NOT fire Lead
   again here — that would double-count the conversion.
   NO 'Purchase' event is fired anywhere (no online payment on this site).
   ========================================================================== */
(function () {
  'use strict';

  var WA_NUMBER = '923179172511';
  var LEAD_URL = 'https://script.google.com/macros/s/AKfycbzH5yC2KSAS7CyC794Gn6Tz74XytbomZcmJPPrNhXxmsS1NPUKlKDBmbnD_xeNtb4ks/exec';
  var STORAGE_KEY = 'ar_cart_v1';

  /* ---------------- helpers ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function parsePrice(text) {
    var n = parseInt(String(text == null ? '' : text).replace(/[^0-9]/g, ''), 10);
    return isNaN(n) ? 0 : n;
  }
  function fmt(n) { return 'Rs ' + Number(n || 0).toLocaleString('en-US'); }
  function slugify(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }
  function fbqTrack(event, params) {
    if (window.fbq) { try { window.fbq('track', event, params || {}); } catch (e) { /* pixel blocked — ignore */ } }
  }
  /* Flat 2D cart icon — same path/design as the FAB icon. The stroke uses
     currentColor: it renders white on the gradient add-to-cart buttons and
     dark in the (light) drawer header, matching each surface. */
  function cartIcon(size) {
    var s = size || 18;
    return '<svg class="ar-ico-cart" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="9" cy="21" r="1.5"/><circle cx="19" cy="21" r="1.5"/><path d="M2.5 3h2.1l2.5 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21.5 7H6"/></svg>';
  }
  /* PRODUCTS is a top-level const in assets/app.js (loaded before this file). */
  function getProducts() {
    try { return (typeof PRODUCTS !== 'undefined' && PRODUCTS) ? PRODUCTS : []; } catch (e) { return []; }
  }
  function productBySlug(slug) {
    var list = getProducts();
    for (var i = 0; i < list.length; i++) { if (list[i].slug === slug) return list[i]; }
    return null;
  }
  /* Default purchasable plan = first plan that is not out of stock. */
  function defaultPlan(p) {
    if (!p || !p.plans || !p.plans.length) return null;
    for (var i = 0; i < p.plans.length; i++) { if (!p.plans[i].outOfStock) return p.plans[i]; }
    return null;
  }

  /* ---------------- quantity discount (2026-10-23) ----------------
     Per-line tiers on the quantity of the SAME plan (multiple accounts):
       2 accounts = 5% off - 3 accounts = 10% off - 4+ accounts = 15% off.
     Applies to every cart line, CapCut 1-Device included (separate
     accounts).
     Pure logic between the QTY-LOGIC markers for Node unit tests. */
  /* QTY-LOGIC-START */
  var QTY_MAX = 10;
  function clampQty(q) { q = parseInt(q, 10); if (isNaN(q) || q < 1) return 1; return q > QTY_MAX ? QTY_MAX : q; }
  function qtyTierPercent(qty) {
    qty = clampQty(qty);
    if (qty >= 4) return 15;
    if (qty === 3) return 10;
    if (qty === 2) return 5;
    return 0;
  }
  function qtyDiscountFor(list) {
    var amount = 0, percents = [];
    (list || []).forEach(function (x) {
      var pct = qtyTierPercent(x && x.qty);
      if (pct > 0) {
        amount += Math.round((Number(x.price) || 0) * pct / 100);
        if (percents.indexOf(pct) === -1) percents.push(pct);
      }
    });
    return { amount: amount, percents: percents };
  }
  /* QTY-LOGIC-END */

  /* ---------------- coupon SAVE10 (restored 2026-10-23, owner order) ----
     One code: SAVE10 = 10% off. Rules (same as the original system):
       - CapCut 1-Device plan (id 'capcut-1-month-1device') is EXCLUDED
         from the coupon base; if the cart/selection has ONLY that item,
         the code does not apply at all.
       - Coupon and quantity discount NEVER stack: both are computed and
         only the LARGER one is applied.
     The applied code is a single shared state (localStorage) so a coupon
     applied on a product page also applies in the cart/checkout.
     Pure logic between the COUPON-LOGIC markers for Node unit tests. */
  var COUPON_KEY = 'ar_coupon_v1';
  var couponCode = '';
  function loadCoupon() {
    try { couponCode = normalizeCouponCode(localStorage.getItem(COUPON_KEY)); } catch (e) { couponCode = ''; }
    if (!couponPercent(couponCode)) couponCode = '';
  }
  function saveCoupon() {
    try {
      if (couponCode) localStorage.setItem(COUPON_KEY, couponCode);
      else localStorage.removeItem(COUPON_KEY);
    } catch (e) { /* private mode */ }
  }
  /* COUPON-LOGIC-START */
  var COUPONS = { SAVE10: 10, SALE11: 11, SALE1212: 12 };
  // 3–12 Dec 2026 in Pakistan (UTC+05:00). Start inclusive, end exclusive.
  var SALE1212_START = Date.parse('2026-12-02T19:00:00Z');
  var SALE1212_END = Date.parse('2026-12-12T19:00:00Z');
  var SALE1212_PLANS = ['capcut-1-month-2device', 'adobe-express-12-months', 'ilovepdf-12-months', 'office365-12-months', 'nordvpn-3-months', 'lovable-pro-lite-12-months', 'framer-basic-12-months', 'quillbot-1-month', 'canva-1-month', 'canva-3-months', 'surfshark-1-month', 'surfshark-2-months', 'netflix-1-month', 'youtube-premium-3-months', 'linkedin-career-3-months', 'duolingo-12-months', 'apple-music-5-months', 'figma-pro-education-2-years', 'notion-edu-plus-12-months', 'coursera-org-12-months', 'udemy-personal-1-month'];
  /* 11.11 offer (2026-11-07, owner hukum; code/expiry fix 2026-11-07): code SALE11 = 11% OFF, valid 11-12 Nov 2026. Expiry customer ki local date se check hoti hai; 12 Nov ke baad code khud invalid ho jata hai. CapCut 1-device exclusion aur no-stacking rules SAVE10 wale hi lagte hain. */
  var COUPON_EXPIRY = { SALE11: '2026-11-12' };
  function todayISO() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var COUPON_EXCLUDED_IDS = ['capcut-1-month-1device'];
  function normalizeCouponCode(code) { return String(code == null ? '' : code).replace(/\s+/g, '').toUpperCase(); }
  function couponPercent(code) { code = normalizeCouponCode(code); var pct = COUPONS[code] || 0; if (code === 'SALE1212' && (Date.now() < SALE1212_START || Date.now() >= SALE1212_END)) return 0; if (pct && COUPON_EXPIRY[code] && todayISO() > COUPON_EXPIRY[code]) return 0; return pct; }
  function isCouponExcluded(item) { return !!item && COUPON_EXCLUDED_IDS.indexOf(String(item.id || '')) !== -1; }
  function couponBaseFor(list, code, bundleOn) {
    if (normalizeCouponCode(code) === 'SALE1212') {
      var item = list && list.length === 1 && list[0];
      return !bundleOn && item && SALE1212_PLANS.indexOf(item.id) !== -1 ? (Number(item.price) || 0) : 0;
    }
    return (list || []).reduce(function (s, x) { return isCouponExcluded(x) ? s : s + (Number(x.price) || 0); }, 0);
  }
  function couponDiscountFor(list, code, bundleOn) {
    var pct = couponPercent(code);
    var base = couponBaseFor(list, code, bundleOn);
    if (!pct) return { amount: 0, percent: 0, base: base };
    return { amount: Math.round(base * pct / 100), percent: pct, base: base };
  }
  function bestDiscountFor(list, code, bundleOn) {
    var gross = (list || []).reduce(function (sm, x) { return sm + (Number(x.price) || 0); }, 0);
    var qd = qtyDiscountFor(list);
    var cd = couponDiscountFor(list, code, bundleOn);
    var bd = (bundleOn && (list || []).length >= 2) ? { amount: Math.round(gross * 10 / 100), percent: 10 } : { amount: 0, percent: 0 };
    var r = { type: '', amount: 0, percent: 0, gross: gross, qtyAmount: qd.amount, couponAmount: cd.amount, bundleAmount: bd.amount, couponBase: cd.base };
    if (bd.amount > 0 && bd.amount >= cd.amount && bd.amount >= qd.amount) {
      r.type = 'bundle'; r.amount = bd.amount; r.percent = bd.percent;
    } else if (cd.amount > 0 && cd.amount >= qd.amount) {
      r.type = 'coupon'; r.amount = cd.amount; r.percent = cd.percent;
    } else if (qd.amount > 0) {
      r.type = 'qty'; r.amount = qd.amount;
      r.percent = qd.percents.length === 1 ? qd.percents[0] : 0;
    }
    return r;
  }
  function appliedDiscount(list) { return bestDiscountFor(list, couponCode, bundleMode); }
  /* COUPON-LOGIC-END */
  loadCoupon();
  /* ---------------- bundle discount (2026-10-24, owner) ----------------
     Build Your Own Bundle (2+ tools = flat 10% off) ab cart checkout se
     guzarta hai — bundle ORDER button chosen tools cart mein daal kar
     checkout kholta hai. bundleMode sirf bundle flow set karta hai; cart
     mein koi bhi tabdeeli (add/remove/qty/clear) ya order submit hone par
     ye khatam ho jata hai — taake aam cart par bundle discount na lage. */
  var BUNDLE_KEY = 'ar_bundle_v1';
  var bundleMode = false;
  function loadBundleMode() { try { bundleMode = localStorage.getItem(BUNDLE_KEY) === '1'; } catch (e) { bundleMode = false; } }
  function saveBundleMode() { try { if (bundleMode) localStorage.setItem(BUNDLE_KEY, '1'); else localStorage.removeItem(BUNDLE_KEY); } catch (e) {} }
  function clearBundleMode() { bundleMode = false; saveBundleMode(); }
  loadBundleMode();
  // "Buy Now" on a sale plan checks out that selection, not any old cart entries.
  var saleCheckout = null;
  function checkoutContext() {
    return saleCheckout || { list: items, code: couponCode, bundle: bundleMode };
  }
  function setCheckoutCoupon(code) {
    if (saleCheckout) saleCheckout.code = code;
    else { couponCode = code; saveCoupon(); }
  }
  function sumLines(list) {
    return list.reduce(function (sum, line) { return sum + line.price; }, 0);
  }
  function finalTotal() {
    return cartTotal() - appliedDiscount(items).amount;
  }

  /* ---------------- cart state ---------------- */
  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) return [];
      /* Cleanup: drop items for plans that no longer exist (the removed
         CapCut 7 Days plan could never be added via the UI, but a stale
         saved cart must not resurrect it). */
      return arr.filter(function (x) {
        return x && x.id && x.name && typeof x.price === 'number' && x.id !== 'capcut-7-days';
      }).map(function (x) {
        var q = clampQty(x.qty);
        var unit = Number(x.unit) > 0 ? Number(x.unit) : Math.round((Number(x.price) || 0) / q);
        x.qty = q; x.unit = unit; x.price = unit * q;
        return x;
      });
    } catch (e) { return []; }
  }
  var items = load();
  function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch (e) { /* private mode */ } }
  function cartTotal() { return items.reduce(function (s, x) { return s + (Number(x.price) || 0); }, 0); }

  /* ---------------- UI skeleton (injected once) ---------------- */
  var els = {};
  function buildUI() {
    if ($('#arCartFab')) return;
    var wrap = document.createElement('div');
    wrap.id = 'arCartRoot';
    wrap.innerHTML =
      '<button type="button" id="arCartFab" class="ar-cart-fab" aria-label="Open cart"><svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="9" cy="21" r="1.5"/><circle cx="19" cy="21" r="1.5"/><path d="M2.5 3h2.1l2.5 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21.5 7H6"/></svg>' +
        '<span id="arCartBadge" class="ar-cart-badge" hidden>0</span></button>' +
      '<div id="arCartOverlay" class="ar-cart-overlay"></div>' +
      '<aside id="arCartDrawer" class="ar-cart-drawer" aria-hidden="true">' +
        '<div class="ar-cart-head"><strong>' + cartIcon(20) + ' Your Cart</strong>' +
          '<button type="button" class="ar-cart-close" data-ar-close aria-label="Close cart">&times;</button></div>' +
        '<div id="arCartItems" class="ar-cart-items"></div>' +
        '<div class="ar-cart-foot">' +
          '<div class="ar-cart-total ar-cart-disc-row" id="arCartDiscRow" hidden><span id="arCartDiscLabel">Discount</span><strong id="arCartDisc">−Rs 0</strong></div>' +
          '<div class="ar-cart-total"><span>Total</span><strong id="arCartTotal">Rs 0</strong></div>' +
          '<button type="button" id="arCartCheckoutBtn" class="ar-btn-gradient ar-w100">WhatsApp Order</button>' +
          '<button type="button" class="ar-cart-continue" data-ar-close>Continue shopping</button>' +
        '</div>' +
      '</aside>' +
      '<div id="arCheckoutModal" class="ar-checkout-modal" aria-hidden="true">' +
        '<div class="ar-checkout-box">' +
          '<div class="ar-cart-head"><strong>WhatsApp Order</strong>' +
            '<button type="button" class="ar-cart-close" data-ar-close-checkout aria-label="Close WhatsApp order">&times;</button></div>' +
          '<div class="ar-co-steps" style="display:flex;align-items:center;gap:6px;margin:14px 2px 16px;padding:12px 2px;font-size:.8rem;font-weight:600;color:#334155">' +
            '<span style="display:inline-flex;align-items:center;gap:6px"><span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:#1e2a78;color:#fff;font-size:.72rem">1</span>Details</span>' +
            '<span style="flex:1;border-top:2px dotted #cbd5e1"></span>' +
            '<span style="display:inline-flex;align-items:center;gap:6px"><span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:#1e2a78;color:#fff;font-size:.72rem">2</span>WhatsApp</span>' +
            '<span style="flex:1;border-top:2px dotted #cbd5e1"></span>' +
            '<span style="display:inline-flex;align-items:center;gap:6px"><span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:#1e2a78;color:#fff;font-size:.72rem">3</span>Delivery</span>' +
          '</div>' +
          '<div id="arCheckoutSummary" class="ar-checkout-summary"></div>' +
          '<form id="arCheckoutForm" novalidate>' +
            '<label class="ar-co-label" for="arCoName">Full Name *</label>' +
            '<input id="arCoName" class="ar-co-input" type="text" placeholder="Enter your name" autocomplete="name">' +
            '<label class="ar-co-label" for="arCoPhone">WhatsApp Number *</label>' +
            '<input id="arCoPhone" class="ar-co-input" type="tel" placeholder="03XXXXXXXXX" autocomplete="tel">' +
            '<details class="product-payments ar-co-payments" id="arCoPayments"><summary><span>Payment Methods · JazzCash / EasyPaisa</span></summary><div class="product-payments-body"><div class="pay-method"><div><strong>JazzCash / EasyPaisa</strong><span>Ali Haider — 03179172511</span></div><button type="button" class="pay-copy-btn" data-copy="03179172511">Copy</button></div><p class="pay-note" id="arCoPayNote">Confirm on WhatsApp first, then pay and send the payment screenshot.</p></div></details>' +
            '<div class="ar-co-coupon">' +
              '<label class="ar-co-label" for="arCoCouponInput">Coupon Code (optional)</label>' +
              '<div class="ar-co-coupon-row">' +
                '<input id="arCoCouponInput" class="ar-co-input" type="text" placeholder="Enter code" autocomplete="off" spellcheck="false">' +
                '<button type="button" id="arCoCouponApply" class="ar-btn-gradient ar-co-coupon-apply">Apply</button>' +
              '</div>' +
              '<p id="arCoCouponMsg" class="ar-co-coupon-msg" hidden></p>' +
              '<button type="button" id="arCoCouponRemove" class="ar-co-coupon-remove" hidden>Remove coupon</button>' +
            '</div>' +
            '<p id="arCoError" class="ar-co-error" hidden></p>' +
            '<button type="submit" class="ar-btn-gradient ar-w100 ar-co-submit">Continue on WhatsApp <i class="fa-brands fa-whatsapp"></i></button>' +
            '<p class="ar-co-note" id="arCoNote">No card or on-site payment. Official AR SERVICES: 0317-9172511 (Ali Haider).</p>' +
          '</form>' +
        '</div>' +
      '</div>' +
      '<div id="arToast" class="ar-toast" hidden></div>';
    document.body.appendChild(wrap);

    els.fab = $('#arCartFab'); els.badge = $('#arCartBadge');
    els.overlay = $('#arCartOverlay'); els.drawer = $('#arCartDrawer');
    els.itemsBox = $('#arCartItems'); els.total = $('#arCartTotal');
    els.discRow = $('#arCartDiscRow'); els.disc = $('#arCartDisc');
    els.checkoutBtn = $('#arCartCheckoutBtn');
    els.modal = $('#arCheckoutModal'); els.summary = $('#arCheckoutSummary');
    els.form = $('#arCheckoutForm'); els.error = $('#arCoError');
    els.toast = $('#arToast');
    els.discLabel = $('#arCartDiscLabel');
    els.couponInput = $('#arCoCouponInput'); els.couponApply = $('#arCoCouponApply');
    els.couponMsg = $('#arCoCouponMsg'); els.couponRemove = $('#arCoCouponRemove');

    els.fab.addEventListener('click', openDrawer);
    els.overlay.addEventListener('click', closeDrawer);
    $all('[data-ar-close]', wrap).forEach(function (b) { b.addEventListener('click', closeDrawer); });
    $all('[data-ar-close-checkout]', wrap).forEach(function (b) { b.addEventListener('click', closeCheckout); });
    els.checkoutBtn.addEventListener('click', openCheckout);
    /* Copy button inside the checkout Payment Methods box (same pattern as the product-page dropdown). */
    els.modal.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-copy]') : null;
      if (!b) return;
      var t = b.getAttribute('data-copy') || '';
      var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(done, function () {}); }
      else { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (err) {} document.body.removeChild(ta); }
    });
    els.itemsBox.addEventListener('click', function (e) {
      if (!e.target.closest) return;
      var qbtn = e.target.closest('[data-ar-qinc],[data-ar-qdec]');
      if (qbtn) {
        var qid = qbtn.getAttribute('data-ar-qinc') || qbtn.getAttribute('data-ar-qdec');
        ARCart.changeQty(qid, qbtn.hasAttribute('data-ar-qinc') ? 1 : -1);
        return;
      }
      var btn = e.target.closest('[data-ar-remove]');
      if (btn) ARCart.remove(btn.getAttribute('data-ar-remove'));
    });
    els.modal.addEventListener('click', function (e) { if (e.target === els.modal) closeCheckout(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeCheckout(); closeDrawer(); }
    });
    els.form.addEventListener('submit', onCheckoutSubmit);
    if (els.couponApply) els.couponApply.addEventListener('click', function () {
      if (tryApplyCoupon(els.couponInput.value, function () { return checkoutContext().list; }, els.couponMsg, checkoutContext().bundle, setCheckoutCoupon)) {
        renderSummary(); renderCart(); syncCouponUI();
      }
      /* On failure the error message set by tryApplyCoupon stays as-is. */
    });
    if (els.couponRemove) els.couponRemove.addEventListener('click', function () {
      if (saleCheckout) {
        saleCheckout.code = '';
        els.couponInput.value = '';
        setCouponMsg(els.couponMsg, '', '');
      } else clearCoupon();
      renderSummary(); renderCart(); syncCouponUI();
    });
    if (els.couponInput) els.couponInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); els.couponApply.click(); }
    });
  }

  /* ---------------- coupon UI helpers ---------------- */
  function setCouponMsg(el, text, kind) {
    if (!el) return;
    el.textContent = text;
    el.hidden = !text;
    el.classList.remove('is-error', 'is-ok', 'is-warn');
    if (text && kind) el.classList.add('is-' + kind);
  }
  function clearCoupon() {
    couponCode = '';
    saveCoupon();
    if (els.couponInput) els.couponInput.value = '';
    setCouponMsg(els.couponMsg, '', '');
    var pIn = $('#arCouponInput'), pMsg = $('#arCouponMsg'), pRem = $('#arCouponRemove');
    if (pIn) pIn.value = '';
    setCouponMsg(pMsg, '', '');
    if (pRem) pRem.hidden = true;
  }
  /* Validate + apply a code against a context list (cart items at checkout,
     the current selection line on a product page). Returns true if applied. */
  function tryApplyCoupon(raw, getList, msgEl, bundleOn, setCode) {
    var code = normalizeCouponCode(raw);
    if (!code) { setCouponMsg(msgEl, 'Please enter a coupon code.', 'error'); return false; }
    if (code === 'SALE1212' && !couponPercent(code)) {
      setCouponMsg(msgEl, 'SALE1212 is valid 3–12 December (Pakistan time).', 'error');
      return false;
    }
    if (!couponPercent(code)) { setCouponMsg(msgEl, 'Invalid coupon code. Please check and try again.', 'error'); return false; }
    var list = getList();
    if (code === 'SALE1212' && couponBaseFor(list, code, bundleOn) <= 0) {
      var why = bundleOn || list.length > 1
        ? 'SALE1212 is for one eligible plan. Open that plan and choose Buy Now; your other cart items will stay saved.'
        : list.some(function (x) { return x.id === 'capcut-1-month-1device'; })
        ? 'SALE1212 applies to CapCut 1 Month (2 Devices) only. Select 2 Devices and choose Buy Now.'
        : 'SALE1212 is for selected plans only. See the eligible plans on the home page.';
      setCouponMsg(msgEl, why, 'error');
      return false;
    }
    if (couponBaseFor(list, code, bundleOn) <= 0) { setCouponMsg(msgEl, 'This code does not apply to this plan.', 'error'); return false; }
    if (setCode) setCode(code);
    else { couponCode = code; saveCoupon(); }
    setCouponMsg(msgEl, 'Coupon ' + code + ' applied — ' + couponPercent(code) + '% off.', 'ok');
    return true;
  }
  /* Keep the checkout coupon field in step with the shared coupon state. */
  function syncCouponUI() {
    if (!els.couponInput) return;
    var ctx = checkoutContext(), code = ctx.code;
    if (code) {
      els.couponInput.value = code;
      if (els.couponRemove) els.couponRemove.hidden = false;
      if (couponBaseFor(ctx.list, code, ctx.bundle) <= 0 && ctx.list.length) {
        setCouponMsg(els.couponMsg, 'Coupon ' + code + ' is applied, but it does not apply to this plan.', 'warn');
      } else {
        setCouponMsg(els.couponMsg, 'Coupon ' + code + ' applied — ' + couponPercent(code) + '% off.', 'ok');
      }
    } else {
      if (els.couponRemove) els.couponRemove.hidden = true;
    }
  }

  /* ---------------- rendering / feedback ---------------- */
  function renderCart() {
    if (!els.badge) return;
    var units = items.reduce(function (sm, x) { return sm + clampQty(x.qty); }, 0);
    els.badge.textContent = units;
    els.badge.hidden = units === 0;
    if (els.fab) els.fab.style.display = items.length ? '' : 'none'; /* 2026-10-24 (owner): cart button sirf tab dikhe jab cart mein kuch ho — khaali cart par unnecessary na rahe. */
    if (!items.length) {
      els.itemsBox.innerHTML = '<p class="ar-cart-empty">Your cart is empty.<br>Add a plan and checkout in one tap.</p>';
    } else {
      els.itemsBox.innerHTML = items.map(function (x) {
        var q = clampQty(x.qty);
        return '<div class="ar-cart-item"><div class="ar-cart-item-info">' +
          '<strong>' + escapeHtml(x.name) + '</strong>' +
          '<span>' + fmt(x.unit) + (q > 1 ? ' × ' + q : '') + ' — ' + fmt(x.price) + '</span>' +
          '<div class="ar-cart-qty"><button type="button" data-ar-qdec="' + escapeHtml(x.id) + '" aria-label="Decrease quantity">−</button><span>' + q + '</span><button type="button" data-ar-qinc="' + escapeHtml(x.id) + '" aria-label="Increase quantity">+</button></div>' +
          '</div>' +
          '<button type="button" class="ar-cart-remove" data-ar-remove="' + escapeHtml(x.id) + '" aria-label="Remove item">&times;</button></div>';
      }).join('');
    }
    var best = appliedDiscount(items);
    if (els.discRow && els.disc) {
      els.discRow.hidden = best.amount <= 0;
      if (best.amount > 0) {
        els.disc.textContent = '−' + fmt(best.amount);
        if (els.discLabel) els.discLabel.textContent = best.type === 'coupon' ? 'Discount (Coupon ' + couponCode + ')' : best.type === 'bundle' ? 'Bundle discount (10%)' : 'Discount';
      }
    }
    els.total.textContent = fmt(finalTotal());
    els.checkoutBtn.disabled = items.length === 0;
    els.checkoutBtn.classList.toggle('ar-disabled', items.length === 0);
  }

  function pulseBadge() {
    if (!els.fab) return;
    els.fab.classList.remove('ar-pulse');
    void els.fab.offsetWidth; /* restart animation */
    els.fab.classList.add('ar-pulse');
  }
  var toastTimer = null;
  function toast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.hidden = true; }, 2600);
  }

  /* ---------------- drawer / checkout ---------------- */
  function openDrawer() {
    renderCart();
    els.drawer.classList.add('open'); els.drawer.setAttribute('aria-hidden', 'false');
    els.overlay.classList.add('open');
  }
  function closeDrawer() {
    if (!els.drawer) return;
    els.drawer.classList.remove('open'); els.drawer.setAttribute('aria-hidden', 'true');
    els.overlay.classList.remove('open');
  }
  function renderSummary() {
    var ctx = checkoutContext();
    var best = bestDiscountFor(ctx.list, ctx.code, ctx.bundle);
    var html = '<div class="ar-co-line" id="arCoOrderIdRow" hidden style="border-bottom:1px solid rgba(15,23,42,.08);margin-bottom:6px;padding-bottom:7px"><span id="arCoOrderIdChip" style="font-weight:700;color:#1e2a78"></span></div>';
    html += ctx.list.map(function (x) {
      var q = clampQty(x.qty);
      return '<div class="ar-co-line"><span>' + escapeHtml(x.name) + (q > 1 ? ' × ' + q : '') + '</span><strong>' + fmt(x.price) + '</strong></div>';
    }).join('');
    if (best.amount > 0) {
      html += '<div class="ar-co-line"><span>Subtotal</span><strong>' + fmt(sumLines(ctx.list)) + '</strong></div>';
      var discLabel = best.type === 'coupon'
        ? 'Coupon ' + ctx.code + ' (' + best.percent + '%)'
        : best.type === 'bundle'
        ? 'Bundle discount (10%)'
        : 'Quantity discount' + (best.percent ? ' (' + best.percent + '%)' : '');
      html += '<div class="ar-co-line ar-co-discount"><span>' + discLabel + '</span><strong>−' + fmt(best.amount) + '</strong></div>';
    }
    html += '<div class="ar-co-line ar-co-grand"><span>Total</span><strong>' + fmt(sumLines(ctx.list) - best.amount) + '</strong></div>';
    var payAfterAll = ctx.list.length > 0 && ctx.list.every(function (x) {
      var slug = String(x.id || '').split('-')[0];
      var prod = productBySlug(slug);
      return !!(prod && prod.payAfterAccess);
    });
    if (payAfterAll) {
      html += '<div class="ar-co-pay-after-note">Pay After Access: Receive and verify your Canva access first, then pay via JazzCash / EasyPaisa.</div>';
    }
    var payNoteEl = $('#arCoPayNote', els.modal);
    if (payNoteEl) {
      payNoteEl.textContent = payAfterAll
        ? 'Is tool par pehle access milega. Check karne ke baad payment kar ke screenshot WhatsApp par bhejen.'
        : 'Confirm on WhatsApp first, then pay via JazzCash / EasyPaisa and send the payment screenshot.';
    }
    els.summary.innerHTML = html;
    paintOrderIdChip();
    var couponBox = $('.ar-co-coupon', els.modal); /* 2026-10-24 (owner): coupon sirf single product ke liye — bundle order par coupon option nahi dikhta (bundle discount pehle se milta hai). */
    if (couponBox) couponBox.hidden = ctx.bundle;
    return best;
  }

  function openCheckout() {
    saleCheckout = null;
    showCheckout();
  }
  function openSaleCheckout(sel) {
    if (!couponPercent('SALE1212') || !sel || sel.outOfStock || SALE1212_PLANS.indexOf(sel.id) === -1) return false;
    var qty = clampQty(sel.qty);
    var unit = Number(sel.unit || sel.price);
    if (!(unit > 0)) return false;
    /* Manual coupon only (owner, 3 Dec 2026): Buy Now opens this single-plan
       checkout at the NORMAL price with no code prefilled. The 12% discount
       applies only after the customer types SALE1212 and presses Apply. */
    saleCheckout = { list: [{ id: sel.id, name: sel.name, unit: unit, qty: qty, price: unit * qty }], code: '', bundle: false };
    showCheckout();
    return true;
  }
  /* Pre-generate Order ID (owner 16 Dec 2026): form khulte hi ID
     peeche reserve, submit par wait nahi. */
  var preOrderId = '', preOrderWaiters = [], preOrderBusy = false;
  /* Order ID system filhal DISCONNECT (owner 25 Dec 2026): koi ID reserve
     nahi hogi, checkout par intezar nahi hoga, WhatsApp foran khulega.
     Shopify jaisa naya system kal apply hoga. Purana saved ID bhi saaf. */
  try { localStorage.removeItem('ar_pre_order_id'); } catch (e) { /* private mode */ }
  function savePreOrderId() {
    try {
      if (preOrderId) localStorage.setItem('ar_pre_order_id', JSON.stringify({ id: preOrderId, ts: Date.now() }));
      else localStorage.removeItem('ar_pre_order_id');
    } catch (e) { /* ignore */ }
  }
  function reserveOrderIdShared(cb) {
    var attemptsLeft = 4;
    function attempt() {
      var done = false;
      var cbName = 'arOrderCb' + Date.now() + Math.floor(Math.random() * 100000);
      var timer = setTimeout(function () { finish(''); }, 20000);
      var script = document.createElement('script');
      function finish(id) {
        if (done) return; done = true; clearTimeout(timer);
        try { delete window[cbName]; } catch (e2) { window[cbName] = undefined; }
        if (script.parentNode) script.parentNode.removeChild(script);
        if (!id && --attemptsLeft > 0) { setTimeout(attempt, 1000); return; }
        cb(id);
      }
      window[cbName] = function (res) { finish(res && /^AR\d+$/.test(res.orderId || '') ? res.orderId : ''); };
      script.src = LEAD_URL + '?action=reserveorder&callback=' + cbName + '&_=' + Date.now();
      script.onerror = function () { finish(''); };
      document.head.appendChild(script);
    }
    attempt();
  }
  function startPreReserve() {
    paintOrderIdChip(); return; /* DISCONNECT: ID reserve band */
    if (preOrderId || preOrderBusy) { paintOrderIdChip(); return; }
    preOrderBusy = true; paintOrderIdChip();
    reserveOrderIdShared(function (id) {
      preOrderBusy = false;
      if (id) { preOrderId = id; savePreOrderId(); }
      paintOrderIdChip();
      if (preOrderId) {
        var w = preOrderWaiters; preOrderWaiters = [];
        w.forEach(function (fn) { fn(preOrderId); });
      }
      /* Fail ho to peeche dobara koshish jaari rakho taake form khulne
         tak ID tayyar ho jaye — customer ko error na dikhe. */
      if (!preOrderId) setTimeout(startPreReserve, 5000);
    });
  }
  function paintOrderIdChip() {
    var chip = document.getElementById('arCoOrderIdChip');
    var row = document.getElementById('arCoOrderIdRow');
    if (!chip || !row) return;
    if (preOrderId) { chip.textContent = 'Order ID: ' + preOrderId; row.hidden = false; }
    else { chip.textContent = ''; row.hidden = true; }
  }
  /* ChatGPT deep-analysis apply (owner 16 Dec 2026): WhatsApp opening
     aur order saving ALAG kar diye. Click par WhatsApp FORAN khulta hai,
     Sheet save peeche outbox se retry hota hai — SAME Order ID ke saath,
     retry par naya ID kabhi nahi banta. Order ID hamesha server sequential
     (AR1005, AR1006...) hoti hai jo page load par pehle se reserve ho jati
     hai, is liye click par WhatsApp foran khulta hai. Random ID kabhi nahi. */
  var OUTBOX_KEY = 'ar_order_outbox_v1', outboxBusy = false;
  function outboxLoad() {
    try { var a = JSON.parse(localStorage.getItem(OUTBOX_KEY) || '[]'); return Array.isArray(a) ? a : []; }
    catch (e) { return []; }
  }
  function outboxSave(a) { try { localStorage.setItem(OUTBOX_KEY, JSON.stringify(a)); } catch (e) {} }
  function flushOutbox() {
    if (outboxBusy) return;
    var box = outboxLoad(); if (!box.length) return;
    outboxBusy = true;
    var item = box[0];
    function done(ok) {
      outboxBusy = false;
      var cur = outboxLoad();
      if (ok) { cur = cur.filter(function (x) { return x.id !== item.id; }); outboxSave(cur); }
      if (cur.length) setTimeout(flushOutbox, ok ? 300 : 15000);
    }
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(LEAD_URL, new Blob([item.payload], { type: 'text/plain' }))) { done(true); return; }
      throw 0;
    } catch (e) {
      try {
        fetch(LEAD_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: item.payload, keepalive: true })
          .then(function () { done(true); }, function () { done(false); });
      } catch (e2) { done(false); }
    }
  }
  function queueLead(payload, orderId) {
    var box = outboxLoad();
    if (!box.some(function (x) { return x.id === orderId; })) {
      box.push({ id: orderId, payload: payload, ts: Date.now() });
      outboxSave(box);
    }
    flushOutbox();
  }
  window.addEventListener('online', flushOutbox);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) flushOutbox(); });
  setInterval(flushOutbox, 30000);
  function getOrderId(cb) {
    if (preOrderId) { cb(preOrderId); return; }
    startPreReserve();
    var waited = false;
    var giveUp = setTimeout(function () {
      if (waited) return; waited = true;
      cb(preOrderId || '');
    }, 90000);
    preOrderWaiters.push(function (id) {
      if (waited) return;
      if (id) { waited = true; clearTimeout(giveUp); cb(id); }
      /* id na aaye to background retry chalti rahegi, giveUp par jawab */
    });
  }
  function showCheckout() {
    var ctx = checkoutContext();
    if (ctx.list.some(unavailableGemini)) { toast('Gemini is out of stock. Remove it from your cart to continue.'); return; }
    if (!ctx.list.length) { toast('Cart khaali hai — pehle koi plan add karein'); return; }
    closeDrawer();
    var best = renderSummary();
    if (!ctx.code) { els.couponInput.value = ''; setCouponMsg(els.couponMsg, '', ''); }
    syncCouponUI();
    els.error.hidden = true;
    els.modal.classList.add('open'); els.modal.setAttribute('aria-hidden', 'false');
    /* Order ID reserve slow mobile par fail ho raha tha (16 Dec 2026 owner
       mobile test): modal khulte hi Apps Script connection warm kar do
       (plain GET, koi ID consume NAHI hoti) taake submit par reserve
       JSONP jaldi jawab de. */
    startPreReserve(); /* ID peeche tayyar — submit par wait nahi */
    /* Pixel: InitiateCheckout on modal open (spec) */
    fbqTrack('InitiateCheckout', {
      value: sumLines(ctx.list) - best.amount, currency: 'PKR', num_items: ctx.list.reduce(function (sm, x) { return sm + clampQty(x.qty); }, 0),
      content_ids: ctx.list.map(function (x) { return x.id; }), content_type: 'product'
    });
  }
  function closeCheckout() {
    saleCheckout = null;
    if (!els.modal) return;
    els.modal.classList.remove('open'); els.modal.setAttribute('aria-hidden', 'true');
  }
  function onCheckoutSubmit(e) {
    e.preventDefault();
    var name = $('#arCoName').value.trim();
    var phoneRaw = $('#arCoPhone').value.trim();
    var city = ''; /* City field hata diya gaya 2026-10-24 (owner: form sirf Name + Number + Coupon) — lead mein City khaali jayegi. */
    var phone = phoneRaw.replace(/[\s-]/g, '');
    function fail(msg) { els.error.textContent = msg; els.error.hidden = false; }
    if (!name) { fail('Please enter your full name.'); return; }
    if (!/^\+?\d{10,13}$/.test(phone)) { fail('Please enter a valid WhatsApp number (e.g. 03XXXXXXXXX).'); return; }
    var ctx = checkoutContext();
    if (ctx.list.some(unavailableGemini)) { fail('Gemini is out of stock. Remove it from your cart to continue.'); return; }
    if (!ctx.list.length) { fail('Your cart is empty.'); return; }
    els.error.hidden = true;
    var best = bestDiscountFor(ctx.list, ctx.code, ctx.bundle);
    var subtotal = sumLines(ctx.list), orderTotal = subtotal - best.amount;

    /* Order ID (owner 16 Dec 2026, Shopify style sequential AR1000, AR1001...):
       ID Sheet program counter se reserve hoti hai (JSONP) taake har customer
       ko tartib se unique ID mile. ID na mile to order rukta hai. */
    if (onCheckoutSubmit._busy) return;
    onCheckoutSubmit._busy = true;
    setTimeout(function () { onCheckoutSubmit._busy = false; }, 3000);
    /* FORAN: sequential ID pehle se tayyar hoti hai, WhatsApp isi click
       mein khulta hai. Sirf bohat slow network par ID tayyar na ho to usi
       sequential ID ka intezar hota hai — random ID kabhi nahi banta. */
    proceedOrder(''); /* DISCONNECT: Order ID ka intezar khatam, WhatsApp foran */
    function proceedOrder(orderId) {
    function cookieVal(n) {
      var m = document.cookie.match(new RegExp('(?:^|; )' + n + '=([^;]*)'));
      return m ? decodeURIComponent(m[1]) : '';
    }

    /* Phase B: send the lead to the sheet endpoint (fire-and-forget).
       Must NEVER block/delay/break the WhatsApp flow below. */
    try {
      var leadPayload = JSON.stringify({ action: 'websitelead', data: {
        name: name, number: phoneRaw, city: city,
        items: ctx.list.map(function (x) { var q = clampQty(x.qty); return x.name + (q > 1 ? ' x' + q : '') + ' Rs ' + x.price; }).join('; '),
        total: orderTotal,
        coupon: best.type === 'coupon' ? ctx.code : '',
        orderId: orderId,
        fbp: cookieVal('_fbp'), fbc: cookieVal('_fbc'),
        eventSourceUrl: location.href
      } });
      queueLead(leadPayload, 'noid-' + Date.now()); /* peeche save + retry, same ID */
    } catch (leadErr) { /* lead send is best-effort only — ignore */ }

    var payAfterAll = ctx.list.length > 0 && ctx.list.every(function (x) {
      var prod = productBySlug(String(x.id || '').split('-')[0]);
      return !!(prod && prod.payAfterAccess);
    });
    var lines = ctx.list.map(function (x) { var q = clampQty(x.qty); return x.name + (q > 1 ? ' × ' + q : '') + ' — Rs ' + x.price; });
    var totalsText = best.amount > 0 ? '\n\n*Total:* Rs ' + orderTotal + ' (discount −Rs ' + best.amount + ')' : '';
    var payLine = payAfterAll ? '\n\n*Payment:* Pay After Access' : '';
    var msg = '*AR SERVICES*\n\nAssalam-o-Alaikum!\n\nI would like to place an order.' +
      '\n\n*Customer:* ' + name +
      '\n\n*Product:* ' + lines.join(', ') + totalsText + payLine +
      '\n\n*WhatsApp:* ' + phoneRaw +
      '\n\nPlease confirm my order.';
    /* The site-wide wa.me window.open wrapper fires the Lead event once. */
    var waUrl = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
    var waWin = window.open(waUrl, '_blank');
    if (!waWin) window.location.href = waUrl;
    onCheckoutSubmit._busy = false; paintOrderIdChip();
    if (!saleCheckout) { ARCart.clear(); clearCoupon(); }
    closeCheckout();
    toast('Thank you! Your order has been sent to WhatsApp.');
    }
  }

  /* ---------------- public API ---------------- */
  var ARCart = {
    add: function (item) {
      if (!item || !item.id || !item.name) return false;
      if (unavailableGemini(item)) { toast('Gemini is out of stock.'); return false; }
      if (bundleMode) clearBundleMode(); /* bundle ke baad cart badla to bundle discount khatam */
      var qty = clampQty(item.qty);
      var unit = Number(item.unit) > 0 ? Number(item.unit) : (Number(item.price) || 0);
      var entry = { id: String(item.id), name: String(item.name), unit: unit, qty: qty, price: unit * qty };
      for (var i = 0; i < items.length; i++) {
        if (items[i].id === entry.id) {
          items[i] = entry;
          save(); renderCart(); pulseBadge();
          toast('Cart updated — ' + qty + ' account' + (qty > 1 ? 's' : '') + ' selected.');
          fbqTrack('AddToCart', {
            content_name: entry.name, content_ids: [entry.id], content_type: 'product',
            value: entry.price, currency: 'PKR'
          });
          return true;
        }
      }
      items.push(entry);
      save(); renderCart(); pulseBadge();
      fbqTrack('AddToCart', {
        content_name: entry.name, content_ids: [entry.id], content_type: 'product',
        value: entry.price, currency: 'PKR'
      });
      return true;
    },
    changeQty: function (id, delta) {
      if (bundleMode) clearBundleMode();
      for (var i = 0; i < items.length; i++) {
        if (items[i].id === id) {
          items[i].qty = clampQty(items[i].qty + (parseInt(delta, 10) || 0));
          items[i].price = items[i].unit * items[i].qty;
          break;
        }
      }
      save(); renderCart();
    },

    remove: function (id) {
      if (bundleMode) clearBundleMode();
      items = items.filter(function (x) { return x.id !== id; });
      save(); renderCart();
    },
    items: function () { return items.slice(); },
    total: cartTotal,
    clear: function () { if (bundleMode) clearBundleMode(); items = []; save(); renderCart(); },
    openDrawer: openDrawer,
    setBundleDiscount: function (v) { bundleMode = !!v; saveBundleMode(); },
    openCheckout: openCheckout,
    openSaleCheckout: openSaleCheckout,
    currentProductSelection: currentProductSelection
  };
  window.ARCart = ARCart;

  /* ---------------- product page: quantity selector + live total ----------------
     The purchase card is rendered by app.js; its #productTotalPrice always
     shows the UNIT price after a plan/device change. A MutationObserver
     treats any foreign write to that element as a new unit price, then
     re-applies quantity x tier discount to the displayed total (and to the
     sticky bar price). Add to Cart reads pageUnit/pageQty via
     currentProductSelection below. */
  var pageQty = 1, pageUnit = 0, pageLastDisplay = '';
  /* The product page's current selection as a one-line discount context:
     coupon (with its CapCut 1-Device exclusion) and the quantity tiers are
     both computed on this line, larger discount wins — same as checkout. */
  function pageContextList(root) {
    var sel = currentProductSelection(root);
    if (!sel || sel.outOfStock || !(pageUnit > 0)) return [];
    return [{ id: sel.id, price: pageUnit * pageQty, qty: pageQty }];
  }
  function refreshProductTotal(root) {
    var totalEl = $('#productTotalPrice', root);
    if (!totalEl || !(pageUnit > 0)) return;
    var gross = pageUnit * pageQty;
    var best = bestDiscountFor(pageContextList(root), couponCode);
    var disc = best.amount;
    var display = 'Rs. ' + (gross - disc).toLocaleString('en-US');
    pageLastDisplay = display;
    if (totalEl.textContent !== display) totalEl.textContent = display;
    var sticky = document.querySelector('.product-sticky-price');
    if (sticky && sticky.textContent !== display) sticky.textContent = display;
    var saveEl = $('#arQtySave', root);
    if (saveEl) {
      saveEl.hidden = disc <= 0;
      if (disc > 0) {
        saveEl.textContent = best.type === 'coupon'
          ? 'You save ' + fmt(disc) + ' (Coupon ' + couponCode + ' — ' + best.percent + '% off)'
          : 'You save ' + fmt(disc) + ' (' + best.percent + '% quantity discount)';
      }
    }
    var val = $('.ar-qty-val', root);
    if (val) val.textContent = pageQty;
    var dec = $('[data-ar-pq="-1"]', root), inc = $('[data-ar-pq="1"]', root);
    if (dec) dec.disabled = pageQty <= 1;
    if (inc) inc.disabled = pageQty >= QTY_MAX;
    updatePageCouponUI(root);
    updateSaleProductNote(root);
  }
  /* ---------------- product page coupon box (SR2 template renders it) ---- */
  function updatePageCouponUI(root) {
    var box = $('#arCouponBox', root || document);
    if (!box) return;
    var input = $('#arCouponInput', box), msg = $('#arCouponMsg', box), rem = $('#arCouponRemove', box);
    if (couponCode) {
      if (input && input.value !== couponCode) input.value = couponCode;
      if (rem) rem.hidden = false;
      if (couponBaseFor(pageContextList(root), couponCode) <= 0) {
        setCouponMsg(msg, 'Coupon ' + couponCode + ' is applied, but it does not apply to this plan.', 'warn');
      } else {
        setCouponMsg(msg, 'Coupon ' + couponCode + ' applied — ' + couponPercent(couponCode) + '% off.', 'ok');
      }
    } else if (rem) {
      rem.hidden = true;
    }
  }
  function bindCouponBox(root) {
    var box = $('#arCouponBox', root);
    if (!box || box.__arBound) return false;
    box.__arBound = true;
    var input = $('#arCouponInput', box), apply = $('#arCouponApply', box), msg = $('#arCouponMsg', box), rem = $('#arCouponRemove', box);
    if (apply) apply.addEventListener('click', function () {
      if (tryApplyCoupon(input ? input.value : '', function () { return pageContextList(root); }, msg)) {
        refreshProductTotal(root); /* also refreshes the coupon status line */
      }
      /* On failure the error message set by tryApplyCoupon stays as-is. */
    });
    if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); if (apply) apply.click(); } });
    if (rem) rem.addEventListener('click', function () {
      clearCoupon();
      refreshProductTotal(root);
      renderCart();
    });
    updatePageCouponUI(root);
    return true;
  }
  function injectQtyControl(root) {
    if ($('#arQtyRow', root)) return true;
    var totalBox = $('.product-total-box', root);
    if (!totalBox || !totalBox.parentNode) return false;
    var row = document.createElement('div');
    row.className = 'ar-qty-row';
    row.id = 'arQtyRow';
    row.innerHTML = '<span class="ar-qty-label">Quantity</span>' +
      '<div class="ar-qty-ctrl">' +
      '<button type="button" class="ar-qty-btn" data-ar-pq="-1" aria-label="Decrease quantity">\u2212</button>' +
      '<span class="ar-qty-val">1</span>' +
      '<button type="button" class="ar-qty-btn" data-ar-pq="1" aria-label="Increase quantity">+</button></div>';
    totalBox.parentNode.insertBefore(row, totalBox.nextSibling);
    var save = document.createElement('p');
    save.className = 'ar-qty-save';
    save.id = 'arQtySave';
    save.hidden = true;
    totalBox.parentNode.insertBefore(save, row.nextSibling);
    row.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-ar-pq]') : null;
      if (!b) return;
      pageQty = clampQty(pageQty + (parseInt(b.getAttribute('data-ar-pq'), 10) || 0));
      refreshProductTotal(root);
    });
    return true;
  }
  function watchProductTotal(root) {
    var totalEl = $('#productTotalPrice', root);
    if (!totalEl) return false;
    if (!(pageUnit > 0)) {
      pageUnit = parsePrice(totalEl.textContent);
      pageLastDisplay = totalEl.textContent;
    }
    if (window.MutationObserver && !totalEl.__arWatched) {
      totalEl.__arWatched = true;
      new MutationObserver(function () {
        var t = totalEl.textContent;
        if (t === pageLastDisplay) return;
        var v = parsePrice(t);
        if (v > 0) {
          pageUnit = v;
          /* Plan/device changed: drop any stale coupon message (e.g. an old
             error) instead of leaving the customer reading a past result. */
          if (!couponCode) { var pMsg = $('#arCouponMsg', root); if (pMsg) { pMsg.hidden = true; pMsg.textContent = ''; } }
          refreshProductTotal(root);
        }
      }).observe(totalEl, { childList: true, characterData: true, subtree: true });
    }
    injectQtyControl(root);
    refreshProductTotal(root);
    return true;
  }

  /* ---------------- product page: selection + button + ViewContent ---------------- */
  function updateSaleProductNote(root) {
    var slug = root.getAttribute('data-slug');
    if (!SALE1212_PLANS.some(function (id) { return id.indexOf(slug + '-') === 0; })) return;
    var note = $('#arSalePlanNote', root);
    if (!couponPercent('SALE1212')) { if (note) note.hidden = true; return; }
    var wrap = $('.product-total-box', root);
    if (!wrap || !wrap.parentNode) return;
    if (!note) {
      note = document.createElement('p');
      note.id = 'arSalePlanNote';
      note.className = 'ar-qty-save';
      note.setAttribute('role', 'status');
      wrap.parentNode.insertBefore(note, wrap.nextSibling);
    }
    var sel = currentProductSelection(root);
    var eligible = sel && SALE1212_PLANS.indexOf(sel.id) !== -1;
    note.hidden = !eligible && slug !== 'capcut';
    var msg = eligible
      ? '12.12 offer: enter SALE1212 at checkout and press Apply.'
      : '12.12 offer: select 2 Devices for 12% off. The 1-device plan is not included.';
    if (note.textContent !== msg) note.textContent = msg;
  }
  function unavailableGemini(item) {
    if (!item || !/^gemini-/.test(String(item.id))) return false;
    var p = productBySlug('gemini');
    return !!(p && p.plans && p.plans.length && p.plans.every(function (plan) { return plan.outOfStock; }));
  }
  function currentProductSelection(root) {
    var slug = root.getAttribute('data-slug') || '';
    var p = productBySlug(slug);
    if (slug === 'gemini' && unavailableGemini({ id: 'gemini-selection' })) return { outOfStock: true };
    var h1 = $('h1', root);
    var prodName = p ? p.name : (h1 ? h1.textContent.trim() : slug);
    var activeBtn = $('.product-plan-option.active', root);
    if (activeBtn && activeBtn.disabled) return { outOfStock: true };
    var planName = '';
    if (activeBtn) {
      var strong = activeBtn.querySelector('strong');
      planName = strong ? strong.textContent.trim() : '';
    }
    var totalEl = $('#productTotalPrice', root);
    var price = totalEl ? parsePrice(totalEl.textContent) : 0;
    var devices = null;
    var devWrap = $('#capcutDeviceOptions', root);
    if (devWrap && devWrap.style.display !== 'none') {
      var devBtn = $('.device-option.active', devWrap);
      if (devBtn) devices = parseInt(devBtn.getAttribute('data-devices'), 10) || null;
    }
    if (!planName && p) {
      var dp = defaultPlan(p);
      if (dp) { planName = dp.name; if (!price) price = parsePrice(dp.price); }
    }
    var name = prodName + (planName ? ' — ' + planName : '') +
      (devices ? ' (' + devices + ' Device' + (devices > 1 ? 's' : '') + ')' : '');
    var id = slug + '-' + slugify(planName) + (devices ? '-' + devices + 'device' : '');
    // CapCut's active device is authoritative even before the price observer runs.
    var deviceUnit = slug === 'capcut' && devBtn ? parsePrice(devBtn.dataset.price) : 0;
    var unitPrice = deviceUnit || (pageUnit > 0 ? pageUnit : price);
    return { id: id, name: name, price: unitPrice, unit: unitPrice, qty: pageQty };
  }

  function injectProductButton(root) {
    if ($('#arAddCartProduct', root)) return true;
    var orderBtn = $('#productOrderBtn', root);
    if (!orderBtn) return false;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'arAddCartProduct';
    btn.className = 'ar-add-cart-btn ar-add-cart-product';
    btn.innerHTML = cartIcon(18) + ' Add to Cart';
    btn.addEventListener('click', function () {
      var sel = currentProductSelection(root);
      if (!sel) return;
      if (sel.outOfStock) { toast('This plan is currently out of stock.'); return; }
      ARCart.add(sel);
    });
    orderBtn.parentNode.insertBefore(btn, orderBtn); /* DG order: Add to Cart pehle, Buy Now baad mein */
    return true;
  }

  function fireViewContent(root) {
    var slug = root.getAttribute('data-slug') || '';
    var p = productBySlug(slug);
    if (!p) return;
    var dp = defaultPlan(p);
    fbqTrack('ViewContent', {
      content_name: p.name, content_ids: [p.slug], content_type: 'product',
      value: dp ? parsePrice(dp.price) : parsePrice(p.price), currency: 'PKR'
    });
  }

  /* ---------------- index / tools cards ---------------- */
  function cardItem(p) {
    var dp = defaultPlan(p);
    if (!dp) return null;
    var devices = (p.slug === 'capcut' && /month/i.test(dp.name)) ? 1 : null;
    return {
      id: p.slug + '-' + slugify(dp.name) + (devices ? '-1device' : ''),
      name: p.name + ' — ' + dp.name + (devices ? ' (1 Device)' : ''),
      price: parsePrice(dp.price)
    };
  }
  function srCardItem(card, p) {
    var active = card.querySelector('.sr-plan.is-active') || card.querySelector('.sr-plan');
    if (!active) return null;
    var planName = active.getAttribute('data-name') || '';
    var price = parsePrice(active.getAttribute('data-price') || '');
    var devices = (p.slug === 'capcut' && /month/i.test(planName)) ? 1 : null;
    return {
      id: p.slug + '-' + slugify(planName) + (devices ? '-1device' : ''),
      name: p.name + ' — ' + planName + (devices ? ' (1 Device)' : ''),
      price: price
    };
  }
  function wireSrCard(card, p) {
    var cartBtn = card.querySelector('.sr-cart');
    var buyBtn = card.querySelector('.sr-buy');
    if (cartBtn && !cartBtn.getAttribute('data-ar-wired')) {
      cartBtn.setAttribute('data-ar-wired', '1');
      cartBtn.addEventListener('click', function () {
        var item = srCardItem(card, p);
        if (item) ARCart.add(item);
      });
    }
    if (buyBtn && !buyBtn.getAttribute('data-ar-wired')) {
      buyBtn.setAttribute('data-ar-wired', '1');
      buyBtn.addEventListener('click', function () {
        var item = srCardItem(card, p);
        if (!item) return;
        if (openSaleCheckout(item)) return;
        ARCart.add(item);
        ARCart.openCheckout();
      });
    }
  }
  function injectCardButtons() {
    var found = false;
    $all('#homeProducts .product-item, #storeGrid .product-item').forEach(function (card) {
      found = true;
      var sr = card.querySelector('.sr-card');
      if (sr) {
        var p = productBySlug(sr.getAttribute('data-slug') || '');
        if (p) wireSrCard(card, p);
        return;
      }
      if (card.querySelector('.ar-add-cart-btn')) return;
      var link = card.querySelector('a[href^="product-"]');
      if (!link) return;
      var m = /product-([a-z0-9-]+)\.html/.exec(link.getAttribute('href') || '');
      if (!m) return;
      var p = productBySlug(m[1]);
      if (!p) return;
      var item = cardItem(p);
      if (!item) return;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ar-add-cart-btn ar-add-cart-card';
      btn.innerHTML = cartIcon(18) + ' Add to Cart';
      btn.addEventListener('click', function () { ARCart.add(item); });
      link.parentNode.insertBefore(btn, link.nextSibling);
    });
    return found;
  }

  /* ---------------- init ---------------- */
  function init() {
    buildUI();
    renderCart();
    /* Order ID page load par peeche tayyar (owner 16 Dec 2026): product
       page ya cart mein item ho to form khulne se pehle ID reserve,
       session mein reuse — har page par naya number zaya nahi hota. */
    ['https://script.google.com', 'https://script.googleusercontent.com'].forEach(function (h) {
      var l = document.createElement('link'); l.rel = 'preconnect'; l.href = h;
      document.head.appendChild(l);
    });
    flushOutbox(); /* pichla adhoora order peeche save ho jaye */
    startPreReserve(); /* har page par pehle se tayyar */
    document.addEventListener('pointerdown', startPreReserve, { once: true });
    var root = $('#productPage');
    var saleLink = root && root.getAttribute('data-slug') === 'capcut' &&
      couponPercent('SALE1212') && new URLSearchParams(window.location.search).get('offer') === 'SALE1212';
    if (root) fireViewContent(root);
    function expireSeasonalCoupon() {
      if (couponPercent('SALE1212')) return;
      var cartExpired = couponCode === 'SALE1212';
      var checkoutExpired = saleCheckout && saleCheckout.code === 'SALE1212';
      if (cartExpired) clearCoupon();
      if (checkoutExpired) { saleCheckout.code = ''; els.couponInput.value = ''; setCouponMsg(els.couponMsg, 'The 12.12 offer has ended.', 'warn'); }
      if (cartExpired || checkoutExpired) { renderCart(); renderSummary(); syncCouponUI(); }
      if (root) refreshProductTotal(root);
    }
    var untilSaleEnd = SALE1212_END - Date.now();
    if (untilSaleEnd > 0 && untilSaleEnd <= 2147483647) setTimeout(expireSeasonalCoupon, untilSaleEnd);
    document.addEventListener('visibilitychange', expireSeasonalCoupon);
    window.addEventListener('pageshow', expireSeasonalCoupon);
    /* app.js renders product page + grids in its own DOMContentLoaded handler
       (registered before ours). Poll briefly as a safety net. */
    var tries = 0;
    (function inject() {
      if (saleLink) {
        var device = $('.device-option[data-devices="2"]', root);
        if (device) {
          saleLink = false;
          if (!device.disabled) device.click();
        }
      }
      var doneProduct = root ? (injectProductButton(root) && watchProductTotal(root)) : true;
      var doneCards = injectCardButtons();
      if (root) bindCouponBox(root);
      tries++;
      if ((!doneProduct || !doneCards) && tries < 20) setTimeout(inject, 150);
    })();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* Pages redeploy 16 Dec 2026 */
