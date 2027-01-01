"use client";

import { useState } from "react";
import type { Week } from "@/app/lib/github";

const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const day = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
};

export default function Chart({
  weeks,
  label,
}: {
  weeks: Week[];
  label: string;
}) {
  const last = weeks.length - 1;
  const [at, setAt] = useState<number | null>(null);
  const i = at ?? last;
  const max = Math.max(1, ...weeks.map((w) => w.count));
  const text = `Week of ${day(weeks[i].start)}: ${weeks[i].count} ${
    weeks[i].count === 1 ? "contribution" : "contributions"
  }`;

  return (
    <div className="chart" data-noopen>
      <p className="chart-read" aria-hidden>
        {text}
      </p>
      <div
        className="bars"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={i}
        aria-valuetext={text}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const n = Math.floor(((e.clientX - r.left) / r.width) * weeks.length);
          setAt(Math.min(last, Math.max(0, n)));
        }}
        onPointerDown={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const n = Math.floor(((e.clientX - r.left) / r.width) * weeks.length);
          setAt(Math.min(last, Math.max(0, n)));
        }}
        onPointerLeave={(e) => e.pointerType === "mouse" && setAt(null)}
        onKeyDown={(e) => {
          const next = {
            ArrowLeft: i - 1,
            ArrowDown: i - 1,
            ArrowRight: i + 1,
            ArrowUp: i + 1,
            Home: 0,
            End: last,
          }[e.key];
          if (next === undefined) return;
          e.preventDefault();
          e.stopPropagation();
          setAt(Math.min(last, Math.max(0, next)));
        }}
      >
        {weeks.map((w, n) => (
          <i key={w.start} data-on={n === i || undefined}>
            <b style={{ transform: `scaleY(${w.count / max})` }} />
          </i>
        ))}
      </div>
    </div>
  );
}
