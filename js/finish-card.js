(()=>{
'use strict';
let busy=false;
function finish(id){
 const lang=document.documentElement.lang||'ar',page=window.HUDHUDBook?.data(id,lang);
 if(!page||busy)return;
 const t=x=>x.split('|')[['ar','de','en'].indexOf(lang)];
 const first=!HUDHUDProgress.isCompleted(id);
 const sources=Array.from(document.querySelectorAll('dialog[open]')).reverse();
 busy=true;
 queueMicrotask(()=>{
  const box=document.createElement('dialog');box.id='hh-result';box.lang=lang;box.dir=lang==='ar'?'rtl':'ltr';
  box.setAttribute('aria-labelledby','hh-done');box.dataset.group=page.group;
  function add(tag,txt,cls=''){const e=document.createElement(tag);e.className=cls;e.textContent=txt;box.append(e);return e}
  const photo=add('div','','hh-photo');photo.style.backgroundImage='linear-gradient(0deg,#281b0ddd,transparent 95%),url("'+page.art+'")';
  const heading=add('h2',t('أحسنت!|Gut gemacht!|Well done!'));heading.id='hh-done';photo.append(heading);
  add('h3',page.title);add('strong',page.lesson);add('p',page.summary);
  const n=first&&HUDHUDProgress.isCompleted(id)&&HUDHUDWardrobe.rewardFor(id);
  if(n)add('div',t((n===2?'حصلت على ريشتين':'حصلت على '+n.toLocaleString('ar-EG')+' ريشات')+'|Du hast '+n+' Federn erhalten!|You earned '+n+' feathers!'),'hh-balance');
  function exit(restart){
   if(!box.open)return;
   box.close();box.remove();busy=false;
   if(HUDHUDWorld.getState().active)HUDHUDWorld.refresh();
   if(restart)HUDHUDBook.replay(page);
   else document.getElementById('world-view')?.focus({preventScroll:true});
  }
  add('button',t('العودة إلى الخريطة|Zurück zur Karte|Back to the map')).onclick=()=>exit(false);
  add('button',page.again).onclick=()=>exit(true);
  box.oncancel=e=>{e.preventDefault();exit(false)};
  for(const d of sources)if(d.open){
   d.dispatchEvent(new Event('cancel',{cancelable:true}));
   if(d.open)d.close();
  }
  document.body.append(box);box.showModal();
 });
}
Object.defineProperty(finish,'busy',{get:()=>busy});window.HUDHUDFinish=finish;
})();
