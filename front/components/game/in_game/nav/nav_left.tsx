"use client"
import NavLeftHeader from "./nav_left_header";
import NavLeftPlayers from "./nav_left_players";

export default function NavLeft() {
  return (
    <div className="flex flex-col">
      <NavLeftHeader />
      <NavLeftPlayers />
    </div>
  );
}
