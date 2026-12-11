from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/register", include("registration.urls"), name="registration"),
    path("api/token/", include("login.urls"), name="login"),
    path("api/game/", include("game.urls"), name="game"),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
