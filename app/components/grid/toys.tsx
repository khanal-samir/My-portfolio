"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { email } from "@/app/lib/data";
import { pluck } from "./sound";

export function CopyEmail({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return; // The address is still there to select by hand
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button type="button" onClick={copy} className={`btn ${className}`}>
      {copied ? <Check size={16} /> : <Copy size={16} />}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

const fills = [
  { id: "ultra", label: "Ultramarine", freq: 330 },
  { id: "tangerine", label: "Tangerine", freq: 392 },
  { id: "pink", label: "Pink", freq: 494 },
  { id: "mint", label: "Mint", freq: 587 },
];

/** Paint bucket: recolours the name cell. */
export function Paint() {
  const [fill, setFill] = useState("ultra");
  return (
    <div className="swatches" role="group" aria-label="Fill colour for A1">
      {fills.map((f) => (
        <button
          key={f.id}
          type="button"
          className="swatch"
          data-tone={f.id}
          aria-label={f.label}
          aria-pressed={fill === f.id}
          onClick={() => {
            setFill(f.id);
            pluck(f.freq);
            document
              .querySelector('[data-cell="about"]')
              ?.setAttribute("data-tone", f.id);
          }}
        />
      ))}
    </div>
  );
}

/** A word on a rubber sheet. Drag to pull it; it springs back. */
export function Pull() {
  const word = useRef<HTMLSpanElement>(null);
  const s = useRef({ x: 1, y: 1, vx: 0, vy: 0, tx: 1, ty: 1, raf: 0 });
  const from = useRef<{ x: number; y: number } | null>(null);

  function run() {
    if (s.current.raf) return;
    let last = performance.now();
    const step = (now: number) => {
      const a = s.current;
      let dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      while (dt > 0) {
        const h = Math.min(dt, 1 / 240);
        a.vx += (420 * (a.tx - a.x) - 13 * a.vx) * h;
        a.vy += (420 * (a.ty - a.y) - 13 * a.vy) * h;
        a.x += a.vx * h;
        a.y += a.vy * h;
        dt -= h;
      }
      if (word.current) word.current.style.transform = `scale(${a.x}, ${a.y})`;
      const moving =
        Math.abs(a.tx - a.x) + Math.abs(a.ty - a.y) > 0.001 ||
        Math.abs(a.vx) + Math.abs(a.vy) > 0.01;
      a.raf = moving ? requestAnimationFrame(step) : 0;
    };
    s.current.raf = requestAnimationFrame(step);
  }
  useEffect(() => () => cancelAnimationFrame(s.current.raf), []);

  // The further the pull, the harder it gets
  const give = (d: number) => (0.7 * d) / (1 + Math.abs(d) / 160);
  const release = () => {
    if (!from.current) return;
    from.current = null;
    s.current.tx = 1;
    s.current.ty = 1;
    run();
  };

  return (
    <button
      type="button"
      className="pull"
      aria-label="Pull the word. A rubber toy."
      onPointerDown={(e) => {
        from.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!from.current) return;
        s.current.tx = Math.max(
          0.45,
          1 + give(e.clientX - from.current.x) / 90,
        );
        s.current.ty = Math.max(
          0.45,
          1 + give(e.clientY - from.current.y) / 60,
        );
        run();
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onClick={() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;
        s.current.vx += 5;
        s.current.vy -= 4;
        pluck(220);
        run();
      }}
    >
      <span ref={word} className="pull-word">
        pull
      </span>
    </button>
  );
}
