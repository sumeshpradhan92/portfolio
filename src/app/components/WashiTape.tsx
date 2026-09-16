import React from "react";

interface WashiTapeProps {
  className?: string;
  color?: "yellow" | "frosted" | "mint" | "pink" | "blue" | "peach";
  width?: string;
  rotate?: number;
  position?: "top-left" | "top-right" | "top-center" | "bottom-left" | "bottom-right" | "custom";
}

export function WashiTape({
  className = "",
  color = "yellow",
  width = "w-20 md:w-24",
  rotate = -3,
  position = "top-center",
}: WashiTapeProps) {
  const colorStyles = {
    yellow: "bg-[#FEF08A]/80 border-t border-b border-[#FDE047]/60 text-amber-900/40",
    frosted: "bg-white/70 border-t border-b border-white/90 text-zinc-900/30",
    mint: "bg-[#BBF7D0]/80 border-t border-b border-[#86EFAC]/60 text-emerald-900/40",
    pink: "bg-[#FECDD3]/80 border-t border-b border-[#FDA4AF]/60 text-rose-900/40",
    blue: "bg-[#BAE6FD]/80 border-t border-b border-[#7DD3FC]/60 text-sky-900/40",
    peach: "bg-[#FED7AA]/80 border-t border-b border-[#FDBA74]/60 text-orange-900/40",
  };

  const positionStyles = {
    "top-left": "-top-3 -left-3",
    "top-right": "-top-3 -right-3",
    "top-center": "-top-3 left-1/2 -translate-x-1/2",
    "bottom-left": "-bottom-3 -left-3",
    "bottom-right": "-bottom-3 -right-3",
    custom: "",
  };

  return (
    <div
      className={`absolute z-20 h-6 ${width} ${colorStyles[color]} ${positionStyles[position]} pointer-events-none shadow-[0_1px_3px_rgba(0,0,0,0.12)] backdrop-blur-[1.5px] ${className}`}
      style={{
        transform: position === "top-center" ? `translateX(-50%) rotate(${rotate}deg)` : `rotate(${rotate}deg)`,
        clipPath: "polygon(0% 10%, 4% 0%, 10% 8%, 15% 0%, 20% 6%, 25% 0%, 100% 0%, 96% 10%, 100% 25%, 96% 40%, 100% 60%, 96% 80%, 100% 100%, 0% 100%, 4% 85%, 0% 70%, 4% 50%, 0% 30%)",
      }}
      aria-hidden="true"
    />
  );
}
