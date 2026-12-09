import { cn } from "cn";
export default function NavLeftPlayers() {
  const players = [
    {
      id: "0",
      name: "hfandres",
      avatar: "/game/assets/icons/avatar_default.svg",
    },
    {
      id: "2",
      name: "hfandres",
      avatar: "/game/assets/icons/avatar_default.svg",
    },
    {
      id: "2",
      name: "hfandres",
      avatar: "/game/assets/icons/avatar_default.svg",
    },
    {
      id: "2",
      name: "hfandres",
      avatar: "/game/assets/icons/avatar_default.svg",
    },
  ];

  function players_list() {
    const playersList = players.map((player) => {
      return (
        <div key={player.id}>
          <div
            style={{backgroundImage: "url('/game/assets/panels/blue_panel.svg')"}}
            className={cn(
              "flex flex-row gap-1 mx-4 bg-cover bg-no-repeat w-43 h-8"
            )}>
            <span
              style={{ backgroundImage: `url('${player.avatar}')` }}
              className={cn("bg-cover bg-no-repeat w-7 h-7")}
              />
            <div>{player.name}</div>
          </div>
        </div>
      );
    });
    return playersList;
  }
  return (
    <div className="flex flex-col justify-start gap-4">{players_list()}</div>
  );
}
