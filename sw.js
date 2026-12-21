self.addEventListener("fetch",e=>{
  e.respondWith(fetch(e.request).then(r=>{
    const copy=r.clone();
    caches.open("edu").then(c=>c.put(e.request,copy));
    return r;
  }).catch(()=>caches.match(e.request)));
});
