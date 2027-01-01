const PAINTS = ["red", "blue", "green"] as const;
const VARS = ["body", "trim", "panel", "lower", "crest", "shadow"];

/**
 * Moves the truck on to the next colour and returns its name. The old coat is
 * left on top as a copy and wiped off from the tail forward.
 */
export function repaint(body: SVGSVGElement) {
  const root = document.documentElement;
  const now = PAINTS.indexOf(root.dataset.paint as (typeof PAINTS)[number]);
  const next = PAINTS[(Math.max(now, 0) + 1) % PAINTS.length];

  let old: SVGSVGElement | undefined;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    old = body.cloneNode(true) as SVGSVGElement;
    const colours = getComputedStyle(body);
    for (const name of VARS)
      old.style.setProperty(
        `--truck-${name}`,
        colours.getPropertyValue(`--truck-${name}`),
      );
    old.style.position = "absolute";
    old.style.inset = "0";
    // Under anything riding on the truck, over the coats still drying
    body.parentElement!.insertBefore(
      old,
      body.parentElement!.querySelector("[data-tassels]"),
    );
  }

  root.dataset.paint = next;
  try {
    localStorage.setItem("paint", next);
  } catch {
    // Private browsing: the colour lasts until the page is left
  }

  const wipe = old?.animate(
    {
      clipPath: ["inset(-20% -90% -20% -2%)", "inset(-20% -90% -20% 102%)"],
    },
    { duration: 450, easing: "cubic-bezier(0.77, 0, 0.175, 1)" },
  );
  wipe?.finished.then(() => old!.remove()).catch(() => {});
  return next;
}
