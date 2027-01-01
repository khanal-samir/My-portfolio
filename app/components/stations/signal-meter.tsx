"use client";

import { useState } from "react";
import { githubUsername } from "../../lib/data";
import type { Week } from "../../lib/github";

const day = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const describe = (w: Week) =>
  `${w.count} ${w.count === 1 ? "contribution" : "contributions"} in the week of ${day(w.start)}`;

export default function SignalMeter({
  weeks,
  total,
  longest,
  current,
}: {
  weeks: Week[];
  total: number;
  longest: number;
  current: number;
}) {
  const [at, setAt] = useState(weeks.length - 1);
  const peak = Math.max(1, ...weeks.map((w) => w.count));

  function point(e: React.PointerEvent<HTMLInputElement>) {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const i = Math.floor(((e.clientX - box.left) / box.width) * weeks.length);
    setAt(Math.max(0, Math.min(weeks.length - 1, i)));
  }

  return (
    <div className="meter">
      <h3>Signal strength</h3>
      <p>
        {total.toLocaleString("en-US")} contributions on{" "}
        <a
          href={`https://github.com/${githubUsername}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>{" "}
        in the last year. Longest streak {longest} days, current streak{" "}
        {current}.
      </p>
      <div className="meter-graph">
        <div className="meter-bars" aria-hidden>
          {weeks.map((w, i) => (
            <span
              key={w.start}
              data-on={i === at}
              style={{
                transform: `scaleY(${(0.04 + (0.96 * Math.sqrt(w.count)) / Math.sqrt(peak)).toFixed(3)})`,
              }}
            />
          ))}
        </div>
        <input
          type="range"
          min={0}
          max={weeks.length - 1}
          value={at}
          onChange={(e) => setAt(Number(e.target.value))}
          onPointerMove={point}
          aria-label="Read a week of contributions"
          aria-valuetext={describe(weeks[at])}
        />
      </div>
      <p className="meter-readout" aria-hidden>
        {describe(weeks[at])}
      </p>
    </div>
  );
}
