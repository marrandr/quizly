import Image from "next/image";
import { Button } from "@/components/ui/button";

interface Answer {
  category: string;
  choice: string;
}

function Button1(answer: Answer) {
  return (
    <div>
      <div className="pointer-events-none absolute flex w-[40%] translate-x-2 translate-y-1 flex-row justify-around">
        <p>{answer.category}</p>
        <p>{answer.choice}</p>
      </div>
      <Button
        variant={"secondary"}
        className="rounded-none bg-transparent p-0 hover:scale-120 hover:bg-transparent"
      >
        <Image
          src="/game/assets/buttons/button1.svg"
          width={293}
          height={46}
          alt="Quizmaster in game"
          className="h-auto w-full"
        />
        <div className="flex flex-row"></div>
      </Button>
    </div>
  );
}

export default function AnswerButton() {
  return (
    <div className="absolute top-[79%] left-1/2 h-[15%] w-[30%] -translate-x-1/2 md:top-[80%] md:w-[40%]">
      <div className="flex flex-col">
        <div className="grid grid-cols-2 grid-rows-1 place-items-center gap-4">
          <Button1  category="A" choice="Kelloggs Frosties"/>
          <Button1 category="B" choice="Choice B"/>
        </div>

        <div className="grid grid-cols-2 grid-rows-1 place-items-center gap-4">
          <Button1 category="C" choice="Choice C"/>
          <Button1 category="D" choice="Choice D"/>
        </div>
      </div>
    </div>
  );
}
