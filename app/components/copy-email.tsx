"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { email } from "../lib/data";

export default function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copied = state === "copied";
  const failed = state === "failed";
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      next = "failed"; // The address is still there to select by hand
    }
    setState(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => setState("idle"),
      next === "failed" ? 4000 : 1800,
    );
  }

  const face =
    "col-start-1 row-start-1 flex items-center gap-2 transition-[opacity,filter] duration-200";
  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="sign sign-plain px-4 py-2 font-semibold"
      >
        <span className="grid">
          <span
            className={`${face} ${state === "idle" ? "" : "opacity-0 blur-[2px]"}`}
            aria-hidden={state !== "idle"}
          >
            <Copy className="size-5" aria-hidden /> Copy address
          </span>
          <span
            className={`${face} ${copied ? "" : "opacity-0 blur-[2px]"}`}
            aria-hidden={!copied}
          >
            <Check className="size-5" aria-hidden /> Copied
          </span>
          <span
            className={`${face} ${failed ? "" : "opacity-0 blur-[2px]"}`}
            aria-hidden={!failed}
          >
            <X className="size-5" aria-hidden /> Not copied
          </span>
        </span>
      </button>
      <p role="status" className={failed ? "w-full text-white" : "sr-only"}>
        {copied && "Address copied"}
        {failed && "Copying is blocked here. Select the address instead."}
      </p>
    </>
  );
}
