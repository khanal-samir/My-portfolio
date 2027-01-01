"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * The two dark-mode layers: a warm pool on the table under everything, and a
 * gentle falloff over everything. Both are centred on the striker's match if
 * the page has one, clamped so the light stays with you as you scroll.
 */
export default function LampLight() {
  const pathname = usePathname();
  useEffect(() => {
    let frame = 0;
    const place = () => {
      frame = 0;
      const match = document.getElementById("flame-point");
      const box = match?.getBoundingClientRect();
      const x = box ? box.left : innerWidth * 0.82;
      const y = box ? Math.min(Math.max(box.top, 90), innerHeight * 0.82) : 60;
      document.documentElement.style.setProperty("--flame-x", `${x}px`);
      document.documentElement.style.setProperty("--flame-y", `${y}px`);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(place);
    };
    place();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    return () => {
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <>
      <div aria-hidden className="pool" />
      <div aria-hidden className="falloff" />
    </>
  );
}
