"use client";
import Image from "next/image";
import Dialogue from "./dialogue";
import QuestionCard from "./question_card";
import AnswerButton from "./answer_button";
import Jockers from "@/components/game/in_game/content/jockers";
import { useState } from "react";
import { checkAnswer } from "@/lib/actions";

interface ContentProps {
  qId: string;
  question: string;
  answers: string[];
}

export default function Content({ qId, question, answers }: ContentProps) {
  const [isCorect, setCorect] = useState<Awaited<
    ReturnType<typeof checkAnswer>
  > | null>();
  const [pending, setPending] = useState(false);

  async function oneClick(value: string) {
    if (pending || isCorect) return;
    setPending(true);
    try {
      setCorect(await checkAnswer(qId, value));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: "max(100vw, calc(100dvh * 1024 / 767.52))",
          aspectRatio: "1024 / 767.52",
        }}
      >
        <Image
          src="/game/assets/background.svg"
          alt="Game background"
          fill
          sizes="100vw"
          loading="eager"
          className="pointer-events-none object-fill select-none"
        />
        <div className="lx:left-[50%] absolute top-[47%] left-[12.5%] flex w-[55%] items-center justify-center md:top-[10%] md:left-[30%] md:w-[60%] xl:top-[20%]">
          <Jockers />
        </div>
        {/* receve question and lists of answers */}
        <div className="pointer-events-none absolute top-[67%] left-1/2 w-[12%] -translate-x-1/2 -translate-y-full">
          <Dialogue />
          <Image
            src="/game/assets/pnj/quizmaster.png"
            width={230}
            height={362}
            alt="Quizmaster in game"
            className="h-auto w-full"
          />
        </div>
        {/*Receve question and lists of answers*/}
        <QuestionCard>
          <p className="text-center text-sm sm:text-base">
            {question + isCorect?.correctAnswer}
          </p>
        </QuestionCard>
        <AnswerButton answers={answers} onClick={oneClick} />
      </div>
    </div>
  );
}
