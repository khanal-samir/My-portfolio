import { githubUsername } from "./data";

type Day = { date: string; count: number };
export type Week = { start: string; count: number };

function streaks(days: Day[]) {
  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  // Today may have no commits yet; the streak still counts until tomorrow
  let i = days.length - 1;
  if (days[i]?.count === 0) i--;
  let current = 0;
  while (i >= 0 && days[i].count > 0) {
    current++;
    i--;
  }
  return { current, longest };
}

/** The last year of contributions, summed into 7-day stretches. */
export async function getYearOnGithub() {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=last`,
      { next: { revalidate: 86400 } },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      total: { lastYear: number };
      contributions: Day[];
    };
    const days = data.contributions;
    if (days.length < 14) return null;

    const weeks: Week[] = [];
    // Count back from today so the newest stretch is always a full 7 days
    for (let end = days.length; end >= 7; end -= 7) {
      const slice = days.slice(end - 7, end);
      weeks.unshift({
        start: slice[0].date,
        count: slice.reduce((sum, d) => sum + d.count, 0),
      });
    }
    return { total: data.total.lastYear, weeks, ...streaks(days) };
  } catch {
    return null;
  }
}
