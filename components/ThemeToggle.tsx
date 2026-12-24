"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="relative flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-card text-fg transition hover:border-accent/60"
    >
      <Sun
        aria-hidden
        className="h-[1.125rem] w-[1.125rem] scale-0 rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0"
      />
      <Moon
        aria-hidden
        className="absolute h-[1.125rem] w-[1.125rem] scale-100 rotate-0 transition-transform duration-300 dark:scale-0 dark:-rotate-90"
      />
    </button>
  );
}
