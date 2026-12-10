from django.conf import settings
from django.db import models

from .rules import TOTAL_QUESTIONS, get_prize


# Create your models here.
class Question(models.Model):
    class Difficulty(models.TextChoices):
        EASY = "easy", "Easy"
        MEDIUM = "medium", "Medium"
        HARD = "hard", "Hard"

    class Category(models.TextChoices):
        ARTS_AND_LITERATURE = "arts_and_literature", "Arts and literature"
        FILM_AND_TV = "film_and_tv", "Film and TV"
        FOOD_AND_DRINK = "food_and_drink", "Food and drink"
        GENERAL_KNOWLEDGE = "general_knowledge", "General knowledge"
        GEOGRAPHY = "geography", "Geography"
        HISTORY = "history", "History"
        MUSIC = "music", "Music"
        SCIENCE = "science", "Science"
        SOCIETY_AND_CULTURE = "society_and_culture", "Society and culture"
        SPORT_AND_LEISURE = "sport_and_leisure", "Sport and leisure"

    external_id = models.CharField(max_length=24, unique=True)
    category = models.CharField(max_length=30, choices=Category.choices)
    difficulty = models.CharField(
        max_length=6, choices=Difficulty.choices, db_index=True
    )
    text = models.TextField()
    correct_answer = models.CharField(max_length=300)
    incorrect_answers = models.JSONField()
    explanation = models.TextField(blank=True)


class GameSession(models.Model):
    class Status(models.TextChoices):
        IN_PROGRESS = "in_progress", "In progress"
        WON = "won", "Won"
        LOST = "lost", "Lost"
        TIMEOUT = "timeout", "Timeout"

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="game_sessions",
    )
    status = models.CharField(
        max_length=15, choices=Status.choices, default=Status.IN_PROGRESS
    )
    correct_answers = models.PositiveSmallIntegerField(default=0)  # 0 à 15
    created_at = models.DateTimeField(auto_now_add=True)
    finished_at = models.DateTimeField(null=True, blank=True)

    @property
    def current_position(self):
        return min(self.correct_answers + 1, TOTAL_QUESTIONS)

    @property
    def winnings(self):
        return get_prize(self.correct_answers)


class GameQuestion(models.Model):
    game = models.ForeignKey(
        GameSession, on_delete=models.CASCADE, related_name="game_questions"
    )
    question = models.ForeignKey(Question, on_delete=models.PROTECT)
    position = models.PositiveSmallIntegerField()  # 1 à 15
    sent_at = models.DateTimeField(null=True, blank=True)  # envoi au joueur
    answered_at = models.DateTimeField(null=True, blank=True)  # réponse reçue
    selected_answer = models.CharField(max_length=300, blank=True)
    is_correct = models.BooleanField(null=True, blank=True)

    class Meta:
        ordering = ["position"]
        constraints = [
            models.UniqueConstraint(
                fields=["game", "position"], name="unique_position_per_game"
            )
        ]
