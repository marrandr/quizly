from django.urls import path

from .views import AnswerView, CurrentQuestionView, StartGameView

urlpatterns = [
    path("games/", StartGameView.as_view()),
    path("games/<int:game_id>/current/", CurrentQuestionView.as_view()),
    path("games/<int:game_id>/answer/", AnswerView.as_view()),
]
