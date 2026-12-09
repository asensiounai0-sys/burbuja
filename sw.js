/* Burbu-JA · service worker: funciona sin conexión y gestiona las notificaciones */
const CACHE='burbuja-v100';
const FILES=['./','./index.html','./config.js','./ca_char.js','./ca_world.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting()});
const MC='burbuja-media';
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==MC).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* fotos, vídeos y audios de Supabase: se descargan una vez y se guardan en el móvil (ahorra datos) */
const isMedia=u=>/\.supabase\.co$/.test(u.hostname)&&u.pathname.includes('/storage/v1/object/public/');
let mcN=0;const busyV=new Set();
async function mcTrim(c){if(++mcN%25)return;try{const ks=await c.keys();if(ks.length>700)for(const k of ks.slice(0,ks.length-600))await c.delete(k)}catch(e){}}
async function mcRange(res,range){const b=await res.blob(),m=/bytes=(\d*)-(\d*)/.exec(range)||[];let s=m[1]?+m[1]:0,en=m[2]?+m[2]:b.size-1;if(!m[1]&&m[2]){s=Math.max(0,b.size-+m[2]);en=b.size-1}en=Math.min(en,b.size-1);if(s>en)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${b.size}`}});const part=b.slice(s,en+1);
 return new Response(part,{status:206,statusText:'Partial Content',headers:{'Content-Type':res.headers.get('Content-Type')||b.type||'application/octet-stream','Content-Range':`bytes ${s}-${en}/${b.size}`,'Content-Length':String(part.size),'Accept-Ranges':'bytes'}})}
async function mcGet(e){const r=e.request,key=r.url.split('#')[0],range=r.headers.get('range');let c;try{c=await caches.open(MC)}catch(er){return fetch(r)}
 const hit=await c.match(key);if(hit)return range?mcRange(hit,range):hit;
 if(range){const res=await fetch(r);try{const tot=+((res.headers.get('Content-Range')||'').split('/')[1]||0);if(res.status===200&&res.ok){c.put(key,res.clone()).then(()=>mcTrim(c)).catch(()=>{})}
   else if(tot&&tot<40*1048576&&!busyV.has(key)){busyV.add(key);e.waitUntil(fetch(key,{mode:'cors',credentials:'omit'}).then(f=>f.ok&&f.status===200?c.put(key,f):null).then(()=>mcTrim(c)).catch(()=>{}).finally(()=>busyV.delete(key)))}}catch(er){}return res}
 try{const res=await fetch(key,{mode:'cors',credentials:'omit'});if(res.ok&&res.status===200)c.put(key,res.clone()).then(()=>mcTrim(c)).catch(()=>{});return res}catch(er){return fetch(r)}}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const U=new URL(r.url);if(isMedia(U)){e.respondWith(mcGet(e));return}if(U.origin!==location.origin)return;
  if(r.url.includes('supabase'))return;e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp)).catch(()=>{});return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))))});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{},id=d.chat||'',url=d.url||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){c.postMessage(id?{openChat:id}:{goView:url.replace('#','')});if('focus' in c)return c.focus()}return self.clients.openWindow('./'+(id?'#chat='+encodeURIComponent(id):url))}))});
/* avisos que llegan aunque Burbu-JA esté cerrada */
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(er){d={title:'Burbu-JA',body:e.data?e.data.text():''}}
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    if(d.kind!=='call'&&cs.some(c=>c.visibilityState==='visible'))return;
    const zmb=/📳/.test(d.body||'');
    return self.registration.showNotification((d.title==='Burbuja'?'Burbu-JA':d.title)||'Burbu-JA',{body:d.body||'',tag:d.tag||'burbuja',renotify:true,icon:'icon-192.png',badge:'icon-192.png',
      vibrate:d.kind==='call'?[600,250,600,250,600]:d.kind==='moment'?[250,120,250,120,500]:zmb?[300,90,300,90,300,90,700]:[150,80,150],requireInteraction:d.kind==='call'||d.kind==='moment'||zmb,data:{chat:d.chat||'',url:d.url||''}})}))});
self.addEventListener('pushsubscriptionchange',e=>{e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>cs.forEach(c=>c.postMessage({pushRenew:1}))))});
