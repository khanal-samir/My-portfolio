import { techStack } from "../../lib/data";

/** A project's tech, packed in crates in the back of its card. */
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
