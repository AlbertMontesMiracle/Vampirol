# Vampírol — Documentació del projecte (3a part)

Punts 9, 10, 11 i 12 del guió, més les correccions de la 2a part.
Alumne: Albert Montes Miracle · CIFP Pau Casesnoves · Mòdul de Projecte (DAW) · Tutor: Carles Canals

> Notes per a qui enganxa aquest text al `.docx`:
> - Els diagrames estan a `diagrames/*.puml` (PlantUML). Exporta'ls a PNG/SVG i insereix-los amb el seu peu de figura.
> - Els fragments marcats amb **[COMPLETAR]** necessiten dades que només tens tu (no s'han inventat).

---

## 0. Correccions de la 2a part (feedback del professorat)

### 0.1. Apartat 3.4 — Empresa on es realitza l'FCT (afegir)

TravelgateX és una empresa tecnològica amb seu al ParcBIT de Palma que actua com a mercat B2B de connectivitat turística. Segons el seu organigrama corporatiu (document intern, 2026), compta amb 104 persones repartides en sis nivells jeràrquics i cinc àrees: Tecnologia/IT, Comercial, Expansió, Financera i Persones, i Producte i Tecnologia (CTPO).

Mapa de la ubicació de l'alumne dins l'estructura:

| Nivell | Càrrec | Àrea |
|---|---|---|
| 1 | CEO | Direcció |
| 2 | CTPO (Chief Technology & Product Officer) | Producte i Tecnologia (CTPO) |
| 3 | Engineering Director | Enginyeria |
| 4 | Engineering Manager | Enginyeria |
| 5 | Squad Integration Manager | Squad d'integracions |
| 6 | **Entry Integrations Engineer (alumne)** | Squad d'integracions |

L'alumne s'integra en un *squad* d'integracions dins l'àrea CTPO, que depèn de la direcció d'Enginyeria. El *squad* està format per un Squad Integration Manager i cinc enginyers d'integració i de programari de diferents nivells. Les tasques de l'alumne a l'FCT són les assignades pel seu *squad* i són independents del projecte Vampírol, que es desenvolupa fora de l'horari de pràctiques.

**[COMPLETAR]** Nom del tutor/a d'empresa i breu descripció de les tasques concretes que fas a l'FCT (la descripció anterior és genèrica; ajusta-la a la realitat). Si prefereixes, també pots incloure l'organigrama com a annex, o només la cadena jeràrquica d'aquesta taula, ja que la llista completa conté dades de tercers.

### 0.2. Cronograma i tauler Kanban

Cal actualitzar GitHub Projects perquè cap tasca amb data passada figuri com a pendent. El punt 12 d'aquest document ja porta la comparativa previst/real que pots reutilitzar. **[COMPLETAR]** Captures actualitzades del tauler Kanban i del cronograma.

### 0.3. Diagrama de casos d'ús (apartat 8.3)

S'ha refet a `diagrames/casos_us.puml` i inclou:

- el **panell d'administració** (Django Admin) com a actor *Administrador* amb el seu cas d'ús;
- la distinció entre **Narrador i Jugador com a rols per campanya** (no del compte): un mateix usuari pot ser Narrador en una crònica i Jugador en una altra (`MembreCampanya.rol`);
- tots els requisits funcionals RF-01 a RF-09.

### 0.4. Citacions per justificar preus i comparatives (apartats 6.1 i 6.2)

Les fonts ja existeixen a la webgrafia de l'apartat 6.5 de la 2a part. Cal citar-les al text (format APA, autor-any) a les Taules 3 i 4 i a l'anàlisi individualitzada:

| Producte (Taula 3 i 4) | Citació proposada | Fonts de la webgrafia 6.5 |
|---|---|---|
| GhoulApp | (GhoulApp, 2026) | GhoulApp. (2026). *What GhoulApp is & Chronicle Manager* |
| Demiplane (NEXUS) | (Demiplane, 2026) | Demiplane. (2026). *Subscription Benefits & Vampire: The Masquerade NEXUS FAQ* |
| World Anvil | (Automateed, 2026) | Automateed. (2026). *Precios de World Anvil…* |
| Kanka | (Kanka, 2022) | Kanka. (2022). *Changes to the Kanka free campaign tier* |
| Foundry VTT | (Foundry Gaming, 2026) | Foundry Gaming. (2026). *Frequently Asked Questions & Licensing* |
| Roll20 / VTT en general | (Wargamer, 2026) | Wargamer. (2026). *Best virtual tabletops for tabletop RPGs* |
| Obsidian Portal / gestors de campanya | (StartPlaying.Games, 2026) | StartPlaying.Games. (2026). *The top lore tracking apps for game masters* |
| TravelgateX (apartat 3.4) | (Última Hora, 2022) | Última Hora. (2022). *TravelgateX conecta los actores turísticos…* |

**Revisa tu** que cada preu de la Taula 3 està realment a la font que li assignes (sobretot Roll20, Obsidian Portal i WhatsApp/Drive, que no tenen una font pròpia a la webgrafia). Si un preu no surt de cap font, indica-ho com a estimació pròpia o busca'n una.

---

## 9. Fase de disseny

### 9.1. Model relacional de la base de dades

El model conceptual E/R de l'apartat 8.2 s'ha traduït al model relacional que implementa l'ORM de Django sobre MariaDB. Respecte a l'esbós inicial, la taula `PERSONATGE_PJ` s'ha refinat per reflectir les quatre pàgines de la fitxa oficial de *Vampiro: Edad Oscura 20è aniversari*: els comptadors que canvien durant la partida (sang, voluntat, camí, experiència) són columnes pròpies, i els blocs complexos s'emmagatzemen en camps JSON temàtics. Així s'evita crear desenes de taules auxiliars 1:1 i es poden ampliar camps sense alterar l'esquema físic.

**USUARI** (`id`, `username`, `email`, `password`, `is_staff`, `is_superuser`, `date_joined`) — implementada pel model natiu `auth_user` de Django. Claus úniques: `username`.

**CAMPANYA** (`id`, *`narrador_id`* → USUARI, `titol`, `descripcio`, `codi_invitacio`, `data_creacio`) — clau única: `codi_invitacio`.

**MEMBRE_CAMPANYA** (`id`, *`usuari_id`* → USUARI, *`campanya_id`* → CAMPANYA, `rol`, `data_unio`) — restricció única composta (`usuari_id`, `campanya_id`). El camp `rol` pren els valors `narrador` o `jugador` i és **per campanya**.

**PERSONATGE_PJ** (`id`, *`campanya_id`* → CAMPANYA, *`jugador_id`* → USUARI, `nom`, `clan`, `generacio`, `sire`, `naturalesa`, `conducta`, `concepte`, `imatge`, `cami`, `puntuacio_cami`, `aura`, `forca_voluntat_max`, `forca_voluntat_actual`, `reserva_sang_max`, `reserva_sang_actual`, `xp_total`, `xp_gastada`, `atributs_json`, `habilitats_json`, `poders_json`, `virtuts_rerefons_json`, `merits_defectes_json`, `altres_trets_json`, `salut_armadura_json`, `possessions_json`, `historia_json`, `notes_privades`)

| Camp JSON | Contingut |
|---|---|
| `atributs_json` | Atributs físics, socials i mentals |
| `habilitats_json` | Talents, tècniques i coneixements (amb espais lliures) |
| `poders_json` | Disciplines, sendes i rituals |
| `virtuts_rerefons_json` | Consciència, Autocontrol, Coratge i rerefons |
| `merits_defectes_json` | Debilitat de clan, mèrits i defectes (nom, tipus, cost) |
| `altres_trets_json` | Altres trets, trastorns i detall de l'experiència gastada |
| `salut_armadura_json` | Nivells de salut i armadura |
| `possessions_json` | Monedes, armes, equip portat i permanent, refugi, terrenys i transport |
| `historia_json` | Edat, descripció física, preludi, objectius i aliats |

**PNJ_BESTIARI** (`id`, *`campanya_id`* → CAMPANYA, `nom`, `tipus`, `clan_especie`, `descripcio_publica`, `estadistiques`, `notes_secretes`, `es_public`, `imatge`).

**RECURS** (`id`, *`campanya_id`* → CAMPANYA, *`autor_id`* → USUARI, `titol`, `categoria`, `tipus_recurs`, `fitxer`, `url_externa`, `descripcio`, `es_public`, `data_pujada`).

(Clau primària = `id`; en cursiva, claus foranes.)

### 9.2. Disseny de la interfície d'usuari

La interfície segueix una estètica fosca inspirada en el llibre (pissarra carbó, rosa sang envellit i or pergamí). Es construeix amb Bootstrap 5, una plantilla base comuna (`base.html`) i fulls d'estil i scripts separats a `static/`. Pantalles principals:

| Pantalla | Funció |
|---|---|
| Portada | Presentació i accés a les cròniques |
| Registre / Inici de sessió | Alta i autenticació |
| Les meves cròniques | Llistat, creació i unió amb codi d'invitació |
| Detall de crònica | Membres (amb rol), personatges i accessos a PNJ i recursos |
| Crear/Editar personatge | Formulari guiat amb boles clicables, comptador de punts gratuïts fix i avisos |
| Fitxa de personatge (consulta i partida) | Fitxa completa editable durant la partida (sang, voluntat, salut, XP, notes) |
| Panell d'administració | Gestió de dades (Django Admin) |

Navegació: Portada → (Registre / Sessió) → Les meves cròniques → Detall de crònica → (Crear personatge | Fitxa → Editar fitxa).

### 9.3. Model estàtic del sistema (diagrama de classes)

Vegeu `diagrames/diagrama_classes.puml`. Representa les classes `Campanya`, `MembreCampanya`, `PersonatgePJ`, `PnjBestiari` i `Recurs`, amb el model `User` de Django i les seves relacions i cardinalitats.

La lògica de validació de la fitxa s'ha separat dels models i de les vistes en el mòdul `core/fitxa.py` (conversió segura a enters, límits de rang, validació de JSON i aplicació dels canvis de partida).

### 9.4. Disseny de la infraestructura física

Vegeu `diagrames/infraestructura.puml`. Dues màquines virtuals de VirtualBox amb Ubuntu Server 24.04 LTS, connectades per una xarxa només d'amfitrió (host-only):

| Element | VM1 — Servidor web | VM2 — Base de dades |
|---|---|---|
| IP (exemple) | 192.168.56.101 | 192.168.56.102 |
| Programari | Apache 2.4 + mod_wsgi, Python 3, Django | MariaDB 10.11 (opcional: phpMyAdmin) |
| Servei | HTTPS (443), HTTP (80) redirigit a 443; VirtualHost `vampirol.local` | MySQL (3306) |
| Tallafoc (ufw) | Permet 80, 443 i 22 | Permet 22 i 3306 **només des de la VM1** |
| Seguretat | Certificat TLS; `DJANGO_DEBUG=0`; clau secreta per variable d'entorn | Usuari dedicat de la BD amb permisos només sobre `vampirol_db` |

L'aplicació es configura amb variables d'entorn (`DJANGO_SECRET_KEY`, `DJANGO_DEBUG`, `DJANGO_ALLOWED_HOSTS`, `DJANGO_CSRF_TRUSTED_ORIGINS`, `DB_ENGINE=mysql`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`), de manera que no hi ha cap credencial al codi. Estat actual: el disseny és complet, però el desplegament real a les VMs encara no s'ha fet (vegeu el punt 12).

### 9.5. Wireframes o maquetes de navegació

**[COMPLETAR]** Insereix captures de la versió Beta (en execució local) de: inici de sessió, Les meves cròniques, Detall de crònica, formulari de la fitxa i fitxa en mode partida. Cada captura ha d'anar numerada, amb títol i peu de figura i referenciada al text. El mapa de navegació del punt 9.2 serveix com a esquema.

---

## 10. Fase de proves (versió Beta amb funcionalitat reduïda)

La versió Beta inclou: registre i accés, cròniques amb rols per campanya, fitxes de personatge (creació, edició i partida) i el panell d'administració. La galeria de PNJ/bestiari i la biblioteca de recursos tenen model de dades però encara no tenen interfície, i queden fora de la Beta.

### 10.1. Pla de proves dels mòduls principals

Les proves són automàtiques (`python manage.py test core`, Django 6.1.4, Python 3.13) i es poden repetir en qualsevol moment. Resultat obtingut el 04/12/2026: **27 proves executades, 27 correctes (OK)**.

**Mòdul 1 — Autenticació**

| Prova | Dades d'entrada | Resultat esperat | Obtingut |
|---|---|---|---|
| Registre correcte | Usuari nou i contrasenya vàlida repetida | Usuari creat i sessió iniciada | OK |
| Registre amb contrasenyes diferents | Contrasenyes que no coincideixen | Usuari no creat | OK |
| Inici de sessió | Credencials correctes i incorrectes | Accés amb les correctes, rebuig amb les altres | OK |
| Pàgines privades sense sessió | Visita anònima a "Les meves cròniques" | Redirecció a l'inici de sessió | OK |

**Mòdul 2 — Cròniques i rols per campanya**

| Prova | Dades d'entrada | Resultat esperat | Obtingut |
|---|---|---|---|
| Crear crònica | Títol vàlid | Crònica amb codi de 8 caràcters i creador com a Narrador | OK |
| Crear crònica sense títol | Títol buit | No es crea | OK |
| Unir-se amb codi vàlid | Codi (en minúscules) | Es crea participació com a Jugador | OK |
| Unir-se amb codi invàlid | Codi inexistent | No es crea cap participació | OK |
| Unir-se dues vegades | Mateix codi dos cops | Una sola participació | OK |
| Rol per campanya | Mateix usuari en dues cròniques | Narrador en una i Jugador en l'altra | OK |
| Accés d'un no membre | Usuari aliè a la crònica | Error 404 | OK |

**Mòdul 3 — Fitxa de personatge**

| Prova | Dades d'entrada | Resultat esperat | Obtingut |
|---|---|---|---|
| Crear personatge | Nom, clan, atributs, generació | Fitxa guardada amb les dades | OK |
| Crear sense nom | Nom buit | No es crea | OK |
| Valors no numèrics o fora de rang | `"abc"`, XP negatiu, generació 99 | Sense error; valors per defecte o limitats | OK |
| Nosferatu | Aparença 0 per a Nosferatu, mínim 1 per a la resta | Segons el llibre | OK |
| Accés d'un no membre | Usuari aliè a la crònica | Error 404 | OK |
| Notes privades | Visita de propietari, narrador i un altre jugador | Només propietari i narrador les veuen | OK |
| Editar fitxa | Canvi de nom pel propietari | Es modifica, sense duplicar | OK |
| Edició per un altre jugador | Intent d'edició | Error 403 i dades intactes | OK |
| Edició pel Narrador | Accés del narrador | Permès | OK |
| Edició i salut | Editar una fitxa amb un nivell de salut marcat | La salut es conserva | OK |
| Desat de partida: límits | Sang 99, voluntat −4 | Limitat entre 0 i el màxim | OK |
| Desat de partida: dades | Salut, XP, atribut i habilitat | Es guarden | OK |
| Desat de partida: claus desconegudes | Atribut inexistent | S'ignora | OK |
| Desat de partida: permisos i mètode | Un altre jugador; petició GET | 403 i 405 | OK |

**Utilitats** (2 proves): conversió segura i limitació d'enters; descart de JSON mal format o de tipus incorrecte.

Durant la fase de proves es va detectar i corregir un error real: en refactoritzar l'edició de fitxa s'havia perdut l'actualització del nom. La prova `test_editar_actualitza_sense_duplicar` el va detectar abans del desplegament.

### 10.2. Conclusions de les proves

- Les funcions bàsiques (accés, cròniques, rols per campanya i fitxa) funcionen segons el previst, i els permisos impedeixen que un jugador modifiqui fitxes alienes o vegi notes privades d'altres.
- Les proves no cobreixen encara la interfície visual ni el JavaScript (validacions i avisos del formulari de la fitxa), que s'han comprovat manualment.
- Queden pendents proves de seguretat addicionals (límit d'intents en codis d'invitació, validació de fitxers pujats) i les proves de PNJ i recursos, quan s'implementin.

### 10.3. Proves d'usabilitat

**a) Simulació (avaluació de l'autor).** L'autor va recórrer la Beta fent de Narrador i de Jugador i va anotar els problemes d'ús, que es van corregir en iteracions successives:

| Problema detectat | Correcció aplicada |
|---|---|
| Es podien superar els topes de repartiment (7/5/3, 13/9/5…) sense cap avís | Avisos en una barra fixa i confirmació en desar |
| Calia pujar contadors per posar o treure punts | Boles clicables com a la fitxa original (es poden treure en tornar a clicar) |
| La barra de punts es perdia en fer scroll | Barra de punts fixa |
| Es podia afegir dues vegades la mateixa disciplina o mèrit | Desplegables que amaguen les opcions ja triades |
| Camí i Força de Voluntat no seguien les virtuts | Càlcul automàtic i cost en punts gratuïts |
| Fitxa guardada impossible d'editar | Edició completa de la fitxa |
| Fitxa de consulta sense boles i no editable en partida | Fitxa de partida editable (sang, voluntat, salut, XP, notes) |
| Faltaven seccions de la fitxa oficial (sendes, rituals, armadura, equip, experiència…) | Afegides |
| Paleta de colors poc llegible | Nova paleta inspirada en el llibre |

**b) Proves amb jugadors reals — pendent.** S'hauran de fer amb 2 o 3 jugadors de la taula. Plantilla per recollir-ne els resultats:

| Participant | Tasca (p. ex. unir-se, crear fitxa, gastar sang) | Temps | Dificultats | Valoració 1–5 | Suggeriments |
|---|---|---|---|---|---|
| **[COMPLETAR]** | | | | | |

---

## 11. Anàlisi de recursos i costos

### 11.1. Cost de llicències de programari

| Programari | Llicència | Cost |
|---|---|---|
| Python | PSF (lliure) | 0 € |
| Django | BSD | 0 € |
| Pillow | HPND (lliure) | 0 € |
| Bootstrap 5 | MIT | 0 € |
| MariaDB | GPL | 0 € |
| Apache HTTP Server | Apache 2.0 | 0 € |
| Ubuntu Server | Lliure | 0 € |
| VirtualBox | GPL | 0 € |
| Visual Studio Code, Git, GitHub (pla gratuït) | Lliure o gratuït | 0 € |

**Cost total de llicències: 0 €.**

### 11.2. Estimació d'hores segons perfils

La planificació inicial era de 60 hores (suma de les hores estimades de les tasques). Estimació de la distribució per perfil (taxes orientatives de l'autor; **[COMPLETAR]** substitueix-les per taxes referenciades i cita'n la font):

| Perfil | Tasques | Hores previstes | Taxa (€/h) | Cost |
|---|---|---|---|---|
| Cap de projecte | Planificació, seguiment, memòria i defensa | 14 | **[COMPLETAR]** | |
| Analista | Requisits, E/R, casos d'ús | 11 | **[COMPLETAR]** | |
| Dissenyador | Interfície i wireframes | 3 | **[COMPLETAR]** | |
| Programador | Implementació i correcció d'errors | 17 | **[COMPLETAR]** | |
| Tècnic de sistemes | VMs, Apache, MariaDB, HTTPS | 7 | **[COMPLETAR]** | |
| Tester | Proves i usabilitat | 5 | **[COMPLETAR]** | |
| **Total** | | **57–60 h** | | |

(Les hores per perfil s'han assignat a partir de les tasques de la planificació; ajusta-les amb les hores reals de GitHub Projects al punt 12.)

### 11.3. Maquinari

**[COMPLETAR]** Equip personal utilitzat (model i preu de compra) i amortització: `cost / vida útil (anys) × durada del projecte`. L'entorn de producció es fa amb màquines virtuals sobre l'equip existent, per la qual cosa no hi ha cost addicional de maquinari.

---

## 12. Relació final del compliment de les tasques

### 12.1. Cronograma previst i resultat real

Les dates previstes provenen del cronograma inicial (`docs/entregues/planificacio_inicial.csv`). Estat real a 04/12/2026:

| Codi | Tasca | Previst (inici–fi) | h | Estat real | Observacions |
|---|---|---|---|---|---|
| F0.1 | Proposta inicial | 09/10–11/10 | 0 | Completada | |
| F0.2 | Competència i cronograma (1a part) | 30/10–01/11 | 0 | Completada | |
| T1 | Recursos de programari | 02/11–04/11 | 2 | Completada | |
| T2 | Requisits funcionals i no funcionals | 03/11–07/11 | 3 | Completada | |
| T3 | Model E/R | 08/11–11/11 | 3 | Completada | |
| T4 | Casos d'ús | 10/11–12/11 | 2 | Completada; **corregida** a la 3a part | Calia incloure l'admin i els rols per campanya |
| T5 | Lliurament 2a part | 14/11–18/11 | 2 | Completada (APTE) | |
| T6 | Model relacional | 12/11–14/11 | 2 | Completada amb retard (04/12) | Redactat a la 3a part |
| T7 | Interfície i wireframes | 15/11–19/11 | 3 | Parcial | Interfície feta; falten captures |
| T8 | Diagrama de classes | 19/11–21/11 | 1 | Completada amb retard (04/12) | |
| T9 | Infraestructura física | 21/11–22/11 | 1 | Dissenyada amb retard (04/12) | Desplegament pendent |
| T10 | Entorn dev, Git i esquelet Django | 05/11–08/11 | 2 | Completada amb retard | Repositori des del 15/11; primer commit de codi el 04/12 **[COMPLETAR amb la data real d'inici]** |
| T11 | Registre, accés i rols | 07/11–14/11 | 3 | Completada amb retard | |
| T12 | Cròniques i permisos | 18/11–25/11 | 3 | Completada amb retard | |
| T13 | Fitxes (versió simplificada) | 21/11–29/11 | 4 | Completada, **ampliada** | S'ha implementat la fitxa oficial completa (més del previst) |
| T14 | Galeria PNJ/bestiari i recursos | 24/11–02/12 | 4 | **No iniciada** (només models) | Passa a la setmana del 7 al 9/12 |
| T15 | Plantilles HTML/CSS i interfície | 26/11–02/12 | 2 | Completada en gran part | Pulir |
| T16 | Pla de proves funcionals i seguretat | 29/11–03/12 | 3 | Completada amb retard (27 proves automàtiques) | Seguretat ampliable |
| T17 | Proves d'usabilitat amb jugadors | 01/12–03/12 | 2 | Parcial (simulació); reals pendents | |
| T18 | Correcció d'errors | 07/12–09/12 | 1 | En curs | Ja s'han corregit errors detectats a la revisió |
| T19 | Creació de 2 VMs i xarxa | 20/11–24/11 | 2 | **No iniciada** | |
| T20 | Apache/MariaDB i desplegament | 26/11–30/11 | 3 | **No iniciada** | |
| T21 | HTTPS, VirtualHost i tallafoc | 30/11–02/12 | 2 | **No iniciada** | |
| T22 | Lliurament 3a part | 29/11–04/12 | 3 | En curs (lliurament 04/12) | |
| T23–T25 | Documentació final, vídeo i lliurament | 05/12–10/12 | 7 | Pendent | Dins del termini |

**[COMPLETAR]** Afegeix les columnes "Inici real", "Fi real" i "Hores reals" des de GitHub Projects.

### 12.2. Desviacions detectades

1. **La implementació va començar molt més tard del previst.** Les tasques T10–T15 (previstes del 5/11 al 2/12) es van fer majoritàriament al desembre. Causa: la dedicació al projecte va competir amb les pràctiques a l'empresa (FCT) i amb altres lliuraments, i les tasques de programació van resultar més llargues del previst.
2. **Les 2 VMs i el desplegament (T19–T21) no s'han fet.** Depenien de tenir la Beta acabada. Es mantenen com a objectiu (dues VMs, tal com es va planificar) i es fan del 5 al 9/12, abans de la documentació final.
3. **La galeria de PNJ/bestiari i la biblioteca de recursos (T14) queden fora de la Beta.** La Beta es limita als mòduls essencials de la funcionalitat reduïda que demana el punt 10.
4. **La fitxa de personatge (T13) va créixer respecte a la "versió simplificada" planificada.** S'ha implementat la fitxa oficial completa, amb regles de creació, edició i mode de partida. Va consumir més hores que les 4 previstes, i és la causa principal de l'endarreriment de la resta.
5. **Les proves d'usabilitat amb jugadors reals (T17) s'han de fer en la setmana següent**; mentrestant es presenta una simulació.

### 12.3. Còpia del cronograma inicial

El cronograma inicial es conserva sense modificar a `docs/entregues/planificacio_inicial.csv` (línia base) i s'ha d'adjuntar al document com a annex.

---

## Annex — Com reproduir les proves

```
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py test core -v 2
```
