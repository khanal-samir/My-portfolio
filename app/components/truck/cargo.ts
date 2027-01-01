// Crates on the roof. Aboard, each slides along the roof and hops on its own
// little spring, in the truck drawing's units. Once thrown off it falls in
// screen pixels and stays where it landed on the road.

/** Crate width and parking places along the roof, by screen size. */
export const LOADS = {
  wide: { width: 56, homes: [30, 104, 178, 252, 326] },
  narrow: { width: 64, homes: [44, 168, 292] },
};
export const CRATE_RATIO = 52 / 56;
/** Height above the bottom of the scene where a fallen crate lies. */
export const GROUND = 58;

const ROOF = [18, 398] as const;
const GAP = 4;

export type Crate = {
  state: "aboard" | "falling" | "road" | "returning";
  // Aboard: place along the roof and height above it
  x: number;
  vx: number;
  y: number;
  vy: number;
  // Off the truck: `at` is along the road, `up` above the bottom of the scene
  at: number;
  up: number;
  speed: number;
  rise: number;
  turn: number;
  /** As far back along the road as it may come to rest. */
  near: number;
  /** Progress of the hop back on, 0 to 1. */
  t: number;
};

export function createCargo({ width, homes }: (typeof LOADS)["wide"]) {
  const crates: Crate[] = homes.map((x) => ({
    state: "aboard",
    x,
    vx: 0,
    y: 0,
    vy: 0,
    at: 0,
    up: 0,
    speed: 0,
    rise: 0,
    turn: 0,
    near: 0,
    t: 0,
  }));
  const aboard = () => crates.filter((c) => c.state === "aboard");

  function step(h: number, accel: number) {
    crates.forEach((c, i) => {
      if (c.state === "aboard") {
        c.vx += (40 * (homes[i] - c.x) - 7 * c.vx - accel * 0.45) * h;
        c.x += c.vx * h;
        if (c.y > 0 || c.vy > 0) {
          c.vy -= 900 * h;
          c.y += c.vy * h;
          if (c.y <= 0) {
            c.y = 0;
            c.vy = c.vy < -45 ? -c.vy * 0.3 : 0;
          }
        }
      } else if (c.state === "falling") {
        c.rise -= 1500 * h;
        c.up += c.rise * h;
        c.at += c.speed * h;
        c.turn -= 420 * h;
        if (c.up <= GROUND) {
          c.up = GROUND;
          if (c.rise < -220) {
            c.rise *= -0.3;
            c.speed *= 0.5;
          } else c.state = "road";
        }
      } else if (c.state === "road") {
        // Skid to a stop, coming to rest on a side
        c.speed *= Math.exp(-6 * h);
        c.at += c.speed * h;
        c.at += Math.max(0, c.near - c.at) * 5 * h;
        c.turn += (Math.round(c.turn / 90) * 90 - c.turn) * Math.min(1, 14 * h);
      } else {
        c.t = Math.min(1, c.t + h / 0.45);
        if (c.t === 1) {
          c.state = "aboard";
          c.x = homes[i];
          c.vx = c.y = 0;
          c.vy = 70;
        }
      }
    });

    // Neighbours push rather than pass through each other
    const row = aboard();
    let edge: number = ROOF[0];
    for (const c of row) {
      if (c.x < edge) {
        c.x = edge;
        c.vx = Math.max(c.vx, 0);
      }
      edge = c.x + width + GAP;
    }
    edge = ROOF[1];
    for (const c of row.reverse()) {
      if (c.x + width > edge) {
        c.x = edge - width;
        c.vx = Math.min(c.vx, 0);
      }
      edge = c.x - GAP;
    }
  }

  return {
    crates,
    width,
    homes,
    step,
    busy: () =>
      crates.some((c, i) =>
        c.state === "aboard"
          ? c.y > 0 ||
            c.vy > 0 ||
            Math.abs(c.vx) > 1 ||
            Math.abs(c.x - homes[i]) > 0.4
          : c.state === "road"
            ? Math.abs(c.speed) > 3 ||
              c.near - c.at > 1 ||
              Math.abs(c.turn - Math.round(c.turn / 90) * 90) > 0.5
            : true,
      ),
    /** A kick from below. Crates nearer the axle that hit feel it more. */
    jolt(strength: number, axle: number) {
      aboard().forEach((c, i, row) => {
        const near = axle === 2 ? (i + 1) / row.length : 1 - i / row.length;
        c.vy = Math.max(c.vy, 60 + 90 * strength * near);
      });
    },
    /** The rearmost crate still aboard, which is the next to go. */
    last: () => crates.findIndex((c) => c.state === "aboard"),
    throwOff(i: number, at: number, up: number, speed: number, near: number) {
      Object.assign(crates[i], {
        state: "falling",
        at,
        up,
        // Slower than the truck, so it drops away behind
        speed: speed * 0.65 - 60,
        rise: 230,
        turn: 0,
        near,
      });
    },
    load(i: number) {
      const c = crates[i];
      if (c.state === "aboard" || c.state === "returning") return;
      c.state = "returning";
      c.t = 0;
    },
  };
}

export type Cargo = ReturnType<typeof createCargo>;
