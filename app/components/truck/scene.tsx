"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Megaphone, PackagePlus, Truck as TruckIcon } from "lucide-react";
import { honk } from "../../lib/horn";
import { STOPS } from "../../lib/stops";
import { AppleHelloEffectNepali } from "../ui/apple-hello-effect-nepali";
import { createCargo, CRATE_RATIO, LOADS } from "./cargo";
import { CRATES, Fallen, Load } from "./crates";
import {
  AXLES,
  createDrive,
  GOATS_AT,
  BUMP_AT,
  STEP,
  STOP_GAP,
  TOP_SPEED,
  wrap,
  type Drive,
  type DriveEvent,
} from "./drive";
import { Goats, SIGN_BOTTOM, Signs, SpeedBreakers } from "./road";
import {
  Clouds,
  FarHills,
  NearHills,
  Peaks,
  RoadDashes,
  Roadside,
  Stars,
  TILE,
} from "./scenery";
import type { KiteHandle } from "./kite";
import { repaint } from "./paint";
import { KiteButton, Lamp, LightsButton, PaintButton, tool } from "./tools";
import Truck from "./truck";

const GREETING = "min(62vw, 19rem, 44svh)";
// A soft hole in the cloud layer, just larger than the word (605 by 273)
const hole = `radial-gradient(calc(${GREETING} * 0.9) calc(${GREETING} * 0.451) at 50% calc(3% + ${GREETING} * 0.2255), transparent 75%, #000 100%)`;
const CLOUD_GAP = { maskImage: hole, WebkitMaskImage: hole };

// Fetched the first time it is flown
const Kite = dynamic(() => import("./kite"), { ssr: false });

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// A press shorter than this is a click, not a hold
const TAP_MS = 250;
// Goats are met once per visit, not once per mount
let goatsMet = false;

/** One parallax layer: slides left as the truck covers ground. */
function Layer({
  depth,
  offset = 0,
  className,
  children,
}: {
  depth: number;
  offset?: number;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-depth={depth}
      data-offset={offset}
      className={`absolute will-change-transform ${className}`}
      style={{ transform: `translateX(${-offset}px)` }}
    >
      {children}
    </div>
  );
}

export default function Scene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const truckRef = useRef<HTMLDivElement>(null);
  const wavesRef = useRef<SVGSVGElement>(null);
  const hornRef = useRef<HTMLButtonElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const liveRef = useRef<HTMLParagraphElement>(null);
  const noteRef = useRef<HTMLParagraphElement>(null);
  const driveRef = useRef<HTMLButtonElement>(null);
  const api = useRef<{
    drive: Drive;
    wake: () => void;
    jolt: () => void;
    load: (i?: number) => void;
    kite: (k: KiteHandle | null) => void;
    redraw: () => void;
  }>();
  const kite = useRef<KiteHandle | null>(null);
  // Asked for, and still in the sky while being reeled in
  const [flying, setFlying] = useState(false);
  const [kiteOut, setKiteOut] = useState(false);
  // Something is lying on the road
  const [missing, setMissing] = useState(false);
  const pointer = useRef<{
    id: number;
    x: number;
    y: number;
    on: boolean;
    trail: [number, number][];
  }>();
  const pressedAt = useRef(0);
  // A section that did not render gets no stop
  const [stops, setStops] = useState(STOPS);

  useEffect(() => {
    setStops(STOPS.filter(({ id }) => document.getElementById(id)));
  }, []);

  useEffect(() => {
    const scene = sceneRef.current!;
    const truck = truckRef.current!;
    const all = <T extends Element = HTMLElement>(s: string) =>
      Array.from(scene.querySelectorAll<T & HTMLElement>(s));
    const layers = all("[data-depth]");
    const signs = all("[data-sign]");
    const bumps = all<SVGElement>("[data-bump]");
    const wheels = all("[data-wheel]");
    const tassels = all<SVGElement>("[data-tassels]");
    const body = scene.querySelector<HTMLElement>("[data-body]")!;
    const herd = scene.querySelector<HTMLElement>("[data-goats]")!;
    const riding = all("[data-crate]");
    const fallen = all<HTMLElement>("[data-fallen]");
    const gauge = scene.querySelector<HTMLElement>("[data-gauge]")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const hint = hintRef.current!;
    const idleHint = hint.textContent;

    let half = 0;
    let unit = 1;
    let herdAt = 0;
    let frame = 0;
    let last = 0;
    let owed = 0;
    let seen = true;
    let current = 0;
    let announced = 0;
    let left = 0;
    let wide = true;
    let cargo = createCargo(LOADS.wide);
    let noteTimer: ReturnType<typeof setTimeout>;

    /** Where the kite's string is tied, in the scene's own pixels. */
    function roof() {
      const s = drive.view();
      return {
        x: truck.offsetLeft + truck.offsetWidth * 0.03 - s.back,
        y:
          truck.offsetTop +
          truck.offsetHeight * 0.135 +
          ((s.rear + s.front) / 2) * unit,
      };
    }

    // The kite stays clear of the sign for the current stop
    function placeKite() {
      const sign = still.matches
        ? scene.querySelector<HTMLElement>("nav")!
        : signs[0]?.querySelector<HTMLElement>("a");
      if (!kite.current || !sign) return;
      const top = sign.getBoundingClientRect().top;
      kite.current.place({
        width: scene.clientWidth,
        floor: top - scene.getBoundingClientRect().top - 48,
      });
    }

    function redraw() {
      if (!still.matches) return wake();
      const anchor = roof();
      kite.current?.settle(anchor);
      kite.current?.paint(anchor);
    }

    const say = (text: string) => {
      liveRef.current!.textContent = text;
    };

    /** Screen position, from the middle, of a crate's seat on the roof. */
    const seat = (x: number) => ({
      at: left - drive.view().back + (x + cargo.width / 2) * unit,
      up: 72 + 230 * unit,
    });

    function onBump(strength: number, axle: number, throws: boolean) {
      cargo.jolt(strength, axle);
      // Fast over a breaker, and the back wheels flick one off
      const i = cargo.last();
      if (!throws || axle !== 0 || strength < 0.5 || i < 0) return;
      const { at, up } = seat(cargo.crates[i].x);
      const s = drive.view();
      // It must still be on screen from the next stop, or nobody could tap it
      const stop = (Math.floor(s.r / STOP_GAP) + 1) * STOP_GAP;
      cargo.throwOff(i, s.r + at, up, s.v, stop - half + 34);
      setMissing(true);
      // Its own live region, so arriving at a stop does not talk over it
      const note = noteRef.current!;
      note.textContent = `Dropped ${CRATES[i].name}`;
      note.dataset.show = "true";
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        delete note.dataset.show;
        note.textContent = "";
      }, 2600);
    }

    function onDrive(e: DriveEvent) {
      if (e.type === "bump") {
        onBump(e.strength, e.axle, e.driven && e.forward);
      } else if (e.type === "blocked") {
        hornRef.current!.dataset.nudge = "true";
        hint.textContent = "Goats on the road. Sound the horn!";
        say("Goats on the road. Press Horn please to move them.");
      } else if (e.type === "cleared") {
        goatsMet = true;
        delete hornRef.current!.dataset.nudge;
        hint.textContent = idleHint;
        herd.dataset.state = seen ? "go" : "gone";
        say("The goats have moved. The road is clear.");
      }
    }

    const drive = createDrive(onDrive, goatsMet);
    if (goatsMet) herd.dataset.state = "gone";

    function place(el: HTMLElement | SVGElement, d: number, reach: number) {
      const near = Math.abs(d) < half + reach;
      el.style.visibility = near ? "visible" : "hidden";
      if (near) el.style.transform = `translateX(${d.toFixed(2)}px)`;
    }

    function paint() {
      const s = drive.view();

      for (const el of layers) {
        const d = s.r * Number(el.dataset.depth) + Number(el.dataset.offset);
        el.style.transform = `translate3d(${-(((d % TILE) + TILE) % TILE)}px,0,0)`;
      }

      truck.style.translate = `${-s.back}px 0`;
      cargo.crates.forEach((c, i) => {
        const aboard = c.state === "aboard";
        riding[i].style.visibility = aboard ? "" : "hidden";
        if (aboard)
          riding[i].style.transform =
            `translate3d(${(c.x - cargo.homes[i]) * unit}px,${-c.y * unit}px,0)`;

        const el = fallen[i];
        let d = c.at - s.r;
        let up = c.up;
        if (c.state === "returning") {
          const to = seat(cargo.homes[i]);
          const e = c.t * c.t * (3 - 2 * c.t);
          d += (to.at - d) * e;
          up += (to.up - up) * e + Math.sin(Math.PI * c.t) * 70;
        }
        const shown = !aboard && Math.abs(d) < half + 40;
        el.style.visibility = shown ? "visible" : "hidden";
        if (!shown) return;
        el.style.transform = `translate3d(${d - el.offsetWidth / 2}px,${-up}px,0)`;
        (el.firstElementChild as HTMLElement).style.transform =
          `rotate(${c.state === "returning" ? 0 : c.turn}deg)`;
      });

      const tilt = Math.atan2(s.front - s.rear, AXLES[2] - 143);
      body.style.transform = `translate3d(0,${((s.rear + s.front) / 2) * unit}px,0) rotate(${tilt}rad)`;
      const turn = (s.r - s.back) / (30 * unit);
      wheels.forEach((el, i) => {
        el.style.transform = `translate3d(0,${-s.lift[i] * unit}px,0) rotate(${turn}rad)`;
      });
      tassels[0].style.transform = `skewX(${s.tassel}deg)`;
      tassels[1].style.transform = `skewX(${s.fringe}deg)`;
      gauge.style.transform = `scaleX(${Math.min(1, Math.abs(s.v) / TOP_SPEED)})`;

      const span = signs.length * STOP_GAP;
      let nearest = -1;
      signs.forEach((el, i) => {
        const d = wrap(i * STOP_GAP - s.r, span);
        place(el, d, 220);
        if (Math.abs(d) < 180) nearest = i;
      });
      if (nearest !== current) {
        signs.forEach((el, i) => {
          const a = el.querySelector("a")!;
          const active = i === nearest;
          a.dataset.active = String(active);
          a.tabIndex = active ? 0 : -1;
          a.setAttribute("aria-hidden", String(!active));
        });
        current = nearest;
      }

      const first = Math.round((s.r - BUMP_AT) / STOP_GAP) - 2;
      bumps.forEach((el, i) => {
        place(el, (first + i) * STOP_GAP + BUMP_AT - s.r, 60);
      });

      // Once cleared they stay where they were on the road while they leave
      if (herd.dataset.state !== "gone")
        place(herd, herdAt + GOATS_AT - s.r, 10);

      kite.current?.paint(roof());

      if (s.resting && current >= 0 && current !== announced) {
        const a = signs[current].querySelector("a")!;
        say(`At the ${a.firstElementChild!.textContent} stop.`);
        announced = current;
      }
    }

    function tick(now: number) {
      owed += Math.min((now - last) / 1000, 0.05);
      last = now;
      while (owed >= STEP) {
        drive.step();
        cargo.step(STEP, drive.view().a);
        kite.current?.step(STEP, drive.view().v, roof());
        owed -= STEP;
      }
      paint();
      const busy = drive.busy() || cargo.busy() || kite.current?.busy();
      frame = busy ? requestAnimationFrame(tick) : 0;
    }

    function wake() {
      if (frame || !seen || document.hidden || still.matches) return;
      last = performance.now();
      owed = STEP;
      frame = requestAnimationFrame(tick);
    }

    function sleep() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function measure() {
      half = scene.clientWidth / 2;
      const width = truck.offsetWidth;
      left = truck.offsetLeft - half;
      unit = width / 600;
      // Just ahead of the bumper, but always fully on screen. Where the two
      // would meet, the truck backs off instead.
      const ahead = left + width + 8;
      herdAt = Math.min(ahead, half - herd.offsetWidth - 6);
      drive.measure(
        AXLES.map((cx) => left + cx * unit),
        ahead - herdAt,
      );
      if (matchMedia("(min-width: 500px)").matches !== wide) {
        wide = !wide;
        cargo = createCargo(wide ? LOADS.wide : LOADS.narrow);
        setMissing(false);
      }
      for (const el of fallen) {
        const size = cargo.width * unit;
        (el.firstElementChild as HTMLElement).style.width = `${size}px`;
        (el.firstElementChild as HTMLElement).style.height =
          `${size * CRATE_RATIO}px`;
      }
      placeKite();
      if (still.matches) return redraw();
      paint();
    }

    const onScroll = () => {
      if (still.matches) return;
      drive.scrollTo(window.scrollY * 0.7, !seen);
      wake();
    };

    // A held button may never hear its release once the window loses focus
    const onBlur = () => drive.release();

    const onHidden = () => {
      if (document.hidden) {
        drive.release();
        sleep();
      } else wake();
    };

    // Under reduced motion the road stands still
    function onPreference() {
      if (!still.matches) return measure();
      sleep();
      // Everything back where the page drew it
      cargo = createCargo(wide ? LOADS.wide : LOADS.narrow);
      setMissing(false);
      truck.style.translate = "";
      for (const el of [body, ...wheels, ...tassels, ...riding])
        el.style.transform = el.style.visibility = "";
      for (const el of fallen) el.style.visibility = "";
      placeKite();
      redraw();
    }

    const sizes = new ResizeObserver(measure);
    sizes.observe(scene);
    const view = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen) {
        drive.scrollTo(window.scrollY * 0.7, true);
        paint();
        wake();
      } else {
        drive.release();
        if (drive.view().goats === "blocking") drive.clearGoats(true);
        sleep();
      }
    });
    view.observe(scene);
    if (!still.matches) drive.scrollTo(window.scrollY * 0.7, true);

    const landed = (e: AnimationEvent) => {
      if (e.target !== truck) return;
      drive.bounce();
      wake();
    };

    truck.addEventListener("animationend", landed);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", onBlur);
    document.addEventListener("visibilitychange", onHidden);
    still.addEventListener("change", onPreference);
    api.current = {
      drive,
      wake,
      jolt: () => cargo.jolt(0.4, 2),
      redraw,
      kite(k) {
        kite.current = k;
        placeKite();
        redraw();
      },
      load(i) {
        cargo.crates.forEach((c, n) => {
          if (i !== undefined && i !== n) return;
          // Out of sight, it is simply back where it belongs
          const far = Math.abs(c.at - drive.view().r) > half;
          cargo.load(n);
          if (far && c.state === "returning") c.t = 1;
        });
        setMissing(
          cargo.crates.some((c) => c.state === "falling" || c.state === "road"),
        );
        wake();
      },
    };
    return () => {
      sleep();
      clearTimeout(noteTimer);
      sizes.disconnect();
      view.disconnect();
      truck.removeEventListener("animationend", landed);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("visibilitychange", onHidden);
      still.removeEventListener("change", onPreference);
    };
  }, [stops]);

  /** Runs something on the driving model, unless motion is turned down. */
  function act(run: (d: Drive) => void) {
    if (reduced()) return;
    if (!api.current) return;
    run(api.current.drive);
    api.current.wake();
  }

  // Dragging pulls the truck along, by as far as the pointer moves
  function down(e: React.PointerEvent) {
    if (pointer.current || e.button !== 0) return;
    if ((e.target as Element).closest("[data-nodrag]")) return;
    pointer.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      on: false,
      trail: [],
    };
  }

  function move(e: React.PointerEvent) {
    const p = pointer.current;
    if (!p || p.id !== e.pointerId) return;
    if (!p.on) {
      const dx = Math.abs(e.clientX - p.x);
      if (dx < 5 || dx < Math.abs(e.clientY - p.y)) return;
      p.on = true;
      p.x = e.clientX;
      sceneRef.current!.setPointerCapture(p.id);
      sceneRef.current!.dataset.grabbing = "true";
      act((d) => d.grab());
    }
    p.trail.push([e.timeStamp, e.clientX]);
    while (e.timeStamp - p.trail[0][0] > 90) p.trail.shift();
    act((d) => d.drag(e.clientX - p.x));
  }

  function up(e: React.PointerEvent) {
    const p = pointer.current;
    if (!p || p.id !== e.pointerId) return;
    pointer.current = undefined;
    if (!p.on) return;
    delete sceneRef.current!.dataset.grabbing;
    const [from, to] = [p.trail[0], p.trail[p.trail.length - 1]];
    // A pointer that paused before letting go has no flick left in it
    const flung = e.type === "pointerup" && e.timeStamp - to[0] < 80;
    const ms = to[0] - from[0];
    const velocity = flung && ms > 0 ? ((to[1] - from[1]) / ms) * 1000 : 0;
    act((d) => d.fling(velocity));
  }

  function press(e: React.PointerEvent<HTMLButtonElement>) {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.held = "true";
    pressedAt.current = e.timeStamp;
    act((d) => d.hold());
  }

  function letGo(e: React.PointerEvent<HTMLButtonElement>) {
    if (!e.currentTarget.dataset.held) return;
    delete e.currentTarget.dataset.held;
    const tapped =
      e.type === "pointerup" && e.timeStamp - pressedAt.current < TAP_MS;
    act((d) => d.release(tapped));
  }

  function arrows(e: React.KeyboardEvent) {
    if (e.repeat && (e.key === "Enter" || e.key === " ")) e.preventDefault();
    const way = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!way) return;
    e.preventDefault();
    if (!e.repeat) act((d) => d.go(way));
  }

  function sound() {
    honk();
    wavesRef.current?.animate(
      [
        { opacity: 0, transform: "scale(0.9)" },
        { opacity: 1, transform: "scale(1)", offset: 0.2 },
        { opacity: 1, transform: "scale(1.04)", offset: 0.75 },
        { opacity: 0, transform: "scale(1.08)" },
      ],
      { duration: 900, easing: "ease-out" },
    );
    act((d) => {
      d.hop();
      api.current!.jolt();
      // Only goats that can be seen take any notice
      if (GOATS_AT - d.view().r < 500) d.clearGoats();
    });
  }

  function paintTruck() {
    const body =
      sceneRef.current!.querySelector<SVGSVGElement>("[data-body] > svg")!;
    liveRef.current!.textContent = `Truck painted ${repaint(body)}.`;
  }

  function flyKite() {
    const up = !flying;
    setFlying(up);
    liveRef.current!.textContent = up ? "Kite up." : "Kite reeled in.";
    if (up) {
      setKiteOut(true);
      kite.current?.fly();
    } else {
      // Not loaded yet, there is nothing to wind in
      if (!kite.current) setKiteOut(false);
      kite.current?.reel(() => setKiteOut(false));
    }
  }

  function loadUp() {
    api.current?.load();
    // This button is about to go; do not drop the keyboard on the floor
    driveRef.current?.focus({ preventScroll: true });
  }

  return (
    <div
      ref={sceneRef}
      data-scene
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      className="relative h-[clamp(470px,calc(100svh-8.5rem),540px)] touch-pan-y select-none overflow-hidden overflow-clip data-[grabbing]:cursor-grabbing motion-safe:cursor-grab sm:h-[clamp(540px,calc(100svh-8.5rem),720px)]"
      style={{
        background: "linear-gradient(var(--sky-top), var(--sky-low) 72%)",
      }}
    >
      <Stars />
      {/* The clouds thin out around the greeting, which is white */}
      <div className="absolute inset-0" style={CLOUD_GAP}>
        <Layer depth={0.04} className="left-1/2 top-0 -ml-[1800px]">
          <Clouds />
        </Layer>
      </div>
      <Layer depth={0.1} offset={260} className="bottom-[20px] left-0">
        <Peaks />
      </Layer>

      <div className="pointer-events-none absolute inset-x-0 top-[3%] flex justify-center text-white">
        <AppleHelloEffectNepali
          lang="ne"
          durationScale={0.4}
          className="h-auto"
          style={{ width: GREETING }}
        />
      </div>

      <Layer depth={0.22} className="bottom-[60px] left-0">
        <FarHills />
      </Layer>
      <Layer depth={0.45} className="bottom-[70px] left-0">
        <NearHills />
      </Layer>

      <div className="absolute inset-x-0 bottom-0 h-[150px] bg-[var(--verge)]" />
      <Layer depth={1} className="bottom-[146px] left-1/2 -ml-[1800px]">
        <Roadside />
      </Layer>
      <div className="absolute inset-x-0 bottom-0 h-[124px] border-t-4 border-solid border-black/25 bg-[var(--road)]" />
      <Layer depth={1} className="bottom-[66px] left-0">
        <RoadDashes />
      </Layer>
      {/* Drawn before the signs and everything after, so it covers none of them */}
      {kiteOut && (
        <Kite
          still={reduced}
          onReady={(k) => api.current?.kite(k)}
          onMove={() => api.current?.redraw()}
        />
      )}
      <SpeedBreakers />
      <Signs stops={stops} />

      {/* Reduced motion: the same stops, as a row of links */}
      <nav
        aria-label="Sections"
        className="absolute inset-x-0 mx-auto hidden max-w-3xl flex-wrap justify-center gap-x-2 gap-y-3 px-3 motion-reduce:flex"
        style={{ bottom: SIGN_BOTTOM }}
      >
        {stops.map(({ id, name }) => (
          <a
            key={id}
            href={`#${id}`}
            data-nodrag
            className="sign min-h-11 px-3 font-semibold"
          >
            {name}
          </a>
        ))}
      </nav>

      <PaintButton onPaint={paintTruck} />
      <KiteButton flying={flying} onClick={flyKite} />
      <LightsButton />
      {missing && (
        <button
          type="button"
          data-nodrag
          onClick={loadUp}
          className={`${tool} right-2 top-[4.5rem] sm:right-4`}
        >
          <PackagePlus className="size-5" aria-hidden />
          Load up
        </button>
      )}
      <p
        ref={noteRef}
        role="status"
        className="sign sign-plain pointer-events-none absolute left-3 top-[9rem] px-2.5 py-0.5 text-sm font-semibold opacity-0 data-[show]:opacity-100 sm:left-4 sm:top-[28%]"
      />

      <div
        ref={truckRef}
        className="drive-in pointer-events-none absolute bottom-[72px] left-1/2 -ml-[min(44vw,290px)] w-[min(84vw,560px)]"
      >
        <Truck load={<Load />} />
        <button
          type="button"
          aria-label="Give the truck a bounce"
          onClick={() => act((d) => d.bounce())}
          className="pointer-events-auto absolute inset-x-0 bottom-0 top-[12%] motion-safe:cursor-[inherit] motion-reduce:hidden"
        />
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={paintTruck}
          // The flower on the crest
          className="pointer-events-auto absolute left-[77.3%] top-[12.4%] size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full"
        />
        <Lamp />
        <svg
          ref={wavesRef}
          viewBox="0 0 60 80"
          className="absolute left-[97%] top-[38%] w-[9%] opacity-0"
          fill="none"
          stroke="var(--paint-white)"
          strokeWidth="6"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M8 28q8 12 0 24M24 18q16 22 0 44M40 8q24 32 0 64" />
        </svg>
      </div>

      <Fallen onPick={(i) => api.current?.load(i)} />
      <Goats />

      <div className="absolute inset-x-0 bottom-2 mx-auto flex max-w-5xl items-center justify-center gap-3 px-4 sm:justify-between">
        <p
          ref={hintRef}
          className="relative hidden rounded bg-[var(--road)] px-2 text-base text-white/90 motion-reduce:invisible sm:block"
        >
          Drag the truck to drive
        </p>
        <div className="flex gap-2 sm:gap-3" data-nodrag>
          <button
            ref={driveRef}
            type="button"
            onPointerDown={press}
            onPointerUp={letGo}
            onPointerCancel={letGo}
            onLostPointerCapture={letGo}
            onKeyDown={arrows}
            // Keyboard and screen reader presses; pointers are handled above
            onClick={(e) => e.detail === 0 && act((d) => d.go(1))}
            onContextMenu={(e) => e.preventDefault()}
            aria-describedby="drive-help"
            className="sign drive-button relative min-h-11 touch-pan-y select-none overflow-hidden whitespace-nowrap px-3 font-heading text-base sm:px-4 sm:text-lg motion-reduce:hidden"
          >
            <TruckIcon className="size-5" aria-hidden />
            Hold to drive
            <span
              data-gauge
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-[var(--paint-red)]"
            />
          </button>
          <button
            ref={hornRef}
            type="button"
            onClick={sound}
            className="sign horn min-h-11 whitespace-nowrap px-3 font-heading text-base sm:px-4 sm:text-lg"
          >
            <Megaphone className="size-5" aria-hidden />
            Horn please
          </button>
        </div>
      </div>
      <p id="drive-help" className="sr-only">
        Press for the next stop, or use the left and right arrow keys.
      </p>
      <p ref={liveRef} aria-live="polite" className="sr-only" />
    </div>
  );
}
