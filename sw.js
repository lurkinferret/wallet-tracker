/* WAX Tracker service worker: opens the app instantly and offline. Balances come from the app's own saved cache. */
const CACHE='wax-tracker-shell-2026.12.18-gdex1';
const SHELL=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','adapters/example-adapter.js'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url); if(url.origin!==self.location.origin) return; /* node and price requests go straight to the network */
  if(req.mode==='navigate'||(req.headers.get('accept')||'').includes('text/html')){
    e.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      try{
        const res=await Promise.race([fetch(req),new Promise((_,rej)=>setTimeout(()=>rej(new Error('slow')),4000))]);
        if(res&&res.ok) cache.put('index.html',res.clone());
        return res;
      }catch(err){ return (await cache.match('index.html'))||(await cache.match('./'))||Response.error(); }
    })());
    return;
  }
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE), hit=await cache.match(req);
    const net=fetch(req).then(res=>{ if(res&&res.ok) cache.put(req,res.clone()); return res; }).catch(()=>null);
    return hit||(await net)||Response.error();
  })());
});
