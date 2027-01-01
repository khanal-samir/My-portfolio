"use client";

import { useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { strikeSound } from "../lib/strike";
import { useDark } from "./theme-toggle";

const REST = 0.44;
const END = 0.9;
const SPARKS = [-170, -140, -118, -96, -72, -48, -20, 10, 195];

/** The side of a box, its striker strip, and one match. */
export default function Striker() {
  const { dark, setDark } = useDark();
  const reduce = useReducedMotion();
  const strip = useRef<HTMLDivElement>(null);
  const pos = useMotionValue(REST);
  // Where the head is, as a share of the strip
  const left = useTransform(pos, (v) => `${v * 100}%`);
  const drag = useRef<{
    x: number;
    from: number;
    run: number;
    id: number;
  } | null>(null);
  const [struck, setStruck] = useState(0);
  const [puff, setPuff] = useState(0);
  const swallow = useRef(false);

  function light() {
    strikeSound();
    setStruck((n) => n + 1);
    setDark(true);
  }

  function blowOut() {
    setDark(false);
    setStruck(0);
    setPuff((n) => n + 1);
    if (reduce) pos.set(REST);
    else animate(pos, REST, { type: "spring", duration: 0.5, bounce: 0.15 });
  }

  function strikeByButton() {
    if (dark) return blowOut();
    if (reduce) {
      pos.set(0.8);
      return light();
    }
    pos.set(REST);
    let lit = false;
    animate(pos, 0.84, {
      duration: 0.28,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => {
        if (!lit && v > 0.68) {
          lit = true;
          light();
        }
      },
    });
  }

  return (
    <div className="striker paper relative p-4">
      <div
        ref={strip}
        className="sandpaper relative h-[74px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={(e) => {
          swallow.current = false;
          if (e.button !== 0 || drag.current) return;
          pos.stop();
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = {
            x: e.clientX,
            from: pos.get(),
            run: 0,
            id: e.pointerId,
          };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || d.id !== e.pointerId) return;
          const width = strip.current!.offsetWidth;
          const next = Math.min(
            END,
            Math.max(REST, d.from + (e.clientX - d.x) / width),
          );
          d.run += Math.max(0, next - pos.get());
          pos.set(next);
          if (Math.abs(e.clientX - d.x) > 4) swallow.current = true;
          // A long enough stroke catches
          if (!dark && d.run > 0.28) {
            d.run = -99;
            light();
          }
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <motion.div
          id="flame-point"
          className="absolute top-1/2"
          style={{ left }}
        >
          {/* The stick trails behind the head */}
          <div className="pointer-events-none relative">
            <span className={`stick-lying ${dark ? "is-burning" : ""}`} />
            <span className={`head-lying ${dark ? "is-burning" : ""}`} />
            {dark && (
              <svg
                key={struck}
                viewBox="0 0 40 60"
                className={`flame ${struck ? "flame-catch" : ""}`}
                aria-hidden
              >
                <path
                  d="M20 2C38 24 40 44 20 58C0 46 2 26 20 2Z"
                  fill="var(--sun)"
                />
                <path
                  d="M20 22C30 36 30 48 20 55C10 48 10 36 20 22Z"
                  fill="#fff4d0"
                />
                <path
                  d="M20 44c4 6 4 10 0 12c-4-2-4-6 0-12Z"
                  fill="var(--teal)"
                />
              </svg>
            )}
            {struck > 0 &&
              !reduce &&
              SPARKS.map((angle, i) => (
                <motion.span
                  key={`${struck}-${i}`}
                  aria-hidden
                  className="spark"
                  style={{ rotate: angle }}
                  initial={{ opacity: 1, x: 0, y: 0, scaleX: 1 }}
                  animate={{
                    opacity: 0,
                    x: Math.cos((angle * Math.PI) / 180) * (34 + (i % 3) * 16),
                    y: Math.sin((angle * Math.PI) / 180) * (34 + (i % 3) * 16),
                    scaleX: 0.3,
                  }}
                  transition={{
                    duration: 0.45 + (i % 3) * 0.1,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                />
              ))}
            {!dark && puff > 0 && !reduce && (
              <motion.svg
                key={puff}
                viewBox="0 0 30 60"
                className="flame"
                aria-hidden
                initial={{ opacity: 0.8, y: 0 }}
                animate={{ opacity: 0, y: -26 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              >
                <path
                  d="M15 58C2 44 28 36 15 22C8 14 14 6 18 2"
                  fill="none"
                  stroke="var(--teal)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </motion.svg>
            )}
          </div>
        </motion.div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <p className="font-medium leading-tight">
          {dark ? "Reading by matchlight." : "Drag the match along the strip."}
        </p>
        <button type="button" onClick={strikeByButton} className="btn btn-sm">
          {dark ? "Blow it out" : "Strike the match"}
        </button>
      </div>
    </div>
  );
}
