// A small lit readout for each project, drawn from what the project does.
// They are decoration: the same facts are in the text beside them.

/** One server feeding clients; dashed ones are planned, not built yet */
function AgentServer() {
  return (
    <>
      <path className="trace" d="M78 55H118" />
      <path className="trace planned" d="M48 40V22H122" />
      <path className="trace planned" d="M48 70V90H122" />
      <rect className="trace" x="18" y="40" width="60" height="30" rx="4" />
      <text x="48" y="59" textAnchor="middle">
        server
      </text>
      <text x="124" y="26">
        terminal
      </text>
      <text x="124" y="59">
        workspace
      </text>
      <text x="124" y="94">
        web
      </text>
      <circle className="lamp-on" cx="98" cy="55" r="4" />
    </>
  );
}

/** Three queues, each carrying its own pulses */
function Queues() {
  const lanes = [
    { name: "notices", y: 30, at: [96, 132, 168] },
    { name: "email", y: 60, at: [84, 104, 150] },
    { name: "alerts", y: 90, at: [114, 158, 178] },
  ];
  return (
    <>
      {lanes.map(({ name, y, at }) => (
        <g key={name}>
          <text x="12" y={y}>
            {name}
          </text>
          <path
            className="trace"
            d={`M70 ${y}${at.map((x) => `H${x}v-14h8v14`).join("")}H194`}
          />
        </g>
      ))}
    </>
  );
}

/** A laptop showing a test card, over the three ways to pay */
function Laptop() {
  const bars = [
    "#f2f2e8",
    "#f4d03f",
    "#48d1cc",
    "#58c25a",
    "#c86bd0",
    "#ee5a3a",
  ];
  return (
    <>
      {bars.map((colour, i) => (
        <rect
          key={colour}
          x={64 + i * 12}
          y="13"
          width="12"
          height="46"
          fill={colour}
        />
      ))}
      <rect className="trace" x="60" y="9" width="80" height="54" rx="4" />
      <path className="trace" d="M48 70H152L146 76H54Z" />
      {[
        { name: "eSewa", x: 34 },
        { name: "Khalti", x: 96 },
        { name: "Cash", x: 158 },
      ].map(({ name, x }) => (
        <g key={name}>
          <circle className="lamp-on" cx={x - 20} cy="95" r="3.5" />
          <text x={x - 12} y="99">
            {name}
          </text>
        </g>
      ))}
    </>
  );
}

const visuals: Record<string, () => JSX.Element> = {
  lazycode: AgentServer,
  "pnc-csit": Queues,
  "e-com": Laptop,
};

export default function ProjectVisual({ slug }: { slug: string }) {
  const Drawing = visuals[slug];
  if (!Drawing) return null;
  return (
    <svg viewBox="0 0 200 110" className="readout" aria-hidden>
      <Drawing />
    </svg>
  );
}
