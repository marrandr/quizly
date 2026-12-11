import Image from "next/image";
import { Button } from "@/components/ui/button";

interface Answer {
  category: string;
  choice: string;
}

function Button1(answer: Answer) {
  return (
    <div className="w-full min-w-0">
      <Button
        variant={"secondary"}
        aria-label={`Réponse ${answer.category}: ${answer.choice}`}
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
          <span>{answer.category}</span>
          <span className="truncate">{answer.choice}</span>
        </span>
      </Button>
    </div>
  );
}

export default function AnswerButton() {
  return (
    <div className="absolute top-[80%] md:top-[70%] left-1/2 w-[min(90vw,42rem)] -translate-x-1/2">
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-2 grid-rows-1 place-items-center gap-2 sm:gap-4">
          <Button1  category="A" choice="Kelloggs Frosties"/>
          <Button1 category="B" choice="Choice B"/>
        </div>

        <div className="grid grid-cols-2 grid-rows-1 place-items-center gap-2 sm:gap-4">
          <Button1 category="C" choice="Choice C"/>
          <Button1 category="D" choice="Choice D"/>
        </div>
      </div>
    </div>
  );
}
