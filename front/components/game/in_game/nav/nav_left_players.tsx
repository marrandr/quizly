import { cn } from "cn";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ArrowRightCircleIcon,
  SquareChevronDown,
  SquareChevronUp,
} from "lucide-react";
import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Player {
  id: string;
  name: string;
  avatar: string;
  score: string;
}

function players_list(players: Player[], isHidden: Boolean) {
  const playersList = players.map((player) => {
    return (
      <div key={player.id} className={cn("p-1 px-4")}>
        <div
          style={{
            backgroundImage: "url('/game/assets/panels/blue_panel.svg')",
          }}
          className={cn(
            "flex flex-row mx-2 md:gap-2 md:mx-4 md:px-2 bg-cover bg-no-repeat w-40 h-8 items-center",
          )}
        >
          <span
            style={{ backgroundImage: `url('${player.avatar}')` }}
            className={cn("bg-contain bg-no-repeat w-8 h-8")}
          />
          <div className={cn("flex flex-col space-y-0.5")}>
            <p className={cn("-mt-2 font-extrabold")}>{player.name}</p>
            <p
              className={cn(
                "-my-2 text-sm font-mono font-bold text-yellow-300",
              )}
            >
              {player.score} pts
            </p>
          </div>
        </div>
      </div>
    );
  });
  return (
    <ScrollArea
      className={cn(
        "h-40 w-58 md:w-60 bg-[url('/game/assets/cards/card1.svg')] bg-contain bg-no-repeat bg-center",
        isHidden ? "hidden" : "block",
      )}
    >
      {playersList}
    </ScrollArea>
  );
}

export default function NavLeftPlayers() {
  const players: Player[] = [
    {
      id: "0",
      name: "hfandres",
      avatar: "/game/assets/icons/avatar_default.svg",
      score: "3800",
    },
    {
      id: "1",
      name: "marrandr",
      avatar: "/game/assets/icons/avatar_default.svg",
      score: "3200",
    },
    {
      id: "2",
      name: "nnomenja",
      avatar: "/game/assets/icons/avatar_default.svg",
      score: "1500",
    },
    {
      id: "3",
      name: "mrakotos",
      avatar: "/game/assets/icons/avatar_default.svg",
      score: "2100",
    },
    {
      id: "4",
      name: "rabena",
      avatar: "/game/assets/icons/avatar_default.svg",
      score: "1100",
    },
  ];
  const [isHidden, setIsHidden] = useState(true);
  function handleIsHidden() {
    setIsHidden(!isHidden);
  }
  return (
    <div className="flex flex-col justify-start gap-2 w-48">
      <Button
        onClick={handleIsHidden}
        variant={"secondary"}
        size={"icon"}
        className={cn(
          "mx-2 md:mx-4 bg-transparent hover:bg-transparent hover:scale-110",
        )}
      >
        <SquareChevronUp
          width={"16"}
          height={"16"}
          className={cn(isHidden ? "block" : "hidden")}
        />
        <SquareChevronDown
          width={"16"}
          height={"16"}
          className={cn(isHidden ? "hidden" : "block")}
        />
      </Button>
      {players_list(players, isHidden)}
    </div>
  );
}
