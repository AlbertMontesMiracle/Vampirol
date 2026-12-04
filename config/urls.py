from django.contrib import admin
from django.urls import path
from django.contrib.auth.views import LogoutView
from django.conf import settings
from django.conf.urls.static import static
from core import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.index, name='index'),
    path('registre/', views.registre, name='registre'),
    path('login/', views.iniciar_sessio, name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('campanyes/', views.llista_campanyes, name='llista_campanyes'),
    path('campanyes/crear/', views.crear_campanya, name='crear_campanya'),
    path('campanyes/unirse/', views.unirse_campanya, name='unirse_campanya'),
    path('campanyes/<int:campanya_id>/', views.detall_campanya, name='detall_campanya'),
    # Personatges
    path("campanyes/<int:campanya_id>/personatges/crear/", views.crear_personatge, name="crear_personatge"),
    path("campanyes/<int:campanya_id>/personatges/<int:personatge_id>/", views.detall_personatge, name="detall_personatge"),
    path("campanyes/<int:campanya_id>/personatges/<int:personatge_id>/editar/", views.editar_personatge, name="editar_personatge"),
    path(
        "campanyes/<int:campanya_id>/personatges/<int:personatge_id>/sessio/",
        views.actualitzar_fitxa_sessio,
        name="actualitzar_fitxa_sessio",
    ),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)