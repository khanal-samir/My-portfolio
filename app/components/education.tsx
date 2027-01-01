import { education } from "../lib/data";
import Kite from "./art/kite";

function Windows({ n }: { n: number }) {
  return (
    <div aria-hidden className="flex justify-around px-3">
      {Array.from({ length: n }, (_, i) => (
        <span
          key={i}
          className={`h-14 w-8 rounded-t-full border-4 border-solid border-[#fffdf7] md:w-12 dark:border-[#8d8ab8] ${
            i % 3 ? "bg-[var(--lit)]" : "bg-[var(--glass)]"
          }`}
        />
      ))}
    </div>
  );
}

/** The school building: symmetrical, long and calm, unlike the houses above */
export default function Education() {
  return (
    <section data-thread className="bg-[var(--wall)] pt-16">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-heading text-5xl leading-tight md:text-7xl">
          Education
        </h2>
      </div>
      <div className="mx-auto max-w-4xl px-5 text-center">
        <div aria-hidden className="relative mx-auto mt-6 h-24">
          {/* flag pole and a student's kite from the roof */}
          <span className="absolute bottom-0 left-1/2 h-24 w-1 -translate-x-1/2 bg-[#6b4527]" />
          <span className="absolute left-1/2 top-1 h-9 w-14 bg-[var(--rani)] [clip-path:polygon(0_0,100%_50%,0_100%)]" />
          <span className="cut absolute right-[14%] top-0 w-14 rotate-12">
            <Kite pattern="rival" className="block w-full" />
          </span>
        </div>
        {/* pediment */}
        <div
          aria-hidden
          className="mx-auto h-14 w-2/3 bg-[var(--brick)] [clip-path:polygon(50%_0,100%_100%,0_100%)]"
        />
        <div className="h-5 bg-[var(--brick-deep)]" />
        <div className="bg-[#f3d9a4] px-3 pb-0 pt-8 text-[#1c2056] dark:bg-[#4a4474] dark:text-[#f4f1ff]">
          <Windows n={7} />
          <div className="sheet mx-auto my-8 max-w-2xl px-5 py-7 text-[var(--ink)] md:px-10">
            <h3 className="font-heading text-4xl leading-tight md:text-5xl">
              {education.school}
            </h3>
            <p className="mt-3 text-balance text-xl font-bold leading-snug">
              {education.degree}
            </p>
            <p className="mt-1 text-[var(--link)]">{education.duration}</p>
            <p className="mt-4 text-left leading-7 md:text-center">
              {education.description}
            </p>
          </div>
          <div aria-hidden className="flex items-end justify-around px-3">
            {[0, 1, 2, 3, 4].map((i) =>
              i === 2 ? (
                <span
                  key={i}
                  className="h-24 w-16 rounded-t-full bg-[var(--brick-deep)] md:w-24"
                />
              ) : (
                <span
                  key={i}
                  className="mb-5 h-14 w-9 rounded-t-full border-4 border-solid border-[#fffdf7] bg-[var(--glass)] md:w-12 dark:border-[#8d8ab8]"
                />
              ),
            )}
          </div>
        </div>
        <div aria-hidden className="h-4 bg-[var(--brick)]" />
      </div>
    </section>
  );
}
