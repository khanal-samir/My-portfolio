"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
  type PanInfo,
} from "motion/react";
import { Megaphone } from "lucide-react";
import { honk } from "../../lib/horn";
import { AppleHelloEffectNepali } from "../ui/apple-hello-effect-nepali";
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
import Truck from "./truck";

/** One parallax layer: slides left as the truck covers ground. */
function Layer({
  road,
  depth,
  offset = 0,
  className,
  children,
}: {
  road: MotionValue<number>;
  depth: number;
  offset?: number;
  className: string;
  children: React.ReactNode;
}) {
  const transform = useTransform(road, (v) => {
    const d = v * depth + offset;
    return `translateX(${-(((d % TILE) + TILE) % TILE)}px)`;
  });
  return (
    <motion.div
      style={{ transform }}
      className={`absolute left-0 ${className}`}
    >
      {children}
    </motion.div>
  );
}

// Must match .drive-in in globals.css
const ARRIVAL = 900;

export default function Scene() {
  const reduceMotion = useReducedMotion();
  const truckRef = useRef<HTMLDivElement>(null);
  const wheelRadius = useRef(28);

  // Distance covered = what was dragged + what was scrolled
  const driven = useMotionValue(0);
  const { scrollY } = useScroll();
  const target = useTransform(() =>
    reduceMotion ? 0 : driven.get() + scrollY.get() * 0.7,
  );
  const road = useSpring(target, { stiffness: 170, damping: 28, mass: 0.7 });

  const angle = useTransform(
    road,
    (v) => ((v / wheelRadius.current) * 180) / Math.PI,
  );
  // Squat back when pulling away, dip forward when braking
  const speed = useVelocity(road);
  const lean = useSpring(
    useTransform(speed, [-2400, 0, 2400], [1.6, 0, -1.6]),
    {
      stiffness: 220,
      damping: 14,
    },
  );

  const hop = useMotionValue(0);
  const wavesRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = truckRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      wheelRadius.current = el.offsetWidth * 0.05;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    // Turn the wheels while CSS drives the truck into frame
    const arrive = animate(driven, [-ARRIVAL, 0], {
      duration: 1.6,
      ease: [0.23, 1, 0.32, 1],
    });
    return () => arrive.stop();
  }, [driven, reduceMotion]);

  function pan(_: PointerEvent, info: PanInfo) {
    if (reduceMotion) return;
    driven.stop();
    driven.set(driven.get() + info.delta.x * 1.6);
  }

  function release(_: PointerEvent, info: PanInfo) {
    if (reduceMotion) return;
    animate(driven, driven.get() + info.velocity.x * 0.5, {
      type: "spring",
      duration: 1.2,
      bounce: 0,
      velocity: info.velocity.x,
    });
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
    if (!reduceMotion)
      animate(hop, 0, {
        type: "spring",
        stiffness: 420,
        damping: 9,
        velocity: -260,
      });
  }

  return (
    <motion.div
      onPan={pan}
      onPanEnd={release}
      className="relative h-[clamp(430px,66svh,640px)] cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
      style={{
        background: "linear-gradient(var(--sky-top), var(--sky-low) 72%)",
      }}
    >
      <Stars />
      <Layer road={road} depth={0.04} offset={120} className="top-0">
        <Clouds />
      </Layer>
      <Layer road={road} depth={0.1} offset={260} className="bottom-[20px]">
        <Peaks />
      </Layer>

      <div className="pointer-events-none absolute inset-x-0 top-[5%] flex justify-center text-white">
        <AppleHelloEffectNepali
          lang="ne"
          durationScale={0.4}
          className="h-auto w-[min(56vw,19rem)]"
        />
      </div>

      <Layer road={road} depth={0.22} className="bottom-[60px]">
        <FarHills />
      </Layer>
      <Layer road={road} depth={0.45} className="bottom-[70px]">
        <NearHills />
      </Layer>

      <div className="absolute inset-x-0 bottom-0 h-[150px] bg-[var(--verge)]" />
      <Layer road={road} depth={1} className="bottom-[146px]">
        <Roadside />
      </Layer>
      <div className="absolute inset-x-0 bottom-0 h-[124px] border-t-4 border-solid border-black/25 bg-[var(--road)]" />
      <Layer road={road} depth={1} className="bottom-[66px]">
        <RoadDashes />
      </Layer>

      <div
        ref={truckRef}
        className="drive-in absolute bottom-[72px] left-1/2 -ml-[min(44vw,290px)] w-[min(84vw,560px)]"
      >
        <motion.div
          style={{ rotate: lean, y: hop, transformOrigin: "40% 100%" }}
        >
          <Truck angle={angle} />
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
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-3 mx-auto flex max-w-5xl items-center justify-between gap-4 px-4">
        <p className="text-base text-white/90 motion-reduce:invisible">
          Drag the truck to drive
        </p>
        <button
          type="button"
          onClick={sound}
          className="sign px-4 py-1.5 font-heading text-lg"
        >
          <Megaphone className="size-5" aria-hidden />
          Horn please
        </button>
      </div>
    </motion.div>
  );
}
