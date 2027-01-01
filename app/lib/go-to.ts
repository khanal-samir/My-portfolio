import type { MouseEvent } from "react";

/**
 * Travels to a section instead of jumping, so the truck can be seen driving
 * there. Keyboard presses, modified clicks and reduced motion keep the plain
 * link.
 */
export function goTo(e: MouseEvent, id: string) {
  if (e.detail === 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
    return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  e.preventDefault();
  history.pushState(null, "", `#${id}`);
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
