"use client"
import Content from "@/components/game/in_game/content/content";
import NavLeft from "@/components/game/in_game/nav_left/nav_left";
import NavLeftHeader from "@/components/game/in_game/nav_left/nav_left_header";
import NavRight from "@/components/game/in_game/nav_right/nav_right";
import { fetchQuestions, shuffle } from "@/lib/api";
import { useState, useEffect } from 'react'

export default function InGame() {


/*
  const q_id = questions.easy[0].id;
  const question = questions.easy[0].question.text;
  const answers = shuffle([questions.easy[0].correctAnswer, ...questions.easy[0].incorrectAnswers]);
  console.log(questions);
*/
  return (
  <div className="fixed inset-0 isolate overflow-hidden">
      {/* receve a question with list of answers choice */}
      <Content question={question} answers={answers} qId={q_id} />
      <div className="pointer-events-none relative flex h-full w-full flex-col gap-2 p-4">
        <div className="pointer-events-auto flex w-full items-start justify-between">
          <NavLeftHeader />
        </div>
        <div className="flex min-h-0 flex-1 items-start justify-between gap-4">
          <div className="pointer-events-auto">
            <NavLeft />
          </div>
          <div className="pointer-events-auto">
            <NavRight />
          </div>
        </div>
        </div>

    </div>
  );
}
