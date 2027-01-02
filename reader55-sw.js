'use strict';
const base=self.registration.scope, VERSION='0.46.15',prefix='hudhud-shell:'+base+':', cacheName=prefix+VERSION;
const url=k=>new URL(k,base).href;
const reader=url('Hudhud55.html');
const shell=["assets/mushaf/text.js?v=0.46.15","css/touch.css?v=0.46.15","js/touch.js?v=0.46.15","assets/mushaf/scheherazade.woff2","js/place.js?v=0.46.15", "css/opening.css?v=0.46.15", "css/mobile.css?v=0.46.15", "css/plant.css?v=0.46.15", "css/watering.css?v=0.46.15", "css/plant-chapter.css?v=0.46.15", "css/bird.css?v=0.46.15", "css/sky.css?v=0.46.15", "css/map-layout.css?v=0.46.15", "css/g04.css?v=0.46.15", "css/g01.css?v=0.46.15", "css/m04.css?v=0.46.15", "css/mosque.css?v=0.46.15", "css/tablet-layout.css?v=0.46.15", "css/l05.css?v=0.46.15", "css/q13.css?v=0.46.15", "css/s03.css?v=0.46.15", "css/progress.css?v=0.46.15", "css/p08.css?v=0.46.15", "css/stage-fit.css?v=0.46.15", "css/l04.css?v=0.46.15", "css/player-corner.css?v=0.46.15", "css/prayer-lessons.css?v=0.46.15", "css/bathroom-clean.css?v=0.46.15", "css/m06.css?v=0.46.15", "css/review.css?v=0.46.15", "css/adha-sharing.css?v=0.46.15", "css/h12.css?v=0.46.15", "css/h01.css?v=0.46.15", "css/h03.css?v=0.46.15", "css/parents.css?v=0.46.15", "css/h19.css?v=0.46.15", "css/speech.css?v=0.46.15", "css/awards.css?v=0.46.15", "css/library.css?v=0.46.15", "css/l01.css?v=0.46.15", "css/unified.css?v=0.46.15", "js/storage.js?v=0.46.15", "js/resources.js?v=0.46.15", "js/finish-card.js?v=0.46.15", "css/l02.css?v=0.46.15", "css/l03.css?v=0.46.15", "css/shahada.css?v=0.46.15", "css/pillars.css?v=0.46.15", "css/l06.css?v=0.46.15", "assets/HUDHUD_HOME_LOGO_CUTOUT_v001.webp?v=0.46.15", "assets/HUDHUD_HOME_BOY_CUTOUT_v001.webp?v=0.46.15", "assets/HUDHUD_HOME_GIRL_CUTOUT_v001.webp?v=0.46.15", "js/home.js?v=0.46.15", "js/opening.js?v=0.46.15", "js/watering.js?v=0.46.15", "js/plant-chapter.js?v=0.46.15", "js/bird.js?v=0.46.15", "js/sky.js?v=0.46.15", "js/g04.js?v=0.46.15", "js/g01.js?v=0.46.15", "js/m31.js?v=0.46.15", "js/m04.js?v=0.46.15", "js/world-navigation.js?v=0.46.15", "js/speech.js?v=0.46.15", "js/h19.js?v=0.46.15", "js/parents.js?v=0.46.15", "js/h03.js?v=0.46.15", "js/h01.js?v=0.46.15", "js/h07.js?v=0.46.15", "js/h06.js?v=0.46.15", "js/challenges.js?v=0.46.15", "js/l04.js?v=0.46.15", "js/l05.js?v=0.46.15", "js/player-character.js?v=0.46.15", "js/q13.js?v=0.46.15", "js/s03.js?v=0.46.15", "js/p08.js?v=0.46.15", "js/h12.js?v=0.46.15", "js/h11.js?v=0.46.15", "js/m33.js?v=0.46.15", "js/m34.js?v=0.46.15", "js/progress.js?v=0.46.15", "js/rewards.js?v=0.46.15", "js/prayer-lessons.js?v=0.46.15", "js/bathroom.js?v=0.46.15", "js/bathroom-clean.js?v=0.46.15", "js/personal-hygiene.js?v=0.46.15", "js/m06.js?v=0.46.15", "js/m08.js?v=0.46.15", "js/m35.js?v=0.46.15", "js/prayer-review.js?v=0.46.15", "js/ramadan-welcome.js?v=0.46.15", "js/ramadan-fast.js?v=0.46.15", "js/ramadan-motion.js?v=0.46.15", "js/ramadan-breaks.js?v=0.46.15", "js/ramadan-exemptions.js?v=0.46.15", "js/ramadan-day.js?v=0.46.15", "js/eid-fitr-zakat.js?v=0.46.15", "js/eid-fitr-morning.js?v=0.46.15", "js/hajj-preparation.js?v=0.46.15", "js/hajj-journey.js?v=0.46.15", "js/hajj-order.js?v=0.46.15", "js/eid-adha-morning.js?v=0.46.15", "js/adha-sharing.js?v=0.46.15", "js/ramadan.js?v=0.46.15", "js/m05.js?v=0.46.15", "js/m01.js?v=0.46.15", "js/library.js?v=0.46.15", "js/world.js?v=0.46.15", "js/sfx.js?v=0.46.15", "js/h21.js?v=0.46.15", "js/h22.js?v=0.46.15", "js/h23.js?v=0.46.15", "js/awards.js?v=0.46.15", "js/l01.js?v=0.46.15", "js/l02.js?v=0.46.15", "js/l03.js?v=0.46.15", "js/shahada.js?v=0.46.15", "js/pillars.js?v=0.46.15", "js/l06.js?v=0.46.15", "js/l07.js?v=0.46.15", "js/l08.js?v=0.46.15", "js/l09.js?v=0.46.15", "js/l11.js?v=0.46.15", "js/mushaf.js?v=0.46.15", "js/tajwid.js?v=0.46.15", "js/signs.js?v=0.46.15", "js/l12.js?v=0.46.15", "js/l13.js?v=0.46.15", "js/l15.js?v=0.46.15", "js/l16.js?v=0.46.15", "js/l17.js?v=0.46.15", "js/l18.js?v=0.46.15", "js/l19.js?v=0.46.15", "js/l20.js?v=0.46.15", "js/l21.js?v=0.46.15", "index.html", "manifest.webmanifest", "hudhud-192.png", "hudhud-512.png", "assets/fonts/BalooBhaijaan2.woff2", "assets/HUDHUD_HOME_COURTYARD_v001.webp", "assets/HUDHUD_OPENING_PLAYFUL_COURTYARD_v001.webp"].map(url);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 const todo=shell.slice();
 async function work(){
  while(todo.length){
   const key=todo.pop();
   const response=await fetch(key,{cache:key===url('index.html')?'no-cache':'force-cache'});
   if(!response.ok||response.redirected)throw Error(key);
   if(key===url('index.html')&&!(await response.clone().text()).includes('name="hudhud-version" content="'+VERSION+'"'))throw Error('release mismatch');
   await cache.put(key,response)
  }
 }
 await Promise.all(Array.from({length:5},work));
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('message',e=>{
 if(e.data==='reader55')e.waitUntil(caches.open(reader).then(c=>c.add(reader)))
});
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||!req.url.startsWith(base)||req.headers.has('range'))return;
 const clean=new URL(req.url);clean.search='';clean.hash='';
 const main=clean.href===base||clean.href===url('index.html');
 const book=clean.href===reader;
 if(!main&&!book&&!shell.includes(req.url)&&!/^((assets|js|css)\/)/.test(req.url.slice(base.length)))return;
 e.respondWith((async()=>{
  const cache=await caches.open(book?reader:cacheName);
  const key=main?url('index.html'):book?reader:req.url;
  if(!main&&!book&&req.url.includes('?v='+VERSION)){
   const hit=await cache.match(key);if(hit)return hit
  }
  let response;
  try{response=await fetch(req,main?{cache:'no-cache'}:{})}catch{}
  if(response?.ok&&!response.redirected){
   if(!main&&response.status===200)await cache.put(key,response.clone()).catch(()=>{});
   return response
  }
  return (await cache.match(key))||response||Response.error()
 })())
});
