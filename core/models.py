from django.db import models
from django.contrib.auth.models import User


# --- VALORS PER DEFECTE DELS BLOCS JSON DE LA FITXA (4 PÀGINES) ---

def default_atributs():
    return {
        "fisics": {"forca": 1, "destresa": 1, "resistencia": 1},
        "socials": {"carisma": 1, "manipulacio": 1, "aparenca": 1},
        "mentals": {"percepcio": 1, "inteligencia": 1, "astucia": 1},
    }

def default_habilitats():
    return {
        "talents": {
            "alerta": 0, "atletisme": 0, "consciencia": 0, "empatia": 0,
            "expressio": 0, "intimidacio": 0, "lideratge": 0, "baralla": 0,
            "prestidigitacio": 0, "subterfugi": 0
        },
        "tecniques": {
            "artesania": 0, "comerc": 0, "equitacio": 0, "etiqueta": 0,
            "interpretacio": 0, "armes": 0, "sigil": 0, "supervivencia": 0,
            "tir_arc": 0, "tracte_animals": 0
        },
        "coneixements": {
            "academicisme": 0, "enigmes": 0, "investigacio": 0, "lleis": 0,
            "medicina": 0, "ocultisme": 0, "politica": 0, "sab_popular": 0,
            "senescal": 0, "teologia": 0
        },
    }

def default_poders():
    return {
        "disciplines": {},
        "sendes": {},
        "rituals": [],
    }

def default_virtuts_rerefons():
    return {
        "virtuts": {"conciencia": 1, "autocontrol": 1, "coratge": 1},
        "rerefons": {},
    }

def default_merits_defectes():
    return {
        "debilitat_clan": "",
        "merits": [],
        "defectes": [],
    }

def default_altres_trets():
    return {
        "altres_trets": {},
        "trastorns": [],
    }

def default_salut_armadura():
    return {
        "salut": {
            "magullat": False,
            "lastimat": False,
            "lesionat": False,
            "ferit": False,
            "malferit": False,
            "tullit": False,
            "incapacitat": False,
        },
        "salut_agravat": {
            "magullat": False,
            "lastimat": False,
            "lesionat": False,
            "ferit": False,
            "malferit": False,
            "tullit": False,
            "incapacitat": False,
        },
        "armadura": {
            "classe": "",
            "valor": 0,
            "penalitzacio": 0,
            "descripcio": "",
        },
    }

def default_possessions():
    return {
        "monedes": {"or": 0, "plata": 0, "coure": 0},
        "armes": [],
        "equip_portat": [],
        "equip_permanent": [],
        "refugi": {"localitzacio": "", "descripcio": ""},
        "terrenys_alimentacio": "",
        "transport": "",
    }

def default_historia():
    return {
        "edat": "",
        "edat_aparent": "",
        "data_naixement": "",
        "rip": "",
        "aparença": {
            "cabell": "", "ulls": "", "raca": "", "nacionalitat": "",
            "alcada": "", "pes": "", "sexe": ""
        },
        "preludi": "",
        "objectius": "",
        "descripcio": "",
    }


# --- TAULES PRINCIPALS ---

class Campanya(models.Model):
    narrador = models.ForeignKey(User, on_delete=models.CASCADE, related_name="campanyes_creades")
    titol = models.CharField(max_length=120)
    descripcio = models.TextField(blank=True)
    codi_invitacio = models.CharField(max_length=12, unique=True)
    data_creacio = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Campanya"
        verbose_name_plural = "Campanyes"

    def __str__(self):
        return self.titol


class MembreCampanya(models.Model):
    ROLS = [
        ("narrador", "Narrador"),
        ("jugador", "Jugador"),
    ]
    usuari = models.ForeignKey(User, on_delete=models.CASCADE, related_name="participacions")
    campanya = models.ForeignKey(Campanya, on_delete=models.CASCADE, related_name="membres")
    rol = models.CharField(max_length=20, choices=ROLS, default="jugador")
    data_unio = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("usuari", "campanya")
        verbose_name = "Membre de campanya"
        verbose_name_plural = "Membres de campanyes"

    def __str__(self):
        return f"{self.usuari.username} - {self.campanya.titol} ({self.rol})"


class PersonatgePJ(models.Model):
    campanya = models.ForeignKey(Campanya, on_delete=models.CASCADE, related_name="personatges")
    jugador = models.ForeignKey(User, on_delete=models.CASCADE, related_name="personatges")

    # Identitat (Pàgina 1)
    nom = models.CharField(max_length=100)
    clan = models.CharField(max_length=50)
    generacio = models.PositiveSmallIntegerField(default=12)
    sire = models.CharField(max_length=100, blank=True)
    naturalesa = models.CharField(max_length=50, blank=True)
    conducta = models.CharField(max_length=50, blank=True)
    concepte = models.CharField(max_length=100, blank=True)
    imatge = models.ImageField(upload_to="personatges/", blank=True, null=True)

    # Camí i comptadors dinàmics (Pàgines 1 i 2)
    cami = models.CharField(max_length=60, default="Camí de la Humanitat")
    puntuacio_cami = models.PositiveSmallIntegerField(default=7)
    aura = models.CharField(max_length=50, blank=True)
    forca_voluntat_max = models.PositiveSmallIntegerField(default=5)
    forca_voluntat_actual = models.PositiveSmallIntegerField(default=5)
    reserva_sang_max = models.PositiveSmallIntegerField(default=10)
    reserva_sang_actual = models.PositiveSmallIntegerField(default=10)
    xp_total = models.PositiveIntegerField(default=0)
    xp_gastada = models.PositiveIntegerField(default=0)

    # Blocs estructurats (Pàgines 1 a 4)
    atributs_json = models.JSONField(default=default_atributs)
    habilitats_json = models.JSONField(default=default_habilitats)
    poders_json = models.JSONField(default=default_poders)
    virtuts_rerefons_json = models.JSONField(default=default_virtuts_rerefons)
    merits_defectes_json = models.JSONField(default=default_merits_defectes)
    altres_trets_json = models.JSONField(default=default_altres_trets)
    salut_armadura_json = models.JSONField(default=default_salut_armadura)
    possessions_json = models.JSONField(default=default_possessions)
    historia_json = models.JSONField(default=default_historia)

    notes_privades = models.TextField(blank=True)

    class Meta:
        verbose_name = "Personatge PJ"
        verbose_name_plural = "Personatges PJ"

    def __str__(self):
        return f"{self.nom} ({self.clan})"


class PnjBestiari(models.Model):
    TIPUS = [
        ("PNJ", "PNJ"),
        ("Bestia", "Bèstia"),
    ]
    campanya = models.ForeignKey(Campanya, on_delete=models.CASCADE, related_name="pnjs")
    nom = models.CharField(max_length=100)
    tipus = models.CharField(max_length=20, choices=TIPUS, default="PNJ")
    clan_especie = models.CharField(max_length=60, blank=True)
    descripcio_publica = models.TextField(blank=True)
    estadistiques = models.TextField(blank=True)
    notes_secretes = models.TextField(blank=True)
    es_public = models.BooleanField(default=False)
    imatge = models.ImageField(upload_to="pnj/", blank=True, null=True)

    class Meta:
        verbose_name = "PNJ / Bèstia"
        verbose_name_plural = "PNJ i Bestiari"

    def __str__(self):
        return f"{self.nom} [{self.tipus}]"


class Recurs(models.Model):
    CATEGORIES = [
        ("Lore", "Lore"),
        ("Mapa", "Mapa"),
        ("Regles", "Regles"),
        ("Document", "Document"),
    ]
    TIPUS_RECURS = [
        ("Fitxer", "Fitxer"),
        ("Enllac", "Enllaç"),
    ]
    campanya = models.ForeignKey(Campanya, on_delete=models.CASCADE, related_name="recursos")
    autor = models.ForeignKey(User, on_delete=models.CASCADE, related_name="recursos_pujats")
    titol = models.CharField(max_length=150)
    categoria = models.CharField(max_length=30, choices=CATEGORIES, default="Document")
    tipus_recurs = models.CharField(max_length=20, choices=TIPUS_RECURS, default="Fitxer")
    fitxer = models.FileField(upload_to="recursos/", blank=True, null=True)
    url_externa = models.URLField(max_length=500, blank=True)
    descripcio = models.TextField(blank=True)
    es_public = models.BooleanField(default=True)
    data_pujada = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Recurs"
        verbose_name_plural = "Recursos"

    def __str__(self):
        return self.titol