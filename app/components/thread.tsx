"use client";

import { useEffect, useRef, useState } from "react";

/**
 * One kite string running down the page. It stays in the side margins and
 * crosses over in the gaps between sections. Scrolling reveals it by clipping.
 */
export default function Thread() {
  const ref = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState({ w: 0, h: 0, d: "" });

  useEffect(() => {
    const layer = ref.current!;
    const page = layer.parentElement!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let height = 0;
    let start = 0;

    const reveal = () => {
      raf = 0;
      if (still) return;
      const seen = innerHeight * 0.72 - page.getBoundingClientRect().top;
      const hidden = Math.max(0, height - Math.max(seen, start));
      layer.style.clipPath = `inset(0 0 ${hidden}px 0)`;
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(reveal);
    };

    const build = () => {
      const w = page.clientWidth;
      const h = page.offsetHeight;
      const stops = Array.from(
        page.querySelectorAll<HTMLElement>(":scope > [data-thread]"),
      );
      const reel = page.querySelector<HTMLElement>("[data-parapet]");
      if (!reel || !stops.length) return;
      height = h;

      const gutter = Math.max(9, (w - 1152) / 2 - 28);
      const side = [w - gutter, gutter];
      let x = w * 0.5;
      let y = reel.offsetTop + reel.offsetHeight;
      start = y;
      let d = `M${x} ${y}`;
      stops.forEach((stop, i) => {
        const next = side[i % 2];
        const top = stop.offsetTop;
        // cross over in the padding above the section, with one loose curl
        const dir = next > x ? 1 : -1;
        const mid = w / 2;
        const yy = top + 38;
        d += `C${x} ${top + 46} ${mid - dir * 90} ${yy} ${mid} ${yy}`;
        d += `c${dir * 30} 0 ${dir * 30} -30 ${dir * 6} -30c${-dir * 22} 0 ${-dir * 16} 30 ${dir * 16} 30`;
        d += `C${next - dir * 60} ${yy} ${next} ${top + 40} ${next} ${top + 100}`;
        // then sag gently down the margin
        const end = top + stop.offsetHeight - 40;
        const half = (top + 100 + end) / 2;
        const bow = next < w / 2 ? 7 : -7;
        d += `Q${next + bow} ${half} ${next} ${end}`;
        x = next;
        y = end;
      });
      d += `C${x} ${h - 20} ${w / 2} ${h - 60} ${w / 2} ${h}`;
      setLine({ w, h, d });
      reveal();
    };

    const resize = new ResizeObserver(build);
    resize.observe(page);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      <svg width={line.w} height={line.h} fill="none">
        <path d={line.d} stroke="var(--thread)" strokeWidth="2" />
      </svg>
    </div>
  );
}
