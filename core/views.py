import json
import secrets
import string
from django.http import HttpResponseForbidden, JsonResponse
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import login
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from .fitxa import aplicar_canvis_sessio, camps_personatge, dades_inicials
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

        camps = camps_personatge(request.POST, clan)
        pj = PersonatgePJ.objects.create(
            campanya=campanya,
            jugador=request.user,
            nom=nom,
            clan=clan,
            imatge=request.FILES.get('imatge'),
            forca_voluntat_actual=camps["forca_voluntat_max"],
            notes_privades=request.POST.get('notes_privades', '').strip(),
            **camps,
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
    membre = get_object_or_404(MembreCampanya, usuari=request.user, campanya=campanya)
    personatge = get_object_or_404(PersonatgePJ, id=personatge_id, campanya=campanya)

    if personatge.jugador != request.user and membre.rol != 'narrador':
        return HttpResponseForbidden("No tens permís per editar aquest personatge.")

    contexte = {
        "campanya": campanya,
        "personatge": personatge,
        "editant": True,
        "dades_personatge": dades_inicials(personatge),
    }

    if request.method == "POST":
        nom = request.POST.get('nom', '').strip()
        clan = request.POST.get('clan', '').strip()
        if not nom or not clan:
            messages.error(request, "El nom i el clan del personatge són obligatoris.")
            return render(request, "core/crear_personatge.html", contexte)

        camps = camps_personatge(
            request.POST, clan, personatge.salut_armadura_json.get("salut"),
            personatge.salut_armadura_json.get("salut_agravat"),
        )
        personatge.nom = nom
        personatge.clan = clan
        for clau, valor in camps.items():
            setattr(personatge, clau, valor)
        personatge.forca_voluntat_actual = min(personatge.forca_voluntat_actual, personatge.forca_voluntat_max)
        if request.FILES.get('imatge'):
            personatge.imatge = request.FILES['imatge']
        personatge.save()
        messages.success(request, f"Personatge «{personatge.nom}» actualitzat correctament.")
        return redirect('detall_personatge', campanya_id=campanya.id, personatge_id=personatge.id)

    return render(request, "core/crear_personatge.html", contexte)
# endregion
# region VISTA GUARDAR CAMBIOS DE PARTIDA (SESIÓN)
@login_required
def actualitzar_fitxa_sessio(request, campanya_id, personatge_id):
    if request.method != "POST":
        return JsonResponse({"ok": False, "error": "Mètode no permès"}, status=405)

    campanya = get_object_or_404(Campanya, id=campanya_id)
    membre = get_object_or_404(MembreCampanya, usuari=request.user, campanya=campanya)
    personatge = get_object_or_404(PersonatgePJ, id=personatge_id, campanya=campanya)

    if personatge.jugador != request.user and membre.rol != 'narrador':
        return JsonResponse({"ok": False, "error": "Sense permisos"}, status=403)

    try:
        data = json.loads(request.body.decode("utf-8"))
        if not isinstance(data, dict):
            raise ValueError
    except (ValueError, UnicodeDecodeError):
        data = request.POST

    aplicar_canvis_sessio(personatge, data)

    personatge.save()
    return JsonResponse({
        "ok": True,
        "reserva_sang_actual": personatge.reserva_sang_actual,
        "forca_voluntat_actual": personatge.forca_voluntat_actual,
        "xp_total": personatge.xp_total,
        "xp_gastada": personatge.xp_gastada,
    })
# endregion