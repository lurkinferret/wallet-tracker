/* Ferret Deck service worker (formerly WAX Tracker): opens the app instantly and offline. Balances come from the app's own saved cache; node, market and price requests are never cached here.
   Each saved app file carries the time it was fetched (x-wt-fetched-at), and the page can ask for those times to show how fresh the app files are. */
const CACHE='wax-tracker-shell-2026.12.21-e1';
function stamp(res){ return res.blob().then(b=>{ const h=new Headers(res.headers); h.set('x-wt-fetched-at',String(Date.now())); return new Response(b,{status:res.status,statusText:res.statusText,headers:h}); }); }
const SHELL=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png','adapters/example-adapter.js'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>fetch(u,{cache:'no-store'}).then(r=>r&&r.ok?stamp(r).then(x=>c.put(u,x)):null).catch(()=>{})))).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url); if(url.origin!==self.location.origin) return; /* node and price requests go straight to the network */
  if(req.mode==='navigate'||(req.headers.get('accept')||'').includes('text/html')){
    e.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      try{
        const res=await Promise.race([fetch(req),new Promise((_,rej)=>setTimeout(()=>rej(new Error('slow')),4000))]);
        if(res&&res.ok) stamp(res.clone()).then(x=>cache.put('index.html',x)).catch(()=>{});
        return res;
      }catch(err){ return (await cache.match('index.html'))||(await cache.match('./'))||Response.error(); }
    })());
    return;
  }
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE), hit=await cache.match(req);
    const net=fetch(req).then(res=>{ if(res&&res.ok) stamp(res.clone()).then(x=>cache.put(req,x)).catch(()=>{}); return res; }).catch(()=>null);
    return hit||(await net)||Response.error();
  })());
});
self.addEventListener('message',e=>{ const d=e.data||{}; if(d.type!=='wt-cache-info') return; const port=e.ports&&e.ports[0]; if(!port) return;
  e.waitUntil(caches.open(CACHE).then(c=>c.keys().then(ks=>Promise.all(ks.map(k=>c.match(k).then(r=>({url:k.url,at:Number(r&&r.headers.get('x-wt-fetched-at'))||0})))))).then(items=>port.postMessage({cache:CACHE,items})).catch(()=>port.postMessage({cache:CACHE,items:[]}))); });
