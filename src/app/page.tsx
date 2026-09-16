"use client";

import React from "react";
import Link from "next/link";
import { SiteNav } from "./components/SiteNav";
import { DevLogo } from "./components/DevLogo";
import { HeroSection } from "./components/HeroSection";
import { PlaygroundMoodboard } from "./components/PlaygroundMoodboard";
import { AboutScrapbook } from "./components/AboutScrapbook";
import { CaseStudies } from "./components/CaseStudies";
import { TrustedBy } from "./components/TrustedBy";
import { InteractiveContact } from "./components/InteractiveContact";

export default function Home() {
  return (
    <div id="top" className="min-h-screen">
      {/* Top Retro Toolbar Navigation */}
      <SiteNav />

      {/* Main Content Sections */}
      <main className="relative flex flex-col">
        {/* 1. Hero Section ("ROBIN / SUMESH - WEBSITES WITH A PULSE") */}
        <HeroSection />

        {/* 2. "JUST FOR FUN / PLAYGROUND" Canvas Moodboard */}
        <PlaygroundMoodboard />

        {/* 3. "WHAT'S UP / ABOUT" Scrapbook */}
        <AboutScrapbook />

        {/* 4. "FEATURED WORKS" Folder Tabbed Case Studies */}
        <CaseStudies />

        {/* 5. "TRUSTED BY" Client Pill Badges */}
        <TrustedBy />

        {/* 6. "LET'S TALK / CONTACT" Interactive Section */}
        <InteractiveContact />
      </main>

      {/* Footer with Notebook Stamp & Quick Links */}
      <footer className="mt-16 border-t border-[#E2DED5] bg-[#F7F5F0]/80 py-12 dark:border-zinc-800/80 dark:bg-[#0D0F14]/80">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-6 px-4">
          <div className="flex items-center gap-3">
            <DevLogo className="h-7 w-7" />
            <span className="rounded-md border border-zinc-950 bg-[#FFE873] px-2.5 py-1 font-pixel text-xs font-bold text-zinc-950 dark:border-white dark:bg-amber-400">
              SUMESHBUILDS.ME
            </span>
            <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
              Designed & coded with craft, code, and care.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-600 dark:text-zinc-400">
            <a href="#top" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
              BACK TO TOP ↑
            </a>
            <span>•</span>
            <Link href="/about" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
              ABOUT
            </Link>
            <span>•</span>
            <Link href="/work" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
              WORKS
            </Link>
            <span>•</span>
            <Link href="/playground" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
              PLAYGROUND
            </Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
              CONTACT
            </Link>
          </div>

          <p className="font-handwritten text-xl text-zinc-500 dark:text-zinc-400">
            © 2026 Sumesh — All rights reserved ✨
          </p>
        </div>
      </footer>
    </div>
  );
}
