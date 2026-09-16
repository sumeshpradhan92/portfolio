import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "../components/SiteNav";
import { Polaroid } from "../components/Polaroid";
import { StickyNote } from "../components/StickyNote";
import { WashiTape } from "../components/WashiTape";
import {
  Cursor,
  Lightning,
  Sparkle,
  Code,
  Layout,
  ArrowUpRight,
  Heart,
  Check,
} from "../components/icons";

export const metadata: Metadata = {
  title: "About — Sumesh | Design Engineer & Creative Technologist",
  description:
    "Learn about Sumesh's background, design engineering philosophy, technical toolkit, and career milestones building tactile interfaces and design systems.",
  openGraph: {
    title: "About Sumesh — Design Engineer",
    description: "I bridge the gap between static design and high-performance frontend code.",
    url: "https://sumeshbuilds.me/about",
  },
};

const timeline = [
  {
    year: "2024 - Present",
    role: "Lead Design Engineer",
    company: "Independent Studio & Advisory",
    description:
      "Designing and building high-conversion marketing sites, micro-apps, and full design systems for seed-to-series-B startups.",
  },
  {
    year: "2022 - 2024",
    role: "Senior Frontend Engineer & UI Specialist",
    company: "Veloce Digital",
    description:
      "Led the frontend overhaul of cloud transit dashboards and developer tools. Standardized 50+ shared Radix/Tailwind components.",
  },
  {
    year: "2020 - 2022",
    role: "Product Designer & Prototyper",
    company: "Studio Mono",
    description:
      "Crafted tactile mobile interactions, user research prototypes, and brand identities for consumer fintech and lifestyle clients.",
  },
];

const toolkit = [
  {
    category: "Design & Systems",
    items: ["Figma", "Design Tokens", "Typography Hierarchy", "Design Systems", "Motion Curves", "Accessibility (a11y)"],
  },
  {
    category: "Frontend Engineering",
    items: ["React 19", "Next.js (App Router)", "TypeScript", "Tailwind CSS v4", "Motion / GSAP", "Radix UI Primitives"],
  },
  {
    category: "Backend & Platform",
    items: ["Node.js", "PostgreSQL", "Supabase", "Vercel", "Turbopack", "Git Workflows"],
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <SiteNav />

      <main className="mx-auto w-full max-w-6xl px-4 py-12 md:py-20">
        {/* Page Header */}
        <div className="text-center">
          <span className="font-handwritten text-2xl font-bold text-amber-600 dark:text-amber-400">
            the backstory ✦
          </span>
          <h1 className="mt-1 font-pixel text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            ABOUT ME
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-handwritten text-2xl sm:text-3xl text-zinc-600 dark:text-zinc-300">
            Bridging the gap between static design visions and resilient production code.
          </p>
        </div>

        {/* Hero Scrapbook Section */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 items-center">
          {/* Left Column: Photos */}
          <div className="lg:col-span-5 flex flex-col items-center gap-6">
            <Polaroid
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
              alt="Portrait of Sumesh"
              caption="sumesh / design engineer"
              subcaption="BUILDING DIGITAL CANVASES"
              rotate={-3}
              tapeColor="yellow"
              className="w-72 sm:w-80"
            />

            <StickyNote color="yellow" rotate={2} title="CURRENT STATUS">
              <p className="font-handwritten text-xl font-bold text-amber-950 dark:text-amber-200">
                🟢 Available for select client builds & full-time senior roles.
              </p>
            </StickyNote>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl border-2 border-[#DFD8C9] bg-[#F7F3EB] p-6 sm:p-10 shadow-xl dark:border-zinc-700/80 dark:bg-[#161822]">
              <WashiTape color="mint" rotate={-2} width="w-24" position="top-center" />

              <h2 className="font-pixel text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                MY PHILOSOPHY
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                <p>
                  I started my career frustrated by the traditional software handoff: designers
                  crafting static rectangles in Figma that get compromised or rebuilt awkwardly in
                  code.
                </p>
                <p>
                  I decided that the only way to build truly extraordinary digital products was to
                  master both craft and engineering. Today, I write high-performance TypeScript and
                  craft fluid 60fps animations with the same meticulous attention to typography,
                  spacing, and micro-interactions.
                </p>
                <p className="font-handwritten text-2xl text-amber-900 dark:text-amber-200">
                  &ldquo;Software shouldn&apos;t just function — it should have texture, character, and rhythm.&rdquo;
                </p>
              </div>

              {/* Core Principles */}
              <div className="mt-8 border-t border-black/10 pt-6 dark:border-white/10">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  CORE PRINCIPLES
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-2 rounded-xl bg-white/80 p-3 shadow-sm dark:bg-zinc-800/80">
                    <Check size={16} weight="bold" className="text-emerald-500" />
                    <span className="text-sm font-semibold">Sub-second load times</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white/80 p-3 shadow-sm dark:bg-zinc-800/80">
                    <Check size={16} weight="bold" className="text-emerald-500" />
                    <span className="text-sm font-semibold">Tactile 60fps motion</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white/80 p-3 shadow-sm dark:bg-zinc-800/80">
                    <Check size={16} weight="bold" className="text-emerald-500" />
                    <span className="text-sm font-semibold">Keyboard accessible UI</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white/80 p-3 shadow-sm dark:bg-zinc-800/80">
                    <Check size={16} weight="bold" className="text-emerald-500" />
                    <span className="text-sm font-semibold">Zero unnecessary fluff</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Career Journey */}
        <div className="mt-20">
          <div className="text-center">
            <h2 className="font-pixel text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              EXPERIENCE & JOURNEY
            </h2>
            <p className="mt-1 font-mono text-xs uppercase text-zinc-500">
              TIMELINE_LOG.TXT
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {timeline.map((item, idx) => (
              <div
                key={item.year}
                className="relative rounded-2xl border-2 border-[#DFD8C9] bg-[#F7F3EB] p-6 sm:p-8 shadow-sm transition-transform hover:-translate-y-1 dark:border-zinc-700/80 dark:bg-[#161822]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 dark:border-white/10">
                  <div>
                    <span className="inline-block rounded bg-[#FFE873] px-2.5 py-0.5 font-mono text-xs font-bold text-amber-950 dark:bg-amber-400 dark:text-zinc-950">
                      {item.year}
                    </span>
                    <h3 className="mt-2 font-pixel text-xl sm:text-2xl font-bold">
                      {item.role}
                    </h3>
                  </div>
                  <span className="font-mono text-sm font-bold text-zinc-600 dark:text-zinc-400">
                    @ {item.company}
                  </span>
                </div>
                <p className="mt-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Toolkit Section */}
        <div className="mt-20">
          <div className="text-center">
            <h2 className="font-pixel text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              TECHNICAL TOOLKIT
            </h2>
            <p className="mt-1 font-mono text-xs uppercase text-zinc-500">
              STACK & WEAPONS OF CHOICE
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {toolkit.map((col, idx) => (
              <div
                key={col.category}
                className="rounded-2xl border-2 border-[#DFD8C9] bg-[#F7F3EB] p-6 shadow-sm dark:border-zinc-700/80 dark:bg-[#161822]"
              >
                <h3 className="font-pixel text-lg font-bold text-zinc-950 dark:text-zinc-50">
                  {col.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {col.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-black/10 bg-white/90 px-3 py-1 font-mono text-xs font-semibold text-zinc-800 dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-zinc-950 px-8 font-mono text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-transform hover:scale-105 active:scale-95 dark:bg-zinc-100 dark:text-zinc-950"
          >
            LET&apos;S WORK TOGETHER
            <ArrowUpRight size={16} weight="bold" />
          </Link>
        </div>
      </main>
    </div>
  );
}
