import Image from "next/image";
import Dialogue from "./dialogue";
import QuestionCard from "./question_card";
import AnswerButton from "./answer_button";
import Jockers from "@/components/game/in_game/content/jockers";

export default function Content() {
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
                <div className="absolute flex items-center justify-center md:w-[60%] md:left-[34%] md:top-[10%] left-[12.5%] top-[47%] w-[55%]">
                    <Jockers />
                </div>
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
