// Oak Street Auction Night: keeps the page working without internet.
// The page and its data load fresh when online; when offline, the last saved copy is used.
const C="osa-auction-v2";
const PRE=["./","../assets/ncaa/teams.json","/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>c.add(new Request(u,{cache:"reload"})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("osa-auction-")&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url),same=u.origin===location.origin;
  // Page and data: try the network first so updates land, fall back to the saved copy.
  if(r.mode==="navigate"||(same&&/\.(html|json|js)$|\/$/.test(u.pathname))){
    e.respondWith(fetch(r.url,{cache:"no-cache",credentials:"same-origin"}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r.mode==="navigate"?"./":r,cp))}return res})
      .catch(()=>caches.match(r.mode==="navigate"?"./":r,{ignoreSearch:true}).then(m=>m||caches.match("./"))));return}
  // Fonts and pictures: use the saved copy right away, refresh it in the background.
  e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok||res.type==="opaque")c.put(r,res.clone());return res}).catch(()=>m);return m||net})));
});
