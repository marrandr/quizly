"use client"
import { cn } from "cn/vite";
import NavLeftHeader from "./nav_left_header";
import NavLeftPlayers from "./nav_left_players";

export default function NavLeft() {
  return (
    <div className="flex flex-col gap-4">
      <NavLeftHeader />
      <NavLeftPlayers />
    </div>
  );
}
