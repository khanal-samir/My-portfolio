"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Maximize2, X } from "lucide-react";
import ThemeToggle from "../theme-toggle";
import { search, type Target } from "./search";
import { email } from "@/app/lib/data";

export type CellDef = {
  id: string;
  /** Column and row, zero based, and how many of each it covers */
  c: number;
  r: number;
  cs?: number;
  rs?: number;
  tone?: string;
  name: string;
  /** One line shown when the cell is squeezed */
  short: string;
  formula: string;
  /** Other names the formula bar should answer to */
  alias?: string[];
  /** Extra words the formula bar should match */
  keys?: string;
  rest: ReactNode;
  full?: ReactNode;
  /** Wanted open size as a share of the sheet */
  open?: [number, number];
};

const COLS = [1.3, 1, 1.05, 1, 1.1];
const ROWS = [1.3, 1.02, 1.02, 0.92];
const MIN_COL = 136;
const MIN_ROW = 78;
const STIFF = 230;
const DAMP = 24;

const allProjects: Target = {
  id: "all-projects",
  name: "All projects",
  short: "Every project",
  at: "/projects",
  formula: "=PROJECTS()",
  alias: ["projects", "project"],
  href: "/projects",
};

const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const letter = (c: number) => "ABCDE"[c];
const addr = (d: CellDef) => `${letter(d.c)}${d.r + 1}`;

/** Sizes of one axis, with an optional stretched range of tracks. */
function tracks(
  weights: number[],
  total: number,
  from?: number,
  span = 1,
  want = 0,
  min = 0,
) {
  if (from === undefined) return weights.map((w) => (total * w) / sum(weights));
  const inside = weights.slice(from, from + span);
  const rest = sum(weights) - sum(inside);
  const size = Math.min(want, total - (weights.length - span) * min);
  return weights.map((w, i) =>
    i >= from && i < from + span
      ? (size * w) / sum(inside)
      : ((total - size) * w) / rest,
  );
}

function layout(W: number, H: number, d?: CellDef) {
  const open = d?.full ? d : undefined;
  const [fw, fh] = open?.open ?? [0.5, 0.7];
  return {
    cols: tracks(COLS, W, open?.c, open?.cs ?? 1, fw * W, MIN_COL),
    rows: tracks(ROWS, H, open?.r, open?.rs ?? 1, fh * H, MIN_ROW),
  };
}

function rect(d: CellDef, cols: number[], rows: number[]) {
  return {
    x: sum(cols.slice(0, d.c)),
    y: sum(rows.slice(0, d.r)),
    w: sum(cols.slice(d.c, d.c + (d.cs ?? 1))),
    h: sum(rows.slice(d.r, d.r + (d.rs ?? 1))),
  };
}

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Sheet({ cells }: { cells: CellDef[] }) {
  const sheet = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const els = useRef(new Map<string, HTMLElement>());
  const [size, setSize] = useState<{ W: number; H: number } | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [selId, setSelId] = useState(cells[0].id);
  const cursor = useRef({ c: 0, r: 0 });
  const motion = useRef({
    pos: [] as number[],
    vel: [] as number[],
    goal: [] as number[],
    pointer: null as { x: number; y: number } | null,
    raf: 0,
  });

  const find = useCallback(
    (id: string | null) => cells.find((d) => d.id === id),
    [cells],
  );
  const live = useRef({ openId, selId, size });
  live.current = { openId, selId, size };

  /** Write the current spring positions into the page. */
  const paint = useCallback(() => {
    const { size, selId } = live.current;
    if (!size) return;
    const { pos } = motion.current;
    const cols = pos.slice(0, COLS.length);
    const rows = pos.slice(COLS.length);
    const rest = layout(size.W, size.H);

    for (const d of cells) {
      const el = els.current.get(d.id);
      if (!el) continue;
      const { x, y, w, h } = rect(d, cols, rows);
      const base = rect(d, rest.cols, rest.rows);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      el.style.clipPath = `inset(0 ${size.W - w + 1}px ${size.H - h + 1}px 0)`;
      const dx = w - base.w;
      const dy = h - base.h;
      el.querySelectorAll<HTMLElement>("[data-pin]").forEach((pin) => {
        const p = pin.dataset.pin!;
        pin.style.transform =
          p === "corner"
            ? `translate3d(${w - 45}px, 0, 0)`
            : `translate3d(0, ${Math.max(-24, dy)}px, 0)`;
      });
      // Big type squashes and stretches with its cell
      const sx = Math.min(1.14, Math.max(0.9, 1 + dx / base.w));
      const sy = Math.min(1.14, Math.max(0.9, 1 + dy / base.h));
      el.querySelectorAll<HTMLElement>("[data-rubber]").forEach((t) => {
        t.style.transform = `scale(${sx}, ${sy})`;
      });
      if (d.id === selId && ring.current) {
        const [top, right, bottom, left, tag] = Array.from(
          ring.current.children,
        ) as HTMLElement[];
        const W = w - 1;
        const H = h - 1;
        top.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(${W / 100})`;
        bottom.style.transform = `translate3d(${x}px, ${y + H - 3}px, 0) scaleX(${W / 100})`;
        left.style.transform = `translate3d(${x}px, ${y}px, 0) scaleY(${H / 100})`;
        right.style.transform = `translate3d(${x + W - 3}px, ${y}px, 0) scaleY(${H / 100})`;
        tag.style.transform = `translate3d(${x + W - 3}px, ${y + H - 3}px, 0) translate(-100%, -100%)`;
      }
    }
  }, [cells]);

  /** Set where every track should be, then run springs until they arrive. */
  const aim = useCallback(
    (snap = false) => {
      const { size, openId } = live.current;
      if (!size) return;
      const m = motion.current;
      const open = find(openId);
      const goal = layout(size.W, size.H, open);
      const still = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Tracks near the pointer swell a little
      if (m.pointer && !still) {
        const amount = open ? 0.07 : 0.2;
        const swell = (sizes: number[], p: number) => {
          let start = 0;
          const total = sum(sizes);
          const reach = (total / sizes.length) * 0.75;
          const grown = sizes.map((s) => {
            const mid = start + s / 2;
            start += s;
            return s * (1 + amount * Math.exp(-(((p - mid) / reach) ** 2)));
          });
          return grown.map((g) => (g * total) / sum(grown));
        };
        const over = open && rect(open, goal.cols, goal.rows);
        const { x, y } = m.pointer;
        const onOpen =
          over &&
          x >= over.x &&
          x <= over.x + over.w &&
          y >= over.y &&
          y <= over.y + over.h;
        if (!onOpen) {
          goal.cols = swell(goal.cols, x);
          goal.rows = swell(goal.rows, y);
        }
      }

      m.goal = [...goal.cols, ...goal.rows];
      if (snap || still || m.pos.length === 0) {
        cancelAnimationFrame(m.raf);
        m.raf = 0;
        m.pos = [...m.goal];
        m.vel = m.goal.map(() => 0);
        paint();
        return;
      }
      if (m.raf) return;
      let last = performance.now();
      const step = (now: number) => {
        // Small fixed steps keep the spring stable after a slow frame
        let dt = Math.min(Math.max(now - last, 0) / 1000, 0.064);
        last = now;
        while (dt > 0) {
          const h = Math.min(dt, 1 / 240);
          for (let i = 0; i < m.pos.length; i++) {
            m.vel[i] += (STIFF * (m.goal[i] - m.pos[i]) - DAMP * m.vel[i]) * h;
            m.pos[i] += m.vel[i] * h;
          }
          dt -= h;
        }
        const moving = m.pos.some(
          (p, i) => Math.abs(m.goal[i] - p) > 0.3 || Math.abs(m.vel[i]) > 4,
        );
        if (!moving) m.pos = [...m.goal];
        paint();
        m.raf = moving ? requestAnimationFrame(step) : 0;
      };
      m.raf = requestAnimationFrame(step);
    },
    [find, paint],
  );

  // Elastic mode needs room; narrow screens get a column instead
  useIso(() => {
    const node = sheet.current!;
    const wide = window.matchMedia("(min-width: 960px)");
    const measure = () => {
      const m = motion.current;
      if (!wide.matches) {
        cancelAnimationFrame(m.raf);
        m.raf = 0;
        m.pos = [];
        els.current.forEach((el) => {
          el.style.transform = el.style.clipPath = "";
          el.querySelectorAll<HTMLElement>("[data-pin], [data-rubber]").forEach(
            (p) => (p.style.transform = ""),
          );
        });
        setSize(null);
      } else setSize({ W: node.clientWidth + 1, H: node.clientHeight + 1 });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(node);
    wide.addEventListener("change", measure);
    measure();
    return () => {
      ro.disconnect();
      wide.removeEventListener("change", measure);
      cancelAnimationFrame(motion.current.raf);
      motion.current.raf = 0;
    };
  }, []);

  useIso(() => aim(true), [size]);
  useIso(() => {
    aim();
    paint();
  }, [openId, selId]);

  const select = useCallback((d: CellDef) => {
    cursor.current = { c: d.c, r: d.r };
    setSelId(d.id);
  }, []);

  // The open button where there is one, else the first control inside
  const focusCell = (id: string) => {
    const el = els.current.get(id);
    (
      el?.querySelector<HTMLElement>("[data-opener]") ??
      el?.querySelector<HTMLElement>("a, button")
    )?.focus({ preventScroll: true });
  };

  const open = useCallback(
    (d: CellDef, focus = true) => {
      select(d);
      setOpenId(d.full ? d.id : null);
      if (!d.full || !focus) return;
      requestAnimationFrame(() => {
        const el = els.current.get(d.id);
        const panel = el?.querySelector<HTMLElement>(".full-scroll");
        panel?.focus({ preventScroll: true });
        if (!window.matchMedia("(min-width: 960px)").matches)
          el?.scrollIntoView({ block: "nearest" });
      });
    },
    [select],
  );

  const close = useCallback(() => {
    const id = live.current.openId;
    if (!id) return;
    setOpenId(null);
    requestAnimationFrame(() => focusCell(id));
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      if (t.closest("input")) return;
      if (e.key === "Escape") return close();
      const inside = t === document.body || sheet.current?.contains(t);
      if (!inside || t.closest(".full, [role=slider]")) return;
      const now = find(live.current.selId)!;
      if (e.key === "Enter" && t === document.body) return open(now);
      const { c, r } = cursor.current;
      const next = {
        ArrowLeft: { c: now.c - 1, r },
        ArrowRight: { c: now.c + (now.cs ?? 1), r },
        ArrowUp: { c, r: now.r - 1 },
        ArrowDown: { c, r: now.r + (now.rs ?? 1) },
      }[e.key];
      if (!next || !live.current.size) return;
      e.preventDefault();
      const hit = cells.find(
        (d) =>
          next.c >= d.c &&
          next.c < d.c + (d.cs ?? 1) &&
          next.r >= d.r &&
          next.r < d.r + (d.rs ?? 1),
      );
      if (!hit) return;
      cursor.current = next;
      setSelId(hit.id);
      focusCell(hit.id);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [cells, close, find, open]);

  const rest = size && layout(size.W, size.H);
  const goal = size && layout(size.W, size.H, find(openId));
  const selected = find(selId)!;

  return (
    <div className="home">
      <FormulaBar
        cells={cells}
        selected={selected}
        onJump={(d) => {
          open(d);
          if (!d.full) requestAnimationFrame(() => focusCell(d.id));
        }}
      />
      <div
        ref={sheet}
        className="sheet"
        data-live={size ? "" : undefined}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || e.buttons) return;
          const r = e.currentTarget.getBoundingClientRect();
          motion.current.pointer = {
            x: e.clientX - r.left,
            y: e.clientY - r.top,
          };
          aim();
        }}
        onPointerLeave={() => {
          motion.current.pointer = null;
          aim();
        }}
      >
        {cells.map((d) => {
          const isOpen = openId === d.id;
          let squeezed = false;
          // Tall narrow cells print their name down the side, like a spine
          let spine = false;
          let style: CSSProperties = {};
          if (size) {
            const a = rect(d, rest!.cols, rest!.rows);
            const b = rect(d, goal!.cols, goal!.rows);
            squeezed = !isOpen && (b.w < a.w * 0.86 || b.h < a.h * 0.86);
            spine = squeezed && b.h > 260 && b.h > b.w * 1.7;
            const [fw, fh] = d.open ?? [0.5, 0.7];
            const full = rect(
              d,
              tracks(COLS, size.W, d.c, d.cs ?? 1, fw * size.W, MIN_COL),
              tracks(ROWS, size.H, d.r, d.rs ?? 1, fh * size.H, MIN_ROW),
            );
            style = {
              "--rw": `${a.w - 1}px`,
              "--rh": `${a.h - 1}px`,
              "--sw": `${b.w - 1}px`,
              "--sh": `${b.h - 1}px`,
              "--fw": `${full.w - 1}px`,
              "--fh": `${full.h - 1}px`,
            } as CSSProperties;
          }
          return (
            <section
              key={d.id}
              ref={(el) => {
                if (el) els.current.set(d.id, el);
              }}
              className="cell"
              data-cell={d.id}
              data-tone={d.tone}
              data-open={isOpen || undefined}
              data-squeezed={squeezed || undefined}
              data-spine={spine || undefined}
              data-full={d.full ? "" : undefined}
              aria-label={d.name}
              style={
                {
                  ...style,
                  "--col": `${d.c + 1} / span ${d.cs ?? 1}`,
                  "--row": `${d.r + 1} / span ${d.rs ?? 1}`,
                } as CSSProperties
              }
              onClick={(e) => {
                const t = e.target as HTMLElement;
                if (t.closest("a, button, input, [data-noopen], .full")) return;
                if (window.getSelection()?.toString()) return;
                if (!size && isOpen) return setOpenId(null);
                open(d, false);
              }}
            >
              <div className="rest">{d.rest}</div>
              {size && (
                <div className="slim" aria-hidden={!squeezed}>
                  <span className="slim-name">{d.name}</span>
                  <span className="slim-short">{d.short}</span>
                </div>
              )}
              {d.full && (
                <>
                  <button
                    type="button"
                    className="opener"
                    data-opener
                    data-pin="corner"
                    aria-expanded={isOpen}
                    aria-label={`${isOpen ? "Close" : "Open"} ${d.name}`}
                    onClick={(e) => {
                      if (isOpen) close();
                      // detail is 0 when pressed from the keyboard
                      else open(d, e.detail === 0 || !size);
                    }}
                  >
                    {isOpen ? <X size={18} /> : <Maximize2 size={15} />}
                  </button>
                  <div className="full">
                    <div className="full-clip">
                      <div className="full-scroll" tabIndex={-1}>
                        {d.full}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </section>
          );
        })}
        <div ref={ring} className="ring" aria-hidden>
          <i />
          <i />
          <i />
          <i />
          <b>{addr(selected)}</b>
        </div>
      </div>
    </div>
  );
}

function FormulaBar({
  cells,
  selected,
  onJump,
}: {
  cells: CellDef[];
  selected: CellDef;
  onJump: (d: CellDef) => void;
}) {
  const [query, setQuery] = useState<string | null>(null);
  const [at, setAt] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const router = useRouter();

  const targets: Target[] = [
    ...cells.map((d) => ({ ...d, at: addr(d) })),
    allProjects,
  ];
  const matches = search(targets, query ?? "");
  const editing = query !== null;

  const jump = (t?: Target) => {
    if (!t) return;
    setQuery(null);
    input.current?.blur();
    if (t.href) return router.push(t.href);
    onJump(cells.find((d) => d.id === t.id)!);
  };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.key !== "/" && e.key !== "=") || e.metaKey || e.ctrlKey) return;
      if ((e.target as HTMLElement).closest("input")) return;
      e.preventDefault();
      input.current?.focus();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  return (
    <header className="bar">
      <span className="bar-addr" title="Selected cell">
        {addr(selected)}
      </span>
      <div className="bar-fx">
        <span aria-hidden className="fx">
          fx
        </span>
        <div className="bar-box">
          <input
            ref={input}
            role="combobox"
            aria-label="Formula bar. Type a section name and press Enter to jump to it."
            aria-expanded={editing}
            aria-controls="jump-list"
            aria-autocomplete="list"
            aria-activedescendant={
              editing && matches[at] ? `jump-${matches[at].id}` : undefined
            }
            autoComplete="off"
            spellCheck={false}
            value={query ?? selected.formula}
            onFocus={() => {
              setQuery("");
              setAt(0);
            }}
            onBlur={() => setQuery(null)}
            onChange={(e) => {
              setQuery(e.target.value);
              setAt(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setAt((a) => Math.min(matches.length - 1, a + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setAt((a) => Math.max(0, a - 1));
              } else if (e.key === "Enter") {
                jump(matches[at]);
              } else if (e.key === "Escape") {
                e.preventDefault();
                input.current?.blur();
              }
            }}
            placeholder="Type a section, then Enter"
          />
          <ul id="jump-list" role="listbox" hidden={!editing}>
            {matches.map((d, i) => (
              <li
                key={d.id}
                id={`jump-${d.id}`}
                role="option"
                aria-selected={i === at}
                onPointerDown={(e) => {
                  e.preventDefault();
                  jump(d);
                }}
                onPointerMove={() => setAt(i)}
              >
                <span>{d.name}</span>
                <span>{d.at}</span>
              </li>
            ))}
            {matches.length === 0 && (
              <li className="none">
                No section by that name. Try “experience”.
              </li>
            )}
          </ul>
        </div>
      </div>
      <nav aria-label="Site">
        <Link href="/projects">Projects</Link>
        <Link href="/blog">Blog</Link>
        <a href="/samir-khanal-resume.pdf" target="_blank" rel="noreferrer">
          Resume
        </a>
        <a href={`mailto:${email}`} className="nav-mail">
          Email
        </a>
        <ThemeToggle />
      </nav>
    </header>
  );
}
