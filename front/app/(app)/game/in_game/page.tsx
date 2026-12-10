// app/jeu/page.jsx
import Content from "@/components/game/in_game/content/content";
import NavLeft from "@/components/game/in_game/nav_left/nav_left";
import NavLeftHeader from "@/components/game/in_game/nav_left/nav_left_header";
import NavRight from "@/components/game/in_game/nav_right/nav_right";

export default function In_game() {
  return (
    <div className="relative mx-auto h-[min(78dvh,768px)] min-h-105 w-full max-w-5xl overflow-hidden @container-size">
      <Content />
      <div className="pointer-events-none relative z-10 flex h-full w-full flex-col">
        <div className="pointer-events-auto">
          <NavLeftHeader />
        </div>
        <div className="grid min-h-0 flex-1 w-full grid-cols-[48px_1fr_80px]">
          <div className="pointer-events-auto">
            <NavLeft />
          </div>
          <div />
          <div className="pointer-events-auto">
            <NavRight />
          </div>
        </div>
      </div>
    </div>
  );
}
