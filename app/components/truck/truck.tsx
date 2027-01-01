"use client";

import { motion, type MotionValue } from "motion/react";

const INK = "var(--ink)";

function Wheel({ cx, angle }: { cx: number; angle: MotionValue<number> }) {
  return (
    <motion.g style={{ rotate: angle }}>
      <circle
        cx={cx}
        cy="232"
        r="30"
        fill="#232842"
        stroke="#525b8c"
        strokeWidth="2"
      />
      <circle
        cx={cx}
        cy="232"
        r="18"
        fill="var(--paint-red)"
        stroke={INK}
        strokeWidth="3"
      />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle
          key={a}
          cx={cx}
          cy="220"
          r="3.2"
          fill="var(--paint-gold)"
          transform={`rotate(${a} ${cx} 232)`}
        />
      ))}
      <circle cx={cx} cy="232" r="5" fill="var(--paint-white)" />
    </motion.g>
  );
}

/** Eight-petal painted flower, used wherever the sign painter had a gap to fill */
function Flower({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <ellipse
          key={a}
          cy="-11"
          rx="5"
          ry="9"
          fill={a % 90 ? "#ff8f86" : "var(--paint-white)"}
          stroke={INK}
          strokeWidth="1.5"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="5.5" fill="var(--paint-gold)" stroke={INK} strokeWidth="1.5" />
    </g>
  );
}

const scallops = (from: number, to: number, y: number, r: number) => {
  let d = `M${from} ${y}`;
  for (let x = from; x < to; x += r * 2) d += `a${r} ${r} 0 0 0 ${r * 2} 0`;
  return `${d}Z`;
};

/** Side view, facing right. `angle` turns the wheels, in degrees. */
export default function Truck({ angle }: { angle: MotionValue<number> }) {
  return (
    <svg
      viewBox="0 0 600 266"
      className="block h-auto w-full overflow-visible"
      aria-hidden
    >
      <defs>
        <linearGradient id="beam" x1="0" x2="1">
          <stop stopColor="#ffe9a8" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Headlight beam, only after dark */}
      <path
        d="M556 160 L960 110 V262 H900 L556 178Z"
        fill="url(#beam)"
        style={{ opacity: "var(--night)" }}
      />

      {/* Chassis */}
      <rect x="22" y="200" width="536" height="18" fill="#232842" />

      {/* Cargo body */}
      <rect
        x="14"
        y="36"
        width="392"
        height="168"
        rx="5"
        fill="var(--paint-red)"
        stroke={INK}
        strokeWidth="4"
      />
      <rect
        x="14"
        y="36"
        width="392"
        height="20"
        rx="5"
        fill="var(--paint-blue)"
        stroke={INK}
        strokeWidth="4"
      />
      <path
        d={scallops(16, 404, 57, 9.7)}
        fill="var(--paint-gold)"
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="30"
        y="70"
        width="360"
        height="78"
        rx="10"
        fill="var(--paint-blue-deep)"
        stroke="var(--paint-gold)"
        strokeWidth="4"
      />
      <g fontFamily="var(--font-heading)" textAnchor="middle">
        {[4, 3, 2, 1].map((o) => (
          <text
            key={o}
            x={210 + o}
            y={125 + o}
            fontSize="49"
            fill="var(--paint-red)"
          >
            Samir Khanal
          </text>
        ))}
        <text x="210" y="125" fontSize="49" fill="var(--paint-gold)">
          Samir Khanal
        </text>
        <text x="210" y="178" fontSize="19" fill="var(--paint-white)">
          Full-stack software engineer
        </text>
      </g>
      <Flower x={48} y={172} s={0.72} />
      <Flower x={372} y={172} s={0.72} />

      {/* Crest over the cab */}
      <path
        d="M404 56 V30 Q432 34 444 16 Q464 2 484 16 Q496 34 524 30 V56Z"
        fill="var(--paint-green)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <Flower x={464} y={33} s={0.8} />

      {/* Cab */}
      <path
        d="M414 204V64q0-8 8-8h88q12 0 17 12l25 60q6 12 6 24v52Z"
        fill="var(--paint-gold)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M414 160H558V204H414Z"
        fill="var(--paint-blue)"
        stroke={INK}
        strokeWidth="4"
      />
      <path
        d="M432 74h70l22 54h-92Z"
        fill="#bfe3ee"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M448 74h20l-20 54h-16v-10Z" fill="#fff" opacity=".55" />
      {/* Tassels along the top of the windscreen */}
      {[440, 452, 464, 476, 488, 499].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 76v9`} stroke={INK} strokeWidth="2" />
          <path
            d={`M${x - 4} 85h8l-1 10h-6Z`}
            fill={i % 2 ? "var(--paint-green)" : "var(--paint-red)"}
          />
        </g>
      ))}
      <path d="M428 136v60" stroke={INK} strokeWidth="2.5" />
      <rect x="436" y="140" width="18" height="6" rx="3" fill={INK} />

      {/* Nose */}
      <circle
        cx="550"
        cy="169"
        r="10"
        fill="#fff3c4"
        stroke={INK}
        strokeWidth="3.5"
      />
      <rect
        x="532"
        y="198"
        width="42"
        height="14"
        rx="4"
        fill="var(--paint-white)"
        stroke={INK}
        strokeWidth="3.5"
      />

      {/* Mudguards and tail */}
      <path
        d="M66 208a38 24 0 0 1 76 0Zm78 0a38 24 0 0 1 76 0Zm318 0a38 24 0 0 1 76 0Z"
        fill="#232842"
      />
      <rect
        x="4"
        y="184"
        width="12"
        height="16"
        rx="3"
        fill="var(--paint-red)"
        stroke={INK}
        strokeWidth="3"
      />

      <Wheel cx={104} angle={angle} />
      <Wheel cx={182} angle={angle} />
      <Wheel cx={500} angle={angle} />
    </svg>
  );
}
