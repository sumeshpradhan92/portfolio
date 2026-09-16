"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkle } from "./icons";
import { WashiTape } from "./WashiTape";

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("sumesh@devance.in");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative mx-auto flex min-h-[calc(100dvh-3.5rem)] w-full max-w-7xl flex-col items-center justify-center overflow-x-hidden px-3 sm:px-4 py-10 sm:py-16 md:py-20 text-center">
      {/* Top Connected Badges / Pipeline */}
      <div className="relative mb-6 flex flex-wrap items-center justify-center gap-1.5 sm:gap-3">
        {/* Main Focus Pill */}
        <div className="rounded-md border border-emerald-300 bg-[#D1FAE5] px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-emerald-900 shadow-sm dark:border-emerald-700 dark:bg-emerald-950 dark:text-emerald-200">
          WEB DESIGN
        </div>

        {/* Dotted Connector */}
        <span className="hidden h-px w-4 sm:w-6 border-t-2 border-dashed border-zinc-400 dark:border-zinc-600 sm:inline-block" />

        {/* Byline Pill */}
        <div className="rounded-md border border-orange-200 bg-[#FFEDD5] px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-orange-950 shadow-sm dark:border-orange-800 dark:bg-orange-950 dark:text-orange-200">
          BY SUMESH V2
        </div>

        {/* Dotted Connector */}
        <span className="hidden h-px w-4 sm:w-6 border-t-2 border-dashed border-zinc-400 dark:border-zinc-600 sm:inline-block" />

        {/* About Badge */}
        <div className="rounded-md border border-purple-200 bg-[#EDE9FE] px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-purple-950 shadow-sm dark:border-purple-800 dark:bg-purple-950 dark:text-purple-200">
          AI AUTOMATION
        </div>
      </div>

      {/* Main Pixel Title with Floating Stickers & Tapes */}
      <div className="relative my-2 sm:my-4 inline-block max-w-full">
        {/* Yellow Tape Tag on Top-Left */}
        <div className="absolute -top-5 -left-2 sm:-top-6 sm:-left-6 z-20 rotate-[-8deg] rounded bg-[#FEF08A] px-2 py-0.5 font-handwritten text-sm sm:text-base font-bold text-amber-950 shadow-sm border border-amber-300 dark:bg-amber-400 dark:text-zinc-950">
          Select Topics ✦
        </div>

        {/* Stage Badge on Bottom-Right */}
        <div className="absolute -bottom-3 -right-2 sm:-bottom-4 sm:-right-4 z-20 rotate-[6deg] rounded bg-[#BBF7D0] px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold text-emerald-950 shadow-sm border border-emerald-300 dark:bg-emerald-400 dark:text-zinc-950">
          Stage: 1.0
        </div>

        {/* Floating Left Avatar Sticker (Desktop & Tablet) */}
        <div className="absolute -left-12 md:-left-20 top-1/2 -translate-y-1/2 hidden md:block z-10">
          <div className="relative rotate-[-12deg] transition-transform duration-300 hover:scale-110 hover:rotate-0">
            <WashiTape color="frosted" rotate={-20} width="w-10" position="top-center" />
            <div className="h-14 w-14 md:h-16 md:w-16 overflow-hidden rounded-full border-2 border-white bg-amber-100 p-0.5 shadow-lg ring-1 ring-black/10">
              <Image
                src="/images/1781936092724.png"
                alt="Sumesh avatar sticker"
                width={80}
                height={80}
                className="h-full w-full rounded-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Floating Right Avatar / Badge */}
        <div className="absolute -right-12 md:-right-20 top-1/2 -translate-y-1/2 hidden md:block z-10">
          <div className="relative rotate-[14deg] transition-transform duration-300 hover:scale-110 hover:rotate-0">
            <WashiTape color="yellow" rotate={15} width="w-10" position="top-center" />
            <div className="h-14 w-14 md:h-16 md:w-16 overflow-hidden rounded-full border-2 border-white bg-blue-100 p-0.5 shadow-lg ring-1 ring-black/10">
              <Image
                src="/images/WhatsApp Image 2026-09-16 at 10.31.34 PM.jpeg"
                alt="Sumesh smiling portrait sticker"
                width={80}
                height={80}
                className="h-full w-full rounded-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Responsive Scaled Pixel Name */}
        <h1 className="font-pixel text-4xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tight text-zinc-950 dark:text-zinc-50 select-none py-1">
          SUMESH
        </h1>
      </div>

      {/* Hero Subtitle Statement with Icons */}
      <div className="mt-4 sm:mt-6 max-w-2xl px-2">
        <p className="text-lg sm:text-2xl md:text-3xl font-medium tracking-tight text-zinc-800 dark:text-zinc-200 leading-snug">
          I design software that{" "}
          <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping opacity-75" />
            gets out of your way
          </span>
          <span className="ml-1.5 inline-block text-rose-500">🌸</span>
        </p>
        <p className="mt-2.5 font-handwritten text-xl sm:text-2xl md:text-3xl text-zinc-600 dark:text-zinc-300">
          crafted with code, tactile interactions, and zero unnecessary fluff.
        </p>
      </div>

      {/* CTA Pill Buttons & Quick Actions */}
      <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 w-full max-w-md sm:max-w-none">
        <Link
          href="/contact"
          className="inline-flex h-11 sm:h-12 items-center gap-2 rounded-full bg-zinc-950 px-5 sm:px-7 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 dark:bg-zinc-100 dark:text-zinc-950"
        >
          CONTACT ME
          <ArrowUpRight size={15} weight="bold" />
        </Link>

        <Link
          href="/work"
          className="inline-flex h-11 sm:h-12 items-center gap-2 rounded-full border-2 border-zinc-900 bg-white px-5 sm:px-7 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-900 shadow-sm transition-transform duration-200 hover:bg-zinc-50 hover:scale-105 active:scale-95 dark:border-zinc-100 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
        >
          EXPLORE WORKS
          <ArrowDown size={15} weight="bold" />
        </Link>

        <button
          onClick={handleCopyEmail}
          className="inline-flex h-11 sm:h-12 items-center gap-1.5 rounded-full border border-dashed border-zinc-400 bg-[#FEF08A]/70 px-4 sm:px-5 font-mono text-xs font-semibold text-amber-950 hover:bg-[#FEF08A] transition-colors dark:bg-amber-400 dark:text-zinc-950 dark:border-amber-500"
          title="Click to copy email address"
        >
          <span>{copied ? "COPIED! ✨" : "sumesh@devance.in"}</span>
        </button>
      </div>

      {/* Bottom Floating Doodles */}
      <div className="mt-8 sm:mt-12 flex items-center gap-2 font-handwritten text-base sm:text-lg text-zinc-500 dark:text-zinc-400">
        <span>scroll down for playground & case studies</span>
        <span className="animate-bounce">↓</span>
      </div>
    </section>
  );
}
