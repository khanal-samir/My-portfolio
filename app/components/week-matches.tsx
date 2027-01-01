"use client";

import { useState } from "react";
import type { Week } from "../lib/github";
import { weekName } from "../lib/week";

const plural = (n: number) => `${n} contribution${n === 1 ? "" : "s"}`;

/** One standing match per week: the taller the match, the busier the week. */
export default function WeekMatches({ weeks }: { weeks: Week[] }) {
  const [at, setAt] = useState(weeks.length - 1);
  const most = Math.max(...weeks.map((w) => w.count), 1);
  const week = weeks[at];

  return (
    <div>
      <div className="flex h-44 items-end gap-px sm:gap-[3px]" aria-hidden>
        {weeks.map((w, i) => (
          <span
            key={w.start}
            onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)}
            onClick={() => setAt(i)}
            className="relative flex h-full flex-1 items-end justify-center"
          >
            <span
              className="week-stick"
              style={{ height: `${10 + Math.sqrt(w.count / most) * 82}%` }}
            >
              <span
                className={`week-head ${w.count === 0 ? "is-spent" : ""} ${i === at ? "is-lit" : ""}`}
              />
            </span>
          </span>
        ))}
      </div>
      <div aria-hidden className="h-3 rounded-sm bg-[var(--teal)]" />
      <label className="mt-4 block">
        <span className="sr-only">Pick a week</span>
        <input
          type="range"
          min={0}
          max={weeks.length - 1}
          value={at}
          onChange={(e) => setAt(Number(e.target.value))}
          aria-valuetext={`Week from ${weekName(week.start)}: ${plural(week.count)}`}
          className="range w-full"
        />
      </label>
      <p className="mt-2 text-lg">
        Week from {weekName(week.start)}:{" "}
        <strong className="font-bold">{plural(week.count)}</strong>
      </p>
    </div>
  );
}
