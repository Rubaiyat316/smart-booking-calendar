const PREFIX = 'smart-booking-' + self.registration.scope + '-';
const CACHE = PREFIX + 'v3.0.0';
const FILES = ['./', './index.html', './pwa.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const r=event.request;
  if(r.method!=='GET' || !r.url.startsWith(self.registration.scope)) return;
  if(r.mode==='navigate'){
    event.respondWith(fetch(r).then(response=>response.ok?response:caches.match('./index.html').then(c=>c||response)).catch(()=>caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.open(CACHE).then(async cache=>{
    const cached=await cache.match(r); if(cached) return cached;
    return fetch(r);
  }));
});