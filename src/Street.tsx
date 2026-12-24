import { memo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Group, MathUtils, Vector3 } from "three";
import { AvatarModel } from "./components/Characters/AvatarModel";
import type { PlayerCustomization } from "./types/testsprite";

export type Entry = {
  index: number;
  x: number;
  z: number;
  fromX: number;
  fromZ: number;
  open: number;
};
const smooth = MathUtils.smoothstep;
function block(
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: string,
) {
  return (
    <mesh castShadow position={[x, y, z]}>
      <boxGeometry args={[w, h, d]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
export function Door({
  entry,
  garage = false,
}: {
  entry?: Entry;
  garage?: boolean;
}) {
  const left = useRef<Group>(null!),
    right = useRef<Group>(null!);
  useFrame(() => {
    const amount = entry?.open ?? 0;
    if (garage) {
      left.current.scale.y = 1 - 0.97 * amount;
      return;
    }
    left.current.position.x = -amount * 0.98;
    right.current.position.x = amount * 0.98;
  });
  return (
    <group>
      {block(0, 1.52, 0, garage ? 5.9 : 2.38, 3.04, 0.12, "#101a2c")}
      {garage ? (
        <group ref={left} position={[0, 3.04, 0.1]}>
          {Array.from({ length: 8 }, (_, i) => (
            <group key={i}>
              {block(0, -0.19 - i * 0.38, 0, 5.76, 0.365, 0.13, "#8495a7")}
            </group>
          ))}
        </group>
      ) : (
        [-1, 1].map((a) => (
          <group key={a} ref={a < 0 ? left : right}>
            {block(a * 0.54, 1.5, 0.13, 1.06, 2.98, 0.12, "#245775")}
            {block(a * 0.54, 2.08, 0.2, 0.84, 1.35, 0.04, "#86ced9")}
            {block(a * 0.17, 1.16, 0.24, 0.09, 0.38, 0.12, "#ffd978")}
          </group>
        ))
      )}
    </group>
  );
}
export function Arrival({
  entry,
  config,
  finish,
  action,
}: {
  entry: Entry;
  config: PlayerCustomization;
  finish: () => void;
  action: () => void;
}) {
  const elapsed = useRef(0),
    reach = useRef(0),
    body = useRef<Group>(null!);
  const [speed, set] = useState(0.49);
  const dx = entry.x + 0.14 - entry.fromX,
    dz = entry.z + 0.79 - entry.fromZ;
  const duration = Math.max(0.24, Math.hypot(dx, dz) / 3.7);
  useFrame(({ camera, size }, delta) => {
    const dt = Math.min(delta, 0.07);
    const t = (elapsed.current += dt) - duration;
    const walk = Math.min(1, elapsed.current / duration);
    const through = smooth(t, 0.78, 1.68);
    body.current.visible = through < 0.5;
    const b = body.current;
    b.position.set(
      entry.fromX + dx * walk,
      0.09,
      entry.fromZ + dz * walk - through * 1.65,
    );
    const yaw = Math.atan2(dx, dz);
    b.rotation.y =
      yaw +
      Math.atan2(Math.sin(Math.PI - yaw), Math.cos(Math.PI - yaw)) *
        smooth(t, -0.22, 0.24);
    reach.current = smooth(t, -0.06, 0.24) * (1 - smooth(t, 0.37, 0.72));
    entry.open = smooth(t, 0.26, 0.94) * (1 - smooth(t, 1.7, 2.36));
    if (t >= 0.26 && t - dt < 0.26) action();
    const gait = t < 0 ? 0.49 : t > 0.8 && t < 1.6 ? 0.38 : 0;
    if (speed !== gait) set(gait);
    const k = 1 - Math.exp(-dt * 5);
    camera.position.lerp(
      new Vector3(
        entry.x + 1.45,
        2.73,
        entry.z + Math.max(6.6, (5 * size.height) / size.width),
      ),
      k,
    );
    camera.rotation.order = "YXZ";
    camera.rotation.y = MathUtils.lerp(camera.rotation.y, 0.21, k);
    camera.rotation.x = MathUtils.lerp(camera.rotation.x, -0.21, k);
    if (t >= 2.46 && t - dt < 2.46) finish();
  });
  return (
    <group ref={body}>
      <AvatarModel {...config} speed={speed} pose="walking" reach={reach} />
    </group>
  );
}

function Neighbor({
  x,
  z,
  yaw,
  shirt,
  walk = 0,
  play = false,
}: {
  x: number;
  z: number;
  yaw: number;
  shirt: string;
  walk?: number;
  play?: boolean;
}) {
  const body = useRef<Group>(null!),
    arms = useRef<Group>(null!),
    legs = useRef<Group>(null!);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + x;
    const step = Math.sin(t * 7);
    const b = body.current;
    b.position.y =
      0.09 +
      (walk
        ? 0.045 * Math.abs(step)
        : play
          ? 0.12 * Math.abs(Math.sin(3 * t))
          : 0);
    if (walk) {
      b.position.x = x + walk * Math.sin(t * 0.32);
      b.rotation.y = Math.cos(t * 0.32) > 0 ? Math.PI / 2 : -Math.PI / 2;
    } else b.rotation.y = yaw + 0.12 * Math.sin(t * 2);
    arms.current.children.forEach((a, i) => {
      a.rotation.x = walk
        ? (i ? 1 : -1) * step * 0.58
        : -0.45 - (i ? 0.55 : 0.23) * Math.sin(t * 3) - (play ? 0.85 : 0.3);
    });
    legs.current.children.forEach(
      (l, i) => (l.rotation.x = walk ? (i ? -1 : 1) * step * 0.54 : 0),
    );
  });
  const skin = x % 2 ? "#965334" : "#d99463";
  return (
    <group
      position={[x, 0.09, z]}
      ref={body}
      rotation={[0, yaw, 0]}
      scale={play ? 0.78 : 1}
    >
      {block(0, 1, 0, 0.49, 0.62, 0.33, shirt)}
      {block(0, 1.57, 0, 0.42, 0.45, 0.4, skin)}
      {block(0, 1.81, -0.04, 0.48, 0.18, 0.47, "#392336")}
      {[-1, 1].map((a) => (
        <group key={a}>
          {block(0.1 * a, 1.58, 0.21, 0.05, 0.05, 0.02, "#192731")}
        </group>
      ))}
      <group ref={arms}>
        {[-1, 1].map((a) => (
          <group key={a} position={[a * 0.32, 1.24, 0]}>
            {block(0, -0.14, 0, 0.15, 0.29, 0.22, shirt)}
            {block(0, -0.4, 0, 0.14, 0.3, 0.16, skin)}
          </group>
        ))}
      </group>
      <group ref={legs}>
        {[-1, 1].map((a) => (
          <group key={a} position={[a * 0.135, 0.72, 0]}>
            {block(0, -0.31, 0, 0.22, 0.64, 0.26, "#263653")}
            {block(0, -0.65, 0.05, 0.22, 0.12, 0.36, "#fff3cb")}
          </group>
        ))}
      </group>
    </group>
  );
}
function Vendor({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <Neighbor x={0} z={-0.83} shirt="#ff663c" yaw={0} />
      <Neighbor x={1} z={1.24} shirt="#894bb4" yaw={3.4} />
      {block(0, 0.47, 0, 3, 0.9, 0.95, "#ae6438")}
      {[-1, 1].map((a) => (
        <group key={a}>
          {block(a * 1.41, 1.56, 0, 0.1, 2, 0.1, "#694330")}
        </group>
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <group key={i} position={[(i - 4) * 0.36, 0, 0]}>
          {block(0, 2.53, 0, 0.36, 0.25, 2.5, i % 2 ? "#f05536" : "#fff2c8")}
          {[-1, 1].map((a) => (
            <mesh key={a} position={[0, 1.06, 0.19 * a]}>
              <dodecahedronGeometry args={[0.19]} />
              <meshStandardMaterial
                color={["#ec3738", "#ffbe19", "#80c33a"][Math.floor(i / 3)]}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
export const Street = memo(function Street() {
  const ball = useRef<Group>(null!);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 1.8;
    ball.current.position.set(
      15 + 1.8 * Math.sin(t),
      1 + 1.35 * Math.cos(t) ** 2,
      6,
    );
  });
  return (
    <>
      <Neighbor x={-19} z={4.9} yaw={1.2} shirt="#fa8852" />
      <Neighbor x={-17.5} z={5.3} yaw={-1.9} shirt="#4e67be" />
      <Neighbor x={-18} z={6.5} yaw={3.4} shirt="#fff0bb" />
      <Neighbor x={13} z={6} yaw={1.57} shirt="#28a7ca" play />
      <Neighbor x={17} z={6} yaw={-1.57} shirt="#f24938" play />
      <group ref={ball}>
        <mesh>
          <icosahedronGeometry args={[0.25, 1]} />
          <meshStandardMaterial color="#ff8422" />
        </mesh>
      </group>
      <Neighbor x={-15} z={-3.42} yaw={0} walk={8} shirt="#19b49d" />
      <Neighbor x={17} z={-3.42} yaw={0} walk={9} shirt="#fc6875" />
      <Neighbor x={10} z={15.9} yaw={0} walk={8} shirt="#637cca" />
      <Vendor x={-28.2} z={-3.58} />
      <Vendor x={-11} z={15.96} />
      <Vendor x={4} z={6} />
    </>
  );
});
