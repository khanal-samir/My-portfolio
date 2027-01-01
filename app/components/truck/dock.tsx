"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Briefcase,
  GraduationCap,
  Layers,
  Mail,
  Megaphone,
  Mountain,
  Package,
  PenLine,
  Truck as TruckIcon,
  type LucideIcon,
} from "lucide-react";
import { goTo } from "../../lib/go-to";
import { honk } from "../../lib/horn";
import { STOPS } from "../../lib/stops";
import Truck from "./truck";

const ICONS: Record<string, LucideIcon> = {
  projects: Package,
  experience: Briefcase,
  education: GraduationCap,
  year: Mountain,
  stack: Layers,
  blog: PenLine,
  contact: Mail,
};

const TAP_MS = 250;
const TOP_SPEED = 1300; // page px per second

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

/**
 * Once the hero is behind you the truck carries on along the bottom of the
 * screen. Scrolling drives it, and driving it scrolls the page.
 */
export default function Dock() {
  const laneRef = useRef<HTMLElement>(null);
  const truckRef = useRef<HTMLDivElement>(null);
  const wavesRef = useRef<SVGSVGElement>(null);
  const api = useRef<{
    hold: () => void;
    release: () => void;
    hop: () => void;
    next: () => void;
  }>();
  const pressedAt = useRef(0);
  const [stops, setStops] = useState(STOPS);
  const [shown, setShown] = useState(false);
  const [current, setCurrent] = useState(-1);

  // A section that did not render gets no stop
  useEffect(() => {
    setStops(STOPS.filter(({ id }) => document.getElementById(id)));
  }, []);

  useEffect(() => {
    const truck = truckRef.current!;
    const lane = laneRef.current!;
    const body = truck.querySelector<HTMLElement>("[data-body]")!;
    const wheels = Array.from(
      truck.querySelectorAll<HTMLElement>("[data-wheel]"),
    );
    const links = Array.from(lane.querySelectorAll("a"));

    // Page positions of the sections, and where their stops are on the lane.
    // The first pair is the spot where the truck drives in from the left.
    let ys: number[] = [0];
    let xs: number[] = [0];
    let end = 0;
    let width = 0;

    let frame = 0;
    let last = 0;
    let lastY = scrollY;
    let held = false;
    let v = 0; // our own driving, on top of any scrolling
    let at = 0;
    let slow = 0;
    const lean = { p: 0, v: 0 };
    const hop = { p: 0, v: 0 };

    function measure() {
      end = document.documentElement.scrollHeight - innerHeight;
      width = truck.offsetWidth;
      const scene = document.querySelector("[data-scene]");
      const start = scene
        ? scene.getBoundingClientRect().bottom + scrollY - 220
        : 0;
      ys = [start];
      xs = [-width];
      links.forEach((a, i) => {
        const el = document.getElementById(stops[i].id)!;
        const margin = parseFloat(getComputedStyle(el).scrollMarginTop);
        const top = el.getBoundingClientRect().top + scrollY - margin;
        ys.push(Math.min(top, end));
        xs.push(a.offsetLeft + a.offsetWidth / 2);
      });
      paint();
    }

    /** Reads `v` off one list and returns the matching value from the other. */
    function map(v: number, from: number[], to: number[]) {
      let i = 0;
      while (i < from.length - 2 && v >= from[i + 1]) i++;
      const span = from[i + 1] - from[i];
      const t = span > 0 ? clamp((v - from[i]) / span, 0, 1) : 1;
      return to[i] + (to[i + 1] - to[i]) * t;
    }

    function paint() {
      const y = scrollY;
      const x = map(y, ys, xs);
      truck.style.transform = `translateX(${(x - width / 2).toFixed(1)}px)`;
      body.style.transform = `translateY(${hop.p.toFixed(2)}px) rotate(${lean.p.toFixed(3)}deg)`;
      const turn = still() ? 0 : y / 40;
      for (const w of wheels) w.style.transform = `rotate(${turn}rad)`;
      let here = -1;
      while (here + 2 < ys.length && y >= ys[here + 2] - 2) here++;
      setCurrent(here);
      setShown(y > ys[0]);
    }

    const spring = (s: { p: number; v: number }, to: number, dt: number) => {
      s.v += ((to - s.p) * 210 - s.v * 11) * dt;
      s.p += s.v * dt;
      return Math.abs(s.v) > 0.05 || Math.abs(s.p - to) > 0.02;
    };

    function tick(now: number) {
      const dt = clamp((now - last) / 1000, 0.001, 0.033);
      last = now;

      if (held) v += (TOP_SPEED - v) * Math.min(1, 2.4 * dt);
      else v *= Math.exp(-3.2 * dt);
      if (v < 12 && !held) v = 0;
      if (v) {
        // Somebody else may have scrolled since the last frame
        if (Math.abs(scrollY - at) > 2) at = scrollY;
        at = Math.min(end, at + v * dt);
        scrollTo({ top: at, behavior: "instant" });
        if (at >= end) v = 0;
      }

      const y = scrollY;
      const speed = (y - lastY) / dt;
      lastY = y;
      slow += (speed - slow) * Math.min(1, dt / 0.12);
      const push = still() ? 0 : clamp((speed - slow) * -0.0016, -2.6, 2.6);
      const a = spring(lean, push, dt);
      const b = spring(hop, 0, dt);
      paint();
      frame =
        held || v || a || b || Math.abs(slow) > 2
          ? requestAnimationFrame(tick)
          : 0;
    }

    function wake() {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    const onScroll = () => (still() ? paint() : wake());
    const stop = () => {
      held = false;
    };
    // The visitor's own scrolling always wins over a coasting truck
    const letTheVisitorScroll = () => {
      held = false;
      v = 0;
    };

    // Dragging the truck along the road scrubs through the page
    let grab: { id: number; x: number; off: number; on: boolean } | undefined;
    function down(e: PointerEvent) {
      if (grab || e.button !== 0) return;
      const off = e.clientX - map(scrollY, ys, xs);
      grab = { id: e.pointerId, x: e.clientX, off, on: false };
    }
    function move(e: PointerEvent) {
      if (!grab || grab.id !== e.pointerId) return;
      if (!grab.on) {
        if (Math.abs(e.clientX - grab.x) < 5) return;
        grab.on = true;
        truck.setPointerCapture(e.pointerId);
      }
      const x = clamp(e.clientX - grab.off, xs[1], xs[xs.length - 1]);
      scrollTo({ top: map(x, xs, ys), behavior: "instant" });
    }
    function up(e: PointerEvent) {
      if (!grab || grab.id !== e.pointerId) return;
      if (!grab.on && e.type === "pointerup") api.current!.hop();
      grab = undefined;
    }

    api.current = {
      hold() {
        at = scrollY;
        held = true;
        wake();
      },
      release: stop,
      hop() {
        if (still()) return;
        hop.v = -150;
        wake();
      },
      next() {
        held = false;
        v = 0;
        const i = ys.findIndex((top, n) => n > 0 && top > scrollY + 4);
        const top = i < 0 || scrollY >= end - 2 ? 0 : ys[i];
        scrollTo({ top, behavior: still() ? "instant" : "smooth" });
      },
    };

    // Opening a job or the manifest moves everything below it
    const sizes = new ResizeObserver(measure);
    sizes.observe(document.body);
    sizes.observe(lane);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", measure);
    addEventListener("wheel", letTheVisitorScroll, { passive: true });
    // Capture, so a press on Drive cancels first and then starts afresh
    addEventListener("pointerdown", letTheVisitorScroll, true);
    addEventListener("blur", stop);
    document.addEventListener("visibilitychange", stop);
    truck.addEventListener("pointerdown", down);
    truck.addEventListener("pointermove", move);
    truck.addEventListener("pointerup", up);
    truck.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", measure);
      removeEventListener("wheel", letTheVisitorScroll);
      removeEventListener("pointerdown", letTheVisitorScroll, true);
      removeEventListener("blur", stop);
      document.removeEventListener("visibilitychange", stop);
      truck.removeEventListener("pointerdown", down);
      truck.removeEventListener("pointermove", move);
      truck.removeEventListener("pointerup", up);
      truck.removeEventListener("pointercancel", up);
    };
  }, [stops]);

  function press(e: React.PointerEvent<HTMLButtonElement>) {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pressedAt.current = e.timeStamp;
    if (!atEnd && !still()) api.current?.hold();
  }

  function letGo(e: React.PointerEvent) {
    if (!pressedAt.current) return;
    const tapped =
      e.type === "pointerup" &&
      (atEnd || still() || e.timeStamp - pressedAt.current < TAP_MS);
    pressedAt.current = 0;
    api.current?.release();
    if (tapped) api.current?.next();
  }

  function sound() {
    honk();
    api.current?.hop();
    wavesRef.current?.animate(
      [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }],
      { duration: 900, easing: "ease-out" },
    );
  }

  const atEnd = current === stops.length - 1;
  const DriveIcon = atEnd ? ArrowUp : TruckIcon;

  return (
    <div className="dock" data-shown={shown || undefined}>
      <div className="mx-auto flex max-w-5xl items-center gap-2 px-2 sm:gap-4 sm:px-4">
        <nav
          ref={laneRef}
          aria-label="On this page"
          className="relative flex min-w-0 flex-1"
        >
          {stops.map(({ id, name }, i) => {
            const Icon = ICONS[id];
            const here = i === current;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => goTo(e, id)}
                aria-label={name}
                aria-current={here ? "location" : undefined}
                className="dock-stop"
              >
                <span aria-hidden className="dock-dot" />
                <Icon
                  aria-hidden
                  className={`size-4 sm:hidden ${here ? "hidden" : ""}`}
                />
                <span className={here ? "" : "hidden sm:inline"}>{name}</span>
              </a>
            );
          })}
          <div ref={truckRef} aria-hidden className="dock-truck">
            <Truck />
            <svg
              ref={wavesRef}
              viewBox="0 0 60 80"
              className="absolute left-[97%] top-[30%] w-[12%] opacity-0"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="8"
              strokeLinecap="round"
            >
              <path d="M8 28q8 12 0 24M24 18q16 22 0 44M40 8q24 32 0 64" />
            </svg>
          </div>
        </nav>
        <div className="flex gap-1.5 py-1.5 sm:gap-2">
          <button
            type="button"
            onPointerDown={press}
            onPointerUp={letGo}
            onPointerCancel={letGo}
            // Keyboard and screen reader presses; pointers are handled above
            onClick={(e) => e.detail === 0 && api.current?.next()}
            onContextMenu={(e) => e.preventDefault()}
            aria-label={atEnd ? "Back to the top" : "Drive to the next section"}
            className="sign size-11 touch-none select-none justify-center font-heading lg:w-auto lg:px-3"
          >
            <DriveIcon className="size-5" aria-hidden />
            <span className="hidden lg:inline">
              {atEnd ? "Back to top" : "Hold to drive"}
            </span>
          </button>
          <button
            type="button"
            onClick={sound}
            aria-label="Horn please"
            className="sign size-11 justify-center"
          >
            <Megaphone className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
