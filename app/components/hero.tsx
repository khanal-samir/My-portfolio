"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { experiences, fullName, socials, title } from "../lib/data";
import HeroBus from "./hero-bus";
import { Cloud, FarHills, NearHills, Peaks, Stars } from "./scenery";

const current = experiences[0];

// How each layer answers the page and the pointer. `drop` is how far it sinks
// per pixel scrolled, `sway` how far it slides, in px. Near things sway most.
const LAYERS = {
  sun: { drop: -0.14, sway: 3 },
  peaks: { drop: 0.24, sway: -7 },
  far: { drop: 0.12, sway: -14 },
  near: { drop: 0, sway: -24 },
};
type Layer = keyof typeof LAYERS;

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current!;
    const layers = Array.from(
      hero.querySelectorAll<HTMLElement>("[data-layer]"),
    ).map((el) => ({ el, ...LAYERS[el.dataset.layer as Layer] }));
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = matchMedia("(hover: hover) and (pointer: fine)");

    let frame = 0;
    let last = 0;
    let to = 0; // Pointer across the hero, -1 to 1
    const at = { p: 0, v: 0 };

    // Scroll is read straight, so scrolling back undoes it exactly
    function paint() {
      const y = still.matches
        ? 0
        : Math.min(Math.max(scrollY, 0), hero.offsetHeight);
      for (const { el, drop, sway } of layers)
        el.style.transform = `translate3d(${(at.p * sway).toFixed(2)}px,${(y * drop).toFixed(1)}px,0)`;
    }

    // The pointer is followed by a soft spring, not copied
    function tick(now: number) {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;
      at.v += ((to - at.p) * 60 - at.v * 14) * dt;
      at.p += at.v * dt;
      const moving = Math.abs(at.v) > 0.002 || Math.abs(to - at.p) > 0.002;
      if (!moving) at.p = to;
      paint();
      frame = moving ? requestAnimationFrame(tick) : 0;
    }

    function lookTo(x: number) {
      to = x;
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function move(e: PointerEvent) {
      if (still.matches || !mouse.matches) return;
      lookTo((e.clientX / innerWidth) * 2 - 1);
    }
    const leave = () => lookTo(0);

    function onPreference() {
      cancelAnimationFrame(frame);
      frame = to = at.p = at.v = 0;
      paint();
    }

    paint();
    addEventListener("scroll", paint, { passive: true });
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    still.addEventListener("change", onPreference);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", paint);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      still.removeEventListener("change", onPreference);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="dawn relative flex flex-col overflow-clip"
    >
      <Stars />
      <div
        data-layer="sun"
        className="absolute bottom-[calc(var(--lane)+var(--range)*0.42)] left-[72%] w-[calc(var(--range)*0.5)] md:left-[max(43%,50%-101px)]"
      >
        <div className="dawn-sun aspect-square rounded-full bg-[var(--sun)] shadow-[0_0_0_18px_color-mix(in_srgb,var(--sun)_28%,transparent),0_0_0_44px_color-mix(in_srgb,var(--sun)_14%,transparent)]" />
      </div>
      {/* The fishtail summit stands clear of the photo */}
      <div
        data-layer="peaks"
        className="absolute bottom-[var(--lane)] left-[calc(min(61%,50%+158px)-2666px)]"
      >
        <div
          className="dawn-rise"
          style={{ "--from": "28px" } as React.CSSProperties}
        >
          <Peaks />
        </div>
      </div>
      <div
        data-layer="far"
        className="absolute bottom-[var(--lane)] left-[-1800px]"
      >
        <div
          className="dawn-rise"
          style={{ "--from": "18px" } as React.CSSProperties}
        >
          <FarHills />
        </div>
      </div>
      <div
        data-layer="near"
        className="absolute bottom-[var(--lane)] left-[-1800px]"
      >
        <NearHills />
      </div>
      <div className="hero-road">
        <HeroBus />
      </div>

      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col-reverse justify-center gap-5 px-4 pb-[calc(var(--lane)+var(--range)*1.02)] pt-5 md:flex-row md:items-center md:justify-between md:gap-12 md:pb-[calc(var(--lane)+var(--range)*0.84)] md:pt-10">
        <div>
          <h1 className="font-heading text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            {fullName}
          </h1>
          <p className="mt-2 font-heading text-xl sm:text-2xl">{title}</p>
          <p className="mt-4 max-w-[46ch] text-lg leading-8">
            I build data-heavy web apps, from dashboards to real-time systems.
            Right now I&apos;m an {current.role} at{" "}
            <a
              href={current.website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline decoration-2 underline-offset-4"
            >
              Dohoro
            </a>
            .
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#projects" className="sign px-4 py-2 font-semibold">
              See my work
              <ArrowDown className="size-5" aria-hidden />
            </a>
            <span className="flex">
              {socials.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex size-11 items-center justify-center transition-transform duration-150 ease-out active:scale-95 [@media(hover:hover)]:hover:-translate-y-0.5"
                >
                  <Icon className="size-6" aria-hidden />
                </a>
              ))}
            </span>
          </div>
        </div>
        <div className="relative w-28 shrink-0 md:w-60 lg:w-[clamp(15rem,34svh,19rem)]">
          <Cloud className="absolute -right-[38%] top-[8%] w-[85%]" />
          <div className="relative rounded-2xl border-[3px] border-solid border-[var(--ink)] bg-[var(--paint-red)] p-1.5 md:p-2.5">
            <Image
              src="/avatar.png"
              alt="Samir giving a thumbs up in front of a mural of blue mountains and coral clouds"
              width={512}
              height={640}
              sizes="(min-width: 950px) 304px, (min-width: 700px) 240px, 112px"
              className="aspect-[4/5] w-full rounded-lg border-2 border-solid border-[var(--paint-gold)] object-cover object-[50%_20%] md:border-[3px]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
