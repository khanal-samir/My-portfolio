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
// How far a bump throws a sticker: inside the gaps, so names stay readable
const THROW = { x: 8, y: 6, turn: 9 };
const JUMP = 10;

type Jumble = { x: number; y: number; turn: number };
/** The latest order to the stickers: a jumble each, or back in place. */
type Order = { n: number; jumble?: Jumble[] };

const spread = (most: number) => {
  // Never so near zero that it looks untouched
  const v = (0.4 + Math.random() * 0.6) * most;
  return Math.random() < 0.5 ? -v : v;
};

/** The side of the truck, where the stickers go. */
export default function Stack() {
  const panel = useRef<HTMLDivElement>(null);
  const [moved, setMoved] = useState(false);
  const [order, setOrder] = useState<Order>({ n: 0 });
  // Last touched on top, with z-indexes that stay as low as the sticker count
  const pile = useRef<HTMLLIElement[]>([]);
  function raise(el: HTMLLIElement) {
    pile.current = [...pile.current.filter((o) => o !== el), el];
    pile.current.forEach((o, i) => (o.style.zIndex = String(i + 1)));
  }
  // Touch keeps its scroll; dragging is for mouse and pen
  const [canDrag, setCanDrag] = useState(false);
  // No bump button without JavaScript, where it could do nothing
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setCanDrag(matchMedia("(pointer: fine)").matches);
    setReady(true);
  }, []);

  function bump() {
    const jumble = techStack.map(() => ({
      x: spread(THROW.x),
      y: spread(THROW.y),
      turn: spread(THROW.turn),
    }));
    setOrder(({ n }) => ({ n: n + 1, jumble }));
    setMoved(true);
  }

  function tidy() {
    setOrder(({ n }) => ({ n: n + 1 }));
    setMoved(false);
  }

  return (
    <section id="stack" className="mx-auto w-full max-w-5xl scroll-mt-32 px-4">
      <div className="flex min-h-12 flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h2 className="font-heading text-4xl leading-tight md:text-5xl">
          What I load up with
        </h2>
        <div
          className={`flex flex-wrap items-center gap-x-4 gap-y-3 ${ready ? "" : "invisible"}`}
        >
          <button
            type="button"
            className="sign min-h-11 px-3 font-semibold"
            onClick={bump}
          >
            Hit a bump
          </button>
          {/* Both share one space, so nothing shifts as they swap */}
          <div className="grid items-center">
            <button
              type="button"
              className={`sign sign-plain min-h-11 justify-self-start px-3 font-semibold [grid-area:1/1] ${moved ? "" : "invisible"}`}
              onClick={tidy}
            >
              Put them back
            </button>
            {canDrag && (
              <p
                className={`text-[hsl(var(--muted-foreground))] [grid-area:1/1] ${moved ? "invisible" : ""}`}
              >
                The stickers move. Go on.
              </p>
            )}
          </div>
        </div>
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
                  order={order}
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
  order,
  raise,
  onMove,
  children,
}: {
  index: number;
  panel: React.RefObject<HTMLDivElement>;
  canDrag: boolean;
  order: Order;
  raise: (el: HTMLLIElement) => void;
  onMove: () => void;
  children: React.ReactNode;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ref = useRef<HTMLLIElement>(null);
  const reduceMotion = useReducedMotion();
  const tilt = TILT[index % TILT.length];
  const turn = order.jumble?.[index].turn ?? tilt;
  const [bg, fg] = PAINT[(index * 2 + Math.floor(index / 5)) % PAINT.length];

  useEffect(() => {
    if (!order.n) return;
    const spring = reduceMotion
      ? { duration: 0 }
      : ({ type: "spring", duration: 0.5, bounce: 0.2 } as const);
    const to = order.jumble?.[index];
    animate(x, to?.x ?? 0, spring);
    // Up off the panel and back down, from wherever it is now
    if (to && !reduceMotion)
      animate(y, [y.get(), to.y - JUMP, to.y], {
        duration: 0.45,
        times: [0, 0.4, 1],
        ease: ["easeOut", "easeIn"],
      });
    else animate(y, to?.y ?? 0, spring);
  }, [order, index, reduceMotion, x, y]);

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
      animate={{ rotate: turn }}
      whileDrag={{ scale: 1.1, rotate: 0 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", duration: 0.35, bounce: 0.25 }
      }
      style={{ x, y, background: bg, color: fg }}
      className={`relative flex select-none items-center gap-2 rounded-lg border-[3px] border-solid border-white px-3 py-1.5 font-semibold shadow-[0_2px_0_rgb(0_0_0/0.35)] sm:px-3.5 sm:text-lg ${canDrag ? "cursor-grab active:cursor-grabbing" : ""}`}
    >
      {children}
    </motion.li>
  );
}
