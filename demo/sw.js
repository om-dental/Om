const C="om3-demo-v2",F=["./","index.html","config.js","manifest.json","icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).catch(()=>{}));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("om3-demo")&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  if(e.request.mode==="navigate"){const net=fetch(new Request(u.href,{cache:"no-cache"})).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(C).then(x=>Promise.all([x.put("index.html",c.clone()),x.put("./",c)]))}return r});
    e.waitUntil(net.then(()=>{},()=>{}));e.respondWith(caches.match("index.html").then(r=>r||caches.match("./")).then(r=>r||net).catch(()=>net).catch(()=>caches.match("index.html")).then(r=>r||Response.error()));return}
  const q=new Request(e.request,{cache:"no-cache"});
  e.respondWith(fetch(q).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())))});
