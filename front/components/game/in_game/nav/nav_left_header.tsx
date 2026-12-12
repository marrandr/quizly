import Image from "next/image";

export default function NavLeftHeader() {
  const icons = {
    menu: "/game/assets/icons/menu.svg",
    sound_off: "/game/assets/icons/sound_off.svg",
  };
  return (
      <div className="grid grid-cols-2 grid-rows-1 py-4 w-28 gap-2 mx-4">
        <div className="w-8">
          <Image
            src={icons.menu}
            alt="menu in game icon"
            width={32}
            height={32}
            style={{objectFit: "contain"}}
          ></Image>
        </div>
        <div className="w-8">
          <div>
            <Image
              src={icons.sound_off}
             alt="sound in game icon"
              width={32}
              height={32}
              style={{objectFit: "contain"}}
            ></Image>
          </div>
        </div>
      </div>
  );
}
