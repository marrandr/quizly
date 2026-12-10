// app/jeu/page.jsx
import NavLeft from "@/components/game/in_game/nav/nav_left";
import { cn } from "cn/vite";

export default function In_game() {
  return (
    <div className="mx-auto h-full w-full max-w-5xl bg-[url('/game/assets/background.svg')] bg-cover bg-no-repeat bg-center">
        <NavLeft />
    </div>
  );
}
