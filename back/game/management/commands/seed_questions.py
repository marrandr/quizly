# Type model get
# {
#    "category": "arts_and_literature",
#    "id": "63a0399ac7d86251f9b65c8d",
#    "correctAnswer": "Little Red Riding Hood",
#    "incorrectAnswers": ["Cinderella", "Rapunzel", "Sleeping Beauty"],
#    "question": {"text": "Which fairy tale is about a girl who goes to the woods to visit her grandmother?"},
#    "tags": ["category:arts-and-literature", "topic:fairy-tales"],
#    "difficulty": "easy",
#    "explanation": "Little Red Riding Hood is the fairy tale about a girl and the wolf she meets on the way to her grandmother's house.",
# }
import json
from email.policy import default
from itertools import batched

from django.core.management.base import BaseCommand, CommandError

from game.models import Question


def parse_line(line):
    try:
        data = json.loads(line)
        return {
            "external_id": data["id"],
            "difficulty": data["difficulty"],
            "text": data["question"]["text"].strip(),
            "correct_answer": data["correctAnswer"].strip(),
            "incorrect_answers": data["incorrectAnswers"],
            "explanation": (data.get("explanation") or "").strip(),
        }
    except (json.JSONDecodeError, KeyError, AttributeError) as error:
        print(f"Error json, {error}")


def read_question(path):
    questions = []
    try:
        with open(path, "r", encoding="utf-8") as f:
            for line in f:
                if not line.strip():
                    continue
                questions.append(parse_line(line))
    except (json.JSONDecodeError, KeyError, ValueError) as error:
        print(f"A ligne is ignorée : {error!r}")

    return questions


def save_questions(questions):
    objects = [Question(**fields) for fields in questions]

    quests_count_before = Question.objects.count()
    Question.objects.bulk_create(
        objects,
        batch_size=1000,
        ignore_conflicts=True,
    )
    return Question.objects.count() - quests_count_before


class Command(BaseCommand):
    help = "init data question on data base"

    def add_arguments(self, parser):
        parser.add_argument(
            "--path",
            default="../../../trivia_db.jsonl",
            help="Path file to insert on databases",
        )

    def handle(self, *args, **options):
        path = options["path"]

        try:
            questions = read_question(path)
        except FileNotFoundError:
            raise CommandError(f"Fichier introuvable : {path}")
        created = save_questions(questions=questions)
        self.stdout.write(
            self.style.SUCCESS(f"{created} questions ajoutées ({len(questions)} lues)")
        )
