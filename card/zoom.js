function AstroCard(root) {
  const panel=root.querySelector('.panel'), toggle=root.querySelector('.toggle');
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const events=new AbortController(), options={signal:events.signal};
  let pos=0,velocity=0,target=0,frame,last,scrollStart=0,progressStart=1;
  function smooth(x) {
    x=Math.min(1,Math.max(0,x));
    return x*x*(3-2*x);
  }
  function paint() {
    const s=root.style;
    if(root.classList.contains("forecast"))root.parentElement.style.setProperty("--card-fade",smooth((pos-.08)/.65));
    s.setProperty('--p',pos);
    s.setProperty('--fade',smooth((pos-.08)/.65));
    s.setProperty('--late',smooth((pos-.52)/.48));
    s.setProperty('--side',1-(1-pos)**3);
    if(scrollStart)panel.scrollTop=scrollStart*smooth(pos/progressStart);
  }
  function step(now) {
    const dt=Math.max(0,Math.min(.064,(now-last)/1000));
    last=now;
    // Exact solution of a critically damped spring, preserving velocity on reversal.
    const omega=15.4, delta=pos-target, c=velocity+omega*delta, decay=Math.exp(-omega*dt);
    pos=target+(delta+c*dt)*decay;
    velocity=(velocity-omega*c*dt)*decay;
    if(media.matches || (Math.abs(pos-target)<.0006 && Math.abs(velocity)<.02)){
      pos=target; velocity=0; paint();
      root.classList.toggle('open',!!target);
      panel.tabIndex=target?0:-1;
      scrollStart=0;
      return;
    }
    paint();frame=requestAnimationFrame(step);
  }
  function set(open) {
    if(target===Number(open))return;
    if(!open){scrollStart=panel.scrollTop;progressStart=pos||1}
    target=Number(open);
    root.classList.remove('open');
    root.querySelector('.home').inert=open;
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Свернуть карточку':'Раскрыть карточку');
    cancelAnimationFrame(frame);last=performance.now();step(last);
  }
  toggle.addEventListener('click',()=>set(!target),options);
  panel.addEventListener('click',e=>{if(!target&&!e.target.closest('button,a,input'))set(true)},options);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&target){set(false);toggle.focus({preventScroll:true})}},options);
  const day=root.querySelector('h2 span em');
  const fit=()=>root.style.setProperty('--day',day.getBoundingClientRect().width*root.clientWidth/root.getBoundingClientRect().width+'px');
  const resize=new ResizeObserver(fit);
  resize.observe(root);
  document.fonts.ready.then(fit);
  fit();
  paint();
  return {open:()=>set(true),close:()=>set(false),destroy(){resize.disconnect();events.abort();cancelAnimationFrame(frame)}};
}
