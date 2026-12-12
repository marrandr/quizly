from django.urls import path

from .views import AvatarView, MeView, PublicProfileView

urlpatterns = [
    path("me/", MeView.as_view(), name="me"),
    path("me/avatar/", AvatarView.as_view(), name="avatar"),
    path("<str:username>/", PublicProfileView.as_view(), name="public-profile"),
]
