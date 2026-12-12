// app/actions.ts
"use server";

export async function checkAnswer(questionId: string, answer: string) {
  const res = await fetch(
    `https://the-trivia-api.com/v2/question/${encodeURIComponent(questionId)}`
  );
  if (!res.ok) throw new Error("Could not fetch the question");

  const question = await res.json();

  return {
    isCorrect: answer === question.correctAnswer,
    correctAnswer: question.correctAnswer as string,
  };
}
