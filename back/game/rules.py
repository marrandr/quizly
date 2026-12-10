TOTAL_QUESTIONS = 15
QUESTIONS_PER_LEVEL = 5
DIFFICULTIES = ["easy", "medium", "hard"]

TIME_LIMIT_SECONDS = 30
TIME_TOLERANCE_SECONDS = 2  # marge pour le temps de transfert réseau

PRIZE_LADDER = [
    0,
    100,
    200,
    300,
    500,
    1_000,
    2_000,
    4_000,
    8_000,
    16_000,
    32_000,
    64_000,
    125_000,
    250_000,
    500_000,
    1_000_000,
]


def get_difficulty(position):
    """Position 1..15 -> "easy" (1-5), "medium" (6-10) ou "hard" (11-15)."""
    if position <= 5:
        return "easy"
    if position <= 10:
        return "medium"
    else:
        return "hard"


def get_prize(correct_answers):
    return PRIZE_LADDER[correct_answers]
