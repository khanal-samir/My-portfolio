"use client";

import { useEffect, useRef } from "react";

/** Edge fades and a slim slider that show when the display has more below */
export default function ScrollCue({
  display,
  station,
}: {
  display: React.RefObject<HTMLDivElement>;
  station: number;
}) {
  const cue = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLSpanElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const panel =
      display.current?.querySelectorAll<HTMLElement>("[data-station]")[station];
    if (!panel) return;

    function update() {
      const { scrollTop, scrollHeight, clientHeight } = panel!;
      const hidden = scrollHeight - clientHeight;
      const box = cue.current!;
      box.dataset.scrolls = String(hidden > 4);
      box.dataset.above = String(scrollTop > 4);
      box.dataset.below = String(hidden - scrollTop > 4);
      if (hidden <= 4) return;
      const room = track.current!.clientHeight;
      const size = Math.max(28, (room * clientHeight) / scrollHeight);
      thumb.current!.style.height = `${size}px`;
      thumb.current!.style.transform = `translateY(${
        (room - size) * Math.min(1, scrollTop / hidden)
      }px)`;
    }

    // Fonts and images change the height of the content after first paint
    const resize = new ResizeObserver(update);
    resize.observe(panel);
    Array.from(panel.children).forEach((child) => resize.observe(child));
    panel.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      panel.removeEventListener("scroll", update);
    };
  }, [display, station]);

  return (
    <div ref={cue} className="scroll-cue" aria-hidden>
      <span className="scroll-fade scroll-fade-top" />
      <span className="scroll-fade scroll-fade-bottom" />
      <span ref={track} className="scroll-track">
        <span ref={thumb} className="scroll-thumb" />
      </span>
    </div>
  );
}
