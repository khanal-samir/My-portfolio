"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ClipboardList } from "lucide-react";

// The table and its workings are fetched only when asked for
const Rows = dynamic(() => import("./rows"), {
  ssr: false,
  loading: () => <p className="mt-3">Loading the manifest…</p>,
});

export default function Manifest() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  // No button without JavaScript, where it could do nothing
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <div className="mt-3">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`sign sign-plain min-h-11 px-3 font-semibold ${ready ? "" : "invisible"}`}
      >
        <ClipboardList className="size-5 shrink-0" aria-hidden />
        {open ? "Close the loading manifest" : "Open the loading manifest"}
      </button>
      {open && (
        <Rows
          onClose={() => {
            setOpen(false);
            // Back to where it was opened from, without a jump if in view
            button.current!.focus({ preventScroll: true });
            button.current!.scrollIntoView({ block: "nearest" });
          }}
        />
      )}
    </div>
  );
}
