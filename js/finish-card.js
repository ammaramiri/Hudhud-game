/* One result per lesson visit. Progress owns rewards, including replays. */
(()=>{
 'use strict';
 const words={
 ar:['أحسنت!','أتممت المرحلة','عودة','تفاصيل المرحلة','رصيد الريش'],
 en:['Well done!','Stage complete','Back','Stage details','My feathers'],
 de:['Gut gemacht!','Aufgabe geschafft','Zurück','Details zur Aufgabe','Meine Federn']
 };
 let pending=false;
 function finish(id){
  if(pending||document.querySelector('#hh-result[open]'))return;
  const dialogs=[...document.querySelectorAll('dialog[open]')];
  const source=dialogs.find(d=>d.contains(document.activeElement))||dialogs.at(-1);
  if(!source)return;
  const lang=words[source.lang]?source.lang:(words[document.documentElement.lang]?document.documentElement.lang:'ar');
  const t=words[lang],before=window.HUDHUDWardrobe?.balance?.();
  pending=true;
  queueMicrotask(()=>{
   pending=false;
   const box=document.createElement('dialog');box.id='hh-result';box.lang=lang;box.dir=lang==='ar'?'rtl':'ltr';
   box.setAttribute('aria-labelledby','hh-result-title');
   const add=(tag,txt)=>{const a=document.createElement(tag);a.textContent=txt;box.append(a);return a};
   const seal=add('div','✓');seal.className='hh-seal';seal.setAttribute('aria-hidden','true');
   add('h2',t[0]).id='hh-result-title';add('p',t[1]);
   const balance=window.HUDHUDWardrobe?.balance?.();
   if(Number.isFinite(balance)){
    const fmt=n=>n.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
    const counter=add('div',t[4]+' · '+fmt(balance));counter.className='hh-balance';
    if(balance>before){const b=document.createElement('bdi');b.textContent=' +'+fmt(balance-before);counter.append(b)}
   }
   function exit(){
    box.close();
    if(source.open){
     if(source.dispatchEvent(new Event('cancel',{cancelable:true}))&&source.open)source.close();
    }
   }
   add('button',t[2]).onclick=exit;
   if(source.open&&source.querySelector('a[href],details,[data-challenge],.meal-start,.hc-launch,.pc-next,.water-finish,.plant-action')||source.open&&['l05','q13','s03','p08','g01','g04','m04'].includes(id)){
    add('button',t[3]).onclick=()=>box.close()
   }
   box.addEventListener('cancel',e=>{e.preventDefault();exit()});
   box.addEventListener('close',()=>box.remove(),{once:true});
   document.body.append(box);box.showModal();
  })
 }
 window.HUDHUDFinish=finish;
})();
