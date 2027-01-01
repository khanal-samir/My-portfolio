"use client";

import { useState } from "react";
import type { Week } from "../lib/github";

const MONTHS =
  "January February March April May June July August September October November December".split(
    " ",
  );
const COLORS = ["#d42f3f", "#2b3180", "#c9256b", "#1e6e52", "#b4561a"];

function label({ start, count }: Week) {
  const [y, m, d] = start.split("-").map(Number);
  return `Week of ${MONTHS[m - 1]} ${d}, ${y}: ${count} ${count === 1 ? "contribution" : "contributions"}`;
}

export default function KiteLine({ weeks }: { weeks: Week[] }) {
  const [at, setAt] = useState(weeks.length - 1);
  const max = Math.max(1, ...weeks.map((w) => w.count));

  function point(e: React.PointerEvent<HTMLDivElement>) {
    const b = e.currentTarget.getBoundingClientRect();
    const i = Math.floor(((e.clientX - b.left) / b.width) * weeks.length);
    setAt(Math.min(weeks.length - 1, Math.max(0, i)));
  }

  return (
    <div className="mt-6">
      <p className="text-lg font-bold" aria-live="polite">
        {label(weeks[at])}
      </p>
      <div
        className="relative h-64 touch-pan-y md:h-72"
        onPointerMove={point}
        onPointerDown={point}
        aria-hidden
      >
        {weeks.map((week, i) => {
          const on = i === at;
          return (
            <span
              key={week.start}
              className="absolute bottom-0 top-5"
              style={{ left: `${((i + 0.5) / weeks.length) * 100}%` }}
            >
              {/* the string is the height; it is scaled, never resized */}
              <span
                className="absolute bottom-0 h-full w-px origin-bottom bg-[var(--line)]"
                style={{
                  transform: `scaleY(${0.04 + (week.count / max) * 0.96})`,
                  opacity: on ? 1 : 0.35,
                }}
              />
              <span
                className="absolute left-0 block size-[9px] md:size-4"
                style={{
                  bottom: `${(0.04 + (week.count / max) * 0.96) * 100}%`,
                  transform: `translate(-50%, 50%) scale(${on ? 2.2 : 1})`,
                  transition: "transform 180ms var(--ease-out)",
                  zIndex: on ? 1 : 0,
                }}
              >
                <span
                  className="block h-full w-full [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]"
                  style={{ background: on ? "#f7a81b" : COLORS[i % 5] }}
                />
              </span>
            </span>
          );
        })}
      </div>
      <input
        type="range"
        min={0}
        max={weeks.length - 1}
        value={at}
        onChange={(e) => setAt(Number(e.target.value))}
        aria-label="Pick a week of the year"
        aria-valuetext={label(weeks[at])}
        className="relative z-[11] h-11 w-full cursor-pointer accent-[var(--link)]"
      />
    </div>
  );
}
