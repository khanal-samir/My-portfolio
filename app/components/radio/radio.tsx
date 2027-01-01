"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { socials } from "../../lib/data";
import BodyKeys from "./body-keys";
import Knob from "./knob";
import MagicEye from "./magic-eye";
import Scale from "./scale";
import ScrollCue from "./scroll-cue";
import { createSound, type RadioSound } from "./sound";
import { LAST, stations } from "./stations";
import StaticScreen from "./static-screen";
import { LightSwitch, Toggle } from "./switches";

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));

const fromHash = () =>
  Math.max(
    0,
    stations.findIndex((s) => `#${s.id}` === window.location.hash),
  );

export default function Radio({ panels }: { panels: React.ReactNode[] }) {
  const pos = useMotionValue(0);
  // 0 on a station, 1 exactly between two
  const off = useTransform(pos, (p) =>
    Math.min(1, Math.abs(p - Math.round(p)) * 2),
  );
  const clear = useTransform(off, (v) => Math.max(0, 1 - v * 1.25));
  const [station, setStation] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const sound = useRef<RadioSound | null>(null);
  const display = useRef<HTMLDivElement>(null);
  const heard = useRef(0);
  // Applied after mount, so the server and first client render agree
  const prefersReduced = useReducedMotion();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(!!prefersReduced), [prefersReduced]);

  useMotionValueEvent(pos, "change", (p) => {
    const near = clamp(Math.round(p), 0, LAST);
    if (near !== heard.current) {
      heard.current = near;
      sound.current?.click();
      setStation(near);
    }
    sound.current?.tuning(off.get());
  });

  /** Remember the station in the URL and play its ident */
  const commit = useCallback((i: number) => {
    const hash = i === 0 ? "" : `#${stations[i].id}`;
    if (window.location.hash === hash) return;
    window.history.pushState(null, "", hash || window.location.pathname);
    sound.current?.ident(stations[i].notes);
  }, []);

  const tune = useCallback(
    (i: number, instant: boolean, velocity = 0) => {
      pos.stop();
      if (instant || reduced) {
        pos.jump(i);
        heard.current = i;
        setStation(i);
        sound.current?.tuning(0);
        return;
      }
      animate(pos, i, {
        type: "spring",
        stiffness: 150,
        damping: 21,
        velocity,
        restDelta: 0.002,
      });
    },
    [pos, reduced],
  );

  const pick = useCallback(
    (i: number, instant: boolean) => {
      tune(i, instant);
      commit(i);
    },
    [tune, commit],
  );

  const grab = useCallback(() => pos.stop(), [pos]);

  const turn = useCallback(
    (raw: number) => {
      // Rubber band past either end, and a slight pull toward each station
      let p = raw;
      if (p < 0) p = p * 0.3;
      else if (p > LAST) p = LAST + (p - LAST) * 0.3;
      else p -= (0.22 * Math.sin(2 * Math.PI * p)) / (2 * Math.PI);
      pos.set(p);
    },
    [pos],
  );

  const release = useCallback(
    (velocity: number) => {
      // Carry the flick forward, then settle into the nearest station
      const v = clamp(velocity, -14, 14);
      const to = clamp(Math.round(pos.get() + v * 0.16), 0, LAST);
      tune(to, false, v);
      commit(to);
    },
    [pos, tune, commit],
  );

  useEffect(() => {
    const first = fromHash();
    pos.jump(first);
    heard.current = first;
    setStation(first);
    const sync = () => tune(fromHash(), false);
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, [pos, tune]);

  // Off-air stations must not be reachable by keyboard or screen reader
  useEffect(() => {
    display.current
      ?.querySelectorAll<HTMLElement>("[data-station]")
      .forEach((el, i) => {
        el.inert = i !== station;
      });
  }, [station]);

  useEffect(() => () => sound.current?.off(), []);

  function toggleSound() {
    if (sound.current) {
      sound.current.off();
      sound.current = null;
      setSoundOn(false);
      return;
    }
    if (typeof AudioContext === "undefined") return;
    sound.current = createSound();
    sound.current.ident(stations[station].notes);
    setSoundOn(true);
  }

  return (
    <div className="room">
      <div className="radio">
        <span className="handle" aria-hidden />
        <header className="brand">
          <h1>
            Samir Khanal
            <span>Full-stack software engineer</span>
          </h1>
          <span className="brand-grille grille" aria-hidden />
          <div className="switches">
            <LightSwitch />
            <Toggle
              label="Sound"
              title={soundOn ? "Turn sound off" : "Turn sound on"}
              on={soundOn}
              onClick={toggleSound}
            />
          </div>
        </header>

        <div className="screen" ref={display}>
          <motion.div
            className="screen-content"
            style={{ opacity: reduced ? 1 : clear }}
          >
            {panels.map((panel, i) => (
              <section
                key={stations[i].id}
                id={stations[i].id}
                data-station
                data-on={i === station}
                aria-labelledby={`${stations[i].id}-title`}
                className="station"
                tabIndex={i === station ? 0 : -1}
              >
                {panel}
              </section>
            ))}
          </motion.div>
          <ScrollCue display={display} station={station} />
          {!reduced && <StaticScreen off={off} />}
          <span className="glass" aria-hidden />
        </div>

        <div className="speaker">
          <span className="grille" aria-hidden />
        </div>

        <div className="deck">
          <Scale
            pos={pos}
            station={station}
            onGrab={grab}
            onTurn={turn}
            onRelease={release}
            onPick={pick}
          />
          <MagicEye off={off} />
          <BodyKeys>
            <ul className="socials">
              {socials.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                  >
                    <Icon aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </BodyKeys>
          <div className="tuner">
            <Knob
              pos={pos}
              station={station}
              onGrab={grab}
              onTurn={turn}
              onRelease={release}
              onStep={(i) => pick(i, true)}
            />
            <span className="legend" aria-hidden>
              Tuning
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
