// What stands on the road itself: stop signs, speed breakers and goats.
import { ArrowDown } from "lucide-react";
import { goTo } from "../../lib/go-to";
import { STOPS } from "../../lib/stops";

// Clear of the crest and of the crates on the roof
export const SIGN_BOTTOM = "calc(72px + var(--hero-truck) * 0.52)";

/** An overhead sign for each stop. The scene slides them along the road. */
export function Signs({ stops }: { stops: typeof STOPS }) {
  return (
    <div className="motion-reduce:hidden">
      {stops.map(({ id, name, fact }, i) => (
        <div
          key={id}
          data-sign
          className={`absolute left-1/2 w-0 ${i ? "invisible" : ""}`}
          style={{ bottom: SIGN_BOTTOM }}
        >
          <div className="absolute bottom-0 left-0 w-max -translate-x-1/2">
            {[14, 86].map((at) => (
              <span
                key={at}
                aria-hidden
                className="absolute top-[90%] w-2 border-x-2 border-solid border-[var(--ink)] bg-[var(--paint-white)]"
                style={{
                  left: `${at}%`,
                  height: `calc(${SIGN_BOTTOM} - 140px)`,
                }}
              />
            ))}
            <a
              href={`#${id}`}
              onClick={(e) => goTo(e, id)}
              draggable={false}
              data-nodrag
              data-active={i === 0}
              tabIndex={i === 0 ? 0 : -1}
              aria-hidden={i !== 0}
              className="road-sign relative flex min-h-14 min-w-44 max-w-[84vw] flex-col items-center justify-center px-5 py-1 text-center leading-tight"
            >
              <span className="flex items-center gap-1.5 font-heading text-2xl">
                {name}
                <ArrowDown className="road-sign-arrow size-5" aria-hidden />
              </span>
              {fact && <span className="text-sm font-semibold">{fact}</span>}
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

// A breaker crosses the road from its near end to its far one. Each rib is the
// cross-section at a point along that length.
const NEAR = [8, 72, 14, 46, 50, 46, 56, 72];
const FAR = [34, 18, 38, 4, 70, 4, 74, 18];
const rib = (t: number) => NEAR.map((n, i) => n + (FAR[i] - n) * t);
const band = (from: number, to: number) => {
  const [a, b, c, d, e, f, g, h] = rib(from);
  const [i, j, k, l, m, n, o, p] = rib(to);
  return `M${a} ${b}C${c} ${d} ${e} ${f} ${g} ${h}L${o} ${p}C${m} ${n} ${k} ${l} ${i} ${j}Z`;
};

/** Painted speed breakers, reused as the road goes by. */
export function SpeedBreakers() {
  return (
    <div aria-hidden className="motion-reduce:hidden">
      <svg className="absolute size-0">
        <linearGradient id="hump" x1="0" x2="1">
          <stop stopOpacity="0.2" />
          <stop offset="0.3" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopOpacity="0.55" />
        </linearGradient>
      </svg>
      {[0, 1, 2, 3, 4].map((n) => (
        <svg
          key={n}
          data-bump
          viewBox="0 0 84 80"
          // Stops above the buttons
          className="invisible absolute bottom-[54px] left-1/2 -ml-[37px] h-[80px] w-[84px] overflow-visible"
        >
          <path d="M18 75 44 20q20-16 40 2L68 75Z" fill="#000" opacity=".28" />
          <path d={band(0, 1)} fill="var(--paint-gold)" />
          {[0.14, 0.43, 0.72].map((t) => (
            <path key={t} d={band(t, t + 0.14)} fill="var(--ink)" />
          ))}
          <path
            d={band(0, 1)}
            fill="url(#hump)"
            stroke="var(--ink)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* The near end, which is what shows it stands proud of the road */}
          <path
            d="M8 72C14 46 50 46 56 72Z"
            fill="#a8701f"
            stroke="var(--ink)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  );
}

const GOATS = [
  { coat: "var(--paint-white)", patch: "#8f5a3c", x: 0, y: 0, graze: false },
  { coat: "#8f5a3c", patch: "#5b3a2c", x: 38, y: 12, graze: true },
  { coat: "#3a2a2f", patch: "var(--paint-white)", x: 72, y: -3, graze: false },
];

/** Facing left, at the oncoming truck. */
function Goat({ coat, patch }: { coat: string; patch: string }) {
  const line = {
    stroke: "var(--ink)",
    strokeWidth: 2.5,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };
  return (
    <svg viewBox="0 0 70 58" className="block w-full overflow-visible">
      <path
        d="M27 40v15M34 41v14M51 40v15M58 39v16"
        {...line}
        strokeWidth="5"
      />
      <path d="M60 27q10-2 7-12-8 2-11 8Z" fill={coat} {...line} />
      <path
        d="M19 30q2-9 18-9h14q13 2 12 13-1 9-15 9H34q-15-1-15-13Z"
        fill={coat}
        {...line}
      />
      <path d="M42 23q12-2 14 7-4 8-12 3Z" fill={patch} />
      <g className="goat-head">
        <path d="M21 33 13 18l12-4 8 12Z" fill={coat} {...line} />
        <path
          d="M12 9Q14-1 24 1M17 10q6-8 13-5"
          fill="none"
          stroke="var(--paint-gold)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M4 24 2 20q-1-5 5-8l8-4q9-1 10 7 0 6-7 8l-8 3q-4 1-6-2Z"
          fill={coat}
          {...line}
        />
        <path d="M21 12q10 1 9 11-8 0-11-7Z" fill={patch} {...line} />
        <path d="M8 26l1 8 6-9Z" fill={patch} {...line} />
        <circle cx="13" cy="15" r="2.2" fill="var(--paint-gold)" />
        <circle cx="13" cy="15" r="1.1" fill="var(--ink)" />
      </g>
    </svg>
  );
}

/** A small herd that has chosen the road. */
export function Goats() {
  return (
    <div
      data-goats
      aria-hidden
      className="herd invisible absolute bottom-[60px] left-1/2 h-[80px] w-[min(38vw,168px)] motion-reduce:hidden"
    >
      {GOATS.map(({ coat, patch, x, y, graze }, i) => (
        <div
          key={i}
          className="goat absolute w-[52%]"
          data-graze={graze}
          style={{
            left: `${(x / 72) * 48}%`,
            bottom: 8 - y,
            zIndex: y + 10,
            animationDelay: `${i * 90}ms`,
          }}
        >
          <Goat coat={coat} patch={patch} />
        </div>
      ))}
    </div>
  );
}
