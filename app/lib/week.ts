const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

// Formatted by hand so the server and browser always agree
export function weekName(start: string) {
  const [y, m, d] = start.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
