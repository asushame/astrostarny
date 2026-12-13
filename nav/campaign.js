// Day 0 represents the fixed December campaign. Days 1–11 represent January 2027.
(()=>{
const pairs=[['Отношения','Энергия'],['Мышление','Удача'],['Карьера','Действие']];
const form=document.querySelector('.astro form');
const nav=document.querySelector('astro-tabs')?.shadowRoot?.querySelector('nav')||document.querySelector('.astro-nav');
const slot=document.querySelector('.picker')||document.querySelector('main>output');
const mode=document.createElement('label');
mode.className='campaign';
mode.innerHTML='Дата визита <select aria-label="Дата визита">'+['20–31 декабря',...Array.from({length:11},(_,i)=>(i+1)+' января')].map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select>';
if(form)slot.prepend(mode);else if(slot)slot.after(mode);
const select=mode.querySelector('select');
select.selectedIndex=Math.min(11,Math.max(0,Number(new URLSearchParams(location.search).get('day'))||0));
let days,idx=0,area,visit;
function label(d){return d?d+' января':'31 декабря'}
function renderNav(){
 const row=nav.querySelector('.areas');
 nav.querySelectorAll('.dates button').forEach((el,i)=>{
  el.textContent=label(days[i]);el.setAttribute('aria-pressed',i===idx);
 });
 const title=document.querySelector('.az h2'),date=label(days[idx]);
 if(title){title.lastChild.textContent='на '+date;document.querySelector('.toolbar').textContent=area;document.querySelector('.panel').ariaLabel='Прогноз на '+date}
 if(!form&&slot)slot.value=date+' · '+area;
 const first=pairs[idx];
 const ordered=[...first,...pairs.flat().filter(x=>!first.includes(x))];
 Array.from(row.children).forEach((el,i)=>{
  el.textContent=ordered[i];
  if(i<2){el.removeAttribute('aria-haspopup');el.setAttribute('aria-pressed',ordered[i]===area)}
  else{el.removeAttribute('aria-pressed');el.setAttribute('aria-haspopup','dialog')}
 });
}
nav.onclick=e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.hasAttribute('aria-haspopup'))return document.querySelector('dialog').showModal();
 if(b.closest('.dates')){
  const next=Array.from(b.parentElement.children).indexOf(b);
  if(next!==idx){idx=next;area=pairs[idx][0]}
 }else area=b.textContent;
 renderNav()
};
let panel,trigger,grid;
function expand(open){
 panel.hidden=!open;trigger.setAttribute('aria-expanded',open);
 form.classList.toggle('expanded',open)
}
function update(){
 trigger.querySelector('span').textContent=days.length?days.join(', ')+' января':'Выберите три даты';
 form.querySelector('[name=forecastDays]').value=days.map(x=>x?'2027-01-'+String(x).padStart(2,'0'):'2026-12-31').join(',');
 grid.querySelectorAll('button').forEach((b,i)=>{
  b.disabled=i+1<visit;b.setAttribute('aria-pressed',days.includes(i+1));
 });
 form.querySelector('.error').textContent=days.length===3?'':'Выберите ровно три даты';
 if(days.length===3)renderNav()
}
if(form){
 form.insertAdjacentHTML('beforeend',`<input type="hidden" name="forecastDays"><div class="choose"><label>Выберите 3 даты для прогноза</label><button class="dates-trigger" type="button" aria-expanded="false"><span></span><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16 1.25C16.4142 1.25 16.75 1.58579 16.75 2V3.25H19C20.5188 3.25 21.75 4.48122 21.75 6V20C21.75 21.5188 20.5188 22.75 19 22.75H5C3.48122 22.75 2.25 21.5188 2.25 20V6C2.25 4.48122 3.48122 3.25 5 3.25H7.25V2C7.25 1.58579 7.58579 1.25 8 1.25C8.41421 1.25 8.75 1.58579 8.75 2V3.25H15.25V2C15.25 1.58579 15.5858 1.25 16 1.25ZM3.75 20C3.75 20.6904 4.30964 21.25 5 21.25H19C19.6904 21.25 20.25 20.6904 20.25 20V10.75H3.75V20ZM8.01172 17.25C8.42593 17.25 8.76172 17.5858 8.76172 18C8.76172 18.4142 8.42593 18.75 8.01172 18.75H8C7.58579 18.75 7.25 18.4142 7.25 18C7.25 17.5858 7.58579 17.25 8 17.25H8.01172ZM12.0117 17.25C12.4259 17.25 12.7617 17.5858 12.7617 18C12.7617 18.4142 12.4259 18.75 12.0117 18.75H12C11.5858 18.75 11.25 18.4142 11.25 18C11.25 17.5858 11.5858 17.25 12 17.25H12.0117ZM16.0117 17.25C16.4259 17.25 16.7617 17.5858 16.7617 18C16.7617 18.4142 16.4259 18.75 16.0117 18.75H16C15.5858 18.75 15.25 18.4142 15.25 18C15.25 17.5858 15.5858 17.25 16 17.25H16.0117ZM8.01172 13.25C8.42593 13.25 8.76172 13.5858 8.76172 14C8.76172 14.4142 8.42593 14.75 8.01172 14.75H8C7.58579 14.75 7.25 14.4142 7.25 14C7.25 13.5858 7.58579 13.25 8 13.25H8.01172ZM12.0117 13.25C12.4259 13.25 12.7617 13.5858 12.7617 14C12.7617 14.4142 12.4259 14.75 12.0117 14.75H12C11.5858 14.75 11.25 14.4142 11.25 14C11.25 13.5858 11.5858 13.25 12 13.25H12.0117ZM16.0117 13.25C16.4259 13.25 16.7617 13.5858 16.7617 14C16.7617 14.4142 16.4259 14.75 16.0117 14.75H16C15.5858 14.75 15.25 14.4142 15.25 14C15.25 13.5858 15.5858 13.25 16 13.25H16.0117ZM5 4.75C4.30964 4.75 3.75 5.30964 3.75 6V9.25H20.25V6C20.25 5.30964 19.6904 4.75 19 4.75H16.75V6C16.75 6.41421 16.4142 6.75 16 6.75C15.5858 6.75 15.25 6.41421 15.25 6V4.75H8.75V6C8.75 6.41421 8.41421 6.75 8 6.75C7.58579 6.75 7.25 6.41421 7.25 6V4.75H5Z" fill="white"/>
</svg></button><div class="calendar" hidden>Январь 2027<div></div></div></div>`);
 trigger=form.querySelector('.dates-trigger');panel=form.querySelector('.calendar');grid=panel.querySelector('div');
 for(let i=1;i<=13;i++){
  const b=document.createElement('button');b.type='button';b.textContent=i;
  b.onclick=()=>{
   if(days.includes(i))days=days.filter(x=>x!==i);
   else if(days.length<3)days.push(i);
   else{form.querySelector('.error').textContent='Сначала снимите выбор с одной даты';return}
   days.sort((a,b)=>a-b);update()
  };
  grid.append(b)
 }
 trigger.onclick=()=>expand(panel.hidden);
 form.addEventListener('submit',e=>{
  if(days.length!==3){e.preventDefault();e.stopImmediatePropagation();expand(true);update();return}
  expand(false);update()
 },true);
}
function change(){
 visit=+select.value;days=visit?[visit,visit+1,visit+2]:[0,1,11];idx=0;area=pairs[0][0];
 if(form){
  window.demo?.reset();
  form.classList.toggle('with-days',visit>0&&visit<11);
  form.querySelector('.choose').hidden=!visit||visit===11;expand(false);update();
 }
 renderNav()
}
select.onchange=change;change()
})();
