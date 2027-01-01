"use client";

import { usePathname } from "next/navigation";

/** The home page lays out its own copy of what this wraps. */
export default function NotOnHome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? null : children;
}
