from django.urls import path

from .views import PublicTokenObtainPairView, PublicTokenRefreshView

urlpatterns = [
    path("", PublicTokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("refresh", PublicTokenRefreshView.as_view(), name="token_refresh"),
]
