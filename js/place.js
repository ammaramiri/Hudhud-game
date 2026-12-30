// A checkpoint contains a screen and its branch inputs, never a reward or a solved UI.
(() => {
 'use strict';
 const key=id=>'hudhud-place-v1-'+id;
 const done=id=>!!window.HUDHUDProgress?.isCompleted(id);
 function clear(id){try{localStorage.removeItem(key(id))}catch{}}
 function get(id,max){
   if(done(id))return null;
   try{
     const v=JSON.parse(localStorage.getItem(key(id)));
     return Number.isInteger(v?.at)&&v.at>=0&&v.at<=max?v:null;
   }catch{return null}
 }
 function put(id,at,data={}){
   if(done(id))return;
   try{localStorage.setItem(key(id),JSON.stringify({at,data}))}catch{}
 }
 const attached=new WeakMap();
 function restart(d,lang,fn){
   if(!d)return;
   attached.get(d)?.();
   const b=document.createElement('button');
   b.type='button'; b.className='hh-start-over';
   b.textContent=({ar:'من البداية',de:'Von vorn',en:'Restart'})[lang]||'Restart';
   const mount=()=>{
     if(d.contains(b)&&!b.classList.contains('hh-no-head'))return;
     const h=d.querySelector('header,.fhead,.share-head,.top,.hud-head,.g01-header,.g04-header');
     if(b.parentNode!==(h||d))(h||d).append(b);
     b.classList.toggle('hh-no-head',!h);
   };
   const observer=new MutationObserver(mount);
   function dispose(){observer.disconnect();b.remove();attached.delete(d);d.removeEventListener('close',dispose)}
   b.onclick=()=>{dispose();fn()};
   d.addEventListener('close',dispose);
   attached.set(d,dispose);
   observer.observe(d,{childList:true,subtree:true});mount();
 }
 window.HHPlace={get,put,clear,done,restart};
 addEventListener('hudhud:completion',e=>clear(e.detail.id));
 const style=document.createElement('style');
 style.textContent='dialog button.hh-start-over{display:inline-flex!important;align-items:center;justify-content:center;flex:0 0 auto;min-height:34px!important;min-width:0!important;width:auto!important;padding:4px 7px!important;font:600 13px/1.2 system-ui!important;color:#21544e!important;background:#fff9eb!important;border:1px solid #aa9363!important;border-radius:12px;white-space:nowrap}dialog button.hh-no-head{position:absolute;inset:auto 6px 6px auto;z-index:40}';
 document.head.append(style);
 let leaving=false,armed=false;
 function arm(){
   if(leaving)return;
   try{
     if(!history.state?.hhBack)history.pushState({...history.state,hhBack:true},'',location.href);
     armed=true;
   }catch{}
 }
 function exitPrompt(){
   const lang=document.documentElement.lang;
   const [q,no,yes]=({ar:['هل تريد الخروج من اللعبة؟','أبقى','خروج'],de:['Möchtest du das Spiel verlassen?','Bleiben','Beenden'],en:['Leave the game?','Stay','Exit']})[lang]||['Leave the game?','Stay','Exit'];
   const d=document.createElement('dialog');d.id='hh-exit';d.style.cssText='max-width:90vw;padding:22px;border:0;border-radius:20px;text-align:center;background:#fff9eb;color:#25443c';
   const h=document.createElement('h2');h.textContent=q;d.append(h);d.setAttribute('aria-label',q);
   for(const text of [no,yes]){
     const b=document.createElement('button');b.textContent=text;b.style.cssText='padding:12px 19px;margin:6px;border-radius:12px;background:#16675d;color:white;border:0;font:inherit';
     b.onclick=()=>{d.close();if(text===yes){
       const app=window.Capacitor?.Plugins?.App;
       if(app?.exitApp)return app.exitApp();
       leaving=true;
       if(history.length>2)history.go(-2);
       else {document.getElementById('world-home')?.click();leaving=false;armed=false}
     }};d.append(b);
   }
   d.onclose=()=>d.remove();document.body.append(d);d.showModal();
 }
 function back(){
   const d=document.activeElement?.closest('dialog[open]')||[...document.querySelectorAll('dialog[open]')].at(-1);
   if(d){
     const cancel=new Event('cancel',{cancelable:true});
     if(d.dispatchEvent(cancel)&&d.open)d.close();
     return true;
   }
   const s=window.HUDHUDWorld?.getState();
   if(!s?.active)return false;
   if(s.scene==='world')exitPrompt();
   else document.getElementById('world-return')?.click();
   return true;
 }
 window.HUDHUDBack={back};
 addEventListener('hudhud:profile-ready',arm);
 addEventListener('hudhud:resume',arm);
 addEventListener('popstate',()=>{if(!armed||leaving)return;arm();back()});
 addEventListener('pageshow',e=>{if(e.persisted){leaving=false;arm()}});
 addEventListener('DOMContentLoaded',()=>window.Capacitor?.Plugins?.App?.addListener?.('backButton',back));
})();
