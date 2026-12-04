import secrets
import string
import json
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import login
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from .models import Campanya, MembreCampanya, PersonatgePJ

def generar_codi_invitacio(longitud=8):
    alfabet = string.ascii_uppercase + string.digits
    while True:
        codi = ''.join(secrets.choice(alfabet) for _ in range(longitud))
        if not Campanya.objects.filter(codi_invitacio=codi).exists():
            return codi


def index(request):
    return render(request, 'core/index.html')


def registre(request):
    if request.user.is_authenticated:
        return redirect('llista_campanyes')
    if request.method == 'POST':
        form = UserCreationForm(request.POST)
        if form.is_valid():
            usuari = form.save()
            login(request, usuari)
            return redirect('llista_campanyes')
    else:
        form = UserCreationForm()
    return render(request, 'core/registre.html', {'form': form})


def iniciar_sessio(request):
    if request.user.is_authenticated:
        return redirect('llista_campanyes')
    if request.method == 'POST':
        form = AuthenticationForm(request, data=request.POST)
        if form.is_valid():
            usuari = form.get_user()
            login(request, usuari)
            return redirect('llista_campanyes')
    else:
        form = AuthenticationForm()
    return render(request, 'core/login.html', {'form': form})


@login_required
def llista_campanyes(request):
    participacions = MembreCampanya.objects.filter(usuari=request.user).select_related('campanya')
    return render(request, 'core/campanyes.html', {'participacions': participacions})


@login_required
def crear_campanya(request):
    if request.method == 'POST':
        titol = request.POST.get('titol', '').strip()
        descripcio = request.POST.get('descripcio', '').strip()
        if titol:
            campanya = Campanya.objects.create(
                narrador=request.user,
                titol=titol,
                descripcio=descripcio,
                codi_invitacio=generar_codi_invitacio()
            )
            MembreCampanya.objects.create(
                usuari=request.user,
                campanya=campanya,
                rol='narrador'
            )
            messages.success(request, f"Crònica «{campanya.titol}» creada correctament.")
            return redirect('detall_campanya', campanya_id=campanya.id)
        else:
            messages.error(request, "El títol de la crònica és obligatori.")
    return redirect('llista_campanyes')


@login_required
def unirse_campanya(request):
    if request.method == 'POST':
        codi = request.POST.get('codi_invitacio', '').strip().upper()
        campanya = Campanya.objects.filter(codi_invitacio=codi).first()
        if not campanya:
            messages.error(request, "No s'ha trobat cap crònica amb aquest codi d'invitació.")
        elif MembreCampanya.objects.filter(usuari=request.user, campanya=campanya).exists():
            messages.info(request, f"Ja formes part de la crònica «{campanya.titol}».")
            return redirect('detall_campanya', campanya_id=campanya.id)
        else:
            MembreCampanya.objects.create(
                usuari=request.user,
                campanya=campanya,
                rol='jugador'
            )
            messages.success(request, f"T'has unit a «{campanya.titol}» com a Jugador.")
            return redirect('detall_campanya', campanya_id=campanya.id)
    return redirect('llista_campanyes')


@login_required
def detall_campanya(request, campanya_id):
    campanya = get_object_or_404(Campanya, id=campanya_id)
    membre = get_object_or_404(MembreCampanya, usuari=request.user, campanya=campanya)
    membres = campanya.membres.select_related('usuari').all()
    personatges = campanya.personatges.select_related('jugador').all()
    es_narrador = (membre.rol == 'narrador')
    return render(request, 'core/detall_campanya.html', {
        'campanya': campanya,
        'membre': membre,
        'membres': membres,
        'personatges': personatges,
        'es_narrador': es_narrador,
    })
    
@login_required
def crear_personatge(request, campanya_id):
    campanya = get_object_or_404(Campanya, id=campanya_id)
    get_object_or_404(MembreCampanya, usuari=request.user, campanya=campanya)

    if request.method == 'POST':
        nom = request.POST.get('nom', '').strip()
        clan = request.POST.get('clan', '').strip()

        if not nom or not clan:
            messages.error(request, "El nom i el clan del personatge són obligatoris.")
            return render(request, 'core/crear_personatge.html', {'campanya': campanya})

        # 1. Atributs (Nosferatu força Aparença = 0)
        aparenca_val = 0 if clan == "Nosferatu" else int(request.POST.get('aparenca') or 1)
        atributs = {
            "fisics": {
                "forca": int(request.POST.get('forca') or 1),
                "destresa": int(request.POST.get('destresa') or 1),
                "resistencia": int(request.POST.get('resistencia') or 1),
            },
            "socials": {
                "carisma": int(request.POST.get('carisma') or 1),
                "manipulacio": int(request.POST.get('manipulacio') or 1),
                "aparenca": aparenca_val,
            },
            "mentals": {
                "percepcio": int(request.POST.get('percepcio') or 1),
                "inteligencia": int(request.POST.get('inteligencia') or 1),
                "astucia": int(request.POST.get('astucia') or 1),
            },
        }

        # 2. Habilitats base + 2 espais lliures per columna
        talents_claus = [
            "alerta", "atletisme", "consciencia", "empatia", "expressio",
            "intimidacio", "lideratge", "baralla", "prestidigitacio", "subterfugi"
        ]
        tecniques_claus = [
            "artesania", "comerc", "equitacio", "etiqueta", "interpretacio",
            "armes", "sigil", "supervivencia", "tir_arc", "tracte_animals"
        ]
        coneixements_claus = [
            "academicisme", "enigmes", "investigacio", "lleis", "medicina",
            "ocultisme", "politica", "sab_popular", "senescal", "teologia"
        ]

        talents_dict = {k: int(request.POST.get(f'hab_{k}') or 0) for k in talents_claus}
        tecniques_dict = {k: int(request.POST.get(f'hab_{k}') or 0) for k in tecniques_claus}
        coneixements_dict = {k: int(request.POST.get(f'hab_{k}') or 0) for k in coneixements_claus}

        for i in (1, 2):
            t_nom = request.POST.get(f'extra_talent_nom_{i}', '').strip()
            t_val = int(request.POST.get(f'extra_talent_val_{i}') or 0)
            if t_nom and t_val > 0:
                talents_dict[t_nom] = t_val

            tec_nom = request.POST.get(f'extra_tecnica_nom_{i}', '').strip()
            tec_val = int(request.POST.get(f'extra_tecnica_val_{i}') or 0)
            if tec_nom and tec_val > 0:
                tecniques_dict[tec_nom] = tec_val

            con_nom = request.POST.get(f'extra_coneixement_nom_{i}', '').strip()
            con_val = int(request.POST.get(f'extra_coneixement_val_{i}') or 0)
            if con_nom and con_val > 0:
                coneixements_dict[con_nom] = con_val

        habilitats = {
            "talents": talents_dict,
            "tecniques": tecniques_dict,
            "coneixements": coneixements_dict,
        }

        # 3. Blocs dinàmics JSON (Disciplines, Sendes, Rituals, Rerefons, Mèrits, Defectes, Armes, Equip)
        try:
            disciplines = json.loads(request.POST.get('disciplines_json', '{}') or '{}')
            sendes = json.loads(request.POST.get('sendes_json', '{}') or '{}')
            rituals = json.loads(request.POST.get('rituals_json', '[]') or '[]')
            rerefons = json.loads(request.POST.get('rerefons_json', '{}') or '{}')
            merits = json.loads(request.POST.get('merits_json', '[]') or '[]')
            defectes = json.loads(request.POST.get('defectes_json', '[]') or '[]')
            armes = json.loads(request.POST.get('armes_json', '[]') or '[]')
        except json.JSONDecodeError:
            disciplines, sendes, rituals, rerefons, merits, defectes, armes = {}, {}, [], {}, [], [], []

        poders = {
            "disciplines": disciplines,
            "sendes": sendes,
            "rituals": rituals,
        }

        virtuts_rerefons = {
            "virtuts": {
                "conciencia": int(request.POST.get('virtut_conciencia') or 1),
                "autocontrol": int(request.POST.get('virtut_autocontrol') or 1),
                "coratge": int(request.POST.get('virtut_coratge') or 1),
            },
            "rerefons": rerefons,
        }

        merits_defectes = {
            "debilitat_clan": request.POST.get('debilitat_clan', '').strip(),
            "merits": merits,
            "defectes": defectes,
        }

        salut_armadura = {
            "salut": {
                "magullat": False, "lastimat": False, "lesionat": False,
                "ferit": False, "malferit": False, "tullit": False, "incapacitat": False,
            },
            "armadura": {
                "classe": request.POST.get('armadura_classe', '').strip(),
                "valor": int(request.POST.get('armadura_valor') or 0),
                "penalitzacio": int(request.POST.get('armadura_penalitzacio') or 0),
                "descripcio": request.POST.get('armadura_descripcio', '').strip(),
            },
        }

        equip_portat = [x.strip() for x in request.POST.get('equip_portat', '').splitlines() if x.strip()]
        equip_permanent = [x.strip() for x in request.POST.get('equip_permanent', '').splitlines() if x.strip()]

        possessions = {
            "monedes": {
                "or": int(request.POST.get('monedes_or') or 0),
                "plata": int(request.POST.get('monedes_plata') or 0),
                "coure": int(request.POST.get('monedes_coure') or 0),
            },
            "armes": armes,
            "equip_portat": equip_portat,
            "equip_permanent": equip_permanent,
            "refugi": {
                "localitzacio": request.POST.get('refugi_localitzacio', '').strip(),
                "descripcio": request.POST.get('refugi_descripcio', '').strip(),
            },
            "terrenys_alimentacio": request.POST.get('terrenys_alimentacio', '').strip(),
            "transport": request.POST.get('transport', '').strip(),
        }

        historia = {
            "edat": request.POST.get('edat', '').strip(),
            "edat_aparent": request.POST.get('edat_aparent', '').strip(),
            "data_naixement": "",
            "rip": "",
            "aparença": {
                "cabell": "", "ulls": "", "raca": "", "nacionalitat": "",
                "alcada": "", "pes": "", "sexe": ""
            },
            "preludi": request.POST.get('preludi', '').strip(),
            "objectius": "",
            "descripcio": "",
        }

        forca_voluntat = int(request.POST.get('forca_voluntat') or 5)
        reserva_sang_max = int(request.POST.get('reserva_sang_max') or 11)
        reserva_sang_actual = int(request.POST.get('reserva_sang_actual') or reserva_sang_max)

        pj = PersonatgePJ.objects.create(
            campanya=campanya,
            jugador=request.user,
            nom=nom,
            clan=clan,
            generacio=int(request.POST.get('generacio') or 12),
            sire=request.POST.get('sire', '').strip(),
            naturalesa=request.POST.get('naturalesa', '').strip(),
            conducta=request.POST.get('conducta', '').strip(),
            concepte=request.POST.get('concepte', '').strip(),
            imatge=request.FILES.get('imatge'),
            cami=request.POST.get('cami', 'Camino de la Humanidad').strip(),
            puntuacio_cami=int(request.POST.get('puntuacio_cami') or 7),
            aura=request.POST.get('aura', '').strip(),
            forca_voluntat_max=forca_voluntat,
            forca_voluntat_actual=forca_voluntat,
            reserva_sang_max=reserva_sang_max,
            reserva_sang_actual=reserva_sang_actual,
            xp_total=int(request.POST.get('xp_total') or 0),
            xp_gastada=int(request.POST.get('xp_gastada') or 0),
            atributs_json=atributs,
            habilitats_json=habilitats,
            poders_json=poders,
            virtuts_rerefons_json=virtuts_rerefons,
            merits_defectes_json=merits_defectes,
            salut_armadura_json=salut_armadura,
            possessions_json=possessions,
            historia_json=historia,
            notes_privades=request.POST.get('notes_privades', '').strip(),
        )
        messages.success(request, f"Personatge «{pj.nom}» creat correctament.")
        return redirect('detall_personatge', campanya_id=campanya.id, personatge_id=pj.id)

    return render(request, 'core/crear_personatge.html', {'campanya': campanya})

@login_required
def detall_personatge(request, campanya_id, personatge_id):
    campanya = get_object_or_404(Campanya, id=campanya_id)
    membre = get_object_or_404(MembreCampanya, usuari=request.user, campanya=campanya)
    personatge = get_object_or_404(PersonatgePJ, id=personatge_id, campanya=campanya)

    es_propietari = (personatge.jugador == request.user)
    es_narrador = (membre.rol == 'narrador')
    pot_veure_privat = es_propietari or es_narrador

    return render(request, 'core/detall_personatge.html', {
        'campanya': campanya,
        'personatge': personatge,
        'es_propietari': es_propietari,
        'es_narrador': es_narrador,
        'pot_veure_privat': pot_veure_privat,
    })
    
# region VISTA EDITAR PERSONAJE
@login_required
def editar_personatge(request, campanya_id, personatge_id):
    campanya = get_object_or_404(Campanya, id=campanya_id)
    personatge = get_object_or_404(Personatge, id=personatge_id, campanya=campanya)
    if request.method == "POST":
        return crear_personatge(request, campanya_id)
    return render(
        request,
        "core/crear_personatge.html",
        {
            "campanya": campanya,
            "personatge": personatge,
            "editant": True,
        },
    )
# endregion
# region VISTA GUARDAR CAMBIOS DE PARTIDA (SESIÓN)
@login_required
def actualitzar_fitxa_sessio(request, campanya_id, personatge_id):
    if request.method != "POST":
        return JsonResponse({"ok": False, "error": "Método no permitido"}, status=405)

    campanya = get_object_or_404(Campanya, id=campanya_id)
    personatge = get_object_or_404(Personatge, id=personatge_id, campanya=campanya)

    try:
        data = json.loads(request.body.decode("utf-8"))
    except Exception:
        data = request.POST

    if "reserva_sang_actual" in data:
        personatge.reserva_sang_actual = max(0, int(data["reserva_sang_actual"]))
    if "forca_voluntat_actual" in data:
        personatge.forca_voluntat_actual = max(0, int(data["forca_voluntat_actual"]))
    if "xp_total" in data:
        personatge.xp_total = max(0, int(data["xp_total"]))
    if "xp_gastada" in data:
        personatge.xp_gastada = max(0, int(data["xp_gastada"]))
    if "notes_privades" in data and hasattr(personatge, "notes_privades"):
        personatge.notes_privades = data["notes_privades"]

    personatge.save()
    return JsonResponse({
        "ok": True,
        "reserva_sang_actual": personatge.reserva_sang_actual,
        "forca_voluntat_actual": personatge.forca_voluntat_actual,
        "xp_total": personatge.xp_total,
        "xp_gastada": personatge.xp_gastada,
    })
# endregion