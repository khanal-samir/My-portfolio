import type { IconType } from "react-icons";
import { techStack } from "../../lib/data";
import { CRATE_RATIO, LOADS } from "./cargo";

// Technologies only, never project names
const LOADED = ["PostgreSQL", "TypeScript", "Redis", "React", "Docker"];
export const CRATES = LOADED.map(
  (name) => techStack.find((t) => t.name === name)!,
);

function CrateArt({ icon: Icon }: { icon: IconType }) {
  return (
    <svg viewBox="0 0 56 52" className="block h-auto w-full overflow-visible">
      <rect
        x="2"
        y="2"
        width="52"
        height="49"
        rx="4"
        fill="#c58a56"
        stroke="var(--ink)"
        strokeWidth="3.5"
      />
      <path
        d="M2 12h52M2 41h52M6 12v29M50 12v29"
        stroke="#5b3a2c"
        strokeWidth="2.5"
      />
      <rect
        x="9"
        y="8"
        width="38"
        height="37"
        rx="5"
        fill="var(--paint-white)"
        stroke="var(--ink)"
        strokeWidth="2.5"
      />
      <Icon x="14" y="12.5" width="28" height="28" color="var(--ink)" />
    </svg>
  );
}

const share = (units: number) => `${(units / 600) * 100}%`;

/** The load as it rides, placed in the truck drawing's own units. */
export function Load() {
  return CRATES.map(({ name, icon }, i) => (
    <div
      key={name}
      data-crate
      // Small screens carry three, a little bigger
      className={`absolute bottom-[86.5%] left-[var(--mx)] w-[var(--mw)] sm:left-[var(--x)] sm:w-[var(--w)] ${i < LOADS.narrow.homes.length ? "" : "hidden sm:block"}`}
      style={
        {
          "--x": share(LOADS.wide.homes[i]),
          "--w": share(LOADS.wide.width),
          "--mx": share(LOADS.narrow.homes[i] ?? 0),
          "--mw": share(LOADS.narrow.width),
        } as React.CSSProperties
      }
    >
      <CrateArt icon={icon} />
    </div>
  ));
}

/** The same crates once they are off the truck: tap one to put it back. */
export function Fallen({ onPick }: { onPick: (i: number) => void }) {
  return CRATES.map(({ name, icon }, i) => (
    <button
      key={name}
      type="button"
      data-fallen
      data-nodrag
      aria-label={`Put ${name} back on the truck`}
      onClick={() => onPick(i)}
      className="invisible absolute bottom-0 left-1/2 flex min-h-11 min-w-11 items-end justify-center"
    >
      <span className="block" style={{ aspectRatio: 1 / CRATE_RATIO }}>
        <CrateArt icon={icon} />
      </span>
    </button>
  ));
}

/** A project's tech, packed in the back of its card: the same crates, named. */
export function TechCrates({ name, tech }: { name: string; tech: string[] }) {
  // A light load gets bigger crates, so the truck still looks packed
  const light = tech.length <= 6;
  return (
    <ul
      aria-label={`Tech used in ${name}`}
      className={`grid gap-1 ${light ? "grid-cols-2" : "grid-cols-3"}`}
    >
      {tech.map((t) => {
        const Icon = techStack.find((s) => s.name === t)?.icon;
        return (
          <li
            key={t}
            className={`flex ${light ? "min-h-10" : "min-h-8"} rounded border-2 border-solid border-[var(--ink)] bg-[#c58a56] p-[3px] text-[var(--ink)]`}
          >
            <span
              className={`flex flex-1 items-center justify-center gap-1 rounded-[3px] bg-[var(--paint-white)] px-0.5 text-center font-semibold leading-[1.1] ${light ? "text-sm" : "text-xs"}`}
            >
              {Icon && <Icon className="size-3 shrink-0" aria-hidden />}
              {t}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
