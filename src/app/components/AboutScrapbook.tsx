"use client";

import React, { useState } from "react";
import { Polaroid } from "./Polaroid";
import { StickyNote } from "./StickyNote";
import { WashiTape } from "./WashiTape";
import {
  Cursor,
  Lightning,
  Sparkle,
  Code,
  Layout,
  ArrowRight,
} from "./icons";

const skills = [
  {
    name: "Website Development",
    color: "bg-[#FEF08A] text-amber-950 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700/60",
    icon: Cursor,
  },
  {
    name: "Ai automation ",
    color: "bg-[#BBF7D0] text-emerald-950 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-700/60",
    icon: Lightning,
  },
  {
    name: "n8n . Make",
    color: "bg-[#FECDD3] text-rose-950 border-rose-300 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-700/60",
    icon: Sparkle,
  },
  {
    name: "Leads Generation",
    color: "bg-[#BAE6FD] text-sky-950 border-sky-300 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-700/60",
    icon: Layout,
  },
  {
    name: "Full-Stack Dev",
    color: "bg-[#DDD6FE] text-purple-950 border-purple-300 dark:bg-purple-950/60 dark:text-purple-200 dark:border-purple-700/60",
    icon: Code,
  },
];

const folderTabs = [
  {
    id: "bio",
    label: "BIO",
    title: "The Backstory",
    content:
      "I've been learning tech for 4 years now, coding for 2, and diving deep into AI more recently. Right now I'm building Spampilot, an AI tool that checks email deliverability, fixes DKIM issues, and solves the problems that get your emails stuck in spam. Along the way I've worked on school projects and startup projects, picking up real-world experience wherever I could get it.",
  },
  {
    id: "philosophy",
    label: "PHILOSOPHY",
    title: "How I Work",
    content:
      "When I'm building something I actually care about, I lose track of time completely. No clock-watching, no forcing it — just staying in it until the thing works the way it should. That's how I approach every project: less about hitting hours, more about getting it right.",
  },
  {
    id: "toolkit",
    label: "TOOLKIT",
    title: "Primary Stack",
    content:
      "Next.js, TypeScript, Tailwind CSS, Supabase, n8n, Make — plus AI-focused work like RAG pipelines and fine-tuning. Always adding more to the stack as the AI space moves.",
  },
];

export function AboutScrapbook() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="about" className="scroll-mt-16 py-10 sm:py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-4">
        {/* Top Speech Bubble Badge */}
        <div className="flex justify-center mb-6">
          <div className="relative inline-block rounded-2xl border border-black/10 bg-white px-3.5 py-1.5 shadow-sm dark:border-white/10 dark:bg-zinc-900">
            <WashiTape color="frosted" rotate={-4} width="w-12" position="top-center" />
            <span className="font-handwritten text-lg sm:text-xl font-bold text-zinc-800 dark:text-zinc-200">
              what&apos;s up! 👋
            </span>
          </div>
        </div>

        {/* Two-Column Scrapbook Grid */}
        <div className="grid gap-8 lg:gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Polaroid & Narrative */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6">
              {/* Main Polaroid Portrait */}
              <Polaroid
                src="/images/WhatsApp Image 2026-09-16 at 10.29.32 PM.jpeg"
                alt="Sumesh portrait in outdoor sunlight"
                caption="sumesh / 2026"
                subcaption="BUILDING DIGITAL WORLDS"
                rotate={-3}
                tapeColor="yellow"
                tapePosition="both-top"
                className="w-60 sm:w-72 max-w-full"
              />

              {/* Mini Studio / Workspace Polaroid */}
              <Polaroid
                src="/images/WhatsApp Image 2026-09-16 at 10.31.35 PM.jpeg"
                alt="Laptop coding desk setup"
                caption="the desk setup ⚡"
                subcaption="LAPTOP + VS CODE"
                rotate={4}
                tapeColor="pink"
                tapePosition="top-center"
                aspectRatio="square"
                className="hidden sm:inline-block w-40 sm:w-44"
              />
            </div>

            {/* Conversational Bio Note */}
            <div className="mt-6 sm:mt-8 max-w-xl px-1">
              <p className="font-handwritten text-xl sm:text-2xl md:text-3xl leading-snug text-zinc-900 dark:text-zinc-100">
                Student developer and aspiring entrepreneur from Odisha, India. 
                I’m passionate about software development, AI, SaaS, and building practical solutions.
                 I enjoy learning new technologies, solving problems, and turning ideas into working products.
                  I’m currently seeking opportunities to grow, contribute, and gain real-world industry experience.

              </p>
            </div>

            {/* Skill Pills Matrix */}
            <div className="mt-6 sm:mt-8 flex flex-wrap gap-2 justify-center lg:justify-start">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] sm:text-xs font-bold shadow-sm transition-transform duration-200 hover:scale-105 ${skill.color}`}
                >
                  <skill.icon size={14} weight="bold" />
                  <span>{skill.name}</span>
                </div>
              ))}
              <div className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-3 py-1.5 text-xs font-bold text-white dark:bg-zinc-100 dark:text-zinc-950">
                <ArrowRight size={13} weight="bold" />
              </div>
            </div>
          </div>

          {/* Right Column: Tabbed Manila Folder "ABOUT" Dossier */}
          <div className="lg:col-span-6 w-full">
            <div className="relative rounded-2xl sm:rounded-3xl border-2 border-[#DFD8C9] bg-[#F7F3EB] p-5 sm:p-8 shadow-xl dark:border-zinc-700/80 dark:bg-[#161822]">
              {/* Folder Tabs (BIO / PHILOSOPHY / TOOLKIT) */}
              <div className="flex gap-1.5 overflow-x-auto pb-3 border-b border-black/10 dark:border-white/10">
                {folderTabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(idx)}
                    className={`shrink-0 rounded-t-lg border-t border-l border-r px-3.5 py-1.5 font-pixel text-xs transition-all ${
                      activeTab === idx
                        ? "bg-[#FFE873] font-bold text-zinc-950 shadow-sm dark:bg-[#FDE047] dark:text-zinc-950"
                        : "bg-white/60 text-zinc-600 hover:bg-white dark:bg-zinc-800/60 dark:text-zinc-400 dark:hover:bg-zinc-800"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Title Header */}
              <div className="mt-5 flex items-center justify-between">
                <h3 className="font-pixel text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  ABOUT
                </h3>
                <span className="font-mono text-xs text-zinc-500">
                  DOC_REF: #0{activeTab + 1}
                </span>
              </div>

              {/* Tab Content */}
              <div className="mt-3">
                <h4 className="font-mono text-xs sm:text-sm font-bold uppercase text-zinc-700 dark:text-zinc-300">
                  {folderTabs[activeTab].title}
                </h4>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {folderTabs[activeTab].content}
                </p>
              </div>

              {/* Pinned Sticky Note inside folder */}
              <div className="mt-6 sm:mt-8">
                <StickyNote color="yellow" rotate={-1} tapeColor="yellow" title="CORE PRINCIPLE">
                  <p className="font-handwritten text-lg sm:text-xl font-bold text-amber-950 dark:text-amber-200">
                    &ldquo;The best design is the one that disappears into seamless utility,
                    yet still makes you smile.&rdquo;
                  </p>
                </StickyNote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
