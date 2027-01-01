/** What the formula bar can jump to. */
export type Target = {
  id: string;
  name: string;
  short: string;
  /** Cell address, or the path for a link */
  at: string;
  formula: string;
  /** Other names people type for it */
  alias?: string[];
  keys?: string;
  href?: string;
};

const words = (s: string) => s.split(/[^a-z0-9]+/).filter(Boolean);
const fnOf = (formula: string) => /^=([a-z_]+)\(/i.exec(formula)?.[1];

/** Lower is better; undefined is no match. */
function rank(t: Target, q: string) {
  const name = t.name.toLowerCase();
  const alias = (t.alias ?? []).map((a) => a.toLowerCase());
  const short = t.short.toLowerCase();
  const keys = (t.keys ?? "").toLowerCase();
  if (name === q || t.at.toLowerCase() === q) return 0;
  if (alias.includes(q)) return 1;
  if (name.startsWith(q)) return 2;
  if (alias.some((a) => a.startsWith(q))) return 3;
  const hay = `${name} ${alias.join(" ")} ${short} ${keys}`;
  if (words(hay).some((w) => w.startsWith(q))) return 4;
  const all = `${hay} ${t.formula.toLowerCase()}`;
  if (all.includes(q)) return 5;
  if (words(q).every((w) => all.includes(w))) return 6;
}

function byText(targets: Target[], q: string) {
  return targets
    .map((t, order) => ({ t, order, score: rank(t, q) }))
    .filter((m) => m.score !== undefined)
    .sort((a, b) => a.score! - b.score! || a.order - b.order)
    .map((m) => m.t);
}

/** Accepts plain words, an address, or a formula such as =EDUCATION(). */
export function search(targets: Target[], query: string): Target[] {
  const q = query.trim().toLowerCase().replace(/^=/, "").trim();
  if (!q) return targets;

  const call = /^([a-z_]+)\s*\(([^)]*)/.exec(q);
  if (!call) return byText(targets, q);

  const [, fn, raw] = call;
  const arg = raw.replace(/["']/g, "").trim();
  const owners = targets.filter((t) => fnOf(t.formula)?.toLowerCase() === fn);
  // =PROJECT("…") belongs to several cells, so the argument picks one
  if (owners.length) {
    const picked = arg ? byText(owners, arg) : [];
    if (picked.length) return picked;
    const everything = targets.filter((t) => t.href && t.alias?.includes(fn));
    return [...owners, ...everything];
  }
  const byArg = arg ? byText(targets, arg) : [];
  return byArg.length ? byArg : byText(targets, fn);
}
