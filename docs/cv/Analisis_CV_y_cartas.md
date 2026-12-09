# Análisis de tu CV y de las cartas de presentación

Documento personal, no relacionado con el repositorio. Fecha: 9 de diciembre de 2026.

Documentos revisados: `CV_Albert Montes Miracle.pdf`, `CartaPresentaciónAlbert_TECH.pdf` y `CartaPresentaciónAlbert_DEV.pdf`. El fichero `milloraCV.pdf` no lo he podido leer; mi opinión sobre él se basa en el resumen de la otra IA que me pegaste.

---

## 1. Resumen ejecutivo

- Tu perfil real es **sólido y poco común**: más de cinco años en soporte IT, sistemas y redes, dos FP superiores (DAM y DAW) y un proyecto propio desplegado en Linux. Tienes una buena base para dos caminos: **soporte/sistemas/cloud** y **desarrollo junior**.
- El material actual **mezcla los dos caminos** y tiene varios **errores concretos** (fechas, concordancia de género, un typo en un centro, versiones, y afirmaciones que no encajan con lo que escribiste en la documentación del proyecto). Son fáciles de arreglar y pesan mucho en una primera criba.
- Lo más importante es la **honestidad y la coherencia**: lo que pones en el CV debe poder defenderse en una entrevista y coincidir con lo que has escrito en otros sitios (la memoria del proyecto, LinkedIn, GitHub).
- Estrategia recomendada: **dos versiones del CV** (una de sistemas/soporte y otra de desarrollo), cada una con su carta, y una carta **adaptada a cada empresa** en lugar de "cualquier oportunidad".

---

## 2. Lo que funciona

1. **Diseño limpio y profesional**, con jerarquía clara, foto y contacto visibles.
2. **Experiencia con continuidad** y trayectoria creíble: ocho años de actividad, con progresión de técnico a programador y a prácticas de integraciones.
3. **Stack bien organizado** por categorías (backend, frontend, bases de datos, DevOps).
4. **Proyecto destacado** con enlace a GitHub y tecnologías concretas. Es lo mejor del CV para un perfil junior.
5. **Doble titulación** y años de soporte: tu argumento "entiendo la aplicación y también el sistema donde corre" es diferencial.
6. **Las cartas son claras**, de longitud razonable y con una idea central buena.
7. Dato humano útil: **Game Master de rol semanal** (organización, diseño de sistemas); además conecta con tu proyecto.

---

## 3. Problemas encontrados (por prioridad)

### Prioridad alta (corregir antes de enviar nada)

| # | Problema | Dónde | Por qué importa | Arreglo |
|---|---|---|---|---|
| 1 | "**Desarrollo de conectores** en .NET" y título "Desarrollador Junior de Integraciones" | CV, prácticas en TravelgateX | En tu propia memoria del proyecto (apartado 3.4) describes tus tareas como **soporte y mantenimiento** de integraciones y conectores .NET, monitorización de tráfico y logs. Un reclutador puede comparar ambas cosas y, sobre todo, te lo preguntarán en la entrevista. | Alinear el texto con lo que hiciste de verdad (ver propuesta en el apartado 6). |
| 2 | "**Sept. 2026 – Actualidad**" en TravelgateX | CV | Tus prácticas FCT terminaron el 4 de diciembre de 2026 según tu documentación. Si ya no estás, "Actualidad" es falso. | Poner la fecha de fin real (o "Sept. 2026 – Dic. 2026") salvo que continúes allí. |
| 3 | "**respaldada** por…" (femenino) | Ambas cartas, primer párrafo | Error de concordancia en la primera frase: "Soy Albert… respaldada". | "respaldado". |
| 4 | "**Doble titulación superior**" | Cartas y CV | DAM está completado (2019–2023). DAW está **en curso hasta la evaluación final** del proyecto. Hoy sería más exacto "titulado en DAM y finalizando DAW (2026)". | Ajustar la redacción hasta tener el título o la nota final. |
| 5 | "un gestor web **completo**" | Carta DEV | La aplicación es una **Beta funcional**: PNJ/bestiario, biblioteca de recursos y búsqueda no tienen interfaz. "Completo" es una exageración que se desmonta en 30 segundos si abren el repositorio. | "gestor web funcional" o "versión Beta funcional". |
| 6 | "Institut Obert de **Catanunya**" | CV, formación | Error tipográfico en el nombre del centro. | "Institut Obert de Catalunya". |
| 7 | Carta con "**cualquier oportunidad laboral**" | Ambas cartas | Suena a envío masivo y descarta la personalización, que es lo que más se valora. | Carta base con huecos [Empresa], [Puesto] y un párrafo específico. |

### Prioridad media

| # | Problema | Detalle | Arreglo |
|---|---|---|---|
| 8 | **Mezcla de tratamientos** | Las cartas empiezan con "Me dirijo a **ustedes**" y terminan con "Quedo a **vuestra** entera disposición" | Elegir uno (recomiendo "ustedes/su", más formal). |
| 9 | **Posicionamiento contradictorio** | El CV tiene el titular "Desarrollador de Software Junior", pero la mayor parte de la experiencia es sistemas y soporte, y la carta TECH presenta a un "Técnico Informático". Con un único CV, la carta TECH choca con el titular. | Dos CV (ver apartado 5). |
| 10 | **Versión de Django desactualizada** | "Django 5" en el proyecto destacado; tu repositorio usa Django 6.1 | "Django 6". |
| 11 | **`prefetch_related`** | El CV dice "select_related / prefetch_related", pero el código solo usa `select_related` (comprobado en `core/views.py`) | Quedarse con "select_related" o añadir de verdad `prefetch_related` donde tenga sentido. En una entrevista pueden pedirte un ejemplo. |
| 12 | **Producción simulada** | El CV lo dice bien ("producción simulado"), pero la carta DEV dice "desplegado… servidor Linux" a secas | Mantener la precisión: "desplegado en un entorno de preproducción con dos máquinas virtuales Linux (Apache, MariaDB, HTTPS)". |
| 13 | **Inglés B1** | Es un punto débil para desarrollo y cloud, donde la documentación y las entrevistas suelen ser en inglés | Decirlo con honestidad, y mejorar el B1 con un plan concreto (ver apartado 8). |
| 14 | **Segunda página casi vacía** | Un tercio de la página con contenido y el resto en blanco | Pasar el proyecto a la primera página, o compactar a una sola página para el perfil de sistemas. |

### Prioridad baja

- "autodidácta" lleva tilde por error: es "autodidacta".
- "Github / Projects": la marca se escribe "GitHub".
- **Stack muy largo** (C#, Python, Flask, FastAPI, Java, PHP, WLanguage, Docker, Azure, Grafana…): cada tecnología que pones es una posible pregunta. Deja las que puedas defender con un ejemplo concreto y marca las demás como "conocimientos básicos".
- La carta TECH y la DEV son casi iguales: aprovecha para diferenciarlas más (la TECH en sistemas y logs; la DEV en el proyecto).

---

## 4. Opinión sobre el análisis de la otra IA

**De acuerdo:**
- Tu perfil es de **técnico de sistemas/soporte con experiencia**, no de "junior sin experiencia". Hay que partir de ahí.
- **Buscar trabajo ya**, sin esperar a tener un certificado.
- Ruta de certificaciones **AZ-900 o PL-900 y después AZ-104**: coherente con tu base en Microsoft 365, Active Directory y Azure.
- Descartar el curso de IA y Big Data de 600 horas mientras trabajas.
- Reducir la lista de certificaciones a **dos o tres**, en orden.
- Decir "colaboración en el desarrollo de conectores" en lugar de "desarrollé conectores" (ver el problema 1; en realidad conviene revisar el título completo).

**Con matices:**
- **Sueldos y precios de exámenes:** no confíes en ninguna cifra sin comprobarla. Mira ofertas reales (InfoJobs, LinkedIn, Indeed), el convenio de tu sector y la web oficial de Microsoft para los precios de los exámenes.
- **Fechas de retirada de certificaciones:** verifica en Microsoft Learn la ficha oficial de cada examen.
- **Tu "rechazo a programar":** la otra IA lo marca como contradicción con IA/Big Data, y tiene razón. Pero también choca con tu propio CV, que se presenta como **Desarrollador de Software Junior**. Tienes que decidir **qué quieres hacer**; no se puede presentar la misma candidatura a ambos puestos sin que el mensaje se diluya.
- **Portfolio:** coincido, y el proyecto Vampírol ya te sirve como pieza principal.

**Crítica general:** consultar a varias IAs ayuda a detectar errores, pero ninguna conoce tu mercado local. Contrasta con ofertas reales de Palma y con gente del sector, y toma decisiones tú.

---

## 5. Decisión de posicionamiento (lo más importante)

Responde a esta pregunta antes de nada: **¿qué tipo de trabajo quieres en los próximos 2 años?**

| Camino | Titular del CV | Qué destacar | Carta | Certificaciones |
|---|---|---|---|---|
| **A. Sistemas, soporte N2 y cloud** | "Técnico de Sistemas y Soporte IT (N2) · DAW y DAM" | Microsoft 365, Active Directory, Linux (Apache, MariaDB, UFW, HTTPS), redes, ERP/SQL, logs, Jira. Proyecto Vampírol como prueba de despliegue en Linux. | La TECH, reescrita | AZ-900 y luego AZ-104 |
| **B. Desarrollo junior (backend/web)** | "Desarrollador de Software Junior (Python/Django, .NET)" | Vampírol, integraciones .NET (con el verbo exacto), SQL, Git, pruebas automáticas, Linux. Tu experiencia en soporte como ventaja para depurar. | La DEV, reescrita | Ninguna urgente; más proyectos y portfolio |

**Recomendación:** prepara **los dos CV** (comparten el 70 %) y decide a cuáles postulas según la oferta. Un CV no puede ser todo a la vez. Si tienes que priorizar, usa la oferta como guía: si pide Linux, Azure o M365 → A; si pide Python, C# o .NET → B.

---

## 6. Textos propuestos

### 6.1 Prácticas en TravelgateX (alinear con la memoria del proyecto)

Ajusta cada frase a lo que hiciste realmente; mantén solo lo que puedas explicar en una entrevista.

**Opción más prudente (coherente con el apartado 3.4 de tu memoria):**

> **Técnico de Integraciones (Prácticas FCT – DAW)** · TravelgateX · ParcBit, Palma · Sept. 2026 – Dic. 2026
> - Soporte y mantenimiento de integraciones y conectores en .NET (C#) que operan mediante APIs REST.
> - Monitorización del tráfico y análisis de registros (logs) y latencias.
> - Resolución y seguimiento de incidencias en Jira y HubSpot; control de versiones con GitHub.
> - [Añade aquí, solo si es verdad, una corrección o mejora concreta en la que hayas participado.]

**Si participaste en desarrollo, indícalo con el verbo exacto:**
- "Colaboré en el desarrollo y la corrección de conectores .NET (C#) bajo la supervisión del squad."

### 6.2 Perfil profesional (CV, versión sistemas)

> Técnico de sistemas y soporte IT con más de cinco años de experiencia en soporte N1/N2, redes, Microsoft 365, Active Directory y entornos Linux, titulado en DAM y a punto de finalizar DAW. Experiencia en análisis de logs, resolución de incidencias en producción y mantenimiento de software empresarial ERP/SQL. He desplegado una aplicación Django en un entorno de dos servidores Linux (Apache, MariaDB, HTTPS y cortafuegos). Resolutivo, metódico y orientado a documentar y a mejorar los procesos.

### 6.3 Perfil profesional (CV, versión desarrollo)

> Desarrollador de software junior (DAM y DAW) con más de cinco años de experiencia previa en soporte técnico y sistemas. Experiencia en Python (Django), SQL y JavaScript, y prácticas en integraciones .NET (C#) sobre APIs REST. Autor de Vampírol, una aplicación web con roles y permisos, 32 pruebas automáticas y despliegue en Linux con Apache y MariaDB. Mi trayectoria en soporte me ayuda a diagnosticar incidencias desde la raíz y a pensar en cómo se comportan las aplicaciones en producción.

### 6.4 Proyecto destacado (corregido y honesto)

> **Vampírol — gestor web de crónicas y fichas de rol** · github.com/AlbertMontesMiracle/Vampirol
> Python 3.12 · Django 6 · MariaDB · JavaScript · Apache (mod_wsgi) · Linux
> - Aplicación Django con autenticación y control de acceso por roles (Narrador y Jugador por crónica), con permisos sobre la visibilidad de cada ficha.
> - Validación de datos en el servidor, 32 pruebas automáticas (incluidas de seguridad: inyección SQL, XSS y CSRF), y consultas optimizadas con `select_related`.
> - Despliegue en preproducción con dos máquinas virtuales Ubuntu: Apache con `mod_wsgi` y HTTPS, MariaDB en un servidor aparte accesible solo desde la web, cortafuegos UFW.

### 6.5 Carta base (adaptable; versión sistemas)

> Estimados/as responsables de selección de **[Empresa]**:
>
> Me dirijo a ustedes para presentar mi candidatura al puesto de **[Puesto]**. Soy Albert Montes, técnico informático con más de cinco años de experiencia en soporte IT, redes e infraestructura, titulado en Desarrollo de Aplicaciones Multiplataforma y a punto de finalizar el ciclo de Desarrollo de Aplicaciones Web.
>
> He gestionado soporte N1 y N2, administración de Microsoft 365 y Active Directory, redes locales y análisis de logs en entornos de producción, además del despliegue de servidores Linux. Mi formación en desarrollo me permite entender el problema desde el sistema y desde la aplicación, y documentar y resolver incidencias con autonomía.
>
> **[Un párrafo específico: qué les interesa de esa empresa o puesto y qué aportas concretamente.]**
>
> Quedo a su disposición para ampliar cualquier detalle. Gracias por su tiempo.
>
> Un saludo cordial,
> Albert Montes Miracle

La versión de desarrollo es igual, pero el segundo párrafo habla de Vampírol, Python/Django, .NET y pruebas automáticas.

---

## 7. Checklist del repositorio de GitHub (es parte de tu CV)

Los reclutadores abren el enlace. Revisa esto cuando acabes la entrega:

- [ ] **Borrar `docs/handoff/`** (documentos de traspaso de la IA) y comprobar que no quede nada ajeno al proyecto.
- [ ] Mover los **ficheros grandes** (`.zip`, `.docx`, `.pdf` de las entregas) a una carpeta `docs/` bien nombrada, o fuera del repo si no aportan.
- [ ] **README** con capturas de pantalla de la aplicación (inicio, crónica, ficha, mode partida) y un enlace al vídeo de demostración si lo publicas.
- [ ] Añadir una **licencia** (por ejemplo MIT) o indicar que es un proyecto académico.
- [ ] Comprobar que el **CI** (GitHub Actions) sale en verde y poner la insignia en el README.
- [ ] **Fijar** (pin) el repositorio en tu perfil de GitHub.
- [ ] Revisar que no haya **credenciales** en el historial (hoy se comprobó el árbol actual) y **revocar el token** que pegaste en el chat.
- [ ] Un **perfil de GitHub** con foto y una breve descripción.

---

## 8. Plan de acción (próximas dos semanas)

**Esta semana (tras la entrega del 10/12)**
1. Decidir el camino: **A (sistemas/cloud)**, **B (desarrollo)** o ambos.
2. Corregir los 7 problemas de prioridad alta.
3. Crear los dos CV y las dos cartas base.
4. Actualizar **LinkedIn** con el mismo titular, fechas y texto (coherencia con el CV).
5. Revisar el repositorio con el checklist anterior.

**Semana siguiente**
6. Postular a 10 o 15 ofertas bien elegidas, con la carta adaptada a cada una. Lleva un registro (empresa, fecha, versión de CV, respuesta).
7. Preparar las **preguntas típicas** sobre tu CV: ¿qué hiciste exactamente en TravelgateX?, ¿qué problema técnico difícil resolviste en Vampírol?, ¿qué harías distinto?
8. Plan de **inglés** (B1): 20 o 30 minutos al día, documentación técnica, y practicar una presentación de 2 minutos en inglés.
9. Elegir **un** certificado (AZ-900 o PL-900), solo si encaja con las ofertas que ves, y verificar en Microsoft Learn el precio y la fecha de retirada.

**Más adelante**
10. AZ-104 y, después, algo de infraestructura como código (Docker, Terraform, GitHub Actions), si el camino es cloud/DevOps.

---

## 9. Cosas que debes verificar tú

- Las **fechas exactas** de cada empleo y práctica.
- Qué hiciste **realmente** en TravelgateX y en cada empresa anterior.
- Si **sigues** en TravelgateX o si las prácticas han terminado.
- Los **sueldos** de referencia en tu zona, con ofertas reales.
- Los **precios y la vigencia** de los exámenes de Microsoft.
- Que cada **tecnología del stack** la puedas defender con un ejemplo.

---

## 10. Principios para no equivocarte

1. **Todo lo que escribas debe poder defenderse** en una entrevista.
2. **Coherencia** entre CV, cartas, LinkedIn, GitHub y la memoria del proyecto.
3. **Menos es más:** un stack corto y defendible gana a uno largo y dudoso.
4. **Una candidatura, un mensaje:** o sistemas, o desarrollo; no ambos a la vez en el mismo documento.
5. **Personaliza** cada carta: la empresa, el puesto, y por qué tú.
