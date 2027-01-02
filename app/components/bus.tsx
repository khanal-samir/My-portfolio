function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 170)`}>
      <g className="bus-wheel">
        <circle r="24" fill="#232842" stroke="var(--ink)" strokeWidth="4" />
        <circle r="11" fill="var(--paint-gold)" />
        <path
          d="M-11 0H11M0-11V11"
          stroke="var(--ink)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

const WINDOWS = [34, 92, 150, 208, 266];

/** The Samir Express. Whoever shows it decides how it moves. */
export default function Bus() {
  return (
    <svg viewBox="0 0 480 196" className="block w-full overflow-visible">
      <g className="bus-body">
        {/* Everyone's luggage rides on the roof */}
        <g stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round">
          <rect x="70" y="8" width="58" height="26" rx="4" fill="#c58a56" />
          <rect
            x="134"
            y="0"
            width="44"
            height="34"
            rx="10"
            fill="var(--paint-green)"
          />
          <rect
            x="184"
            y="12"
            width="70"
            height="22"
            rx="6"
            fill="var(--paint-gold)"
          />
          <path d="M52 22V36H300V22" fill="none" strokeLinecap="round" />
          <path
            d="M14 166V54q0-18 18-18H424q20 0 27 20l15 48q2 6 2 14v48Z"
            fill="var(--paint-red)"
          />
        </g>
        <path d="M16 112H467v12H16Z" fill="var(--paint-gold)" />
        <path d="M16 148H468v17H16Z" fill="var(--paint-blue)" />
        <g stroke="var(--ink)" strokeWidth="4" fill="#bfe3ee">
          {WINDOWS.map((x) => (
            <rect key={x} x={x} y="52" width="48" height="44" rx="6" />
          ))}
          <rect x="328" y="52" width="46" height="110" rx="6" />
          <path d="M392 52h26q12 0 17 13l13 39H392Z" strokeLinejoin="round" />
        </g>
        {/* Two passengers and the driver */}
        <g fill="var(--ink)">
          <path d="M106 96q0-14 10-14t10 14Z" />
          <circle cx="116" cy="74" r="8" />
          <path d="M222 96q0-14 10-14t10 14Z" />
          <circle cx="232" cy="74" r="8" />
          <path d="M402 104q0-16 11-16t11 16Z" />
          <circle cx="413" cy="79" r="8.5" />
        </g>
        <path d="M351 54v106" stroke="var(--ink)" strokeWidth="3" />
        <text
          x="222"
          y="144"
          textAnchor="middle"
          className="font-heading"
          fontSize="23"
          fill="var(--paint-white)"
        >
          SAMIR EXPRESS
        </text>
        <circle
          cx="456"
          cy="136"
          r="9"
          fill="#ffe9a8"
          stroke="var(--ink)"
          strokeWidth="4"
        />
        <rect
          x="446"
          y="156"
          width="30"
          height="13"
          rx="4"
          fill="var(--paint-white)"
          stroke="var(--ink)"
          strokeWidth="4"
        />
      </g>
      <Wheel x={96} />
      <Wheel x={398} />
      <path
        data-honk
        className="bus-honk"
        d="M488 108q9 14 0 28M502 96q17 26 0 52M517 84q25 38 0 76"
        fill="none"
        stroke="var(--paint-gold)"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}
