"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { techStack } from "../lib/data";

const PAINT = [
  ["var(--paint-white)", "var(--ink)"],
  ["var(--paint-gold)", "var(--ink)"],
  ["var(--paint-red)", "#fff"],
  ["var(--paint-blue)", "#fff"],
  ["#ff9088", "var(--ink)"],
] as const;
const TILT = [-4, 3, -2, 5, -5, 2, 4, -3, 1];

/** The side of the truck, where the stickers go. */
export default function Stack() {
  const panel = useRef<HTMLDivElement>(null);
  const [moved, setMoved] = useState(false);
  const [resets, setResets] = useState(0);
  // Last touched on top, with z-indexes that stay as low as the sticker count
  const pile = useRef<HTMLLIElement[]>([]);
  function raise(el: HTMLLIElement) {
    pile.current = [...pile.current.filter((o) => o !== el), el];
    pile.current.forEach((o, i) => (o.style.zIndex = String(i + 1)));
  }
  // Touch keeps its scroll; dragging is for mouse and pen
  const [canDrag, setCanDrag] = useState(false);
  useEffect(() => setCanDrag(matchMedia("(pointer: fine)").matches), []);

  return (
    <section id="stack" className="mx-auto w-full max-w-5xl scroll-mt-20 px-4">
      <div className="flex min-h-12 flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h2 className="font-heading text-4xl leading-tight md:text-5xl">
          What I load up with
        </h2>
        {canDrag &&
          (moved ? (
            <button
              type="button"
              className="sign sign-plain px-3 py-1 font-semibold"
              onClick={() => {
                setResets((n) => n + 1);
                setMoved(false);
              }}
            >
              Put them back
            </button>
          ) : (
            <p className="text-[hsl(var(--muted-foreground))]">
              The stickers move. Go on.
            </p>
          ))}
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border-4 border-solid border-[var(--ink)] bg-[var(--paint-green)]">
        <div className="m-2.5 rounded-xl border-4 border-solid border-[var(--paint-gold)] bg-[var(--paint-green-deep)] sm:m-4">
          <div ref={panel} className="isolate p-5 sm:p-9">
            <ul className="flex flex-wrap justify-center gap-x-3 gap-y-3.5 sm:gap-x-4 sm:gap-y-5">
              {techStack.map(({ name, icon: Icon }, i) => (
                <Sticker
                  key={name}
                  index={i}
                  panel={panel}
                  canDrag={canDrag}
                  resets={resets}
                  raise={raise}
                  onMove={() => setMoved(true)}
                >
                  <Icon className="size-5 shrink-0 sm:size-6" aria-hidden />
                  {name}
                </Sticker>
              ))}
            </ul>
          </div>
        </div>
        <div
          aria-hidden
          className="hazard h-5 border-t-4 border-solid border-[var(--ink)]"
        />
      </div>
    </section>
  );
}

function Sticker({
  index,
  panel,
  canDrag,
  resets,
  raise,
  onMove,
  children,
}: {
  index: number;
  panel: React.RefObject<HTMLDivElement>;
  canDrag: boolean;
  resets: number;
  raise: (el: HTMLLIElement) => void;
  onMove: () => void;
  children: React.ReactNode;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ref = useRef<HTMLLIElement>(null);
  const reduceMotion = useReducedMotion();
  const [bg, fg] = PAINT[(index * 2 + Math.floor(index / 5)) % PAINT.length];

  useEffect(() => {
    if (!resets) return;
    const spring = reduceMotion
      ? { duration: 0 }
      : ({ type: "spring", duration: 0.5, bounce: 0.2 } as const);
    animate(x, 0, spring);
    animate(y, 0, spring);
  }, [resets, reduceMotion, x, y]);

  return (
    <motion.li
      ref={ref}
      drag={canDrag}
      dragConstraints={panel}
      dragElastic={0.12}
      dragMomentum={!reduceMotion}
      dragTransition={{ power: 0.25, timeConstant: 160 }}
      onPointerDown={() => {
        if (canDrag && ref.current) raise(ref.current);
      }}
      onDragStart={onMove}
      initial={false}
      animate={{ rotate: TILT[index % TILT.length] }}
      whileDrag={{ scale: 1.1, rotate: 0 }}
      transition={{ type: "spring", duration: 0.35, bounce: 0.25 }}
      style={{ x, y, background: bg, color: fg }}
      className={`relative flex select-none items-center gap-2 rounded-lg border-[3px] border-solid border-white px-3 py-1.5 font-semibold shadow-[0_2px_0_rgb(0_0_0/0.35)] sm:px-3.5 sm:text-lg ${canDrag ? "cursor-grab active:cursor-grabbing" : ""}`}
    >
      {children}
    </motion.li>
  );
}
