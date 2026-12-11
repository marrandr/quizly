import random
from datetime import timedelta

from rest_framework import serializers

from . import rules
from .models import GameQuestion, GameSession


class GameSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = GameSession
        fields = (
            "id",
            "status",
            "correct_answers",
            "current_position",
            "winnings",
            "created_at",
            "finished_at",
        )
        read_only_fields = fields


class GameQuestionSerializer(serializers.ModelSerializer):
    id = serializers.IntegerField(source="question.id")
    category = serializers.CharField(source="question.category")
    difficulty = serializers.CharField(source="question.difficulty")
    text = serializers.CharField(source="question.text")
    choices = serializers.SerializerMethodField()
    prize = serializers.SerializerMethodField()
    deadline = serializers.SerializerMethodField()

    class Meta:
        model = GameQuestion
        fields = (
            "id",
            "position",
            "category",
            "difficulty",
            "text",
            "choices",
            "prize",
            "deadline",
        )

    def get_choices(self, obj):
        answers = [obj.question.correct_answer, *obj.question.incorrect_answers]
        random.Random(obj.pk).shuffle(answers)
        return answers

    def get_prize(self, obj):
        return rules.get_prize(obj.position)

    def get_deadline(self, obj):
        if obj.sent_at is None:
            return None
        return obj.sent_at + timedelta(seconds=rules.TIME_LIMIT_SECONDS)


class AnswerInputSerializer(serializers.Serializer):
    answer = serializers.CharField(max_length=300)


class AnswerResultSerializer(serializers.Serializer):
    is_correct = serializers.BooleanField()
    correct_answer = serializers.CharField()
    explanation = serializers.CharField(allow_blank=True)
    game = GameSessionSerializer()
    next_question = GameQuestionSerializer(allow_null=True)
