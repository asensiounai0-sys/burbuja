/* Burbu-JA · service worker: funciona sin conexión y gestiona las notificaciones */
const CACHE='burbuja-v49';
const FILES=['./','./index.html','./config.js','./ca_char.js','./ca_world.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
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
