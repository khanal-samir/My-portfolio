/* Kathmandu, drawn as cut paper. Everything here is fixed data so the
   server and the browser draw exactly the same city. */

// [x, width, height, wall colour, roof feature]
type House = [number, number, number, number, number];

const WALLS = [
  "#b4472e",
  "#e9a13b",
  "#d9687f",
  "#5f9ea0",
  "#e8ddc8",
  "#8d3b2c",
  "#7f8fc9",
];

const HOUSES: House[] = [
  [0, 96, 132, 0, 1],
  [92, 70, 98, 4, 2],
  [158, 112, 164, 3, 3],
  [266, 84, 110, 1, 4],
  [346, 66, 146, 5, 2],
  [408, 118, 92, 2, 1],
  [522, 80, 130, 6, 5],
  [598, 102, 104, 0, 3],
  [696, 72, 158, 4, 1],
  [764, 110, 116, 1, 2],
  [870, 88, 142, 3, 4],
  [954, 104, 96, 5, 1],
  [1054, 76, 170, 2, 3],
  [1126, 118, 118, 0, 2],
  [1240, 82, 150, 6, 1],
  [1318, 122, 108, 1, 5],
];

function Roof({
  x,
  y,
  w,
  kind,
}: {
  x: number;
  y: number;
  w: number;
  kind: number;
}) {
  const mid = x + w / 2;
  if (kind === 1)
    // black water tank on a stand
    return (
      <g fill="var(--tank)">
        <path d={`M${x + 12} ${y}v-9h3v9M${x + 34} ${y}v-9h3v9`} />
        <rect x={x + 9} y={y - 36} width="31" height="27" rx="5" />
        <rect x={x + 18} y={y - 41} width="13" height="7" rx="2" />
      </g>
    );
  if (kind === 2)
    // tilted solar panel
    return (
      <g>
        <path d={`M${mid - 26} ${y - 6}l10-20h40l-10 20Z`} fill="#2d3f86" />
        <path
          d={`M${mid - 13} ${y - 6}l10-20M${mid + 1} ${y - 6}l10-20M${mid - 21} ${y - 16}h40`}
          stroke="#9fb4ee"
          strokeWidth="1.2"
        />
      </g>
    );
  if (kind === 3)
    // prayer flags between two poles
    return (
      <g>
        <path
          d={`M${x + 6} ${y}v-34M${x + w - 6} ${y}v-26`}
          stroke="#6b4527"
          strokeWidth="2.5"
        />
        {["#2f62c9", "#fffdf7", "#d42f3f", "#1e8a5a", "#f7c21b"].map((c, i) => (
          <path
            key={c}
            d={`M${x + 11 + i * ((w - 22) / 5)} ${y - 31 + i * 1.6}h${(w - 22) / 7}l-2 11h-${(w - 22) / 7 - 3}Z`}
            fill={c}
          />
        ))}
      </g>
    );
  if (kind === 4)
    // tiled pagoda roof
    return (
      <g fill="#7f2d1e">
        <path d={`M${x - 8} ${y}l16-18h${w - 16}l16 18Z`} />
        <path d={`M${mid - 24} ${y - 18}l9-16h30l9 16Z`} />
        <path d={`M${mid - 3} ${y - 34}h6l-3-12Z`} fill="#f7a81b" />
      </g>
    );
  // rebar waiting for the next floor
  return (
    <path
      d={`M${x + 8} ${y}v-22m14 22v-17M${x + w - 10} ${y}v-24m-12 24v-15`}
      stroke="#4b3a3a"
      strokeWidth="2"
    />
  );
}

export function Skyline({
  className,
  low = false,
}: {
  className?: string;
  /** shorter houses, for behind the hero */
  low?: boolean;
}) {
  // The box is as tall as the tallest roof, so nothing is cut off as long as
  // the element is at least 1440:top in shape.
  const top = low ? 150 : 222;
  const base = top;
  return (
    <svg
      viewBox={`0 0 1440 ${top}`}
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden
    >
      {HOUSES.map(([x, w, full, wall, roof]) => {
        const h = low ? Math.round(full * 0.55) : full;
        const y = base - h;
        const cols = Math.floor((w - 14) / 24);
        const rows = Math.floor((h - 16) / 30);
        const gap = (w - cols * 14) / (cols + 1);
        return (
          <g key={x}>
            <rect x={x} y={y} width={w} height={h} fill={WALLS[wall]} />
            <rect x={x - 3} y={y} width={w + 6} height="7" fill="#fffdf7" />
            {Array.from({ length: rows }, (_, r) =>
              Array.from({ length: cols }, (_, c) => (
                <rect
                  key={`${r}-${c}`}
                  x={x + gap + c * (14 + gap)}
                  y={y + 18 + r * 30}
                  width="14"
                  height="17"
                  fill={(x + r * 3 + c * 5) % 4 ? "var(--lit)" : "var(--glass)"}
                />
              )),
            )}
            <Roof x={x} y={y} w={w} kind={roof} />
          </g>
        );
      })}
    </svg>
  );
}

export function Mountains({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden
    >
      <path
        d="M0 220V150l130-62 80 40 150-108 70 70 60-38 150 118 110-60 110 46 170-132 90 84 70-40 250 130v22Z"
        fill="var(--peak)"
      />
      <path
        d="m360 20-52 38 24-4 14 14 18-14 22 14 22 6ZM1030 24l-52 40 22-3 16 15 18-16 20 16 22 8ZM130 88l-40 19 22 1 14 11 16-12 22 8Z"
        fill="var(--snow)"
      />
      <path
        d="M0 220v-44q120-40 240-6t250-4q130-42 270 2t260-6q150-46 250 4 90 30 170 6v48Z"
        fill="var(--hill)"
        opacity="0.75"
      />
    </svg>
  );
}

export function Cloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 70" className={className} aria-hidden>
      <path
        d="M14 66a14 14 0 0 1 6-27 28 28 0 0 1 40-17 36 36 0 0 1 65 3 27 27 0 0 1 41 16 14 14 0 0 1 16 25Z"
        fill="var(--cloud)"
      />
    </svg>
  );
}

/** A carved newari window */
export function CarvedWindow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 120" className={className} aria-hidden>
      <path d="M2 14h86l-6-12H8Z" fill="#4a2515" />
      <rect x="8" y="14" width="74" height="96" fill="#6b3a20" />
      <path
        d="M18 104V52q0-26 27-30 27 4 27 30v52Z"
        fill="var(--lit)"
        opacity="0.95"
      />
      <g stroke="#6b3a20" strokeWidth="4">
        <path d="M18 60l40 44M18 82l20 22M26 38l46 50M45 24l27 30" />
        <path d="M72 60l-40 44M72 82l-20 22M64 38l-46 50M45 24L18 54" />
      </g>
      <rect x="0" y="108" width="90" height="10" fill="#4a2515" />
    </svg>
  );
}

export function Tank({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 70" className={className} aria-hidden>
      <path d="M12 70V54h5v16M43 70V54h5v16" fill="var(--tank)" />
      <rect x="6" y="14" width="48" height="42" rx="8" fill="var(--tank)" />
      <rect x="21" y="6" width="18" height="10" rx="3" fill="var(--tank)" />
      <path d="M8 28h44M8 42h44" stroke="#4a4d70" strokeWidth="2.5" />
    </svg>
  );
}

export function Marigold({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 46 50" className={className} aria-hidden>
      <path
        d="M23 32V18M12 32l-2-10M34 32l3-9"
        stroke="#1e6e52"
        strokeWidth="3"
      />
      {[
        [10, 20, "#f7a81b"],
        [23, 13, "#ee7b14"],
        [37, 21, "#f7a81b"],
      ].map(([x, y, c]) => (
        <g key={x} fill={c as string}>
          <circle cx={x} cy={y} r="8" />
          <circle cx={x} cy={y} r="3.5" fill="#c65a0c" />
        </g>
      ))}
      <path d="M5 31h36l-6 19H11Z" fill="#b4472e" />
      <path d="M3 29h40v6H3Z" fill="#c9553a" />
    </svg>
  );
}

export function Solar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 50" className={className} aria-hidden>
      <path d="M30 34v16M66 34v16" stroke="#4b3a3a" strokeWidth="4" />
      <path d="M4 38 22 6h64L68 38Z" fill="#2d3f86" />
      <path
        d="M25 38 43 6M47 38 65 6M13 22h64"
        stroke="#9fb4ee"
        strokeWidth="1.6"
      />
    </svg>
  );
}
