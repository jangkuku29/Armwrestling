/* 팔씨름 챔피언: 인터넷이 없어도 켜지게 한다.
   게임 화면은 새것을 먼저 받고, 못 받을 때만 저장해 둔 것을 쓴다. */
const C='arm-1',FONT='arm-font',HOME=new URL('./',self.registration.scope).href;
const FILES=['','lib/qrcode.js','lib/jsQR.js','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'].map(f=>HOME+f);
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('arm-')&&k!==C&&k!==FONT)await caches.delete(k);await self.clients.claim()})()));
async function page(){const c=await caches.open(C),net=fetch(HOME,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(HOME,r.clone());return r});
 const r=await Promise.race([net.catch(()=>null),new Promise(f=>setTimeout(()=>f(null),4000))]);return r&&r.ok?r:await c.match(HOME)||net}
async function keep(q,name){const c=await caches.open(name),h=await c.match(q.url);if(h)return h;const r=await fetch(q);if(r.ok)await c.put(q.url,r.clone());return r}
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(q.mode==='navigate'){const p=u.href.split(/[?#]/)[0];if(p===HOME||p===HOME+'index.html')e.respondWith(page());return}
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(keep(q,FONT));
 else if(FILES.includes(u.href))e.respondWith(keep(q,C))});
