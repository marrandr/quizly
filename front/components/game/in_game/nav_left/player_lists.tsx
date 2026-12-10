import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";

export default function PlayersLists() {
  const icons = {
    menu: "/game/assets/icons/menu.svg",
    sound_off: "/game/assets/icons/sound_off.svg",
    sound_one: "/game/assets/icons/sound_one.svg",
  };

  const [soundIcon, setSoundIcon] = useState(icons.sound_one);
  const [isSoundOne, setIsSoindOne] = useState(true);
  function handleSoundOne() {
    setIsSoindOne(!isSoundOne);
    if (isSoundOne) setSoundIcon(icons.sound_one);
    else setSoundIcon(icons.sound_off);
  }
  return (
    <div className="grid grid-cols-2 grid-rows-1 py-4 w-fit gap-2 mx-4">
      <Button
        variant={"secondary"}
        size={"icon-lg"}
        className="min-h-11 min-w-11 bg-transparent hover:bg-transparent hover:scale-105"
      >
        <Image
          src={icons.menu}
          alt="menu in game icon"
          width={"32"}
          height={"32"}
          style={{ objectFit: "contain" }}
        />
      </Button>
      <Button
        onClick={handleSoundOne}
        variant={"secondary"}
        size={"icon-lg"}
        className="min-h-11 min-w-11 bg-transparent hover:bg-transparent hover:scale-105"
      >
        <div>
          <Image
            src={soundIcon}
            alt="sound in game icon"
            width={"26"}
            height={"18"}
            style={{ objectFit: "contain" }}
          />
        </div>
      </Button>
    </div>
  );
}
