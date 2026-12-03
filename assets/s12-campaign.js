(() => {
  const offer=document.querySelector('#s12-offer');
  const opener=document.querySelector('[data-s12-open]');
  const close=offer.querySelector('.s12-close');
  const copy=offer.querySelector('.s12-copy');
  const status=offer.querySelector('.s12-status');
  const key='ar-1212-2026-offer-seen';
  const starts=Date.parse('2026-12-11T19:00:00Z');
  const ends=Date.parse('2026-12-12T19:00:00Z');
  const active=()=>Date.now()>=starts && Date.now()<ends;
  const bar=opener.closest('.s12-bar');
  let opened=false;
  const hasSeen=()=>{try{return sessionStorage.getItem(key)==='1'}catch{return opened}};
  const show=()=>{
    if(offer.open || !active())return;
    offer.showModal();
    document.body.classList.add('s12-modal-open');
    opened=true;
    try{sessionStorage.setItem(key,'1')}catch{}
  };
  opener.addEventListener('click',show);
  close.addEventListener('click',()=>offer.close());
  offer.addEventListener('close',()=>{
    document.body.classList.remove('s12-modal-open');
    status.textContent='';
    copy.textContent='Copy code';
    if(!bar.hidden)opener.focus({preventScroll:true});
  });
  offer.addEventListener('click',e=>{if(e.target===offer)offer.close()});
  copy.addEventListener('click',async()=>{
    if(!active())return;
    try{
      await navigator.clipboard.writeText('SALE1212');
      copy.textContent='Copied!';
      status.textContent='Code copied. Enter it at checkout.';
    }catch{
      const range=document.createRange();
      range.selectNodeContents(offer.querySelector('code'));
      const selection=window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
      status.textContent='Code selected. Copy it manually if needed.';
    }
  });
  let timer;
  function sync(){
    clearTimeout(timer);
    const now=Date.now(), isActive=now>=starts && now<ends;
    bar.hidden=!isActive;
    if(!isActive && offer.open)offer.close();
    if(now<ends)timer=setTimeout(sync,Math.min((isActive?ends:starts)-now, 2147483647));
  }
  sync();
  window.addEventListener('pageshow',sync);
  document.addEventListener('visibilitychange',sync);
  if(active()&&!hasSeen())setTimeout(()=>{if(!opened)show()},450);
})();
