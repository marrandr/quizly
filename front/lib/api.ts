import {
  ApiError,
  getRandomQuestions,
  type Category,
  type TextChoiceQuestion,
  type V2Question,
} from "@trivia-api/sdk";

export type Difficulty = "easy" | "medium" | "hard";

export type QuizSettings = {
  category: Category | "any";
  difficulty: Difficulty | "any";
  amount: number;
};

const isMultipleChoice = (question: V2Question): question is TextChoiceQuestion =>
  question.type === "text_choice";

export const fetchQuestions = async (settings: QuizSettings) => {
  const questions = await getRandomQuestions({
    limit: settings.amount,
    categories: settings.category === "any" ? undefined : settings.category,
    difficulties: settings.difficulty === "any" ? undefined : settings.difficulty,
  });

  return questions.filter(isMultipleChoice);
};

export const describeError = (error: unknown) => {
  if (error instanceof ApiError && error.status === 429) {
    // Without an API key, each IP can make 20 requests every 5 seconds
    return "Too many requests. Wait a few seconds and try again.";
  }
  return "Couldn't load questions. Check your connection and try again.";
};

export const shuffle = <T,>(items: readonly T[]): T[] => {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
