from django.urls import path

from .views import SessionLoginView, TestView

urlpatterns = [
    path("", SessionLoginView.as_view(), name="login"),
    path("test", TestView.as_view()),
]
