import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { SquareChevronDown, SquareChevronUp } from "lucide-react";
import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import Image from "next/image";

interface Player {
    id: string;
    name: string;
    avatar: string;
    score: string;
}

function players_list(players: Player[], isHidden: boolean) {
    const playersList = players.map((player) => {
        return (
            <div key={player.id} className="w-full">
                <div className="relative mt-1 aspect-174/38 w-[95%]">
                    <div className="absolute inset-0 flex flex-row justify-between items-center gap-1.5 pr-2">
                        <div className={cn("flex min-w-0 flex-col leading-tight p-2")}>
                            <p
                                className={cn(
                                    "max-sm:text-[11px] ifont-extrabold",
                                )}
                            >
                                {player.name}
                            </p>
                            <p
                                className={cn(
                                    "truncate max-sm:text-[11px] font-bold text-yellow-300",
                                )}
                            >
                                {player.score}
                            </p>
                        </div>
                        <Image
                            src={player.avatar}
                            alt={`${player.name} avatar`}
                            width={32}
                            height={32}
                            className="object-contain max-sm:scale-90"
                        />
                    </div>
                </div>
            </div>
        );
    });
    return (
        <div
            className={cn(
                "grid grid-cols-1 grid-rows-1 place-items-center",
                isHidden && "hidden",
            )}
        >
            <Image
                src="/game/assets/cards/card1.svg"
                alt=""
                width={199}
                height={199}
                className="absolute pointer-events-none scale-[70%] md:scale-[90%]"
            />
            <ScrollArea
                className={cn("relative h-[80%] w-[90%]")}
            >
                {playersList}
            </ScrollArea>
        </div>
    );
}

export default function NavLeftPlayers() {
    const players: Player[] = [
        {
            id: "0",
            name: "hfandres",
            avatar: "/game/assets/icons/avatar_default.svg",
            score: "500 $",
        },
        {
            id: "1",
            name: "marrandr",
            avatar: "/game/assets/icons/avatar_default.svg",
            score: "1k $",
        },
        {
            id: "2",
            name: "nnomenja",
            avatar: "/game/assets/icons/avatar_default.svg",
            score: "20k $",
        },
        {
            id: "3",
            name: "mrakotos",
            avatar: "/game/assets/icons/avatar_default.svg",
            score: "500k &",
        },
        {
            id: "4",
            name: "jrabena",
            avatar: "/game/assets/icons/avatar_default.svg",
            score: "1M $",
        },
    ];
    const [isHidden, setIsHidden] = useState(true);
    function handleIsHidden() {
        setIsHidden(!isHidden);
    }
    return (
        <div className="w-36 sm:w-40 md:w-44 lg:w-48">
            <Button
                onClick={handleIsHidden}
                variant={"secondary"}
                size={"icon"}
                className={cn(
                    "ml-2 min-h-11 min-w-11 bg-transparent hover:scale-105 hover:bg-transparent",
                )}
            >
                <SquareChevronUp
                    width={"20"}
                    height={"20"}
                    className={cn(isHidden ? "block" : "hidden")}
                />
                <SquareChevronDown
                    width={"20"}
                    height={"20"}
                    className={cn(isHidden ? "hidden" : "block")}
                />
            </Button>
            {players_list(players, isHidden)}
        </div>
    );
}
