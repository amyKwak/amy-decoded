import type { Metadata } from "next";
import { GodsPlanNav } from "../_components/GodsPlanNav";
import { EquationTrafficLight } from "./_components/EquationTrafficLight";

export const metadata: Metadata = {
  title: "Equation Traffic Light",
  description:
    "Hide a nine-cell equation, then crack your rival's from the green, sunlight and red lights on every guess.",
};

export default function EquationTrafficLightPage() {
  return (
    <>
      <GodsPlanNav />
      <main className="tablet:px-10 mx-auto w-full max-w-300 flex-1 px-4 pt-4 pb-16 lg:pb-8">
        <EquationTrafficLight />
      </main>
    </>
  );
}
