"use client";

import { useEffect, useRef, useState } from "react";
import {
  CELLS,
  DIGITS,
  SYMBOLS,
  checkEquation,
  isSolved,
  randomEquation,
  score,
  toTiles,
  type Light,
  type Tile,
} from "@/lib/gods-plan/equation-traffic-light";
import {
  card,
  focusRing,
  primaryButton,
  secondaryButton,
  serif,
} from "../../_components/ui";

type Row = { tiles: Tile[]; lights: Light[] | null }; // null: missed the clock

const ROUND_SECONDS = 5 * 60; // the show gives five minutes to build and to guess

// Solid color only: green, sunlight and red are the only saturated colors in
// the game, so they read at a glance without extra marks.
const LIGHT_CLASS: Record<Light, string> = {
  green: "bg-gp-green text-white border-gp-green",
  yellow: "bg-gp-sun text-gp-ink border-gp-sun",
  red: "bg-gp-red text-white border-gp-red",
};

const LIGHT_NAME: Record<Light, string> = {
  green: "green",
  yellow: "sunlight",
  red: "red",
};

function Cell({
  tile,
  light,
  next,
}: {
  tile?: string;
  light?: Light;
  next?: boolean;
}) {
  const look = light
    ? LIGHT_CLASS[light]
    : next
      ? "border-gp-amethyst bg-white text-gp-ink"
      : tile
        ? "border-gp-ink bg-white text-gp-ink"
        : "border-gp-line bg-white text-gp-ink";
  return (
    <div
      className={`tablet:text-2xl flex aspect-square items-center justify-center rounded-[10px] border-2 text-xl font-bold ${look}`}
    >
      {tile ?? ""}
    </div>
  );
}

function Cells({
  tiles,
  lights,
  cursor,
}: {
  tiles: readonly string[];
  lights?: readonly Light[] | null;
  cursor?: number;
}) {
  return (
    <div className="grid grid-cols-9 gap-1.5">
      {Array.from({ length: CELLS }, (_, i) => (
        <Cell key={i} tile={tiles[i]} light={lights?.[i]} next={cursor === i} />
      ))}
    </div>
  );
}

function rowLabel(n: number, row: Row) {
  if (!row.lights) return `Guess ${n}: out of time`;
  const count = (l: Light) => row.lights!.filter((x) => x === l).length;
  return `Guess ${n}: ${row.tiles.join(" ")}. ${count("green")} green, ${count("yellow")} sunlight, ${count("red")} red.`;
}

function Board({ rows }: { rows: Row[] }) {
  if (rows.length === 0) return null;
  return (
    <ol aria-label="Your guesses" className="mb-3 flex flex-col gap-1.5">
      {rows.map((row, i) => (
        <li key={i} aria-label={rowLabel(i + 1, row)}>
          {row.lights ? (
            <Cells tiles={row.tiles} lights={row.lights} />
          ) : (
            <p className="text-gp-dusk border-gp-line rounded-[10px] border-2 border-dashed py-2 text-center text-[15px]">
              Guess {i + 1}: out of time, no clues
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}

/** The best light each tile has earned so far, for coloring the keypad. */
function keyLights(rows: Row[]) {
  const rank: Record<Light, number> = { red: 0, yellow: 1, green: 2 };
  const best = new Map<string, Light>();
  for (const row of rows) {
    row.lights?.forEach((light, i) => {
      const prev = best.get(row.tiles[i]);
      if (!prev || rank[light] > rank[prev]) best.set(row.tiles[i], light);
    });
  }
  return best;
}

const KEY_NAME: Record<string, string> = {
  "+": "plus",
  "-": "minus",
  "×": "times",
  "÷": "divided by",
  "^": "to the power of",
  "=": "equals",
};

/** Nine cells plus a keypad. Also takes typing, with * and / for × and ÷. */
function Entry({
  submitLabel,
  validate,
  onSubmit,
  keys = new Map(),
}: {
  submitLabel: string;
  validate?: (tiles: Tile[]) => string | null;
  onSubmit: (tiles: Tile[]) => void;
  keys?: Map<string, Light>;
}) {
  const [tiles, setTilesState] = useState<Tile[]>([]);
  const [error, setError] = useState<string | null>(null);
  // Keys can arrive faster than React re-renders, so Enter reads the ref,
  // not a possibly stale render's tiles.
  const latest = useRef<Tile[]>([]);
  const setTiles = (next: Tile[]) => {
    latest.current = next;
    setTilesState(next);
  };

  const type = (t: Tile) => {
    if (latest.current.length < CELLS) setTiles([...latest.current, t]);
    setError(null);
  };
  const erase = () => {
    setTiles(latest.current.slice(0, -1));
    setError(null);
  };
  const submit = () => {
    const current = latest.current;
    if (current.length !== CELLS)
      return setError(`Fill all ${CELLS} cells first.`);
    const problem = validate?.(current) ?? null;
    if (problem) return setError(problem);
    setError(null);
    setTiles([]);
    onSubmit(current);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === "Backspace") erase();
      else if (e.key === "Enter") submit();
      else {
        const [t] = toTiles(e.key);
        if (t) type(t);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const full = tiles.length === CELLS;
  const key = (t: Tile) => {
    const light = keys.get(t);
    return (
      <button
        key={t}
        type="button"
        onClick={() => type(t)}
        aria-label={`${KEY_NAME[t] ?? t}${light ? `, ${LIGHT_NAME[light]}` : ""}`}
        className={`h-13 rounded-xl border text-xl font-bold transition active:scale-95 ${focusRing} ${
          light
            ? LIGHT_CLASS[light]
            : "border-gp-line bg-gp-key text-gp-ink hover:border-gp-line-strong"
        }`}
      >
        {t}
      </button>
    );
  };

  return (
    <div>
      <Cells tiles={tiles} cursor={full ? undefined : tiles.length} />
      <p
        aria-live="polite"
        className={`mt-2 min-h-6 text-center text-[15px] font-semibold ${error ? "text-gp-red" : "text-gp-dusk"}`}
      >
        {error ??
          (full
            ? "Ready when you are."
            : `${CELLS - tiles.length} ${CELLS - tiles.length === 1 ? "cell" : "cells"} to go`)}
      </p>
      <div className={`${card} mt-2 flex flex-col gap-1.5 p-3`}>
        <div className="grid grid-cols-5 gap-1.5">{DIGITS.map(key)}</div>
        <div className="grid grid-cols-6 gap-1.5">{SYMBOLS.map(key)}</div>
        <div className="mt-1 grid grid-cols-[1fr_2fr] gap-1.5">
          <button
            type="button"
            onClick={erase}
            className={`${secondaryButton} rounded-xl px-3`}
          >
            Delete
          </button>
          <button
            type="button"
            onClick={submit}
            className={
              full
                ? `${primaryButton} rounded-xl`
                : `bg-gp-line text-gp-dusk inline-flex min-h-12 items-center justify-center rounded-xl font-bold ${focusRing}`
            }
          >
            {submitLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

function Clock({
  seconds,
  onExpire,
}: {
  seconds: number;
  onExpire: () => void;
}) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    if (left <= 0) {
      onExpire();
      return;
    }
    const id = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(id);
  }, [left, onExpire]);
  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, "0");
  return (
    <span
      className={`rounded-full px-3 py-1 text-[15px] font-bold tabular-nums ${
        left <= 30 ? "bg-gp-red text-white" : "bg-gp-key text-gp-dusk"
      }`}
    >
      {mm}:{ss}
    </span>
  );
}

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 22 22"
      className="shrink-0"
    >
      <path
        d="M4 11h13M12 6l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Placemark for the how-to-play video, which isn't made yet.
 * TODO(video): swap this frame for the walkthrough video (same 16:9 box).
 */
function VideoPlaceholder() {
  return (
    <figure
      aria-label="How-to-play video, coming soon"
      className="border-gp-line flex aspect-video flex-col items-center justify-center gap-3 rounded-3xl border bg-[#f5f0ff]"
    >
      <span
        aria-hidden="true"
        className="flex size-16 items-center justify-center rounded-full bg-white shadow-[0_8px_24px_-12px_rgba(43,30,102,0.45)]"
      >
        <svg width="24" height="24" viewBox="0 0 24 24">
          <path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="#cfc3ea" />
        </svg>
      </span>
      <figcaption className="text-gp-dusk text-[15px] font-semibold">
        How-to-play video coming soon
      </figcaption>
    </figure>
  );
}

const LIGHTS = [
  {
    tile: "3",
    cls: "bg-gp-green text-white",
    name: "Green",
    meaning: "Right tile, right spot",
  },
  {
    tile: "8",
    cls: "bg-gp-sun text-gp-ink",
    name: "Sunlight",
    meaning: "In the equation, but in a different spot",
  },
  {
    tile: "2",
    cls: "bg-gp-red text-white",
    name: "Red",
    meaning: "Not in the equation at all",
  },
];

const STEPS = [
  {
    title: "Hide an equation",
    body: "Each player secretly makes a true math equation that fills all nine boxes, like 36÷4+8=17.",
  },
  {
    title: "Guess your rival’s",
    body: "Fill nine boxes with your best guess and tap Light it up. Guesses don’t have to be true.",
  },
  { title: "Read the lights", body: null },
  {
    title: "Crack it first",
    body: "Use the lights to narrow it down. The first to turn all nine boxes green wins.",
  },
];

/**
 * Every rule in one card: the steps, what the colors mean, then the fine print.
 * As a `panel` (desktop) it fills the space under the buttons and scrolls inside
 * itself, so the page fits on one screen; elsewhere it's an ordinary card.
 */
function HowToPlay({ panel = false }: { panel?: boolean }) {
  return (
    <section
      id="how-to-play"
      aria-labelledby="how-to-play-title"
      className={`${card} scroll-mt-4 ${panel ? "lg:relative lg:min-h-40 lg:flex-1" : ""}`}
    >
      <div
        tabIndex={panel ? 0 : undefined}
        className={`flex flex-col gap-4 p-5 ${panel ? `lg:absolute lg:inset-0 lg:overflow-y-auto lg:rounded-3xl lg:pb-10 ${focusRing}` : ""}`}
      >
        <h2 id="how-to-play-title" className="text-[18px] font-bold">
          How to play
        </h2>
        <ol className="flex flex-col gap-4 text-[15px] leading-snug">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-2.5">
              <span
                aria-hidden="true"
                className="bg-gp-royal mt-px flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white"
              >
                {i + 1}
              </span>
              <div className="flex flex-1 flex-col gap-1">
                <p className="font-bold">{s.title}</p>
                {s.body ? (
                  <p className="text-gp-dusk">{s.body}</p>
                ) : (
                  <ul className="mt-1 flex flex-col gap-2">
                    {LIGHTS.map((l) => (
                      <li key={l.name} className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`flex size-8 shrink-0 items-center justify-center rounded-[9px] text-[15px] font-bold ${l.cls}`}
                        >
                          {l.tile}
                        </span>
                        <span>
                          <strong>{l.name}:</strong>{" "}
                          <span className="text-gp-dusk">{l.meaning}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
        <div className="border-gp-line border-t pt-4">
          <h3 className="text-[15px] font-bold">Full rules</h3>
          <ul className="text-gp-dusk mt-2 list-disc space-y-1 pl-5 text-[15px] leading-snug">
            <li>Use 0–9 and + - × ÷ ^ = with exactly one =.</li>
            <li>
              It must be true. No two symbols side by side, and no number starts
              with 0.
            </li>
            <li>Exponents come first, then × and ÷, then + and -.</li>
            <li>
              Practising alone? The computer hides the equation and you only
              guess.
            </li>
            <li>Both players crack it in the same round? Play again.</li>
          </ul>
        </div>
      </div>
      {/* A soft fade at the bottom says there's more to scroll. */}
      {panel && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-px bottom-px hidden h-10 rounded-b-3xl bg-linear-to-t from-white lg:block"
        />
      )}
    </section>
  );
}

function Solo({ onExit }: { onExit: () => void }) {
  const [secret, setSecret] = useState(() => randomEquation());
  const [rows, setRows] = useState<Row[]>([]);
  const solved = rows.some((r) => r.lights && isSolved(r.lights));

  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h2 className={`${serif} text-[30px] leading-tight`}>
          {solved ? "Cracked" : `Guess ${rows.length + 1}`}
        </h2>
        <span className="text-gp-dusk text-[15px] font-semibold">
          Solo · vs the computer
        </span>
      </div>
      <Board rows={rows} />
      {solved ? (
        <div
          className={`${card} flex flex-col items-center gap-3 p-6 text-center`}
        >
          <p className={`${serif} text-[34px] leading-tight`}>
            Cracked in {rows.length} {rows.length === 1 ? "guess" : "guesses"}
          </p>
          <p className="text-gp-dusk text-base">
            Nicely reasoned. That&apos;s a halo earned.
          </p>
          <div className="grid w-full grid-cols-2 gap-2 pt-2">
            <button type="button" onClick={onExit} className={secondaryButton}>
              Back
            </button>
            <button
              type="button"
              className={primaryButton}
              onClick={() => {
                setSecret(randomEquation());
                setRows([]);
              }}
            >
              New equation
            </button>
          </div>
        </div>
      ) : (
        <Entry
          submitLabel="Light it up"
          keys={keyLights(rows)}
          onSubmit={(tiles) =>
            setRows((r) => [...r, { tiles, lights: score(secret, tiles) }])
          }
        />
      )}
    </div>
  );
}

type Step =
  | { kind: "handoff"; to: 0 | 1; then: "build" | "guess" }
  | { kind: "build"; p: 0 | 1 }
  | { kind: "guess"; p: 0 | 1 }
  | { kind: "round" }
  | { kind: "over"; winner: 0 | 1 | "both" };

const other = (p: 0 | 1) => (p === 0 ? 1 : 0);

function Duel({
  names,
  clock,
  onExit,
}: {
  names: [string, string];
  clock: boolean;
  onExit: () => void;
}) {
  const [secrets, setSecrets] = useState<[Tile[], Tile[]]>([[], []]);
  const [rows, setRows] = useState<[Row[], Row[]]>([[], []]);
  const [step, setStep] = useState<Step>({ kind: "build", p: 0 });

  const restart = () => {
    setSecrets([[], []]);
    setRows([[], []]);
    setStep({ kind: "build", p: 0 });
  };

  const guessed = (p: 0 | 1, tiles: Tile[], missed = false) => {
    const row: Row = {
      tiles,
      lights: missed ? null : score(secrets[other(p)], tiles),
    };
    const next: [Row[], Row[]] = [[...rows[0]], [...rows[1]]];
    next[p].push(row);
    setRows(next);
    if (p === 0) return setStep({ kind: "handoff", to: 1, then: "guess" });

    // Both have guessed this round. Check who cracked it.
    const cracked = ([0, 1] as const).filter((q) => {
      const last = next[q].at(-1)?.lights;
      return last && isSolved(last);
    });
    if (cracked.length === 2) setStep({ kind: "over", winner: "both" });
    else if (cracked.length === 1)
      setStep({ kind: "over", winner: cracked[0] });
    else setStep({ kind: "round" });
  };

  const heading = (text: string, p?: 0 | 1, expire?: () => void) => (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className={`${serif} text-[30px] leading-tight`}>{text}</h2>
      {clock && expire && p !== undefined && (
        <Clock seconds={ROUND_SECONDS} onExpire={expire} />
      )}
    </div>
  );

  switch (step.kind) {
    case "handoff":
      return (
        <div className="flex flex-col items-center gap-3 py-14 text-center">
          <p className="text-gp-dusk text-base font-semibold">
            Pass the phone to
          </p>
          <p className={`${serif} text-[56px] leading-none`}>
            {names[step.to]}
          </p>
          <p className="text-gp-dusk max-w-72 text-base">
            The board stays covered until you tap. {names[other(step.to)]}, no
            peeking.
          </p>
          <button
            type="button"
            className={`${primaryButton} mt-4 min-h-14 w-full text-base`}
            onClick={() => setStep({ kind: step.then, p: step.to })}
          >
            I&apos;m {names[step.to]}, show my board
          </button>
        </div>
      );

    case "build":
      return (
        <div key={`build-${step.p}`} className="pt-4">
          {heading(`${names[step.p]}, hide your equation`)}
          <p className="text-gp-dusk mb-4 text-base">
            Make sure {names[other(step.p)]} can&apos;t see.
          </p>
          <Entry
            submitLabel="Hide it"
            validate={(tiles) => {
              const check = checkEquation(tiles);
              return check.ok ? null : check.reason;
            }}
            onSubmit={(tiles) => {
              const next: [Tile[], Tile[]] = [...secrets];
              next[step.p] = tiles;
              setSecrets(next);
              setStep(
                step.p === 0
                  ? { kind: "handoff", to: 1, then: "build" }
                  : { kind: "handoff", to: 0, then: "guess" },
              );
            }}
          />
        </div>
      );

    case "guess": {
      const p = step.p;
      return (
        <div key={`guess-${p}-${rows[p].length}`} className="pt-4">
          {heading(`${names[p]}, guess ${rows[p].length + 1}`, p, () =>
            guessed(p, [], true),
          )}
          <Board rows={rows[p]} />
          <Entry
            submitLabel="Light it up"
            keys={keyLights(rows[p])}
            onSubmit={(tiles) => guessed(p, tiles)}
          />
        </div>
      );
    }

    case "round":
      return (
        <div className="flex flex-col items-center gap-2 py-14 text-center">
          <p className={`${serif} text-[34px] leading-tight`}>
            Round {rows[0].length} is over
          </p>
          <p className="text-gp-dusk mb-4 text-base">
            Nobody has cracked it yet. Keep going.
          </p>
          <button
            type="button"
            className={`${primaryButton} min-h-14 w-full text-base`}
            onClick={() => setStep({ kind: "handoff", to: 0, then: "guess" })}
          >
            Next round
          </button>
        </div>
      );

    case "over":
      return (
        <div className="flex flex-col gap-5 pt-8">
          <div className="text-center">
            {step.winner === "both" ? (
              <>
                <p className={`${serif} text-[44px] leading-none`}>
                  You <em>both</em> cracked it
                </p>
                <p className="text-gp-dusk mt-2 text-base">
                  Same round, so it&apos;s a replay, like on the show.
                </p>
              </>
            ) : (
              <>
                <p className={`${serif} text-[44px] leading-none`}>
                  {names[step.winner]} <em>cracked it</em>
                </p>
                <p className="text-gp-dusk mt-2 text-base">
                  A beautiful final. Well played, both of you.
                </p>
              </>
            )}
          </div>
          <section
            aria-label="The equations, revealed"
            className={`${card} flex flex-col gap-4 p-5`}
          >
            {([0, 1] as const).map((p) => (
              <div key={p} className="flex flex-col gap-1.5">
                <p className="text-gp-dusk text-[15px] font-semibold">
                  {names[p]}&apos;s equation
                </p>
                <Cells tiles={secrets[p]} />
              </div>
            ))}
          </section>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className={secondaryButton} onClick={onExit}>
              Back
            </button>
            <button type="button" className={primaryButton} onClick={restart}>
              {step.winner === "both" ? "Replay" : "Rematch"}
            </button>
          </div>
        </div>
      );
  }
}

type Mode = "menu" | "solo" | "host" | "duel";

export function EquationTrafficLight() {
  const [mode, setMode] = useState<Mode>("menu");
  const [names, setNames] = useState<[string, string]>([
    "Player 1",
    "Player 2",
  ]);
  const [clock, setClock] = useState(false);
  const exit = () => setMode("menu");

  // Each screen starts at the top, not wherever the last one was scrolled to.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [mode]);

  // Natural height beside the video: they shouldn't stretch to fill it.
  const choice = `flex flex-1 lg:flex-none items-center justify-between gap-3 rounded-2xl px-5 py-4 text-left transition hover:-translate-y-0.5 ${focusRing}`;

  return (
    <div>
      {mode === "menu" && (
        <>
          <h1
            className={`${serif} text-[40px] leading-none tracking-[-0.01em]`}
          >
            Equation Traffic Light
          </h1>
          {/* Desktop fits on one screen: the video on the left; on the right the
              two ways in, then How to play filling down to the video's bottom
              and scrolling inside itself. Phones stack it all. */}
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
            <div className="lg:self-start">
              <VideoPlaceholder />
            </div>
            {/* On desktop this column runs to the bottom of the screen, giving the
                rules card room; 10.5rem is the nav, title and bottom padding. */}
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-3 min-[480px]:flex-row lg:flex-col">
                <button
                  type="button"
                  onClick={() => setMode("solo")}
                  className={`${choice} bg-gp-royal hover:bg-gp-ink text-white`}
                >
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[17px] font-bold">
                      Practice alone
                    </span>
                    <span className="text-sm text-white/80">
                      You vs the computer
                    </span>
                  </span>
                  <Arrow />
                </button>
                <button
                  type="button"
                  onClick={() => setMode("host")}
                  className={`${choice} border-gp-line-strong text-gp-ink hover:border-gp-dusk border bg-white`}
                >
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[17px] font-bold">Host a room</span>
                    <span className="text-gp-dusk text-sm">
                      Two players, one phone
                    </span>
                  </span>
                  <Arrow />
                </button>
              </div>
              <HowToPlay panel />
            </div>
          </div>
        </>
      )}

      {mode === "host" && (
        <div className="mx-auto flex max-w-140 flex-col gap-5">
          <div>
            <h1
              className={`${serif} text-[40px] leading-none tracking-[-0.01em]`}
            >
              Host a room
            </h1>
            <p className="text-gp-dusk mt-3 text-base">
              Two players, one phone. Each of you hides an equation, then you
              pass the phone back and forth to guess.
            </p>
          </div>
          <div className={`${card} flex flex-col gap-4 p-5`}>
            <div className="grid grid-cols-2 gap-2">
              {([0, 1] as const).map((p) => (
                <label
                  key={p}
                  className="text-gp-dusk flex flex-col gap-1 text-sm font-bold"
                >
                  {p === 0 ? "First player" : "Second player"}
                  <input
                    className={`border-gp-line-strong text-gp-ink min-h-11 rounded-xl border bg-white px-3 text-base font-normal ${focusRing}`}
                    value={names[p]}
                    maxLength={20}
                    onChange={(e) => {
                      const next: [string, string] = [...names];
                      next[p] = e.target.value;
                      setNames(next);
                    }}
                  />
                </label>
              ))}
            </div>
            <label className="flex min-h-11 items-center justify-between gap-3 text-base font-semibold">
              <span>
                Five-minute clock per guess
                <span className="text-gp-dusk block text-sm font-normal">
                  Off by default. Turn on for a show-style final.
                </span>
              </span>
              <input
                type="checkbox"
                checked={clock}
                onChange={(e) => setClock(e.target.checked)}
                className="accent-gp-royal size-5 shrink-0"
              />
            </label>
          </div>
          <div className="grid grid-cols-[1fr_2fr] gap-2">
            <button
              type="button"
              onClick={exit}
              className={`${secondaryButton} min-h-14 text-base`}
            >
              Back
            </button>
            <button
              type="button"
              className={`${primaryButton} min-h-14 text-base`}
              onClick={() => {
                setNames(([a, b]) => [
                  a.trim() || "Player 1",
                  b.trim() || "Player 2",
                ]);
                setMode("duel");
              }}
            >
              Start · {names[0].trim() || "Player 1"} hides first
            </button>
          </div>
        </div>
      )}

      {mode !== "menu" && (
        <div className="mx-auto max-w-140">
          {mode === "solo" && <Solo onExit={exit} />}
          {mode === "duel" && (
            <Duel names={names} clock={clock} onExit={exit} />
          )}
          {/* The nav's How to play link needs a target on every screen. */}
          <div className="mt-8">
            <HowToPlay />
          </div>
        </div>
      )}
    </div>
  );
}
