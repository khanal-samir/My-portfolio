/* Paper kites. All are flat cut paper: two bamboo spines, no outlines. */

export type KitePattern = "hero" | "rival" | "quarters" | "moon" | "checker";

const DIAMOND = "M100 4 192 96 100 196 8 96Z";

function Art({ pattern }: { pattern: KitePattern }) {
  switch (pattern) {
    case "hero":
      return (
        <>
          <path d={DIAMOND} fill="#d42f3f" />
          <path d="M100 4 192 96H8Z" fill="#f7a81b" />
          <path d="M100 52 144 96l-44 48-44-48Z" fill="#fffdf7" />
          <circle cx="100" cy="96" r="17" fill="#2b3180" />
        </>
      );
    case "rival":
      return (
        <>
          <path d={DIAMOND} fill="#1e6e52" />
          <path d="M100 4v192L8 96Z" fill="#c9256b" />
        </>
      );
    case "quarters":
      // Indigo and marigold halves around a terminal chevron
      return (
        <>
          <path d={DIAMOND} fill="#2b3180" />
          <path d="M100 4 192 96h-92Z" fill="#f7a81b" />
          <path d="M100 96v100L8 96Z" fill="#f7a81b" />
          <circle cx="100" cy="96" r="44" fill="#fffdf7" />
          <path
            d="m80 78 20 18-20 18M106 116h22"
            fill="none"
            stroke="#1c2056"
            strokeWidth="9"
          />
        </>
      );
    case "moon":
      // Pink with a crescent and two bands, for the campus
      return (
        <>
          <path d={DIAMOND} fill="#c9256b" />
          <path d="M44 132h112l-14 15H58Z" fill="#fffdf7" />
          <path d="M72 162h56l-14 15H86Z" fill="#fffdf7" />
          <path d="M56 70a44 44 0 0 0 88 0 50 34 0 0 1-88 0Z" fill="#fffdf7" />
          <path
            d="m100 40 7 17 18 2-14 12 4 18-15-10-15 10 4-18-14-12 18-2Z"
            fill="#f7a81b"
          />
        </>
      );
    case "checker":
      // A shop awning in diamonds
      return (
        <>
          <path d={DIAMOND} fill="#fffdf7" />
          <path d="M100 4 146 50l-46 46-46-46Z" fill="#1e6e52" />
          <path d="m146 50 46 46-46 50-46-50Z" fill="#d42f3f" />
          <path d="M54 50 100 96l-46 50L8 96Z" fill="#d42f3f" />
          <path d="m100 96 46 50-46 50-46-50Z" fill="#1e6e52" />
          <circle cx="100" cy="96" r="20" fill="#f7a81b" />
        </>
      );
  }
}

export default function Kite({
  pattern,
  className,
}: {
  pattern: KitePattern;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 200 216" className={className} aria-hidden>
      <Art pattern={pattern} />
      {/* light fold down one side of the paper */}
      <path d="M100 4 192 96 100 196Z" fill="#000" opacity="0.09" />
      <path
        d="M100 4v192M8 96Q100 26 192 96"
        fill="none"
        stroke="#7a4a20"
        strokeWidth="2.6"
        opacity="0.75"
      />
      <path d="m100 184-22 30h44Z" fill="#f7a81b" />
    </svg>
  );
}
