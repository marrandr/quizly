from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

from login.views import SessionLogoutView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/register", include("registration.urls"), name="registration"),
    path("api/login/", include("login.urls"), name="login"),
    path("api/logout/", SessionLogoutView.as_view(), name="logout"),
    path("api/users/", include("users.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
