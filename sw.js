const CACHE="astro-single-v340-"+self.registration.scope;
const page=new URL("index.html",self.registration.scope).href;
self.addEventListener("install",e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.add(new Request(page,{cache:"reload"}));await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
 const req=e.request,u=new URL(req.url);
 if(req.mode!=="navigate"||![self.registration.scope,page].includes(u.origin+u.pathname))return;
 e.respondWith((async()=>{
 const c=await caches.open(CACHE);
 try{const res=await fetch(req,{cache:"no-cache"});if(res.ok){await c.put(page,res.clone()).catch(()=>{});return res}return await c.match(page)||res}
 catch{ return await c.match(page)||Response.error() }
 })())
});