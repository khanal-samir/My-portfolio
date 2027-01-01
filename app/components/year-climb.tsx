import { githubUsername } from "../lib/data";
import { getYearOnGithub } from "../lib/github";
import Ridge from "./ridge";

export default async function YearClimb() {
  const year = await getYearOnGithub();
  if (!year) return null;

  return (
    <section id="year" className="scroll-mt-20 overflow-hidden">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="font-heading text-4xl leading-tight md:text-5xl">
          My year as a mountain road
        </h2>
        <p className="mt-3 max-w-[60ch] text-lg leading-8 text-[hsl(var(--muted-foreground))]">
          {year.total.toLocaleString("en-US")} contributions on{" "}
          <a
            href={`https://github.com/${githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[hsl(var(--accent))] decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[hsl(var(--accent))]"
          >
            GitHub
          </a>{" "}
          in the last year. The busier the week, the higher the climb. Longest
          streak: {year.longest} days. Current: {year.current}.
        </p>
      </div>
      <Ridge weeks={year.weeks} />
    </section>
  );
}
