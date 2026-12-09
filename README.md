# Vampírol

Aplicació web per gestionar cròniques i fitxes de personatge del joc de rol **Vampir: Edat Fosca (V20, 20è aniversari)**. Projecte final del cicle de Desenvolupament d'Aplicacions Web (CIFP Pau Casesnoves).

El narrador crea la crònica, convida els jugadors amb un codi, i cada jugador porta la seva fitxa completa, que es pot editar durant la partida. Cada rol només veu el que li correspon.

## Funcionalitats

- Registre i inici de sessió d'usuaris.
- Cròniques (campanyes) amb codi d'invitació i rols per crònica: **narrador** i **jugador**. Un mateix usuari pot ser narrador en una crònica i jugador en una altra.
- Fitxa de personatge V20 completa: atributs, habilitats, avantatges, virtuts, salut, sang, voluntat, mèrits i defectes, armes, possessions, descripció i història.
- Creació guiada amb avisos en viu: topes de repartiment, punts gratuïts, defectes per sobre de 7, experiència i canvis sense desar.
- Mode de partida: marcar punts, sang, voluntat, salut, experiència i notes sense recarregar la pàgina (AJAX).
- Permisos: només el propietari o el narrador edita una fitxa.
- Panell d'administració de Django.

Pendent: galeria de PNJ i bestiari (`PnjBestiari`) i biblioteca de recursos (`Recurs`). El model de dades ja existeix, falta la interfície.

## Tecnologia

- Python 3.12 o superior (desenvolupat amb 3.13) i Django 6.1
- SQLite per desenvolupar i per a les proves; MariaDB 10.11 en producció
- Apache amb `mod_wsgi` en producció
- Bootstrap 5.3 i JavaScript sense frameworks (mòduls a `static/js/`)
- Pillow per a les imatges

## Posada en marxa

```bash
git clone https://github.com/AlbertMontesMiracle/Vampirol.git
cd Vampirol
python -m venv .venv

# Windows (PowerShell)
.venv\Scripts\Activate.ps1
# Linux / macOS
source .venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

L'aplicació queda a http://127.0.0.1:8000/ i el panell d'administració a `/admin/`.

## Proves

```bash
python manage.py test core
```

La suite té 32 proves i cobreix autenticació, cròniques i rols, permisos de fitxa, desat de partida, utilitats de validació i seguretat (injecció SQL, XSS, CSRF i contrasenyes xifrades). També passen sobre MariaDB a l'entorn desplegat.

## Configuració

Per defecte funciona en mode desenvolupament. Per a producció es configura amb variables d'entorn:

| Variable | Ús |
|---|---|
| `DJANGO_SECRET_KEY` | Clau secreta. Obligatòria en producció |
| `DJANGO_DEBUG` | `1` (per defecte) o `0` |
| `DJANGO_ALLOWED_HOSTS` | Dominis permesos, separats per comes |
| `DJANGO_CSRF_TRUSTED_ORIGINS` | Orígens de confiança (per exemple `https://el-teu-domini.cat`) |
| `DB_ENGINE` | `mysql` per usar MariaDB/MySQL |
| `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT` | Connexió a la base de dades |

Per usar MariaDB cal instal·lar `mysqlclient` (comentat a `requirements.txt`; a Linux calen també `libmariadb-dev`, `pkg-config` i `build-essential`).

A producció, `config/wsgi.py` carrega les variables d'un fitxer fora del repositori: `/etc/vampirol/vampirol.env` (o la ruta indicada a `VAMPIROL_ENV_FILE`), amb línies `CLAU=valor`. Apache no passa variables d'entorn a Python, per això es fa així. Aquest fitxer no ha d'entrar mai al repositori.

Fitxers estàtics en producció:

```bash
python manage.py collectstatic
```

## Desplegament

L'entorn de preproducció són dues màquines virtuals de VirtualBox amb Ubuntu Server 24.04 LTS en una xarxa només d'amfitrió:

| | VM web | VM base de dades |
|---|---|---|
| IP | 192.168.56.101 | 192.168.56.102 |
| Programari | Apache 2.4 amb `mod_wsgi`, Python 3.12, Django | MariaDB 10.11 |
| Ports (UFW) | 22, 80, 443 | 22 i 3306 només des de la VM web |

- L'aplicació es serveix per HTTPS a `https://vampirol.local` amb un certificat autofirmat (cal afegir `192.168.56.101  vampirol.local` al fitxer `hosts` del client). El port 80 redirigeix al 443.
- La base de dades `vampirol_db` té un usuari dedicat que només pot connectar-se des de la VM web.
- Codi a `/srv/vampirol/app`, entorn virtual a `/srv/vampirol/venv` i VirtualHost a `/etc/apache2/sites-available/vampirol.conf`.
- Per actualitzar: `git pull`, `python manage.py migrate`, `python manage.py collectstatic` i `sudo systemctl reload apache2`.

## Estructura

```
config/     Configuració del projecte (settings, urls, wsgi)
core/       Aplicació principal
  models.py       Campanya, MembreCampanya, PersonatgePJ, PnjBestiari, Recurs
  views.py        Vistes de cròniques i personatges
  fitxa.py        Lectura i validació de les dades de la fitxa
  templates/      Plantilles (la fitxa de consulta es divideix en parcials)
  tests.py        Proves automàtiques
static/     CSS i JavaScript (static/js/ficha/ per al formulari de la fitxa)
docs/       Entregues i planificació del projecte
```

## Estat

Versió Beta funcional. La documentació de les entregues és a `docs/entregues/`.

## Autor

Albert Montes Miracle
