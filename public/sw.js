// Same-origin files: serve from cache instantly and refresh in the background; works offline after the first visit.
// Everything on other domains (APIs, fonts, video) and Netlify functions go straight to the network.
const V="1.0.0",C="app-"+V;
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["/"])).catch(()=>{})));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith("app-")).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("message",e=>{if(e.data==="skip")self.skipWaiting()});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||u.origin!==location.origin||u.pathname.startsWith("/.netlify/")||u.pathname.startsWith("/api/"))return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:true}),net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>hit||(r.mode==="navigate"?c.match("/"):undefined));return hit||net}))});
