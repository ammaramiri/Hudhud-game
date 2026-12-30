(()=>{
'use strict';
const wardrobe=window.HUDHUDWardrobe,store=wardrobe.awardStore;
const places={
 home:'البيت|Zuhause|Home',mosque:'المسجد|Moschee|Mosque',library:'المكتبة|Bibliothek|Library',
 school:'المدرسة|Schule|School',market:'السوق|Markt|Market',garden:'الحديقة|Garten|Garden',
 play:'الملعب|Spielplatz|Playground',world:'الحيّ|Viertel|Neighbourhood'
};
const ids=Object.keys(places),base=10;
const avatars=store.catalog.filter(x=>x.kind==='avatar'),value=avatars[0].price;
const bonus=s=>ids.reduce((sum,id)=>sum+(s.awards[id]?base+(s.awards[id].gift==='cash'?value:0):0),0);
const free=(s,who)=>avatars.filter(a=>a.character===who&&!s.owned[a.id]);
const validLang=l=>['ar','de','en'].includes(l);
let lang='ar',character='boy',panel=null,timer,checking=false,preview=false;
const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)],n=i=>new Intl.NumberFormat(lang==='ar'?'ar-u-nu-arab':lang).format(i);
const title='أوسمتي|Meine Medaillen|My medals';
const mock={owned:{},equipped:{},awards:{}};
const state=()=>preview?mock:store.state();
const pending=s=>ids.filter(id=>s.awards[id]&&!s.awards[id].gift);
function setProfile(l,c){
 lang=validLang(l)?l:validLang(document.documentElement.lang)?document.documentElement.lang:'ar';
 character=window.HUDHUDPlayer.resolve(c)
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
   s.awards[id]={total:stats.total,seen:false,gift:free(s,character).length?null:'cash',character};changed=true
  }
  if(changed)save(s)
 }finally{checking=false}
}
function redeem(id,choice){
 const s=state(),a=s.awards[id];if(!a||a.gift)return false;
 const choices=free(s,a.character);
 if(!choices.length&&choice==='cash')a.gift='cash';
 else if(choices.some(item=>item.id===choice)){a.gift=choice;s.owned[choice]='gift'}
 else return false;
 return save(s)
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
function entry(l,c){
 setProfile(l,c);
 const count=pending(state()).length;
 const b=button(null,t(title)+(count?' · '+t('هدايا متاحة|Geschenke|Gifts')+' '+n(count):''),()=>{setProfile(l,c);check();gallery()},'hud-medal-entry');
 const emblem=medal(null,'feather');emblem.style.backgroundPosition='100% 100%';b.prepend(emblem);return b
}
function gallery(){
 reset();const s=state();
 el(panel,'h2','',t(title));el(panel,'p','',t((window.HUDHUDPlayer.address("أكمل جميع مراحل المكان لتفوز بوسامه وهديّته.","أكملي جميع مراحل المكان لتفوزي بوسامه وهديّته.")+"|Schließe alle Aufgaben eines Ortes ab und erhalte Medaille und Geschenk.|Finish every activity in a place to earn its medal and gift.")));
 const grid=el(panel,'div','shelf');
 for(const id of ids){
  const a=s.awards[id],stats=window.HUDHUDProgress.stats(id);if(!stats)continue;
  const tile=button(grid,'',()=>celebrate(id,false),a?'won':'locked');tile.disabled=!a;
  medal(tile,id);el(tile,'strong','',t(places[id]));
  el(tile,'bdi','',n(stats.done)+' / '+n(stats.total));
  if(a&&!a.gift)el(tile,'small','',t('هدية جاهزة|Geschenk bereit|Gift ready'))
 }
 button(panel,t('إغلاق|Schließen|Close'),close,'primary')
}
function portrait(p,item){
 const pic=el(p,'img','prize-avatar');pic.src=item.art;pic.alt='';return pic
}
function celebrate(id,fresh){
 const s=state();if(preview&&!s.awards[id])s.awards[id]={total:window.HUDHUDProgress.stats(id).total,character};const a=s.awards[id];if(!a)return;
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
 if(a.gift==='cash'){
  el(panel,'p','',t((window.HUDHUDPlayer.address("تملك كل الشخصيات! أضفنا @ ريشة أخرى.","تملكين كل الشخصيات! أضفنا @ ريشة أخرى.")+"|Alle Figuren gehören dir! @ weitere Federn erhalten.|All characters owned! You earned @ more feathers.")).replace('@',n(value)))
 }else if(a.gift){
  const item=avatars.find(x=>x.id===a.gift);
  if(item)portrait(panel,item);
  el(panel,'p','',t('شخصيتك محفوظة في مجموعتك.|Die Figur ist in deiner Sammlung.|Your character is in your collection.'));
  if(!preview&&item&&character===item.character&&(item.kind==='avatar'?s.avatars:s.equipped)[character]!==item.id)
   button(panel,t('ألعب بها الآن|Jetzt auswählen|Use now'),()=>{const latest=state();(item.kind==='avatar'?latest.avatars:latest.equipped)[character]=item.id;if(save(latest))close()},'primary')
 }else{
  const available=free(s,a.character);
  if(available.length)button(panel,t('أختار شخصية مجانية|Gratisfigur wählen|Choose a free character'),()=>picker(id,a.character),'primary');
  else button(panel,t('أستلم @ ريشة إضافية|@ weitere Federn holen|Collect @ extra feathers').replace('@',n(value)),()=>{if(redeem(id,'cash'))celebrate(id,false)},'primary');
  el(panel,'small','',t((window.HUDHUDPlayer.address("تجد الهدية لاحقاً في ركن اللاعب ← أوسمتي.","تجدين الهدية لاحقاً في ركن اللاعب ← أوسمتي.")+"|Später unter Spielerecke → Meine Medaillen.|Find it later in Player corner → My medals.")))
 }
 if(preview)button(panel,t('أجرّب وساماً آخر|Andere Medaille|Try another medal'),()=>celebrate(ids[(ids.indexOf(id)+1)%ids.length],true));
 button(panel,t(fresh?(a.gift?'متابعة|Weiter|Continue':'لاحقاً|Später|Later'):title),fresh?close:gallery);
 if(!preview&&!a.seen){a.seen=true;save(s)}
}
function picker(id,who){
 reset();el(panel,'h2','',t((window.HUDHUDPlayer.address("اختر هديّتك","اختاري هديّتك")+"|Geschenk auswählen|Choose your gift")));
 el(panel,'p','',t('شخصية واحدة مجاناً. لن يتغيّر مظهرك تلقائياً.|Eine Figur gratis. Dein Aussehen bleibt vorerst gleich.|One free character. Your current look won’t change.'));
 const grid=el(panel,'div','pick-grid'),choices=free(state(),who);
 let selected;
 const confirm=button(panel,t('أضيفها إلى مجموعتي|Zur Sammlung hinzufügen|Add to my collection'),()=>{
  if(!selected)return;
  redeem(id,selected);celebrate(id,false)
 },'primary');confirm.disabled=true;
 choices.forEach(item=>{
  const b=button(grid,'',()=>{selected=item.id;confirm.disabled=false;for(const opt of grid.children)opt.setAttribute('aria-pressed',String(opt===b))});
  b.setAttribute('aria-pressed','false');portrait(b,item);el(b,'span','',t('شخصية|Figur|Character')+' '+n(item.index+1))
 });
 button(panel,t('رجوع|Zurück|Back'),()=>celebrate(id,true))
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
for(const event of ['hudhud:profile-ready','hudhud:resume'])window.addEventListener(event,e=>{setProfile(e.detail?.language,e.detail?.character);check();schedule()});
window.addEventListener('hudhud:language-change',e=>setProfile(e.detail?.language));
window.addEventListener('load',()=>{
 setProfile(new URLSearchParams(location.search).get('lang')||document.documentElement.lang);
 if(preview){celebrate('home',true);return}
 check();store.updateCount();if(window.HUDHUDWorld?.getState().active)schedule()
},{once:true});
})();

