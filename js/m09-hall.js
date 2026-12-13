/* HUDHUD M-3 — entry to the existing mosque's prayer hall; do not replace mosque map.
 * M09 and M10 playable, M11 learn-to-pray path and M12 prayer units active; remaining entrances are transparently marked as planned.
 */
(()=>{'use strict';if(window.HUDHUDPrayerHall)return;
const titles={ar:{hall:'قاعة الصلاة',back:'العودة إلى المسجد',soon:'قيد الإعداد',stages:['أستعد للصلاة','أتعرف إلى القبلة','أتعلّم الصلاة','الصلوات وعدد ركعاتها','أوقات الصلوات','أصلّي مع الجماعة','أذكار بعد الصلاة'],path:'المسار التعليمي للصلاة',details:'ستّ حلقات متتابعة، ستُفعّل تدريجياً بعد مراجعة الحركات والأقوال.',lessons:['أبدأ صلاتي','أركع وأعتدل','أسجد وأجلس','التشهّد الأول','التشهّد الأخير والتسليم','أصلي ركعتين بنفسي'],done:'✓'},en:{hall:'Prayer hall',back:'Back to mosque',soon:'Coming later',stages:['Prepare to pray','Find the qibla','Learn to pray','The five prayers and their rakʿahs','Prayer times','Pray with the congregation','Remembrance after prayer'],path:'Learn-to-pray path',details:'Six lessons, available progressively after review of movements and words.',lessons:['Begin my prayer','Bow and straighten','Prostrate and sit','First tashahhud','Final tashahhud and salam','Pray two units'],done:'✓'},de:{hall:'Gebetssaal',back:'Zur Moschee',soon:'In Vorbereitung',stages:['Auf das Gebet vorbereiten','Qibla erkennen','Beten lernen','Die fünf Gebete und ihre Rakʿāt','Gebetszeiten','Mit der Gemeinde beten','Gedenken nach dem Gebet'],path:'Lernweg Gebet',details:'Sechs Lektionen, die nach fachlicher Prüfung freigeschaltet werden.',lessons:['Gebet beginnen','Verbeugen und aufrichten','Niederwerfen und sitzen','Erster Taschahhud','Letzter Taschahhud und Salam','Zwei Rakʿāt beten'],done:'✓'}};
let modal=null, roomLang;
function lang(){if(roomLang)return roomLang;const l=document.querySelector('.languages [data-lang][aria-pressed="true"]')?.dataset.lang||document.documentElement.lang||'ar';return titles[l]?l:'ar'}
function element(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function button(txt,fn,cls){const b=element('button',cls,txt);b.type='button';b.onclick=fn;return b}
function close(){if(!modal)return;const old=modal;modal=null;old.close();old.remove()}
function launchPreparation(stage,lesson){
 if(!lesson)return;
 const l=lang();
 close();
 lesson.open({lang:l,onClose:()=>open({lang:l,focusStage:stage})});
}
function launchM09(){launchPreparation('M09',window.HUDHUDM09)}
function launchM10(){launchPreparation('M10',window.HUDHUDM10)}
function launchM12(){launchPreparation('M12',window.HUDHUDM12)}
function launchM11(){const l=lang();close();if(!window.HUDHUDM11){console.error('HUDHUD M11 not loaded');return;}window.HUDHUDM11.open({lang:l,onClose:()=>open({lang:l,path:true})})}
function launchLesson(id,title){
 if(!window.HUDHUDPrayerLesson){const url=id+'-stage-preview.html?character='+window.HUDHUDPlayer.resolve()+'&lang='+lang();window.location.assign(url);return;}
 const l=lang();
 close();
 window.HUDHUDPrayerLesson.open(id,{lang:l,title,onClose:()=>open({lang:l,path:true})});
}
function addPath(host,t){const d=element('div','m09-prayer-path');d.append(element('h3','',t.path));const list=element('ol','m11-route-list');const routes=['m11','m23','m24','m30','m27','m28'];t.lessons.forEach((x,i)=>{const ready=i<routes.length;const li=element('li',ready?'is-ready':'');const finished=ready&&window.HUDHUDProgress?.isCompleted?.(routes[i]);const label=x+(finished?' ✓':ready?'':' — '+t.soon);const b=button(label,()=>{if(i===0)launchM11();else if(ready)launchLesson(routes[i],x)},ready?'is-ready':'');b.disabled=!ready;li.append(b);list.append(li)});d.append(list);host.append(d);list.querySelector('button')?.focus({preventScroll:true})}
function open(options={}){close();if(titles[options.lang])roomLang=options.lang;const l=lang(),t=titles[l],d=element('dialog','m09-hall-dialog');d.dir=l==='ar'?'rtl':'ltr';d.lang=l;d.setAttribute('aria-label',t.hall);
const head=element('header','m09-hall-head');head.append(button(t.back,()=>{close();roomLang=undefined;document.getElementById('world-view')?.focus({preventScroll:true});},''),element('h2','',t.hall));d.append(head);
const scene=element('div','m09-hall-map');const picture=element('img');picture.src='assets/m09/hall-v1.webp';picture.alt=t.hall;scene.append(picture);
const coords=[[18,72],[40,53],[50,75],[21,37],[79,38],[66,62],[50,29]],ids=['M09','M10','M11','M12','M13','M14','M15'];let pathEl=null;
const additionalStages = [
  {id:'M33', point:[26,55], ar:'أركان الصلاة', de:'Säulen des Gebets', en:'Pillars of prayer'},
  {id:'M34', point:[78,78], ar:'مبطلات الصلاة', de:'Was das Gebet ungültig macht', en:'What invalidates prayer'},
  {id:'M35', point:[39,36], ar:'سجود السهو', de:'Niederwerfung bei Vergesslichkeit', en:'Prostration of forgetfulness'},
  {id:'M36', point:[62,42], ar:'السنن الرواتب', de:'Regelmäßige Sunna-Gebete', en:'Regular Sunnah prayers'}
];
const plannedNotice = element('p','');
plannedNotice.hidden = true;
plannedNotice.setAttribute('role','status');
function additionalButton(stage, mapPin = false) {
  const lesson = window['HUDHUD' + stage.id];
  const done = window.HUDHUDProgress?.isCompleted?.(stage.id.toLowerCase());
  const name = stage[l] + (lesson ? (done ? ' ✓' : '') : ' — ' + t.soon);
  const b = button(mapPin ? (done ? '✓' : '') : name, () => {
    if (lesson) {
      launchPreparation(stage.id, lesson);
      return;
    }
    plannedNotice.hidden = false;
    plannedNotice.textContent = name;
  }, lesson ? 'is-playable' : '');
  b.dataset.stage = stage.id;
  b.setAttribute('aria-label', name);
  return b;
}
d.classList.add('prayer-hub');
function showPath(){
  if(pathEl)return;
  pathEl=element('div','prayer-path-view');
  const back=button(t.hall,()=>open({lang:l,focusStage:'M11'}),'');
  head.replaceChildren(back,element('h2','',t.stages[2]));
  d.replaceChildren(head,pathEl);
  addPath(pathEl,t);
}

coords.forEach((p,i)=>{const playable=i<=2||(i===3&&!!window.HUDHUDM12)||(i===4&&!!window.HUDHUDM13)||(i===5&&!!window.HUDHUDM14)||(i===6&&!!window.HUDHUDM15);const label=(playable&&window.HUDHUDProgress?.isCompleted?.(ids[i].toLowerCase())?t.done+' ':'')+t.stages[i];const b=button(playable&&window.HUDHUDProgress?.isCompleted?.(ids[i].toLowerCase())?'✓':'',()=>{if(i===0)launchM09();else if(i===1)launchM10();else if(i===2){showPath()}else if(i===3)launchM12();else if(i===4)launchPreparation('M13',window.HUDHUDM13);else if(i===5)launchPreparation('M14',window.HUDHUDM14);else if(i===6)launchPreparation('M15',window.HUDHUDM15)},playable?'is-playable':'');b.setAttribute('aria-label',label);b.title=label;b.style.left=p[0]+'%';b.style.top=p[1]+'%';b.disabled=!playable&&i!==2;scene.append(b)});
for (const stage of additionalStages) {
  const pin = additionalButton(stage, true);
  pin.title = pin.getAttribute('aria-label');
  pin.style.left = stage.point[0] + '%';
  pin.style.top = stage.point[1] + '%';
  scene.append(pin);
}
d.append(scene);
const list=element('section','m09-hall-list');ids.forEach((id,i)=>{const playable=i<=2||(i===3&&!!window.HUDHUDM12)||(i===4&&!!window.HUDHUDM13)||(i===5&&!!window.HUDHUDM14)||(i===6&&!!window.HUDHUDM15);const done=playable&&window.HUDHUDProgress?.isCompleted?.(id.toLowerCase());const b=button(`${t.stages[i]}${done?' ✓':playable?'':' — '+t.soon}`,()=>{if(i===0)launchM09();else if(i===1)launchM10();else if(i===2){showPath()}else if(i===3)launchM12();else if(i===4)launchPreparation('M13',window.HUDHUDM13);else if(i===5)launchPreparation('M14',window.HUDHUDM14);else if(i===6)launchPreparation('M15',window.HUDHUDM15)},playable?'is-playable':'');b.disabled=!playable&&i!==2;b.dataset.stage=id;list.append(b)});
for (const stage of additionalStages) {
  const entry = additionalButton(stage);
  if (stage.id === 'M33') list.insertBefore(entry, list.children[2]);
  else if (stage.id === 'M34') list.insertBefore(entry, list.children[4]);
  else list.append(entry);
}
// Keep the map pins fixed; group the list by prerequisite and use.
for(const id of ['M13','M09','M10','M33','M11','M12','M14','M34','M35','M15','M36']){
  const entry=list.querySelector('[data-stage="'+id+'"]');if(entry)list.append(entry);
}
d.append(list, plannedNotice);
const pathIds=['m11','m23','m24','m30','m27','m28'];
if(!pathIds.every(id=>window.HUDHUDProgress?.isCompleted(id))){
  const entry=list.querySelector('[data-stage="M11"]');
  entry.textContent=t.stages[2];
  const pin=scene.querySelectorAll('button')[2];
  pin.title=t.stages[2];
  pin.setAttribute('aria-label',pin.title);
  pin.textContent='';
}
d.addEventListener('cancel',e=>{e.preventDefault();close();roomLang=undefined;document.getElementById('world-view')?.focus({preventScroll:true});});document.body.append(d);modal=d;d.showModal();if(options.path)showPath();if(options.focusStage)list.querySelector(`[data-stage="${options.focusStage}"]`)?.focus();return true}
// Capture clicks on the M-3 marker and the existing map overview; existing scene geometry is unchanged.
function intercept(e){if(window.HUDHUDWorld?.getState().active)return;const hit=e.target.closest?.('.mosque-stage-marker[data-area="mosque"][data-stage="m3"], #destinations [data-destination="m3"]');if(!hit)return;
e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();document.getElementById('world-overview')?.close();open()}
document.addEventListener('click',intercept,true);
function refresh(){const marker=document.querySelector('.mosque-stage-marker[data-area="mosque"][data-stage="m3"]');const l=lang(),t=titles[l];if(marker){marker.classList.remove('is-planned');const display=t.hall;if(marker.textContent!==display)marker.textContent=display;marker.setAttribute('aria-label',display)}const b=document.querySelector('#destinations [data-destination="m3"]');if(b&&b.textContent!==t.hall)b.textContent=t.hall;}
function init(){const stage=document.getElementById('world-stage');if(stage){const mo=new MutationObserver(refresh);mo.observe(stage,{childList:true,subtree:true,characterData:true});}const dst=document.getElementById('destinations');if(dst){const mo=new MutationObserver(refresh);mo.observe(dst,{childList:true,subtree:true,characterData:true});}document.querySelectorAll('[data-world-lang],[data-lang]').forEach(x=>x.addEventListener('click',()=>setTimeout(refresh,0)));window.addEventListener('hudhud:profile-ready',()=>setTimeout(refresh,0));window.addEventListener('hudhud:resume',()=>setTimeout(refresh,0));refresh()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.HUDHUDPrayerHall={open,close,getState:()=>({open:!!modal,version:'0.34.6'})};
})();

// A bookmarked review entrance. It calls the same lessons and uses normal progress.
(()=>{
 if(location.hash!=='#mosque')return;
 function review(){
  const q=new URLSearchParams(location.search),lang=['ar','en','de'].includes(q.get('lang'))?q.get('lang'):'ar';
  const col={ar:0,en:1,de:2}[lang],pick=(...texts)=>texts[col];
  const d=document.createElement('dialog');d.className='mosque-review';d.dir=col?'ltr':'rtl';d.lang=lang;
  const title=pick('مراجعة المسجد','Mosque review','Moschee erkunden');
  d.setAttribute('aria-label',title);
  const el=(tag,text='')=>Object.assign(document.createElement(tag),{textContent:text});
  const btn=(text,action)=>Object.assign(el('button',text),{type:'button',onclick:action});
  const header=el('header'),exit=btn(pick('إلى اللعبة','To game','Zum Spiel'),()=>d.close());
  const total=el('bdi');header.append(el('strong',title),total,exit);d.append(header);
  const grid=el('section');d.append(grid);
  const show=()=>{const s=window.HUDHUDProgress.stats('mosque');total.textContent=s.done+' / '+s.total;total.dir='ltr'};
  const direct=(id,...name)=>grid.append(btn(pick(...name),()=>window['HUDHUD'+id].open({lang,onClose:show})));
  direct('M01','آداب المسجد','Mosque manners','Verhalten in der Moschee');
  grid.append(btn(pick('قاعة الصلاة','Prayer hall','Gebetssaal'),()=>window.HUDHUDPrayerHall.open({lang})));
  grid.append(btn(pick('أتعلّم الصلاة','Learn to pray','Beten lernen'),()=>window.HUDHUDPrayerHall.open({lang,path:true})));
  direct('M12','الركعات والتشهّد','Units and tashahhud','Rakʿāt und Taschahhud');
  direct('M04','كيف أتوضأ؟','Wudu','Gebetswaschung');
  direct('M31','سنن الوضوء','Sunnah of wudu','Sunna beim Wudu');
  direct('M05','أراجع وضوئي','Review wudu','Wudu wiederholen');
  direct('M06','متى أتوضأ؟','When do I need wudu?','Wann brauche ich Wudu?');
  direct('M32','مبطلات الوضوء','What breaks wudu?','Was bricht Wudu?');
  direct('M07','أحافظ على الماء','Save water','Wasser sparen');
  direct('M08','التيمّم','Tayammum','Tayammum');
  for(const [path,...names] of [['ramadan','رمضان','Ramadan','Ramadan'],['eidFitr','عيد الفطر','Eid al-Fitr','Fest des Fastenbrechens'],['hajj','الحج','Hajj','Hadsch'],['eidAdha','عيد الأضحى','Eid al-Adha','Opferfest']]){
   const label=pick(...names);
   grid.append(btn(label,()=>window.HUDHUDSeasons.open(lang,path,label)));
  }
  show();window.addEventListener('hudhud:completion',show);
  d.addEventListener('close',()=>{window.removeEventListener('hudhud:completion',show);d.remove()},{once:true});
  document.body.append(d);d.showModal()
 }
 if(document.readyState==='complete')review();else window.addEventListener('load',review,{once:true});
})();
