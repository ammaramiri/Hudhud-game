(()=>{
'use strict';
const store=window.HUDHUDRewards.awardStore;
const places={
 home:'البيت|Zuhause|Home',mosque:'المسجد|Moschee|Mosque',library:'المكتبة|Bibliothek|Library',
 school:'المدرسة|Schule|School',market:'السوق|Markt|Market',garden:'الحديقة|Garten|Garden',
 play:'الملعب|Spielplatz|Playground',world:'الحيّ|Viertel|Neighbourhood'
};
const ids=Object.keys(places),base=10+12;
const bonus=s=>ids.reduce((sum,id)=>sum+(s.awards[id]?base:0),0);
const validLang=l=>['ar','de','en'].includes(l);
let lang='ar',panel=null,timer,checking=false,preview=false;
const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)],n=i=>new Intl.NumberFormat(lang==='ar'?'ar-u-nu-arab':lang).format(i);
const title='أوسمتي|Meine Medaillen|My medals';
const mock={awards:{}};
const state=()=>preview?mock:store.state();
function setProfile(l){
 lang=validLang(l)?l:validLang(document.documentElement.lang)?document.documentElement.lang:'ar';
}
function save(s){
 if(preview)return true;
 try{store.save(s);store.refresh();return true}catch{
 if(panel?.open)el(panel,'p','error',t((window.HUDHUDPlayer.address("تعذّر الحفظ. أعد المحاولة.","تعذّر الحفظ. أعيدي المحاولة.")+"|Speichern fehlgeschlagen. Versuche es erneut.|Could not save. Try again.")));
 return false}
}
function check(){
 if(checking||preview||!window.HUDHUDProgress)return;
 checking=true;
 try{
  const s=state();let changed=false;
  for(const id of ids){
   if(s.awards[id])continue;
   if(id==='mosque'&&!(window.HUDHUDSeasons?.ids?.length>=12))continue;
   const stats=window.HUDHUDProgress.stats(id);
   if(!stats||stats.total<=0||stats.total!==stats.done)continue;
   s.awards[id]={total:stats.total,seen:false};changed=true
  }
  if(changed)save(s)
 }finally{checking=false}
}
function el(p,tag,cls='',text){
 const b=document.createElement(tag);b.className=cls;if(text!==undefined)b.textContent=text;
 p?.append(b);return b
}
function button(p,text,fn,cls=''){
 const b=el(p,'button',cls,text);b.type='button';b.onclick=fn;return b
}
function medal(p,id){
 const i=ids.indexOf(id);
 const m=el(p,'span','medallion');m.setAttribute('aria-hidden','true');
 m.style.backgroundPosition=(i%3*50)+'% '+(Math.floor(i/3)*50)+'%';return m
}
function open(){
 if(panel?.open)return;
 const d=panel=el(document.body,'dialog','hud-medals');
 d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.setAttribute('aria-label',t(title));
 d.addEventListener('close',()=>{d.remove();if(panel===d)panel=null;if(preview){preview=false;history.replaceState(null,'',location.pathname+location.search)}else schedule(350)},{once:true});
 d.showModal()
}
function reset(){
 open();panel.replaceChildren();panel.scrollTop=0;
 if(preview)el(panel,'small','demo',t('تجربة فقط · لن يتغيّر رصيدك|Vorschau · Keine Änderung am Guthaben|Preview only · Your balance stays the same'))
}
function close(){panel.close()}
function entry(l){
 setProfile(l);
 const b=button(null,t(title),()=>{setProfile(l);check();gallery()},'hud-medal-entry');
 const emblem=medal(null,'feather');emblem.style.backgroundPosition='100% 100%';b.prepend(emblem);return b
}
function gallery(){
 reset();const s=state();
 el(panel,'h2','',t(title));el(panel,'p','',t('مكافأة إكمال كل مراحل المكان هي وسام و٢٢ ريشة.|Schließe alle Aufgaben eines Ortes ab und erhalte die Medaille und 22 Federn.|Finish all activities in a place to earn its medal and 22 feathers.'));
 const grid=el(panel,'div','shelf');
 for(const id of ids){
  const a=s.awards[id],stats=window.HUDHUDProgress.stats(id);if(!stats)continue;
  const tile=button(grid,'',()=>celebrate(id,false),a?'won':'locked');tile.disabled=!a;
  medal(tile,id);el(tile,'strong','',t(places[id]));
  el(tile,'bdi','',n(stats.done)+' / '+n(stats.total));
  if(!a&&stats.done<stats.total&&window.HUDHUDProgress.availableNow[id]){
   if(window.HUDHUDProgress.finishedAvailable(id)){
    el(tile,'span','available-done',t('أنجزت كل المتاح الآن|Du hast alle verfügbaren Aufgaben geschafft|You finished everything available now'));
   }
   el(tile,'span','coming-next',t('مراحل جديدة قادمة|Neue Aufgaben kommen bald|More activities are coming'));
  }
 }
 for(const [id,label] of Object.entries(window.HUDHUDFinish?.badges||{})){
  if(window.HUDHUDFinish.earned(id))el(panel,'p','practice-badge','✓ '+t(label));
 }
 button(panel,t('إغلاق|Schließen|Close'),close,'primary')
}
function celebrate(id,fresh){
 const s=state();if(preview&&!s.awards[id])s.awards[id]={total:window.HUDHUDProgress.stats(id).total};const a=s.awards[id];if(!a)return;
 reset();
 if(fresh){
  const burst=el(panel,'div','burst');burst.setAttribute('aria-hidden','true');
  for(let i=0;i<18;i++){const dot=el(burst,'i');dot.style.setProperty('--i',i);dot.style.left=(i*37%99)+'%'}
  if(!preview)window.HUDHUDSfx?.play('reward');
 }
 medal(panel,id);el(panel,'h2','',fresh?t('مبروك!|Geschafft!|Well done!'):t(places[id]));
 const text=fresh?t('أنجزت كل مراحل @!|Alle Aufgaben geschafft · @|You completed every activity · @').replace('@',t(places[id])):t('وسام الإنجاز|Deine Medaille|Your medal');
 el(panel,'p','lead',text);
 el(panel,'bdi','count',n(a.total)+' / '+n(a.total));
 const prize=el(panel,'div','prize');
 el(prize,'strong','',t('جائزة المبنى|Ortsbonus|Place bonus'));
 el(prize,'bdi','',t('+@ ريشات|+@ Federn|+@ feathers').replace('@',n(base)));
 if(preview)button(panel,t('أجرّب وساماً آخر|Andere Medaille|Try another medal'),()=>celebrate(ids[(ids.indexOf(id)+1)%ids.length],true));
 button(panel,fresh?t('متابعة|Weiter|Continue'):t(title),fresh?close:gallery);
 if(!preview&&!a.seen){a.seen=true;save(s)}
}
function schedule(delay=700){
 if(preview)return;
 clearTimeout(timer);
 timer=setTimeout(()=>{
  check();if(panel?.open)return;if(document.querySelector('#hh-result[open]')){schedule(500);return}
  const s=state(),id=ids.find(k=>s.awards[k]&&!s.awards[k].seen);
  if(id)celebrate(id,true)
 },delay)
}
const sample=location.hash==='#building-rewards';
preview=sample;
window.HUDHUDAwards={bonus,entry};
window.addEventListener('hudhud:completion',e=>{
 if(preview||checking)return;
 if(!e.detail?.quiet){setProfile(document.querySelector('dialog[open][lang]')?.lang||lang);check();schedule(1300)}
});
for(const event of ['hudhud:profile-ready','hudhud:resume'])window.addEventListener(event,e=>{setProfile(e.detail?.language);check();schedule()});
window.addEventListener('hudhud:language-change',e=>setProfile(e.detail?.language));
window.addEventListener('load',()=>{
 setProfile(new URLSearchParams(location.search).get('lang')||document.documentElement.lang);
 if(preview){celebrate('home',true);return}
 check();store.updateCount();if(window.HUDHUDWorld?.getState().active)schedule()
},{once:true});
})();
