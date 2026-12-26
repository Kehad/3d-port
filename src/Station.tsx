export const games = ["Pairs", "Lights", "Reflex", "Swim", "Race"];
import { useEffect, useState } from "react";
import { Bike, Car, Footprints, X } from "lucide-react";
import type { LocomotionMode } from "./types/testsprite";

export const stopsExtra = [
  { name: "Garage", x: -7, z: 27 },
  { name: "Game station", x: -15, z: 27 },
];
function shuffle() {
  const a = ["★", "◆", "●", "▲", "★", "◆", "●", "▲"];
  for (let j = a.length - 1; j > 0; j--) {
    const k = Math.floor(Math.random() * (j + 1));
    [a[j], a[k]] = [a[k], a[j]];
  }
  return a;
}
function Memory() {
  const [cards] = useState(shuffle);
  const [open, flip] = useState<number[]>([]);
  const [matched, keep] = useState<number[]>([]);
  const [turns, count] = useState(0);
  useEffect(() => {
    if (open.length !== 2) return;
    const timer = setTimeout(() => {
      if (cards[open[0]] === cards[open[1]]) keep((m) => [...m, ...open]);
      flip([]);
    }, 650);
    return () => clearTimeout(timer);
  }, [open, cards]);
  return (
    <>
      <p>
        {matched.length === 8 ? "All pairs found!" : "Match four pairs"} ·{" "}
        {turns} turns
      </p>
      <div className="tiles pairs">
        {cards.map((v, i) => {
          const visible = matched.includes(i) || open.includes(i);
          return (
            <button
              key={i}
              disabled={visible || open.length === 2}
              onClick={() => {
                if (open.length) count(turns + 1);
                flip([...open, i]);
              }}
            >
              {visible ? v : "?"}
            </button>
          );
        })}
      </div>
    </>
  );
}
function Lights() {
  const toggle = (board: boolean[], i: number) =>
    board.map((v, j) =>
      Math.abs((i % 3) - (j % 3)) +
        Math.abs(Math.floor(i / 3) - Math.floor(j / 3)) <=
      1
        ? !v
        : v,
    );
  const [board, set] = useState(() =>
    [1, 3, 8].reduce(toggle, Array<boolean>(9).fill(false)),
  );
  const won = !board.some(Boolean);
  return (
    <>
      <p>
        {won
          ? "Blackout! You won."
          : "Turn off every light. Each press flips its neighbors too."}
      </p>
      <div className="tiles">
        {board.map((on, i) => (
          <button
            key={i}
            disabled={won}
            aria-label={"Light " + (i + 1)}
            aria-pressed={on}
            onClick={() => set(toggle(board, i))}
          >
            {on ? "☀" : "·"}
          </button>
        ))}
      </div>
    </>
  );
}
function Reflex() {
  const [phase, set] = useState("Start round");
  const [start, time] = useState(0);
  useEffect(() => {
    if (phase !== "Wait for green") return;
    const timer = setTimeout(
      () => {
        time(performance.now());
        set("Tap!");
      },
      1200 + Math.random() * 3000,
    );
    return () => clearTimeout(timer);
  }, [phase]);
  return (
    <>
      <p>Tap as soon as the button turns green.</p>
      <button
        className="reflex"
        aria-pressed={phase === "Tap!"}
        onClick={() =>
          set(
            phase === "Tap!"
              ? Math.round(performance.now() - start) + " ms · Retry"
              : phase === "Wait for green"
                ? "Too early · Retry"
                : "Wait for green",
          )
        }
      >
        {phase}
      </button>
    </>
  );
}
export function Station({
  sport,
  initial,
  garage,
  pick,
  close,
}: {
  sport: (index: number) => void;
  initial: number;
  garage: boolean;
  pick: (mode: LocomotionMode) => void;
  close: () => void;
}) {
  const [game, select] = useState(initial),
    [round, reset] = useState(0);
  const Game = [Memory, Lights, Reflex][game];
  return (
    <div className="picker station">
      <section role="dialog" aria-label={garage ? "Garage" : "Game station"}>
        <button aria-label="Close" className="dismiss" onClick={close}>
          <X />
        </button>
        <h1>{garage ? "Garage" : "Game station"}</h1>
        {garage ? (
          <div className="rides">
            {(["foot", "bicycle", "car"] as const).map((mode, i) => {
              const Icon = [Footprints, Bike, Car][i];
              return (
                <button key={mode} onClick={() => pick(mode)}>
                  <Icon />
                  {["Walk", "Motorcycle", "Car"][i]}
                </button>
              );
            })}
          </div>
        ) : (
          <>
            <div className="rides">
              {games.map((g, i) => (
                <button
                  key={g}
                  aria-pressed={game === i}
                  onClick={() => (i >= 3 ? sport(i - 3) : select(i))}
                >
                  {g}
                </button>
              ))}
            </div>
            <Game key={round} />
            <button className="go" onClick={() => reset(round + 1)}>
              Restart
            </button>
          </>
        )}
      </section>
    </div>
  );
}
