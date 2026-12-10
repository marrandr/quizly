import Image from "next/image";
import Dialogue from "./dialogue";
import QuestionCard from "./question_card";
import AnswerButton from "./answer_button";

export default function Content() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: "max(100cqw, calc(100cqh * 1024 / 767.52))",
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
        <QuestionCard />
        <AnswerButton />
      </div>
    </div>
  );
}
