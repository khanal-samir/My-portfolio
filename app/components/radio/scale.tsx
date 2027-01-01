"use client";

import { useRef } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import { LAST, stations } from "./stations";

type Props = {
  pos: MotionValue<number>;
  station: number;
  onGrab: () => void;
  onTurn: (position: number) => void;
  onRelease: (velocity: number) => void;
  onPick: (station: number, instant: boolean) => void;
};

export default function Scale({
  pos,
  station,
  onGrab,
  onTurn,
  onRelease,
  onPick,
}: Props) {
  const x = useTransform(pos, (p) => `${(p / LAST) * 100}%`);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; moving: boolean } | null>(null);
  const dragged = useRef(false);

  function positionAt(clientX: number) {
    const box = track.current!.getBoundingClientRect();
    const p = ((clientX - box.left) / box.width) * LAST;
    return Math.max(-0.2, Math.min(LAST + 0.2, p));
  }

  function release(e: React.PointerEvent) {
    const d = drag.current;
    if (d?.id !== e.pointerId) return;
    drag.current = null;
    if (d.moving) onRelease(pos.getVelocity());
  }

  return (
    <nav
      aria-label="Stations"
      className="scale"
      onPointerDown={(e) => {
        if (drag.current || e.button !== 0) return;
        dragged.current = false;
        drag.current = { id: e.pointerId, x: e.clientX, moving: false };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (d?.id !== e.pointerId) return;
        if (!d.moving) {
          // A few pixels of slack, so a tap on a name stays a tap
          if (Math.abs(e.clientX - d.x) < 6) return;
          d.moving = dragged.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          onGrab();
        }
        onTurn(positionAt(e.clientX));
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onClick={(e) => {
        // A click on the glass between names tunes to the nearest one
        if (dragged.current || (e.target as HTMLElement).closest("a")) return;
        onPick(Math.round(positionAt(e.clientX)), false);
      }}
    >
      <div ref={track} className="scale-track">
        <span className="scale-ticks" aria-hidden />
        <ul>
          {stations.map((s, i) => (
            <li
              key={s.id}
              style={{ left: `${(i / LAST) * 100}%` }}
              data-row={i % 2}
            >
              <a
                href={`#${s.id}`}
                draggable={false}
                aria-current={i === station ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  if (!dragged.current) onPick(i, e.detail === 0);
                }}
              >
                {s.name}
              </a>
            </li>
          ))}
        </ul>
        <motion.span className="needle-rail" style={{ x }} aria-hidden>
          <span className="needle" />
        </motion.span>
      </div>
    </nav>
  );
}
