"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type PaperStyle = "lined" | "grid" | "dots" | "clean";

interface ThemeContextType {
  isDark: boolean;
  paperStyle: PaperStyle;
  toggleTheme: () => void;
  setPaperStyle: (style: PaperStyle) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  paperStyle: "lined",
  toggleTheme: () => {},
  setPaperStyle: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState<boolean>(false);
  const [paperStyle, setPaperStyleState] = useState<PaperStyle>("lined");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load from localStorage or system preference
    const savedTheme = localStorage.getItem("portfolio-theme");
    const savedPattern = localStorage.getItem("portfolio-paper-pattern") as PaperStyle | null;

    const prefersDark =
      savedTheme === "dark" ||
      (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);

    setIsDark(prefersDark);
    if (savedPattern && ["lined", "grid", "dots", "clean"].includes(savedPattern)) {
      setPaperStyleState(savedPattern);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;

    // Apply or remove dark class
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("portfolio-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("portfolio-theme", "light");
    }

    // Apply paper style class
    root.classList.remove("paper-lined", "paper-grid", "paper-dots", "paper-clean");
    root.classList.add(`paper-${paperStyle}`);
    localStorage.setItem("portfolio-paper-pattern", paperStyle);
  }, [isDark, paperStyle, mounted]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const setPaperStyle = (style: PaperStyle) => {
    setPaperStyleState(style);
  };

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        paperStyle,
        toggleTheme,
        setPaperStyle,
      }}
    >
      <div className={`min-h-screen text-zinc-900 dark:text-zinc-100 paper-${paperStyle}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
