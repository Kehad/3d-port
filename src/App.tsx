import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as T from "three";
import {
  Bike,
  Car,
  Footprints,
  UserRound,
  Volume2,
  VolumeX,
  MapPin,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  X,
} from "lucide-react";
import { District, Gallery, street, stops, stands } from "./District";
import { PlayerRig } from "./components/Characters/PlayerRig";
import { Explorer } from "./Explorer";
import { Hunt, coins } from "./Hunt";
import { HeroInterior } from "./components/Interiors/HeroInterior";
import { SkillsInterior } from "./components/Interiors/SkillsInterior";
import { ExperienceInterior } from "./components/Interiors/ExperienceInterior";
import { ProjectInterior } from "./components/Interiors/ProjectInterior";
import { PlayerCustomization } from "./types/testsprite";
import {
  useVehicleControls,
  VehicleControlsState,
} from "./hooks/useVehicleControls";
import { toggleAudio, playMilestoneChime } from "./utils/soundEffects";

const origin = new T.Vector3();
const modes = ["foot", "bicycle", "car"] as const;
function valid(x: number, z: number, inside: boolean, r: number, room = -1) {
  if (inside)
    return (
      Math.abs(x) < 8.35 &&
      Math.abs(z) < 6.35 &&
      !(z < -4.9 && Math.abs(x) > 3.5) &&
      !stands(room).some(
        (a) => Math.abs(x - a) < 1.78 && Math.abs(z + 3.4) < 1.45,
      ) &&
      Math.hypot(Math.abs(x) - 7, z - 3) > 1.25
    );
  return (
    Math.abs(x) < 37 - r &&
    z > -5.3 + r &&
    z < 17 - r &&
    !street.some((a) => {
      const d = Math.abs(a - x);
      return (
        (d < 1.5 + r && Math.abs(z - 6.25) < 0.4 + r) ||
        Math.hypot(d - 4, z - 7) < r + 0.35 ||
        Math.hypot(d - 6.35, z + 4) < r + 0.25
      );
    })
  );
}
function Driver({
  config,
  controls,
  inside,
  room,
  start,
  report,
  paused,
}: {
  config: PlayerCustomization;
  controls: VehicleControlsState;
  inside: boolean;
  room: number;
  start: number;
  report: (x: number, z: number) => void;
  paused: boolean;
}) {
  const rig = useRef<T.Group>(null!);
  const v = useRef(new T.Vector3());
  const [motion, setMotion] = useState([0, 0]);
  const ready = useRef(false);
  const mode = inside ? "foot" : config.locomotion;
  const max = mode === "car" ? 16 : mode === "foot" ? 5 : 10;
  const radius = mode === "car" ? 1.85 : mode === "foot" ? 0.42 : 1;
  const last = useRef(0);
  useFrame(({ camera, size, clock }, delta) => {
    const dt = Math.min(0.055, delta);
    const p = rig.current.position;
    const vel = v.current;
    const { left, right, up, down } = controls;
    const input = new T.Vector3(+right - +left, 0, +down - +up).normalize();
    vel.lerp(
      input.multiplyScalar(paused ? 0 : max),
      1 - Math.exp(-dt * (mode === "foot" ? 16 : 9)),
    );
    const x = p.x + vel.x * dt,
      z = p.z + vel.z * dt;
    if (valid(x, p.z, inside, radius, room)) p.x = x;
    else vel.x = 0;
    if (valid(p.x, z, inside, radius, room)) p.z = z;
    else vel.z = 0;
    if (vel.lengthSq() < 0.0001) vel.setScalar(0);
    const speed = vel.length();
    const rot = rig.current.rotation;
    const diff = Math.atan2(vel.x, vel.z) - rot.y;
    const turn = speed > 0.08 ? Math.atan2(Math.sin(diff), Math.cos(diff)) : 0;
    rot.y += turn * (1 - Math.exp(-dt * 14));
    if (clock.elapsedTime - last.current > 0.05) {
      last.current = clock.elapsedTime;
      const value =
        Math.round((speed / (mode === "foot" ? max : 45)) * 100) / 100;
      const wheel = Math.round(T.MathUtils.clamp(turn, -0.45, 0.45) * 10) / 10;
      if (value !== motion[0] || wheel !== motion[1]) setMotion([value, wheel]);
      report(p.x, p.z);
    }
    const scale =
      (inside ? 0.75 : 1) *
      Math.max(1, Math.min(1.55, size.height / size.width));
    const target = new T.Vector3(
      p.x + vel.x * 0.16,
      12 * scale,
      p.z + 15 * scale - 2 + vel.z * 0.16,
    );
    camera.position.lerp(target, ready.current ? 1 - Math.exp(-dt * 6) : 1);
    camera.rotation.set(-0.675, 0, 0);
    ready.current = true;
  });
  return (
    <group
      ref={rig}
      position={[inside ? 0 : start, 0.09, inside ? 3 : 1]}
      rotation={[0, inside ? Math.PI : 1.22, 0]}
    >
      <PlayerRig
        {...config}
        locomotion={mode}
        position={origin}
        rotationY={0}
        speed={motion[0]}
        steeringAngle={motion[1]}
      />
    </group>
  );
}
export default function App() {
  const [config, setConfig] = useState<PlayerCustomization>({
    gender: "male",
    locomotion: "car",
    outfitColor: "#ff6037",
    hairColor: "#382720",
  });
  const [room, setRoom] = useState(-1);
  const [spawn, setSpawn] = useState({ x: -24, id: 0 });
  const [pos, setPos] = useState([-24, 1]);
  const [fade, setFade] = useState(false);
  const [panel, setPanel] = useState(false);
  const [edit, setEdit] = useState(true);
  const [found, collect] = useState<number[]>([]);
  const [sound, setSound] = useState(false);
  const { controls, setManualControl } = useVehicleControls();
  const inside = room >= 0;
  const near = street.findIndex(
    (x) => Math.abs(x - pos[0]) < 4.9 && pos[1] < 2.6,
  );
  const exit = inside && pos[1] > 4.6 && Math.abs(pos[0]) < 2;
  const Page = [
    HeroInterior,
    SkillsInterior,
    ExperienceInterior,
    ProjectInterior,
  ][room];
  function travel(i: number, enter = false) {
    if (fade || edit) return;
    setFade(true);
    playMilestoneChime();
    window.setTimeout(() => {
      setSpawn({ x: street[i], id: spawn.id + 1 });
      setPos([street[i], 1]);
      setRoom(enter ? i : -1);
      collect([]);
      window.setTimeout(() => setFade(false), 140);
    }, 320);
  }
  function interact() {
    if (inside) {
      if (exit) travel(room);
      else setPanel(true);
    } else if (near >= 0) travel(near, true);
  }
  // Handle interactions before movement listeners can trigger a render.
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (edit && e.code === "Escape") setEdit(false);
      if (edit || fade || e.repeat) return;
      if (e.code === "Escape") {
        if (panel) setPanel(false);
        else if (inside) travel(room);
      }
      if (
        !panel &&
        (e.code === "KeyE" ||
          (e.code === "Space" && e.target === document.body))
      )
        interact();
    }     
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  });
  return (
    <main className="tour">
      <Canvas
        shadows
        dpr={[1, 1.6]}
        camera={{ fov: 43, near: 0.1, far: 160 }}
        gl={{ toneMapping: T.NoToneMapping }}
      >
        <hemisphereLight args={["#fff8eb", "#ffe1d1", 1.65]} />
        <directionalLight
          castShadow
          position={[-23, 38, 19]}
          intensity={2.05}
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-46}
          shadow-camera-right={46}
          shadow-camera-top={34}
          shadow-camera-bottom={-34}
          shadow-camera-far={110}
          shadow-normalBias={0.035}
        />
        {inside ? (
          <>
            <Gallery i={room} read={() => setPanel(true)} />
            {room === 0 && <Hunt found={found} />}
          </>
        ) : (
          <District visit={(i) => travel(i, true)} />
        )}
        <Driver
          room={room}
          key={spawn.id}
          paused={fade || panel || edit}
          start={spawn.x}
          inside={inside}
          controls={controls}
          config={config}
          report={(x, z) => {
            if (x !== pos[0] || z !== pos[1]) setPos([x, z]);
            if (room === 0 && !panel && !edit && !fade) {
              const hit = coins.findIndex(
                ([a, b]) => Math.hypot(x - a, z - b) < 0.88,
              );
              if (hit >= 0 && !found.includes(hit)) {
                collect([...found, hit]);
                playMilestoneChime();
              }
            }
          }}
        />
      </Canvas>
      <header className="dock brand">
        <b>Kehad</b>
        <div>
          Kehinde Adgun<small>Developer</small>
        </div>
      </header>
      <nav className="dock places">
        {inside ? (
          <button onClick={() => travel(room)}>← Leave {stops[room]}</button>
        ) : (
          stops.map((s, i) => (
            <button
              key={s}
              className={Math.abs(street[i] - pos[0]) < 8 ? "chosen" : ""}
              onClick={() => travel(i)}
            >
              {s}
            </button>
          ))
        )}
      </nav>
      <div className="dock tools">
        <button aria-label="Customize character" onClick={() => setEdit(true)}>
          <UserRound />
        </button>
        <button
          aria-label="Sound"
          aria-pressed={sound}
          onClick={() => setSound(toggleAudio())}
        >
          {sound ? <Volume2 /> : <VolumeX />}
        </button>
      </div>
      {!inside && (
        <>
          <div className="dock vehicles">
            {[Footprints, Bike, Car].map((Icon, i) => (
              <button
                aria-label={modes[i]}
                key={i}
                className={config.locomotion === modes[i] ? "chosen" : ""}
                onClick={() => {
                  if (valid(pos[0], pos[1], false, [0.42, 1, 1.85][i]))
                    setConfig({ ...config, locomotion: modes[i] });
                  else {
                    setConfig({ ...config, locomotion: modes[i] });
                    travel(
                      street.reduce(
                        (a, x, j) =>
                          Math.abs(x - pos[0]) < Math.abs(street[a] - pos[0])
                            ? j
                            : a,
                        0,
                      ),
                    );
                  }
                }}
              >
                <Icon />
              </button>
            ))}
          </div>
          <div className="chart dock">
            <svg viewBox="-40 -14 80 35">
              <path
                d="M-32 0H32V12H-32Z M0 0V12"
                stroke="#fff9dc"
                strokeWidth="3"
                fill="none"
              />
              {street.map((x, i) => (
                <g key={i} onClick={() => travel(i)} cursor="pointer">
                  <rect
                    x={x - 5}
                    y={-10}
                    width="10"
                    height="7"
                    rx="1"
                    fill="#29394a"
                  />
                  <text
                    x={x}
                    y={-5}
                    fontSize="4.6"
                    fill="white"
                    textAnchor="middle"
                  >
                    {i + 1}
                  </text>
                </g>
              ))}
              <circle
                cx={pos[0]}
                cy={pos[1]}
                r="2.6"
                fill="#ff542c"
                stroke="white"
                strokeWidth="1"
              />
            </svg>
          </div>
        </>
      )}
      <div className="pad">
        {[ArrowLeft, ArrowUp, ArrowDown, ArrowRight].map((Icon, i) => {
          const dir = (["left", "up", "down", "right"] as const)[i];
          return (
            <button
              key={dir}
              aria-label={dir}
              className={controls[dir] ? "chosen" : ""}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setManualControl(dir, true);
              }}
              onLostPointerCapture={() => setManualControl(dir, false)}
            >
              <Icon />
            </button>
          );
        })}
      </div>
      {inside || near >= 0 ? (
        <button className="dock hint" onClick={interact}>
          <kbd>E</kbd>
          {exit
            ? "Exit"
            : inside
              ? "Explore " + stops[room]
              : "Enter " + stops[near]}
        </button>
      ) : (
        <div className="dock hint">
          <MapPin /> WASD or arrows to move
        </div>
      )}
      {room === 0 && (
        <div className="dock quest">
          {found.length === coins.length ? (
            <button onClick={() => travel(0, true)}>
              ★ All stars found! Play again
            </button>
          ) : (
            "★ Walk to the stars · " + found.length + " / " + coins.length
          )}
        </div>
      )}
      {panel && (
        <div className="reader">
          <section>
            <button
              className="close"
              aria-label="Close"
              onClick={() => setPanel(false)}
            >
              <X />
            </button>
            <Page onExit={() => setPanel(false)} />
          </section>
        </div>
      )}
      {edit && (
        <Explorer
          config={config}
          close={() => setEdit(false)}
          save={(c) => {
            setConfig(c);
            setEdit(false);
            if (
              !inside &&
              !valid(
                pos[0],
                pos[1],
                false,
                c.locomotion === "car"
                  ? 1.85
                  : c.locomotion === "foot"
                    ? 0.42
                    : 1,
              )
            )
              travel(street.indexOf(spawn.x));
          }}
        />
      )}
      <div
        className="wipe"
        style={{ opacity: +fade, pointerEvents: fade ? "auto" : "none" }}
      />
    </main>
  );
}
