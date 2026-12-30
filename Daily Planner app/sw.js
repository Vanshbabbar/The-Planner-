const C='planner-v3',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('planner-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* open the saved copy at once, then fetch a newer one for next time */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  const cache=caches.open(C),saved=cache.then(c=>c.match(e.request,{ignoreSearch:true}));
  const fresh=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(r.ok){const copy=r.clone(),c=await cache;await c.put(e.request,copy)}return r});
  e.respondWith(saved.then(s=>s||fresh));
  e.waitUntil(fresh.catch(()=>{}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():self.clients.openWindow('./')))});
