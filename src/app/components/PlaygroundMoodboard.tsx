"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Polaroid } from "./Polaroid";
import { StickyNote } from "./StickyNote";
import { WashiTape } from "./WashiTape";
import { Plus, Minus, ArrowsCounterClockwise, GridFour, Sparkle, Heart } from "./icons";

const macMessages = [
  "hello world",
  "good design is invisible",
  "ship fast & iterate",
  "craft in every pixel",
  "make it tactile",
];

export function PlaygroundMoodboard() {
  const [macIndex, setMacIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showGrid, setShowGrid] = useState(true);
  const [stickerLiked, setStickerLiked] = useState(false);

  const nextMacMessage = () => {
    setMacIndex((prev) => (prev + 1) % macMessages.length);
  };

  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 0.1, 1.3));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 0.1, 0.8));
  const handleResetZoom = () => setZoomLevel(1);

  return (
    <section id="playground" className="scroll-mt-16 py-10 sm:py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-4">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8 flex flex-col items-center text-center">
          <span className="font-handwritten text-xl sm:text-2xl font-bold text-amber-600 dark:text-amber-400">
            inspire! ✨
          </span>
          <h2 className="mt-1 font-pixel text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            JUST FOR FUN
          </h2>
          <p className="mt-2 max-w-md font-mono text-[11px] sm:text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            A digital sandbox of 3D experiments, visual research, and raw ideas.
          </p>
        </div>

        {/* Mobile View: Responsive Tactile Stream (< md) */}
        <div className="md:hidden space-y-6">
          {/* Mobile Macintosh Computer */}
          <div className="relative mx-auto w-full max-w-sm rounded-2xl border-2 border-[#D1D5DB] bg-[#E5E7EB] p-4 shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
            <WashiTape color="mint" rotate={-4} position="top-center" width="w-20" />
            <div
              onClick={nextMacMessage}
              className="cursor-pointer rounded-lg border-2 border-zinc-800 bg-[#C2C9BA] p-4 text-center shadow-inner dark:border-zinc-950 dark:bg-[#34495e]"
            >
              <p className="font-mono text-[10px] text-zinc-600 dark:text-zinc-300">
                TAP SCREEN TO TOGGLE ↵
              </p>
              <div className="my-4 min-h-[2.5rem] flex items-center justify-center">
                <p className="font-pixel text-base text-zinc-900 dark:text-zinc-100">
                  {macMessages[macIndex]}
                </p>
              </div>
              <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500">
                <span>Macintosh 128k</span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between px-2">
              <div className="h-1 w-16 rounded-full bg-zinc-600" />
              <div className="h-2 w-2 rounded-full bg-zinc-400" />
            </div>
          </div>

          {/* Mobile Polaroids & Sticky Notes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center justify-items-center pt-2">
            <Polaroid
              src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80"
              alt="Silhouettes in golden light"
              caption="golden hour vibes"
              subcaption="IMG_2026.RAW"
              rotate={-2}
              tapeColor="pink"
              className="w-64 max-w-full"
            />

            <StickyNote color="blue" rotate={2} tapeColor="blue" className="w-64 max-w-full">
              <p className="font-handwritten text-xl font-bold">hello world!</p>
              <p className="font-mono text-xs text-sky-900 dark:text-sky-200">tactile canvas & creative experiments</p>
            </StickyNote>

            <Polaroid
              src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80"
              alt="Colorful 3D shapes & keyboard setup"
              caption="clay & tactile"
              subcaption="RENDER_FINAL.PNG"
              rotate={2}
              tapeColor="mint"
              aspectRatio="landscape"
              className="w-64 max-w-full"
            />

            <StickyNote color="yellow" rotate={-2} tapeColor="yellow" className="w-64 max-w-full">
              <p className="font-handwritten text-xl font-bold">next time:</p>
              <p className="font-mono text-xs text-amber-900 dark:text-amber-200">build a mini generative synthesizer</p>
            </StickyNote>

            <Polaroid
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80"
              alt="Retro tech gadget setup"
              caption="what is this"
              subcaption="PROTOTYPE V1"
              rotate={-3}
              tapeColor="peach"
              className="w-64 max-w-full"
            />
          </div>
        </div>

        {/* Desktop View: Full Scrapbook Canvas (>= md) */}
        <div
          className={`hidden md:block relative min-h-[680px] lg:min-h-[720px] w-full overflow-hidden rounded-3xl border-2 border-[#E2DED5] bg-[#F7F5F0] p-6 md:p-12 shadow-xl dark:border-zinc-800 dark:bg-[#14161D] ${
            showGrid ? "paper-grid" : "paper-clean"
          }`}
        >
          {/* Canvas Top Bar Details */}
          <div className="absolute top-4 left-6 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
            <span className="ml-2 font-mono text-[11px] font-bold text-zinc-400">
              BOARD_01.CANVAS [ZOOM: {Math.round(zoomLevel * 100)}%]
            </span>
          </div>

          {/* Canvas Items Layout */}
          <div
            className="relative mx-auto h-full w-full max-w-6xl transition-transform duration-300 ease-out"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            {/* 1. Retro Macintosh Computer Card */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 z-20 w-64 sm:w-72">
              <div className="relative rounded-2xl border-4 border-[#D1D5DB] bg-[#E5E7EB] p-4 shadow-2xl dark:border-zinc-700 dark:bg-zinc-800">
                <WashiTape color="mint" rotate={-8} position="top-center" width="w-20" />
                
                {/* Mac Screen */}
                <div
                  onClick={nextMacMessage}
                  className="cursor-pointer rounded-lg border-4 border-zinc-800 bg-[#C2C9BA] p-4 text-center shadow-inner transition-transform hover:scale-[1.02] dark:border-zinc-950 dark:bg-[#34495e]"
                >
                  <p className="font-mono text-[10px] text-zinc-600 dark:text-zinc-300">
                    CLICK TO TOGGLE ↵
                  </p>
                  <div className="my-6 min-h-[3rem] flex items-center justify-center">
                    <p className="font-pixel text-lg sm:text-xl text-zinc-900 dark:text-zinc-100">
                      {macMessages[macIndex]}
                    </p>
                  </div>
                  <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500">
                    <span>Macintosh 128k</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                  </div>
                </div>

                {/* Floppy Drive Slot */}
                <div className="mt-3 flex items-center justify-between px-2">
                  <div className="h-1 w-20 rounded-full bg-zinc-600" />
                  <div className="h-2 w-2 rounded-full bg-zinc-400" />
                </div>
              </div>
            </div>

            {/* 2. Top-Left Polaroid */}
            <div className="absolute top-8 left-2 sm:left-6 z-10 w-44 sm:w-56">
              <Polaroid
                src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80"
                alt="Silhouettes in golden light"
                caption="golden hour vibes"
                subcaption="IMG_2026.RAW"
                rotate={-6}
                tapeColor="pink"
                aspectRatio="portrait"
              />
            </div>

            {/* 3. Sticky Note: Hello World */}
            <div className="absolute top-10 left-[26%] hidden lg:block z-10 w-36">
              <StickyNote color="blue" rotate={-8} tapeColor="blue">
                <p className="font-handwritten text-xl font-bold">hello world!</p>
                <p className="font-mono text-[10px] text-sky-800 dark:text-sky-200">experiments in tactile canvas</p>
              </StickyNote>
            </div>

            {/* 4. Top-Right Polaroid */}
            <div className="absolute top-6 right-2 sm:right-6 z-10 w-44 sm:w-56">
              <Polaroid
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80"
                alt="Architectural arches and shadows"
                caption="next time"
                subcaption="SAN SEBASTIAN"
                rotate={8}
                tapeColor="yellow"
                aspectRatio="landscape"
              />
            </div>

            {/* 5. Sticky Note: Next Time */}
            <div className="absolute top-12 right-[25%] hidden lg:block z-10 w-36">
              <StickyNote color="yellow" rotate={5} tapeColor="yellow">
                <p className="font-handwritten text-xl font-bold">next time:</p>
                <p className="font-mono text-[10px] text-amber-900 dark:text-amber-200">mini generative synth</p>
              </StickyNote>
            </div>

            {/* 6. Bottom-Left Card: 3D Clay */}
            <div className="absolute bottom-12 left-4 sm:left-12 z-10 w-48 sm:w-60">
              <Polaroid
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
                alt="Abstract colorful 3D shapes"
                caption="101k Talk"
                subcaption="EXPERIMENT 04"
                rotate={-4}
                tapeColor="blue"
                aspectRatio="square"
              />
            </div>

            {/* 7. Bottom-Center: 3D Render & Clay Studio */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-52 sm:w-64">
              <Polaroid
                src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80"
                alt="Colorful 3D shapes & keyboard setup"
                caption="clay & tactile"
                subcaption="RENDER_FINAL.PNG"
                rotate={3}
                tapeColor="mint"
                aspectRatio="landscape"
              />
            </div>

            {/* 8. Bottom-Right: Modern Device */}
            <div className="absolute bottom-10 right-4 sm:right-12 z-10 w-48 sm:w-60">
              <Polaroid
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80"
                alt="Retro tech gadget setup"
                caption="what is this"
                subcaption="PROTOTYPE V1"
                rotate={-7}
                tapeColor="peach"
                aspectRatio="portrait"
              />
            </div>

            {/* 9. Floating Sticky Badge */}
            <div className="absolute bottom-32 right-[28%] hidden md:block z-20">
              <button
                onClick={() => setStickerLiked(!stickerLiked)}
                className={`flex items-center gap-1.5 rounded-full border-2 border-zinc-900 bg-white px-3.5 py-1.5 shadow-md transition-transform hover:scale-110 active:scale-90 dark:border-zinc-700 dark:bg-zinc-800 ${
                  stickerLiked ? "bg-rose-50 border-rose-500 text-rose-600 dark:bg-rose-950 dark:text-rose-300" : "text-zinc-800 dark:text-zinc-200"
                }`}
              >
                <Heart size={16} weight={stickerLiked ? "fill" : "bold"} />
                <span className="font-pixel text-[10px]">
                  {stickerLiked ? "FAVORITED!" : "STICKER"}
                </span>
              </button>
            </div>
          </div>

          {/* Canvas Floating Toolbar Widget */}
          <div className="absolute bottom-4 right-4 z-30 flex items-center gap-1 rounded-full border border-black/15 bg-white/90 p-1.5 shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-zinc-900/90">
            <button
              onClick={handleZoomIn}
              className="rounded-full p-1.5 text-zinc-700 hover:bg-black/5 active:scale-95 dark:text-zinc-300 dark:hover:bg-white/10"
              title="Zoom in"
              aria-label="Zoom in canvas"
            >
              <Plus size={16} weight="bold" />
            </button>
            <button
              onClick={handleZoomOut}
              className="rounded-full p-1.5 text-zinc-700 hover:bg-black/5 active:scale-95 dark:text-zinc-300 dark:hover:bg-white/10"
              title="Zoom out"
              aria-label="Zoom out canvas"
            >
              <Minus size={16} weight="bold" />
            </button>
            <button
              onClick={handleResetZoom}
              className="rounded-full p-1.5 text-zinc-700 hover:bg-black/5 active:scale-95 dark:text-zinc-300 dark:hover:bg-white/10"
              title="Reset view"
              aria-label="Reset zoom view"
            >
              <ArrowsCounterClockwise size={16} weight="bold" />
            </button>
            <div className="h-4 w-px bg-zinc-300 dark:bg-zinc-700" />
            <button
              onClick={() => setShowGrid(!showGrid)}
              className={`rounded-full p-1.5 transition-colors ${
                showGrid
                  ? "bg-[#FFE873] text-zinc-950 font-bold dark:bg-[#FDE047]"
                  : "text-zinc-700 hover:bg-black/5 dark:text-zinc-300"
              }`}
              title="Toggle Grid Lines"
              aria-label="Toggle Grid Lines"
            >
              <GridFour size={16} weight="bold" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
