import random
from unicodedata import category

from django.db import transaction
from django.utils import timezone
from rest_framework.exceptions import ValidationError

from . import rules
from .models import GameQuestion, GameSession, Question


@transaction.atomic
def create_game(user):
    """Crée une partie et tire ses 15 questions. Renvoie la GameSession.

    TODO :
      1. créer la GameSession(user=user)
      2. pour chaque difficulté de rules.DIFFICULTIES :
           - récupérer les ids des questions de cette difficulté (values_list)
           - en tirer QUESTIONS_PER_LEVEL au hasard (random.sample)
      3. créer les 15 GameQuestion avec position 1..15 dans l'ordre easy -> hard
         (liste de GameQuestion(...) puis bulk_create)
    """
   gameSession = GameSession.objects.create(user=user)
   easy = list(Question.objects.filter(difficulty="easy").values_list("id", flat=True).random.sample(ids, 5)
   medium = list(Question.objects.filter(difficulty="medium").values_list("id", flat=True).random.sample(ids, 5)
   hard = list(Question.objects.filter(difficulty="hard").values_list("id", flat=True).random.sample(ids, 5)
   allQuestion = easy + medium + hard
    raise NotImplementedError


def is_expired(game_question):
    """True si le temps de réponse est dépassé.

    TODO : comparer timezone.now() à sent_at + TIME_LIMIT_SECONDS + TIME_TOLERANCE_SECONDS.
    """
    raise NotImplementedError


def finish_game(game, status):
    """Termine la partie avec le statut donné (WON, LOST ou TIMEOUT).

    TODO : mettre à jour status et finished_at, puis save().
    """
    raise NotImplementedError


def get_current_question(game):
    """Renvoie la GameQuestion en cours, ou None si la partie est terminée.

    TODO :
      1. si game.status n'est pas IN_PROGRESS -> return None
      2. récupérer la GameQuestion de position game.current_position
      3. si sent_at est vide -> l'enregistrer (c'est le départ du minuteur)
      4. si is_expired(...) -> finish_game(game, TIMEOUT) puis return None
      5. return la GameQuestion
    """
    raise NotImplementedError


@transaction.atomic
def submit_answer(game, answer_text):
    """Vérifie la réponse du joueur. Renvoie un dict pour AnswerResultSerializer :
    {"is_correct", "correct_answer", "explanation", "game", "next_question"}

    TODO :
      1. si la partie n'est pas IN_PROGRESS -> raise ValidationError("Partie terminée")
      2. récupérer la GameQuestion courante (sans modifier sent_at)
      3. si answered_at est déjà rempli -> raise ValidationError (déjà répondu)
      4. enregistrer answered_at, selected_answer
      5. si is_expired -> is_correct = False, statut TIMEOUT
         sinon is_correct = (answer_text == question.correct_answer)
      6. enregistrer is_correct sur la GameQuestion
      7. si faux -> finish_game(LOST) ; si juste -> correct_answers += 1 ;
         si correct_answers == TOTAL_QUESTIONS -> finish_game(WON)
      8. next_question = get_current_question(game) (None si partie finie)
      9. construire et renvoyer le dict
    """
    raise NotImplementedError
