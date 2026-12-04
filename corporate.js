/* Restore original interactions; extend the new corporate entry points. */
(() => {
  const slides=[...document.querySelectorAll('.team-quote-slide')];
  const dots=[...document.querySelectorAll('.quote-dot')];
  let active=0,timer;
  const show=(n)=>{slides.forEach((s,i)=>s.classList.toggle('is-active',i===n));dots.forEach((d,i)=>{d.classList.toggle('is-active',i===n);d.setAttribute('aria-pressed',String(i===n));});active=n;};
  const start=()=>{clearInterval(timer);if(slides.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>show((active+1)%slides.length),5500);};
  dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);start();}));
  if(slides.length){show(0);start();}
  document.querySelector('.quote-carousel')?.addEventListener('mouseenter',()=>clearInterval(timer));
  document.querySelector('.quote-carousel')?.addEventListener('mouseleave',start);
  let lastTrigger=null;
  document.querySelectorAll('.modal').forEach(modal=>{
    modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');
    const heading=modal.querySelector('h2,h3');
    if(heading){if(!heading.id)heading.id=modal.id+'-title';modal.setAttribute('aria-labelledby',heading.id);}
    modal.querySelector('.modal-x')?.setAttribute('aria-label','Close dialog');
  });
  document.addEventListener('click',e=>{
    const trigger=e.target.closest('.modal-trigger');
    if(trigger){lastTrigger=trigger;const modal=document.getElementById(trigger.dataset.modal);if(modal){document.querySelectorAll('.modal.is-open').forEach(m=>{if(m!==modal)m.classList.remove('is-open');});setTimeout(()=>modal.querySelector('.modal-x,button,input,a')?.focus(),0);}}
    if(e.target.closest('.modal-close'))lastTrigger?.focus();
  });
  document.addEventListener('keydown',e=>{
    const modal=document.querySelector('.modal.is-open');
    if(e.key==='Escape'){lastTrigger?.focus();return;}
    if(!modal||e.key!=='Tab')return;
    const controls=[...modal.querySelectorAll('a[href],button,input,textarea,select,[tabindex="0"]')].filter(x=>!x.disabled&&x.getClientRects().length);
    if(!controls.length)return;const first=controls[0],last=controls[controls.length-1];
    if(e.shiftKey&&document.activeElement===first){last.focus();e.preventDefault();}
    else if(!e.shiftKey&&document.activeElement===last){first.focus();e.preventDefault();}
  });
})();
