// Guardado en Firestore: users/<tu uid>/lampara. Sin sesión, solo en este navegador.
const D = {s: {}, modo: "cargando", srv: {}, pend: {}, oyentes: []};
const ls = {g(k, d) { try { return JSON.parse(localStorage.getItem("lamp-" + k)) ?? d; } catch { return d; } }, s(k, v) { try { v === null ? localStorage.removeItem("lamp-" + k) : localStorage.setItem("lamp-" + k, JSON.stringify(v)); } catch {} }};
let col = null, listo = false, cola = [];
const copia = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));
// cambia(id, fn): fn recibe el documento anterior (o undefined) y devuelve el nuevo, o null para borrarlo
function cambia(id, fn) {
  const v = fn(copia(D.s[id])); if (v === null) delete D.s[id]; else D.s[id] = v;
  if (listo) escribe(id); else { cola.push([id, fn]); if (D.modo === "local") ls.s("local", D.s); }
}
function escribe(id) {
  if (!col) { ls.s("local", D.s); return; }
  const p = D.pend[id] || (D.pend[id] = {n: 0, c: Promise.resolve()}); p.n++;
  p.c = p.c.then(async () => {
    if (p.n > 1) return;                       // solo se manda la última versión
    const v = D.s[id]; await (v ? col.doc(id).set(copia(v)) : col.doc(id).delete());
  }).catch(() => { D.fallo = true; if (typeof avisa === "function") avisa("No se ha podido guardar. Comprueba la conexión.", ["Reintentar", () => escribe(id)]); })
    .finally(() => { if (--p.n <= 0) delete D.pend[id]; });
}
function local() { if (listo || D.modo === "local") return; D.modo = "local"; const l = ls.g("local", {}); const c = cola; D.s = l; for (const [id, fn] of c) { const v = fn(copia(D.s[id])); if (v === null) delete D.s[id]; else D.s[id] = v; } ls.s("local", D.s); D.oyentes.forEach(f => f()); }
const auth = () => firebase.auth();
D.entra = async () => { try { await auth().signInWithPopup(new firebase.auth.GoogleAuthProvider()); } catch (e) { avisa(e.code === "auth/unauthorized-domain" ? "Falta autorizar este dominio en Firebase" : "No se ha podido entrar: " + (e.code || "error")); } };
D.sale = async () => { await auth().signOut(); location.reload(); };
{
  const reloj = setTimeout(local, 10000);
  const soloAqui = () => { clearTimeout(reloj); if (!listo) { local(); listo = true; } };
  try {
    if (!window.firebase || !firebaseConfig.apiKey || firebaseConfig.apiKey === "PEGA_AQUI") throw 0;
    firebase.initializeApp(firebaseConfig); D.fb = true; let primera = true;
    auth().onAuthStateChanged(u => {
      if (!primera) { if (u) location.reload(); return; }
      primera = false; if (!u) return soloAqui();
      const c = firebase.firestore().collection("users").doc(u.uid).collection("lampara");
      c.onSnapshot({includeMetadataChanges: true}, q => {
        if (!listo && q.metadata.fromCache) return;
      const n = {}; q.docs.forEach(d => n[d.id] = d.data());
      for (const id in D.pend) { if (D.s[id]) n[id] = D.s[id]; else delete n[id]; }
      const antes = JSON.stringify(D.s);
      if (!listo) {
        clearTimeout(reloj); col = c; const l = D.modo === "local" ? {} : ls.g("local", {}); const viejo = D.modo === "local" ? D.s : l;
        D.s = n; listo = true; D.modo = "cuenta";
        const subir = new Set(); for (const id in viejo) if (!n[id]) { D.s[id] = viejo[id]; subir.add(id); }
        for (const [id, fn] of cola) { const v = fn(copia(D.s[id])); if (v === null) delete D.s[id]; else D.s[id] = v; subir.add(id); }
        cola = []; subir.forEach(escribe); ls.s("local", null); D.oyentes.forEach(f => f()); return;
      }
      D.s = n; if (JSON.stringify(n) !== antes) D.oyentes.forEach(f => f());
    }, e => { D.permiso = e.code === "permission-denied"; soloAqui(); D.oyentes.forEach(f => f()); });
    });
  } catch { soloAqui(); }
}
