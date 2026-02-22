/* Valley Verified — simple offline cache */
const CACHE = 'vv-cache-v2';
const CORE = [
  '/',
  '/index.html',
  '/directory.html',
  '/business.html',
  '/admin.html',
  '/css/shared.css',
  '/js/vv-core.js',
  '/js/vv-bg.js',
  '/js/index.js',
  '/js/directory.js',
  '/js/business.js',
  '/js/admin.js',
  '/data/site.json',
  '/data/businesses.json',
  '/assets/logo1_transparent.png',
  '/assets/icon-192.png',
  '/assets/icon-512.png',
  '/add.html',
  '/claim.html',
  '/admin-review.html',
  '/thanks.html',
  '/js/submit.js',
  '/js/review.js'
];

self.addEventListener('install', (e)=>{
  e.waitUntil((async ()=>{
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e)=>{
  e.waitUntil((async ()=>{
    const keys = await caches.keys();
    await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));
    self.clients.claim();
  })());
});

self.addEventListener('fetch', (e)=>{
  const req = e.request;
  const url = new URL(req.url);

  // network-first for JSON so updates appear fast
  if(url.pathname.startsWith('/data/')){
    e.respondWith((async ()=>{
      try{
        const fresh = await fetch(req);
        const cache = await caches.open(CACHE);
        cache.put(req, fresh.clone());
        return fresh;
      }catch(_){
        const cached = await caches.match(req);
        return cached || new Response(JSON.stringify({error:'offline'}), {status: 200, headers: {'content-type':'application/json'}});
      }
    })());
    return;
  }

  // cache-first for everything else
  e.respondWith((async ()=>{
    const cached = await caches.match(req);
    if(cached) return cached;
    try{
      const fresh = await fetch(req);
      const cache = await caches.open(CACHE);
      cache.put(req, fresh.clone());
      return fresh;
    }catch(_){
      return cached || new Response('Offline', {status: 200, headers: {'content-type':'text/plain'}});
    }
  })());
});
