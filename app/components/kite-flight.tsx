"use client";

import { useEffect, useRef } from "react";
import Kite from "./art/kite";

type Pt = { x: number; y: number };
type Link = Pt & { px: number; py: number };

const TAIL = 16;
const SEG = 10;
const clamp = (n: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, n));

function crosses(a: Pt, b: Pt, c: Pt, d: Pt): Pt | null {
  const den = (b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x);
  if (!den) return null;
  const t = ((c.x - a.x) * (d.y - c.y) - (c.y - a.y) * (d.x - c.x)) / den;
  const u = ((c.x - a.x) * (b.y - a.y) - (c.y - a.y) * (b.x - a.x)) / den;
  if (t < 0 || t > 1 || u < 0 || u > 1) return null;
  return { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) };
}

/**
 * The flight box. The kite is a damped spring chasing the pointer, the string
 * has its own slower spring so it whips, and the tail is a verlet chain.
 * Everything is written straight to the DOM; the loop stops when at rest.
 */
export default function KiteFlight({
  children,
}: {
  children?: React.ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const kite = useRef<HTMLButtonElement>(null);
  const string = useRef<SVGPathElement>(null);
  const tail = useRef<SVGPathElement>(null);
  const bows = useRef<SVGGElement>(null);
  const lattai = useRef<HTMLDivElement>(null);
  const spool = useRef<SVGGElement>(null);
  const rival = useRef<HTMLDivElement>(null);
  const rivalLine = useRef<SVGPathElement>(null);
  const shout = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = box.current!;
    const stringEl = string.current!;
    const tailEl = tail.current!;
    const bowsEl = bows.current!;
    const lattaiEl = lattai.current!;
    const spoolEl = spool.current!;
    const rivalEl = rival.current!;
    const rivalLineEl = rivalLine.current!;
    const shoutEl = shout.current!;
    const hintEl = hint.current!;
    const button = kite.current!;
    const stage = el.closest("section") ?? el;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let L: Pt = { x: 0, y: 0 }; // lattai
    let R: Pt = { x: 0, y: 0 }; // rival kite
    let RE: Pt = { x: 0, y: 0 }; // end of rival line
    let home: Pt = { x: 0, y: 0 };
    const pos: Pt = { x: 0, y: 0 };
    const vel: Pt = { x: 0, y: 0 };
    const target: Pt = { x: 0, y: 0 };
    const ctrl: Pt = { x: 0, y: 0 };
    const ctrlVel: Pt = { x: 0, y: 0 };
    let angle = 0;
    let angleVel = 0;
    let chain: Link[] = [];
    let raf = 0;
    let last = 0;
    let visible = true;
    let armed = false; // no cuts until someone is flying
    let dragging: number | null = null;
    let swept: Pt[] = []; // our string on the previous frame
    let seenAt: (Pt & { t: number }) | null = null; // last pointer sample
    const grab: Pt = { x: 0, y: 0 };
    const cut = { on: false, x: 0, y: 0, vy: 0, t: 0 };
    let revive: ReturnType<typeof setTimeout> | undefined;
    let quiet: ReturnType<typeof setTimeout> | undefined;

    const size = () => button.offsetWidth;
    const limit = (p: Pt) => ({
      x: clamp(p.x, size() * 0.55, W - size() * 0.55),
      y: clamp(p.y, size() * 0.6, H * (W < 480 ? 0.55 : 0.68)),
    });

    function paint() {
      const s = size();
      const h = s * 1.08;
      button.style.transform = `translate3d(${pos.x - s / 2}px, ${pos.y - h * 0.46}px, 0) rotate(${angle}deg)`;
      const rad = (angle * Math.PI) / 180;
      const bridle = {
        x: pos.x - Math.sin(rad) * h * 0.08,
        y: pos.y + Math.cos(rad) * h * 0.08,
      };
      stringEl.setAttribute(
        "d",
        `M${L.x} ${L.y}Q${ctrl.x} ${ctrl.y} ${bridle.x} ${bridle.y}`,
      );
      let d = `M${chain[0].x} ${chain[0].y}`;
      for (let i = 1; i < TAIL - 1; i++) {
        const a = chain[i];
        const b = chain[i + 1];
        d += `Q${a.x} ${a.y} ${(a.x + b.x) / 2} ${(a.y + b.y) / 2}`;
      }
      tailEl.setAttribute("d", d);
      Array.from(bowsEl.children).forEach((bow, k) => {
        const i = 4 + k * 4;
        const p = chain[Math.min(i, TAIL - 1)];
        const q = chain[Math.min(i, TAIL - 1) - 1];
        const turn = (Math.atan2(p.y - q.y, p.x - q.x) * 180) / Math.PI - 90;
        bow.setAttribute(
          "transform",
          `translate(${p.x} ${p.y}) rotate(${turn}) scale(${s / 130})`,
        );
      });
    }

    const anchor = (): Pt => {
      const rad = (angle * Math.PI) / 180;
      const r = size() * 0.55;
      return { x: pos.x - Math.sin(rad) * r, y: pos.y + Math.cos(rad) * r };
    };

    const sagPoint = (): Pt => {
      const dist = Math.hypot(pos.x - L.x, pos.y - L.y);
      const slack = clamp(H * 0.24 - (dist / H) * 40, 30, 120);
      return {
        x: (L.x + pos.x) / 2 + slack * 0.5,
        y: (L.y + pos.y) / 2 + slack,
      };
    };

    // Lay the tail out as it would hang in a light breeze
    function hang() {
      const a = anchor();
      chain = Array.from({ length: TAIL }, (_, i) => {
        const x = a.x + i * SEG * 0.5 + Math.sin(i * 0.8) * 4;
        const y = a.y + i * SEG * 0.82;
        return { x, y, px: x, py: y };
      });
    }

    const rivalBend = (): Pt => ({
      x: (R.x + RE.x) / 2 - 18,
      y: (R.y + RE.y) / 2 + 30,
    });

    function placeRival() {
      const s = rivalEl.offsetWidth;
      rivalEl.style.transform = `translate3d(${R.x - s / 2}px, ${R.y - s / 2}px, 0) rotate(-14deg)`;
      rivalLineEl.setAttribute(
        "d",
        `M${R.x} ${R.y + 4}Q${rivalBend().x} ${rivalBend().y} ${RE.x} ${RE.y}`,
      );
    }

    function measure() {
      const b = el.getBoundingClientRect();
      const l = lattaiEl.getBoundingClientRect();
      W = b.width;
      H = b.height;
      L = { x: l.left - b.left + l.width / 2, y: l.top - b.top + l.height / 2 };
      const narrow = W < 480;
      home = { x: W * (narrow ? 0.44 : 0.46), y: H * (narrow ? 0.3 : 0.25) };
      R = { x: W * (narrow ? 0.72 : 0.8), y: H * (narrow ? 0.18 : 0.4) };
      RE = { x: W * (narrow ? 0.96 : 1.08), y: H * 0.86 };
      if (!cut.on) placeRival();
    }

    function settleAt(p: Pt) {
      pos.x = target.x = p.x;
      pos.y = target.y = p.y;
      vel.x = vel.y = 0;
      angle = 12;
      angleVel = 0;
      Object.assign(ctrl, sagPoint());
      ctrlVel.x = ctrlVel.y = 0;
      hang();
      paint();
      swept = [];
    }

    function doCut(at: Pt) {
      cut.on = true;
      cut.x = R.x;
      cut.y = R.y;
      cut.vy = -60;
      cut.t = 0;
      rivalLineEl.style.opacity = "0";
      const s = shoutEl;
      s.style.left = `${clamp(at.x, 60, W - 60)}px`;
      s.style.top = `${clamp(at.y, 50, H - 50)}px`;
      s.dataset.on = "true";
      s.textContent = "चेट!";
      clearTimeout(quiet);
      quiet = setTimeout(() => (s.dataset.on = "false"), 1400);
      hintEl.textContent = "Chet! Their kite is gone.";
      clearTimeout(revive);
      revive = setTimeout(() => {
        cut.on = false;
        const r = rivalEl;
        r.style.opacity = "0";
        placeRival();
        r.style.transition = "opacity 500ms ease";
        r.style.opacity = "1";
        rivalLineEl.style.opacity = "1";
        hintEl.textContent = "A new rival is up.";
      }, 4500);
      rivalEl.style.transition = "none";
    }

    const curve = (a: Pt, c: Pt, b: Pt) =>
      Array.from({ length: 15 }, (_, i) => {
        const t = i / 14;
        const u = 1 - t;
        return {
          x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
          y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
        };
      });

    // Their line as it is drawn, plus the height of their kite above it
    const theirs = () => [
      { x: R.x, y: R.y - 34 },
      ...curve({ x: R.x, y: R.y + 4 }, rivalBend(), RE),
    ];

    function meets(a: Pt, b: Pt, line: Pt[]) {
      for (let i = 1; i < line.length; i++) {
        const hit = crosses(a, b, line[i - 1], line[i]);
        if (hit) return hit;
      }
      return null;
    }

    // Each frame: do the strings cross, or did ours jump over theirs since the
    // last one? A slow drift is not a cut.
    function checkCut() {
      const ours = curve(L, ctrl, pos);
      const before = swept;
      swept = ours;
      if (!armed || cut.on || Math.hypot(vel.x, vel.y) < 120) return;
      const line = theirs();
      for (let i = 1; i < ours.length; i++) {
        const hit =
          meets(ours[i - 1], ours[i], line) ??
          (before[i] && meets(before[i], ours[i], line));
        if (hit) return doCut(hit);
      }
    }

    // A fast sweep of the hand across their line cuts it too, even though the
    // kite itself lags behind the pointer
    function sweep(e: PointerEvent) {
      const now = { ...local(e), t: e.timeStamp };
      const from = seenAt;
      seenAt = now;
      if (!from || cut.on || now.t - from.t > 120) return;
      const dist = Math.hypot(now.x - from.x, now.y - from.y);
      if (dist < 12 || (dist / Math.max(now.t - from.t, 8)) * 1000 < 350)
        return;
      const hit = meets(from, now, theirs());
      if (hit) {
        doCut(hit);
        wake();
      }
    }

    function step(dt: number) {
      vel.x += ((target.x - pos.x) * 42 - vel.x * 7.2) * dt;
      vel.y += ((target.y - pos.y) * 42 - vel.y * 7.2) * dt;
      pos.x += vel.x * dt;
      pos.y += vel.y * dt;

      const lean = clamp(12 + vel.x * 0.075, -38, 48);
      angleVel += ((lean - angle) * 90 - angleVel * 9) * dt;
      angle += angleVel * dt;

      const s = sagPoint();
      ctrlVel.x += ((s.x - ctrl.x) * 55 - ctrlVel.x * 6.5) * dt;
      ctrlVel.y += ((s.y - ctrl.y) * 55 - ctrlVel.y * 6.5) * dt;
      ctrl.x += ctrlVel.x * dt;
      ctrl.y += ctrlVel.y * dt;

      const a = anchor();
      chain[0] = { x: a.x, y: a.y, px: a.x, py: a.y };
      let moved = 0;
      for (let i = 1; i < TAIL; i++) {
        const p = chain[i];
        const dx = (p.x - p.px) * 0.93;
        const dy = (p.y - p.py) * 0.93;
        p.px = p.x;
        p.py = p.y;
        p.x += dx + 380 * dt * dt;
        p.y += dy + 640 * dt * dt;
        moved += Math.abs(dx) + Math.abs(dy);
      }
      for (let n = 0; n < 4; n++)
        for (let i = 1; i < TAIL; i++) {
          const p = chain[i];
          const o = chain[i - 1];
          const d = Math.hypot(p.x - o.x, p.y - o.y) || 1;
          p.x = o.x + ((p.x - o.x) / d) * SEG;
          p.y = o.y + ((p.y - o.y) / d) * SEG;
        }

      if (cut.on && cut.y < H + 120) {
        cut.t += dt;
        cut.vy = Math.min(cut.vy + 240 * dt, 120);
        cut.y += cut.vy * dt;
        cut.x += (Math.cos(cut.t * 3.4) * 90 - 20) * dt;
        const half = rivalEl.offsetWidth / 2;
        rivalEl.style.transform = `translate3d(${cut.x - half}px, ${cut.y - half}px, 0) rotate(${Math.sin(cut.t * 3.4) * 55 + cut.t * 30}deg)`;
        if (cut.y > H * 0.7)
          rivalEl.style.opacity = `${clamp((H - cut.y) / (H * 0.3), 0, 1)}`;
        moved += 10;
      }

      return (
        dragging !== null ||
        moved > 1.2 ||
        Math.hypot(target.x - pos.x, target.y - pos.y) > 0.8 ||
        Math.hypot(vel.x, vel.y) > 3 ||
        Math.hypot(ctrlVel.x, ctrlVel.y) > 3 ||
        Math.abs(angleVel) > 2
      );
    }

    function frame(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      // two sub-steps keep the springs stable on slow frames
      step(dt / 2);
      const busy = step(dt / 2);
      checkCut();
      paint();
      spoolEl.style.transform = `translateY(${((pos.x + pos.y) / 6) % 8}px)`;
      raf = busy && visible ? requestAnimationFrame(frame) : 0;
    }

    function wake() {
      if (raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    const local = (e: PointerEvent): Pt => {
      const b = el.getBoundingClientRect();
      return { x: e.clientX - b.left, y: e.clientY - b.top };
    };

    function follow(e: PointerEvent) {
      if (still || e.pointerType !== "mouse" || dragging !== null) return;
      armed = true;
      sweep(e);
      Object.assign(target, limit(local(e)));
      wake();
    }
    function leave(e: PointerEvent) {
      if (still || e.pointerType !== "mouse" || dragging !== null) return;
      armed = false;
      seenAt = null;
      Object.assign(target, home);
      wake();
    }

    function down(e: PointerEvent) {
      if (dragging !== null || e.button !== 0) return;
      dragging = e.pointerId;
      armed = true;
      button.setPointerCapture(e.pointerId);
      const p = local(e);
      grab.x = pos.x - p.x;
      grab.y = pos.y - p.y;
    }
    function move(e: PointerEvent) {
      if (e.pointerId !== dragging) return;
      if (!still) sweep(e);
      const p = local(e);
      const next = limit({ x: p.x + grab.x, y: p.y + grab.y });
      if (still) return settleAt(next);
      Object.assign(target, next);
      wake();
    }
    function up(e: PointerEvent) {
      if (e.pointerId !== dragging) return;
      dragging = null;
      seenAt = null;
      wake();
    }
    function key(e: KeyboardEvent) {
      const dir: Record<string, [number, number]> = {
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
      };
      const d = dir[e.key];
      if (!d) return;
      e.preventDefault();
      armed = true;
      const next = limit({ x: target.x + d[0] * 120, y: target.y + d[1] * 60 });
      if (still) return settleAt(next);
      Object.assign(target, next);
      wake();
    }

    measure();
    settleAt(home);
    if (!still) {
      // One launch: the kite lifts off from the roof
      pos.x = L.x + 60;
      pos.y = L.y - 100;
      angle = 40;
      Object.assign(ctrl, sagPoint());
      hang();
      paint();
      wake();
    }
    el.dataset.ready = "true";

    const resize = new ResizeObserver(() => {
      if (!el.clientWidth || (el.clientWidth === W && el.clientHeight === H))
        return;
      measure();
      settleAt(home);
    });
    resize.observe(el);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    seen.observe(el);

    stage.addEventListener("pointermove", follow as EventListener);
    stage.addEventListener("pointerleave", leave as EventListener);
    button.addEventListener("pointerdown", down);
    button.addEventListener("pointermove", move);
    button.addEventListener("pointerup", up);
    button.addEventListener("pointercancel", up);
    button.addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      clearTimeout(revive);
      clearTimeout(quiet);
      resize.disconnect();
      seen.disconnect();
      stage.removeEventListener("pointermove", follow as EventListener);
      stage.removeEventListener("pointerleave", leave as EventListener);
      button.removeEventListener("pointerdown", down);
      button.removeEventListener("pointermove", move);
      button.removeEventListener("pointerup", up);
      button.removeEventListener("pointercancel", up);
      button.removeEventListener("keydown", key);
    };
  }, []);

  return (
    <div ref={box} className="group/flight relative h-full w-full">
      {children}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-data-[ready=true]/flight:opacity-100">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          fill="none"
          aria-hidden
        >
          <path ref={rivalLine} stroke="var(--line)" strokeWidth="1.2" />
          <path ref={string} stroke="var(--line)" strokeWidth="1.8" />
          <path ref={tail} stroke="#d42f3f" strokeWidth="2.5" />
          <g ref={bows}>
            {["#fffdf7", "#f7a81b", "#c9256b"].map((c) => (
              <path key={c} d="M0 0-13-7v14Zm0 0 13-7v14Z" fill={c} />
            ))}
          </g>
        </svg>
        <div
          ref={rival}
          className="cut pointer-events-none absolute left-0 top-0 w-12 sm:w-16"
        >
          <Kite pattern="rival" className="block w-full" />
        </div>
        <button
          ref={kite}
          type="button"
          aria-label="Your kite. Drag it, or steer it with the arrow keys."
          className="cut absolute left-0 top-0 w-24 cursor-grab touch-none select-none will-change-transform active:cursor-grabbing sm:w-36"
          style={{ transformOrigin: "50% 46%" }}
        >
          <Kite pattern="hero" className="block w-full" />
        </button>
      </div>
      <div
        ref={shout}
        role="status"
        className="shout sheet pointer-events-none absolute z-10 -ml-16 -mt-24 w-32 !bg-[var(--marigold)] py-1 text-center font-heading text-5xl leading-tight text-[#1c2056]"
      />
      {/* the lattai, held at the edge of the roof */}
      <div
        ref={lattai}
        className="absolute bottom-3 left-[8.25rem] h-14 w-20 sm:left-[15rem]"
      >
        <svg viewBox="0 0 80 56" className="cut h-full w-full" aria-hidden>
          <path d="M0 24h80v8H0Z" fill="#8a5a2d" />
          <rect x="16" y="12" width="48" height="32" fill="#fffdf7" />
          <svg x="16" y="12" width="48" height="32">
            <g ref={spool} stroke="#c9256b" strokeWidth="3">
              <path d="M0-5l48 4M0 3l48 4M0 11l48 4M0 19l48 4M0 27l48 4M0 35l48 4" />
            </g>
          </svg>
          <path d="M10 6h8v44h-8ZM62 6h8v44h-8Z" fill="#b9834a" />
        </svg>
      </div>
      <p
        ref={hint}
        aria-live="polite"
        className="sheet pointer-events-none absolute bottom-3 right-0 max-w-[8rem] px-2.5 py-1.5 text-[13px] font-semibold leading-tight sm:max-w-[15rem] sm:text-[14px]"
      >
        <span className="sm:hidden">Drag to fly. Flick to cut.</span>
        <span className="hidden sm:inline">
          Flick your line across the other kite&apos;s string to cut it.
        </span>
      </p>
    </div>
  );
}
