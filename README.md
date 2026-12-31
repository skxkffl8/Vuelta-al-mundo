# Mi estantería

Diario y hábito de lectura en una sola app: une «Vuelta al mundo» y «Mi hábito de lectura». La web está en `docs/`; los datos se guardan en Firestore (proyecto `habito-de-lectura-213`, en `users/{uid}/estanteria`) al entrar con Google.

- Diseño: `pagina.html`. Listas de partida: `listas.js`. Biblioteca y países: `app.js`. Cronómetro, racha y plan: `habito.js`. Inicio: `arranque.js`. Sesión y guardado: `firebase.js`. Reglas: `firestore.rules`

El tiempo estimado sale de tus propios ratos con páginas (`porPag` en `habito.js`); la lista del podcast The Book Club está en `PODCAST`, en `listas.js`.

Las reglas son las mismas que usan «Mi hábito de lectura» y «Mis recetas» en ese proyecto.

Después de cambiar algo, ejecuta `python3 armar.py` para regenerar `docs/`.
