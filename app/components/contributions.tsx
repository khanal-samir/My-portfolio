import { githubUsername } from "../lib/data";
import { getYearOnGithub } from "../lib/github";
import Frame from "./art/frame";
import Item from "./item";
import WeekMatches from "./week-matches";
import { weekName } from "../lib/week";

export default async function Contributions() {
  const year = await getYearOnGithub();

  return (
    <Item>
      <section className="paper box-edge lit-box relative lg:-rotate-[0.5deg]">
        <div className="px-5 py-8 sm:px-10">
          <h2 className="font-display text-4xl leading-tight text-[var(--red)]">
            A year of matches
          </h2>
          {year ? (
            <>
              <p className="mt-2 max-w-[62ch] text-lg leading-7">
                {year.total.toLocaleString("en-US")} contributions on{" "}
                <a
                  href={`https://github.com/${githubUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  GitHub
                </a>{" "}
                in the last year, one match a week. The taller the match, the
                busier the week. Longest streak: {year.longest} days. Current:{" "}
                {year.current}.
              </p>
              <div className="mt-6">
                <WeekMatches weeks={year.weeks} />
              </div>
              <details className="mt-3">
                <summary className="link cursor-pointer">
                  Every week as a list
                </summary>
                <ul className="mt-2 grid gap-x-6 sm:grid-cols-3 lg:grid-cols-4">
                  {year.weeks.map((w) => (
                    <li key={w.start}>
                      {weekName(w.start)}: {w.count}
                    </li>
                  ))}
                </ul>
              </details>
            </>
          ) : (
            <p className="mt-2 text-lg">
              The count could not be loaded just now. It is all on{" "}
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                GitHub
              </a>
              .
            </p>
          )}
        </div>
        <Frame />
      </section>
    </Item>
  );
}
