"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { email } from "../lib/data";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return; // The address is still there to select by hand
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  const face =
    "col-start-1 row-start-1 flex items-center gap-2 transition-[opacity,filter] duration-200";
  return (
    <button
      type="button"
      onClick={copy}
      className="sign sign-plain px-4 py-2 font-semibold"
      aria-label={copied ? "Address copied" : "Copy address"}
    >
      <span className="grid" aria-hidden>
        <span className={`${face} ${copied ? "opacity-0 blur-[2px]" : ""}`}>
          <Copy className="size-5" /> Copy address
        </span>
        <span className={`${face} ${copied ? "" : "opacity-0 blur-[2px]"}`}>
          <Check className="size-5" /> Copied
        </span>
      </span>
    </button>
  );
}
