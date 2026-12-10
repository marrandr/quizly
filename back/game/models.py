from django.db import models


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
    hint = models.CharField(max_length=255, blank=True)
    explanation = models.TextField(blank=True)
    source_url = models.URLField(max_length=500, blank=True)
