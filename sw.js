/* Guarda la página y las librerías de Firebase para poder abrir la app sin internet */
const C='granja-v4';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  if(u.origin!==location.origin&&u.hostname!=='www.gstatic.com')return;
  e.respondWith(
    fetch(r).then(res=>{
      if(res&&res.status===200){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}
      return res;
    }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./')))
  );
});
