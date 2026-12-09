# Pendiente para la entrega final (jueves 10/12/2026, 23:55)

## ACTUALIZACIÓN 09/12 (tarde): estado del Word maestro

- **Fichero maestro:** `docs/entregues/Entrega_4/Documentacio_Vampirol_dark_Albert_Montes.docx`. Era una copia idéntica (mismo hash) del docx entregado el 04/12 (`Entrega_3`); la carpeta `Entrega_4` es la de la entrega final. Se ha editado **en el sitio** y **todo lo añadido o cambiado está resaltado en amarillo**. El PDF de `Entrega_4` es el antiguo (copia de la 3ª parte): hay que **regenerarlo desde Word** al final.
- **Ya hecho en el docx:** portada (título "Documentació Final del Projecte (Punts 1 a 16...)" y fecha 10/12); duplicado en 3.4 corregido; 5.1 marcado (horas); 7.2 (Django 6.1), 7.3 (python-dotenv no usada) y 7.4 (OpenSSL autofirmado) alineados con la realidad; 9.4 con la tabla 18 actualizada, subsección "Desplegament realitzat" y párrafo de cierre; 10.1 (preproducción y entorno, 32/32 en 64,7 s); 10.6 con la tabla 22 resuelta (5 pruebas "Correcta", 2 por confirmar); 10.7 con la tabla 24 convertida en **marcadores** (ver abajo); apartado 11 con horas/costes marcados y nota de unificación; apartado 12 con la tabla 30 actualizada (T9, T14, T15, T17-T21, T23-T25), notas y desviaciones; **nuevas secciones 13 (conclusiones y opinión personal), 14 (evolución), 15 (bibliografía) y 16 (annexos: manual de usuario, de configuración, de mantenimiento y captures A.1-A.7)**. Se ha activado `updateFields` en `settings.xml`: **al abrir en Word, aceptar "actualizar campos"** para regenerar el índice con los nuevos apartados.
- **Tabla 24 (usabilidad):** el docx entregado el 04/12 traía a "Pitter (Aren)" y "Natalia (Aura)" con tiempos y valoraciones, pero el usuario confirmó que **no se habían hecho pruebas reales**. Por honestidad se sustituyeron por marcadores amarillos. Si el usuario hace las pruebas hoy, debe rellenar la tabla con datos reales (o dejar la simulación declarada).
- **Marcadores amarillos que quedan por rellenar el usuario (buscar el resaltado):** hores reals definitives (Taules 26, 27, 28, 30, apartado 5.1 y 11); resultados reales de usabilitat (10.7, T17 de la Taula 30, 12.3); T18/T23-T25 y fechas "[data]" de la Taula 30 y de las figuras 22/23; imágenes actualizadas del Roadmap/Kanban (12.4); 13.3 opinión personal; 15.3 (verificar año/editorial de la edición del juego); 10.6 filas "Recorregut complet" y "Fitxers estàtics"; capturas A.1-A.7 del annex 16.4; T14/T15 (estado final). Decisión pendiente sobre T15 ("Completada en gran part").
- **Cómo se parcheó:** script Node (JSZip) `docs/handoff/herramientas/final.js` (lee una copia limpia del docx, que es idéntica a `docs/entregues/Entrega_3/...docx` de la versión entregada, y escribe el docx de `Entrega_4`). Las rutas internas son absolutas y hay que ajustarlas; ver el README de esa carpeta. Para nuevas ediciones, seguir la técnica descrita en `CONTEXTO_PARA_IA.md` (sección 4).

---

## ACTUALIZACIÓN 09/12 (tarde): guía de presentación y PowerPoint

- Moodle trae una **"Guia per a l'elaboració de la Presentació del Projecte"** con 11 apartados: 1 Portada, 2 Introducció, 3 Objectius, 4 Descripció del projecte, 5 Procés de treball, 6 Dificultats i solucions, 7 Resultats, 8 Conclusions i aprenentatges, 9 Millores i ampliacions, 10 Agraïments (opcional), 11 Torn de preguntes. Pide poco texto por diapositiva, imágenes/capturas, misma paleta, y practicar antes. Indica "durada ideal 20-30 min", **pero el enunciado de la entrega final dice vídeo de máximo 10 min en .mp4**. Se ha tomado el **máximo de 10 min** (más restrictivo y específico). **Confirmar con el tutor (Carles Canals) si hay duda.**
- **Hecho:** `docs/entregues/Entrega_4/Presentacio_Vampirol.pptx` (13 diapositivas en catalán, paleta oscura del proyecto, **notas del orador con la locución y los tiempos** en cada diapositiva, total ~9:25). La diapositiva 8 ("Demostració") es un separador: en el vídeo se muestra la pantalla grabada de la app (~2:40). Hay marcadores `[...]` con recuadro discontinuo para la captura de la fitxa (diapositiva 4) y la pantalla de la demo (diapositiva 8), y un texto entre corchetes en Agraïments. **No se ha podido previsualizar** (no hay PowerPoint/LibreOffice en la máquina de la IA): revisar el aspecto en PowerPoint y retocar si algún texto se sale.
- **Pendiente:** ensayar con cronómetro (≤ 10:00), insertar capturas, decidir qué se dice sobre usabilidad según lo que se haga de verdad, grabar el vídeo con la presentación + demo en directo y exportar a `.mp4`. El guion detallado de la demo sigue en `GUION_VIDEO.md`.
- Generador: `docs/handoff/herramientas/gen_pptx.js` (pptxgenjs).

---

> Estado a 2026-12-09. Quedan hoy (9/12) y mañana (10/12). Orden por prioridad. Lee antes `CONTEXTO_PARA_IA.md` (reglas de trabajo, estado, infraestructura).

Criterio de aceptación global: **documentación completa hasta el punto 14 + vídeo .mp4 ≤ 10 min**, sin incoherencias (el profesor señaló dos), y todo lo declarado debe ser verdad.

---

## P0. Preguntas que debe responder el usuario antes de tocar el documento

**Respuestas ya dadas por el usuario (09/12):**

1. **Pruebas de usabilidad (10.7 y cronograma): NO se han hecho con personas reales; el usuario intentará hacerlas.** El guión oficial admite una simulación ("simulació de proves amb usuaris o amb aplicacions que simulin usuaris"). Por tanto:
   - Si no se hacen, la tabla y el texto deben decir claramente que es una **simulación** y quitar participantes/resultados que no sean reales; el cronograma y la tabla 12.2 deben decir lo mismo (T17 parcial).
   - Si se hacen, documentar solo lo que pase de verdad (quién, cuándo, resultados) y actualizar el 10.7, el cronograma y la 12.2.
   - **No inventar participantes ni resultados.**
2. **Horas reales: "se definirán más adelante".** Hasta que el usuario dé la cifra, no unificar. Cuando la dé, hay que **unificarla** en tres sitios: planificación (apartado 4 y CSV, 60 h), costes (apartado 11, hoy 60 h = 1.741,00 € de personal; total 1.769,10 €) y estimación real (tabla 12.2, hoy ~46 h hasta el 04/12 + ~18 h ≈ 64 h aproximadas). Si cambian, recalcular el coste de personal y el de portátil/electricidad.
3. **Fichero maestro del Word:** confirmar con el usuario (probable `docs/entregues/Entrega_4/Documentacio_Vampirol_dark_Albert_Montes.docx`).
4. **Guión oficial de la documentación** (captura del usuario). Moodle habla de "hasta el punto 14", pero el guión llega al 16; incluir los 16:
   - 10. Fase de proves: 10.1 pla de proves dels mòduls principals (mòdul, dades d'entrada, sortida obtinguda, sortida esperada); 10.2 conclusions; 10.3 usabilitat (simulació admesa).
   - 11. Anàlisi de recursos i costos (llicències, cost en hores per perfils).
   - 12. Relació final del compliment de tasques (còpia de la primera previsió i comparació amb el resultat final; desviacions).
   - **13. Conclusions i opinió personal sobre el projecte.**
   - **14. Opcional: possible evolució i millora del projecte.**
   - **15. Bibliografia i webgrafia.**
   - **16. Annexos** (per exemple, manual d'usuari, manual de configuració i manual de manteniment).

---

## P1. Documentación final (Word, en catalán, cambios marcados en amarillo)

Editar sobre una **copia** del docx del usuario (técnica JSZip descrita en el contexto) y entregar el resultado marcado. No sobrescribir el original.

- [ ] **9.4 Infraestructura física:** cambiar "el desplegament real encara no s'ha fet" por el estado real: desplegado el 08/12–09/12 (VM1 web, VM2 BD, datos de la sección 6 del contexto). Revisar la tabla 18 (IP, versiones: Apache 2.4.58, MariaDB 10.11.14, Ubuntu 24.04.5, Python 3.12.3, mod_wsgi, UFW).
- [ ] **10.6 Pruebas de preproducción (tabla 22):** pasar de "Pendent" a los resultados reales (ver tabla en el contexto) e insertar las capturas (HTTPS, redirección, conexión MariaDB, rechazo desde IP no autorizada, 32 tests OK sobre MariaDB).
- [ ] **10.1** (tabla de tipos de prueba): la fila "De preproducció" ya no es "Pendent". Revisar "D'usabilitat" según la respuesta P0.1.
- [ ] **10.7 Usabilidad:** resolver la incoherencia del profesor (P0.1).
- [ ] **Apartado 11 (costes) y apartado 4 (disponibilidad):** unificar horas y costes (P0.2). Añadir una frase que explique la diferencia entre horas planificadas y reales si se mantienen ambas.
- [ ] **Apartado 12:**
  - 12.2 tabla 30: T19–T21 → "Completada", con fechas reales 08/12–09/12 (aprox.) y horas reales; T22 completada el 04/12; resolver T7 y T15 ("Completada" vs "en gran parte"); T14 y T17 según la realidad.
  - 12.3 Desviaciones: quitar frases obsoletas ("T19–T21 no s'han fet", "T17 es faran la setmana següent") y actualizar.
  - 12.4: actualizar con el estado real y las capturas del Roadmap y del Kanban (el usuario las hace tras actualizar GitHub Projects).
  - Declarar que las fechas y horas reales son **aproximadas** (nota ya añadida bajo la tabla).
- [ ] **Resumen/portada/índice:** portada, índice automático, numeración de páginas, pies de foto en todas las figuras y tablas, coherencia de estilos (requisito explícito de Moodle). Actualizar la tabla de contenidos y las listas de figuras/tablas.
- [ ] **Punto 13. Conclusions i opinió personal:** què s'ha aconseguit, què ha quedat fora (PNJ/bestiari i recursos), aprenentatge, desviacions de planificació (honestes) i opinió personal.
- [ ] **Punto 14 (opcional). Evolució i millora:** mòduls pendents, límit d'intents als codis d'invitació, validació d'arxius pujats, desplegament més barat i còmode (gunicorn/PaaS/VPS) i CD amb GitHub Actions, mapa interactiu i diari.
- [ ] **Punto 15. Bibliografia i webgrafia:** la webgrafia del 6.5 ja existeix; afegir Django, Apache `mod_wsgi`, MariaDB, Ubuntu Server, Bootstrap, VirtualBox, etc.
- [ ] **Punto 16. Annexos:** manual d'usuari (com registrar-se, crear crònica, unir-se, crear i editar fitxa, mode de partida), **manual de configuració** (desplegament a les 2 VMs: xarxa, MariaDB, Apache/mod_wsgi, HTTPS, UFW, fitxer d'entorn sense secrets; tot a la secció 6 de `CONTEXTO_PARA_IA.md`) i **manual de manteniment** (actualitzacions, còpies de seguretat de MariaDB, renovació del certificat, logs d'Apache, migracions).
- [ ] **Coherencia con el repo y el vídeo:** que 32 tests, 2 VMs, HTTPS autofirmado y PNJ/Recursos pendientes se digan igual en documento, README y vídeo.
- [ ] Pendientes amarillos antiguos: algunas fuentes de precios de la webgrafía (Roll20 y Obsidian Portal) el usuario decidió **no verificar** y **no poner**; capturas de 9.5 ya hechas por el usuario.
- [ ] Exportar a **PDF** y comprobar que el formato y las figuras salen bien.

---

## P1. Vídeo (≤ 10 min, .mp4)

- Guion listo en `GUION_VIDEO.md` (catalán, bloques con tiempos, ~9 min).
- [ ] Preparar datos de demo (crónica "La Nit de Palma", jugador de prueba en ventana de incógnito, una ficha avanzada).
- [ ] Tener abiertos: `https://vampirol.local` (aceptar antes el aviso del certificado), SSH a las dos VMs, VirtualBox, GitHub Projects.
- [ ] Grabar (OBS Studio o `Win+G`), 1080p, micrófono probado; exportar `.mp4`; nombre sugerido `Video_Vampirol_Albert_Montes.mp4`.
- [ ] Ajustar el bloque de cierre según P0.1 (no afirmar pruebas de usabilidad que no existan).
- [ ] No mostrar secretos (`/etc/vampirol/vampirol.env`, contraseñas, token).
- [ ] Comprobar duración **≤ 10:00** y que se oye bien antes de subirlo a Moodle.

---

## P2. GitHub (planificación coherente con el documento)

- [ ] Actualizar el tablero "Planificació Vampírol - DAW": cerrar con comentario las issues terminadas (#1–#15, #17, #18, #24, y **#21, #22, #23** = T19–T21 ya hechas el 08/12–09/12); mantener abiertas con comentario #16 (T14), #19 (T17, según P0.1), #20 (T18); dejar #25–#27 hasta que se completen (cerrarlas al entregar).
- [ ] Crear campos reales si se quieren (Inici real, Fi real, Hores reals, Estat) con datos verdaderos y aproximados.
- [ ] Hacer capturas del Roadmap y Kanban para 12.1 y 12.4.
- [ ] Verificar que `main` contiene lo último (README, `wsgi.py`, documentación de `Entrega_4`) y que el repositorio es coherente con lo que se entrega.
- [ ] Verificar que no queden credenciales en el repo ni en el historial (se comprobó el árbol actual: no hay secretos).

---

## P3. Después de entregar (no urgente)

- [ ] **Revocar el token de GitHub** pegado en el chat. Rotar la contraseña del usuario `vampirol` de MariaDB y la `DJANGO_SECRET_KEY` si se quiere mantener la VM.
- [ ] **CI:** el workflow `ci.yml` está en la **raíz** del repo y por eso no se ejecuta. Debe moverse a `.github/workflows/ci.yml` desde la web de GitHub (abrir el fichero → Edit → cambiar el nombre a `.github/workflows/ci.yml` → Commit). El token de la IA no puede subir workflows (falta el permiso `workflow`). Tras moverlo, comprobar que la pestaña Actions lo ejecuta en verde.
- [ ] **CD** (despliegue automático por SSH tras pasar CI): solo después de tener el despliegue manual estable y copias de seguridad de MariaDB; las credenciales solo como *Secrets*.
- [ ] Publicación barata y cómoda para uso real (el usuario lo quiere cuando acabe el módulo): VPS pequeño o PaaS, con `gunicorn`, `whitenoise`, base de datos persistente, almacenamiento para `media/`, variables de entorno y dominio real con Let's Encrypt. No es necesario para aprobar el módulo.
- [ ] Código: vistas de PNJ/Bestiario y Biblioteca de recursos, validación de archivos subidos, límite de intentos del código de invitación, arreglar el comentario mal codificado de `requirements.txt`, valorar `python-dotenv` (el documento 7.3 la menciona; hoy se usa un cargador propio en `wsgi.py`).
- [ ] Opcional en la VM1: silenciar el aviso AH00558 con `ServerName` global; instantáneas de VirtualBox.
- [ ] Borrar `docs/handoff/` del repositorio cuando ya no haga falta (el usuario lo hará).

---

## Notas útiles para el trabajo que queda

- **No falsear nada:** las fechas reales se declaran aproximadas (el usuario concentró el trabajo los 2–3 días previos a cada entrega); los resultados de pruebas deben ser reales.
- Para editar el docx del usuario sin romper su formato, ver la sección 4 del contexto (JSZip + resaltado amarillo, copia nueva).
- Si hace falta ayuda para empujar a GitHub, ver la sección 3 del contexto (token por cabecera, sin `workflow`, sin acceso a Projects).
- El usuario acepta que se le pregunte antes de cualquier commit; cuando dice "haz commit, push y PR" se hace.
