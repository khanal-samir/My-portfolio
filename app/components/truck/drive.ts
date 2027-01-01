// The driving model: one position and velocity, plus the things that swing off
// them. No DOM and no React, so it can be stepped at a fixed rate.
//
// `x` is what the driver covered and `scroll` is what the page scroll added.
// Everything beside the road lives in `x + scroll`, here called `r`.

export const STEP = 1 / 120;
export const STOP_GAP = 900;
export const TOP_SPEED = 700;
/** Speed breakers sit this far past each stop. */
export const BUMP_AT = 640;
export const BUMP_HALF = 30;
/** Where the goats make the truck wait. */
export const GOATS_AT = 500;

/** Axle positions in the truck's 600-unit drawing: two rear, one front. */
export const AXLES = [104, 182, 500] as const;

const PULL = 560;
const BRAKE = 900;
const GOAT_BRAKE = 620;
const BUMP_HEIGHT = 11;

export type DriveEvent =
  | { type: "bump"; strength: number }
  | { type: "blocked" }
  | { type: "cleared" };

type Mode = "idle" | "held" | "grab" | "coast" | "seek";

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

/** Wraps a distance into -span/2..span/2. */
export const wrap = (d: number, span: number) =>
  ((((d + span / 2) % span) + span) % span) - span / 2;

const spring = (k: number, damping: number) => ({
  p: 0,
  v: 0,
  to(target: number) {
    this.v += (k * (target - this.p) - damping * this.v) * STEP;
    this.p += this.v * STEP;
  },
  still(target = 0) {
    return Math.abs(this.v) < 1.5 && Math.abs(this.p - target) < 0.15;
  },
});

export function createDrive(emit: (e: DriveEvent) => void, goatsMet: boolean) {
  let mode: Mode = "idle";
  let x = 0;
  let v = 0;
  let dir = 1;
  let target = 0;
  let cruise = TOP_SPEED;
  let settle = true;
  let pressedFrom = 0;
  let grabbedAt = 0;
  // Goats never push the truck back past where scrolling already put it
  let wall = GOATS_AT;
  let wait = 0;
  let goats: "ahead" | "blocking" | "gone" = goatsMet ? "gone" : "ahead";

  let scrollTarget = 0;
  const scroll = spring(260, 32);

  // Filtered road speed and acceleration, as felt by the body
  let lastR = 0;
  let speed = 0;
  let slow = 0;
  let accel = 0;

  const rear = spring(160, 7.6);
  const front = spring(170, 7.8);
  const tassel = spring(80, 3);
  const fringe = spring(104, 3.4);
  const lift = [0, 0, 0];
  let offsets: number[] = [0, 0, 0];

  const r = () => x + scroll.p;
  const stopAfter = (from: number, way: number) =>
    (way > 0
      ? Math.floor((from + 2) / STOP_GAP) + 1
      : Math.ceil((from - 2) / STOP_GAP) - 1) * STOP_GAP;

  function seek(to: number, max: number) {
    mode = "seek";
    target = to;
    cruise = max;
  }

  /** Having slowed down, ease into a stop if one is close enough. */
  function maybeSettle() {
    if (!settle) return;
    const way = v >= 0 ? 1 : -1;
    const ahead = stopAfter(r(), way);
    const reach = goats !== "gone" && ahead > GOATS_AT && r() <= GOATS_AT;
    if (Math.abs(ahead - r()) < 450 && !reach && Math.abs(v) > 20)
      seek(ahead, Math.max(Math.abs(v), 200));
    else if (Math.abs(v) < 60) {
      const near = Math.round(r() / STOP_GAP) * STOP_GAP;
      if (Math.abs(near - r()) < 200) seek(near, 240);
    }
  }

  function block() {
    if (goats !== "ahead") return;
    goats = "blocking";
    emit({ type: "blocked" });
  }

  function move() {
    if (wait > 0) wait -= STEP;
    if (mode === "held") {
      v += clamp((dir * TOP_SPEED - v) * 2.2, -BRAKE, PULL) * STEP;
    } else if (mode === "coast") {
      v *= Math.exp(-0.8 * STEP);
      v -= Math.sign(v) * Math.min(Math.abs(v), 200 * STEP);
      if (Math.abs(v) < 300) maybeSettle();
      if (mode === "coast" && Math.abs(v) < 1) {
        v = 0;
        mode = "idle";
      }
    } else if (mode === "seek" && wait <= 0) {
      const gap = target - r();
      // Brake late and firmly, then ease in over the last few pixels
      const want =
        Math.sign(gap) *
        Math.min(cruise, Math.abs(gap) * 3.6, Math.sqrt(900 * Math.abs(gap)));
      v += clamp((want - v) * 6, -BRAKE, PULL) * STEP;
      if (Math.abs(gap) < 0.6 && Math.abs(v) < 8) {
        x += gap;
        v = 0;
        mode = "idle";
      }
    }
    if (mode !== "grab") {
      if (goats !== "gone" && v > 0) {
        const room = Math.max(0, GOATS_AT - r());
        v = Math.min(v, Math.sqrt(2 * GOAT_BRAKE * room));
        if (room < 24 && v < 180) block();
      }
      const limit = Math.max(GOATS_AT, r());
      x += v * STEP;
      if (goats !== "gone" && mode !== "idle" && r() > limit) {
        x = limit - scroll.p;
        v = Math.min(v, 0);
      }
    }
  }

  function step() {
    scroll.to(scrollTarget);
    move();

    const now = r();
    speed = (now - lastR) / STEP;
    lastR = now;
    slow += (speed - slow) * (STEP / 0.08);
    accel += (clamp((speed - slow) / 0.08, -900, 900) - accel) * (STEP / 0.06);

    for (let i = 0; i < AXLES.length; i++) {
      const d = wrap(BUMP_AT - now - offsets[i], STOP_GAP);
      const up =
        Math.abs(d) < BUMP_HALF
          ? BUMP_HEIGHT * Math.cos((d / BUMP_HALF) * (Math.PI / 2)) ** 2
          : 0;
      if (up && !lift[i] && Math.abs(speed) > 60) {
        const strength = Math.min(1, Math.abs(speed) / TOP_SPEED);
        (i < 2 ? rear : front).v -= 95 * strength;
        tassel.v += 60 * strength;
        fringe.v -= 50 * strength;
        emit({ type: "bump", strength });
      }
      lift[i] = up;
    }

    rear.to(accel * 0.011 - (lift[0] + lift[1]) * 0.4);
    front.to(-accel * 0.011 - lift[2] * 0.8);
    rear.p = clamp(rear.p, -13, 11);
    front.p = clamp(front.p, -13, 11);
    tassel.to(clamp(-accel * 0.028, -20, 20));
    fringe.to(clamp(-accel * 0.024, -20, 20));
  }

  return {
    step,
    /** True while something is still moving and needs another frame. */
    busy() {
      const parked =
        mode === "idle" ||
        (mode === "seek" && goats === "blocking" && Math.abs(v) < 1);
      return !(
        parked &&
        wait <= 0 &&
        scroll.still(scrollTarget) &&
        Math.abs(accel) < 4 &&
        Math.abs(speed) < 1 &&
        rear.still(accel * 0.011) &&
        front.still(-accel * 0.011) &&
        tassel.still() &&
        fringe.still()
      );
    },
    view: () => ({
      r: r(),
      v: speed,
      a: accel,
      rear: rear.p,
      front: front.p,
      lift,
      tassel: tassel.p,
      fringe: fringe.p,
      goats,
      resting: mode === "idle",
    }),
    measure(axleOffsets: number[]) {
      offsets = axleOffsets;
    },

    /** Page scroll moves the road, and cancels any settling of our own. */
    scrollTo(px: number, instant = false) {
      if (instant) {
        scrollTarget = scroll.p = px;
        lastR = r();
        return;
      }
      if (px === scrollTarget) return;
      scrollTarget = px;
      settle = false;
      if (mode === "seek") mode = "coast";
    },

    hold(way = 1) {
      pressedFrom = mode === "seek" ? target : r();
      mode = "held";
      dir = way;
      settle = true;
      wait = 0;
    },
    /** A quick press means "next stop" rather than "drive". */
    release(tapped = false) {
      if (mode !== "held") return;
      mode = "coast";
      if (tapped) seek(stopAfter(pressedFrom, dir), TOP_SPEED);
    },
    go(way: number) {
      const from = mode === "seek" ? target : r();
      settle = true;
      wait = 0;
      seek(stopAfter(from, way), TOP_SPEED);
      if (way > 0 && goats === "blocking") emit({ type: "blocked" });
    },

    grab() {
      mode = "grab";
      settle = true;
      v = 0;
      grabbedAt = x;
      wall = Math.max(GOATS_AT, r());
    },
    /** `dx` is how far the pointer is from where it grabbed, 1:1. */
    drag(dx: number) {
      if (mode !== "grab") return;
      x = grabbedAt - dx;
      const over = r() - wall;
      if (goats !== "gone" && over > 0) {
        x = wall + 26 * (1 - Math.exp(-over / 70)) - scroll.p;
        block();
      }
    },
    fling(velocity: number) {
      if (mode !== "grab") return;
      mode = "coast";
      v = clamp(velocity, -2400, 2400);
      if (goats !== "gone" && r() > wall) seek(wall, 200);
      else if (Math.abs(v) < 300) maybeSettle();
    },

    bounce() {
      rear.v += 130;
      front.v += 150;
      tassel.v += 45;
      fringe.v -= 40;
    },
    hop() {
      rear.v -= 150;
      front.v -= 150;
    },
    /**
     * The horn moves the goats on. So does scrolling away, which also drops any
     * trip in progress so the truck does not set off later by itself.
     */
    clearGoats(left = false) {
      if (goats === "gone") return;
      goats = "gone";
      if (left) {
        if (mode !== "idle") mode = "idle";
        v = 0;
      } else if (mode === "seek") wait = 1; // let them get out of the way
      emit({ type: "cleared" });
    },
  };
}

export type Drive = ReturnType<typeof createDrive>;
