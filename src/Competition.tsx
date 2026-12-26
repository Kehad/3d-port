import { useFrame } from "@react-three/fiber";
import { useRef, useEffect, useState } from "react";
import { Group, MathUtils } from "three";
import type { MutableRefObject } from "react";

import { AvatarModel } from "./components/Characters/AvatarModel";
import type { PlayerCustomization } from "./types/testsprite";
export const venues = [
  { name: "Pool", x: -51 },
  { name: "Track", x: 51 },
];
export const levels = ["Easy", "Normal", "Hard"];
const colors = ["#913ec8", "#ef4b23", "#12a079", "#2764ed"];
const names = ["Mira", "You", "Tobi", "Zara"];
const lanes = [-6, -2, 2, 6];
const gates = Array.from({ length: 10 }, (_, i) => ({
  at: 12 + i * 10,
  side: [0, 1, 1, 0, 1, 0, 0, 1, 0, 1][i],
}));
export function state() {
  return {
    time: -3,
    dist: [0, 0, 0, 0],
    finish: [0, 0, 0, 0],
    speed: 0,
    next: 0,
    lateral: 0,
    side: 0,
    penalty: 0,
    done: false,
  };
}
export type State = ReturnType<typeof state>;
function box(
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: string,
) {
  return (
    <mesh position={[x, y, z]}>
      <boxGeometry args={[w, h, d]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
function Racer({
  config,
  lane,
  swim,
  race,
}: {
  config: PlayerCustomization;
  lane: number;
  swim: boolean;
  race: MutableRefObject<State>;
}) {
  const body = useRef<Group>(null!);
  const stroke = useRef(0);

  const tires = useRef<Group>(null!);
  const color = lane === 1 ? config.outfitColor : colors[lane];
  useFrame(() => {
    const s = race.current,
      d = s.dist[lane],
      phase = d * 3.1;
    const x = lane === 1 ? s.lateral : Math.sin(d * 0.15 + lane) * 0.65;
    body.current.position.set(
      lanes[lane] + (swim ? 0 : x),
      swim ? 0.04 * Math.sin(phase) : 0,
      -d,
    );
    if (swim) {
      stroke.current = phase;
      body.current.rotation.z = Math.sin(phase) * 0.2;
    } else {
      tires.current.children.forEach((w) => (w.rotation.x = -d / 0.29));
      body.current.rotation.y = lane === 1 ? (x - s.side) * 0.22 : 0;
    }
  });
  return (
    <group ref={body}>
      {!swim && (
        <>
          {box(0, 0.37, 0, 1.25, 0.41, 2, color)}
          {box(0, 0.63, -0.63, 0.89, 0.21, 0.75, color)}
          {box(0, 0.74, 0.2, 0.54, 0.6, 0.42, "#25304a")}
          {box(0, 0.85, 0.95, 1.52, 0.1, 0.34, color)}
          {box(0, 0.66, 0.95, 0.3, 0.39, 0.15, "#26384c")}
          {box(0, 0.44, 1.01, 0.9, 0.15, 0.05, "#ff7753")}
          <group ref={tires}>
            {[-1, 1].flatMap((a) =>
              [-1, 1].map((b) => (
                <group key={a + "," + b} position={[a * 0.61, 0.3, b * 0.63]}>
                  <mesh rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.31, 0.31, 0.28, 12]} />
                    <meshStandardMaterial color="#182237" />
                  </mesh>
                  {box(a * 0.15, 0, 0, 0.05, 0.1, 0.37, "ivory")}
                </group>
              )),
            )}
          </group>
        </>
      )}
      <group
        position={swim ? [0, 0.11, 1.24] : [0, 0.21, 0.18]}
        rotation={swim ? [-Math.PI / 2, 0, 0] : [0, Math.PI, 0]}
        scale={swim ? 1.27 : 0.97}
      >
        <AvatarModel
          gender={lane === 1 ? config.gender : lane === 2 ? "male" : "female"}
          outfitColor={color}
          hairColor={
            lane === 1 ? config.hairColor : lane === 2 ? "#753527" : "#231925"
          }
          stroke={stroke}
          pose={swim ? "swimming" : "driving"}
        />
      </group>
    </group>
  );
}
export function Course({
  active,
  difficulty,
  config,
  swim,
  race,
  update,
}: {
  active: boolean;
  difficulty: number;
  config: PlayerCustomization;
  swim: boolean;
  race: MutableRefObject<State>;
  update: (s: State) => void;
}) {
  const length = swim ? 50 : 120;
  const report = useRef(0);
  useFrame(({ camera, size }, delta) => {
    const s = race.current;
    if (!active || s.done) return;
    const dt = Math.min(delta, 0.08);
    const x = swim ? -51 : 51;
    s.time += dt;
    if (s.time >= 0) {
      s.lateral = MathUtils.damp(s.lateral, s.side, 10, dt);
      s.penalty = Math.max(0, s.penalty - dt);
      s.speed = swim
        ? s.speed * Math.exp(-dt * 1.6)
        : MathUtils.damp(s.speed, s.penalty ? 3 : 12, 4, dt);
      s.dist.forEach((old, i) => {
        if (s.finish[i]) return;
        const velocity =
          i === 1
            ? s.speed
            : (swim
                ? [1.45, 2.45, 3.8][difficulty]
                : [6.1, 8.9, 10.9][difficulty]) +
              [0.32, 0, 0.1, 0.52][i] +
              Math.sin(s.time * 1.5 + i) * 0.35;
        const d = Math.min(length, old + velocity * dt);
        if (
          !swim &&
          i === 1 &&
          gates.some(
            (g) =>
              old < g.at &&
              d >= g.at &&
              Math.abs(s.lateral - (g.side ? 1 : -1)) < 1.05,
          )
        ) {
          s.penalty = [0.55, 0.95, 1.15][difficulty];
          s.speed = 2;
        }
        s.dist[i] = d;
        if (d >= length) s.finish[i] = s.time;
      });
      if (s.finish[1] || s.time >= (swim ? 35 : 24)) s.done = true;
    }
    const distance = Math.max(1, (1.32 * size.height) / size.width);
    const center = (Math.max(...s.dist) + Math.min(...s.dist)) * 0.5;
    const spread = Math.max(...s.dist) - Math.min(...s.dist);
    if (swim) {
      const depth = Math.max(14 * distance, 12 + spread * 1.45);
      camera.position.set(x, depth, 24 - center + depth * 0.48);
      camera.lookAt(x, 0, 24 - center);
    } else {
      camera.position.set(
        x - 1,
        (swim ? 10 : 7) * distance,
        24 - s.dist[1] + (swim ? 9 : 11) * distance,
      );
      camera.lookAt(
        x - 1,
        0,
        24 - s.dist[1] - Math.min(5, (size.height / size.width) * 3),
      );
    }
    if (s.done || s.time >= report.current || s.time < 0) {
      report.current = s.time + 0.08;
      update({ ...s, dist: s.dist.slice(), finish: s.finish.slice() });
    }
  });
  return (
    <>
      {box(
        0,
        -0.55,
        -length / 2 + 1,
        26,
        0.8,
        length + 24,
        swim ? "#ffe1a8" : "#9bc960",
      )}
      {box(
        0,
        -0.21,
        -length / 2,
        16,
        0.38,
        length + 6,
        swim ? "#36bbd7" : "#485269",
      )}
      {[-8, -4, 0, 4, 8].map((x) => (
        <group key={x}>
          {box(
            x,
            0.01,
            -length / 2,
            0.12,
            0.1,
            length + 6,
            swim ? "#ffd058" : "ivory",
          )}
        </group>
      ))}
      {Array.from({ length: Math.ceil(length / 4) }, (_, i) => (
        <group key={i} position={[0, 0, -i * 4]}>
          {[-1, 1].map((a) => (
            <group key={a}>
              {box(
                a * 8.35,
                0.14,
                0,
                0.62,
                0.43,
                4,
                i % 2 ? "#f3593b" : "#fff0cd",
              )}
              {box(a * 10, 0.6, 0, 1, 1.7, 2, i % 2 ? "#278265" : "#64ae5b")}
            </group>
          ))}
          {swim && box(0, 0.004, 0, 15, 0.01, 0.05, "#7ee3ee")}
        </group>
      ))}
      {!swim &&
        gates.map((g) => (
          <group key={g.at} position={[-2 + (g.side ? 1 : -1), 0, -g.at]}>
            {box(0, 0.09, 0, 1, 0.18, 1, "#f75729")}
            <mesh position={[0, 0.68, 0]}>
              <coneGeometry args={[0.48, 1.2, 8]} />
              <meshStandardMaterial color="#ff6329" />
            </mesh>
            {box(0, 0.62, 0, 0.56, 0.18, 0.56, "white")}
          </group>
        ))}
      {Array.from({ length: 32 }, (_, i) => (
        <group key={i}>
          {box(
            (i % 16) - 7.5,
            0.02,
            -length + Math.floor(i / 16),
            1,
            0.03,
            1,
            (i + Math.floor(i / 16)) % 2 ? "#152441" : "white",
          )}
        </group>
      ))}
      {[-1, 1].map((side) => (
        <group key={side}>
          {box(side * 8, 0.97, 1, 0.24, 2, 0.24, "#26384c")}
          {box(side * 8, 2.15, 1, 0.8, 0.62, 0.76, "#ffce45")}
        </group>
      ))}
      {active &&
        lanes.map((_, i) => (
          <Racer config={config} key={i} lane={i} swim={swim} race={race} />
        ))}
    </>
  );
}
export function Competition({
  swim,
  race,
  hud,
  leave,
  retry,
  difficulty,
  color,
}: {
  swim: boolean;
  race: MutableRefObject<State>;
  hud: State;
  leave: () => void;
  retry: () => void;
  difficulty: number;
  color: string;
}) {
  function input(side: number) {
    const s = race.current;
    if (s.done) return;
    if (!swim) s.side = side ? 1 : -1;
    else if (s.time >= 0 && s.next === side) {
      s.next = 1 - side;
      s.speed = Math.min(5.9, s.speed + 1.95);
    }
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.repeat) return;
      if (["ArrowLeft", "KeyA"].includes(e.code)) input(0);
      if (["ArrowRight", "KeyD"].includes(e.code)) input(1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [swim]);
  const order = [0, 1, 2, 3].sort(
    (a, b) => hud.dist[b] - hud.dist[a] || hud.finish[a] - hud.finish[b],
  );
  const rank = order.indexOf(1) + 1;
  return (
    <div className="competition">
      <button className="endSport" onClick={leave}>
        Leave
      </button>
      <p>
        {levels[difficulty]} ·
        {swim
          ? "Alternate A and D to swim 50 m."
          : "Steer with A and D. Dodge cones over 120 m."}{" "}
        You’re in lane 2.
      </p>
      <div className="track">
        <strong>
          {hud.time < 0
            ? Math.ceil(-hud.time)
            : hud.done
              ? hud.finish[1]
                ? "Place " + rank + " · " + hud.time.toFixed(1) + " s"
                : "Time up"
              : hud.penalty
                ? "Hit a cone!"
                : Math.floor(hud.dist[1]) + " m · " + rank + "/4"}
        </strong>
      </div>
      <div className="scores">
        {order.map((i) => (
          <span key={i} style={{ borderColor: i === 1 ? color : colors[i] }}>
            {names[i]} {Math.floor(hud.dist[i])}m
          </span>
        ))}
      </div>
      {hud.done ? (
        <button className="retrySport" onClick={retry}>
          Race again
        </button>
      ) : (
        <div className="rides">
          {["A · Left", "D · Right"].map((label, i) => (
            <button
              key={label}
              disabled={hud.done}
              aria-pressed={swim ? hud.next === i : hud.side === (i ? 1 : -1)}
              onClick={() => input(i)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
