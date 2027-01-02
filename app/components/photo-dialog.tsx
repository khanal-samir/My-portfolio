"use client";

import { useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";

/** The small photo in the top bar. Pressing it opens the whole picture. */
export default function PhotoDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label="See my photo"
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className="size-10 shrink-0 overflow-hidden rounded-full border-[3px] border-solid border-[var(--paint-gold)] transition-transform duration-150 ease-out active:scale-95"
      >
        <Image
          src="/samir.webp"
          alt=""
          width={384}
          height={384}
          sizes="40px"
          className="size-full object-cover"
          priority
        />
      </button>
      <dialog
        ref={ref}
        aria-label="Photo of Samir"
        className="photo-dialog"
        // Everything you can see is inside the frame, so this is the backdrop
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      >
        <div className="p-3 sm:p-4">
          <Image
            src="/avatar.png"
            alt="Samir giving a thumbs up in front of a mural of blue mountains and coral clouds"
            width={1165}
            height={1280}
            sizes="(min-width: 500px) 440px, 88vw"
            className="h-auto w-full rounded-xl border-4 border-solid border-[var(--paint-gold)]"
          />
          <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border-4 border-solid border-[var(--paint-gold)] bg-[var(--paint-blue-deep)] py-2 pl-4 pr-3 text-white">
            <div>
              <p
                lang="ne"
                className="painted font-heading text-3xl leading-tight"
              >
                नमस्ते
              </p>
              <p className="text-base">Samir Khanal, Nepal</p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => ref.current?.close()}
              className="sign size-11 shrink-0 justify-center"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
        </div>
        <div
          aria-hidden
          className="hazard h-5 border-t-4 border-solid border-[var(--ink)]"
        />
      </dialog>
    </>
  );
}
