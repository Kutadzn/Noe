const cacheName = 'ascension-preview-v1'
const files = ['app.html','app.js','catalog.js','style.css','app.css','club.webmanifest','fonts/anton.woff2','fonts/inter.woff2',
 ...['debardeur','front','unbras','traction','muscleup','hspu','handstand','torse','profil','planche'].map(n=>'assets/'+n+'.webp'),
 'assets/icon-192.png','assets/icon-512.png','assets/logo-mark.png','assets/icon-180.png']
const urls=new Set(files.map(path=>new URL(path,self.location.href).href))
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 url.search=''
 url.hash=''
 if(event.request.method!=='GET'||!urls.has(url.href))return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  try {
   const response=await fetch(event.request)
   if(response.ok)await cache.put(url.href,response.clone())
   return response
  } catch {return await cache.match(url.href)||Response.error()}
 })())
})
