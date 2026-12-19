const prefix='noctisframe-cinema-v1-',cacheName=prefix+'1.0.0'
const assets=['./','./index.html','./app.webmanifest','./icon192.png','./icon512.png']
self.addEventListener('install',event=>event.waitUntil(
 caches.open(cacheName).then(cache=>cache.addAll(assets)).then(()=>self.skipWaiting())
))
self.addEventListener('activate',event=>event.waitUntil(
 caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
))
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 url.search=''
 if(req.method!=='GET'||!assets.some(a=>new URL(a,self.registration.scope).href===url.href))return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  try{
   const response=await fetch(req)
   if(response.ok){try{await cache.put(url.href,response.clone())}catch(e){}}
   return response
  }catch(e){return await cache.match(url.href)||Response.error()}
 })())
})
