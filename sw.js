const u=self.registration.scope,c=caches.open(u);
self.oninstall=e=>e.waitUntil(c.then(s=>s.add(new Request(u,{cache:self.registration.active?'reload':'default',redirect:'error'}))).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(clients.claim());
self.onfetch=e=>{
 const r=e.request;
 if(r.method==='GET'&&r.mode==='navigate'&&[u,u+'index.html'].includes(r.url.split(/[?#]/)[0]))
  e.respondWith(c.then(s=>s.match(u)).then(x=>x||fetch(u)))
};
