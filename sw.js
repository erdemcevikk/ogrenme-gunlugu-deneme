// Öğrenme günlüğüm: internetsiz çalışma.
// Sayfa önce internetten istenir (güncel sürüm gelsin); internet yoksa ya da site
// yanıt vermiyorsa son kaydedilen kopya açılır. Öğrencinin kayıtları burada değil,
// tarayıcının kendi belleğindedir; bu dosya onlara dokunmaz.
const CACHE='og-deneme-v24';
const DOSYALAR=['./','./index.html','./manifest.webmanifest','./simge/simge-192.png','./simge/simge-512.png','./simge/simge-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(DOSYALAR)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('og-deneme-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.url.endsWith('/durum.json'))return;
  if(new URL(r.url).pathname.includes('/tanitim/'))return; // tanıtım sayfaları uygulamanın önbelleğine girmez // kaldırılma denetimi her zaman internetten
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    try{const res=await fetch(r,{cache:'no-cache'});if(res.ok){c.put(r.mode==='navigate'?'./index.html':r,res.clone());return res}
      return (await c.match(r.mode==='navigate'?'./index.html':r))||res}
    catch(err){return (await c.match(r.mode==='navigate'?'./index.html':r))||Response.error()}
  })());
});
