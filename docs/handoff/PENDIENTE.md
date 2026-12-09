# Pendiente para la entrega final (jueves 10/12/2026, 23:55)

> Estado a 2026-12-09 (madrugada). Quedan hoy (9/12) y mañana (10/12). Orden por prioridad. Lee antes `CONTEXTO_PARA_IA.md` (reglas de trabajo, estado, infraestructura).

Criterio de aceptación global: **documentación completa hasta el punto 14 + vídeo .mp4 ≤ 10 min**, sin incoherencias (el profesor señaló dos), y todo lo declarado debe ser verdad.

---

## P0. Preguntas que debe responder el usuario antes de tocar el documento

1. **Pruebas de usabilidad (10.7 y cronograma).** ¿Se hicieron con personas reales? ¿Con quién, cuándo, qué resultados?
   - Si **no**, quitar de la tabla los participantes y resultados no reales y dejar claro que es una **simulación/autoevaluación** (o, si hay tiempo hoy, hacer 2–3 pruebas rápidas reales y documentar lo que pase de verdad). **No inventar.**
   - Si **sí**, que el texto del 10.7, el cronograma y la tabla 12.2 digan lo mismo (hechas, con fecha).
2. **Horas.** ¿Confirma que las horas reales aproximadas son las de la tabla 12.2 (46 h hasta el 04/12 + ~18 h restantes ≈ 64 h)? Hay que **unificar** las horas en tres sitios: planificación (apartado 4 y CSV, 60 h), cálculo de costes (apartado 11, hoy 60 h = 1.741,00 € de personal; total 1.769,10 €) y estimación real (tabla 12.2). Decidir una cifra y propagarla (si cambian las horas, recalcular el coste de personal y el de portátil/electricidad, que dependen de las horas).
3. **Fichero maestro del Word.** Confirmar cuál es el vigente (`docs/entregues/Entrega_4/Documentacio_Vampirol_dark_Albert_Montes.docx`) y si hay copia "light".
4. **Guion de la entrega final:** confirmar con el enunciado de Moodle qué son exactamente los puntos 13 y 14 (conclusiones, bibliografía, anexos...), porque este documento no los lista.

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
- [ ] **Puntos 13 y 14 del guion** (según P0.4): conclusiones (qué se logró, qué quedó fuera, aprendizaje, desviaciones), mejoras futuras (PNJ/bestiario, biblioteca de recursos, límite de intentos de invitación, validación de archivos subidos, despliegue más barato y cómodo con gunicorn/PaaS/VPS y CD con GitHub Actions), **bibliografía** (la webgrafía del 6.5 ya existe; añadir Django, Apache `mod_wsgi`, MariaDB, Ubuntu, Bootstrap...), **anexos** (código relevante, capturas, configuración de Apache y env sin secretos, resultado de los tests, guion del vídeo si se quiere).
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
- [ ] Subir el workflow de **CI** (`.github/workflows/ci.yml`): el token no tiene el permiso `workflow`, así que debe crearlo el usuario desde la web de GitHub o desde su sesión personal. Contenido en `CONTEXTO_PARA_IA.md`, sección 3.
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
