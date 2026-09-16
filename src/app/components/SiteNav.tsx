"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "./ThemeProvider";
import { DevLogo } from "./DevLogo";
import { ArrowUpRight, List, X, Sun, Moon, GridFour, Sparkle } from "./icons";

const navLinks = [
  { label: "• HOME", href: "/", id: "home" },
  { label: "• ABOUT", href: "/about", id: "about" },
  { label: "• CASE STUDY", href: "/work", id: "work" },
  { label: "• PLAYGROUND", href: "/playground", id: "playground" },
];

export function SiteNav() {
  const pathname = usePathname();
  const { isDark, toggleTheme, paperStyle, setPaperStyle } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPatternMenu, setShowPatternMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E2DED5] bg-[#FCFAF7]/95 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#0D0F14]/95 transition-colors duration-200 shadow-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-3 sm:px-4 md:px-6">
        {/* Left: Mobile Brand / Desktop Nav Tabs */}
        <div className="flex items-center gap-2">
          {/* Mobile Brand Title */}
          <Link
            href="/"
            className="md:hidden flex items-center gap-1.5 rounded-full border border-black/10 bg-white/80 px-2.5 py-1 font-pixel text-xs font-bold text-zinc-950 shadow-sm dark:border-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-50"
          >
            <DevLogo className="h-4 w-4" />
            <span>SUMESH</span>
          </Link>

          {/* Desktop Brand Logo */}
          <Link
            href="/"
            aria-label="Sumesh — home"
            className="hidden md:inline-flex items-center transition-transform hover:scale-105"
          >
            <DevLogo className="h-7 w-7" />
          </Link>

          {/* Desktop Nav Tabs */}
          <div className="hidden md:flex items-center gap-1.5 lg:gap-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.id}
                  href={link.href}
                  className={`group relative rounded-full px-3 py-1 text-xs lg:text-sm font-semibold tracking-tight transition-all duration-200 ${
                    isActive
                      ? "bg-[#FFE873] text-zinc-950 font-bold shadow-sm dark:bg-[#FDE047] dark:text-zinc-950"
                      : "text-zinc-600 hover:bg-black/5 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
          {/* Traffic Light Dot Badges (Desktop) */}
          <div className="hidden lg:flex items-center gap-1.5 rounded-full border border-black/10 bg-black/5 px-2.5 py-1 dark:border-white/10 dark:bg-white/5">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#FB7185] hover:scale-125 transition-transform cursor-pointer"
              title="Creative Mode Active"
            />
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#FBBF24] hover:scale-125 transition-transform cursor-pointer"
              title="Design System: Active"
            />
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#34D399] hover:scale-125 transition-transform cursor-pointer"
              title="Available for Q2/Q3 Projects"
            />
          </div>

          {/* Paper Pattern Selector Button */}
          <div className="relative">
            <button
              onClick={() => setShowPatternMenu(!showPatternMenu)}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-black/10 bg-white/80 px-2 sm:px-2.5 text-xs font-medium text-zinc-700 hover:bg-white dark:border-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-200 dark:hover:bg-zinc-800 transition-colors"
              title="Switch Canvas Texture"
              aria-label="Switch Canvas Texture"
            >
              <GridFour size={14} weight="bold" />
              <span className="hidden sm:inline capitalize font-mono text-[11px]">
                {paperStyle}
              </span>
            </button>

            {showPatternMenu && (
              <div className="absolute right-0 mt-2 w-36 rounded-xl border border-black/10 bg-white p-1.5 shadow-xl dark:border-zinc-700 dark:bg-zinc-800 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                {(["lined", "grid", "dots", "clean"] as const).map((style) => (
                  <button
                    key={style}
                    onClick={() => {
                      setPaperStyle(style);
                      setShowPatternMenu(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-mono capitalize transition-colors ${
                      paperStyle === style
                        ? "bg-[#FFE873] font-bold text-zinc-950 dark:bg-[#FDE047] dark:text-zinc-950"
                        : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-700"
                    }`}
                  >
                    <span>{style}</span>
                    {paperStyle === style && <Sparkle size={12} weight="fill" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark / Light Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/80 text-zinc-700 hover:bg-white dark:border-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-200 dark:hover:bg-zinc-800 transition-all hover:scale-105 active:scale-95"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? (
              <Sun size={15} weight="bold" className="text-amber-400" />
            ) : (
              <Moon size={15} weight="bold" className="text-zinc-700" />
            )}
          </button>

          {/* Pill Contact Button (Compact on mobile) */}
          <Link
            href="/contact"
            className="inline-flex h-8 items-center gap-1 rounded-full bg-zinc-950 px-3 text-xs font-bold text-white shadow-sm transition-all hover:scale-105 active:scale-95 dark:bg-zinc-100 dark:text-zinc-950"
          >
            <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono uppercase tracking-wider text-[11px] sm:text-xs">Hire</span>
            <ArrowUpRight size={12} weight="bold" />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-zinc-800 md:hidden dark:border-zinc-700 dark:text-zinc-200"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={16} /> : <List size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E2DED5] bg-[#FCFAF7] px-4 py-4 md:hidden dark:border-zinc-800 dark:bg-[#0D0F14] shadow-lg animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#FFE873] font-bold text-zinc-950 dark:bg-[#FDE047]"
                      : "text-zinc-700 hover:bg-black/5 dark:text-zinc-300 dark:hover:bg-white/5"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <Sparkle size={14} weight="fill" className="text-amber-900 dark:text-zinc-950" />}
                </Link>
              );
            })}

            <div className="mt-2 pt-3 border-t border-black/10 dark:border-zinc-800 flex items-center justify-between">
              <span className="font-mono text-xs text-zinc-500">PAPER TEXTURE</span>
              <div className="flex gap-1">
                {(["lined", "grid", "dots", "clean"] as const).map((style) => (
                  <button
                    key={style}
                    onClick={() => setPaperStyle(style)}
                    className={`px-2 py-1 rounded text-[10px] font-mono capitalize ${
                      paperStyle === style
                        ? "bg-[#FFE873] text-zinc-950 font-bold dark:bg-[#FDE047]"
                        : "bg-black/5 text-zinc-600 dark:bg-white/5 dark:text-zinc-400"
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 text-sm font-bold uppercase tracking-wider text-white dark:bg-zinc-100 dark:text-zinc-950"
            >
              GET IN TOUCH ↵
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
