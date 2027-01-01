"use client";

import { useEffect, useState } from "react";
import { Lightbulb, LightbulbOff, PaintRoller } from "lucide-react";
import { useTheme } from "next-themes";
import { switchTheme } from "../../lib/theme-switch";

/** The quieter controls, kept to the corners of the sky. */
export const tool =
  "sign sign-plain absolute z-10 min-h-12 w-14 flex-col justify-center !gap-0 text-xs font-semibold leading-tight";

/**
 * The paint and headlight buttons, each with a matching spot to tap on the
 * truck itself. The spots are pointer shortcuts, so they stay out of the tab
 * order.
 */
export function PaintButton({ onPaint }: { onPaint: () => void }) {
  return (
    <button
      type="button"
      data-nodrag
      onClick={onPaint}
      aria-label="Paint the truck another colour"
      className={`${tool} left-2 top-3 sm:left-4`}
    >
      <PaintRoller className="size-5" aria-hidden />
      Paint
    </button>
  );
}

export function KiteButton({
  flying,
  onClick,
}: {
  flying: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      data-nodrag
      onClick={onClick}
      className={`${tool} left-2 top-[4.5rem] sm:left-4`}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M13 2 21 9l-8 9-6-9Zm0 0v16M7 9h14M13 18q-1 4-5 3t-5 1" />
      </svg>
      {flying ? "Reel in" : "Fly kite"}
    </button>
  );
}

function useLights() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const on = mounted && resolvedTheme === "dark";
  const flip = (origin: Element) =>
    switchTheme(setTheme, on ? "light" : "dark", origin);
  return { on, flip };
}

export function LightsButton() {
  const { on, flip } = useLights();
  const Icon = on ? Lightbulb : LightbulbOff;
  return (
    <button
      type="button"
      data-nodrag
      // The circle opens from the truck's lamp, wherever it is pressed from
      onClick={(e) =>
        flip(document.querySelector("[data-lamp]") ?? e.currentTarget)
      }
      aria-label="Headlights"
      aria-pressed={on}
      className={`${tool} right-2 top-3 sm:right-4`}
    >
      <Icon className="size-5" aria-hidden />
      Lights
    </button>
  );
}

export function Lamp() {
  const { flip } = useLights();
  return (
    <button
      type="button"
      data-lamp
      tabIndex={-1}
      aria-hidden
      onClick={(e) => flip(e.currentTarget)}
      className="pointer-events-auto absolute left-[91.7%] top-[63.5%] size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full motion-reduce:cursor-pointer"
    />
  );
}
