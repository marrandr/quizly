import { cn } from "cn";
import { Button } from "@/components/ui/button";
import {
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

function players_list(players: Player[], isHidden: boolean) {
  const playersList = players.map((player) => {
    return (
      <div key={player.id} className={cn("px-4")}>
        <div
          style={{
            backgroundImage: "url('/game/assets/panels/blue_panel.svg')",
          }}
          className={cn(
            "flex flex-row mt-2 gap-2 bg-contain bg-no-repeat w-40 h-10 items-center",
          )}
        >
          <span
            style={{ backgroundImage: `url('${player.avatar}')` }}
            className={cn("ml-2 mb-2 bg-cover bg-no-repeat w-6 h-6")}
          />
          <div className={cn("flex flex-col space-y-0.5")}>
            <p className={cn("-mt-5 font-extrabold")}>{player.name}</p>
            <p
              className={cn(
                "-my-2 text-sm font-bold text-yellow-300",
              )}
            >
              {player.score}
            </p>
          </div>
        </div>
      </div>
    );
  });
  return (
    <div className={cn(
      "ml-4 p-2.5 grid grid-cols-1 grid-rows-1 justify-items-center h-50 w-50 bg-[url('/game/assets/cards/card1.svg')] bg-contain bg-no-repeat bg-center",
      isHidden ? "hidden" : "block",
    )}>
      <ScrollArea
            className={cn(
              "h-45 w-50 justify-self-center",
            )}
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
    <div>
      <Button
        onClick={handleIsHidden}
        variant={"secondary"}
        size={"icon"}
        className={cn(
          "ml-2 md:mx-4 bg-transparent hover:bg-transparent hover:scale-110",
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
