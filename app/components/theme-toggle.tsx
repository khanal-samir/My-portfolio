"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export function useDark() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return {
    dark,
    mounted,
    setDark: (on: boolean) => setTheme(on ? "dark" : "light"),
  };
}

export default function ThemeToggle() {
  const { dark, setDark } = useDark();
  return (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      aria-pressed={dark}
      className="press flex min-h-10 items-center gap-1.5 rounded-sm border-2 border-solid border-current px-2.5 font-semibold"
    >
      <svg viewBox="0 0 12 18" className="h-4 w-3" aria-hidden>
        <path
          d="M6 1c5 6 6 12 0 16C0 13 1 7 6 1Z"
          fill={dark ? "var(--sun)" : "none"}
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </svg>
      <span className="sr-only">Dark mode</span>
      <span aria-hidden className="hidden whitespace-nowrap sm:inline">
        {dark ? "Lights on" : "Lights out"}
      </span>
      <span aria-hidden className="sm:hidden">
        {dark ? "On" : "Off"}
      </span>
    </button>
  );
}
