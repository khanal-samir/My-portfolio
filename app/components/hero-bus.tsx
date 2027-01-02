"use client";

import { useEffect, useRef } from "react";
import { honk } from "../lib/horn";
import Bus from "./bus";

const TOP_RATE = 5;

/** The Samir Express on its round. Scrolling hurries it; pressing it honks. */
export default function HeroBus() {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const bus = ref.current!;
    let frame = 0;
    let last = 0;
    let lastY = scrollY;
    let rate = 1;

    // CSS does the driving; this only changes how fast it plays
    function tick(now: number) {
      const dt = Math.min(Math.max((now - last) / 1000, 0.001), 0.05);
      last = now;
      const speed = Math.abs(scrollY - lastY) / dt;
      lastY = scrollY;
      const to = Math.min(1 + speed / 350, TOP_RATE);
      // Quick to pick up, slower to settle
      rate += (to - rate) * Math.min(1, dt * (to > rate ? 9 : 2.5));
      const settled = speed === 0 && rate < 1.02;
      if (settled) rate = 1;
      for (const a of bus.getAnimations({ subtree: true }))
        if (a instanceof CSSAnimation) a.playbackRate = rate;
      frame = settled ? 0 : requestAnimationFrame(tick);
    }

    function onScroll() {
      if (frame || matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  function sound() {
    honk();
    const bus = ref.current!;
    bus
      .querySelector("[data-honk]")!
      .animate([{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }], {
        duration: 900,
        easing: "ease-out",
      });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    bus
      .querySelector("[data-hop]")!
      .animate(
        [
          { transform: "none", easing: "ease-out" },
          { transform: "translateY(-10px)", easing: "ease-in", offset: 0.4 },
          { transform: "none" },
        ],
        { duration: 320 },
      );
  }

  return (
    <button
      ref={ref}
      type="button"
      aria-label="Honk the bus horn"
      onClick={sound}
      className="hero-bus"
    >
      <span data-hop className="block">
        <Bus />
      </span>
    </button>
  );
}
