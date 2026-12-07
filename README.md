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

- Python 3.13 i Django 6.1
- SQLite per desenvolupar i per a les proves; MariaDB/MySQL opcional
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

La suite cobreix autenticació, cròniques i rols, permisos de fitxa, desat de partida, utilitats de validació i seguretat (injecció SQL, XSS, CSRF i contrasenyes xifrades).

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

Per usar MariaDB cal instal·lar `mysqlclient` (comentat a `requirements.txt`).

Fitxers estàtics en producció:

```bash
python manage.py collectstatic
```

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
