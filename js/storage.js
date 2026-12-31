(()=>{
'use strict';
const known=/^(?:hudhud-place-v1-[a-zA-Z0-9]{2,36}|hudhud-(?:[a-z][0-9]{2}|home-profile|home-settings|mobile-world|plant-chapter|aq01|bird|sky|medals|practice|challenges|completions|map-help|wake|mushaf-place)-v[12]|hh(?:55-listen|-reflect-59|-reflect-medal|-intent61|-inquiry60|-signs-hafs58|-tajwid-hafs56|-story6[2-5]))$/;
const keys=()=>Object.keys(localStorage).filter(k=>known.test(k)).sort();
let restoring=false;
const record=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const requireValid=x=>{if(!x)throw Error('Invalid HUDHUD save')};
// One-way compatibility for existing devices and schema-1 backups.
const legacy='hudhud-wardrobe-v1',medalKey='hudhud-medals-v1';
function medalsFrom(raw){
 const value=JSON.parse(raw||'{}');
 requireValid(record(value)&&record(value.awards??{}));
 const awards={};
 for(const [id,a] of Object.entries(value.awards||{})){
   if(!/^[a-z][a-z0-9-]*$/i.test(id)||!record(a))continue;
   awards[id]={total:Number.isSafeInteger(a.total)&&a.total>=0?a.total:0,seen:a.seen!==false};
 }
 return {awards};
}
function medals(){
 try{return medalsFrom(localStorage.getItem(medalKey)||localStorage.getItem(legacy))}
 catch{return {awards:{}}}
}
function migrate(){
 try{
   const raw=localStorage.getItem(legacy);
   if(raw===null)return;
   const next=JSON.stringify(medalsFrom(localStorage.getItem(medalKey)||raw));
   localStorage.setItem(medalKey,next);
   if(localStorage.getItem(medalKey)===next)localStorage.removeItem(legacy);
 }catch{} // Keep the original if storage is unavailable or the write failed.
}
migrate();
function check(k,v){
 requireValid(known.test(k)&&typeof v==='string'&&v.length<1000000);
 if(k==='hudhud-map-help-v1'){requireValid(v==='seen');return}
 const val=JSON.parse(v,(name,x)=>{requireValid(!['__proto__','prototype','constructor'].includes(name));return x});
 if(/^hh-story|^hh-reflect-medal|mushaf-place/.test(k))requireValid(Number.isInteger(val)&&val>=0&&val<=6236);
 else if(/^hh-(intent|reflect-59|inquiry)/.test(k))requireValid(Array.isArray(val)&&val.every(Number.isInteger));
 else requireValid(record(val));
 if(k.startsWith('hudhud-place-v1-'))requireValid(Number.isInteger(val.at)&&val.at>=0&&val.at<100&&record(val.data));
 if(k==='hudhud-practice-v1')requireValid(record(val)&&Object.keys(val).every(id=>['m15','l05'].includes(id)&&val[id]===true));
 if(k==='hudhud-home-profile-v1'){
   requireValid(typeof val.name==='string'&&val.name.length<100&&['boy','girl'].includes(val.character)&&['ar','de','en'].includes(val.language));
 }
 if(k==='hudhud-mobile-world-v1')requireValid(typeof val.scene==='string'&&/^[a-zA-Z0-9-]+$/.test(val.scene)&&Array.isArray(val.position)&&val.position.length===2&&val.position.every(Number.isFinite)&&Array.isArray(val.completedSteps));
}
function pack(){
 const items=Object.fromEntries(keys().map(k=>[k,localStorage.getItem(k)]));
 if(!items[medalKey]&&localStorage.getItem(legacy))items[medalKey]=JSON.stringify(medalsFrom(localStorage.getItem(legacy)));
 return {format:'HUDHUD',schema:1,date:new Date().toISOString(),items}}
function validate(data){
 requireValid(record(data)&&data.format==='HUDHUD'&&data.schema===1&&record(data.items)&&Object.keys(data.items).length>0);
 const items=data.items;
 if(Object.hasOwn(items,legacy)||Object.hasOwn(items,medalKey)){
   const raw=items[medalKey]??items[legacy];
   requireValid(typeof raw==='string'&&raw.length<1000000);
   items[medalKey]=JSON.stringify(medalsFrom(raw));
   delete items[legacy];
 }
 for(const [k,v] of Object.entries(items))check(k,v)
}
function restore(data){
 validate(data);
 const before=pack().items;
 function replace(items){for(const k of keys())localStorage.removeItem(k);for(const [k,v] of Object.entries(items))localStorage.setItem(k,v)}
 restoring=true;
 try{replace(data.items);localStorage.removeItem(legacy)}catch(e){try{replace(before)}finally{restoring=false}throw e}
}
const store=window.HUDHUDStore={medals,keys,export:pack,import:restore,get restoring(){return restoring},
 get(k,def=null){try{if(known.test(k))return localStorage.getItem(k)??def}catch{}return def},
 set(k,v){try{if(!known.test(k)||restoring)return false;localStorage.setItem(k,v);return true}catch{return false}}
};
const t=s=>s.split('|')[{ar:0,de:1,en:2}[document.documentElement.lang]??0];
const dlg=document.getElementById('world-settings'), row=document.createElement('div'), stat=document.createElement('p');
row.style='display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0';
stat.role='status';stat.style='grid-column:1/-1;font-size:15px;margin:0';
dlg.querySelector('#world-home').before(row);
function button(fn){const b=document.createElement('button');b.type='button';b.className='secondary';b.onclick=fn;row.append(b);return b}
function download(){
 const data=pack();validate(data);
 const a=document.createElement('a');a.download='Hudhud-'+data.date.replace(/[:.]/g,'-')+'.json';
 a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
const save=button(()=>{try{download();stat.textContent=t((window.HUDHUDPlayer.address("احفظ الملف في مكان خاص، فهو يتضمّن اسم اللاعب.","احفظي الملف في مكان خاص، فهو يتضمّن اسم اللاعب.")+"|Datei privat aufbewahren. Sie enthält den Spielernamen.|Keep this file private. It contains the player name."))}catch{stat.textContent=t('تعذّر إنشاء النسخة.|Sicherung fehlgeschlagen.|Could not create backup.')}});
const input=document.createElement('input');input.type='file';input.accept='.json,application/json';input.hidden=true;
const load=button(()=>input.click());row.append(input,stat);
input.onchange=async()=>{
 const file=input.files[0];if(!file)return;
 input.value='';
 try{
  requireValid(file.size<5000000);
  const data=JSON.parse(await file.text());validate(data);
  const profile=JSON.parse(data.items['hudhud-home-profile-v1']||'{}');
  if(!confirm((profile.name||'HUDHUD')+'\n'+t((window.HUDHUDPlayer.address("ستستبدل هذه النسخة تقدّم هدهد على الجهاز. احفظ تقدّمك الحالي أولاً. هل تريد المتابعة؟","ستستبدل هذه النسخة تقدّم هدهد على الجهاز. احفظي تقدّمك الحالي أولاً. هل تريدين المتابعة؟")+"|Diese Sicherung ersetzt deinen Spielstand. Sichere ihn vorher. Fortfahren?|This replaces your current HUDHUD progress. Save it first. Continue?"))))return;
  restore(data);location.reload()
 }catch{stat.textContent=t((window.HUDHUDPlayer.address("تعذّرت الاستعادة. تحقّق من الملف والمساحة المتاحة.","تعذّرت الاستعادة. تحقّقي من الملف والمساحة المتاحة.")+"|Datei und Speicherplatz prüfen.|Restore failed. Check the file and available space."))}
};
function labels(){save.textContent=t('تصدير تقدّمي|Spielstand sichern|Export progress');load.textContent=t('استعادة تقدّمي|Spielstand laden|Restore progress');stat.textContent=''}
new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});labels();
})();
