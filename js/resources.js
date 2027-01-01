(()=>{
'use strict';
const version=document.querySelector('meta[name="hudhud-version"]').content;
const pending=new Map(), ready=new Set();
function file(path,validate=()=>true){
 if(pending.has(path))return pending.get(path);
 const css=path.endsWith('.css'), tag=document.createElement(css?'link':'script');
 const src=new URL(path+window.HHAssetQuery,document.baseURI).href;
 if(css){tag.rel='stylesheet';tag.href=src}else tag.src=src;
 const task=new Promise((ok,fail)=>{
   tag.onload=()=>validate()?ok():fail(new Error(path));
   tag.onerror=()=>fail(new Error(path));
   document.head.append(tag);
 }).catch(err=>{pending.delete(path);tag.remove();throw err});
 pending.set(path,task);return task
}
const files=(dir,items)=>Promise.all(items.map(k=>file(dir+'/'+k+'.'+dir)));
const groups={
 quran:()=>file('assets/mushaf/text.js',()=>window.HHMushafData?.n?.length===114&&window.HHMushafData.v?.length>=6236),
 world:()=>Promise.all([files('css',['neighborhood-hubs','n02']),file('js/n02.js').then(()=>file('js/neighborhood-hubs.js'))]),
 mosque:()=>Promise.all([files('css',['m09','m10','m11']),files('js',['m09','m10','m11','m12','m13','m14','m15']).then(()=>file('js/m09-hall.js'))])
};
function load(name){
 if(!pending.has(name))pending.set(name,groups[name]().then(()=>{ready.add(name)}).catch(e=>{pending.delete(name);throw e}));
 return pending.get(name)
}
let active;
function leaveScene(){active?.dismiss()}
function sceneLoad(group,task,lang){
 if(active)leaveScene();
 use(group,null,null,lang,task)
}
function use(name,run,cancel,lang=document.documentElement.lang,task=null){
 if(active){
  if(active.sceneTask&&!active.next)active.next=()=>use(name,run,cancel,lang);
  return
 }
 if(!task&&ready.has(name))return run();
 const t=s=>s.split('|')[{ar:0,de:1,en:2}[lang]??0], d=document.createElement('dialog');
 active=d;d.dismiss=end;d.sceneTask=!!task;d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;
 d.style='background:#fff8e9;color:#144d41;border:0;border-radius:20px;text-align:center;padding:22px;max-width:85vw;font:600 18px system-ui';
 const label=document.createElement('p');label.role='status';
 function button(title,fn){const b=document.createElement('button');b.type='button';b.textContent=t(title);b.style='background:#12645b;color:white;border:0;border-radius:12px;padding:12px 20px;margin:6px;font:inherit';b.onclick=fn;d.append(b);return b}
 d.append(label);document.body.append(d);
 const retry=button((window.HUDHUDPlayer.address("حاول مجدداً","حاولي مجدداً")+"|Erneut versuchen|Try again"),start);
 function end(){if(active!==d)return;active=null;if(d.open)d.close();d.remove()}
 function close(){end();cancel?.()}
 button('رجوع|Zurück|Back',close);d.oncancel=e=>{e.preventDefault();close()};
 let loading=false;
 function start(){
  if(loading||active!==d)return;loading=true;
  retry.hidden=true;
  label.textContent=t('جارٍ التحميل…|Wird geladen…|Loading…');
  const timer=setTimeout(()=>{if(active===d&&!d.open)d.showModal()},160);
  Promise.resolve().then(()=>task?task():load(name)).then(()=>{
    clearTimeout(timer);
    if(active===d){end();if(task)d.next?.();else run()}
  },()=>{
    loading=false;
    clearTimeout(timer);if(active!==d)return;
    label.textContent=t((window.HUDHUDPlayer.address("تعذّر التحميل. تحقّق من الاتصال.","تعذّر التحميل. تحقّقي من الاتصال.")+"|Verbindung prüfen und erneut versuchen.|Check your connection and try again."));
    retry.hidden=false;if(!d.open)d.showModal()
  })
 }
 start()
}
// Match the reader's Al-Husary store (reciter index zero). Never wait forever
// on a blocked database, or transfer an ayah before checking the local clip.
function cachedClip(s,a){
 return new Promise(resolve=>{
  let db,done=false;
  const timer=setTimeout(()=>finish(),4000);
  function finish(blob){
   if(done)return;
   done=true;clearTimeout(timer);db?.close();
   resolve(blob instanceof Blob&&blob.size>0?blob:null)
  }
  try{
   const req=indexedDB.open('hud-hud-mushaf55',1);
   req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('surahs'))req.result.createObjectStore('surahs')};
   req.onerror=req.onblocked=()=>finish();
   req.onsuccess=()=>{
    db=req.result;
    if(done){db.close();return}
    try{
     const q=db.transaction('surahs','readonly').objectStore('surahs').get('0-'+s);
     q.onsuccess=()=>finish(q.result?.clips?.[a-1]);q.onerror=()=>finish()
    }catch{finish()}
   }
  }catch{finish()}
 })
}
function recitation(audio,dialog){
 let generation=0,url=null;
 function stop(){
  generation++;audio.onended=audio.onerror=null;audio.pause();audio.removeAttribute('src');audio.load();
  if(url){URL.revokeObjectURL(url);url=null}
 }
 async function play(s,a,ended,failed){
  stop();const token=generation;
  const live=()=>token===generation&&dialog.open;
  const finish=fn=>{if(live()){stop();fn()}};
  try{
   const blob=await cachedClip(s,a);
   if(!live())return;
   if(!blob&&navigator.onLine===false){finish(failed);return}
   const pad=n=>String(n).padStart(3,'0');
   audio.onended=()=>finish(ended);audio.onerror=()=>finish(failed);
   audio.src=blob?(url=URL.createObjectURL(blob)):'https://everyayah.com/data/Husary_64kbps/'+pad(s)+pad(a)+'.mp3';
   await audio.play()
  }catch{finish(failed)}
 }
 return {play,stop}
}
window.HUDHUDResources={load,use,sceneLoad,leaveScene,recitation,ready:k=>ready.has(k)};
})();

if('serviceWorker' in navigator&&window.isSecureContext&&location.protocol!=='file:'){
 window.addEventListener('load',()=>navigator.serviceWorker.register('./reader55-sw.js',{updateViaCache:'none'}).catch(()=>{}),{once:true});
}
