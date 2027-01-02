"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { switchTheme } from "../lib/theme-switch";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  const toggleTheme = useCallback(() => {
    if (buttonRef.current)
      switchTheme(setTheme, isDark ? "light" : "dark", buttonRef.current);
  }, [isDark, setTheme]);

  return (
    <button
      type="button"
      ref={buttonRef}
      onClick={toggleTheme}
      aria-label={
        mounted && isDark ? "Switch to daytime" : "Switch to night driving"
      }
      className="-mr-2 flex size-10 items-center justify-center rounded-full transition-[transform,color] duration-150 ease-out hover:text-[hsl(var(--accent))] active:scale-95"
    >
      {mounted && isDark ? (
        <Sun className="size-5" aria-hidden />
      ) : (
        <Moon className="size-5" aria-hidden />
      )}
    </button>
  );
}
