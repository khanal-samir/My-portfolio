"use client";

// The back of a goods carrier, which is where the painters do their best work.
// The gate hinges down from the latch to show what the project is carrying.
import { useEffect, useId, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { ChevronDown } from "lucide-react";

// Hanging open, just past level: the edge stays above the card's title
const OPEN = (100 * Math.PI) / 180;
const DEPTH = 4000;

/**
 * The top edge of a gate `h` tall as it looks on screen, as a share of `h`
 * above the hinge. Negative once it hangs below.
 */
const edge = (angle: number, h: number) =>
  (Math.cos(angle) * DEPTH) / (DEPTH - h * Math.sin(angle));

/** The angle that puts the top edge at `y`: `edge` solved backwards. */
function angleFor(y: number, h: number) {
  const b = y * h;
  const r = Math.hypot(DEPTH, b);
  return Math.atan2(b, DEPTH) + Math.acos(Math.min(1, (y * DEPTH) / r));
}
const SPRING = { type: "spring", duration: 0.5, bounce: 0.18 } as const;
const PAINT = [
  { body: "var(--paint-red)", panel: "var(--paint-blue-deep)" },
  { body: "var(--paint-blue)", panel: "var(--paint-red-deep)" },
  { body: "var(--paint-green)", panel: "var(--paint-blue-deep)" },
];

function Sunrise() {
  return (
    <>
      <circle cx="100" cy="42" r="22" fill="var(--paint-gold)" />
      <path d="M30 70 66 30l16 18 20-28 24 30 14-14 30 34Z" fill="#7fb6d6" />
      <path
        d="m66 30 16 18-10 2-6 8-8-6-4-8Zm36-10 24 30-10-2-8 8-10-8-8 2Z"
        fill="var(--paint-white)"
      />
      <path d="M22 72q40-14 78-2t78 0v8H22Z" fill="#3f8a5c" />
    </>
  );
}

function Lotus() {
  return (
    <g transform="translate(100 62)">
      {[-64, -38, 38, 64, -18, 18, 0].map((a) => (
        <path
          key={a}
          d="M0 6C-14-10-10-34 0-46 10-34 14-10 0 6Z"
          transform={`rotate(${a})`}
          fill={Math.abs(a) % 4 === 2 ? "#ffb3ad" : "#f4666a"}
          stroke="var(--paint-white)"
          strokeWidth="2"
        />
      ))}
      <path
        d="M-62 12q62 18 124 0"
        fill="none"
        stroke="#3f8a5c"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </g>
  );
}

function Kites() {
  return (
    <>
      {[
        [62, 40, -14, "#f4666a", "var(--paint-gold)"],
        [126, 32, 12, "var(--paint-gold)", "#7fb6d6"],
      ].map(([x, y, r, a, b]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path
            d="M0-28 24 0 0 28-24 0Z"
            fill={String(a)}
            stroke="var(--paint-white)"
            strokeWidth="2"
          />
          <path d="M0-28 24 0H-24Z" fill={String(b)} />
          <path
            d="M0 28q-8 10 2 18t0 16"
            fill="none"
            stroke="var(--paint-white)"
            strokeWidth="2"
          />
        </g>
      ))}
    </>
  );
}

const MOTIFS = [Sunrise, Lotus, Kites];

export default function Tailgate({
  title,
  plate,
  index,
  children,
}: {
  title: string;
  plate: string;
  index: number;
  /** What is in the back. */
  children: React.ReactNode;
}) {
  const { body, panel } = PAINT[index % PAINT.length];
  const Motif = MOTIFS[index % MOTIFS.length];
  const id = useId();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  // No latch without JavaScript, where it could do nothing
  const [ready, setReady] = useState(false);
  const bay = useRef<HTMLDivElement>(null);
  const gate = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    id: number;
    y: number;
    from: number;
    travel: number;
    moved: boolean;
    trail: [number, number][];
  }>();
  const swallowClick = useRef(false);

  // 0 shut, 1 down. It is how far the top edge has dropped on screen, so the
  // edge stays under the finger, and the angle is worked back from that.
  const p = useMotionValue(0);
  const transform = useTransform(p, (v) => {
    const h = gate.current?.offsetHeight ?? 0;
    if (!v || !h) return "none";
    const angle = angleFor(1 - v * (1 - edge(OPEN, h)), h);
    return `rotateX(${(-angle * 180) / Math.PI}deg)`;
  });

  useEffect(() => setReady(true), []);
  useEffect(() => {
    bay.current!.inert = !open;
  }, [open]);

  function swing(next: boolean, velocity = 0) {
    setOpen(next);
    if (reduce) return p.jump(next ? 1 : 0);
    animate(p, next ? 1 : 0, { ...SPRING, velocity, restDelta: 0.002 });
  }

  function down(e: React.PointerEvent<HTMLButtonElement>) {
    swallowClick.current = false;
    if (drag.current || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    // Catches it wherever it is, mid-swing included
    p.stop();
    drag.current = {
      id: e.pointerId,
      y: e.clientY,
      from: p.get(),
      travel:
        gate.current!.offsetHeight *
        (1 - edge(OPEN, gate.current!.offsetHeight)),
      moved: false,
      trail: [],
    };
  }

  function move(e: React.PointerEvent) {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    if (!g.moved) {
      if (Math.abs(e.clientY - g.y) < 5) return;
      g.moved = true;
    }
    const to = g.from + (e.clientY - g.y) / g.travel;
    // Rubber band past either end
    p.set(to > 1 ? 1 + (to - 1) * 0.12 : to < 0 ? to * 0.12 : to);
    g.trail.push([e.timeStamp, e.clientY]);
    while (e.timeStamp - g.trail[0][0] > 90) g.trail.shift();
  }

  function up(e: React.PointerEvent) {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    drag.current = undefined;
    // A press that stopped a swing: the click that follows turns it round
    if (!g.moved) {
      if (e.type === "pointercancel") swing(open);
      return;
    }
    swallowClick.current = true;
    const [from, last] = [g.trail[0], g.trail[g.trail.length - 1]];
    const ms = last[0] - from[0];
    // A pointer held still before release is not a flick
    const v =
      e.timeStamp - last[0] < 80 && ms > 0 ? (last[1] - from[1]) / ms : 0;
    const next = Math.abs(v) > 0.11 ? v > 0 : p.get() > 0.5;
    swing(next, (v * 1000) / g.travel);
  }

  return (
    <div
      className="relative"
      onKeyDown={(e) => e.key === "Escape" && open && swing(false)}
    >
      <div className="relative z-10 [perspective-origin:50%_100%] [perspective:4000px]">
        <div
          ref={bay}
          id={id}
          className="absolute inset-0 rounded-t-xl border-4 border-solid border-[var(--ink)] p-1"
          style={{ background: body }}
        >
          {/* Planked boards, with the load stacked on the floor */}
          <div className="flex h-full flex-col justify-end overflow-hidden rounded-md border-2 border-solid border-[var(--paint-gold)] bg-[repeating-linear-gradient(#232842_0_30px,#3a2a2f_30px_33px)] p-1 pt-12">
            {children}
          </div>
        </div>
        <motion.div
          ref={gate}
          aria-hidden
          className={`relative origin-bottom [transform-style:preserve-3d] ${open ? "pointer-events-none" : ""}`}
          style={{ transform }}
        >
          <div
            className="rounded-t-xl border-4 border-solid border-[var(--ink)] p-2.5 [backface-visibility:hidden]"
            style={{ background: body }}
          >
            <div
              className="flex aspect-[16/10] flex-col items-center justify-center gap-1 rounded-lg border-4 border-solid border-[var(--paint-gold)] px-3 pt-9"
              style={{ background: panel }}
            >
              <svg viewBox="0 0 200 94" className="min-h-0 w-[72%] flex-1">
                <Motif />
              </svg>
              <span className="painted pb-3 text-center font-heading text-3xl leading-none">
                {title}
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-3 px-1">
              <span className="lamp size-6" />
              <span className="rounded border-2 border-solid border-white bg-[var(--ink)] px-3 py-0.5 text-sm font-semibold text-white">
                {plate}
              </span>
              <span className="lamp size-6" />
            </div>
          </div>
          {/* The inside of the gate, seen once it is past level */}
          <div
            className="absolute inset-0 rounded-t-xl border-4 border-solid border-[var(--ink)] p-2.5 [backface-visibility:hidden] [transform:rotateX(180deg)]"
            style={{ background: body }}
          >
            <div
              className="size-full rounded-lg border-4 border-solid border-[var(--paint-gold)]"
              style={{ background: panel }}
            />
          </div>
        </motion.div>
        <button
          type="button"
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onClick={() => {
            if (swallowClick.current) swallowClick.current = false;
            else swing(!open);
          }}
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${open ? "Close" : "Open"} the ${title} tailgate`}
          className={`sign sign-plain absolute left-1/2 top-2 min-h-11 -translate-x-1/2 touch-none select-none !gap-1 px-3 font-semibold active:!translate-y-0 ${ready ? "" : "invisible"}`}
        >
          {open ? "Close" : "Open"}
          <ChevronDown
            className={`size-4 transition-transform duration-200 ease-out ${open ? "rotate-180" : ""}`}
            aria-hidden
          />
        </button>
      </div>
      <div aria-hidden>
        <div className="hazard -mx-1 h-5 rounded-sm border-4 border-t-0 border-solid border-[var(--ink)]" />
        <div className="flex justify-between px-5">
          <span className="h-7 w-14 rounded-b-md bg-[#232842]" />
          <span className="h-7 w-14 rounded-b-md bg-[#232842]" />
        </div>
      </div>
    </div>
  );
}
