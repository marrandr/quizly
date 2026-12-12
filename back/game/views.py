# Create your views here.
from django.shortcuts import get_object_or_404, render
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from . import services
from .models import GameSession
from .serializers import (
    AnswerInputSerializer,
    AnswerResultSerializer,
    GameQuestionSerializer,
    GameSessionSerializer,
)


def get_user_game(request, game_id):
    return get_object_or_404(GameSession, pk=game_id, user=request.user)


def build_payload(game, game_question):
    return {
        "game": GameSessionSerializer(game).data,
        "question": GameQuestionSerializer(game_question).data
        if game_question
        else None,
    }


class StartGameView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        game = services.create_game(request.user)
        game_question = services.get_current_question(game)
        return Response(
            build_payload(game, game_question), status=status.HTTP_201_CREATED
        )


class CurrentQuestionView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, game_id):
        game = get_user_game(request, game_id)
        game_question = services.get_current_question(game)
        return Response(build_payload(game, game_question))


class AnswerView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, game_id):
        game = get_user_game(request, game_id)
        serializer = AnswerInputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        result = services.submit_answer(game, serializer.validated_data["answer"])
        return Response(AnswerResultSerializer(result).data)
