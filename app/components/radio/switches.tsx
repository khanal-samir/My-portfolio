"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";

export function Toggle({
  label,
  on,
  onClick,
  title,
}: {
  label: string;
  on: boolean;
  onClick: () => void;
  title: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      title={title}
      onClick={onClick}
      className="toggle"
    >
      <span className="toggle-slot" aria-hidden>
        <span className="toggle-lever" />
      </span>
      {label}
    </button>
  );
}

/** The theme switch is the room light: off means dark mode */
export function LightSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const lit = !mounted || resolvedTheme !== "dark";

  function flip() {
    const next = lit ? "dark" : "light";
    const doc = document as Document & {
      startViewTransition?: (update: () => void) => unknown;
    };
    if (!doc.startViewTransition) return setTheme(next);
    doc.startViewTransition(() => flushSync(() => setTheme(next)));
  }

  return <Toggle label="Light" title="Room light" on={lit} onClick={flip} />;
}
