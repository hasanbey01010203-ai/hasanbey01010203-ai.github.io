const cacheName='kryze-shell-site32';
const paths=['/','/ktv.css?v=23','/ktv.js?v=25','/tv-rehber.js?v=3','/tv-horizon.svg','/tv-citadel.svg','/tv-list.json?v=6','/tv-studio.json','/studio.js?v=1','/tv-zip.js','/site/stil.css?v=eksik1','/site/maskot.css?v=portre4','/site/maskot.js?v=portre4','/site/fb.js','/site/ban.js','/site/site.js?v=club5','/cihaz.js?v=club5','/ayar.js?v=koz3','/site/magaza.js?v=k3','/abyssal/goods.js?v=2','/kryze.webmanifest','/kryze-192.png','/kryze-512.png','/uzay1.webp','/uzay2.webp'];

// Keep downloaded episodes in the separate per-account media caches.
const essential=new Set(['/','/ktv.css?v=23','/ktv.js?v=25','/tv-rehber.js?v=3','/tv-list.json?v=6',
 '/site/stil.css?v=eksik1','/site/site.js?v=club5','/site/fb.js','/site/ban.js','/cihaz.js?v=club5',
 '/ayar.js?v=koz3','/site/magaza.js?v=k3','/abyssal/goods.js?v=2']);
const extras=['/site/kulup.js?v=5','/site/kulup.css?v=4','/site/sezon.js?v=3','/site/sosyal.js?v=5','/site/kupa.js?v=1','/site/sira.js?v=2','/site/sorun.js?v=1','/tv/kozmos.webp','/tv/lune-card.webp','/tv/m3-card.webp','/tv/manoir-card.webp','/tv/vamp-card.webp','/site/a1.woff2','/site/a2.woff2','/site/baloo2.woff2','/site/baloo2-ext.woff2',
 '/tv/m3.webp','/tv/m4.webp','/tv/vamp.webp','/tv/vamp2.webp','/tv/lune.webp','/tv/manoir.webp'];
const shell=new Set([...paths,...extras]);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll([...essential].map(path=>new Request(path,{cache:'reload'})));
 await Promise.allSettled([...shell].filter(p=>!essential.has(p)).map(p=>cache.add(new Request(p,{cache:'reload'}))));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const old=(await caches.keys()).filter(k=>k!==cacheName&&/^kryze-shell-(?:tv|site)\d/.test(k));
 await Promise.all(old.map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(url.origin!==location.origin||request.method!=='GET'||request.headers.has('range'))return;
 const key=['/','/index.html'].includes(url.pathname)?'/':url.pathname+url.search;
 const art=request.destination==='image'&&/^\/(?:tv\/|site\/img\/)?[a-z0-9_-]+\.(?:webp|png)$/i.test(url.pathname)&&(!url.search||/^\?v=\d+$/.test(url.search));
 if(!shell.has(key)&&!art)return;
 event.respondWith((async()=>{
   const cache=await caches.open(cacheName).catch(()=>null);
   if(!cache)return fetch(request);
   let response;
   try{response=await fetch(request)}catch{}
   if(response?.ok){
     if(response.status===200&&!response.redirected)await cache.put(key,response.clone()).catch(()=>{});
     return response;
   }
   if(!response||response.status>=500){
     const saved=await cache.match(key);
     if(saved&&url.pathname==='/tv-list.json'){
       // The network can fail even while the phone still has Wi-Fi.
       return new Response(saved.body,{headers:{'Content-Type':'application/json','X-Kryze-Offline':'1'}});
     }
     if(saved)return saved;
   }
   return response||Response.error();
 })());
});
