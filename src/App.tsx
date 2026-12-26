import { Arrival, Entry } from "./Street";
import { Course, Competition, state, venues, levels } from "./Competition";
import { HERO_BIO } from "./data/mansionsData";
import { Monitor } from "./Desk";
import { harbor } from "./Harbor";
import { AvatarModel } from "./components/Characters/AvatarModel";
import { Camera, Map as MapIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as T from "three";
import {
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
import { Station, stopsExtra, games } from "./Station";
import { usePlaygroundSound } from "./usePlaygroundSound";
import { Facility, projectX } from "./District";
import { PROJECTS } from "./data/projects";
import { Warehouse, Gamepad2 } from "lucide-react";

const origin = new T.Vector3();

function valid(x: number, z: number, inside: boolean, r: number, room = -1) {
  if (room === 4)
    return (
      Math.abs(z) < 6.35 &&
      Math.abs(x) < 8.3 &&
      !(Math.abs(Math.abs(x) - 3.7) < 1.65 && Math.abs(z + 2) < 2.55) &&
      !(Math.abs(x) > 5.84 && z < -4)
    );
  if (room === 5) return Math.abs(x) < 8.3 && z > -1.05 && z < 6.35;
  if (room === 3) return Math.abs(x) < 21.2 && z > -4.6 && z < 6.35;
  if (inside)
    return (
      Math.abs(x) < 8.35 &&
      Math.abs(z) < 6.35 &&
      !(z < -4.9 && Math.abs(x) > 3.5) &&
      !(room === 0 && Math.abs(x) < 0.8 && z < -1.32 && z > -3) &&
      !(room === 1 && Math.abs(x) < 4.05 && Math.abs(z + 3.4) < 1.55) &&
      !stands(room).some(
        (a) => Math.abs(x - a) < 1.78 && Math.abs(z + 3.4) < 1.45,
      ) &&
      Math.hypot(Math.abs(x) - 7, z - 3) > 1.25
    );
  return (
    (Math.abs(x) < 37 - r ||
      (Math.abs(x) < 63 - r && z > 27 + r && z < 33 - r)) &&
    ![
      [-28.2, -3.58],
      [-11, 15.96],
      [4, 6],
    ].some(
      ([a, b]) => Math.abs(x - a) < 1.55 + r && Math.abs(z - b) < 0.57 + r,
    ) &&
    !stopsExtra.some(
      (h) => Math.abs(h.x - x) < 3.55 + r && Math.abs(z - 21) < 3.8 + r,
    ) &&
    z > -5.3 + r &&
    (z < 35 - r || (Math.abs(x) < 2.5 - r && z < 43 - r)) &&
    Math.hypot(x + 23, z - 21) > 2.52 + r &&
    ![9, 17, 25].some((a) => Math.hypot(x - a, z - 21) < 0.5 + r) &&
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
type DeskPhase = "off" | "approach" | "screen" | "seat" | "leaving";
type Ride = "car" | "bicycle";
function Driver({
  boarding,
  progress,
  depart,
  config,
  controls,
  inside,
  room,
  start,
  startZ,
  view,
  desk,
  setDesk,
  intro,
  finishIntro,
  focus,
  walkTo,
  onArrival,
  motionSound,
  report,
  paused,
}: {
  boarding: Ride | null;
  progress: { current: number };
  depart: () => void;
  config: PlayerCustomization;
  controls: VehicleControlsState;
  inside: boolean;
  room: number;
  start: number;
  startZ: number;
  view: number;
  desk: DeskPhase;
  setDesk: (next: DeskPhase) => void;
  intro: boolean;
  finishIntro: () => void;
  focus: number;
  walkTo: number;
  onArrival: () => void;
  motionSound: ReturnType<typeof usePlaygroundSound>["motion"];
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
  const opening = useRef(0);
  const sit = useRef(0);
  const elapsed = useRef(0);
  const route = useRef<T.Vector3[]>([]);
  const started = useRef(false);
  const previous = useRef<DeskPhase>("off");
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
    if (walkTo >= 0) {
      const gap = new T.Vector3(projectX(walkTo) - p.x, 0, -2 - p.z);
      if (gap.length() < 0.15) {
        vel.setScalar(0);
        onArrival();
      } else vel.copy(gap.normalize().multiplyScalar(4.8));
    } else if (focus >= 0) vel.setScalar(0);
    if (desk !== previous.current) {
      if (desk === "approach") {
        elapsed.current = 0;
        const side = p.x < 0 ? -1 : 1;
        const lane = side * (Math.abs(p.x) > 3 ? 6.15 : 2);
        route.current = [];
        if (p.z < -1.7) {
          if (p.z < -4.8)
            route.current.push(new T.Vector3(side * 2, 0.09, p.z));
          route.current.push(
            new T.Vector3(p.z < -4.8 ? side * 2 : lane, 0.09, -1.42),
          );
        }
        route.current.push(
          new T.Vector3(0.96, 0.09, -1.03),
          new T.Vector3(0.95, 0.09, -2.16),
          new T.Vector3(0, 0.09, -2.28),
        );
      }
      if (desk === "leaving") {
        route.current = [];
        if (p.z < -1.3 && Math.abs(p.x) < 1.85 && p.z > -3) {
          route.current.push(
            new T.Vector3(0.98, 0.09, p.z),
            new T.Vector3(0.98, 0.09, -1.15),
          );
        }
      }
      previous.current = desk;
    }
    if (desk !== "off") {
      vel.setScalar(0);
      const next = route.current[0];
      if (
        next &&
        (desk === "approach" || (desk === "leaving" && !sit.current))
      ) {
        const distance = p.distanceTo(next);
        vel
          .subVectors(next, p)
          .normalize()
          .multiplyScalar(Math.min(distance / Math.max(dt, 0.001), 2.65));
        p.addScaledVector(vel, dt);
        if (distance <= dt * 2.65 + 0.001) route.current.shift();
      } else {
        if (desk === "leaving") {
          elapsed.current = 0;
          sit.current = Math.max(0, sit.current - dt * 1.55);
          if (!sit.current && !route.current.length) setDesk("off");
        } else {
          elapsed.current += dt;
          sit.current = T.MathUtils.smoothstep(elapsed.current, 0.26, 1.14);
          if (desk === "approach" && elapsed.current > 4.5) setDesk("screen");
        }
        const r = rig.current.rotation;
        r.y +=
          Math.atan2(Math.sin(Math.PI - r.y), Math.cos(Math.PI - r.y)) *
          (1 - Math.exp(-dt * 10));
      }
    }
    if (boarding) {
      const car = boarding === "car";
      if (!started.current) {
        started.current = true;
        route.current = [];
        if (p.z < 1.45) {
          if (p.z < -4.54 && Math.abs(p.x) > 1.95)
            route.current.push(new T.Vector3(0, 0.09, p.z));
          route.current.push(
            new T.Vector3(
              Math.abs(p.x) > 5.35 && p.z >= -4.54 ? p.x : 0,
              0.09,
              1.55,
            ),
          );
        }
        const aisle = car ? 1.94 : -2;
        route.current.push(
          new T.Vector3(aisle, 0.09, 1.55),
          new T.Vector3(aisle, 0.09, -2.2),
        );
      }
      vel.setScalar(0);
      const step = route.current[0];
      if (step) {
        const distance = p.distanceTo(step);
        vel
          .subVectors(step, p)
          .normalize()
          .multiplyScalar(Math.min(4, distance / Math.max(0.001, dt)));
        p.addScaledVector(vel, dt);
        if (distance <= 4 * dt + 0.001) route.current.shift();
      } else {
        const t = (progress.current += dt);
        const blend = T.MathUtils.smootherstep(t, 0.33, 1.56);
        const swing = Math.sin(blend * Math.PI);
        sit.current = T.MathUtils.smoothstep(t, 0.2, 1.27);
        const rot = rig.current.rotation;
        rot.y +=
          Math.atan2(-Math.sin(rot.y), Math.cos(rot.y)) *
          (1 - Math.exp(-10 * dt));
        rig.current.scale.setScalar(car ? 1 - 0.26 * blend : 1);
        p.set(
          car ? 1.94 + 1.41 * blend : -2 - 1.7 * blend,
          0.09 +
            (car ? -0.04 * blend - 0.07 * swing : 0.24 * blend + 0.29 * swing),
          -2.2 + (car ? 0.3 : -0.04) * blend,
        );
        if (t >= 2.28 && t - dt < 2.28) depart();
      }
    }
    if (!boarding && desk === "off") {
      const x = p.x + vel.x * dt,
        z = p.z + vel.z * dt;
      if (valid(x, p.z, inside, radius, room)) p.x = x;
      else vel.x = 0;
      if (valid(p.x, z, inside, radius, room)) p.z = z;
      else vel.z = 0;
    }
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
      motionSound(mode, speed / max);
      report(p.x, p.z);
    }
    const scale =
      (inside ? 0.75 : 1) *
      Math.max(1, Math.min(1.55, size.height / size.width));
    let target = new T.Vector3(
      p.x + vel.x * 0.16,
      12 * scale,
      p.z + 15 * scale - 2 + vel.z * 0.16,
    );
    let pitch =
      room === 3 ? -0.46 : room === 1 ? -0.515 : inside ? -0.59 : -0.675;
    if (view === 1) {
      target.set(p.x, 6 * scale, p.z + 9 * scale);
      pitch = -0.49;
    }
    if (view === 2) {
      target.set(p.x, (inside ? 18 : 32) * scale, p.z + 1);
      pitch = -1.52;
    }
    const seated = desk !== "off" && elapsed.current > 0;
    const zoom =
      desk === "seat" ? 0 : T.MathUtils.smoothstep(elapsed.current, 2.45, 4.35);
    if (seated) {
      target.set(2.35, 2.12, 0.38).lerp(new T.Vector3(0, 2, -1.82), zoom);
      pitch = -0.18 * (1 - zoom);
    }
    if (room === 3 && view === 0) {
      target.set(p.x, 5.2, p.z + 9 * scale);
      pitch = -0.33;
    }
    if (focus >= 0) {
      target.set(
        projectX(focus),
        2.85,
        -5.38 + Math.max(3.05, (5.2 * size.height) / size.width),
      );
      pitch = 0;
      rig.current.visible = false;
    } else rig.current.visible = true;
    if (boarding && progress.current > 0) {
      target.set(boarding === "car" ? -0.75 : 0.55, 2.65, 3.05);
      pitch = -0.28;
    }
    const ease = ready.current ? 1 - Math.exp(-dt * 6) : 1;
    camera.position.lerp(target, ease);
    camera.rotation.order = "YXZ";
    camera.rotation.y = T.MathUtils.lerp(
      camera.rotation.y,
      boarding && progress.current > 0
        ? boarding === "car"
          ? -0.6
          : 0.64
        : seated
          ? 0.63 * (1 - zoom)
          : 0,
      ease,
    );
    camera.rotation.x = T.MathUtils.lerp(camera.rotation.x, pitch, ease);
    ready.current = true;
    if (intro) {
      opening.current += dt;
      const a = T.MathUtils.smootherstep(opening.current, 0, 3.35);
      const angle = (1 - a) * 1.17;
      camera.position.set(
        -24 + Math.sin(angle) * 36,
        12 + (1 - a) * 26,
        -2 + Math.cos(angle) * (16 + (1 - a) * 22),
      );
      camera.lookAt(-24, 0, -2 - (1 - a) * 3);
      if (a >= 1) finishIntro();
    }
  });
  return (
    <group
      ref={rig}
      position={[inside ? 0 : start, 0.09, inside ? 3 : startZ]}
      rotation={[0, inside ? Math.PI : 1.22, 0]}
    >
      {inside ? (
        <AvatarModel
          gender={config.gender}
          hairColor={config.hairColor}
          outfitColor={config.outfitColor}
          pose="walking"
          boarding={boarding}
          sit={sit}
          speed={motion[0]}
        />
      ) : (
        <PlayerRig
          {...config}
          locomotion={mode}
          position={origin}
          rotationY={0}
          speed={motion[0]}
          steeringAngle={motion[1]}
        />
      )}
    </group>
  );
}
export default function App() {
  const [config, setConfig] = useState<PlayerCustomization>({
    gender: "male",
    locomotion: "foot",
    outfitColor: "#ff6037",
    hairColor: "#382720",
  });
  const [view, changeView] = useState(0);
  const [map, showMap] = useState(false);
  const [desk, setDesk] = useState<DeskPhase>("off");
  const [intro, setIntro] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [exhibit, selectExhibit] = useState(0);
  function cycle() {
    changeView((v) => (v + 1) % 3);
  }
  function office() {
    if (panel || edit || fade) return;
    setDesk((v) =>
      v === "off"
        ? "approach"
        : v === "screen"
          ? "seat"
          : v === "seat"
            ? "screen"
            : v,
    );
  }
  function stand() {
    setDesk("leaving");
  }
  const [entry, enterDoor] = useState<Entry | null>(null);
  const [sport, selectSport] = useState(-1);
  const [difficulty, setDifficulty] = useState(1);
  const [running, setRunning] = useState(false);
  const race = useRef(state());
  const [hud, update] = useState(state);
  function startRace() {
    race.current = state();
    update(state());
    setRunning(true);
    sound.action();
  }
  function leaveRace() {
    setRunning(false);
    selectSport(-1);
  }
  function goSport(i: number) {
    travel(0, false, venues[i].x, 30);
    selectSport(i);
  }
  const [room, setRoom] = useState(-1);
  const [spawn, setSpawn] = useState({ x: -24, z: 1, id: 0 });
  const [pos, setPos] = useState([-24, 1]);
  const [fade, setFade] = useState(false);
  const [panel, setPanel] = useState(false);
  const [edit, setEdit] = useState(true);
  const [found, collect] = useState<number[]>([]);
  const sound = usePlaygroundSound();
  const [settings, toggleSettings] = useState(false);
  const [boarding, board] = useState<Ride | null>(null);
  const progress = useRef(0);
  const [station, openStation] = useState(-1);
  const [focus, zoom] = useState(-1);
  const [walkTo, approach] = useState(-1);
  const project =
    room === 3 && pos[1] < 0.7
      ? PROJECTS.findIndex((_, i) => Math.abs(projectX(i) - pos[0]) <= 2.19)
      : -1;
  const venue =
    room < 0 && Math.abs(pos[1] - 30) < 3.7
      ? venues.findIndex((v) => Math.abs(pos[0] - v.x) < 10)
      : -1;
  const facility =
    room < 0
      ? stopsExtra.findIndex(
          (s) => Math.abs(pos[0] - s.x) < 3.8 && Math.abs(pos[1] - s.z) < 2.3,
        )
      : -1;
  function inspect(i: number) {
    if (i < 0) return;
    approach(-1);
    selectExhibit(i);
    zoom(i);
    sound.action();
  }
  function dismiss() {
    setPanel(false);
    zoom(-1);
    approach(-1);
  }
  useEffect(() => {
    if (focus < 0) return;
    const timer = setTimeout(() => setPanel(true), 950);
    return () => clearTimeout(timer);
  }, [focus]);
  function pick(mode: PlayerCustomization["locomotion"]) {
    if (boarding || fade) return;
    openStation(-1);
    if (mode === "foot") {
      setConfig({ ...config, locomotion: mode });
      travel(4);
    } else {
      progress.current = 0;
      board(mode);
    }
  }
  function cabinet(index: number) {
    if (room === 5 && index >= 3) {
      goSport(index - 3);
      return;
    }
    if (!boarding && !fade) {
      openStation(index);
      sound.action();
    }
  }
  const gameIndex = Math.max(0, Math.min(4, Math.round(pos[0] / 3.2) + 2));
  const ride = pos[0] > 1 ? "car" : pos[0] < -1 ? "bicycle" : null;
  function visitStation(i: number) {
    const place = stopsExtra[i];
    travel(0, false, place.x, place.z);
  }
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
  function travel(
    i: number,
    enter = false,
    x = i >= 4 ? stopsExtra[i - 4].x : street[i],
    z = i >= 4 ? stopsExtra[i - 4].z : 1,
  ) {
    if (fade || edit || running) return;
    dismiss();
    toggleSettings(false);
    openStation(-1);
    showMap(false);
    setDesk("off");
    if (enter && !entry && room < 0) {
      const doorZ = i < 4 ? -5.34 : 24.2;
      const local =
        Math.abs(pos[0] - x) < 5 && pos[1] > doorZ && pos[1] - doorZ < 9;
      enterDoor({
        index: i,
        x,
        z: doorZ,
        fromX: local ? pos[0] : x,
        fromZ: local ? pos[1] : z,
        open: 0,
      });
      sound.motion("foot", 0.65);
      return;
    }
    setFade(true);
    sound.action();
    window.setTimeout(() => {
      enterDoor(null);
      board(null);
      progress.current = 0;
      setSpawn({ x, z, id: spawn.id + 1 });
      setPos(enter ? [0, 3] : [x, z]);
      selectExhibit(0);
      setRoom(enter ? i : -1);
      collect([]);
      window.setTimeout(() => setFade(false), 140);
    }, 320);
  }
  function interact() {
    if (boarding || entry) return;
    if (venue >= 0) {
      selectSport(venue);
      return;
    }
    if (room === 4 && !exit) {
      if (ride) pick(ride);
      else cabinet(0);
      return;
    }
    if (room === 5 && !exit) {
      cabinet(gameIndex);
      return;
    }
    if (facility >= 0) {
      travel(facility + 4, true);
      sound.action();
      return;
    }
    if (room === 3 && !exit) {
      inspect(project);
      return;
    }
    if (desk !== "off") {
      stand();
      return;
    }
    if (inside) {
      if (exit) travel(room);
      else setPanel(true);
    } else if (near >= 0) travel(near, true);
  }
  // Handle interactions before movement listeners can trigger a render.
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (intro) {
        if (["Escape", "Space", "Enter"].includes(e.code)) setIntro(false);
        return;
      }
      if (edit && e.code === "Escape") setEdit(false);
      if (entry || boarding || edit || fade || e.repeat) return;
      if (sport >= 0) {
        if (e.code === "Escape") leaveRace();
        return;
      }
      if (station >= 0 || settings) {
        if (e.code === "Escape") {
          openStation(-1);
          toggleSettings(false);
        }
        return;
      }
      if (walkTo >= 0 || focus >= 0) {
        if (e.code === "Escape") dismiss();
        return;
      }
      if (room === 3 && e.code === "KeyP") {
        inspect(project);
        return;
      }
      if (!panel && !inside && e.code === "KeyM") {
        showMap((v) => !v);
        return;
      }
      if (map) {
        if (e.code === "Escape") showMap(false);
        return;
      }
      if (!panel && room === 0 && e.code === "KeyO") {
        office();
        return;
      }
      if (desk !== "off") {
        if (
          e.code === "Escape" ||
          e.code === "KeyE" ||
          [
            "KeyW",
            "KeyA",
            "KeyS",
            "KeyD",
            "ArrowUp",
            "ArrowDown",
            "ArrowRight",
            "ArrowLeft",
          ].includes(e.code)
        )
          stand();
        return;
      }
      if (!panel && e.code === "KeyC") cycle();
      if (e.code === "Escape") {
        if (panel) dismiss();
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
    <main
      data-transition={!!entry || running}
      data-boarding={!!boarding}
      onClickCapture={(e) => {
        if (
          (e.target as Element).closest("button:not(.pad button)") &&
          !settings
        )
          sound.action();
      }}
      className={
        "tour" +
        (intro ? " opening" : "") +
        (inside ? " indoors" : "") +
        (desk !== "off" ? " seated" : "")
      }
    >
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
        {room >= 4 ? (
          <Facility
            garage={room === 4}
            progress={progress}
            choose={(i) =>
              room === 4 ? pick(i === 0 ? "bicycle" : "car") : cabinet(i)
            }
          />
        ) : inside ? (
          <>
            <Gallery
              sit={office}
              i={room}
              read={(index = 0) => {
                if (room === 3) {
                  if (focus < 0) approach(index);
                  return;
                }
                if (desk === "off") {
                  selectExhibit(index);
                  setPanel(true);
                }
              }}
            />
            {room === 0 && <Hunt found={found} />}
          </>
        ) : (
          <District
            racing={running}
            entry={entry}
            station={(i) => travel(i + 4, true)}
            visit={(i) => travel(i, true)}
          />
        )}
        {!inside &&
          venues.map((venue, i) => (
            <group key={venue.x} position={[venue.x, 0, 24]}>
              <Course
                active={running && sport === i}
                swim={i === 0}
                difficulty={difficulty}
                config={config}
                race={race}
                update={update}
              />
            </group>
          ))}
        {entry ? (
          <Arrival
            entry={entry}
            config={config}
            action={() => {
              sound.motion("foot", 0);
              sound.action();
            }}
            finish={() => travel(entry.index, true)}
          />
        ) : (
          !running && (
            <Driver
              boarding={boarding}
              progress={progress}
              depart={() => {
                if (boarding) {
                  setConfig({ ...config, locomotion: boarding });
                  travel(4);
                }
              }}
              focus={focus}
              walkTo={walkTo}
              onArrival={() => inspect(walkTo)}
              motionSound={sound.motion}
              room={room}
              key={spawn.id}
              view={view}
              startZ={spawn.z}
              desk={desk}
              setDesk={setDesk}
              intro={intro}
              finishIntro={() => setIntro(false)}
              paused={
                sport >= 0 ||
                settings ||
                station >= 0 ||
                focus >= 0 ||
                fade ||
                panel ||
                edit ||
                map ||
                desk !== "off"
              }
              start={spawn.x}
              inside={inside}
              controls={controls}
              config={config}
              report={(x, z) => {
                if (x !== pos[0] || z !== pos[1]) setPos([x, z]);
                if (desk === "off" && room === 0 && !panel && !edit && !fade) {
                  const hit = coins.findIndex(
                    ([a, b]) => Math.hypot(x - a, z - b) < 0.88,
                  );
                  if (hit >= 0 && !found.includes(hit)) {
                    collect([...found, hit]);
                    sound.action();
                  }
                }
              }}
            />
          )
        )}
      </Canvas>
      {sport >= 0 &&
        !fade &&
        (running ? (
          <Competition
            swim={sport === 0}
            difficulty={difficulty}
            color={config.outfitColor}
            hud={hud}
            race={race}
            leave={leaveRace}
            retry={startRace}
          />
        ) : (
          <div className="picker station">
            <section role="dialog" aria-label="Difficulty">
              <button
                className="dismiss"
                aria-label="Close"
                onClick={leaveRace}
              >
                <X />
              </button>
              <h1>{sport === 0 ? "50 m freestyle" : "120 m kart race"}</h1>
              <p>
                {sport === 0
                  ? "Alternate A and D to swim."
                  : "Steer with A and D to avoid cones."}{" "}
                You’re in lane 2 against three rivals.
              </p>
              <div className="rides">
                {levels.map((level, i) => (
                  <button
                    key={level}
                    aria-pressed={difficulty === i}
                    onClick={() => setDifficulty(i)}
                  >
                    {level}
                  </button>
                ))}
              </div>
              <button className="go" onClick={startRace}>
                Start race
              </button>
            </section>
          </div>
        ))}
      <header className="dock brand">
        <b>Kehad</b>
        <div>
          {HERO_BIO.name}
          <small>Developer</small>
        </div>
      </header>
      <nav className="dock places">
        {inside ? (
          <button disabled={!!boarding} onClick={() => travel(room)}>
            ← Leave {room >= 4 ? stopsExtra[room - 4].name : stops[room]}
          </button>
        ) : (
          stops.map((s, i) => (
            <button
              key={s}
              className={
                pos[1] < 9 && Math.abs(street[i] - pos[0]) < 8 ? "chosen" : ""
              }
              onClick={() => travel(i)}
            >
              {s}
            </button>
          ))
        )}
      </nav>
      <div className="dock tools">
        <button
          title="C - Switch camera"
          aria-label="Switch camera"
          onClick={cycle}
        >
          <Camera />
          <small>{["Follow", "Close", "Aerial"][view]}</small>
        </button>
        <button
          aria-label="Sound settings"
          aria-expanded={settings}
          onClick={() => toggleSettings(!settings)}
        >
          {sound.movement || sound.actions ? <Volume2 /> : <VolumeX />}
        </button>
      </div>
      {!inside && (
        <>
          <div className="dock vehicles destinations">
            <button onClick={() => visitStation(0)}>
              <Warehouse />
              Garage
            </button>
            <button onClick={() => visitStation(1)}>
              <Gamepad2 />
              Games
            </button>
          </div>
          <div className={map ? "atlas" : ""}>
            <div className="chart dock">
              <button onClick={() => showMap(!map)} aria-label="Toggle map">
                <MapIcon />
                {map ? "Close map" : "Map (M)"}
              </button>
              <svg viewBox="-65 -14 130 59">
                <path
                  d="M-32 0H32V30H-32Z M0 0V35 M-32 12H32 M-51 30H51"
                  stroke="#fff9dc"
                  strokeWidth="3"
                  fill="none"
                />
                {venues.map((v, i) => (
                  <g key={v.x} cursor="pointer" onClick={() => goSport(i)}>
                    <rect
                      x={v.x - 11}
                      y={-10}
                      width={22}
                      height={37}
                      rx={2}
                      fill={i ? "#43566a" : "#168db1"}
                    />
                    {[-6, -2, 2, 6].map((dx) => (
                      <path
                        key={dx}
                        d={"M" + (v.x + dx) + " -8v22"}
                        stroke="#fff"
                        strokeWidth=".5"
                      />
                    ))}
                    <text
                      x={v.x}
                      y={22}
                      fill="white"
                      textAnchor="middle"
                      fontSize="4"
                    >
                      {v.name}
                    </text>
                  </g>
                ))}
                {street.map((x, i) => (
                  <g key={i} onClick={() => travel(i)} cursor="pointer">
                    <rect
                      x={x - (map ? 7.5 : 5)}
                      y={-10}
                      width={map ? 15 : 10}
                      height="7"
                      rx="1"
                      fill="#29394a"
                    />
                    <text
                      x={x}
                      y={-5}
                      fontSize={map ? 2.35 : 4.6}
                      fill="white"
                      textAnchor="middle"
                    >
                      {map ? stops[i] : i + 1}
                    </text>
                  </g>
                ))}
                {stopsExtra.map((h, i) => (
                  <g
                    key={h.name}
                    cursor="pointer"
                    onClick={() => travel(i + 4, true)}
                  >
                    <rect
                      x={map ? (i ? -30 : -14) : h.x - 4}
                      y={18}
                      width={map ? 15 : 7.8}
                      height={6}
                      rx={1}
                      fill={i ? "#8143ad" : "#d45125"}
                    />
                    <text
                      x={map ? (i ? -22.5 : -6.5) : h.x}
                      y={22}
                      textAnchor="middle"
                      fontSize={map ? 2.65 : 2}
                      fill="white"
                    >
                      {map ? h.name : i ? "Games" : "Garage"}
                    </text>
                  </g>
                ))}
                {harbor.map((h, j) => (
                  <g
                    key={h.name}
                    cursor="pointer"
                    onClick={() => travel(0, false, h.x, h.z)}
                  >
                    <rect
                      x={h.x - 11}
                      y={32}
                      width={22}
                      height={6}
                      rx={2}
                      fill="#21596a"
                    />
                    <text
                      x={h.x}
                      y={36}
                      textAnchor="middle"
                      fontSize={3}
                      fill="white"
                    >
                      {h.name}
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
              {map && <p>Select a destination to travel there</p>}
            </div>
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
      {room >= 4 && !exit ? (
        <button className="dock hint" disabled={!!boarding} onClick={interact}>
          {boarding
            ? boarding === "car"
              ? "Getting in…"
              : "Mounting…"
            : room === 5
              ? "E · Play " + games[gameIndex]
              : ride === "car"
                ? "E · Drive car"
                : ride === "bicycle"
                  ? "E · Ride motorcycle"
                  : "E · Choose transport"}
        </button>
      ) : room === 3 && !exit ? (
        <button
          className="dock hint"
          onClick={() => inspect(project)}
          disabled={project < 0 || walkTo >= 0}
        >
          {walkTo >= 0
            ? "Walking to " + PROJECTS[walkTo].title
            : project >= 0
              ? "P · " + PROJECTS[project].title
              : "Walk to a picture · P to view"}
        </button>
      ) : venue >= 0 ? (
        <button className="dock hint" onClick={interact}>
          E · {venues[venue].name} challenge
        </button>
      ) : facility >= 0 ? (
        <button className="dock hint" onClick={interact}>
          E · Enter {stopsExtra[facility].name}
        </button>
      ) : inside || near >= 0 ? (
        <button className="dock hint" onClick={interact}>
          <kbd>E</kbd>
          {desk !== "off"
            ? "Stand up"
            : exit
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
      {room === 0 && (
        <button className="dock office" onClick={office}>
          {desk === "approach"
            ? "Taking a seat…"
            : desk === "leaving"
              ? "Standing up…"
              : desk === "off"
                ? "O / Sit at computer"
                : "O / View screen"}
        </button>
      )}
      {desk === "screen" && <Monitor close={office} />}
      {settings && (
        <div className="dock sound-options">
          <strong>Sound settings</strong>
          <label>
            <input
              type="checkbox"
              checked={sound.movement}
              onChange={() => sound.setMovement(!sound.movement)}
            />{" "}
            Movement
          </label>
          <label>
            <input
              type="checkbox"
              checked={sound.actions}
              onChange={() => sound.setActions(!sound.actions)}
            />{" "}
            Actions
          </label>
          <button onClick={() => toggleSettings(false)}>Done</button>
        </div>
      )}
      {station >= 0 && (
        <Station
          sport={goSport}
          initial={station}
          garage={room === 4}
          close={() => openStation(-1)}
          pick={pick}
        />
      )}
      {panel && (
        <div className={"reader room-" + room}>
          <section>
            <button className="close" aria-label="Close" onClick={dismiss}>
              <X />
            </button>
            <Page initial={exhibit} onExit={dismiss} />
          </section>
        </div>
      )}
      {intro && (
        <div className="arrival">
          <strong>Kehad</strong>
          <button onClick={() => setIntro(false)}>Skip intro →</button>
        </div>
      )}
      {edit && !intro && (
        <Explorer
          config={config}
          close={() => setEdit(false)}
          save={(c) => {
            setConfig(c);
            setEdit(false);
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
