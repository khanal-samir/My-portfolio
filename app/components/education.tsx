import { education } from "../lib/data";

/** A yellow school bus, side on, with the university painted along it. */
function SchoolBus() {
  return (
    <svg
      viewBox="0 0 520 230"
      className="block h-auto w-full overflow-visible"
      aria-hidden
    >
      <rect x="20" y="172" width="470" height="14" fill="#232842" />
      <path
        d="M14 176V44q0-18 18-18h364q16 0 21 14l20 58h44q19 0 19 19v59Z"
        fill="var(--paint-gold)"
        stroke="var(--ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M40 26v-8h300v8"
        fill="var(--paint-red)"
        stroke="var(--ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {[34, 104, 174, 244].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="44"
            width="58"
            height="46"
            rx="5"
            fill="#bfe3ee"
            stroke="var(--ink)"
            strokeWidth="4"
          />
          <path
            d={`M${x + 8} 86 ${x + 26} 48h12l-18 38Z`}
            fill="#fff"
            opacity=".55"
          />
        </g>
      ))}
      {/* Door, then the driver's window */}
      <rect
        x="316"
        y="44"
        width="40"
        height="126"
        rx="4"
        fill="#bfe3ee"
        stroke="var(--ink)"
        strokeWidth="4"
      />
      <path d="M336 44v126" stroke="var(--ink)" strokeWidth="3" />
      <path
        d="M368 44h30l18 54h-48Z"
        fill="#bfe3ee"
        stroke="var(--ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M14 104h292M14 152h292"
        stroke="var(--paint-red)"
        strokeWidth="5"
      />
      <text
        x="160"
        y="137"
        textAnchor="middle"
        fontFamily="var(--font-heading)"
        fontSize="28"
        fill="var(--ink)"
      >
        {education.school}
      </text>
      <circle
        cx="488"
        cy="136"
        r="9"
        fill="#fff3c4"
        stroke="var(--ink)"
        strokeWidth="3.5"
      />
      <rect
        x="472"
        y="166"
        width="38"
        height="13"
        rx="4"
        fill="var(--paint-white)"
        stroke="var(--ink)"
        strokeWidth="3.5"
      />
      <path
        d="M62 178a38 32 0 0 1 76 0Zm328 0a38 32 0 0 1 76 0Z"
        fill="#232842"
      />
      {[100, 428].map((cx) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy="194"
            r="28"
            fill="#232842"
            stroke="#525b8c"
            strokeWidth="2"
          />
          <circle
            cx={cx}
            cy="194"
            r="14"
            fill="var(--paint-white)"
            stroke="var(--ink)"
            strokeWidth="3"
          />
          <circle cx={cx} cy="194" r="4" fill="var(--paint-red)" />
        </g>
      ))}
    </svg>
  );
}

export default function Education() {
  return (
    <section
      id="education"
      className="mx-auto w-full max-w-5xl scroll-mt-20 px-4"
    >
      <h2 className="font-heading text-4xl leading-tight md:text-5xl">
        Still on the school bus
      </h2>
      <div className="mt-8 grid items-center gap-8 md:grid-cols-[minmax(0,460px)_1fr] md:gap-14">
        <div>
          <SchoolBus />
          <div aria-hidden className="h-2.5 rounded bg-[var(--road)]" />
        </div>
        <div>
          <h3 className="font-heading text-2xl leading-tight">
            {education.school}
          </h3>
          <p className="mt-1 text-[hsl(var(--muted-foreground))]">
            {education.degree}. {education.duration}.
          </p>
          <p className="mt-3 max-w-[60ch] leading-7">{education.description}</p>
        </div>
      </div>
    </section>
  );
}
