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
function use(name,run,cancel,lang=document.documentElement.lang){
 if(ready.has(name))return run();
 if(active)return;
 const t=s=>s.split('|')[{ar:0,de:1,en:2}[lang]??0], d=document.createElement('dialog');
 active=d;d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;
 d.style='background:#fff8e9;color:#144d41;border:0;border-radius:20px;text-align:center;padding:22px;max-width:85vw;font:600 18px system-ui';
 const label=document.createElement('p');label.role='status';
 function button(title,fn){const b=document.createElement('button');b.type='button';b.textContent=t(title);b.style='background:#12645b;color:white;border:0;border-radius:12px;padding:12px 20px;margin:6px;font:inherit';b.onclick=fn;d.append(b);return b}
 d.append(label);document.body.append(d);
 const retry=button((window.HUDHUDPlayer.address("حاول مجدداً","حاولي مجدداً")+"|Erneut versuchen|Try again"),start);
 function end(){active=null;d.close();d.remove()}
 function close(){end();cancel?.()}
 button('رجوع|Zurück|Back',close);d.oncancel=e=>{e.preventDefault();close()};
 function start(){
  retry.hidden=true;
  label.textContent=t('جارٍ التحميل…|Wird geladen…|Loading…');
  const timer=setTimeout(()=>{if(active===d&&!d.open)d.showModal()},160);
  load(name).then(()=>{clearTimeout(timer);if(active===d){end();run()}},()=>{
    clearTimeout(timer);if(active!==d)return;
    label.textContent=t((window.HUDHUDPlayer.address("تعذّر التحميل. تحقّق من الاتصال.","تعذّر التحميل. تحقّقي من الاتصال.")+"|Verbindung prüfen und erneut versuchen.|Check your connection and try again."));
    retry.hidden=false;if(!d.open)d.showModal()
  })
 }
 start()
}
window.HUDHUDResources={load,use,ready:k=>ready.has(k)};
})();

if('serviceWorker' in navigator&&window.isSecureContext&&location.protocol!=='file:'){
 window.addEventListener('load',()=>navigator.serviceWorker.register('./reader55-sw.js',{updateViaCache:'none'}).catch(()=>{}),{once:true});
}
