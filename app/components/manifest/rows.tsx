"use client";

import { useEffect, useRef } from "react";

const TOTAL = 100_000;
const H = 30;
const OVER = 10;
const BATCH_ROWS = 5_000; // two cells change in each row

const states = ["Queued", "Synced", "Review"];
const kinds = ["Invoice", "Lead", "Order", "Ticket", "Contact", "Deal"];

/** Integer hash, so every row is the same on every visit. */
const hash = (n: number) => {
  let x = Math.imul(n + 1, 2654435761) >>> 0;
  x ^= x >>> 15;
  x = Math.imul(x, 2246822519) >>> 0;
  return (x ^ (x >>> 13)) >>> 0;
};

const fmt = (n: number) => n.toLocaleString("en-US");

export default function Rows({ onClose }: { onClose: () => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  const space = useRef<HTMLDivElement>(null);
  const inDom = useRef<HTMLElement>(null);
  const current = useRef<HTMLElement>(null);
  const report = useRef<HTMLParagraphElement>(null);
  const update = useRef<() => void>(() => {});

  useEffect(() => {
    const box = scroller.current!;
    const inner = space.current!;
    // How many batches have touched each row
    const bumps = new Uint16Array(TOTAL);
    let pool: HTMLDivElement[] = [];

    const fill = (el: HTMLDivElement, i: number) => {
      const h = hash(i);
      const b = bumps[i];
      const c = el.children;
      el.dataset.row = String(i);
      el.style.transform = `translateY(${i * H}px)`;
      el.toggleAttribute("data-odd", i % 2 === 1);
      c[0].textContent = fmt(i + 1);
      c[1].textContent = `${kinds[h % kinds.length]} ${((h >>> 8) % 9000) + 1000}`;
      const state = ((h >>> 4) + b) % states.length;
      c[2].firstChild!.textContent = states[state];
      (c[2] as HTMLElement).dataset.state = String(state);
      c[3].firstChild!.textContent = fmt(((h >>> 12) + b * 137) % 10_000);
    };

    const render = (force = false) => {
      const first = Math.max(0, Math.floor(box.scrollTop / H) - OVER);
      for (let i = first; i < first + pool.length && i < TOTAL; i++) {
        const el = pool[i % pool.length];
        if (force || el.dataset.row !== String(i)) fill(el, i);
      }
      current.current!.textContent = fmt(
        Math.min(TOTAL, Math.floor(box.scrollTop / H) + 1),
      );
    };

    const build = () => {
      // Leaving the page resizes the box to nothing before cleanup runs
      if (!box.isConnected) return;
      const size = Math.ceil(box.clientHeight / H) + OVER * 2;
      if (size === pool.length) return;
      inner.textContent = "";
      pool = Array.from({ length: size }, () => {
        const el = document.createElement("div");
        el.className = "manifest-row";
        el.innerHTML =
          "<span></span><span></span><span> <i></i></span><span> <i></i></span>";
        inner.appendChild(el);
        return el;
      });
      render(true);
      // Counted from the document, not assumed
      inDom.current!.textContent = fmt(
        inner.querySelectorAll(".manifest-row").length,
      );
    };

    update.current = () => {
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const t0 = performance.now();
      const start = Math.min(TOTAL - BATCH_ROWS, Math.floor(box.scrollTop / H));
      for (let i = start; i < start + BATCH_ROWS; i++) bumps[i]++;
      render(true);
      const ms = performance.now() - t0;

      const top = box.scrollTop;
      const bottom = top + box.clientHeight;
      let flashed = 0;
      for (const el of pool) {
        const i = Number(el.dataset.row);
        const seen = (i + 1) * H > top && i * H < bottom;
        if (!seen || i < start || i >= start + BATCH_ROWS) continue;
        for (const cell of [el.children[2], el.children[3]]) {
          flashed++;
          if (still) continue;
          cell
            .querySelector("i")!
            .animate(
              [{ opacity: 1 }, { opacity: 1, offset: 0.25 }, { opacity: 0 }],
              {
                duration: 900,
                easing: "ease-out",
              },
            );
        }
      }
      report.current!.textContent = `10,000 cells updated in rows ${fmt(start + 1)} to ${fmt(
        start + BATCH_ROWS,
      )}. ${flashed} of them on screen. Took ${ms.toFixed(1)} ms.`;
    };

    // Mouse users can grab the table and throw it; touch already flings
    let raf = 0;
    let drag: { y: number; t: number; v: number } | null = null;
    const stop = () => cancelAnimationFrame(raf);
    const down = (e: PointerEvent) => {
      stop();
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (e.offsetX > box.clientWidth) return; // the scrollbar
      drag = { y: e.clientY, t: e.timeStamp, v: 0 };
      box.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dy = drag.y - e.clientY;
      const dt = Math.max(1, e.timeStamp - drag.t);
      box.scrollTop += dy;
      drag = {
        y: e.clientY,
        t: e.timeStamp,
        v: 0.6 * (dy / dt) + 0.4 * drag.v,
      };
    };
    const up = (e: PointerEvent) => {
      if (!drag) return;
      // A hard throw covers thousands of rows
      let v = e.timeStamp - drag.t > 80 ? 0 : drag.v;
      v *= 1 + Math.min(12, v * v);
      drag = null;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      let last = performance.now();
      const glide = (now: number) => {
        const dt = Math.min(40, now - last);
        last = now;
        box.scrollTop += v * dt;
        v *= Math.exp(-dt / 420);
        if (Math.abs(v) > 0.02) raf = requestAnimationFrame(glide);
      };
      raf = requestAnimationFrame(glide);
    };
    const onScroll = () => render();

    box.addEventListener("scroll", onScroll, { passive: true });
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    box.addEventListener("wheel", stop, { passive: true });
    box.addEventListener("keydown", stop);
    const ro = new ResizeObserver(build);
    ro.observe(box);
    build();
    return () => {
      stop();
      ro.disconnect();
      box.removeEventListener("scroll", onScroll);
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
      box.removeEventListener("wheel", stop);
      box.removeEventListener("keydown", stop);
    };
  }, []);

  return (
    <div className="manifest">
      <div className="manifest-top">
        <div>
          <h4 className="font-heading text-2xl leading-tight">
            Loading manifest
          </h4>
          <p className="manifest-stamp">Generated demo, not Sync GTM data</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="sign sign-plain min-h-11 px-3 font-semibold"
        >
          Close
        </button>
      </div>
      <p className="px-3 py-2 leading-6">
        A made-up table showing the row virtualization and batch updates listed
        under what I worked on.
      </p>
      <dl className="manifest-stats">
        <div>
          <dt>Rows of data</dt>
          <dd>{fmt(TOTAL)}</dd>
        </div>
        <div>
          <dt>Rows in the page</dt>
          <dd ref={inDom}>0</dd>
        </div>
        <div>
          <dt>Top row</dt>
          <dd ref={current}>1</dd>
        </div>
      </dl>
      <div className="manifest-head" aria-hidden>
        <span>Row</span>
        <span>Record</span>
        <span>Status</span>
        <span>Value</span>
      </div>
      <div
        ref={scroller}
        className="manifest-scroll"
        tabIndex={0}
        role="region"
        aria-label="Table of 100,000 generated rows"
      >
        <div ref={space} style={{ height: TOTAL * H }} />
      </div>
      <div className="manifest-foot">
        <button
          type="button"
          className="sign min-h-11 px-3 font-semibold"
          onClick={() => update.current()}
        >
          Update 10,000 cells
        </button>
        <p aria-live="polite" ref={report}>
          Scroll it, or drag and throw it with a mouse.
        </p>
      </div>
      <div aria-hidden className="hazard h-3" />
    </div>
  );
}
