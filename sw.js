/* Service worker : hors connexion. Les fichiers mis en cache restent chiffrés (app.enc). */
const CACHE='maladies-qc-v15';
const IMGS=["./img/races/abyssin.webp", "./img/races/amstaff.webp", "./img/races/beagle.webp", "./img/races/bengal.webp", "./img/races/berger_allemand.webp", "./img/races/berger_australien.webp", "./img/races/bichon.webp", "./img/races/border_collie.webp", "./img/races/boston_terrier.webp", "./img/races/bouledogue_anglais.webp", "./img/races/bouledogue_francais.webp", "./img/races/bouvier_bernois.webp", "./img/races/boxer.webp", "./img/races/british_shorthair.webp", "./img/races/burmese.webp", "./img/races/caniche.webp", "./img/races/carlin.webp", "./img/races/cavalier.webp", "./img/races/chihuahua.webp", "./img/races/cocker_americain.webp", "./img/races/cocker_anglais.webp", "./img/races/colley.webp", "./img/races/corgi.webp", "./img/races/dalmatien.webp", "./img/races/danois.webp", "./img/races/devon_rex.webp", "./img/races/doberman.webp", "./img/races/domestique_poil_court.webp", "./img/races/domestique_poil_long.webp", "./img/races/exotic_shorthair.webp", "./img/races/golden.webp", "./img/races/himalayen.webp", "./img/races/husky.webp", "./img/races/jack_russell.webp", "./img/races/labrador.webp", "./img/races/lhassa.webp", "./img/races/maine_coon.webp", "./img/races/malamute.webp", "./img/races/maltais.webp", "./img/races/manx.webp", "./img/races/norvegien.webp", "./img/races/oriental.webp", "./img/races/persan.webp", "./img/races/pomeranien.webp", "./img/races/ragdoll.webp", "./img/races/rottweiler.webp", "./img/races/sacre_birmanie.webp", "./img/races/saint_bernard.webp", "./img/races/schnauzer_nain.webp", "./img/races/scottish_fold.webp", "./img/races/shar_pei.webp", "./img/races/shetland.webp", "./img/races/shih_tzu.webp", "./img/races/siamois.webp", "./img/races/somali.webp", "./img/races/sphynx.webp", "./img/races/teckel.webp", "./img/races/terre_neuve.webp", "./img/races/westie.webp", "./img/races/yorkshire.webp"];
const FILES=['./','./index.html','./boot.js','./app.enc','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES).then(()=>c.addAll(IMGS).catch(()=>{}))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==location.origin)return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{const res=await fetch(req,{cache:'no-cache'});if(res&&res.ok&&res.status===200)cache.put(req,res.clone());return res}   // réseau d'abord (mises à jour)
    catch(err){const hit=await cache.match(req,{ignoreSearch:true})||await cache.match('./index.html');if(hit)return hit;throw err}
  })());
});
