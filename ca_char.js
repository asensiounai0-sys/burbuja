/* Personajes de Ciudad Aero (copiado del juego) para Burbuja */
let ctx=null,now=0;function store(){return null}function queueSync(){}

function cleanCh(c){ const o={}; if(c&&typeof c==='object') for(const k in DEF){ const v=c[k]; if(typeof v!=='string') continue;
    if(OPTS[k]?OPTS[k].some(x=>x[0]===v):(COLKEYS[k]?/^#[0-9a-f]{6}$/i.test(v):false)) o[k]=v; } return Object.assign({},DEF,o); }

const TABS=[
  ['Cuerpo',[['opt','shape','Forma'],['col','body'],['opt','pattern','Dibujo'],['col','body2']]],
  ['Pelo',[['opt','hair','Peinado'],['col','hairC']]],
  ['Cara',[['opt','eyes','Ojos'],['col','eyeC'],['opt','mouth','Boca'],['opt','cheeks','Mejillas'],['opt','face','Accesorio de cara']]],
  ['Cabeza',[['opt','head','Accesorio'],['col','acc']]],
  ['Ropa',[['opt','neck','Cuello'],['opt','hand','En la mano'],['col','cloth']]],
  ['Espalda',[['opt','back','Espalda'],['col','acc']]],
  ['Zapatos',[['opt','shoes','Zapatos'],['col','shoeC']]],
  ['Extras',[['opt','pet','Mascota'],['opt','aura','Aura'],['col','acc']]],
  ['Estela',[['opt','trail','Estela al moverse']]],
  ['⭐ Conjuntos',[['outfits']]]
];
let tab=0;function $(id){return document.getElementById(id)}
function buildOpts(){} function buildShop(){} function optCanvas(){return document.createElement('canvas')} function updateBal(){} function saveAll(){} function saveCH(){} function sfx(){} function toast(){} function talk(){}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function el(x,y,rx,ry,col){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill();}
const hash=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
function hexA(h,a){ const n=parseInt(h.slice(1),16); return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')'; }
function drawBF(x,y,col,ph,s,flip){ const c=ctx, fl=Math.abs(Math.sin(now*12+ph));
  if(col==='#ffe14d'){ c.globalAlpha=.35+.25*Math.sin(now*5+ph); el(x,y,22*s,22*s,'#fff6b0'); c.globalAlpha=1; }
  c.save(); c.translate(x,y); c.scale(flip?-s:s,s); c.rotate(Math.sin(now*2+ph)*.2);
  for(const sd of [-1,1]){ c.save(); c.scale(sd*(.25+.75*fl),1);
    const g=c.createRadialGradient(6,-5,1,8,-4,12); g.addColorStop(0,'#fff'); g.addColorStop(.5,col); g.addColorStop(1,shade(col,-.3)); c.fillStyle=g;
    c.beginPath(); c.ellipse(8,-5,9,7,-.4,0,7); c.fill(); c.beginPath(); c.ellipse(6,5,6,5,.4,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1; c.stroke(); el(7,-7,3,1.6,'rgba(255,255,255,.9)'); c.restore(); }
  c.fillStyle='#2a2f45'; c.fillRect(-1,-7,2,14); c.restore(); }
let ctx0=null;

/* =========================================================
   PERSONAJE FRUTIGER AERO PERSONALIZABLE
   ========================================================= */
const COLORS=['#5ec8f5','#0a8fe0','#3fe0d0','#5fd35f','#a8f05a','#ffe14d','#ffb347','#ff7a5a','#ff6fa8','#ff9ad5','#c78bff','#ffffff','#2a2f45',
 '#bdf0ff','#40c0ff','#1a5ab8','#0ab8a8','#7ae0c0','#2a9d3a','#d8ff9a','#e8e060','#fff6b0','#ffd7b0','#f08a20','#e0403a','#ff4f8f','#c8306a','#ffd0e8','#f0c0ff','#8a7bff','#8a5ad8','#cfe8f5','#9aa8b8','#4a5a7a','#c8a27a','#8a5a3a','#f0c040','#d8dde5','#b0f0d8','#d8c8ff','#ffc8a8','#a8dcff','#ff8a8a','#c8ff40','#5a3a2a','#101420','#00ffcc','#ff2bd6','#7a2aff','#ff2a3a','#1a1a24','#c0ff00'];
const FREE_COLORS=13;
const OPTS={
  shape:[['redondo','Redondo'],['huevo','Huevo'],['capsula','Cápsula'],['gota','Gota'],['blandito','Blandito'],['nube','Nube'],['estrella','Estrella'],['medusa','Medusa'],['corazon','Corazón'],['gema','Gema'],['gelatina','Gelatina'],['fantasma','Fantasma'],['pera','Pera'],['seta','Seta'],['octo','Pulpito'],['bellota','Bellota'],['manzana','Manzana'],['cubo','Cubito'],['pez','Pez'],['gato','Gatito'],['conejo','Conejito'],['fresa','Fresa'],['flor','Flor'],['hexagono','Panal'],['pompon','Pompón'],['onigiri','Onigiri']],
  pattern:[['liso','Liso'],['barriga','Barriga'],['degradado','Degradado'],['rayas','Rayas'],['lunares','Lunares'],['burbujas','Burbujas'],['arcoiris','Arcoíris'],['estrellitas','Estrellas'],['cuadros','Cuadros'],['mitad','Mitad'],['galaxia','Galaxia'],['corazones','Corazones'],['cebra','Cebra'],['vaca','Vaca'],['ondas','Ondas'],['escamas','Escamas'],['purpurina','Purpurina'],['nubes','Nubes'],['flores','Flores'],['tigre','Tigre'],['zigzag','Zigzag'],['jirafa','Jirafa'],['puntos','Puntitos'],['rombos','Rombos'],['espiral','Espiral'],['camuflaje','Camuflaje'],['sandia','Sandía']],
  eyes:[['redondos','Redondos'],['grandes','Grandes'],['felices','Felices'],['dormidos','Dormidos'],['estrella','Estrella'],['corazon','Corazón'],['visor','Visor'],['ciclope','Cíclope'],['pixel','Píxel'],['guino','Guiño'],['gafas','Gafas de sol'],['brillantes','Brillantes'],['pestanas','Pestañas'],['puntitos','Puntitos'],['espiral','Espiral'],['gato','Gato'],['robot','Robot'],['luna','Luna'],['enorme','Enormes'],['llorando','Llorones'],['kawaii','Kawaii'],['raya','Rayitas'],['anime','Anime'],['sorpresa','Sorpresa'],['enfadado','Enfadado'],['triste','Tristes'],['x','Equis'],['diamante','Diamante'],['flor','Flor'],['arcoiris','Arcoíris'],['somnolientos','Somnolientos'],['mirada','De reojo']],
  mouth:[['sonrisa','Sonrisa'],['abierta','Abierta'],['gato','Gato'],['o','Sorpresa'],['lengua','Lengua'],['neutra','Neutra'],['dientes','Dientón'],['colmillo','Colmillo'],['beso','Beso'],['risa','Risa'],['ola','Ondulada'],['sonrisota','Sonrisota'],['gatuna','Gatuna'],['pico','Pico'],['vampiro','Vampiro'],['grito','Grito'],['silbar','Silbar'],['ninguna','Ninguna'],['dientota','Sonrisa D'],['mueca','Mueca'],['triste','Triste'],['puchero','Puchero'],['uwu','UwU'],['zigzag','Zigzag'],['burla','Burla'],['aparato','Aparato'],['chupete','Chupete'],['chicle','Chicle']],
  cheeks:[['ninguna','Ninguna'],['rosa','Rosa'],['naranja','Naranja'],['pecas','Pecas'],['brillo','Brillo'],['corazones','Corazones'],['espirales','Espirales'],['azul','Azul'],['bigotes','Bigotes'],['lineas','Rubor anime'],['estrellitas','Estrellitas'],['tiritas','Tiritas'],['arcoiris','Arcoíris']],
  head:[['nada','Nada'],['antena','Antena'],['brote','Brote'],['flor','Flor'],['gorra','Gorra'],['corona','Corona'],['cascos','Cascos'],['casco','Burbuja'],['gato','Orejas gato'],['conejo','Orejas conejo'],['aureola','Aureola'],['lazo','Lazo'],['brujo','Gorro brujo'],['copa','Chistera'],['cuernos','Cuernitos'],['nube','Nubecita'],['pez','Pececito'],['medusa','Medusa'],['lana','Gorro de lana'],['boina','Boina'],['paja','Sombrero de paja'],['diadema','Corona de flores'],['unicornio','Unicornio'],['rana','Gorro rana'],['fiesta','Gorro de fiesta'],['tiara','Tiara'],['bandana','Bandana'],['hojas','Corona de hojas'],['pajarito','Pajarito'],['arcoiris','Arcoíris'],['vikingo','Casco vikingo'],['oso','Orejas de oso'],['chef','Gorro de chef'],['estrellas','Estrellitas'],['diablo','Cuernos de diablo'],['navidad','Gorro navideño'],['astronauta','Casco astronauta'],['girasol','Girasol']],
  back:[['nada','Nada'],['mariposa','Alas mariposa'],['angel','Alas ángel'],['aletas','Aletas'],['helice','Hélice'],['mochila','Mochila'],['capa','Capa'],['cola','Cola pez'],['libelula','Alas libélula'],['globo','Globo'],['murcielago','Alas murciélago'],['hada','Alas de hada'],['caparazon','Caparazón'],['cohete','Cohete'],['colagato','Cola de gato'],['colazorro','Cola de zorro'],['burbuja','Alas burbuja'],['dragon','Alas dragón'],['peluche','Mochila peluche'],['alasoscuras','Alas oscuras'],['alascristal','Alas de cristal'],['arcoback','Arcoíris']],
  trail:[['nada','Nada'],['burbujas','Burbujas'],['destellos','Destellos'],['corazones','Corazones'],['mariposas','Mariposas'],['notas','Notas'],['estrellas','Estrellas'],['hojas','Hojas'],['arcoiris','Arcoíris'],['petalos','Pétalos'],['copos','Copos'],['confeti','Confeti'],['peces','Peces'],['flores','Flores'],['rayos','Rayos'],['gotas','Gotas'],['brillo','Purpurina'],['humo','Humo oscuro'],['neon','Neón'],['iris','Burbujas de color']],
  hair:[['nada','Sin pelo'],['flequillo','Flequillo'],['tazon','Tazón'],['lateral','Lateral'],['mechon','Mechón'],['coletas','Coletas'],['mono','Moño'],['largo','Largo'],['cresta','Cresta'],['pinchos','Pinchos'],['rizos','Rizos'],['tupe','Tupé'],['trenza','Trenza'],['coleta','Coleta'],['afro','Afro'],['ondas','Ondas'],['emo','Emo'],['dosmonos','Dos moños'],['raya','Raya al medio'],['flotante','Anime'],['bob','Melena bob'],['trenzas','Dos trenzas'],['rapado','Rapado'],['cortina','Flequillo cortina'],['pixie','Pixie'],['mullet','Mullet'],['rizoslargos','Rizos largos'],['coletasaltas','Coletas altas'],['colabaja','Coleta baja'],['trenzalarga','Trenza larga'],['erizo','Erizo'],['samurai','Samurái'],['remolino','Remolino'],['arcoiris','Arcoíris'],['mechas','Mechas'],['tupealto','Tupé alto'],['melena','Melena'],['colalateral','Coleta lateral'],['hime','Corte hime'],['chongo','Chongo'],['rastas','Rastas'],['anime','Anime'],['nubepelo','Pelo nube'],['caracolas','Tirabuzones'],['tentaculos','Tentáculos'],['estrellado','Puntas estrella']],
  shoes:[['nada','Pies'],['zapatillas','Zapatillas'],['botas','Botas'],['agua','Botas de agua'],['sandalias','Sandalias'],['patines','Patines'],['aletas','Aletas'],['cristal','Cristal'],['pantuflas','Pantuflas'],['luces','Con luces'],['espacio','Espaciales'],['bailarinas','Bailarinas'],['garras','Patitas'],['nube','Nubes'],['cohete','Botas cohete'],['arcoiris','Arcoíris'],['oscuras','Botas oscuras']],
  neck:[['nada','Nada'],['bufanda','Bufanda'],['pajarita','Pajarita'],['perlas','Collar perlas'],['corbata','Corbata'],['medalla','Medalla'],['cascabel','Cascabel'],['pañuelo','Pañuelo'],['lei','Collar flores'],['capa','Cuello capa'],['estrella','Colgante estrella'],['auris','Cascos al cuello'],['relicario','Relicario'],['pinchos','Collar pinchos']],
  face:[['nada','Nada'],['redondas','Gafas redondas'],['corazon','Gafas corazón'],['estrella','Gafas estrella'],['monoculo','Monóculo'],['antifaz','Antifaz'],['bigote','Bigote'],['tirita','Tirita'],['pegatina','Pegatina'],['pintura','Pintura'],['lunar','Lunar'],['nariz','Nariz roja'],['buceo','Gafas de buceo'],['parche','Parche'],['vr','Gafas VR'],['lagrima','Lagrimita']],
  emote:[['saludar','Saludar'],['bailar','Bailar'],['aplaudir','Aplaudir'],['saltar','Saltar de alegría'],['girar','Girar'],['corazones','Lanzar corazones'],['reir','Reír'],['dormir','Dormir'],['reverencia','Reverencia'],['flotar','Flotar'],['voltereta','Voltereta'],['animar','Animar'],['timido','Tímido'],['robot','Baile robot'],['ola','Ola'],['meditar','Meditar'],['pose','Pose guay'],['llorar','Llorar'],['magia','Hacer magia']],
  pet:[['nada','Sin mascota'],['burbu','Burbu'],['pez','Pececito'],['pollito','Pollito'],['gatito','Gatito'],['tortuga','Tortuga'],['medusa','Medusita'],['mariposa','Mariposa'],['nube','Nubecita'],['estrella','Estrellita'],['pulpo','Pulpito'],['fantasmita','Fantasmita'],['planeta','Mini planeta'],['dragon','Dragoncito'],['conejito','Conejito'],['murcielago','Murcielaguito'],['robot','Robotito'],['unicornio','Unicornio'],['perrito','Perrito'],['pinguino','Pingüino'],['panda','Pandita'],['zorro','Zorrito'],['rana','Ranita'],['pato','Patito'],['osito','Osito'],['hamster','Hámster'],['axolote','Ajolote'],['caracol','Caracol'],['abeja','Abejita'],['buho','Buhito'],['loro','Lorito'],['delfin','Delfín'],['ballena','Ballenita'],['hada','Hadita'],['slime','Slime'],['cactus','Cactusito'],['seta','Setita'],['cangrejo','Cangrejito'],['caballito','Caballito de mar'],['koala','Koala'],['erizo','Erizo'],['dino','Dinosaurio'],['ovni','Mini OVNI'],['gotita','Gotita'],['cerdito','Cerdito'],['fenix','Fénix']],
  aura:[['nada','Sin aura'],['brillo','Brillo'],['burbujas','Burbujas'],['estrellas','Estrellas'],['corazones','Corazones'],['hojas','Hojas'],['perlas','Perlas'],['petalos','Pétalos'],['notas','Música'],['nieve','Nieve'],['mariposas','Mariposas'],['arcoiris','Anillo arcoíris'],['electrico','Eléctrica'],['oscura','Oscura'],['fuego','Fuego'],['planetas','Planetitas'],['peces','Peces']],
  hand:[['nada','Nada'],['burbujero','Burbujero'],['varita','Varita'],['helado','Helado'],['piruleta','Piruleta'],['flor','Flor'],['red','Red mariposas'],['paraguas','Paraguas'],['linterna','Linterna'],['taza','Taza'],['libro','Libro'],['consola','Consola'],['molinillo','Molinillo'],['pez','Pez en bolsa'],['camara','Cámara'],['microfono','Micrófono'],['algodon','Algodón de azúcar'],['globocorazon','Globo corazón']]
};
const COLKEYS={body:'Color principal',body2:'Color secundario',eyeC:'Color de ojos',acc:'Color de accesorios',hairC:'Color del pelo',shoeC:'Color de zapatos',cloth:'Color de ropa y objetos'};
const DEF={shape:'redondo',pattern:'barriga',eyes:'redondos',mouth:'sonrisa',cheeks:'rosa',head:'brote',back:'nada',trail:'burbujas',body:'#5ec8f5',body2:'#5fd35f',eyeC:'#2a2f45',acc:'#5fd35f',hair:'nada',shoes:'nada',neck:'nada',face:'nada',hand:'nada',hairC:'#ffb347',shoeC:'#ffffff',cloth:'#ff6fa8',pet:'nada',aura:'nada'};
let CH=Object.assign({},DEF);
try{const s=JSON.parse(store('ciudadAeroChar')||'null');if(s)Object.assign(CH,s);}catch(e){}
function saveCH(){store('ciudadAeroChar',JSON.stringify(CH));queueSync(); if(typeof sfx==='function') sfx('equip');}

function shade(hex,k){ // k<0 oscurece, k>0 aclara
  let n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;
  const m=k<0?0:255,a=Math.abs(k); r=Math.round(r+(m-r)*a); g=Math.round(g+(m-g)*a); b=Math.round(b+(m-b)*a);
  return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1);
}
const BODY={redondo:{hw:23,top:-50},huevo:{hw:21,top:-54},capsula:{hw:19,top:-56},gota:{hw:22,top:-60},blandito:{hw:24,top:-49},nube:{hw:26,top:-50},estrella:{hw:26,top:-56},medusa:{hw:24,top:-52},corazon:{hw:27,top:-52},gema:{hw:26,top:-54},gelatina:{hw:24,top:-52},fantasma:{hw:22,top:-52},pera:{hw:24,top:-56},seta:{hw:28,top:-54},octo:{hw:23,top:-52},bellota:{hw:22,top:-58},manzana:{hw:24,top:-54},cubo:{hw:22,top:-48},pez:{hw:22,top:-50},gato:{hw:23,top:-50},conejo:{hw:21,top:-51},fresa:{hw:24,top:-50},flor:{hw:25,top:-52},hexagono:{hw:24,top:-52},pompon:{hw:24,top:-50},onigiri:{hw:25,top:-54}};
function bodyPath(c,s){
  c.beginPath();
  switch(s){
    case 'redondo': c.arc(0,-26,23,0,7); break;
    case 'huevo': c.ellipse(0,-28,21,26,0,0,7); break;
    case 'capsula': rr(c,-19,-56,38,52,19); break;
    case 'gota': c.moveTo(0,-60); c.bezierCurveTo(14,-44,23,-34,23,-22); c.arc(0,-22,23,0,Math.PI); c.bezierCurveTo(-23,-34,-14,-44,0,-60); break;
    case 'blandito': rr(c,-24,-49,48,45,16); break;
    case 'nube': for(const [x,y,r] of [[-12,-20,15],[12,-20,15],[-6,-36,13],[9,-37,14],[0,-16,17]]){ c.moveTo(x+r,y); c.arc(x,y,r,0,7); } break;
    case 'estrella': for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?15:30,x=Math.cos(a)*r,y=-26+Math.sin(a)*r*0.95; k?c.lineTo(x,y):c.moveTo(x,y);} c.closePath(); break;
    case 'corazon': c.moveTo(0,-2); c.bezierCurveTo(-36,-20,-28,-60,0,-44); c.bezierCurveTo(28,-60,36,-20,0,-2); break;
    case 'gema': c.moveTo(-14,-54); c.lineTo(14,-54); c.lineTo(27,-38); c.lineTo(0,-2); c.lineTo(-27,-38); c.closePath(); break;
    case 'gelatina': c.moveTo(-24,-4); c.lineTo(-18,-46); c.quadraticCurveTo(0,-58,18,-46); c.lineTo(24,-4); c.quadraticCurveTo(0,2,-24,-4); break;
    case 'fantasma': c.moveTo(-22,-4); c.lineTo(-22,-30); c.arc(0,-30,22,Math.PI,0); c.lineTo(22,-4); for(let k=0;k<4;k++){ const x=22-k*11; c.quadraticCurveTo(x-2.75,-12,x-5.5,-4); c.quadraticCurveTo(x-8.25,4,x-11,-4); } c.closePath(); break;
    case 'pera': c.moveTo(0,-56); c.bezierCurveTo(12,-56,12,-42,22,-30); c.bezierCurveTo(32,-16,22,-2,0,-2); c.bezierCurveTo(-22,-2,-32,-16,-22,-30); c.bezierCurveTo(-12,-42,-12,-56,0,-56); break;
    case 'seta': c.moveTo(-16,-4); c.lineTo(-16,-22); c.lineTo(-28,-24); c.bezierCurveTo(-30,-48,-16,-54,0,-54); c.bezierCurveTo(16,-54,30,-48,28,-24); c.lineTo(16,-22); c.lineTo(16,-4); c.quadraticCurveTo(0,2,-16,-4); break;
    case 'octo': c.moveTo(-22,-14); c.arc(0,-30,23,Math.PI*.85,Math.PI*.15); for(let k=0;k<5;k++){ const x=20-k*10; c.quadraticCurveTo(x+2,0,x-3,-2); c.quadraticCurveTo(x-6,-6,x-10,-4); } c.closePath(); break;
    case 'bellota': c.moveTo(-20,-34); c.quadraticCurveTo(-22,-6,0,-2); c.quadraticCurveTo(22,-6,20,-34); c.quadraticCurveTo(24,-52,0,-52); c.quadraticCurveTo(-24,-52,-20,-34); break;
    case 'manzana': c.moveTo(0,-44); c.bezierCurveTo(-8,-54,-30,-50,-26,-26); c.bezierCurveTo(-22,-4,-8,0,0,-4); c.bezierCurveTo(8,0,22,-4,26,-26); c.bezierCurveTo(30,-50,8,-54,0,-44); break;
    case 'cubo': rr(c,-22,-48,44,44,10); break;
    case 'pez': c.ellipse(2,-27,22,23,0,0,7); c.moveTo(-16,-27); c.lineTo(-32,-40); c.quadraticCurveTo(-27,-27,-32,-14); c.closePath(); break;
    case 'gato': c.arc(0,-26,23,0,7); for(const s of [-1,1]){ c.moveTo(s*21,-34); c.lineTo(s*17,-56); c.lineTo(s*4,-47); c.closePath(); } break;
    case 'conejo': c.ellipse(0,-27,21,24,0,0,7); for(const s of [-1,1]){ c.moveTo(s*12+6,-46); c.ellipse(s*9,-60,6,17,s*.15,0,7); } break;
    case 'fresa': c.moveTo(0,-2); c.bezierCurveTo(-34,-14,-30,-52,0,-50); c.bezierCurveTo(30,-52,34,-14,0,-2); break;
    case 'flor': for(let k=0;k<6;k++){ const a=k*Math.PI/3-Math.PI/2, x=Math.cos(a)*13, y=-28+Math.sin(a)*13; c.moveTo(x+12,y); c.arc(x,y,12,0,7); } c.moveTo(16,-28); c.arc(0,-28,16,0,7); break;
    case 'hexagono': for(let k=0;k<6;k++){ const a=k*Math.PI/3, x=Math.cos(a)*25, y=-27+Math.sin(a)*25; k?c.lineTo(x,y):c.moveTo(x,y); } c.closePath(); break;
    case 'pompon': for(let k=0;k<=36;k++){ const a=k*Math.PI/18, r=23+(k%2?2.5:-1); const x=Math.cos(a)*r, y=-27+Math.sin(a)*r; k?c.lineTo(x,y):c.moveTo(x,y); } c.closePath(); break;
    case 'onigiri': c.moveTo(0,-54); c.quadraticCurveTo(8,-54,26,-18); c.quadraticCurveTo(32,-2,14,-2); c.lineTo(-14,-2); c.quadraticCurveTo(-32,-2,-26,-18); c.quadraticCurveTo(-8,-54,0,-54); break;
    case 'medusa': c.moveTo(-24,-20); c.arc(0,-26,24,Math.PI*1.05,Math.PI*1.95); c.lineTo(24,-12); for(let k=0;k<4;k++){const x=24-k*12; c.quadraticCurveTo(x-3,-2,x-6,-8); c.quadraticCurveTo(x-9,-2,x-12,-10);} c.closePath(); break;
  }
}
function star(c,x,y,r){c.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,q=k%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}c.closePath();}
function heart(c,x,y,r){c.beginPath();c.moveTo(x,y+r*.9);c.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.5);c.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9);c.closePath();}
function glossy(c,x,y,r,col){const g=c.createRadialGradient(x-r*.35,y-r*.35,1,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.45,col);g.addColorStop(1,shade(col,-.3));c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();}

function drawBack(c,o,t,mv){
  const A=o.acc,b=o.back;
  if(b==='mariposa'||b==='libelula'){
    const f=Math.sin(t*(mv?14:4))*.25;
    for(const s of [-1,1]){ c.save(); c.translate(s*8,-32); c.scale(s*(1-Math.abs(f)*.6),1);
      const g=c.createLinearGradient(0,-30,30,10); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(.5,A); g.addColorStop(1,shade(A,-.25));
      c.fillStyle=g; c.globalAlpha=b==='libelula'?.6:.92;
      if(b==='mariposa'){ c.beginPath(); c.ellipse(16,-12,16,13,-.5,0,7); c.fill(); c.beginPath(); c.ellipse(13,10,10,9,.5,0,7); c.fill(); }
      else { c.beginPath(); c.ellipse(20,-8,22,6,-.35,0,7); c.fill(); c.beginPath(); c.ellipse(18,6,18,5,.3,0,7); c.fill(); }
      c.globalAlpha=1; c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=1.5; c.stroke();
      el(12,-16,5,3,'rgba(255,255,255,.85)'); c.restore(); }
  } else if(b==='angel'){
    const f=Math.sin(t*(mv?10:3))*.15;
    for(const s of [-1,1]){ c.save(); c.translate(s*12,-32); c.scale(s,1); c.rotate(-f);
      for(let k=0;k<3;k++){ c.fillStyle=k%2?'#eaf8ff':'#ffffff'; c.beginPath(); c.ellipse(12+k*5,-6+k*7,15-k*2,7,-.4+k*.25,0,7); c.fill(); c.strokeStyle='rgba(120,190,230,.6)'; c.lineWidth=1.2; c.stroke(); }
      c.restore(); }
  } else if(b==='aletas'){
    for(const s of [-1,1]){ c.save(); c.translate(s*20,-22); c.scale(s,1); c.rotate(Math.sin(t*(mv?10:3))*.25);
      const g=c.createLinearGradient(0,0,18,0); g.addColorStop(0,A); g.addColorStop(1,'rgba(255,255,255,.8)'); c.fillStyle=g;
      c.beginPath(); c.moveTo(0,-6); c.quadraticCurveTo(22,-14,20,4); c.quadraticCurveTo(10,6,0,6); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.5; c.stroke(); c.restore(); }
  } else if(b==='helice'){
    c.fillStyle='#e8f6ff'; c.fillRect(-2,-12,4,8);
  } else if(b==='mochila'){
    for(const s of [-1,1]){ const g=c.createLinearGradient(s*18,-44,s*30,-10); g.addColorStop(0,'#fff'); g.addColorStop(.5,A); g.addColorStop(1,shade(A,-.3)); c.fillStyle=g; rr(c,s*24-7,-42,14,30,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.5; c.stroke();
      for(let k=0;k<2;k++){const ph=(t*.8+k*.5+(s>0?.25:0))%1; c.globalAlpha=1-ph; c.beginPath(); c.arc(s*24+Math.sin(ph*8)*3,-8+ph*22,2+ph*3,0,7); c.stroke(); } c.globalAlpha=1; }
  } else if(b==='capa'){
    const w=Math.sin(t*(mv?8:2))*5; const g=c.createLinearGradient(0,-44,0,4); g.addColorStop(0,shade(A,.2)); g.addColorStop(1,shade(A,-.3)); c.fillStyle=g;
    c.beginPath(); c.moveTo(-16,-40); c.quadraticCurveTo(-28,-14,-24+w,2); c.lineTo(24+w,2); c.quadraticCurveTo(28,-14,16,-40); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=1.5; c.stroke();
  } else if(b==='murcielago'||b==='dragon'){
    const f=Math.sin(t*(mv?12:3))*.2;
    for(const s of [-1,1]){ c.save(); c.translate(s*12,-34); c.scale(s,1); c.rotate(-f);
      const g=c.createLinearGradient(0,-20,34,10); g.addColorStop(0,b==='dragon'?shade(A,.3):'#4a3a6a'); g.addColorStop(1,b==='dragon'?shade(A,-.3):'#1a1430'); c.fillStyle=g;
      c.beginPath(); c.moveTo(0,0); c.lineTo(20,-22); c.lineTo(36,-10); c.quadraticCurveTo(30,-4,32,4); c.quadraticCurveTo(24,0,22,8); c.quadraticCurveTo(14,2,10,10); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=1.2; c.stroke(); c.restore(); }
  } else if(b==='hada'||b==='burbuja'){
    const f=Math.sin(t*(mv?16:5))*.2;
    for(const s of [-1,1]){ c.save(); c.translate(s*8,-32); c.scale(s*(1-Math.abs(f)*.5),1);
      for(const [x,y,rx,ry,a] of [[16,-12,15,9,-.6],[12,8,10,6,.5]]){ const g=c.createRadialGradient(x-4,y-3,1,x,y,rx); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(.6,b==='hada'?'rgba(255,220,250,.45)':'rgba(190,240,255,.35)'); g.addColorStop(1,b==='hada'?A:'rgba(90,200,240,.5)'); c.fillStyle=g; c.globalAlpha=.85; c.beginPath(); c.ellipse(x,y,rx,ry,a,0,7); c.fill(); c.globalAlpha=1; c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1.2; c.stroke(); }
      if(b==='hada'){ c.fillStyle='#fff'; c.globalAlpha=.5+.5*Math.sin(t*4); star(c,22,-16,2.5); c.fill(); c.globalAlpha=1; } c.restore(); }
  } else if(b==='caparazon'){
    const g=c.createRadialGradient(-6,-40,2,0,-28,30); g.addColorStop(0,shade(A,.4)); g.addColorStop(1,shade(A,-.35)); c.fillStyle=g; c.beginPath(); c.ellipse(-6,-28,26,24,0,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1.5; for(const [x,y] of [[-6,-28],[-18,-36],[6,-36],[-18,-18],[6,-18]]){ c.beginPath(); for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.lineTo(x+Math.cos(a)*6,y+Math.sin(a)*6); } c.closePath(); c.stroke(); }
  } else if(b==='cohete'){
    c.save(); c.translate(-20,-28); const g=c.createLinearGradient(-8,0,8,0); g.addColorStop(0,'#c8d0e0'); g.addColorStop(.5,'#ffffff'); g.addColorStop(1,'#9aa8c0'); c.fillStyle=g; rr(c,-7,-18,14,30,7); c.fill(); c.fillStyle=A; c.beginPath(); c.moveTo(-7,-12); c.quadraticCurveTo(0,-30,7,-12); c.fill(); glossy(c,0,-4,3.5,'#5ec8f5');
    const fl=6+Math.sin(t*30)*3*(mv?2:1); c.fillStyle='#ffb347'; c.beginPath(); c.moveTo(-5,12); c.lineTo(0,12+fl*2); c.lineTo(5,12); c.fill(); c.fillStyle='#ffe14d'; c.beginPath(); c.moveTo(-2.5,12); c.lineTo(0,12+fl); c.lineTo(2.5,12); c.fill(); c.restore();
  } else if(b==='colagato'){
    c.strokeStyle=o.body; c.lineWidth=6; c.lineCap='round'; c.beginPath(); const w=Math.sin(t*(mv?6:2))*6; c.moveTo(-18,-10); c.bezierCurveTo(-34,-10,-36,-30+w,-28,-40+w); c.stroke(); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=1.5; c.stroke(); c.lineCap='butt'; glossy(c,-28,-40+w,4,A);
  } else if(b==='colazorro'){
    c.save(); c.translate(-18,-12); c.rotate(-.5+Math.sin(t*(mv?6:2))*.15); const g=c.createLinearGradient(0,0,-30,0); g.addColorStop(0,A); g.addColorStop(.75,shade(A,-.1)); g.addColorStop(.76,'#ffffff'); g.addColorStop(1,'#ffffff'); c.fillStyle=g; c.beginPath(); c.ellipse(-16,0,18,8,0,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=1.2; c.stroke(); c.restore();
  } else if(b==='peluche'){
    c.save(); c.translate(-18,-30); c.rotate(-.2); glossy(c,0,0,11,A); glossy(c,-7,-9,4,A); glossy(c,7,-9,4,A); el(-3,-1,1.3,1.3,'#101420'); el(3,-1,1.3,1.3,'#101420'); el(0,3,2.5,1.6,shade(A,.5)); c.restore();
  } else if(b==='alasoscuras'||b==='alascristal'){
    const f=Math.sin(t*(mv?12:3))*.18, dark=b==='alasoscuras';
    for(const s of [-1,1]){ c.save(); c.translate(s*12,-34); c.scale(s,1); c.rotate(-f);
      const g=c.createLinearGradient(0,-26,40,10); if(dark){ g.addColorStop(0,'#5a1030'); g.addColorStop(1,'#14040c'); } else { g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(.6,'rgba(190,240,255,.45)'); g.addColorStop(1,'rgba(90,200,240,.6)'); } c.fillStyle=g;
      c.beginPath(); c.moveTo(0,0); c.lineTo(14,-28); c.lineTo(22,-14); c.lineTo(38,-22); c.lineTo(30,-2); c.lineTo(40,6); c.lineTo(18,8); c.closePath(); c.fill(); c.strokeStyle=dark?'#ff2a4a':'#ffffff'; c.lineWidth=1.4; c.stroke(); c.restore(); }
  } else if(b==='arcoback'){
    ['#ff6f6f','#ffb347','#ffe14d','#5fd35f','#5ec8f5','#c78bff'].forEach((col,k)=>{ c.strokeStyle=col; c.lineWidth=3.2; c.beginPath(); c.arc(0,-24,40-k*3.2,Math.PI*1.05,Math.PI*1.95); c.stroke(); });
  } else if(b==='cola'){
    c.save(); c.translate(-20,-16); c.rotate(Math.sin(t*(mv?12:3))*.3);
    const g=c.createLinearGradient(0,0,-24,0); g.addColorStop(0,A); g.addColorStop(1,'rgba(255,255,255,.85)'); c.fillStyle=g;
    c.beginPath(); c.moveTo(4,0); c.lineTo(-22,-14); c.quadraticCurveTo(-14,0,-22,14); c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.5; c.stroke(); c.restore();
  }
}
function drawBackFront(c,o,t,mv){ // hélice y globo por delante
  if(o.back==='globo'){ const hw=BODY[o.shape].hw, bx=hw+12+Math.sin(t*1.3)*3, by=BODY[o.shape].top-34+Math.sin(t*1.7)*3; c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(hw+1,-20); c.quadraticCurveTo(hw+16,-30,bx,by+16); c.stroke(); const g=c.createRadialGradient(bx-5,by-6,1,bx,by,16); g.addColorStop(0,'#fff'); g.addColorStop(.45,o.acc); g.addColorStop(1,shade(o.acc,-.3)); c.fillStyle=g; c.beginPath(); c.ellipse(bx,by,12,15,0,0,7); c.fill(); c.fillStyle=shade(o.acc,-.3); c.beginPath(); c.moveTo(bx-3,by+17); c.lineTo(bx+3,by+17); c.lineTo(bx,by+14); c.fill(); el(bx-4,by-7,4,2.5,'rgba(255,255,255,.85)'); return; }
  if(o.back!=='helice') return; const top=BODY[o.shape].top; const sp=t*(mv?30:10);
  c.fillStyle='#cfe8f5'; c.fillRect(-1.5,top-10,3,10);
  c.fillStyle=o.acc; for(const s of [0,Math.PI]){ c.beginPath(); c.ellipse(0,top-11,20*Math.abs(Math.cos(sp+s)),4,0,0,7); c.fill(); }
  glossy(c,0,top-11,3.5,o.acc);
}
function drawPattern(c,o,t){
  const p=o.pattern,B2=o.body2;
  if(p==='barriga'){ el(0,-16,14,13,shade(o.body,.55)); }
  else if(p==='degradado'){ const g=c.createLinearGradient(0,-60,0,0); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,B2); c.fillStyle=g; c.fillRect(-40,-70,80,80); }
  else if(p==='rayas'){ c.fillStyle=B2; c.globalAlpha=.7; for(let y=-60;y<5;y+=12) c.fillRect(-40,y,80,5); c.globalAlpha=1; }
  else if(p==='presos'){ c.fillStyle='#14141a'; c.globalAlpha=.88; for(let x=-42;x<42;x+=11) c.fillRect(x,-64,5,72); c.globalAlpha=1; }
  else if(p==='lunares'){ c.fillStyle=B2; for(const [x,y,r] of [[-12,-36,5],[10,-42,4],[14,-18,6],[-8,-12,4],[0,-28,3],[-18,-22,3]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } }
  else if(p==='burbujas'){ c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=1.5; for(const [x,y,r] of [[-12,-14,5],[12,-20,7],[-4,-40,4],[16,-38,3],[-16,-30,3],[4,-10,3]]){ c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); el(x-r*.35,y-r*.35,r*.3,r*.18,'rgba(255,255,255,.9)'); } }
  else if(p==='arcoiris'){ const cols=['#ff6f6f','#ffb347','#ffe14d','#5fd35f','#5ec8f5','#c78bff']; c.globalAlpha=.55; cols.forEach((col,k)=>{ c.fillStyle=col; c.fillRect(-40,-62+k*11,80,11); }); c.globalAlpha=1; }
  else if(p==='estrellitas'){ c.fillStyle=B2; for(const [x,y,r] of [[-12,-36,5],[11,-40,4],[13,-16,6],[-10,-14,4],[0,-26,3]]){ star(c,x,y,r); c.fill(); } }
  else if(p==='cuadros'){ c.fillStyle=B2; c.globalAlpha=.55; for(let y=-64;y<6;y+=10) for(let x=-40;x<40;x+=10) if(((x+y)/10)&1) c.fillRect(x,y,10,10); c.globalAlpha=1; }
  else if(p==='galaxia'){ c.fillStyle='rgba(30,20,90,.55)'; c.fillRect(-40,-70,80,80); c.fillStyle='#fff'; for(let k=0;k<14;k++){ const a=hash(k*3.3),b=hash(k*7.7); c.globalAlpha=.5+.5*Math.sin(t*2+k); c.beginPath(); c.arc(-26+a*52,-54+b*52,k%4?1:1.8,0,7); c.fill(); } c.globalAlpha=.5; el(6,-34,12,5,B2); c.globalAlpha=1; }
  else if(p==='corazones'){ c.fillStyle=B2; for(const [x,y,r] of [[-12,-36,4],[11,-40,3.5],[13,-16,5],[-10,-14,4],[1,-27,3]]){ heart(c,x,y,r); c.fill(); } }
  else if(p==='cebra'){ c.strokeStyle=B2; c.lineWidth=4; for(let k=-4;k<5;k++){ c.beginPath(); c.moveTo(-40,-50+k*10); c.quadraticCurveTo(-10,-58+k*10,0,-46+k*10); c.quadraticCurveTo(14,-36+k*10,40,-44+k*10); c.stroke(); } }
  else if(p==='vaca'){ c.fillStyle=B2; for(const [x,y,r] of [[-14,-40,8],[12,-20,9],[-8,-14,5],[16,-44,6]]){ c.beginPath(); c.moveTo(x+r,y); for(let k=1;k<=8;k++){ const a=k*Math.PI/4, rr2=r*(.7+.5*hash(x+y+k)); c.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2); } c.fill(); } }
  else if(p==='ondas'){ c.strokeStyle=B2; c.lineWidth=3; c.globalAlpha=.8; for(let y=-58;y<0;y+=10){ c.beginPath(); for(let x=-40;x<=40;x+=4) c.lineTo(x,y+Math.sin(x*.25+t*2)*2.5); c.stroke(); } c.globalAlpha=1; }
  else if(p==='escamas'){ c.strokeStyle=B2; c.lineWidth=1.8; c.globalAlpha=.75; for(let y=-60;y<4;y+=8) for(let x=-40+((y/8)&1)*5;x<40;x+=10){ c.beginPath(); c.arc(x,y,5,0,Math.PI); c.stroke(); } c.globalAlpha=1; }
  else if(p==='purpurina'){ for(let k=0;k<30;k++){ const x=-28+hash(k*2.1)*56, y=-58+hash(k*5.3)*56; c.globalAlpha=.4+.6*Math.abs(Math.sin(t*3+k)); c.fillStyle=k%3?'#fff':B2; c.fillRect(x,y,2,2); } c.globalAlpha=1; }
  else if(p==='nubes'){ for(const [x,y] of [[-12,-40],[12,-22],[-4,-12]]){ el(x,y,7,4.5,'#fff'); el(x-5,y+1,4.5,3.5,'#fff'); el(x+5,y+1,4.5,3.5,'#fff'); } }
  else if(p==='flores'){ for(const [x,y] of [[-12,-38],[12,-42],[14,-18],[-10,-14],[1,-27]]){ for(let k=0;k<5;k++){ const a=k*Math.PI*.4; el(x+Math.cos(a)*3,y+Math.sin(a)*3,2.4,2.4,B2); } el(x,y,1.6,1.6,'#ffe14d'); } }
  else if(p==='tigre'){ c.fillStyle=B2; for(const s of [-1,1]) for(let k=0;k<4;k++){ const y=-50+k*12; c.beginPath(); c.moveTo(s*30,y); c.lineTo(s*12,y+3); c.lineTo(s*30,y+7); c.fill(); } }
  else if(p==='zigzag'){ c.strokeStyle=B2; c.lineWidth=3.5; for(let y=-52;y<0;y+=14){ c.beginPath(); for(let x=-40;x<=40;x+=8) c.lineTo(x,y+((x/8)&1?5:0)); c.stroke(); } }
  else if(p==='jirafa'){ c.fillStyle=B2; for(let k=0;k<12;k++){ const x=-26+(k%4)*16+((k/4|0)%2)*8, y=-50+(k/4|0)*16; rr(c,x-5,y-5,10+hash(k)*3,9+hash(k*3)*3,4); c.fill(); } }
  else if(p==='puntos'){ c.fillStyle=B2; for(let y=-58;y<4;y+=8) for(let x=-30+((y/8)&1)*4;x<30;x+=8){ c.beginPath(); c.arc(x,y,1.6,0,7); c.fill(); } }
  else if(p==='rombos'){ c.fillStyle=B2; c.globalAlpha=.6; for(let y=-60;y<6;y+=14) for(let x=-36+((y/14)&1)*7;x<36;x+=14){ c.beginPath(); c.moveTo(x,y-6); c.lineTo(x+5,y); c.lineTo(x,y+6); c.lineTo(x-5,y); c.fill(); } c.globalAlpha=1; }
  else if(p==='espiral'){ c.strokeStyle=B2; c.lineWidth=3; c.beginPath(); for(let k=0;k<60;k++){ const a=k*.35+t, r=k*.55; c.lineTo(Math.cos(a)*r,-26+Math.sin(a)*r); } c.stroke(); }
  else if(p==='camuflaje'){ for(const [x,y,r,k] of [[-12,-40,9,0],[10,-30,8,1],[-4,-14,10,2],[14,-50,6,1],[-18,-22,6,2]]){ c.fillStyle=k===0?B2:k===1?shade(B2,-.3):shade(o.body,-.25); c.beginPath(); c.ellipse(x,y,r,r*.7,k,0,7); c.fill(); } }
  else if(p==='sandia'){ c.fillStyle='#2a9a3a'; c.fillRect(-40,-14,80,20); c.fillStyle='#ff6f7a'; c.fillRect(-40,-70,80,52); c.fillStyle='#fff'; c.fillRect(-40,-18,80,4); c.fillStyle='#2a1a1a'; for(const [x,y] of [[-10,-40],[8,-46],[-2,-30],[14,-32],[-16,-28]]){ c.beginPath(); c.ellipse(x,y,1.4,2.4,0,0,7); c.fill(); } }
  else if(p==='mitad'){ c.fillStyle=B2; c.fillRect(0,-70,40,80); }
}
function drawEyes(c,o,t){
  if(typeof drawEyesX==='function'&&drawEyesX(c,o,t)) return;
  const E=o.eyes,EC=o.eyeC,y=-30,dx=9; const blink=(t%4)>3.85;
  const pupil=(x,r)=>{ if(blink){ c.strokeStyle=EC; c.lineWidth=2.5; c.lineCap='round'; c.beginPath(); c.moveTo(x-r,y); c.lineTo(x+r,y); c.stroke(); return; }
    el(x,y,r,r*1.15,EC); el(x-r*.35,y-r*.45,r*.38,r*.38,'#fff'); el(x+r*.35,y+r*.4,r*.15,r*.15,'#fff'); };
  c.lineCap='round';
  switch(E){
    case 'redondos': pupil(-dx+2,4); pupil(dx+2,4); break;
    case 'grandes': for(const x of [-dx+2,dx+2]){ if(blink){pupil(x,6);continue;} el(x,y,6.5,8,'#fff'); el(x+.5,y+1,5,6.5,EC); el(x+.5,y+2,2.5,3,'#000'); el(x-1.5,y-2.5,2,2,'#fff'); } break;
    case 'felices': c.strokeStyle=EC; c.lineWidth=3; for(const x of [-dx+2,dx+2]){ c.beginPath(); c.arc(x,y+2,4.5,Math.PI*1.1,Math.PI*1.9); c.stroke(); } break;
    case 'dormidos': c.strokeStyle=EC; c.lineWidth=3; for(const x of [-dx+2,dx+2]){ c.beginPath(); c.arc(x,y-2,4.5,Math.PI*.1,Math.PI*.9); c.stroke(); } break;
    case 'estrella': for(const x of [-dx+2,dx+2]){ c.fillStyle=EC; star(c,x,y,6.5); c.fill(); el(x-1.5,y-2,1.5,1.5,'#fff'); } break;
    case 'corazon': for(const x of [-dx+2,dx+2]){ c.fillStyle=EC; heart(c,x,y,5); c.fill(); el(x-2,y-2,1.5,1.2,'#fff'); } break;
    case 'visor': { const g=c.createLinearGradient(0,y-8,0,y+8); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(.5,EC); g.addColorStop(1,shade(EC,-.3)); c.fillStyle=g; rr(c,-16,y-7,34,14,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=2; c.stroke(); el(-6,y-3,8,2,'rgba(255,255,255,.85)'); break; }
    case 'ciclope': if(blink){pupil(2,8);break;} el(2,y,9,10,'#fff'); el(3,y+1,6.5,7.5,EC); el(3,y+2,3,3.5,'#000'); el(0,y-3,2.5,2.5,'#fff'); break;
    case 'pixel': c.fillStyle=EC; for(const x of [-dx+2,dx+2]) c.fillRect(x-3,y-(blink?1:4),6,blink?2:8); break;
    case 'gafas': { for(const x of [-dx+2,dx+2]){ const g=c.createLinearGradient(0,y-7,0,y+6); g.addColorStop(0,'#5a6a8a'); g.addColorStop(1,'#10142a'); c.fillStyle=g; rr(c,x-7,y-6,14,11,5); c.fill(); c.strokeStyle=EC==='#2a2f45'?'#ffffff':EC; c.lineWidth=2; c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.moveTo(x-5,y-4); c.lineTo(x-1,y-4); c.lineTo(x-4,y+2); c.closePath(); c.fill(); } c.strokeStyle=EC==='#2a2f45'?'#ffffff':EC; c.lineWidth=2; c.beginPath(); c.moveTo(-dx+9,y-2); c.lineTo(dx-5,y-2); c.stroke(); break; }
    case 'brillantes': for(const x of [-dx+2,dx+2]){ if(blink){pupil(x,6);continue;} el(x,y,6,7.5,EC); el(x,y+2,4,4,shade(EC,.3)); c.fillStyle='#fff'; star(c,x-2,y-3,3.2); c.fill(); el(x+2.5,y+3,1.3,1.3,'#fff'); } break;
    case 'pestanas': pupil(-dx+2,4); pupil(dx+2,4); if(!blink){ c.strokeStyle=EC; c.lineWidth=1.8; for(const x of [-dx+2,dx+2]) for(const a of [-.6,0,.6]){ c.beginPath(); c.moveTo(x+Math.sin(a)*4,y-4.5); c.lineTo(x+Math.sin(a)*7,y-8); c.stroke(); } } break;
    case 'puntitos': el(-dx+3,y,2,2.2,EC); el(dx+1,y,2,2.2,EC); break;
    case 'espiral': c.strokeStyle=EC; c.lineWidth=1.6; for(const x of [-dx+2,dx+2]){ c.beginPath(); for(let k=0;k<26;k++){ const a=k*.55+t*3, r=k*.22; c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r); } c.stroke(); } break;
    case 'gato': for(const x of [-dx+2,dx+2]){ if(blink){pupil(x,5);continue;} el(x,y,5.5,6.5,shade(EC,.45)); el(x,y,1.6,5.5,'#101420'); el(x-2,y-2.5,1.5,1.5,'#fff'); } break;
    case 'robot': for(const x of [-dx+2,dx+2]){ c.fillStyle='#101420'; rr(c,x-6,y-5,12,10,3); c.fill(); c.fillStyle=EC; c.globalAlpha=.6+.4*Math.sin(t*4); c.fillRect(x-4,y-(blink?.5:3),8,blink?1:6); c.globalAlpha=1; } break;
    case 'luna': c.fillStyle=EC; for(const x of [-dx+2,dx+2]){ c.beginPath(); c.arc(x,y,5,Math.PI*.15,Math.PI*1.85); c.arc(x+3,y,3.5,Math.PI*1.7,Math.PI*.3,true); c.closePath(); c.fill(); } break;
    case 'enorme': for(const x of [-dx+1,dx+3]){ if(blink){pupil(x,7);continue;} el(x,y,8,9.5,'#fff'); el(x+1,y+1.5,6.5,7.5,EC); el(x+1,y+2,3,3.5,'#000'); el(x-2,y-3,3,3,'#fff'); el(x+3,y+4,1.4,1.4,'#fff'); } break;
    case 'llorando': pupil(-dx+2,4); pupil(dx+2,4); c.fillStyle='rgba(120,210,255,.9)'; for(const x of [-dx+2,dx+2]){ const ph=(t*1.5+x)%1; c.beginPath(); c.ellipse(x+2,y+6+ph*8,1.6,2.6,0,0,7); c.fill(); } break;
    case 'kawaii': for(const x of [-dx+2,dx+2]){ if(blink){pupil(x,6);continue;} el(x,y,6.5,7.5,EC); el(x-2,y-2.5,2.6,2.6,'#fff'); el(x+2,y+2,1.4,1.4,'#fff'); el(x+2.6,y-3.4,.9,.9,'#fff'); } break;
    case 'raya': c.strokeStyle=EC; c.lineWidth=2.6; for(const x of [-dx+2,dx+2]){ c.beginPath(); c.moveTo(x-4,y); c.lineTo(x+4,y); c.stroke(); } break;
    case 'guino': pupil(-dx+2,4); c.strokeStyle=EC; c.lineWidth=3; c.beginPath(); c.arc(dx+2,y+2,4.5,Math.PI*1.1,Math.PI*1.9); c.stroke(); break;
    case 'anime': for(const x of [-dx+2,dx+2]){ if(blink){pupil(x,6);continue;} el(x,y,6,8.5,'#fff'); const g=c.createLinearGradient(0,y-7,0,y+7); g.addColorStop(0,shade(EC,-.4)); g.addColorStop(1,shade(EC,.45)); c.fillStyle=g; c.beginPath(); c.ellipse(x+.5,y+.5,4.8,7.2,0,0,7); c.fill(); el(x+.5,y+1,2.2,3,shade(EC,-.6)); el(x-1.5,y-3.5,2.2,2.6,'#fff'); el(x+2.2,y+3.2,1.2,1.2,'#fff'); c.strokeStyle=shade(EC,-.5); c.lineWidth=1.8; c.beginPath(); c.arc(x,y+2,8,Math.PI*1.2,Math.PI*1.8); c.stroke(); } break;
    case 'sorpresa': for(const x of [-dx+2,dx+2]){ if(blink){pupil(x,6);continue;} el(x,y,6,6.5,'#fff'); c.strokeStyle='rgba(0,0,0,.15)'; c.lineWidth=1; c.beginPath(); c.arc(x,y,6,0,7); c.stroke(); el(x,y,1.8,2,EC); } break;
    case 'enfadado': pupil(-dx+2,3.6); pupil(dx+2,3.6); c.strokeStyle=EC; c.lineWidth=2.6; c.beginPath(); c.moveTo(-dx-4,y-9); c.lineTo(-dx+6,y-5); c.moveTo(dx+8,y-9); c.lineTo(dx-2,y-5); c.stroke(); break;
    case 'triste': pupil(-dx+2,3.8); pupil(dx+2,3.8); c.strokeStyle=EC; c.lineWidth=2.2; c.beginPath(); c.moveTo(-dx-3,y-6); c.lineTo(-dx+6,y-10); c.moveTo(dx+7,y-6); c.lineTo(dx-2,y-10); c.stroke(); break;
    case 'x': c.strokeStyle=EC; c.lineWidth=2.6; for(const x of [-dx+2,dx+2]){ c.beginPath(); c.moveTo(x-4,y-4); c.lineTo(x+4,y+4); c.moveTo(x+4,y-4); c.lineTo(x-4,y+4); c.stroke(); } break;
    case 'diamante': for(const x of [-dx+2,dx+2]){ if(blink){pupil(x,5);continue;} const g=c.createLinearGradient(x-5,y-7,x+5,y+7); g.addColorStop(0,'#ffffff'); g.addColorStop(.5,EC); g.addColorStop(1,shade(EC,-.35)); c.fillStyle=g; c.beginPath(); c.moveTo(x,y-7); c.lineTo(x+5.5,y); c.lineTo(x,y+7); c.lineTo(x-5.5,y); c.closePath(); c.fill(); el(x-1.5,y-2.5,1.4,1.4,'#fff'); } break;
    case 'flor': for(const x of [-dx+2,dx+2]){ if(blink){pupil(x,5);continue;} for(let k=0;k<5;k++){ const a=k*1.257+t*.6; el(x+Math.cos(a)*3.2,y+Math.sin(a)*3.2,2.6,2.6,EC); } el(x,y,2,2,'#ffe14d'); } break;
    case 'arcoiris': for(const x of [-dx+2,dx+2]){ if(blink){pupil(x,6);continue;} ['#c78bff','#5ec8f5','#5fd35f','#ffe14d','#ff6f6f'].forEach((cc,k)=>el(x,y,6.5-k*1.2,7.5-k*1.3,cc)); el(x-2,y-2.5,1.6,1.6,'#fff'); } break;
    case 'somnolientos': for(const x of [-dx+2,dx+2]){ el(x,y+1,4,4.4,EC); c.fillStyle=o.body; c.fillRect(x-6,y-6,12,6); c.strokeStyle=shade(EC,-.1); c.lineWidth=2.2; c.beginPath(); c.moveTo(x-5,y); c.lineTo(x+5,y); c.stroke(); } break;
    case 'mirada': for(const x of [-dx+2,dx+2]){ if(blink){pupil(x,5);continue;} el(x,y,5.5,5,'#fff'); el(x+2.6,y+.5,2.6,3,EC); c.strokeStyle=shade(EC,-.1); c.lineWidth=2; c.beginPath(); c.moveTo(x-6,y-3.5); c.lineTo(x+6,y-4.5); c.stroke(); } break;
  }
  c.lineCap='butt';
}
function drawMouth(c,o){
  if(typeof drawMouthX==='function'&&drawMouthX(c,o)){ c.lineCap='butt'; return; }
  const y=-19,M=o.mouth,col=shade(o.eyeC,-.1); c.strokeStyle=col; c.lineWidth=2.2; c.lineCap='round';
  switch(M){
    case 'sonrisa': c.beginPath(); c.arc(2,y-3,5,Math.PI*.2,Math.PI*.8); c.stroke(); break;
    case 'abierta': c.fillStyle='#8a2a3a'; c.beginPath(); c.arc(2,y-2,5,0,Math.PI); c.closePath(); c.fill(); el(2,y+1.5,2.5,1.5,'#ff8aa8'); break;
    case 'gato': c.beginPath(); c.arc(-1,y-1,3,0,Math.PI); c.arc(5,y-1,3,0,Math.PI); c.stroke(); break;
    case 'o': c.beginPath(); c.arc(2,y,2.8,0,7); c.stroke(); break;
    case 'lengua': c.beginPath(); c.arc(2,y-3,5,Math.PI*.15,Math.PI*.85); c.stroke(); el(4,y+2,2.5,3,'#ff6f8f'); break;
    case 'neutra': c.beginPath(); c.moveTo(-2,y); c.lineTo(6,y); c.stroke(); break;
    case 'colmillo': c.beginPath(); c.arc(2,y-3,5,Math.PI*.2,Math.PI*.8); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(4,y+1); c.lineTo(6.5,y+1); c.lineTo(5.2,y+4.5); c.closePath(); c.fill(); break;
    case 'beso': c.fillStyle='#ff6f8f'; heart(c,3,y-1,3.2); c.fill(); break;
    case 'risa': c.fillStyle='#8a2a3a'; c.beginPath(); c.moveTo(-4,y-3); c.lineTo(8,y-3); c.quadraticCurveTo(8,y+6,2,y+6); c.quadraticCurveTo(-4,y+6,-4,y-3); c.fill(); c.fillStyle='#fff'; c.fillRect(-3,y-3,10,2); el(2,y+3.5,3,1.6,'#ff8aa8'); break;
    case 'ola': c.beginPath(); for(let x=-4;x<=8;x+=1) c.lineTo(x,y-1+Math.sin(x*1.1)*1.6); c.stroke(); break;
    case 'sonrisota': c.beginPath(); c.arc(2,y-6,8,Math.PI*.18,Math.PI*.82); c.stroke(); break;
    case 'gatuna': c.beginPath(); c.moveTo(-3,y-2); c.lineTo(0,y+1); c.lineTo(2,y-2); c.lineTo(4,y+1); c.lineTo(7,y-2); c.stroke(); break;
    case 'pico': c.fillStyle='#ffb347'; c.beginPath(); c.moveTo(-3,y-3); c.lineTo(8,y-1); c.lineTo(-3,y+2); c.closePath(); c.fill(); c.strokeStyle='rgba(160,80,0,.6)'; c.lineWidth=1; c.stroke(); break;
    case 'vampiro': c.beginPath(); c.arc(2,y-3,5,Math.PI*.2,Math.PI*.8); c.stroke(); c.fillStyle='#fff'; for(const x of [-1,4]){ c.beginPath(); c.moveTo(x,y+1); c.lineTo(x+2,y+1); c.lineTo(x+1,y+4.5); c.closePath(); c.fill(); } break;
    case 'grito': c.fillStyle='#8a2a3a'; c.beginPath(); c.ellipse(2,y,4,5.5,0,0,7); c.fill(); el(2,y+2.5,2.4,1.6,'#ff8aa8'); break;
    case 'silbar': c.beginPath(); c.arc(4,y-1,2,0,7); c.stroke(); c.fillStyle=col; c.font='900 7px Nunito'; c.fillText('♪',9+Math.sin(now*3)*1.5,y-5-((now*8)%6)); break;
    case 'dientota': c.fillStyle='#8a2a3a'; c.beginPath(); c.moveTo(-5,y-4); c.lineTo(9,y-4); c.quadraticCurveTo(9,y+6,2,y+6); c.quadraticCurveTo(-5,y+6,-5,y-4); c.fill(); c.fillStyle='#fff'; c.fillRect(-4,y-4,12,3); c.fillRect(-2,y+3.2,8,1.6); break;
    case 'mueca': c.beginPath(); c.moveTo(-3,y-1); c.quadraticCurveTo(3,y+1,8,y-4); c.stroke(); break;
    case 'triste': c.beginPath(); c.arc(2,y+3,5,Math.PI*1.2,Math.PI*1.8); c.stroke(); break;
    case 'puchero': c.beginPath(); c.arc(3,y-2,2.4,Math.PI*1.5,Math.PI*.5); c.arc(3,y+2.6,2.4,Math.PI*1.5,Math.PI*.5); c.stroke(); break;
    case 'uwu': c.beginPath(); c.moveTo(-4,y-3); c.quadraticCurveTo(-1,y+2,2,y-2); c.quadraticCurveTo(5,y+2,8,y-3); c.stroke(); break;
    case 'zigzag': c.beginPath(); for(let k=0;k<6;k++) c.lineTo(-4+k*2.4,y-1+(k%2?2:-1.5)); c.stroke(); break;
    case 'burla': c.beginPath(); c.moveTo(-3,y-2); c.lineTo(7,y-2); c.stroke(); c.fillStyle='#ff6f8f'; c.beginPath(); c.moveTo(-.5,y-2); c.lineTo(4.5,y-2); c.quadraticCurveTo(4.5,y+5,2,y+5); c.quadraticCurveTo(-.5,y+5,-.5,y-2); c.fill(); c.strokeStyle='rgba(180,40,80,.5)'; c.lineWidth=.8; c.beginPath(); c.moveTo(2,y-1); c.lineTo(2,y+3); c.stroke(); break;
    case 'aparato': c.beginPath(); c.arc(2,y-4,6,Math.PI*.15,Math.PI*.85); c.stroke(); c.fillStyle='#fff'; c.fillRect(-2,y-.5,8,2.5); c.fillStyle='#9aa8c0'; for(let k=0;k<4;k++) c.fillRect(-1.5+k*2.2,y,1.2,1.4); c.fillRect(-2,y+.4,8,.6); break;
    case 'chupete': c.fillStyle='#ffe14d'; c.beginPath(); c.ellipse(2,y-1,6,3.4,0,0,7); c.fill(); c.strokeStyle='#ff6fa8'; c.lineWidth=2; c.beginPath(); c.arc(2,y+2.5,3,0,7); c.stroke(); el(0,y-2,2,1,'rgba(255,255,255,.8)'); break;
    case 'chicle': { const r=3+Math.abs(Math.sin(now*1.3))*4; c.beginPath(); c.arc(2,y-3,4,Math.PI*.2,Math.PI*.8); c.stroke(); const g=c.createRadialGradient(1-r*.3,y+r*.2-r*.3,0,2,y+r*.4,r); g.addColorStop(0,'#fff'); g.addColorStop(.5,'#ffb0d8'); g.addColorStop(1,'#ff6fa8'); c.fillStyle=g; c.beginPath(); c.arc(2,y+r*.4,r,0,7); c.fill(); break; }
    case 'dientes': c.beginPath(); c.arc(2,y-3,5,Math.PI*.2,Math.PI*.8); c.stroke(); c.fillStyle='#fff'; c.fillRect(0,y+1,4,3.5); c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=.8; c.strokeRect(0,y+1,4,3.5); break;
  }
  c.lineCap='butt';
}
function drawCheeks(c,o,t){
  if(typeof drawCheeksX==='function'&&drawCheeksX(c,o,t)) return;
  const C=o.cheeks,y=-22;
  if(C==='rosa'||C==='naranja'){ c.globalAlpha=.55; el(-12,y,4.5,2.8,C==='rosa'?'#ff7aa8':'#ff9a4a'); el(16,y,4.5,2.8,C==='rosa'?'#ff7aa8':'#ff9a4a'); c.globalAlpha=1; }
  else if(C==='pecas'){ c.fillStyle='rgba(140,80,40,.6)'; for(const [x,yy] of [[-14,y-1],[-11,y+1],[-9,y-1],[14,y-1],[17,y+1],[19,y-1]]){ c.beginPath(); c.arc(x,yy,1,0,7); c.fill(); } }
  else if(C==='corazones'){ c.fillStyle='#ff7aa8'; c.globalAlpha=.8; heart(c,-13,y,2.8); c.fill(); heart(c,17,y,2.8); c.fill(); c.globalAlpha=1; }
  else if(C==='espirales'){ c.strokeStyle='rgba(255,110,160,.8)'; c.lineWidth=1.2; for(const x of [-13,17]){ c.beginPath(); for(let k=0;k<16;k++){ const a=k*.7, r=k*.22; c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r); } c.stroke(); } }
  else if(C==='azul'){ c.globalAlpha=.45; el(-12,y,5,3,'#5aa8ff'); el(16,y,5,3,'#5aa8ff'); c.globalAlpha=1; }
  else if(C==='bigotes'){ c.strokeStyle='rgba(40,50,80,.7)'; c.lineWidth=1.2; for(const s of [-1,1]) for(const d of [-2,1,4]){ c.beginPath(); c.moveTo(2+s*9,y+d*.6); c.lineTo(2+s*22,y+d); c.stroke(); } }
  else if(C==='lineas'){ c.strokeStyle='rgba(255,90,140,.75)'; c.lineWidth=1.3; for(const x of [-13,17]) for(let k=-1;k<=1;k++){ c.beginPath(); c.moveTo(x+k*3-1,y-2); c.lineTo(x+k*3+1,y+2); c.stroke(); } }
  else if(C==='brillo'){ c.fillStyle='#fff'; c.globalAlpha=.6+.4*Math.sin(t*3); star(c,-13,y,3.5); c.fill(); star(c,17,y,3.5); c.fill(); c.globalAlpha=1; }
  else if(C==='estrellitas'){ for(const [x,col] of [[-13,'#ffe14d'],[17,'#ff9ad5']]){ c.fillStyle=col; star(c,x,y,3.4); c.fill(); } }
  else if(C==='tiritas'){ c.save(); c.translate(-13,y); c.rotate(-.4); c.fillStyle='#ffd7b0'; rr(c,-5,-2,10,4,2); c.fill(); c.fillStyle='rgba(200,140,100,.6)'; c.fillRect(-1.5,-1.5,3,3); c.restore(); }
  else if(C==='arcoiris'){ c.globalAlpha=.7; ['#ff6f6f','#ffe14d','#5ec8f5'].forEach((col,k)=>{ el(-13,y-2+k*2,5,1,col); el(17,y-2+k*2,5,1,col); }); c.globalAlpha=1; }
}
function drawHead(c,o,t){
  if(typeof drawHeadX==='function'&&drawHeadX(c,o,t)) return;
  const top=BODY[o.shape].top,A=o.acc,H=o.head;
  switch(H){
    case 'antena': c.strokeStyle='#e8f6ff'; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,top+2); c.quadraticCurveTo(4,top-8,2,top-16); c.stroke(); c.globalAlpha=.35+.25*Math.sin(t*3); el(2,top-18,9,9,'#fff'); c.globalAlpha=1; glossy(c,2,top-18,5,A); break;
    case 'brote': c.strokeStyle='#2a9a4a'; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,top+2); c.lineTo(0,top-8); c.stroke();
      for(const s of [-1,1]){ c.save(); c.translate(0,top-8); c.rotate(s*.6+Math.sin(t*2)*.08); const g=c.createLinearGradient(0,-12,0,0); g.addColorStop(0,'#eaffd8'); g.addColorStop(1,A); c.fillStyle=g; c.beginPath(); c.ellipse(s*7,-4,8,4.5,0,0,7); c.fill(); el(s*6-1,-6,3,1.3,'rgba(255,255,255,.8)'); c.restore(); } break;
    case 'flor': for(let k=0;k<6;k++){ const a=k*Math.PI/3+t*.3; glossy(c,-10+Math.cos(a)*6,top+2+Math.sin(a)*6,4.5,A); } glossy(c,-10,top+2,3.5,'#ffe14d'); break;
    case 'gorra': { const g=c.createLinearGradient(0,top-10,0,top+10); g.addColorStop(0,shade(A,.4)); g.addColorStop(1,shade(A,-.2)); c.fillStyle=g; c.beginPath(); c.ellipse(0,top+8,20,14,0,Math.PI,0); c.fill(); c.fillStyle=shade(A,-.25); c.beginPath(); c.ellipse(14,top+8,14,4,0,0,7); c.fill(); el(-6,top-1,6,3,'rgba(255,255,255,.7)'); glossy(c,0,top-6,3,'#fff'); break; }
    case 'corona': { const g=c.createLinearGradient(0,top-14,0,top+4); g.addColorStop(0,'#fff6c0'); g.addColorStop(1,'#f0b020'); c.fillStyle=g; c.beginPath(); c.moveTo(-13,top+4); c.lineTo(-13,top-6); c.lineTo(-7,top); c.lineTo(0,top-12); c.lineTo(7,top); c.lineTo(13,top-6); c.lineTo(13,top+4); c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.5; c.stroke(); glossy(c,0,top-2,2.5,A); break; }
    case 'cascos': { c.strokeStyle=shade(A,-.2); c.lineWidth=4; c.beginPath(); c.arc(0,-26,BODY[o.shape].hw+3,Math.PI*1.1,Math.PI*1.9); c.stroke(); const hw=BODY[o.shape].hw; for(const s of [-1,1]){ const g=c.createRadialGradient(s*hw-2,-32,1,s*hw,-28,9); g.addColorStop(0,'#fff'); g.addColorStop(.5,A); g.addColorStop(1,shade(A,-.3)); c.fillStyle=g; rr(c,s*hw-6,-38,12,18,6); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.5; c.stroke(); } break; }
    case 'casco': break; // se dibuja encima de todo
    case 'gato': for(const s of [-1,1]){ c.fillStyle=o.body; c.beginPath(); c.moveTo(s*6,top+6); c.lineTo(s*14,top-10); c.lineTo(s*20,top+10); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=2; c.stroke(); c.fillStyle=A; c.beginPath(); c.moveTo(s*9,top+5); c.lineTo(s*14,top-4); c.lineTo(s*17,top+7); c.closePath(); c.fill(); } break;
    case 'conejo': for(const s of [-1,1]){ c.save(); c.translate(s*8,top+6); c.rotate(s*.15+Math.sin(t*2+s)*.05); c.fillStyle=o.body; c.beginPath(); c.ellipse(0,-14,6,15,0,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=2; c.stroke(); el(0,-13,3,10,A); c.restore(); } break;
    case 'aureola': c.strokeStyle='#ffe98a'; c.lineWidth=4; c.globalAlpha=.8+.2*Math.sin(t*2); c.beginPath(); c.ellipse(0,top-8+Math.sin(t*2)*2,14,4,0,0,7); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=1.5; c.stroke(); c.globalAlpha=1; break;
    case 'lazo': for(const s of [-1,1]){ const g=c.createLinearGradient(0,top-8,0,top+8); g.addColorStop(0,shade(A,.4)); g.addColorStop(1,A); c.fillStyle=g; c.beginPath(); c.moveTo(8,top+2); c.lineTo(8+s*10,top-6); c.lineTo(8+s*10,top+10); c.closePath(); c.fill(); } glossy(c,8,top+2,3.5,A); break;
    case 'brujo': { const g=c.createLinearGradient(-14,0,14,0); g.addColorStop(0,shade(A,-.3)); g.addColorStop(.5,shade(A,.15)); g.addColorStop(1,shade(A,-.3)); c.fillStyle=g; c.beginPath(); c.moveTo(-14,top+6); c.quadraticCurveTo(-4,top-16,10,top-30); c.quadraticCurveTo(2,top-10,14,top+6); c.closePath(); c.fill(); c.fillStyle=shade(A,-.35); c.beginPath(); c.ellipse(0,top+6,22,5,0,0,7); c.fill(); c.fillStyle='#ffe14d'; star(c,-1,top-4,3.5); c.fill(); break; }
    case 'copa': { c.fillStyle='#2a2f45'; c.beginPath(); c.ellipse(0,top+5,18,4,0,0,7); c.fill(); rr(c,-11,top-20,22,26,3); c.fill(); c.fillStyle=A; c.fillRect(-11,top-2,22,5); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-7,top-18,4,20); break; }
    case 'cuernos': for(const s of [-1,1]){ const g=c.createLinearGradient(0,top-10,0,top+6); g.addColorStop(0,'#fff'); g.addColorStop(1,A); c.fillStyle=g; c.beginPath(); c.moveTo(s*6,top+6); c.quadraticCurveTo(s*10,top-8,s*16,top-10); c.quadraticCurveTo(s*14,top,s*14,top+8); c.closePath(); c.fill(); } break;
    case 'pez': { const a=t*1.6, fx=Math.cos(a)*30, fy=top+6+Math.sin(a)*10, d=Math.sin(a)>0?-1:1; c.save(); c.translate(fx,fy); c.scale(d,1); const g=c.createLinearGradient(0,-5,0,5); g.addColorStop(0,'#fff'); g.addColorStop(.5,A); g.addColorStop(1,shade(A,-.2)); c.fillStyle=g; c.beginPath(); c.ellipse(0,0,7,4.5,0,0,7); c.fill(); c.fillStyle=A; c.beginPath(); c.moveTo(-6,0); c.lineTo(-11,-4); c.lineTo(-11,4); c.closePath(); c.fill(); el(3,-1,1.2,1.2,'#1a2a3a'); c.restore(); break; }
    case 'medusa': { const b=Math.sin(t*2)*2; c.globalAlpha=.85; c.strokeStyle=A; c.lineWidth=2; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(k*5,top-2+b); c.quadraticCurveTo(k*5+Math.sin(t*3+k)*3,top+6+b,k*5,top+12+b); c.stroke(); } const g=c.createRadialGradient(-4,top-12+b,1,0,top-6+b,16); g.addColorStop(0,'#fff'); g.addColorStop(.5,A); g.addColorStop(1,shade(A,-.25)); c.fillStyle=g; c.beginPath(); c.ellipse(0,top-2+b,15,13,0,Math.PI,0); c.closePath(); c.fill(); c.globalAlpha=1; c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1.5; c.stroke(); el(-5,top-9+b,4,2,'rgba(255,255,255,.85)'); break; }
    case 'lana': { const g=c.createLinearGradient(0,top-12,0,top+14); g.addColorStop(0,shade(A,.3)); g.addColorStop(1,shade(A,-.15)); c.fillStyle=g; c.beginPath(); c.ellipse(0,top+10,22,20,0,Math.PI,0); c.fill(); c.fillStyle=shade(A,-.25); rr(c,-23,top+6,46,9,4); c.fill(); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=1.5; for(let x=-18;x<=18;x+=6){ c.beginPath(); c.moveTo(x,top+7); c.lineTo(x,top+14); c.stroke(); } glossy(c,0,top-11,6,'#ffffff'); break; }
    case 'boina': { c.fillStyle=A; c.beginPath(); c.ellipse(-3,top+4,22,8,-.15,0,7); c.fill(); el(-6,top,10,3,'rgba(255,255,255,.4)'); c.fillStyle=shade(A,-.3); c.fillRect(-1,top-6,2,5); break; }
    case 'paja': { c.fillStyle='#f0d080'; c.beginPath(); c.ellipse(0,top+8,32,8,0,0,7); c.fill(); c.strokeStyle='#c8a040'; c.lineWidth=1.5; c.stroke(); const g=c.createLinearGradient(0,top-10,0,top+8); g.addColorStop(0,'#fff0b0'); g.addColorStop(1,'#e0b850'); c.fillStyle=g; c.beginPath(); c.ellipse(0,top+6,15,13,0,Math.PI,0); c.fill(); c.fillStyle=A; c.fillRect(-15,top+1,30,4); break; }
    case 'diadema': for(let k=-3;k<=3;k++){ const a=Math.PI*1.5+k*.32, x=Math.sin(k*.32)*20, y=top+8-Math.cos(k*.32)*10; const col=k%2?A:'#ffffff'; for(let j=0;j<5;j++){ const b=j*Math.PI*.4; el(x+Math.cos(b)*3,y+Math.sin(b)*3,2.3,2.3,col); } el(x,y,1.6,1.6,'#ffe14d'); } break;
    case 'unicornio': { const g=c.createLinearGradient(0,top-22,0,top+4); g.addColorStop(0,'#fff'); g.addColorStop(1,A); c.fillStyle=g; c.beginPath(); c.moveTo(-5,top+4); c.lineTo(0,top-22); c.lineTo(5,top+4); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1.2; c.stroke(); c.strokeStyle='rgba(255,255,255,.7)'; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(-4+k*1.2,top-k*7); c.lineTo(4-k*1.2,top-4-k*7); c.stroke(); } break; }
    case 'rana': { for(const s of [-1,1]){ glossy(c,s*10,top-2,8,A); el(s*10,top-2,4.5,4.5,'#fff'); el(s*10+1,top-1,2.5,2.5,'#101420'); } c.fillStyle=A; c.beginPath(); c.ellipse(0,top+8,22,10,0,Math.PI,0); c.fill(); break; }
    case 'fiesta': { c.save(); c.translate(6,top+4); c.rotate(.2); const g=c.createLinearGradient(-10,0,10,0); g.addColorStop(0,shade(A,-.2)); g.addColorStop(.5,shade(A,.3)); g.addColorStop(1,shade(A,-.2)); c.fillStyle=g; c.beginPath(); c.moveTo(-11,0); c.lineTo(0,-30); c.lineTo(11,0); c.closePath(); c.fill(); c.fillStyle='#fff'; for(let k=0;k<3;k++){ c.beginPath(); c.arc(-3+k*3,-6-k*8,2,0,7); c.fill(); } glossy(c,0,-31,4,'#ffe14d'); c.restore(); break; }
    case 'tiara': { c.fillStyle='#e8eef8'; c.beginPath(); c.moveTo(-16,top+6); c.quadraticCurveTo(0,top-4,16,top+6); c.lineTo(12,top+6); c.quadraticCurveTo(0,top,-12,top+6); c.fill(); c.beginPath(); c.moveTo(-5,top+1); c.lineTo(0,top-10); c.lineTo(5,top+1); c.fill(); glossy(c,0,top-3,3,A); glossy(c,-10,top+2,2,A); glossy(c,10,top+2,2,A); break; }
    case 'bandana': { const hw=BODY[o.shape].hw; c.fillStyle=A; rr(c,-hw-1,top+8,2*hw+2,8,4); c.fill(); c.fillStyle='rgba(255,255,255,.7)'; for(let x=-hw+4;x<hw;x+=7){ c.beginPath(); c.arc(x,top+12,1.2,0,7); c.fill(); } c.fillStyle=A; c.beginPath(); c.moveTo(-hw,top+12); c.lineTo(-hw-10,top+20); c.lineTo(-hw-6,top+8); c.fill(); break; }
    case 'hojas': for(let k=-3;k<=3;k++){ const x=Math.sin(k*.33)*21, y=top+9-Math.cos(k*.33)*10; c.save(); c.translate(x,y); c.rotate(k*.35); const g=c.createLinearGradient(0,-8,0,4); g.addColorStop(0,'#eaffd8'); g.addColorStop(1,A); c.fillStyle=g; c.beginPath(); c.ellipse(0,-3,3.5,7,0,0,7); c.fill(); c.restore(); } break;
    case 'pajarito': { const b=Math.abs(Math.sin(t*3))*2; glossy(c,4,top-6-b,7,A); glossy(c,9,top-10-b,4.5,A); el(10,top-11-b,1.2,1.2,'#101420'); c.fillStyle='#ffb347'; c.beginPath(); c.moveTo(13,top-10-b); c.lineTo(17,top-9-b); c.lineTo(13,top-8-b); c.fill(); c.fillStyle=shade(A,-.2); c.beginPath(); c.ellipse(1,top-6-b,4,2.5,-.4,0,7); c.fill(); break; }
    case 'arcoiris': { const cols=['#ff6f6f','#ffb347','#ffe14d','#5fd35f','#5ec8f5','#c78bff']; cols.forEach((col,k)=>{ c.strokeStyle=col; c.lineWidth=2.2; c.beginPath(); c.arc(0,top+4,22-k*2.2,Math.PI*1.1,Math.PI*1.9); c.stroke(); }); el(-21,top+2,5,3,'#fff'); el(21,top+2,5,3,'#fff'); break; }
    case 'vikingo': { const g=c.createLinearGradient(0,top-12,0,top+10); g.addColorStop(0,'#e8eef8'); g.addColorStop(1,'#8a9ab0'); c.fillStyle=g; c.beginPath(); c.ellipse(0,top+9,20,17,0,Math.PI,0); c.fill(); c.fillStyle=A; c.fillRect(-20,top+6,40,4); for(const s of [-1,1]){ c.fillStyle='#fff6e0'; c.beginPath(); c.moveTo(s*16,top+2); c.quadraticCurveTo(s*30,top-2,s*28,top-18); c.quadraticCurveTo(s*24,top-6,s*14,top-4); c.fill(); } break; }
    case 'oso': for(const s of [-1,1]){ glossy(c,s*16,top+2,7,o.body); el(s*16,top+3,3.5,3.5,A); } break;
    case 'chef': { c.fillStyle='#fff'; c.fillRect(-12,top-6,24,12); for(const [x,r] of [[-9,8],[0,10],[9,8]]){ c.beginPath(); c.arc(x,top-10,r,0,7); c.fill(); } c.strokeStyle='rgba(150,190,220,.6)'; c.lineWidth=1.2; c.strokeRect(-12,top-2,24,8); break; }
    case 'estrellas': for(let k=0;k<3;k++){ const a=t*1.5+k*2.1; c.fillStyle=k%2?A:'#ffe14d'; star(c,Math.cos(a)*24,top-2+Math.sin(a)*6,4.5); c.fill(); } break;
    case 'diablo': for(const s of [-1,1]){ const g=c.createLinearGradient(0,top-12,0,top+6); g.addColorStop(0,'#ff6a7a'); g.addColorStop(1,'#a0102a'); c.fillStyle=g; c.beginPath(); c.moveTo(s*7,top+7); c.quadraticCurveTo(s*14,top-2,s*12,top-14); c.quadraticCurveTo(s*18,top,s*15,top+9); c.closePath(); c.fill(); } break;
    case 'navidad': { c.fillStyle='#e0403a'; c.beginPath(); c.moveTo(-17,top+8); c.quadraticCurveTo(2,top-22,22,top-8); c.lineTo(15,top+8); c.closePath(); c.fill(); c.fillStyle='#fff'; rr(c,-19,top+4,38,8,4); c.fill(); glossy(c,23,top-8,5,'#ffffff'); break; }
    case 'astronauta': { const g=c.createRadialGradient(-8,top+4,2,0,top+14,34); g.addColorStop(0,'rgba(255,255,255,.6)'); g.addColorStop(.7,'rgba(180,220,255,.12)'); g.addColorStop(1,'rgba(220,230,255,.5)'); c.fillStyle=g; c.beginPath(); c.arc(0,-28,33,0,7); c.fill(); c.strokeStyle='#f0f4ff'; c.lineWidth=5; c.stroke(); c.strokeStyle=A; c.lineWidth=2; c.stroke(); el(-12,-46,9,5,'rgba(255,255,255,.85)'); c.fillStyle='#f0f4ff'; c.fillRect(-3,top-12,6,10); glossy(c,0,top-14,3.5,A); break; }
    case 'girasol': { for(let k=0;k<10;k++){ const a=k*Math.PI/5+t*.3; c.save(); c.translate(-10,top+2); c.rotate(a); c.fillStyle='#ffd23f'; c.beginPath(); c.ellipse(0,-7,3,6,0,0,7); c.fill(); c.restore(); } glossy(c,-10,top+2,4.5,'#9a5a2a'); break; }
    case 'nube': { const y=top-14+Math.sin(t*1.5)*2; for(const [x,r] of [[-8,6],[0,8],[8,6]]) el(x,y,r,r*.8,'#fff'); c.globalAlpha=.6; for(let k=0;k<3;k++){ const ph=(t*1.2+k/3)%1; el(-6+k*6,y+6+ph*10,1,2.5,A); } c.globalAlpha=1; break; }
  }
}
function drawHelmet(c,o){
  if(o.head!=='casco') return;
  const g=c.createRadialGradient(-10,-40,2,0,-28,36); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.6,'rgba(190,240,255,.15)'); g.addColorStop(1,'rgba(90,200,240,.35)');
  c.fillStyle=g; c.beginPath(); c.arc(0,-28,34,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=2; c.stroke();
  el(-14,-46,10,5,'rgba(255,255,255,.8)'); el(16,-12,3,2,'rgba(255,255,255,.6)');
}
// Dibuja el personaje con los pies en (x,y)
function drawChar(c,o,x,y,s,t,face,mv){ if(window.__hideMe&&o===CH) return;
  const prev=ctx; ctx=c;
  c.save(); c.translate(x,y); c.scale(s,s);
  el(0,2,20,6,'rgba(0,60,100,.22)');
  const hop=mv?-Math.abs(Math.sin(t*9))*4:Math.sin(t*2.5)*1.2;
  c.translate(0,hop); c.scale(face,1);
  drawBack(c,o,t,mv);
  // pies
  const fs=mv?Math.sin(t*9)*3:0;
  for(const [fx,d] of [[-9,fs],[9,-fs]]){ glossy(c,fx,-3+d*.3,6,o.body2); }
  // cuerpo
  const shp=o.shape; bodyPath(c,shp); c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=5; c.lineJoin='round'; c.stroke(); c.save(); bodyPath(c,shp);
  const g=c.createRadialGradient(-8,-40,2,0,-26,34); g.addColorStop(0,shade(o.body,.75)); g.addColorStop(.45,o.body); g.addColorStop(1,shade(o.body,-.28));
  c.fillStyle=g; c.fill(); c.clip(); drawPattern(c,o,t);
  // sombra suave abajo
  const g2=c.createLinearGradient(0,-20,0,0); g2.addColorStop(0,'rgba(0,40,80,0)'); g2.addColorStop(1,'rgba(0,40,80,.18)'); c.fillStyle=g2; c.fillRect(-40,-30,80,40);
  c.restore();
  // brillo
  const top=BODY[shp].top;
  c.globalAlpha=.85; el(-8,top+11,9,4.5,'#fff'); c.globalAlpha=1; el(12,top+10,2.2,2.2,'rgba(255,255,255,.9)');
  // manos
  const hw=BODY[shp].hw, hs=mv?Math.sin(t*9)*3:Math.sin(t*2.5)*1;
  glossy(c,-hw-1,-20+hs,5,o.body); glossy(c,hw+1,-20-hs,5,o.body);
  drawCheeks(c,o,t); drawEyes(c,o,t); drawMouth(c,o);
  drawHead(c,o,t); drawBackFront(c,o,t,mv); drawHelmet(c,o);
  c.restore(); ctx=prev;
}
// partículas de estela
function trailParticle(o,x,y){
  if(o.trail==='nada') return null;
  return {x:x+(Math.random()-.5)*14,y:y+(Math.random()-.5)*10,vx:(Math.random()-.5)*20,vy:-20-Math.random()*25,a:1,r:2+Math.random()*3,rot:Math.random()*6,k:o.trail,col:o.trail==='flores'||o.trail==='peces'?o.cloth||o.acc:o.acc};
}
function drawParticle(c,p){
  c.globalAlpha=Math.max(0,p.a); const prev=ctx; ctx=c;
  switch(p.k){
    case 'burbujas': c.strokeStyle='#fff'; c.lineWidth=1.5; c.beginPath(); c.arc(p.x,p.y,p.r,0,7); c.stroke(); break;
    case 'destellos': c.fillStyle='#fff'; star(c,p.x,p.y,p.r+2); c.fill(); break;
    case 'corazones': c.fillStyle='#ff7aa8'; heart(c,p.x,p.y,p.r+1); c.fill(); break;
    case 'estrellas': c.fillStyle='#ffe14d'; star(c,p.x,p.y,p.r+2); c.fill(); break;
    case 'notas': c.fillStyle=p.col; c.font='900 '+(10+p.r*2)+'px Nunito'; c.fillText('♪',p.x,p.y); break;
    case 'arcoiris': c.fillStyle='hsl('+((p.rot*60)%360)+',95%,70%)'; c.beginPath(); c.arc(p.x,p.y,p.r+1,0,7); c.fill(); break;
    case 'zzz': c.fillStyle='#ffffff'; c.font='900 '+(10+p.r*2)+'px Nunito'; c.fillText('z',p.x,p.y); break;
    case 'copos': c.strokeStyle='#ffffff'; c.lineWidth=1.3; for(let k=0;k<3;k++){ const a=p.rot+k*Math.PI/3; c.beginPath(); c.moveTo(p.x-Math.cos(a)*(p.r+2),p.y-Math.sin(a)*(p.r+2)); c.lineTo(p.x+Math.cos(a)*(p.r+2),p.y+Math.sin(a)*(p.r+2)); c.stroke(); } break;
    case 'confeti': c.save(); c.translate(p.x,p.y); c.rotate(p.rot*2); c.fillStyle=['#ff6fa8','#5ec8f5','#ffe14d','#5fd35f','#c78bff'][Math.floor(p.r*10)%5]; c.fillRect(-p.r,-p.r*.4,p.r*2,p.r*.8); c.restore(); break;
    case 'peces': c.save(); c.translate(p.x,p.y); c.fillStyle=p.col; c.beginPath(); c.ellipse(0,0,p.r+2,(p.r+2)*.55,0,0,7); c.fill(); c.beginPath(); c.moveTo(-p.r-1,0); c.lineTo(-p.r-5,-3); c.lineTo(-p.r-5,3); c.fill(); c.restore(); break;
    case 'flores': for(let k=0;k<5;k++){ const a=k*Math.PI*.4+p.rot; el(p.x+Math.cos(a)*(p.r*.8),p.y+Math.sin(a)*(p.r*.8),p.r*.6,p.r*.6,p.col); } el(p.x,p.y,p.r*.45,p.r*.45,'#ffe14d'); break;
    case 'rayos': c.strokeStyle='#ffe14d'; c.lineWidth=2; c.beginPath(); c.moveTo(p.x,p.y-p.r*2); c.lineTo(p.x-p.r*.6,p.y); c.lineTo(p.x+p.r*.6,p.y); c.lineTo(p.x,p.y+p.r*2); c.stroke(); break;
    case 'gotas': c.fillStyle='rgba(160,225,255,.9)'; c.beginPath(); c.moveTo(p.x,p.y-p.r*1.6); c.quadraticCurveTo(p.x+p.r,p.y,p.x,p.y+p.r); c.quadraticCurveTo(p.x-p.r,p.y,p.x,p.y-p.r*1.6); c.fill(); break;
    case 'brillo': c.fillStyle=Math.floor(p.rot*3)%2?'#ffffff':p.col; c.fillRect(p.x-1.2,p.y-1.2,2.4,2.4); break;
    case 'humo': c.fillStyle='rgba(40,20,40,'+(p.a*.5)+')'; c.beginPath(); c.arc(p.x,p.y,p.r*2.2,0,7); c.fill(); break;
    case 'neon': c.fillStyle=['#00ffcc','#ff2bd6','#c0ff00','#5ec8f5'][Math.floor(p.r*7)%4]; c.shadowColor=c.fillStyle; c.shadowBlur=8; c.fillRect(p.x-1.5,p.y-1.5,3,3); c.shadowBlur=0; break;
    case 'lavapt': c.fillStyle=p.a>.6?'#ffe066':'#ff6a1a'; c.beginPath(); c.arc(p.x,p.y,p.r*Math.max(.3,p.a),0,7); c.fill(); break;
    case 'polvo': c.fillStyle='rgba(150,140,130,'+(p.a*.6)+')'; c.beginPath(); c.arc(p.x,p.y,p.r*(2.5-p.a),0,7); c.fill(); break;
    case 'iris': c.strokeStyle='hsl('+((p.rot*80+p.x)%360)+',90%,70%)'; c.lineWidth=1.6; c.beginPath(); c.arc(p.x,p.y,p.r+1,0,7); c.stroke(); break;
    case 'petalos': c.save(); c.translate(p.x,p.y); c.rotate(p.rot); el(0,0,p.r+2,(p.r+2)*.55,'#ffc0dc'); el(-1,-1,(p.r+2)*.4,(p.r+2)*.2,'rgba(255,255,255,.8)'); c.restore(); break;
    case 'hojas': c.save(); c.translate(p.x,p.y); c.rotate(p.rot); el(0,0,p.r+2,(p.r+2)*.45,'#6ad86a'); c.restore(); break;
    case 'mariposas': { c.save(); c.translate(p.x,p.y); const f=Math.abs(Math.sin(p.rot*4)); c.fillStyle=p.col; c.beginPath(); c.ellipse(-3*f,0,4*f+.5,3,-.4,0,7); c.ellipse(3*f,0,4*f+.5,3,.4,0,7); c.fill(); c.restore(); break; }
  }
  ctx=prev; c.globalAlpha=1;
}
function stepParticles(arr,dt){ for(const p of arr){ p.x+=p.vx*dt+(p.k==='burbujas'?Math.sin(p.rot+p.y*.05)*.3:0); p.y+=p.vy*dt; p.a-=dt*.9; p.rot+=dt*3; } return arr.filter(p=>p.a>0); }


/* ---------- peinados ---------- */
function hairGrad(c,o,y0,y1){ const g=c.createLinearGradient(0,y0,0,y1); g.addColorStop(0,shade(o.hairC,.35)); g.addColorStop(.5,o.hairC); g.addColorStop(1,shade(o.hairC,-.25)); return g; }
function hairShine(c,top){ c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=2.5; c.lineCap='round'; c.beginPath(); c.arc(-4,top+16,14,Math.PI*1.15,Math.PI*1.55); c.stroke(); c.lineCap='butt'; }
function drawHairBack(c,o,t){
  const H=o.hair; if(H==='nada') return; const top=BODY[o.shape].top, hw=BODY[o.shape].hw;
  c.fillStyle=hairGrad(c,o,top,0);
  if(H==='largo'||H==='ondas'){ c.beginPath(); c.moveTo(-hw-4,top+18);
    if(H==='largo'){ c.lineTo(-hw-6,-6); c.quadraticCurveTo(0,4,hw+6,-6); c.lineTo(hw+4,top+18); }
    else { for(let y=top+18;y<-6;y+=6) c.lineTo(-hw-5+Math.sin(y*.5+t*2)*2.5,y); c.quadraticCurveTo(0,4,hw+5,-6); for(let y=-6;y>top+18;y-=6) c.lineTo(hw+5+Math.sin(y*.5+t*2)*2.5,y); }
    c.closePath(); c.fill(); }
  else if(H==='afro'){ for(let k=0;k<10;k++){ const a=Math.PI+k*Math.PI/9; c.beginPath(); c.arc(Math.cos(a)*(hw+2),top+20+Math.sin(a)*(hw-2),10,0,7); c.fill(); } }
  else if(H==='mullet'){ for(const s of [-1,1]){ c.beginPath(); c.ellipse(s*(hw-4),-10,8,14,s*.2,0,7); c.fill(); } }
  else if(H==='rizoslargos'){ for(const s of [-1,1]) for(let k=0;k<6;k++){ c.beginPath(); c.arc(s*(hw+1+Math.sin(k)*2),top+16+k*8,7,0,7); c.fill(); } }
  else if(H==='colabaja'){ const sw=Math.sin(t*3)*.12; c.save(); c.translate(-hw+4,-14); c.rotate(.5+sw); c.beginPath(); c.ellipse(-6,8,6,14,.2,0,7); c.fill(); c.restore(); }
  else if(H==='melena'){ for(let k=0;k<14;k++){ const a=Math.PI*.9+k*Math.PI*1.2/13, x=Math.cos(a)*(hw+6), y=top+26+Math.sin(a)*(hw+4); c.beginPath(); c.moveTo(Math.cos(a)*(hw-4),top+26+Math.sin(a)*(hw-6)); c.lineTo(x+Math.cos(a)*10-Math.sin(a)*6,y+Math.sin(a)*10+Math.cos(a)*6); c.lineTo(x+Math.cos(a)*10+Math.sin(a)*6,y+Math.sin(a)*10-Math.cos(a)*6); c.fill(); } }
  else if(H==='hime'){ for(const s of [-1,1]){ rr(c,s>0?hw-6:-hw-5,top+8,11,top*-1-6,5); c.fill(); } c.beginPath(); c.ellipse(0,top+20,hw+3,hw-2,0,Math.PI,0); c.fill(); }
  else if(H==='rastas'){ for(let k=0;k<8;k++){ const x=-hw+2+k*(2*hw-4)/7, sw=Math.sin(t*2+k)*2; c.beginPath(); c.ellipse(x+sw*.5,top+30+(k%2)*4,3.5,16,0,0,7); c.fill(); } }
  else if(H==='caracolas'){ for(const s of [-1,1]) for(let k=0;k<3;k++){ const yy=top+22+k*11+Math.sin(t*3+k+s)*1.5; c.beginPath(); c.arc(s*(hw+3),yy,5.5,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=1.2; c.beginPath(); c.arc(s*(hw+3),yy,3,0,5); c.stroke(); } }
  else if(H==='tentaculos'){ for(const s of [-1,1]) for(let k=0;k<3;k++){ c.strokeStyle=c.fillStyle; c.lineWidth=5-k; c.lineCap='round'; c.beginPath(); c.moveTo(s*(hw-6+k*2),top+14+k*4); c.quadraticCurveTo(s*(hw+10+Math.sin(t*2+k)*4),top+30+k*6,s*(hw+4+Math.sin(t*2+k+1)*5),top+50+k*5); c.stroke(); } c.lineCap='butt'; }
  else if(H==='anime'){ for(let k=0;k<6;k++){ const a=Math.PI*1.05+k*Math.PI*.9/5; c.beginPath(); c.moveTo(Math.cos(a)*(hw-6)-5,top+18+Math.sin(a)*(hw-8)); c.lineTo(Math.cos(a)*(hw+14),top+18+Math.sin(a)*(hw+12)); c.lineTo(Math.cos(a)*(hw-6)+5,top+18+Math.sin(a)*(hw-8)); c.fill(); } }
  else if(H==='coleta'){ const sw=Math.sin(t*3)*.15; c.save(); c.translate(-hw+2,top+12); c.rotate(-.8+sw); c.beginPath(); c.ellipse(-8,10,8,18,.3,0,7); c.fill(); c.restore(); }
}
function drawHairFront(c,o,t){
  const H=o.hair; if(H==='nada') return; const top=BODY[o.shape].top, hw=BODY[o.shape].hw, HC=o.hairC;
  // casquete recortado a la forma del cuerpo
  c.save(); bodyPath(c,o.shape); c.clip(); c.fillStyle=hairGrad(c,o,top-10,top+20); c.beginPath();
  const b=top+13;
  switch(H){
    case 'tazon': c.rect(-50,top-20,100,b-top+20+2); break;
    case 'rapado': case 'samurai': c.rect(-50,top-20,100,26); break;
    case 'cortina': c.moveTo(-50,top-20); c.lineTo(50,top-20); c.lineTo(50,b+4); c.quadraticCurveTo(14,b+2,4,top+6); c.quadraticCurveTo(-8,b+2,-50,b+4); c.closePath(); break;
    case 'pixie': c.moveTo(-50,top-20); c.lineTo(50,top-20); c.lineTo(50,b-8); c.lineTo(20,b-2); c.lineTo(8,b-8); c.lineTo(-6,b+2); c.lineTo(-18,b-6); c.lineTo(-50,b-2); c.closePath(); break;
    case 'lateral': c.moveTo(-50,top-20); c.lineTo(50,top-20); c.lineTo(50,b-6); c.quadraticCurveTo(0,b-4,-50,b+6); c.closePath(); break;
    case 'emo': c.moveTo(-50,top-20); c.lineTo(50,top-20); c.lineTo(50,b-8); c.quadraticCurveTo(10,b-4,-4,b+20); c.lineTo(-50,b+24); c.closePath(); break;
    case 'raya': c.moveTo(-50,top-20); c.lineTo(50,top-20); c.lineTo(50,b+6); c.quadraticCurveTo(10,b,2,top+4); c.quadraticCurveTo(-10,b,-50,b+6); c.closePath(); break;
    case 'mechon': case 'cresta': case 'pinchos': c.rect(-50,top-20,100,10+(H==='pinchos'?12:6)+top-top); break;
    case 'rizos': case 'afro': c.rect(-50,top-20,100,22); for(let x=-30;x<=30;x+=8){ c.moveTo(x+5,b-4); c.arc(x,b-4,5,0,7); } break;
    default: c.moveTo(-50,top-20); c.lineTo(50,top-20); c.lineTo(50,b-4); for(let x=30;x>=-30;x-=12){ c.quadraticCurveTo(x-6,b+5,x-12,b-4); } c.lineTo(-50,b-4); c.closePath();
  }
  if(H==='arcoiris'||H==='mechas'){ const g=c.createLinearGradient(-30,0,30,0); (H==='arcoiris'?['#ff6f6f','#ffb347','#ffe14d','#5fd35f','#5ec8f5','#c78bff']:[HC,shade(HC,.55),HC,shade(HC,.55),HC]).forEach((k,i,a)=>g.addColorStop(i/(a.length-1),k)); c.fillStyle=g; }
  if(H==='rapado'||H==='samurai'){ c.globalAlpha=.85; }
  c.fill(); c.globalAlpha=1;
  if(H==='rapado'||H==='samurai'){ c.fillStyle='rgba(0,0,0,.12)'; for(let k=0;k<30;k++){ c.fillRect(-26+hash(k)*52,top+hash(k*3)*10,1.2,1.2); } }
  c.restore();
  c.fillStyle=hairGrad(c,o,top-14,top+30);
  if(H==='arcoiris'){ const g=c.createLinearGradient(-30,0,30,0); ['#ff6f6f','#ffb347','#ffe14d','#5fd35f','#5ec8f5','#c78bff'].forEach((k,i)=>g.addColorStop(i/5,k)); c.fillStyle=g; }
  switch(H){
    case 'coletas': { const hg=c.fillStyle; for(const s of [-1,1]){ c.fillStyle=hg; const sw=Math.sin(t*3+s)*.12; c.save(); c.translate(s*(hw+2),top+16); c.rotate(s*(.5+sw)); c.beginPath(); c.ellipse(s*4,8,7,13,0,0,7); c.fill(); glossy(c,0,0,3,o.acc); c.restore(); } break; }
    case 'mono': c.beginPath(); c.arc(0,top-4,10,0,7); c.fill(); el(-3,top-8,4,2.5,'rgba(255,255,255,.5)'); break;
    case 'dosmonos': for(const s of [-1,1]){ c.beginPath(); c.arc(s*13,top+2,8,0,7); c.fill(); el(s*13-2,top-1,3,2,'rgba(255,255,255,.5)'); } break;
    case 'cresta': for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(k*5-4,top+6); c.lineTo(k*5,top-12+Math.abs(k)*4); c.lineTo(k*5+4,top+6); c.fill(); } break;
    case 'pinchos': for(let k=-3;k<=3;k++){ const a=-Math.PI/2+k*.38, x=Math.cos(a)*16, y=top+12+Math.sin(a)*14; c.beginPath(); c.moveTo(x-6*Math.sin(a)*-1-5,y+4); c.lineTo(x+Math.cos(a)*14,y+Math.sin(a)*14); c.lineTo(x+5,y+4); c.fill(); } break;
    case 'rizos': for(let k=0;k<9;k++){ const a=Math.PI*1.05+k*Math.PI*.9/8; c.beginPath(); c.arc(Math.cos(a)*(hw-2),top+18+Math.sin(a)*(hw-6)*.9,6,0,7); c.fill(); } break;
    case 'afro': for(let k=0;k<7;k++){ const a=Math.PI*1.1+k*Math.PI*.8/6; c.beginPath(); c.arc(Math.cos(a)*(hw-4),top+14+Math.sin(a)*(hw-8),7,0,7); c.fill(); } break;
    case 'tupe': c.save(); c.translate(6,top+2); c.rotate(-.3); c.beginPath(); c.ellipse(0,0,16,9,0,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=1.5; c.beginPath(); c.arc(2,2,7,Math.PI*1.1,Math.PI*1.9); c.stroke(); c.restore(); break;
    case 'trenza': for(let k=0;k<5;k++){ c.beginPath(); c.ellipse(-hw+1-k*1.2,top+22+k*7,4.5,4.5,0,0,7); c.fill(); } glossy(c,-hw-5,top+58,3,o.acc); break;
    case 'mechon': c.strokeStyle=HC; c.lineWidth=3.5; c.lineCap='round'; c.beginPath(); c.moveTo(0,top+6); c.quadraticCurveTo(-2,top-10,8,top-12); c.quadraticCurveTo(12,top-6,6,top-4); c.stroke(); c.lineCap='butt'; break;
    case 'coletasaltas': { const hg=c.fillStyle; for(const s of [-1,1]){ c.fillStyle=hg; const sw=Math.sin(t*3+s)*.15; c.save(); c.translate(s*(hw-6),top+4); c.rotate(s*(1.1+sw)); c.beginPath(); c.ellipse(0,-12,6,13,0,0,7); c.fill(); c.restore(); glossy(c,s*(hw-6),top+4,3,o.acc); } break; }
    case 'trenzalarga': for(let k=0;k<7;k++){ c.beginPath(); c.ellipse(hw-6+Math.sin(k*.6)*2,top+22+k*6.5,4.4,4.4,0,0,7); c.fill(); } glossy(c,hw-5,top+70,3,o.acc); break;
    case 'erizo': for(let k=0;k<11;k++){ const a=Math.PI*1.05+k*Math.PI*.9/10, x=Math.cos(a)*(hw-4), y=top+18+Math.sin(a)*(hw-8); c.beginPath(); c.moveTo(x-4,y+3); c.lineTo(x+Math.cos(a)*12,y+Math.sin(a)*12); c.lineTo(x+4,y+3); c.fill(); } break;
    case 'samurai': c.beginPath(); c.ellipse(0,top-6,6,8,0,0,7); c.fill(); c.fillStyle=o.acc; c.fillRect(-5,top-1,10,3); break;
    case 'remolino': c.strokeStyle=HC; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.arc(3,top-4,6,Math.PI*.8,Math.PI*2.4); c.stroke(); c.lineCap='butt'; break;
    case 'tupealto': c.save(); c.translate(4,top-2); c.rotate(-.2); c.beginPath(); c.ellipse(0,-6,14,14,0,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=1.5; c.beginPath(); c.arc(2,-4,8,Math.PI*1.1,Math.PI*1.9); c.stroke(); c.restore(); break;
    case 'pixie': c.beginPath(); c.moveTo(-14,top+4); c.quadraticCurveTo(-4,top-8,14,top-2); c.quadraticCurveTo(4,top+2,-14,top+4); c.fill(); break;
    case 'flotante': for(let k=-3;k<=3;k++){ const a=-Math.PI/2+k*.32, x=Math.cos(a)*14, y=top+12+Math.sin(a)*10, sw=Math.sin(t*3+k)*2; c.beginPath(); c.moveTo(x-6,y+4); c.lineTo(x+Math.cos(a)*20+sw,y+Math.sin(a)*20-4); c.lineTo(x+6,y+4); c.fill(); } break;
    case 'bob': for(const s of [-1,1]){ c.beginPath(); c.ellipse(s*(hw-2),top+22,7,16,s*.15,0,7); c.fill(); } break;
    case 'trenzas': for(const s of [-1,1]) for(let k=0;k<5;k++){ c.beginPath(); c.ellipse(s*(hw+2+k*.6),top+24+k*7,4.2,4.2,0,0,7); c.fill(); } for(const s of [-1,1]) glossy(c,s*(hw+5),top+60,2.8,o.acc); break;
    case 'colalateral': { const sw=Math.sin(t*3)*.12; c.save(); c.translate(hw-2,top+12); c.rotate(.6+sw); c.beginPath(); c.ellipse(6,12,8,17,-.2,0,7); c.fill(); c.restore(); glossy(c,hw-2,top+12,3.5,o.acc); break; }
    case 'hime': break;
    case 'chongo': c.beginPath(); c.arc(0,top-8,12,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=1.5; c.beginPath(); c.arc(0,top-8,7,0,5); c.stroke(); c.strokeStyle=o.acc; c.lineWidth=2.5; c.beginPath(); c.moveTo(-14,top-16); c.lineTo(10,top-2); c.moveTo(14,top-18); c.lineTo(-8,top); c.stroke(); glossy(c,-15,top-17,2.5,o.acc); glossy(c,15,top-19,2.5,o.acc); break;
    case 'anime': for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(k*7-6,top+10); c.lineTo(k*8+k*2,top-14+Math.abs(k)*5); c.lineTo(k*7+6,top+10); c.fill(); } break;
    case 'nubepelo': for(const [x,y,r] of [[-14,top+4,9],[0,top-2,11],[14,top+4,9],[-7,top-8,7],[8,top-9,7]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } el(-4,top-8,5,2.5,'rgba(255,255,255,.55)'); break;
    case 'estrellado': for(let k=-2;k<=2;k++){ const x=k*9, y=top+2+Math.abs(k)*3; star(c,x,y,6+(k===0?2:0)); c.fill(); } break;
    case 'melena': case 'rastas': for(const s of [-1,1]){ c.beginPath(); c.ellipse(s*(hw-1),top+20,6,12,s*.15,0,7); c.fill(); } break;
    case 'largo': case 'ondas': for(const s of [-1,1]){ c.beginPath(); c.ellipse(s*(hw-1),top+24,5,14,s*.1,0,7); c.fill(); } break;
  }
  hairShine(c,top);
}
/* ---------- zapatos ---------- */
function drawShoe(c,o,fx,fy,t){
  const S=o.shoes, C=o.shoeC; const sg=(y0,y1)=>{ const g=c.createLinearGradient(0,y0,0,y1); g.addColorStop(0,shade(C,.45)); g.addColorStop(.6,C); g.addColorStop(1,shade(C,-.25)); return g; };
  switch(S){
    case 'nada': glossy(c,fx,fy,6,o.body2); break;
    case 'zapatillas': c.fillStyle=sg(fy-6,fy+5); c.beginPath(); c.ellipse(fx+1.5,fy,8,5.5,0,0,7); c.fill(); c.fillStyle='#fff'; c.fillRect(fx-6,fy+2.5,15,2.5); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1; c.beginPath(); c.moveTo(fx-1,fy-3); c.lineTo(fx+3,fy-1); c.moveTo(fx-1,fy-1); c.lineTo(fx+3,fy-3); c.stroke(); break;
    case 'botas': c.fillStyle=sg(fy-12,fy+5); rr(c,fx-5,fy-10,10,14,4); c.fill(); c.beginPath(); c.ellipse(fx+2,fy+1,8,4.5,0,0,7); c.fill(); c.fillStyle=shade(C,-.35); c.fillRect(fx-6,fy+3.5,16,2); break;
    case 'agua': c.fillStyle=sg(fy-12,fy+5); rr(c,fx-5.5,fy-11,11,15,5); c.fill(); c.beginPath(); c.ellipse(fx+2,fy+1,8,4.5,0,0,7); c.fill(); el(fx-2,fy-7,1.6,4,'rgba(255,255,255,.75)'); break;
    case 'sandalias': glossy(c,fx,fy,6,o.body2); c.fillStyle='#f0e0c0'; c.fillRect(fx-6,fy+3.5,14,2); c.strokeStyle=C; c.lineWidth=2; c.beginPath(); c.moveTo(fx-4,fy-1); c.lineTo(fx+4,fy+2); c.moveTo(fx+4,fy-1); c.lineTo(fx-4,fy+2); c.stroke(); break;
    case 'patines': c.fillStyle=sg(fy-8,fy+3); rr(c,fx-6,fy-8,12,11,4); c.fill(); c.fillStyle='#d8dde5'; c.fillRect(fx-7,fy+2,15,2); for(const w of [-4,5]) glossy(c,fx+w,fy+6,2.6,'#ff6fa8'); break;
    case 'aletas': c.fillStyle=sg(fy-5,fy+5); c.beginPath(); c.moveTo(fx-5,fy-3); c.lineTo(fx+16,fy-5); c.quadraticCurveTo(fx+19,fy,fx+16,fy+5); c.lineTo(fx-5,fy+3); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1; for(const d of [-2,0,2]){ c.beginPath(); c.moveTo(fx+3,fy+d*.6); c.lineTo(fx+15,fy+d*1.3); c.stroke(); } break;
    case 'cristal': { const g=c.createRadialGradient(fx-2,fy-3,1,fx,fy,9); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(.6,'rgba(200,240,255,.55)'); g.addColorStop(1,C); c.fillStyle=g; c.beginPath(); c.ellipse(fx+1.5,fy,8,5.5,0,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.2; c.stroke(); c.fillStyle='#fff'; c.globalAlpha=.5+.5*Math.sin(t*4+fx); star(c,fx+4,fy-3,2.2); c.fill(); c.globalAlpha=1; break; }
    case 'pantuflas': c.fillStyle=sg(fy-6,fy+5); c.beginPath(); c.ellipse(fx+1.5,fy,8.5,6,0,0,7); c.fill(); for(const s of [-1,1]){ c.beginPath(); c.ellipse(fx+2+s*2.5,fy-7,1.8,4.5,s*.3,0,7); c.fill(); } el(fx+5,fy-1,1,1,'#101420'); break;
    case 'luces': c.fillStyle=sg(fy-6,fy+3); c.beginPath(); c.ellipse(fx+1.5,fy-1,8,5,0,0,7); c.fill(); c.fillStyle='hsl('+((t*200+fx*20)%360)+',95%,65%)'; c.globalAlpha=.9; c.fillRect(fx-6,fy+2.5,15,3); c.globalAlpha=.35; el(fx+1.5,fy+5,10,3,c.fillStyle); c.globalAlpha=1; break;
    case 'espacio': c.fillStyle='#f4f8ff'; rr(c,fx-6,fy-10,13,15,5); c.fill(); c.beginPath(); c.ellipse(fx+2,fy+1,9,5,0,0,7); c.fill(); c.fillStyle=C; c.fillRect(fx-6,fy-5,13,3); c.fillStyle='#9aa8c0'; c.fillRect(fx-7,fy+4,18,2.5); break;
    case 'bailarinas': glossy(c,fx,fy,6,o.body2); c.fillStyle=sg(fy-2,fy+5); c.beginPath(); c.ellipse(fx+1,fy+2,7.5,4,0,0,7); c.fill(); glossy(c,fx+1,fy-1,1.8,'#ffffff'); break;
    case 'garras': glossy(c,fx,fy,6.5,C); for(const k of [-3,0,3]) el(fx+5,fy+k*.9,1.6,1.6,shade(C,.5)); el(fx-1,fy+1,2.8,2.2,shade(C,.5)); break;
    case 'nube': for(const [x,y,r] of [[-4,1,4.5],[2,-1,5.5],[7,1,4.5]]) el(fx+x,fy+y,r,r*.85,'#ffffff'); c.globalAlpha=.4; el(fx+1,fy+5,9,2,'#bfe8ff'); c.globalAlpha=1; break;
    case 'cohete': c.fillStyle=sg(fy-10,fy+4); rr(c,fx-5,fy-9,11,13,4); c.fill(); c.beginPath(); c.ellipse(fx+2,fy+1,8,4.5,0,0,7); c.fill(); { const fl=4+Math.sin(t*30+fx)*2; c.fillStyle='#ffb347'; c.beginPath(); c.moveTo(fx-3,fy+5); c.lineTo(fx+1,fy+5+fl*2); c.lineTo(fx+5,fy+5); c.fill(); c.fillStyle='#ffe14d'; c.beginPath(); c.moveTo(fx-1,fy+5); c.lineTo(fx+1,fy+5+fl); c.lineTo(fx+3,fy+5); c.fill(); } break;
    case 'arcoiris': { const g=c.createLinearGradient(fx-6,0,fx+10,0); ['#ff6f6f','#ffe14d','#5fd35f','#5ec8f5','#c78bff'].forEach((k,i)=>g.addColorStop(i/4,k)); c.fillStyle=g; c.beginPath(); c.ellipse(fx+1.5,fy,8,5.5,0,0,7); c.fill(); c.fillStyle='#fff'; c.fillRect(fx-6,fy+2.5,15,2.5); break; }
    case 'oscuras': c.fillStyle='#1a1018'; rr(c,fx-5,fy-11,10,15,4); c.fill(); c.beginPath(); c.ellipse(fx+2,fy+1,8,4.5,0,0,7); c.fill(); c.fillStyle='#ff2a4a'; c.fillRect(fx-5,fy-6,10,2); for(const k of [-3,1,5]){ c.beginPath(); c.moveTo(fx+k,fy-11); c.lineTo(fx+k+1.5,fy-15); c.lineTo(fx+k+3,fy-11); c.fill(); } break;
    default: glossy(c,fx,fy,6,o.body2);
  }
}
/* ---------- cuello ---------- */
function drawNeck(c,o,t){
  const N=o.neck,C=o.cloth; if(N==='nada') return; const hw=BODY[o.shape].hw, y=-9;
  const cg=(y0,y1)=>{ const g=c.createLinearGradient(0,y0,0,y1); g.addColorStop(0,shade(C,.4)); g.addColorStop(1,shade(C,-.2)); return g; };
  switch(N){
    case 'bufanda': c.fillStyle=cg(y-5,y+5); c.beginPath(); c.ellipse(0,y,hw*.85,5,0,0,7); c.fill(); rr(c,8,y-1,8,16,3); c.fill(); c.fillStyle='rgba(255,255,255,.35)'; for(let k=0;k<3;k++) c.fillRect(8,y+3+k*4,8,1.5); break;
    case 'pajarita': c.fillStyle=cg(y-6,y+6); c.beginPath(); c.moveTo(2,y); c.lineTo(-7,y-5); c.lineTo(-7,y+5); c.closePath(); c.moveTo(2,y); c.lineTo(11,y-5); c.lineTo(11,y+5); c.closePath(); c.fill(); glossy(c,2,y,2.5,C); break;
    case 'perlas': for(let k=-4;k<=4;k++){ const a=k*.28; glossy(c,2+Math.sin(a)*hw*.75,y-6+Math.cos(a)*7,2.4,'#f4f8ff'); } break;
    case 'corbata': c.fillStyle=cg(y-4,y+14); c.beginPath(); c.moveTo(-1,y-3); c.lineTo(5,y-3); c.lineTo(4,y); c.lineTo(7,y+11); c.lineTo(2,y+15); c.lineTo(-3,y+11); c.lineTo(0,y); c.closePath(); c.fill(); break;
    case 'medalla': c.strokeStyle=C; c.lineWidth=3; c.beginPath(); c.moveTo(-8,y-8); c.lineTo(2,y+2); c.lineTo(12,y-8); c.stroke(); glossy(c,2,y+5,4.5,'#f0c040'); c.fillStyle='#fff'; star(c,2,y+5,2.4); c.fill(); break;
    case 'cascabel': c.strokeStyle=C; c.lineWidth=3; c.beginPath(); c.arc(2,y-14,16,Math.PI*.3,Math.PI*.7); c.stroke(); glossy(c,2,y+2,4,'#f0c040'); c.strokeStyle='rgba(120,80,0,.6)'; c.lineWidth=1; c.beginPath(); c.moveTo(-1,y+3); c.lineTo(5,y+3); c.stroke(); break;
    case 'pañuelo': c.fillStyle=cg(y-4,y+10); c.beginPath(); c.moveTo(-hw*.7,y-4); c.lineTo(hw*.7+4,y-4); c.lineTo(2,y+10); c.closePath(); c.fill(); c.fillStyle='rgba(255,255,255,.7)'; for(const [x,yy] of [[-6,y-1],[2,y+3],[8,y-1]]){ c.beginPath(); c.arc(x,yy,1.2,0,7); c.fill(); } break;
    case 'lei': for(let k=-5;k<=5;k++){ const a=k*.25, x=2+Math.sin(a)*hw*.8, yy=y-6+Math.cos(a)*7; for(let j=0;j<5;j++){ const b2=j*Math.PI*.4; el(x+Math.cos(b2)*2.2,yy+Math.sin(b2)*2.2,1.8,1.8,k%2?C:'#ffffff'); } el(x,yy,1,1,'#ffe14d'); } break;
    case 'capa': c.fillStyle=cg(y-6,y+4); c.beginPath(); c.moveTo(-hw*.8,y-5); c.quadraticCurveTo(2,y+6,hw*.8+4,y-5); c.lineTo(hw*.8+4,y-1); c.quadraticCurveTo(2,y+10,-hw*.8,y-1); c.closePath(); c.fill(); glossy(c,2,y+3,2.5,'#f0c040'); break;
    case 'estrella': c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1; c.beginPath(); c.arc(2,y-14,15,Math.PI*.28,Math.PI*.72); c.stroke(); c.fillStyle=C; star(c,2,y+3,5); c.fill(); c.strokeStyle='#fff'; c.stroke(); break;
    case 'relicario': c.strokeStyle='#f0c040'; c.lineWidth=1.2; c.beginPath(); c.arc(2,y-14,15,Math.PI*.28,Math.PI*.72); c.stroke(); { const g=c.createLinearGradient(0,y-2,0,y+8); g.addColorStop(0,'#fff6c0'); g.addColorStop(1,'#e0a020'); c.fillStyle=g; heart(c,2,y+3,4.5); c.fill(); } glossy(c,2,y+2,1.6,C); break;
    case 'pinchos': c.fillStyle='#1a1a24'; c.beginPath(); c.ellipse(2,y-2,hw*.8,4,0,0,7); c.fill(); c.fillStyle='#e8eef8'; for(let k=-3;k<=3;k++){ const x=2+k*hw*.22, yy=y+1; c.beginPath(); c.moveTo(x-2,yy); c.lineTo(x,yy+5); c.lineTo(x+2,yy); c.fill(); } break;
    case 'auris': c.strokeStyle=shade(C,-.2); c.lineWidth=3; c.beginPath(); c.arc(2,y-4,hw*.7,Math.PI*.1,Math.PI*.9); c.stroke(); for(const s of [-1,1]) glossy(c,2+s*hw*.72,y-2,5,C); break;
  }
}
/* ---------- accesorios de cara ---------- */
function drawFaceAcc(c,o,t){
  const F=o.face,C=o.cloth; if(F==='nada') return; if(typeof drawFaceX==='function'&&drawFaceX(c,o,t)) return; const y=-30, xs=[-7,11];
  const lens=(x,shape,fill)=>{ c.fillStyle=fill; if(shape==='c'){ c.beginPath(); c.arc(x,y,6,0,7); } else if(shape==='h'){ heart(c,x,y,5.5); } else { star(c,x,y,7.5); } c.fill(); c.strokeStyle=C; c.lineWidth=1.8; c.stroke(); };
  switch(F){
    case 'redondas': for(const x of xs) lens(x,'c','rgba(220,245,255,.35)'); c.strokeStyle=C; c.lineWidth=1.8; c.beginPath(); c.moveTo(-1,y); c.lineTo(5,y); c.stroke(); for(const x of xs) el(x-2,y-2.5,2,1.2,'rgba(255,255,255,.9)'); break;
    case 'corazon': for(const x of xs) lens(x,'h','rgba(255,110,170,.6)'); c.strokeStyle=C; c.lineWidth=1.5; c.beginPath(); c.moveTo(-1,y-1); c.lineTo(5,y-1); c.stroke(); break;
    case 'estrella': for(const x of xs) lens(x,'s','rgba(255,225,77,.6)'); break;
    case 'monoculo': c.strokeStyle='#f0c040'; c.lineWidth=2; c.beginPath(); c.arc(11,y,6.5,0,7); c.stroke(); c.lineWidth=1; c.beginPath(); c.moveTo(16,y+4); c.quadraticCurveTo(20,y+14,14,y+20); c.stroke(); el(9,y-3,2,1.2,'rgba(255,255,255,.9)'); break;
    case 'antifaz': c.fillStyle=C; c.beginPath(); c.moveTo(-15,y-4); c.quadraticCurveTo(2,y-9,19,y-4); c.quadraticCurveTo(20,y+5,12,y+6); c.quadraticCurveTo(2,y+1,-8,y+6); c.quadraticCurveTo(-16,y+5,-15,y-4); c.fill(); c.globalCompositeOperation='destination-out'; c.globalCompositeOperation='source-over'; for(const x of xs){ el(x,y,3.6,3,'#ffffff'); el(x,y,2,2.2,o.eyeC); } break;
    case 'bigote': c.fillStyle=shade(o.hairC,-.3); for(const s of [-1,1]){ c.beginPath(); c.ellipse(2+s*5,-22,5.5,2.4,s*.3,0,7); c.fill(); } break;
    case 'tirita': c.save(); c.translate(-12,-21); c.rotate(-.4); c.fillStyle='#ffd7b0'; rr(c,-6,-2.5,12,5,2.5); c.fill(); c.fillStyle='#f0b890'; c.fillRect(-2,-2.5,4,5); c.restore(); break;
    case 'pegatina': c.fillStyle=C; star(c,17,-20,4); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1; c.stroke(); break;
    case 'pintura': c.strokeStyle=C; c.lineWidth=2; for(const x of [-14,18]) for(const d of [-2,2]){ c.beginPath(); c.moveTo(x-3,-22+d); c.lineTo(x+3,-22+d); c.stroke(); } break;
    case 'lunar': el(-10,-17,1.4,1.4,'#3a2a2a'); break;
    case 'nariz': glossy(c,3,-24,3.6,'#ff4f5a'); break;
    case 'parche': c.strokeStyle='#1a1a24'; c.lineWidth=1.5; c.beginPath(); c.moveTo(-20,y-10); c.lineTo(22,y+4); c.stroke(); c.fillStyle='#1a1a24'; c.beginPath(); c.ellipse(11,y,6.5,6,0,0,7); c.fill(); break;
    case 'vr': { const g=c.createLinearGradient(0,y-9,0,y+9); g.addColorStop(0,'#ffffff'); g.addColorStop(.5,C); g.addColorStop(1,shade(C,-.35)); c.fillStyle=g; rr(c,-16,y-8,36,16,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=2; c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(-12,y-5,28,3); c.globalAlpha=.6+.4*Math.sin(t*4); glossy(c,16,y+3,1.8,'#5fd35f'); c.globalAlpha=1; break; }
    case 'lagrima': c.fillStyle='rgba(120,210,255,.95)'; c.beginPath(); c.moveTo(14,y+4); c.quadraticCurveTo(18,y+11,14,y+12); c.quadraticCurveTo(10,y+11,14,y+4); c.fill(); break;
    case 'buceo': { c.strokeStyle=C; c.lineWidth=3; c.beginPath(); c.moveTo(-20,y); c.lineTo(24,y); c.stroke(); const g=c.createLinearGradient(0,y-8,0,y+8); g.addColorStop(0,'rgba(255,255,255,.75)'); g.addColorStop(1,'rgba(90,200,240,.45)'); c.fillStyle=g; rr(c,-13,y-7,30,14,7); c.fill(); c.strokeStyle=C; c.lineWidth=2.5; c.stroke(); el(-6,y-3,6,2,'rgba(255,255,255,.9)'); break; }
  }
}
/* ---------- objetos en la mano ---------- */
function drawHandItem(c,o,t,hx,hy){
  const I=o.hand,C=o.cloth; if(I==='nada') return; c.save(); c.translate(hx,hy);
  switch(I){
    case 'burbujero': c.strokeStyle='#ffe14d'; c.lineWidth=2; c.beginPath(); c.moveTo(0,0); c.lineTo(6,-14); c.stroke(); c.strokeStyle=C; c.lineWidth=2; c.beginPath(); c.arc(8,-19,5,0,7); c.stroke();
      for(let k=0;k<3;k++){ const ph=(t*.6+k/3)%1; c.globalAlpha=1-ph; c.strokeStyle='#fff'; c.lineWidth=1.2; c.beginPath(); c.arc(12+ph*14,-24-ph*22+Math.sin(ph*8+k)*3,2+k,0,7); c.stroke(); } c.globalAlpha=1; break;
    case 'varita': c.strokeStyle='#f4f8ff'; c.lineWidth=2.2; c.beginPath(); c.moveTo(0,0); c.lineTo(5,-16); c.stroke(); c.fillStyle=C; star(c,6,-20,6); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1; c.stroke(); c.fillStyle='#fff'; c.globalAlpha=.5+.5*Math.sin(t*5); star(c,13,-27,2); c.fill(); c.globalAlpha=1; break;
    case 'helado': c.fillStyle='#e8b060'; c.beginPath(); c.moveTo(-3,-4); c.lineTo(3,-4); c.lineTo(0,6); c.closePath(); c.fill(); glossy(c,0,-8,5,C); glossy(c,0,-15,4,'#ffffff'); el(2,-19,1.5,1.5,'#ff4f5a'); break;
    case 'piruleta': c.strokeStyle='#fff'; c.lineWidth=1.8; c.beginPath(); c.moveTo(0,2); c.lineTo(3,-12); c.stroke(); glossy(c,4,-17,6.5,C); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=1.3; c.beginPath(); for(let k=0;k<20;k++){ const a=k*.6, r=k*.28; c.lineTo(4+Math.cos(a)*r,-17+Math.sin(a)*r); } c.stroke(); break;
    case 'flor': c.strokeStyle='#4ec84e'; c.lineWidth=2; c.beginPath(); c.moveTo(0,2); c.lineTo(2,-14); c.stroke(); for(let k=0;k<6;k++){ const a=k*Math.PI/3; el(2+Math.cos(a)*3.5,-17+Math.sin(a)*3.5,2.8,2.8,C); } el(2,-17,2,2,'#ffe14d'); break;
    case 'red': c.strokeStyle='#c8a27a'; c.lineWidth=2; c.beginPath(); c.moveTo(0,2); c.lineTo(8,-18); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=1.5; c.beginPath(); c.ellipse(11,-25,7,6,.4,0,7); c.stroke(); c.globalAlpha=.4; el(13,-21,6,7,'#ffffff'); c.globalAlpha=1; break;
    case 'paraguas': c.strokeStyle='#9aa8b8'; c.lineWidth=1.8; c.beginPath(); c.moveTo(0,2); c.lineTo(0,-24); c.stroke(); c.beginPath(); c.arc(-2,2,2,0,Math.PI); c.stroke(); { const g=c.createLinearGradient(-16,-38,16,-24); g.addColorStop(0,'#fff'); g.addColorStop(.5,C); g.addColorStop(1,shade(C,-.25)); c.fillStyle=g; } c.beginPath(); c.moveTo(-16,-24); c.quadraticCurveTo(0,-44,16,-24); for(let k=0;k<4;k++){ const x=16-k*8; c.quadraticCurveTo(x-4,-27,x-8,-24); } c.fill(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=1; c.stroke(); break;
    case 'linterna': c.fillStyle='#d8dde5'; rr(c,-2,-12,6,12,2); c.fill(); c.fillStyle=C; c.fillRect(-3,-15,8,4); c.globalAlpha=.25; c.fillStyle='#fff6b0'; c.beginPath(); c.moveTo(-2,-15); c.lineTo(-14,-40); c.lineTo(18,-40); c.lineTo(4,-15); c.fill(); c.globalAlpha=1; break;
    case 'taza': c.fillStyle=C; rr(c,-4,-12,10,11,3); c.fill(); c.strokeStyle=C; c.lineWidth=2; c.beginPath(); c.arc(7,-7,3,-Math.PI/2,Math.PI/2); c.stroke(); el(1,-12,4,1.4,'#8a5a3a'); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1; for(const d of [-2,2]){ c.beginPath(); c.moveTo(1+d,-14); c.quadraticCurveTo(3+d,-18+Math.sin(t*3)*1,1+d,-22); c.stroke(); } break;
    case 'libro': c.fillStyle=C; rr(c,-6,-14,13,12,2); c.fill(); c.fillStyle='#fff'; c.fillRect(-5,-13,11,2); c.fillStyle='rgba(255,255,255,.7)'; star(c,1,-7,3); c.fill(); break;
    case 'consola': c.fillStyle=C; rr(c,-8,-14,16,10,4); c.fill(); c.fillStyle='#bff4ff'; c.fillRect(-3,-12,6,6); glossy(c,-5.5,-9,1.6,'#ffe14d'); glossy(c,5.5,-9,1.6,'#ff6fa8'); break;
    case 'molinillo': c.strokeStyle='#f4f8ff'; c.lineWidth=2; c.beginPath(); c.moveTo(0,2); c.lineTo(2,-14); c.stroke(); c.save(); c.translate(2,-18); c.rotate(t*6); for(let k=0;k<4;k++){ c.rotate(Math.PI/2); c.fillStyle=k%2?C:'#ffffff'; c.beginPath(); c.moveTo(0,0); c.lineTo(8,-2); c.lineTo(6,-8); c.closePath(); c.fill(); } c.restore(); break;
    case 'camara': { c.fillStyle=C; rr(c,-8,-14,17,12,3); c.fill(); glossy(c,1,-8,4,'#2a2f45'); el(0,-9,1.5,1,'#fff'); c.fillStyle='#fff'; c.fillRect(4,-16,4,2); if(Math.sin(t*1.3)>.97){ c.globalAlpha=.7; el(1,-8,14,14,'#ffffff'); c.globalAlpha=1; } break; }
    case 'microfono': c.fillStyle='#2a2f45'; rr(c,-2,-12,5,14,2); c.fill(); glossy(c,0.5,-15,5,C); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=.8; for(const d of [-2,0,2]){ c.beginPath(); c.moveTo(-4,-15+d); c.lineTo(5,-15+d); c.stroke(); } break;
    case 'algodon': c.strokeStyle='#f4e8d8'; c.lineWidth=2; c.beginPath(); c.moveTo(0,2); c.lineTo(2,-10); c.stroke(); for(const [x,y,r] of [[2,-16,6],[-3,-19,5],[7,-20,5],[2,-24,5]]) el(x,y,r,r*.9,C==='#ff6fa8'?'#ffc0dc':shade(C,.45)); el(-1,-21,2,1.2,'rgba(255,255,255,.9)'); break;
    case 'globocorazon': { const bx=10+Math.sin(t*1.3)*3, by=-34+Math.sin(t*1.7)*3; c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(8,-14,bx,by+10); c.stroke(); const g=c.createRadialGradient(bx-3,by-4,1,bx,by,12); g.addColorStop(0,'#fff'); g.addColorStop(.5,'#ff6fa8'); g.addColorStop(1,'#c8306a'); c.fillStyle=g; heart(c,bx,by+2,10); c.fill(); el(bx-4,by-3,2.5,1.5,'rgba(255,255,255,.9)'); break; }
    case 'pez': c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=1; c.beginPath(); c.moveTo(0,0); c.lineTo(2,-8); c.stroke(); { const g=c.createRadialGradient(0,-18,1,2,-16,10); g.addColorStop(0,'rgba(255,255,255,.9)'); g.addColorStop(1,'rgba(150,220,255,.5)'); c.fillStyle=g; } c.beginPath(); c.ellipse(2,-16,9,10,0,0,7); c.fill(); c.strokeStyle='#fff'; c.stroke(); { const fx=2+Math.sin(t*2)*3; c.fillStyle=C; c.beginPath(); c.ellipse(fx,-15,3.5,2.2,0,0,7); c.fill(); c.beginPath(); c.moveTo(fx-3,-15); c.lineTo(fx-6,-17); c.lineTo(fx-6,-13); c.fill(); } break;
  }
  c.restore();
}
/* ---------- personaje completo (versión ampliada) ---------- */
function drawChar(c,o,x,y,s,t,face,mv,an){
  o=Object.assign({},DEF,o); if(an&&an.o) Object.assign(o,an.o); if(typeof cxRes==='function') cxRes(o);
  const prev=ctx; ctx=c;
  c.save(); c.translate(x,y); c.scale(s,s);
  el(0,2,20,6,'rgba(0,60,100,.22)');
  const hop=mv?-Math.abs(Math.sin(t*9))*4:Math.sin(t*2.5)*1.2;
  c.translate(0,hop);
  if(an){ c.translate(an.dx*face,an.dy); c.translate(0,-26); c.rotate(an.rot*face); c.scale(an.sx,an.sy); c.translate(0,26); }
  c.scale(face,1);
  drawAura(c,o,t,'back');
  drawBack(c,o,t,mv);
  drawHairBack(c,o,t);
  const fs=mv?Math.sin(t*9)*3:0;
  const shp=BODY[o.shape]?o.shape:'redondo'; o.shape=shp;
  bodyPath(c,shp); c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=5; c.lineJoin='round'; c.stroke(); c.save(); bodyPath(c,shp);
  const g=c.createRadialGradient(-8,-40,2,0,-26,34); g.addColorStop(0,shade(o.body,.75)); g.addColorStop(.45,o.body); g.addColorStop(1,shade(o.body,-.28));
  c.fillStyle=g; c.fill(); c.clip(); drawPattern(c,o,t);
  const g2=c.createLinearGradient(0,-20,0,0); g2.addColorStop(0,'rgba(0,40,80,0)'); g2.addColorStop(1,'rgba(0,40,80,.18)'); c.fillStyle=g2; c.fillRect(-40,-30,80,40);
  c.restore();
  for(const [fx,d] of [[-9,fs],[9,-fs]]) drawShoe(c,o,fx,-1+d*.3,t);
  const top=BODY[shp].top;
  c.globalAlpha=.85; el(-8,top+11,9,4.5,'#fff'); c.globalAlpha=1; el(12,top+10,2.2,2.2,'rgba(255,255,255,.9)');
  drawNeck(c,o,t);
  drawCheeks(c,o,t); drawEyes(c,o,t); drawMouth(c,o); drawFaceAcc(c,o,t);
  drawHairFront(c,o,t);
  const hw=BODY[shp].hw, hs=mv?Math.sin(t*9)*3:Math.sin(t*2.5)*1;
  const L=an&&an.lh?an.lh:[-hw-1,-20+hs], Rr=an&&an.rh?an.rh:[hw+1,-20-hs];
  glossy(c,L[0],L[1],5,o.body); drawHandItem(c,o,t,Rr[0],Rr[1]); glossy(c,Rr[0],Rr[1],5,o.body);
  drawHead(c,o,t); drawBackFront(c,o,t,mv); drawHelmet(c,o);
  drawAura(c,o,t,'front');
  c.restore(); ctx=prev;
}
/* ---------- más caras, ojos, bocas, sombreros y coloretes ---------- */
OPTS.eyes.push(['ojazos','Ojazos brillantes'],['enamorado','Enamorado'],['estrellados','Estrellados'],['burbuja','Ojos burbuja'],['galaxia','Galaxia'],['ovalo','Óvalos'],['concentrado','Concentrado > <'],['llamas','En llamas'],['gotita','Gotita'],['tristones','Tristones']);
OPTS.mouth.push(['conejo','Dientes de conejo'],['corazon','Corazón'],['tres','Boca :3'],['ups','Ups'],['pez','Morritos'],['pajita','Con pajita']);
OPTS.head.push(['sombrero','Pamela con lazo'],['vaquero','Vaquero'],['pirata','Pirata'],['birrete','Birrete'],['gorrodormir','Gorro de dormir'],['seta','Sombrero seta'],['caracola','Caracola'],['cupcake','Cupcake'],['helado','Cucurucho'],['detective','Detective'],['mariposas','Mariposas volando'],['pluma','Cinta con pluma'],['tiburon','Aleta de tiburón']);
OPTS.face.push(['cuadradas','Gafas cuadradas'],['gafas3d','Gafas 3D'],['aero','Visera aero'],['barba','Barba'],['gatito','Maquillaje gatito'],['bigoterizo','Bigote rizado'],['mariposa','Pegatina mariposa'],['purpurina','Purpurina']);
OPTS.cheeks.push(['flores','Florecitas'],['soles','Soles'],['nubes','Nubecitas'],['lunas','Lunitas']);

/* ---------- ✨ NUEVOS ACCESORIOS (pack 2) ---------- */
OPTS.shape.push(['oso','Osito'],['campana','Campana'],['pentagono','Pentágono'],['cupcake','Cupcake'],['ranita','Ranita'],['bollito','Bollito']);
OPTS.hair.push(['algodon','Algodón de azúcar'],['cascada','Cascada'],['puntas','Puntas'],['bolitas','Bolitas'],['llamas','Pelo de fuego'],['ondaaero','Onda aero']);
OPTS.head.push(['auriculares','Auriculares'],['capitan','Gorra de capitán'],['cerezas','Horquillas cereza'],['pulpito','Pulpito'],['globitos','Globitos'],['sombrilla','Sombrillita'],['reno','Cuernos de reno'],['ovni','Mini ovni']);
OPTS.face.push(['aviador','Gafas aviador'],['gafasneon','Gafas neón'],['gafasnieve','Gafas de nieve'],['ojoestrella','Estrella pintada'],['corazoncito','Corazoncito'],['gafasburbuja','Gafas burbuja']);
OPTS.eyes.push(['perla','Ojos perla'],['cuadrados','Cuadrados'],['sol','Soles'],['neon','Neón'],['brillitos','Brillitos'],['cansados','Cansados']);
OPTS.mouth.push(['timida','Tímida'],['lenguaarcoiris','Lengua arcoíris'],['grr','¡Grrr!'],['gatofeliz','Gato feliz'],['burbujita','Soplando burbujas']);
OPTS.neck.push(['collarflores','Collar de flores'],['cadena','Cadena dorada'],['bufandarayas','Bufanda de rayas'],['lazogrande','Lazo grande']);
OPTS.shoes.push(['muelles','Muelles'],['vaquero','Botas vaqueras'],['conejitos','Zapatillas conejito'],['alas','Zapatillas aladas']);
OPTS.hand.push(['espada','Espada burbuja'],['abanico','Abanico'],['banderita','Banderita'],['osito','Osito de peluche']);
OPTS.back.push(['guitarra','Guitarra'],['alasneon','Alas neón'],['cometa','Cometa']);
Object.assign(BODY,{oso:{hw:23,top:-52},campana:{hw:24,top:-48},pentagono:{hw:25,top:-54},cupcake:{hw:23,top:-52},ranita:{hw:26,top:-49},bollito:{hw:27,top:-44}});
(function(){
  const PI=Math.PI;
  const wrap=(name,fn)=>{ const orig=window[name]; window[name]=function(){ if(fn.apply(this,arguments)) return; return orig.apply(this,arguments); }; };
  const hl=(c,x,y,rx,ry,a)=>{ c.fillStyle='rgba(255,255,255,'+(a||.7)+')'; c.beginPath(); c.ellipse(x,y,rx,ry,-.4,0,7); c.fill(); };
  // ----- formas -----
  const SH={
    oso(c){ c.moveTo(23,-25); c.arc(0,-25,23,0,7); c.moveTo(-8,-44); c.arc(-15,-44,8,0,7); c.moveTo(23,-44); c.arc(15,-44,8,0,7); },
    campana(c){ c.moveTo(-25,-3); c.lineTo(25,-3); c.quadraticCurveTo(22,-10,19,-28); c.bezierCurveTo(17,-53,-17,-53,-19,-28); c.quadraticCurveTo(-22,-10,-25,-3); c.closePath(); },
    pentagono(c){ for(let k=0;k<5;k++){ const a=-PI/2+k*PI*2/5, x=Math.cos(a)*28, y=-27+Math.sin(a)*28; k?c.lineTo(x,y):c.moveTo(x,y); } c.closePath(); },
    cupcake(c){ c.moveTo(-17,-2); c.lineTo(17,-2); c.lineTo(22,-24); c.bezierCurveTo(28,-60,-28,-60,-22,-24); c.closePath(); },
    ranita(c){ c.moveTo(26,-22); c.ellipse(0,-22,26,20,0,0,7); c.moveTo(-5,-39); c.arc(-13,-39,8,0,7); c.moveTo(21,-39); c.arc(13,-39,8,0,7); },
    bollito(c){ c.moveTo(27,-22); c.ellipse(0,-22,27,21,0,0,7); }
  };
  wrap('bodyPath',(c,s)=>{ if(!SH[s]) return false; c.beginPath(); SH[s](c); return true; });
  // ----- pelos -----
  const zig=(c,b,amp,step)=>{ for(let x=50;x>-50;x-=step) c.lineTo(x-step/2,b+amp), c.lineTo(x-step,b); };
  const HZ={
    algodon:{ cap(c,top,b){ c.moveTo(-50,top-20); c.lineTo(50,top-20); c.lineTo(50,b-2); for(let x=50;x>-50;x-=12) c.quadraticCurveTo(x-6,b+7,x-12,b-2); c.closePath(); },
      top(c,top,hw,t,o){ c.beginPath(); for(const [x,y,r] of [[-15,top+1,11],[0,top-7,14],[15,top+1,11],[-6,top+4,9],[8,top+4,9]]){ c.moveTo(x+r,y); c.arc(x,y,r,0,7); } c.fill(); hl(c,-4,top-12,5,3,.55); hl(c,-17,top-3,3,2,.45); } },
    cascada:{ cap(c,top,b){ c.moveTo(-50,top-20); c.lineTo(50,top-20); c.lineTo(50,b-4); c.quadraticCurveTo(6,b-8,-6,b+4); c.quadraticCurveTo(-20,b-4,-50,b+2); c.closePath(); },
      back(c,top,hw,t){ const w=Math.sin(t*2)*2; c.beginPath(); c.moveTo(-hw+2,top+8); c.bezierCurveTo(-hw-12,top+30,-hw-8+w,-20,-hw-10,-2); for(let k=0;k<=6;k++){ const x=-hw-10+k*(2*hw+20)/6; c.quadraticCurveTo(x-((2*hw+20)/12),4+(k%2?2:-2),x,-2); } c.bezierCurveTo(hw+8-w,-20,hw+12,top+30,hw-2,top+8); c.closePath(); c.fill(); } },
    puntas:{ cap(c,top,b){ c.moveTo(-50,top-20); c.lineTo(50,top-20); c.lineTo(50,b-6); zig(c,b-6,7,10); c.closePath(); },
      top(c,top){ c.beginPath(); for(let i=-2;i<=2;i++){ const h=18-Math.abs(i)*4; c.moveTo(i*9-6,top+6); c.lineTo(i*11+(i>0?3:i<0?-3:0),top-h); c.lineTo(i*9+6,top+6); } c.fill(); } },
    bolitas:{ cap(c,top,b){ c.moveTo(-50,top-20); c.lineTo(50,top-20); c.lineTo(50,b-5); c.quadraticCurveTo(0,b+4,-50,b-5); c.closePath(); },
      top(c,top,hw,t,o){ for(let i=0;i<5;i++){ const a=PI*1.12+i*(PI*.76/4), r=hw-2; glossy(c,Math.cos(a)*r,top+20+Math.sin(a)*(r-2)-4,6.5,o.hairC); } } },
    llamas:{ cap(c,top,b){ c.moveTo(-50,top-20); c.lineTo(50,top-20); c.lineTo(50,b-4); zig(c,b-4,5,14); c.closePath(); },
      top(c,top,hw,t,o){ for(let i=-2;i<=2;i++){ const f=Math.sin(t*10+i*1.7)*3, h=20-Math.abs(i)*4+f, x=i*9; const g=c.createLinearGradient(0,top-h,0,top+8); g.addColorStop(0,'#ffe14d'); g.addColorStop(.5,'#ff8a2a'); g.addColorStop(1,o.hairC); c.fillStyle=g; c.beginPath(); c.moveTo(x-7,top+8); c.quadraticCurveTo(x-8,top-h*.4,x+f*.5,top-h); c.quadraticCurveTo(x+8,top-h*.4,x+7,top+8); c.fill(); } } },
    ondaaero:{ cap(c,top,b){ c.moveTo(-50,top-20); c.lineTo(50,top-20); c.lineTo(50,b-10); c.quadraticCurveTo(10,b-6,-50,b+8); c.closePath(); },
      top(c,top,hw){ c.beginPath(); c.moveTo(-hw+2,top+10); c.bezierCurveTo(-hw,top-16,hw+12,top-22,hw+6,top+2); c.quadraticCurveTo(hw-4,top-8,-hw+8,top+12); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=2; c.beginPath(); c.moveTo(-hw+8,top); c.bezierCurveTo(-4,top-14,hw-2,top-14,hw+2,top-2); c.stroke(); } }
  };
  wrap('drawHairBack',(c,o,t)=>{ const h=HZ[o.hair]; if(!h) return false; if(h.back){ const top=BODY[o.shape].top, hw=BODY[o.shape].hw; c.fillStyle=hairGrad(c,o,top,0); h.back(c,top,hw,t); } return true; });
  wrap('drawHairFront',(c,o,t)=>{ const h=HZ[o.hair]; if(!h) return false; const top=BODY[o.shape].top, hw=BODY[o.shape].hw, b=top+13;
    c.save(); bodyPath(c,o.shape); c.clip(); c.fillStyle=hairGrad(c,o,top-10,top+20); c.beginPath(); h.cap(c,top,b,hw,t); c.fill(); c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-6,top+4,10,3,-.2,0,7); c.fill(); c.restore();
    if(h.top){ c.fillStyle=hairGrad(c,o,top-24,top+10); h.top(c,top,hw,t,o); } return true; });
  // ----- sombreros -----
  wrap('drawHead',(c,o,t)=>{ const top=BODY[o.shape].top, hw=BODY[o.shape].hw, A=o.acc, K=o.cloth;
    switch(o.head){
      case 'auriculares': c.strokeStyle='#e8eef8'; c.lineWidth=4.5; c.beginPath(); c.arc(0,top+20,hw+1,PI*1.08,PI*1.92); c.stroke(); c.strokeStyle='rgba(0,40,80,.15)'; c.lineWidth=1; c.stroke(); for(const s of [-1,1]){ c.fillStyle=shade(K,-.2); rr(c,s*(hw+1)-5,top+16,10,16,5); c.fill(); glossy(c,s*(hw+1),top+24,6,K); } return true;
      case 'capitan': c.fillStyle='#1a2a4a'; c.beginPath(); c.ellipse(4,top+7,19,4.5,0,0,7); c.fill(); { const g=c.createLinearGradient(0,top-12,0,top+6); g.addColorStop(0,'#ffffff'); g.addColorStop(1,'#d8e4f0'); c.fillStyle=g; } rr(c,-18,top-12,36,17,8); c.fill(); c.fillStyle='#1a2a4a'; c.fillRect(-18,top+1,36,4); c.fillStyle='#ffd23a'; star(c,0,top-4,4.5); c.fill(); c.strokeStyle='#ffd23a'; c.lineWidth=1.2; c.beginPath(); c.moveTo(-10,top+7); c.lineTo(16,top+7); c.stroke(); return true;
      case 'cerezas': for(const [x0,s] of [[-hw+8,1],[hw-6,-1]]){ c.strokeStyle='#4a8a2a'; c.lineWidth=1.6; c.beginPath(); c.moveTo(x0,top+6); c.quadraticCurveTo(x0-4*s,top+10,x0-5*s,top+15); c.moveTo(x0,top+6); c.quadraticCurveTo(x0+2*s,top+11,x0+3*s,top+16); c.stroke(); glossy(c,x0-5*s,top+17,4,'#ff3a4a'); glossy(c,x0+3*s,top+18,4,'#ff3a4a'); c.fillStyle='#5fd35f'; c.beginPath(); c.ellipse(x0+3,top+4,4,2,-.5,0,7); c.fill(); } return true;
      case 'pulpito': { const col=A, y=top-6; for(let i=0;i<4;i++){ const x=-9+i*6, w=Math.sin(t*5+i)*2; c.strokeStyle=shade(col,-.1); c.lineWidth=3.5; c.lineCap='round'; c.beginPath(); c.moveTo(x,y+4); c.quadraticCurveTo(x+w,y+9,x-2+w,y+12); c.stroke(); } c.lineCap='butt'; glossy(c,0,y,11,col); el(-4,y,1.8,2.2,'#1a2a4a'); el(4,y,1.8,2.2,'#1a2a4a'); el(-4.5,y-.8,.7,.7,'#fff'); el(3.5,y-.8,.7,.7,'#fff'); c.strokeStyle='#1a2a4a'; c.lineWidth=1; c.beginPath(); c.arc(0,y+3,2,.2,PI-.2); c.stroke(); return true; }
      case 'globitos': for(const [s,col,ph] of [[-1,A,0],[1,K,1.7]]){ const bx=s*13+Math.sin(t*1.6+ph)*2, by=top-28-(s>0?4:0)+Math.sin(t*2+ph)*2; c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=1; c.beginPath(); c.moveTo(s*5,top+6); c.quadraticCurveTo(s*9,top-6,bx,by+11); c.stroke(); c.fillStyle=col; c.beginPath(); c.ellipse(bx,by,8,10,0,0,7); c.fill(); c.beginPath(); c.moveTo(bx-2,by+11); c.lineTo(bx+2,by+11); c.lineTo(bx,by+8); c.fill(); hl(c,bx-3,by-4,2.5,4,.65); } return true;
      case 'sombrilla': { c.strokeStyle='#e8eef8'; c.lineWidth=2; c.beginPath(); c.moveTo(0,top+6); c.lineTo(0,top-6); c.stroke(); const y=top-6, R=22; for(let i=0;i<6;i++){ c.fillStyle=i%2?'#ffffff':K; c.beginPath(); c.moveTo(0,y-R*.55); c.lineTo(-R+i*R/3,y); c.quadraticCurveTo(-R+i*R/3+R/6,y+3,-R+(i+1)*R/3,y); c.closePath(); c.fill(); } c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(-R,y); c.quadraticCurveTo(0,y-R*.9,R,y); c.stroke(); glossy(c,0,y-R*.58,2.5,K); return true; }
      case 'reno': { c.strokeStyle='#a8703a'; c.lineWidth=3.5; c.lineCap='round'; for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*10,top+6); c.quadraticCurveTo(s*14,top-8,s*20,top-20); c.moveTo(s*14,top-6); c.lineTo(s*24,top-10); c.moveTo(s*17,top-13); c.lineTo(s*13,top-22); c.stroke(); } c.lineCap='butt'; for(const s of [-1,1]){ c.fillStyle=shade(o.body,-.15); c.beginPath(); c.ellipse(s*(hw-2),top+12,6,3.5,s*.6,0,7); c.fill(); } return true; }
      case 'ovni': { const y=top-14+Math.sin(t*3)*2.5; c.fillStyle='rgba(170,255,200,.18)'; c.beginPath(); c.moveTo(-6,y+4); c.lineTo(6,y+4); c.lineTo(14,top+8); c.lineTo(-14,top+8); c.fill(); const g=c.createRadialGradient(-3,y-10,1,0,y-6,10); g.addColorStop(0,'#ffffff'); g.addColorStop(1,'rgba(120,220,255,.6)'); c.fillStyle=g; c.beginPath(); c.arc(0,y-2,9,PI,0); c.fill(); const g2=c.createLinearGradient(0,y-4,0,y+6); g2.addColorStop(0,'#f0f4fa'); g2.addColorStop(1,'#8a9ab8'); c.fillStyle=g2; c.beginPath(); c.ellipse(0,y,22,6,0,0,7); c.fill(); for(let i=0;i<5;i++){ const on=Math.floor(t*6+i)%2; el(-14+i*7,y+1,1.8,1.8,on?'#ffe14d':'#ff6fa8'); } return true; }
    } return false; });
  // ----- gafas y cara -----
  wrap('drawFaceAcc',(c,o,t)=>{ const y=-30, xs=[-7,11], K=o.cloth;
    switch(o.face){
      case 'aviador': for(const x of xs){ const g=c.createLinearGradient(0,y-6,0,y+7); g.addColorStop(0,'rgba(40,60,90,.85)'); g.addColorStop(1,'rgba(120,80,160,.75)'); c.fillStyle=g; c.beginPath(); c.moveTo(x-7,y-5); c.lineTo(x+7,y-5); c.quadraticCurveTo(x+7,y+7,x,y+7); c.quadraticCurveTo(x-7,y+7,x-7,y-5); c.fill(); c.strokeStyle='#e8c060'; c.lineWidth=1.4; c.stroke(); hl(c,x-3,y-2,2.2,1.2,.6); } c.strokeStyle='#e8c060'; c.lineWidth=1.4; c.beginPath(); c.moveTo(-1,y-4); c.lineTo(5,y-4); c.stroke(); return true;
      case 'gafasneon': { const col='hsl('+Math.floor(t*120%360)+',100%,60%)'; c.save(); c.shadowColor=col; c.shadowBlur=8; c.strokeStyle=col; c.lineWidth=2.4; for(const x of xs){ rr(c,x-7,y-5,14,10,3); c.stroke(); } c.beginPath(); c.moveTo(0,y-1); c.lineTo(4,y-1); c.stroke(); c.restore(); c.fillStyle='rgba(20,20,40,.35)'; for(const x of xs){ rr(c,x-6,y-4,12,8,2); c.fill(); } return true; }
      case 'gafasnieve': { c.strokeStyle=shade(K,-.2); c.lineWidth=3; c.beginPath(); c.moveTo(-23,y); c.lineTo(-17,y); c.moveTo(21,y); c.lineTo(27,y); c.stroke(); const g=c.createLinearGradient(-17,0,21,0); g.addColorStop(0,'rgba(255,140,60,.85)'); g.addColorStop(.5,'rgba(255,90,160,.85)'); g.addColorStop(1,'rgba(120,120,255,.85)'); c.fillStyle=g; rr(c,-17,y-7,38,14,7); c.fill(); c.strokeStyle='#ffffff'; c.lineWidth=2; c.stroke(); hl(c,-8,y-3,6,1.6,.7); return true; }
      case 'ojoestrella': c.strokeStyle=K; c.lineWidth=2; star(c,11,y,11); c.stroke(); c.fillStyle='#ffffff'; star(c,22,y-10,2.5+Math.sin(t*5)); c.fill(); return true;
      case 'corazoncito': c.fillStyle='#ff4f8f'; heart(c,-11,y+9,3.2); c.fill(); el(-12,y+8,.9,.6,'rgba(255,255,255,.8)'); return true;
      case 'gafasburbuja': for(const x of xs){ const g=c.createRadialGradient(x-3,y-3,1,x,y,8.5); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.7,'rgba(160,230,255,.15)'); g.addColorStop(1,'rgba(120,200,255,.45)'); c.fillStyle=g; c.beginPath(); c.arc(x,y,8.5,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=1.5; c.stroke(); hl(c,x-3.5,y-4,2.2,1.3,.9); } c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=1.5; c.beginPath(); c.moveTo(1.5,y-1); c.lineTo(2.5,y-1); c.stroke(); return true;
    } return false; });
  // ----- ojos -----
  wrap('drawEyes',(c,o,t)=>{ const E=o.eyes, EC=o.eyeC, y=-30, xs=[-7,11], blink=(t%4)>3.85;
    const shut=x=>{ c.strokeStyle=EC; c.lineWidth=2.5; c.lineCap='round'; c.beginPath(); c.moveTo(x-5,y); c.lineTo(x+5,y); c.stroke(); c.lineCap='butt'; };
    switch(E){
      case 'perla': for(const x of xs){ if(blink){shut(x);continue;} el(x,y,6.5,7.5,'#fff'); glossy(c,x+.5,y+.5,4.8,'#e4ecff'); el(x+.5,y+1,1.8,2.2,EC); el(x-1.5,y-2.5,1.4,1.4,'#fff'); } return true;
      case 'cuadrados': for(const x of xs){ if(blink){shut(x);continue;} c.fillStyle=EC; rr(c,x-4.5,y-5.5,9,11,2); c.fill(); c.fillStyle='#fff'; c.fillRect(x-2.5,y-3.5,2.5,2.5); } return true;
      case 'sol': for(const x of xs){ if(blink){shut(x);continue;} el(x,y,6.5,7.5,'#fff'); c.strokeStyle='#ff9a2a'; c.lineWidth=1.3; for(let k=0;k<8;k++){ const a=t*1.5+k*PI/4; c.beginPath(); c.moveTo(x+Math.cos(a)*3.6,y+Math.sin(a)*3.6); c.lineTo(x+Math.cos(a)*5.6,y+Math.sin(a)*5.6); c.stroke(); } el(x,y,3,3,'#ffc23a'); el(x-1,y-1,.9,.9,'#fff'); } return true;
      case 'neon': { const nc='hsl('+Math.floor(t*60%360)+',100%,60%)'; c.save(); c.shadowColor=nc; c.shadowBlur=9; for(const x of xs){ if(blink){shut(x);continue;} el(x,y,5.5,7,'rgba(20,20,50,.85)'); c.strokeStyle=nc; c.lineWidth=2.2; c.beginPath(); c.ellipse(x,y,5.5,7,0,0,7); c.stroke(); el(x,y,2,2.6,nc); } c.restore(); return true; }
      case 'brillitos': for(const x of xs){ if(blink){shut(x);continue;} el(x,y,6,7.5,EC); el(x-2,y-3,2.3,2.3,'#fff'); el(x+2.2,y+2.6,1.2,1.2,'#fff'); c.fillStyle='rgba(255,255,255,'+(.6+.4*Math.sin(t*6+x)).toFixed(2)+')'; star(c,x+3,y-4.5,1.8); c.fill(); } return true;
      case 'cansados': for(const x of xs){ el(x,y,5.8,6.8,'#fff'); el(x+.5,y+1.8,3.5,4.2,EC); el(x-.5,y+.6,1,1,'#fff'); c.fillStyle=shade(o.body,-.12); c.beginPath(); c.ellipse(x,y,6.6,7.6,0,PI,0); c.lineTo(x-6.6,y); c.fill(); c.strokeStyle=EC; c.lineWidth=1.6; c.beginPath(); c.moveTo(x-6.4,y); c.lineTo(x+6.4,y); c.stroke(); } return true;
    } return false; });
  // ----- bocas -----
  wrap('drawMouth',(c,o)=>{ const y=-19, col=shade(o.eyeC,-.1), M=o.mouth, t=now; c.strokeStyle=col; c.lineWidth=2.2; c.lineCap='round';
    let ok=true;
    switch(M){
      case 'timida': c.beginPath(); c.arc(2,y-1.5,2.6,PI*.15,PI*.85); c.stroke(); el(-10,y-4,4,2.4,'rgba(255,110,160,.45)'); el(14,y-4,4,2.4,'rgba(255,110,160,.45)'); break;
      case 'lenguaarcoiris': { c.fillStyle='#8a2a3a'; c.beginPath(); c.arc(2,y-2,5,0,PI); c.closePath(); c.fill(); const cols=['#ff6f6f','#ffb347','#ffe14d','#5fd35f','#5ec8f5','#c78bff']; cols.forEach((cl,i)=>{ c.fillStyle=cl; c.fillRect(-1+i*1.1,y+1,1.2,4+Math.sin(t*6)*.6); }); c.beginPath(); c.arc(2.3,y+5+Math.sin(t*6)*.6,3.3,0,PI); c.fillStyle='#c78bff'; c.fill(); break; }
      case 'grr': c.fillStyle='#fff'; rr(c,-4,y-4,12,6,2); c.fill(); c.lineWidth=1.4; c.stroke(); c.beginPath(); for(let k=0;k<=4;k++){ c.moveTo(-4+k*3,y-4); c.lineTo(-4+k*3,y+2); } c.moveTo(-4,y-1); c.lineTo(8,y-1); c.stroke(); break;
      case 'gatofeliz': c.fillStyle='#8a2a3a'; c.beginPath(); c.moveTo(-4,y-3); c.quadraticCurveTo(2,y+5,8,y-3); c.quadraticCurveTo(5,y-1,2,y-3); c.quadraticCurveTo(-1,y-1,-4,y-3); c.fill(); el(2,y,2,1.2,'#ff8aa8'); break;
      case 'burbujita': { c.beginPath(); c.arc(4,y-2,2.4,0,7); c.stroke(); for(let i=0;i<3;i++){ const k=((t*.8+i/3)%1), bx=7+k*16, by=y-3-k*12-Math.sin(k*8)*2, r=1.5+k*3; c.globalAlpha=1-k; c.strokeStyle='rgba(120,200,255,.9)'; c.lineWidth=1; c.beginPath(); c.arc(bx,by,r,0,7); c.stroke(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.arc(bx-r*.35,by-r*.35,r*.3,0,7); c.fill(); c.globalAlpha=1; } c.strokeStyle=col; break; }
      default: ok=false;
    }
    c.lineCap='butt'; return ok; });
  // ----- cuello -----
  wrap('drawNeck',(c,o,t)=>{ const hw=BODY[o.shape].hw, y=-9, K=o.cloth;
    switch(o.neck){
      case 'collarflores': for(let i=0;i<7;i++){ const x=-hw+5+i*(2*hw-10)/6, yy=y+Math.sin(i/6*PI)*4-2, col=['#ff6fa8','#ffe14d','#ffffff','#c78bff'][i%4]; c.fillStyle=col; for(let p=0;p<5;p++){ const a=p*PI*2/5; c.beginPath(); c.arc(x+Math.cos(a)*2.6,yy+Math.sin(a)*2.6,2.2,0,7); c.fill(); } el(x,yy,1.6,1.6,'#ffb347'); } return true;
      case 'cadena': { c.strokeStyle='#e8b830'; c.lineWidth=1.5; for(let i=0;i<9;i++){ const x=-hw+6+i*(2*hw-12)/8, yy=y-1+Math.sin(i/8*PI)*6; c.beginPath(); c.ellipse(x,yy,2.6,1.6,i%2?.6:-.6,0,7); c.stroke(); } glossy(c,1,y+8,4.5,'#ffd23a'); c.fillStyle='#fff'; star(c,1,y+8,2.2); c.fill(); return true; }
      case 'bufandarayas': { c.save(); rr(c,-hw+2,y-4,2*hw-4,9,4.5); c.clip(); for(let x=-hw;x<hw;x+=6){ c.fillStyle=((x+hw)/6|0)%2?'#ffffff':K; c.fillRect(x,y-5,6,11); } c.restore(); c.save(); c.translate(8,y+3); c.rotate(.15); rr(c,0,0,8,16,3); c.clip(); for(let yy=0;yy<16;yy+=4){ c.fillStyle=(yy/4)%2?'#ffffff':K; c.fillRect(0,yy,8,4); } c.restore(); return true; }
      case 'lazogrande': { const g=c.createLinearGradient(0,y-9,0,y+9); g.addColorStop(0,shade(K,.4)); g.addColorStop(1,shade(K,-.2)); c.fillStyle=g; c.beginPath(); c.moveTo(2,y); c.quadraticCurveTo(-10,y-14,-14,y-2); c.quadraticCurveTo(-12,y+10,2,y); c.moveTo(2,y); c.quadraticCurveTo(14,y-14,18,y-2); c.quadraticCurveTo(16,y+10,2,y); c.fill(); c.beginPath(); c.moveTo(0,y+2); c.lineTo(-5,y+14); c.lineTo(-1,y+12); c.lineTo(2,y+15); c.lineTo(4,y+2); c.fill(); glossy(c,2,y,3.5,K); hl(c,-7,y-5,3,1.5,.5); return true; }
    } return false; });
  // ----- zapatos -----
  wrap('drawShoe',(c,o,fx,fy,t)=>{ const C=o.shoeC; const sg=(y0,y1)=>{ const g=c.createLinearGradient(0,y0,0,y1); g.addColorStop(0,shade(C,.45)); g.addColorStop(.6,C); g.addColorStop(1,shade(C,-.25)); return g; };
    switch(o.shoes){
      case 'muelles': { const sq=Math.abs(Math.sin(t*8+fx))*2; c.strokeStyle='#b8c4d8'; c.lineWidth=1.8; c.beginPath(); for(let k=0;k<=6;k++) c.lineTo(fx+2+(k%2?4:-4),fy+1+k*(1.6-sq*.1)); c.stroke(); c.fillStyle=sg(fy-7,fy+2); c.beginPath(); c.ellipse(fx+2,fy-2,8,5,0,0,7); c.fill(); hl(c,fx-1,fy-4,3,1.2,.6); return true; }
      case 'vaquero': c.fillStyle='#8a5a2a'; rr(c,fx-5,fy-10,10,12,3); c.fill(); c.beginPath(); c.moveTo(fx-5,fy+1); c.lineTo(fx+11,fy+1); c.quadraticCurveTo(fx+11,fy-4,fx+3,fy-4); c.lineTo(fx-5,fy-4); c.fill(); c.fillStyle='#5a3a1a'; c.fillRect(fx-6,fy+1,6,2); c.fillStyle='#ffd23a'; star(c,fx,fy-6,2.4); c.fill(); return true;
      case 'conejitos': c.fillStyle=sg(fy-6,fy+3); c.beginPath(); c.ellipse(fx+2,fy-1,9,5,0,0,7); c.fill(); for(const d of [-2,3]){ c.fillStyle=shade(C,.2); c.beginPath(); c.ellipse(fx+d,fy-8,2.2,5,d<0?-.3:.3,0,7); c.fill(); c.fillStyle='#ffb0cc'; c.beginPath(); c.ellipse(fx+d,fy-8,1,3.2,d<0?-.3:.3,0,7); c.fill(); } el(fx+7,fy-2,1.6,1.4,'#ff8ab0'); el(fx+4,fy-3,.8,.9,'#1a2a4a'); return true;
      case 'alas': { c.fillStyle=sg(fy-6,fy+3); rr(c,fx-6,fy-6,15,8,4); c.fill(); c.fillStyle='#fff'; c.fillRect(fx-6,fy,15,2.2); const f=Math.sin(t*14+fx)*.4; c.save(); c.translate(fx-5,fy-4); c.rotate(-.5+f); c.fillStyle='rgba(255,255,255,.95)'; c.beginPath(); c.ellipse(-5,-1,6,2.6,0,0,7); c.ellipse(-4,2,5,2.2,.3,0,7); c.fill(); c.restore(); return true; }
    } return false; });
  // ----- en la mano -----
  wrap('drawHandItem',(c,o,t,hx,hy)=>{ const I=o.hand, K=o.cloth; if(!['espada','abanico','banderita','osito'].includes(I)) return false; c.save(); c.translate(hx,hy);
    switch(I){
      case 'espada': { const g=c.createLinearGradient(-3,0,3,0); g.addColorStop(0,'rgba(170,235,255,.9)'); g.addColorStop(.5,'#ffffff'); g.addColorStop(1,'rgba(90,190,255,.9)'); c.fillStyle=g; c.beginPath(); c.moveTo(-3,-6); c.lineTo(3,-6); c.lineTo(2,-32); c.lineTo(0,-36); c.lineTo(-2,-32); c.closePath(); c.fill(); c.strokeStyle='rgba(40,140,220,.8)'; c.lineWidth=1; c.stroke(); c.fillStyle=K; rr(c,-7,-7,14,3.5,1.5); c.fill(); c.fillStyle=shade(K,-.3); c.fillRect(-1.5,-4,3,7); for(let i=0;i<3;i++){ const k=(t*.7+i/3)%1; c.globalAlpha=1-k; c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1; c.beginPath(); c.arc(4+Math.sin(k*9)*3,-12-k*26,1.5+k*2,0,7); c.stroke(); c.globalAlpha=1; } break; }
      case 'abanico': { const w=Math.sin(t*6)*.15; c.rotate(-.4+w); for(let i=0;i<7;i++){ const a=-PI*.9+i*(PI*.8/6); c.fillStyle=i%2?'#ffffff':K; c.beginPath(); c.moveTo(0,0); c.arc(0,0,17,a,a+PI*.8/6+.02); c.closePath(); c.fill(); } c.strokeStyle='rgba(0,40,80,.25)'; c.lineWidth=.8; c.beginPath(); c.arc(0,0,17,-PI*.9,-PI*.1); c.stroke(); glossy(c,0,0,2.2,'#e8c060'); break; }
      case 'banderita': { c.strokeStyle='#e8eef8'; c.lineWidth=2; c.beginPath(); c.moveTo(0,4); c.lineTo(0,-30); c.stroke(); glossy(c,0,-31,2.2,'#ffd23a'); c.fillStyle=K; c.beginPath(); c.moveTo(1,-29); for(let k=0;k<=8;k++){ const x=1+k*2.2; c.lineTo(x,-29+Math.sin(t*7-k*.7)*1.6); } for(let k=8;k>=0;k--){ const x=1+k*2.2; c.lineTo(x,-17+Math.sin(t*7-k*.7)*1.6); } c.closePath(); c.fill(); c.fillStyle='#fff'; star(c,10,-23+Math.sin(t*7-3)*1.6,3); c.fill(); break; }
      case 'osito': { const br='#c8915a'; glossy(c,0,-4,7,br); glossy(c,0,-14,6,br); glossy(c,-4.5,-19,2.4,br); glossy(c,4.5,-19,2.4,br); el(0,-12.5,2.6,1.9,'#f0d0a8'); el(-2,-15,.9,.9,'#2a1a10'); el(2,-15,.9,.9,'#2a1a10'); el(0,-13,.9,.6,'#2a1a10'); c.fillStyle=K; c.beginPath(); c.moveTo(0,-9); c.lineTo(-4,-11); c.lineTo(-4,-7); c.closePath(); c.moveTo(0,-9); c.lineTo(4,-11); c.lineTo(4,-7); c.closePath(); c.fill(); break; }
    }
    c.restore(); return true; });
  // ----- espalda -----
  wrap('drawBack',(c,o,t,mv)=>{ const A=o.acc, K=o.cloth;
    switch(o.back){
      case 'guitarra': { c.save(); c.translate(-20,-18); c.rotate(-.55); c.fillStyle='#8a5a2a'; c.fillRect(-2.5,-40,5,30); c.fillStyle='#5a3a1a'; rr(c,-4,-48,8,9,2); c.fill(); const g=c.createLinearGradient(-14,0,14,0); g.addColorStop(0,shade(A,.3)); g.addColorStop(1,shade(A,-.2)); c.fillStyle=g; c.beginPath(); c.ellipse(0,0,13,11,0,0,7); c.ellipse(0,-12,9,8,0,0,7); c.fill(); el(0,-6,3.5,3.5,'#3a2a1a'); c.restore(); return true; }
      case 'alasneon': { const f=Math.sin(t*(mv?12:3))*.2, col='hsl('+Math.floor(t*90%360)+',100%,62%)'; c.save(); c.shadowColor=col; c.shadowBlur=10; c.strokeStyle=col; c.lineWidth=2.5; for(const s of [-1,1]){ c.save(); c.translate(s*8,-32); c.scale(s*(1-Math.abs(f)*.5),1); c.beginPath(); c.moveTo(0,0); c.bezierCurveTo(20,-28,44,-20,40,-2); c.bezierCurveTo(36,6,20,4,10,2); c.bezierCurveTo(30,10,30,24,14,22); c.closePath(); c.stroke(); c.fillStyle='rgba(255,255,255,.08)'; c.fill(); c.restore(); } c.restore(); return true; }
      case 'cometa': { const kx=-34+Math.sin(t*1.3)*5, ky=-96+Math.sin(t*1.9)*6; c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1; c.beginPath(); c.moveTo(-10,-22); c.quadraticCurveTo(-30,-50,kx,ky+16); c.stroke(); c.save(); c.translate(kx,ky); c.rotate(Math.sin(t*1.5)*.15); c.fillStyle=K; c.beginPath(); c.moveTo(0,-16); c.lineTo(12,0); c.lineTo(0,16); c.lineTo(-12,0); c.closePath(); c.fill(); c.fillStyle=A; c.beginPath(); c.moveTo(0,-16); c.lineTo(12,0); c.lineTo(0,0); c.closePath(); c.moveTo(0,16); c.lineTo(-12,0); c.lineTo(0,0); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.8)'; c.beginPath(); for(let k=0;k<=5;k++) c.lineTo(Math.sin(t*4+k)*4,16+k*5); c.stroke(); for(let k=1;k<=3;k++){ c.fillStyle=k%2?A:K; c.beginPath(); c.ellipse(Math.sin(t*4+k*1.7)*4,16+k*6.5,2.5,1.4,0,0,7); c.fill(); } c.restore(); return true; }
    } return false; });
})();

function drawEyesX(c,o,t){
  const E=o.eyes,EC=o.eyeC,y=-30,xs=[-7,11],blink=(t%4)>3.85;
  const shut=x=>{ c.strokeStyle=EC; c.lineWidth=2.5; c.lineCap='round'; c.beginPath(); c.moveTo(x-5,y); c.lineTo(x+5,y); c.stroke(); };
  switch(E){
    case 'ojazos': for(const x of xs){ if(blink){shut(x);continue;} el(x,y,7,8.5,'#fff'); const g=c.createLinearGradient(0,y-7,0,y+8); g.addColorStop(0,shade(EC,-.35)); g.addColorStop(1,shade(EC,.4)); c.fillStyle=g; c.beginPath(); c.ellipse(x+.5,y+1,5.6,7,0,0,7); c.fill(); el(x+.5,y+2,2.6,3.2,'#101420'); el(x-1.8,y-2.6,2.6,2.6,'#fff'); el(x+2.6,y+3.4,1.4,1.4,'#fff'); el(x+3,y-3,1,1,'#fff'); } return true;
    case 'enamorado': for(const x of xs){ if(blink){shut(x);continue;} el(x,y,6.5,7.5,'#fff'); c.fillStyle='#ff4f8f'; heart(c,x+.5,y+.5,4.6+Math.sin(t*6)*.5); c.fill(); el(x-1.5,y-2,1.2,1.2,'#fff'); } return true;
    case 'estrellados': for(const x of xs){ if(blink){shut(x);continue;} el(x,y,6.5,7.5,'#fff'); c.fillStyle=EC; star(c,x+.5,y+.5,5.2); c.fill(); c.fillStyle='#fff'; star(c,x-1,y-1,1.6); c.fill(); } return true;
    case 'burbuja': for(const x of xs){ const g=c.createRadialGradient(x-2,y-3,1,x,y,7.5); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(.6,shade(EC,.55)); g.addColorStop(1,EC); c.fillStyle=g; c.beginPath(); c.arc(x,y,7.2,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1.4; c.stroke(); if(!blink) el(x+1,y+1.5,2.4,2.8,'#101420'); el(x-2.5,y-3,2.2,1.4,'#fff'); } return true;
    case 'galaxia': for(const x of xs){ if(blink){shut(x);continue;} const g=c.createRadialGradient(x,y,1,x,y,7); g.addColorStop(0,'#c78bff'); g.addColorStop(.6,'#3a2a8a'); g.addColorStop(1,'#120a30'); c.fillStyle=g; c.beginPath(); c.ellipse(x,y,6.2,7.4,0,0,7); c.fill(); for(let k=0;k<5;k++){ c.globalAlpha=.5+.5*Math.sin(t*3+k+x); el(x-3+hash(k+x)*6,y-4+hash(k*3+x)*8,.8,.8,'#fff'); } c.globalAlpha=1; el(x-2,y-3,1.6,1.6,'#fff'); } return true;
    case 'ovalo': for(const x of xs){ if(blink){shut(x);continue;} el(x,y,3,6.5,EC); el(x-1,y-3,1.1,1.6,'#fff'); } return true;
    case 'concentrado': c.strokeStyle=EC; c.lineWidth=2.6; c.lineCap='round'; c.beginPath(); c.moveTo(-11,y-4); c.lineTo(-4,y); c.lineTo(-11,y+4); c.moveTo(15,y-4); c.lineTo(8,y); c.lineTo(15,y+4); c.stroke(); return true;
    case 'llamas': for(const x of xs){ const f=Math.sin(t*12+x)*1.2; c.fillStyle='#ff7a2a'; c.beginPath(); c.moveTo(x-5,y+4); c.quadraticCurveTo(x-6,y-4,x-2,y-9+f); c.quadraticCurveTo(x-1,y-4,x+1,y-6); c.quadraticCurveTo(x+3,y-10-f,x+5,y-3); c.quadraticCurveTo(x+6,y+5,x,y+5); c.closePath(); c.fill(); el(x,y+1,3,3.5,'#ffe14d'); if(!blink) el(x,y+1.5,1.4,1.8,'#101420'); } return true;
    case 'gotita': for(const x of xs){ if(blink){shut(x);continue;} c.fillStyle=EC; c.beginPath(); c.moveTo(x,y-7); c.quadraticCurveTo(x+6,y,x+4,y+4); c.arc(x,y+3,4.4,0,Math.PI); c.quadraticCurveTo(x-6,y,x,y-7); c.fill(); el(x-1.5,y+1,1.4,1.8,'#fff'); } return true;
    case 'tristones': for(const x of xs){ if(blink){shut(x);continue;} el(x,y,6.5,7,'#fff'); el(x+.5,y+1.5,4.8,5.4,EC); el(x-1.5,y-.5,2,2,'#fff'); el(x+2,y+3,1.1,1.1,'#fff'); c.fillStyle='rgba(140,220,255,.75)'; c.beginPath(); c.ellipse(x+.5,y+6,4.6,1.6,0,0,Math.PI); c.fill(); } c.strokeStyle=EC; c.lineWidth=2; c.beginPath(); c.moveTo(-12,y-7); c.lineTo(-3,y-10); c.moveTo(16,y-7); c.lineTo(7,y-10); c.stroke(); return true;
  }
  return false;
}
function drawMouthX(c,o){
  const y=-19,M=o.mouth,col=shade(o.eyeC,-.1); c.strokeStyle=col; c.lineWidth=2.2; c.lineCap='round';
  switch(M){
    case 'conejo': c.beginPath(); c.arc(2,y-3,5,Math.PI*.2,Math.PI*.8); c.stroke(); c.fillStyle='#fff'; c.fillRect(-1,y+1,3,3.6); c.fillRect(2.4,y+1,3,3.6); c.lineWidth=.8; c.strokeRect(-1,y+1,3,3.6); c.strokeRect(2.4,y+1,3,3.6); return true;
    case 'corazon': c.fillStyle='#e8306a'; heart(c,2,y,3.6); c.fill(); el(1,y-1,1,.7,'rgba(255,255,255,.7)'); return true;
    case 'tres': c.beginPath(); c.moveTo(0,y-3); c.quadraticCurveTo(4,y-3,2,y); c.quadraticCurveTo(4,y+3,0,y+3); c.stroke(); return true;
    case 'ups': c.beginPath(); for(let k=0;k<=10;k++){ const x=-4+k*1.2; c.lineTo(x,y+Math.sin(k*1.4)*1.4); } c.stroke(); el(9,y-8,1.6,2.4,'rgba(120,200,255,.8)'); return true;
    case 'pez': c.fillStyle='#ff6f9a'; c.beginPath(); c.ellipse(2,y,3.2,2.6,0,0,7); c.fill(); c.strokeStyle='#c8306a'; c.lineWidth=1.2; c.stroke(); el(2,y,1.3,1,'#8a1a3a'); return true;
    case 'pajita': c.beginPath(); c.arc(1,y-3,4,Math.PI*.2,Math.PI*.8); c.stroke(); c.strokeStyle='#ff6fa8'; c.lineWidth=2.4; c.beginPath(); c.moveTo(3,y); c.lineTo(14,y+8); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=1; c.setLineDash([2,2]); c.beginPath(); c.moveTo(3,y); c.lineTo(14,y+8); c.stroke(); c.setLineDash([]); return true;
  }
  return false;
}
function drawCheeksX(c,o,t){
  const C=o.cheeks,y=-22;
  switch(C){
    case 'flores': for(const [x,col] of [[-13,'#ff9ad5'],[17,'#ffe14d']]){ for(let k=0;k<5;k++){ const a=k*1.257; el(x+Math.cos(a)*2.2,y+Math.sin(a)*2.2,1.6,1.6,col); } el(x,y,1.1,1.1,'#fff'); } return true;
    case 'soles': for(const x of [-13,17]){ c.strokeStyle='#ffb347'; c.lineWidth=1; for(let k=0;k<8;k++){ const a=k*.785+t; c.beginPath(); c.moveTo(x+Math.cos(a)*2.6,y+Math.sin(a)*2.6); c.lineTo(x+Math.cos(a)*4,y+Math.sin(a)*4); c.stroke(); } el(x,y,2,2,'#ffe14d'); } return true;
    case 'nubes': for(const x of [-13,17]){ el(x,y,3.4,1.9,'#fff'); el(x-2,y+.5,2,1.5,'#fff'); el(x+2,y+.5,2,1.5,'#fff'); } return true;
    case 'lunas': c.fillStyle='#ffe14d'; for(const x of [-13,17]){ c.beginPath(); c.arc(x,y,2.8,Math.PI*.3,Math.PI*1.7); c.arc(x+1.5,y,2,Math.PI*1.6,Math.PI*.4,true); c.closePath(); c.fill(); } return true;
  }
  return false;
}
function drawFaceX(c,o,t){
  const F=o.face,C=o.cloth,y=-30,xs=[-7,11];
  switch(F){
    case 'cuadradas': c.strokeStyle=C; c.lineWidth=2; for(const x of xs){ c.fillStyle='rgba(220,245,255,.3)'; rr(c,x-6.5,y-5.5,13,11,2); c.fill(); c.stroke(); el(x-3,y-3,2,1,'rgba(255,255,255,.9)'); } c.beginPath(); c.moveTo(-.5,y); c.lineTo(4.5,y); c.stroke(); return true;
    case 'gafas3d': c.fillStyle='#fff'; rr(c,-15,y-6,34,12,3); c.fill(); c.strokeStyle='#c8d0dc'; c.lineWidth=1; c.stroke(); c.globalAlpha=.75; c.fillStyle='#ff3a4a'; rr(c,-13,y-4.5,12,9,2); c.fill(); c.fillStyle='#2ab0ff'; rr(c,5,y-4.5,12,9,2); c.fill(); c.globalAlpha=1; return true;
    case 'aero': { const g=c.createLinearGradient(0,y-7,0,y+7); g.addColorStop(0,'rgba(255,255,255,.9)'); g.addColorStop(.5,'rgba(90,200,245,.75)'); g.addColorStop(1,'rgba(20,110,190,.85)'); c.fillStyle=g; c.beginPath(); c.moveTo(-18,y-5); c.quadraticCurveTo(2,y-10,22,y-5); c.lineTo(20,y+5); c.quadraticCurveTo(2,y+8,-16,y+5); c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.6; c.stroke(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(-12,y-5); c.lineTo(-4,y-6); c.lineTo(-10,y+4); c.lineTo(-15,y+4); c.closePath(); c.fill(); return true; }
    case 'barba': { c.fillStyle=o.hairC; c.beginPath(); c.moveTo(-14,-22); c.quadraticCurveTo(-14,-4,2,-2); c.quadraticCurveTo(18,-4,18,-22); c.quadraticCurveTo(10,-14,2,-14); c.quadraticCurveTo(-6,-14,-14,-22); c.fill(); c.fillStyle=shade(o.hairC,-.25); for(const s of [-1,1]){ c.beginPath(); c.ellipse(2+s*5,-21,5,2.2,s*.3,0,7); c.fill(); } return true; }
    case 'gatito': c.fillStyle='#ff6f9a'; c.beginPath(); c.moveTo(-1,-24); c.lineTo(5,-24); c.lineTo(2,-21); c.closePath(); c.fill(); c.strokeStyle='rgba(30,30,50,.75)'; c.lineWidth=1; for(const s of [-1,1]) for(const d of [-2,0,2]){ c.beginPath(); c.moveTo(2+s*8,-21+d*.5); c.lineTo(2+s*19,-22+d*1.4); c.stroke(); } return true;
    case 'bigoterizo': c.strokeStyle=shade(o.hairC,-.3); c.lineWidth=2.6; c.lineCap='round'; for(const s of [-1,1]){ c.beginPath(); c.moveTo(2,-22); c.quadraticCurveTo(2+s*6,-25,2+s*10,-22); c.quadraticCurveTo(2+s*13,-19,2+s*11,-24); c.stroke(); } return true;
    case 'mariposa': { c.save(); c.translate(18,-20); c.rotate(.3); const f=.7+.3*Math.abs(Math.sin(t*3)); for(const s of [-1,1]){ c.fillStyle=C; c.beginPath(); c.ellipse(s*3*f,-1.5,3*f,2.6,s*.5,0,7); c.fill(); c.fillStyle=shade(C,.4); c.beginPath(); c.ellipse(s*2.4*f,2,2*f,1.8,-s*.4,0,7); c.fill(); } c.fillStyle='#2a2f45'; c.fillRect(-.5,-3,1,6); c.restore(); return true; }
    case 'purpurina': for(let k=0;k<8;k++){ const x=(k%2?13:-11)+hash(k*2.3)*6-3, yy=-25+hash(k*4.1)*7; c.globalAlpha=.4+.6*Math.abs(Math.sin(t*4+k)); c.fillStyle=k%3?'#fff':C; star(c,x,yy,1.4+hash(k)*.8); c.fill(); } c.globalAlpha=1; return true;
  }
  return false;
}
function drawHeadX(c,o,t){
  const top=BODY[o.shape].top,A=o.acc,H=o.head,K=o.cloth;
  switch(H){
    case 'sombrero': { c.fillStyle=shade('#ffe8b0',-.05); c.beginPath(); c.ellipse(0,top+6,32,8,0,0,7); c.fill(); c.strokeStyle='rgba(180,140,80,.5)'; c.lineWidth=1; c.stroke(); c.fillStyle='#ffe8b0'; c.beginPath(); c.ellipse(0,top-2,16,12,0,Math.PI,0); c.lineTo(16,top+5); c.lineTo(-16,top+5); c.fill(); c.fillStyle=A; c.fillRect(-16,top,32,5); c.beginPath(); c.ellipse(16,top+3,5,4,.5,0,7); c.fill(); c.beginPath(); c.moveTo(16,top+4); c.lineTo(24,top+16); c.lineTo(20,top+16); c.closePath(); c.fill(); el(-6,top-6,5,2.5,'rgba(255,255,255,.6)'); return true; }
    case 'vaquero': { const B='#c8885a'; c.fillStyle=shade(B,-.15); c.beginPath(); c.moveTo(-30,top+2); c.quadraticCurveTo(-24,top+10,0,top+9); c.quadraticCurveTo(24,top+10,30,top+2); c.quadraticCurveTo(22,top+6,0,top+5); c.quadraticCurveTo(-22,top+6,-30,top+2); c.fill(); c.fillStyle=B; c.beginPath(); c.moveTo(-15,top+5); c.lineTo(-13,top-14); c.quadraticCurveTo(0,top-8,13,top-14); c.lineTo(15,top+5); c.closePath(); c.fill(); c.fillStyle=A; c.fillRect(-15,top-1,30,4); c.fillStyle='#ffe14d'; star(c,0,top+1,3); c.fill(); return true; }
    case 'pirata': { c.fillStyle='#2a2f45'; c.beginPath(); c.moveTo(-26,top+6); c.quadraticCurveTo(-18,top-16,0,top-12); c.quadraticCurveTo(18,top-16,26,top+6); c.quadraticCurveTo(0,top-2,-26,top+6); c.fill(); c.strokeStyle='#ffe14d'; c.lineWidth=1.6; c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(0,top-4,3.4,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.4; c.beginPath(); c.moveTo(-4,top+1); c.lineTo(4,top+3); c.moveTo(4,top+1); c.lineTo(-4,top+3); c.stroke(); return true; }
    case 'birrete': { c.fillStyle='#2a2f45'; c.beginPath(); c.ellipse(0,top+4,14,6,0,0,Math.PI); c.lineTo(-14,top-2); c.lineTo(14,top-2); c.fill(); c.beginPath(); c.moveTo(0,top-12); c.lineTo(26,top-4); c.lineTo(0,top+4); c.lineTo(-26,top-4); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.3)'; c.lineWidth=1; c.stroke(); c.strokeStyle=A; c.lineWidth=1.6; c.beginPath(); c.moveTo(0,top-4); c.lineTo(18,top-2); c.lineTo(19,top+12+Math.sin(t*2)); c.stroke(); glossy(c,19,top+14,2.6,A); return true; }
    case 'gorrodormir': { const sw=Math.sin(t*1.5)*3; c.fillStyle=K; c.beginPath(); c.moveTo(-20,top+8); c.quadraticCurveTo(-14,top-14,8,top-18); c.quadraticCurveTo(24+sw,top-14,28+sw,top+4); c.quadraticCurveTo(14,top-6,18,top+8); c.closePath(); c.fill(); c.fillStyle='#fff'; rr(c,-21,top+3,40,8,4); c.fill(); for(let k=0;k<4;k++) el(-12+k*8,top-4-k*3,1.4,1.4,'rgba(255,255,255,.8)'); glossy(c,28+sw,top+6,5,'#ffffff'); return true; }
    case 'seta': { c.fillStyle='#ff4f5f'; c.beginPath(); c.moveTo(-26,top+8); c.bezierCurveTo(-26,top-18,26,top-18,26,top+8); c.quadraticCurveTo(0,top+2,-26,top+8); c.fill(); c.fillStyle='#fff'; for(const [x,y,r] of [[-12,top-4,4],[6,top-8,3.5],[15,top+1,3],[-2,top+2,2.4]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } el(-8,top-10,5,2,'rgba(255,255,255,.5)'); return true; }
    case 'caracola': { c.save(); c.translate(6,top-4); c.rotate(-.3); const g=c.createLinearGradient(-14,-10,14,10); g.addColorStop(0,'#fff0f6'); g.addColorStop(1,'#ffb0cc'); c.fillStyle=g; c.beginPath(); c.moveTo(-16,6); c.quadraticCurveTo(-10,-16,6,-14); c.quadraticCurveTo(18,-8,14,4); c.quadraticCurveTo(0,10,-16,6); c.fill(); c.strokeStyle='#e88ab0'; c.lineWidth=1.3; c.beginPath(); for(let k=0;k<30;k++){ const a=k*.4, r=10-k*.3; c.lineTo(2+Math.cos(a)*r,-3+Math.sin(a)*r*.7); } c.stroke(); c.restore(); return true; }
    case 'cupcake': { c.fillStyle='#ffb0d0'; c.beginPath(); c.moveTo(-14,top+6); c.lineTo(-11,top-4); c.lineTo(11,top-4); c.lineTo(14,top+6); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1; for(let x=-9;x<=9;x+=4.5){ c.beginPath(); c.moveTo(x,top-3); c.lineTo(x*1.15,top+5); c.stroke(); } for(const [x,y,r] of [[-8,top-7,7],[8,top-7,7],[0,top-11,8],[0,top-17,5]]){ c.fillStyle=K; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } el(-4,top-14,3,1.6,'rgba(255,255,255,.6)'); glossy(c,0,top-24,3.6,'#ff3a4a'); return true; }
    case 'helado': { for(const [x,col] of [[-8,'#ff9ad5'],[8,'#bff0ff']]){ c.fillStyle=col; c.beginPath(); c.arc(x,top+1,8.5,0,7); c.fill(); } c.fillStyle='#fff6d0'; c.beginPath(); c.arc(0,top-6,9,0,7); c.fill(); el(-4,top-9,3,1.6,'rgba(255,255,255,.8)'); c.fillStyle='#f0c070'; c.beginPath(); c.moveTo(-9,top-11); c.lineTo(9,top-11); c.lineTo(0,top-36); c.closePath(); c.fill(); c.strokeStyle='rgba(160,100,40,.45)'; c.lineWidth=1; for(let k=-1;k<=1;k++){ c.beginPath(); c.moveTo(k*5-3,top-11); c.lineTo(k*2+2,top-30); c.stroke(); } glossy(c,0,top-38,3,'#ff3a4a'); return true; }
    case 'detective': { c.fillStyle='#b89a6a'; c.beginPath(); c.ellipse(0,top+2,20,13,0,Math.PI,0); c.fill(); c.fillStyle='#a08458'; c.beginPath(); c.ellipse(-16,top+3,8,3.5,-.2,0,7); c.fill(); c.beginPath(); c.ellipse(16,top+3,8,3.5,.2,0,7); c.fill(); c.strokeStyle='rgba(80,60,30,.35)'; c.lineWidth=1; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(k*6,top-10); c.lineTo(k*7,top+2); c.stroke(); } c.fillStyle='#8a6a40'; c.fillRect(-3,top-12,6,3); return true; }
    case 'mariposas': for(let k=0;k<3;k++){ const a=t*1.4+k*2.09, x=Math.cos(a)*26, y=top-6+Math.sin(a)*6-Math.abs(Math.sin(t*3+k))*3, f=.5+.5*Math.abs(Math.sin(t*12+k)); const col=['#5ec8f5','#ff9ad5','#ffe14d'][k]; c.fillStyle=col; for(const s of [-1,1]){ c.beginPath(); c.ellipse(x+s*3*f,y-1,3*f,3,s*.4,0,7); c.fill(); } c.fillStyle='#2a2f45'; c.fillRect(x-.5,y-3,1,5); } return true;
    case 'pluma': { c.fillStyle=A; c.beginPath(); c.ellipse(0,top+10,BODY[o.shape].hw-1,4,0,Math.PI,0); c.fill(); c.save(); c.translate(10,top+4); c.rotate(.35+Math.sin(t*2)*.05); const g=c.createLinearGradient(0,0,0,-26); g.addColorStop(0,'#5ec8f5'); g.addColorStop(.5,'#5fd35f'); g.addColorStop(1,'#ffe14d'); c.fillStyle=g; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-7,-14,0,-28); c.quadraticCurveTo(7,-14,0,0); c.fill(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=1; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-26); c.stroke(); c.restore(); return true; }
    case 'tiburon': { const g=c.createLinearGradient(0,top-20,0,top+4); g.addColorStop(0,'#9aa8b8'); g.addColorStop(1,'#5a6a7a'); c.fillStyle=g; c.beginPath(); c.moveTo(-10,top+4); c.quadraticCurveTo(-2,top-8,8,top-22); c.quadraticCurveTo(6,top-6,12,top+4); c.closePath(); c.fill(); el(0,top-4,2,5,'rgba(255,255,255,.4)'); return true; }
  }
  return false;
}

OPTS.emote.push(['dab','Dab'],['floss','Baile del hilo'],['facepalm','Facepalm'],['encoger','Ni idea'],['pensar','Pensar'],['enfado','Rabieta'],['mareo','Mareado'],['moonwalk','Moonwalk'],['besito','Besito'],['rodar','Morirse de risa'],['zombi','Zombi'],['heroe','Superhéroe'],['caballito','Caballito'],['slowclap','Aplauso lento'],['musculos','Músculos'],['chef','Beso del chef'],['gusano','El gusano'],['ninja','Salto ninja']);
/* ---------- ✨ NUEVOS ACCESORIOS (pack 3) ---------- */
OPTS.head.push(['chistera','Chistera'],['orejasgato','Orejas de gato'],['coronaflores','Corona de flores'],['nubelluvia','Nube lluviosa'],['cuernitos','Cuernitos'],['gorrochef','Gorro de chef'],['boinaarte','Boina'],['estrellaflot','Estrella flotante']);
OPTS.face.push(['tiritacara','Tirita'],['gafasgato','Gafas gatunas'],['antifazfiesta','Antifaz de fiesta'],['pegatinasestrella','Pegatinas de estrellas']);
OPTS.neck.push(['campanita','Collar campanita'],['bufandaarco','Bufanda arcoíris'],['medallaoro','Medalla de oro']);
OPTS.hand.push(['globoamor','Globo corazón'],['tazachoco','Taza de chocolate'],['farolillo','Farolillo'],['microestrella','Micrófono']);
OPTS.back.push(['mochilagato','Mochila gatito'],['alasdragon','Alas de dragón'],['jetpack','Jetpack']);
OPTS.shoes.push(['botasrana','Botas de rana'],['zapatosnube','Zapatos nube'],['zapatillasluz','Zapatillas con luces']);
(function(){
  const PI=Math.PI;
  const wrap=(name,fn)=>{ const orig=window[name]; window[name]=function(){ if(fn.apply(this,arguments)) return; return orig.apply(this,arguments); }; };
  const hl=(c,x,y,rx,ry,a)=>{ c.fillStyle='rgba(255,255,255,'+(a||.7)+')'; c.beginPath(); c.ellipse(x,y,rx,ry,-.4,0,7); c.fill(); };
  const LGc=(c,y0,y1,a,b)=>{ const g=c.createLinearGradient(0,y0,0,y1); g.addColorStop(0,a); g.addColorStop(1,b); return g; };
  wrap('drawHead',(c,o,t)=>{ const top=BODY[o.shape].top, hw=BODY[o.shape].hw, A=o.acc, K=o.cloth;
    switch(o.head){
      case 'chistera': { el(0,top+5,22,5,'#1a1e2e'); c.fillStyle=LGc(c,top-28,top+4,'#4a5070','#1a1e2e'); rr(c,-13,top-28,26,32,4); c.fill(); c.fillStyle=A; c.fillRect(-13,top-4,26,6); el(0,top-28,13,3.5,'#5a6080'); hl(c,-7,top-18,2,7,.35); return true; }
      case 'orejasgato': for(const s of [-1,1]){ c.fillStyle=o.body; c.beginPath(); c.moveTo(s*(hw*.25),top+6); c.lineTo(s*(hw*.62),top-16); c.lineTo(s*(hw*.9),top+10); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1.2; c.stroke(); c.fillStyle='#ff9ad5'; c.beginPath(); c.moveTo(s*(hw*.38),top+5); c.lineTo(s*(hw*.62),top-9); c.lineTo(s*(hw*.78),top+7); c.closePath(); c.fill(); } return true;
      case 'coronaflores': { c.strokeStyle='#5fb04a'; c.lineWidth=2.5; c.beginPath(); c.arc(0,top+20,hw-2,PI*1.15,PI*1.85); c.stroke(); for(let i=0;i<7;i++){ const a=PI*1.15+i*(PI*.7/6), x=Math.cos(a)*(hw-2), y=top+20+Math.sin(a)*(hw-2), col=['#ff6fa8','#ffe14d','#ffffff','#c78bff','#ff9a5a','#5ec8f5','#ff6fa8'][i]; c.fillStyle=col; for(let p=0;p<5;p++){ const b=p*PI*2/5+t; c.beginPath(); c.arc(x+Math.cos(b)*3.2,y+Math.sin(b)*3.2,2.6,0,7); c.fill(); } el(x,y,1.8,1.8,'#ffb347'); } return true; }
      case 'nubelluvia': { const y=top-24+Math.sin(t*2)*2; c.fillStyle='#e8eef8'; c.beginPath(); c.arc(-9,y,8,0,7); c.arc(0,y-5,10,0,7); c.arc(10,y,8,0,7); c.fill(); c.fillStyle='#c8d4e4'; c.fillRect(-14,y,28,5); c.strokeStyle='#5ec8f5'; c.lineWidth=1.6; for(let i=0;i<4;i++){ const k=((t*1.6+i*.25)%1); c.globalAlpha=1-k; c.beginPath(); c.moveTo(-10+i*7,y+7+k*14); c.lineTo(-11+i*7,y+11+k*14); c.stroke(); } c.globalAlpha=1; el(-4,y-8,4,2,'rgba(255,255,255,.9)'); return true; }
      case 'cuernitos': for(const s of [-1,1]){ c.fillStyle=LGc(c,top-12,top+6,'#ff6f6f','#c8203a'); c.beginPath(); c.moveTo(s*(hw*.3),top+6); c.quadraticCurveTo(s*(hw*.42),top-10,s*(hw*.62),top-14); c.quadraticCurveTo(s*(hw*.55),top-2,s*(hw*.62),top+8); c.closePath(); c.fill(); hl(c,s*(hw*.42),top-2,1.2,3,.5); } return true;
      case 'gorrochef': { c.fillStyle='#ffffff'; rr(c,-15,top-4,30,10,3); c.fill(); c.beginPath(); c.arc(-9,top-10,9,0,7); c.arc(0,top-15,11,0,7); c.arc(9,top-10,9,0,7); c.fill(); c.strokeStyle='rgba(0,40,80,.12)'; c.lineWidth=1; c.stroke(); c.fillStyle='rgba(0,40,80,.08)'; c.fillRect(-15,top+2,30,2); hl(c,-5,top-18,4,2,.6); return true; }
      case 'boinaarte': { c.save(); c.translate(3,top+3); c.rotate(.18); c.fillStyle=LGc(c,-12,4,shade(A,.3),shade(A,-.2)); c.beginPath(); c.ellipse(0,-4,hw*.85,9,0,0,7); c.fill(); c.fillStyle=shade(A,-.35); c.fillRect(-1.5,-16,3,5); el(-6,-8,6,2,'rgba(255,255,255,.45)'); c.restore(); return true; }
      case 'estrellaflot': { const y=top-20+Math.sin(t*3)*3; c.save(); c.translate(0,y); c.rotate(t*1.5); c.fillStyle='#ffe14d'; c.beginPath(); for(let k=0;k<10;k++){ const a=-PI/2+k*PI/5, r=k%2?4.5:10; c.lineTo(Math.cos(a)*r,Math.sin(a)*r); } c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.2; c.stroke(); c.restore(); c.fillStyle='rgba(255,240,150,'+(.5+.5*Math.sin(t*6))+')'; c.beginPath(); c.arc(12,y-6,1.8,0,7); c.arc(-11,y+4,1.4,0,7); c.fill(); return true; }
    } return false; });
  wrap('drawFaceAcc',(c,o,t)=>{ const y=-30, xs=[-7,11], K=o.cloth, A=o.acc;
    switch(o.face){
      case 'tiritacara': { c.save(); c.translate(15,-21); c.rotate(-.5); c.fillStyle='#f5d0a8'; rr(c,-7,-2.5,14,5,2.5); c.fill(); c.fillStyle='#e8b888'; c.fillRect(-2.5,-2.5,5,5); c.fillStyle='rgba(160,110,70,.5)'; for(const dx of [-5,5]){ c.beginPath(); c.arc(dx,0,.6,0,7); c.fill(); } c.restore(); return true; }
      case 'gafasgato': { c.fillStyle='rgba(255,111,168,.25)'; for(const x of xs){ c.beginPath(); c.moveTo(x-7,y+3); c.quadraticCurveTo(x-8,y-4,x-1,y-4); c.lineTo(x+8,y-7); c.quadraticCurveTo(x+7,y+5,x,y+5); c.closePath(); c.fill(); c.strokeStyle=K; c.lineWidth=2.2; c.stroke(); } c.beginPath(); c.moveTo(xs[0]+6,y-3); c.lineTo(xs[1]-6,y-3); c.stroke(); el(xs[0]-3,y-1,1.6,1,'rgba(255,255,255,.8)'); el(xs[1]-3,y-1,1.6,1,'rgba(255,255,255,.8)'); return true; }
      case 'antifazfiesta': { c.fillStyle=LGc(c,y-8,y+6,shade(A,.3),shade(A,-.2)); c.beginPath(); c.moveTo(-17,y-2); c.quadraticCurveTo(2,y-12,21,y-2); c.quadraticCurveTo(22,y+7,13,y+6); c.quadraticCurveTo(2,y+2,-9,y+6); c.quadraticCurveTo(-18,y+7,-17,y-2); c.closePath(); c.fill(); c.fillStyle='rgba(20,20,40,.75)'; for(const x of xs){ c.beginPath(); c.ellipse(x,y,4.5,3,0,0,7); c.fill(); } for(let k=0;k<5;k++){ c.fillStyle='rgba(255,255,255,'+(.5+.5*Math.sin(t*5+k))+')'; c.beginPath(); c.arc(-13+k*8,y-6+(k%2)*2,1.1,0,7); c.fill(); } return true; }
      case 'pegatinasestrella': { for(const [x,yy,r,col] of [[-15,-22,4,'#ffe14d'],[18,-24,3.2,'#ff9ad5'],[-11,-40,2.6,'#5ec8f5']]){ c.fillStyle=col; c.beginPath(); for(let k=0;k<10;k++){ const a=-PI/2+k*PI/5, q=k%2?r*.45:r; c.lineTo(x+Math.cos(a)*q,yy+Math.sin(a)*q); } c.closePath(); c.fill(); } return true; }
    } return false; });
  wrap('drawNeck',(c,o,t)=>{ const hw=BODY[o.shape].hw, y=-9, K=o.cloth;
    switch(o.neck){
      case 'campanita': { c.strokeStyle='#e0303a'; c.lineWidth=4; c.beginPath(); c.moveTo(-hw+5,y-3); c.quadraticCurveTo(0,y+5,hw-5,y-3); c.stroke(); const sw=Math.sin(t*4)*.3; c.save(); c.translate(0,y+2); c.rotate(sw); c.fillStyle=LGc(c,0,10,'#fff2a0','#e0a020'); c.beginPath(); c.moveTo(-5,8); c.quadraticCurveTo(-5,0,0,0); c.quadraticCurveTo(5,0,5,8); c.closePath(); c.fill(); el(0,9,1.6,1.6,'#a87010'); hl(c,-2,3,1,2,.7); c.restore(); return true; }
      case 'bufandaarco': { const cols=['#ff5a5a','#ffb347','#ffe14d','#5fd35f','#5ec8f5','#c78bff']; for(let i=0;i<6;i++){ c.fillStyle=cols[i]; c.fillRect(-hw+3+i*(2*hw-6)/6,y-5,(2*hw-6)/6+.5,8); } c.save(); c.translate(hw-9,y+2); c.rotate(.2+Math.sin(t*3)*.08); for(let i=0;i<6;i++){ c.fillStyle=cols[i]; c.fillRect(-3,i*3,7,3.2); } c.restore(); return true; }
      case 'medallaoro': { c.fillStyle='#2a6ad8'; c.beginPath(); c.moveTo(-8,y-4); c.lineTo(-2,y+6); c.lineTo(2,y+6); c.lineTo(8,y-4); c.lineTo(4,y-4); c.lineTo(0,y+2); c.lineTo(-4,y-4); c.closePath(); c.fill(); c.fillStyle=LGc(c,y+4,y+16,'#fff2a0','#e0a020'); c.beginPath(); c.arc(0,y+10,6,0,7); c.fill(); c.strokeStyle='#c88a10'; c.lineWidth=1; c.stroke(); c.fillStyle='#fff6c0'; c.font='bold 7px Nunito'; c.textAlign='center'; c.fillText('1',0,y+12.5); c.textAlign='left'; return true; }
    } return false; });
  wrap('drawHandItem',(c,o,t,hx,hy)=>{ const I=o.hand, K=o.cloth, A=o.acc; if(!['globoamor','tazachoco','farolillo','microestrella'].includes(I)) return false; c.save(); c.translate(hx,hy);
    if(I==='globoamor'){ const sw=Math.sin(t*2)*4; c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(sw,-18,sw*.8,-34); c.stroke(); c.save(); c.translate(sw*.8,-44); const g=c.createRadialGradient(-4,-6,1,0,0,13); g.addColorStop(0,'#ffd0e0'); g.addColorStop(1,'#ff3a7a'); c.fillStyle=g; c.beginPath(); c.moveTo(0,10); c.bezierCurveTo(-14,0,-12,-12,-5,-12); c.quadraticCurveTo(-1,-12,0,-7); c.quadraticCurveTo(1,-12,5,-12); c.bezierCurveTo(12,-12,14,0,0,10); c.fill(); hl(c,-5,-6,2.5,1.5,.8); c.restore(); }
    else if(I==='tazachoco'){ c.fillStyle=A; rr(c,-6,-10,12,12,3); c.fill(); c.strokeStyle=A; c.lineWidth=2.2; c.beginPath(); c.arc(7,-5,3.5,-PI/2,PI/2); c.stroke(); el(0,-10,6,2,'#6a3a1a'); for(let k=0;k<2;k++){ c.strokeStyle='rgba(255,255,255,'+(.7-((t+k*.5)%1)*.7)+')'; c.lineWidth=1.5; const yy=-14-((t*14+k*7)%14); c.beginPath(); c.moveTo(-2+k*4,yy); c.quadraticCurveTo(1+k*4,yy-3,-2+k*4,yy-6); c.stroke(); } }
    else if(I==='farolillo'){ c.strokeStyle='#5a4a3a'; c.lineWidth=1.5; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-6); c.stroke(); const g=c.createRadialGradient(0,-16,1,0,-16,18); g.addColorStop(0,'rgba(255,240,160,.7)'); g.addColorStop(1,'rgba(255,240,160,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,-16,18,0,7); c.fill(); c.fillStyle='#ff6f3a'; c.beginPath(); c.ellipse(0,-16,8,10,0,0,7); c.fill(); c.strokeStyle='rgba(120,30,10,.4)'; c.lineWidth=1; for(const dx of [-4,0,4]){ c.beginPath(); c.ellipse(0,-16,Math.abs(dx)+.5,10,0,0,7); c.stroke(); } c.fillStyle='#ffe14d'; c.fillRect(-4,-27,8,2); c.fillRect(-4,-7,8,2); }
    else { c.fillStyle='#2a2f45'; rr(c,-2.5,-14,5,16,2); c.fill(); const g=c.createRadialGradient(-2,-20,1,0,-18,7); g.addColorStop(0,'#ffffff'); g.addColorStop(1,'#8a94a8'); c.fillStyle=g; c.beginPath(); c.arc(0,-18,6,0,7); c.fill(); c.strokeStyle='rgba(40,40,60,.35)'; c.lineWidth=.8; for(let k=-4;k<=4;k+=2){ c.beginPath(); c.moveTo(k,-23); c.lineTo(k,-13); c.stroke(); } c.fillStyle=A; c.fillRect(-3,-12,6,2); }
    c.restore(); return true; });
  wrap('drawBack',(c,o,t,mv)=>{ const A=o.acc, K=o.cloth, hw=BODY[o.shape].hw;
    switch(o.back){
      case 'mochilagato': { c.fillStyle=LGc(c,-46,-6,shade(A,.3),shade(A,-.2)); rr(c,-hw-4,-44,2*hw+8,38,12); c.fill(); for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*(hw-6),-42); c.lineTo(s*(hw+2),-56); c.lineTo(s*(hw+6),-38); c.closePath(); c.fill(); } c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=1.5; c.beginPath(); c.moveTo(-hw-2,-30); c.lineTo(-hw-6,-30); c.moveTo(hw+2,-30); c.lineTo(hw+6,-30); c.stroke(); return true; }
      case 'alasdragon': { const f=Math.sin(t*(mv?11:2.5))*.22; for(const s of [-1,1]){ c.save(); c.translate(s*10,-32); c.scale(s*(1-Math.abs(f)*.4),1); c.rotate(f); const g=c.createLinearGradient(0,-30,40,10); g.addColorStop(0,shade(A,.25)); g.addColorStop(1,shade(A,-.3)); c.fillStyle=g; c.beginPath(); c.moveTo(0,0); c.lineTo(14,-26); c.lineTo(46,-22); c.quadraticCurveTo(40,-12,44,-4); c.quadraticCurveTo(34,-6,32,4); c.quadraticCurveTo(22,-2,18,8); c.quadraticCurveTo(10,2,0,6); c.closePath(); c.fill(); c.strokeStyle=shade(A,-.45); c.lineWidth=1.5; c.beginPath(); c.moveTo(14,-26); c.lineTo(44,-4); c.moveTo(14,-26); c.lineTo(32,4); c.moveTo(14,-26); c.lineTo(18,8); c.stroke(); c.restore(); } return true; }
      case 'jetpack': { for(const s of [-1,1]){ c.fillStyle=LGc(c,-50,-10,'#e8eef8','#8a94a8'); rr(c,s*12-7,-48,14,36,6); c.fill(); c.fillStyle=A; c.fillRect(s*12-7,-38,14,4); el(s*12,-48,7,3,'#c8d4e4'); if(mv){ const fl=8+Math.random()*10; const g=c.createLinearGradient(0,-12,0,-12+fl); g.addColorStop(0,'#ffe14d'); g.addColorStop(1,'rgba(255,90,20,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(s*12-5,-12); c.lineTo(s*12,-12+fl+6); c.lineTo(s*12+5,-12); c.closePath(); c.fill(); } } return true; }
    } return false; });
  wrap('drawShoe',(c,o,fx,fy,t)=>{ const C=o.shoeC;
    switch(o.shoes){
      case 'botasrana': { c.fillStyle=LGc(c,fy-10,fy+2,shade(C,.35),shade(C,-.2)); rr(c,fx-6,fy-10,12,12,5); c.fill(); for(const dx of [-3,3]){ el(fx+dx,fy-10,2.6,2.6,'#ffffff'); el(fx+dx,fy-10,1.2,1.2,'#1a1a24'); } c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=1; c.beginPath(); c.arc(fx,fy-5,2.5,.2,PI-.2); c.stroke(); return true; }
      case 'zapatosnube': { c.fillStyle='#ffffff'; c.beginPath(); c.arc(fx-4,fy-2,4.5,0,7); c.arc(fx+1,fy-4,5,0,7); c.arc(fx+6,fy-2,4,0,7); c.fill(); c.strokeStyle='rgba(0,60,120,.15)'; c.lineWidth=1; c.stroke(); el(fx,fy-6,2,1,'rgba(255,255,255,.95)'); return true; }
      case 'zapatillasluz': { c.fillStyle=LGc(c,fy-7,fy+2,shade(C,.4),shade(C,-.2)); c.beginPath(); c.ellipse(fx+1,fy-2,8,5,0,0,7); c.fill(); c.fillStyle='#ffffff'; c.fillRect(fx-7,fy+1,16,2); for(let k=0;k<3;k++){ c.fillStyle='hsl('+((t*240+k*120)%360)+',100%,60%)'; c.beginPath(); c.arc(fx-4+k*5,fy+2,1.4,0,7); c.fill(); } return true; }
    } return false; });
})();
/* =========================================================
   MAPAS (variaciones de color y elementos)
   ========================================================= */
const MAPS=[
 {id:'aero',name:'Ciudad Aero',desc:'La ciudad de cristal original',ic:'🫧',b0:'#86dcf2',b1:'#2f9cc4',f1:'#3fa8b8',f2:'#39a0b0',g0:'#f2fdff',g1:'#9be6fa',g2:'#3cb6e6',g3:'#2f94c8',l0:'#eaffd8',l1:'#6ad86a',l2:'#2a9a4a',c1:'#ff9ac8',c2:'#e8508a',ray:'255,255,255',rayA:.12,vig:'0,40,80',bub:'255,255,255',blocks:.75,
  trees:['aerotower','aerodome','bubbletree','aeroorb','aerocoral','bubbletree','aerotower','aerodome'],props:['aerofish','aeroweed','glossyplant','aeroanemone','aeroshell','aerofish','caustic','aeroweed','glossyplant']},
 {id:'rosa',name:'Arrecife Rosa',desc:'Corales y conchas en tonos rosa',ic:'🐚',b0:'#ffd6ea',b1:'#e683b4',f1:'#f2a8c8',f2:'#eaa0c0',g0:'#fff6fb',g1:'#ffcfe6',g2:'#f08abd',g3:'#cf679e',l0:'#fff3d8',l1:'#ffb86a',l2:'#e0803a',c1:'#c79bff',c2:'#8a5ad8',ray:'255,240,250',rayA:.14,vig:'110,20,70',bub:'255,240,250',blocks:.6,
  trees:['aerocoral','aerocoral','aerodome','bubbletree','aeroorb','aerocoral'],props:['aeroshell','estrellamar','aeroanemone','aerofish','caustic','aeroshell','estrellamar']},
 {id:'laguna',name:'Laguna Verde',desc:'Agua dulce con nenúfares',ic:'🪷',b0:'#c9f5a8',b1:'#3aa874',f1:'#7fcf8f',f2:'#77c787',g0:'#f5fff2',g1:'#c0f2c8',g2:'#58c890',g3:'#2f9a6c',l0:'#fffde0',l1:'#a8ec5c',l2:'#4a9a2a',c1:'#ffe14d',c2:'#f0a020',ray:'250,255,220',rayA:.13,vig:'10,60,30',bub:'240,255,240',blocks:.5,
  trees:['bubbletree','bubbletree','aerotower','bubbletree','aeroorb'],props:['nenufar','nenufar','aeroweed','glossyplant','aerofish','glossyplant','nenufar']},
 {id:'noche',name:'Abismo Nocturno',desc:'Medusas que brillan en la oscuridad',ic:'🪼',b0:'#2c3c8e',b1:'#090e2e',f1:'#1f2b6c',f2:'#1b2662',g0:'#d0dcff',g1:'#7a88ff',g2:'#4040c0',g3:'#26267e',l0:'#e0fff8',l1:'#3fe0d0',l2:'#1a8a8a',c1:'#ff7ad6',c2:'#a02aa8',ray:'150,170,255',rayA:.06,vig:'0,0,20',bub:'170,200,255',blocks:.55,
  trees:['medusa','medusa','aeroorb','aerotower','aerocoral','medusa'],props:['farol','aeroanemone','aerofish','caustic','farol','aeroweed']},
 {id:'atardecer',name:'Atardecer Dorado',desc:'El mar al caer el sol',ic:'🌅',b0:'#ffd88a',b1:'#e2713c',f1:'#f0bb7c',f2:'#e8b374',g0:'#fffaf0',g1:'#ffe2ad',g2:'#f2a455',g3:'#c97c32',l0:'#fffad6',l1:'#e8cc44',l2:'#a07a20',c1:'#ff7a5a',c2:'#c8383a',ray:'255,235,190',rayA:.16,vig:'110,40,10',bub:'255,245,220',blocks:.7,
  trees:['aerotower','aerodome','aerocoral','bubbletree','aerotower'],props:['estrellamar','aeroshell','aerofish','glossyplant','caustic']},
 {id:'glaciar',name:'Glaciar de Cristal',desc:'Hielo, cristales y agua helada',ic:'❄️',b0:'#f2fbff',b1:'#93c4e6',f1:'#dbeef8',f2:'#d1e5f1',g0:'#ffffff',g1:'#e2f5ff',g2:'#9ad0f0',g3:'#6aa8d0',l0:'#ffffff',l1:'#bfe8ff',l2:'#6aa8d0',c1:'#c8e8ff',c2:'#6ea8dc',ray:'255,255,255',rayA:.15,vig:'30,70,110',bub:'255,255,255',blocks:.65,
  trees:['cristal','cristal','aerodome','cristal','aeroorb'],props:['aeroshell','estrellamar','caustic','farol','aeroshell']}
];
let TH=MAPS[0], curMap=MAPS[0];
const HITR={aerotower:20,aerodome:34,bubbletree:9,aeroorb:0,aerocoral:11,medusa:0,cristal:16};
function hitR(t){ const v=HITR[t.type]; return (v==null?12:v)*(t.big?2:1); }

/* =========================================================
   ESTILOS FRUTIGER AERO NUEVOS (zonas y mapas)
   ========================================================= */
MAPS.push(
 {id:'prado',name:'Colinas Bliss',desc:'Hierba verde, cielo azul y girasoles',ic:'🌼',b0:'#c8eeff',b1:'#4cae54',f1:'#8fd860',f2:'#86d058',g0:'#ffffff',g1:'#d8f6ff',g2:'#7ac8f0',g3:'#4aa0d0',l0:'#f4ffd8',l1:'#7ad850',l2:'#3a9a2a',c1:'#ffe14d',c2:'#f0a020',ray:'255,255,230',rayA:.16,vig:'30,90,40',bub:'255,255,255',blocks:.4,
  trees:['bubbletree','girasol','bubbletree','molino','girasol'],props:['margarita','margarita','glossyplant','margarita','aeroweed']},
 {id:'eco',name:'Eco Ciudad',desc:'Molinos, placas solares y hojas gigantes',ic:'♻️',b0:'#dcffd4',b1:'#34ac88',f1:'#9cd8bc',f2:'#94d0b4',g0:'#f8fff8',g1:'#c8f5e0',g2:'#5ccaa0',g3:'#2a9a7a',l0:'#f0ffe0',l1:'#6ad86a',l2:'#2a8a4a',c1:'#a8f05a',c2:'#4a9a2a',ray:'240,255,230',rayA:.14,vig:'10,70,50',bub:'240,255,240',blocks:.55,
  trees:['molino','solar','hojagigante','molino','solar','bubbletree'],props:['brote','glossyplant','margarita','brote','aeroweed']},
 {id:'metro',name:'Metrópolis de Cristal',desc:'Rascacielos de vidrio azul',ic:'🏙️',b0:'#d4ecff',b1:'#3a74c4',f1:'#c4d8ec',f2:'#bcd0e6',g0:'#ffffff',g1:'#bfe4ff',g2:'#4a9ae0',g3:'#2a6ab0',l0:'#eaffd8',l1:'#6ad86a',l2:'#2a9a4a',c1:'#5ec8f5',c2:'#1a5ab8',ray:'230,245,255',rayA:.14,vig:'20,50,110',bub:'235,245,255',blocks:.85,
  trees:['rascacielos','rascacielos','farola','aerodome','rascacielos','bubbletree'],props:['banco','caustic','glossyplant','banco']},
 {id:'zen',name:'Jardín Zen',desc:'Bambú, cerezos y piedras en calma',ic:'🎋',b0:'#f2f8e4',b1:'#78b496',f1:'#e8dec4',f2:'#e2d8bc',g0:'#ffffff',g1:'#e8f5ff',g2:'#9ad0e0',g3:'#6aa0b0',l0:'#f0ffe0',l1:'#8ad86a',l2:'#3a8a3a',c1:'#ffc0dc',c2:'#e8709a',ray:'255,250,235',rayA:.12,vig:'60,70,40',bub:'255,250,240',blocks:.35,
  trees:['bambu','sakura','piedras','bambu','sakura'],props:['linterna','rastrillo','aerofish','glossyplant','rastrillo']},
 {id:'cosmos',name:'Cosmos Aero',desc:'Planetas brillantes entre estrellas',ic:'🪐',b0:'#3c2c8c',b1:'#0a0620',f1:'#2c2672',f2:'#28226a',g0:'#e0e8ff',g1:'#9a8aff',g2:'#5a4ad0',g3:'#3a2a90',l0:'#e0fff8',l1:'#5ef0e0',l2:'#1a9a9a',c1:'#ff9ad5',c2:'#8a3ab0',ray:'180,160,255',rayA:.05,vig:'5,0,25',bub:'200,190,255',blocks:.45,
  trees:['planeta','cristal','planeta','aeroorb','cohetet'],props:['estrellita','estrellita','farol','meteorito']},
 {id:'aurora',name:'Aurora Vista',desc:'Cintas de luz verde y turquesa',ic:'🌌',b0:'#aef2d4',b1:'#156478',f1:'#5ec8a8',f2:'#58c0a0',g0:'#f0fff8',g1:'#b8ffe8',g2:'#3ad0b0',g3:'#1a9a8a',l0:'#f4ffd8',l1:'#a8f05a',l2:'#4a9a2a',c1:'#c8ff40',c2:'#3ab0a0',ray:'220,255,230',rayA:.12,vig:'0,50,60',bub:'230,255,245',blocks:.5,
  trees:['cinta','aeroorb','cinta','aerotower','cinta'],props:['destello','caustic','destello','glossyplant']},
 {id:'arcoiris',name:'Isla Multicolor',desc:'¡Todos los colores a la vez!',ic:'🌈',b0:'#ffe2f6',b1:'#8ad0ff',f1:'#ffe0f2',f2:'#fff2cc',g0:'#ffffff',g1:'#ffe0f0',g2:'#ff9ad5',g3:'#c78bff',l0:'#ffffe0',l1:'#ffe14d',l2:'#ff9a3c',c1:'#5ec8f5',c2:'#8a5ad8',ray:'255,240,255',rayA:.15,vig:'110,40,120',bub:'255,240,255',blocks:.45,
  trees:['arcoarco','piruleta','burbujacolor','piruleta','burbujacolor','bubbletree'],props:['confetip','estrellacolor','margarita','confetip']}
);
Object.assign(HITR,{girasol:7,molino:9,solar:16,hojagigante:10,rascacielos:34,farola:6,bambu:14,sakura:10,piedras:18,planeta:0,cohetet:12,cinta:0,arcoarco:0,piruleta:7,burbujacolor:0});
const hue=(h,s,l)=>'hsl('+h+','+s+'%,'+l+'%)';
function drawTreeX(o){
  const c=ctx,t=now,i=o.i||0,h=o.h||0; const T=o.type;
  const known={girasol:1,molino:1,solar:1,hojagigante:1,rascacielos:1,farola:1,bambu:1,sakura:1,piedras:1,planeta:1,cohetet:1,cinta:1,arcoarco:1,piruleta:1,burbujacolor:1};
  if(!known[T]) return false; c.save(); c.translate(o.x,o.y);
  switch(T){
    case 'girasol': { sh(22); const sw=Math.sin(t*1.2+i)*.05; c.rotate(sw); c.strokeStyle=TH.l2; c.lineWidth=6; c.beginPath(); c.moveTo(0,4); c.quadraticCurveTo(-6,-50,0,-110); c.stroke();
      for(const s of [-1,1]){ c.save(); c.translate(0,-50-s*8); c.rotate(s*.7); const g=c.createLinearGradient(0,-8,s*30,8); g.addColorStop(0,TH.l0); g.addColorStop(1,TH.l1); c.fillStyle=g; c.beginPath(); c.ellipse(s*16,0,18,8,0,0,7); c.fill(); c.restore(); }
      for(let k=0;k<14;k++){ const a=k*Math.PI/7+t*.2; c.save(); c.translate(0,-118); c.rotate(a); const g=c.createLinearGradient(0,-36,0,-12); g.addColorStop(0,'#fff6b0'); g.addColorStop(1,'#ffc020'); c.fillStyle=g; c.beginPath(); c.ellipse(0,-24,7,14,0,0,7); c.fill(); c.restore(); }
      glossy(c,0,-118,16,'#9a5a2a'); el(-3,-121,1.8,2.2,'#2a1a0a'); el(5,-121,1.8,2.2,'#2a1a0a'); c.strokeStyle='#2a1a0a'; c.lineWidth=1.5; c.beginPath(); c.arc(1,-116,4,.2*Math.PI,.8*Math.PI); c.stroke(); break; }
    case 'molino': { sh(26); const hh=200+h*40; const g=c.createLinearGradient(-8,0,8,0); g.addColorStop(0,'#d8e8f4'); g.addColorStop(.45,'#ffffff'); g.addColorStop(1,'#b8cce0'); c.fillStyle=g; c.beginPath(); c.moveTo(-9,4); c.lineTo(-4,-hh); c.lineTo(4,-hh); c.lineTo(9,4); c.closePath(); c.fill();
      c.fillStyle='#f4f8ff'; rr(c,-10,-hh-8,26,14,7); c.fill(); c.save(); c.translate(-6,-hh-1); c.rotate(t*1.4+i);
      for(let k=0;k<3;k++){ c.rotate(Math.PI*2/3); const bg=c.createLinearGradient(0,0,8,-70); bg.addColorStop(0,'#ffffff'); bg.addColorStop(1,'#d0e4f4'); c.fillStyle=bg; c.beginPath(); c.moveTo(-3,0); c.quadraticCurveTo(-7,-40,0,-72); c.quadraticCurveTo(5,-40,3,0); c.closePath(); c.fill(); c.strokeStyle='rgba(120,170,210,.5)'; c.lineWidth=1; c.stroke(); }
      c.restore(); glossy(c,-6,-hh-1,5,TH.c1); break; }
    case 'solar': { sh(34); c.fillStyle='#c8d8e8'; c.fillRect(-3,-34,6,38); c.save(); c.translate(0,-40); c.transform(1,0,-.3,.55,0,0); const g=c.createLinearGradient(-40,-30,40,30); g.addColorStop(0,'#6ab8ff'); g.addColorStop(.5,'#1a4ab8'); g.addColorStop(1,'#0a2a78'); c.fillStyle=g; rr(c,-44,-34,88,68,6); c.fill(); c.strokeStyle='#e8f4ff'; c.lineWidth=3; c.stroke(); c.strokeStyle='rgba(200,230,255,.5)'; c.lineWidth=1.2; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(k*17,-34); c.lineTo(k*17,34); c.stroke(); } for(let k=-1;k<=1;k++){ c.beginPath(); c.moveTo(-44,k*17); c.lineTo(44,k*17); c.stroke(); } c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(-40,-30); c.lineTo(0,-30); c.lineTo(-40,10); c.fill(); c.restore(); break; }
    case 'hojagigante': { sh(30); c.strokeStyle=TH.l2; c.lineWidth=5; c.beginPath(); c.moveTo(0,4); c.quadraticCurveTo(4,-40,0,-70); c.stroke(); c.save(); c.translate(0,-70); c.rotate(-.25+Math.sin(t+i)*.06); const g=c.createLinearGradient(-30,-90,30,0); g.addColorStop(0,TH.l0); g.addColorStop(.5,TH.l1); g.addColorStop(1,TH.l2); c.fillStyle=g; c.beginPath(); c.moveTo(0,0); c.bezierCurveTo(-46,-20,-36,-90,0,-120); c.bezierCurveTo(36,-90,46,-20,0,0); c.fill(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=2; c.beginPath(); c.moveTo(0,-4); c.lineTo(0,-112); for(let k=1;k<5;k++){ c.moveTo(0,-k*22); c.lineTo(-18+k*2,-k*22-14); c.moveTo(0,-k*22); c.lineTo(18-k*2,-k*22-14); } c.stroke(); el(-12,-80,8,16,'rgba(255,255,255,.4)'); c.restore(); break; }
    case 'rascacielos': { const hh=240+h*120, w=64; el(0,6,w*.8,16,'rgba(0,50,100,.22)'); const g=c.createLinearGradient(-w/2,0,w/2,0); g.addColorStop(0,TH.g2); g.addColorStop(.35,TH.g0); g.addColorStop(.6,TH.g1); g.addColorStop(1,TH.g3); c.fillStyle=g; rr(c,-w/2,-hh,w,hh+6,8); c.fill(); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=2; c.stroke();
      c.fillStyle='rgba(20,70,140,.18)'; for(let y=-hh+16;y<-6;y+=14) c.fillRect(-w/2+4,y,w-8,3); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(-w/2+8,-hh+10,7,hh-20);
      c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(-w/2,-hh*.55); c.lineTo(w/2,-hh*.75); c.lineTo(w/2,-hh*.68); c.lineTo(-w/2,-hh*.48); c.fill();
      c.strokeStyle='#e8f4ff'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-hh); c.lineTo(0,-hh-26); c.stroke(); c.globalAlpha=.5+.5*Math.sin(t*3+i); glossy(c,0,-hh-28,4,'#ff4f5a'); c.globalAlpha=1; break; }
    case 'farola': { sh(14); const g=c.createLinearGradient(-4,0,4,0); g.addColorStop(0,'#c8dcec'); g.addColorStop(.5,'#ffffff'); g.addColorStop(1,'#a8c0d8'); c.fillStyle=g; rr(c,-4,-110,8,114,4); c.fill(); c.globalAlpha=.25+.15*Math.sin(t*2+i); el(0,-118,26,26,'#fff6b0'); c.globalAlpha=1; glossy(c,0,-118,11,'#fff6b0'); break; }
    case 'bambu': { sh(22); for(let k=0;k<4;k++){ const x=-15+k*10, hh=120+((k*37+i*13)%50), sw=Math.sin(t*1.3+k+i)*3; const g=c.createLinearGradient(x-4,0,x+4,0); g.addColorStop(0,TH.l2); g.addColorStop(.5,TH.l0); g.addColorStop(1,TH.l1); c.strokeStyle=g; c.lineWidth=7; c.beginPath(); c.moveTo(x,4); c.quadraticCurveTo(x,-hh/2,x+sw,-hh); c.stroke();
        c.strokeStyle='rgba(40,100,40,.5)'; c.lineWidth=2; for(let y=-20;y>-hh;y-=24){ c.beginPath(); c.moveTo(x-4+sw*(-y/hh),y); c.lineTo(x+4+sw*(-y/hh),y); c.stroke(); }
        for(const s of [-1,1]){ c.save(); c.translate(x+sw,-hh+10); c.rotate(s*.9); c.fillStyle=TH.l1; c.beginPath(); c.ellipse(s*10,0,12,3.5,0,0,7); c.fill(); c.restore(); } } break; }
    case 'sakura': { sh(36); c.strokeStyle='#8a5a4a'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(0,4); c.quadraticCurveTo(-10,-40,6,-70); c.moveTo(2,-50); c.lineTo(-24,-78); c.moveTo(4,-60); c.lineTo(28,-84); c.stroke(); c.lineCap='butt';
      for(const [dx,dy,r] of [[-28,-92,24],[26,-96,26],[0,-116,28],[-6,-84,20],[14,-80,18]]){ const g=c.createRadialGradient(dx-r*.4,dy-r*.4,2,dx,dy,r); g.addColorStop(0,'#ffffff'); g.addColorStop(.5,TH.c1); g.addColorStop(1,TH.c2); c.fillStyle=g; c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); el(dx-r*.35,dy-r*.45,r*.3,r*.15,'rgba(255,255,255,.8)'); }
      for(let k=0;k<4;k++){ const ph=(t*.25+hash(i+k))%1; c.globalAlpha=1-ph; c.fillStyle=TH.c1; c.save(); c.translate(-30+k*20+Math.sin(ph*8+k)*12,-90+ph*100); c.rotate(ph*6); c.beginPath(); c.ellipse(0,0,4,2.4,0,0,7); c.fill(); c.restore(); } c.globalAlpha=1; break; }
    case 'piedras': { sh(30); for(const [y,rx,ry] of [[-10,30,14],[-34,22,11],[-52,15,9]]){ const g=c.createRadialGradient(-rx*.4,y-ry*.5,2,0,y,rx); g.addColorStop(0,'#ffffff'); g.addColorStop(.5,'#c8d0d8'); g.addColorStop(1,'#7a8898'); c.fillStyle=g; c.beginPath(); c.ellipse(0,y,rx,ry,0,0,7); c.fill(); el(-rx*.35,y-ry*.4,rx*.3,ry*.25,'rgba(255,255,255,.7)'); } break; }
    case 'planeta': { const b=Math.sin(t*1.1+i)*10, y=-120+b, r=34; el(0,6,30-b*.4,9,'rgba(0,0,30,.22)'); c.globalAlpha=.3; el(0,y,r+18,r+18,TH.c1); c.globalAlpha=1;
      c.strokeStyle='rgba(255,220,255,.8)'; c.lineWidth=5; c.beginPath(); c.ellipse(0,y,r*1.7,r*.42,-.25,Math.PI,Math.PI*2); c.stroke();
      const g=c.createRadialGradient(-r*.4,y-r*.4,3,0,y,r); g.addColorStop(0,'#ffffff'); g.addColorStop(.45,h<.5?TH.c1:TH.l1); g.addColorStop(1,h<.5?TH.c2:TH.l2); c.fillStyle=g; c.beginPath(); c.arc(0,y,r,0,7); c.fill();
      c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; c.beginPath(); c.ellipse(0,y+6,r*.9,5,0,0,Math.PI); c.stroke();
      c.strokeStyle='rgba(255,220,255,.9)'; c.lineWidth=5; c.beginPath(); c.ellipse(0,y,r*1.7,r*.42,-.25,0,Math.PI); c.stroke(); el(-12,y-14,10,5,'rgba(255,255,255,.85)'); break; }
    case 'cohetet': { sh(24); c.save(); c.rotate(-.1); const g=c.createLinearGradient(-16,0,16,0); g.addColorStop(0,'#c8d0e0'); g.addColorStop(.5,'#ffffff'); g.addColorStop(1,'#9aa8c0'); c.fillStyle=g; rr(c,-14,-80,28,70,14); c.fill(); c.fillStyle=TH.c1; c.beginPath(); c.moveTo(-14,-64); c.quadraticCurveTo(0,-104,14,-64); c.fill(); glossy(c,0,-50,7,'#5ec8f5'); c.fillStyle=TH.c2; for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*14,-30); c.lineTo(s*26,-6); c.lineTo(s*14,-14); c.fill(); } c.restore(); break; }
    case 'cinta': { el(0,6,24,7,'rgba(0,40,60,.18)'); c.globalCompositeOperation='lighter';
      for(let k=0;k<3;k++){ c.beginPath(); for(let y=0;y>=-170;y-=8){ const x=Math.sin(y*.04+t*1.5+k*2+i)*16+k*10-10; y===0?c.moveTo(x,y):c.lineTo(x,y); } for(let y=-170;y<=0;y+=8){ const x=Math.sin(y*.04+t*1.5+k*2+i)*16+k*10+2; c.lineTo(x,y); } c.closePath();
        const g=c.createLinearGradient(0,0,0,-170); g.addColorStop(0,'rgba(200,255,64,.0)'); g.addColorStop(.3,k===1?'rgba(90,240,220,.45)':'rgba(200,255,64,.4)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.fill(); }
      c.globalCompositeOperation='source-over'; glossy(c,0,-4,7,TH.c1); break; }
    case 'arcoarco': { const cols=['#ff6f6f','#ffb347','#ffe14d','#5fd35f','#5ec8f5','#8a7bff','#c78bff']; el(0,8,110,16,'rgba(80,40,120,.15)');
      cols.forEach((col,k)=>{ c.strokeStyle=col; c.lineWidth=11; c.beginPath(); c.arc(0,0,104-k*10,Math.PI,0); c.stroke(); }); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=3; c.beginPath(); c.arc(0,0,108,Math.PI*1.1,Math.PI*1.5); c.stroke();
      for(const s of [-1,1]) for(const [dx,dy,r] of [[0,0,18],[-14*s,4,13],[14*s,4,13]]){ const gx=s*72+dx; el(gx,dy,r,r*.8,'#ffffff'); } break; }
    case 'piruleta': { sh(20); c.strokeStyle='#ffffff'; c.lineWidth=7; c.beginPath(); c.moveTo(0,4); c.lineTo(0,-90); c.stroke(); c.strokeStyle='rgba(200,180,220,.6)'; c.lineWidth=1.5; c.stroke(); const hh0=(h*360)|0, y=-118;
      glossy(c,0,y,32,hue(hh0,90,65)); c.save(); c.beginPath(); c.arc(0,y,30,0,7); c.clip(); c.lineWidth=7; for(let k=0;k<4;k++){ c.strokeStyle=hue((hh0+k*80)%360,90,72); c.beginPath(); for(let a=0;a<12;a+=.2){ const r=a*2.6; c.lineTo(Math.cos(a+k*1.57+t*.5)*r,y+Math.sin(a+k*1.57+t*.5)*r); } c.stroke(); } c.restore(); c.strokeStyle='#fff'; c.lineWidth=2.5; c.beginPath(); c.arc(0,y,31,0,7); c.stroke(); el(-11,y-14,10,5,'rgba(255,255,255,.85)'); break; }
    case 'burbujacolor': { const b=Math.sin(t*1.3+i)*10, y=-100+b, r=40; el(0,6,32-b*.4,10,'rgba(80,40,120,.15)'); const hh0=(t*40+h*360)%360;
      const g=c.createRadialGradient(-r*.4,y-r*.4,2,0,y,r); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(.45,'hsla('+hh0+',90%,80%,.45)'); g.addColorStop(.8,'hsla('+((hh0+120)%360)+',90%,70%,.5)'); g.addColorStop(1,'hsla('+((hh0+240)%360)+',90%,65%,.65)'); c.fillStyle=g; c.beginPath(); c.arc(0,y,r,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=2.5; c.stroke(); el(-14,y-18,13,7,'rgba(255,255,255,.9)'); break; }
  }
  c.restore(); return true;
}
function drawPropX(o){
  const c=ctx,t=now,i=o.i||0,cx=o.x,cy=o.y,T=o.type;
  switch(T){
    case 'margarita': for(const [dx,dy] of [[0,0],[12,6],[-10,8]]){ const x=cx+dx, y=cy+dy+Math.sin(t*2+i+dx)*1; c.strokeStyle='#4ec84e'; c.lineWidth=1.5; c.beginPath(); c.moveTo(x,y+8); c.lineTo(x,y); c.stroke(); for(let k=0;k<6;k++){ const a=k*1.047; el(x+Math.cos(a)*4,y+Math.sin(a)*3,2.8,2.8,'#ffffff'); } el(x,y,2.2,2.2,'#ffd23f'); } return true;
    case 'brote': c.strokeStyle='#4ec84e'; c.lineWidth=2; c.beginPath(); c.moveTo(cx,cy+6); c.lineTo(cx,cy-6); c.stroke(); for(const s of [-1,1]){ c.save(); c.translate(cx,cy-6); c.rotate(s*.6+Math.sin(t*2+i)*.1); c.fillStyle='#7ad850'; c.beginPath(); c.ellipse(s*6,-2,6,3.4,0,0,7); c.fill(); c.restore(); } return true;
    case 'banco': { c.save(); c.translate(cx,cy); el(0,6,28,6,'rgba(0,50,100,.18)'); c.fillStyle='#c8dcec'; c.fillRect(-22,-8,4,14); c.fillRect(18,-8,4,14); const g=c.createLinearGradient(0,-18,0,-6); g.addColorStop(0,'#ffffff'); g.addColorStop(1,'#9ad0f0'); c.fillStyle=g; rr(c,-26,-12,52,7,3); c.fill(); rr(c,-26,-26,52,7,3); c.fill(); c.restore(); return true; }
    case 'linterna': { c.save(); c.translate(cx,cy); el(0,6,14,5,'rgba(0,50,100,.18)'); c.fillStyle='#c8ccd0'; c.fillRect(-4,-14,8,18); c.fillStyle='#d8dce0'; rr(c,-11,-30,22,16,4); c.fill(); c.globalAlpha=.6+.3*Math.sin(t*3+i); c.fillStyle='#fff2a0'; c.fillRect(-6,-27,12,10); c.globalAlpha=1; c.fillStyle='#b8bcc0'; c.beginPath(); c.moveTo(-16,-30); c.lineTo(0,-40); c.lineTo(16,-30); c.fill(); c.restore(); return true; }
    case 'rastrillo': { c.strokeStyle='rgba(180,160,120,.55)'; c.lineWidth=1.5; for(let k=1;k<5;k++){ c.beginPath(); c.ellipse(cx,cy,k*8,k*4,0,0,7); c.stroke(); } glossy(c,cx,cy-2,5,'#c8d0d8'); return true; }
    case 'estrellita': { const a=.4+.6*Math.abs(Math.sin(t*2+i)); c.globalAlpha=a*.4; el(cx,cy-10,10,10,'#fff'); c.globalAlpha=a; c.fillStyle='#fff6b0'; star(c,cx,cy-10,5); c.fill(); c.globalAlpha=1; return true; }
    case 'meteorito': { const g=c.createRadialGradient(cx-4,cy-4,1,cx,cy,10); g.addColorStop(0,'#e0d0ff'); g.addColorStop(1,'#5a4a90'); c.fillStyle=g; c.beginPath(); c.ellipse(cx,cy,10,7,.3,0,7); c.fill(); el(cx-3,cy-3,2,1.5,'rgba(255,255,255,.6)'); return true; }
    case 'destello': { const a=Math.abs(Math.sin(t*1.7+i)); c.globalAlpha=a; c.strokeStyle='#ffffff'; c.lineWidth=2; c.beginPath(); c.moveTo(cx-8*a,cy-12); c.lineTo(cx+8*a,cy-12); c.moveTo(cx,cy-12-8*a); c.lineTo(cx,cy-12+8*a); c.stroke(); c.globalAlpha=1; return true; }
    case 'confetip': for(let k=0;k<6;k++){ c.save(); c.translate(cx+(hash(i+k)-.5)*30,cy+(hash(i*3+k)-.5)*16); c.rotate(hash(k+i)*6); c.fillStyle=hue((k*60+i*30)%360,90,65); c.fillRect(-3,-1.5,6,3); c.restore(); } return true;
    case 'estrellacolor': { const g=c.createRadialGradient(cx-3,cy-3,1,cx,cy,12); const hh0=(i*47+t*30)%360; g.addColorStop(0,'#fff'); g.addColorStop(.5,hue(hh0,90,70)); g.addColorStop(1,hue((hh0+60)%360,80,55)); c.fillStyle=g; star(c,cx,cy,11); c.fill(); return true; }
  }
  return false;
}

MAPS.push(
 {id:'evil',name:'Aero Corrupto',desc:'El lado oscuro del Frutiger Aero',ic:'😈',b0:'#3a0a1a',b1:'#0a0004',f1:'#2a1018',f2:'#24101a',g0:'#ffb0c0',g1:'#ff3a5a',g2:'#8a0a2a',g3:'#4a0418',l0:'#ff9ab0',l1:'#c8103a',l2:'#5a0418',c1:'#ff2a4a',c2:'#5a0010',ray:'255,60,90',rayA:.06,vig:'30,0,8',bub:'255,80,110',blocks:.6,
  trees:['torrerota','arbolmuerto','burbujanegra','torrerota','arbolmuerto'],props:['grieta','ojo','grieta','glitch']},
 {id:'tecno',name:'Tecno Gloss',desc:'Aparatos brillantes de los 2000',ic:'💿',b0:'#eef6ff',b1:'#5a8ab8',f1:'#d8e4f0',f2:'#d0dcea',g0:'#ffffff',g1:'#d8ecff',g2:'#7ab0e0',g3:'#4a7ab0',l0:'#f0ffe0',l1:'#a8f05a',l2:'#4a9a2a',c1:'#a8f05a',c2:'#3ab0e0',ray:'240,250,255',rayA:.14,vig:'20,50,90',bub:'240,248,255',blocks:.6,
  trees:['mp3','orbeboton','pantalla','mp3','orbeboton'],props:['cable','notita','cable','glossyplant']},
 {id:'tropical',name:'Paraíso Tropical',desc:'Palmeras, arena y agua turquesa',ic:'🏝️',b0:'#c4faff',b1:'#18b0c8',f1:'#f4e2b8',f2:'#eedcb0',g0:'#ffffff',g1:'#c8fbff',g2:'#3ad0e0',g3:'#1a9ab0',l0:'#f4ffd8',l1:'#5ad85a',l2:'#2a8a3a',c1:'#ff7a5a',c2:'#e0403a',ray:'255,255,230',rayA:.17,vig:'20,90,100',bub:'255,255,255',blocks:.35,
  trees:['palmera','palmera','sombrilla','palmera','aerocoral'],props:['aeroshell','estrellamar','castillo','aeroshell']}
);
Object.assign(HITR,{torrerota:20,arbolmuerto:8,burbujanegra:0,mp3:22,orbeboton:12,pantalla:24,palmera:8,sombrilla:5});
function drawTreeY(o){
  const c=ctx,t=now,i=o.i||0,h=o.h||0,T=o.type; const known={torrerota:1,arbolmuerto:1,burbujanegra:1,mp3:1,orbeboton:1,pantalla:1,palmera:1,sombrilla:1}; if(!known[T]) return false;
  c.save(); c.translate(o.x,o.y);
  switch(T){
    case 'torrerota': { sh(36); const hh=150+h*60; const g=c.createLinearGradient(-28,0,28,0); g.addColorStop(0,'#3a0414'); g.addColorStop(.4,'#8a1a3a'); g.addColorStop(1,'#20020a'); c.fillStyle=g; c.beginPath(); c.moveTo(-28,6); c.lineTo(-28,-hh+20); c.lineTo(-10,-hh); c.lineTo(4,-hh+18); c.lineTo(16,-hh+6); c.lineTo(28,-hh+30); c.lineTo(28,6); c.closePath(); c.fill(); c.strokeStyle='#ff2a4a'; c.lineWidth=1.5; c.stroke();
      c.strokeStyle='rgba(255,90,120,.7)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(-10,-hh+30); c.lineTo(-2,-hh*.6); c.lineTo(-14,-hh*.4); c.lineTo(-4,-hh*.2); c.moveTo(-2,-hh*.6); c.lineTo(12,-hh*.5); c.stroke();
      c.globalAlpha=.4+.4*Math.sin(t*5+i); for(let y=-hh+40;y<-10;y+=26){ c.fillStyle='#ff2a4a'; c.fillRect(-20,y,8,10); c.fillRect(8,y+8,8,10); } c.globalAlpha=1; break; }
    case 'arbolmuerto': { sh(30); c.strokeStyle='#1a0810'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(0,4); c.quadraticCurveTo(-6,-40,4,-80); c.moveTo(0,-40); c.lineTo(-26,-70); c.lineTo(-34,-90); c.moveTo(2,-56); c.lineTo(26,-84); c.moveTo(4,-80); c.lineTo(-4,-108); c.stroke(); c.lineWidth=3; c.strokeStyle='#3a1020'; c.stroke(); c.lineCap='butt';
      for(const [x,y] of [[-34,-92],[26,-86],[-4,-110],[-26,-70]]){ c.globalAlpha=.4+.3*Math.sin(t*3+x); el(x,y,10,10,'#ff2a4a'); c.globalAlpha=1; glossy(c,x,y,5,'#ff2a4a'); } break; }
    case 'burbujanegra': { const b=Math.sin(t*1.2+i)*10, y=-100+b, r=38; el(0,6,30-b*.4,9,'rgba(0,0,0,.35)'); c.globalAlpha=.35; el(0,y,r+14,r+14,'#ff2a4a'); c.globalAlpha=1;
      const g=c.createRadialGradient(-r*.4,y-r*.4,2,0,y,r); g.addColorStop(0,'#ff9ab0'); g.addColorStop(.35,'#3a0414'); g.addColorStop(1,'#0a0004'); c.fillStyle=g; c.beginPath(); c.arc(0,y,r,0,7); c.fill(); c.strokeStyle='#ff2a4a'; c.lineWidth=2; c.stroke();
      el(-12,y-16,10,5,'rgba(255,180,200,.5)'); el(-9,y+2,3.5,4.5,'#ff2a4a'); el(9,y+2,3.5,4.5,'#ff2a4a'); break; }
    case 'mp3': { sh(30); c.save(); c.rotate(-.06); const g=c.createLinearGradient(-30,0,30,0); g.addColorStop(0,'#d8e4f0'); g.addColorStop(.4,'#ffffff'); g.addColorStop(1,'#b8c8dc'); c.fillStyle=g; rr(c,-30,-130,60,130,16); c.fill(); c.strokeStyle='#fff'; c.lineWidth=2; c.stroke();
      const sg=c.createLinearGradient(0,-120,0,-80); sg.addColorStop(0,'#bff4ff'); sg.addColorStop(1,'#3ab0e0'); c.fillStyle=sg; rr(c,-22,-120,44,40,6); c.fill(); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(-18,-116,36,6); c.fillStyle='#0a6fb0'; c.font='900 9px Nunito'; c.textAlign='center'; c.fillText('♪ AERO',0,-94); c.textAlign='left';
      const wg=c.createRadialGradient(-6,-50,2,0,-44,20); wg.addColorStop(0,'#ffffff'); wg.addColorStop(1,'#c8d4e4'); c.fillStyle=wg; c.beginPath(); c.arc(0,-44,20,0,7); c.fill(); c.strokeStyle='rgba(120,150,190,.5)'; c.lineWidth=1.5; c.stroke(); glossy(c,0,-44,7,TH.c1);
      c.strokeStyle='#ffffff'; c.lineWidth=3; c.beginPath(); c.moveTo(-10,0); c.bezierCurveTo(-30,20,20,30,0,50); c.stroke(); c.restore(); break; }
    case 'orbeboton': { sh(24); c.fillStyle='#c8d8e8'; rr(c,-6,-40,12,44,6); c.fill(); const col=h<.33?'#5fd35f':h<.66?'#5ec8f5':'#ff6fa8'; c.globalAlpha=.3+.15*Math.sin(t*2+i); el(0,-62,34,34,col); c.globalAlpha=1; glossy(c,0,-62,24,col); c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.arc(0,-62,24,0,7); c.stroke(); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=3; c.beginPath(); c.arc(0,-62,9,-Math.PI*.3,Math.PI*1.3); c.moveTo(0,-74); c.lineTo(0,-64); c.stroke(); break; }
    case 'pantalla': { sh(40); c.fillStyle='#c8d8e8'; c.fillRect(-6,-30,12,34); rr(c,-26,-6,52,10,5); c.fill(); const g=c.createLinearGradient(0,-120,0,-30); g.addColorStop(0,'#ffffff'); g.addColorStop(1,'#c8d8ec'); c.fillStyle=g; rr(c,-50,-124,100,90,12); c.fill(); c.strokeStyle='#fff'; c.lineWidth=2; c.stroke();
      const sg=c.createLinearGradient(0,-116,0,-44); sg.addColorStop(0,'#3aa8f0'); sg.addColorStop(.6,'#86dcf2'); sg.addColorStop(.61,'#7ad850'); sg.addColorStop(1,'#3a9a2a'); c.fillStyle=sg; rr(c,-42,-116,84,72,6); c.fill();
      c.fillStyle='rgba(255,255,255,.85)'; el(-14,-96,12,5,'rgba(255,255,255,.85)'); for(let k=0;k<3;k++){ const ph=(t*.4+k/3)%1; c.globalAlpha=1-ph; c.strokeStyle='#fff'; c.lineWidth=1.2; c.beginPath(); c.arc(-20+k*20,-50-ph*50,3,0,7); c.stroke(); } c.globalAlpha=1; c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(-42,-116); c.lineTo(0,-116); c.lineTo(-42,-70); c.fill(); break; }
    case 'palmera': { sh(30); const sw=Math.sin(t*1.1+i)*.06; c.rotate(sw); c.strokeStyle='#c8a070'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(0,4); c.quadraticCurveTo(14,-60,4,-130); c.stroke(); c.strokeStyle='rgba(140,100,60,.5)'; c.lineWidth=10; c.setLineDash([3,8]); c.stroke(); c.setLineDash([]); c.lineCap='butt';
      for(let k=0;k<6;k++){ const a=-Math.PI/2+(k-2.5)*.55; c.save(); c.translate(4,-130); c.rotate(a+Math.sin(t*1.5+k)*.05); const g=c.createLinearGradient(0,0,60,0); g.addColorStop(0,TH.l2); g.addColorStop(.5,TH.l1); g.addColorStop(1,TH.l0); c.fillStyle=g; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(30,-16,62,8); c.quadraticCurveTo(30,4,0,0); c.fill(); c.restore(); }
      for(const [x,y] of [[-2,-126],[8,-124],[3,-120]]) glossy(c,x,y,5,'#8a5a2a'); break; }
    case 'sombrilla': { sh(30); c.strokeStyle='#e8eef8'; c.lineWidth=4; c.beginPath(); c.moveTo(0,4); c.lineTo(-4,-80); c.stroke(); c.save(); c.translate(-4,-80); c.rotate(-.12);
      for(let k=0;k<6;k++){ c.fillStyle=k%2?'#ffffff':(h<.5?TH.c1:'#5ec8f5'); c.beginPath(); c.moveTo(0,0); c.arc(0,0,60,Math.PI+k*Math.PI/6,Math.PI+(k+1)*Math.PI/6); c.closePath(); c.fill(); } c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=2; c.beginPath(); c.arc(0,0,60,Math.PI,0); c.stroke(); el(-22,-30,14,5,'rgba(255,255,255,.6)'); c.restore(); break; }
  }
  c.restore(); return true;
}
function drawPropY(o){
  const c=ctx,t=now,i=o.i||0,cx=o.x,cy=o.y;
  switch(o.type){
    case 'grieta': c.strokeStyle='rgba(255,40,80,'+(.35+.25*Math.sin(t*3+i))+')'; c.lineWidth=2; c.beginPath(); c.moveTo(cx-20,cy); c.lineTo(cx-6,cy-4); c.lineTo(cx,cy+5); c.lineTo(cx+12,cy-2); c.lineTo(cx+22,cy+3); c.moveTo(cx,cy+5); c.lineTo(cx+2,cy+14); c.stroke(); return true;
    case 'ojo': { const open=Math.max(0,Math.sin(t*.8+i)); el(cx,cy,10,5*open+.5,'#1a0008'); if(open>.2){ el(cx,cy,4,4*open,'#ff2a4a'); el(cx-1,cy-1,1.2,1.2,'#fff'); } return true; }
    case 'glitch': if(Math.sin(t*7+i*3)>.6){ for(let k=0;k<3;k++){ c.fillStyle=['rgba(255,40,80,.6)','rgba(0,255,220,.5)','rgba(255,255,255,.5)'][k]; c.fillRect(cx-16+hash(i+k+Math.floor(t*10))*20,cy-10+k*6,10+hash(k*7+i)*18,3); } } return true;
    case 'cable': c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=3; c.beginPath(); c.moveTo(cx-24,cy); c.bezierCurveTo(cx-10,cy-14,cx+4,cy+14,cx+24,cy); c.stroke(); glossy(c,cx+24,cy,3,'#a8f05a'); return true;
    case 'notita': { const b=Math.sin(t*2+i)*3; c.fillStyle='#3ab0e0'; c.font='900 18px Nunito'; c.fillText('♪',cx-5,cy-6+b); return true; }
    case 'castillo': { c.save(); c.translate(cx,cy); el(0,4,20,6,'rgba(120,80,30,.18)'); c.fillStyle='#ecd29a'; c.fillRect(-14,-14,28,18); c.fillRect(-18,-22,8,10); c.fillRect(10,-22,8,10); c.fillRect(-5,-26,10,14); c.fillStyle='#ff7a5a'; c.beginPath(); c.moveTo(0,-26); c.lineTo(0,-36); c.lineTo(7,-32); c.lineTo(0,-30); c.fill(); c.fillStyle='#c8a868'; c.fillRect(-3,-6,6,10); c.restore(); return true; }
  }
  return false;
}
function zoneOverlay2(zM){
  if(zM.id==='evil'){ ctx.save(); ctx.globalAlpha=.06+.04*Math.sin(now*6); ctx.fillStyle='#ff0030'; ctx.fillRect(0,0,W,H); ctx.globalAlpha=.07; ctx.fillStyle='#000'; for(let y=0;y<H;y+=4) ctx.fillRect(0,y,W,1.5);
    if(Math.sin(now*3.7)>.92){ ctx.globalAlpha=.35; for(let k=0;k<4;k++){ ctx.fillStyle=k%2?'#00ffd0':'#ff2a4a'; ctx.fillRect(0,hash(Math.floor(now*20)+k)*H,W,2+hash(k)*6); } } ctx.restore(); }
  if(zM.id==='tropical'){ ctx.save(); ctx.globalAlpha=.1; const g=ctx.createRadialGradient(W*.85,H*.1,10,W*.85,H*.1,W*.6); g.addColorStop(0,'#fff6b0'); g.addColorStop(1,'rgba(255,246,176,0)'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H); ctx.restore(); }
}


/* efectos de pantalla especiales por zona */
function zoneOverlay(zM){
  if(zM.id==='aurora'){ ctx.save(); ctx.globalCompositeOperation='lighter'; for(let k=0;k<3;k++){ ctx.beginPath(); const y0=H*(.12+k*.08); for(let x=0;x<=W;x+=20){ const y=y0+Math.sin(x*.006+now*.6+k*2)*40+Math.sin(x*.013-now*.4)*20; x===0?ctx.moveTo(x,y):ctx.lineTo(x,y); } for(let x=W;x>=0;x-=20){ const y=y0+90+Math.sin(x*.006+now*.6+k*2+.5)*40; ctx.lineTo(x,y); } ctx.closePath(); const g=ctx.createLinearGradient(0,y0-40,0,y0+130); g.addColorStop(0,'rgba(200,255,64,0)'); g.addColorStop(.5,k===1?'rgba(90,240,220,.18)':'rgba(200,255,64,.16)'); g.addColorStop(1,'rgba(255,255,255,0)'); ctx.fillStyle=g; ctx.fill(); } ctx.restore(); }
  if(zM.id==='cosmos'){ for(let k=0;k<70;k++){ ctx.globalAlpha=.3+.7*Math.abs(Math.sin(now*1.5+k)); ctx.fillStyle='#fff'; ctx.fillRect(hash(k*7)*W,hash(k*13)*H,k%5?1.5:2.5,k%5?1.5:2.5); } ctx.globalAlpha=1; }
  if(zM.id==='arcoiris'){ ctx.save(); ctx.globalAlpha=.08; const g=ctx.createLinearGradient(0,0,W,H); ['#ff6f6f','#ffb347','#ffe14d','#5fd35f','#5ec8f5','#c78bff'].forEach((col,k)=>g.addColorStop(k/5,col)); ctx.fillStyle=g; ctx.fillRect(0,0,W,H); ctx.restore(); }
  if(zM.id==='zen'){ for(let k=0;k<10;k++){ const ph=(now*.05+hash(k))%1; ctx.globalAlpha=.6; ctx.fillStyle='#ffc0dc'; ctx.save(); ctx.translate(((hash(k*3)*W+now*20*(k%3+1))%W),ph*H); ctx.rotate(now+k); ctx.beginPath(); ctx.ellipse(0,0,5,3,0,0,7); ctx.fill(); ctx.restore(); } ctx.globalAlpha=1; }
}


function build(M){
  TH=M; curMap=M;
  grid=new Uint8Array(GW*GH); trees=[]; props=[]; pearls=[];
  const seed=Math.random()*1000;
  for(let x=0;x<GW;x++){grid[x]=1;grid[(GH-1)*GW+x]=1;}
  for(let y=0;y<GH;y++){grid[y*GW]=1;grid[y*GW+GW-1]=1;}
  for(let by=4;by<GH-6;by+=9) for(let bx=4;bx<GW-6;bx+=9){
    if(hash(seed+bx*3+by*7)>M.blocks) continue;
    const w=2+((hash(seed+bx+by)*3)|0), h=2+((hash(seed+bx*2+by*5)*3)|0);
    for(let y=0;y<h;y++) for(let x=0;x<w;x++) grid[(by+y)*GW+bx+x]=1;
  }
  const free=(x,y,r)=>{ if(x<r+T||y<r+T||x>WORLD_W-T-r||y>WORLD_H-T-r) return false;
    for(let gy=Math.floor((y-r)/T);gy<=Math.floor((y+r)/T);gy++) for(let gx=Math.floor((x-r)/T);gx<=Math.floor((x+r)/T);gx++) if(grid[gy*GW+gx]) return false;
    for(const t of trees) if(Math.hypot(t.x-x,t.y-y)<t.r+r+30) return false; return true; };
  const RAD={aerodome:50,aeroorb:30,medusa:26,cristal:32};
  for(let k=0;k<160&&trees.length<70;k++){ const x=Math.random()*WORLD_W, y=Math.random()*WORLD_H, type=M.trees[(Math.random()*M.trees.length)|0], r=RAD[type]||28;
    if(Math.hypot(x-WORLD_W/2,y-WORLD_H/2)<200) continue; if(free(x,y,r)) trees.push({x,y,r,type,i:k,h:Math.random()}); }
  for(let k=0;k<280;k++){ const x=Math.random()*WORLD_W, y=Math.random()*WORLD_H; if(free(x,y,10)) props.push({x,y,type:M.props[(Math.random()*M.props.length)|0],i:k,h:Math.random()}); }
  for(let k=0;k<400&&pearls.length<60;k++){ const x=Math.random()*WORLD_W, y=Math.random()*WORLD_H; if(free(x,y,14)) pearls.push({x,y,i:k}); }
  trees.sort((a,b)=>a.y-b.y);
}

/* elementos nuevos de los mapas */
function drawTree(o){
  if(drawTreeX(o)||drawTreeY(o)) return;
  const c=ctx,t=now,i=o.i;
  if(o.type==='medusa'){ c.save(); c.translate(o.x,o.y); const b=Math.sin(t*1.3+i)*10, y=-95+b;
    el(0,6,28-b*.3,9,'rgba(0,0,30,.25)');
    c.globalAlpha=.25+.12*Math.sin(t*2+i); el(0,y,60,52,TH.c1); c.globalAlpha=1;
    c.strokeStyle=TH.c1; c.lineWidth=3; c.lineCap='round';
    for(let k=-3;k<=3;k++){ c.globalAlpha=.75; c.beginPath(); c.moveTo(k*7,y+4); c.bezierCurveTo(k*7+Math.sin(t*2+k)*8,y+26,k*8-Math.sin(t*2+k)*8,y+46,k*9,y+62+Math.abs(k)*-3); c.stroke(); }
    c.globalAlpha=1; c.lineCap='butt';
    const g=c.createRadialGradient(-10,y-18,2,0,y-6,40); g.addColorStop(0,'#ffffff'); g.addColorStop(.45,TH.c1); g.addColorStop(1,TH.c2);
    c.globalAlpha=.9; c.fillStyle=g; c.beginPath(); c.ellipse(0,y+4,36,32,0,Math.PI,0); c.quadraticCurveTo(18,y+12,0,y+6); c.quadraticCurveTo(-18,y+12,-36,y+4); c.fill(); c.globalAlpha=1;
    c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=2; c.stroke();
    el(-14,y-14,10,5,'rgba(255,255,255,.85)'); el(12,y-4,3,3,'rgba(255,255,255,.7)'); c.restore(); return; }
  if(o.type==='cristal'){ c.save(); c.translate(o.x,o.y); sh(36);
    for(const [dx,h,w,a] of [[-22,70,16,-.25],[20,80,15,.22],[0,120,20,0],[-6,55,12,-.5],[12,50,11,.5]]){
      c.save(); c.translate(dx,4); c.rotate(a); const hh=h*(.9+.1*o.h);
      const g=c.createLinearGradient(-w,0,w,0); g.addColorStop(0,TH.g2); g.addColorStop(.4,TH.g0); g.addColorStop(1,TH.g1);
      c.fillStyle=g; c.beginPath(); c.moveTo(-w,0); c.lineTo(-w,-hh+w); c.lineTo(0,-hh); c.lineTo(w,-hh+w); c.lineTo(w,0); c.closePath(); c.fill();
      c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=2; c.stroke();
      c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(-w*.55,-hh+w+4,w*.3,hh-w-10); c.restore(); }
    c.globalAlpha=.5+.5*Math.sin(t*2+i); c.fillStyle='#fff'; star(c,10,-100,5); c.fill(); c.globalAlpha=1; c.restore(); return; }
  drawTreeBase(o);
}
function drawProp(o){
  if(drawPropX(o)||drawPropY(o)) return;
  const c=ctx,t=now,i=o.i,cx=o.x,cy=o.y;
  if(o.type==='estrellamar'){ c.save(); c.translate(cx,cy); c.rotate(o.h*6); const g=c.createRadialGradient(-3,-3,1,0,0,14); g.addColorStop(0,'#fff'); g.addColorStop(.5,TH.c1); g.addColorStop(1,TH.c2);
    c.fillStyle=g; c.beginPath(); for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, r=k%2?5:14; c.lineTo(Math.cos(a)*r,Math.sin(a)*r); } c.closePath(); c.fill();
    c.fillStyle='rgba(255,255,255,.8)'; for(let k=0;k<5;k++){ const a=-Math.PI/2+k*Math.PI*.4; c.beginPath(); c.arc(Math.cos(a)*7,Math.sin(a)*7,1.3,0,7); c.fill(); } c.restore(); return; }
  if(o.type==='farol'){ const g2=.5+.5*Math.sin(t*2+i); c.strokeStyle=TH.l2; c.lineWidth=2.5; c.beginPath(); c.moveTo(cx,cy+8); c.quadraticCurveTo(cx+6,cy-6,cx,cy-20); c.stroke();
    c.globalAlpha=.25+.25*g2; el(cx,cy-24,18,18,TH.l1); c.globalAlpha=1; glossy(c,cx,cy-24,7,TH.l1); return; }
  if(o.type==='nenufar'){ const b=Math.sin(t+i)*.08; c.save(); c.translate(cx,cy); c.rotate(b+o.h*6);
    const g=c.createRadialGradient(-5,-5,2,0,0,22); g.addColorStop(0,TH.l0); g.addColorStop(.6,TH.l1); g.addColorStop(1,TH.l2);
    c.fillStyle=g; c.beginPath(); c.moveTo(0,0); c.arc(0,0,20,.35,Math.PI*2-.05); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1.5; c.stroke(); c.restore();
    if(o.h<.5){ for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.fillStyle=k%2?'#ffd0e8':'#ff9ad5'; c.beginPath(); c.ellipse(cx+Math.cos(a)*5,cy-4+Math.sin(a)*4,5,3,a,0,7); c.fill(); } el(cx,cy-4,3,3,'#ffe14d'); } return; }
  drawPropBase(o);
}


/* =========================================================
   GUARDADO, PERLAS Y TIENDA
   ========================================================= */
const FREE={shape:3,pattern:3,eyes:3,mouth:3,cheeks:2,head:3,back:2,trail:2,hair:4,shoes:2,neck:2,face:2,hand:2,emote:3,pet:1,aura:2};
let COL_PRICE=20;
// precios x3 y redondeados (5 en 5, 10 en 10 o 50 en 50)
function P3(v){ v=Math.round(v*3); if(v<=0) return 0; if(v<50) return Math.max(5,Math.round(v/5)*5); if(v<500) return Math.round(v/10)*10; return Math.round(v/50)*50; }
const NEWBASE={eyes:32,mouth:28,head:38,face:16,cheeks:13};
function priceOf(key,val){ const p=priceOf0(key,val); return p>=99999?p:P3(p); }
function priceOf0(key,val){ if(typeof val==='string'&&val.slice(0,3)==='cx_') return 99999; const idx=OPTS[key].findIndex(o=>o[0]===val);
  if(NEWBASE[key]!=null&&idx>=NEWBASE[key]) return Math.min(60,25+(idx-NEWBASE[key])*3);
  if(idx>=FREE[key]){ if(key==='pet') return Math.min(150,40+(idx-1)*8); if(key==='emote') return Math.min(70,15+(idx-FREE.emote)*5); if(key==='aura') return 20+(idx-FREE.aura)*6; } return idx<FREE[key]?0:Math.min(100,10+(idx-FREE[key])*4); }

/* ===== COLECCIONES (cajas sorpresa) ===== */
const CX_PRICE=300;
const CX_RAR={comun:{n:'Común',col:'#7ab8d8',w:50},raro:{n:'Raro',col:'#3ab0e0',w:30},epico:{n:'Épico',col:'#a84ae0',w:15},legend:{n:'Legendario',col:'#f0a020',w:5}};
const CX_SLOTS=[['shape','legend'],['pattern','epico'],['back','epico'],['hair','comun',0],['hair','comun',1],['shoes','comun'],['neck','comun'],['eyes','raro'],['head','raro'],['face','raro'],['hand','raro']];
const CX_TN={shape:['Cuerpo flor','Cuerpo almohada','Cuerpo gotita','Cuerpo estrella blanda','Cuerpo burbuja doble','Cuerpo nube','Cuerpo gema','Cuerpo huevo'],pattern:['Estampado','Rayas mágicas','Ola de burbujas','Mitad brillante','Lunares','Cuadros','Brillo estelar','Emblema'],back:['Alas','Mochila','Anillo flotante','Alas de cristal','Emblema gigante','Alas mariposa','Capa ondeante','Globos'],
  hair:['Melena lobulada','Pinchos curvos','Coleta alta','Melena ondulada','Moños dobles','Afro burbuja','Melena de burbujas','Tupé remolino','Trenzas','Pelo bicolor'],shoes:['Botines','Deportivas','Chanclas burbuja','Botas altas','Patines','Zapatos','Botas de cristal','Pantuflas'],neck:['Collar','Bufanda','Gorguera','Pajarita','Colgante gigante','Cuello marinero','Medallón','Bufanda larga'],
  eyes:['Ojos brillo','Ojos pestañas','Ojos espiral','Ojos hipnosis','Ojos felinos','Ojos de','Ojos galaxia','Ojos corazón','Ojos anime'],head:['Tiara','Sombrero','Halo','Antenas','Diadema','Gorro','Corona de cristal','Orejitas','Casco burbuja','Gorro de lana'],face:['Gafas','Antifaz','Visor','Pegatinas','Gafas de','Gafas corazón XL','Monóculo','Pintura de guerra'],hand:['Varita','Globo','Abanico','Farolillo','Piruleta','Peluche','Escudo','Espada de cristal','Burbujero mágico']};
const CX_SALT={shape:0,pattern:3,back:5,shoes:2,neck:7,eyes:4,head:1,face:6,hand:8};
const CX_EXTRA=[
 {id:'dulces',name:'Fiesta Dulces',ic:'🧁',desc:'Cupcakes, nata y caramelos',c1:'#ff9ad5',c2:'#8a5a3a',g2:'#ffd0e8',l1:'#fff6b0',l2:'#ff6fa8',b0:'#ffe8f4'},
 {id:'frutas',name:'Huerto Frutas',ic:'🍓',desc:'Fresas, kiwis y naranjas jugosas',c1:'#ff4f6f',c2:'#5fd35f',g2:'#ffb347',l1:'#ffe14d',l2:'#a8f05a',b0:'#fff0e0'},
 {id:'oceano',name:'Banco Peces',ic:'🐠',desc:'Peces tropicales de colores',c1:'#ff8a3a',c2:'#0a8fe0',g2:'#5ec8f5',l1:'#ffe14d',l2:'#3fe0d0',b0:'#d8f4ff'},
 {id:'mariposas',name:'Vuelo Mariposas',ic:'🦋',desc:'Alas brillantes y flores',c1:'#5ec8f5',c2:'#c78bff',g2:'#ff9ad5',l1:'#bdf0ff',l2:'#8a5ad8',b0:'#f0f0ff'},
 {id:'musica',name:'Ritmo Musical',ic:'🎵',desc:'Notas, cascos y ritmo',c1:'#8a7bff',c2:'#ff6fa8',g2:'#5ec8f5',l1:'#ffe14d',l2:'#2a2f45',b0:'#ece8ff'},
 {id:'navidad',name:'Navidad Brillante',ic:'🎄',desc:'Regalos, nieve y luces',c1:'#e0403a',c2:'#2a9d3a',g2:'#ffffff',l1:'#ffe14d',l2:'#c8306a',b0:'#f0fff4'},
 {id:'halloween',name:'Noche Calabaza',ic:'🎃',desc:'Calabazas y caramelos de miedo',c1:'#ff8a1a',c2:'#6a2ab0',g2:'#2a2f45',l1:'#a8f05a',l2:'#ffb347',b0:'#f4e8ff'},
 {id:'gaming',name:'Mundo Gamer',ic:'🎮',desc:'Mandos, píxeles y neón',c1:'#3fe0d0',c2:'#ff2bd6',g2:'#2a2f45',l1:'#a8f05a',l2:'#8a7bff',b0:'#e8fffb'},
 {id:'robots',name:'Taller Robots',ic:'🤖',desc:'Engranajes y metal brillante',c1:'#9aa8b8',c2:'#ffb347',g2:'#d8dde5',l1:'#5ec8f5',l2:'#4a5a7a',b0:'#eef2f8'},
 {id:'nubes',name:'Cielo Nubes',ic:'☁️',desc:'Algodón de nubes y arcoíris suave',c1:'#bdf0ff',c2:'#ffd0e8',g2:'#ffffff',l1:'#fff6b0',l2:'#40c0ff',b0:'#f4fbff'},
 {id:'amor',name:'Corazones Amor',ic:'💖',desc:'Corazones, rosas y cartas',c1:'#ff4f8f',c2:'#ffd0e8',g2:'#ff9ad5',l1:'#ffffff',l2:'#c8306a',b0:'#fff0f6'},
 {id:'dragon',name:'Fuego Dragón',ic:'🐉',desc:'Escamas, llamas y oro',c1:'#e0403a',c2:'#f0c040',g2:'#2a9d3a',l1:'#ff8a3a',l2:'#8a5a3a',b0:'#fff0e0'},
 {id:'gatitos',name:'Club Gatitos',ic:'🐱',desc:'Orejitas, patitas y bigotes',c1:'#ffb347',c2:'#ff9ad5',g2:'#ffffff',l1:'#2a2f45',l2:'#c8a27a',b0:'#fff6ec'},
 {id:'pirata',name:'Isla Pirata',ic:'🏴‍☠️',desc:'Tesoros, anclas y mapas',c1:'#1a5ab8',c2:'#f0c040',g2:'#c8a27a',l1:'#ffffff',l2:'#8a5a3a',b0:'#eef4ff'},
 {id:'abejas',name:'Colmena Zumbona',ic:'🐝',desc:'Panales, miel y rayas amarillas y negras',c1:'#ffcc00',c2:'#1a1a1a',g2:'#ffe14d',l1:'#2a2a2a',l2:'#ffb000',b0:'#fff8d0'},
 {id:'ceinpro',name:'Cole Ceinpro',ic:'🏫',desc:'Mochilas, libretas, lápices y orgullo Ceinpro',c1:'#2a7ae0',c2:'#5fd35f',g2:'#ffe14d',l1:'#ffffff',l2:'#ff6fa8',b0:'#eaf6ff'}
];
const CXV={}, CX=[];
const CX_NOLD={shape:5,pattern:4,back:4,hair:6,shoes:4,neck:4,eyes:5,head:5,face:4,hand:5};
(function(){ let ci=-1; for(const m of MAPS.concat(CX_EXTRA)){ ci++; const r=evRngCx(m.id); const items=[]; const pal0=[m.c1,m.c2,m.g2,m.l1,m.l2,m.b1,m.g3].filter(Boolean); const zn=m.ic+' '+m.name.split(' ').slice(-1)[0]; const oldTy={};
  const mk=(cat,rar,ty,key,pal,p,setB)=>{ const name=CX_TN[cat][ty]+' '+zn+(setB?' ✦':''); const d={cat,ty,p,pal,mot:m.id,col:m.id,rar};
    if(cat==='shape'){ const R=22, sx=.92+p.k*.25, sy=.88+p.k2*.2, am=[.17,.05,.08,.24,.2,.1,.08,.12][ty]; d.sh={R,sx,sy,am,n:[6,4,1,5,2,7,6,1][ty]+(ty===0?Math.floor(p.k3*3):0),cy:-(R*sy*(1+am*.4))-2}; d.skin={body:m.g2||pal[0],body2:m.c1||pal[1]}; if(setB) d.skin={body:pal[0],body2:m.l1||pal[1]}; BODY[key]={hw:Math.round(R*sx*(1+am*.6)),top:Math.round(d.sh.cy-R*sy*(1+am))}; }
    CXV[key]=d; OPTS[cat].push([key,name]); items.push({key,cat,rar,name}); };
  // set clásico (los diseños de antes)
  for(const [cat,rar,hs] of CX_SLOTS){ const v=r(); let ty=cat==='hair'?(hs===0?[0,1,2][Math.floor(v*3)]:[3,4,5][Math.floor(v*3)]):Math.floor(v*CX_NOLD[cat]);
    const pk=()=>pal0[Math.floor(r()*pal0.length)]; let a=pk(), b=pk(); for(let q=0;q<5&&b===a;q++) b=pk(); const pal=[a,b,m.l1||'#ffe14d'];
    const p={n:3+Math.floor(r()*5),k:r(),k2:r(),k3:r()}; const key='cx_'+m.id+'_'+cat+(cat==='hair'?hs:'');
    (oldTy[cat]=oldTy[cat]||[]).push(ty); mk(cat,rar,ty,key,pal,p,false); }
  // set nuevo ✦ (diseños distintos a los del set clásico)
  const newTy={};
  for(const [cat,rar,hs] of CX_SLOTS){ const nT=CX_TN[cat].length; let ty=cat==='hair'?((ci*3)%10+(hs?5:0))%10:(ci*7+CX_SALT[cat]*3)%nT; const used=(oldTy[cat]||[]).concat(newTy[cat]||[]); let g=0; while(used.includes(ty)&&g++<nT) ty=(ty+1)%nT;
    (newTy[cat]=newTy[cat]||[]).push(ty);
    const pk=()=>pal0[Math.floor(r()*pal0.length)]; let a=pk(), b=pk(); for(let q=0;q<5&&b===a;q++) b=pk(); const pal=[b,a,m.l2||m.l1||'#ffe14d'];
    const p={n:3+Math.floor(r()*5),k:r(),k2:r(),k3:r()}; const key='cx_'+m.id+'_'+cat+(cat==='hair'?hs:'')+'_b';
    mk(cat,rar,ty,key,pal,p,true); }
  CX.push({id:m.id,name:m.name,ic:m.ic,desc:m.desc,c1:m.c1||'#5ec8f5',c2:m.c2||'#0a8fe0',g:m.b0||'#cfefff',items,extra:CX_EXTRA.includes(m)}); } })();
function evRngCx(str){ let h=2166136261; for(const ch of str){ h^=ch.charCodeAt(0); h=Math.imul(h,16777619); } let a=h>>>0; return ()=>{ a=(a+0x6D2B79F5)|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const CX_CK={pattern:'body2',hair:'hairC',eyes:'eyeC',head:'acc',back:'acc',face:'cloth',neck:'cloth',hand:'cloth',shoes:'shoeC'};
function cxRes(o){ const d=CXV[o.shape]; if(d&&d.skin&&window.__cxDef) Object.assign(o,d.skin); return o; }
function cxD(d,o){ if(window.__cxDef) return d; const k=CX_CK[d.cat]; const v=k&&o[k]; if(!v||!/^#[0-9a-f]{6}$/i.test(v)) return d; return Object.assign({},d,{pal:[v,d.pal[1],d.pal[2]]}); }
function cxEquipCol(cat,val){ const d=CXV[val]; if(!d) return; if(cat==='shape'&&d.skin){ CH.body=d.skin.body; CH.body2=d.skin.body2; } else { const k=CX_CK[cat]; if(k) CH[k]=d.pal[0]; } }
function cxOpt(cat,key){ window.__cxDef=true; try{ return optCanvas(cat,key); } finally{ window.__cxDef=false; } }
// ---- motivos de cada zona ----
function cxM(c,id,x,y,r,t){ c.save(); c.translate(x,y); const R=r;
  switch(id){
    case 'aero': glossy(c,-R*.3,R*.2,R*.6,'#5ec8f5'); glossy(c,R*.45,-R*.1,R*.45,'#bfefff'); glossy(c,0,-R*.6,R*.35,'#ffffff'); break;
    case 'rosa': { c.fillStyle='#ff9ad5'; c.beginPath(); c.moveTo(0,R*.8); for(let k=0;k<=6;k++){ const a=Math.PI+k*Math.PI/6; c.lineTo(Math.cos(a)*R,Math.sin(a)*R*.9); } c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=R*.12; for(let k=1;k<6;k++){ const a=Math.PI+k*Math.PI/6; c.beginPath(); c.moveTo(0,R*.8); c.lineTo(Math.cos(a)*R*.9,Math.sin(a)*R*.8); c.stroke(); } break; }
    case 'laguna': for(let k=0;k<5;k++){ c.save(); c.rotate(-Math.PI/2+(k-2)*.5); c.fillStyle=k%2?'#ffb8d8':'#ff8ac0'; c.beginPath(); c.ellipse(0,-R*.5,R*.28,R*.6,0,0,7); c.fill(); c.restore(); } el(0,R*.1,R*.3,R*.2,'#ffe14d'); break;
    case 'noche': { const g=c.createRadialGradient(0,-R*.3,1,0,-R*.1,R); g.addColorStop(0,'#fff'); g.addColorStop(.5,'#ff7ad6'); g.addColorStop(1,'#a02aa8'); c.fillStyle=g; c.beginPath(); c.arc(0,0,R*.8,Math.PI,0); c.fill(); c.strokeStyle='#ff9ae6'; c.lineWidth=R*.14; c.lineCap='round'; for(let k=-1;k<=1;k++){ c.beginPath(); c.moveTo(k*R*.4,0); c.quadraticCurveTo(k*R*.4+Math.sin((t||0)*4+k)*R*.3,R*.5,k*R*.4,R); c.stroke(); } break; }
    case 'atardecer': c.strokeStyle='#ffb347'; c.lineWidth=R*.15; c.lineCap='round'; for(let k=0;k<8;k++){ const a=k*Math.PI/4+(t||0)*.5; c.beginPath(); c.moveTo(Math.cos(a)*R*.7,Math.sin(a)*R*.7); c.lineTo(Math.cos(a)*R,Math.sin(a)*R); c.stroke(); } glossy(c,0,0,R*.55,'#ff8a3a'); break;
    case 'glaciar': c.strokeStyle='#bfefff'; c.lineWidth=R*.16; c.lineCap='round'; for(let k=0;k<3;k++){ c.save(); c.rotate(k*Math.PI/3); c.beginPath(); c.moveTo(0,-R); c.lineTo(0,R); c.moveTo(-R*.3,-R*.7); c.lineTo(0,-R*.45); c.lineTo(R*.3,-R*.7); c.stroke(); c.restore(); } glossy(c,0,0,R*.22,'#ffffff'); break;
    case 'prado': c.fillStyle='#ffd23a'; for(let k=0;k<10;k++){ c.save(); c.rotate(k*Math.PI/5); c.beginPath(); c.ellipse(0,-R*.62,R*.18,R*.38,0,0,7); c.fill(); c.restore(); } glossy(c,0,0,R*.38,'#8a5a2a'); break;
    case 'eco': { c.rotate(-.5); const g=c.createLinearGradient(-R,0,R,0); g.addColorStop(0,'#a8f05a'); g.addColorStop(1,'#2a9a4a'); c.fillStyle=g; c.beginPath(); c.moveTo(-R,0); c.quadraticCurveTo(0,-R*.9,R,0); c.quadraticCurveTo(0,R*.9,-R,0); c.fill(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=R*.08; c.beginPath(); c.moveTo(-R*.8,0); c.lineTo(R*.8,0); c.stroke(); break; }
    case 'metro': { const g=c.createLinearGradient(-R*.5,0,R*.5,0); g.addColorStop(0,'#bfe8ff'); g.addColorStop(1,'#3a80d0'); c.fillStyle=g; rr(c,-R*.45,-R,R*.9,R*1.9,R*.15); c.fill(); c.fillStyle='rgba(255,255,255,.85)'; for(let yy=0;yy<4;yy++) for(let xx=0;xx<2;xx++) c.fillRect(-R*.3+xx*R*.35,-R*.8+yy*R*.42,R*.22,R*.25); break; }
    case 'zen': for(let k=0;k<5;k++){ c.save(); c.rotate(k*Math.PI*2/5); c.fillStyle='#ffc0dc'; c.beginPath(); c.ellipse(0,-R*.55,R*.32,R*.45,0,0,7); c.fill(); c.restore(); } el(0,0,R*.22,R*.22,'#e8709a'); break;
    case 'cosmos': glossy(c,0,0,R*.6,'#c78bff'); c.strokeStyle='#ffe14d'; c.lineWidth=R*.14; c.beginPath(); c.ellipse(0,0,R,R*.32,-.35,0,7); c.stroke(); break;
    case 'aurora': { const g=c.createLinearGradient(-R,0,R,0); g.addColorStop(0,'#c8ff40'); g.addColorStop(1,'#5ef0e0'); c.strokeStyle=g; c.lineWidth=R*.4; c.lineCap='round'; c.beginPath(); c.moveTo(-R,R*.3); c.bezierCurveTo(-R*.3,-R,R*.3,R,R,-R*.3); c.stroke(); break; }
    case 'arcoiris': ['#ff6f6f','#ffb347','#ffe14d','#5fd35f','#5ec8f5','#c78bff'].forEach((col,k)=>{ c.strokeStyle=col; c.lineWidth=R*.16; c.beginPath(); c.arc(0,R*.4,R-k*R*.15,Math.PI,0); c.stroke(); }); break;
    case 'evil': glossy(c,0,0,R*.7,'#3a0a5a'); el(0,0,R*.45,R*.3,'#ff3df0'); el(0,0,R*.12,R*.3,'#120020'); c.fillStyle='#3a0a5a'; c.beginPath(); c.moveTo(-R*.6,-R*.4); c.lineTo(-R*.8,-R); c.lineTo(-R*.25,-R*.6); c.moveTo(R*.6,-R*.4); c.lineTo(R*.8,-R); c.lineTo(R*.25,-R*.6); c.fill(); break;
    case 'tecno': { const g=c.createConicGradient?c.createConicGradient((t||0),0,0):null; if(g){ ['#ff9ad5','#5ec8f5','#a8f05a','#ffe14d','#ff9ad5'].forEach((col,k)=>g.addColorStop(k/4,col)); c.fillStyle=g; } else c.fillStyle='#d8e4f0'; c.beginPath(); c.arc(0,0,R,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.arc(0,0,R*.85,0,7); c.fill(); el(0,0,R*.25,R*.25,'#fff'); el(0,0,R*.1,R*.1,'#8a9ab8'); break; }
    case 'tropical': c.fillStyle='#ff5a7a'; for(let k=0;k<5;k++){ c.save(); c.rotate(k*Math.PI*2/5); c.beginPath(); c.ellipse(0,-R*.55,R*.4,R*.5,0,0,7); c.fill(); c.restore(); } c.strokeStyle='#ffe14d'; c.lineWidth=R*.12; c.beginPath(); c.moveTo(0,0); c.lineTo(R*.5,-R*.6); c.stroke(); el(R*.5,-R*.6,R*.12,R*.12,'#ffe14d'); break;
    case 'dulces': c.fillStyle='#c8a27a'; c.beginPath(); c.moveTo(-R*.6,0); c.lineTo(R*.6,0); c.lineTo(R*.45,R*.8); c.lineTo(-R*.45,R*.8); c.fill(); glossy(c,-R*.3,-R*.15,R*.42,'#ff9ad5'); glossy(c,R*.3,-R*.15,R*.42,'#ff9ad5'); glossy(c,0,-R*.45,R*.45,'#ffd0e8'); el(0,-R*.95,R*.18,R*.18,'#e0403a'); break;
    case 'frutas': c.fillStyle='#ff4f6f'; c.beginPath(); c.moveTo(0,R); c.bezierCurveTo(-R*1.1,R*.2,-R*.7,-R*.7,0,-R*.5); c.bezierCurveTo(R*.7,-R*.7,R*1.1,R*.2,0,R); c.fill(); c.fillStyle='#ffe14d'; for(let k=0;k<5;k++) el(-R*.3+(k%3)*R*.3,-R*.1+Math.floor(k/3)*R*.4,R*.06,R*.09,'#fff6b0'); c.fillStyle='#5fd35f'; for(let k=-1;k<=1;k++){ c.beginPath(); c.ellipse(k*R*.3,-R*.62,R*.18,R*.32,k*.6,0,7); c.fill(); } break;
    case 'oceano': { c.fillStyle='#ff8a3a'; c.beginPath(); c.ellipse(-R*.1,0,R*.7,R*.45,0,0,7); c.fill(); c.beginPath(); c.moveTo(R*.5,0); c.lineTo(R,-R*.45); c.lineTo(R,R*.45); c.fill(); c.fillStyle='#fff'; c.fillRect(-R*.3,-R*.42,R*.15,R*.84); el(-R*.5,-R*.1,R*.1,R*.1,'#1a2a4a'); break; }
    case 'mariposas': for(const sx of [-1,1]){ c.fillStyle=sx<0?'#5ec8f5':'#c78bff'; c.beginPath(); c.ellipse(sx*R*.45,-R*.25,R*.45,R*.5,sx*.4,0,7); c.fill(); c.fillStyle='#ff9ad5'; c.beginPath(); c.ellipse(sx*R*.35,R*.4,R*.28,R*.32,-sx*.3,0,7); c.fill(); } c.fillStyle='#2a2f45'; c.fillRect(-R*.07,-R*.6,R*.14,R*1.2); break;
    case 'musica': c.fillStyle='#8a7bff'; el(-R*.35,R*.55,R*.32,R*.24,'#8a7bff'); el(R*.45,R*.35,R*.32,R*.24,'#8a7bff'); c.fillRect(-R*.1,-R*.8,R*.12,R*1.35); c.fillRect(R*.7,-R,R*.12,R*1.35); c.beginPath(); c.moveTo(-R*.1,-R*.8); c.lineTo(R*.82,-R); c.lineTo(R*.82,-R*.7); c.lineTo(-R*.1,-R*.5); c.fill(); break;
    case 'navidad': c.fillStyle='#2a9d3a'; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(0,-R+k*R*.45); c.lineTo(R*(.45+k*.15),-R*.35+k*R*.5); c.lineTo(-R*(.45+k*.15),-R*.35+k*R*.5); c.fill(); } c.fillStyle='#8a5a3a'; c.fillRect(-R*.12,R*.65,R*.24,R*.3); c.fillStyle='#ffe14d'; star(c,0,-R,R*.28); c.fill(); el(-R*.2,0,R*.1,R*.1,'#e0403a'); el(R*.25,R*.4,R*.1,R*.1,'#5ec8f5'); break;
    case 'halloween': { const g=c.createRadialGradient(-R*.3,-R*.2,1,0,0,R); g.addColorStop(0,'#ffd08a'); g.addColorStop(1,'#e0600a'); c.fillStyle=g; for(const dx of [-.4,0,.4]){ c.beginPath(); c.ellipse(dx*R,R*.1,R*.45,R*.7,0,0,7); c.fill(); } c.fillStyle='#2a9d3a'; c.fillRect(-R*.08,-R*.85,R*.16,R*.3); c.fillStyle='#3a1a0a'; c.beginPath(); c.moveTo(-R*.45,-R*.05); c.lineTo(-R*.2,-R*.05); c.lineTo(-R*.32,-R*.3); c.moveTo(R*.45,-R*.05); c.lineTo(R*.2,-R*.05); c.lineTo(R*.32,-R*.3); c.fill(); c.beginPath(); c.moveTo(-R*.4,R*.3); c.lineTo(R*.4,R*.3); c.lineTo(0,R*.55); c.fill(); break; }
    case 'gaming': c.fillStyle='#2a2f45'; rr(c,-R,-R*.45,R*2,R*.95,R*.45); c.fill(); c.fillStyle='#3fe0d0'; c.fillRect(-R*.7,-R*.1,R*.45,R*.14); c.fillRect(-R*.55,-R*.25,R*.14,R*.45); el(R*.5,-R*.15,R*.12,R*.12,'#ff2bd6'); el(R*.7,R*.05,R*.12,R*.12,'#a8f05a'); break;
    case 'robots': c.fillStyle='#9aa8b8'; c.beginPath(); for(let k=0;k<16;k++){ const a=k*Math.PI/8+(t||0), q=k%2?R*.75:R; c.lineTo(Math.cos(a)*q,Math.sin(a)*q); } c.closePath(); c.fill(); glossy(c,0,0,R*.45,'#d8dde5'); el(0,0,R*.18,R*.18,'#4a5a7a'); break;
    case 'nubes': glossy(c,-R*.45,R*.15,R*.45,'#ffffff'); glossy(c,R*.45,R*.15,R*.45,'#ffffff'); glossy(c,0,-R*.15,R*.6,'#ffffff'); el(-R*.2,R*.2,R*.08,R*.1,'#2a2f45'); el(R*.2,R*.2,R*.08,R*.1,'#2a2f45'); break;
    case 'amor': c.fillStyle='#ff4f8f'; heart(c,0,0,R*.9); c.fill(); c.fillStyle='rgba(255,255,255,.7)'; el(-R*.35,-R*.25,R*.18,R*.12,'rgba(255,255,255,.7)'); break;
    case 'dragon': { const g=c.createLinearGradient(0,R,0,-R); g.addColorStop(0,'#e0403a'); g.addColorStop(.6,'#ff8a3a'); g.addColorStop(1,'#ffe14d'); c.fillStyle=g; c.beginPath(); c.moveTo(0,R); c.bezierCurveTo(-R,R*.5,-R*.6,-R*.2,-R*.2,-R*.4); c.quadraticCurveTo(-R*.25,0,0,-R); c.quadraticCurveTo(R*.5,-R*.3,R*.3,-R*.1); c.bezierCurveTo(R,R*.2,R*.6,R,0,R); c.fill(); break; }
    case 'gatitos': glossy(c,0,R*.1,R*.75,'#ffb347'); c.fillStyle='#ffb347'; c.beginPath(); c.moveTo(-R*.7,-R*.1); c.lineTo(-R*.55,-R*.85); c.lineTo(-R*.15,-R*.5); c.moveTo(R*.7,-R*.1); c.lineTo(R*.55,-R*.85); c.lineTo(R*.15,-R*.5); c.fill(); el(-R*.28,0,R*.08,R*.12,'#2a2f45'); el(R*.28,0,R*.08,R*.12,'#2a2f45'); el(0,R*.2,R*.08,R*.06,'#ff6fa8'); break;
    case 'pirata': c.strokeStyle='#f0c040'; c.lineWidth=R*.18; c.lineCap='round'; c.beginPath(); c.moveTo(0,-R*.6); c.lineTo(0,R*.8); c.moveTo(-R*.4,-R*.3); c.lineTo(R*.4,-R*.3); c.moveTo(-R*.7,R*.3); c.quadraticCurveTo(0,R*1.2,R*.7,R*.3); c.stroke(); c.beginPath(); c.arc(0,-R*.8,R*.2,0,7); c.stroke(); break;
    case 'abejas': { c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(-R*.35,-R*.55,R*.38,R*.24,-.5,0,7); c.ellipse(R*.35,-R*.55,R*.38,R*.24,.5,0,7); c.fill(); c.save(); c.beginPath(); c.ellipse(0,0,R*.75,R*.55,0,0,7); c.clip(); c.fillStyle='#ffcc00'; c.fillRect(-R,-R,R*2,R*2); c.fillStyle='#1a1a1a'; for(const dx of [-R*.3,R*.2]) c.fillRect(dx,-R,R*.22,R*2); c.restore(); c.strokeStyle='#1a1a1a'; c.lineWidth=R*.08; c.beginPath(); c.ellipse(0,0,R*.75,R*.55,0,0,7); c.stroke(); el(R*.5,-R*.1,R*.07,R*.07,'#1a1a1a'); el(-R*.4,-R*.25,R*.2,R*.1,'rgba(255,255,255,.55)'); break; }
    case 'ceinpro': { const g=c.createLinearGradient(0,-R,0,R); g.addColorStop(0,'#7ac8ff'); g.addColorStop(1,'#1a5ab8'); c.fillStyle=g; c.beginPath(); c.moveTo(0,-R); c.lineTo(R*.85,-R*.6); c.lineTo(R*.75,R*.3); c.quadraticCurveTo(R*.5,R*.8,0,R); c.quadraticCurveTo(-R*.5,R*.8,-R*.75,R*.3); c.lineTo(-R*.85,-R*.6); c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=R*.1; c.stroke(); c.strokeStyle='#5fd35f'; c.lineWidth=R*.22; c.lineCap='round'; c.beginPath(); c.arc(R*.05,0,R*.42,.75,5.55); c.stroke(); c.fillStyle='#ffe14d'; star(c,R*.45,-R*.55,R*.22); c.fill(); el(-R*.35,-R*.55,R*.18,R*.1,'rgba(255,255,255,.6)'); break; }
    default: c.fillStyle='#ffe14d'; star(c,0,0,R); c.fill(); }
  c.restore(); }
function cxGrad(c,col,y0,y1){ const g=c.createLinearGradient(0,y0,0,y1); g.addColorStop(0,shade(col,.45)); g.addColorStop(.55,col); g.addColorStop(1,shade(col,-.3)); return g; }
// ---- cuerpos nuevos ----
function cxBody(c,d){ const S=d.sh; c.beginPath(); const _N=(typeof PERF!=="undefined"&&PERF.lv>=2)?36:72; for(let k=0;k<=_N;k++){ const a=k/_N*Math.PI*2; let rr0=S.R*(1+S.am*Math.cos(S.n*a+(d.ty===2?Math.PI:0))); if(d.ty===1){ const ca=Math.abs(Math.cos(a)), sa=Math.abs(Math.sin(a)); rr0=S.R/Math.pow(Math.pow(ca,3.2)+Math.pow(sa,3.2),1/3.2); } if(d.ty===2) rr0=S.R*(1+.26*Math.sin(a)); if(d.ty===4) rr0=S.R*(1+S.am*Math.cos(2*a)); if(d.ty===5) rr0=S.R*(1+(Math.sin(a)<0?.12*Math.abs(Math.cos(7*a)):0)); if(d.ty===6){ const sec=Math.PI/3, aa=((a+Math.PI/6)%sec+sec)%sec-sec/2; rr0=S.R*Math.cos(Math.PI/6)/Math.cos(aa)*1.02; } if(d.ty===7) rr0=S.R*(1-.13*Math.sin(a)); const x=Math.cos(a)*rr0*S.sx, y=S.cy+Math.sin(a)*rr0*S.sy*(d.ty===2&&Math.sin(a)<0?1.12:1); k?c.lineTo(x,y):c.moveTo(x,y); } c.closePath(); }
// ---- estampados ----
function cxPattern(c,o,t,d){ const [a,b]=d.pal, top=BODY[o.shape].top;
  if(d.ty===0){ for(let k=0;k<7;k++){ const x=-20+(k%3)*20+(Math.floor(k/3)%2)*10, y=top+14+Math.floor(k/3)*14; cxM(c,d.mot,x,y,4.5,t); } }
  else if(d.ty===1){ c.save(); c.rotate(-.5); for(let k=-5;k<6;k++){ c.fillStyle=k%2?a:b; c.globalAlpha=.55; c.fillRect(k*9,-70,4.5,90); } c.restore(); c.globalAlpha=1; cxM(c,d.mot,2,-20,6,t); }
  else if(d.ty===2){ c.fillStyle=a; c.beginPath(); c.moveTo(-40,-12); for(let x=-40;x<=40;x+=5) c.lineTo(x,-14+Math.sin(x*.25+t*2)*3); c.lineTo(40,10); c.lineTo(-40,10); c.fill(); for(let k=0;k<4;k++){ c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=1.2; c.beginPath(); c.arc(-14+k*9,-24-(k%2)*6-((t*8+k*5)%10),2+k%2,0,7); c.stroke(); } }
  else { c.fillStyle=b; c.globalAlpha=.6; c.fillRect(0,-70,40,80); c.globalAlpha=1; for(let k=0;k<3;k++) cxM(c,d.mot,-12,top+16+k*12,4,t); } }
// ---- pelo ----
function cxHairBack(c,o,t,d){ const top=BODY[o.shape].top, hw=BODY[o.shape].hw, hc=d.pal[0], p=d.p; c.fillStyle=cxGrad(c,hc,top-20,top+40);
  if(d.ty===0){ for(let k=0;k<p.n+2;k++){ const a=Math.PI+k/(p.n+1)*Math.PI; c.beginPath(); c.arc(Math.cos(a)*(hw+2),top+16+Math.sin(a)*20,8+p.k*3,0,7); c.fill(); } }
  else if(d.ty===1){ const n=p.n+1; for(let k=0;k<n;k++){ const a=Math.PI*1.05+k/(n-1)*Math.PI*.9, bx=Math.cos(a)*(hw-4), by=top+18+Math.sin(a)*16, tx=Math.cos(a)*(hw+12+p.k*10), ty=top+16+Math.sin(a)*(32+p.k2*10); c.beginPath(); c.moveTo(bx-6,by); c.quadraticCurveTo(tx-6*Math.sin(a),ty,tx+Math.cos(a)*4,ty-4); c.quadraticCurveTo(tx,ty+6,bx+6,by); c.fill(); } }
  else if(d.ty===2){ const sw=Math.sin(t*3)*3; c.beginPath(); c.moveTo(-6,top+4); c.bezierCurveTo(-hw-10,top-14,-hw-24+sw,top+10,-hw-14+sw,top+30+p.k*10); c.bezierCurveTo(-hw-4,top+18,-hw+4,top+10,-2,top+12); c.fill(); c.fillStyle=d.pal[1]; glossy(c,-8,top+5,4.5,d.pal[1]); }
  else if(d.ty===3){ const L=-6-p.k*6; c.beginPath(); c.moveTo(-hw-4,top+14); for(let y=top+14;y<=L;y+=6) c.lineTo(-hw-6+Math.sin(y*.35+t*2)*3,y); c.lineTo(hw+4,L); for(let y=L;y>=top+14;y-=6) c.lineTo(hw+6+Math.sin(y*.35+t*2)*3,y); c.closePath(); c.fill(); }
  else if(d.ty===4){ for(const sx of [-1,1]){ glossy(c,sx*(hw-1),top+3,9+p.k*2,hc); cxM(c,d.mot,sx*(hw-1),top-6,4,t); } }
  else { for(let k=0;k<11;k++){ const a=Math.PI*.9+k/10*Math.PI*1.2; glossy(c,Math.cos(a)*(hw+4),top+20+Math.sin(a)*(26+p.k*6),10+p.k2*3,hc); } } }
function cxHairFront(c,o,t,d){ const top=BODY[o.shape].top, hw=BODY[o.shape].hw, hc=d.pal[0], p=d.p, b=top+13; c.save(); bodyPath(c,o.shape); c.clip(); c.fillStyle=cxGrad(c,hc,top-8,b+6); c.beginPath(); c.moveTo(-hw-6,top-20); c.lineTo(hw+6,top-20);
  if(d.ty===1){ c.lineTo(hw+6,b); const n=p.n+2; for(let k=n;k>=0;k--){ const x=-hw-6+k*(2*hw+12)/n; c.lineTo(x,k%2?b+5:b-2); } }
  else if(d.ty===3){ c.lineTo(hw+6,b-4); c.quadraticCurveTo(2,b-6,-6,b+8); c.quadraticCurveTo(-hw,b,-hw-6,b+10); }
  else if(d.ty===4){ c.lineTo(hw+6,b); c.lineTo(4,b); c.lineTo(2,top+2); c.lineTo(0,b); c.lineTo(-hw-6,b); }
  else { c.lineTo(hw+6,b+2); const n=p.n; for(let k=n;k>0;k--){ const x1=-hw-6+k*(2*hw+12)/n, x0=-hw-6+(k-1)*(2*hw+12)/n; c.quadraticCurveTo((x0+x1)/2,b+7,x0,b+1); } }
  c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=2; c.beginPath(); c.arc(-4,top+16,hw*.75,-2.4,-1.5); c.stroke(); c.restore();
  if(d.ty!==4) cxM(c,d.mot,hw-5,top+7,4.2,t); }
// ---- cabeza ----
function cxHead(c,o,t,d){ const top=BODY[o.shape].top, hw=BODY[o.shape].hw, [a,b]=d.pal, p=d.p;
  if(d.ty===0){ const n=3+(p.n%3); c.fillStyle=cxGrad(c,a,top-14,top+2); c.beginPath(); c.moveTo(-hw*.7,top+3); for(let k=0;k<=n*2;k++){ const x=-hw*.7+k*(hw*1.4)/(n*2); c.lineTo(x,k%2?top-3:top-10-(k===n?5:0)); } c.lineTo(hw*.7,top+3); c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.5; c.stroke(); cxM(c,d.mot,0,top-14,5,t); }
  else if(d.ty===1){ const h=12+p.k*10; c.fillStyle=cxGrad(c,a,top-h,top+2); el(0,top+2,hw*.95,4.5,shade(a,-.15)); rr(c,-hw*.55,top-h,hw*1.1,h+3,6); c.fill(); c.fillStyle=b; c.fillRect(-hw*.55,top-4,hw*1.1,4); cxM(c,d.mot,hw*.35,top-6,4.5,t); el(-hw*.3,top-h+4,4,2,'rgba(255,255,255,.6)'); }
  else if(d.ty===2){ const y=top-10+Math.sin(t*2)*2; c.strokeStyle=a; c.lineWidth=3.5; c.beginPath(); c.ellipse(0,y,hw*.8,5,0,0,7); c.stroke(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=1.2; c.stroke(); for(let k=0;k<3;k++){ const an=t*1.5+k*2.09; cxM(c,d.mot,Math.cos(an)*hw*.8,y+Math.sin(an)*5,3.8,t); } }
  else if(d.ty===3){ for(const sx of [-1,1]){ const bob=Math.sin(t*4+sx)*2, tx=sx*(8+p.k*6), ty=top-16-p.k2*8+bob; c.strokeStyle=shade(a,-.2); c.lineWidth=2; c.beginPath(); c.moveTo(sx*5,top+3); c.quadraticCurveTo(sx*2,top-8,tx,ty); c.stroke(); cxM(c,d.mot,tx,ty-3,5,t); } }
  else { c.strokeStyle=cxGrad(c,a,top-4,top+8); c.lineWidth=4; c.beginPath(); c.arc(0,top+16,hw*.95,-2.6,-.55); c.stroke(); cxM(c,d.mot,hw*.55,top+1,7,t); } }
// ---- espalda ----
function cxBack(c,o,t,d){ const [a,b]=d.pal, p=d.p, fl=Math.sin(t*6)*.12;
  if(d.ty===0||d.ty===3){ for(const sx of [-1,1]){ c.save(); c.translate(sx*8,-30); c.rotate(sx*(.15+fl)); c.scale(sx,1); const n=d.ty===3?3:2+p.n%3; for(let k=0;k<n;k++){ const an=-.9+k*(1.1/(n-1||1)), L=26+p.k*10-k*3; c.save(); c.rotate(an); const g=c.createLinearGradient(0,0,L,0); g.addColorStop(0,shade(a,.5)); g.addColorStop(1,k%2?b:a); c.fillStyle=g; c.globalAlpha=d.ty===3?.75:.9; c.beginPath(); if(d.ty===3){ c.moveTo(0,-4); c.lineTo(L,-2); c.lineTo(L*.7,6); c.lineTo(0,4); } else c.ellipse(L*.55,0,L*.55,7+p.k2*3,0,0,7); c.closePath(); c.fill(); c.globalAlpha=1; c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=1.2; c.stroke(); c.restore(); } c.restore(); } cxM(c,d.mot,-hw0(o)-14,-46,4.5,t); }
  else if(d.ty===1){ const x=-hw0(o)-8; c.fillStyle=cxGrad(c,a,-48,-6); rr(c,x-13,-48,26,40,10); c.fill(); c.strokeStyle='#fff'; c.lineWidth=2; c.stroke(); c.fillStyle=b; rr(c,x-10,-24,20,12,5); c.fill(); cxM(c,d.mot,x,-36,8,t); c.strokeStyle=shade(a,-.25); c.lineWidth=3; c.beginPath(); c.moveTo(x+8,-44); c.lineTo(6,-14); c.stroke(); }
  else { const y=-28; c.strokeStyle=a; c.lineWidth=3; c.globalAlpha=.85; c.beginPath(); c.ellipse(0,y,34,34,0,0,7); c.stroke(); c.globalAlpha=1; for(let k=0;k<5;k++){ const an=t*.8+k*1.2566; cxM(c,d.mot,Math.cos(an)*34,y+Math.sin(an)*34,4.5,t); } } }
function hw0(o){ return BODY[o.shape]?BODY[o.shape].hw:23; }
// ---- cuello ----
function cxNeck(c,o,t,d){ const hw=hw0(o), y=-9, [a,b]=d.pal;
  if(d.ty===0){ for(let k=0;k<9;k++){ const x=-hw*.75+k*(hw*1.5)/8, yy=y+Math.sin(k/8*Math.PI)*4; glossy(c,x,yy,2.3,k%2?a:b); } cxM(c,d.mot,2,y+8,5,t); }
  else if(d.ty===1){ c.fillStyle=cxGrad(c,a,y-5,y+5); c.beginPath(); c.ellipse(0,y,hw*.88,5.5,0,0,7); c.fill(); rr(c,-12,y,9,18,4); c.fill(); cxM(c,d.mot,-7.5,y+12,3.5,t); c.fillStyle=b; c.fillRect(-12,y+15,9,2); }
  else if(d.ty===2){ const n=9; for(let k=0;k<n;k++){ const x=-hw*.8+k*(hw*1.6)/(n-1); c.fillStyle=k%2?a:'#ffffff'; c.beginPath(); c.arc(x,y,4.2,0,7); c.fill(); } cxM(c,d.mot,2,y+3,3.5,t); }
  else { c.fillStyle=cxGrad(c,a,y-6,y+6); c.beginPath(); c.moveTo(2,y); c.quadraticCurveTo(-6,y-9,-9,y); c.quadraticCurveTo(-6,y+9,2,y); c.moveTo(2,y); c.quadraticCurveTo(10,y-9,13,y); c.quadraticCurveTo(10,y+9,2,y); c.fill(); cxM(c,d.mot,2,y,3.6,t); } }
// ---- ojos ----
function cxEyes(c,o,t,d){ const y=-30, xs=[-7,11], [a,b]=d.pal, blink=(t%4)>3.85; c.lineCap='round';
  for(const x of xs){ if(blink){ c.strokeStyle=shade(a,-.4); c.lineWidth=2.5; c.beginPath(); c.moveTo(x-4,y); c.lineTo(x+4,y); c.stroke(); continue; }
    if(d.ty===0){ el(x,y,5.5,6.5,'#fff'); const g=c.createRadialGradient(x,y-2,1,x,y,5); g.addColorStop(0,shade(a,.5)); g.addColorStop(1,shade(a,-.35)); c.fillStyle=g; c.beginPath(); c.ellipse(x+.5,y+.6,4.3,5.3,0,0,7); c.fill(); c.globalAlpha=.95; cxM(c,d.mot,x-1.2,y-1.8,1.9,t); c.globalAlpha=1; el(x+1.8,y+2.4,.9,.9,'#fff'); }
    else if(d.ty===1){ c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-6,y); c.quadraticCurveTo(x,y-7,x+6,y); c.quadraticCurveTo(x,y+6,x-6,y); c.fill(); el(x+.5,y,3.4,3.6,a); el(x+.5,y,1.6,1.8,'#1a1a2a'); el(x-.6,y-1.3,1,1,'#fff'); c.strokeStyle='#1a1a2a'; c.lineWidth=1.4; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(x-3+k*3,y-4.5); c.lineTo(x-4+k*4,y-8); c.stroke(); } }
    else if(d.ty===2){ el(x,y,5.5,6,'#fff'); c.strokeStyle=a; c.lineWidth=1.5; c.beginPath(); for(let q=0;q<14;q+=.4){ const r0=q*.32; c.lineTo(x+Math.cos(q+t*3)*r0,y+Math.sin(q+t*3)*r0); } c.stroke(); }
    else if(d.ty===3){ for(let k=3;k>0;k--){ el(x,y,k*1.8,k*2,k%2?a:'#fff'); } el(x-1,y-1.5,.9,.9,'#fff'); }
    else { el(x,y,5.5,5,a); el(x,y,1.2,4.2,'#1a1a2a'); c.globalAlpha=.5+.3*Math.sin(t*3); el(x,y,6.5,6,'rgba(255,255,255,.25)'); c.globalAlpha=1; el(x-1.8,y-1.8,1,1,'#fff'); } } }
// ---- cara ----
function cxFace(c,o,t,d){ const y=-30, xs=[-7,11], [a,b]=d.pal, p=d.p;
  if(d.ty===0){ for(const x of xs){ c.fillStyle='rgba(255,255,255,.2)'; c.strokeStyle=a; c.lineWidth=1.8; c.beginPath(); const n=p.n%2?6:40; for(let k=0;k<=n;k++){ const an=k/n*Math.PI*2; c.lineTo(x+Math.cos(an)*6.5,y+Math.sin(an)*5.8); } c.closePath(); c.fill(); c.stroke(); el(x-2,y-2.5,1.8,1.1,'rgba(255,255,255,.9)'); } c.strokeStyle=a; c.lineWidth=1.8; c.beginPath(); c.moveTo(-.5,y); c.lineTo(4.5,y); c.stroke(); cxM(c,d.mot,18,y-3,3,t); }
  else if(d.ty===1){ c.fillStyle=cxGrad(c,a,y-7,y+6); c.beginPath(); c.moveTo(-16,y-2); c.quadraticCurveTo(-8,y-10,2,y-4); c.quadraticCurveTo(10,y-10,19,y-2); c.quadraticCurveTo(12,y+8,2,y+3); c.quadraticCurveTo(-8,y+8,-16,y-2); c.fill(); for(const x of xs) el(x,y-.5,3.2,2.6,'#1a1a2a'); cxM(c,d.mot,2,y-6,2.8,t); }
  else if(d.ty===2){ const g=c.createLinearGradient(-16,0,20,0); g.addColorStop(0,shade(a,.3)); g.addColorStop(.5,'rgba(255,255,255,.55)'); g.addColorStop(1,b); c.fillStyle=g; c.globalAlpha=.75; rr(c,-16,y-6,36,11,5.5); c.fill(); c.globalAlpha=1; c.strokeStyle='#fff'; c.lineWidth=1.4; c.stroke(); c.fillStyle='rgba(255,255,255,.8)'; c.fillRect(-12,y-4,10,2); }
  else { cxM(c,d.mot,-12,y+8,3.6,t); cxM(c,d.mot,17,y+7,2.6,t); c.fillStyle=b; star(c,15,y-7,2.2); c.fill(); } }
// ---- mano ----
function cxHand(c,o,t,hx,hy,d){ const [a,b]=d.pal; c.save(); c.translate(hx,hy);
  if(d.ty===0){ c.strokeStyle='#f4f8ff'; c.lineWidth=2.2; c.beginPath(); c.moveTo(0,0); c.lineTo(5,-16); c.stroke(); cxM(c,d.mot,6,-21,6,t); if(Math.sin(t*5)>.3){ c.fillStyle='#fff'; star(c,13,-28,2); c.fill(); } }
  else if(d.ty===1){ const bx=8+Math.sin(t*2)*2, by=-38; c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(6,-18,bx,by+9); c.stroke(); glossy(c,bx,by,9,a); cxM(c,d.mot,bx,by,4.5,t); }
  else if(d.ty===2){ c.rotate(-.4+Math.sin(t*3)*.15); for(let k=0;k<7;k++){ c.save(); c.rotate(-1.2+k*.4); c.fillStyle=k%2?a:b; c.beginPath(); c.moveTo(0,0); c.lineTo(-3,-17); c.lineTo(3,-17); c.closePath(); c.fill(); c.restore(); } cxM(c,d.mot,0,-10,3.5,t); }
  else if(d.ty===3){ c.strokeStyle='#c8d4e4'; c.lineWidth=1.5; c.beginPath(); c.moveTo(0,0); c.lineTo(4,-10); c.stroke(); const g=c.createRadialGradient(4,-20,1,4,-20,14); g.addColorStop(0,'rgba(255,250,200,.9)'); g.addColorStop(1,'rgba(255,230,120,0)'); c.fillStyle=g; c.beginPath(); c.arc(4,-20,14,0,7); c.fill(); c.fillStyle=cxGrad(c,a,-28,-12); rr(c,-3,-28,14,16,6); c.fill(); cxM(c,d.mot,4,-20,4,t); }
  else { c.strokeStyle='#fff'; c.lineWidth=2.4; c.beginPath(); c.moveTo(0,0); c.lineTo(4,-14); c.stroke(); c.save(); c.translate(5,-21); c.rotate(t*2); for(let k=0;k<3;k++){ c.strokeStyle=[a,b,'#fff'][k]; c.lineWidth=2.5; c.beginPath(); for(let q=0;q<10;q+=.5){ const r0=q*.75; c.lineTo(Math.cos(q+k*2.1)*r0,Math.sin(q+k*2.1)*r0); } c.stroke(); } c.restore(); }
  c.restore(); }
// ---- zapatos ----
function cxShoe(c,o,fx,fy,t,d){ const [a,b]=d.pal, p=d.p;
  if(d.ty===0){ c.fillStyle=cxGrad(c,a,fy-9,fy+5); rr(c,fx-5,fy-8,10,12,4); c.fill(); c.beginPath(); c.ellipse(fx+2,fy+1,8,4.5,0,0,7); c.fill(); c.fillStyle=b; rr(c,fx-6,fy-9,12,4,2); c.fill(); cxM(c,d.mot,fx+1,fy-3,2.6,t); }
  else if(d.ty===1){ c.fillStyle=cxGrad(c,a,fy-6,fy+5); c.beginPath(); c.ellipse(fx+1.5,fy,8.5,5.5,0,0,7); c.fill(); c.fillStyle='#fff'; c.fillRect(fx-7,fy+2.5,17,2.5); c.fillStyle=b; c.beginPath(); c.moveTo(fx-4,fy-3); c.lineTo(fx+4,fy+1); c.lineTo(fx+1,fy+1); c.closePath(); c.fill(); cxM(c,d.mot,fx+5,fy-2,2.2,t); }
  else if(d.ty===2){ glossy(c,fx+1,fy-1,7,a); c.fillStyle=b; c.fillRect(fx-6,fy+3,14,2.5); cxM(c,d.mot,fx+1,fy-1,3,t); }
  else { c.fillStyle=cxGrad(c,a,fy-15,fy+5); rr(c,fx-5,fy-14,10,18,4); c.fill(); c.beginPath(); c.ellipse(fx+2,fy+1,8,4.5,0,0,7); c.fill(); c.fillStyle=b; for(let k=0;k<3;k++) c.fillRect(fx-4,fy-12+k*4,8,1.5); cxM(c,d.mot,fx,fy-14,2.6,t); } }

// ===== tipos nuevos de objetos de colección (más variedad) =====
function cxTw(c,x,y,t,s,ph){ const a=Math.max(0,Math.sin(t*3+ph)); if(a<.2) return; c.globalAlpha=a; c.fillStyle='#fff'; star(c,x,y,s*a); c.fill(); c.globalAlpha=1; }
(function(){
 const oHB=cxHairBack, oHF=cxHairFront, oHead=cxHead, oBack=cxBack, oNeck=cxNeck, oEyes=cxEyes, oFace=cxFace, oHand=cxHand, oShoe=cxShoe, oPat=cxPattern;
 cxHairBack=function(c,o,t,d){ if(d.ty<6) return oHB(c,o,t,d); const top=BODY[o.shape].top, hw=BODY[o.shape].hw, [a,b]=d.pal;
   if(d.ty===6){ for(const sx of [-1,1]) for(let k=0;k<4;k++) glossy(c,sx*(hw+3-k),top+14+k*11,8-k*1.2,k%2?b:a); }
   else if(d.ty===7){ for(const sx of [-1,1]){ c.fillStyle=cxGrad(c,a,top,top+30); c.beginPath(); c.ellipse(sx*(hw-2),top+20,7,14,sx*.2,0,7); c.fill(); } }
   else if(d.ty===8){ for(const sx of [-1,1]){ for(let k=0;k<7;k++){ const y=top+16+k*6.5, x=sx*(hw+3)+(k%2?2:-2)*sx; c.fillStyle=cxGrad(c,a,y-5,y+5); c.beginPath(); c.ellipse(x,y,5.5,4.5,k%2?.5:-.5,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=1; c.stroke(); } cxM(c,d.mot,sx*(hw+3),top+64,4.5,t); } }
   else { c.fillStyle=cxGrad(c,a,top,top+30); rr(c,-hw-5,top+6,10,26,5); c.fill(); c.fillStyle=cxGrad(c,b,top,top+30); rr(c,hw-5,top+6,10,26,5); c.fill(); } };
 cxHairFront=function(c,o,t,d){ if(d.ty<6) return oHF(c,o,t,d); const top=BODY[o.shape].top, hw=BODY[o.shape].hw, [a,b]=d.pal;
   if(d.ty===6){ oHF(c,o,t,Object.assign({},d,{ty:0})); for(let k=0;k<3;k++) glossy(c,-8+k*8,top+2-(k===1?3:0),4.5,k%2?b:'#ffffff'); }
   else if(d.ty===7){ oHF(c,o,t,Object.assign({},d,{ty:3})); c.fillStyle=cxGrad(c,a,top-22,top+6); c.beginPath(); c.moveTo(-10,top+6); c.bezierCurveTo(-14,top-14,12,top-26,16,top-10); c.bezierCurveTo(18,top-2,8,top-4,6,top-10); c.bezierCurveTo(4,top-14,-2,top-8,0,top+6); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1.6; c.beginPath(); c.moveTo(-6,top+2); c.bezierCurveTo(-8,top-12,8,top-20,12,top-12); c.stroke(); cxTw(c,14,top-20,t,4,1); }
   else if(d.ty===8){ oHF(c,o,t,Object.assign({},d,{ty:4})); }
   else { oHF(c,o,t,Object.assign({},d,{ty:0})); c.save(); c.beginPath(); c.rect(2,-200,200,400); c.clip(); oHF(c,o,t,Object.assign({},d,{ty:0,pal:[b,a,d.pal[2]]})); c.restore(); } };
 cxHead=function(c,o,t,d){ if(d.ty<5) return oHead(c,o,t,d); const top=BODY[o.shape].top, hw=BODY[o.shape].hw, [a,b]=d.pal, p=d.p;
   if(d.ty===5){ const y=top-10+Math.sin(t*2)*1.5; const g=c.createRadialGradient(0,y,2,0,y,22); g.addColorStop(0,'rgba(255,255,255,.7)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,y,22,0,7); c.fill(); c.fillStyle=cxGrad(c,a,top-2,top+5); rr(c,-hw*.55,top-1,hw*1.1,6,3); c.fill(); cxM(c,d.mot,0,y,12,t); cxTw(c,12,y-12,t,3.5,0); cxTw(c,-13,y-4,t,2.5,2); }
   else if(d.ty===6){ const hs=[10,16,22,16,10]; hs.forEach((h,k)=>{ const x=-hw*.6+k*hw*.3; const g=c.createLinearGradient(x,top-h,x,top+2); g.addColorStop(0,'#ffffff'); g.addColorStop(1,k%2?b:a); c.fillStyle=g; c.beginPath(); c.moveTo(x-4,top+2); c.lineTo(x,top-h); c.lineTo(x+4,top+2); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1; c.stroke(); }); c.fillStyle=cxGrad(c,a,top,top+5); rr(c,-hw*.7,top,hw*1.4,5,2.5); c.fill(); cxTw(c,0,top-24,t,4,0); cxTw(c,-hw*.5,top-12,t,2.5,1.5); cxTw(c,hw*.5,top-12,t,2.5,3); }
   else if(d.ty===7){ const cat=p.k<.5; for(const sx of [-1,1]){ c.save(); c.translate(sx*hw*.55,top+4); c.rotate(sx*.25+Math.sin(t*3+sx)*.04); c.fillStyle=cxGrad(c,a,-14,4); c.beginPath(); if(cat){ c.moveTo(-7,4); c.lineTo(0,-14); c.lineTo(7,4); } else c.arc(0,-4,8,0,7); c.closePath(); c.fill(); c.fillStyle=b; c.beginPath(); if(cat){ c.moveTo(-3.5,2); c.lineTo(0,-8); c.lineTo(3.5,2); } else c.arc(0,-4,4.5,0,7); c.closePath(); c.fill(); c.restore(); } }
   else if(d.ty===8){ const R=hw+7, cy=top+20; const g=c.createRadialGradient(-R*.4,cy-R*.5,2,0,cy,R); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.7,'rgba(200,240,255,.12)'); g.addColorStop(1,shade(a,.3)); c.fillStyle=g; c.globalAlpha=.6; c.beginPath(); c.arc(0,cy,R,Math.PI*1.05,Math.PI*1.95); c.lineTo(R*.95,cy+4); c.lineTo(-R*.95,cy+4); c.closePath(); c.fill(); c.globalAlpha=1; c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=2; c.beginPath(); c.arc(0,cy,R,Math.PI*1.05,Math.PI*1.95); c.stroke(); c.fillStyle=a; rr(c,-R,cy+2,R*2,5,2.5); c.fill(); el(-R*.45,cy-R*.55,6,3,'rgba(255,255,255,.9)'); cxM(c,d.mot,R*.4,cy-R*.6,3.5,t); }
   else { c.fillStyle=cxGrad(c,a,top-14,top+6); c.beginPath(); c.ellipse(0,top+4,hw*.85,15,0,Math.PI,0); c.fill(); c.fillStyle=b; for(let k=0;k<3;k++) c.fillRect(-hw*.8,top-7+k*4,hw*1.6,1.6); c.fillStyle=cxGrad(c,b,top+1,top+8); rr(c,-hw*.9,top+1,hw*1.8,7,3.5); c.fill(); glossy(c,0,top-13,6,d.pal[2]); } };
 cxBack=function(c,o,t,d){ if(d.ty<4) return oBack(c,o,t,d); const [a,b]=d.pal, hw=hw0(o);
   if(d.ty===4){ c.save(); c.translate(-6,-34); c.rotate(t*.5); for(let k=0;k<8;k++){ c.rotate(Math.PI/4); c.fillStyle='rgba(255,255,255,.28)'; c.beginPath(); c.moveTo(0,0); c.lineTo(-5,-34); c.lineTo(5,-34); c.closePath(); c.fill(); } c.restore(); cxM(c,d.mot,-6,-34,17,t); cxTw(c,-24,-52,t,4,0); }
   else if(d.ty===5){ const fl=1-.18*Math.abs(Math.sin(t*5)); for(const sx of [-1,1]){ c.save(); c.translate(sx*4,-30); c.scale(sx*fl,1); for(const [cx,cy,rx,ry,col] of [[18,-10,16,13,a],[14,10,10,9,b]]){ const g=c.createRadialGradient(cx-4,cy-4,1,cx,cy,rx); g.addColorStop(0,'#ffffff'); g.addColorStop(.35,col); g.addColorStop(1,shade(col,-.3)); c.fillStyle=g; c.beginPath(); c.ellipse(cx,cy,rx,ry,.3,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1.3; c.stroke(); } for(const [x,y,r2] of [[22,-12,3],[14,-6,2],[15,11,2]]) el(x,y,r2,r2,'rgba(255,255,255,.85)'); c.restore(); } }
   else if(d.ty===6){ const w=Math.sin(t*3); c.fillStyle=cxGrad(c,a,-34,0); c.beginPath(); c.moveTo(-hw*.6,-34); c.lineTo(hw*.2,-34); c.quadraticCurveTo(-4,-14,-10+w*3,2); for(let k=0;k<4;k++) c.quadraticCurveTo(-16-k*6+w*2,6+(k%2?3:-2),-22-k*6+w*4,2); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1.4; c.stroke(); cxM(c,d.mot,-hw*.6-6,-14,5,t); }
   else { const cols=[a,b,d.pal[2]]; for(let k=0;k<3;k++){ const bx=-hw-14+k*10+Math.sin(t*1.5+k)*3, by=-70-k*9+Math.cos(t*1.3+k)*2; c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=1; c.beginPath(); c.moveTo(-hw+4,-26); c.quadraticCurveTo(bx+2,by+24,bx,by+11); c.stroke(); glossy(c,bx,by,10,cols[k]); if(k===1) cxM(c,d.mot,bx,by,5,t); } } };
 cxNeck=function(c,o,t,d){ if(d.ty<4) return oNeck(c,o,t,d); const hw=hw0(o), y=-9, [a,b]=d.pal;
   if(d.ty===4){ c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1.4; c.beginPath(); c.arc(1,y-12,hw*.75,.35*Math.PI,.65*Math.PI); c.stroke(); const g=c.createRadialGradient(2,y+9,1,2,y+9,14); g.addColorStop(0,'rgba(255,255,255,.6)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.beginPath(); c.arc(2,y+9,14,0,7); c.fill(); cxM(c,d.mot,2,y+9,8,t); cxTw(c,10,y+2,t,2.5,1); }
   else if(d.ty===5){ c.fillStyle=cxGrad(c,a,y-4,y+12); c.beginPath(); c.moveTo(-hw*.8,y-3); c.lineTo(2,y+12); c.lineTo(hw*.85,y-3); c.lineTo(hw*.55,y+3); c.lineTo(2,y+6); c.lineTo(-hw*.5,y+3); c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.2; c.stroke(); c.fillStyle=b; c.beginPath(); c.moveTo(2,y+8); c.lineTo(-5,y+4); c.lineTo(-5,y+12); c.closePath(); c.moveTo(2,y+8); c.lineTo(9,y+4); c.lineTo(9,y+12); c.closePath(); c.fill(); glossy(c,2,y+8,2.4,b); }
   else if(d.ty===6){ c.strokeStyle='#f0c040'; c.lineWidth=1.6; c.beginPath(); c.arc(1,y-10,hw*.72,.3*Math.PI,.7*Math.PI); c.stroke(); c.fillStyle=a; c.beginPath(); c.moveTo(-3,y+2); c.lineTo(-6,y+10); c.lineTo(0,y+7); c.closePath(); c.fill(); c.fillStyle=b; c.beginPath(); c.moveTo(7,y+2); c.lineTo(10,y+10); c.lineTo(4,y+7); c.closePath(); c.fill(); glossy(c,2,y+11,6.5,'#f0c040'); cxM(c,d.mot,2,y+11,3.6,t); cxTw(c,6,y+6,t,2,0); }
   else { const w=Math.sin(t*4); c.fillStyle=cxGrad(c,a,y-5,y+5); c.beginPath(); c.ellipse(0,y,hw*.88,5.5,0,0,7); c.fill(); c.beginPath(); c.moveTo(-hw*.6,y-2); c.quadraticCurveTo(-hw-6,y+2+w*2,-hw-16,y-2+w*4); c.lineTo(-hw-14,y+6+w*4); c.quadraticCurveTo(-hw-4,y+8+w*2,-hw*.5,y+4); c.closePath(); c.fill(); c.fillStyle=b; for(let k=0;k<3;k++) c.fillRect(-hw-2-k*5,y-1+w*(1+k*.6),2,7); } };
 cxEyes=function(c,o,t,d){ if(d.ty<5) return oEyes(c,o,t,d); const y=-30, xs=[-7,11], [a,b]=d.pal, blink=(t%4)>3.85;
   for(const x of xs){ if(blink){ c.strokeStyle=shade(a,-.4); c.lineWidth=2.5; c.lineCap='round'; c.beginPath(); c.moveTo(x-4,y); c.lineTo(x+4,y); c.stroke(); continue; }
     if(d.ty===5){ el(x,y,6,6.5,'#fff'); cxM(c,d.mot,x+.5,y+.5,4,t); el(x-2,y-3,1.2,1.2,'#fff'); }
     else if(d.ty===6){ const g=c.createRadialGradient(x-1,y-2,1,x,y,6); g.addColorStop(0,shade(a,.4)); g.addColorStop(.6,shade(b,-.2)); g.addColorStop(1,'#1a1040'); c.fillStyle=g; c.beginPath(); c.ellipse(x,y,5.5,6.5,0,0,7); c.fill(); for(let k=0;k<4;k++){ const tw=Math.max(0,Math.sin(t*4+k*1.7+x)); el(x-3+((k*7)%6),y-3+((k*5)%6),.6+tw*.8,.6+tw*.8,'#fff'); } }
     else if(d.ty===7){ c.fillStyle=a; heart(c,x,y,6); c.fill(); c.fillStyle='rgba(255,255,255,.85)'; el(x-2,y-2,1.6,1.2,'rgba(255,255,255,.9)'); }
     else { el(x,y-.5,6.5,7.5,'#fff'); const g=c.createLinearGradient(0,y-6,0,y+6); g.addColorStop(0,shade(a,-.3)); g.addColorStop(1,shade(a,.5)); c.fillStyle=g; c.beginPath(); c.ellipse(x+.5,y+.5,4.8,6,0,0,7); c.fill(); el(x+.5,y+1,2,2.6,'#1a1a2a'); el(x-1.3,y-2.5,2,2.2,'#fff'); el(x+2,y+2.6,1,1,'#fff'); c.strokeStyle='#1a1a2a'; c.lineWidth=2; c.beginPath(); c.arc(x,y+1,7.5,-2.6,-.5); c.stroke(); } } };
 cxFace=function(c,o,t,d){ if(d.ty<4) return oFace(c,o,t,d); const y=-30, xs=[-7,11], [a,b]=d.pal;
   if(d.ty===4){ for(const x of xs){ c.globalAlpha=.85; cxM(c,d.mot,x,y,7,t); c.globalAlpha=.35; el(x,y,4,4,'#ffffff'); c.globalAlpha=1; } c.strokeStyle=a; c.lineWidth=1.6; c.beginPath(); c.moveTo(0,y); c.lineTo(4,y); c.stroke(); }
   else if(d.ty===5){ for(const x of xs){ c.fillStyle='rgba(255,255,255,.25)'; heart(c,x,y+1,8); c.fill(); c.fillStyle=a; c.globalAlpha=.55; heart(c,x,y+1,7); c.fill(); c.globalAlpha=1; c.strokeStyle='#fff'; c.lineWidth=1.8; heart(c,x,y+1,8); c.stroke(); el(x-3,y-2,1.8,1.1,'rgba(255,255,255,.9)'); } }
   else if(d.ty===6){ c.strokeStyle='#f0c040'; c.lineWidth=2; c.beginPath(); c.arc(11,y,6.5,0,7); c.stroke(); c.fillStyle='rgba(220,245,255,.3)'; c.fill(); c.lineWidth=1; c.beginPath(); c.moveTo(17,y+2); c.quadraticCurveTo(22,y+14,16,y+22); c.stroke(); el(9,y-2.5,1.8,1.1,'rgba(255,255,255,.9)'); cxM(c,d.mot,16,y+22,2.4,t); }
   else { for(const [x,s2] of [[-14,1],[19,-1]]) for(let k=0;k<3;k++){ c.fillStyle=k===1?b:a; rr(c,x-3.5,y+4+k*3.2,7,2,1); c.fill(); } } };
 cxHand=function(c,o,t,hx,hy,d){ if(d.ty<5) return oHand(c,o,t,hx,hy,d); const [a,b]=d.pal; c.save(); c.translate(hx,hy);
   if(d.ty===5){ const sq=1+Math.sin(t*3)*.04; c.save(); c.translate(7,-9); c.scale(sq,1/sq); c.fillStyle='rgba(0,40,80,.12)'; c.beginPath(); c.arc(1,2,10,0,7); c.fill(); cxM(c,d.mot,0,0,10,t); c.restore(); }
   else if(d.ty===6){ c.save(); c.translate(6,-8); const g=c.createLinearGradient(-9,-12,9,12); g.addColorStop(0,shade(a,.5)); g.addColorStop(1,shade(a,-.25)); c.fillStyle=g; c.beginPath(); c.moveTo(0,-13); c.lineTo(10,-8); c.lineTo(8,4); c.lineTo(0,13); c.lineTo(-8,4); c.lineTo(-10,-8); c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=2; c.stroke(); cxM(c,d.mot,0,-1,5,t); c.restore(); }
   else if(d.ty===7){ c.rotate(-.5); c.fillStyle=b; rr(c,-6,-4,12,3.5,1.5); c.fill(); c.fillStyle='#8a6a4a'; c.fillRect(-1.5,-1,3,7); const g=c.createLinearGradient(-3,0,3,0); g.addColorStop(0,'#ffffff'); g.addColorStop(1,a); c.fillStyle=g; c.globalAlpha=.9; c.beginPath(); c.moveTo(-3,-4); c.lineTo(-2.5,-30); c.lineTo(0,-35); c.lineTo(2.5,-30); c.lineTo(3,-4); c.closePath(); c.fill(); c.globalAlpha=1; c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1; c.stroke(); cxTw(c,0,-30,t,3,0); }
   else { c.strokeStyle=a; c.lineWidth=2.4; c.beginPath(); c.moveTo(0,0); c.lineTo(5,-14); c.stroke(); c.strokeStyle=b; c.lineWidth=2.5; c.beginPath(); c.arc(7,-20,6,0,7); c.stroke(); for(let k=0;k<4;k++){ const ph=(t*.7+k/4)%1; c.globalAlpha=1-ph; const g=c.createRadialGradient(10+ph*16-1,-25-ph*24-1,0,10+ph*16,-25-ph*24,3+k); g.addColorStop(0,'#fff'); g.addColorStop(1,[a,b,d.pal[2],'#bfefff'][k]); c.fillStyle=g; c.beginPath(); c.arc(10+ph*16,-25-ph*24+Math.sin(ph*8+k)*3,2.5+k,0,7); c.fill(); } c.globalAlpha=1; }
   c.restore(); };
 cxShoe=function(c,o,fx,fy,t,d){ if(d.ty<4) return oShoe(c,o,fx,fy,t,d); const [a,b]=d.pal;
   if(d.ty===4){ c.fillStyle=cxGrad(c,a,fy-10,fy+2); rr(c,fx-5,fy-9,11,10,4); c.fill(); c.beginPath(); c.ellipse(fx+2,fy,8,4,0,0,7); c.fill(); c.fillStyle='#c8d4e0'; c.fillRect(fx-5,fy+2,15,2); for(const wx of [-3,2,7]) glossy(c,fx+wx,fy+5.5,2.6,b); }
   else if(d.ty===5){ c.fillStyle=cxGrad(c,a,fy-7,fy+5); c.beginPath(); c.ellipse(fx+1.5,fy,8.5,5.8,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.5)'; el(fx-1,fy-3,4,1.5,'rgba(255,255,255,.6)'); cxM(c,d.mot,fx+4,fy-1,4,t); }
   else if(d.ty===6){ const g=c.createLinearGradient(fx-6,0,fx+8,0); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(1,shade(a,.2)); c.fillStyle=g; c.globalAlpha=.85; rr(c,fx-5,fy-13,10,16,4); c.fill(); c.beginPath(); c.ellipse(fx+2,fy+1,8,4.5,0,0,7); c.fill(); c.globalAlpha=1; c.strokeStyle='#fff'; c.lineWidth=1.2; c.stroke(); cxTw(c,fx+3,fy-9,t,2.5,fx); }
   else { c.fillStyle=cxGrad(c,a,fy-7,fy+5); c.beginPath(); c.ellipse(fx+1.5,fy-1,9,6,0,0,7); c.fill(); for(const ex of [-1,3]){ c.beginPath(); c.arc(fx+ex+2,fy-6,2.5,0,7); c.fill(); } el(fx+5,fy-1.5,1,1.2,'#1a1a2a'); el(fx+1.5,fy-1.5,1,1.2,'#1a1a2a'); el(fx+3.3,fy+.5,1,.7,b); } };
 cxPattern=function(c,o,t,d){ if(d.ty<4) return oPat(c,o,t,d); const [a,b]=d.pal, top=BODY[o.shape].top, p=d.p;
   if(d.ty===4){ const cols=[a,b,d.pal[2],'#ffffff']; for(let k=0;k<12;k++){ const x=-22+((k*37+p.n*11)%44), y=top+12+((k*23+p.n*7)%40), r2=2.5+(k%3); c.globalAlpha=.85; el(x,y,r2,r2,cols[k%4]); c.globalAlpha=1; } }
   else if(d.ty===5){ c.globalAlpha=.4; for(let gx=-30;gx<30;gx+=8) for(let gy=top;gy<4;gy+=8){ c.fillStyle=((gx+gy)/8)%2?a:b; c.fillRect(gx,gy,8,8); } c.globalAlpha=1; }
   else if(d.ty===6){ const g=c.createLinearGradient(0,top,0,0); g.addColorStop(0,'rgba(255,255,255,0)'); g.addColorStop(1,a); c.globalAlpha=.6; c.fillStyle=g; c.fillRect(-40,top,80,60); c.globalAlpha=1; for(let k=0;k<7;k++) cxTw(c,-18+((k*29)%36),top+14+((k*17)%34),t,2.6,k); }
   else { c.globalAlpha=.9; cxM(c,d.mot,2,-22,13,t); c.globalAlpha=1; c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1.5; c.beginPath(); c.arc(2,-22,16,0,7); c.stroke(); } };
})();
// ---- enganches con el dibujo del personaje ----
(function(){ const _dc=window.drawChar; window.drawChar=function(c,o){ let me=false; try{ me=o===CH&&IT.capaT>now; }catch(e){} const ot=o&&o.__inv; if(me||ot){ c.save(); c.globalAlpha*=me?.4:.12; } try{ return _dc.apply(this,arguments); } finally{ if(me||ot) c.restore(); } }; })();
(function(){ const W2=(name,fn)=>{ const orig=window[name]; window[name]=function(){ const r=fn.apply(this,arguments); return r===undefined?orig.apply(this,arguments):r; }; };
  W2('bodyPath',(c,s)=>{ const d=CXV[s]; if(d&&d.cat==='shape'){ cxBody(c,d); return 0; } });
  W2('drawPattern',(c,o,t)=>{ const d=CXV[o.pattern]; if(d){ cxPattern(c,o,t,cxD(d,o)); return 0; } });
  W2('drawHairBack',(c,o,t)=>{ const d=CXV[o.hair]; if(d){ cxHairBack(c,o,t,cxD(d,o)); return 0; } });
  W2('drawHairFront',(c,o,t)=>{ const d=CXV[o.hair]; if(d){ cxHairFront(c,o,t,cxD(d,o)); return 0; } });
  W2('drawHead',(c,o,t)=>{ const d=CXV[o.head]; if(d){ cxHead(c,o,t,cxD(d,o)); return 0; } });
  W2('drawBack',(c,o,t,mv)=>{ const d=CXV[o.back]; if(d){ cxBack(c,o,t,cxD(d,o)); return 0; } });
  W2('drawBackFront',(c,o,t,mv)=>{ if(CXV[o.back]) return 0; });
  W2('drawNeck',(c,o,t)=>{ const d=CXV[o.neck]; if(d){ cxNeck(c,o,t,cxD(d,o)); return 0; } });
  W2('drawEyes',(c,o,t)=>{ const d=CXV[o.eyes]; if(d){ cxEyes(c,o,t,cxD(d,o)); return 0; } });
  W2('drawFaceAcc',(c,o,t)=>{ const d=CXV[o.face]; if(d){ cxFace(c,o,t,cxD(d,o)); return 0; } });
  W2('drawHandItem',(c,o,t,hx,hy)=>{ const d=CXV[o.hand]; if(d){ cxHand(c,o,t,hx,hy,cxD(d,o)); return 0; } });
  W2('drawShoe',(c,o,fx,fy,t)=>{ const d=CXV[o.shoes]; if(d){ cxShoe(c,o,fx,fy,t,cxD(d,o)); return 0; } });
})();
function cxOwnedCount(c){ return c.items.filter(it=>SAVE.own[it.cat].includes(it.key)).length; }
let cxView=null, cxLast=null;
function cxOpen(c){ const left=c.items.filter(it=>!SAVE.own[it.cat].includes(it.key)); if(!left.length){ toast('¡Ya tienes toda la colección '+c.name+'!'); return; } if(SAVE.pearls<CX_PRICE){ toast('Te faltan '+(CX_PRICE-SAVE.pearls)+' perlas'); return; }
  SAVE.pearls-=CX_PRICE; let tot=0; for(const it of left) tot+=CX_RAR[it.rar].w; let x=Math.random()*tot, pick=left[0]; for(const it of left){ x-=CX_RAR[it.rar].w; if(x<=0){ pick=it; break; } }
  SAVE.own[pick.cat].push(pick.key); saveAll(); updateBal(); cxLast={c,it:pick,t:Date.now()}; buildCajas(); }
function buildCajas(){ const box=$('shopBox'); box.innerHTML=''; const wrap=document.createElement('div'); wrap.className='cxWrap'; box.appendChild(wrap);
  if(cxLast&&Date.now()-cxLast.t<600000){ const {c,it}=cxLast, R=CX_RAR[it.rar]; const rv=document.createElement('div'); rv.className='cxReveal'; rv.style.setProperty('--rc',R.col); rv.style.setProperty('--c1',c.c1);
    rv.innerHTML='<div class="cxBoxAnim"><div class="cxLid"></div><div class="cxBody">'+c.ic+'</div></div><div class="cxPrize"><div class="cxRar">'+R.n+'</div><div class="cxName">'+it.name+'</div></div>';
    const prize=rv.querySelector('.cxPrize'); prize.insertBefore(cxOpt(it.cat,it.key),prize.firstChild);
    const bt=document.createElement('div'); bt.className='cxBtns'; const put=phBtn('✨ ¡Ponérmelo!','',()=>{ CH[it.cat]=it.key; cxEquipCol(it.cat,it.key); saveCH(); toast('¡Puesto: '+it.name+'!'); }); const again=phBtn('🎁 Otra caja ('+CX_PRICE+')','pink',()=>{ cxOpen(c); }); const back=phBtn('⬅️ Volver','blue',()=>{ cxLast=null; buildCajas(); }); bt.append(put,again,back); rv.appendChild(bt); wrap.appendChild(rv);
    sfx('rattle'); setTimeout(()=>{ noise(.3,5000,800,.08); const R2=it.rar; const seq=R2==='legend'?[523,659,784,1047,1319,1568,2093]:R2==='epico'?[523,659,784,1047,1319]:R2==='raro'?[523,784,1047]:[659,988]; seq.forEach((f,i)=>tone(f,.18,{type:'triangle',v:.07,at:i*.08})); },720); cxLast.t=0; return; }
  cxLast=null;
  const info=document.createElement('p'); info.className='cxInfo'; info.innerHTML='Cada caja cuesta <b>'+CX_PRICE+' <span class="pearl"></span></b> y te da un objeto <b>al azar</b> de su colección que aún no tengas. Rarezas: <span style="color:#3a8ab0">Común</span> · <span style="color:#1a90c0">Raro</span> · <span style="color:#a84ae0">Épico</span> · <span style="color:#d08a10">Legendario</span>'; wrap.appendChild(info);
  const grid=document.createElement('div'); grid.className='cxGrid'; wrap.appendChild(grid);
  let hd=false; const OS=window.__cxOS||(window.__cxOS=new Set()); const allOpen=CX.every(c=>OS.has(c.id));
  const tb=document.createElement('div'); tb.className='cxTop'; tb.appendChild(phBtn(allOpen?'🙈 Ocultar todas':'👀 Ver lo que tienen todas las cajas',allOpen?'blue':'',()=>{ if(allOpen) OS.clear(); else CX.forEach(c=>OS.add(c.id)); buildCajas(); })); const tot=CX.reduce((s,c)=>s+c.items.length,0), own=CX.reduce((s,c)=>s+cxOwnedCount(c),0); tb.appendChild(el2('span',{className:'cxTot',textContent:'✓ Tienes '+own+' de '+tot+' cosméticos de cajas'})); wrap.insertBefore(tb,grid);
  const lazy=window.__cxIO||(window.__cxIO=('IntersectionObserver' in window)?new IntersectionObserver(es=>{ for(const e of es){ if(!e.isIntersecting) continue; const d=e.target; window.__cxIO.unobserve(d); try{ const cv=cxOpt(d.dataset.cat,d.dataset.key); d.replaceChild(cv,d.firstChild); }catch(err){} } },{rootMargin:'200px'}):null);
  const h1=document.createElement('h3'); h1.className='cxH'; h1.textContent='🗺️ Colecciones de las zonas'; grid.appendChild(h1);
  for(const c of CX){ if(c.extra&&!hd){ hd=true; const h2=document.createElement('h3'); h2.className='cxH'; h2.textContent='✨ Colecciones especiales'; grid.appendChild(h2); } const n=cxOwnedCount(c), full=n>=c.items.length, card=document.createElement('div'); card.className='cxCard'+(full?' full':''); card.style.setProperty('--c1',c.c1); card.style.setProperty('--c2',c.c2); card.style.setProperty('--g',c.g);
    card.innerHTML='<div class="cxIc">'+c.ic+'</div><div class="cxT">'+c.name+'</div><div class="cxBar"><i style="width:'+Math.round(n/c.items.length*100)+'%"></i></div><div class="cxN">'+n+' / '+c.items.length+(full?' ✓ ¡Completa!':'')+'</div>';
    const b=document.createElement('div'); b.className='cxBtns'; if(!full) b.appendChild(phBtn('🎁 Abrir · '+CX_PRICE,'',()=>cxOpen(c))); b.appendChild(phBtn(OS.has(c.id)?'Ocultar':'👀 Ver','blue',()=>{ if(OS.has(c.id)) OS.delete(c.id); else OS.add(c.id); buildCajas(); })); card.appendChild(b); grid.appendChild(card);
    if(OS.has(c.id)){ const det=document.createElement('div'); det.className='cxDet'; for(const it of c.items){ const own=SAVE.own[it.cat].includes(it.key), d=document.createElement('div'); d.className='cxIt'+(own?' own':' nope'); d.style.setProperty('--rc',CX_RAR[it.rar].col); if(lazy){ const ph=document.createElement('canvas'); ph.width=120; ph.height=120; d.appendChild(ph); d.dataset.cat=it.cat; d.dataset.key=it.key; lazy.observe(d); } else d.appendChild(cxOpt(it.cat,it.key)); if(own) d.appendChild(el2('i',{className:'cxOwn',textContent:'✓ Lo tienes'})); const t=document.createElement('span'); t.textContent=it.name; d.appendChild(t); const rr2=document.createElement('b'); rr2.textContent=CX_RAR[it.rar].n; d.appendChild(rr2); if(own) d.onclick=()=>{ CH[it.cat]=it.key; cxEquipCol(it.cat,it.key); saveCH(); toast('¡Puesto!'); }; det.appendChild(d); } card.appendChild(det); } } }
let SAVE=null;
try{ SAVE=JSON.parse(store('ciudadAeroSave')||'null'); }catch(e){}
if(!SAVE){ SAVE={pearls:0,total:0,best:{},hist:[],own:{},cols:[],name:''};
  // lo que ya llevaba el personaje se queda como suyo
  for(const k in OPTS) if(priceOf(k,CH[k])>0) SAVE.own[k]=[CH[k]];
  for(const k in COLKEYS) if(COLORS.indexOf(CH[k])>=FREE_COLORS && !SAVE.cols.includes(CH[k])) SAVE.cols.push(CH[k]);
}
for(const k in OPTS) SAVE.own[k]=SAVE.own[k]||[];
SAVE.best=SAVE.best||{}; SAVE.hist=SAVE.hist||[]; SAVE.cols=SAVE.cols||[];
(function(){ let ch=false; for(const k in SAVE.own){ const L=SAVE.own[k]; for(let i=0;i<L.length;i++){ const v=L[i]; if(typeof v==='string'&&v.slice(0,3)==='cx_'&&!CXV[v]){ const parts=v.split('_'), m=parts[1]; let nk='cx_'+m+'_'+k; if(k==='hair') nk=L.includes(nk+'0')?nk+'1':nk+'0'; L[i]=CXV[nk]&&!L.includes(nk)?nk:null; ch=true; } } SAVE.own[k]=L.filter(Boolean); } for(const k in CH){ if(typeof CH[k]==='string'&&CH[k].slice(0,3)==='cx_'&&!CXV[CH[k]]){ CH[k]=DEF[k]; ch=true; } } if(ch){ try{ store('ciudadAeroSave',JSON.stringify(SAVE)); store('ciudadAeroChar',JSON.stringify(CH)); }catch(e){} } })();
function owns(key,val){ return priceOf(key,val)===0||SAVE.own[key].includes(val); }
function ownsCol(c){ const i=COLORS.indexOf(c); return (i>=0&&i<FREE_COLORS)||SAVE.cols.includes(c); }
function saveAll(){ store('ciudadAeroSave',JSON.stringify(SAVE)); queueSync(); updateBal(); }
let lastBal=null, coinStreak=0, coinT=0;
function updateBal(){ $('bal').textContent=SAVE.pearls; $('shopBal').textContent=SAVE.pearls; if(lastBal!==null&&SAVE.pearls!==lastBal){ if(SAVE.pearls>lastBal){ const n2=performance.now(); coinStreak=n2-coinT<900?coinStreak+1:0; coinT=n2; sfx('coin',coinStreak); } else sfx('spend'); } lastBal=SAVE.pearls; }

/* ---- datos compartidos (clasificación) y guardado en la nube ---- */
let DB=null, ME=null, dbScores=true, syncT=null, rankCache={perlas:[],mariposas:[],nubes:[],burbujas:[],memoria:[],total:[]};
function queueSync(){ if(typeof queueProfile==='function') queueProfile(); if(!DB||!ME) return; clearTimeout(syncT); syncT=setTimeout(async()=>{ try{ await DB.doc('data/users/'+ME+'/save').set({save:SAVE,ch:CH}); }catch(e){} },1500); }
async function submitScore(){
  if(!DB||!ME||!dbScores) return;
  try{ await DB.doc('scores/'+ME).set({name:(SAVE.name||'Jugador').slice(0,14),perlas:SAVE.best.perlas||0,mariposas:SAVE.best.mariposas||0,nubes:SAVE.best.nubes||0,burbujas:SAVE.best.burbujas||0,memoria:SAVE.best.memoria||0,total:SAVE.total||0,t:Date.now()}); }
  catch(e){ if(e&&e.code==='invalid_argument') dbScores=false; }
}
async function fetchRank(){
  if(!DB) return;
  for(const f of ['perlas','mariposas','nubes','burbujas','memoria','total']){ try{ const s=await DB.collection('scores').orderBy(f,'desc').limit(20).get();
    rankCache[f]=s.docs.map(d=>{const v=d.data()||{};return {id:d.id,name:String(v.name||'Jugador').slice(0,14),v:+v[f]||0};}).filter(r=>r.v>0); }catch(e){} }
  if(!$('rank').hidden) renderRank();
}
(async()=>{
  try{ if(!window.claude||!claude.use) return; DB=await claude.use('db'); const U=await claude.use('user');
    if(!DB) return; if(U){ ME=await U.id(); }
    if(ME){ try{ const d=await DB.doc('data/users/'+ME+'/save').get();
      if(d.exists){ const v=d.data(); if(v.save&&(+v.save.total||0)>=(SAVE.total||0)&&(+v.save.pearls||0)+(+v.save.total||0)>0){ SAVE=JSON.parse(JSON.stringify(v.save)); for(const k in OPTS) SAVE.own[k]=SAVE.own[k]||[]; SAVE.cols=SAVE.cols||[]; SAVE.best=SAVE.best||{}; SAVE.hist=SAVE.hist||[]; if(v.ch) Object.assign(CH,v.ch); store('ciudadAeroSave',JSON.stringify(SAVE)); store('ciudadAeroChar',JSON.stringify(CH)); updateBal(); } }
      else queueSync(); }catch(e){} }
    fetchRank(); chatInit(U);
  }catch(e){}
})();


/* =========================================================
   EMOTES, MASCOTAS Y AURAS
   ========================================================= */
const EMOTES={saludar:['👋',3],bailar:['💃',0],aplaudir:['👏',2.6],saltar:['🤸',3],girar:['🌀',2.4],corazones:['💕',3],reir:['😂',2.8],dormir:['😴',0],reverencia:['🙇',2.6],flotar:['🫧',0],voltereta:['🔄',1.8],animar:['🎉',3],timido:['☺️',3],robot:['🤖',0],ola:['🌊',3],meditar:['🧘',0],pose:['😎',2.6],llorar:['😭',3],magia:['🪄',3]};

/* ---------- mascotas ---------- */
const PETFLY={burbu:1,pez:1,medusa:1,mariposa:1,nube:1,estrella:1,planeta:1,dragon:1,fantasmita:1,murcielago:1,robot:1,abeja:1,buho:1,loro:1,delfin:1,ballena:1,hada:1,caballito:1,ovni:1,fenix:1};
const PET={x:0,y:0,vx:0,vy:0,face:1,init:false};
function petTick(dt){
  if(!CH.pet||CH.pet==='nada') return; if(!PET.init||Math.hypot(PET.x-P.x,PET.y-P.y)>600){ PET.x=P.x-40; PET.y=P.y; PET.init=true; }
  const tx=P.x-P.face*44, ty=P.y-4; const k=14, d=6.5;
  PET.vx+=((tx-PET.x)*k-PET.vx*d)*dt; PET.vy+=((ty-PET.y)*k-PET.vy*d)*dt; PET.x+=PET.vx*dt; PET.y+=PET.vy*dt;
  if(Math.abs(PET.vx)>12) PET.face=PET.vx>0?1:-1; else PET.face=P.face;
}
function drawPetWorld(){ if(!CH.pet||CH.pet==='nada'||!PET.init) return; drawPet(ctx0,CH.pet,PET.x,PET.y,1,now,PET.face,Math.hypot(PET.vx,PET.vy)); }
function drawPet(c,type,x,y,s,t,face,spd){
  const prev=ctx; ctx=c; spd=spd||0; c.save(); c.translate(x,y); c.scale(s,s);
  const fly=PETFLY[type], alt=fly?-34+Math.sin(t*2.6)*5:0, hop=fly?0:-Math.abs(Math.sin(t*(spd>30?10:3)))*(spd>30?6:2);
  el(0,2,fly?9:12,fly?3:4,'rgba(0,60,100,'+(fly?.12:.22)+')');
  c.translate(0,alt+hop); c.scale(face,1);
  const eyes=(x1,x2,y0,col)=>{ for(const ex of [x1,x2]){ el(ex,y0,1.8,2.2,col||'#1a2a4a'); el(ex-.6,y0-.8,.7,.7,'#fff'); } };
  switch(type){
    case 'burbu': { const g=c.createRadialGradient(-4,-14,1,0,-10,13); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(.5,'rgba(190,240,255,.4)'); g.addColorStop(1,'rgba(90,200,240,.6)'); c.fillStyle=g; c.beginPath(); c.arc(0,-10,12,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.5; c.stroke(); el(-4,-15,4,2,'rgba(255,255,255,.95)'); eyes(-1,5,-10); c.strokeStyle='#1a2a4a'; c.lineWidth=1.2; c.beginPath(); c.arc(2,-7,2.5,.2*Math.PI,.8*Math.PI); c.stroke(); break; }
    case 'pez': { const w=Math.sin(t*10)*.35; c.save(); c.translate(-10,-8); c.rotate(w); c.fillStyle='#ff9a3c'; c.beginPath(); c.moveTo(2,0); c.lineTo(-8,-6); c.lineTo(-8,6); c.closePath(); c.fill(); c.restore(); const g=c.createLinearGradient(0,-16,0,0); g.addColorStop(0,'#fff'); g.addColorStop(.45,'#ff9a3c'); g.addColorStop(1,'#e06a10'); c.fillStyle=g; c.beginPath(); c.ellipse(0,-8,11,7.5,0,0,7); c.fill(); eyes(5,5,-9); el(-1,-12,4,1.6,'rgba(255,255,255,.85)'); break; }
    case 'medusa': { const pu=1+Math.sin(t*4)*.08; c.strokeStyle='#ff9ad5'; c.lineWidth=2; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(k*3.5,-6); c.quadraticCurveTo(k*3.5+Math.sin(t*4+k)*3,2,k*4,10); c.stroke(); } const g=c.createRadialGradient(-3,-14,1,0,-10,12); g.addColorStop(0,'#fff'); g.addColorStop(.5,'#ff9ad5'); g.addColorStop(1,'#c8306a'); c.fillStyle=g; c.beginPath(); c.ellipse(0,-7,11*pu,10/pu,0,Math.PI,0); c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.2; c.stroke(); eyes(-3,3,-10); break; }
    case 'mariposa': c.restore(); c.save(); c.translate(x,y+alt-6); ctx=c; drawBF(0,0,'#5ec8f5',x*.01,1.3*s,face<0); break;
    case 'nube': { for(const [cx,cy,r] of [[-7,-8,7],[1,-12,9],[8,-8,6.5]]){ const g=c.createLinearGradient(0,cy-r,0,cy+r); g.addColorStop(0,'#fff'); g.addColorStop(1,'#cfeaff'); c.fillStyle=g; c.beginPath(); c.arc(cx,cy,r,0,7); c.fill(); } c.fillStyle='#fff'; c.fillRect(-8,-8,16,6); eyes(-2,4,-9); if(Math.sin(t*1.3)>.6){ c.fillStyle='rgba(120,200,255,.8)'; for(let k=0;k<3;k++) el(-5+k*5,2+((t*30+k*7)%14),1,2.2,'rgba(120,200,255,.8)'); } break; }
    case 'estrella': { c.save(); c.translate(0,-10); c.rotate(Math.sin(t*1.5)*.3); const g=c.createRadialGradient(-3,-3,1,0,0,13); g.addColorStop(0,'#fff'); g.addColorStop(.5,'#ffe14d'); g.addColorStop(1,'#e0a020'); c.fillStyle=g; star(c,0,0,13); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1.2; c.stroke(); eyes(-3,3,-1); c.restore(); break; }
    case 'pulpo': { c.strokeStyle='#c78bff'; c.lineWidth=3; c.lineCap='round'; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(k*3.5,-6); c.quadraticCurveTo(k*5+Math.sin(t*6+k)*3,-1,k*6,3); c.stroke(); } c.lineCap='butt'; glossy(c,0,-13,10,'#c78bff'); eyes(-3,3,-13); break; }
    case 'gatito': { const w=Math.sin(t*6)*.4; c.strokeStyle='#ffb347'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(-8,-6); c.quadraticCurveTo(-16,-8,-14+w*6,-18); c.stroke(); c.lineCap='butt'; for(const s2 of [-1,1]){ c.fillStyle='#ffb347'; c.beginPath(); c.moveTo(s2*3,-19); c.lineTo(s2*8,-27); c.lineTo(s2*10,-16); c.fill(); } glossy(c,0,-11,10,'#ffb347'); eyes(-2,5,-12); c.strokeStyle='#1a2a4a'; c.lineWidth=1; c.beginPath(); c.arc(0.5,-8,1.5,0,Math.PI); c.arc(3.5,-8,1.5,0,Math.PI); c.stroke(); break; }
    case 'pollito': { glossy(c,0,-10,9,'#ffe14d'); c.fillStyle='#ffb347'; c.beginPath(); c.moveTo(8,-11); c.lineTo(13,-9); c.lineTo(8,-7); c.fill(); eyes(4,4,-12); c.fillStyle='#f0c040'; c.save(); c.translate(-4,-9); c.rotate(Math.sin(t*12)*.4); c.beginPath(); c.ellipse(0,0,4,2.5,-.4,0,7); c.fill(); c.restore(); c.fillStyle='#ffe14d'; c.beginPath(); c.moveTo(-1,-19); c.quadraticCurveTo(1,-24,3,-19); c.fill(); break; }
    case 'planeta': { const a=t*2; const mx=Math.cos(a)*16, my=-10+Math.sin(a)*5; if(Math.sin(a)<0) glossy(c,mx,my,3.5,'#e8eef8'); const g=c.createRadialGradient(-3,-14,1,0,-10,11); g.addColorStop(0,'#fff'); g.addColorStop(.45,'#5ec8f5'); g.addColorStop(1,'#0a5ab0'); c.fillStyle=g; c.beginPath(); c.arc(0,-10,10,0,7); c.fill(); c.fillStyle='#5fd35f'; c.beginPath(); c.ellipse(-3,-8,4,5,.4,0,7); c.fill(); el(-3,-15,4,2,'rgba(255,255,255,.85)'); if(Math.sin(a)>=0) glossy(c,mx,my,3.5,'#e8eef8'); break; }
    case 'dragon': { const f=Math.sin(t*9); for(const s2 of [-1,1]){ c.save(); c.translate(-2,-14); c.scale(1,1); c.rotate(s2>0?-.3-f*.4:.3+f*.4); c.fillStyle=s2>0?'#a8f05a':'#6ad86a'; c.beginPath(); c.moveTo(0,0); c.lineTo(-6*s2,-14); c.lineTo(-12*s2,-4); c.closePath(); c.fill(); c.restore(); }
      c.strokeStyle='#5fd35f'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(-6,-8); c.quadraticCurveTo(-16,-6,-18,-14+Math.sin(t*5)*3); c.stroke(); c.lineCap='butt'; glossy(c,0,-10,9,'#5fd35f'); glossy(c,7,-14,6,'#5fd35f'); eyes(9,9,-15); c.fillStyle='#fff6b0'; c.beginPath(); c.moveTo(5,-21); c.lineTo(6,-26); c.lineTo(8,-21); c.fill(); break; }
    case 'fantasmita': { c.globalAlpha=.9; const g=c.createLinearGradient(0,-22,0,0); g.addColorStop(0,'#fff'); g.addColorStop(1,'#d8e8ff'); c.fillStyle=g; c.beginPath(); c.moveTo(-9,0); c.lineTo(-9,-12); c.arc(0,-12,9,Math.PI,0); c.lineTo(9,0); for(let k=0;k<3;k++){ const xx=9-k*6; c.quadraticCurveTo(xx-1.5,-4+Math.sin(t*6+k)*2,xx-3,0); c.quadraticCurveTo(xx-4.5,3,xx-6,0); } c.fill(); c.globalAlpha=1; eyes(-2,4,-12); el(1,-8,1.5,1.5,'#ff9ad5'); break; }
    case 'conejito': { for(const s2 of [-1,1]){ c.save(); c.translate(s2*4,-18); c.rotate(s2*.15+Math.sin(t*4+s2)*.08); c.fillStyle='#ffffff'; c.beginPath(); c.ellipse(0,-8,3.2,9,0,0,7); c.fill(); c.fillStyle='#ffc0dc'; c.beginPath(); c.ellipse(0,-8,1.6,6,0,0,7); c.fill(); c.restore(); } glossy(c,0,-9,9,'#ffffff'); eyes(-2,4,-10); el(1,-6,1.6,1.2,'#ff9ad5'); glossy(c,-9,-4,3,'#ffffff'); break; }
    case 'murcielago': { const f=Math.sin(t*14); for(const s2 of [-1,1]){ c.save(); c.translate(s2*6,-12); c.scale(s2,1); c.rotate(f*.4); c.fillStyle='#4a3a6a'; c.beginPath(); c.moveTo(0,0); c.lineTo(12,-8); c.lineTo(10,0); c.lineTo(16,2); c.lineTo(6,6); c.closePath(); c.fill(); c.restore(); } glossy(c,0,-12,7,'#5a4a7a'); for(const s2 of [-1,1]){ c.fillStyle='#5a4a7a'; c.beginPath(); c.moveTo(s2*3,-17); c.lineTo(s2*6,-23); c.lineTo(s2*7,-15); c.fill(); } el(-2,-13,1.4,1.6,'#ff4f8f'); el(3,-13,1.4,1.6,'#ff4f8f'); break; }
    case 'robot': { c.strokeStyle='#c8d4e4'; c.lineWidth=1.5; c.beginPath(); c.moveTo(0,-22); c.lineTo(0,-27); c.stroke(); c.globalAlpha=.6+.4*Math.sin(t*5); glossy(c,0,-28,2.5,'#5fd35f'); c.globalAlpha=1; const g=c.createLinearGradient(-10,-22,10,0); g.addColorStop(0,'#ffffff'); g.addColorStop(1,'#a8b8cc'); c.fillStyle=g; rr(c,-10,-22,20,18,6); c.fill(); c.fillStyle='#2a2f45'; rr(c,-7,-18,14,8,3); c.fill(); c.fillStyle='#5ec8f5'; c.fillRect(-5,-16,3,3); c.fillRect(2,-16,3,3); c.globalAlpha=.4; el(0,2,6,2,'#5ec8f5'); c.globalAlpha=1; break; }
    case 'unicornio': { glossy(c,-2,-8,9,'#ffffff'); glossy(c,8,-14,6,'#ffffff'); c.fillStyle='#ffe14d'; c.beginPath(); c.moveTo(8,-19); c.lineTo(11,-29); c.lineTo(12,-18); c.fill(); for(const [k,col] of [[0,'#ff9ad5'],[1,'#c78bff'],[2,'#5ec8f5']]){ c.fillStyle=col; c.beginPath(); c.ellipse(3-k*3,-17+k*2,3,2,.5,0,7); c.fill(); } el(10,-15,1.2,1.4,'#1a2a4a'); for(const fx of [-7,2]) el(fx,0+(spd>30?Math.sin(t*12+fx)*1.5:0),2.4,2,'#e8eef8'); c.strokeStyle='#c78bff'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(-10,-8); c.quadraticCurveTo(-16,-6,-15,0+Math.sin(t*5)*2); c.stroke(); c.lineCap='butt'; break; }
    case 'perrito': { const w=Math.sin(t*12)*.5; c.strokeStyle='#d8a060'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(-8,-8); c.lineTo(-13+w*2,-15); c.stroke(); c.lineCap='butt'; glossy(c,0,-9,9,'#e8b878'); glossy(c,7,-13,6.5,'#e8b878'); for(const s2 of [0,1]){ c.fillStyle='#a8703a'; c.beginPath(); c.ellipse(3+s2*7,-15,2.5,5,s2?.4:-.4,0,7); c.fill(); } el(12,-12,1.8,1.4,'#1a2a4a'); eyes(7,7,-15); c.fillStyle='#ff7aa8'; c.beginPath(); c.ellipse(10,-8,1.6,2.4,0,0,7); c.fill(); break; }
    case 'pinguino': { const g=c.createLinearGradient(-9,0,9,0); g.addColorStop(0,'#2a3a5a'); g.addColorStop(1,'#1a2440'); c.fillStyle=g; c.beginPath(); c.ellipse(0,-11,9,12,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(2,-9,6,9,0,0,7); c.fill(); eyes(1,5,-15); c.fillStyle='#ffb347'; c.beginPath(); c.moveTo(3,-12); c.lineTo(8,-11); c.lineTo(3,-10); c.fill(); for(const fx of [-4,4]) el(fx,0,3,1.6,'#ffb347'); el(-3,-18,3,1.5,'rgba(255,255,255,.5)'); break; }
    case 'panda': { for(const s2 of [-1,1]) glossy(c,s2*7,-19,3.5,'#2a2a3a'); glossy(c,0,-11,10,'#ffffff'); for(const s2 of [-1,1]){ c.fillStyle='#2a2a3a'; c.beginPath(); c.ellipse(s2*3.5+1,-12,2.6,3.4,s2*.4,0,7); c.fill(); el(s2*3.5+1,-12.5,.9,.9,'#fff'); } el(1,-8,1.6,1.1,'#2a2a3a'); for(const fx of [-6,6]) el(fx,-1,3,2,'#2a2a3a'); break; }
    case 'zorro': { const w=Math.sin(t*6)*.3; c.save(); c.translate(-8,-7); c.rotate(-.6+w); c.fillStyle='#ff8a3a'; c.beginPath(); c.ellipse(-6,0,8,4,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(-12,0,3,2.5,0,0,7); c.fill(); c.restore(); for(const s2 of [-1,1]){ c.fillStyle='#ff8a3a'; c.beginPath(); c.moveTo(s2*3,-18); c.lineTo(s2*8,-27); c.lineTo(s2*10,-15); c.fill(); } glossy(c,0,-11,9.5,'#ff8a3a'); c.fillStyle='#fff'; c.beginPath(); c.moveTo(-1,-8); c.quadraticCurveTo(6,-12,11,-7); c.quadraticCurveTo(5,-2,-1,-8); c.fill(); eyes(1,6,-13); el(10,-8,1.4,1.1,'#1a2a4a'); break; }
    case 'rana': { for(const s2 of [-1,1]) glossy(c,s2*5,-16,4.5,'#6ad86a'); glossy(c,0,-9,10,'#5fd35f'); for(const s2 of [-1,1]){ el(s2*5,-17,2.6,2.6,'#fff'); el(s2*5+.5,-17,1.3,1.5,'#1a2a4a'); } c.strokeStyle='#1a5a2a'; c.lineWidth=1.2; c.beginPath(); c.arc(0,-8,5,.15*Math.PI,.85*Math.PI); c.stroke(); el(-6,-6,1.8,1.2,'rgba(255,140,170,.6)'); el(6,-6,1.8,1.2,'rgba(255,140,170,.6)'); break; }
    case 'pato': { glossy(c,-2,-7,9,'#ffe14d'); glossy(c,5,-15,6.5,'#ffe14d'); c.fillStyle='#ff9a3c'; c.beginPath(); c.ellipse(11,-14,4,2,0,0,7); c.fill(); eyes(6,6,-17); c.fillStyle='#f0c040'; c.beginPath(); c.ellipse(-4,-7,5,3,-.3+Math.sin(t*10)*.2,0,7); c.fill(); break; }
    case 'osito': { for(const s2 of [-1,1]) glossy(c,s2*7,-19,3.6,'#b07a4a'); glossy(c,0,-11,10,'#c08a5a'); el(1,-8,4,3,'#e8c8a0'); el(1,-9,1.6,1.1,'#3a2010'); eyes(-3,5,-13); for(const fx of [-6,6]) el(fx,-1,3,2,'#a8703a'); break; }
    case 'hamster': { glossy(c,0,-8,9,'#f0c890'); el(0,-5,6,4,'#fff6e8'); for(const s2 of [-1,1]) glossy(c,s2*6,-15,2.6,'#e8a8a8'); eyes(-2,4,-10); el(1,-7,1.2,.9,'#ff7aa8'); el(-5,-6,2,1.4,'rgba(255,140,170,.5)'); el(7,-6,2,1.4,'rgba(255,140,170,.5)'); break; }
    case 'axolote': { const w=Math.sin(t*5)*.3; c.fillStyle='#ffb0d0'; c.beginPath(); c.ellipse(-8,-5,7,3,w,0,7); c.fill(); glossy(c,0,-9,9,'#ffb8d8'); for(const s2 of [-1,1]) for(let k=0;k<3;k++){ c.strokeStyle='#ff6aa8'; c.lineWidth=2; c.lineCap='round'; c.beginPath(); c.moveTo(s2*7,-12+k*3); c.lineTo(s2*12+Math.sin(t*6+k)*1,-15+k*4); c.stroke(); } c.lineCap='butt'; eyes(-2,4,-10); c.strokeStyle='#8a2a5a'; c.lineWidth=1; c.beginPath(); c.arc(1,-7,2.5,.2*Math.PI,.8*Math.PI); c.stroke(); break; }
    case 'caracol': { el(2,-2,12,3,'#c8e8a0'); const g=c.createRadialGradient(-3,-12,1,-2,-9,9); g.addColorStop(0,'#fff'); g.addColorStop(.5,'#ff9ad5'); g.addColorStop(1,'#c8306a'); c.fillStyle=g; c.beginPath(); c.arc(-2,-9,8,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=1.5; c.beginPath(); for(let a=0;a<12;a+=.3){ const r=a*.6; c.lineTo(-2+Math.cos(a)*r,-9+Math.sin(a)*r); } c.stroke(); c.strokeStyle='#a8d878'; c.lineWidth=1.5; for(const dx of [9,12]){ c.beginPath(); c.moveTo(9,-3); c.lineTo(dx,-11); c.stroke(); el(dx,-11,1.5,1.5,'#1a2a4a'); } break; }
    case 'abeja': { const f=Math.sin(t*30); for(const s2 of [-1,1]){ c.globalAlpha=.7; el(s2*3,-19-Math.abs(f)*2,4,6,'#e8f8ff'); c.globalAlpha=1; } c.fillStyle='#ffe14d'; c.beginPath(); c.ellipse(0,-11,9,7,0,0,7); c.fill(); c.fillStyle='#2a2a3a'; for(const sx of [-3,2]) c.fillRect(sx,-17,2.4,12); eyes(5,5,-12); c.fillStyle='#2a2a3a'; c.beginPath(); c.moveTo(-9,-11); c.lineTo(-13,-10); c.lineTo(-9,-9); c.fill(); break; }
    case 'buho': { const f=Math.sin(t*8); for(const s2 of [-1,1]){ c.save(); c.translate(s2*8,-10); c.rotate(s2*(.3+f*.3)); el(0,0,3.5,7,'#8a6a4a'); c.restore(); } glossy(c,0,-11,9.5,'#a8805a'); for(const s2 of [-1,1]){ c.fillStyle='#a8805a'; c.beginPath(); c.moveTo(s2*4,-19); c.lineTo(s2*7,-24); c.lineTo(s2*8,-17); c.fill(); el(s2*3.5,-13,3.4,3.4,'#fff6d8'); el(s2*3.5,-13,1.6,1.8,'#1a2a4a'); } c.fillStyle='#ffb347'; c.beginPath(); c.moveTo(-1,-10); c.lineTo(1,-7); c.lineTo(3,-10); c.fill(); break; }
    case 'loro': { const f=Math.sin(t*12); c.save(); c.translate(-3,-10); c.rotate(-.4+f*.5); el(-4,0,7,3,'#5ec8f5'); c.restore(); c.fillStyle='#ff6f6f'; c.beginPath(); c.moveTo(-6,-6); c.lineTo(-15,2); c.lineTo(-12,-4); c.fill(); glossy(c,0,-10,8,'#ff5a5a'); glossy(c,6,-15,5.5,'#ffe14d'); c.fillStyle='#3a3a4a'; c.beginPath(); c.moveTo(10,-16); c.quadraticCurveTo(14,-14,11,-11); c.lineTo(9,-14); c.fill(); eyes(7,7,-16); break; }
    case 'delfin': { c.save(); c.rotate(Math.sin(t*3)*.15); const g=c.createLinearGradient(0,-18,0,0); g.addColorStop(0,'#bfe8ff'); g.addColorStop(1,'#3a90d0'); c.fillStyle=g; c.beginPath(); c.ellipse(0,-10,13,6,0,0,7); c.fill(); c.beginPath(); c.moveTo(-1,-15); c.lineTo(-5,-22); c.lineTo(4,-15); c.fill(); c.beginPath(); c.moveTo(-12,-10); c.lineTo(-19,-15+Math.sin(t*8)*2); c.lineTo(-18,-5); c.fill(); c.fillStyle='#e8f8ff'; c.beginPath(); c.ellipse(3,-7,8,2.4,0,0,7); c.fill(); eyes(7,7,-11); c.restore(); break; }
    case 'ballena': { const g=c.createLinearGradient(0,-20,0,0); g.addColorStop(0,'#8ad0ff'); g.addColorStop(1,'#2a60b0'); c.fillStyle=g; c.beginPath(); c.ellipse(0,-10,13,9,0,0,7); c.fill(); c.beginPath(); c.moveTo(-12,-10); c.lineTo(-19,-17+Math.sin(t*4)*2); c.lineTo(-19,-4); c.fill(); el(3,-5,9,3.5,'#e8f8ff'); eyes(6,6,-12); if(Math.sin(t*1.5)>.3){ c.fillStyle='rgba(190,240,255,.9)'; for(let k=0;k<3;k++) el(2+(k-1)*4,-22-((t*20)%6)-k,1.6,1.6,'rgba(190,240,255,.9)'); } break; }
    case 'hada': { const f=Math.sin(t*20); for(const s2 of [-1,1]){ c.globalAlpha=.6; c.fillStyle='#d8f0ff'; c.beginPath(); c.ellipse(s2*7,-14,6,9*(.7+.3*Math.abs(f)),s2*.5,0,7); c.fill(); c.globalAlpha=1; } glossy(c,0,-8,4,'#ff9ad5'); glossy(c,0,-15,5,'#ffe0c8'); c.fillStyle='#ffe14d'; c.beginPath(); c.arc(0,-17,5,Math.PI,0); c.fill(); eyes(-1.5,2,-15); if(c===ctx0&&Math.random()<.3) parts.push({x:x+(Math.random()-.5)*10,y:y-30+alt,vx:0,vy:20,a:.8,r:1.5,k:'destellos',rot:0}); break; }
    case 'slime': { const sq=1+Math.sin(t*(spd>30?10:4))*.1; const g=c.createRadialGradient(-3,-12,1,0,-7,12); g.addColorStop(0,'#fff'); g.addColorStop(.4,'#7af0a0'); g.addColorStop(1,'#20a060'); c.fillStyle=g; c.globalAlpha=.85; c.beginPath(); c.ellipse(0,-7/sq,11*sq,8/sq,0,Math.PI,0); c.lineTo(11*sq,0); c.lineTo(-11*sq,0); c.fill(); c.globalAlpha=1; eyes(-3,3,-8/sq); break; }
    case 'cactus': { c.fillStyle='#e88a5a'; rr(c,-8,-6,16,7,3); c.fill(); for(const [cx,cy,w,h] of [[0,-14,6,10],[-7,-15,3.5,5],[7,-17,3.5,5]]){ const g=c.createLinearGradient(cx-w,0,cx+w,0); g.addColorStop(0,'#8af08a'); g.addColorStop(1,'#2a9a4a'); c.fillStyle=g; c.beginPath(); c.ellipse(cx,cy,w,h,0,0,7); c.fill(); } eyes(-2,2,-15); el(0,-22,2.5,2,'#ff9ad5'); break; }
    case 'seta': { c.fillStyle='#fff6e8'; rr(c,-5,-10,10,10,4); c.fill(); const g=c.createRadialGradient(-3,-17,1,0,-12,12); g.addColorStop(0,'#fff'); g.addColorStop(.3,'#ff6f6f'); g.addColorStop(1,'#c02a2a'); c.fillStyle=g; c.beginPath(); c.ellipse(0,-11,12,9,0,Math.PI,0); c.fill(); for(const [dx,dy] of [[-5,-15],[4,-16],[0,-12]]) el(dx,dy,2,1.6,'#fff'); eyes(-2,2,-6); break; }
    case 'cangrejo': { const cl=Math.sin(t*6)*.3; for(const s2 of [-1,1]){ c.save(); c.translate(s2*11,-12); c.rotate(s2*cl); el(0,0,4,3.5,'#ff5a4a'); c.restore(); c.strokeStyle='#ff5a4a'; c.lineWidth=2; for(let k=0;k<2;k++){ c.beginPath(); c.moveTo(s2*6,-4); c.lineTo(s2*11,1+k*2); c.stroke(); } } glossy(c,0,-7,9,'#ff6a5a'); for(const s2 of [-1,1]){ c.strokeStyle='#ff6a5a'; c.lineWidth=1.5; c.beginPath(); c.moveTo(s2*3,-12); c.lineTo(s2*4,-17); c.stroke(); el(s2*4,-17,1.8,1.8,'#fff'); el(s2*4,-17,.9,.9,'#1a2a4a'); } break; }
    case 'caballito': { c.save(); c.translate(0,-12); c.rotate(Math.sin(t*2)*.1); c.strokeStyle='#ffb347'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(0,-4); c.quadraticCurveTo(-4,8,2,12); c.quadraticCurveTo(6,14,4,10); c.stroke(); c.lineCap='butt'; glossy(c,1,-6,6,'#ffb347'); c.fillStyle='#ffb347'; c.beginPath(); c.ellipse(6,-7,4,2,.2,0,7); c.fill(); c.fillStyle='#ff8a3a'; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(-4,-8+k*4); c.lineTo(-8,-6+k*4); c.lineTo(-4,-5+k*4); c.fill(); } eyes(2,2,-8); c.restore(); break; }
    case 'koala': { for(const s2 of [-1,1]){ glossy(c,s2*9,-17,5,'#b8c0c8'); el(s2*9,-17,2.6,2.6,'#ffd0e0'); } glossy(c,0,-11,9.5,'#c8d0d8'); c.fillStyle='#3a3a4a'; c.beginPath(); c.ellipse(1,-9,2.4,3.2,0,0,7); c.fill(); eyes(-3,5,-13); break; }
    case 'erizo': { c.fillStyle='#8a6a4a'; c.beginPath(); for(let k=0;k<12;k++){ const a=Math.PI+k*Math.PI/11, r=k%2?9:14; c.lineTo(-2+Math.cos(a)*r,-6+Math.sin(a)*r); } c.lineTo(10,-4); c.fill(); glossy(c,5,-7,6,'#f0d0a8'); el(11,-7,1.4,1.2,'#1a2a4a'); eyes(6,6,-9); break; }
    case 'dino': { c.strokeStyle='#6ad86a'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(-6,-6); c.quadraticCurveTo(-14,-4,-17,-10+Math.sin(t*5)*2); c.stroke(); c.lineCap='butt'; glossy(c,-1,-9,8,'#6ad86a'); glossy(c,6,-17,6.5,'#6ad86a'); c.fillStyle='#ffe14d'; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(-6+k*4,-15-k*2); c.lineTo(-4+k*4,-20-k*2); c.lineTo(-2+k*4,-15-k*2); c.fill(); } eyes(8,8,-19); c.strokeStyle='#2a6a3a'; c.lineWidth=1; c.beginPath(); c.moveTo(7,-14); c.lineTo(12,-15); c.stroke(); for(const fx of [-4,3]) el(fx,0,2.6,2,'#4ab04a'); break; }
    case 'ovni': { c.globalAlpha=.25+.15*Math.sin(t*6); c.fillStyle='#bfffe0'; c.beginPath(); c.moveTo(-6,-6); c.lineTo(6,-6); c.lineTo(10,30); c.lineTo(-10,30); c.fill(); c.globalAlpha=1; const g=c.createLinearGradient(0,-16,0,-4); g.addColorStop(0,'#fff'); g.addColorStop(1,'#9aa8c0'); c.fillStyle=g; c.beginPath(); c.ellipse(0,-8,14,4.5,0,0,7); c.fill(); const d=c.createRadialGradient(-2,-15,1,0,-12,7); d.addColorStop(0,'#fff'); d.addColorStop(1,'rgba(120,240,160,.7)'); c.fillStyle=d; c.beginPath(); c.arc(0,-11,6.5,Math.PI,0); c.fill(); el(0,-12,2.5,2.5,'#5fd35f'); for(let k=-1;k<=1;k++) el(k*8,-7,1.4,1.4,Math.sin(t*8+k)>0?'#ffe14d':'#ff6fa8'); break; }
    case 'gotita': { const g=c.createRadialGradient(-3,-10,1,0,-7,11); g.addColorStop(0,'#fff'); g.addColorStop(.5,'#8ad8ff'); g.addColorStop(1,'#2a90e0'); c.fillStyle=g; c.beginPath(); c.moveTo(0,-22); c.quadraticCurveTo(10,-8,8,-4); c.arc(0,-5,8,0,Math.PI); c.quadraticCurveTo(-10,-8,0,-22); c.fill(); el(-3,-11,2,3,'rgba(255,255,255,.85)'); eyes(-2,3,-6); break; }
    case 'cerdito': { glossy(c,0,-9,9.5,'#ffb8c8'); for(const s2 of [-1,1]){ c.fillStyle='#ff9ab0'; c.beginPath(); c.moveTo(s2*4,-17); c.lineTo(s2*9,-21); c.lineTo(s2*8,-14); c.fill(); } el(4,-7,4,3,'#ff9ab0'); el(3,-7,.9,1.2,'#c0506a'); el(5.4,-7,.9,1.2,'#c0506a'); eyes(-2,5,-12); c.strokeStyle='#ff9ab0'; c.lineWidth=1.5; c.beginPath(); c.arc(-11,-8,2.5,0,5); c.stroke(); break; }
    case 'fenix': { const f=Math.sin(t*10); for(const s2 of [-1,1]){ c.save(); c.translate(-1,-12); c.rotate(s2>0?-.4-f*.5:.4+f*.5); const g=c.createLinearGradient(0,0,-14*s2,-10); g.addColorStop(0,'#ffe14d'); g.addColorStop(1,'#ff4a2a'); c.fillStyle=g; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-10*s2,-14,-16*s2,-6); c.quadraticCurveTo(-8*s2,-2,0,0); c.fill(); c.restore(); } c.fillStyle='#ff6a2a'; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(-6,-8); c.quadraticCurveTo(-14-k*2,-4+k*3,-18-k,4+k*2+Math.sin(t*6+k)*2); c.lineTo(-6,-6); c.fill(); } glossy(c,0,-10,7,'#ffb347'); glossy(c,6,-15,5,'#ffe14d'); c.fillStyle='#ff4a2a'; c.beginPath(); c.moveTo(5,-19); c.lineTo(4,-25); c.lineTo(8,-20); c.fill(); eyes(7,7,-16); if(c===ctx0&&Math.random()<.3) parts.push({x:x-10*face,y:y-20+alt,vx:(Math.random()-.5)*20,vy:-20,a:.8,r:2,k:'lavapt',rot:0}); break; }
    case 'tortuga': { const g=c.createRadialGradient(-3,-12,1,0,-8,12); g.addColorStop(0,'#eaffd8'); g.addColorStop(.5,'#6ad86a'); g.addColorStop(1,'#2a9a4a'); glossy(c,11,-8,4.5,'#a8f05a'); for(const fx of [-7,6]) el(fx,-1+(spd>30?Math.sin(t*12+fx)*1.5:0),3,2,'#a8f05a'); c.fillStyle=g; c.beginPath(); c.ellipse(0,-7,11,8,0,Math.PI,0); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1; c.beginPath(); c.arc(0,-7,5,Math.PI,0); c.stroke(); el(12,-9,1,1,'#1a2a4a'); break; }
  }
  c.restore(); ctx=prev;
}
/* ---------- auras ---------- */
function drawAura(c,o,t,layer){
  const A=o.aura; if(!A||A==='nada') return; const col=o.acc||'#5ec8f5';
  if(A==='brillo'&&layer==='back'){ const g=c.createRadialGradient(0,-26,10,0,-26,48); g.addColorStop(0,hexA(shade(col,.5),.0)); g.addColorStop(.6,hexA(col,.25+.12*Math.sin(t*3))); g.addColorStop(1,hexA(col,0)); c.fillStyle=g; c.beginPath(); c.arc(0,-26,48,0,7); c.fill(); return; }
  if(A==='arcoiris'&&layer==='back'){ const cols=['#ff6f6f','#ffb347','#ffe14d','#5fd35f','#5ec8f5','#c78bff']; for(let k=0;k<12;k++){ c.strokeStyle=cols[(k+Math.floor(t*6))%6]; c.globalAlpha=.7; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,30,9,0,k*Math.PI/6,(k+1)*Math.PI/6); c.stroke(); } c.globalAlpha=1; return; }
  if(A==='nieve'&&layer==='front'){ for(let k=0;k<10;k++){ const x=-30+hash(k)*60, y=-74+((t*18+hash(k*3)*80)%80); c.globalAlpha=.85; el(x+Math.sin(t*2+k)*3,y,1.8,1.8,'#fff'); } c.globalAlpha=1; return; }
  if(A==='electrico'&&layer==='front'){ const s=Math.floor(t*12); c.strokeStyle='#bff4ff'; c.lineWidth=1.8; c.shadowColor='#5ec8f5'; c.shadowBlur=6; for(let k=0;k<3;k++){ const a=hash(s*3+k)*6.28, r=26; let x=Math.cos(a)*r, y=-26+Math.sin(a)*r*.9; c.beginPath(); c.moveTo(x,y); for(let j=0;j<3;j++){ x+=(hash(s+k*7+j)-.5)*14; y+=(hash(s*2+k+j*3)-.5)*14; c.lineTo(x,y); } c.stroke(); } c.shadowBlur=0; return; }
  if(A==='oscura'&&layer==='back'){ for(let k=0;k<7;k++){ const a=k/7*Math.PI*2, ph=(t*1.2+k*.3)%1, x=Math.cos(a)*22, y=-6-ph*50; c.globalAlpha=(1-ph)*.6; c.fillStyle=k%2?'#5a1030':'#8a2aff'; c.beginPath(); c.ellipse(x*(1-ph*.4),y,7*(1-ph*.5),11*(1-ph*.5),0,0,7); c.fill(); } c.globalAlpha=1; return; }
  if(A==='fuego'&&layer==='back'){ for(let k=0;k<8;k++){ const ph=(t*1.6+k/8)%1, x=Math.sin(k*2.3)*20; c.globalAlpha=(1-ph)*.7; c.fillStyle=ph<.4?'#ffe14d':ph<.7?'#ff8a3c':'#e0403a'; c.beginPath(); c.ellipse(x*(1-ph*.3),-4-ph*56,8*(1-ph*.6),12*(1-ph*.6),0,0,7); c.fill(); } c.globalAlpha=1; return; }
  const ORB={burbujas:5,estrellas:4,corazones:4,mariposas:3,hojas:5,notas:3,petalos:6,perlas:6,planetas:3,peces:3};
  const n=ORB[A]; if(!n) return;
  for(let k=0;k<n;k++){ const a=t*1.5+k*Math.PI*2/n, x=Math.cos(a)*32, y=-30+Math.sin(a)*11+Math.sin(t*2+k)*3, fr=Math.sin(a)>0; if((layer==='front')!==fr) continue;
    switch(A){
      case 'burbujas': c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=1.3; c.beginPath(); c.arc(x,y,3.5+k%2,0,7); c.stroke(); el(x-1.2,y-1.4,1.2,.7,'#fff'); break;
      case 'estrellas': c.fillStyle='#ffe14d'; star(c,x,y,4.5); c.fill(); break;
      case 'corazones': c.fillStyle='#ff6fa8'; heart(c,x,y,3.6); c.fill(); break;
      case 'mariposas': drawBF(x,y,col,k*2,.55,Math.cos(a)<0); break;
      case 'hojas': c.save(); c.translate(x,y); c.rotate(a*2); el(0,0,4.5,2,'#6ad86a'); c.restore(); break;
      case 'notas': c.fillStyle=col; c.font='900 11px Nunito'; c.fillText('♪',x-3,y+4); break;
      case 'petalos': c.save(); c.translate(x,y); c.rotate(a*3); el(0,0,3.5,2,'#ffc0dc'); c.restore(); break;
      case 'perlas': glossy(c,x,y,2.6,'#f4f8ff'); break;
      case 'planetas': glossy(c,x,y,4,['#ff9ad5','#5ec8f5','#ffe14d'][k]); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=1; c.beginPath(); c.ellipse(x,y,7,2,-.3,0,7); c.stroke(); break;
      case 'peces': { c.save(); c.translate(x,y); c.scale(Math.sin(a+Math.PI/2)>0?-1:1,1); c.fillStyle=['#ff9a3c','#5ec8f5','#ffe14d'][k]; c.beginPath(); c.ellipse(0,0,5,3.2,0,0,7); c.fill(); c.beginPath(); c.moveTo(-4,0); c.lineTo(-8,-3); c.lineTo(-8,3); c.fill(); c.restore(); break; }
    } }
}


/* ----- 💸 cosméticos: entre 100 y 300 perlas más caros ----- */
function cosExtra(key,val){ let h=0; const s=String(key)+':'+String(val); for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0; return 100+(h%21)*10; }
priceOf=(function(o){ return function(key,val){ const p=o(key,val); if(!(p>0)||p>=99999) return p; return p+cosExtra(key,val); }; })(priceOf);
COL_PRICE+=200;


/* =========================================================
   👕 VESTIDOR: un color para cada apartado y hasta 3 dibujos, gorros, cuellos, caras y auras
   ========================================================= */
const CHX_SLOT={pattern2:'pattern',pattern3:'pattern',head2:'head',head3:'head',neck2:'neck',neck3:'neck',face2:'face',face3:'face',aura2:'aura',aura3:'aura'};
const CHX_FIELD={head:'acc',back:'acc',aura:'acc',neck:'cloth',face:'cloth',hand:'cloth',pattern:'body2'};
const CHX_NONE={pattern:'liso'}; const chxNone=b=>CHX_NONE[b]||'nada';
Object.assign(COLKEYS,{headC:'Color del gorro 1',head2C:'Color del gorro 2',head3C:'Color del gorro 3',backC:'Color de la espalda',neckC:'Color del cuello 1',neck2C:'Color del cuello 2',neck3C:'Color del cuello 3',handC:'Color de lo de la mano',faceC:'Color del accesorio de cara 1',face2C:'Color del accesorio de cara 2',face3C:'Color del accesorio de cara 3',auraC:'Color del aura 1',aura2C:'Color del aura 2',aura3C:'Color del aura 3',pattern2C:'Color del dibujo 2',pattern3C:'Color del dibujo 3'});
COLKEYS.body2='Color del dibujo 1';
const CHX_COLS=['headC','head2C','head3C','backC','neckC','neck2C','neck3C','handC','faceC','face2C','face3C','auraC','aura2C','aura3C','pattern2C','pattern3C'];
try{ for(const k of [...Object.keys(CHX_SLOT),...CHX_COLS]) if(!OUTFIT_KEYS.includes(k)) OUTFIT_KEYS.push(k); }catch(e){}
// para los demás jugadores (multijugador)
cleanCh=(function(o){ return function(c){ const r=o.apply(this,arguments); try{ if(c&&typeof c==='object'){ for(const k in CHX_SLOT){ const v=c[k]; if(typeof v==='string'&&OPTS[CHX_SLOT[k]].some(x=>x[0]===v)) r[k]=v; } for(const k of CHX_COLS){ const v=c[k]; if(typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)) r[k]=v; } } }catch(e){} return r; }; })(cleanCh);
// versión del personaje para cada hueco (1, 2 o 3) con su propio color
function chxSlot(o,base,i){ const k=i===1?base:base+i; const v=o[k]; if(i>1&&(!v||v===chxNone(base))) return null; const col=o[k+'C']; const f=CHX_FIELD[base];
  if(i===1&&(!col||base==='pattern')) return o; const r=Object.assign({},o); if(i>1) r[base]=v; if(col&&f) r[f]=col; return r; }
function chxWrap(name,base,multi){ const o=window[name]; if(typeof o!=='function') return; const fn=function(c,ch){ const o=fn.__inner; const a=[...arguments]; a[1]=chxSlot(ch,base,1); const res=o.apply(this,a); if(multi){ for(let i=2;i<=3;i++){ const r=chxSlot(ch,base,i); if(r){ const b=[...arguments]; b[1]=r; try{ o.apply(this,b); }catch(e){} } } } return res; }; fn.__inner=o; window[name]=fn; return fn; }
drawPattern=chxWrap('drawPattern','pattern',true)||drawPattern;
drawHead=chxWrap('drawHead','head',true)||drawHead;
drawHelmet=chxWrap('drawHelmet','head',true)||drawHelmet;
drawNeck=chxWrap('drawNeck','neck',true)||drawNeck;
drawFaceAcc=chxWrap('drawFaceAcc','face',true)||drawFaceAcc;
drawAura=chxWrap('drawAura','aura',true)||drawAura;
drawBack=chxWrap('drawBack','back',false)||drawBack;
drawBackFront=chxWrap('drawBackFront','back',false)||drawBackFront;
drawHandItem=chxWrap('drawHandItem','hand',false)||drawHandItem;
// al ponerte algo nuevo de colección, su color va a su apartado
cxEquipCol=(function(o){ return function(cat,val){ o.apply(this,arguments); try{ const d=CXV[val]; if(d&&d.pal&&({head:1,back:1,face:1,neck:1,hand:1})[cat]) CH[cat+'C']=d.pal[0]; }catch(e){} }; })(cxEquipCol);
// pestañas nuevas
(function(){ const T=(n,L)=>{ const i=TABS.findIndex(x=>x[0]===n); if(i>=0) TABS[i][1]=L; };
  T('Cuerpo',[['opt','shape','Forma'],['col','body'],['opt','pattern','🎨 Dibujo 1',1],['col','body2','',1],['optx','pattern2','🎨 Dibujo 2 (se pone encima)',2],['col','pattern2C','',2],['optx','pattern3','🎨 Dibujo 3 (se pone encima)',3],['col','pattern3C','',3]]);
  T('Cara',[['opt','eyes','Ojos'],['col','eyeC'],['opt','mouth','Boca'],['opt','cheeks','Mejillas'],['opt','face','😎 Accesorio de cara 1',1],['col','faceC','',1],['optx','face2','😎 Accesorio de cara 2',2],['col','face2C','',2],['optx','face3','😎 Accesorio de cara 3',3],['col','face3C','',3]]);
  T('Cabeza',[['opt','head','🎩 Gorro / accesorio 1',1],['col','headC','',1],['optx','head2','🎩 Gorro / accesorio 2',2],['col','head2C','',2],['optx','head3','🎩 Gorro / accesorio 3',3],['col','head3C','',3]]);
  T('Ropa',[['opt','neck','🧣 Cuello 1',1],['col','neckC','',1],['optx','neck2','🧣 Cuello 2',2],['col','neck2C','',2],['optx','neck3','🧣 Cuello 3',3],['col','neck3C','',3],['opt','hand','✋ En la mano'],['col','handC']]);
  T('Espalda',[['opt','back','Espalda'],['col','backC']]);
  T('Extras',[['opt','pet','Mascota'],['opt','aura','✨ Aura 1',1],['col','auraC','',1],['optx','aura2','✨ Aura 2',2],['col','aura2C','',2],['optx','aura3','✨ Aura 3',3],['col','aura3C','',3]]); })();
// color actual de un apartado (si no tiene propio, el de antes)
function chxCur(key){ if(CH[key]) return CH[key]; const m=/^(head|back|neck|hand|face|aura|pattern)\d?C$/.exec(key); if(m) return CH[CHX_FIELD[m[1]]]; return CH[key]; }
buildOpts=function(){ const box=$('optBox'); box.innerHTML=''; if(TABS[tab][1][0][0]==='outfits'){ buildOutfits(box); return; }
  const L=TABS[tab][1], hasS=L.some(x=>x[3]>1); window.__chxS=window.__chxS||{}; const cs=window.__chxS[tab]||1;
  if(hasS){ const row=el2('div',{className:'chxSlots'}); row.appendChild(el2('b',{textContent:'Huecos:'})); for(const n of [1,2,3]){ const it=L.find(x=>x[3]===n&&x[0]!=='col'); const v=it?(CH[it[1]]||''):''; const base=it?(CHX_SLOT[it[1]]||it[1]):''; const nm=(OPTS[base]||[]).find(x=>x[0]===v); row.appendChild(el2('button',{className:'btn small '+(cs===n?'pink':'blue'),textContent:n+' · '+(nm&&v!==chxNone(base)?nm[1]:'vacío'),onclick:()=>{ window.__chxS[tab]=n; buildOpts(); }})); } box.appendChild(row); }
  for(const [kind,key,label,sl] of L){ if(hasS&&sl&&sl!==cs) continue; const sec=document.createElement('div'); sec.className='sec';
    const h=document.createElement('h3'); h.textContent=kind==='col'?COLKEYS[key]:label; sec.appendChild(h); const opts=document.createElement('div'); opts.className='opts'; sec.appendChild(opts);
    if(kind==='col'){ const cur=chxCur(key); for(const col of COLORS){ if(!ownsCol(col)) continue; const s=document.createElement('div'); s.className='sw'+(cur===col?' on':''); s.style.background=col; s.onclick=()=>{ CH[key]=col; saveCH(); buildOpts(); }; opts.appendChild(s); } }
    else if(kind==='optx'){ const base=CHX_SLOT[key], none=chxNone(base), cur=CH[key]||none;
      for(const [val,name] of OPTS[base]){ if(val!==none&&!owns(base,val)) continue; const o=document.createElement('div'); o.className='opt'+(cur===val?' on':''); o.appendChild(optCanvas(base,val)); o.appendChild(document.createTextNode(val===none?'Nada':name)); o.onclick=()=>{ if(val===none) delete CH[key]; else { CH[key]=val; try{ const d=CXV[val]; if(d&&d.pal&&d.pal[0]) CH[key+'C']=d.pal[0]; else if(d&&d.skin&&base==='pattern') CH[key+'C']=d.skin.body2; }catch(e){} } saveCH(); buildOpts(); }; opts.appendChild(o); }
      if(OPTS[base].filter(x=>owns(base,x[0])).length<=1) sec.appendChild(el2('p',{className:'admNote',textContent:'Compra más en la tienda de cosméticos para combinar varios.'})); }
    else { for(const [val,name] of OPTS[key]){ if(!owns(key,val)) continue; const o=document.createElement('div'); o.className='opt'+(CH[key]===val?' on':''); o.appendChild(optCanvas(key,val)); o.appendChild(document.createTextNode(name)); o.onclick=()=>{ CH[key]=val; cxEquipCol(key,val); saveCH(); buildOpts(); }; opts.appendChild(o); } }
    box.appendChild(sec); } };

/* ----- 🛡️ aviso en pantalla cuando eres invulnerable ----- */
(function(){ const b=document.createElement('div'); b.className='glass pill'; b.id='invPill'; b.textContent='🛡️ Invulnerable'; b.hidden=true; b.style.cssText='font-weight:900;color:#a86a00'; const L=$('pHudL'); if(L) L.appendChild(b); else document.body.appendChild(b);
  setInterval(()=>{ try{ b.hidden=!admInvOn(); }catch(e){} },1000); })();


/* =========================================================
   🍓 Caja Huerto Frutas: cosas con forma de fresa de verdad
   ========================================================= */
(function(){
  const FZ={cx_frutas_shape:['body','Cuerpo fresa 🍓 Frutas',['#ff4a5a','#ffd0d8','#3aa83a']],cx_frutas_hair1:['hair','Pelo fresa 🍓 Frutas',['#ff3a4a','#3aa83a','#fff6b0']],cx_frutas_hair1_b:['hairL','Melena fresa 🍓 Frutas ✦',['#ff3a4a','#3aa83a','#fff6b0']],cx_frutas_hair0:['clip','Horquilla fresa 🍓 Frutas',['#ff3a4a','#3aa83a','#fff6b0']],cx_frutas_face_b:['glasses','Gafas fresa 🍓 Frutas ✦',['#ff3a4a','#3aa83a','#fff6b0']],cx_frutas_neck:['scarf','Bufanda 🍓 Frutas',['#e0303a','#3aa83a','#ffe14d']]};
  const OLD={}; for(const k in FZ){ const d=CXV[k]; if(!d) continue; OLD[k]=d.pal[0]; d.fz=FZ[k][0]; d.pal=FZ[k][2]; const o=OPTS[d.cat].find(x=>x[0]===k); if(o) o[1]=FZ[k][1]; for(const cx of CX) for(const it of cx.items) if(it.key===k) it.name=FZ[k][1]; }
  if(CXV.cx_frutas_shape){ OLD.body=CXV.cx_frutas_shape.skin&&CXV.cx_frutas_shape.skin.body; CXV.cx_frutas_shape.skin={body:'#ff4a5a',body2:'#ffd0d8'}; BODY.cx_frutas_shape={hw:24,top:-50}; }
  // lo que ya llevabas puesto pasa a los colores nuevos
  try{ let ch=false; const fix=(slot,key,colK,alt)=>{ if(CH[slot]===key){ for(const k of [colK,alt]) if(k&&CH[k]===OLD[key]){ CH[k]=CXV[key].pal[0]; ch=true; } } };
    fix('neck','cx_frutas_neck','neckC','cloth'); fix('face','cx_frutas_face_b','faceC','cloth'); for(const h of ['cx_frutas_hair1','cx_frutas_hair1_b','cx_frutas_hair0']) fix('hair',h,'hairC');
    if(CH.shape==='cx_frutas_shape'&&CH.body===OLD.body){ CH.body='#ff4a5a'; CH.body2='#ffd0d8'; ch=true; } if(ch) store('ciudadAeroChar',JSON.stringify(CH)); }catch(e){}
})();
function fzBerry(c,x,y,s,col,rot){ c.save(); c.translate(x,y); if(rot) c.rotate(rot); c.scale(s,s); const g=c.createRadialGradient(-3,-6,1,0,-2,11); g.addColorStop(0,shade(col,.45)); g.addColorStop(.6,col); g.addColorStop(1,shade(col,-.3)); c.fillStyle=g; c.beginPath(); c.moveTo(0,9); c.bezierCurveTo(-6,8,-10,0,-9,-5); c.bezierCurveTo(-8,-10,-3,-10,0,-9); c.bezierCurveTo(3,-10,8,-10,9,-5); c.bezierCurveTo(10,0,6,8,0,9); c.fill(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1; c.stroke();
  c.fillStyle='#fff6b0'; for(const [sx,sy] of [[-4,-3],[2,-4],[-1,1],[4,1],[-4,4],[1,5]]){ c.beginPath(); c.ellipse(sx,sy,.8,1.2,0,0,7); c.fill(); }
  c.fillStyle='#3aa83a'; for(let k=-2;k<=2;k++){ c.save(); c.translate(0,-9); c.rotate(k*.55); c.beginPath(); c.ellipse(0,-3,1.8,4,0,0,7); c.fill(); c.restore(); } c.fillStyle='#2a8a2a'; c.fillRect(-.8,-15,1.6,5); el(-3,-4,2,1.2,'rgba(255,255,255,.7)'); c.restore(); }
function fzSeeds(c,pts,col){ c.fillStyle=col||'#fff6b0'; for(const [x,y] of pts){ c.beginPath(); c.ellipse(x,y,1.1,1.7,0,0,7); c.fill(); c.fillStyle='rgba(120,60,0,.25)'; c.beginPath(); c.ellipse(x+.4,y+.6,.6,.9,0,0,7); c.fill(); c.fillStyle=col||'#fff6b0'; } }
function fzLeaves(c,x,y,r,n,col){ c.fillStyle=col||'#3aa83a'; for(let k=0;k<n;k++){ const a=Math.PI+k/(n-1)*Math.PI; c.save(); c.translate(x,y); c.rotate(a+Math.PI/2); c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(r*.45,-r*.5,0,-r); c.quadraticCurveTo(-r*.45,-r*.5,0,0); c.fill(); c.restore(); } }
// cuerpo de fresa
cxBody=(function(o){ return function(c,d){ if(d&&d.fz==='body'){ c.beginPath(); c.moveTo(0,-1); c.bezierCurveTo(-14,-2,-27,-20,-25,-36); c.bezierCurveTo(-24,-48,-12,-52,0,-49); c.bezierCurveTo(12,-52,24,-48,25,-36); c.bezierCurveTo(27,-20,14,-2,0,-1); c.closePath(); return; } return o.apply(this,arguments); }; })(cxBody);
drawPattern=(function(o){ return function(c,ob,t){ const r=o.apply(this,arguments); try{ const d=CXV[ob.shape]; if(d&&d.fz==='body'){ fzSeeds(c,[[-18,-26],[-20,-16],[-13,-9],[-6,-5],[2,-7],[9,-9],[15,-14],[20,-22],[19,-32],[-21,-36],[-10,-16],[6,-17],[0,-12],[-4,-21],[13,-22]]);
    c.fillStyle='#3aa83a'; c.beginPath(); c.moveTo(-30,-60); c.lineTo(30,-60); c.lineTo(30,-46); for(let k=8;k>=0;k--){ const x=-26+k*52/8; c.lineTo(x,k%2?-47:-41); } c.lineTo(-30,-46); c.closePath(); c.fill(); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-18,-50,20,1.6); } }catch(e){} return r; }; })(drawPattern);
drawHairBack=(function(o){ return function(c,ob,t){ try{ const d=CXV[ob.shape]; if(d&&d.fz==='body'){ c.save(); c.strokeStyle='#2a8a2a'; c.lineWidth=3.5; c.lineCap='round'; c.beginPath(); c.moveTo(0,-46); c.quadraticCurveTo(1,-54,5,-58); c.stroke(); c.restore(); } }catch(e){} return o.apply(this,arguments); }; })(drawHairBack);
// pelo de fresa, melena de fresa y horquilla
cxHairBack=(function(o){ return function(c,ob,t,d){ if(d&&(d.fz==='hair'||d.fz==='hairL')){ const top=BODY[ob.shape].top, hw=BODY[ob.shape].hw, hc=d.pal[0]; c.fillStyle=cxGrad(c,hc,top-14,top+40); c.beginPath(); c.ellipse(0,top+12,hw+5,20,0,Math.PI,0); c.lineTo(hw+5,top+12);
      if(d.fz==='hairL'){ c.lineTo(hw+7,-10); c.quadraticCurveTo(hw,-2,hw-6,-8); c.lineTo(-hw+6,-8); c.quadraticCurveTo(-hw,-2,-hw-7,-10); } else { c.quadraticCurveTo(hw+4,top+28,hw-4,top+30); c.lineTo(-hw+4,top+30); c.quadraticCurveTo(-hw-4,top+28,-hw-5,top+12); }
      c.closePath(); c.fill(); if(d.fz==='hairL') fzSeeds(c,[[-hw-2,top+30],[-hw,top+44],[hw+2,top+32],[hw,top+46],[-hw-3,-14],[hw+3,-16]]); return; }
    if(d&&d.fz==='clip') return; return o.apply(this,arguments); }; })(cxHairBack);
cxHairFront=(function(o){ return function(c,ob,t,d){ const top=BODY[ob.shape].top, hw=BODY[ob.shape].hw;
    if(d&&(d.fz==='hair'||d.fz==='hairL')){ const hc=d.pal[0], b=top+13; c.save(); bodyPath(c,ob.shape); c.clip(); c.fillStyle=cxGrad(c,hc,top-8,b+6); c.beginPath(); c.moveTo(-hw-6,top-20); c.lineTo(hw+6,top-20); c.lineTo(hw+6,b+2); const n=5; for(let k=n;k>0;k--){ const x1=-hw-6+k*(2*hw+12)/n, x0=-hw-6+(k-1)*(2*hw+12)/n; c.quadraticCurveTo((x0+x1)/2,b+8,x0,b+1); } c.closePath(); c.fill();
      fzSeeds(c,[[-hw+6,top+6],[-8,top+4],[3,top+8],[12,top+3],[hw-6,top+8],[-14,top+11],[8,top+12]]); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=2; c.beginPath(); c.arc(-4,top+16,hw*.75,-2.4,-1.5); c.stroke(); c.restore();
      fzLeaves(c,0,top+1,11,6,d.pal[1]); c.fillStyle=shade(d.pal[1],-.2); c.save(); c.translate(0,top-2); c.rotate(.25); rr(c,-1.6,-9,3.2,9,1.6); c.fill(); c.restore(); return; }
    if(d&&d.fz==='clip'){ fzBerry(c,hw-7,top+9,.8,'#ff3a4a',.6); c.fillStyle='#ffffff'; c.save(); c.translate(hw-7,top+9); c.rotate(.6); rr(c,-10,-1.2,6,2.4,1.2); c.fill(); c.restore(); return; }
    return o.apply(this,arguments); }; })(cxHairFront);
// gafas con forma de fresa
cxFace=(function(o){ return function(c,ob,t,d){ if(d&&d.fz==='glasses'){ const y=-30, xs=[-7,11], a=d.pal[0];
    for(const x of xs){ c.save(); c.translate(x,y); c.beginPath(); c.moveTo(0,7.5); c.bezierCurveTo(-5,7,-8.5,1,-7.5,-3.5); c.bezierCurveTo(-7,-7,-2.5,-7.5,0,-6.5); c.bezierCurveTo(2.5,-7.5,7,-7,7.5,-3.5); c.bezierCurveTo(8.5,1,5,7,0,7.5); c.closePath(); c.fillStyle='rgba(255,90,110,.28)'; c.fill(); c.strokeStyle=a; c.lineWidth=2.2; c.stroke();
      c.fillStyle='#fff6b0'; for(const [sx,sy] of [[-6.5,0],[6.5,0],[-3.5,5.5],[3.5,5.5]]){ c.beginPath(); c.arc(sx,sy,.7,0,7); c.fill(); } el(-2.5,-3,1.8,1.1,'rgba(255,255,255,.9)');
      c.fillStyle=d.pal[1]; for(let k=-1;k<=1;k++){ c.save(); c.translate(0,-6.5); c.rotate(k*.7); c.beginPath(); c.ellipse(0,-2.2,1.4,3,0,0,7); c.fill(); c.restore(); } c.restore(); }
    c.strokeStyle=a; c.lineWidth=1.8; c.beginPath(); c.moveTo(.5,y-2); c.quadraticCurveTo(2,y-4,3.5,y-2); c.stroke(); c.beginPath(); c.moveTo(-14.5,y-3); c.lineTo(-18,y-4); c.moveTo(18.5,y-3); c.lineTo(22,y-4); c.stroke(); return; }
  return o.apply(this,arguments); }; })(cxFace);

// bufanda de rayas rojas y verdes
cxNeck=(function(o){ return function(c,ob,t,d){ if(d&&d.fz==='scarf'){ const hw=hw0(ob), y=-9, a=d.pal[0], b=d.pal[1]; c.save(); c.beginPath(); c.ellipse(0,y,hw*.9,5.8,0,0,7); c.moveTo(-13,y); c.lineTo(-3,y); c.lineTo(-3,y+17); c.quadraticCurveTo(-3,y+19,-5,y+19); c.lineTo(-11,y+19); c.quadraticCurveTo(-13,y+19,-13,y+17); c.closePath(); c.clip(); for(let x=-hw-2;x<hw+2;x+=6){ c.fillStyle=(Math.round((x+hw+2)/6)%2)?b:a; c.fillRect(x,y-7,6,30); } c.globalAlpha=.25; c.fillStyle='#fff'; c.fillRect(-hw,y-6,hw*2,3); c.globalAlpha=1; c.restore();
    c.fillStyle=a; c.fillRect(-13,y+15,10,2.5); c.fillStyle=b; c.fillRect(-13,y+11,10,2.5); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1; c.beginPath(); c.ellipse(0,y,hw*.9,5.8,0,0,7); c.stroke(); fzBerry(c,-8,y+3,.32,'#ff3a4a',0); return; }
  return o.apply(this,arguments); }; })(cxNeck);


/* =========================================================
   🎁 Cajas temáticas: cuerpos y gorros que encajan con cada caja
   ========================================================= */
const TH_BODY={
  dulces:{n:'Cuerpo cupcake',skin:{body:'#ffd0e8',body2:'#ff6fa8'},hw:25,top:-52,
    path(c){ c.moveTo(-17,0); c.lineTo(17,0); c.lineTo(24,-19); c.bezierCurveTo(31,-26,28,-46,0,-52); c.bezierCurveTo(-28,-46,-31,-26,-24,-19); c.closePath(); },
    deco(c,o,t){ c.fillStyle='#d8a878'; c.beginPath(); c.moveTo(-30,-19); c.lineTo(30,-19); c.lineTo(30,4); c.lineTo(-30,4); c.fill(); c.strokeStyle='#b8865a'; c.lineWidth=1.6; for(let x=-20;x<=20;x+=6){ c.beginPath(); c.moveTo(x*0.75,0); c.lineTo(x,-19); c.stroke(); }
      c.fillStyle=o.body; c.beginPath(); c.moveTo(-30,-24); for(let k=0;k<=10;k++){ const x=-30+k*6; c.quadraticCurveTo(x-3,-14,x,-21); } c.lineTo(30,-30); c.lineTo(-30,-30); c.fill();
      const sp=['#5ec8f5','#ffe14d','#5fd35f','#c78bff','#ffffff']; [[-18,-42],[-8,-47],[6,-46],[17,-41],[-21,-33],[21,-32],[-13,-38],[13,-37]].forEach(([x,y],i)=>{ c.save(); c.translate(x,y); c.rotate(i*1.3); c.fillStyle=sp[i%5]; rr(c,-2.5,-1,5,2,1); c.fill(); c.restore(); }); },
    out(c){ glossy(c,0,-55,5,'#e0203a'); c.strokeStyle='#2a8a2a'; c.lineWidth=1.6; c.beginPath(); c.moveTo(0,-59); c.quadraticCurveTo(3,-64,6,-65); c.stroke(); } },
  oceano:{n:'Cuerpo pez payaso',skin:{body:'#ff8a3a',body2:'#ffffff'},hw:24,top:-50,
    path(c){ c.ellipse(0,-25,24,25,0,0,7); },
    deco(c,o,t){ for(const x of [-15,17]){ c.fillStyle='#1a1a2a'; c.fillRect(x-4.5,-60,9,70); c.fillStyle=o.body2; c.fillRect(x-3,-60,6,70); } c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=1.2; for(let y=-8;y>-14;y-=6) for(let x=-6;x<=8;x+=7){ c.beginPath(); c.arc(x,y,3.5,0,Math.PI); c.stroke(); } },
    out(c,o,t){ const w=Math.sin(t*6)*.15; c.save(); c.translate(-22,-24); c.rotate(w); c.fillStyle=o.body; c.beginPath(); c.moveTo(0,0); c.lineTo(-16,-12); c.quadraticCurveTo(-10,0,-16,12); c.closePath(); c.fill(); c.fillStyle='#1a1a2a'; c.fillRect(-16,-12,2.5,24); c.restore();
      c.fillStyle=o.body; c.beginPath(); c.moveTo(-10,-46); c.quadraticCurveTo(0,-62,12,-47); c.closePath(); c.fill(); } },
  mariposas:{n:'Cuerpo flor',skin:{body:'#ffe14d',body2:'#ffb347'},hw:24,top:-50,
    path(c){ c.arc(0,-25,23,0,7); },
    deco(c,o){ c.fillStyle='rgba(255,180,60,.35)'; for(const [x,y] of [[-14,-12],[-6,-8],[4,-9],[13,-13],[-18,-20],[18,-21]]){ c.beginPath(); c.arc(x,y,1.4,0,7); c.fill(); } },
    out(c,o,t){ const cols=['#ff9ad5','#c78bff','#5ec8f5']; for(let k=0;k<10;k++){ const a=k/10*Math.PI*2+Math.sin(t*1.5)*.04; c.save(); c.translate(0,-25); c.rotate(a); const g=c.createLinearGradient(0,-20,0,-36); g.addColorStop(0,'#ffffff'); g.addColorStop(1,cols[k%3]); c.fillStyle=g; c.beginPath(); c.ellipse(0,-27,7.5,12,0,0,7); c.fill(); c.restore(); } } },
  musica:{n:'Cuerpo altavoz',skin:{body:'#8a7bff',body2:'#2a2f45'},hw:24,top:-52,
    path(c){ rr(c,-23,-52,46,52,12); },
    deco(c,o,t){ const p=1+Math.max(0,Math.sin(t*8))*.08; c.fillStyle='#3a3f55'; c.beginPath(); c.arc(0,-9,9*p,0,7); c.fill(); c.fillStyle='#6a6f85'; c.beginPath(); c.arc(0,-9,5.5*p,0,7); c.fill(); c.fillStyle='#2a2f45'; c.beginPath(); c.arc(0,-9,2.4,0,7); c.fill(); el(-2,-12,2,1.2,'rgba(255,255,255,.6)');
      c.fillStyle='rgba(255,255,255,.25)'; for(const x of [-17,17]) for(let y=-44;y<-12;y+=5){ c.beginPath(); c.arc(x,y,1.2,0,7); c.fill(); } },
    out(c,o,t){ c.fillStyle='#ff6fa8'; c.font='bold 12px serif'; c.textAlign='center'; for(let k=0;k<2;k++){ const ph=(t*.7+k*.5)%1; c.globalAlpha=1-ph; c.fillText(k?'♪':'♫',(k?-30:30)+Math.sin(t*3+k)*3,-30-ph*26); } c.globalAlpha=1; c.textAlign='left'; } },
  navidad:{n:'Cuerpo bola de Navidad',skin:{body:'#e0403a',body2:'#f0c040'},hw:24,top:-50,
    path(c){ c.arc(0,-25,24,0,7); },
    deco(c,o){ c.strokeStyle=o.body2; c.lineWidth=3; c.beginPath(); for(let x=-26;x<=26;x+=6) c.lineTo(x,(x/6)%2?-10:-15); c.stroke(); c.fillStyle='#ffffff'; for(let x=-20;x<=20;x+=8){ c.beginPath(); c.arc(x,-4,1.6,0,7); c.fill(); } c.globalAlpha=.5; c.fillStyle='#fff'; c.beginPath(); c.ellipse(-12,-40,6,3,-.6,0,7); c.fill(); c.globalAlpha=1; },
    out(c){ c.fillStyle='#d8b030'; rr(c,-7,-54,14,7,2); c.fill(); c.strokeStyle='#d8b030'; c.lineWidth=2; c.beginPath(); c.arc(0,-57,3.5,0,7); c.stroke(); } },
  halloween:{n:'Cuerpo calabaza',skin:{body:'#ff8a1a',body2:'#e0600a'},hw:27,top:-46,
    path(c){ for(let k=0;k<=96;k++){ const a=k/96*Math.PI*2; const r=22*(1+.07*Math.abs(Math.cos(3*a))); const x=Math.cos(a)*r*1.22, y=-23+Math.sin(a)*r; k?c.lineTo(x,y):c.moveTo(x,y); } c.closePath(); },
    deco(c,o){ c.strokeStyle=o.body2; c.lineWidth=2; c.globalAlpha=.6; for(const k of [-14,-5,5,14]){ c.beginPath(); c.moveTo(k*.6,-46); c.quadraticCurveTo(k*1.9,-23,k*.6,0); c.stroke(); } c.globalAlpha=1; },
    out(c){ c.fillStyle='#6a8a2a'; c.beginPath(); c.moveTo(-3,-44); c.lineTo(-2,-53); c.quadraticCurveTo(2,-56,5,-54); c.lineTo(3,-44); c.fill(); c.fillStyle='#5fd35f'; c.beginPath(); c.ellipse(9,-50,6,3,-.4,0,7); c.fill(); } },
  gaming:{n:'Cuerpo píxel',skin:{body:'#3fe0d0',body2:'#ff2bd6'},hw:24,top:-50,
    path(c){ const P=[[-12,-50],[12,-50],[12,-44],[18,-44],[18,-38],[24,-38],[24,-12],[18,-12],[18,-6],[12,-6],[12,0],[-12,0],[-12,-6],[-18,-6],[-18,-12],[-24,-12],[-24,-38],[-18,-38],[-18,-44],[-12,-44]]; P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); },
    deco(c,o,t){ c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(-12,-44,6,6); c.fillRect(-18,-38,6,6); c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(12,-12,6,6); c.fillRect(6,-6,6,6); c.fillStyle=o.body2; const on=Math.floor(t*4)%2; c.fillRect(-18,-10,4,4); if(on) c.fillRect(14,-26,4,4); } },
  robots:{n:'Cuerpo robot',skin:{body:'#9aa8b8',body2:'#ffb347'},hw:23,top:-52,
    path(c){ rr(c,-23,-52,46,52,7); },
    deco(c,o,t){ c.fillStyle='#d8dde5'; for(const [x,y] of [[-19,-48],[19,-48],[-19,-4],[19,-4]]){ c.beginPath(); c.arc(x,y,1.8,0,7); c.fill(); } c.fillStyle='#6a7888'; rr(c,-11,-15,22,11,3); c.fill(); const L=['#ff5a5a','#ffe14d','#5fd35f']; L.forEach((col,i)=>{ c.fillStyle=Math.floor(t*3+i)%3===0?col:shade(col,-.45); c.beginPath(); c.arc(-6+i*6,-9.5,2,0,7); c.fill(); }); c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=1; c.strokeRect(-20,-49,40,49); } },
  nubes:{n:'Cuerpo nube esponjosa',skin:{body:'#ffffff',body2:'#bdf0ff'},hw:26,top:-49,
    path(c){ for(let k=0;k<=120;k++){ const a=k/120*Math.PI*2; const r=21*(.93+.13*Math.abs(Math.cos(4*a))); const x=Math.cos(a)*r*1.18, y=-24+Math.sin(a)*r*(Math.sin(a)>0?.95:1.08); k?c.lineTo(x,y):c.moveTo(x,y); } c.closePath(); },
    deco(c){ ['#ff9a9a','#ffd08a','#fff19a','#a8f0a0','#a0d8ff'].forEach((col,i)=>{ c.strokeStyle=col; c.globalAlpha=.55; c.lineWidth=2; c.beginPath(); c.arc(0,4,22-i*2.4,Math.PI*1.1,Math.PI*1.9); c.stroke(); }); c.globalAlpha=1; } },
  amor:{n:'Cuerpo carta de amor',skin:{body:'#ffe0ec',body2:'#ff4f8f'},hw:24,top:-48,
    path(c){ rr(c,-24,-48,48,48,6); },
    deco(c,o){ c.strokeStyle='rgba(200,80,130,.35)'; c.lineWidth=1.5; c.beginPath(); c.moveTo(-24,-48); c.lineTo(0,-38); c.lineTo(24,-48); c.moveTo(-24,0); c.lineTo(-8,-12); c.moveTo(24,0); c.lineTo(8,-12); c.stroke(); c.fillStyle=o.body2; heart(c,0,-8,6); c.fill(); el(-2,-10,1.6,1,'rgba(255,255,255,.7)'); } },
  dragon:{n:'Cuerpo huevo de dragón',skin:{body:'#2a9d3a',body2:'#f0c040'},hw:23,top:-54,
    path(c){ c.moveTo(0,-54); c.bezierCurveTo(18,-54,25,-24,23,-12); c.bezierCurveTo(21,0,-21,0,-23,-12); c.bezierCurveTo(-25,-24,-18,-54,0,-54); c.closePath(); },
    deco(c,o,t){ c.strokeStyle=o.body2; c.globalAlpha=.55; c.lineWidth=1.4; for(let y=-6;y>-54;y-=7) for(let x=-24+((y/7)%2?3.5:0);x<26;x+=7){ if(y<-17&&y>-40&&x>-14&&x<18) continue; c.beginPath(); c.arc(x,y,3.5,0,Math.PI); c.stroke(); } c.globalAlpha=1; c.strokeStyle='#1a3a1a'; c.lineWidth=1.5; c.beginPath(); c.moveTo(-23,-14); c.lineTo(-17,-18); c.lineTo(-13,-12); c.lineTo(-8,-17); c.stroke(); } },
  gatitos:{n:'Cuerpo gatito',skin:{body:'#ffb347',body2:'#e0862a'},hw:24,top:-48,
    path(c){ c.moveTo(-22,-38); c.lineTo(-21,-57); c.lineTo(-8,-47); c.quadraticCurveTo(0,-49,8,-47); c.lineTo(21,-57); c.lineTo(22,-38); c.arc(0,-25,24,-.57,Math.PI+.57,false); c.closePath(); },
    deco(c,o){ c.fillStyle='#ffb3c8'; for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*19,-53); c.lineTo(s*18,-43); c.lineTo(s*11,-46); c.closePath(); c.fill(); } c.fillStyle=o.body2; for(const x of [-5,0,5]){ c.beginPath(); c.moveTo(x-1.8,-47); c.lineTo(x+1.8,-47); c.lineTo(x,-40); c.fill(); } for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*24,-20); c.lineTo(s*15,-18); c.lineTo(s*24,-15); c.fill(); } c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(0,-10,12,8,0,0,7); c.fill(); } },
  pirata:{n:'Cuerpo barril',skin:{body:'#c8925a',body2:'#8a5a3a'},hw:25,top:-52,
    path(c){ c.moveTo(-18,-52); c.lineTo(18,-52); c.quadraticCurveTo(31,-26,18,0); c.lineTo(-18,0); c.quadraticCurveTo(-31,-26,-18,-52); c.closePath(); },
    deco(c,o){ c.strokeStyle=o.body2; c.lineWidth=1.3; c.globalAlpha=.6; for(const x of [-16,-8,0,8,16]){ c.beginPath(); c.moveTo(x*.75,-52); c.quadraticCurveTo(x*1.15,-26,x*.75,0); c.stroke(); } c.globalAlpha=1; for(const y of [-45,-6]){ c.fillStyle='#7a7f8a'; c.fillRect(-30,y-2.5,60,5); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-30,y-2.5,60,1.3); } } },
  abejas:{n:'Cuerpo abeja',skin:{body:'#ffcc00',body2:'#1a1a1a'},hw:24,top:-51,
    path(c){ c.ellipse(0,-25,24,26,0,0,7); },
    deco(c,o){ c.fillStyle=o.body2; c.fillRect(-30,-18,60,5.5); c.fillRect(-30,-8,60,5.5); c.fillRect(-30,-51,60,5); },
    out(c,o,t){ const f=Math.sin(t*30)*.25; for(const s of [-1,1]){ c.save(); c.translate(s*12,-42); c.rotate(s*(-.5+f)); c.fillStyle='rgba(235,250,255,.8)'; c.strokeStyle='rgba(120,170,200,.8)'; c.lineWidth=1; c.beginPath(); c.ellipse(s*10,-6,11,7,0,0,7); c.fill(); c.stroke(); c.restore(); } } },
  ceinpro:{n:'Cuerpo mochila Ceinpro',skin:{body:'#2a7ae0',body2:'#5fd35f'},hw:24,top:-50,
    path(c){ rr(c,-24,-50,48,50,13); },
    deco(c,o){ c.fillStyle=shade(o.body,-.12); rr(c,-17,-15,34,13,5); c.fill(); c.strokeStyle='#ffe14d'; c.lineWidth=1.6; c.beginPath(); c.moveTo(-15,-11); c.lineTo(15,-11); c.stroke(); c.fillStyle='#ffe14d'; c.fillRect(11,-12.5,3,4); c.fillStyle=o.body2; c.beginPath(); c.arc(0,-6,3.2,0,7); c.fill(); c.fillStyle='#fff'; c.font='900 5px Nunito'; c.textAlign='center'; c.fillText('C',0,-4.2); c.textAlign='left'; c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(-24,-34,4,26); c.fillRect(20,-34,4,26); },
    out(c,o){ c.strokeStyle=shade(o.body,-.25); c.lineWidth=3.5; c.beginPath(); c.moveTo(-8,-48); c.quadraticCurveTo(0,-60,8,-48); c.stroke(); } }
};
const TH_HEAD={
  dulces:['Gorro cupcake','#ff9ad5',(c,o,t,d,top,hw)=>{ const a=d.pal[0], y=top-2; c.fillStyle='#d8a878'; c.beginPath(); c.moveTo(-9,y); c.lineTo(9,y); c.lineTo(11,y-8); c.lineTo(-11,y-8); c.fill(); c.fillStyle=cxGrad(c,a,y-22,y-6); c.beginPath(); c.ellipse(0,y-10,13,5,0,0,7); c.ellipse(0,y-15,9.5,4.5,0,0,7); c.ellipse(0,y-19,6,3.5,0,0,7); c.fill(); glossy(c,0,y-25,3.6,'#e0203a'); el(-4,y-15,2.5,1.3,'rgba(255,255,255,.7)'); }],
  oceano:['Corona de conchas','#ffb8d0',(c,o,t,d,top,hw)=>{ const a=d.pal[0], y=top+3; for(let k=0;k<5;k++){ const x=-hw*.62+k*hw*.31, s=k===2?1.3:.95; c.save(); c.translate(x,y-4*s); c.fillStyle=cxGrad(c,a,-8*s,2); c.beginPath(); c.moveTo(0,3*s); for(let q=0;q<=6;q++){ const an=Math.PI+q*Math.PI/6; c.lineTo(Math.cos(an)*7*s,Math.sin(an)*8*s); } c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=.8; for(let q=1;q<6;q++){ const an=Math.PI+q*Math.PI/6; c.beginPath(); c.moveTo(0,3*s); c.lineTo(Math.cos(an)*6*s,Math.sin(an)*7*s); c.stroke(); } c.restore(); } for(let k=0;k<4;k++) glossy(c,-hw*.47+k*hw*.31,y+1,1.8,'#ffffff'); }],
  mariposas:['Mariposa en la cabeza','#c78bff',(c,o,t,d,top,hw)=>{ const a=d.pal[0], f=Math.abs(Math.sin(t*5)); c.save(); c.translate(hw*.45,top+1); c.rotate(-.35); for(const s of [-1,1]){ c.save(); c.scale(s*(.4+.6*f),1); c.fillStyle=cxGrad(c,a,-12,6); c.beginPath(); c.ellipse(6,-5,7,6,-.4,0,7); c.fill(); c.fillStyle=shade(a,.35); c.beginPath(); c.ellipse(5,4,4.5,3.8,.4,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(7,-6,1.6,0,7); c.fill(); c.restore(); } c.fillStyle='#2a2f45'; rr(c,-1.3,-8,2.6,14,1.3); c.fill(); c.strokeStyle='#2a2f45'; c.lineWidth=.9; c.beginPath(); c.moveTo(0,-8); c.lineTo(-3,-13); c.moveTo(0,-8); c.lineTo(3,-13); c.stroke(); c.restore(); }],
  musica:['Cascos de música','#8a7bff',(c,o,t,d,top,hw)=>{ const a=d.pal[0]; c.strokeStyle=cxGrad(c,a,top-8,top+10); c.lineWidth=4; c.beginPath(); c.arc(0,top+20,hw+1,Math.PI*1.08,Math.PI*1.92); c.stroke(); for(const s of [-1,1]){ c.fillStyle=cxGrad(c,a,top+10,top+30); rr(c,s*(hw+1)-5,top+12,10,15,5); c.fill(); c.fillStyle='#2a2f45'; rr(c,s*(hw+1)-(s>0?5:-1)-0,top+15,4,9,2); c.fill(); } c.fillStyle='#ff6fa8'; c.font='bold 9px serif'; c.textAlign='center'; c.fillText('♪',hw+9,top+8+Math.sin(t*3)*2); c.textAlign='left'; }],
  navidad:['Gorro de Papá Noel','#e0403a',(c,o,t,d,top,hw)=>{ const a=d.pal[0], sw=Math.sin(t*2)*2; c.fillStyle=cxGrad(c,a,top-22,top+4); c.beginPath(); c.moveTo(-hw*.8,top+3); c.quadraticCurveTo(-hw*.3,top-24,hw*.5+sw,top-20); c.quadraticCurveTo(hw*.9+sw,top-14,hw*1.05+sw,top-6); c.quadraticCurveTo(hw*.5,top-12,hw*.8,top+3); c.closePath(); c.fill(); c.fillStyle='#ffffff'; rr(c,-hw*.88,top-1,hw*1.76,7,3.5); c.fill(); glossy(c,hw*1.05+sw,top-6,4.2,'#ffffff'); }],
  halloween:['Sombrero de bruja','#5a2a8a',(c,o,t,d,top,hw)=>{ const a=d.pal[0]; c.fillStyle=shade(a,-.15); c.beginPath(); c.ellipse(0,top+2,hw*1.05,5,0,0,7); c.fill(); c.fillStyle=cxGrad(c,a,top-30,top+2); c.beginPath(); c.moveTo(-hw*.6,top+1); c.lineTo(hw*.6,top+1); c.quadraticCurveTo(hw*.3,top-14,hw*.15,top-22); c.quadraticCurveTo(hw*.5,top-27,hw*.75,top-24); c.quadraticCurveTo(hw*.2,top-34,-hw*.05,top-24); c.quadraticCurveTo(-hw*.3,top-12,-hw*.6,top+1); c.fill(); c.fillStyle='#ff8a1a'; c.fillRect(-hw*.58,top-5,hw*1.16,4.5); c.fillStyle='#ffe14d'; rr(c,-3,top-6,6,6,1); c.fill(); }],
  gaming:['Corona píxel','#3fe0d0',(c,o,t,d,top,hw)=>{ const a=d.pal[0], y=top+1, P=4; const rows=['X.X.X.X','XXXXXXX','XXXXXXX']; rows.forEach((r,i)=>{ for(let j=0;j<r.length;j++) if(r[j]==='X'){ c.fillStyle=(i===0||(j%2&&i===1))?a:shade(a,-.25); c.fillRect(-14+j*P,y-12+i*P,P,P); } }); c.fillStyle='#ff2bd6'; c.fillRect(-2,y-8,P,P); c.fillStyle=Math.floor(t*4)%2?'#ffffff':'#ffe14d'; c.fillRect(-14,y-16,P,P); c.fillRect(10,y-16,P,P); }],
  robots:['Antena robot','#ff5a5a',(c,o,t,d,top,hw)=>{ const a=d.pal[0]; c.strokeStyle='#9aa8b8'; c.lineWidth=1.8; c.beginPath(); c.moveTo(0,top+2); for(let k=0;k<6;k++) c.lineTo(k%2?3:-3,top-2-k*2.5); c.lineTo(0,top-17); c.stroke(); const g=.6+.4*Math.sin(t*6); c.globalAlpha=g; glossy(c,0,top-20,4.5,a); c.globalAlpha=.25*g; c.fillStyle=a; c.beginPath(); c.arc(0,top-20,9,0,7); c.fill(); c.globalAlpha=1; for(const s of [-1,1]){ c.fillStyle='#9aa8b8'; rr(c,s*(hw+1)-3,top+18,6,9,2); c.fill(); c.fillStyle='#6a7888'; c.fillRect(s*(hw+1)-1,top+20,2,5); } }],
  nubes:['Nube de lluvia','#ffffff',(c,o,t,d,top,hw)=>{ const a=d.pal[0], y=top-16+Math.sin(t*2)*2; c.strokeStyle='#5ec8f5'; c.lineWidth=1.5; c.lineCap='round'; for(let k=0;k<4;k++){ const ph=(t*1.5+k*.27)%1, x=-9+k*6; c.globalAlpha=1-ph; c.beginPath(); c.moveTo(x,y+5+ph*12); c.lineTo(x-1,y+8+ph*12); c.stroke(); } c.globalAlpha=1; glossy(c,-7,y,6,a); glossy(c,7,y,6,a); glossy(c,0,y-4,8,a); }],
  amor:['Diadema corazones','#ff4f8f',(c,o,t,d,top,hw)=>{ const a=d.pal[0]; c.strokeStyle='#ff9ad5'; c.lineWidth=3; c.beginPath(); c.arc(0,top+16,hw*.95,-2.6,-.55); c.stroke(); for(const s of [-1,1]){ const b=Math.sin(t*4+s)*2, tx=s*9, ty=top-13+b; c.strokeStyle='#2a2f45'; c.lineWidth=1; c.beginPath(); c.moveTo(s*6,top+1); c.quadraticCurveTo(s*4,top-6,tx,ty); c.stroke(); c.fillStyle=a; heart(c,tx,ty-1,5); c.fill(); el(tx-1.5,ty-3,1.3,.9,'rgba(255,255,255,.8)'); } }],
  dragon:['Cuernos de dragón','#f0c040',(c,o,t,d,top,hw)=>{ const a=d.pal[0]; for(const s of [-1,1]){ c.fillStyle=cxGrad(c,a,top-18,top+6); c.beginPath(); c.moveTo(s*(hw*.35),top+5); c.quadraticCurveTo(s*(hw*.55),top-12,s*(hw*.95),top-18); c.quadraticCurveTo(s*(hw*.65),top-6,s*(hw*.7),top+5); c.closePath(); c.fill(); c.strokeStyle=shade(a,-.3); c.lineWidth=.8; for(let k=1;k<4;k++){ const q=k/4; c.beginPath(); c.moveTo(s*(hw*(.38+q*.3)),top+4-q*14); c.lineTo(s*(hw*(.6+q*.25)),top+4-q*15); c.stroke(); } } c.fillStyle='#e0403a'; for(const x of [-4,0,4]){ c.beginPath(); c.moveTo(x-2.5,top+3); c.lineTo(x,top-4-(x?0:2)); c.lineTo(x+2.5,top+3); c.fill(); } }],
  gatitos:['Orejas de gatito','#ffb347',(c,o,t,d,top,hw)=>{ const a=d.pal[0]; c.strokeStyle=shade(a,-.2); c.lineWidth=2.5; c.beginPath(); c.arc(0,top+16,hw*.95,-2.6,-.55); c.stroke(); for(const s of [-1,1]){ const tw=Math.sin(t*3+s)*.08; c.save(); c.translate(s*hw*.55,top+3); c.rotate(s*.25+tw); c.fillStyle=cxGrad(c,a,-14,2); c.beginPath(); c.moveTo(-7,2); c.lineTo(0,-14); c.lineTo(7,2); c.closePath(); c.fill(); c.fillStyle='#ffb3c8'; c.beginPath(); c.moveTo(-4,1); c.lineTo(0,-9); c.lineTo(4,1); c.fill(); c.restore(); } glossy(c,0,top+3,3,'#f0c040'); }],
  pirata:['Sombrero pirata','#2a2f45',(c,o,t,d,top,hw)=>{ const a=d.pal[0]; c.fillStyle=cxGrad(c,a,top-20,top+4); c.beginPath(); c.moveTo(-hw*1.05,top+1); c.quadraticCurveTo(-hw*.7,top-6,-hw*.55,top-16); c.quadraticCurveTo(0,top-26,hw*.55,top-16); c.quadraticCurveTo(hw*.7,top-6,hw*1.05,top+1); c.quadraticCurveTo(0,top-4,-hw*1.05,top+1); c.fill(); c.strokeStyle='#f0c040'; c.lineWidth=1.5; c.beginPath(); c.moveTo(-hw*.95,top); c.quadraticCurveTo(0,top-5,hw*.95,top); c.stroke(); c.fillStyle='#ffffff'; c.beginPath(); c.arc(0,top-12,3.6,0,7); c.fill(); c.fillRect(-2.2,top-10,4.4,3); c.fillStyle=a; c.fillRect(-2,top-13,1.4,1.4); c.fillRect(.6,top-13,1.4,1.4); c.strokeStyle='#fff'; c.lineWidth=1.2; c.beginPath(); c.moveTo(-6,top-4); c.lineTo(6,top-9); c.moveTo(6,top-4); c.lineTo(-6,top-9); c.stroke(); }],
  abejas:['Antenas de abeja','#1a1a1a',(c,o,t,d,top,hw)=>{ const a=d.pal[0]; c.strokeStyle='#1a1a1a'; c.lineWidth=2.5; c.beginPath(); c.arc(0,top+16,hw*.95,-2.6,-.55); c.stroke(); for(const s of [-1,1]){ const b=Math.sin(t*5+s)*1.5; c.lineWidth=1.4; c.beginPath(); c.moveTo(s*6,top+1); c.quadraticCurveTo(s*5,top-8,s*11,top-14+b); c.stroke(); glossy(c,s*11,top-15+b,3.5,a); } }],
  ceinpro:['Birrete Ceinpro','#1a5ab8',(c,o,t,d,top,hw)=>{ const a=d.pal[0]; c.fillStyle=shade(a,-.15); rr(c,-hw*.55,top-6,hw*1.1,9,3); c.fill(); c.fillStyle=cxGrad(c,a,top-14,top-4); c.beginPath(); c.moveTo(0,top-15); c.lineTo(hw*1.05,top-8); c.lineTo(0,top-1); c.lineTo(-hw*1.05,top-8); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=1; c.stroke(); const sw=Math.sin(t*2.5)*2; c.strokeStyle='#ffe14d'; c.lineWidth=1.5; c.beginPath(); c.moveTo(0,top-8); c.lineTo(hw*.75,top-7); c.lineTo(hw*.8+sw,top+6); c.stroke(); glossy(c,hw*.8+sw,top+8,2.2,'#ffe14d'); c.fillStyle='#5fd35f'; c.font='900 6px Nunito'; c.textAlign='center'; c.fillText('C',0,top-6); c.textAlign='left'; }]
};
(function(){ const OLDB={};
  for(const id in TH_BODY){ const k='cx_'+id+'_shape', d=CXV[k], B=TH_BODY[id]; if(!d) continue; OLDB[k]=d.skin&&d.skin.body; d.thb=id; d.skin=Object.assign({},B.skin); BODY[k]={hw:B.hw,top:B.top}; const o=OPTS.shape.find(x=>x[0]===k); const nm=B.n+' '+(MAPS.concat(CX_EXTRA).find(m=>m.id===id)||{}).ic; if(o) o[1]=nm; for(const cx of CX) for(const it of cx.items) if(it.key===k) it.name=nm; }
  for(const id in TH_HEAD){ const k='cx_'+id+'_head', d=CXV[k], H=TH_HEAD[id]; if(!d) continue; const old=d.pal[0]; d.thh=id; d.pal=[H[1],d.pal[1],d.pal[2]]; const o=OPTS.head.find(x=>x[0]===k); const nm=H[0]+' '+(MAPS.concat(CX_EXTRA).find(m=>m.id===id)||{}).ic; if(o) o[1]=nm; for(const cx of CX) for(const it of cx.items) if(it.key===k) it.name=nm;
    try{ for(const [s,ck] of [['head','headC'],['head2','head2C'],['head3','head3C']]) if(CH[s]===k&&(!CH[ck]||CH[ck]===old)) CH[ck]=H[1]; if(CH.head===k&&CH.acc===old) CH.acc=H[1]; }catch(e){} }
  try{ const d=CXV[CH.shape]; if(d&&d.thb&&CH.body===OLDB[CH.shape]){ CH.body=d.skin.body; CH.body2=d.skin.body2; } store('ciudadAeroChar',JSON.stringify(CH)); }catch(e){}
})();
cxBody=(function(o){ return function(c,d){ if(d&&d.thb){ c.beginPath(); TH_BODY[d.thb].path(c); c.closePath(); return; } return o.apply(this,arguments); }; })(cxBody);
drawPattern=(function(o){ return function(c,ob,t){ const r=o.apply(this,arguments); try{ const d=CXV[ob.shape]; if(d&&d.thb&&TH_BODY[d.thb].deco) TH_BODY[d.thb].deco(c,ob,t); }catch(e){} return r; }; })(drawPattern);
drawHairBack=(function(o){ return function(c,ob,t){ try{ const d=CXV[ob.shape]; if(d&&d.thb&&TH_BODY[d.thb].out){ c.save(); TH_BODY[d.thb].out(c,ob,t); c.restore(); } }catch(e){} return o.apply(this,arguments); }; })(drawHairBack);
cxHead=(function(o){ return function(c,ob,t,d){ if(d&&d.thh){ const top=BODY[ob.shape]?BODY[ob.shape].top:-50, hw=BODY[ob.shape]?BODY[ob.shape].hw:23; c.save(); TH_HEAD[d.thh][2](c,ob,t,d,top,hw); c.restore(); return; } return o.apply(this,arguments); }; })(cxHead);


/* ----- ⚪ vista previa con personaje en blanco (tienda y cajas) ----- */
const PLAIN_CH=Object.assign({},DEF,{shape:'redondo',pattern:'liso',eyes:'redondos',mouth:'sonrisa',cheeks:'ninguna',head:'nada',back:'nada',trail:'nada',hair:'nada',shoes:'nada',neck:'nada',face:'nada',hand:'nada',pet:'nada',aura:'nada',body:'#ffffff',body2:'#5ec8f5',emote:'saludar'});
let PLAIN_ON=false;
function plainPrevOn(){ try{ return SAVE.shopPlain!==false; }catch(e){ return true; } }
optCanvas=(function(o){ return function(key,val){ if(!PLAIN_ON) return o.apply(this,arguments); const keep=CH; CH=Object.assign({},PLAIN_CH); if(key==='pattern') CH.body='#ffffff'; try{ return o.apply(this,arguments); } finally{ CH=keep; } }; })(optCanvas);
cxOpt=(function(o){ return function(){ const p=PLAIN_ON; PLAIN_ON=plainPrevOn(); try{ return o.apply(this,arguments); } finally{ PLAIN_ON=p; } }; })(cxOpt);
buildShop=(function(o){ return function(){ const p=PLAIN_ON; PLAIN_ON=plainPrevOn(); try{ return o.apply(this,arguments); } finally{ PLAIN_ON=p; try{ plainBtnUpd(); }catch(e){} } }; })(buildShop);
function plainBtnUpd(){ const P=$('shopP'); if(!P) return; let b=$('plainBtn'); if(!b){ b=el2('button',{id:'plainBtn',className:'btn small plainBtn',onclick:()=>{ SAVE.shopPlain=!plainPrevOn(); saveAll(); buildShop(); toast(plainPrevOn()?'⚪ Vista con personaje en blanco':'👤 Vista con tu personaje'); }}); const h=P.querySelector('h2'); if(h&&h.nextSibling) P.insertBefore(b,h.nextSibling); else P.appendChild(b); }
  const on=plainPrevOn(); b.textContent=on?'⚪ Vista: personaje en blanco (pulsa para ver el tuyo)':'👤 Vista: tu personaje (pulsa para verlo en blanco)'; b.className='btn small plainBtn '+(on?'':'blue'); }


/* =========================================================
   💇 Peinados de caja nuevos y distintos + 🐾 mascotas, ✨ estelas y 🌌 auras en todas las cajas
   ========================================================= */
const HB={ // partes de atrás
  none(){},
  bob(c,top,hw,hc,h2,t,len){ const L=len==null?-14:len; c.fillStyle=cxGrad(c,hc,top-16,L+6); c.beginPath(); c.moveTo(-hw-5,top+14); c.ellipse(0,top+14,hw+5,22,0,Math.PI,0); c.quadraticCurveTo(hw+8,(top+L)/2+8,hw+3,L); c.quadraticCurveTo(hw-4,L+4,hw-8,L); c.lineTo(-hw+8,L); c.quadraticCurveTo(-hw+4,L+4,-hw-3,L); c.quadraticCurveTo(-hw-8,(top+L)/2+8,-hw-5,top+14); c.fill(); },
  wavy(c,top,hw,hc,h2,t){ c.fillStyle=cxGrad(c,hc,top-16,6); c.beginPath(); c.moveTo(-hw-5,top+14); c.ellipse(0,top+14,hw+5,22,0,Math.PI,0); for(let y=top+14;y<=2;y+=4) c.lineTo(hw+5+Math.sin(y*.3+t*2)*3.5,y); c.lineTo(-hw-5,2); for(let y=2;y>=top+14;y-=4) c.lineTo(-hw-5-Math.sin(y*.3+t*2)*3.5,y); c.fill(); },
  twin(c,top,hw,hc,h2,t,low){ for(const s of [-1,1]){ const sw=Math.sin(t*3+s)*2, y0=low?top+26:top+8; c.fillStyle=cxGrad(c,hc,y0,4); c.beginPath(); c.moveTo(s*(hw-4),y0-6); c.bezierCurveTo(s*(hw+16),y0-2,s*(hw+14)+sw,y0+20,s*(hw+8)+sw,low?6:-6); c.bezierCurveTo(s*(hw+2)+sw,y0+16,s*(hw-2),y0+8,s*(hw-6),y0+4); c.fill(); glossy(c,s*(hw-2),y0-1,3.4,h2); } },
  bun(c,top,hw,hc,h2,t){ glossy(c,0,top-7,10,hc); c.fillStyle=h2; rr(c,-7,top-1,14,3.5,1.7); c.fill(); },
  side(c,top,hw,hc,h2,t){ const sw=Math.sin(t*3)*3; c.fillStyle=cxGrad(c,hc,top,0); c.beginPath(); c.moveTo(hw-8,top+4); c.bezierCurveTo(hw+20,top+2,hw+22+sw,top+26,hw+12+sw,-6); c.bezierCurveTo(hw+8,top+24,hw+2,top+14,hw-10,top+12); c.fill(); glossy(c,hw-3,top+7,3.5,h2); },
  braids(c,top,hw,hc,h2,t){ for(const s of [-1,1]){ for(let k=0;k<6;k++){ const y=top+16+k*6.5, x=s*(hw+1)+Math.sin(t*2+k*.6)*1; c.fillStyle=k%2?shade(hc,-.12):hc; c.beginPath(); c.ellipse(x,y,4.6,4,s*.3,0,7); c.fill(); } glossy(c,s*(hw+1),top+56,2.8,h2); } },
  afro(c,top,hw,hc,h2,t){ for(const [R,n,r] of [[hw+11,20,6.5],[hw+3,16,6]]) for(let k=0;k<n;k++){ const a=Math.PI*.78+k/(n-1)*Math.PI*1.44, x=Math.cos(a)*R, y=top+20+Math.sin(a)*(R+4); c.fillStyle=k%2?hc:shade(hc,-.12); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle=shade(hc,-.25); c.lineWidth=1; c.beginPath(); c.arc(x,y,r*.55,0,4.5); c.stroke(); } },
  spiky(c,top,hw,hc,h2,t){ c.fillStyle=cxGrad(c,hc,top-24,top+20); for(let k=0;k<7;k++){ const a=Math.PI*1.08+k/6*Math.PI*.84, bx=Math.cos(a)*(hw-2), by=top+18+Math.sin(a)*18, tx=Math.cos(a)*(hw+16), ty=top+18+Math.sin(a)*(38); c.beginPath(); c.moveTo(bx-6*Math.sin(a),by+6*Math.cos(a)); c.lineTo(tx,ty); c.lineTo(bx+6*Math.sin(a),by-6*Math.cos(a)); c.fill(); } },
  space(c,top,hw,hc,h2,t){ for(const s of [-1,1]){ glossy(c,s*hw*.62,top-3,8.5,hc); c.strokeStyle=h2; c.lineWidth=2; c.beginPath(); c.arc(s*hw*.62,top-3,8.5,Math.PI*.15,Math.PI*.85); c.stroke(); } },
  mohawk(c,top,hw,hc,h2,t){ c.fillStyle=cxGrad(c,h2,top-26,top+4); c.beginPath(); c.moveTo(-8,top+4); for(let k=0;k<5;k++){ const x=-8+k*4; c.lineTo(x+2,top-14-(k===2?10:k%2?4:7)); c.lineTo(x+4,top+1); } c.lineTo(10,top+4); c.fill(); },
  drills(c,top,hw,hc,h2,t){ HB.bob(c,top,hw,hc,h2,t,-20); for(const s of [-1,1]){ const sw=Math.sin(t*2+s)*1.5; for(let k=0;k<5;k++){ const y=-18+k*5, r=6.5-k*.9; c.fillStyle=k%2?shade(hc,-.15):hc; c.beginPath(); c.ellipse(s*(hw+5)+sw,y,r,3.6,s*.4,0,7); c.fill(); } } },
  topknot(c,top,hw,hc,h2,t){ HB.bob(c,top,hw,hc,h2,t,-4); glossy(c,0,top-5,7,hc); c.fillStyle=h2; c.fillRect(-5,top,10,2.5); }
};
const HF={ // flequillos (recortados al cuerpo) y extras de delante
  blunt(c,top,hw,hc,b){ c.lineTo(hw+6,b); c.quadraticCurveTo(0,b+4,-hw-6,b); },
  center(c,top,hw,hc,b){ c.lineTo(hw+6,b+8); c.quadraticCurveTo(hw*.5,b,2,top+4); c.quadraticCurveTo(-hw*.5,b,-hw-6,b+8); },
  scallop(c,top,hw,hc,b){ c.lineTo(hw+6,b+2); const n=5; for(let k=n;k>0;k--){ const x1=-hw-6+k*(2*hw+12)/n, x0=-hw-6+(k-1)*(2*hw+12)/n; c.quadraticCurveTo((x0+x1)/2,b+7,x0,b+1); } },
  sideL(c,top,hw,hc,b){ c.lineTo(hw+6,b-6); c.quadraticCurveTo(0,b-4,-hw-6,b+10); },
  curly(c,top,hw,hc,b){ c.lineTo(hw+6,b); for(let k=6;k>=0;k--){ const x=-hw-6+k*(2*hw+12)/6; c.arc(x,b,4.5,0,Math.PI,false); } },
  longside(c,top,hw,hc,b){ c.lineTo(hw+6,b+14); c.quadraticCurveTo(hw-2,b+16,4,b-1); c.quadraticCurveTo(-hw*.5,b+3,-hw-6,b-2); },
  zig(c,top,hw,hc,b){ c.lineTo(hw+6,b); const n=6; for(let k=n;k>=0;k--){ const x=-hw-6+k*(2*hw+12)/n; c.lineTo(x,k%2?b+5:b-2); } },
  heart(c,top,hw,hc,b){ c.lineTo(hw+6,b+4); c.quadraticCurveTo(hw*.4,b+6,1,b-3); c.quadraticCurveTo(-hw*.4,b+6,-hw-6,b+4); },
  short(c,top,hw,hc,b){ c.lineTo(hw+6,top+6); c.quadraticCurveTo(0,top+9,-hw-6,top+6); }
};
const HX={ // cosas que salen por fuera del cuerpo
  ahoge(c,top,hw,hc,t){ c.strokeStyle=hc; c.lineWidth=3; c.lineCap='round'; const sw=Math.sin(t*3)*2; c.beginPath(); c.moveTo(0,top+2); c.bezierCurveTo(-2,top-10,8+sw,top-14,4+sw,top-6); c.stroke(); },
  spikes(c,top,hw,hc,t){ c.fillStyle=cxGrad(c,hc,top-14,top+6); for(const [x,h] of [[-12,9],[-4,14],[5,12],[13,8]]){ c.beginPath(); c.moveTo(x-5,top+5); c.lineTo(x+2,top-h); c.lineTo(x+5,top+5); c.fill(); } },
  tupe(c,top,hw,hc,t){ c.fillStyle=cxGrad(c,hc,top-16,top+6); c.beginPath(); c.moveTo(-hw*.7,top+6); c.bezierCurveTo(-hw*.8,top-12,hw*.6,top-20,hw*.55,top-6); c.bezierCurveTo(hw*.3,top-12,0,top-8,-2,top-2); c.quadraticCurveTo(hw*.3,top+2,hw*.6,top+6); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=1.5; c.beginPath(); c.arc(0,top-4,8,-2.6,-.6); c.stroke(); },
  bubbles(c,top,hw,hc,t,d){ for(let k=0;k<5;k++){ const ph=(t*.5+k*.2)%1; c.globalAlpha=1-ph; c.strokeStyle='#fff'; c.lineWidth=1.2; c.beginPath(); c.arc((k-2)*8+Math.sin(t*2+k)*2,top-4-ph*16,2+k%2,0,7); c.stroke(); } c.globalAlpha=1; },
  bicolor(c,top,hw,hc,t,d){ }
};
// [nombre, atrás, flequillo, extra de delante]
const HSTY={6:['Melena de burbujas','wavy','scallop','bubbles'],7:['Tupé remolino','none','short','tupe'],8:['Trenzas','braids','blunt'],9:['Pelo bicolor','bob','center','bicolor'],
  10:['Bob con flequillo','bob','blunt'],11:['Melena lisa larga',(c,a,b,h,h2,t)=>HB.bob(c,a,b,h,h2,t,2),'center'],12:['Coletas altas','twin','scallop'],13:['Moño alto','bun','sideL'],14:['Coleta de lado','side','sideL'],15:['Trenzas largas','braids','center'],
  16:['Rizos XXL','afro','curly'],17:['Pelo de punta','spiky','zig','spikes'],18:['Ondas largas','wavy','longside'],19:['Moñitos espaciales','space','scallop'],20:['Cresta','mohawk','short'],21:['Tirabuzones','drills','heart'],
  22:['Coletas bajas',(c,a,b,h,h2,t)=>HB.twin(c,a,b,h,h2,t,true),'center'],23:['Samurái','topknot','blunt'],24:['Rizado corto','none','curly'],25:['Flequillo de lado','none','longside'],26:['Media melena rizada',(c,a,b,h,h2,t)=>HB.bob(c,a,b,h,h2,t,-8),'curly'],27:['Moño con flequillo','bun','blunt'],28:['Melena de punta',(c,a,b,h,h2,t)=>{ HB.bob(c,a,b,h,h2,t,0); HB.spiky(c,a,b,h,h2,t); },'zig'],29:['Pelo con ahoge','bob','heart','ahoge']};
CX_TN.hair=['Melena lobulada','Pinchos curvos','Coleta alta','Melena ondulada','Moños dobles','Afro burbuja'].concat(Array.from({length:24},(_,i)=>HSTY[i+6][0]));
cxHairBack=(function(o){ return function(c,ob,t,d){ if(d&&!d.fz&&d.ty>=6&&HSTY[d.ty]){ const top=BODY[ob.shape]?BODY[ob.shape].top:-48, hw=BODY[ob.shape]?BODY[ob.shape].hw:23, S=HSTY[d.ty], f=typeof S[1]==='function'?S[1]:HB[S[1]]; c.save(); f(c,top,hw,d.pal[0],d.pal[1]||'#ffffff',t); c.restore(); return; } return o.apply(this,arguments); }; })(cxHairBack);
cxHairFront=(function(o){ return function(c,ob,t,d){ if(d&&!d.fz&&d.ty>=6&&HSTY[d.ty]){ const top=BODY[ob.shape]?BODY[ob.shape].top:-48, hw=BODY[ob.shape]?BODY[ob.shape].hw:23, S=HSTY[d.ty], hc=d.pal[0], b=top+13;
    c.save(); bodyPath(c,ob.shape); c.clip(); c.fillStyle=cxGrad(c,hc,top-8,b+8); c.beginPath(); c.moveTo(-hw-6,top-20); c.lineTo(hw+6,top-20); HF[S[2]](c,top,hw,hc,b); c.closePath(); c.fill();
    if(S[3]==='bicolor'){ c.fillStyle=cxGrad(c,d.pal[1]||'#ffffff',top-8,b+8); c.beginPath(); c.moveTo(1,top-20); c.lineTo(hw+6,top-20); c.lineTo(hw+6,b+8); c.quadraticCurveTo(hw*.5,b,1,top+4); c.closePath(); c.fill(); }
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=2; c.beginPath(); c.arc(-4,top+16,hw*.75,-2.4,-1.5); c.stroke(); c.restore();
    if(S[3]&&HX[S[3]]){ c.save(); HX[S[3]](c,top,hw,hc,t,d); c.restore(); } cxM(c,d.mot,hw-5,top+7,4,t); return; }
  return o.apply(this,arguments); }; })(cxHairFront);
// en la parte de atrás del pelo bicolor, la mitad derecha de otro color
(function(){ const ob=HB.bob; HSTY[9][1]=(c,top,hw,hc,h2,t)=>{ ob(c,top,hw,hc,h2,t); c.save(); c.beginPath(); c.rect(0,top-30,60,80); c.clip(); ob(c,top,hw,h2,hc,t); c.restore(); }; })();
// reparto: cada caja con 4 peinados distintos y sin repetirse con las de al lado
(function(){ const perm=[]; let s=7; const L=Array.from({length:30},(_,i)=>i); while(L.length){ s=(s*16807)%2147483647; perm.push(L.splice(s%L.length,1)[0]); }
  CX.forEach((cx,ci)=>{ const zn=cx.ic+' '+cx.name.split(' ').slice(-1)[0]; ['hair0','hair1','hair0_b','hair1_b'].forEach((suf,j)=>{ const parts=suf.split('_'), k='cx_'+cx.id+'_'+parts[0]+(parts[1]?'_b':''), d=CXV[k]; if(!d||d.fz) return; const ty=perm[(ci*4+j)%30]; d.ty=ty; const nm=CX_TN.hair[ty]+' '+zn+(parts[1]?' ✦':''); const o=OPTS.hair.find(x=>x[0]===k); if(o) o[1]=nm; const it=cx.items.find(x=>x.key===k); if(it) it.name=nm; }); }); })();

// 🐾 ✨ 🌌 mascotas, estelas y auras de cada caja
(function(){ CX.forEach(cx=>{ const zn=cx.ic+' '+cx.name.split(' ').slice(-1)[0]; const pal=[cx.c1,cx.c2,cx.g];
  for(const [cat,rar,nm] of [['pet','epico','Mascota'],['trail','raro','Estela'],['aura','legend','Aura']]){ const key='cx_'+cx.id+'_'+cat; if(CXV[key]) continue; const name=nm+' '+zn; CXV[key]={cat,ty:0,p:{n:4,k:.5,k2:.5,k3:.5},pal,mot:cx.id,col:cx.id,rar}; OPTS[cat].push([key,name]); cx.items.push({key,cat,rar,name}); } }); })();
drawPet=(function(o){ return function(c,type,x,y,s,t,face,spd){ const d=CXV[type]; if(!d||d.cat!=='pet') return o.apply(this,arguments); c.save(); c.translate(x,y); c.scale(s,s); const alt=-26+Math.sin(t*2.6)*4;
    c.fillStyle='rgba(0,40,80,.15)'; c.beginPath(); c.ellipse(0,0,10,3.5,0,0,7); c.fill(); if(face<0) c.scale(-1,1);
    c.globalAlpha=.35; glossy(c,0,alt,15,'#ffffff'); c.globalAlpha=1; cxM(c,d.mot,0,alt,12,t);
    for(const ex of [-4.5,4.5]){ el(ex,alt+1,2.6,3,'#1a1a2a'); el(ex-.8,alt-.2,1,1,'#fff'); } c.fillStyle='rgba(255,120,150,.6)'; for(const ex of [-8,8]){ c.beginPath(); c.ellipse(ex,alt+5,2.2,1.3,0,0,7); c.fill(); }
    c.strokeStyle='#1a1a2a'; c.lineWidth=1.1; c.beginPath(); c.arc(0,alt+4,2,.2,Math.PI-.2); c.stroke(); c.restore(); }; })(drawPet);
drawParticle=(function(o){ return function(c,p){ const d=CXV[p.k]; if(!d||d.cat!=='trail') return o.apply(this,arguments); c.save(); c.globalAlpha=Math.max(0,p.a); cxM(c,d.mot,p.x,p.y,(p.r||3)+2.5,now); c.restore(); }; })(drawParticle);
function auraFX(c,id,t,layer,pal){
  if(id==='aurora'){ if(layer!=='back') return; const cols=['#5ef0a0','#5ec8f5','#c78bff']; for(let r=0;r<3;r++){ for(let x=-46;x<=46;x+=3){ const h=26+14*Math.sin(x*.08+t*1.3+r*2)+8*Math.sin(x*.21-t*2+r), y0=-62-r*7+6*Math.sin(x*.05+t+r); const g=c.createLinearGradient(0,y0-h,0,y0+12); g.addColorStop(0,hexA(cols[r],0)); g.addColorStop(.6,hexA(cols[r],.35+.15*Math.sin(t*2+x*.1))); g.addColorStop(1,hexA(cols[r],0)); c.fillStyle=g; c.fillRect(x,y0-h,3.2,h+12); } }
    for(let k=0;k<8;k++){ const a=Math.max(0,Math.sin(t*2+k*1.7)); c.globalAlpha=a; c.fillStyle='#fff'; star(c,Math.cos(k*2.4)*40,-60+Math.sin(k*3.1)*16,1.6+a); c.fill(); } c.globalAlpha=1; return true; }
  if(id==='glaciar'||id==='navidad'){ if(layer!=='front') return; c.fillStyle='#fff'; for(let k=0;k<14;k++){ const ph=(t*.25+k*.071)%1, x=Math.sin(k*12.9)*34+Math.sin(t+k)*3, y=-70+ph*80; c.globalAlpha=Math.sin(ph*Math.PI); c.beginPath(); c.arc(x,y,1.4+k%3*.6,0,7); c.fill(); } c.globalAlpha=1; return true; }
  if(id==='noche'||id==='cosmos'){ if(layer!=='back') return; for(let k=0;k<12;k++){ const a=Math.max(0,Math.sin(t*2.5+k*1.3)); c.globalAlpha=.3+.7*a; c.fillStyle=k%3?'#fff6b0':'#c78bff'; star(c,Math.cos(k*2.39)*(30+k%3*8),-28+Math.sin(k*2.39)*(30+k%3*6),1.5+a*1.5); c.fill(); } c.globalAlpha=1; return false; }
  if(id==='atardecer'){ if(layer!=='back') return; c.save(); c.translate(0,-26); c.rotate(t*.3); for(let k=0;k<12;k++){ c.rotate(Math.PI/6); const g=c.createLinearGradient(0,0,0,-50); g.addColorStop(0,'rgba(255,180,70,.0)'); g.addColorStop(.4,'rgba(255,180,70,.35)'); g.addColorStop(1,'rgba(255,120,80,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(-4,-14); c.lineTo(0,-50); c.lineTo(4,-14); c.fill(); } c.restore(); return true; }
}
(function(){ const tgt=drawAura.__inner?drawAura:null; const W=(function(o){ return function(c,ob,t,layer){ const d=CXV[ob.aura]; if(!d||d.cat!=='aura') return o.apply(this,arguments); c.save(); const col=d.pal[0]||'#5ec8f5';
  if(layer==='back'){ const g=c.createRadialGradient(0,-26,8,0,-26,46); g.addColorStop(0,hexA(col,0)); g.addColorStop(.65,hexA(col,.22+.1*Math.sin(t*3))); g.addColorStop(1,hexA(col,0)); c.fillStyle=g; c.beginPath(); c.arc(0,-26,46,0,7); c.fill(); }
  const special=auraFX(c,d.mot,t,layer,d.pal);
  if(!special){ for(let k=0;k<5;k++){ const a=t*1.2+k*Math.PI*2/5, front=Math.sin(a)>0; if(front!==(layer==='front')) continue; cxM(c,d.mot,Math.cos(a)*32,-22+Math.sin(a)*10,4.8,t); } }
  c.restore(); }; }); if(tgt) tgt.__inner=W(tgt.__inner); else drawAura=W(drawAura); })();


/* ----- 👕 vestidor más ordenado: pestañas con icono y cada objeto con su color en la misma tarjeta ----- */
const TAB_IC={'Cuerpo':'🫧','Pelo':'💇','Cara':'😊','Cabeza':'🎩','Ropa':'👕','Espalda':'🎒','Zapatos':'👟','Extras':'🐾','Estela':'✨','Estelas':'✨','⭐ Conjuntos':'⭐','Conjuntos':'⭐'};
buildTabs=function(){ const T=$('tabs'); T.innerHTML=''; TABS.forEach((tb,i)=>{ const nm=String(tb[0]).replace('⭐ ',''); const b=document.createElement('button'); b.className='tab'+(i===tab?' on':''); b.innerHTML='<span class="ti">'+(TAB_IC[tb[0]]||TAB_IC[nm]||'•')+'</span>'; b.appendChild(document.createTextNode(nm)); b.onclick=()=>{ tab=i; buildTabs(); buildOpts(); const ob=$('optBox'); if(ob&&ob.parentElement) try{ $('editP').scrollTo({top:0,behavior:'smooth'}); }catch(e){} }; T.appendChild(b); }); try{ const on=T.querySelector('.tab.on'); if(on) on.scrollIntoView({inline:'center',block:'nearest'}); }catch(e){} };
buildOpts=(function(o){ return function(){ const r=o.apply(this,arguments); try{ const box=$('optBox'); const L=TABS[tab]&&TABS[tab][1]; if(!L||L[0][0]==='outfits') return r; const secs=[...box.querySelectorAll(':scope > .sec')]; let i=0; const vis=L.filter(x=>{ const hasS=L.some(y=>y[3]>1); const cs=(window.__chxS||{})[tab]||1; return !(hasS&&x[3]&&x[3]!==cs); });
    secs.forEach((s,k)=>{ const it=vis[k]; if(it&&it[0]==='col'){ s.classList.add('secColIn'); const h=s.querySelector('h3'); if(h) h.textContent='🎨 '+h.textContent; const prev=s.previousElementSibling; if(prev&&prev.classList.contains('sec')&&!prev.classList.contains('secColIn')) prev.appendChild(s); } }); }catch(e){} return r; }; })(buildOpts);


/* ----- 🦶 color de los pies ----- */
COLKEYS.feetC='Color de los pies'; CHX_COLS.push('feetC'); try{ if(!OUTFIT_KEYS.includes('feetC')) OUTFIT_KEYS.push('feetC'); }catch(e){}
(function(){ const T=TABS.find(x=>x[0]==='Cuerpo'); if(T){ const i=T[1].findIndex(x=>x[0]==='col'&&x[1]==='body'); if(i>=0) T[1].splice(i+1,0,['col','feetC']); } })();
drawShoe=(function(o){ return function(c,ob,fx,fy,t){ if(ob.feetC&&(!ob.shoes||ob.shoes==='nada')){ glossy(c,fx,fy,6,ob.feetC); return; } return o.apply(this,arguments); }; })(drawShoe);
chxCur=(function(o){ return function(key){ if(key==='feetC') return CH.feetC||CH.body2; return o.apply(this,arguments); }; })(chxCur);


/* ----- 🎁 cajas con 30 cosas: boca, mejillas, lazo con dije, bolsito y banderín de cada tema ----- */
(function(){ CX.forEach((cx,ci)=>{ const zn=cx.ic+' '+cx.name.split(' ').slice(-1)[0]; const pal=[cx.c1,cx.c2,cx.g];
  for(const [cat,suf,rar,nm,nw] of [['mouth','mouth','comun','Boca','mouth'],['cheeks','cheeks','comun','Mejillas','cheeks'],['neck','neck_c','raro','Lazo con dije','charm'],['hand','hand_c','raro','Bolsito','bag'],['back','back_c','epico','Banderín','flag']]){
    const key='cx_'+cx.id+'_'+suf; if(CXV[key]) continue; const name=nm+' '+zn; CXV[key]={cat,ty:ci%5,p:{n:4,k:.5,k2:.5,k3:.5},pal,mot:cx.id,col:cx.id,rar,nw}; OPTS[cat].push([key,name]); cx.items.push({key,cat,rar,name}); } }); })();
drawMouth=(function(o){ return function(c,ob){ const d=CXV[ob.mouth]; if(!d||d.nw!=='mouth') return o.apply(this,arguments); const y=-19, a=d.pal[0], ink=shade(ob.eyeC||'#2a2f45',-.1); c.save(); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle=ink; c.lineWidth=2;
  if(d.ty===0){ c.fillStyle='#5a1a2a'; c.beginPath(); c.moveTo(-4,y-4); c.quadraticCurveTo(2,y+5,8,y-4); c.closePath(); c.fill(); c.stroke(); c.fillStyle=a; c.beginPath(); c.ellipse(2,y-.5,3,2,0,0,7); c.fill(); }
  else if(d.ty===1){ c.beginPath(); c.moveTo(-4,y-4); c.quadraticCurveTo(-1,y,2,y-3); c.quadraticCurveTo(5,y,8,y-4); c.stroke(); c.fillStyle=a; c.beginPath(); c.moveTo(0,y-2); c.quadraticCurveTo(2,y+4,4,y-2); c.fill(); }
  else if(d.ty===2){ c.fillStyle='#ffffff'; c.beginPath(); c.moveTo(-5,y-5); c.quadraticCurveTo(2,y+4,9,y-5); c.closePath(); c.fill(); c.stroke(); c.strokeStyle=a; c.lineWidth=1; c.beginPath(); c.moveTo(-3,y-3.5); c.lineTo(7,y-3.5); c.stroke(); }
  else if(d.ty===3){ c.fillStyle=a; heart(c,2,y-2,3.6); c.fill(); el(1,y-3.4,1,.6,'rgba(255,255,255,.8)'); }
  else { c.beginPath(); c.arc(2,y-4,5,Math.PI*.15,Math.PI*.85); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(5,y-.6); c.lineTo(6.2,y+2.4); c.lineTo(7.2,y-1.3); c.fill(); c.fillStyle=a; c.beginPath(); c.arc(-4,y-6,1.2,0,7); c.fill(); }
  c.restore(); }; })(drawMouth);
drawCheeks=(function(o){ return function(c,ob,t){ const d=CXV[ob.cheeks]; if(!d||d.nw!=='cheeks') return o.apply(this,arguments); c.save(); c.globalAlpha=.4; el(-12,-22,4.5,2.8,'#ff7aa8'); el(16,-22,4.5,2.8,'#ff7aa8'); c.globalAlpha=.95; cxM(c,d.mot,-13,-22,3.6,t); cxM(c,d.mot,17,-22,3.6,t); c.restore(); }; })(drawCheeks);
cxNeck=(function(o){ return function(c,ob,t,d){ if(d&&d.nw==='charm'){ const hw=hw0(ob), a=d.pal[0], sw=Math.sin(t*2.5)*.12; c.save(); c.strokeStyle=a; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(-hw*.75,-12); c.quadraticCurveTo(0,-4,hw*.75,-12); c.stroke(); c.fillStyle=a; c.beginPath(); c.ellipse(-4,-7,4,2.6,-.5,0,7); c.ellipse(6,-7,4,2.6,.5,0,7); c.fill(); c.translate(1,-8); c.rotate(sw); c.strokeStyle='#d8b030'; c.lineWidth=1; c.beginPath(); c.moveTo(0,0); c.lineTo(0,2); c.stroke(); glossy(c,0,6.5,5,'#ffffff'); c.strokeStyle='#d8b030'; c.lineWidth=1.4; c.beginPath(); c.arc(0,6.5,5,0,7); c.stroke(); cxM(c,d.mot,0,6.5,3.4,t); c.restore(); return; } return o.apply(this,arguments); }; })(cxNeck);
cxHand=(function(o){ return function(c,ob,t,hx,hy,d){ if(d&&d.nw==='bag'){ const a=d.pal[0], b=d.pal[1]; c.save(); c.translate(hx,hy); const sw=Math.sin(t*3)*.08; c.rotate(sw); c.strokeStyle=shade(a,-.3); c.lineWidth=1.8; c.beginPath(); c.arc(0,4,5,Math.PI,0); c.stroke(); c.fillStyle=cxGrad(c,a,2,18); rr(c,-8,4,16,13,4); c.fill(); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=1.2; c.stroke(); c.fillStyle=b; c.fillRect(-8,8,16,2); cxM(c,d.mot,0,12.5,4,t); c.restore(); return; } return o.apply(this,arguments); }; })(cxHand);
cxBack=(function(o){ return function(c,ob,t,d){ if(d&&d.nw==='flag'){ const a=d.pal[0], b=d.pal[1], x=-hw0(ob)-6; c.save(); c.strokeStyle='#c8a27a'; c.lineWidth=2.5; c.lineCap='round'; c.beginPath(); c.moveTo(x,-6); c.lineTo(x,-78); c.stroke(); glossy(c,x,-79,2.6,'#ffe14d'); c.fillStyle=a; c.beginPath(); c.moveTo(x,-76); for(let k=0;k<=8;k++){ const fx=x-k*4, fy=-76+Math.sin(t*5+k*.7)*2.2; c.lineTo(fx,fy); } for(let k=8;k>=0;k--){ const fx=x-k*4, fy=-56+Math.sin(t*5+k*.7)*2.2; c.lineTo(fx,fy); } c.closePath(); c.fill(); c.fillStyle=b; c.globalAlpha=.85; c.fillRect(x-32,-60+Math.sin(t*5+5)*2,32,2.5); c.globalAlpha=1; cxM(c,d.mot,x-16,-66+Math.sin(t*5+2.8)*2,6,t); c.restore(); return; } return o.apply(this,arguments); }; })(cxBack);




/* 🎨 Burbuja: piezas con colores propios (alas, auras, estelas) también se pueden teñir */
const BZ_FIX={},BZK={hair:'hairC',shoes:'shoeC'};let BZ_OFF=null,BZ_CP=null;
function bzFixed(cat,v,fn){const k=cat+':'+v;if(k in BZ_FIX)return BZ_FIX[k];BZ_FIX[k]=false;
 try{const d=col=>{const cv=document.createElement('canvas');cv.width=cv.height=120;const c=cv.getContext('2d');const o=Object.assign({},DEF,{head:'nada',back:'nada',aura:'nada',neck:'nada',face:'nada',hand:'nada',pet:'nada',acc:'#888888',hairC:'#888888',shoeC:'#888888',[cat]:v,[BZK[cat]||cat+'C']:col});const pn=now,pc=ctx;now=1;ctx=c;try{drawChar(c,o,60,100,1.2,1,1,false)}finally{now=pn;ctx=pc}return cv.toDataURL()};
  BZ_FIX[k]=d('#ff0000')===d('#00ff00')}catch(e){BZ_FIX[k]=false}return BZ_FIX[k]}
function bzTintDraw(c,col,draw){const cv=c.canvas;if(!cv||!cv.width)return draw(c);
 BZ_OFF=BZ_OFF||document.createElement('canvas');BZ_CP=BZ_CP||document.createElement('canvas');
 for(const x of [BZ_OFF,BZ_CP]){if(x.width!==cv.width||x.height!==cv.height){x.width=cv.width;x.height=cv.height}}
 const oc=BZ_OFF.getContext('2d');oc.setTransform(1,0,0,1,0,0);oc.globalAlpha=1;oc.globalCompositeOperation='source-over';oc.clearRect(0,0,cv.width,cv.height);
 oc.setTransform(c.getTransform());oc.globalAlpha=c.globalAlpha;const pc=ctx;ctx=oc;let r;try{r=draw(oc)}finally{ctx=pc}
 oc.setTransform(1,0,0,1,0,0);oc.globalAlpha=1;const cc=BZ_CP.getContext('2d');cc.globalCompositeOperation='copy';cc.drawImage(BZ_OFF,0,0);
 oc.globalCompositeOperation='color';oc.fillStyle=col;oc.fillRect(0,0,cv.width,cv.height);
 oc.globalCompositeOperation='multiply';oc.globalAlpha=.45;oc.fillRect(0,0,cv.width,cv.height);oc.globalAlpha=1;
 oc.globalCompositeOperation='destination-in';oc.drawImage(BZ_CP,0,0);oc.globalCompositeOperation='source-over';
 c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.drawImage(BZ_OFF,0,0);c.restore();return r}
function bzTintWrap(name,cat){const o=window[name];if(typeof o!=='function')return null;
 return function(c,ch){const col=ch&&ch[BZK[cat]||cat+'C'],v=ch&&ch[cat];if(!col||!v||v==='nada'||!bzFixed(cat,v))return o.apply(this,arguments);
  const a=[...arguments],self=this;return bzTintDraw(c,col,oc=>{a[0]=oc;return o.apply(self,a)})}}
drawBack=bzTintWrap('drawBack','back')||drawBack;
drawBackFront=bzTintWrap('drawBackFront','back')||drawBackFront;
drawAura=bzTintWrap('drawAura','aura')||drawAura;
drawHead=bzTintWrap('drawHead','head')||drawHead;
drawHelmet=bzTintWrap('drawHelmet','head')||drawHelmet;
drawNeck=bzTintWrap('drawNeck','neck')||drawNeck;
drawFaceAcc=bzTintWrap('drawFaceAcc','face')||drawFaceAcc;
drawHandItem=bzTintWrap('drawHandItem','hand')||drawHandItem;
drawShoe=bzTintWrap('drawShoe','shoes')||drawShoe;
function bzParticle(c,p){if(!p.tint)return drawParticle(c,p);const P=Object.getPrototypeOf(c),fd=Object.getOwnPropertyDescriptor(P,'fillStyle'),sd=Object.getOwnPropertyDescriptor(P,'strokeStyle');
 if(!fd||!sd)return drawParticle(c,p);fd.set.call(c,p.tint);sd.set.call(c,p.tint);
 Object.defineProperty(c,'fillStyle',{configurable:true,get(){return p.tint},set(){}});Object.defineProperty(c,'strokeStyle',{configurable:true,get(){return p.tint},set(){}});
 try{drawParticle(c,Object.assign({},p,{col:p.tint}))}finally{delete c.fillStyle;delete c.strokeStyle}}
;(function(){ const W=window;
 W.CAAPI={OPTS,DEF,COLORS,COLKEYS,BODY,CX,CX_RAR,FREE,CX_PRICE,
  draw(c,o,x,y,s,t,face,mv,an){now=t;const p=ctx;ctx=c;try{drawChar(c,o,x,y,s,t,face,mv,an)}finally{ctx=p||c}},
  pet(c,type,x,y,s,t,face,spd){now=t;const p=ctx;ctx=c;try{drawPet(c,type,x,y,s,t,face,spd||0)}finally{ctx=p||c}},
  particle(c,p){const q=ctx;ctx=c;try{bzParticle(c,p)}finally{ctx=q||c}},
  fixedCol(cat,v){return bzFixed(cat,v)},
  step(a,dt){return stepParticles(a,dt)},
  price(k,v){return priceOf(k,v)},
  clean(o){return cleanCh(o)},
  equip(ch,cat,val){const P=CH;CH=ch;try{cxEquipCol(cat,val)}catch(e){}CH=P;return ch},
  isCx(v){return !!CXV[v]}};
 try{W.parent&&W.parent!==W&&W.parent.postMessage&&W.parent.postMessage({caReady:1},'*')}catch(e){}
})();


/* ===== escenario de Ciudad Aero para la Isla Burbu-JA ===== */
function sh(r){el(0,6,r,r*.32,'rgba(0,60,100,.22)');}
function drawAeroWall(px,py,x,y,T){
  T=T||64;const c=ctx,i=y*997+x;
  c.fillStyle=TH.g3;c.fillRect(px,py,T,T);
  const g=c.createLinearGradient(px,py-10,px,py+T-12);g.addColorStop(0,TH.g0);g.addColorStop(.45,TH.g1);g.addColorStop(1,TH.g2);
  c.fillStyle=g;rr(c,px+2,py-10,T-4,T-2,14);c.fill();
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.5;rr(c,px+2.5,py-9.5,T-5,T-3,14);c.stroke();
  c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(px+T*.38,py-2,T*.26,6,-.15,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.35)';c.fillRect(px+T*.62,py-4,5,T-18);
  if(hash(i*3.1)<.25){c.fillStyle=TH.l1;c.beginPath();c.ellipse(px+12,py+T-14,7,3.5,-.6,0,7);c.ellipse(px+19,py+T-17,7,3.5,.5,0,7);c.fill();}
}
function drawTreeBase(o){
  const c=ctx,t=now,i=o.i,h=o.h; c.save(); c.translate(o.x,o.y);
  switch(o.type){
  case 'aerotower':{sh(40);const hh=150+h*70;const g=c.createLinearGradient(-30,0,30,0);g.addColorStop(0,TH.g2);g.addColorStop(.35,TH.g0);g.addColorStop(1,TH.g2);
    c.fillStyle=g;c.beginPath();c.moveTo(-30,8);c.lineTo(-30,-hh+30);c.quadraticCurveTo(-30,-hh,0,-hh);c.quadraticCurveTo(30,-hh,30,-hh+30);c.lineTo(30,8);c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2;c.stroke();
    c.fillStyle='rgba(255,255,255,.55)';c.fillRect(-20,-hh+24,6,hh-34);c.fillStyle='rgba(20,90,140,.25)';for(let y=-hh+40;y<0;y+=18)c.fillRect(-28,y,56,2);
    for(let k=0;k<3;k++){el(-26+k*26,4,12,6,TH.l1);el(-30+k*26,0,4,2,'rgba(255,255,255,.6)');}
    for(let k=0;k<3;k++){const ph=(t*.3+hash(i+k))%1;c.globalAlpha=1-ph;c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.arc(20-k*16,-hh*ph,3+k,0,7);c.stroke();}c.globalAlpha=1;break;}
  case 'bubbletree':{sh(44);c.strokeStyle=TH.g0;c.lineWidth=10;c.beginPath();c.moveTo(0,8);c.quadraticCurveTo(-10,-40,0,-70);c.stroke();c.strokeStyle='rgba(120,190,220,.6)';c.lineWidth=3;c.stroke();
    for(const [dx,dy,r] of [[-30,-92,28],[28,-96,30],[0,-122,32],[-6,-86,26]]){const g=c.createRadialGradient(dx-r*.4,dy-r*.4,2,dx,dy,r);g.addColorStop(0,TH.l0);g.addColorStop(.5,TH.l1);g.addColorStop(1,TH.l2);c.fillStyle=g;c.beginPath();c.arc(dx,dy,r,0,7);c.fill();el(dx-r*.35,dy-r*.45,r*.35,r*.18,'rgba(255,255,255,.75)');}
    for(let k=0;k<4;k++){const ph=(t*.25+hash(i+k))%1;c.globalAlpha=(1-ph)*.9;c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.arc(-40+k*26+Math.sin(ph*6+k)*6,-120-ph*90,4+k%2*3,0,7);c.stroke();}c.globalAlpha=1;break;}
  case 'aeroorb':{const b=Math.sin(t*1.2+i)*10,y=-110+b,r=46;el(0,8,40-b*.5,12,'rgba(0,60,100,.18)');c.globalAlpha=.3;el(0,y,r+14,r+14,TH.g1);c.globalAlpha=1;
    const g=c.createRadialGradient(-r*.35,y-r*.35,4,0,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.35,TH.g1);g.addColorStop(1,h<.5?TH.g2:TH.l2);c.fillStyle=g;c.beginPath();c.arc(0,y,r,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2;c.stroke();
    el(-16,y-22,18,9,'rgba(255,255,255,.85)');el(18,y+20,6,4,'rgba(255,255,255,.5)');break;}
  case 'aerodome':{sh(54);el(0,4,62,16,TH.g1);const g=c.createRadialGradient(-20,-50,6,0,-20,74);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.4,'rgba(160,232,250,.6)');g.addColorStop(1,'rgba(40,160,220,.55)');
    for(const [dx,r] of [[-20,14],[8,18],[26,12]]){el(dx,-8,r,r*.8,TH.l1);el(dx-r*.3,-8-r*.4,r*.3,r*.15,'rgba(255,255,255,.7)');}
    c.fillStyle=g;c.beginPath();c.ellipse(0,0,58,70,0,Math.PI,0);c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=2.5;c.beginPath();c.ellipse(0,0,58,70,0,Math.PI,0);c.stroke();
    el(-24,-46,14,24,'rgba(255,255,255,.55)');el(28,-20,4,8,'rgba(255,255,255,.5)');break;}
  case 'aerocoral':{sh(36);const col=h<.5?['#ffffff',TH.c1,TH.c2]:['#ffffff',TH.g1,TH.g2];const g=c.createLinearGradient(-30,-120,30,8);g.addColorStop(0,col[0]);g.addColorStop(.4,col[1]);g.addColorStop(1,col[2]);
    c.strokeStyle=g;c.lineWidth=15;c.lineCap='round';c.beginPath();c.moveTo(0,8);c.lineTo(0,-60);c.moveTo(0,-20);c.lineTo(-36,-60);c.lineTo(-40,-100);c.moveTo(0,-40);c.lineTo(34,-80);c.lineTo(36,-116);c.moveTo(0,-60);c.lineTo(-6,-120);c.stroke();
    c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=4;c.beginPath();c.moveTo(-4,0);c.lineTo(-4,-56);c.moveTo(-40,-64);c.lineTo(-43,-96);c.moveTo(30,-82);c.lineTo(32,-110);c.stroke();c.lineCap='butt';
    for(const [x,y] of [[-40,-100],[36,-116],[-6,-120]]){el(x,y,9,9,col[1]);el(x-3,y-3,3.5,2,'#fff');}break;}
  }
  c.restore();
}
function drawPropBase(o){
  const c=ctx,t=now,i=o.i,h=o.h,cx=o.x,cy=o.y;
  switch(o.type){
  case 'aerofish':{const a=t*.6+i,fx=cx+Math.cos(a)*20,fy=cy-16+Math.sin(a*1.3)*8,d=Math.cos(a+Math.PI/2)<0?-1:1,col=['#ff9a3c','#3fb8ff','#ffd23f','#7ae07a'][(h*4)|0];c.save();c.translate(fx,fy);c.scale(d,1);const g=c.createLinearGradient(0,-6,0,6);g.addColorStop(0,'#ffffff');g.addColorStop(.4,col);g.addColorStop(1,col);c.fillStyle=g;c.beginPath();c.ellipse(0,0,9,5.5,0,0,7);c.fill();c.fillStyle=col;c.beginPath();c.moveTo(-8,0);c.lineTo(-15,-5);c.lineTo(-15,5);c.closePath();c.fill();el(4,-1.5,1.6,1.6,'#1a2a3a');el(-1,-3,4,1.5,'rgba(255,255,255,.8)');c.restore();break;}
  case 'glossyplant':{for(const [a,l] of [[-1,16],[-.4,20],[.3,18],[.9,14]]){c.save();c.translate(cx,cy+6);c.rotate(a*.8+Math.sin(t*1.4+a+i)*.08);const g=c.createLinearGradient(-5,-l,5,0);g.addColorStop(0,TH.l0);g.addColorStop(1,TH.l2);c.fillStyle=g;c.beginPath();c.ellipse(0,-l/2,5,l/2,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.ellipse(-1.5,-l*.65,1.5,l*.22,0,0,7);c.fill();c.restore();}break;}
  case 'caustic':{c.strokeStyle='rgba(255,255,255,'+(.18+.12*Math.sin(t*1.5+i))+')';c.lineWidth=2;for(let k=0;k<3;k++){const o2=Math.sin(t*.9+k+i)*4;c.beginPath();c.moveTo(cx-18,cy-8+k*8+o2);c.bezierCurveTo(cx-6,cy-14+k*8,cx+6,cy-2+k*8,cx+18,cy-8+k*8-o2);c.stroke();}break;}
  case 'aeroweed':{for(let k=-1;k<=1;k++){const sw=Math.sin(t*1.8+i+k)*6,x0=cx+k*7;const g=c.createLinearGradient(x0,cy-30,x0,cy+10);g.addColorStop(0,TH.l0);g.addColorStop(.5,TH.l1);g.addColorStop(1,TH.l2);c.strokeStyle=g;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x0,cy+10);c.quadraticCurveTo(x0+sw,cy-8,x0+sw*.6,cy-28-k*3);c.stroke();c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.5;c.beginPath();c.moveTo(x0-1.5,cy+6);c.quadraticCurveTo(x0+sw-1.5,cy-8,x0+sw*.6-1.5,cy-24-k*3);c.stroke();c.lineCap='butt';}break;}
  case 'aeroanemone':{for(let k=0;k<8;k++){const a=-Math.PI/2+(k-3.5)*.32,s2=Math.sin(t*2+k+i)*3,ex=cx+Math.cos(a)*16+s2,ey=cy+6+Math.sin(a)*16;c.strokeStyle=h<.5?TH.c1:'#9ab8ff';c.lineWidth=4;c.beginPath();c.moveTo(cx,cy+6);c.quadraticCurveTo(cx+Math.cos(a)*8+s2,cy+6+Math.sin(a)*8,ex,ey);c.stroke();el(ex,ey,3,3,'#ffffff');}el(cx,cy+6,7,3.5,h<.5?TH.c2:'#5a7ad8');el(cx-2,cy+5,3,1.2,'rgba(255,255,255,.7)');break;}
  case 'aeroshell':{const g=c.createLinearGradient(cx,cy-18,cx,cy+8);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#ffc8e0');c.fillStyle=g;c.beginPath();c.moveTo(cx,cy+8);c.lineTo(cx-14,cy-6);c.quadraticCurveTo(cx,cy-20,cx+14,cy-6);c.closePath();c.fill();c.strokeStyle='rgba(232,140,180,.7)';c.lineWidth=1.5;c.beginPath();for(const k of [-10,-5,0,5,10]){c.moveTo(cx,cy+8);c.lineTo(cx+k,cy-12+Math.abs(k)*.5);}c.stroke();el(cx-5,cy-10,4,2,'rgba(255,255,255,.9)');break;}
  }
}
;(function(){const W=window,MB={};MAPS.forEach(m=>MB[m.id]=m);
 const wrap=(fn)=>function(c,mapId,o,t){const pc=ctx,pt=TH,pn=now;ctx=c;TH=MB[mapId]||MAPS[0];now=t;try{fn(o)}catch(e){}finally{ctx=pc||c;TH=pt;now=pn}};
 const API={maps:MAPS.map(m=>({id:m.id,name:m.name,ic:m.ic,b0:m.b0,b1:m.b1,f1:m.f1,f2:m.f2,g0:m.g0,g1:m.g1,g2:m.g2,g3:m.g3,l0:m.l0,l1:m.l1,l2:m.l2,c1:m.c1,c2:m.c2,trees:m.trees||[],props:m.props||[]})),
  tree:wrap(drawTree),prop:wrap(drawProp),
  wall(c,mapId,px,py,x,y,T,t){const pc=ctx,pt=TH,pn=now;ctx=c;TH=MB[mapId]||MAPS[0];now=t;try{drawAeroWall(px,py,x,y,T)}catch(e){}finally{ctx=pc||c;TH=pt;now=pn}},
  glossy(c,x,y,r,col){glossy(c,x,y,r,col)}};
 if(W.CAAPI)W.CAAPI.world=API;else W.CAWORLD=API})();

/* ===== más peinados (Burbu-JA) ===== */
;(function(){const PI=Math.PI;
 const fr=(c,top,b)=>{c.moveTo(-50,top-20);c.lineTo(50,top-20);c.lineTo(50,b-4);for(let x=30;x>=-30;x-=12)c.quadraticCurveTo(x-6,b+5,x-12,b-4);c.lineTo(-50,b-4);c.closePath()};
 const raya=(c,top,b)=>{c.moveTo(-50,top-20);c.lineTo(50,top-20);c.lineTo(50,b+6);c.quadraticCurveTo(10,b,2,top+4);c.quadraticCurveTo(-10,b,-50,b+6);c.closePath()};
 const lado=(c,top,b)=>{c.moveTo(-50,top-20);c.lineTo(50,top-20);c.lineTo(50,b-8);c.quadraticCurveTo(0,b-6,-50,b+10);c.closePath()};
 const corto=(c,top)=>{c.rect(-50,top-20,100,24)};
 const hl=(c,x,y,rx,ry,a)=>{c.save();c.fillStyle='rgba(255,255,255,'+a+')';c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();c.restore()};
 const balls=(c,L)=>{c.beginPath();for(const [x,y,r] of L){c.moveTo(x+r,y);c.arc(x,y,r,0,7)}c.fill()};
 const H2={
  coronatrenza:{n:'Trenza corona',cap:raya,top(c,top,hw){for(let k=0;k<11;k++){const a=PI*1.08+k*PI*.84/10;c.beginPath();c.ellipse(Math.cos(a)*(hw-3),top+20+Math.sin(a)*(hw-7),5,4,a+PI/2,0,7);c.fill()}hl(c,-6,top+2,4,2,.5)}},
  tupegigante:{n:'Tupé rockero',cap:corto,top(c,top,hw,t){c.save();c.translate(6,top-4);c.rotate(-.35);c.beginPath();c.ellipse(0,-4,22,13,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;for(const r of [12,7]){c.beginPath();c.arc(4,0,r,PI*1.05,PI*1.85);c.stroke()}c.restore()}},
  gatito:{n:'Orejitas de pelo',cap:fr,top(c,top,hw,t,o){for(const s of [-1,1]){const w=Math.sin(t*4+s)*.08;c.save();c.translate(s*(hw-9),top+8);c.rotate(s*(.35+w));c.beginPath();c.moveTo(-8,4);c.lineTo(0,-16);c.lineTo(8,4);c.closePath();c.fill();c.fillStyle='rgba(255,170,200,.8)';c.beginPath();c.moveTo(-4,2);c.lineTo(0,-9);c.lineTo(4,2);c.closePath();c.fill();c.restore()}}},
  antena:{n:'Pelo antena',cap:fr,top(c,top,hw,t,o){const sw=Math.sin(t*5)*5;c.strokeStyle=o.hairC;c.lineWidth=3.5;c.lineCap='round';c.beginPath();c.moveTo(0,top+2);c.bezierCurveTo(2,top-16,10+sw,top-26,4+sw,top-30);c.quadraticCurveTo(-2+sw,top-30,0+sw,top-24);c.stroke();c.lineCap='butt'}},
  tresmonos:{n:'Tres moños',cap:fr,top(c,top,hw,t,o){balls(c,[[-15,top+3,8],[0,top-6,9],[15,top+3,8]]);hl(c,-2,top-10,3,2,.55);hl(c,-17,top,2.5,1.5,.5);hl(c,13,top,2.5,1.5,.5)}},
  vikinga:{n:'Trenzas vikingas',cap:raya,back(c,top,hw,t){for(const s of [-1,1])for(let k=0;k<6;k++){c.beginPath();c.ellipse(s*(hw-1),top+26+k*7,6-k*.35,4.6,0,0,7);c.fill()}}},
  coletasburbuja:{n:'Coletas burbuja',cap:fr,back(c,top,hw,t){for(const s of [-1,1]){const sw=Math.sin(t*3+s)*3;for(let k=0;k<3;k++){c.beginPath();c.arc(s*(hw+8+k*3)+sw*k*.4,top+22+k*13,8-k,0,7);c.fill()}}}},
  mohicano:{n:'Mohicano',cap:corto,top(c,top,hw,t){c.beginPath();for(let i=-3;i<=3;i++){const h=26-Math.abs(i)*4+Math.sin(t*6+i)*1.5;c.moveTo(i*5-4,top+6);c.lineTo(i*5+i*1.5,top-h);c.lineTo(i*5+4,top+6)}c.fill()}},
  estrellitas:{n:'Pelo galaxia',cap:lado,top(c,top,hw,t){c.save();for(let i=0;i<6;i++){const a=PI*1.1+i*PI*.8/5,x=Math.cos(a)*(hw-6),y=top+18+Math.sin(a)*(hw-10),k=.5+.5*Math.sin(t*4+i*1.3);c.fillStyle='rgba(255,255,255,'+(.4+k*.6)+')';c.beginPath();for(let j=0;j<8;j++){const r=j%2?1.2:3.4*k+1,b=j*PI/4;c.lineTo(x+Math.cos(b)*r,y+Math.sin(b)*r)}c.fill()}c.restore()}},
  floral:{n:'Pelo con flores',cap:raya,top(c,top,hw,t,o){const C=['#ff8fc0','#ffe14d','#ffffff'];[[-hw+7,top+12],[hw-9,top+10],[-2,top+2]].forEach(([x,y],i)=>{c.fillStyle=C[i];for(let k=0;k<5;k++){const a=k*PI*2/5+t*.3;c.beginPath();c.arc(x+Math.cos(a)*3.6,y+Math.sin(a)*3.6,2.8,0,7);c.fill()}c.fillStyle='#ffb020';c.beginPath();c.arc(x,y,2,0,7);c.fill()})}},
  ondalarga:{n:'Melena sirena',cap:raya,back(c,top,hw,t){c.beginPath();c.moveTo(-hw-2,top+16);for(let y=top+16;y<14;y+=5)c.lineTo(-hw-6+Math.sin(y*.35+t*2.5)*3.5,y);c.quadraticCurveTo(0,22,hw+6,14);for(let y=14;y>top+16;y-=5)c.lineTo(hw+6+Math.sin(y*.35+t*2.5+1)*3.5,y);c.closePath();c.fill()}},
  cuernitos:{n:'Moños cuerno',cap:fr,top(c,top,hw,t,o){for(const s of [-1,1]){c.save();c.translate(s*12,top+2);c.beginPath();c.moveTo(-6,4);c.quadraticCurveTo(s*-2,-10,s*6,-18);c.quadraticCurveTo(s*8,-6,6*s+(s>0?0:0),4);c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=1.5;c.beginPath();c.moveTo(s*-2,0);c.quadraticCurveTo(s*0,-8,s*5,-14);c.stroke();c.restore()}}},
  nubecita:{n:'Nube encima',cap:fr,top(c,top,hw,t){const f=Math.sin(t*2)*2;balls(c,[[-12,top-10+f,8],[0,top-16+f,11],[13,top-10+f,8],[0,top-6+f,8]]);hl(c,-3,top-20+f,4,2.5,.6)}},
  rizosmini:{n:'Rizos mini',cap:corto,top(c,top,hw){const L=[];for(let k=0;k<13;k++){const a=PI*1.02+k*PI*.96/12;L.push([Math.cos(a)*(hw-1),top+19+Math.sin(a)*(hw-6),4.5])}for(let k=0;k<6;k++){const a=PI*1.15+k*PI*.7/5;L.push([Math.cos(a)*(hw-9),top+19+Math.sin(a)*(hw-14),4.5])}balls(c,L)}},
  colapez:{n:'Cola de sirena',cap:lado,back(c,top,hw,t){const sw=Math.sin(t*2.5)*.15;c.save();c.translate(hw-2,top+12);c.rotate(.2+sw);c.beginPath();c.ellipse(4,16,7,18,0,0,7);c.fill();c.beginPath();c.moveTo(4,30);c.lineTo(-6,44);c.lineTo(4,38);c.lineTo(14,44);c.closePath();c.fill();c.restore()}},
  punk:{n:'Puntas de colores',cap:corto,top(c,top,hw,t,o){const C=['#ff5d8f','#ffd23f','#5ec8f5','#7be08a','#b48cff'];for(let i=-2;i<=2;i++){c.fillStyle=C[i+2];const h=20-Math.abs(i)*3;c.beginPath();c.moveTo(i*9-6,top+6);c.lineTo(i*11,top-h);c.lineTo(i*9+6,top+6);c.fill()}}}
 };
 const top_=o=>BODY[o.shape]||BODY.redondo;
 drawHairBack=(function(orig){return function(c,o,t){const h=H2[o.hair];if(!h)return orig.apply(this,arguments);try{orig.call(this,c,Object.assign({},o,{hair:'nada'}),t)}catch(e){}if(h.back){const B=top_(o);c.save();c.fillStyle=hairGrad(c,o,B.top,0);try{h.back(c,B.top,B.hw,t,o)}catch(e){}c.restore()}}})(drawHairBack);
 drawHairFront=(function(orig){return function(c,o,t){const h=H2[o.hair];if(!h)return orig.apply(this,arguments);try{orig.call(this,c,Object.assign({},o,{hair:'nada'}),t)}catch(e){}const B=top_(o),top=B.top,hw=B.hw,b=top+13;
  c.save();bodyPath(c,o.shape);c.clip();c.fillStyle=hairGrad(c,o,top-10,top+20);c.beginPath();h.cap(c,top,b,hw,t);c.fill();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(-6,top+4,10,3,-.2,0,7);c.fill();c.restore();
  if(h.top){c.save();c.fillStyle=hairGrad(c,o,top-24,top+10);try{h.top(c,top,hw,t,o)}catch(e){}c.restore()}}})(drawHairFront);
 for(const k in H2)OPTS.hair.push([k,H2[k].n]);
})();
