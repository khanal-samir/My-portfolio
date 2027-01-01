"use client";

import { useRef } from "react";
import { techStack } from "../lib/data";

const DYES = [
  { bg: "#fffdf7", ink: "#1c2056" },
  { bg: "#a82c1c", ink: "#fffdf7" },
  { bg: "#f7a81b", ink: "#1c2056" },
  { bg: "#2b3180", ink: "#fffdf7" },
  { bg: "#a61e58", ink: "#fffdf7" },
  { bg: "#1a6048", ink: "#fffdf7" },
  { bg: "#a9d5f2", ink: "#1c2056" },
];

const CUTS = [
  "polygon(0 0,100% 0,100% 100%,0 100%)",
  "polygon(0 0,100% 0,100% 100%,50% 86%,0 100%)",
  "polygon(0 0,100% 0,96% 92%,74% 100%,50% 92%,26% 100%,4% 92%)",
];

export default function WashingLine() {
  const gusts = useRef(new WeakMap<HTMLElement, Animation>());
  const lastX = useRef(0);

  // A passing hand pushes the cloth the way it was moving, and it settles
  function sway(cloth: HTMLElement, push: number) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = getComputedStyle(cloth).transform;
    gusts.current.get(cloth)?.cancel();
    const a = Math.max(-16, Math.min(16, push)) || 10;
    gusts.current.set(
      cloth,
      cloth.animate(
        [
          { transform: from === "none" ? "rotate(0deg)" : from },
          { transform: `rotate(${a}deg)`, offset: 0.18 },
          { transform: `rotate(${-a * 0.6}deg)`, offset: 0.42 },
          { transform: `rotate(${a * 0.32}deg)`, offset: 0.66 },
          { transform: `rotate(${-a * 0.12}deg)`, offset: 0.84 },
          { transform: "rotate(0deg)" },
        ],
        { duration: 1500, easing: "ease-in-out" },
      ),
    );
  }

  return (
    <ul
      className="flex flex-wrap justify-center gap-y-7"
      onPointerMove={(e) => (lastX.current = e.clientX)}
    >
      {techStack.map(({ name, href, icon: Icon }, i) => {
        const dye = DYES[i % DYES.length];
        return (
          <li key={name} className="hang">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="cloth block w-[6.4rem] md:w-[7.6rem]"
              onPointerEnter={(e) =>
                // cloth swings away from the side the pointer came from
                sway(e.currentTarget, (lastX.current - e.clientX) * 0.7)
              }
              onFocus={(e) => sway(e.currentTarget, 9)}
            >
              <span aria-hidden className="peg" />
              <span
                className="flex flex-col items-center gap-2 px-1.5 pb-6 pt-5 text-center text-[15px] font-bold leading-tight"
                style={{
                  background: dye.bg,
                  color: dye.ink,
                  clipPath: CUTS[i % CUTS.length],
                }}
              >
                <Icon className="size-7" aria-hidden />
                {name}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
