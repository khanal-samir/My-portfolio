import { githubUsername } from "../lib/data";
import { getYearOnGithub } from "../lib/github";
import { Skyline } from "./art/city";
import KiteLine from "./kite-line";

export default async function Contributions() {
  const year = await getYearOnGithub();

  return (
    <section
      data-thread
      className="relative isolate bg-[linear-gradient(var(--sky-3),var(--sky-4))] pt-20 md:pt-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-heading text-5xl leading-tight md:text-6xl">
          My year on GitHub
        </h2>
        <p className="mt-3 max-w-[58ch] text-lg leading-8">
          {year ? (
            <>
              {year.total.toLocaleString("en-US")} contributions in the last
              year, one kite for each week. The busier the week, the higher it
              flew. Longest streak: {year.longest} days. Current: {year.current}
              .{" "}
            </>
          ) : (
            "The contribution count is not loading right now. "
          )}
          <a
            href={`https://github.com/${githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            See it on GitHub
          </a>
        </p>
        {year && <KiteLine weeks={year.weeks} />}
      </div>
      <Skyline className="-mt-6 block h-[max(222px,15.42vw)] w-full" />
    </section>
  );
}
