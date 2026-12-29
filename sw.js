// One cached shell per release, scoped to the app. Only opened survey
// photos are fetched and cached. All cards include local thumbnails.
const root=self.registration.scope;
const CACHE='astro-single-v520-'+root, images='astro-dss2-'+root;
const page=new URL('index.html',root).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 const res=await fetch(page+'?v=520',{cache:'no-cache'});
 if(!res.ok||!(await res.clone().text()).includes('application-version" content="5.2.0"'))throw Error('Waiting for the new page');
 await c.put(page,res);await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 for(const k of await caches.keys())if(k.startsWith('astro-single-v')&&k.endsWith('-'+root)&&k!==CACHE)await caches.delete(k)
})()));
self.addEventListener('fetch',e=>{
 const req=e.request,url=req.url;
 if(req.method!=='GET'||!url.startsWith(root))return;
 const relative=url.slice(root.length);
 if(/^dss2\/[0-9a-f]{16}\.jpg$/.test(relative)){
   e.respondWith((async()=>{
     const c=await caches.open(images),hit=await c.match(req);
     if(hit)return hit;
     const res=await fetch(req);
     if(res.ok&&res.headers.get('content-type')?.startsWith('image/jpeg'))await c.put(req,res.clone()).catch(()=>{});
     return res
   })());
   return
 }
 if(relative==='qr52.js'){
   e.respondWith((async()=>{
     const c=await caches.open(CACHE),hit=await c.match(req);
     if(hit)return hit;
     const res=await fetch(req);
     if(res.ok&&res.headers.get('content-type')?.includes('javascript'))await c.put(req,res.clone()).catch(()=>{});
     return res
   })());
   return
 }
 // Cache a help page only when the visitor opens it. Audio is never precached.
 const doc=relative.split('?')[0];
 if(req.mode==='navigate'&&['guide.html','terms.html','privacy.html'].includes(doc)){
   e.respondWith((async()=>{
     const c=await caches.open(CACHE),key=new URL(doc,root).href;
     try{
       const res=await fetch(req);
       if(res.ok&&res.headers.get('content-type')?.startsWith('text/html'))await c.put(key,res.clone()).catch(()=>{});
       return res.ok?res:(await c.match(key))||res
     }catch{return (await c.match(key))||Response.error()}
   })());
   return
 }
 if(req.mode!=='navigate'||!['','index.html'].includes(relative.split('?')[0]))return;
 e.respondWith((async()=>{
   const c=await caches.open(CACHE),hit=await c.match(page);
   if(hit&&req.cache!=='reload'&&!relative.includes('?'))return hit;
   try{ const res=await fetch(req); return res.ok?res:hit||res }
   catch {return hit||Response.error()}
 })());
});
