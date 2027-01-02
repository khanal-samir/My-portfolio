import { flushSync } from "react-dom";

/** Changes theme, opening the new one as a circle from `origin`. */
export function switchTheme(
  setTheme: (theme: string) => void,
  theme: string,
  origin: Element,
) {
  if (
    typeof document.startViewTransition !== "function" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    setTheme(theme);
    return;
  }

  const { top, left, width, height } = origin.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const viewportWidth = window.visualViewport?.width ?? window.innerWidth;
  const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
  const maxRadius = Math.hypot(
    Math.max(x, viewportWidth - x),
    Math.max(y, viewportHeight - y),
  );

  const transition = document.startViewTransition(() => {
    flushSync(() => setTheme(theme));
  });

  transition?.ready?.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${maxRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 400,
        easing: "cubic-bezier(0.77, 0, 0.175, 1)",
        pseudoElement: "::view-transition-new(root)",
      },
    );
  });
}
