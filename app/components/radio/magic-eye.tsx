"use client";

import { useRef } from "react";
import { useMotionValueEvent, type MotionValue } from "motion/react";

// The green tuning eye of old valve sets: the dark wedge closes as you lock on
function wedge(half: number) {
  const a = (half * Math.PI) / 180;
  const x = 40 * Math.sin(a);
  const y = 40 * Math.cos(a);
  return `M50 50 L${(50 - x).toFixed(2)} ${(50 + y).toFixed(2)} A40 40 0 0 0 ${(50 + x).toFixed(2)} ${(50 + y).toFixed(2)} Z`;
}

const LOCKED = 4;

export default function MagicEye({ off }: { off: MotionValue<number> }) {
  const path = useRef<SVGPathElement>(null);
  useMotionValueEvent(off, "change", (v) =>
    path.current?.setAttribute("d", wedge(LOCKED + v * 78)),
  );

  return (
    <svg viewBox="0 0 100 100" className="magic-eye" aria-hidden>
      <defs>
        <radialGradient id="eye-glow">
          <stop offset="0.25" stopColor="#d9ffd0" />
          <stop offset="0.65" stopColor="#4fe27a" />
          <stop offset="1" stopColor="#0d7a43" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="#cfd2ce" />
      <circle cx="50" cy="50" r="43" fill="#08150d" />
      <circle cx="50" cy="50" r="40" fill="url(#eye-glow)" />
      <path ref={path} d={wedge(LOCKED)} fill="#08210f" opacity="0.92" />
      <circle cx="50" cy="50" r="13" fill="#1a1d1b" />
      <ellipse cx="38" cy="30" rx="16" ry="9" fill="#fff" opacity="0.28" />
    </svg>
  );
}
