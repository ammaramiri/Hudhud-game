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
 earned=readEarned();
 const state=window.HUDHUDWorld?.getState();
 if(state?.active)render(state.scene,document.documentElement.lang);
});
function save(){try{localStorage.setItem(KEY,JSON.stringify(earned))}catch{}}
const completed=id=>earned[id] || (id==='stopBullying'&&earned.s17) || (id==='honestTrade'&&earned.q04&&earned.q05&&earned.q06) || (id==='m30'&&earned.m29);
function mark(id,quiet=false){if(!quiet)window.HUDHUDFinish?.(id);if(completed(id))return;if((id==='m30'&&earned.m29)||(id==='m29'&&earned.m30))return;if(earned[id])return;Object.assign(earned,readEarned());if(earned[id]||(id==="m30"&&earned.m29)||(id==="m29"&&earned.m30))return;earned[id]=true;save();window.dispatchEvent(new CustomEvent('hudhud:completion',{detail:{id,quiet}}));}
function importOld(){
 try{const old=JSON.parse(localStorage.getItem('hudhud-plant-chapter-v1'));for(const id of ['sun','soil','needs'])if(old?.done?.includes(id))mark(id,true);
 if(JSON.parse(localStorage.getItem('hudhud-l10-v1'))?.complete)mark('l10',true)}catch{}
 for(const [id,key] of [['h10','hudhud-wake-v1'],['h11','hudhud-h11-v2']]){
  try{if(JSON.parse(localStorage.getItem(key))?.complete)mark(id,true)}catch{}
 }
 try{const world=JSON.parse(localStorage.getItem('hudhud-mobile-world-v1')||'{}');for(const id of ['plant','watering'])if(world.completedSteps?.includes(id))mark(id,true);for(const id of ['bird','sky'])if(JSON.parse(localStorage.getItem('hudhud-'+id+'-v1')||'{}')?.complete)mark(id,true);}catch{}for(const id of ['g01','g04','m04','h06','h10','h11','h12','l04','l05','q13','s03','p08','n02','m09','m10','m11','m23','m24','m25','m26','m27','m28','m29','m30']){try{const s=JSON.parse(localStorage.getItem(id==='n02'?'hudhud-n02-v1':id==='m09'?'hudhud-m09-v1':id==='m10'?'hudhud-m10-v1':id==='m11'?'hudhud-m11-v1':'hudhud-'+id+'-v1')||'{}');if(s.complete||s.completed||s.earned||s.baseDone||s.bestStars>0||(id==='l05'&&s.step>=6)||(id==='s03'&&s.round>0)||(id==='q13'&&s.step>=6))mark(id,true)}catch{}}}
// Count distinct activities. Map portals and retired lesson IDs are not lessons.
const wudu=['m04','m05','m06','m08','m32'];
const prayer=['m09','m10','m11','m23','m24','m30','m27','m28','m12','m13','m14','m15','m33','m34','m35','m36'];
const wings={"knowledge": ["l01", "l04", "l02", "l03"], "faith": ["shahada", "islamPillars", "l05", "l06", "l07", "l08", "l09"], "quran": ["l11", "mushafGuide", "recitationSigns", "tajwid", "l12"], "inquiry": ["l13", "l15", "l16"], "stories": ["l17", "l18", "l19", "l20", "l21"]};
const market=['q01','q02','q03','honestTrade','q07','q08','q09','q10','q11','q12','q13','wealthZakat'];
const school=[...Array.from({length:16},(_,i)=>'s'+String(i+1).padStart(2,'0')),'stopBullying','s18','truthfulWitness'];
const library=Object.values(wings).flat();
function stats(area){
  importOld();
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
importOld();window.HUDHUDProgress={wings,mark,stats,render,isCompleted:id=>!!completed(id)};
})();

/* HUDHUD 0.36.1 — updated loader and stable M11 refresh path. Existing production index already loads progress.js. */
(()=>{'use strict';
const B=new URL('../',document.currentScript.src);
function addCss(path){const id='hudhud-'+path.replace(/[^a-z0-9]+/gi,'-');if(document.getElementById(id))return;const link=document.createElement('link');link.id=id;link.rel='stylesheet';link.href=new URL(path+'?v='+(path==='css/m09.css'?'0.38.39':'0.37.19'),B).href;document.head.append(link)}
function addJs(path){const version='0.38.46';return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=new URL(path+'?v='+version,B).href;s.onload=resolve;s.onerror=reject;document.head.append(s)})}
addCss('css/neighborhood-hubs.css');addCss('css/n02.css');addCss('css/m09.css');addCss('css/m10.css');addCss('css/m11.css');
const load=()=>Promise.all([addJs('js/n02.js').then(()=>addJs('js/neighborhood-hubs.js')),Promise.all([addJs('js/m09.js'),addJs('js/m10.js'),addJs('js/m11.js'),addJs('js/m12.js'),addJs('js/m15.js'),addJs('js/m13.js'),addJs('js/m14.js')]).then(()=>addJs('js/m09-hall.js'))]).catch(e=>console.error('HUDHUD optional stage load failed',e));
if(document.getElementById('world-screen')){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load,{once:true});else load();}
})();
