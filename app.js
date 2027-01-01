const $=i=>document.getElementById(i), M=$('m'), dlg=$('dlg'), WEB=!!self.LECTURA_WEB;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}, keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const day=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fecha=s=>{const [y,m,d]=String(s).split('-').map(Number);return y&&m&&d?new Date(y,m-1,d).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'}):''};
const plain=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,7);

/* Datos: cada elemento es un documento {k,t}. k: 'b' libro, 's' sesión de lectura, 'a' ajustes. t: último cambio; del: borrado.
   Libro: ti título, au autor, pg páginas, ge género, st estado (tbr|now|read|dnf), cur página actual, ra nota 0-5, rv reseña, ct citas (una por línea),
   mo ambientes, pa país, ex extensión c|m|l, de argumento, fav, soon, mi minutos al día para este libro, d0 inicio, d1 fin, co color, cov portada, ad añadido */
const KEY='mi-estanteria-datos';
let R=load(KEY,{}), DEMO=null, V={v:'hoy',f:'all',g:'',o:'new',q:''}, sinc=null;
Object.assign(V,load('mi-estanteria-vista',{}),{q:''});
const H=location.hash.slice(1);
const DB=()=>DEMO||R, items=k=>Object.entries(DB()).filter(([,x])=>x.k===k&&!x.del).map(([id,x])=>({id,...x}));
const books=()=>items('b'), get=id=>DB()[id]&&!DB()[id].del?{id,...DB()[id]}:null, cfg=()=>DB().ajustes||{};
function put(id,x){const o={...x,t:Math.max(Date.now(),(DB()[id]?.t||0)+1)};delete o.id;for(const k in o)if(o[k]===undefined)delete o[k];DB()[id]=o;if(!DEMO){keep(KEY,R);pump()}}
const drop=id=>put(id,{k:DB()[id].k,del:true});

// Sincronización: el cambio más reciente de cada elemento gana, venga del dispositivo que venga
let nube=null,listo=false,ocupado=false,RT={},reint=0;
const pend=()=>Object.keys(R).filter(id=>R[id].t>(RT[id]||0));
const estado=t=>{$('sync').textContent=t};
async function pump(){if(!nube||!listo||ocupado)return;ocupado=true;const n=nube;
  try{for(let id;n===nube&&(id=pend()[0]);){const x=JSON.parse(JSON.stringify(R[id]));estado('Guardando…');await n.put(id,x);if(n===nube)RT[id]=x.t}if(n===nube)estado('Guardado en tu cuenta')}
  catch{if(n===nube){estado('Sin conexión: guardado en este dispositivo');clearTimeout(reint);reint=setTimeout(pump,15000)}}
  ocupado=false;if(n!==nube)pump()}
function link(n){nube=n;listo=false;RT={};const cut=n.watch((docs,cache)=>{if(n!==nube)return;let ch=false;
    for(const [id,x] of docs){if(!x||typeof x.t!=='number')continue;if(!cache)RT[id]=x.t;if(!R[id]||x.t>R[id].t){R[id]=x;ch=true}}
    if(!cache)listo=true;if(ch){keep(KEY,R);if(!DEMO)render(true)}pump()},()=>{if(n===nube)estado('Guardado en este dispositivo')});
  return()=>{if(n===nube)nube=null;listo=false;cut?.()}}
if(WEB)self.lectura={entrar(u,n){const o=load('mi-estanteria-cuenta',null);if(o&&o!==u){R={};keep(KEY,R);render()}keep('mi-estanteria-cuenta',u);return link(n)},pendiente:()=>!!nube&&(!listo||pend().length>0)};
else (async()=>{try{const [db,us]=await Promise.all([window.claude?.use('db'),window.claude?.use('user')]);const id=db&&us&&await us.id();if(!id)return;
  const c=db.collection('data/users/'+id);link({put:(i,x)=>c.doc(i).set(x),watch:(ok,no)=>c.onSnapshot(s=>ok(s.docs.map(d=>[d.id,d.data()]),!!s.metadata?.fromCache),no)})}catch{}})();

// Aspecto de los libros
const COL=['#ee6c1a','#7b4fc9','#ffb27a','#45278a','#c9b0f5','#a13d12','#f5c84b','#2f6f73','#f3dfc6','#a2408f','#8f7be0','#26104a'];
const hash=s=>{let h=7;for(const c of s)h=h*31+c.codePointAt()>>>0;return h};
const col=b=>COL[b.co??hash(b.ti)%COL.length]||COL[0], tx=c=>['#ee6c1a','#ffb27a','#c9b0f5','#f5c84b','#f3dfc6','#8f7be0'].includes(c)?'#26104a':'#fff';
const sty=b=>{const c=col(b);return `--c:${c};--t:${tx(c)}`};
const okImg=u=>typeof u==='string'&&/^https:\/\//.test(u);
const cover=b=>`<div class="cov" style="${sty(b)}"><span>${esc(b.ti)}</span><small>${esc(b.au)}</small>${WEB&&okImg(b.cov)?`<img src="${esc(b.cov)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}</div>`;
const spine=(b,i,a)=>{const h=hash(b.ti+b.au);return `<button class="sp ${i===a.length-1&&a.length>3?'lean':''}" data-b="${b.id}" title="${esc(b.ti)}" style="${sty(b)};--w:${Math.round(Math.min(66,Math.max(34,24+(pgs(b)||280)/14)))}px;--h:${142+h%46}px"><span>${esc(b.ti)}</span></button>`};
const stars=n=>`<span class="st" role="img" aria-label="${String(n).replace('.',',')} de 5"><i style="--p:${n*20}%"></i></span>`;
const ST={tbr:'Pendiente',now:'Leyendo',read:'Leído',dnf:'Abandonado'}, MO=['Ligero','Enganchante','Reconfortante','Emotivo','Oscuro','Denso'];
const EX={c:'Corto',m:'Medio',l:'Largo'}, pgs=b=>b.pg||{c:150,m:300,l:600}[b.ex]||0;
const pct=b=>b.pg?Math.min(100,Math.round((b.cur||0)/b.pg*100)):0;

const TAB={hoy:'Hoy',casa:'Estantería',todos:'Biblioteca',mundo:'Vuelta al mundo',calma:'Elegir',notas:'Reseñas y citas',ano:'Mi año'};
if(TAB[H])V.v=H;
function render(soft){
  const c=cfg();document.documentElement.dataset.p=c.p||'';const nm=c.n||'';$('ttl').textContent=nm?'La estantería de '+nm:'Mi estantería';$('demo').hidden=!DEMO;
  $('nav').innerHTML=Object.keys(TAB).map(k=>`<button data-v="${k}" aria-pressed="${k===V.v}">${TAB[k]}</button>`).join('');
  if(soft&&M.contains(document.activeElement)&&/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
  ({hoy,casa,todos,mundo,calma,notas,ano})[V.v]()}
function go(v){V.v=v;SEL=UNDO=null;keep('mi-estanteria-vista',{...V,q:''});try{history.replaceState(null,'','#'+v)}catch{}render();const n=$('nav'),b=n.querySelector('[aria-pressed=true]');n.scrollLeft=b.offsetLeft-n.offsetLeft-20}
let mt=0;const say=t=>{$('msg').textContent=t;clearTimeout(mt);mt=setTimeout(()=>$('msg').textContent='',5000)};

const nuevo=(a,b)=>(b.ad||'').localeCompare(a.ad||'')||b.t-a.t, fin=(a,b)=>(b.d1||'').localeCompare(a.d1||'')||b.t-a.t;
function casa(){
  const B=books(),now=B.filter(b=>b.st==='now').sort((a,b)=>b.t-a.t),tbr=B.filter(b=>b.st==='tbr').sort((a,b)=>!!b.soon-!!a.soon||nuevo(a,b)),read=B.filter(b=>b.st==='read').sort(fin);
  const sh=(t,a,f,v)=>`<h3><span>${t}</span>${a.length?`<button data-shelf="${f}">Ver los ${a.length}</button>`:''}</h3><div class="shelf">${a.slice(0,60).map(spine).join('')||`<p class="void">${v}</p>`}</div>`;
  M.innerHTML=(!B.length?`<div class="top"><div><h2>Una estantería por estrenar</h2><p style="margin-top:8px;max-width:60ch">Añade el libro que tienes entre manos o empieza por tus tres listas, que ya están dentro.</p></div><div class="row"><button class="go" data-a="add">Añadir libro</button><button class="ln" data-v="mundo">Ver mis listas</button><button class="ln" data-a="imp">Traer mis libros</button><button class="ln" data-a="demoOn">Ver con ejemplos</button></div></div>`
    :now.length?`<h2>Leyendo ahora</h2><div class="now">${now.map(b=>`<article class="card rd"><button class="bk" data-b="${b.id}" aria-label="Abrir ${esc(b.ti)}">${cover(b)}</button><div><h3>${esc(b.ti)}</h3><p class="mu">${esc(b.au)}</p>${b.pg?`${barP(b)}<p class="mu"><b>${pct(b)} %</b>. Página ${b.cur||0} de ${b.pg}. ${ritmo(b)}</p>${b.fl?`<p class="mu">${cuenta(b)}</p>`:''}`:`<p class="mu" style="margin-top:8px">${b.cur?'Página '+b.cur:'Sin prisa'}</p>`}<form class="row" data-pg="${b.id}" style="margin-top:10px"><input id="pg-${b.id}" type="number" min="0" max="${b.pg||99999}" inputmode="numeric" placeholder="Voy por…" aria-label="Página actual de ${esc(b.ti)}" style="width:112px"><button class="ln">Anotar</button><button type="button" class="go" data-end="${b.id}">Terminado</button></form></div></article>`).join('')}</div>`:'')
  +(B.length?`<div class="push"><div><h3 style="font-size:23px">¿Cuál va ahora?</h3><p style="margin-top:6px">Di cuánta energía tienes y qué te apetece, y la estantería elige entre tus pendientes.</p></div><button data-v="calma">Elegir libro</button></div>`:'')
  +`<div class="case">${sh('Por leer',tbr,'tbr','Aquí irán los libros que quieres leer.')}${sh('Leídos',read,'read','Aquí se quedarán los que vayas terminando.')}</div>`}

// Elegir varios libros para eliminarlos: SEL es el conjunto de ids elegidos (null = apagado); UNDO guarda los últimos eliminados
let SEL=null, UNDO=null;
const filtrados=()=>{const q=plain(V.q);return books().filter(b=>(V.f==='all'||(V.f==='fav'?b.fav:b.st===V.f))&&(!V.g||b.ge===V.g)&&(!q||plain(b.ti+' '+b.au+' '+b.ge+' '+(b.pa||'')).includes(q)))};
function barra(){const o=$('sb');if(!o)return;const n=SEL?.size||0,f=filtrados(),oc=n-f.filter(b=>SEL?.has(b.id)).length;
  o.innerHTML=SEL?`<div class="sel"><b role="status">${n?`${n} ${n===1?'libro elegido':'libros elegidos'}${oc?` (${oc} no ${oc===1?'se ve':'se ven'} con este filtro)`:''}`:'Toca los libros que quieras eliminar'}</b><div class="row"><button class="ln" data-a="selT">${f.length&&f.every(b=>SEL.has(b.id))?'Quitar todos':'Elegir todos'}</button><button class="ln" data-a="selX">Cancelar</button><button class="go" data-a="selD" ${n?'':'disabled'}>Eliminar${n?' '+n:''}</button></div></div>`
  :UNDO?`<div class="sel"><b role="status">${UNDO.length} ${UNDO.length===1?'libro eliminado':'libros eliminados'}</b><button class="ln" data-a="undo">Deshacer</button></div>`:books().length?'<button class="ln" data-a="sel" style="margin-bottom:18px">Elegir varios para eliminar</button>':''}
function lista(){const a=filtrados();
  a.sort({new:nuevo,ti:(x,y)=>x.ti.localeCompare(y.ti,'es'),au:(x,y)=>(x.au||'').localeCompare(y.au||'','es'),ra:(x,y)=>(y.ra||0)-(x.ra||0),pg:(x,y)=>(x.pg||9999)-(y.pg||9999)}[V.o]);
  return a.length?`<div class="grid">${a.map(b=>`<button class="bk" ${SEL?`data-pick="${b.id}" aria-pressed="${SEL.has(b.id)}"`:`data-b="${b.id}"`}>${cover(b)}<b>${esc(b.ti)}</b><span class="mu">${esc(b.au)}</span>${b.ra?stars(b.ra):b.st==='now'&&b.pg?`${barP(b)}<span class="mu">${pct(b)} % leído</span>`:`<span class="mu">${ST[b.st]}</span>`}</button>`).join('')}</div>`:`<p>${books().length?'No hay libros con esos filtros.':'Todavía no hay libros. Añade el primero o trae una lista desde Ajustes.'}</p>`}
function todos(){const B=books(),n=f=>B.filter(b=>f==='all'||(f==='fav'?b.fav:b.st===f)).length,ge=[...new Set(B.map(b=>b.ge).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));if(V.g&&!ge.includes(V.g))V.g='';
  M.innerHTML=`<div class="chips" style="margin-bottom:14px">${[['all','Todos'],['tbr','Pendientes'],['now','Leyendo'],['read','Leídos'],['dnf','Abandonados'],['fav','Favoritos']].map(([k,t])=>`<button data-f="${k}" aria-pressed="${V.f===k}">${t} ${n(k)}</button>`).join('')}</div>
  <div class="f" style="margin-bottom:22px;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr))"><label>Buscar<input id="q" type="search" value="${esc(V.q)}" placeholder="Título, autora, género o país"></label><label>Género<select id="g"><option value="">Todos</option>${ge.map(x=>`<option ${x===V.g?'selected':''}>${esc(x)}</option>`).join('')}</select></label><label>Ordenar por<select id="o">${[['new','Añadidos hace poco'],['ti','Título'],['au','Autor'],['ra','Mejor puntuados'],['pg','Más cortos primero']].map(([k,t])=>`<option value="${k}" ${k===V.o?'selected':''}>${t}</option>`).join('')}</select></label></div><div id="sb"></div><div id="ls">${lista()}</div>`;barra()}

// Vuelta al mundo: listas de partida y países leídos
const PAI=()=>[...new Set([...Object.values(MAPA).flat(),...books().map(b=>b.pa).filter(Boolean)])].sort((a,b)=>a.localeCompare(b,'es'));
const sellos=()=>new Set(books().filter(b=>b.st==='read'&&b.pa).map(b=>plain(b.pa)));
const SUELTAS=new Set(['ligera','engancha','podcast']);
const visto=()=>LISTAS[V.l][2].filter(b=>SUELTAS.has(V.l)||MAPA[V.lc].includes(b.pa));
function mundo(){if(!LISTAS[V.l])V.l='paises';if(!MAPA[V.c])V.c='Europa';if(!MAPA[V.lc])V.lc=V.c;const B=books(),S=sellos(),P=PAI(),d=LISTAS[V.l][1],L=visto(),X=L.map(b=>[b,B.find(y=>same(b,y))]),hay=X.filter(x=>x[1]).length,le=X.filter(x=>x[1]?.st==='read').length;
  M.innerHTML=`<div class="top"><div><h2>${S.size?`${S.size} ${S.size===1?'país leído':'países leídos'} de ${Object.values(MAPA).flat().length}`:'Tu pasaporte está en blanco'}</h2><p style="margin-top:8px;max-width:62ch">Cada libro que termines sella su país. Sirve cualquiera: pon el país en su ficha.</p></div></div>
  ${S.size?`<div class="pas" style="margin-bottom:22px">${P.filter(p=>S.has(plain(p))).filter((p,i,l)=>l.findIndex(q=>plain(q)===plain(p))===i).map(p=>`<button class="ok" data-pa="${esc(p)}" style="--g:${hash(p)%9-4}deg">${esc(p)}</button>`).join('')}</div>`:''}
  <h3>Países por leer</h3><div class="chips" style="margin:12px 0 14px" role="group" aria-label="Continente">${Object.keys(MAPA).map(k=>`<button data-cn="${k}" aria-pressed="${k===V.c}">${k} ${MAPA[k].filter(p=>S.has(plain(p))).length}/${MAPA[k].length}</button>`).join('')}</div>
  <p class="mu" style="margin-bottom:12px">Toca un país para ver qué leer de allí.</p><div class="pas">${MAPA[V.c].filter(p=>!S.has(plain(p))).map(p=>`<button data-pa="${p}">${p}</button>`).join('')||'<p>Has leído todos los países de este continente.</p>'}</div>
  <h3 style="margin-top:34px">Ideas de tus listas</h3>
  <div class="chips" style="margin:12px 0 18px">${Object.keys(LISTAS).map(k=>`<button data-l="${k}" aria-pressed="${k===V.l}">${LISTAS[k][0]}</button>`).join('')}</div>
  ${SUELTAS.has(V.l)?'':`<div class="chips" style="margin-bottom:18px" role="group" aria-label="Continente de las ideas">${Object.keys(MAPA).map(k=>`<button data-lc="${k}" aria-pressed="${k===V.lc}">${k}</button>`).join('')}</div>`}
  <div class="top"><p style="max-width:52ch">${d} ${SUELTAS.has(V.l)?'':`${V.lc}: ${L.length} ${L.length===1?'país':'países'}.`} ${le?`Llevas ${le} de ${L.length}.`:''}</p>${hay<L.length?`<button class="ln" data-a="toda">${hay?`Guardar los ${L.length-hay} que faltan`:SUELTAS.has(V.l)?'Guardar toda la lista':`Guardar los ${L.length} de ${V.lc}`}</button>`:''}</div>
  <div class="li">${X.map(([b,y],i)=>`<article class="card" tabindex="-1" data-de="${esc(b.pa)}"><div class="cov" style="${sty(y||b)}"><span>${esc(b.ti)}</span></div><div><p class="mu">${esc(b.pa)}, ${EX[b.ex].toLowerCase()}${b.pod?`. Unas ${horas(b.pg*porPag())}`:''}${b.fl?`. <b>Episodio: ${diaMes(b.fl)}</b>`:''}</p><h3>${esc(b.ti)}</h3><p class="mu">${esc(b.au)}</p><p style="margin:6px 0 10px">${esc(b.de)}</p>${y?`<button class="ln" data-b="${y.id}">${ST[y.st]}</button>`:`<div class="row"><button class="go" data-gu="${i}">Guardar</button>${b.pod?`<button class="ln" data-fe="${i}">Leer para una fecha</button>`:''}<button class="ln" data-ya="${i}">Ya lo leí</button></div>`}${SUELTAS.has(V.l)?'':`<button class="otro" data-otro="${esc(b.pa)}">Añadir otro libro de este país</button>`}</div></article>`).join('')}</div>`}

// Qué leo hoy
const IDEAS=['Relee tu capítulo favorito de un libro que ya conoces. Releer también es leer.','Cambia de formato: un cómic, un audiolibro o un cuento de diez páginas.','Abandona sin culpa el libro que se te atraganta. Puedes volver otro día, o no.','Deja el móvil en otra habitación solo durante cinco minutos.','Lee en un sitio distinto: un banco, una cafetería, la bañera.','Lee solo la primera página de tres libros y quédate con el que te pida la segunda.','Prueba un género que nunca eliges. Si no te engancha, no pasa nada.','Lee en voz alta un poema. Uno.','Queda con alguien para leer en silencio y hablar después.','Descansa unos días a propósito. Los libros no se van a mover.'];
let id0=new Date().getDate()%IDEAS.length, K={e:'',w:'',r:null,done:null,min:0,bk:null};
const CUR=[['poca','Poca'],['media','Normal'],['mucha','Mucha']], QUE=[['corto','Algo corto'],['Reconfortante','Que me abrace'],['Enganchante','Que me enganche'],['Emotivo','Que me emocione'],['viaje','Un país nuevo'],['otro','Otro género']];
function calma(){const B=books(),r=K.r&&get(K.r.id);
  M.innerHTML=`<div class="top"><div><h2>¿Qué leo ahora?</h2><p style="margin-top:8px;max-width:62ch">Di cuánta energía tienes y qué te apetece, y la estantería elige entre tus pendientes.</p></div></div>
  <section class="card">${B.some(b=>b.st==='tbr')?`<p style="margin:10px 0 6px;font-weight:500">¿Cuánta energía tienes?</p><div class="chips">${CUR.map(([k,t])=>`<button data-e="${k}" aria-pressed="${K.e===k}">${t}</button>`).join('')}</div><p style="margin:14px 0 6px;font-weight:500">¿Qué te apetece?</p><div class="chips">${QUE.map(([k,t])=>`<button data-w="${k}" aria-pressed="${K.w===k}">${t}</button>`).join('')}</div>
  ${r?`<div class="pick">${cover(r)}<div><h3>${esc(r.ti)}</h3><p class="mu">${esc(r.au)}</p>${r.de?`<p style="margin-top:8px">${esc(r.de)}</p>`:""}<p style="margin:8px 0 12px">${esc(K.r.why)}</p><div class="row"><button class="go" data-start="${r.id}">Empezarlo</button><button class="ln" data-a="pick">Otro</button></div></div></div>`:'<button class="go" data-a="pick" style="margin-top:16px">Elige por mí</button>'}`:'<p style="margin-top:10px">Añade algún libro pendiente y te ayudo a elegir según las ganas que tengas.</p><div class="row" style="margin-top:14px"><button class="go" data-a="add">Añadir libro</button><button class="ln" data-a="eng">Ver libros que enganchan</button></div>'}</section>
  <section class="card" style="margin-top:20px"><div class="top" style="margin:0"><div><h3>Una idea pequeña</h3><p style="margin-top:8px;font-size:19px;max-width:60ch">${IDEAS[id0]}</p></div><button class="ln" data-a="idea">Otra idea</button></div></section>`}
function pick(){const prev=K.r?.id,fg={};books().filter(b=>b.st==='read').forEach(b=>fg[b.ge]=(fg[b.ge]||0)+1);
  const a=books().filter(b=>b.st==='tbr').map(b=>{let s=Math.random()*2,y=[];const p=pgs(b)||300,mo=b.mo||[];
    if(K.e==='poca'){s+=p<220?3:p>450?-3:0;if(mo.includes('Ligero')){s+=2;y.push('es ligero')}if(mo.includes('Denso'))s-=3}
    if(K.e==='mucha'&&(p>400||mo.includes('Denso'))){s+=2;y.push('tienes energía para uno con cuerpo')}
    if(K.w==='corto'&&pgs(b)){s+=p<250?4:p>350?-3:0}
    if(MO.includes(K.w)&&mo.includes(K.w)){s+=5;y.push('lo marcaste como '+K.w.toLowerCase())}
    if(K.w==='otro'&&b.ge&&!fg[b.ge]){s+=4;y.push('es un género que aún no has leído aquí')}
    if(pgs(b)&&p<250&&(K.e==='poca'||K.w==='corto'))y.unshift(b.pg?`solo tiene ${p} páginas`:'es corto');
    if(K.w==='viaje'&&b.pa&&!sellos().has(plain(b.pa))){s+=5;y.push('aún no has leído nada de este país: '+b.pa)}
    if(b.soon){s+=1.5;y.push('querías leerlo pronto')}
    if(b.id===prev)s-=50;return{id:b.id,s,y}}).sort((x,y)=>y.s-x.s)[0];
  if(a)K.r={id:a.id,why:a.y.length?'Porque '+a.y.slice(0,2).join(' y ')+'.':'Porque a veces lo mejor es dejarse sorprender.'};calma()}
const cits=b=>String(b.ct||'').split('\n').map(x=>x.trim()).filter(Boolean);
let bn='';
function notas(){
  M.innerHTML=`<label style="margin-bottom:18px">Buscar en citas y reseñas<input id="qn" type="search" value="${esc(bn)}" placeholder="Texto, libro o autora"></label><div id="ln"></div>`;listaN()}
function listaN(){const q=plain(bn),va=(t,b)=>!q||plain(t+' '+b.ti+' '+b.au).includes(q),B=books(),c=B.flatMap(b=>cits(b).map(x=>[x,b])).filter(([x,b])=>va(x,b)),r=B.filter(b=>b.rv&&va(b.rv,b)).sort(fin),nada=t=>`<p style="margin-top:12px">${q?'Nada coincide con tu búsqueda.':t}</p>`;
  $('ln').innerHTML=`<div class="two"><section class="card"><h2>Citas</h2>${c.map(([x,b])=>`<div class="q c"><p>«${esc(x.replace(/^[«"“]|[»"”]$/g,''))}»</p><div class="row"><button data-b="${b.id}">${esc(b.ti)}</button><button data-a="cc" data-txt="${esc(x+'\n— '+b.ti)}">Copiar</button></div></div>`).join('')||nada('Las frases que guardes al terminar un rato o en la ficha de cada libro aparecerán aquí.')}</section><section class="card"><h2>Reseñas</h2>${r.map(b=>`<div class="q">${b.ra?stars(b.ra):''}<p>${esc(b.rv)}</p><button data-b="${b.id}">${esc(b.ti)}</button></div>`).join('')||nada('Cuando escribas qué te pareció un libro, lo leerás aquí.')}</section></div>`}

function ano(){const B=books(),Y=[...new Set([String(new Date().getFullYear()),...B.filter(b=>b.st==='read'&&b.d1).map(b=>b.d1.slice(0,4))])].sort().reverse();if(!Y.includes(V.y))V.y=Y[0];
  const r=B.filter(b=>b.st==='read'&&b.d1?.startsWith(V.y)),ra=r.filter(b=>b.ra),pg=r.reduce((a,b)=>a+(b.pg||0),0),mo=Array(12).fill(0);r.forEach(b=>mo[+b.d1.slice(5,7)-1]++);const mx=Math.max(1,...mo),g={};r.forEach(b=>g[b.ge||'Sin género']=(g[b.ge||'Sin género']||0)+1);const G=Object.entries(g).sort((a,b)=>b[1]-a[1]).slice(0,6),goal=cfg().g,sf=B.filter(b=>b.st==='read'&&!b.d1).length,top=[...ra].sort((a,b)=>b.ra-a.ra||!!b.fav-!!a.fav).slice(0,4);
  M.innerHTML=`<div class="top"><h2>Mi ${V.y} en libros</h2>${Y.length>1?`<div class="chips">${Y.map(y=>`<button data-y="${y}" aria-pressed="${y===V.y}">${y}</button>`).join('')}</div>`:''}</div>
  <div class="big"><div><b>${r.length}</b>${r.length===1?'libro leído':'libros leídos'}</div><div><b>${pg.toLocaleString('es-ES')}</b>páginas</div><div><b>${new Set(r.map(b=>plain(b.pa)).filter(Boolean)).size}</b>países</div><div><b>${ra.length?(ra.reduce((a,b)=>a+b.ra,0)/ra.length).toLocaleString('es-ES',{maximumFractionDigits:1}):'–'}</b>nota media</div>${goal?`<div><b>${r.length}/${goal}</b>de tu meta</div>`:''}</div>
  <div class="two"><section class="card"><h3>Libros por mes</h3><div class="mo" style="margin-top:14px">${mo.map((n,i)=>`<div><i style="--p:${n/mx*82}%"></i><span>${n||'·'}<br>${'EFMAMJJASOND'[i]}</span></div>`).join('')}</div></section><section class="card"><h3>Géneros</h3>${G.map(([k,n])=>`<div class="hb"><span>${esc(k)}</span><div class="bar"><i style="--p:${n/G[0][1]*100}%"></i></div><b>${n}</b></div>`).join('')||'<p style="margin-top:10px">Aparecerán con el primer libro que termines.</p>'}</section></div>
  ${top.length?`<h2 style="margin:26px 0 14px">Los que más te gustaron</h2><div class="grid">${top.map(b=>`<button class="bk" data-b="${b.id}">${cover(b)}<b>${esc(b.ti)}</b>${stars(b.ra)}</button>`).join('')}</div>`:''}${sf?`<p class="mu" style="margin-top:20px">${sf} ${sf===1?'libro leído no tiene':'libros leídos no tienen'} fecha de fin y no se ${sf===1?'cuenta':'cuentan'} aquí.</p>`:''}${estad()}`}

// Progreso: ventana rápida para anotar la página al tocar un libro que se está leyendo
let PG='';
const barP=b=>b.pg?`<div class="bar" role="progressbar" aria-label="Leído" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct(b)}"><i style="--p:${pct(b)}%"></i></div>`:'';
const leyendo=()=>{const a=books().filter(b=>b.st==='now').sort((a,b)=>b.t-a.t);return a.length?`<section class="card" style="margin-top:20px"><h3>Leyendo ahora</h3><p class="mu">${reparto(a)||'Toca un libro para anotar tu página y decidir cuánto leer al día.'}</p>${a.map(b=>`<button class="av" data-b="${b.id}">${cover(b)}<span><b>${esc(b.ti)}</b>${barP(b)}<span class="mu">${b.pg?`Página ${b.cur||0} de ${b.pg}`:b.cur?`Página ${b.cur}. Falta el total de páginas`:'Sin empezar a anotar'}</span>${b.mi?`<span>${cap(cuota(b.mi))} al día, ${b.mi} min</span>`:''}</span><strong>${b.pg?pct(b)+' %':'Anotar'}</strong></button>`).join('')}</section>`:''};
function prog(id){const b=get(id);if(!b)return;F=null;PG=id;
  dlg.innerHTML=`<div class="top"><h2 id="dt">¿Por qué página vas?</h2><button data-a="close">Cerrar</button></div><form id="fa" autocomplete="off"><div class="rd">${cover(b)}<div><h3>${esc(b.ti)}</h3><p class="mu">${esc(b.au)}</p><p class="pc" id="g-t"></p><div class="bar"><i id="g-b"></i></div><p class="mu" id="g-m" role="status"></p></div></div>
  <div class="f" style="margin-top:18px;grid-template-columns:repeat(2,minmax(0,1fr))"><label>Voy por la página<input id="g-c" type="number" min="0" max="20000" inputmode="numeric" value="${b.cur||''}" placeholder="0"></label><label>Páginas del libro<input id="g-p" type="number" min="1" max="20000" inputmode="numeric" value="${b.pg||''}"></label></div>
  <div class="chips" style="margin-top:14px" role="group" aria-label="Sumar páginas">${[1,5,10,20].map(n=>`<button type="button" data-su="${n}" aria-label="Sumar ${n} ${n===1?'página':'páginas'}">+${n}</button>`).join('')}</div>
  <div class="dz"><label>Minutos al día para este libro<input id="g-i" type="number" min="0" max="600" inputmode="numeric" value="${b.mi||''}" placeholder="Sin decidir"></label><div class="chips" style="margin-top:10px" role="group" aria-label="Minutos al día">${[10,15,20,30,45].map(n=>`<button type="button" data-mn="${n}">${n}</button>`).join('')}</div><p id="g-r" role="status" style="margin-top:10px"></p></div>
  <div class="row" style="margin-top:20px"><button class="go">Guardar</button><button type="button" class="ln" data-end="${b.id}">Terminado</button><button type="button" class="ln" data-fi="${b.id}">Ver ficha</button></div></form>`;
  progV();if(!dlg.open)dlg.showModal();dlg.scrollTop=0;const i=$('g-c');i.focus();i.select()}
function progV(){const c=Math.max(0,+$('g-c').value||0),pg=+$('g-p').value||0,p=pct({pg,cur:c});$('g-t').textContent=pg?p+' %':'';$('g-b').style.setProperty('--p',p+'%');
  $('g-m').textContent=!pg?'Pon cuántas páginas tiene y verás el porcentaje.':c>=pg?'Al guardar, lo marcarás como terminado.':`Te ${pg-c===1?'queda 1 página':`quedan ${pg-c} páginas`}.`;
  const m=Math.max(0,+$('g-i').value||0);dlg.querySelectorAll('[data-mn]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.mn===m));$('g-r').innerHTML=objetivo({...get(PG),pg,cur:c},m)}

// Ficha de un libro
let F=null; // {id,x}
const GEN=['Novela','Romance','Fantasía','Ciencia ficción','Misterio','Thriller','Terror','Histórica','Clásico','Juvenil','Poesía','Cómic y manga','Ensayo','Biografía','Autoayuda'];
function ficha(id,over){const b=id?get(id):null;F={id:id||'',x:{ti:'',au:'',st:'tbr',mo:[],...b,...over}};if(id&&!b)return;drawF();if(!dlg.open)dlg.showModal();$(over?.st==='read'?'f-ra':'f-ti')?.focus()}
function drawF(){const x=F.x,I=(k,t,a='')=>`<label>${t}<input id="f-${k}" value="${esc(x[k]||'')}" ${a}></label>`;
  dlg.innerHTML=`<form id="ff" autocomplete="off"><div class="top"><h2 id="dt">${F.id?'Ficha del libro':'Añadir un libro'}</h2><button type="button" data-a="close">Cerrar</button></div>
  ${!F.id&&WEB?`<div class="row" style="flex-wrap:nowrap;margin-bottom:8px"><input id="bq" type="search" placeholder="Busca por título o autora" aria-label="Buscar en internet"><button type="button" class="go" data-a="find">Buscar</button></div><div class="res" id="rs" aria-live="polite"></div><p class="mu" style="margin:8px 0 14px">O escríbelo a mano:</p>`:''}
  ${x.de?`<p style="margin-bottom:14px">${esc(x.de)}</p>`:""}${F.id&&x.st==='tbr'?'<div class="row" style="margin-bottom:14px"><button type="button" class="ln" data-a="ley">Ya lo estoy leyendo: anotar página</button></div>':''}<div class="f">${I('ti','Título','required maxlength="300"')}${I('au','Autora o autor','maxlength="200"')}<div class="all chips" role="group" aria-label="Estado">${Object.keys(ST).map(k=>`<button type="button" data-st="${k}" aria-pressed="${x.st===k}">${ST[k]}</button>`).join('')}</div>
  ${I('pg','Páginas','type="number" min="1" max="20000" inputmode="numeric"')}${x.st==='now'||x.st==='dnf'?I('cur','Voy por la página','type="number" min="0" inputmode="numeric"'):`<label>Género<input id="f-ge" list="gl" value="${esc(x.ge)}" maxlength="60"></label>`}
  ${x.st==='now'||x.st==='dnf'?`<label>Género<input id="f-ge" list="gl" value="${esc(x.ge)}" maxlength="60"></label>`:''}<label class="all">País del libro o de quien lo escribe<input id="f-pa" list="pl" value="${esc(x.pa)}" maxlength="60" placeholder="Cuenta para tu vuelta al mundo"></label><datalist id="pl">${PAI().map(g=>`<option>${esc(g)}</option>`).join("")}</datalist><datalist id="gl">${GEN.map(g=>`<option>${g}</option>`).join('')}</datalist>
  ${x.st==='tbr'||x.st==='now'?`<div class="all"><label>Quiero acabarlo para el día (opcional)<input id="f-fl" type="date" value="${esc(x.fl)}"></label><p class="mu" id="flx" role="status" style="margin-top:6px">${cuenta(x)}</p><label class="ck" style="margin-top:6px"><input id="f-pod" type="checkbox" ${x.pod?'checked':''}>Es para el podcast The Book Club</label></div>`:''}
  ${x.st!=='tbr'?I('d0','Empezado','type="date"'):''}${x.st==='read'||x.st==='dnf'?I('d1',x.st==='read'?'Terminado':'Dejado','type="date"'):''}
  <div class="all"><p style="font-weight:500;font-size:15px;margin-bottom:6px">¿Cómo es?</p><div class="chips">${MO.map(m=>`<button type="button" data-mo="${m}" aria-pressed="${(x.mo||[]).includes(m)}">${m}</button>`).join('')}</div></div>
  ${x.st==='tbr'?'':`<div class="all"><label for="f-ra">Mi nota <span class="mu" id="rl">${x.ra?String(x.ra).replace('.',',')+' de 5':'Sin puntuar'}</span></label><div class="rate"><span class="st" aria-hidden="true"><i id="ri" style="--p:${(x.ra||0)*20}%"></i></span><input id="f-ra" type="range" min="0" max="5" step="0.5" value="${x.ra||0}"></div></div><label class="all">Qué me pareció<textarea id="f-rv" maxlength="20000">${esc(x.rv)}</textarea></label><label class="all">Citas que quiero recordar (una por línea)<textarea id="f-ct" maxlength="20000">${esc(x.ct)}</textarea></label>`}
  ${x.st==='tbr'?`<label class="all">Por qué quiero leerlo<textarea id="f-no" maxlength="4000">${esc(x.no)}</textarea></label>`:''}
  <label class="ck"><input id="f-fav" type="checkbox" ${x.fav?'checked':''}>Favorito</label>${x.st==='tbr'?`<label class="ck"><input id="f-soon" type="checkbox" ${x.soon?'checked':''}>Quiero leerlo pronto</label>`:''}
  <div class="all"><p style="font-weight:500;font-size:15px;margin-bottom:6px">Color del lomo</p><div class="row">${COL.map((c,i)=>`<button type="button" data-co="${i}" aria-label="Color ${i+1}" aria-pressed="${col(x)===c}" style="background:${c};width:44px;padding:0;border:4px solid ${col(x)===c?'var(--ink)':'transparent'}"></button>`).join('')}</div></div></div>
  <div class="row" style="margin-top:20px;justify-content:space-between"><button class="go">Guardar</button>${F.id?'<button type="button" data-a="del" style="color:var(--bad)">Eliminar libro</button>':''}</div></form>`}
function readF(){const x=F.x;for(const k of ['ti','au','ge','pa','rv','ct','no','d0','d1','fl'])if($('f-'+k))x[k]=$('f-'+k).value;for(const k of ['pg','cur','ra'])if($('f-'+k))x[k]=Number($('f-'+k).value)||0;for(const k of ['fav','soon','pod'])if($('f-'+k))x[k]=$('f-'+k).checked}
function setSt(s){readF();const x=F.x;x.st=s;if(s!=='tbr'&&!x.d0&&s==='now')x.d0=day();if((s==='read'||s==='dnf')&&!x.d1)x.d1=day();if(s==='tbr'||s==='now')x.d1='';drawF()}
function saveF(){readF();const x=F.x;x.ti=x.ti.trim();x.au=(x.au||'').trim();x.ge=(x.ge||'').trim();x.pa=(x.pa||'').trim();if(!x.ti)return;if(x.st==='read'&&x.pg)x.cur=x.pg;
  if(!F.id&&books().some(b=>same(b,x))&&!F.dup){F.dup=true;$('dt').textContent='Ya tienes este libro. Guarda otra vez para repetirlo.';dlg.scrollTop=0;return}
  put(F.id||uid('b'),{...x,k:'b',ad:x.ad||day()});close();render();say('Guardado')}
const close=()=>{F=null;dlg.close()}, same=(a,b)=>plain(a.ti)===plain(b.ti)&&plain(a.au)===plain(b.au);

// Búsqueda de libros (solo en la web): Google Books y, si falla, Open Library
let RS=[],bqn=0;
async function find(){const q=$('bq').value.trim();if(!q)return;const n=++bqn,o=$('rs');o.textContent='Buscando…';RS=[];
  const J=async u=>{const r=await fetch(u);if(!r.ok)throw r.status;return r.json()};
  try{const j=await J('https://www.googleapis.com/books/v1/volumes?maxResults=8&printType=books&q='+encodeURIComponent(q));RS=(j.items||[]).map(({volumeInfo:v})=>({ti:v.title+(v.subtitle&&v.title.length<20?': '+v.subtitle:''),au:(v.authors||[]).join(', '),pg:v.pageCount||0,cov:(v.imageLinks?.thumbnail||'').replace(/^http:/,'https:')}))}catch{}
  if(!RS.length)try{const j=await J('https://openlibrary.org/search.json?limit=8&fields=title,author_name,number_of_pages_median,cover_i&q='+encodeURIComponent(q));RS=(j.docs||[]).map(v=>({ti:v.title,au:(v.author_name||[]).slice(0,2).join(', '),pg:v.number_of_pages_median||0,cov:v.cover_i?`https://covers.openlibrary.org/b/id/${v.cover_i}-M.jpg`:''}))}catch{if(n===bqn&&o.isConnected)o.textContent='No se pudo buscar ahora. Escribe el título a mano.';return}
  if(n!==bqn||!o.isConnected)return;o.innerHTML=RS.map((b,i)=>`<button type="button" data-rs="${i}">${okImg(b.cov)?`<img src="${esc(b.cov)}" alt="" referrerpolicy="no-referrer">`:'<i></i>'}<span><b>${esc(b.ti)}</b><br><span class="mu">${esc(b.au)}${b.pg?', '+b.pg+' páginas':''}</span></span></button>`).join('')||'Sin resultados. Escríbelo a mano.'}

// Ajustes, importación y copia
function ajustes(imp){F=null;const c=cfg();dlg.innerHTML=`<div class="top"><h2 id="dt">Ajustes</h2><button data-a="close">Cerrar</button></div><form id="fs" class="f"><label>Nombre<input id="s-n" value="${esc(c.n)}" maxlength="40" placeholder="Para el título"></label><label>Meta de libros al año (opcional)<input id="s-g" type="number" min="0" max="999" value="${c.g||''}" placeholder="Sin meta"></label><div class="all"><p style="font-weight:500;font-size:15px;margin-bottom:6px">Color</p><div class="chips">${[['','Lila y naranja'],['vino','Vino']].map(([k,t])=>`<button type="button" data-pal="${k}" aria-pressed="${(c.p||'')===k}">${t}</button>`).join('')}</div></div><div class="all"><button class="go">Guardar ajustes</button></div></form>
  <h3 id="imp" style="margin:26px 0 8px">Traer mis libros</h3><p class="mu">Pega un libro por línea, por ejemplo «Rebeca - Daphne du Maurier». Entrarán como pendientes.</p><p class="mu" style="margin-top:8px">¿Usas «Mi hábito de lectura»? Allí, en Progreso, pulsa «Copiar todos mis datos» y pégalos aquí: vienen los libros, los ratos de lectura y las citas.</p><textarea id="i-t" aria-label="Lista de libros" style="margin:10px 0"></textarea><button class="ln" data-a="paste">Añadir lo pegado</button>
  <label style="margin-top:20px">Desde Goodreads: exporta tu biblioteca en Import and export y elige aquí el archivo CSV<input id="i-f" type="file" accept=".csv,text/csv" style="padding:8px 0"></label>
  <h3 style="margin:26px 0 8px">Copia de seguridad</h3><div class="row"><button class="ln" data-a="bkp">Copiar todos mis datos</button><button class="ln" data-a="res">Restaurar la copia pegada arriba</button></div><p id="im" role="status" style="margin-top:12px;font-weight:500"></p>`;if(!dlg.open)dlg.showModal();if(imp){$('imp').scrollIntoView();$('i-t').focus()}}
const info=t=>{if($('im')){$('im').textContent=t;$('im').scrollIntoView({block:'nearest'})}};
function meter(a){const B=books();let n=0;for(const x of a){if(!x.ti||B.some(b=>same(b,x)))continue;B.push(x);DB()[uid('b')+n]={k:'b',ad:day(),mo:[],...x,t:Date.now()};n++}if(!DEMO){keep(KEY,R);pump()}render();info(n?`${n} ${n===1?'libro añadido':'libros añadidos'}${a.length>n?`. ${a.length-n} ya estaban.`:'.'}`:'No había libros nuevos que añadir.')}
const lineas=t=>t.split('\n').map(l=>l.replace(/^\s*(?:[-*•·]|\d+[.)])\s+/,'').trim()).filter(Boolean).map(l=>{const m=l.match(/^(.+?)(?:\s+[-–—]\s+|\s*;\s*|\t+|,\s+de\s+)(.+)$/);return{ti:(m?m[1]:l).slice(0,300),au:m?m[2].slice(0,200):'',st:'tbr'}});
function csv(t){const r=[];let c='',a=[],q=false;t=t.replace(/^\ufeff/,'');for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=x}else if(x==='"')q=true;else if(x===','){a.push(c);c=''}else if(x==='\n'){a.push(c.replace(/\r$/,''));r.push(a);a=[];c=''}else c+=x}if(c||a.length){a.push(c);r.push(a)}return r}
function goodreads(t){const [h,...r]=csv(t),i=k=>h?.indexOf(k);if(i('Title')<0||i('Exclusive Shelf')<0)return null;const g=(x,k)=>x[i(k)]||'',f=s=>/^\d{4}\/\d\d\/\d\d$/.test(s)?s.replaceAll('/','-'):'';
  return r.filter(x=>g(x,'Title')).map(x=>{const s=g(x,'Exclusive Shelf'),st={read:'read','currently-reading':'now','to-read':'tbr'}[s]||(/dnf|abandon|not-finish/.test(s)?'dnf':'tbr'),pg=+g(x,'Number of Pages')||0;return{ti:g(x,'Title'),au:g(x,'Author'),pg,st,ra:+g(x,'My Rating')||0,d1:st==='read'?f(g(x,'Date Read')):'',ad:f(g(x,'Date Added'))||day(),rv:g(x,'My Review').replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,''),cur:st==='read'?pg:0}})}

// Trae la copia de la app «Mi hábito de lectura»; repetirlo no duplica nada
function habito(t){let o;try{o=JSON.parse(t)}catch{}if(o?.app!=='lectura')return'';const L=k=>(Array.isArray(o[k])?o[k]:[]).filter(x=>x&&/^[\w-]{1,70}$/.test(x.id)),m={};let nb=0,nu=0,ns=0,nc=0,sin=0;
  for(const b of L('books')){if(!b.title)continue;const x={ti:String(b.title).slice(0,300),au:String(b.author||'').slice(0,200)},y=books().find(z=>same(z,x));const st={leyendo:'now',terminado:'read',abandonado:'dnf'}[b.status]||'tbr';if(y){m[b.id]=y.id;if(y.st==='tbr'&&st!=='tbr'){put(y.id,{...y,st,pg:y.pg||+b.pages||0,cur:+b.page||0,d1:st==='read'?String(b.done||''):''});nu++}continue}m[b.id]='h'+b.id;
    put('h'+b.id,{k:'b',...x,pg:+b.pages||0,cur:+b.page||0,st,d1:st==='read'?String(b.done||''):'',de:String(b.hook||''),mo:[],ad:/^\d{4}-\d\d-\d\d/.test(b.at)?b.at.slice(0,10):day()});nb++}
  for(const s of L('sessions'))if(+s.min&&/^\d{4}-\d\d-\d\d$/.test(s.date)&&!DB()['h'+s.id]){put('h'+s.id,{k:'s',b:m[s.book]||'',m:+s.min,d:s.date,p0:+s.from||0,p1:+s.to||0});ns++}
  for(const c of L('notes')){const b=get(m[c.book]);if(!c.text)continue;if(!b){sin++;continue}const l=String(c.text).replace(/\s*\n\s*/g,' ').trim();if(cits(b).includes(l))continue;put(b.id,{...b,ct:(b.ct?b.ct+'\n':'')+l});nc++}
  const o2=o.settings;if(o2&&typeof o2==='object'&&!cfg().md)put('ajustes',{...cfg(),k:'a',md:+o2.goal||PLAN.md,cue:String(o2.cue||'').slice(0,80),lu:String(o2.place||'').slice(0,80),ho:String(o2.time||''),g:+cfg().g||+o2.year||0});
  return`Traído: libros ${nb}, libros puestos al día ${nu}, ratos de lectura ${ns}, citas ${nc}.${sin?` Citas sin libro asignado que no se han traído: ${sin}.`:''}`}

const ej=(ti,au,pg,ge,st,o={})=>({k:'b',ti,au,pg,ge,st,mo:[],ad:day(),...o});
function demo(){const y=new Date().getFullYear(),d=(m,x)=>`${y}-${String(m).padStart(2,'0')}-${x}`;DEMO={ajustes:{k:'a',t:1}};
  [ej('Rebeca','Daphne du Maurier',416,'Misterio','now',{cur:138,d0:day(),mo:['Enganchante','Oscuro']}),ej('El cuento de la criada','Margaret Atwood',412,'Ciencia ficción','tbr',{mo:['Denso','Oscuro']}),ej('Nada','Carmen Laforet',300,'Clásico','tbr',{soon:true,mo:['Emotivo']}),ej('Persépolis','Marjane Satrapi',352,'Cómic y manga','tbr',{mo:['Emotivo','Enganchante']}),ej('La casa de los espíritus','Isabel Allende',450,'Novela','tbr',{mo:['Emotivo']}),ej('Pedro Páramo','Juan Rulfo',130,'Clásico','tbr',{mo:['Oscuro']}),ej('El castillo ambulante','Diana Wynne Jones',310,'Fantasía','tbr',{mo:['Ligero','Reconfortante']}),ej('Una habitación propia','Virginia Woolf',160,'Ensayo','tbr'),ej('Emma','Jane Austen',540,'Romance','tbr',{mo:['Reconfortante']}),
   ej('Orgullo y prejuicio','Jane Austen',430,'Romance','read',{ra:5,fav:true,pa:'Reino Unido',d1:d(1,14),rv:'Volvería a leerlo cada invierno.'}),ej('El principito','Antoine de Saint-Exupéry',96,'Clásico','read',{ra:4.5,pa:'Francia',d1:d(1,28),ct:'Lo esencial es invisible a los ojos.'}),ej('Cien años de soledad','Gabriel García Márquez',470,'Novela','read',{ra:4.5,pa:'Colombia',d1:d(3,9)}),ej('Coraline','Neil Gaiman',180,'Fantasía','read',{ra:4,d1:d(4,20)}),ej('Frankenstein','Mary Shelley',280,'Terror','read',{ra:4,d1:d(5,11)}),ej('Matilda','Roald Dahl',240,'Juvenil','read',{ra:5,d1:d(5,30)}),ej('Asesinato en el Orient Express','Agatha Christie',240,'Misterio','read',{ra:3.5,d1:d(6,18)}),ej('Ulises','James Joyce',900,'Clásico','dnf',{cur:60,d1:d(6,30),rv:'No era el momento.'})].forEach((b,i)=>DEMO['e'+i]={...b,t:i+1});[0,1,2,4,5,6,7,9,10,12,13,14].forEach((n,i)=>DEMO['r'+i]={k:'s',b:i<8?'e0':'e9',d:day(mas(new Date(),-n)),m:[18,25,12,30,15,40,20,10,22,35,16,28][i],p0:i<8?138-(i+1)*14:0,p1:i<8?138-i*14:0,t:i+1});Object.assign(DEMO.e0,{fl:day(mas(new Date(),12)),pod:true});go('casa');scrollTo(0,0)}

const A={
  toda(){const l=visto().filter(b=>!books().some(y=>same(b,y)));l.forEach((b,i)=>put(uid('b')+i,{k:'b',...b,st:'tbr',ad:day()}));mundo();say('Lista guardada en Por leer')},
  add(){ficha()}, set(){ajustes()}, imp(){ajustes(true)}, close, find, pick,
  ley(){const id=F.id;setSt('now');const x=F.x;x.ti=x.ti.trim();if(!x.ti)return;put(id,{...x,k:'b'});render();prog(id)},
  demoOn:demo, demoOff(){DEMO=null;K.r=null;K.bk=null;K.done=null;go('casa')},
  del(b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent='¿Seguro? Pulsa otra vez';return}drop(F.id);close();render();say('Libro eliminado')},
  sel(){SEL=new Set();UNDO=null;todos();$('sb').querySelector('button').focus()}, selX(){SEL=null;todos()},
  selT(){const l=filtrados(),t=l.length&&l.every(b=>SEL.has(b.id));l.forEach(b=>t?SEL.delete(b.id):SEL.add(b.id));todos()},
  selD(b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent=`¿Seguro? Eliminar ${SEL.size}`;return}UNDO=[...SEL].map(get).filter(Boolean);UNDO.forEach(x=>drop(x.id));SEL=null;todos()},
  undo(){UNDO.forEach(x=>put(x.id,x));const n=UNDO.length;UNDO=null;todos();say(n===1?'Libro recuperado':'Libros recuperados')},
  idea(){id0=(id0+1)%IDEAS.length;calma()},
  tGo(){K.bk=$('tb').value;T={on:true,ini:Date.now(),acc:0,d:day(),m:K.min,b:K.bk};guardaT();const b=get(K.bk);if(b?.st==='tbr')put(b.id,{...b,st:'now',d0:day()});hoy()},
  tPau(){T.acc=pasado();T.on=!T.on;T.ini=Date.now();guardaT();hoy()}, plan:dPlan, man(){dRato()}, masR(){verR+=30;ano()}, eng(){V.l='engancha';go('mundo')}, podL(){V.l='podcast';go('mundo');M.querySelector('[data-l=podcast]').scrollIntoView({block:'start'})}, podN(){ficha('',{pod:true})},
  delR(b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent='¿Seguro? Pulsa otra vez';return}drop(RA);close();render();say('Rato eliminado')},
  cc(b){navigator.clipboard.writeText(b.dataset.txt).then(()=>say('Cita copiada'),()=>say('No se pudo copiar'))},
  tEnd, tNo(b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent='¿Seguro? Descartar';return}T=null;guardaT();hoy()}, tNew(){K.done=null;hoy()},
  paste(){const h=habito($('i-t').value);if(h){$('i-t').value='';render();return info(h)}if($('i-t').value.trim()[0]==='{')return A.res();const a=lineas($('i-t').value);if(!a.length)return info('Pega primero tu lista.');meter(a);$('i-t').value=''},
  async bkp(){const t=JSON.stringify(DB());try{await navigator.clipboard.writeText(t);info('Copiado. Pégalo en una nota para guardarlo.')}catch{$('i-t').value=t;$('i-t').select();info('No se pudo copiar solo: cópialo del recuadro de arriba.')}},
  res(){let o;try{o=JSON.parse($('i-t').value)}catch{}if(!o||typeof o!=='object'||Array.isArray(o))return info('Pega en el recuadro de arriba el texto de tu copia.');let n=0;for(const [id,x] of Object.entries(o)){if(!x||!['b','s','a'].includes(x.k)||x.del||(x.k==='b'&&typeof x.ti!=='string')||!/^[\w-]{1,80}$/.test(id))continue;const c=DB()[id];if(c&&!c.del&&c.t>=x.t)continue;put(id,x);n++}render();info(n?'Copia restaurada.':'No había nada nuevo en esa copia.')}
};
const BY={pick(d){SEL.has(d)?SEL.delete(d):SEL.add(d);M.querySelector(`[data-pick="${d}"]`).setAttribute('aria-pressed',SEL.has(d));barra()}, v(d){go(d);scrollTo(0,0)}, cn(d){V.c=d;keep('mi-estanteria-vista',{...V,q:''});mundo()}, pa(d){if(books().some(b=>plain(b.pa)===plain(d))){V.f='all';V.g='';V.q=d;go('todos');scrollTo(0,0)}else{V.l='paises';V.lc=Object.keys(MAPA).find(k=>MAPA[k].includes(d));mundo();const c=M.querySelector(`[data-de="${d}"]`);c?.focus({preventScroll:true});c?.scrollIntoView({block:'center'})}}, otro(d){ficha('',{pa:d})}, lc(d){V.lc=d;mundo();M.querySelector(`[data-lc="${d}"]`).focus({preventScroll:true})}, l(d){V.l=d;keep('mi-estanteria-vista',{...V,q:''});mundo()}, gu(d){const b=visto()[d];put(uid('b'),{k:'b',...b,st:'tbr',ad:day()});mundo();say('Guardado en Por leer')}, ep(d){const b=LISTAS.podcast[2][d];put(uid('b'),{k:'b',...b,st:'tbr',ad:day()});hoy();say(b.ti+', guardado con su fecha')}, fe(d){ficha('',visto()[d]);$('f-fl').focus()}, ya(d){ficha('',{...visto()[d],st:'read',d1:''})}, b(d){get(d)?.st==='now'?prog(d):ficha(d)}, fi(d){ficha(d)}, su(d){const i=$('g-c'),t=+$('g-p').value||20000;i.value=Math.min(t,(+i.value||0)+ +d);progV()}, mn(d){$('g-i').value=+$('g-i').value===+d?'':d;progV()}, shelf(d){V.f=d;V.g='';V.q='';go('todos');scrollTo(0,0)}, f(d){V.f=d;keep('mi-estanteria-vista',{...V,q:''});todos()}, y(d){V.y=d;ano()},
  end(d){ficha(d,{st:'read',d1:day()})}, st:setSt, mo(d){readF();const m=F.x.mo||[];F.x.mo=m.includes(d)?m.filter(x=>x!==d):[...m,d];const b=dlg.querySelector(`[data-mo="${d}"]`);b.setAttribute('aria-pressed',F.x.mo.includes(d))}, co(d){readF();F.x.co=+d;const y=dlg.scrollTop;drawF();dlg.scrollTop=y},
  rs(d){readF();Object.assign(F.x,RS[d]);drawF();$('f-ti').scrollIntoView({block:'center'})},
  pal(d){put('ajustes',{...cfg(),k:'a',p:d});render();dlg.querySelectorAll('[data-pal]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pal===d))},
  min(d){K.min=+d;K.bk=$('tb').value;hoy()}, ra(d){dRato(d)}, dia(d){sel=sel===d?'':d;hoy();M.querySelector(`[data-dia="${d}"]`)?.focus({preventScroll:true})}, mv(d){mesV=Math.min(0,mesV+ +d);sel='';hoy()}, e(d){K.e=K.e===d?'':d;K.r=null;calma()}, w(d){K.w=K.w===d?'':d;K.r=null;calma()},
  start(d){const b=get(d);put(d,{...b,st:'now',d0:b.d0||day()});K.r=null;K.bk=d;go('casa');scrollTo(0,0);say('A leer')}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a)return A[b.dataset.a]?.(b);for(const k in BY)if(k in b.dataset)return BY[k](b.dataset[k],b)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,d=f.dataset.pg;
  if(ENVIO[f.id])return ENVIO[f.id]();
  if(f.id==='ff')return saveF();
  if(f.id==='fs'){put('ajustes',{...cfg(),k:'a',n:$('s-n').value.trim(),g:Math.max(0,+$('s-g').value||0)});close();render();return say('Ajustes guardados')}
  if(d){const i=f.querySelector('input'),b=get(d);if(!b||i.value==='')return;const c=Math.max(0,Math.min(+i.value,b.pg||1e5));if(b.pg&&c>=b.pg)return ficha(d,{st:'read',d1:day()});put(d,{...b,cur:c});i.blur();render();say('Página anotada')}});
document.addEventListener('input',e=>{const i=e.target.id;if(i==='g-c'||i==='g-p'||i==='g-i')progV();if(F&&['f-fl','f-pg','f-cur'].includes(i)&&$('flx'))$('flx').textContent=cuenta({...F.x,pg:+$('f-pg').value,cur:+$('f-cur')?.value||0,fl:$('f-fl').value});if(i==='qn'){bn=e.target.value;listaN()}if(i==='q'){V.q=e.target.value;$('ls').innerHTML=lista();barra()}if(i==='f-ra'){const v=+e.target.value;$('ri').style.setProperty('--p',v*20+'%');$('rl').textContent=v?String(v).replace('.',',')+' de 5':'Sin puntuar'}});
document.addEventListener('change',async e=>{const i=e.target.id,v=e.target.value;if(i==='g'||i==='o'){V[i]=v;keep('mi-estanteria-vista',{...V,q:''});$('ls').innerHTML=lista()}if(i==='tb')K.bk=v;if(i==='i-f'&&e.target.files[0]){const a=goodreads(await e.target.files[0].text());a?meter(a):info('Ese archivo no parece la exportación de Goodreads.');e.target.value=''}});
dlg.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='bq'){e.preventDefault();find()}});
dlg.addEventListener('cancel',()=>{F=null});
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.remove()},true);
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(TAB[h])go(h)});
