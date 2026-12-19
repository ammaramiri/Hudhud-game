const path=new URL('Hudhud55.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil(caches.open(path).then(c=>c.add(path)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate')return;
 const url=new URL(event.request.url);url.search=url.hash='';
 if(![path,self.registration.scope,self.registration.scope+'index.html'].includes(url.href))return;
 event.respondWith(fetch(event.request).catch(()=>caches.match(path)))
});
