/* Burbu-JA · service worker: funciona sin conexión y gestiona las notificaciones */
const CACHE='burbuja-v120';
const FILES=['./','./index.html','./config.js','./ca_char.js','./ca_world.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting()});
const MC='burbuja-media';
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==MC).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* fotos, vídeos y audios de Supabase: se descargan UNA vez y se guardan en el móvil.
   Así cada archivo solo gasta datos del servidor la primera vez que se ve (el plan gratis de Supabase tiene 5 GB al mes). */
const isMedia=u=>/\.supabase\.co$/.test(u.hostname)&&u.pathname.includes('/storage/v1/object/public/');
const MCBIG=40*1048576,FULL=new Map(),SIZE=new Map();let mcN=0;
const noFitKey=k=>k+(k.includes('?')?'&':'?')+'__nofit=1';
async function mcHit(c,key){try{return await c.match(key,{ignoreVary:true})}catch(e){return null}}
async function mcNoFit(c,key){const m=await mcHit(c,noFitKey(key));return !!(m&&Date.now()-(+(m.headers.get('x-t')||0))<12*3600e3)}
async function mcTrim(c,force){if(!force&&++mcN%20)return;try{let ks=await c.keys();if(ks.length>650){for(const k of ks.slice(0,ks.length-550))await c.delete(k);ks=await c.keys()}
  if(navigator.storage&&navigator.storage.estimate){const est=await navigator.storage.estimate();if(est.quota&&est.usage>est.quota*.8){const n=Math.max(1,Math.floor(ks.length*.25));for(const k of ks.slice(0,n))await c.delete(k)}}}catch(e){}}
/* una sola descarga por archivo: mientras se baja, el vídeo ya puede empezar a verse y a la vez se guarda en el móvil */
function mcFull(c,key,want){if(FULL.has(key))return {p:FULL.get(key),head:null};let head;const hp=new Promise(r=>head=r);
 const p=(async()=>{try{const f=await fetch(key,{mode:'cors',credentials:'omit'});if(!f.ok||f.status!==200||!f.body){head(null);return null}
   const ct=f.headers.get('Content-Type')||'application/octet-stream',len=+(f.headers.get('Content-Length')||0);let body=f.body,out=null;if(want){const t=body.tee();body=t[0];out=t[1]}head({ct,len,out});
   const b=await new Response(body).blob();SIZE.set(key,b.size);
   const res=new Response(b,{status:200,headers:{'Content-Type':ct,'Content-Length':String(b.size),'Accept-Ranges':'bytes'}});
   try{await c.put(key,res.clone());mcTrim(c)}catch(er){await mcTrim(c,true);try{await c.put(key,res.clone())}catch(er2){try{await c.put(noFitKey(key),new Response('',{headers:{'x-t':String(Date.now())}}))}catch(e3){}}}
   return res}catch(e){head(null);return null}finally{setTimeout(()=>FULL.delete(key),60000)}})();
 FULL.set(key,p);return {p,head:hp}}
async function mcRange(res,range){const b=await res.blob(),m=/bytes=(\d*)-(\d*)/.exec(range)||[];let s=m[1]?+m[1]:0,en=m[2]?+m[2]:b.size-1;if(!m[1]&&m[2]){s=Math.max(0,b.size-+m[2]);en=b.size-1}en=Math.min(en,b.size-1);if(s>en)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${b.size}`}});const part=b.slice(s,en+1);
 return new Response(part,{status:206,statusText:'Partial Content',headers:{'Content-Type':res.headers.get('Content-Type')||b.type||'application/octet-stream','Content-Range':`bytes ${s}-${en}/${b.size}`,'Content-Length':String(part.size),'Accept-Ranges':'bytes'}})}
async function mcGet(e){const r=e.request,key=r.url.split('#')[0],range=r.headers.get('range');let c;try{c=await caches.open(MC)}catch(er){return fetch(r)}
 const hit=await mcHit(c,key);if(hit)return range?mcRange(hit,range):hit;
 if(FULL.has(key)){const res=await FULL.get(key);if(res)return range?mcRange(res.clone(),range):res.clone();return fetch(r)}
 if(await mcNoFit(c,key))return fetch(r);
 const open0=!!range&&/^bytes=0-\s*$/.test(range),F=mcFull(c,key,open0);
 if(open0&&F.head){const h=await F.head;if(h&&h.out){const hd={'Content-Type':h.ct,'Accept-Ranges':'bytes'};if(h.len){hd['Content-Range']=`bytes 0-${h.len-1}/${h.len}`;hd['Content-Length']=String(h.len);return new Response(h.out,{status:206,statusText:'Partial Content',headers:hd})}return new Response(h.out,{status:200,headers:hd})}}
 const res=await F.p;if(res)return range?mcRange(res.clone(),range):res.clone();return fetch(r)}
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
