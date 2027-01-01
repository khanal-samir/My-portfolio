"use client";

import { useEffect, useRef } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import { LAST, stations } from "./stations";

export const DEGREES = 48; // knob rotation between two stations

type Props = {
  pos: MotionValue<number>;
  station: number;
  onGrab: () => void;
  onTurn: (position: number) => void;
  onRelease: (velocity: number) => void;
  onStep: (station: number) => void;
};

export default function Knob({
  pos,
  station,
  onGrab,
  onTurn,
  onRelease,
  onStep,
}: Props) {
  const rotate = useTransform(pos, (p) => (p - LAST / 2) * DEGREES);
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; angle: number; raw: number } | null>(null);

  function angleAt(e: { clientX: number; clientY: number }) {
    const box = ref.current!.getBoundingClientRect();
    const dx = e.clientX - box.left - box.width / 2;
    const dy = e.clientY - box.top - box.height / 2;
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  }

  // Wheel needs a non-passive listener so the page does not scroll as well
  const wheel = useRef({ onGrab, onTurn, onRelease });
  wheel.current = { onGrab, onTurn, onRelease };
  useEffect(() => {
    const el = ref.current!;
    let raw: number | null = null;
    let idle: ReturnType<typeof setTimeout>;
    function turn(e: WheelEvent) {
      e.preventDefault();
      if (raw === null) {
        wheel.current.onGrab();
        raw = pos.get();
      }
      const delta =
        Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const px = e.deltaMode === 1 ? delta * 40 : delta;
      // One mouse notch is about 100px; that should move one station
      raw = Math.max(
        -0.15,
        Math.min(LAST + 0.15, raw + Math.max(-70, Math.min(70, px)) / 110),
      );
      wheel.current.onTurn(raw);
      clearTimeout(idle);
      idle = setTimeout(() => {
        raw = null;
        wheel.current.onRelease(0);
      }, 160);
    }
    el.addEventListener("wheel", turn, { passive: false });
    return () => {
      el.removeEventListener("wheel", turn);
      clearTimeout(idle);
    };
  }, [pos]);

  function release(e: React.PointerEvent) {
    if (drag.current?.id !== e.pointerId) return;
    drag.current = null;
    ref.current!.removeAttribute("data-held");
    onRelease(pos.getVelocity());
  }

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label="Tuning knob"
      aria-valuemin={0}
      aria-valuemax={LAST}
      aria-valuenow={station}
      aria-valuetext={stations[station].name}
      className="knob"
      onPointerDown={(e) => {
        if (drag.current || e.button !== 0) return;
        e.preventDefault();
        ref.current!.setPointerCapture(e.pointerId);
        ref.current!.setAttribute("data-held", "");
        onGrab();
        drag.current = { id: e.pointerId, angle: angleAt(e), raw: pos.get() };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (d?.id !== e.pointerId) return;
        const angle = angleAt(e);
        // Shortest way round, so crossing 180 degrees does not jump
        const delta = ((angle - d.angle + 540) % 360) - 180;
        d.angle = angle;
        d.raw = Math.max(-0.6, Math.min(LAST + 0.6, d.raw + delta / DEGREES));
        onTurn(d.raw);
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onKeyDown={(e) => {
        const to = {
          ArrowLeft: station - 1,
          ArrowDown: station - 1,
          ArrowRight: station + 1,
          ArrowUp: station + 1,
          Home: 0,
          End: LAST,
        }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        onStep(Math.max(0, Math.min(LAST, to)));
      }}
    >
      {/* The light on the metal stays put; only the grip and mark turn */}
      <motion.span className="knob-grip" style={{ rotate }} />
      <span className="knob-cap" />
      <motion.span className="knob-turn" style={{ rotate }}>
        <span className="knob-mark" />
      </motion.span>
    </div>
  );
}
