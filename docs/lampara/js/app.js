{
const $ = (q, e = document) => e.querySelector(q), M = $("#m"), esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const NOM = Object.fromEntries(LIBROS.map(l => [l[0], l[1]])), slug = s => s.normalize("NFD").replace(/[^\w ]/g, "").trim().toLowerCase().replace(/ +/g, "-");
const hoy = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const fecha = t => new Date(t).toLocaleDateString("es-ES", {day: "numeric", month: "long", year: "numeric"});
const lista = t => Object.entries(D.s).filter(([, v]) => v && v.t === t);
const parte = r => { const m = r.match(/^(\w+) (\d+)(?::(\d+)(?:-(\d+))?)?$/); return {l: m[1], c: +m[2], a: +m[3] || 0, b: +(m[4] || m[3]) || 0}; };
const bonita = r => { const p = parte(r), uno = CAPS[p.l] === 1 && !p.a; return (p.l === "salmos" ? "Salmo" : NOM[p.l]) + (uno ? "" : " " + p.c) + (p.a ? ":" + p.a + (p.b > p.a ? "-" + p.b : "") : ""); };
const ruta = r => { const p = parte(r); return "#leer-" + p.l + "-" + p.c + (p.a ? "-" + p.a + "-" + p.b : ""); };
// junta capítulos seguidos: «Génesis 1-3»
function juntas(s) { const o = []; for (const r of s.split("; ")) { const p = parte(r), u = o[o.length - 1]; if (u && !p.a && !u.p.a && u.p.l === p.l && p.c === u.fin + 1) u.fin = p.c; else o.push({p, r, fin: p.c}); } return o.map(x => (x.fin > x.p.c ? NOM[x.p.l] + " " + x.p.c + "-" + x.fin : bonita(x.r))).join(", "); }
const enlaces = s => s ? s.split("; ").map(r => `<a href="${ruta(r)}">${bonita(r)}</a>`).join(", ") : "";
const cache = {};
const libro = id => cache[id] || (cache[id] = fetch("b/" + id + ".json").then(r => { if (!r.ok) throw 0; return r.json(); }).catch(e => { delete cache[id]; throw e; }));
const pas = (ref, corto) => `<div class="pas${corto ? " corto" : ""}" data-ref="${ref}"${corto ? ' tabindex="0"' : ""}>…</div>`;
async function rellena() {
  for (const e of M.querySelectorAll(".pas[data-ref]")) { const ref = e.dataset.ref; e.removeAttribute("data-ref");
    let h = ""; try { for (const r of ref.split("; ")) { const p = parte(r), c = (await libro(p.l))[p.c - 1]; c.forEach((v, i) => { if (v && (!p.a || (i + 1 >= p.a && i + 1 <= p.b))) h += `<p><sup>${i + 1}</sup>${esc(v)}</p>`; }); } } catch { h = `<p class="s">No se ha podido cargar el texto. Vuelve a abrir la página.</p>`; }
    e.innerHTML = h; }
}
let tt; window.avisa = (m, ac) => { const t = $("#toast"); t.textContent = m; if (ac) { const b = document.createElement("button"); b.className = "t"; b.textContent = ac[0]; b.onclick = () => { t.hidden = true; ac[1](); }; t.append(b); } t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, ac ? 7000 : 2600); };
async function copiar(x) { try { await navigator.clipboard.writeText(x); avisa("Copiado"); } catch { avisa("Tu navegador no ha dejado copiar"); } }
const pon = (a, x, si) => { const s = new Set(a || []); si ? s.add(x) : s.delete(x); return [...s]; };
const marcaDia = () => { const h = hoy(); cambia("dias-" + h.slice(0, 4), o => ({t: "dias", d: pon(o?.d, h, true)})); };
const leido = (l, c) => !!D.s["leido-" + l]?.c.includes(c);

// ---- planes
const activo = () => { const p = lista("plan").filter(([, v]) => v.activo).sort((a, b) => b[1].activo - a[1].activo)[0]; return p && PLANES.find(x => "plan-" + x.id === p[0]); };
const hechos = p => new Set(D.s["plan-" + p.id]?.h || []);
const sigue = p => { const h = hechos(p), d = diasDe(p); const i = d.findIndex((_, j) => !h.has(j)); return i; };
const activa = p => cambia("plan-" + p.id, o => ({t: "plan", h: [], inicio: hoy(), ...o, activo: Date.now()}));
const marcaPlan = (p, i, si) => { cambia("plan-" + p.id, o => { o = {t: "plan", h: [], inicio: hoy(), activo: Date.now(), ...o}; o.h = pon(o.h, i, si); return o; }); if (si) marcaDia(); };
const barra = (n, t) => `<div class="bar" role="img" aria-label="${n} de ${t}"><i style="width:${n / t * 100}%"></i></div>`;

// ---- notas (texto escrito en cada sitio)
function notas(donde, titulo, ref, ayuda) {
  const mias = lista("nota").filter(([, v]) => v.donde === donde).sort((a, b) => b[1].ts - a[1].ts);
  return `<section class="g" data-nota="${esc(donde)}" data-tit="${esc(titulo)}" data-r="${esc(ref || "")}"><label for="tx-${esc(donde)}"><h3>Tu cuaderno</h3></label><textarea id="tx-${esc(donde)}" data-bor placeholder="${esc(ayuda || "Escribe lo que te haya dicho…")}">${esc(ls.g("bor-tx-" + donde, ""))}</textarea><div class="fila"><button class="b p" data-a="nota">Guardar nota</button></div>${mias.map(notaH).join("")}</section>`;
}
const notaH = ([id, v]) => `<div class="nota"><small>${v.titulo ? esc(v.titulo) + ", " : ""}${fecha(v.ts)}</small><p>${esc(v.texto)}</p><div class="fila">${v.ref ? enlaces(v.ref) : ""}<button class="t" data-a="edita" data-id="${esc(id)}">Editar</button><button class="t" data-a="borra" data-id="${esc(id)}">Borrar</button></div></div>`;
const cab = (t, d, atras) => `<div class="g">${atras ? `<a href="#${atras[0]}">‹ ${atras[1]}</a>` : ""}<h1>${t}</h1>${d ? `<p>${d}</p>` : ""}</div>`;
const li = (h, t, d, x = "") => `<li><a href="#${h}"><b>${t}</b><span class="s">${d}</span>${x}</a></li>`;

// ---- páginas
const P = {
hoy() {
  const p = activo(), base = PLANES[0], q = p || base, i = sigue(q), d = diasDe(q), n = hechos(q).size;
  const dn = Math.floor(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) / 864e5), ri = dn % REFLEXIONES.length, r = REFLEXIONES[ri];
  const leidos = new Set(lista("dias").flatMap(([, v]) => v.d)), ah = new Date(), lu = new Date(ah); lu.setDate(ah.getDate() - (ah.getDay() + 6) % 7);
  const sem = ["L", "M", "X", "J", "V", "S", "D"].map((x, k) => { const f = new Date(lu); f.setDate(lu.getDate() + k); const c = hoy(f); return `<span class="${leidos.has(c) ? "si " : ""}${c === hoy() ? "hoy" : ""}"><i></i>${x}</span>`; }).join("");
  const tot = [...leidos].filter(x => x.startsWith(hoy().slice(0, 4))).length, sit = D.s.sitio;
  const lect = i < 0 ? `<h2>Has terminado «${q.n}»</h2><p>Enhorabuena. Puedes elegir otro plan o volver a tu pasaje favorito.</p><a class="b p" href="#planes">Elegir otro plan</a>` :
    `<small>${esc(q.n)}, día ${i + 1} de ${d.length}</small><h2>${d[i][0] || juntas(d[i][1])}</h2><p>${enlaces(d[i][1])}</p>${p ? barra(n, d.length) + `<div class="fila"><a class="b p" href="${ruta(d[i][1].split("; ")[0])}">Leer</a><button class="b" data-a="dia" data-p="${q.id}" data-i="${i}">Ya lo he leído</button></div><a href="#plan-${q.id}">Ver el plan completo</a>` : `<p>Es un mes de lecturas cortas para situarte. Si prefieres otro ritmo, hay ${PLANES.length} planes.</p><div class="fila"><button class="b p" data-a="activa" data-p="${q.id}">Empezar este plan</button><a class="b" href="#planes">Ver todos</a></div>`}`;
  return `<div class="dos"><section class="osc">${lect}</section><section class="caja"><h3>Tu semana</h3><div class="sem">${sem}</div><p class="s">${tot ? `${tot} ${tot === 1 ? "día" : "días"} con lectura este año.` : "Cada día que leas se encenderá una luz."} Si te saltas alguno, el plan te espera donde lo dejaste.</p>${sit ? `<a href="#${esc(sit.h)}">Seguir en ${esc(sit.n)}</a>` : ""}</section></div>
  <article class="g a"><div class="g"><small>Reflexión de hoy</small><h1>${r[1]}</h1></div><div class="dos">${cuerpoRef(r, ri)}</div></article>`;
},
biblia() {
  const g = [...new Set(LIBROS.map(l => l[2]))], tot = lista("leido").reduce((a, [, v]) => a + v.c.length, 0);
  return cab("La Biblia", "Reina-Valera de 1909, completa. Toca un versículo para subrayarlo, anotarlo o guardarlo para memorizar.") +
  `<form class="g" id="fb"><label for="q">Buscar una palabra, una frase o una cita (Juan 3:16)</label><div class="fila" style="flex-wrap:nowrap"><input id="q" type="search" enterkeyhint="search" autocomplete="off"><button class="b p">Buscar</button></div></form><div id="res" class="g" aria-live="polite"></div>
  <div class="g"><p class="s">Has leído ${tot} de 1.189 capítulos.</p>${barra(tot, 1189)}</div>` +
  g.map(x => `<section class="g"><h2>${x}</h2><ul class="lis" style="grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:0 22px">${LIBROS.filter(l => l[2] === x).map(l => { const n = D.s["leido-" + l[0]]?.c.length || 0; return li("libro-" + l[0], l[1], n ? `${n} de ${l[3]}` : `${l[3]} ${l[3] > 1 ? "capítulos" : "capítulo"}`); }).join("")}</ul></section>`).join("") +
  `<section class="caja"><h3>Los siete libros que no están aquí</h3><p>Las Biblias católicas incluyen además estos libros, llamados deuterocanónicos. La Reina-Valera de 1909 no los trae; puedes leerlos en la <a href="${RECURSOS[0][1][0][1]}">Biblia de la Conferencia Episcopal Española</a>.</p><dl>${DEUTERO.map(x => `<div><dt>${x[0]}</dt><dd class="s">${x[1]}</dd></div>`).join("")}</dl></section>`;
},
libro(id) {
  const k = LIBROS.findIndex(l => l[0] === id), l = LIBROS[k]; if (!l) return P.biblia();
  return cab(l[1], l[4], ["biblia", "Todos los libros"]) + `<div class="osc">${pas(l[5])}<small>${bonita(l[5])}</small></div><section class="g"><h2>Cómo está organizado</h2><p>${l[6]}.</p></section><section class="g"><h2>Capítulos</h2><div class="caps">${Array.from({length: l[3]}, (_, i) => `<a href="#leer-${id}-${i + 1}" class="${leido(id, i + 1) ? "ya" : ""}">${i + 1}</a>`).join("")}</div></section>${notas("libro-" + id, l[1], "", "¿Qué te llama la atención de este libro?")}`;
},
leer(id, c, a, b) {
  c = +c; a = +a || 0; b = +b || a; if (!CAPS[id] || !(c >= 1 && c <= CAPS[id])) return P.biblia();
  const k = LIBROS.findIndex(l => l[0] === id), ant = c > 1 ? [id, c - 1] : k > 0 ? [LIBROS[k - 1][0], LIBROS[k - 1][3]] : 0, sig = c < CAPS[id] ? [id, c + 1] : k < 65 ? [LIBROS[k + 1][0], 1] : 0;
  const nm = x => `${NOM[x[0]]} ${x[1]}`, ya = leido(id, c);
  const nav = `<div class="fila" style="justify-content:space-between">${ant ? `<a class="b" href="#leer-${ant.join("-")}">‹ ${nm(ant)}</a>` : "<span></span>"}${sig ? `<a class="b" href="#leer-${sig.join("-")}">${nm(sig)} ›</a>` : ""}</div>`;
  const pl = activo(), pi = pl ? sigue(pl) : -1, enPlan = pi >= 0 && diasDe(pl)[pi][1].split("; ").some(r => { const q = parte(r); return q.l === id && q.c === c; });
  const sigP = enPlan && diasDe(pl)[pi][1].split("; ").filter(r => { const q = parte(r); return !(q.l === id && q.c === c) && !leido(q.l, q.c); });
  return `<div class="g" style="max-width:760px;width:100%;margin:auto"><a href="#libro-${id}">‹ Sobre ${NOM[id]}</a><div class="fila" style="flex-wrap:nowrap"><select id="sl" aria-label="Libro">${LIBROS.map(l => `<option value="${l[0]}"${l[0] === id ? " selected" : ""}>${l[1]}</option>`).join("")}</select><select id="sc" aria-label="Capítulo" style="flex:0 0 84px">${Array.from({length: CAPS[id]}, (_, i) => `<option${i + 1 === c ? " selected" : ""}>${i + 1}</option>`).join("")}</select><button class="b" data-a="fs" data-n="-1" aria-label="Letra más pequeña" style="padding:9px 12px">A−</button><button class="b" data-a="fs" data-n="1" aria-label="Letra más grande" style="padding:9px 12px">A+</button></div></div>
  <article class="lec" id="lec" data-l="${id}" data-c="${c}" data-de="${a}" data-hasta="${b}" style="--fs:${ls.g("fs", 20)}px"><h1 style="padding:0 8px 14px">${id === "salmos" ? "Salmo" : NOM[id]} ${c}</h1><div>Cargando el capítulo…</div></article>
  <div class="g" style="max-width:760px;width:100%;margin:auto">${enPlan ? `<div class="caja"><p>Esta lectura es de tu plan <b>${pl.n}</b>, día ${pi + 1}.</p><div class="fila">${sigP.length ? `<a class="b" href="${ruta(sigP[0])}">Falta ${bonita(sigP[0])}</a>` : ""}<button class="b p" data-a="dia" data-p="${pl.id}" data-i="${pi}">Día terminado</button></div></div>` : ""}<button class="b${ya ? "" : " p"}" data-a="cap" data-l="${id}" data-c="${c}">${ya ? "Leído. Tocar para desmarcar" : "Marcar capítulo como leído"}</button>${nav}${notas("cap-" + id + "-" + c, bonita(id + " " + c), id + " " + c, "¿Qué dice este capítulo de Dios? ¿Y de ti?")}</div>`;
},
planes() {
  const a = activo();
  return cab("Planes de lectura", "Elige uno que puedas cumplir en un día malo. Puedes cambiar cuando quieras: cada plan guarda tu avance.") + `<ul class="lis">${PLANES.map(p => { const n = hechos(p).size, t = diasDe(p).length; return li("plan-" + p.id, p.n, `${p.para}. ${t} días, ${p.min}${p === a ? ". <b style='font:700 15px Lato;color:var(--oli)'>Tu plan actual</b>" : ""}`, n ? barra(n, t) : ""); }).join("")}</ul>`;
},
plan(...x) {
  const p = PLANES.find(q => q.id === x.join("-")); if (!p) return P.planes(); const d = diasDe(p), h = hechos(p), i = sigue(p), es = activo() === p, ini = D.s["plan-" + p.id]?.inicio;
  return cab(p.n, p.d, ["planes", "Todos los planes"]) + `<div class="caja"><p>${h.size} de ${d.length} días${ini ? `, desde el ${fecha(ini + "T12:00")}` : `, unos ${p.min} al día`}</p>${barra(h.size, d.length)}<div class="fila">${es ? (i >= 0 ? `<a class="b p" href="${ruta(d[i][1].split("; ")[0])}">Leer el día ${i + 1}</a>` : "") : `<button class="b p" data-a="activa" data-p="${p.id}">${h.size ? "Retomar este plan" : "Empezar este plan"}</button>`}${h.size ? `<button class="t" data-a="reinicia" data-p="${p.id}">Volver a empezar</button>` : ""}</div></div>
  <ol class="dias">${d.map((x, j) => `<li class="${h.has(j) ? "ya" : ""}"><button data-a="dia" data-p="${p.id}" data-i="${j}" aria-pressed="${h.has(j)}" aria-label="Día ${j + 1}">${j + 1}</button><div>${x[0] ? `<b>${x[0]}</b><br>` : ""}${enlaces(x[1])}</div></li>`).join("")}</ol>`;
},
estudiar() {
  return cab("Estudiar", "Entra por donde te pida el cuerpo: un tema, una persona o un método.") + `<ul class="lis">${[
  ["reflexiones", "Reflexiones", `${REFLEXIONES.length} textos breves con pregunta, gesto y oración`], ["temas", "Temas guiados", `${TEMAS.length} temas de cinco sesiones, de «¿Quién es Dios?» a la esperanza`], ["metodos", "Métodos con plantilla", `${METODOS.length} maneras de estudiar un pasaje y guardarlo en el cuaderno`], ["personajes", "Personajes", `${PERSONAJES.length} vidas con sus luces y sus sombras`], ["parabolas", "Parábolas", `${PARABOLAS.length} relatos de Jesús, cada uno con una pregunta`], ["biblia", "Libro a libro", "Los 66 libros: de qué van y cómo se organizan"], ["epocas", "Línea del tiempo", "De los patriarcas a las primeras comunidades"], ["palabras", "Palabras difíciles", "Un glosario para no atascarse"], ["dudas", "Dudas frecuentes", "Pasajes violentos, traducciones, libros de más o de menos"], ["recursos", "Recursos y fuentes", "Las webs consultadas y dónde seguir"]].map(x => li(...x)).join("")}</ul>`;
},
reflexiones() {
  const f = ls.g("tema", "Todas"), ts = ["Todas", "Favoritas", ...new Set(REFLEXIONES.map(r => r[0]))];
  const v = REFLEXIONES.map((r, i) => [r, i]).filter(([r]) => f === "Todas" || (f === "Favoritas" ? D.s["fav-" + slug(r[1])] : r[0] === f));
  return cab("Reflexiones", "Escritas para esta web como punto de partida. No sustituyen a una comunidad ni a un buen comentario bíblico.", ["estudiar", "Estudiar"]) + `<div class="chips">${ts.map(t => `<button data-a="filtro" data-t="${t}" aria-pressed="${t === f}">${t}</button>`).join("")}</div>` + (v.length ? `<ul class="lis">${v.map(([r, i]) => li("reflexion-" + slug(r[1]), r[1], `${r[0]}. ${bonita(r[2])}`)).join("")}</ul>` : `<p>Todavía no has guardado ninguna. Abre una reflexión y pulsa «Guardar en favoritas».</p>`);
},
reflexion(...x) {
  const s = x.join("-"), i = REFLEXIONES.findIndex(r => slug(r[1]) === s); if (i < 0) return P.reflexiones(); const r = REFLEXIONES[i], g = REFLEXIONES[(i + 1) % REFLEXIONES.length];
  return cab(r[1], r[0], ["reflexiones", "Reflexiones"]) + `<div class="dos">${cuerpoRef(r, i)}</div><a class="b" href="#reflexion-${slug(g[1])}">Siguiente: ${g[1]}</a>`;
},
temas: () => cab("Temas guiados", "Cinco sesiones por tema. En cada una: leer, entender el contexto y contestar.", ["estudiar", "Estudiar"]) + `<ul class="lis">${TEMAS.map(t => { const n = D.s["tema-" + t.id]?.h.length || 0; return li("tema-" + t.id, t.n, t.d, n ? barra(n, t.s.length) : ""); }).join("")}</ul>`,
tema(...x) {
  let n = /^\d+$/.test(x[x.length - 1]) ? +x.pop() : 0; const t = TEMAS.find(q => q.id === x.join("-")); if (!t) return P.temas(); const h = new Set(D.s["tema-" + t.id]?.h || []), s = t.s[n - 1];
  if (!s) return cab(t.n, t.d, ["temas", "Todos los temas"]) + `<ol class="dias">${t.s.map((q, j) => `<li class="${h.has(j) ? "ya" : ""}"><button data-a="ses" data-p="${t.id}" data-i="${j}" aria-pressed="${h.has(j)}" aria-label="Sesión ${j + 1} hecha">${j + 1}</button><div><a href="#tema-${t.id}-${j + 1}"><b>${q[0]}</b></a><br><span class="s">${juntas(q[1])}</span></div></li>`).join("")}</ol>`;
  return cab(s[0], `${t.n}, sesión ${n} de ${t.s.length}`, ["tema-" + t.id, t.n]) + `<div class="dos"><section class="caja"><h3>Leer</h3><p>${enlaces(s[1])}</p>${pas(s[1], 1)}</section><div class="g a"><section class="g"><h3>Para entenderlo</h3><p>${s[2]}</p></section><section class="g"><h3>Para pensar</h3>${s[3].map(q => `<p>${q}</p>`).join("")}</section>${notas("tema-" + t.id + "-" + n, t.n + ": " + s[0], s[1], "Contesta aquí a las preguntas…")}<div class="fila"><button class="b${h.has(n - 1) ? "" : " p"}" data-a="ses" data-p="${t.id}" data-i="${n - 1}">${h.has(n - 1) ? "Hecha. Tocar para desmarcar" : "Sesión terminada"}</button>${t.s[n] ? `<a class="b" href="#tema-${t.id}-${n + 1}">Siguiente sesión</a>` : ""}</div></div></div>`;
},
metodos: () => cab("Métodos con plantilla", "Ocho formas de acercarse a un texto. Si no sabes cuál, empieza por SOAP entre semana y lectio divina cuando tengas calma.", ["estudiar", "Estudiar"]) + `<ul class="lis">${METODOS.map(m => li("metodo-" + m.id, m.n, `${m.para} ${m.t}`)).join("")}</ul>`,
metodo(...x) {
  const m = METODOS.find(q => q.id === x.join("-")); if (!m) return P.metodos(); const k = "met-" + m.id, ref = ls.g("bor-" + k + "-ref", bonita(m.ej)), r = lee(ref);
  return cab(m.n, `${m.d} ${m.t}.`, ["metodos", "Todos los métodos"]) + `<div class="dos"><section class="caja"><label for="${k}-ref">Pasaje</label><div class="fila" style="flex-wrap:nowrap"><input id="${k}-ref" data-bor value="${esc(ref)}" autocomplete="off"><button class="b" data-a="cita">Ver</button></div>${r ? pas(r, 1) : `<p class="s">No reconozco esa cita. Prueba con el formato «Juan 3:1-21» o «Salmo 23».</p>`}</section><section class="g a" data-met="${m.id}">${m.p.map((p, i) => `<div class="g" style="gap:6px"><label for="${k}-${i}"><h3>${p[0]}</h3></label><p>${p[1]}</p><textarea id="${k}-${i}" data-bor style="min-height:84px">${esc(ls.g("bor-" + k + "-" + i, ""))}</textarea></div>`).join("")}<button class="b p" data-a="met" data-id="${m.id}">Guardar en el cuaderno</button></section></div>`;
},
personajes: () => cab("Personajes", "La Biblia casi nunca esconde los defectos de su gente.", ["estudiar", "Estudiar"]) + `<ul class="lis">${PERSONAJES.map(p => li("personaje-" + p[0], p[1], p[3])).join("")}</ul>`,
personaje(...x) { const i = PERSONAJES.findIndex(q => q[0] === x.join("-")), p = PERSONAJES[i]; if (!p) return P.personajes(); const g = PERSONAJES[(i + 1) % PERSONAJES.length];
  return cab(p[1], p[3], ["personajes", "Personajes"]) + `<div class="osc"><h2>${p[4]}</h2></div><section class="g"><h3>Dónde leer su historia</h3><ul class="lis">${p[2].split("; ").map(r => li(ruta(r).slice(1), bonita(r), "Abrir en la Biblia")).join("")}</ul></section>${notas("per-" + p[0], p[1], p[2].split("; ")[0], "¿En qué te pareces? ¿Qué no harías?")}<div class="fila"><a class="b" href="#metodo-un-personaje">Usar la plantilla de personaje</a><a class="b" href="#personaje-${g[0]}">Siguiente: ${g[1]}</a></div>`; },
parabolas: () => cab("Parábolas", "Léelas buscando qué detalle rompe lo esperable: ahí suele estar la clave.", ["estudiar", "Estudiar"]) + `<ul class="lis">${PARABOLAS.map(p => `<li><div class="g" style="gap:3px;padding:15px 0"><b>${p[0]}</b><span>${p[2]}</span><span>${enlaces(p[1])}</span></div></li>`).join("")}</ul>`,
epocas: () => cab("Línea del tiempo", "Las fechas antiguas son aproximadas y los especialistas discuten varias.", ["estudiar", "Estudiar"]) + `<ol class="lin">${EPOCAS.map(e => `<li><h3>${e[0]}</h3><small>${e[1]}</small><p>${e[2]}.</p><span>${enlaces(e[3])}</span></li>`).join("")}</ol>`,
palabras: () => cab("Palabras difíciles", "", ["estudiar", "Estudiar"]) + `<dl>${GLOSARIO.map(g => `<div><dt>${g[0]}</dt><dd>${g[1]}</dd></div>`).join("")}</dl>`,
dudas: () => cab("Dudas frecuentes", "Donde las iglesias no coinciden, lo digo.", ["estudiar", "Estudiar"]) + `<div>${DUDAS.map((d, i) => `<details${i ? "" : " open"}><summary>${d[0]}</summary><p>${d[1]}</p></details>`).join("")}</div>`,
recursos: () => cab("Recursos y fuentes", "Las webs que sirvieron para preparar esta. Cada una indica de qué tradición viene, para que sepas quién te habla.", ["estudiar", "Estudiar"]) + RECURSOS.map(s => `<section class="g"><h2>${s[0]}</h2><ul class="lis">${s[1].map(r => `<li><a href="${r[1]}"><b>${r[0]}</b><span class="s">${r[2]}</span></a></li>`).join("")}</ul></section>`).join("") + `<p class="s">Texto bíblico: La Santa Biblia, Reina-Valera 1909, de dominio público, tomado del proyecto abierto scrollmapper/bible_databases. En esa edición algunos capítulos (Job 38 a 40, Jonás 1) reparten los versículos de otra forma. Las reflexiones, preguntas e introducciones las ha escrito Claude, una inteligencia artificial, y pueden contener errores: contrástalas.</p>`,
cuaderno() {
  const v = ls.g("cua", "Notas"), ns = lista("nota").sort((a, b) => b[1].ts - a[1].ts), vs = lista("v").sort((a, b) => b[1].ts - a[1].ts), pe = lista("pet").sort((a, b) => b[1].ts - a[1].ts), me = vs.filter(x => x[1].mem);
  const C = {
    Notas: () => notas("libre", "", "", "Una nota suelta…") + (ns.filter(n => n[1].donde !== "libre").length ? `<section><h2>Notas de tus lecturas</h2>${ns.filter(n => n[1].donde !== "libre").map(notaH).join("")}</section>` : "") + (ns.length ? `<button class="b" data-a="exporta">Copiar todas las notas</button>` : ""),
    Oraciones: () => `<section class="g"><label for="tx-pet"><h3>¿Por qué o por quién quieres orar?</h3></label><textarea id="tx-pet" data-bor style="min-height:80px">${esc(ls.g("bor-tx-pet", ""))}</textarea><div><button class="b p" data-a="pet">Añadir</button></div></section>${pe.length ? `<div>${[...pe.filter(x => !x[1].resp), ...pe.filter(x => x[1].resp)].map(([id, x]) => `<div class="nota"><small>${fecha(x.ts)}${x.resp ? `. Agradecida el ${fecha(x.resp)}` : ""}</small><p>${esc(x.texto)}</p><div class="fila"><button class="t" data-a="resp" data-id="${esc(id)}">${x.resp ? "Volver a pedirla" : "Dar gracias por ella"}</button><button class="t" data-a="borra" data-id="${esc(id)}">Borrar</button></div></div>`).join("")}</div>` : `<p>Aquí se queda lo que pides. Con el tiempo podrás ver qué pasó con cada cosa.</p>`}`,
    Subrayados: () => vs.length ? `<div>${vs.map(([id, x]) => `<div class="nota"><p class="c${x.color || 0}" style="border-radius:8px;padding:${x.color ? "8px 12px" : 0};font:500 19px/1.55 'Playfair Display',serif">${esc(x.texto)}</p><div class="fila"><a href="${ruta(x.ref)}">${bonita(x.ref)}</a><button class="t" data-a="borra" data-id="${esc(id)}">Quitar</button></div></div>`).join("")}</div>` : `<p>Abre un capítulo y toca un versículo: podrás subrayarlo en tres colores y encontrarlo aquí.</p><a class="b" href="#leer-salmos-23">Probar con el Salmo 23</a>`,
    Memorizar: () => me.length ? me.map(([id, x]) => memo(id, x)).join("") : `<p>Toca un versículo en la Biblia y elige «Memorizar». Aquí irás escondiendo palabras hasta decirlo entero.</p><a class="b" href="#leer-juan-3-16-16">Probar con Juan 3:16</a>`
  };
  return cab("Tu cuaderno", {cuenta: "Se guarda en tu Firebase y lo ves desde el móvil y el ordenador.", local: D.permiso ? "Firebase no da permiso: revisa las reglas de Firestore. Mientras tanto, se guarda solo en este dispositivo." : D.fb ? "Ahora mismo se guarda solo en este dispositivo. Entra con Google para verlo en todos." : "Se guarda solo en este dispositivo. Falta completar js/config.js.", cargando: "Cargando lo que tienes guardado…"}[D.modo]) + (D.modo === "cuenta" || D.permiso ? `<div><button class="t" data-a="sale">Cerrar sesión</button></div>` : D.fb && D.modo === "local" ? `<div><button class="b p" data-a="entra">Entrar con Google</button></div>` : "") + `<div class="chips">${Object.keys(C).map(k => `<button data-a="cua" data-t="${k}" aria-pressed="${k === v}">${k}</button>`).join("")}</div>${(C[v] || C.Notas)()}`;
}
};
function cuerpoRef(r, i) { const f = D.s["fav-" + slug(r[1])];
  return `<section class="caja">${pas(r[2], 1)}<a href="${ruta(r[2])}">${bonita(r[2])}, abrir en la Biblia</a></section><div class="g a"><p style="font-size:18px">${r[3]}</p><section class="g"><h3>Para pensar</h3><p>${r[4]}</p></section><section class="g"><h3>Un gesto para hoy</h3><p>${r[5]}</p></section><section class="g"><h3>Oración</h3><p style="font:italic 500 20px/1.5 'Playfair Display',serif">${r[6]}</p></section><div><button class="b" data-a="fav" data-id="${slug(r[1])}">${f ? "Quitar de favoritas" : "Guardar en favoritas"}</button></div>${notas("ref-" + slug(r[1]), r[1], r[2], "Contesta a la pregunta, o escribe lo que quieras…")}</div>`; }
const niveles = {};
function memo(id, x) { const n = niveles[id] || 0, w = x.texto.split(" ");
  return `<section class="caja"><small>${bonita(x.ref)}</small><p style="font:500 20px/1.8 'Playfair Display',serif">${w.map((p, i) => (i * 7 + 3) % 5 < [0, 2, 4, 5][n] ? `<button class="hue" data-a="ver" aria-label="Mostrar palabra">${esc(p)}</button>` : esc(p)).join(" ")}</p><div class="fila">${n < 3 ? `<button class="b p" data-a="niv" data-id="${esc(id)}" data-n="${n + 1}">Esconder más</button>` : ""}${n ? `<button class="b" data-a="niv" data-id="${esc(id)}" data-n="0">Ver entero</button>` : ""}<button class="t" data-a="nomem" data-id="${esc(id)}">Ya me lo sé</button></div></section>`; }
// «Juan 3:16», «1 Corintios 13», «Salmo 23» → «juan 3:16»
function lee(t) { const m = slug(t.replace(/[:.,]\s*(?=\d)/g, " dp ").replace(/[-–]/g, " gu ")).replace(/-/g, " ").match(/^(\d ?)?([a-z ]+?) ?(\d+)?(?: dp (\d+)(?: gu (\d+))?)?$/); if (!m) return null;
  const q = ((m[1] || "").trim() + m[2].replace(/ /g, "")).replace(/^salmo$/, "salmos").replace(/^cantardeloscantares$/, "cantares"), l = LIBROS.find(x => x[0] === q) || (q.length > 2 && LIBROS.find(x => x[0].startsWith(q))); if (!l) return null;
  const c = +m[3] || 1; if (c > l[3]) return null; return l[0] + " " + c + (m[4] ? ":" + m[4] + (m[5] && +m[5] > +m[4] ? "-" + m[5] : "") : ""); }

// ---- lector
async function capitulo() { const e = $("#lec"); if (!e) return; const {l, c, de, hasta} = e.dataset;
  try { const cs = await libro(l); if (!e.isConnected) return; e.lastElementChild.innerHTML = cs[c - 1].map((v, i) => { if (!v) return ""; const m = D.s[`v-${l}-${c}-${i + 1}`]; return `<p tabindex="0" role="button" data-a="ver-v" data-v="${i + 1}" class="c${m?.color || 0}${+de && i + 1 >= de && i + 1 <= hasta ? " r" : ""}"><sup>${i + 1}</sup>${esc(v)}</p>`; }).join("");
    if (nueva && +de) e.querySelector(`[data-v="${de}"]`)?.scrollIntoView({block: "center"}); nueva = false;
  } catch { if (e.isConnected) e.lastElementChild.innerHTML = `<p>No se ha podido cargar el capítulo. <button class="t" data-a="recarga">Reintentar</button></p>`; } }
let hj = null;
function hoja(l, c, v) { hj = {l, c, v, texto: $(`#lec [data-v="${v}"]`).lastChild.data}; pintaHoja(); $("#hoja button").focus({preventScroll: true}); }
function pintaHoja() { const h = $("#hoja"); if (!hj) { h.hidden = true; return; } const id = `v-${hj.l}-${hj.c}-${hj.v}`, m = D.s[id] || {}, ref = `${hj.l} ${hj.c}:${hj.v}`, k = "bor-tx-hoja-" + id;
  h.innerHTML = `<div class="fila" style="justify-content:space-between"><h3>${bonita(ref)}</h3><button class="t" data-a="cierra">Cerrar</button></div><div class="fila">${[["dorado", 1], ["oliva", 2], ["terracota", 3]].map(([n, i]) => `<button class="col c${i}" data-a="color" data-n="${i}" aria-label="Subrayar en ${n}" aria-pressed="${m.color === i}"></button>`).join("")}<button class="b" data-a="mem">${m.mem ? "Quitar de memorizar" : "Memorizar"}</button><button class="b" data-a="copia">Copiar</button></div><label for="tx-hoja-${id}">Nota sobre este versículo</label><textarea id="tx-hoja-${id}" data-bor style="min-height:80px">${esc(ls.g(k, ""))}</textarea><button class="b p" data-a="notav">Guardar nota</button>`; h.hidden = false; }
function marcaV(cam) { const {l, c, v, texto} = hj; cambia(`v-${l}-${c}-${v}`, o => { o = {t: "v", ref: `${l} ${c}:${v}`, texto, ts: Date.now(), ...o, ...cam(o || {})}; return o.color || o.mem ? o : null; }); const m = D.s[`v-${l}-${c}-${v}`], e = $(`#lec [data-v="${v}"]`); if (e) e.className = "c" + (m?.color || 0) + (e.classList.contains("r") ? " r" : ""); pintaHoja(); }

// ---- buscar
const plano = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
async function busca(t) { const R = $("#res"); t = t.trim(); if (!t) return; if (/\d/.test(t)) { const r = lee(t); if (r) { location.hash = ruta(r); return; } }
  const q = plano(t); if (q.length < 3) { R.innerHTML = "<p>Escribe al menos tres letras.</p>"; return; } const o = []; let n = 0;
  for (let i = 0; i < LIBROS.length; i++) { R.textContent = `Buscando… ${i + 1} de 66 libros`; let cs; try { cs = await libro(LIBROS[i][0]); } catch { R.innerHTML = "<p>Se ha cortado la conexión. Vuelve a buscar.</p>"; return; } if (!R.isConnected) return;
    cs.forEach((c, j) => c.forEach((v, k) => { if (plano(v).includes(q)) { n++; if (o.length < 80) o.push([LIBROS[i][0], j + 1, k + 1, v]); } })); }
  const re = v => { const p = plano(v), i = p.indexOf(q), nf = p.length === v.length; return nf ? esc(v.slice(0, i)) + "<mark>" + esc(v.slice(i, i + q.length)) + "</mark>" + esc(v.slice(i + q.length)) : esc(v); };
  R.innerHTML = `<p>${n ? `${n} ${n === 1 ? "versículo" : "versículos"} con «${esc(t)}»${n > 80 ? ". Aquí van los 80 primeros" : ""}.` : `Nada con «${esc(t)}». Al ser una traducción de 1909, prueba otra palabra: «caridad» por «amor», «congoja» por «ansiedad».`}</p>` + o.map(x => `<div class="nota"><a href="#leer-${x[0]}-${x[1]}-${x[2]}-${x[2]}">${bonita(`${x[0]} ${x[1]}:${x[2]}`)}</a><p>${re(x[3])}</p></div>`).join(""); }

// ---- acciones
const A = {
  entra() { D.entra(); }, sale() { D.sale(); },
  activa(b) { activa(PLANES.find(p => p.id === b.p)); pinta(); avisa("Plan en marcha"); },
  dia(b) { const p = PLANES.find(q => q.id === b.p), i = +b.i, si = !hechos(p).has(i); marcaPlan(p, i, si);
    if (si) for (const r of diasDe(p)[i][1].split("; ")) { const q = parte(r); if (!q.a) cambia("leido-" + q.l, o => ({t: "leido", c: pon(o?.c, q.c, true)})); }
    pinta(); if (si) avisa("Día " + (i + 1) + " terminado", ["Deshacer", () => { marcaPlan(p, i, false); pinta(); }]); },
  reinicia(b) { const id = "plan-" + b.p, v = copia(D.s[id]); cambia(id, o => ({...o, h: [], inicio: hoy()})); pinta(); avisa("Plan a cero", ["Deshacer", () => { cambia(id, () => v); pinta(); }]); },
  cap(b) { const si = !leido(b.l, +b.c); cambia("leido-" + b.l, o => ({t: "leido", c: pon(o?.c, +b.c, si)})); if (si) marcaDia(); pinta(); },
  ses(b) { const i = +b.i, si = !D.s["tema-" + b.p]?.h.includes(i); cambia("tema-" + b.p, o => ({t: "tema", h: pon(o?.h, i, si)})); if (si) marcaDia(); pinta(); },
  fav(b) { cambia("fav-" + b.id, o => o ? null : {t: "fav", ts: Date.now()}); pinta(); },
  filtro(b) { ls.s("tema", b.t); pinta(); }, cua(b) { ls.s("cua", b.t); pinta(); },
  fs(b) { const n = Math.min(30, Math.max(16, ls.g("fs", 20) + 2 * b.n)); ls.s("fs", n); $("#lec").style.setProperty("--fs", n + "px"); },
  nota(b, e) { const s = e.closest("[data-nota]"), x = $("textarea", s), t = x.value.trim(); if (!t) return x.focus(); const ed = ls.g("ed-" + x.id, null); nueva_nota(ed, {donde: s.dataset.nota, titulo: s.dataset.tit, ref: s.dataset.r, texto: t}); ls.s("bor-" + x.id, null); ls.s("ed-" + x.id, null); marcaDia(); pinta(); avisa("Nota guardada"); },
  edita(b) { const v = D.s[b.id]; if (!v) return; const f = "tx-" + v.donde, e = document.getElementById(f), k = e ? f : "tx-libre"; const w = document.getElementById(k); if (!w) return; w.value = v.texto; ls.s("bor-" + k, v.texto); ls.s("ed-" + k, b.id); w.focus(); w.scrollIntoView({block: "center"}); },
  borra(b) { const v = copia(D.s[b.id]); cambia(b.id, () => null); pinta(); avisa("Borrado", ["Deshacer", () => { cambia(b.id, () => v); pinta(); }]); },
  pet() { const x = $("#tx-pet"), t = x.value.trim(); if (!t) return x.focus(); cambia("pet-" + Date.now(), () => ({t: "pet", texto: t, ts: Date.now()})); ls.s("bor-tx-pet", null); pinta(); },
  resp(b) { cambia(b.id, o => ({...o, resp: o.resp ? null : Date.now()})); pinta(); },
  met(b) { const m = METODOS.find(q => q.id === b.id), k = "met-" + m.id, t = m.p.map((p, i) => [p[0], $("#" + k + "-" + i).value.trim()]).filter(x => x[1]); if (!t.length) return $("#" + k + "-0").focus(); const r = lee($("#" + k + "-ref").value); nueva_nota(null, {donde: k, titulo: m.n + (r ? ", " + bonita(r) : ""), ref: r || "", texto: t.map(x => x[0] + "\n" + x[1]).join("\n\n")}); m.p.forEach((_, i) => ls.s("bor-" + k + "-" + i, null)); marcaDia(); ls.s("cua", "Notas"); location.hash = "#cuaderno"; avisa("Guardado en tu cuaderno"); },
  cita() { pinta(); }, recarga() { capitulo(); },
  exporta() { copiar(lista("nota").sort((a, b) => a[1].ts - b[1].ts).map(([, v]) => `${fecha(v.ts)}${v.titulo ? " | " + v.titulo : ""}${v.ref ? " | " + v.ref.split("; ").map(bonita).join(", ") : ""}\n${v.texto}`).join("\n\n———\n\n")); },
  ver(b, e) { e.replaceWith(e.textContent); }, niv(b) { niveles[b.id] = +b.n; pinta(); }, nomem(b) { cambia(b.id, o => o.color ? {...o, mem: false} : null); pinta(); },
  "ver-v"(b) { const d = $("#lec").dataset; hoja(d.l, +d.c, +b.v); }, cierra() { hj = null; pintaHoja(); },
  color(b) { marcaV(o => ({color: o.color === +b.n ? 0 : +b.n})); }, mem() { marcaV(o => ({mem: !o.mem})); },
  copia() { copiar(`${hj.texto} (${bonita(`${hj.l} ${hj.c}:${hj.v}`)}, RV 1909)`); },
  notav() { const x = $("#hoja textarea"), t = x.value.trim(); if (!t) return x.focus(); const r = `${hj.l} ${hj.c}:${hj.v}`; nueva_nota(null, {donde: "cap-" + hj.l + "-" + hj.c, titulo: bonita(r), ref: r, texto: t}); ls.s("bor-" + x.id, null); marcaDia(); hj = null; pintaHoja(); pinta(); avisa("Nota guardada"); }
};
function nueva_nota(ed, v) { if (ed && D.s[ed]) cambia(ed, o => ({...o, texto: v.texto, mod: Date.now()})); else cambia("nota-" + Date.now(), () => ({t: "nota", ts: Date.now(), ...v})); }
document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (b && A[b.dataset.a]) A[b.dataset.a](b.dataset, b); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && hj) A.cierra(); if ((e.key === "Enter" || e.key === " ") && e.target.matches?.("#lec p[data-a]")) { e.preventDefault(); e.target.click(); } });
document.addEventListener("input", e => { if (e.target.matches("[data-bor]")) { ls.s("bor-" + e.target.id, e.target.value || null); if (!e.target.value) ls.s("ed-" + e.target.id, null); } });
document.addEventListener("submit", e => { e.preventDefault(); if (e.target.id === "fb") busca($("#q").value); });
document.addEventListener("change", e => { if (e.target.id === "sl") location.hash = `#leer-${e.target.value}-1`; if (e.target.id === "sc") location.hash = `#leer-${$("#sl").value}-${e.target.value}`; });

// ---- rutas
let nueva = true;
const SEC = {libro: "biblia", leer: "biblia", plan: "planes", hoy: "hoy", biblia: "biblia", planes: "planes", cuaderno: "cuaderno"};
function pinta() { const [r, ...x] = (location.hash.slice(1) || "hoy").split("-"), f = Object.hasOwn(P, r) ? r : "hoy", y = scrollY;
  M.innerHTML = P[f](...x); $("#hero").hidden = f !== "hoy"; const s = SEC[f] || "estudiar"; document.querySelectorAll("#nav a").forEach(a => a.hash === "#" + s ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  rellena(); capitulo(); const ch = $(".chips", M), on = ch && $("[aria-pressed=true]", ch); if (on) ch.scrollLeft = on.offsetLeft - ch.offsetLeft - 40; if (!nueva) scrollTo(0, y); if (f !== "leer") nueva = false; }
function ve() { nueva = true; hj = null; pintaHoja(); const m = location.hash.match(/^#leer-(\w+)-(\d+)/); scrollTo(0, 0); if (m && CAPS[m[1]] >= +m[2] && +m[2]) { const h = `leer-${m[1]}-${m[2]}`; if (D.s.sitio?.h !== h) cambia("sitio", () => ({t: "sitio", h, n: bonita(m[1] + " " + m[2])})); } pinta(); }
addEventListener("hashchange", ve);
D.oyentes.push(() => { const a = document.activeElement; if (a && /TEXTAREA|INPUT|SELECT/.test(a.tagName)) { a.addEventListener("blur", () => setTimeout(() => { if (!/TEXTAREA|INPUT|SELECT/.test(document.activeElement?.tagName)) pinta(); }, 250), {once: true}); return; } if ($("#res")?.textContent) return; pinta(); });
$("#fecha").textContent = new Date().toLocaleDateString("es-ES", {weekday: "long", day: "numeric", month: "long"});
ve();
}
