import { useId } from "react";
import { fullName, title } from "../../lib/data";
import { AXLES } from "./drive";

const INK = "var(--ink)";

// Each wheel is its own element, so it can turn and ride bumps while the body
// moves on its springs.
function Wheel({ cx }: { cx: number }) {
  return (
    <div
      data-wheel
      className="absolute will-change-transform"
      style={{
        left: `${((cx - 32) / 600) * 100}%`,
        top: `${((232 - 32) / 266) * 100}%`,
        width: `${(64 / 600) * 100}%`,
      }}
    >
      <svg viewBox="-32 -32 64 64" className="spin-in block h-auto w-full">
        <circle r="30" fill="#232842" stroke="#525b8c" strokeWidth="2" />
        <circle r="18" fill="var(--truck-body)" stroke={INK} strokeWidth="3" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <circle
            key={a}
            cy="-12"
            r="3.2"
            fill="var(--paint-gold)"
            transform={`rotate(${a})`}
          />
        ))}
        <circle r="5" fill="var(--paint-white)" />
      </svg>
    </div>
  );
}

const TASSELS = [440, 452, 464, 476, 488, 499];

/** Every other tassel, as a strip that skews from the rail it hangs on. */
function Tassels({ odd }: { odd: number }) {
  return (
    <svg
      data-tassels
      viewBox="430 75 80 22"
      className="absolute origin-top overflow-visible"
      style={{
        left: `${(430 / 600) * 100}%`,
        top: `${(75 / 266) * 100}%`,
        width: `${(80 / 600) * 100}%`,
      }}
    >
      {TASSELS.map(
        (x, i) =>
          i % 2 === odd && (
            <g key={x}>
              <path d={`M${x} 76v9`} stroke={INK} strokeWidth="2" />
              <path
                d={`M${x - 4} 85h8l-1 10h-6Z`}
                fill={odd ? "var(--paint-green)" : "var(--paint-red)"}
              />
            </g>
          ),
      )}
    </svg>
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

/**
 * Side view, facing right. The scene moves `data-body`, `data-wheel` and
 * `data-tassels` itself.
 */
export default function Truck({ load }: { load?: React.ReactNode }) {
  return (
    <div className="relative" aria-hidden>
      <div data-body className="origin-[53.6%_87%] will-change-transform">
        <Body />
        <Tassels odd={0} />
        <Tassels odd={1} />
        {load}
        {/* The kite's string will be tied here, at the rear of the roof */}
        <span data-kite-anchor className="absolute left-[3%] top-[13.5%]" />
      </div>
      {AXLES.map((cx) => (
        <Wheel key={cx} cx={cx} />
      ))}
    </div>
  );
}

function Body() {
  const beam = useId();
  return (
    <svg viewBox="0 0 600 266" className="block h-auto w-full overflow-visible">
      <defs>
        <linearGradient id={beam} x1="0" x2="1">
          <stop stopColor="#ffe9a8" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Headlight beam, only after dark */}
      <path
        d="M556 160 L960 110 V262 H900 L556 178Z"
        fill={`url(#${beam})`}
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
        fill="var(--truck-body)"
        stroke={INK}
        strokeWidth="4"
      />
      <rect
        x="14"
        y="36"
        width="392"
        height="20"
        rx="5"
        fill="var(--truck-trim)"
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
        fill="var(--truck-panel)"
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
            fill="var(--truck-shadow)"
          >
            Samir Khanal
          </text>
        ))}
        <text x="210" y="125" fontSize="49" fill="var(--paint-gold)">
          {fullName}
        </text>
        <text x="210" y="178" fontSize="19" fill="var(--paint-white)">
          {title}
        </text>
      </g>
      <Flower x={48} y={172} s={0.72} />
      <Flower x={372} y={172} s={0.72} />

      {/* Crest over the cab */}
      <path
        d="M404 56 V30 Q432 34 444 16 Q464 2 484 16 Q496 34 524 30 V56Z"
        fill="var(--truck-crest)"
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
        fill="var(--truck-lower)"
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
        fill="var(--truck-body)"
        stroke={INK}
        strokeWidth="3"
      />
    </svg>
  );
}
