// PediatricLS - offline cache. Pagina: rete prima (max 3 s), poi copia salvata. Altri file: copia salvata, aggiornata in sottofondo.
const C='pediatricls-v7';const F=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){
  e.respondWith(caches.open(C).then(c=>{
   const net=fetch(r,{cache:'no-store'}).then(n=>{if(n&&n.ok){c.put('./index.html',n.clone())}return n});
   const late=new Promise(res=>setTimeout(()=>res(null),3000));
   return Promise.race([net.catch(()=>null),late]).then(n=>n||c.match('./index.html').then(h=>h||net));
  }));return}
 e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
  const net=fetch(r).then(n=>{if(n&&n.ok)c.put(r,n.clone());return n}).catch(()=>hit);
  return hit||net;})))});
