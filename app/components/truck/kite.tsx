"use client";

// A kite flown from the back of the roof. It has no loop of its own: the scene
// steps and paints it along with the truck.
import { useEffect, useRef } from "react";
import { TOP_SPEED } from "./drive";

type Pt = { x: number; y: number };

/** The sky as the scene measures it, in its own pixels. */
export type Sky = {
  width: number;
  /** No lower than this, or the kite would be behind the signs. */
  floor: number;
};

export type KiteHandle = {
  step: (h: number, speed: number, anchor: Pt) => void;
  paint: (anchor: Pt) => void;
  busy: () => boolean;
  /** Puts it where it belongs with no travel. */
  settle: (anchor: Pt) => void;
  place: (sky: Sky) => void;
  reel: (done: () => void) => void;
  fly: () => void;
};

const TAIL = 16;
// The tools in the top corners, which the kite flies around
const TOOLS = { w: 72, h: 136 };

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

export default function Kite({
  still,
  onReady,
  onMove,
}: {
  /** Reduced motion: it appears in place and sits still. */
  still: () => boolean;
  onReady: (kite: KiteHandle | null) => void;
  /** Something changed, so a frame is needed. */
  onMove: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const host = useRef({ still, onReady, onMove });
  host.current = { still, onReady, onMove };

  useEffect(() => {
    const root = ref.current!;
    const button = root.querySelector("button")!;
    const [line, tail] = Array.from(root.querySelectorAll("path[data-line]"));
    const bows = Array.from(root.querySelectorAll("g[data-bow]"));

    let width = 0;
    let floor = 0;
    let size = 64;
    let placed = false;
    const pos = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    const ctrl = { x: 0, y: 0 };
    const ctrlVel = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    // Where the pointer is holding it, or an arrow key's tug that wears off
    let held: Pt | null = null;
    const tug = { x: 0, y: 0 };
    let angle = 12;
    let spin = 0;
    let moving = 1;
    let reeled: (() => void) | null = null;
    let chain: { x: number; y: number; px: number; py: number }[] = [];
    let pointer: { id: number; dx: number; dy: number } | null = null;

    /** Inside the sky, and out from under the buttons. */
    function limit(p: Pt): Pt {
      const half = size / 2;
      const y = clamp(p.y, size * 0.6, Math.max(size * 0.6, floor));
      const edge = y - size * 0.6 < TOOLS.h ? TOOLS.w + half : half + 4;
      return { x: clamp(p.x, edge, width - edge), y };
    }

    // Low and behind the truck at rest; up and further back at speed
    function aim(speed: number, anchor: Pt) {
      if (reeled) return Object.assign(goal, anchor);
      if (held) return Object.assign(goal, held);
      const pace = clamp(speed / TOP_SPEED, -1, 1);
      const narrow = width < 500;
      const back = narrow ? -width * 0.08 : Math.min(anchor.x * 0.5, 170);
      Object.assign(
        goal,
        limit({
          x: anchor.x - back - pace * (narrow ? 50 : 110) + tug.x,
          y:
            Math.min(floor, anchor.y - 110) -
            Math.abs(pace) * (narrow ? 60 : 120) +
            tug.y,
        }),
      );
    }

    const bridle = () => {
      const rad = (angle * Math.PI) / 180;
      return {
        x: pos.x - Math.sin(rad) * size * 0.45,
        y: pos.y + Math.cos(rad) * size * 0.45,
      };
    };

    const sag = (speed: number, anchor: Pt) => {
      const slack = size * (1.1 - Math.min(1, Math.abs(speed) / 300) * 0.9);
      return {
        x: (anchor.x + pos.x) / 2 + slack * 0.4,
        y: (anchor.y + pos.y) / 2 + slack,
      };
    };

    function hang() {
      const a = bridle();
      const seg = size * 0.14;
      chain = Array.from({ length: TAIL }, (_, i) => {
        const x = a.x - i * seg * 0.4 + Math.sin(i * 0.8) * 4;
        const y = a.y + i * seg * 0.85;
        return { x, y, px: x, py: y };
      });
    }

    /** Lifts off from the roof, on the first step after the sky is measured. */
    function launch(anchor: Pt) {
      pos.x = anchor.x;
      pos.y = anchor.y - size;
      angle = 40;
      Object.assign(ctrl, sag(0, anchor));
      hang();
      placed = true;
    }

    const handle: KiteHandle = {
      step(h, speed, anchor) {
        if (!placed) launch(anchor);
        aim(speed, anchor);
        vel.x += ((goal.x - pos.x) * 30 - vel.x * 6.5) * h;
        vel.y += ((goal.y - pos.y) * 30 - vel.y * 6.5) * h;
        pos.x += vel.x * h;
        pos.y += vel.y * h;
        tug.x *= Math.exp(-0.8 * h);
        tug.y *= Math.exp(-0.8 * h);

        const lean = clamp(12 + vel.x * 0.08, -40, 50);
        spin += ((lean - angle) * 90 - spin * 9) * h;
        angle += spin * h;

        const s = sag(speed, anchor);
        ctrlVel.x += ((s.x - ctrl.x) * 55 - ctrlVel.x * 6.5) * h;
        ctrlVel.y += ((s.y - ctrl.y) * 55 - ctrlVel.y * 6.5) * h;
        ctrl.x += ctrlVel.x * h;
        ctrl.y += ctrlVel.y * h;

        const seg = size * 0.14;
        const a = bridle();
        chain[0] = { x: a.x, y: a.y, px: a.x, py: a.y };
        let swing = 0;
        for (let i = 1; i < TAIL; i++) {
          const p = chain[i];
          const dx = (p.x - p.px) * 0.93;
          const dy = (p.y - p.py) * 0.93;
          p.px = p.x;
          p.py = p.y;
          // The wind of driving streams the tail out behind
          p.x += dx + (-220 - speed * 2.4) * h * h;
          p.y += dy + 640 * h * h;
          swing += Math.abs(dx) + Math.abs(dy);
        }
        for (let n = 0; n < 4; n++)
          for (let i = 1; i < TAIL; i++) {
            const p = chain[i];
            const o = chain[i - 1];
            const d = Math.hypot(p.x - o.x, p.y - o.y) || 1;
            p.x = o.x + ((p.x - o.x) / d) * seg;
            p.y = o.y + ((p.y - o.y) / d) * seg;
          }

        moving = Math.max(
          swing - 1.5,
          Math.hypot(goal.x - pos.x, goal.y - pos.y) - 0.8,
          Math.hypot(vel.x, vel.y) - 3,
          Math.hypot(ctrlVel.x, ctrlVel.y) - 3,
          Math.abs(spin) - 2,
          Math.hypot(tug.x, tug.y) - 2,
        );
        if (reeled && Math.hypot(anchor.x - pos.x, anchor.y - pos.y) < size) {
          const done = reeled;
          reeled = null;
          done();
        }
      },
      paint(anchor) {
        if (!placed) return;
        button.style.transform = `translate3d(${pos.x - size / 2}px,${pos.y - size * 0.54}px,0) rotate(${angle}deg)`;
        const b = bridle();
        line.setAttribute(
          "d",
          `M${anchor.x} ${anchor.y}Q${ctrl.x} ${ctrl.y} ${b.x} ${b.y}`,
        );
        let d = `M${chain[0].x} ${chain[0].y}`;
        for (let i = 1; i < TAIL - 1; i++) {
          const a = chain[i];
          const next = chain[i + 1];
          d += `Q${a.x} ${a.y} ${(a.x + next.x) / 2} ${(a.y + next.y) / 2}`;
        }
        tail.setAttribute("d", d);
        bows.forEach((bow, k) => {
          const p = chain[5 + k * 5];
          const q = chain[4 + k * 5];
          const turn = (Math.atan2(p.y - q.y, p.x - q.x) * 180) / Math.PI - 90;
          bow.setAttribute(
            "transform",
            `translate(${p.x} ${p.y}) rotate(${turn}) scale(${size / 64})`,
          );
        });
        root.style.visibility = "visible";
      },
      busy: () => pointer !== null || moving > 0,
      settle(anchor) {
        aim(0, anchor);
        Object.assign(pos, goal);
        vel.x = vel.y = ctrlVel.x = ctrlVel.y = spin = moving = 0;
        angle = 12;
        Object.assign(ctrl, sag(0, anchor));
        hang();
        placed = true;
      },
      place(sky) {
        width = sky.width;
        floor = sky.floor;
        size = width < 500 ? 48 : 64;
        button.style.width = `${size}px`;
        button.style.height = `${size * 1.08}px`;
        moving = 1;
      },
      reel(done) {
        if (host.current.still()) return done();
        reeled = done;
        moving = 1;
        host.current.onMove();
      },
      fly() {
        reeled = null;
        moving = 1;
        host.current.onMove();
      },
    };

    const local = (e: PointerEvent) => {
      const b = root.getBoundingClientRect();
      return { x: e.clientX - b.left, y: e.clientY - b.top };
    };
    const nudge = () => {
      moving = 1;
      host.current.onMove();
    };
    function down(e: PointerEvent) {
      if (pointer || e.button !== 0) return;
      button.setPointerCapture(e.pointerId);
      const p = local(e);
      pointer = { id: e.pointerId, dx: pos.x - p.x, dy: pos.y - p.y };
    }
    function move(e: PointerEvent) {
      if (pointer?.id !== e.pointerId) return;
      const p = local(e);
      held = limit({ x: p.x + pointer.dx, y: p.y + pointer.dy });
      nudge();
    }
    function up(e: PointerEvent) {
      if (pointer?.id !== e.pointerId) return;
      pointer = null;
      // Let go, it springs back. Sitting still, it stays where it was put.
      if (!host.current.still()) held = null;
      nudge();
    }
    function key(e: KeyboardEvent) {
      const way = {
        ArrowLeft: [-90, 0],
        ArrowRight: [90, 0],
        ArrowUp: [0, -60],
        ArrowDown: [0, 60],
      }[e.key];
      if (!way) return;
      e.preventDefault();
      if (host.current.still())
        held = limit({ x: pos.x + way[0] / 3, y: pos.y + way[1] / 3 });
      else {
        tug.x = clamp(tug.x + way[0], -200, 200);
        tug.y = clamp(tug.y + way[1], -140, 140);
      }
      nudge();
    }

    button.addEventListener("pointerdown", down);
    button.addEventListener("pointermove", move);
    button.addEventListener("pointerup", up);
    button.addEventListener("pointercancel", up);
    button.addEventListener("keydown", key);
    host.current.onReady(handle);
    return () => {
      button.removeEventListener("pointerdown", down);
      button.removeEventListener("pointermove", move);
      button.removeEventListener("pointerup", up);
      button.removeEventListener("pointercancel", up);
      button.removeEventListener("keydown", key);
      host.current.onReady(null);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-nodrag
      className="pointer-events-none invisible absolute inset-0"
    >
      <svg className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <path
          data-line
          fill="none"
          stroke="var(--paint-white)"
          strokeWidth="1.5"
        />
        <path
          data-line
          fill="none"
          stroke="var(--ink)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {["var(--paint-gold)", "#ff8f86", "var(--paint-white)"].map((fill) => (
          <g key={fill} data-bow>
            <path
              d="M0 0-9-6V6ZM0 0 9-6V6Z"
              fill={fill}
              stroke="var(--ink)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </g>
        ))}
      </svg>
      <button
        type="button"
        aria-label="Kite. Pull it about, or use the arrow keys."
        className="pointer-events-auto absolute left-0 top-0 origin-[50%_46%] cursor-grab touch-none select-none active:cursor-grabbing"
      >
        <svg viewBox="0 0 100 108" className="block size-full overflow-visible">
          <path
            d="M50 3 96 46 50 105 4 46Z"
            fill="var(--paint-red)"
            stroke="var(--ink)"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M50 6 93 46H50ZM50 46v56L7 46Z" fill="var(--paint-gold)" />
          <path
            d="M50 4v100M5 46q45-34 90 0"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="3"
          />
          <circle
            cx="50"
            cy="46"
            r="11"
            fill="var(--paint-white)"
            stroke="var(--ink)"
            strokeWidth="3"
          />
          <circle cx="50" cy="46" r="4" fill="var(--truck-body)" />
        </svg>
      </button>
    </div>
  );
}
