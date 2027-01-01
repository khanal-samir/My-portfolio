"use client";

import { useEffect, useRef, useState } from "react";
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

  return (
    <button type="button" onClick={copy} className="btn">
      <span className="grid">
        <span
          className={`col-start-1 row-start-1 ${copied ? "invisible" : ""}`}
        >
          Copy address
        </span>
        <span
          className={`col-start-1 row-start-1 ${copied ? "" : "invisible"}`}
          role="status"
        >
          {copied ? "Copied" : ""}
        </span>
      </span>
    </button>
  );
}
