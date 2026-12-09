# Contexto completo del proyecto Vampírol (traspaso a otra IA)

> Documento temporal para que una IA sin acceso al chat original continúe el trabajo. Se borrará del repositorio después. No contiene credenciales: no las busques ni las pidas en documentos, el usuario las tiene.
> Última actualización: 2026-12-09 (madrugada). Fecha límite de la entrega final: **jueves 10/12/2026, 23:55**.

---

## 0. Cómo trabajar con este usuario (léelo primero)

- **Quién:** Albert Montes Miracle, alumno del proyecto final de DAW (CIFP Pau Casesnoves). Tutor del módulo: Carles Canals Gozalvez. Trabaja a la vez en prácticas (FCT) en TravelgateX hasta el 04/12/2026; el proyecto es personal e independiente de la empresa.
- **Idiomas:** el usuario escribe en **español**. La documentación del proyecto y los textos de la interfaz son en **catalán** (la interfaz mezcla catalán y español). Responde en español; entrega los textos de documentación y del vídeo en catalán.
- **Estilo que prefiere:** pasos pequeños y comprobables, uno cada vez ("ve más despacio"). Comandos listos para copiar, **bloques cortos**. Pidió explícitamente texto para `nano` en lugar de comandos largos de una sola línea. Respuestas breves, sin adornos.
- **Reglas que ha fijado:**
  - **No cambies ni hagas commit sin decírselo.** Cuando pide expresamente "haz commit, push y PR", hazlo. En otros casos pregunta antes.
  - **Todo lo que cambies en el documento Word se marca con subrayado/resaltado amarillo**, para que él lo vea y luego lo quite.
  - Él hace la fusión del documento Word final por su cuenta.
  - Las correcciones de la entrega anterior se integran directamente, **sin mencionarlas como "corrección"**.
- **Línea roja (honestidad):** **no inventar ni falsear datos.** Se le explicó y aceptó que no se falsean fechas de GitHub ni resultados. Concretamente, no se debe inventar participantes, resultados de usabilidad, horas ni fechas que no sean verídicos. Las **fechas y horas reales del proyecto son aproximadas y así se declaran** en el documento. El propio usuario describió su patrón real: trabajó en los 2–3 días previos a cada entrega.
- **Seguridad:** el usuario pegó un token de GitHub en el chat y mostró una contraseña de base de datos. **Recomiéndale revocar el token** y, si quiere, rotar la contraseña de BD y la `DJANGO_SECRET_KEY` tras la entrega. No guardes ni repitas secretos.
- Evita emojis. Usa Markdown simple.

---

## 1. Qué es el proyecto

**Vampírol**: aplicación web (Django) para gestionar cròniques (campañas) y fichas de personaje del juego de rol **Vampiro: Edad Oscura 20º Aniversario (V20)**. Un usuario puede ser **narrador** en una crónica y **jugador** en otra. Cada rol ve solo lo que le corresponde (secretos, notas privadas).

### Entregas del módulo (todas en Moodle)
| Entrega | Contenido | Estado |
|---|---|---|
| 0 | Propuesta inicial | Hecha |
| 1 (01/11) | Análisis de competencia y cronograma (puntos 1–6) | Hecha |
| 2 (18/11) | Recursos, requisitos, E/R, casos de uso (hasta punto 8) | Hecha, **APTE** |
| 3 (04/12) | Puntos 9–12 + Beta funcional | Entregada el 04/12, **APTE** (07/12 11:14) con feedback |
| **Final (10/12 23:55)** | **Documentación completa hasta el punto 14 + vídeo de demostración y defensa (≤10 min, .mp4)** | **PENDIENTE (es el trabajo de hoy y mañana)** |

Requisitos de la entrega final (captura de Moodle): documentación completa siguiendo el guion hasta el punto 14, con **bibliografía, anexos y requisitos de presentación**: portada, índice, numeración de páginas, pies de foto y coherencia de estilos. Vídeo obligatorio: presentación clara de la aplicación (funcionalidades, diseño, uso), defensa del proyecto (proceso, decisiones técnicas, conclusiones), **máx. 10 min**, formato **.mp4**. El proyecto no se considera finalizado sin ambos elementos. Se evalúa como si fuera una presentación a un cliente o tribunal.

### Feedback del profesor a la entrega 3 (APTE)
> «Has cubierto los apartados pedidos con detalle, pero revisa dos incoherencias: en la tabla de usabilidad hay participantes y resultados, mientras que en el texto y en el cronograma las pruebas reales todavía constan como pendientes; y las horas totales varían entre la planificación (página 57), el cálculo de costes (página 60) y la estimación de trabajo real (página 64). En este sentido, aclara qué se ha hecho efectivamente y unifica las horas y los costes. No obstante, muy buen trabajo.»

**Esto es la prioridad de la documentación final** (ver `PENDIENTE.md`).

---

## 2. Stack técnico y estado del código

- Python 3.13 en el equipo de desarrollo (Windows 11); **Python 3.12.3** en las VMs (Ubuntu 24.04). Django 6.1.4, Pillow 13, SQLite en desarrollo/tests locales, **MariaDB 10.11** en producción (`DB_ENGINE=mysql`, paquete `mysqlclient`, instalado a mano en la VM1; está comentado en `requirements.txt`).
- Frontend: Bootstrap 5.3 por CDN, fuentes Cinzel y Crimson Pro, paleta oscura (`#111215`, `#191b20`, `#7a1f1d`, `#a82c28`, `#c5a880`, `#e6dfd3`). JavaScript dividido en módulos cargados con `<script src>`; **no hay scripts inline**.
- Repositorio: https://github.com/AlbertMontesMiracle/Vampirol (rama `main`). Ruta local: `C:\Users\albert.montes\Documents\Code\GitHub\Vampirol`.
- `LANGUAGE_CODE = 'ca'`, zona horaria `Europe/Madrid`.

### Estructura
```
config/            settings.py, urls.py, wsgi.py (lee /etc/vampirol/vampirol.env), asgi.py
core/              models.py, views.py, fitxa.py, admin.py, tests.py, migrations/ (0001, 0002)
core/templates/core/   base, index, login, registre, campanyes, detall_campanya,
                       crear_personatge, detall_personatge (+ detall/_*.html: 9 parciales)
static/css/vampirol.css, static/js/partida.js, static/js/ficha/01_dades.js ... 08_avisos.js
docs/entregues/    Entrega_0 ... Entrega_4, planificacio_inicial.csv
README.md          README completo en catalán
```

### Modelos (`core/models.py`)
`Campanya`, `MembreCampanya` (rol narrador/jugador por crónica), `PersonatgePJ`, `PnjBestiari`, `Recurs`, más el `User` nativo. **`PnjBestiari` y `Recurs` tienen modelo pero NO tienen vistas ni plantillas** (fuera de la Beta).

### Rutas (`config/urls.py`)
`/`, `/registre/`, `/login/`, `/logout/`, `/campanyes/`, `/campanyes/crear/`, `/campanyes/unirse/`, `/campanyes/<id>/`, `/campanyes/<id>/personatges/crear/`, `.../personatges/<id>/`, `.../personatges/<id>/editar/`, `.../personatges/<id>/sessio/` (AJAX), `/admin/`.

### Lógica relevante
- `core/fitxa.py`: `enter()` (conversión segura y límites), `camps_personatge(post, clan, salut_actual=None)`, `dades_inicials(pj)`, `aplicar_canvis_sessio(pj, data)`. Validación de tipos JSON, rangos, y campos de mérito/defecto, "altres trets", XP gastada, armas, descripción.
- `views.py`: `crear_personatge`, `editar_personatge` (solo propietario o narrador, 403 si no; actualiza `nom` y `clan`), `actualitzar_fitxa_sessio` (AJAX), `detall_personatge` (`pot_veure_privat`).
- JS: `05_calcul.js` (`recalcularTot`), `08_avisos.js` (avisos en vivo, `confirm()` al enviar con puntos mal repartidos, bloqueo de teclas no numéricas, `beforeunload`), `partida.js` (edición en modo partida).

### Tests
`python manage.py test core` → **32 tests, todos OK** (también sobre MariaDB en las VMs, con `DEBUG=0`). Clases: `AutenticacioTests`, `CampanyesTests`, `FitxaPersonatgeTests`, `SeguretatTests` (SQLi, XSS, CSRF, hashes de contraseñas), `UtilitatsTests`. Los tests ya detectaron un bug real (editar un personaje no actualizaba el nombre).

### Variables de entorno (en `settings.py`)
`DJANGO_SECRET_KEY`, `DJANGO_DEBUG` (por defecto `1`), `DJANGO_ALLOWED_HOSTS`, `DJANGO_CSRF_TRUSTED_ORIGINS`, `DB_ENGINE`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`. Con `DEBUG=0` activa `SECURE_PROXY_SSL_HEADER` y cookies seguras.

### Pendiente de código / seguridad (no hecho)
Vistas de PNJ/Bestiario y Biblioteca de recursos; validación de tipo y tamaño de archivos subidos; límite de intentos sobre el código de invitación; `requirements.txt` tiene un comentario con caracteres mal codificados ("només"); `SECRET_KEY` por defecto de desarrollo en `settings.py` (en producción se sobrescribe por entorno).

---

## 3. Historial de Git y PRs

Flujo: ramas de funcionalidad → PR → el usuario fusiona. Pull requests relevantes:
- **#28** correcciones de la revisión y ampliación de la ficha (`fitxa.py`, divisón de JS y parciales, settings por entorno).
- **#29** avisos de la ficha, 27 tests (luego 32) y documentación de la 3ª parte.
- **#30, #31** documento Word de la 3ª parte, costes.
- **#32** documento completo con tabla de cumplimiento (dates/hores reals) y datos del tutor.
- **#33** README completo.
- **#34** `wsgi.py` carga variables de entorno desde `/etc/vampirol/vampirol.env`.
- Después de #34 el usuario subió la documentación a `docs/entregues/Entrega_4/` (en `main`).

### Cómo se empuja (importante)
- Las credenciales de la cuenta de trabajo del usuario dan **403** al hacer push. Se resolvió con un **token personal** pasado como cabecera: `git -c credential.helper= -c "http.extraheader=AUTHORIZATION: basic <base64 de x-access-token:TOKEN>" push -u origin <rama>`, desde un script temporal que se borra después.
- Las PRs se crean por la API REST (`POST /repos/AlbertMontesMiracle/Vampirol/pulls`).
- **El token no tiene el permiso `workflow`**: GitHub rechaza subir ficheros de `.github/workflows/`. Por eso la IA no pudo subir el workflow de CI. **Estado a 09/12:** el usuario lo subió por la web, pero quedó en la **raíz** del repo como `ci.yml` ("Add files via upload"), donde GitHub Actions **no lo ejecuta**. Debe estar en `.github/workflows/ci.yml`. El usuario puede moverlo desde la web: abrir `ci.yml` → lápiz (Edit) → cambiar el nombre del fichero a `.github/workflows/ci.yml` → Commit. El contenido es correcto (checkout, `setup-python 3.13` con caché pip, `pip install -r requirements.txt`, `manage.py check`, `makemigrations --check --dry-run`, `manage.py test core`); se verificó en local que `check` y `makemigrations --check` pasan.
- **El token no puede leer GitHub Projects** (GraphQL: "Resource not accessible by personal access token"). Por eso el estado del tablero no se puede consultar por API; hay que pedir capturas.
- Windows: usar `npm.cmd` (la política de ejecución bloquea `npm`); el terminal de VS Code puede tener el PATH desactualizado.

---

## 4. Documentación (Word) y herramientas

### Documentos
- **Documento maestro actual:** `docs/entregues/Entrega_4/Documentacio_Vampirol_dark_Albert_Montes.docx` (+ PDF). Antes: `docs/entregues/Entrega_3/Documentacio_Vampirol_dark_Albert_Montes.docx` (la fusión que entregó el 04/12). El usuario trabaja y fusiona el Word por su cuenta; confirma con él cuál es el fichero vigente antes de tocar nada.
- Los diagramas fuente (PlantUML) estuvieron en `docs/entregues/Entrega_3/diagrames/` (`casos_us`, `diagrama_classes`, `model_relacional`, `infraestructura`, `mapa_navegacio`); luego se borraron del repo (commit "Delete ... diagrames directory"), pero las imágenes ya están dentro del docx.

### Herramientas (fuera del repositorio, pueden haberse perdido)
**Los scripts están ahora en el repositorio: `docs/handoff/herramientas/` (con su README; las rutas internas son absolutas y hay que ajustarlas).** Antes estaban en `C:\Users\albert.montes\AppData\Local\Temp\pdfx\` (carpeta temporal, ya vaciada): `gen.js` (genera el docx de la 3ª parte con `docx@8`), `render.js` (PlantUML → PNG vía Kroki), `editdoc.js` (parchea un docx existente con **JSZip**: edita `word/document.xml` y marca en amarillo), `final.js`, `dump.js`, `peek2.js` y `gen_pptx.js`; las dependencias (`docx@8`, `jszip`, `pptxgenjs`, `pdf-parse@1.1.1`) se reinstalan con `npm install`. La técnica para editar el docx del usuario sin tocar su formato: localizar la tabla/párrafo en el XML, reescribir el `<w:r>` conservando `rPr` y añadir `<w:highlight w:val="yellow"/>` antes de `<w:lang`. **Guarda el resultado como copia nueva**, nunca sobrescribas el original.

### Numeración y estructura del documento (3ª parte, que se amplía)
Secciones: 3.4 (empresa FCT; ya incluye al tutor **Costel Adi Huzum** y al referente del squad **Alejandro Cano Fiteni**), 6 (competencia, DAFO, webgrafía), 7 (recursos de software), 8 (análisis, RF-01..RF-14, CU-01..CU-10), 9.1–9.5 (relacional, mapa de navegación, clases, infraestructura física, wireframes/capturas), 10.1–10.7 (pruebas: planificación, cobertura, unitarias/integración, TEST01–TEST32, preproducción, usabilidad), 11 (recursos y costes), 12 (cumplimiento: 12.1 cronograma inicial, 12.2 tabla previsto/real, 12.3 desviaciones, 12.4 actualización). La tabla de cumplimiento es la **Taula 30**; las figuras 22 y 23 son el Roadmap y Kanban actualizados.

### Costes (apartado 11, hechos con estimaciones propias del autor)
60 h repartidas por perfil a partir de las tareas: Cap de projecte 12 h × 35 € = 420 €; Analista 13 h × 30 € = 390 €; Dissenyador 3 h × 25 € = 75 €; Programador 19 h × 28 € = 532 €; Tècnic de sistemes 8 h × 28 € = 224 €; Tester 5 h × 20 € = 100 €. Personal 1.741,00 €. Portátil ASUS ROG Strix GL704GM estimado en 1.400 € (vida útil 4 años, 8.320 h → 0,1683 €/h → 10,10 € por 60 h). Electricidad e Internet 0,30 €/h × 60 h = 18,00 €. Licencias 0 €. Total **1.769,10 €**. Las tarifas se declaran como estimaciones del autor, no de una fuente publicada. **Problema pendiente: las horas de planificación, costes y estimación real no coinciden** (ver feedback).

### Horas del documento
El apartado 4 dice que dispone de 57–68 h reales y que la planificación se ajusta a **60 h**. En la tabla 12.2 se pusieron horas reales aproximadas: hasta el 04/12 **46 h** (T1 2, T2 3, T3 3, T4 2, T5 2, T6 2, T7 3, T8 1, T9 1, T10 2, T11 3, T12 3, T13 8, T15 2, T16 4, T17 1, T18 1, T22 3), más unas 18 h previstas pendientes (T14, T19–T21, T23–T25) ≈ **64 h**. Estas cifras son aproximaciones declaradas; **el usuario debe confirmarlas** y luego unificar los tres apartados.

---

## 5. Planificación y GitHub Projects

- Proyecto GitHub: "Planificació Vampírol - DAW" (usuario `AlbertMontesMiracle`, proyecto nº 3, ya público).
- Issues #1–#27 = tareas F0.1, F0.2, T1–T25 del CSV `docs/entregues/planificacio_inicial.csv` (60 h; F0.1/F0.2 con 0 h). #1=F0.1, #2=F0.2, #3=T1 … #27=T25. Cada issue lleva en el cuerpo Fase, Inicio/Fin previstos, Horas estimadas, Sprint y Lugar. Milestones: Lliurament 1a part (01/11), 2a (18/11), 3a (04/12), final (10/12).
- Se entregó al usuario una **guía** y un **texto por issue** (catalán): cerrar con comentario #1–#15, #17, #18, #24; comentar y dejar abiertas con reprogramación #16 (T14: 05–07/12), #19 (T17, parcial), #20 (T18, en curso), #21–#23 (T19–T21: ya hechas el 08–09/12; ver abajo); dejar #25–#27. **Hay que verificar con el usuario si lo aplicó** y actualizar T19–T21 (ya completadas el 08/12–09/12).

### Fechas y estados reales (aproximados) puestos en la tabla 12.2
F0.1 09/10–11/10; F0.2 29/10–01/11; T1 15–16/11; T2 15–17/11; T3 16–17/11; T4 17–18/11; T5 17–18/11; T6 02–03/12; T7 03–04/12 (Completada); T8 02–03/12; T9 03/12; T10–T13 03–04/12; T14 sin iniciar (reprogramada 05–07/12); T15 04/12; T16 04/12; T17 04/12 (solo simulación, parcial); T18 04/12–en curso; T19–T21 sin iniciar en ese momento (reprogramadas 05–09/12; **realmente ejecutadas el 08/12–09/12**); T22 30/11–04/12 (Completada); T23–T25 pendientes. Comprobar contra Git: el primer commit de código es del **04/12** (migraciones de Django generadas el 02/12).

---

## 6. Infraestructura desplegada (hecha el 08/12 y 09/12)

Coincide con el apartado 9.4 del documento (Ubuntu Server 24.04 LTS, VirtualBox, red solo-anfitrión).

| | VM1 `vampirol-web` | VM2 `vampirol-db` |
|---|---|---|
| IP | 192.168.56.101 (host-only, `enp0s8`); NAT `10.0.2.15` en `enp0s3` | 192.168.56.102 |
| Ubuntu | 24.04.3 → actualizada a 24.04.5 | idem |
| RAM/CPU/Disco | 4 GB / 2 CPU / 30 GB VDI dinámico (LVM usa ~13,7 GB en `/`) | 4 GB / 2 CPU / 30 GB |
| Software | Apache 2.4.58 + `libapache2-mod-wsgi-py3`, Python 3.12.3, venv en `/srv/vampirol/venv`, código en `/srv/vampirol/app` (git clone) | MariaDB 10.11.14 |
| UFW | 22, 80, 443 | 22; 3306 solo desde 192.168.56.101 |

- Red host-only de VirtualBox: `192.168.56.1/24`, **DHCP desactivado** (IPs fijas por netplan: `/etc/netplan/60-hostonly.yaml`, `enp0s8`, `chmod 600`).
- Acceso: SSH desde Windows (`ssh albert@192.168.56.101` / `.102`); la consola de VirtualBox no permite pegar (no hay Guest Additions).
- **VM2:** `mysql_secure_installation` (root con `unix_socket`, sin contraseña de root; se eliminó usuario anónimo, root remoto y BD de prueba). `bind-address = 192.168.56.102` en `/etc/mysql/mariadb.conf.d/50-server.cnf`. BD `vampirol_db` (utf8mb4, `utf8mb4_unicode_ci`). Usuario `vampirol`@`192.168.56.101` con `ALL PRIVILEGES` sobre `vampirol_db.*` y `test_vampirol_db.*` (para los tests de Django). (Aviso: el backtick se pierde al pegar; por eso se usó el nombre exacto `test_vampirol_db`.)
- **VM1:** paquetes `apache2 libapache2-mod-wsgi-py3 python3-venv python3-dev build-essential pkg-config libmariadb-dev git mariadb-client`; `pip install -r requirements.txt mysqlclient`. **No se usa gunicorn:** el documento (7.4) dice Apache con `mod_wsgi`.
- **Fichero de entorno:** `/etc/vampirol/vampirol.env` (propietario `root:www-data`, `640`). Contiene `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=0`, `DJANGO_ALLOWED_HOSTS=vampirol.local`, `DJANGO_CSRF_TRUSTED_ORIGINS=https://vampirol.local`, `DB_ENGINE=mysql`, `DB_NAME=vampirol_db`, `DB_USER=vampirol`, `DB_PASSWORD=<la del usuario>`, `DB_HOST=192.168.56.102`. `config/wsgi.py` lo lee (Apache no pasa variables al proceso Python). El usuario `albert` está en el grupo `www-data` para poder cargarlo en la shell: `set -a; source /etc/vampirol/vampirol.env; set +a`.
- **HTTPS:** certificado **autofirmado** (`openssl req -x509 ... -subj "/CN=vampirol.local" -addext "subjectAltName=DNS:vampirol.local"`, 365 días) en `/etc/ssl/certs/vampirol.crt` y `/etc/ssl/private/vampirol.key`. Let's Encrypt no es viable con un dominio `.local`; el documento menciona OpenSSL/Certbot. **El navegador muestra aviso de certificado no fiable (esperado).**
- **VirtualHost** `/etc/apache2/sites-available/vampirol.conf`: puerto 80 con `Redirect permanent / https://vampirol.local/`; puerto 443 con `SSLEngine`, `WSGIDaemonProcess vampirol python-home=/srv/vampirol/venv python-path=/srv/vampirol/app`, `WSGIScriptAlias / /srv/vampirol/app/config/wsgi.py`, alias `/static/` → `staticfiles/` y `/media/` → `media/` (propiedad de `www-data`). Módulos `ssl` y `wsgi` activos; sitio `000-default` desactivado. Se hizo `migrate` y `collectstatic` (141 ficheros) y se creó el superusuario. Aviso benigno AH00558 (ServerName global); arreglo opcional: `conf-available/servername.conf` con `ServerName vampirol.local` + `a2enconf servername`.
- **Windows (`hosts`):** `192.168.56.101  vampirol.local`. Tropiezo: el fichero no acababa en salto de línea y la entrada quedó pegada a un comentario (`# End of section192.168.56.101 ...`), por lo que Windows la ignoraba; se corrigió con PowerShell (como administrador) reescribiendo la línea y añadiéndola en línea nueva.

### Pruebas de preproducción realizadas (tabla 22 del documento → hay que actualizar de "Pendent" a resultados)
| Prueba | Resultado |
|---|---|
| `https://vampirol.local` desde el anfitrión | OK (con aviso de certificado autofirmado) |
| HTTP redirige a HTTPS | OK (`curl -I` → 301 hacia `https://vampirol.local/`) |
| VM1 conecta con MariaDB de la VM2 | OK (`SELECT DATABASE(), CURRENT_USER();` → `vampirol_db`, `vampirol@192.168.56.101`). Un primer intento falló con `ERROR 1045` por contraseña mal escrita |
| IP no autorizada rechazada | OK (desde Windows `Test-NetConnection 192.168.56.102 -Port 3306` → `TcpTestSucceeded: False`; puerto 22 → `True`) |
| Migraciones y tests sobre MariaDB | OK (`Ran 32 tests in 64.679s OK`; `check` sin incidencias; `core.0001` y `0002` aplicadas) |

El usuario hizo capturas de cada una. Recomendado: **instantánea de ambas VMs** en VirtualBox ("despliegue-final").

---

## 7. Qué hay hecho y qué no (resumen)

**Hecho:** aplicación Beta (cuentas, crónicas con roles, fichas completas, modo de partida, admin), 32 tests, README, 3ª parte entregada y APTE, **2 VMs desplegadas y probadas**, guion del vídeo, material de issues.

**Pendiente (resumen; detalle completo y casillas en `PENDIENTE.md`):**

1. **Respuestas del usuario (09/12):**
   - **Pruebas de usabilidad con personas reales: NO se han hecho; intentará hacerlas.** El guion oficial (ver abajo) admite "simulació de proves amb usuaris o amb aplicacions que simulin usuaris", así que una simulación declarada como tal es válida. Resolver la incoherencia del profesor: o bien (a) se hacen 2–3 pruebas reales y se documentan tal cual, o bien (b) la tabla y el texto dicen claramente que es una simulación y no hay participantes reales. **No inventar participantes ni resultados.**
   - **Horas reales definitivas: "se definirán más adelante".** Hasta entonces no tocar cifras; cuando las dé, **unificar horas y costes** en planificación (apartado 4), costes (apartado 11) y estimación real (tabla 12.2).
   - Fichero Word maestro: confirmar con el usuario (probable `docs/entregues/Entrega_4/Documentacio_Vampirol_dark_Albert_Montes.docx`).
   - **Guión oficial de la documentación** (captura aportada por el usuario): 10. Fase de proves: 10.1 pla de proves dels mòduls principals (mòdul que es comprova, dades d'entrada, sortida obtinguda, sortida esperada), 10.2 conclusions, 10.3 usabilitat (simulació de proves amb usuaris o amb aplicacions que simulin usuaris). 11. Anàlisi de recursos i costos (llicencies, cost en hores per perfils: programador, analista, cap de projecte). 12. Relació final del compliment de tasques (còpia de la primera previsió i comparació amb el resultat final, amb les desviacions). **13. Conclusions i opinió personal sobre el projecte. 14. Opcional: possible evolució i millora del projecte. 15. Bibliografia i webgrafia. 16. Annexos (per exemple: manual d'usuari, manual de configuració, manual de manteniment).** Moodle dice "puntos hasta el 14", pero el guión lista hasta el 16: incluir los 16 por seguridad.
2. **Documentación final (Word, en catalán, cambios en amarillo, sobre copia):** actualizar 9.4 y 10.6 con el despliegue real y los resultados de la tabla 22 (con capturas), 10.1, 10.7, apartado 11 y 4 (horas/costes), apartado 12 (T19–T21 completadas el 08–09/12, T22, T7/T15, desviaciones, Roadmap/Kanban), portada/índice/numeración/pies de foto/estilos, **conclusiones, mejoras futuras, bibliografía y anexos** (puntos 13–14), y exportar a PDF.
3. **Vídeo ≤ 10 min en .mp4:** guion en `GUION_VIDEO.md`; preparar la demo, grabar, editar, comprobar duración y subir a Moodle. Ajustar el cierre según la respuesta sobre usabilidad.
4. **GitHub Projects:** cerrar con comentario las issues terminadas (incluidas #21–#23 = T19–T21), reprogramar/dejar abiertas #16, #19, #20, comprobar #25–#27, y hacer capturas para 12.1 y 12.4.
5. **CI:** mover `ci.yml` de la raíz a `.github/workflows/ci.yml` desde la web de GitHub (ver sección 3).
6. **Después de entregar:** revocar el token, valorar CD, publicación barata en internet, completar PNJ/Recursos y endurecimiento de seguridad (ficheros subidos, límite de intentos).

## 8. Ficheros relacionados
- `docs/handoff/PENDIENTE.md` — lista detallada de tareas por prioridad.
- `docs/handoff/GUION_VIDEO.md` — guion del vídeo en catalán con tiempos.
