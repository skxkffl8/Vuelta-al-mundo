// Inicio de sesión con Google y progreso en Firestore: un documento por libro o rato, users/{uid}/estanteria/{id}
import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {getFirestore,collection,doc,setDoc,onSnapshot} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
// Estos datos son públicos por diseño: lo que protege el progreso son las reglas de firestore.rules
const app=initializeApp({
  apiKey:'AIzaSyADP-yJh_5_neFWsuk6T-MTDAgVE8GqwtY',
  authDomain:'habito-de-lectura-213.firebaseapp.com',
  projectId:'habito-de-lectura-213',
  storageBucket:'habito-de-lectura-213.firebasestorage.app',
  messagingSenderId:'77773906583',
  appId:'1:77773906583:web:14ae1cf681746a9efdffd2'
});
const auth=getAuth(app),db=getFirestore(app),b=document.getElementById('cuenta'),sync=document.getElementById('sync');
auth.languageCode='es';
let cortar=null,sure=0;
onAuthStateChanged(auth,u=>{
  cortar?.();cortar=null;b.disabled=false;
  if(!u){b.textContent='Entrar con Google';sync.textContent='Guardado solo en este navegador';return}
  b.textContent='Salir';b.title=u.email||'';sync.textContent='Conectando…';
  const c=collection(db,'users',u.uid,'estanteria');
  cortar=self.lectura.entrar(u.uid,{put:(id,x)=>setDoc(doc(c,id),x),
    watch:(ok,mal)=>onSnapshot(c,{includeMetadataChanges:true},s=>{if(!s.metadata.hasPendingWrites)ok(s.docs.map(d=>[d.id,d.data()]),s.metadata.fromCache)},mal)});
});
const ERR={'auth/popup-blocked':'El navegador bloqueó la ventana de Google. Permite las ventanas emergentes y vuelve a pulsar.','auth/unauthorized-domain':'Falta autorizar esta dirección en Firebase: Authentication, Configuración, Dominios autorizados.','auth/network-request-failed':'Sin conexión. Inténtalo de nuevo.','auth/popup-closed-by-user':'No terminaste de entrar.','auth/cancelled-popup-request':''};
b.addEventListener('click',async()=>{
  if(auth.currentUser){
    if(self.lectura.pendiente()&&Date.now()-sure>5000){sure=Date.now();sync.textContent='Aún se está guardando. Pulsa Salir otra vez para salir igualmente.';return}
    return signOut(auth)}
  try{await signInWithPopup(auth,new GoogleAuthProvider())}catch(e){sync.textContent=ERR[e.code]??'No se pudo entrar ('+e.code+').'}
});
