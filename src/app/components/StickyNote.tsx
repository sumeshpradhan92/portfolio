import React from "react";
import { WashiTape } from "./WashiTape";

interface StickyNoteProps {
  children: React.ReactNode;
  color?: "yellow" | "mint" | "blue" | "pink" | "peach" | "lavender";
  rotate?: number;
  className?: string;
  tape?: boolean;
  tapeColor?: "yellow" | "frosted" | "mint" | "pink" | "blue" | "peach";
  tapePosition?: "top-center" | "top-left" | "top-right";
  title?: string;
  hasPin?: boolean;
}

export function StickyNote({
  children,
  color = "yellow",
  rotate = 1.5,
  className = "",
  tape = true,
  tapeColor,
  tapePosition = "top-center",
  title,
  hasPin = false,
}: StickyNoteProps) {
  const colorMap = {
    yellow: {
      bg: "bg-[#FEF9C3] text-amber-950 border-[#FDE047]/80 dark:bg-[#28210E] dark:text-amber-200 dark:border-amber-600/60",
      shadow: "shadow-[2px_6px_16px_rgba(234,179,8,0.15),0_2px_4px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)]",
      defaultTape: "yellow" as const,
    },
    mint: {
      bg: "bg-[#DCFCE7] text-emerald-950 border-[#86EFAC]/80 dark:bg-[#0E281C] dark:text-emerald-200 dark:border-emerald-600/60",
      shadow: "shadow-[2px_6px_16px_rgba(34,197,94,0.15),0_2px_4px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)]",
      defaultTape: "mint" as const,
    },
    blue: {
      bg: "bg-[#E0F2FE] text-sky-950 border-[#7DD3FC]/80 dark:bg-[#0E2336] dark:text-sky-200 dark:border-sky-600/60",
      shadow: "shadow-[2px_6px_16px_rgba(14,165,233,0.15),0_2px_4px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)]",
      defaultTape: "blue" as const,
    },
    pink: {
      bg: "bg-[#FFE4E6] text-rose-950 border-[#FDA4AF]/80 dark:bg-[#2C141F] dark:text-rose-200 dark:border-rose-600/60",
      shadow: "shadow-[2px_6px_16px_rgba(244,63,94,0.15),0_2px_4px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)]",
      defaultTape: "pink" as const,
    },
    peach: {
      bg: "bg-[#FFEDD5] text-orange-950 border-[#FDBA74]/80 dark:bg-[#2B160E] dark:text-orange-200 dark:border-orange-600/60",
      shadow: "shadow-[2px_6px_16px_rgba(249,115,22,0.15),0_2px_4px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)]",
      defaultTape: "peach" as const,
    },
    lavender: {
      bg: "bg-[#EDE9FE] text-purple-950 border-[#C4B5FD]/80 dark:bg-[#1F1436] dark:text-purple-200 dark:border-purple-600/60",
      shadow: "shadow-[2px_6px_16px_rgba(139,92,246,0.15),0_2px_4px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)]",
      defaultTape: "frosted" as const,
    },
  };

  const scheme = colorMap[color];

  return (
    <div
      className={`group relative transition-all duration-300 ease-out hover:z-30 ${className}`}
      style={{
        transform: `rotate(${rotate}deg)`,
      }}
    >
      {/* Tape */}
      {tape && (
        <WashiTape
          color={tapeColor || scheme.defaultTape}
          rotate={rotate * -1.2}
          position={tapePosition}
          width="w-16 md:w-20"
        />
      )}

      {/* Optional Pin */}
      {hasPin && (
        <div
          className="absolute -top-2 left-1/2 -translate-x-1/2 z-20 h-4 w-4 rounded-full bg-red-500 shadow-md ring-2 ring-red-300"
          aria-hidden="true"
        >
          <div className="absolute top-1 left-1 h-1.5 w-1.5 rounded-full bg-white/70" />
        </div>
      )}

      {/* Sticky Note Body */}
      <div
        className={`relative rounded-sm border p-4 md:p-5 ${scheme.bg} ${scheme.shadow} transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-0`}
      >
        {title && (
          <h4 className="font-pixel text-[11px] uppercase tracking-wider mb-2 font-bold opacity-90">
            {title}
          </h4>
        )}
        <div className="text-sm md:text-base leading-relaxed font-medium">{children}</div>

        {/* Paper texture overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-15 dark:opacity-10"
          style={{
            backgroundImage: "radial-gradient(#000 0.75px, transparent 0.75px)",
            backgroundSize: "12px 12px",
          }}
        />
      </div>
    </div>
  );
}
