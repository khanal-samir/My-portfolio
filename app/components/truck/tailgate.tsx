// The back of a goods carrier, which is where the painters do their best work.
const PAINT = [
  { body: "var(--paint-red)", panel: "var(--paint-blue-deep)" },
  { body: "var(--paint-blue)", panel: "var(--paint-red-deep)" },
  { body: "var(--paint-green)", panel: "var(--paint-blue-deep)" },
];

function Sunrise() {
  return (
    <>
      <circle cx="100" cy="42" r="22" fill="var(--paint-gold)" />
      <path d="M30 70 66 30l16 18 20-28 24 30 14-14 30 34Z" fill="#7fb6d6" />
      <path
        d="m66 30 16 18-10 2-6 8-8-6-4-8Zm36-10 24 30-10-2-8 8-10-8-8 2Z"
        fill="var(--paint-white)"
      />
      <path d="M22 72q40-14 78-2t78 0v8H22Z" fill="#3f8a5c" />
    </>
  );
}

function Lotus() {
  return (
    <g transform="translate(100 62)">
      {[-64, -38, 38, 64, -18, 18, 0].map((a) => (
        <path
          key={a}
          d="M0 6C-14-10-10-34 0-46 10-34 14-10 0 6Z"
          transform={`rotate(${a})`}
          fill={Math.abs(a) % 4 === 2 ? "#ffb3ad" : "#f4666a"}
          stroke="var(--paint-white)"
          strokeWidth="2"
        />
      ))}
      <path
        d="M-62 12q62 18 124 0"
        fill="none"
        stroke="#3f8a5c"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </g>
  );
}

function Kites() {
  return (
    <>
      {[
        [62, 40, -14, "#f4666a", "var(--paint-gold)"],
        [126, 32, 12, "var(--paint-gold)", "#7fb6d6"],
      ].map(([x, y, r, a, b]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path
            d="M0-28 24 0 0 28-24 0Z"
            fill={String(a)}
            stroke="var(--paint-white)"
            strokeWidth="2"
          />
          <path d="M0-28 24 0H-24Z" fill={String(b)} />
          <path
            d="M0 28q-8 10 2 18t0 16"
            fill="none"
            stroke="var(--paint-white)"
            strokeWidth="2"
          />
        </g>
      ))}
    </>
  );
}

const MOTIFS = [Sunrise, Lotus, Kites];

export default function Tailgate({
  title,
  plate,
  index,
}: {
  title: string;
  plate: string;
  index: number;
}) {
  const { body, panel } = PAINT[index % PAINT.length];
  const Motif = MOTIFS[index % MOTIFS.length];

  return (
    <div aria-hidden className="relative">
      <div
        className="rounded-t-xl border-4 border-solid border-[var(--ink)] p-2.5"
        style={{ background: body }}
      >
        <div
          className="flex aspect-[16/10] flex-col items-center justify-center gap-1 rounded-lg border-4 border-solid border-[var(--paint-gold)] px-3"
          style={{ background: panel }}
        >
          <svg viewBox="0 0 200 94" className="min-h-0 w-[72%] flex-1 pt-2">
            <Motif />
          </svg>
          <span className="painted pb-3 text-center font-heading text-3xl leading-none">
            {title}
          </span>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-3 px-1">
          <span className="lamp size-6" />
          <span className="rounded border-2 border-solid border-white bg-[var(--ink)] px-3 py-0.5 text-sm font-semibold text-white">
            {plate}
          </span>
          <span className="lamp size-6" />
        </div>
      </div>
      <div className="hazard -mx-1 h-5 rounded-sm border-4 border-t-0 border-solid border-[var(--ink)]" />
      <div className="flex justify-between px-5">
        <span className="h-7 w-14 rounded-b-md bg-[#232842]" />
        <span className="h-7 w-14 rounded-b-md bg-[#232842]" />
      </div>
    </div>
  );
}
