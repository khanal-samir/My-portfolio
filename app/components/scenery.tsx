// The country behind the name. Each range is one tile repeated, wide enough to
// be nudged sideways and still cover the screen.
const TILE = 1800;
const TILES = 3;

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
  className,
  children,
}: {
  id: string;
  height: number;
  /** How tall it is drawn, as a share of the range. */
  className: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      width={TILE * TILES}
      viewBox={`0 0 ${TILE * TILES} ${height}`}
      preserveAspectRatio="none"
      className={`block ${className}`}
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

export const Peaks = () => (
  <Tiles id="sc-peaks" height={400} className="h-[var(--range)]">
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
  <Tiles id="sc-far" height={220} className="h-[calc(var(--range)*0.58)]">
    <path d={FAR} fill="var(--hill-far)" />
  </Tiles>
);

export const NearHills = () => (
  <Tiles id="sc-near" height={170} className="h-[calc(var(--range)*0.36)]">
    <path d={NEAR} fill="var(--hill-near)" />
  </Tiles>
);

/** The page itself, rising to meet the hills. */
export const Foreground = () => (
  <svg
    viewBox="0 0 1440 60"
    preserveAspectRatio="none"
    className="block h-10 w-full sm:h-14"
    aria-hidden
  >
    <path
      d="M0 34C220 2 420 6 660 30s470 30 780-8V60H0Z"
      fill="hsl(var(--background))"
    />
  </svg>
);

export function Cloud({ className }: { className: string }) {
  return (
    <svg viewBox="0 -8 200 99" className={className} aria-hidden>
      <path
        d="M0 90a34 34 0 0 1 20-58 46 46 0 0 1 84-14 40 40 0 0 1 62 22 30 30 0 0 1 20 50Z"
        fill="var(--cloud)"
      />
      <path
        d="M30 44a36 36 0 0 1 70-18 30 30 0 0 1 48 20 46 46 0 0 0-50 10 40 40 0 0 0-68-12Z"
        fill="var(--cloud-lit)"
      />
    </svg>
  );
}

// Along the top and down the right, clear of the words
const STARS: readonly Pt[] = [
  [5, 5],
  [18, 3],
  [31, 6],
  [44, 4],
  [55, 9],
  [62, 20],
  [70, 7],
  [77, 4],
  [84, 30],
  [91, 9],
  [96, 24],
  [94, 44],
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
