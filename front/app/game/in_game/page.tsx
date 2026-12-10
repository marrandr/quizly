import Content from "@/components/game/in_game/content/content";
import NavLeft from "@/components/game/in_game/nav_left/nav_left";
import NavLeftHeader from "@/components/game/in_game/nav_left/nav_left_header";
import NavRight from "@/components/game/in_game/nav_right/nav_right";

export default function InGame() {
  return (
    <div className="fixed inset-0 isolate overflow-hidden">
      <Content />
      <div className="pointer-events-none relative flex h-full w-full flex-col gap-2 p-4">
        <div className="pointer-events-auto flex w-full items-start justify-between">
          <NavLeftHeader />
        </div>
        <div className="flex min-h-0 flex-1 items-start justify-between gap-4">
          <div className="pointer-events-auto">
            <NavLeft />
          </div>
          <div className="pointer-events-auto">
            <NavRight />
          </div>
        </div>
      </div>
    </div>
  );
}
