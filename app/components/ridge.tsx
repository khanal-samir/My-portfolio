"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { Week } from "../lib/github";

const W = 1000;
const H = 260;
const TOP = 70; // headroom for the truck and its label
const FLOOR = 225;

const fmt = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

export default function Ridge({ weeks }: { weeks: Week[] }) {
  const last = weeks.length - 1;
  const [week, setWeek] = useState(last);
  const boxRef = useRef<HTMLDivElement>(null);
  const width = useMotionValue(W);
  const reduceMotion = useReducedMotion();

  const { heightAt, ridge, peak } = useMemo(() => {
    const max = Math.max(...weeks.map((w) => w.count), 1);
    const ys = weeks.map((w) => FLOOR - (w.count / max) * (FLOOR - TOP));
    // Ease between weeks so the road has crests instead of spikes
    const heightAt = (pos: number) => {
      const p = Math.min(Math.max(pos, 0), last);
      const i = Math.min(Math.floor(p), last - 1);
      const t = (1 - Math.cos((p - i) * Math.PI)) / 2;
      return ys[i] + (ys[i + 1] - ys[i]) * t;
    };
    let ridge = "";
    for (let s = 0; s <= last * 8; s++) {
      const p = s / 8;
      ridge += `${s ? "L" : "M"}${((p / last) * W).toFixed(1)} ${heightAt(p).toFixed(1)}`;
    }
    const peak = weeks.findIndex((w) => w.count === max);
    return { heightAt, ridge, peak };
  }, [weeks, last]);

  // Motion drives the truck; React state only holds the label
  const target = useMotionValue(last);
  const sprung = useSpring(target, { stiffness: 120, damping: 22 });
  const pos = reduceMotion ? target : sprung;

  const transform = useTransform(() => {
    const p = pos.get();
    const w = width.get();
    const px = w / last;
    const slope = (heightAt(p + 0.15) - heightAt(p - 0.15)) / (0.3 * px);
    const deg = Math.max(-38, Math.min(38, (Math.atan(slope) * 180) / Math.PI));
    return `translate(${(p / last) * w}px, ${heightAt(p)}px) rotate(${deg}deg)`;
  });

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => width.set(el.offsetWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  function go(next: number) {
    const w = Math.max(0, Math.min(last, next));
    setWeek(w);
    target.set(w);
  }

  const { start, count } = weeks[week];
  const label = `Week of ${fmt(start)}: ${count} contribution${count === 1 ? "" : "s"}`;

  return (
    <div className="mt-4">
      <div
        ref={boxRef}
        className="relative mx-10"
        style={{ height: H }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          go(Math.round(((e.clientX - r.left) / r.width) * last));
        }}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
          aria-hidden
        >
          {/* Run the land off both edges of the screen */}
          <path
            d={`M-200 ${H}V${heightAt(0)}L${ridge.slice(1)}L1200 ${heightAt(last)}V${H}Z`}
            fill="var(--hill-far)"
          />
          <path
            d={`M-200 ${heightAt(0)}L${ridge.slice(1)}L1200 ${heightAt(last)}`}
            fill="none"
            stroke="var(--peak-lit)"
            strokeWidth="5"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <motion.div
          style={{ transform }}
          className="pointer-events-none absolute left-0 top-0"
        >
          <svg
            viewBox="0 0 64 40"
            className="absolute -left-7 -top-[38px] w-14 overflow-visible"
            aria-hidden
          >
            <rect
              x="2"
              y="6"
              width="38"
              height="24"
              rx="2"
              fill="var(--truck-body)"
              stroke="var(--ink)"
              strokeWidth="2.5"
            />
            <rect
              x="7"
              y="12"
              width="28"
              height="11"
              rx="2"
              fill="var(--paint-gold)"
            />
            <path
              d="M41 30V9h11l8 12v9Z"
              fill="var(--paint-gold)"
              stroke="var(--ink)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M45 13h6l4 7H45Z" fill="#bfe3ee" />
            {[13, 51].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="32" r="6.5" fill="#232842" />
                <circle cx={cx} cy="32" r="2.5" fill="var(--paint-white)" />
              </g>
            ))}
          </svg>
        </motion.div>

        {/* A real slider underneath, so keyboard and touch can drive it too */}
        <input
          type="range"
          min={0}
          max={last}
          value={week}
          onChange={(e) => go(Number(e.target.value))}
          aria-label="Drive through the year"
          aria-valuetext={label}
          className="peer absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
        <div className="pointer-events-none absolute inset-0 rounded-lg peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-[hsl(var(--accent))]" />
      </div>
      <div className="bg-[var(--hill-far)] pb-6 text-white">
        <p className="mx-auto flex max-w-5xl flex-wrap px-4 justify-between gap-x-6 text-base tabular-nums">
          <span className="font-semibold">{label}</span>
          <span>
            Highest pass: {weeks[peak].count} in the week of{" "}
            {fmt(weeks[peak].start)}
          </span>
        </p>
      </div>
    </div>
  );
}
