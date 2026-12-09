from django.db import models


# Create your models here.
class Question(models.Model):
    class Difficulty(models.TextChoices):
        EASY = "easy", "Easy"
        MEDIUM = "medium", "Medium"
        HARD = "hard", "Hard"

    external_id = models.CharField(max_length=24, unique=True)
    difficulty = models.CharField(
        max_length=6, choices=Difficulty.choices, db_index=True
    )
    text = models.TextField()
    correct_answer = models.CharField(max_length=300)
    incorrect_answers = models.JSONField()
    hint = models.CharField(max_length=255, blank=True)
    explanation = models.TextField(blank=True)
    source_url = models.URLField(max_length=500, blank=True)
