import type { Metadata } from "next";
import { SiteNav } from "../components/SiteNav";
import { PlaygroundMoodboard } from "../components/PlaygroundMoodboard";

export const metadata: Metadata = {
  title: "Playground & Creative Lab — Sumesh",
  description:
    "An interactive digital sandbox of 3D experiments, retro computing demos, tactile UI components, and raw visual research.",
  openGraph: {
    title: "Playground & Creative Lab — Sumesh",
    description: "Interactive digital canvas with 3D experiments and tactile UI.",
    url: "https://sumeshbuilds.me/playground",
  },
};

export default function PlaygroundPage() {
  return (
    <div className="min-h-screen">
      <SiteNav />

      <main className="mx-auto w-full max-w-7xl px-4 py-12 md:py-16">
        {/* Playground Hero Banner */}
        <div className="text-center mb-8">
          <span className="font-handwritten text-2xl font-bold text-amber-600 dark:text-amber-400">
            digital sandbox ✦
          </span>
          <h1 className="mt-1 font-pixel text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            PLAYGROUND
          </h1>
          <p className="mx-auto mt-3 max-w-2xl font-handwritten text-2xl sm:text-3xl text-zinc-600 dark:text-zinc-300">
            Experiments in motion, 3D rendering, tactile computing, and playful web craft.
          </p>
        </div>

        {/* Embedded Interactive Canvas */}
        <PlaygroundMoodboard />
      </main>
    </div>
  );
}
