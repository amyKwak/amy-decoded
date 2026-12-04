import type { Metadata } from "next";
import { GameLobby } from "./_components/GameLobby";
import { GodsPlanLogo } from "./_components/GodsPlanLogo";

export const metadata: Metadata = {
  title: { absolute: "God's Plan" },
  description:
    "Games of wit, played with grace. Logic and strategy games inspired by reality game shows, built to play with friends.",
};

export default function GodsPlanPage() {
  return (
    <main className="tablet:px-10 mx-auto w-full max-w-300 flex-1 px-4 pt-8 pb-16">
      <h1 className="pb-5">
        <GodsPlanLogo />
      </h1>
      <GameLobby />
    </main>
  );
}
