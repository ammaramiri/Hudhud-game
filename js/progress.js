/* Atlas totals include planned stages; completion is permanent per browser. */
(()=>{'use strict';
const KEY='hudhud-completions-v1',ranges={bedroom:['h',10,12],bathroom:['h',14,16],classroom:['s',1,4],giving:['q',11,13],garden:['g',1,14],orchard:['g',1,4],world:['n',1,13],play:['p',1,8],cooperation:['p',5,8]};
function readEarned(){
 try{
  const saved=JSON.parse(localStorage.getItem(KEY));
  if(saved&&typeof saved==='object'&&!Array.isArray(saved))return saved;
 }catch{}
 return {};
}
let earned=readEarned();
window.addEventListener('storage',event=>{
 if(event.key!==KEY&&event.key!==null)return;
 const stored=readEarned();
 if(event.newValue===null){earned=stored;pending=false}
 else{
   const missing=Object.keys(earned).some(id=>earned[id]&&!stored[id]);
   Object.assign(earned,stored);
   if(missing)save();
 }
 const state=window.HUDHUDWorld?.getState();
 if(state?.active)window.HUDHUDWorld.refresh();
 refreshChecks();
});
let pending=false;
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(earned));pending=false}
 catch{pending=true;const note=document.getElementById('world-save-warning');if(note)note.hidden=false}
}
window.addEventListener('pagehide',()=>{if(pending){Object.assign(earned,readEarned());save()}});

const canonical=id=>({m1:'m01',seed:'plant',water:'watering',m29:'m30'})[id]||id;
const completed=id=>earned[canonical(id)] || (id==='stopBullying'&&earned.s17) || (id==='honestTrade'&&earned.q04&&earned.q05&&earned.q06) || (canonical(id)==='m30'&&earned.m29);
function refreshChecks(){
 for(const button of document.querySelectorAll('#world-stage button[data-stage],#destinations button[data-destination],.pc-menu [data-activity],button[data-lesson-check]')){
   const id=button.dataset.stage||button.dataset.destination||button.dataset.activity||button.dataset.lessonCheck;
   if(!id||button.disabled||button.classList.contains('is-planned'))continue;
   const checked=!!completed(id)&&button.dataset.destination!=='water';
   let check=button.querySelector('.lesson-check');
   if(!checked){check?.remove();continue}
   if(!check){
     check=document.createElement('span');check.className='lesson-check';
     check.textContent=' ✓';button.append(check);
   }
 }
}
function mark(id,quiet=false){
 if(typeof id!=='string'||!id)return;
 id=canonical(id);
 Object.assign(earned,readEarned());
 if(!quiet)window.HUDHUDFinish?.(id);
 if(completed(id)){if(pending)save();refreshChecks();return}
 earned[id]=true;save();
 refreshChecks();
 window.dispatchEvent(new CustomEvent('hudhud:completion',{detail:{id,quiet}}));
}
function importOld(){
 try{const old=JSON.parse(localStorage.getItem('hudhud-plant-chapter-v1'));for(const id of ['water','sun','soil','needs'])if(old?.done?.includes(id))mark(id,true);
 if(JSON.parse(localStorage.getItem('hudhud-l10-v1'))?.complete)mark('l10',true)}catch{}
 for(const [id,key] of [['h10','hudhud-wake-v1'],['h11','hudhud-h11-v2']]){
  try{if(JSON.parse(localStorage.getItem(key))?.complete)mark(id,true)}catch{}
 }
 try{const world=JSON.parse(localStorage.getItem('hudhud-mobile-world-v1')||'{}');for(const id of ['plant','watering'])if(world.completedSteps?.includes(id))mark(id,true);for(const id of ['bird','sky'])if(JSON.parse(localStorage.getItem('hudhud-'+id+'-v1')||'{}')?.complete)mark(id,true);}catch{}for(const id of ['p08','q13','l04']){
 try{const state=JSON.parse(localStorage.getItem('hudhud-'+id+'-v2'));if(state?.baseDone===true||state?.completed===true||state?.complete===true)mark(id,true)}catch{}
 }
 for(const id of ['g01','g04','m04','h06','h10','h11','h12','l04','l05','q13','s03','p08','n02','m09','m10','m11','m23','m24','m25','m26','m27','m28','m29','m30']){try{const s=JSON.parse(localStorage.getItem(id==='n02'?'hudhud-n02-v1':id==='m09'?'hudhud-m09-v1':id==='m10'?'hudhud-m10-v1':id==='m11'?'hudhud-m11-v1':'hudhud-'+id+'-v1')||'{}');if(s.complete||s.completed||s.earned||s.baseDone||s.bestStars>0||(id==='l05'&&s.step>=6)||(id==='s03'&&s.round>0)||(id==='q13'&&s.step>=6))mark(id,true)}catch{}}}
// Count distinct activities. Map portals and retired lesson IDs are not lessons.
const wudu=['m04','m05','m06','m08','m32'];
const prayer=['m09','m10','m11','m23','m24','m30','m27','m28','m12','m13','m14','m15','m33','m34','m35','m36'];
const wings={"knowledge": ["l01", "l04", "l02", "l03"], "faith": ["shahada", "islamPillars", "l05", "l06", "l07", "l08", "l09"], "quran": ["l11", "mushafGuide", "recitationSigns", "tajwid", "l12"], "inquiry": ["l13", "l15", "l16"], "stories": ["l17", "l18", "l19", "l20", "l21"]};
const market=['q01','q02','q03','honestTrade','q07','q08','q09','q10','q11','q12','q13','wealthZakat'];
const school=[...Array.from({length:16},(_,i)=>'s'+String(i+1).padStart(2,'0')),'stopBullying','s18','truthfulWitness'];
const library=Object.values(wings).flat();
function stats(area){
  const seasons=window.HUDHUDSeasons?.ids || [];
  const kitchen=['h06','h07'];
  const hallway=['h01','h03'];
  const home=[...hallway,...kitchen,'h10','h11','h12','h14','h15','h16',
    'h19','h21','guardSpeech','honorParents','h22','h23'];
  const groups={market,school,...wings,library,guests:['h22','h23'],family:['honorParents','h19','guardSpeech','h21'],home,hallway,kitchen,wudu,seasons,mosque:['m01',...wudu,...prayer,...seasons]};
  const range=ranges[area];
  if(!range&&!Object.hasOwn(groups,area))return null;
  const ids=groups[area] || Array.from({length:range[2]-range[1]+1},(_,i)=>range[0]+String(range[1]+i).padStart(2,'0'));
  if(!ids.length)return null;
  return {done:ids.filter(completed).length,total:ids.length};
}
function render(area,lang='ar'){const host=document.querySelector('.world-heading');if(!host)return;let n=document.getElementById('world-progress');if(!n){n=document.createElement('span');n.id='world-progress';n.setAttribute('role','status');host.append(n)}const s=stats(area);n.hidden=!s;if(!s)return;const num=x=>new Intl.NumberFormat(lang==='ar'?'ar-u-nu-arab':lang).format(x);n.textContent=lang==='ar'?'أنجزت '+num(s.done)+' من '+num(s.total):lang==='de'?num(s.done)+' von '+num(s.total)+' geschafft':num(s.done)+' of '+num(s.total)+' completed';n.title=lang==='ar'?'يشمل العدد جميع مراحل المكان في الأطلس، ومنها مراحل قيد الإعداد. التحدّي اختياري.':lang==='de'?'Enthält geplante Aufgaben. Herausforderungen sind freiwillig.':'Includes planned activities. Challenges are optional.';n.style.setProperty('--earned',s.done/s.total*100+'%')}
for(const id of ['g01','g04','m04','h06','l04','l05','q13','s03','p08']){const api=window['HUDHUD'+id.toUpperCase()];if(!api?.open)continue;const open=api.open;api.open=function(o={}){const done=o.onComplete;return open.call(this,{...o,onComplete:(...a)=>{mark(id);done?.(...a)}})}}
importOld();window.HUDHUDProgress={wings,mark,stats,render,refreshChecks,isCompleted:id=>!!completed(id)};
})();

/* HUDHUD 0.36.1 — updated loader and stable M11 refresh path. Existing production index already loads progress.js. */
(()=>{'use strict';
const B=new URL('../',document.currentScript.src);
function addCss(path){const id='hudhud-'+path.replace(/[^a-z0-9]+/gi,'-');if(document.getElementById(id))return;const link=document.createElement('link');link.id=id;link.rel='stylesheet';link.href=new URL(path+'?v='+(path==='css/m09.css'?'0.38.39':'0.37.19'),B).href;document.head.append(link)}
function addJs(path){const version='0.38.49';return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=new URL(path+'?v='+version,B).href;s.onload=resolve;s.onerror=reject;document.head.append(s)})}
addCss('css/neighborhood-hubs.css');addCss('css/n02.css');addCss('css/m09.css');addCss('css/m10.css');addCss('css/m11.css');
const load=()=>Promise.all([addJs('js/n02.js').then(()=>addJs('js/neighborhood-hubs.js')),Promise.all([addJs('js/m09.js'),addJs('js/m10.js'),addJs('js/m11.js'),addJs('js/m12.js'),addJs('js/m15.js'),addJs('js/m13.js'),addJs('js/m14.js')]).then(()=>addJs('js/m09-hall.js'))]).catch(e=>console.error('HUDHUD optional stage load failed',e));
if(document.getElementById('world-screen')){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load,{once:true});else load();}
})();
