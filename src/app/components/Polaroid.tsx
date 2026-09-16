import React from "react";
import Image from "next/image";
import { WashiTape } from "./WashiTape";

interface PolaroidProps {
  src: string;
  alt: string;
  caption?: string;
  subcaption?: string;
  rotate?: number;
  tapeColor?: "yellow" | "frosted" | "mint" | "pink" | "blue" | "peach";
  tapePosition?: "top-center" | "top-left" | "top-right" | "both-top";
  className?: string;
  aspectRatio?: "square" | "portrait" | "landscape" | "wide";
  width?: number;
  height?: number;
  priority?: boolean;
}

export function Polaroid({
  src,
  alt,
  caption,
  subcaption,
  rotate = -2,
  tapeColor = "frosted",
  tapePosition = "both-top",
  className = "",
  aspectRatio = "portrait",
  width = 600,
  height = 700,
  priority = false,
}: PolaroidProps) {
  const aspectClasses = {
    square: "aspect-square",
    portrait: "aspect-[4/5]",
    landscape: "aspect-[4/3]",
    wide: "aspect-[16/10]",
  };

  return (
    <div
      className={`group relative inline-block transition-all duration-300 ease-out hover:z-30 ${className}`}
      style={{
        transform: `rotate(${rotate}deg)`,
      }}
    >
      {/* Tape decorations */}
      {tapePosition === "both-top" && (
        <>
          <WashiTape color={tapeColor} rotate={-12} width="w-14 md:w-16" position="top-left" />
          <WashiTape color={tapeColor} rotate={15} width="w-14 md:w-16" position="top-right" />
        </>
      )}
      {tapePosition === "top-center" && (
        <WashiTape color={tapeColor} rotate={rotate * -0.5} width="w-20 md:w-24" position="top-center" />
      )}
      {tapePosition === "top-left" && (
        <WashiTape color={tapeColor} rotate={-14} width="w-16 md:w-20" position="top-left" />
      )}
      {tapePosition === "top-right" && (
        <WashiTape color={tapeColor} rotate={16} width="w-16 md:w-20" position="top-right" />
      )}

      {/* Polaroid Card Body */}
      <div className="relative rounded-sm bg-white dark:bg-zinc-800/95 p-2.5 pb-5 md:p-3 md:pb-6 shadow-[0_8px_20px_-4px_rgba(0,0,0,0.15),0_2px_6px_rgba(0,0,0,0.08)] ring-1 ring-black/5 dark:ring-white/10 transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-0 group-hover:shadow-[0_20px_35px_-6px_rgba(0,0,0,0.3)]">
        <div className={`relative overflow-hidden rounded-[2px] bg-zinc-100 dark:bg-zinc-900 ${aspectClasses[aspectRatio]}`}>
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        {(caption || subcaption) && (
          <div className="mt-2.5 text-center">
            {caption && (
              <p className="font-handwritten text-lg md:text-xl font-bold leading-tight text-zinc-900 dark:text-zinc-100">
                {caption}
              </p>
            )}
            {subcaption && (
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {subcaption}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
