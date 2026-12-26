// Serves the saved copy first, so the app opens with no connection. Bump the version to ship an update.
const CACHE='flip7-v1';
const FONTS='https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@600;800&display=swap';
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await c.addAll(['./','manifest.webmanifest','icon.png']);
  try{ // fonts are a nicety: the app still installs without them
    const r=await fetch(FONTS);await c.put(FONTS,r.clone());
    await c.addAll([...new Set((await r.text()).match(/https:[^)]+/g))]);
  }catch{}
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('flip7-')&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreVary:true}).then(r=>r||fetch(e.request)));
});
