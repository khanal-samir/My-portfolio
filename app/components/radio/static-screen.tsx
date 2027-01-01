"use client";

import { useEffect, useRef } from "react";
import { useMotionValueEvent, type MotionValue } from "motion/react";

const W = 220;
const H = 160;

/** Snow over the display. It only draws while the dial is between stations. */
export default function StaticScreen({ off }: { off: MotionValue<number> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);

  function draw() {
    frame.current = 0;
    const el = canvas.current;
    const g = el?.getContext("2d");
    if (!el || !g) return;
    const level = off.get();
    const opacity = Math.min(0.82, level * 1.2);
    el.style.opacity = String(opacity);
    if (opacity < 0.03) return;

    const image = g.createImageData(W, H);
    const roll = (performance.now() / 9) % H;
    for (let y = 0; y < H; y++) {
      // A dark bar rolls down the screen, and some rows tear sideways
      const bar = Math.abs(y - roll) < 14 ? -60 : 0;
      const tear = Math.random() < 0.05 ? 70 : 0;
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const v = 80 + Math.random() * 170 + bar + tear;
        image.data[i] = image.data[i + 1] = image.data[i + 2] = v;
        image.data[i + 3] = 205;
      }
    }
    g.putImageData(image, 0, 0);
    frame.current = requestAnimationFrame(draw);
  }

  useMotionValueEvent(off, "change", () => {
    if (!frame.current) frame.current = requestAnimationFrame(draw);
  });
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <canvas
      ref={canvas}
      width={W}
      height={H}
      aria-hidden
      className="static-screen"
    />
  );
}
