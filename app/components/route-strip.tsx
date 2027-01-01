"use client";

import { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  GraduationCap,
  Layers,
  Mail,
  Mountain,
  Package,
  PenLine,
  type LucideIcon,
} from "lucide-react";
import { goTo } from "../lib/go-to";
import { STOPS } from "../lib/stops";

const ICONS: Record<string, LucideIcon> = {
  projects: Package,
  experience: Briefcase,
  education: GraduationCap,
  year: Mountain,
  stack: Layers,
  blog: PenLine,
  contact: Mail,
};

const TRUCK = 42;

/**
 * The road goes on under the top bar once the hero is behind you. The truck is
 * always where you are on the page, and every stop is a link.
 */
export default function RouteStrip() {
  const navRef = useRef<HTMLElement>(null);
  const truckRef = useRef<HTMLDivElement>(null);
  const [stops, setStops] = useState(STOPS);
  const [shown, setShown] = useState(false);
  const [current, setCurrent] = useState(-1);

  // A section that did not render gets no stop
  useEffect(() => {
    setStops(STOPS.filter(({ id }) => document.getElementById(id)));
  }, []);

  useEffect(() => {
    const truck = truckRef.current!;
    const links = Array.from(navRef.current!.querySelectorAll("a"));
    // Where the page rests at each section, and where its stop is on the strip
    let tops: number[] = [];
    let marks: number[] = [];
    let lastX = 0;

    function place() {
      const y = scrollY;
      let at = -1;
      while (at + 1 < tops.length && y >= tops[at + 1] - 2) at++;
      const from = at < 0 ? 0 : tops[at];
      const to = tops[at + 1];
      const a = at < 0 ? -TRUCK : marks[at];
      const b = marks[at + 1] ?? a;
      const t = to > from ? Math.max(0, (y - from) / (to - from)) : 0;
      const x = a + (b - a) * t;
      truck.style.transform = `translateX(${(x - TRUCK / 2).toFixed(1)}px)`;
      if (Math.abs(x - lastX) > 0.5) {
        truck.toggleAttribute("data-back", x < lastX);
        lastX = x;
      }
      setCurrent(at);
      setShown(y > innerHeight * 0.6);
    }

    function measure() {
      const end = document.documentElement.scrollHeight - innerHeight;
      tops = stops.map(({ id }) => {
        const el = document.getElementById(id)!;
        const margin = parseFloat(getComputedStyle(el).scrollMarginTop);
        return Math.min(el.getBoundingClientRect().top + scrollY - margin, end);
      });
      marks = links.map((a) => a.offsetLeft + a.offsetWidth / 2);
      place();
    }

    // Opening a job or the manifest moves everything below it
    const sizes = new ResizeObserver(measure);
    sizes.observe(document.body);
    sizes.observe(navRef.current!);
    addEventListener("scroll", place, { passive: true });
    addEventListener("resize", measure);
    return () => {
      sizes.disconnect();
      removeEventListener("scroll", place);
      removeEventListener("resize", measure);
    };
  }, [stops]);

  return (
    <div className="route" data-shown={shown || undefined}>
      <nav
        ref={navRef}
        aria-label="On this page"
        className="relative flex border-b-[3px] border-solid border-[var(--ink)] bg-[var(--road)] px-1 text-white sm:px-4 lg:px-[calc(50vw-32rem)]"
      >
        <span
          aria-hidden
          className="absolute inset-x-0 top-[19px] border-t-2 border-dashed border-white/40"
        />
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
              className="route-stop"
            >
              <span aria-hidden className="route-dot" />
              <Icon
                aria-hidden
                className={`size-[18px] sm:hidden ${here ? "hidden" : ""}`}
              />
              <span className={here ? "" : "hidden sm:inline"}>{name}</span>
            </a>
          );
        })}
        <div ref={truckRef} aria-hidden className="route-truck">
          <svg viewBox="0 0 34 18" className="block w-[42px]">
            <g stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round">
              <path d="M1 3h20v11H1Z" fill="var(--truck-body)" />
              <path d="M3.5 6h15v5h-15Z" fill="var(--truck-panel)" />
              <path d="M21 5h7l5 5v4H21Z" fill="var(--paint-gold)" />
              <path d="M23.5 7h4l2.5 3h-6.5Z" fill="#bfe3ee" />
            </g>
            {[6, 13, 27].map((cx) => (
              <circle
                key={cx}
                cx={cx}
                cy="14.5"
                r="3"
                fill="#232842"
                stroke="var(--paint-white)"
                strokeWidth="1"
              />
            ))}
          </svg>
        </div>
      </nav>
    </div>
  );
}
