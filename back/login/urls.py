from django.urls import path

from .views import LogoutView, PublicTokenObtainPairView, PublicTokenRefreshView

urlpatterns = [
    path("", PublicTokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("refresh", PublicTokenRefreshView.as_view(), name="token_refresh"),
    path("blacklist", LogoutView.as_view(), name="token_blacklist"),
]