// Everything the truck drives past. Each layer is one tile repeated, so it can
// be slid sideways by (distance % TILE) forever.
export const TILE = 1800;
// One tile slides away, so the rest have to cover the widest screen
const TILES = 5;

type Pt = readonly [number, number];

// Machhapuchhre's split "fish tail" summit sits in the middle of the range.
const RANGE: readonly Pt[] = [
  [0, 236],
  [120, 168],
  [190, 196],
  [330, 112],
  [430, 182],
  [545, 132],
  [640, 176],
  [800, 60],
  [846, 6],
  [866, 34],
  [886, 16],
  [950, 84],
  [1060, 172],
  [1170, 122],
  [1270, 190],
  [1410, 96],
  [1530, 180],
  [1630, 142],
  [1800, 236],
];

const line = (pts: readonly Pt[]) => pts.map((p) => p.join(" ")).join("L");

// Sunlit face: a jagged strip down the right-hand slope of each summit
const litFaces = RANGE.flatMap(([x, y], i) => {
  const next = RANGE[i + 1];
  const prev = RANGE[i - 1];
  if (!next || !prev || prev[1] < y || next[1] < y) return [];
  const at = (t: number, dx = 0, dy = 0): Pt => [
    Math.round(x + (next[0] - x) * t + dx),
    Math.round(y + (next[1] - y) * t + dy),
  ];
  return [
    `M${line([at(0), at(0.72), at(0.6, -12, 20), at(0.5, -8, 2), at(0.36, -18, 30), at(0.28, -8, 6), at(0.12, -12, 22)])}Z`,
  ];
});

function hill(
  base: number,
  waves: readonly (readonly [number, number, number])[],
) {
  let d = `M0 400`;
  for (let x = 0; x <= TILE; x += 20) {
    const y = waves.reduce(
      (sum, [amp, freq, phase]) =>
        sum + amp * Math.sin((x / TILE) * Math.PI * 2 * freq + phase),
      base,
    );
    d += `L${x} ${y.toFixed(1)}`;
  }
  return `${d}L${TILE} 400Z`;
}

const FAR = hill(60, [
  [22, 2, 0.4],
  [12, 5, 1.7],
  [4, 13, 0],
]);
const NEAR = hill(56, [
  [20, 3, 2.2],
  [9, 7, 0.3],
  [3, 19, 1],
]);

function Tiles({
  id,
  height,
  tall,
  children,
}: {
  id: string;
  height: number;
  /** Mountains stretch up into a tall screen: smaller is taller. */
  tall?: number;
  children: React.ReactNode;
}) {
  return (
    <svg
      width={TILE * TILES}
      viewBox={`0 0 ${TILE * TILES} ${height}`}
      preserveAspectRatio="none"
      className="block"
      style={{
        height: tall ? `max(${height}px, ${height / tall}svh)` : height,
      }}
      aria-hidden
    >
      <defs>
        <g id={id}>{children}</g>
      </defs>
      {Array.from({ length: TILES }, (_, n) => (
        <use key={n} href={`#${id}`} x={n * TILE} />
      ))}
    </svg>
  );
}

function Cloud({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M0 90a34 34 0 0 1 20-58 46 46 0 0 1 84-14 40 40 0 0 1 62 22 30 30 0 0 1 20 50Z"
        fill="var(--cloud)"
      />
      <path
        d="M30 44a36 36 0 0 1 70-18 30 30 0 0 1 48 20 46 46 0 0 0-50 10 40 40 0 0 0-68-12Z"
        fill="var(--cloud-lit)"
      />
    </g>
  );
}

// Positions are measured from the middle of the screen. The high ones keep
// clear of the greeting; the low ones pass under it.
export const Clouds = () => (
  <Tiles id="sc-clouds" height={300}>
    <Cloud x={230} y={70} s={1.25} />
    <Cloud x={700} y={16} s={0.7} />
    <Cloud x={1010} y={110} s={1.05} />
    <Cloud x={1360} y={40} s={0.85} />
    <Cloud x={-190 + TILE} y={180} s={0.8} />
    <Cloud x={130} y={205} s={0.6} />
  </Tiles>
);

export const Peaks = () => (
  <Tiles id="sc-peaks" height={400} tall={6.5}>
    <path d={`M${line(RANGE)}V400H0Z`} fill="var(--peak)" />
    {RANGE.slice(1, -1).map(([x, y], i) => {
      const prev = RANGE[i];
      const next = RANGE[i + 2];
      if (prev[1] < y || next[1] < y) return null;
      return (
        <path
          key={x}
          d={`M${x} ${y}l-10 34 14 20-26 44 10 30-40 60h-46L${prev[0]} ${prev[1]}Z`}
          fill="var(--peak-shade)"
          opacity=".55"
        />
      );
    })}
    {litFaces.map((d) => (
      <path key={d} d={d} fill="var(--peak-lit)" />
    ))}
  </Tiles>
);

export const FarHills = () => (
  <Tiles id="sc-far" height={220} tall={7.5}>
    <path d={FAR} fill="var(--hill-far)" />
  </Tiles>
);

export const NearHills = () => (
  <Tiles id="sc-near" height={170} tall={8.5}>
    <path d={NEAR} fill="var(--hill-near)" />
  </Tiles>
);

const FLAGS = ["#2f6fc0", "#fdf9ef", "#d6303c", "#2b8a57", "#ffc145"];

function PrayerFlags({ x }: { x: number }) {
  const w = 300;
  return (
    <g transform={`translate(${x} 0)`}>
      <path
        d={`M0 180V34M${w} 180V34`}
        stroke="#5b3a2c"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d={`M0 40Q${w / 2} 104 ${w} 40`}
        fill="none"
        stroke="var(--paint-white)"
        strokeWidth="2"
      />
      {Array.from({ length: 10 }, (_, i) => {
        const t = (i + 0.75) / 10.5;
        const y = 40 + 2 * t * (1 - t) * 64;
        return (
          <path
            key={i}
            d={`M${t * w - 10} ${y}h20l-2 24-8-4-10 4Z`}
            fill={FLAGS[i % 5]}
          />
        );
      })}
    </g>
  );
}

function Tree({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${180 - 130 * s}) scale(${s})`}>
      <path d="M0 130V60" stroke="#5b3a2c" strokeWidth="10" />
      <path
        d="M-46 78a26 26 0 0 1 6-46A34 34 0 0 1 22 14a30 30 0 0 1 28 46 22 22 0 0 1-16 26H-30Z"
        fill="var(--hill-near)"
      />
      <path
        d="M-30 50a24 24 0 0 1 34-24 30 30 0 0 0-20 30Z"
        fill="var(--verge)"
      />
    </g>
  );
}

// Roadside tea shop
function TeaShop({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="10" y="88" width="190" height="92" fill="#8f5a3c" />
      <rect x="28" y="108" width="98" height="46" fill="#3a2a2f" />
      <rect
        x="28"
        y="108"
        width="98"
        height="46"
        fill="#ffc86b"
        style={{ opacity: "calc(0.25 + var(--night) * 0.75)" }}
      />
      <rect x="18" y="152" width="118" height="10" fill="#c58a56" />
      <rect x="146" y="108" width="38" height="72" fill="#5b3a2c" />
      {/* Kettle */}
      <path
        d="M56 152v-14q0-10 13-10t13 10v14Zm26-12 10-7"
        fill="#c9d3dc"
        stroke="#c9d3dc"
        strokeWidth="4"
      />
      <path d="M-4 92 14 62H196L214 92Z" fill="#4f7f9c" />
      <rect
        x="32"
        y="38"
        width="146"
        height="38"
        rx="4"
        fill="var(--paint-red)"
        stroke="var(--ink)"
        strokeWidth="3"
      />
      <text
        x="105"
        y="65"
        textAnchor="middle"
        fontFamily="var(--font-heading)"
        fontSize="25"
        fill="var(--paint-white)"
      >
        चिया पसल
      </text>
    </g>
  );
}

function Milestone({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M0 180V126a24 24 0 0 1 48 0v54Z" fill="var(--paint-white)" />
      <path d="M0 132v-6a24 24 0 0 1 48 0v6Z" fill="var(--paint-gold)" />
      <text
        x="24"
        y="158"
        textAnchor="middle"
        fontFamily="var(--font-heading)"
        fontSize="13"
        fill="var(--ink)"
      >
        पोखरा
      </text>
    </g>
  );
}

// Measured from the middle of the screen. Sign posts stand within 110px of
// every STOP_GAP, so the lettering here keeps out of that.
export const Roadside = () => (
  <Tiles id="sc-side" height={180}>
    <Tree x={80} s={0.9} />
    <PrayerFlags x={210} />
    <Milestone x={640} />
    <Tree x={760} s={0.75} />
    <Tree x={920} s={1.15} />
    <TeaShop x={1055} />
    <PrayerFlags x={1330} />
    <Tree x={1730} s={0.8} />
  </Tiles>
);

export const RoadDashes = () => (
  <svg width={TILE * TILES} height="8" className="block" aria-hidden>
    <defs>
      <pattern
        id="sc-dash"
        width="120"
        height="8"
        patternUnits="userSpaceOnUse"
      >
        <rect
          width="64"
          height="6"
          rx="3"
          fill="var(--paint-white)"
          opacity=".8"
        />
      </pattern>
    </defs>
    <rect width="100%" height="8" fill="url(#sc-dash)" />
  </svg>
);

const STARS: readonly Pt[] = [
  [6, 12],
  [13, 34],
  [21, 9],
  [30, 26],
  [38, 7],
  [47, 19],
  [55, 36],
  [62, 10],
  [70, 25],
  [77, 8],
  [84, 30],
  [91, 14],
  [96, 38],
  [17, 46],
  [43, 42],
  [73, 44],
];

export const Stars = () => (
  <svg
    className="absolute inset-0 size-full"
    style={{ opacity: "var(--night)" }}
    aria-hidden
  >
    {STARS.map(([x, y], i) => (
      <circle
        key={x}
        cx={`${x}%`}
        cy={`${y}%`}
        r={i % 3 ? 1.4 : 2.3}
        fill="#fff6d8"
      />
    ))}
  </svg>
);
