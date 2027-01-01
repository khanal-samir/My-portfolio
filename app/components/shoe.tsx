"use client";

import { useRef, useState } from "react";

/** The shoe on its string. Hovering nudges it; a tap sets it swinging. */
export default function Shoe() {
  const ref = useRef<SVGSVGElement>(null);
  // Without motion there is no swing, just the other side
  const [tipped, setTipped] = useState(false);

  function swing() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      return setTipped((t) => !t);
    const shoe = ref.current!;
    // Taking over mid-swing starts from wherever it has got to
    const from = getComputedStyle(shoe).transform;
    shoe.getAnimations().forEach((a) => a.cancel());
    shoe.animate(
      [
        { transform: from },
        ...[-26, 20, -13, 11, -2].map((deg) => ({
          transform: `rotate(${deg}deg)`,
        })),
        { transform: "rotate(4deg)" },
      ],
      { duration: 1800, easing: "ease-in-out" },
    );
  }

  return (
    <button
      type="button"
      onClick={swing}
      aria-label="Swing the shoe"
      className="shoe-wrap flex min-w-14 cursor-pointer items-start justify-center"
    >
      <svg
        ref={ref}
        viewBox="0 0 60 70"
        className="shoe w-12 overflow-visible"
        data-tipped={tipped || undefined}
        aria-hidden
      >
        <path
          d="M30 0v30"
          stroke="hsl(var(--muted-foreground))"
          strokeWidth="2.5"
        />
        <path
          d="M14 30h16q2 12 16 15 10 3 9 13H12q-3-14 2-28Z"
          fill="var(--paint-gold)"
          stroke="var(--ink)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M11 58h45v6H11Z"
          fill="var(--paint-white)"
          stroke="var(--ink)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="m30 38 7-4M34 43l7-4" stroke="var(--ink)" strokeWidth="2.5" />
      </svg>
    </button>
  );
}
