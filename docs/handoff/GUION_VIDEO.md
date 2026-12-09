# Guió del vídeo de demostració i defensa (màxim 10 min, objectiu 9:00)

> **Actualització:** el vídeo ha de seguir també la "Guia per a l'elaboració de la Presentació del Projecte" de Moodle (11 apartats: portada, introducció, objectius, descripció, procés de treball, dificultats i solucions, resultats, conclusions, millores, agraïments i preguntes). Per això s'ha fet la presentació `docs/entregues/Entrega_4/Presentacio_Vampirol.pptx` (13 diapositives, amb la locució i els temps a les notes de l'orador, ~9:25). **El vídeo combina les diapositives amb la demostració en directe** d'aquest guió (diapositiva 8, ~2:40) i la infraestructura (diapositiva 9). La guia diu "durada ideal 20-30 min", però l'enunciat de l'entrega final diu **màxim 10 minuts**: es pren el màxim de 10 minuts (confirmar amb el tutor si hi ha dubte). El guió de sota detalla què mostrar durant la demo.

> Entrega final (10/12/2026, 23:55): vídeo .mp4 de **màxim 10 minuts** amb la presentació clara de l'aplicació (funcionalitats, disseny, ús) i la defensa del projecte (procés, decisions tècniques, conclusions). Ha de ser concís, professional i ben editat, com si fos una presentació davant d'un client o tribunal. Calcula uns 130 paraules per minut.

## Preparació abans de gravar

- **Dades de demostració:** una crònica ("La Nit de Palma"), un narrador (el teu usuari) i un jugador de prova en una finestra d'incògnit o un altre navegador, amb una fitxa ja començada per no gravar tot el formulari.
- **Finestres obertes:** navegador amb `https://vampirol.local` (accepta abans l'avís del certificat autofirmat), terminals SSH a les dues VMs (`ssh albert@192.168.56.101` i `.102`), VirtualBox amb les VMs en marxa i el tauler de GitHub Projects.
- **Eina:** OBS Studio o la barra de jocs de Windows (`Win+G`), 1080p, micròfon provat. Exporta a **.mp4**. Per retallar: Clipchamp (inclòs a Windows) o DaVinci Resolve.
- **Pantalla neta:** tanca notificacions; no mostris `/etc/vampirol/vampirol.env`, contrasenyes ni cap token.

## Guió per blocs

### 1. Presentació (0:00 – 0:45)
**Pantalla:** portada de l'aplicació.
> «Hola, sóc Albert Montes i presento Vampírol, una aplicació web per gestionar cròniques i fitxes de personatge del joc de rol Vampir: Edat Fosca, 20è aniversari. El problema que resol és que els narradors porten la informació dispersa: fitxes en paper, notes en documents i secrets sense control. Vampírol ho centralitza i deixa que cada rol només vegi el que li correspon.»

### 2. Registre i cròniques (0:45 – 2:00)
**Pantalla:** registre, inici de sessió, "Les meves cròniques", crear crònica.
> «Un usuari es registra i inicia sessió. Pot crear una crònica, i llavors en serà el narrador, o unir-s'hi amb un codi d'invitació, i en serà jugador. El rol és per crònica: la mateixa persona pot ser narrador en una i jugador en una altra.»

**Acció:** crea la crònica, copia el codi i uneix el jugador de prova des de l'altra finestra.

### 3. Fitxa de personatge (2:00 – 4:15)
**Pantalla:** formulari de creació amb la barra de punts fixa.
> «El jugador crea la fitxa seguint les regles de V20: atributs, habilitats, avantatges, virtuts, mèrits i defectes. Una barra fixa mostra els punts que queden, i l'aplicació avisa en directe si t'excedeixes en un repartiment, si t'has deixat punts per gastar o si els defectes superen el límit.»

**Acció:** reparteix punts, provoca un avís (per exemple, massa punts en una categoria) i desa.
> «La fitxa es pot editar després. La validació es fa també al servidor, no només al navegador.»

### 4. Mode de partida i permisos (4:15 – 5:45)
**Pantalla:** fitxa en mode partida.
> «Durant la sessió es poden marcar salut, sang, voluntat, experiència i notes sense recarregar la pàgina, amb AJAX.»

**Acció:** gasta sang i desa.
> «Els permisos són estrictes: un jugador no pot editar fitxes d'altres ni veure'n les notes privades. Només el propietari i el narrador.»

**Acció:** des de l'altra finestra, prova d'accedir a la fitxa d'un altre jugador i mostra la manca d'accés (403).

### 5. Disseny i decisions tècniques (5:45 – 6:45)
**Pantalla:** diagrama de classes o l'estructura del projecte a VS Code (opcional, 20 s).
> «L'aplicació està feta amb Django i Python, amb patró MVT. Vaig triar Django perquè incorpora autenticació, protecció contra CSRF, XSS i injecció SQL, i un panell d'administració. La base de dades és MariaDB. La interfície és Bootstrap amb un tema fosc inspirat en l'estètica del joc, i el JavaScript està dividit en mòduls.»

### 6. Proves (6:45 – 7:30)
**Pantalla:** terminal amb `python manage.py test core`.
> «El projecte té 32 proves automàtiques: autenticació, cròniques i rols, permisos, desat de partida i seguretat, incloent injecció SQL, XSS i CSRF. Una d'elles va detectar un error real: editar un personatge no actualitzava el nom. Les proves també passen sobre MariaDB a l'entorn desplegat.»

### 7. Infraestructura i desplegament (7:30 – 9:00)
**Pantalla:** VirtualBox amb les dues VMs, terminals SSH i navegador amb `https://vampirol.local`.
> «L'aplicació està desplegada en dues màquines virtuals Ubuntu Server 24.04 en una xarxa interna. La primera executa Apache amb mod_wsgi i serveix l'aplicació per HTTPS; la segona només té MariaDB. El tallafoc de la base de dades només accepta connexions de la màquina web.»

**Acció, en aquest ordre:**
1. Mostra l'URL amb HTTPS i digues que el certificat és autofirmat (domini `.local`).
2. A la VM1: `sudo ufw status` i `systemctl status apache2`.
3. A la VM2: `sudo ufw status` (el 3306 només des de la VM1).
4. Des de Windows: `Test-NetConnection 192.168.56.102 -Port 3306` falla ("una IP no autoritzada no pot arribar a la base de dades").

> «Les credencials no són al codi: es llegeixen d'un fitxer fora del repositori.»

### 8. Conclusions i treball futur (9:00 – 9:45)
**Pantalla:** portada o tauler de GitHub Projects.
> «El resultat és una versió Beta funcional amb el nucli de l'aplicació: comptes, cròniques amb rols, fitxes completes i mode de partida. Queden pendents la galeria de PNJ i bestiari i la biblioteca de recursos, que ja tenen model de dades però no interfície. Pel que fa a la planificació, vaig concentrar la feina en els dies previs a cada lliurament, i ho documento a l'apartat 12 amb les desviacions. Com a millores futures: afegir aquests mòduls, limitar els intents als codis d'invitació, validar els fitxers pujats i fer un desplegament més simple i barat. Gràcies.»

> **Ajust pendent (veure `PENDIENTE.md`, P0.1):** no afirmis proves d'usabilitat amb jugadors reals si no s'han fet. Si s'han fet, afegeix aquí una frase amb el que s'ha après; si no, no les esmentis o digues que queden com a treball futur.

## Consells

- **Dues passades:** una per assajar el temps i una per gravar. Si passes de 10 minuts, retalla el bloc 5.
- **Ritme:** no esperis a què carreguin les pàgines; talla els temps morts amb un editor senzill.
- **Coherència:** tot el que diguis (nombre de proves, VMs, funcionalitats pendents) ha de coincidir amb la documentació i el README.
- **Nom del fitxer:** `Video_Vampirol_Albert_Montes.mp4`.
