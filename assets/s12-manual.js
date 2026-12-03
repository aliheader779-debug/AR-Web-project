(() => {
  'use strict';
  const shop = window.ARCart;
  if (!shop || typeof shop.openSaleCheckout !== 'function') return;
  function clearPrefilledSale() {
    const dialog = document.querySelector('#arCheckoutModal.open');
    const input = dialog?.querySelector('#arCoCouponInput');
    const remove = dialog?.querySelector('#arCoCouponRemove');
    // Clear the new Buy Now checkout using checkout's native removal path.
    // An explicit Apply in an already open checkout is not affected.
    if (input?.value.trim().toUpperCase() === 'SALE1212' && remove && !remove.hidden) remove.click();
  }
  const openSale = shop.openSaleCheckout;
  shop.openSaleCheckout = function (selection) {
    const opened = openSale.call(this, selection);
    if (opened === true) clearPrefilledSale();
    return opened;
  };
  // The catalogue buttons call the internal checkout function directly, so
  // clear their prefill on the same click, after their own handler runs.
  // Plan names must match the catalogue cards' data-name values; comparison
  // ignores case, punctuation and dash style so dash variants still match.
  const cataloguePlans = {
    'adobe-express':['12 Months'], 'ilovepdf':['12 Months'], 'office365':['12 Months'],
    'nordvpn':['3 Months'], 'lovable':['Pro Lite — 12 Months'],
    'framer':['Basic — 12 Months'], 'quillbot':['1 Month'],
    'canva':['1 Month','3 Months'], 'surfshark':['1 Month','2 Months'],
    'netflix':['1 Month'], 'youtube-premium':['3 Months'],
    'linkedin':['Career — 3 Months'], 'duolingo':['12 Months'],
    'apple-music':['5 Months'], 'figma':['Pro Education — 2 Years'],
    'notion':['Edu Plus — 12 Months'], 'coursera':['Org+ — 12 Months'],
    'udemy':['Personal — 1 Month']
  };
  const normPlan = value => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  document.addEventListener('click', event => {
    const buy = event.target.closest?.('.sr-buy');
    const card = buy?.closest('.sr-card');
    if (!card) return;
    const actual = (card.querySelector('.sr-plan.is-active') || card.querySelector('.sr-plan'))?.getAttribute('data-name');
    const plans = cataloguePlans[card.getAttribute('data-slug')] || [];
    if (plans.some(plan => normPlan(plan) === normPlan(actual))) clearPrefilledSale();
  });
  const product = document.getElementById('productPage');
  if (product) {
    const old = '12.12 offer: SALE1212 applies with Buy Now. Only the best discount is used.';
    const note = () => {
      const el = product.querySelector('#arSalePlanNote');
      if (el?.textContent === old) el.textContent = '12.12 offer: enter SALE1212 at checkout and press Apply.';
    };
    note();
    new MutationObserver(note).observe(product,{childList:true,subtree:true,characterData:true});
  }
})();
