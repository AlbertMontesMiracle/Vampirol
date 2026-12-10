import json

from django.contrib.auth.models import User
from django.test import Client, TestCase
from django.urls import reverse

from .fitxa import camps_personatge, enter
from .models import Campanya, MembreCampanya, PersonatgePJ


def crear_usuari(nom):
    return User.objects.create_user(username=nom, password="Clau-Segura-123")


def crear_campanya_amb_narrador(narrador, titol="Cronica de prova", codi="ABCD1234"):
    campanya = Campanya.objects.create(narrador=narrador, titol=titol, codi_invitacio=codi)
    MembreCampanya.objects.create(usuari=narrador, campanya=campanya, rol="narrador")
    return campanya


def unir_jugador(usuari, campanya):
    return MembreCampanya.objects.create(usuari=usuari, campanya=campanya, rol="jugador")


class AutenticacioTests(TestCase):
    """Modul 1: registre, inici i tancament de sessio."""

    def test_registre_crea_usuari_i_inicia_sessio(self):
        resposta = self.client.post(reverse("registre"), {
            "username": "nou_jugador",
            "password1": "Clau-Segura-123",
            "password2": "Clau-Segura-123",
        })
        self.assertRedirects(resposta, reverse("llista_campanyes"))
        self.assertTrue(User.objects.filter(username="nou_jugador").exists())

    def test_registre_rebutja_contrasenyes_diferents(self):
        self.client.post(reverse("registre"), {
            "username": "nou", "password1": "Clau-Segura-123", "password2": "Una-altra-456",
        })
        self.assertFalse(User.objects.filter(username="nou").exists())

    def test_login_correcte_i_incorrecte(self):
        crear_usuari("albert")
        mal = self.client.post(reverse("login"), {"username": "albert", "password": "incorrecta"})
        self.assertEqual(mal.status_code, 200)
        self.assertNotIn("_auth_user_id", self.client.session)
        be = self.client.post(reverse("login"), {"username": "albert", "password": "Clau-Segura-123"})
        self.assertRedirects(be, reverse("llista_campanyes"))

    def test_pagines_privades_redirigeixen_al_login(self):
        resposta = self.client.get(reverse("llista_campanyes"))
        self.assertEqual(resposta.status_code, 302)
        self.assertIn(reverse("login"), resposta.url)


class CampanyesTests(TestCase):
    """Modul 2: croniques, codi d'invitacio i rols per campanya."""

    def setUp(self):
        self.narrador = crear_usuari("narrador")
        self.jugador = crear_usuari("jugador")

    def test_crear_campanya_assigna_rol_narrador_i_codi(self):
        self.client.force_login(self.narrador)
        self.client.post(reverse("crear_campanya"), {"titol": "Mallorca 1230", "descripcio": "Prova"})
        campanya = Campanya.objects.get(titol="Mallorca 1230")
        self.assertEqual(len(campanya.codi_invitacio), 8)
        membre = MembreCampanya.objects.get(usuari=self.narrador, campanya=campanya)
        self.assertEqual(membre.rol, "narrador")

    def test_crear_campanya_sense_titol_no_la_crea(self):
        self.client.force_login(self.narrador)
        self.client.post(reverse("crear_campanya"), {"titol": "   "})
        self.assertEqual(Campanya.objects.count(), 0)

    def test_unirse_amb_codi_valid_assigna_rol_jugador(self):
        campanya = crear_campanya_amb_narrador(self.narrador)
        self.client.force_login(self.jugador)
        self.client.post(reverse("unirse_campanya"), {"codi_invitacio": "abcd1234"})
        membre = MembreCampanya.objects.get(usuari=self.jugador, campanya=campanya)
        self.assertEqual(membre.rol, "jugador")

    def test_unirse_amb_codi_invalid_no_crea_participacio(self):
        crear_campanya_amb_narrador(self.narrador)
        self.client.force_login(self.jugador)
        self.client.post(reverse("unirse_campanya"), {"codi_invitacio": "ZZZZZZZZ"})
        self.assertFalse(MembreCampanya.objects.filter(usuari=self.jugador).exists())

    def test_no_es_pot_unir_dues_vegades(self):
        campanya = crear_campanya_amb_narrador(self.narrador)
        self.client.force_login(self.jugador)
        for _ in range(2):
            self.client.post(reverse("unirse_campanya"), {"codi_invitacio": campanya.codi_invitacio})
        self.assertEqual(MembreCampanya.objects.filter(usuari=self.jugador).count(), 1)

    def test_un_mateix_usuari_pot_ser_narrador_i_jugador_en_cronicas_diferents(self):
        altre = crear_usuari("altre_narrador")
        propia = crear_campanya_amb_narrador(self.narrador, codi="AAAA1111")
        aliena = crear_campanya_amb_narrador(altre, titol="Aliena", codi="BBBB2222")
        unir_jugador(self.narrador, aliena)
        self.assertEqual(MembreCampanya.objects.get(usuari=self.narrador, campanya=propia).rol, "narrador")
        self.assertEqual(MembreCampanya.objects.get(usuari=self.narrador, campanya=aliena).rol, "jugador")

    def test_no_membre_no_pot_veure_la_campanya(self):
        campanya = crear_campanya_amb_narrador(self.narrador)
        self.client.force_login(self.jugador)
        resposta = self.client.get(reverse("detall_campanya", args=[campanya.id]))
        self.assertEqual(resposta.status_code, 404)


class FitxaPersonatgeTests(TestCase):
    """Modul 3: creacio, edicio i desat de partida de la fitxa de personatge."""

    def setUp(self):
        self.narrador = crear_usuari("narrador")
        self.jugador = crear_usuari("jugador")
        self.intrus = crear_usuari("intrus")
        self.campanya = crear_campanya_amb_narrador(self.narrador)
        unir_jugador(self.jugador, self.campanya)
        unir_jugador(self.intrus, self.campanya)
        self.pj = PersonatgePJ.objects.create(
            campanya=self.campanya, jugador=self.jugador, nom="Rodrigo", clan="Ventrue",
            notes_privades="SECRET-DEL-JUGADOR", reserva_sang_max=11, reserva_sang_actual=11,
            forca_voluntat_max=5, forca_voluntat_actual=5,
        )

    def url(self, nom):
        return reverse(nom, args=[self.campanya.id, self.pj.id])

    def test_crear_personatge_guarda_les_dades_basiques(self):
        self.client.force_login(self.jugador)
        resposta = self.client.post(reverse("crear_personatge", args=[self.campanya.id]), {
            "nom": "Elena", "clan": "Toreador", "forca": "3", "generacio": "11",
            "naturalesa": "", "conducta": "",
            "naturalesa_select": "Autócrata", "conducta_select": "Celebrante",
            "reserva_sang_max": "12", "reserva_sang_actual": "12",
        })
        self.assertEqual(resposta.status_code, 302)
        pj = PersonatgePJ.objects.get(nom="Elena")
        self.assertEqual(pj.atributs_json["fisics"]["forca"], 3)
        self.assertEqual(pj.generacio, 11)
        self.assertEqual(pj.jugador, self.jugador)
        self.assertEqual(pj.naturalesa, "Autócrata")
        self.assertEqual(pj.conducta, "Celebrante")

        resposta = self.client.post(reverse("crear_personatge", args=[self.campanya.id]), {
            "nom": "Bruna",
            "clan": "Brujah",
            "naturalesa_select": "__CUSTOM__",
            "naturalesa_custom": "Estratega",
            "conducta_select": "__CUSTOM__",
            "conducta_custom": "Exploradora",
        })
        self.assertEqual(resposta.status_code, 302)
        pj_personalitzat = PersonatgePJ.objects.get(nom="Bruna")
        self.assertEqual(pj_personalitzat.naturalesa, "Estratega")
        self.assertEqual(pj_personalitzat.conducta, "Exploradora")

    def test_crear_personatge_sense_nom_no_es_crea(self):
        self.client.force_login(self.jugador)
        self.client.post(reverse("crear_personatge", args=[self.campanya.id]), {"nom": "", "clan": "Ventrue"})
        self.assertEqual(PersonatgePJ.objects.filter(clan="Ventrue").count(), 1)

    def test_valors_no_numerics_no_provoquen_error(self):
        self.client.force_login(self.jugador)
        resposta = self.client.post(reverse("crear_personatge", args=[self.campanya.id]), {
            "nom": "Test", "clan": "Brujah", "forca": "abc", "xp_total": "-50", "generacio": "99",
        })
        self.assertEqual(resposta.status_code, 302)
        pj = PersonatgePJ.objects.get(nom="Test")
        self.assertEqual(pj.atributs_json["fisics"]["forca"], 1)
        self.assertEqual(pj.xp_total, 0)
        self.assertEqual(pj.generacio, 13)

    def test_nosferatu_pot_tenir_aparenca_zero(self):
        camps = camps_personatge({"aparenca": "0"}, "Nosferatu")
        self.assertEqual(camps["atributs_json"]["socials"]["aparenca"], 0)
        camps = camps_personatge({"aparenca": "0"}, "Ventrue")
        self.assertEqual(camps["atributs_json"]["socials"]["aparenca"], 1)

    def test_no_membre_no_pot_crear_personatge(self):
        estrany = crear_usuari("estrany")
        self.client.force_login(estrany)
        resposta = self.client.post(reverse("crear_personatge", args=[self.campanya.id]), {"nom": "X", "clan": "Y"})
        self.assertEqual(resposta.status_code, 404)

    def test_notes_privades_nomes_per_al_propietari_i_el_narrador(self):
        self.pj.poders_json["disciplines"] = {"Celeridad": 3}
        self.pj.save(update_fields=["poders_json"])
        self.client.force_login(self.intrus)
        self.assertNotContains(self.client.get(self.url("detall_personatge")), "SECRET-DEL-JUGADOR")
        self.client.force_login(self.jugador)
        respuesta = self.client.get(self.url("detall_personatge"))
        self.assertContains(respuesta, "SECRET-DEL-JUGADOR")
        html = respuesta.content.decode()

        self.assertContains(respuesta, "Celeridad")
        self.assertContains(respuesta, 'src="/static/js/partida.js"')
        self.assertLess(html.index("Ventajas"), html.index("Disciplinas"))
        self.assertLess(html.index("Disciplinas"), html.index("Estado, Sangre y Experiencia"))
        self.assertLess(html.index("Estado, Sangre y Experiencia"), html.index("Salud"))
        self.assertLess(html.index("Salud"), html.index("Sendas, Rituales"))
        self.assertLess(html.index("Sendas, Rituales"), html.index("Méritos y Defectos"))
        self.assertNotContains(respuesta, "Clic para ajustar en partida")
        self.assertIn("Agravado", html)
        self.assertEqual(html.count('class="form-check-input sessio-salut-agravat"'), 7)
        voluntad = html.split('data-target="sessio_voluntat_actual">', 1)[1].split("</div>", 1)[0]
        self.assertEqual(voluntad.count('class="dot-v20"'), 10)
        camino = html.split('data-target="sessio_puntuacio_cami">', 1)[1].split("</div>", 1)[0]
        self.assertEqual(camino.count('class="dot-v20"'), 10)

        self.client.force_login(self.narrador)
        self.assertContains(self.client.get(self.url("detall_personatge")), "SECRET-DEL-JUGADOR")

    def test_editar_actualitza_sense_duplicar(self):
        self.client.force_login(self.jugador)
        self.client.post(self.url("editar_personatge"), {"nom": "Rodrigo II", "clan": "Ventrue"})
        self.assertEqual(PersonatgePJ.objects.count(), 1)
        self.pj.refresh_from_db()
        self.assertEqual(self.pj.nom, "Rodrigo II")

    def test_editar_prohibit_per_a_altres_jugadors(self):
        self.client.force_login(self.intrus)
        self.assertEqual(self.client.get(self.url("editar_personatge")).status_code, 403)
        self.assertEqual(self.client.post(self.url("editar_personatge"), {"nom": "Hack", "clan": "X"}).status_code, 403)
        self.pj.refresh_from_db()
        self.assertEqual(self.pj.nom, "Rodrigo")

    def test_narrador_pot_editar_qualsevol_fitxa(self):
        self.client.force_login(self.narrador)
        self.assertEqual(self.client.get(self.url("editar_personatge")).status_code, 200)

    def test_editar_conserva_la_salut(self):
        self.pj.salut_armadura_json["salut"]["ferit"] = True
        self.pj.salut_armadura_json["salut_agravat"]["ferit"] = True
        self.pj.save()
        self.client.force_login(self.jugador)
        self.client.post(self.url("editar_personatge"), {"nom": "Rodrigo", "clan": "Ventrue"})
        self.pj.refresh_from_db()
        self.assertTrue(self.pj.salut_armadura_json["salut"]["ferit"])
        self.assertTrue(self.pj.salut_armadura_json["salut_agravat"]["ferit"])

    def desar_sessio(self, payload):
        return self.client.post(
            self.url("actualitzar_fitxa_sessio"), data=json.dumps(payload), content_type="application/json"
        )

    def test_sessio_limita_sang_i_voluntat_als_maxims(self):
        self.client.force_login(self.jugador)
        resposta = self.desar_sessio({"reserva_sang_actual": 99, "forca_voluntat_actual": -4})
        self.assertEqual(resposta.status_code, 200)
        self.pj.refresh_from_db()
        self.assertEqual(self.pj.reserva_sang_actual, 11)
        self.assertEqual(self.pj.forca_voluntat_actual, 0)

    def test_sessio_actualitza_salut_atributs_i_xp(self):
        self.client.force_login(self.jugador)
        self.desar_sessio({
            "salut": {"malferit": True},
            "salut_agravat": {"tullit": True},
            "xp_total": "20",
            "atributs": {"fisics": {"forca": 4}}, "habilitats": {"talents": {"alerta": 2}},
        })
        self.pj.refresh_from_db()
        salut = self.pj.salut_armadura_json["salut"]
        agravada = self.pj.salut_armadura_json["salut_agravat"]
        self.assertTrue(all(salut[nivell] for nivell in (
            "magullat", "lastimat", "lesionat", "ferit", "malferit",
        )))
        self.assertFalse(salut["tullit"])
        self.assertTrue(all(agravada[nivell] for nivell in (
            "magullat", "lastimat", "lesionat", "ferit", "malferit", "tullit",
        )))
        self.assertFalse(agravada["incapacitat"])
        self.assertEqual(self.pj.xp_total, 20)
        self.assertEqual(self.pj.atributs_json["fisics"]["forca"], 4)
        self.assertEqual(self.pj.habilitats_json["talents"]["alerta"], 2)

    def test_sessio_ignora_claus_desconegudes(self):
        self.client.force_login(self.jugador)
        self.desar_sessio({"atributs": {"fisics": {"superpoder": 9}}})
        self.pj.refresh_from_db()
        self.assertNotIn("superpoder", self.pj.atributs_json["fisics"])

    def test_sessio_prohibida_per_a_altres_jugadors_i_nomes_post(self):
        self.client.force_login(self.intrus)
        self.assertEqual(self.desar_sessio({"xp_total": 999}).status_code, 403)
        self.client.force_login(self.jugador)
        self.assertEqual(self.client.get(self.url("actualitzar_fitxa_sessio")).status_code, 405)
        self.pj.refresh_from_db()
        self.assertEqual(self.pj.xp_total, 0)


class SeguretatTests(TestCase):
    """Modul 4: proves de seguretat (injeccio SQL, XSS, CSRF, contrasenyes)."""

    def setUp(self):
        self.narrador = crear_usuari("narrador")
        self.jugador = crear_usuari("jugador")
        self.campanya = crear_campanya_amb_narrador(self.narrador)
        unir_jugador(self.jugador, self.campanya)

    def test_injeccio_sql_en_el_codi_d_invitacio_no_dona_acces(self):
        estrany = crear_usuari("estrany")
        self.client.force_login(estrany)
        self.client.post(reverse("unirse_campanya"), {"codi_invitacio": "' OR '1'='1"})
        self.assertFalse(MembreCampanya.objects.filter(usuari=estrany).exists())

    def test_injeccio_sql_en_el_login_es_rebutja(self):
        resposta = self.client.post(reverse("login"), {"username": "narrador' --", "password": "x"})
        self.assertEqual(resposta.status_code, 200)
        self.assertNotIn("_auth_user_id", self.client.session)

    def test_xss_el_nom_del_personatge_s_escapa(self):
        pj = PersonatgePJ.objects.create(
            campanya=self.campanya, jugador=self.jugador, nom="<script>alert(1)</script>", clan="Brujah",
        )
        self.client.force_login(self.narrador)
        html = self.client.get(reverse("detall_personatge", args=[self.campanya.id, pj.id])).content.decode()
        self.assertNotIn("<script>alert(1)</script>", html)
        self.assertIn("&lt;script&gt;alert(1)&lt;/script&gt;", html)

    def test_csrf_es_exigeix_en_les_peticions_post(self):
        client = Client(enforce_csrf_checks=True)
        client.force_login(self.jugador)
        resposta = client.post(reverse("crear_campanya"), {"titol": "Sense token"})
        self.assertEqual(resposta.status_code, 403)
        self.assertFalse(Campanya.objects.filter(titol="Sense token").exists())

    def test_les_contrasenyes_es_guarden_xifrades(self):
        usuari = User.objects.get(username="narrador")
        self.assertNotEqual(usuari.password, "Clau-Segura-123")
        self.assertTrue(usuari.password.startswith(("pbkdf2_", "argon2", "bcrypt", "scrypt")))


class UtilitatsTests(TestCase):
    def test_enter_converteix_i_limita(self):
        self.assertEqual(enter("7"), 7)
        self.assertEqual(enter("abc", 3), 3)
        self.assertEqual(enter(-5), 0)
        self.assertEqual(enter(50, 0, 0, 10), 10)

    def test_json_malformat_o_de_tipus_incorrecte_es_descarta(self):
        camps = camps_personatge({"disciplines_json": "no es json", "merits_json": "{}"}, "Brujah")
        self.assertEqual(camps["poders_json"]["disciplines"], {})
        self.assertEqual(camps["merits_defectes_json"]["merits"], [])
