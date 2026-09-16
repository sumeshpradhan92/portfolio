import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "./icons";
import { WashiTape as Tape } from "./WashiTape";

interface FolderTabCardProps {
  tabLabel: string;
  title: string;
  description: string;
  category: string;
  tags?: string[];
  metrics?: { value: string; label: string; color: "blue" | "purple" | "mint" | "yellow" }[];
  imageSrc: string;
  imageAlt: string;
  projectUrl?: string;
  slug?: string;
  theme?: "manila" | "dark" | "yellow" | "mint";
  date?: string;
  role?: string;
  timeline?: string;
  team?: string;
  onOpenModal?: () => void;
  className?: string;
}

export function FolderTabCard({
  tabLabel,
  title,
  description,
  category,
  tags = [],
  metrics = [],
  imageSrc,
  imageAlt,
  projectUrl,
  slug,
  theme = "manila",
  date,
  role,
  timeline,
  team,
  onOpenModal,
  className = "",
}: FolderTabCardProps) {
  const themes = {
    manila: {
      bg: "bg-[#F7F3EB] dark:bg-[#161822] border-[#DFD8C9] dark:border-zinc-700/80 text-zinc-900 dark:text-zinc-100",
      tabBg: "bg-[#ECE4D5] dark:bg-[#202434] border-[#DFD8C9] dark:border-zinc-700 text-zinc-800 dark:text-zinc-200",
      badge: "bg-[#FFE873] text-amber-950 border-amber-300 dark:bg-amber-400 dark:text-zinc-950 dark:border-amber-400",
    },
    dark: {
      bg: "bg-[#181A20] dark:bg-[#12141C] border-[#2E3340] dark:border-zinc-700 text-zinc-100",
      tabBg: "bg-[#252A36] dark:bg-[#1D212D] border-[#2E3340] dark:border-zinc-700 text-zinc-200",
      badge: "bg-[#3B82F6] text-white border-blue-400 dark:bg-blue-500 dark:text-white dark:border-blue-400",
    },
    yellow: {
      bg: "bg-[#FEF08A] dark:bg-[#2A230F] border-[#FACC15] dark:border-amber-600/70 text-zinc-900 dark:text-amber-100",
      tabBg: "bg-[#FDE047] dark:bg-[#3B3012] border-[#FACC15] dark:border-amber-600/70 text-zinc-900 dark:text-amber-200 font-bold",
      badge: "bg-zinc-950 text-white border-zinc-950 dark:bg-amber-400 dark:text-zinc-950 dark:border-amber-400",
    },
    mint: {
      bg: "bg-[#E6F4EA] dark:bg-[#0E2419] border-[#CEE5D0] dark:border-emerald-700/70 text-zinc-900 dark:text-emerald-100",
      tabBg: "bg-[#D5EBDA] dark:bg-[#153424] border-[#CEE5D0] dark:border-emerald-700/70 text-zinc-800 dark:text-emerald-200",
      badge: "bg-[#34D399] text-emerald-950 border-emerald-400 dark:bg-emerald-400 dark:text-zinc-950 dark:border-emerald-400",
    },
  };

  const selectedTheme = themes[theme];

  return (
    <article
      className={`group relative flex flex-col rounded-b-2xl rounded-tr-2xl border ${selectedTheme.bg} p-4 sm:p-6 md:p-8 shadow-[0_12px_30px_-8px_rgba(0,0,0,0.1)] dark:shadow-[0_16px_35px_rgba(0,0,0,0.35)] transition-all duration-300 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.18)] ${className}`}
    >
      {/* Folder Tab at top-left */}
      <div className="absolute -top-8 sm:-top-9 left-0 flex items-center">
        <div
          className={`flex items-center gap-1.5 sm:gap-2 rounded-t-lg border-t border-l border-r px-3 sm:px-4 py-1 sm:py-1.5 font-mono text-[10px] sm:text-xs font-semibold tracking-wider ${selectedTheme.tabBg}`}
        >
          <span className="inline-block h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-emerald-500 animate-pulse" />
          {tabLabel}
        </div>
        <div className="h-0 w-0 border-b-[32px] sm:border-b-[36px] border-b-transparent border-l-[16px] sm:border-l-[18px] border-l-[#ECE4D5] dark:border-l-[#202434] opacity-90" />
      </div>

      {/* Header Info */}
      <div className="mt-2 sm:mt-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span
              className={`inline-block rounded-md border px-2 sm:px-2.5 py-0.5 font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider ${selectedTheme.badge}`}
            >
              {category}
            </span>
            {date && (
              <span className="font-mono text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400">
                • {date}
              </span>
            )}
          </div>
          <h3 className="mt-1.5 sm:mt-2 font-pixel text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">
            {title}
          </h3>
        </div>

        {/* View Project / Full Case Study Links */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {slug && (
            <Link
              href={`/work/${slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/90 px-3.5 sm:px-4 py-1.5 sm:py-2 font-mono text-[11px] sm:text-xs font-bold text-zinc-900 shadow-sm transition-all hover:scale-105 hover:bg-white active:scale-95 dark:border-white/15 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
            >
              <span>CASE STUDY</span>
              <ArrowUpRight size={13} weight="bold" />
            </Link>
          )}
          {!slug && onOpenModal && (
            <button
              onClick={onOpenModal}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/90 px-3.5 sm:px-4 py-1.5 sm:py-2 font-mono text-[11px] sm:text-xs font-bold text-zinc-900 shadow-sm transition-all hover:scale-105 hover:bg-white active:scale-95 dark:border-white/15 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
            >
              <span>DOSSIER</span>
              <ArrowUpRight size={13} weight="bold" />
            </button>
          )}
          {projectUrl && (
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3.5 sm:px-4 py-1.5 sm:py-2 font-mono text-[11px] sm:text-xs font-bold text-white shadow-sm transition-all hover:scale-105 active:scale-95 dark:bg-amber-400 dark:text-zinc-950"
            >
              <span>LIVE</span>
              <ArrowUpRight size={13} weight="bold" />
            </a>
          )}
        </div>
      </div>

      <p className="mt-2.5 sm:mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
        {description}
      </p>

      {/* Metadata Chips */}
      {(role || timeline || team) && (
        <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
          {role && (
            <div className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-xs text-blue-900 dark:border-blue-800/60 dark:bg-blue-950/60 dark:text-blue-200">
              <strong className="font-mono uppercase text-[9px] sm:text-[10px]">Role:</strong> {role}
            </div>
          )}
          {timeline && (
            <div className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/60 dark:text-amber-200">
              <strong className="font-mono uppercase text-[9px] sm:text-[10px]">Time:</strong> {timeline}
            </div>
          )}
          {team && (
            <div className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-xs text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-200">
              <strong className="font-mono uppercase text-[9px] sm:text-[10px]">Team:</strong> {team}
            </div>
          )}
        </div>
      )}

      {/* Screenshot Frame with Tape */}
      <div className="relative mt-4 sm:mt-6 overflow-hidden rounded-xl border border-black/10 dark:border-white/10 bg-zinc-950 p-1 shadow-inner">
        <Tape color="frosted" rotate={-10} position="top-left" width="w-12 sm:w-16" />
        <Tape color="frosted" rotate={12} position="top-right" width="w-12 sm:w-16" />

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-zinc-900">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </div>

      {/* Metrics / Results Badges */}
      {metrics.length > 0 && (
        <div className="mt-4 sm:mt-6 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
          {metrics.map((metric, idx) => {
            const colorClasses = {
              blue: "bg-[#E0F2FE] border-[#7DD3FC] text-sky-950 dark:bg-[#0E2336] dark:border-sky-700 dark:text-sky-200",
              purple: "bg-[#EDE9FE] border-[#C4B5FD] text-purple-950 dark:bg-[#1F1436] dark:border-purple-700 dark:text-purple-200",
              mint: "bg-[#DCFCE7] border-[#86EFAC] text-emerald-950 dark:bg-[#0E281C] dark:border-emerald-700 dark:text-emerald-200",
              yellow: "bg-[#FEF9C3] border-[#FDE047] text-amber-950 dark:bg-[#28210E] dark:border-amber-700 dark:text-amber-200",
            }[metric.color];

            return (
              <div
                key={idx}
                className={`relative rounded-lg border p-2.5 sm:p-3 shadow-sm ${colorClasses}`}
                style={{
                  transform: `rotate(${idx % 2 === 0 ? -0.8 : 0.8}deg)`,
                }}
              >
                <p className="font-pixel text-lg sm:text-xl font-bold tracking-tight">{metric.value}</p>
                <p className="mt-0.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider opacity-90">
                  {metric.label}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Category Tag Pills */}
      {tags.length > 0 && (
        <div className="mt-4 sm:mt-6 flex flex-wrap gap-1.5 sm:gap-2 pt-3 sm:pt-4 border-t border-black/5 dark:border-white/10">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-black/5 px-2.5 py-0.5 font-mono text-[10px] sm:text-[11px] font-medium text-zinc-700 dark:bg-white/10 dark:text-zinc-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
