"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import Frame from "./art/frame";
import { settle } from "./item";

/** How much of the tray sticks out of a closed box, in px. */
const PEEK = 40;

type Gesture = {
  id: number;
  y: number;
  from: number;
  travel: number;
  moved: boolean;
  last: { y: number; t: number };
  v: number;
};

/**
 * A sleeve with an inner tray. The tray slides down out of the sleeve.
 * `p` is how far out it is, 0 to 1. Space for the tray is reserved as soon as
 * it starts to move and given back only once it is home, so boxes below glide
 * out of the way and nothing ever gets covered.
 */
export default function Matchbox({
  title,
  summary,
  art,
  children,
  name,
  tilt = 0,
  ink = "var(--red)",
  wide = false,
  className = "",
}: {
  title: React.ReactNode;
  summary: React.ReactNode;
  art: React.ReactNode;
  /** Printed on the card inside the tray. */
  children: React.ReactNode;
  /** Used in the tray button's accessible name. */
  name: string;
  tilt?: number;
  ink?: string;
  /** Art beside the title on large screens. */
  wide?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [reserved, setReserved] = useState(false);
  const [dragging, setDragging] = useState(false);
  const reduce = useReducedMotion();
  const p = useMotionValue(0);
  const transform = useTransform(
    p,
    (v) => `translateY(calc(${(v - 1) * 100}% + ${(1 - v) * PEEK}px))`,
  );
  const tray = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const swallowClick = useRef(false);
  const trayId = useId();

  // A closed tray must not be reachable by keyboard or screen reader
  useEffect(() => {
    if (card.current) card.current.inert = !open;
  }, [open]);

  function slide(next: boolean, velocity = 0) {
    setOpen(next);
    if (next) setReserved(true);
    else if (card.current?.contains(document.activeElement))
      toggle.current?.focus();
    const done = () => {
      if (!next) setReserved(false);
    };
    if (reduce) {
      p.set(next ? 1 : 0);
      done();
      return;
    }
    animate(p, next ? 1 : 0, {
      type: "spring",
      duration: 0.5,
      bounce: 0.18,
      velocity,
      restDelta: 0.002,
      onComplete: done,
    });
  }

  function down(e: React.PointerEvent) {
    swallowClick.current = false;
    const target = e.target as HTMLElement;
    // The whole tray end takes a mouse; a finger has to start on the thumb tab
    const handle = target.closest(
      e.pointerType === "touch" ? ".thumb" : "[data-handle]",
    );
    // On touch only the tray end drags, so the page still scrolls elsewhere
    if (
      !handle &&
      (e.pointerType === "touch" || !target.closest("[data-sleeve]"))
    )
      return;
    if (e.button !== 0 || gesture.current) return;
    p.stop();
    gesture.current = {
      id: e.pointerId,
      y: e.clientY,
      from: p.get(),
      travel: Math.max((tray.current?.offsetHeight ?? 200) - PEEK, 1),
      moved: false,
      last: { y: e.clientY, t: e.timeStamp },
      v: 0,
    };
  }

  function move(e: React.PointerEvent) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const dy = e.clientY - g.y;
    if (!g.moved) {
      if (Math.abs(dy) < 5) return;
      g.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setReserved(true);
      setDragging(true);
    }
    const raw = g.from + dy / g.travel;
    // Rubber band past either end
    p.set(raw > 1 ? 1 + (raw - 1) * 0.12 : raw < 0 ? raw * 0.12 : raw);
    const dt = e.timeStamp - g.last.t;
    if (dt > 0) g.v = (e.clientY - g.last.y) / dt;
    g.last = { y: e.clientY, t: e.timeStamp };
  }

  function up(e: React.PointerEvent) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    if (!g.moved) {
      // The press stopped a spring in flight; let it finish
      if (p.get() !== (open ? 1 : 0)) slide(open);
      return;
    }
    setDragging(false);
    swallowClick.current = true;
    // A pointer held still before release is not a flick
    const v = e.timeStamp - g.last.t > 80 ? 0 : g.v;
    const next = Math.abs(v) > 0.11 ? v > 0 : p.get() > 0.5;
    slide(next, (v * 1000) / g.travel);
  }

  const press = () => {
    if (swallowClick.current) swallowClick.current = false;
    else slide(!open);
  };

  return (
    <motion.div
      layout="position"
      transition={{ layout: reduce ? { duration: 0 } : settle }}
      className={className}
    >
      <div
        className="matchbox"
        data-open={open}
        style={{ "--tilt": `${tilt}deg` } as React.CSSProperties}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) slide(false);
        }}
      >
        <div
          data-sleeve
          className={`sleeve paper group/sleeve relative z-10 select-none ${dragging ? "cursor-grabbing" : "cursor-pointer"}`}
          onDragStart={(e) => e.preventDefault()}
        >
          <div
            className={`relative px-[22px] pb-6 pt-[22px] ${wide ? "md:grid md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-center md:gap-7" : ""}`}
          >
            <div>{art}</div>
            <div className={wide ? "mt-3 md:mt-0" : "mt-3"}>
              <h3 className="font-display text-balance text-[1.75rem] leading-[1.15] text-[var(--red)]">
                <button
                  ref={toggle}
                  type="button"
                  onClick={press}
                  aria-expanded={open}
                  aria-controls={trayId}
                  className="stretched text-left"
                >
                  {title}
                </button>
              </h3>
              <p className="mt-1.5 text-[1.075rem] font-medium leading-snug">
                {summary}
              </p>
            </div>
          </div>
          <Frame ink={ink} />
          <span aria-hidden className="striker-edge" />
        </div>

        <div
          className="tray-slot relative mx-2.5"
          style={{ height: reserved ? "auto" : PEEK }}
        >
          <div
            className={reserved ? "tray-clip" : "tray-clip absolute inset-0"}
          >
            <motion.div
              ref={tray}
              style={{ transform }}
              className={`tray ${reserved ? "relative" : "absolute inset-x-0 top-0"}`}
            >
              <div ref={card} id={trayId} className="tray-card paper">
                {children}
              </div>
              <button
                type="button"
                data-handle
                onClick={press}
                aria-expanded={open}
                aria-controls={trayId}
                className="tray-lip"
                style={{ height: PEEK }}
              >
                <span className="thumb">
                  {open ? "Push shut" : "Slide open"}
                  <span className="sr-only">, {name}</span>
                </span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
