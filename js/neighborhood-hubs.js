/* HUDHUD 0.34.3 — four subtle neighbourhood entrances on the approved map.
 * Three approved closer submaps (N1,N2,N4); N3 stays in central square.
 * Only N02 is presently playable; no fake stage completion.
 */
(()=>{'use strict';
if(window.HUDHUDNeighborhood)return;
function pictograms(map,id){
 const signs={
 n1:[425,36,68,24,0,[[155,292],[314,236],[206,148],[375,94]],'<path d="M-11 0l11-8 11 8v7H3V1h-6v6h-8Z"/>'],
 n2:[374,78,90,27,4,[[150,162],[254,209],[379,259]],'<path d="M-17 8l6-15h4l-4 15zm8 0 4-15h4l-1 15zm8 0 2-15h4L6 8zm10 0L7-7h4l5 15z"/>'],
 n4:[399,74,85,23,6,[[72,197],[164,124],[327,181]],'<path d="M-15-2H5v-6l12 8L5 8V2h-20Z"/>']};
 if(!signs[id])return;
 const [x,y,w,h,ang,dots,icon]=signs[id];
 const overlay=E('div','hh-symbols');overlay.setAttribute('aria-hidden','true');
 overlay.innerHTML='<svg viewBox="0 0 480 360" width="100%" height="100%"><defs><linearGradient id="hhBrass71" x2="0" y2="1"><stop stop-color="#ffe29a"/><stop offset="1" stop-color="#edaf57"/></linearGradient></defs>'+
 '<g transform="translate('+x+' '+y+') rotate('+ang+')" fill="#764019"><rect x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'" rx="6" fill="url(#hhBrass71)" stroke="#bb7531"/>'+icon+'</g>'+
 dots.map(([a,b])=>'<g transform="translate('+a+' '+b+')"><circle r="8" fill="#ffdf97"/><path d="M0-5L5 0 0 5-5 0Z" fill="#96511e"/></g>').join('')+'</svg>';
 map.append(overlay)
}
const SPOTS=[
{id:'n1',at:[303,703],art:'assets/neighborhood/neighbors-n1-v2.webp',stages:['n01','n02','n03','n04'],positions:[[24,81],[75,66],[43,40],[71,25]]},
{id:'n2',at:[685,735],art:'assets/neighborhood/safe-road-n2-v2.webp',stages:['n05','n06','n07'],positions:[[26,43],[51,55],[74,73]]},
{id:'n3',at:[760,487],art:'assets/neighborhood/meeting-n3-zoom-v1.webp',stages:['n08','n09','n10'],positions:[[34,50],[58,52],[50,37]]},
{id:'n4',at:[1225,704],art:'assets/neighborhood/station-n4-v2.webp',stages:['n11','n12','n13'],positions:[[22,71],[48,58],[78,72]]}
];
let L;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
L={
 ar:{title:'الحي',back:'إلى الحي',soon:'قيد الإعداد',play:'العب المرحلة',ready:'جاهزة للعب',completed:'أنجزت المرحلة',names:['ممر الجيران','الطريق الآمن','ساحة اللقاء','محطة الرحلة'],stages:['أبدأ بالسلام وأردّه','أراعي جاري','أحترم خصوصية الجيران','أوصل أمانة','أرفع الأذى بأمان','أفسح الطريق','أساعد من يحتاج','أدلّ ضيفاً على الطريق','أختار وقت الزيارة','أشارك في خدمة الحي','أجهّز حقيبتي','ذكر الركوب والسفر','أراعي رفاق الرحلة'],square:'تكبير للساحة الدائرية الموجودة في الخريطة الأصلية؛ مراحلها قيد الإعداد.',available:'المرحلة المتاحة الآن في الحي: N02 — أراعي جاري (ممر الجيران).',goN02:(isGirl?"اذهبي إلى ممر الجيران للعب N02":"اذهب إلى ممر الجيران للعب N02")},
 de:{title:'Viertel',back:'Zurück zum Viertel',soon:'In Vorbereitung',play:'Spielen',ready:'Spielbar',completed:'Geschafft',names:['Nachbarsgasse','Sicherer Weg','Treffpunkt','Reisestation'],stages:['Grüßen und erwidern','Rücksicht auf Nachbarn','Privatsphäre der Nachbarn achten','Etwas anvertrauen','Hindernisse sicher beseitigen','Den Weg freihalten','Sicher helfen','Einem Gast den Weg zeigen','Die Besuchszeit wählen','Gemeinsam mithelfen','Meine Tasche packen','Worte vor der Reise','Rücksicht auf Mitreisende'],square:'Vergrößerung des bestehenden Platzes; diese Aufgaben sind in Vorbereitung.',available:'Jetzt spielbar im Viertel: N02 – Rücksicht auf Nachbarn.',goN02:'Zur Nachbarsgasse – N02 spielen'},
 en:{title:'Neighbourhood',back:'Back to neighbourhood',soon:'Coming later',play:'Play stage',ready:'Playable',completed:'Completed',names:['Neighbours’ lane','Safe road','Meeting place','Travel stop'],stages:['Greet and respond','Care for neighbours','Respect neighbours’ privacy','Deliver an entrusted item','Remove hazards safely','Leave the way clear','Help safely','Show a visitor the way','Choose a time to visit','Help the neighbourhood','Pack for a trip','Words for travel','Care for fellow travellers'],square:'Close-up of the existing central square; these stages are not ready yet.',available:'Currently playable in the neighbourhood: N02 – Care for neighbours.',goN02:'Go to neighbours’ lane – play N02'}
};
});

const E=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el};
let dialog=null,spots=[],lastLang='',lastVisible=null,ready=false,currentZone=null;
function lang(){const selected=document.querySelector('.languages [data-lang][aria-pressed="true"]')?.dataset.lang;const l=selected||document.documentElement.lang;return L[l]?l:'ar'}
function visible(){if(document.getElementById('world-screen')?.hidden)return false;const world=window.HUDHUDWorld?.getState?.();return world?.active&&world.scene==='world'}
function dispose(){if(!dialog)return;const d=dialog;dialog=null;d.close();d.remove();currentZone=null}
function btn(text,fn,cls){const b=E('button',cls,text);b.type='button';b.onclick=fn;return b}
function completedN02(){if(window.HUDHUDProgress?.isCompleted('n02'))return true;try{const p=JSON.parse(localStorage.getItem('hudhud-completions-v1')||'{}');if(p.n02)return true;const s=JSON.parse(localStorage.getItem('hudhud-n02-v1')||'{}');return s.complete===true}catch{return false}}
function stageClass(play){return play?' is-playable'+(completedN02()?' is-finished':''):''}
function open(id){
 if(!visible()||(dialog?.open&&currentZone===id))return;
 HUDHUDResources.use('world',()=>{if(visible())showZone(id)},null,lang())
}
function showZone(id){const i=SPOTS.findIndex(p=>p.id===id);if(i<0)return;dispose();currentZone=id;const t=L[lang()],spot=SPOTS[i];const d=E('dialog','hnh-dialog');d.dir=lang()==='ar'?'rtl':'ltr';d.lang=lang();d.setAttribute('aria-label',t.names[i]);
const head=E('header','hnh-head');head.append(btn(t.back,dispose,'hnh-close'),E('h2','hnh-title',t.names[i]));d.append(head);
if(spot.art){const map=E('div','hnh-submap');const image=E('img','hnh-submap-art');image.src=spot.art;image.alt=t.names[i];image.loading='eager';map.append(image);pictograms(map,spot.id);spot.stages.forEach((stage,n)=>{const play=stage==='n02';const dot=btn(t.stages[Number(stage.slice(1))-1],()=>play?launchN02():undefined,'hnh-stage-pin'+(play?stageClass(play):' is-planned'));
if(play){dot.dataset.lessonCheck=stage;}dot.style.left=(spot.stages.length===4?[25,75,25,75]:[25,75,50])[n]+'%';dot.style.top=(spot.stages.length===4?[72,72,29,29]:[65,65,25])[n]+'%';dot.title=`${t.stages[Number(stage.slice(1))-1]} — ${play?(completedN02()?t.completed:t.ready):t.soon}`;dot.setAttribute('aria-label',dot.title);dot.disabled=!play;map.append(dot)});d.append(map);if(id==='n3')d.append(E('p','hnh-note',t.square))}else d.append(E('p','hnh-note',t.square));
d.addEventListener('cancel',e=>{e.preventDefault();dispose()});document.body.append(d);dialog=d;window.HUDHUDProgress?.refreshChecks();d.showModal()}
function launchN02(){
 const owner=dialog;
 if(!owner?.open||!visible())return;
 HUDHUDResources.use('world',()=>{
  if(!visible()||dialog!==owner||!owner.open)return;
  const l=lang();dispose();
  window.HUDHUDN02.open({lang:l,onClose:()=>{if(visible()&&!window.HUDHUDFinish?.busy)open('n1')}})
 },null,lang())
}
function addOverview(){const target=document.getElementById('destinations');if(!visible()||!target)return;target.querySelectorAll('.hnh-overview-item').forEach(x=>x.remove());SPOTS.forEach((item,i)=>{const b=btn(L[lang()].names[i]+(item.id==='n1'?' · '+(completedN02()?L[lang()].completed:L[lang()].ready):''),()=>{document.getElementById('world-overview')?.close();open(item.id)},'hnh-overview-item'+(item.id==='n1'?' is-playable'+(completedN02()?' is-finished':''):''));b.dataset.x=item.at[0];b.dataset.y=item.at[1];target.append(b)})}
function sync(){const l=lang(),show=visible();if(l===lastLang&&show===lastVisible)return;lastLang=l;lastVisible=show;spots.forEach((b,i)=>{b.hidden=!show;b.title=L[l].names[i];b.setAttribute('aria-label',L[l].names[i])});if(document.getElementById('world-overview')?.open)addOverview()}
function init(){if(ready||!document.getElementById('world-stage'))return;ready=true;const scene=document.getElementById('world-stage');SPOTS.forEach((spot,i)=>{const b=btn('',()=>open(spot.id),'hnh-hotspot');b.style.left=spot.at[0]+'px';b.style.top=spot.at[1]+'px';b.dataset.neighborhood=spot.id;scene.append(b);spots.push(b)});
const map=document.getElementById('world-overview');if(map)new MutationObserver(()=>{if(map.open)addOverview()}).observe(map,{attributes:true,attributeFilter:['open']});
document.getElementById('world-map')?.addEventListener('click',()=>queueMicrotask(addOverview));
document.querySelectorAll('[data-lang],[data-world-lang]').forEach(b=>b.addEventListener('click',()=>setTimeout(sync,0)));
window.addEventListener('hudhud:completion',()=>{if(document.getElementById('world-overview')?.open)addOverview();});
window.addEventListener('hudhud:profile-ready',()=>setTimeout(sync,0));window.addEventListener('hudhud:resume',()=>setTimeout(sync,0));
sync();setInterval(sync,700)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.HUDHUDNeighborhood={open,close:dispose,getState:()=>({open:!!dialog,zone:currentZone,version:'0.34.3'})};
})();
