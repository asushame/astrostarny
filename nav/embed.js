const host=document.querySelector('astro-tabs');
const shadow=host.attachShadow({mode:'open'});
shadow.innerHTML=`<style>.astro-nav{--base:#090214;--line:#221b2c;--r:16px;margin-inline:16px;color:white;container-type:inline-size}
.astro-nav *{box-sizing:border-box}
.astro-nav button{color:inherit;cursor:pointer;border:none;background:none;padding:0}
.astro-nav button:focus-visible{outline:2px solid #c9abff;outline-offset:-4px}
.astro-nav .dates{display:flex;gap:4px;width:min(318px,100%);height:38px;position:relative;z-index:1}
.astro-nav .dates button{position:relative;flex:0 1 100px;color:#ffffffb3;font:20px/1 NavO,serif;letter-spacing:-.03em;white-space:nowrap}
.astro-nav .dates button:first-child{flex-basis:113px}
.astro-nav .dates button:nth-child(2){flex-basis:97px}
.astro-nav .dates [aria-pressed=true]{color:white;background:var(--base);border:1px solid var(--line);border-bottom:0;border-radius:var(--r) var(--r) 0 0}
.astro-nav .dates [aria-pressed=true]:not(:first-child)::before,
.astro-nav .dates [aria-pressed=true]::after{
 content:"";position:absolute;pointer-events:none;bottom:0;width:17px;height:17px;
 background:radial-gradient(circle at var(--origin) top,transparent 15.5px,var(--line) 16px 16.5px,var(--base) 17px)}
.astro-nav .dates button::before{right:100%;--origin:left}
.astro-nav .dates button::after{left:100%;--origin:right}
.astro-nav .areas{display:flex;flex-wrap:wrap;gap:8px;margin-top:-1px;padding:12px 16px;border:1px solid var(--line);border-radius:16px;background:var(--base)}
.astro-nav:has(.dates :first-child[aria-pressed=true]) .areas{border-top-left-radius:0}
.astro-nav .areas button{font:14px/32px NavG,sans-serif;letter-spacing:-.02em;background:#241e2e;border-radius:24px;padding:0 12px}
.astro-nav .areas [aria-pressed=true]{background:white;color:var(--base)}
.astro-nav [aria-haspopup]{color:#ffffff80}
@container(max-width:351px){
 .astro-nav .dates{width:100%}
 .astro-nav .dates button{flex-grow:1}
 .astro-nav .dates button:last-child::after{display:none}
 .astro-nav:has(.dates :last-child[aria-pressed=true]) .areas{border-top-right-radius:0}
 .astro-nav .areas{padding-inline:10px}
 .astro-nav .areas button{padding-inline:9px}
}
@container(max-width:310px){.astro-nav .dates button{font-size:18px}.astro-nav .areas button{font-size:13px;padding-inline:6px}}
 :host{display:block;background:#090214;width:390px;height:135px;position:absolute;left:0;transform-origin:top left}button{margin:0;pointer-events:auto}</style><nav class="astro-nav" aria-label="Прогноз">
<div class="dates" role="group" aria-label="Дата"><button aria-pressed="true">31 декабря</button><button aria-pressed="false">1 января</button><button aria-pressed="false">2 января</button></div>
<div class="areas" role="group" aria-label="Сфера"><button aria-pressed="true">Отношения</button><button aria-pressed="false">Карьера</button><button aria-haspopup="dialog">Энергия</button><button aria-haspopup="dialog">Мышление</button><button aria-haspopup="dialog">Удача</button><button aria-haspopup="dialog">Действие</button></div>
</nav>`;
const scaleTabs=()=>host.style.transform='scale('+host.parentElement.clientWidth/390+')';
new ResizeObserver(scaleTabs).observe(host.parentElement);
scaleTabs();
const popup=document.createElement('dialog');
popup.style.cssText='max-width:min(76vw,290px);border:1px solid #ffffff30;border-radius:20px;padding:24px;color:white;background:#211631;font:24px NavO';
popup.innerHTML='<div>Открывайте все 6 сфер ежедневно в приложении Astrostar</div><form method="dialog"><button style="margin:18px 0 0;padding:10px 20px;border-radius:22px;border:0">Закрыть</button></form>';
document.body.append(popup);
shadow.querySelector('nav').onclick=e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.hasAttribute('aria-haspopup'))return popup.showModal();
 b.parentElement.querySelector('[aria-pressed=true]').setAttribute('aria-pressed','false');
 b.setAttribute('aria-pressed','true');
 const [date,area]=Array.from(shadow.querySelectorAll('[aria-pressed=true]'),el=>el.textContent);
 const title=document.querySelector('.az h2');
 if(title){title.lastChild.textContent='на '+date;document.querySelector('.toolbar').textContent=area;document.querySelector('.panel').ariaLabel='Прогноз на '+date}
};
