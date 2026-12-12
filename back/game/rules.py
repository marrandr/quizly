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
    return DIFFICULTIES[position % 5]


def get_prize(correct_answers):
    return PRIZE_LADDER[correct_answers]
