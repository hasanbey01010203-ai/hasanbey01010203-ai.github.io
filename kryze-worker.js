const cacheName='kryze-shell-tv13-ban1';
const paths=['/','/ktv.css?v=10','/ktv.js?v=10','/tv-rehber.js?v=2','/tv-horizon.svg','/tv-citadel.svg','/tv-list.json?v=4','/tv-studio.json','/studio.js?v=1','/tv-zip.js','/site/stil.css?v=ban1','/site/maskot.css?v=portre4','/site/maskot.js?v=portre4','/site/fb.js','/site/ban.js','/site/site.js?v=ban1','/cihaz.js?v=ban1','/ayar.js?v=apex4','/site/magaza.js?v=k3','/abyssal/goods.js?v=2','/kryze.webmanifest','/kryze-192.png','/kryze-512.png','/uzay1.webp','/uzay2.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(paths)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(url.origin!==location.origin||e.request.method!=='GET')return;
 const key=['/','/index.html'].includes(url.pathname)?'/':url.pathname+url.search;
 if(!paths.includes(key))return;
 e.respondWith((async()=>{const c=await caches.open(cacheName);try{const r=await fetch(e.request);if(r.ok)await c.put(key,r.clone()).catch(()=>{});return r}catch{return (await c.match(key))||Response.error()}})())
});
