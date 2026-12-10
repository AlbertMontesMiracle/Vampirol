import json

from .models import (
    default_altres_trets, default_habilitats, default_historia,
    default_salut_armadura, default_possessions,
)

CLAUS_ATRIBUTS = {
    "fisics": ["forca", "destresa", "resistencia"],
    "socials": ["carisma", "manipulacio", "aparenca"],
    "mentals": ["percepcio", "inteligencia", "astucia"],
}

EXTRES_HABILITATS = {
    "talents": "extra_talent",
    "tecniques": "extra_tecnica",
    "coneixements": "extra_coneixement",
}

NIVELLS_SALUT = [
    "magullat", "lastimat", "lesionat", "ferit", "malferit", "tullit", "incapacitat",
]

CAMPS_APARENCA = ["cabell", "ulls", "raca", "nacionalitat", "alcada", "pes", "sexe"]

NUM_ALTRES_TRETS = 9

CAMI_PER_DEFECTE = "Camino de la Humanidad"


def enter(valor, defecte=0, minim=0, maxim=None):
    """Converteix a enter de forma segura i el limita a [minim, maxim]."""
    try:
        n = int(valor)
    except (TypeError, ValueError):
        n = defecte
    n = max(minim, n)
    if maxim is not None:
        n = min(maxim, n)
    return n


def _json_tipus(post, clau, tipus_esperat):
    """Llegeix un camp JSON del formulari i descarta qualsevol valor amb un tipus inesperat."""
    try:
        valor = json.loads(post.get(clau) or ("{}" if tipus_esperat is dict else "[]"))
    except json.JSONDecodeError:
        return tipus_esperat()
    return valor if isinstance(valor, tipus_esperat) else tipus_esperat()


def _dict_enters(valor, maxim=5):
    if not isinstance(valor, dict):
        return {}
    return {str(k)[:60]: enter(v, 0, 0, maxim) for k, v in valor.items()}


def _llista_dicts(valor, claus_text=("nom",), claus_enter=("cost", "nivell")):
    if not isinstance(valor, list):
        return []
    resultat = []
    for item in valor:
        if not isinstance(item, dict):
            continue
        fila = {k: str(item.get(k, ""))[:120] for k in claus_text if k in item}
        fila.update({k: enter(item.get(k), 0, 0, 10) for k in claus_enter if k in item})
        resultat.append(fila)
    return resultat


def camps_personatge(post, clan, salut_actual=None, salut_agravat_actual=None):
    """Camps del model PersonatgePJ a partir del formulari (sense campanya, jugador, nom, clan ni imatge)."""
    def g(clau):
        return post.get(clau, '').strip()

    def g_arquetip(clau):
        clau_seleccio = f"{clau}_select"
        if clau_seleccio not in post:
            return g(clau)
        seleccio = g(clau_seleccio)
        if seleccio == "__CUSTOM__":
            return g(f"{clau}_custom")
        return seleccio or g(clau)

    aparenca_min = 0 if clan == "Nosferatu" else 1
    atributs = {
        grup: {c: enter(post.get(c), 1, 1, 10) for c in claus}
        for grup, claus in CLAUS_ATRIBUTS.items()
    }
    atributs["socials"]["aparenca"] = enter(post.get('aparenca'), aparenca_min, aparenca_min, 10)

    habilitats = {}
    for grup, claus in default_habilitats().items():
        habilitats[grup] = {c: enter(post.get(f'hab_{c}'), 0, 0, 10) for c in claus}
        prefix = EXTRES_HABILITATS[grup]
        for i in (1, 2):
            nom = g(f'{prefix}_nom_{i}')[:60]
            val = enter(post.get(f'{prefix}_val_{i}'), 0, 0, 10)
            if nom and val > 0:
                habilitats[grup][nom] = val

    poders = {
        "disciplines": _dict_enters(_json_tipus(post, 'disciplines_json', dict)),
        "sendes": _dict_enters(_json_tipus(post, 'sendes_json', dict)),
        "rituals": _llista_dicts(_json_tipus(post, 'rituals_json', list)),
    }
    virtuts_rerefons = {
        "virtuts": {
            "conciencia": enter(post.get('virtut_conciencia'), 1, 1, 10),
            "autocontrol": enter(post.get('virtut_autocontrol'), 1, 1, 10),
            "coratge": enter(post.get('virtut_coratge'), 1, 1, 10),
        },
        "rerefons": _dict_enters(_json_tipus(post, 'rerefons_json', dict)),
    }
    merits_defectes = {
        "debilitat_clan": g('debilitat_clan')[:300],
        "merits": _llista_dicts(_json_tipus(post, 'merits_json', list), claus_text=("nom", "tipus")),
        "defectes": _llista_dicts(_json_tipus(post, 'defectes_json', list), claus_text=("nom", "tipus")),
    }

    altres_trets = default_altres_trets()
    for i in range(1, NUM_ALTRES_TRETS + 1):
        nom = g(f'altre_nom_{i}')[:60]
        val = enter(post.get(f'altre_val_{i}'), 0, 0, 10)
        if nom and val > 0:
            altres_trets["altres_trets"][nom] = val
    altres_trets["trastorns"] = [x.strip()[:200] for x in post.get('trastorns', '').splitlines() if x.strip()]
    altres_trets["xp_gastada_en"] = g('xp_gastada_en')[:1000]

    salut_armadura = default_salut_armadura()
    if salut_actual:
        salut_armadura["salut"] = salut_actual
    if salut_agravat_actual:
        salut_armadura["salut_agravat"] = salut_agravat_actual
    salut_armadura["armadura"] = {
        "classe": g('armadura_classe'),
        "valor": enter(post.get('armadura_valor'), 0, 0, 10),
        "penalitzacio": enter(post.get('armadura_penalitzacio'), 0, 0, 5),
        "descripcio": g('armadura_descripcio'),
    }

    possessions = default_possessions()
    possessions.update({
        "monedes": {
            "or": enter(post.get('monedes_or')),
            "plata": enter(post.get('monedes_plata')),
            "coure": enter(post.get('monedes_coure')),
        },
        "armes": _llista_dicts(
            _json_tipus(post, 'armes_json', list),
            claus_text=("nom", "dif", "dany", "abast", "frequencia", "carregador", "ocultacio"),
            claus_enter=(),
        ),
        "equip_portat": [x.strip() for x in post.get('equip_portat', '').splitlines() if x.strip()],
        "equip_permanent": [x.strip() for x in post.get('equip_permanent', '').splitlines() if x.strip()],
        "refugi": {"localitzacio": g('refugi_localitzacio'), "descripcio": g('refugi_descripcio')},
        "terrenys_alimentacio": g('terrenys_alimentacio'),
        "transport": g('transport'),
    })

    historia = default_historia()
    historia["edat"] = g('edat')
    historia["edat_aparent"] = g('edat_aparent')
    historia["data_naixement"] = g('data_naixement')
    historia["rip"] = g('rip')
    for clau in CAMPS_APARENCA:
        historia["aparença"][clau] = g(clau)
    historia["preludi"] = g('historia')
    historia["objectius"] = g('objectius')
    historia["aliats_detall"] = g('aliats_detall')
    historia["descripcio"] = g('descripcio_fisica')

    forca_voluntat = enter(post.get('forca_voluntat'), 5, 1, 10)
    sang_max = enter(post.get('reserva_sang_max'), 11, 1, 50)
    sang_actual = enter(post.get('reserva_sang_actual'), sang_max, 0, sang_max)

    return {
        "generacio": enter(post.get('generacio'), 12, 7, 13),
        "sire": g('sire'),
        "naturalesa": g_arquetip('naturalesa'),
        "conducta": g_arquetip('conducta'),
        "concepte": g('concepte'),
        "cami": g('cami') or CAMI_PER_DEFECTE,
        "puntuacio_cami": enter(post.get('puntuacio_cami'), 7, 1, 10),
        "aura": g('aura'),
        "forca_voluntat_max": forca_voluntat,
        "reserva_sang_max": sang_max,
        "reserva_sang_actual": sang_actual,
        "xp_total": enter(post.get('xp_total')),
        "xp_gastada": enter(post.get('xp_gastada')),
        "atributs_json": atributs,
        "habilitats_json": habilitats,
        "poders_json": poders,
        "virtuts_rerefons_json": virtuts_rerefons,
        "merits_defectes_json": merits_defectes,
        "altres_trets_json": altres_trets,
        "salut_armadura_json": salut_armadura,
        "possessions_json": possessions,
        "historia_json": historia,
    }


def dades_inicials(pj):
    """Dades del personatge en el format que espera static/js/ficha/06_carrega.js per omplir el formulari d'edició."""
    return {
        "nom": pj.nom, "clan": pj.clan, "generacio": pj.generacio, "sire": pj.sire,
        "naturalesa": pj.naturalesa, "conducta": pj.conducta, "concepte": pj.concepte,
        "cami": pj.cami, "puntuacio_cami": pj.puntuacio_cami, "aura": pj.aura,
        "forca_voluntat": pj.forca_voluntat_max,
        "reserva_sang_max": pj.reserva_sang_max, "reserva_sang_actual": pj.reserva_sang_actual,
        "xp_total": pj.xp_total, "xp_gastada": pj.xp_gastada,
        "atributs": pj.atributs_json, "habilitats": pj.habilitats_json,
        "poders": pj.poders_json, "virtuts_rerefons": pj.virtuts_rerefons_json,
        "merits_defectes": pj.merits_defectes_json, "altres_trets": pj.altres_trets_json,
        "salut_armadura": pj.salut_armadura_json, "possessions": pj.possessions_json,
        "historia": pj.historia_json,
    }


def _actualitzar_nivells(desti, enviat, minim=0, maxim=10):
    """Actualitza només les claus que ja existeixen a `desti` amb els valors enviats."""
    if not isinstance(desti, dict) or not isinstance(enviat, dict):
        return
    for clau in list(desti):
        if clau in enviat:
            desti[clau] = enter(enviat[clau], desti[clau], minim, maxim)


def aplicar_canvis_sessio(pj, data):
    """Aplica els canvis fets durant la partida; només accepta camps coneguts i valors dins de rang."""
    if "reserva_sang_actual" in data:
        pj.reserva_sang_actual = enter(data["reserva_sang_actual"], pj.reserva_sang_actual, 0, pj.reserva_sang_max)
    if "forca_voluntat_actual" in data:
        pj.forca_voluntat_actual = enter(data["forca_voluntat_actual"], pj.forca_voluntat_actual, 0, pj.forca_voluntat_max)
    if "xp_total" in data:
        pj.xp_total = enter(data["xp_total"], pj.xp_total)
    if "xp_gastada" in data:
        pj.xp_gastada = enter(data["xp_gastada"], pj.xp_gastada)
    if "notes_privades" in data:
        pj.notes_privades = str(data["notes_privades"])
    if "puntuacio_cami" in data:
        pj.puntuacio_cami = enter(data["puntuacio_cami"], pj.puntuacio_cami, 1, 10)

    salut = data.get("salut")
    salut_agravat = data.get("salut_agravat")
    if isinstance(salut, dict) or isinstance(salut_agravat, dict):
        actual = pj.salut_armadura_json.setdefault("salut", {})
        agravada_actual = pj.salut_armadura_json.setdefault(
            "salut_agravat", {nivell: False for nivell in NIVELLS_SALUT}
        )
        for nivell in NIVELLS_SALUT:
            if isinstance(salut, dict) and nivell in salut:
                actual[nivell] = bool(salut[nivell])
            if isinstance(salut_agravat, dict) and nivell in salut_agravat:
                agravada_actual[nivell] = bool(salut_agravat[nivell])

        for marques in (actual, agravada_actual):
            nivells_marcats = [
                index for index, nivell in enumerate(NIVELLS_SALUT)
                if marques.get(nivell, False)
            ]
            if nivells_marcats:
                for nivell in NIVELLS_SALUT[:max(nivells_marcats) + 1]:
                    marques[nivell] = True

    atributs = data.get("atributs")
    if isinstance(atributs, dict):
        for grup in CLAUS_ATRIBUTS:
            desti = pj.atributs_json.get(grup, {})
            _actualitzar_nivells(desti, atributs.get(grup), 1, 10)
            if grup == "socials" and pj.clan == "Nosferatu" and isinstance(atributs.get(grup), dict):
                if "aparenca" in atributs[grup] and "aparenca" in desti:
                    desti["aparenca"] = enter(atributs[grup]["aparenca"], desti["aparenca"], 0, 10)

    habilitats = data.get("habilitats")
    if isinstance(habilitats, dict):
        for grup, desti in pj.habilitats_json.items():
            _actualitzar_nivells(desti, habilitats.get(grup), 0, 10)

    _actualitzar_nivells(pj.poders_json.get("disciplines"), data.get("disciplines"), 0, 10)
    _actualitzar_nivells(pj.virtuts_rerefons_json.get("rerefons"), data.get("rerefons"), 0, 10)
    _actualitzar_nivells(pj.virtuts_rerefons_json.get("virtuts"), data.get("virtuts"), 1, 10)
