"use client"
import Image from "next/image";
import { Button } from "@/components/ui/button";

interface Answer {
  category: string;
  text: string;
  onClick: (value: string) => void;
}

interface Answers {
  answers: string[];
  onClick: (value: string) => void;
}



function Button1({ category, text, onClick}: Answer) {
  return (
    <div className="w-full min-w-0">
      <Button
        onClick={() => onClick(text)}
        variant={"secondary"}
        aria-label={`Réponse ${category}: ${text}`}
        className="relative min-h-12 w-full min-w-0 rounded-none bg-transparent p-0 hover:scale-105 hover:bg-transparent"
      >
        <Image
          src="/game/assets/buttons/button1.svg"
          fill
          sizes="50vw"
          alt=""
          className="pointer-events-none object-fill"
        />
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 px-2 text-sm font-semibold sm:text-base">
          <span>{category}</span>
          <span className="truncate">{text}</span>
        </span>
      </Button>
    </div>
  );
}

export default function AnswerButton({ answers, onClick }: Answers) {
  const handelClick = (value: string)  => {
    onClick(value);
  }
  return (
    <div className="absolute top-[80%] md:top-[70%] left-1/2 w-[min(90vw,42rem)] -translate-x-1/2">
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-2 grid-rows-1 place-items-center gap-2 sm:gap-4">
          <Button1  category="A" text={answers[0]} onClick={handelClick}/>
          <Button1 category="B" text={answers[1]} onClick={handelClick}/>
        </div>

        <div className="grid grid-cols-2 grid-rows-1 place-items-center gap-2 sm:gap-4">
          <Button1 category="C" text={answers[2]} onClick={handelClick}/>
          <Button1 category="D" text={answers[3]} onClick={handelClick} />
        </div>
      </div>
    </div>
  );
}
