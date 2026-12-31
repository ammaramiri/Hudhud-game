(()=>{
'use strict';
let busy=false;
const badgeKey='hudhud-practice-v1';
const badges={m15:'أتممت العدّ|Vollständig mitgezählt|Counting complete',l05:'أتممت تحدّي أركان الإيمان|Aufgabe zu den Glaubensgrundlagen geschafft|Articles of faith challenge complete'};
function earned(id){try{return JSON.parse(HUDHUDStore.get(badgeKey,'{}'))?.[id]===true}catch{return false}}
function record(id){
 const data=Object.fromEntries(Object.keys(badges).filter(k=>k===id||earned(k)).map(k=>[k,true]));
 return HUDHUDStore.set(badgeKey,JSON.stringify(data));
}
function finish(id,detail={}){
 detail=detail||{};
 const lang=document.documentElement.lang||'ar',page=window.HUDHUDBook?.data(id,lang);
 if(!page||busy)return;
 const t=x=>x.split('|')[['ar','de','en'].indexOf(lang)];
 const first=!HUDHUDProgress.isCompleted(id);
 const sources=Array.from(document.querySelectorAll('dialog[open]')).reverse();
 const badge=detail.practice===true&&badges[id],saved=badge&&record(id);
 function show(){
 if(busy)return;
 busy=true;
  const box=document.createElement('dialog');box.id='hh-result';box.lang=lang;box.dir=lang==='ar'?'rtl':'ltr';
  box.setAttribute('aria-labelledby','hh-done');box.dataset.group=page.group;
  function add(tag,txt,cls=''){const e=document.createElement(tag);e.className=cls;e.textContent=txt;box.append(e);return e}
  const photo=add('div','','hh-photo');photo.style.backgroundImage='linear-gradient(0deg,#281b0ddd,transparent 95%),url("'+page.art+'")';
  const heading=add('h2',t('أحسنت!|Gut gemacht!|Well done!'));heading.id='hh-done';photo.append(heading);
  add('h3',page.title);add('strong',page.lesson);add('p',page.summary);
  for(const line of detail.notes||[])if(line)add('p',line);
  if(badge)add('strong',t(badge)+(saved?'':t(' (تعذّر الحفظ)| (Speichern fehlgeschlagen)| (Could not save)')));
  if(Number.isInteger(detail.stars)&&detail.stars>=0&&detail.stars<=3){
   const best=Math.max(detail.stars,Math.min(3,Number(detail.bestStars)||0));
   for(const [label,value] of [['هذه الجولة|Diese Runde|This round',detail.stars],['أفضل نتيجة|Bestwert|Best score',best]]){
    const row=add('div',t(label)+' ');
    const score=document.createElement('bdi');score.dir='ltr';score.textContent='★'.repeat(value)+'☆'.repeat(3-value)+'  '+value+' / 3';row.append(score);
   }
  }
  const n=first&&HUDHUDProgress.isCompleted(id)&&HUDHUDRewards.rewardFor(id);
  if(n)add('div',t((n===2?'حصلت على ريشتين':'حصلت على '+n.toLocaleString('ar-EG')+' ريشات')+'|Du hast '+n+' Federn erhalten!|You earned '+n+' feathers!'),'hh-balance');
  function exit(restart){
   if(!box.open)return;
   box.close();box.remove();busy=false;
   if(HUDHUDWorld.getState().active)HUDHUDWorld.refresh();
   if(restart)HUDHUDBook.replay(page);
   else document.getElementById('world-view')?.focus({preventScroll:true});
  }
  if(['g01','g04','h06','m04'].includes(id)&&window.HUDHUDChallenges){
   const holder=document.createElement('div');HUDHUDChallenges.finishButton(holder,id,lang);
   if(holder.firstChild)add('button',holder.firstChild.textContent).onclick=()=>{exit(false);HUDHUDChallenges.open(id,{lang})};
  }
  if(detail.challenge)add('button',t('التحدّي|Aufgabe|Challenge')).onclick=()=>{exit(false);setTimeout(detail.challenge,0)};
  add('button',t('العودة إلى الخريطة|Zurück zur Karte|Back to the map')).onclick=()=>exit(false);
  add('button',page.again).onclick=()=>exit(true);
  box.oncancel=e=>{e.preventDefault();exit(false)};
  for(const d of sources)if(d.open){
   d.dispatchEvent(new Event('cancel',{cancelable:true}));
   if(d.open)d.close();
  }
  document.body.append(box);box.showModal();
 }
 queueMicrotask(()=>{
  const selector=!detail.notes&&{m04:'.m04-return',m09:'.m09-finish button',m10:'.m10-finish button',m11:'.m11v-finished button',l04:'.l04-recap ~ button',l05:'.l05-panel button',l21:'.main67'}[id];
  const source=sources[0];
  const next=selector&&source?.querySelector(selector);
  if(!next){show();return}
  const action=next.cloneNode(false);action.type='button';action.textContent=t((window.HUDHUDPlayer?.address?.('أكمل','أكملي')||'أكمل')+'|Weiter|Continue');
  action.classList.remove('l05-back');if(id==='l05')action.classList.add('l05-primary');action.disabled=false;action.onclick=show;
  for(const other of next.parentElement.querySelectorAll('button'))if(other!==next)other.remove();
  next.replaceWith(action);action.focus({preventScroll:true});
 });
}
finish.badges=badges;finish.earned=earned;
Object.defineProperty(finish,'busy',{get:()=>busy});window.HUDHUDFinish=finish;
})();
