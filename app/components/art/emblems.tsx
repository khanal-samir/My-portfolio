/*
  Label artwork. Every emblem is drawn here from scratch and printed in three
  inks (red, teal, sunflower) on paper. Each ink is its own group, nudged a
  pixel or two off register and multiplied over the ones below, the way cheap
  offset printing comes out.
*/

const RED = "var(--red)";
const TEAL = "var(--teal)";
const SUN = "var(--sun)";
const PAPER = "var(--paper)";

const round = (n: number) => Math.round(n * 100) / 100;

/** Wedges radiating from a point. */
function rays(cx: number, cy: number, r: number, count: number) {
  const step = (Math.PI * 2) / count;
  return Array.from({ length: count }, (_, i) => {
    const a = i * step - Math.PI / 2;
    const b = a + step / 2;
    return `M${cx} ${cy}L${round(cx + r * Math.cos(a))} ${round(cy + r * Math.sin(a))}L${round(cx + r * Math.cos(b))} ${round(cy + r * Math.sin(b))}Z`;
  }).join("");
}

function Halftone({ id, ink }: { id: string; ink: string }) {
  return (
    <pattern
      id={id}
      width="6"
      height="6"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(24)"
    >
      <circle cx="3" cy="3" r="1.45" fill={ink} />
    </pattern>
  );
}

const off = (x: number, y: number) => ({
  transform: `translate(${x} ${y})`,
  style: { mixBlendMode: "multiply" as const },
});

type Art = { className?: string };

function Svg({
  box,
  className,
  children,
}: Art & { box: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox={box}
      className={className}
      aria-hidden
      focusable="false"
      style={{ isolation: "isolate" }}
    >
      {children}
    </svg>
  );
}

/* Tiger: the left half is drawn once and mirrored. */
const HEAD =
  "M120 36C92 36 66 48 55 76C50 88 48 92 28 100L48 110L26 130L52 134L38 158L68 154C80 184 99 198 120 198Z";

function Mirror({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <g transform="translate(240 0) scale(-1 1)">{children}</g>
    </>
  );
}

export function Tiger({ className }: Art) {
  return (
    <Svg box="0 0 240 230" className={className}>
      <defs>
        <Halftone id="tiger-dots" ink={RED} />
        <clipPath id="tiger-sky">
          <rect x="4" y="4" width="232" height="222" rx="112" />
        </clipPath>
      </defs>
      <g clipPath="url(#tiger-sky)">
        <rect width="240" height="230" fill={SUN} opacity="0.35" />
        <path d={rays(120, 118, 180, 28)} fill={SUN} />
        <g {...off(2, -1.5)}>
          <path d={rays(120, 118, 180, 28)} fill="url(#tiger-dots)" />
        </g>
      </g>
      <g {...off(0, 0)} style={{}}>
        <Mirror>
          <circle cx="66" cy="54" r="27" fill={SUN} />
          <path d={HEAD} fill={SUN} />
        </Mirror>
      </g>
      <g {...off(1.6, 1)}>
        <Mirror>
          <circle cx="65" cy="53" r="14" fill={RED} />
          <path d={HEAD} fill="url(#tiger-dots)" opacity="0.55" />
        </Mirror>
      </g>
      <Mirror>
        <ellipse cx="88" cy="86" rx="20" ry="12" fill={PAPER} />
        <path
          d="M120 136C104 130 80 140 78 160C80 178 98 190 120 192Z"
          fill={PAPER}
        />
        <path d="M40 124L66 128L52 140L70 144L56 152Z" fill={PAPER} />
      </Mirror>
      <g {...off(-1.4, 1.2)}>
        <Mirror>
          <path
            d="M66 27a28 28 0 0 0-27 30M120 36C92 36 66 48 55 76C50 88 48 92 28 100L48 110L26 130L52 134L38 158L68 154C80 184 99 198 120 198"
            fill="none"
            stroke={TEAL}
            strokeWidth="5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <g fill={TEAL}>
            <path d="M121 40L111 44Q116 60 121 78Z" />
            <path d="M74 53Q92 56 106 76Q88 66 68 65Z" />
            <path d="M56 78Q70 80 84 74Q68 90 52 88Z" />
            <path d="M104 42Q106 54 114 62Q100 58 94 46Z" />
            <path d="M34 101Q56 100 72 110Q54 110 44 108Z" />
            <path d="M32 129Q52 120 68 124Q52 128 44 133Z" />
            <path d="M43 156Q58 142 76 142Q62 150 60 155Z" />
          </g>
          {/* Eye */}
          <path
            d="M70 104Q92 84 110 112Q86 122 70 104Z"
            fill={PAPER}
            stroke={TEAL}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <circle cx="92" cy="106" r="8" fill={TEAL} />
          <circle cx="95" cy="103" r="2.4" fill={PAPER} />
          <path
            d="M66 95Q88 76 112 100"
            fill="none"
            stroke={TEAL}
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Whiskers */}
          <g stroke={TEAL} strokeWidth="2" strokeLinecap="round" fill="none">
            <path d="M92 158Q58 152 22 162M94 165Q62 166 34 184M98 171Q78 180 62 200" />
          </g>
          <g fill={TEAL}>
            <circle cx="96" cy="153" r="2" />
            <circle cx="102" cy="159" r="2" />
            <circle cx="93" cy="162" r="2" />
          </g>
        </Mirror>
      </g>
      {/* Open mouth, fangs and nose */}
      <path
        d="M97 164Q110 158 120 156Q130 158 143 164Q138 188 120 188Q102 188 97 164Z"
        fill={TEAL}
      />
      <path
        d="M106 180Q120 170 134 180Q128 188 120 188Q112 188 106 180Z"
        fill={RED}
      />
      <Mirror>
        <path d="M101 163L110 161L107 177Z" fill={PAPER} />
      </Mirror>
      <path
        d="M103 134Q120 126 137 134Q133 145 120 150Q107 145 103 134Z"
        fill={RED}
        stroke={TEAL}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M120 150v8" stroke={TEAL} strokeWidth="4" />
    </Svg>
  );
}

/* Lazycode: a wind-up parrot that repeats what you tell it, at a prompt. */
export function Parrot({ className }: Art) {
  return (
    <Svg box="0 0 200 200" className={className}>
      <defs>
        <Halftone id="parrot-dots" ink={TEAL} />
      </defs>
      <circle cx="100" cy="92" r="82" fill={SUN} />
      <g {...off(1.8, -1.2)}>
        <circle
          cx="100"
          cy="92"
          r="82"
          fill="url(#parrot-dots)"
          opacity="0.5"
        />
      </g>
      {/* Tail, long enough to hang below the perch */}
      <path d="M74 112L50 188q10 6 18-2l22-58Z" fill={RED} />
      <path d="M86 120l-12 74q10 8 18 0l10-68Z" fill={TEAL} />
      <path d="M98 122l-2 62q8 7 15-1l1-62Z" fill={RED} />
      {/* Wind-up key */}
      <g fill={PAPER} stroke={TEAL} strokeWidth="4.5" strokeLinejoin="round">
        <path d="M74 78L46 70l-4 10 30 9Z" />
        <circle cx="36" cy="62" r="12" />
        <circle cx="30" cy="87" r="12" />
      </g>
      {/* Crest feathers, swept back */}
      <path d="M112 30C98 10 76 10 62 20c18 0 28 8 36 22Z" fill={RED} />
      <path d="M100 36C86 24 70 28 60 40c16-2 24 2 32 12Z" fill={TEAL} />
      <path
        d="M114 24C82 26 66 54 68 84C70 116 86 138 110 138C138 138 148 110 144 84C142 70 138 64 140 56C146 36 134 23 114 24Z"
        fill={TEAL}
      />
      {/* Wing */}
      <g transform="translate(1.5 1)">
        <path
          d="M76 76C96 66 124 80 120 102C116 124 96 130 84 120C76 106 74 90 76 76Z"
          fill={RED}
          stroke={PAPER}
          strokeWidth="2.5"
        />
      </g>
      <path
        d="M82 88q20 0 30 12M84 101q14 1 22 11"
        fill="none"
        stroke={SUN}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="122" cy="52" r="15" fill={PAPER} />
      <circle cx="125" cy="52" r="7" fill={TEAL} />
      <circle cx="127" cy="49" r="2.2" fill={PAPER} />
      {/* Beak */}
      <path
        d="M138 42C164 40 174 58 164 80C162 68 154 64 140 66Z"
        fill={SUN}
        stroke={TEAL}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Perch: a terminal prompt with its cursor */}
      <rect
        x="18"
        y="142"
        width="164"
        height="30"
        rx="6"
        fill={TEAL}
        stroke={PAPER}
        strokeWidth="3"
      />
      <path
        d="M34 150l10 7-10 7"
        fill="none"
        stroke={SUN}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="52" y="162" width="18" height="4.5" fill={PAPER} />
      <path
        d="M96 136v12M108 137v11M120 135v13"
        stroke={SUN}
        strokeWidth="6"
        strokeLinecap="round"
      />
    </Svg>
  );
}

/* School management: the school bell over an open book. */
export function Bell({ className }: Art) {
  return (
    <Svg box="0 0 200 200" className={className}>
      <defs>
        <Halftone id="bell-dots" ink={RED} />
      </defs>
      <rect x="12" y="12" width="176" height="176" rx="18" fill={TEAL} />
      <path d={rays(100, 84, 78, 22)} fill={SUN} />
      <circle cx="100" cy="84" r="56" fill={PAPER} />
      <g {...off(2, -1)}>
        <circle cx="100" cy="84" r="56" fill="url(#bell-dots)" opacity="0.35" />
      </g>
      {/* Handle and bell */}
      <rect x="91" y="24" width="18" height="32" rx="9" fill={TEAL} />
      <rect x="86" y="50" width="28" height="9" rx="4" fill={RED} />
      <path
        d="M100 58C76 58 72 82 70 100C69 112 64 118 58 124H142C136 118 131 112 130 100C128 82 124 58 100 58Z"
        fill={RED}
      />
      <g {...off(-1.4, 1.2)}>
        <path
          d="M82 78q-5 16-4 30"
          fill="none"
          stroke={SUN}
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path d="M58 124h84v9H58Z" fill={TEAL} />
      </g>
      <circle cx="100" cy="139" r="8" fill={TEAL} />
      <path
        d="M46 76q-8 14-2 30M34 66q-14 22-4 50M154 76q8 14 2 30M166 66q14 22 4 50"
        fill="none"
        stroke={PAPER}
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Open book */}
      <path
        d="M22 148q40-14 78 6q38-20 78-6v30q-40-12-78 6q-38-18-78-6Z"
        fill={PAPER}
        stroke={RED}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M100 154v30M34 154q24-6 52 4M34 164q24-6 52 4M166 154q-24-6-52 4M166 164q-24-6-52 4"
        fill="none"
        stroke={TEAL}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </Svg>
  );
}

/* Laptop store for Nepal: a new day over the peaks, on the screen. */
export function Laptop({ className }: Art) {
  return (
    <Svg box="0 0 200 200" className={className}>
      <defs>
        <Halftone id="laptop-dots" ink={TEAL} />
        <clipPath id="laptop-screen">
          <rect x="36" y="42" width="128" height="88" rx="3" />
        </clipPath>
      </defs>
      <path d={rays(100, 100, 98, 30)} fill={SUN} />
      <g {...off(1.6, 1.4)}>
        <circle cx="100" cy="100" r="80" fill={RED} />
      </g>
      <rect x="28" y="34" width="144" height="106" rx="9" fill={TEAL} />
      <g clipPath="url(#laptop-screen)">
        <rect x="36" y="42" width="128" height="88" fill={PAPER} />
        <rect
          x="36"
          y="42"
          width="128"
          height="88"
          fill="url(#laptop-dots)"
          opacity="0.3"
        />
        <circle cx="100" cy="84" r="24" fill={RED} />
        <g {...off(-1.5, 1)}>
          <circle cx="100" cy="84" r="24" fill={SUN} opacity="0.7" />
        </g>
        <path d="M30 132L68 76l18 24 20-36 30 42 10-14 30 40Z" fill={TEAL} />
        <path
          d="M68 76l11 15-6-2-5 5-5-5-5 3ZM106 64l15 21-8-3-7 7-6-7-6 3Z"
          fill={PAPER}
        />
      </g>
      <path
        d="M14 146h172l-8 14q-2 4-8 4H30q-6 0-8-4Z"
        fill={PAPER}
        stroke={TEAL}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M82 146q2 8 10 8h16q8 0 10-8Z" fill={TEAL} />
      <g fill={PAPER}>
        <path d="M22 30l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1Z" />
        <path d="M178 30l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1Z" />
      </g>
    </Svg>
  );
}

/* Experience: one engine pulling three wagons, one per job. */
export function Train({ className }: Art) {
  const wheel = (cx: number, r: number) => (
    <g key={cx}>
      <circle cx={cx} cy={122 - r} r={r} fill={TEAL} />
      <circle cx={cx} cy={122 - r} r={r * 0.55} fill={PAPER} />
      <path
        d={`M${cx - r * 0.55} ${122 - r}h${r * 1.1}M${cx} ${122 - r * 1.55}v${r * 1.1}`}
        stroke={TEAL}
        strokeWidth="2"
      />
      <circle cx={cx} cy={122 - r} r="2.6" fill={RED} />
    </g>
  );
  return (
    <Svg box="0 0 520 132" className={className}>
      <defs>
        <Halftone id="train-dots" ink={RED} />
      </defs>
      <rect width="520" height="132" fill={SUN} />
      <g {...off(1.5, -1)}>
        <rect width="520" height="70" fill="url(#train-dots)" opacity="0.35" />
        <path
          d="M0 104L58 54l40 30 56-60 62 62 34-26 60 44 52-66 66 64 40-30 52 38v22H0Z"
          fill={TEAL}
          opacity="0.35"
        />
      </g>
      <path d="M0 124h520" stroke={TEAL} strokeWidth="5" />
      {/* Wagons */}
      {[16, 122, 228].map((x, i) => (
        <g key={x}>
          <rect
            x={x}
            y="62"
            width="94"
            height="44"
            rx="5"
            fill={i === 1 ? TEAL : RED}
          />
          <rect
            x={x - 3}
            y="56"
            width="100"
            height="10"
            rx="5"
            fill={i === 1 ? RED : TEAL}
          />
          {[10, 37, 64].map((w) => (
            <rect
              key={w}
              x={x + w}
              y="73"
              width="20"
              height="18"
              rx="3"
              fill={PAPER}
            />
          ))}
          <path d={`M${x + 94} 98h12`} stroke={TEAL} strokeWidth="4" />
        </g>
      ))}
      {/* Engine */}
      <g transform="translate(-1.2 1.2)">
        <path d="M334 38h52v68h-52Z" fill={RED} />
        <rect x="384" y="62" width="86" height="44" rx="20" fill={TEAL} />
        <path
          d="M328 30h64v10h-64ZM440 62V38h-7l-4-12h36l-4 12h-7v24Z"
          fill={TEAL}
        />
        <path d="M470 90l34 24h-42Z" fill={RED} />
      </g>
      <rect x="344" y="48" width="32" height="26" rx="3" fill={PAPER} />
      <path d="M404 62v44M426 62v44" stroke={SUN} strokeWidth="4" />
      <circle cx="466" cy="76" r="7" fill={PAPER} />
      <g fill={PAPER} stroke={TEAL} strokeWidth="2.5">
        <circle cx="430" cy="20" r="11" />
        <circle cx="406" cy="14" r="13" />
        <circle cx="378" cy="12" r="9" />
      </g>
      {[34, 92, 140, 198, 246, 304].map((cx) => wheel(cx, 13))}
      {wheel(360, 21)}
      {wheel(408, 14)}
      {wheel(450, 14)}
    </Svg>
  );
}

/* Education: the study lantern. */
export function Lantern({ className }: Art) {
  return (
    <Svg box="0 0 200 220" className={className}>
      <defs>
        <Halftone id="lantern-dots" ink={RED} />
      </defs>
      <path d="M16 214V100C16 46 54 8 100 8s84 38 84 92v114Z" fill={TEAL} />
      <path d={rays(100, 112, 78, 24)} fill={SUN} />
      <g {...off(1.8, -1.2)}>
        <circle cx="100" cy="112" r="52" fill={SUN} />
        <circle
          cx="100"
          cy="112"
          r="52"
          fill="url(#lantern-dots)"
          opacity="0.5"
        />
      </g>
      <path d="M70 66q30-48 60 0" fill="none" stroke={PAPER} strokeWidth="5" />
      <path d="M72 78l10-16h36l10 16Z" fill={RED} />
      <path d="M76 78c-16 20-18 48 0 70h48c18-22 16-50 0-70Z" fill={PAPER} />
      <g {...off(-1, 1)}>
        <path d="M100 90c20 22 22 42 0 48c-22-6-20-26 0-48Z" fill={RED} />
        <path d="M100 110c10 12 10 22 0 25c-10-3-10-13 0-25Z" fill={SUN} />
      </g>
      <path
        d="M76 78c-16 20-18 48 0 70M124 78c16 20 18 48 0 70M88 78c-8 24-8 48 0 70M112 78c8 24 8 48 0 70"
        fill="none"
        stroke={TEAL}
        strokeWidth="2.5"
      />
      <path d="M68 148h64l8 20H60Z" fill={RED} />
      <rect x="54" y="168" width="92" height="10" rx="3" fill={SUN} />
      {/* Books under the lantern */}
      <rect x="40" y="178" width="124" height="17" rx="3" fill={PAPER} />
      <rect x="32" y="195" width="132" height="19" rx="3" fill={RED} />
      <path
        d="M54 178v17M150 178v17M48 195v19M142 195v19"
        stroke={TEAL}
        strokeWidth="3"
      />
    </Svg>
  );
}

/* Blog: a pen nib. */
export function Nib({ className }: Art) {
  return (
    <Svg box="0 0 200 150" className={className}>
      <defs>
        <Halftone id="nib-dots" ink={TEAL} />
      </defs>
      <rect width="200" height="150" fill={RED} />
      <path d={rays(100, 75, 150, 26)} fill={SUN} />
      <g {...off(1.5, 1)}>
        <ellipse cx="100" cy="75" rx="62" ry="58" fill="url(#nib-dots)" />
      </g>
      <path
        d="M100 138L66 84C60 70 74 56 80 40h40c6 16 20 30 14 44Z"
        fill={PAPER}
        stroke={TEAL}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="M100 138V80" stroke={TEAL} strokeWidth="4" />
      <circle cx="100" cy="74" r="8" fill={TEAL} />
      <rect x="76" y="14" width="48" height="26" rx="3" fill={TEAL} />
      <path d="M76 32h48" stroke={SUN} strokeWidth="4" />
    </Svg>
  );
}

/* Contact: a hand holding a lit match. */
export function HandMatch({ className }: Art) {
  return (
    <Svg box="0 0 200 200" className={className}>
      <defs>
        <Halftone id="hand-dots" ink={RED} />
      </defs>
      <circle cx="100" cy="100" r="96" fill={TEAL} />
      <path d={rays(106, 52, 58, 18)} fill={SUN} />
      <g transform="translate(1.4 -1)">
        <path
          d="M106 16c24 22 22 50 0 56c-22-4-24-30-8-42c0 10 4 14 9 14c5-8 4-18-1-28Z"
          fill={RED}
        />
        <path d="M106 44c10 10 10 22 0 24c-10-2-10-12 0-24Z" fill={SUN} />
      </g>
      <path d="M102 72h9v72h-9Z" fill={PAPER} />
      <ellipse
        cx="106.5"
        cy="72"
        rx="8"
        ry="10"
        fill={TEAL}
        stroke={PAPER}
        strokeWidth="2.5"
      />
      {/* Fingers pinching the stick */}
      <g fill={SUN} stroke={TEAL} strokeWidth="4" strokeLinejoin="round">
        <path d="M58 190q-6-34 10-52q10-18 30-24q14-2 14 8q-2 8-18 14l-6 14q26-4 46 2q12 6 2 14q14 6 2 16q10 8-4 16q-8 12-28 14l-4 10Z" />
        <path d="M94 136q20-14 30-10q8 8-6 14q-12 4-22 8" />
      </g>
      <g {...off(-1.2, 1)}>
        <path
          d="M58 190q-6-34 10-52q6 30 40 44l-6 16Z"
          fill="url(#hand-dots)"
        />
      </g>
      <path d="M52 178l58 12-4 22-60-14Z" fill={RED} />
    </Svg>
  );
}
