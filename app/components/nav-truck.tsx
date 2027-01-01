"use client";

import { useEffect, useRef } from "react";

/**
 * A little truck that runs along the bar's bottom edge as the page scrolls.
 * CSS does it with a scroll timeline; the effect stands in where there is none.
 */
export default function NavTruck() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (CSS.supports("animation-timeline: scroll()")) return;
    const el = ref.current!;
    const place = () => {
      const room = document.documentElement.scrollHeight - innerHeight;
      const t = room > 0 ? Math.min(1, scrollY / room) : 0;
      el.style.transform = `translateX(calc((100% - 30px) * ${t}))`;
    };
    place();
    addEventListener("scroll", place, { passive: true });
    addEventListener("resize", place);
    return () => {
      removeEventListener("scroll", place);
      removeEventListener("resize", place);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-[-2px] overflow-hidden motion-reduce:hidden"
    >
      <div ref={ref} className="nav-truck">
        <svg viewBox="0 0 34 18" className="block h-4 w-[30px]">
          <g stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M1 3h20v11H1Z" fill="var(--truck-body)" />
            <path d="M3.5 6h15v5h-15Z" fill="var(--truck-panel)" />
            <path d="M21 5h7l5 5v4H21Z" fill="var(--paint-gold)" />
            <path d="M23.5 7h4l2.500 3h-6.5Z" fill="#bfe3ee" />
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
    </div>
  );
}
