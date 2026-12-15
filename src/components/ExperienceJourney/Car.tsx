import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

interface CarProps {
  position: THREE.Vector3;
  rotationY: number;
  speed: number;
  steeringAngle?: number;
  isIgnited?: boolean;
}

/* ------------------------------------------------------------------ */
/* Dimensions (world units)                                            */
/* ------------------------------------------------------------------ */
const WHEELBASE = 2.1;
const TRACK = 1.76;
const WHEEL_R = 0.36;
const FRONT_Z = 1.05;
const REAR_Z = -1.05;
const SPEED_TO_MPS = 45; // same scale as your original (speed * 45 = units / second)
const SMOKE_COUNT = 90;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const tmpV = new THREE.Vector3();

/* ------------------------------------------------------------------ */
/* Geometry helpers                                                    */
/* ------------------------------------------------------------------ */
function extrudeProfile(
  shape: THREE.Shape,
  width: number,
  bevelT: number,
  bevelS: number
): THREE.BufferGeometry {
  const depth = width - bevelT * 2;
  let g: THREE.BufferGeometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevelT,
    bevelSize: bevelS,
    bevelSegments: 5,
    curveSegments: 28,
  });
  g.translate(0, 0, -depth / 2); // centre on X axis after rotation
  g.rotateY(-Math.PI / 2); // profile x -> world +Z (forward)
  g = toCreasedNormals(g, Math.PI / 3.2);
  return g;
}

function roundedSlab(w: number, h: number, d: number, r: number): THREE.BufferGeometry {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 8 });
  g.translate(0, 0, -d / 2);
  return g;
}

/** Position / rotation for a flat plane lying on a straight (z,y) slope, offset outward. */
function slopePlane(p0: [number, number], p1: [number, number], offset: number) {
  const dz = p1[0] - p0[0];
  const dy = p1[1] - p0[1];
  const len = Math.hypot(dz, dy);
  let nz = -dy / len;
  let ny = dz / len;
  if (ny < 0) {
    nz = -nz;
    ny = -ny;
  }
  return {
    len,
    rotX: Math.atan2(-ny, nz),
    pos: [0, (p0[1] + p1[1]) / 2 + ny * offset, (p0[0] + p1[0]) / 2 + nz * offset] as [
      number,
      number,
      number
    ],
  };
}

/** Ackermann steering: inner wheel turns more than the outer wheel. */
function ackermann(delta: number) {
  const a = Math.abs(delta);
  if (a < 1e-4) return { inner: 0, outer: 0 };
  const R = WHEELBASE / Math.tan(a);
  const inner = Math.min(Math.atan(WHEELBASE / Math.max(R - TRACK / 2, 0.2)), 1.0);
  const outer = Math.atan(WHEELBASE / (R + TRACK / 2));
  return { inner, outer };
}

/* ------------------------------------------------------------------ */
/* Car                                                                 */
/* ------------------------------------------------------------------ */
export const Car: React.FC<CarProps> = ({
  position,
  rotationY,
  speed,
  steeringAngle = 0,
  isIgnited = true,
}) => {
  const carGroupRef = useRef<THREE.Group>(null);
  const chassisRef = useRef<THREE.Group>(null);

  const flSteer = useRef<THREE.Group>(null);
  const frSteer = useRef<THREE.Group>(null);
  const flSpin = useRef<THREE.Group>(null);
  const frSpin = useRef<THREE.Group>(null);
  const rlSpin = useRef<THREE.Group>(null);
  const rrSpin = useRef<THREE.Group>(null);

  const spotL = useRef<THREE.SpotLight>(null);
  const spotR = useRef<THREE.SpotLight>(null);
  const spotTarget = useRef<THREE.Object3D>(null);
  const tailLight = useRef<THREE.PointLight>(null);

  /* ----- dynamic state (springs, filtered accel, etc.) ----- */
  const st = useRef({
    pitch: 0, pitchV: 0,
    roll: 0, rollV: 0,
    heave: 0, heaveV: 0,
    prevSpeed: speed,
    accel: 0,
    steer: steeringAngle,
    wheelRot: 0,
    brake: 0,
    emit: 0,
    cursor: 0,
    side: 0,
    t: 0,
  });

  /* ----- materials ----- */
  const mats = useMemo(() => {
    const paint = new THREE.MeshPhysicalMaterial({
      color: '#0b8fd6',
      metalness: 0.55,
      roughness: 0.32,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.2,
    });
    const paintDark = paint.clone();
    paintDark.color = new THREE.Color('#0a6fa8');
    const glass = new THREE.MeshPhysicalMaterial({
      color: '#06101d',
      metalness: 0.2,
      roughness: 0.04,
      clearcoat: 1,
      envMapIntensity: 1.6,
      side: THREE.DoubleSide,
    });
    const plastic = new THREE.MeshStandardMaterial({ color: '#0b0f17', roughness: 0.65, metalness: 0.2 });
    const carbon = new THREE.MeshStandardMaterial({ color: '#12161f', roughness: 0.35, metalness: 0.6 });
    const rubber = new THREE.MeshStandardMaterial({ color: '#101114', roughness: 0.95 });
    const rim = new THREE.MeshStandardMaterial({ color: '#c3ccd6', metalness: 1, roughness: 0.22 });
    const disc = new THREE.MeshStandardMaterial({ color: '#6b7280', metalness: 0.9, roughness: 0.4 });
    const caliper = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.4, metalness: 0.3 });
    const chrome = new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 1, roughness: 0.15 });
    const plate = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.5 });
    const head = new THREE.MeshStandardMaterial({
      color: '#e0f2fe', emissive: '#7dd3fc', emissiveIntensity: 2, toneMapped: false,
    });
    const lens = new THREE.MeshPhysicalMaterial({
      color: '#cbd5e1', roughness: 0.05, metalness: 0.1, clearcoat: 1, transparent: true, opacity: 0.55,
    });
    const tail = new THREE.MeshStandardMaterial({
      color: '#7f1d1d', emissive: '#ef4444', emissiveIntensity: 2, toneMapped: false,
    });
    return { paint, paintDark, glass, plastic, carbon, rubber, rim, disc, caliper, chrome, plate, head, lens, tail };
  }, []);

  /* ----- body geometry ----- */
  const geo = useMemo(() => {
    // Lower body (side profile: x = forward, y = up)
    const body = new THREE.Shape();
    body.moveTo(-1.86, 0.3);
    body.lineTo(-1.88, 0.58);
    body.quadraticCurveTo(-1.86, 0.76, -1.62, 0.79);
    body.lineTo(-1.0, 0.82);
    body.lineTo(0.55, 0.84);
    body.bezierCurveTo(1.15, 0.84, 1.55, 0.72, 1.76, 0.58);
    body.quadraticCurveTo(1.88, 0.5, 1.86, 0.38);
    body.lineTo(1.84, 0.3);
    body.closePath();
    const bodyGeo = extrudeProfile(body, 1.8, 0.12, 0.05);

    // Cabin (painted greenhouse)
    const cab = new THREE.Shape();
    cab.moveTo(-1.3, 0.82);
    cab.lineTo(-0.55, 1.225);
    cab.quadraticCurveTo(-0.45, 1.245, -0.3, 1.245);
    cab.lineTo(0.2, 1.245);
    cab.quadraticCurveTo(0.27, 1.245, 0.3, 1.23);
    cab.lineTo(1.0, 0.84);
    cab.closePath();
    const cabinGeo = extrudeProfile(cab, 1.5, 0.1, 0.04);

    // Side window
    const win = new THREE.Shape();
    win.moveTo(-1.08, 0.9);
    win.lineTo(0.78, 0.9);
    win.quadraticCurveTo(0.6, 1.05, 0.33, 1.18);
    win.lineTo(-0.42, 1.18);
    win.quadraticCurveTo(-0.7, 1.1, -1.08, 0.9);
    const winGeo = new THREE.ShapeGeometry(win, 16);
    winGeo.rotateY(-Math.PI / 2);

    const windshield = slopePlane([1.0, 0.84], [0.3, 1.23], 0.05);
    const rearGlass = slopePlane([-1.3, 0.82], [-0.55, 1.225], 0.05);

    return {
      bodyGeo,
      cabinGeo,
      winGeo,
      windshield,
      rearGlass,
      lightGeo: roundedSlab(0.46, 0.13, 0.05, 0.04),
      drlGeo: roundedSlab(0.4, 0.03, 0.03, 0.012),
      tailGeo: roundedSlab(0.62, 0.1, 0.05, 0.035),
    };
  }, []);

  /* ----- world-space exhaust smoke ----- */
  const smoke = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(SMOKE_COUNT * 3);
    for (let i = 0; i < SMOKE_COUNT; i++) pos[i * 3 + 1] = -100;
    const col = new Float32Array(SMOKE_COUNT * 3);
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return {
      geo: g,
      pos,
      col,
      vel: new Float32Array(SMOKE_COUNT * 3),
      life: new Float32Array(SMOKE_COUNT),
    };
  }, []);

  useLayoutEffect(() => {
    [spotL.current, spotR.current].forEach((l) => {
      if (l && spotTarget.current) l.target = spotTarget.current;
    });
  }, []);

  /* ------------------------------------------------------------------ */
  /* Per-frame simulation                                                */
  /* ------------------------------------------------------------------ */
  useFrame((state, rawDelta) => {
    const group = carGroupRef.current;
    if (!group) return;
    const dt = Math.min(rawDelta, 1 / 30);
    if (dt <= 0) return;
    const s = st.current;
    s.t += dt;

    group.position.copy(position);
    group.rotation.y = rotationY;
    group.updateMatrixWorld(true);

    const mps = speed * SPEED_TO_MPS; // units per second (signed)

    // --- filtered longitudinal acceleration ---
    const rawAccel = clamp(((speed - s.prevSpeed) / dt) * SPEED_TO_MPS, -45, 45);
    s.prevSpeed = speed;
    s.accel += (rawAccel - s.accel) * (1 - Math.exp(-dt * 8));

    // --- smoothed steering (steering wheel has inertia) ---
    s.steer += (steeringAngle - s.steer) * (1 - Math.exp(-dt * 12));

    // --- lateral acceleration from bicycle model ---
    const lateral = (mps * mps * Math.tan(s.steer)) / WHEELBASE;

    // --- body dynamics: spring-damper per axis ---
    // Accelerating lifts the nose (negative pitch), braking dives it.
    const pitchT = clamp(-s.accel * 0.0035, -0.06, 0.06) + clamp(Math.abs(mps) * 0.0005, 0, 0.01);
    const rollT = clamp(lateral * 0.0016, -0.08, 0.08); // leans to the outside of the turn
    const roadAmp = Math.min(Math.abs(mps), 15) * 0.0007;
    const heaveT =
      (Math.sin(s.t * 17.3) * 0.6 + Math.sin(s.t * 29.1 + 1.3) * 0.4) * roadAmp -
      Math.abs(s.accel) * 0.0008;

    let a = 70 * (pitchT - s.pitch) - 9 * s.pitchV;
    s.pitchV += a * dt; s.pitch += s.pitchV * dt;
    a = 80 * (rollT - s.roll) - 10 * s.rollV;
    s.rollV += a * dt; s.roll += s.rollV * dt;
    a = 140 * (heaveT - s.heave) - 15 * s.heaveV;
    s.heaveV += a * dt; s.heave += s.heaveV * dt;

    const engineShake = isIgnited
      ? Math.sin(s.t * 58) * 0.0012 + Math.sin(s.t * 37) * 0.0008 * (Math.abs(mps) < 0.3 ? 1.6 : 0.6)
      : 0;

    if (chassisRef.current) {
      chassisRef.current.rotation.set(s.pitch, 0, s.roll);
      chassisRef.current.position.y = s.heave + engineShake;
    }

    // --- wheels: real distance travelled -> rotation ---
    s.wheelRot += (mps * dt) / WHEEL_R;
    [flSpin, frSpin, rlSpin, rrSpin].forEach((r) => {
      if (r.current) r.current.rotation.x = s.wheelRot;
    });

    // --- Ackermann steering ---
    const { inner, outer } = ackermann(s.steer);
    const sign = Math.sign(s.steer);
    // positive steer turns toward +X, so the +X (right) wheel is the inner one
    if (flSteer.current) flSteer.current.rotation.y = sign * (sign > 0 ? outer : inner);
    if (frSteer.current) frSteer.current.rotation.y = sign * (sign > 0 ? inner : outer);

    // --- lights ---
    s.brake += ((s.accel < -3 ? 1 : 0) - s.brake) * (1 - Math.exp(-dt * 18));
    mats.tail.emissiveIntensity = isIgnited ? 1.6 + s.brake * 4 : 0.2;
    mats.head.emissiveIntensity = isIgnited ? 2.2 : 0.2;

    const beamTarget = isIgnited ? (Math.abs(mps) > 0.5 ? 20 : 13) : 0;
    [spotL.current, spotR.current].forEach((l) => {
      if (l) l.intensity += (beamTarget - l.intensity) * (1 - Math.exp(-dt * 6));
    });
    if (tailLight.current) tailLight.current.intensity = isIgnited ? 1.2 + s.brake * 3 : 0;

    // --- exhaust smoke (world space, trails behind the car) ---
    const throttle = clamp(Math.abs(s.accel) * 3 + Math.abs(mps) * 1.2, 0, 60);
    const rate = isIgnited ? 8 + throttle : 0;
    s.emit += dt * rate;
    const fwdX = Math.sin(rotationY);
    const fwdZ = Math.cos(rotationY);

    while (s.emit >= 1) {
      s.emit -= 1;
      const i = s.cursor;
      s.cursor = (s.cursor + 1) % SMOKE_COUNT;
      s.side = s.side === 0 ? 1 : 0;
      tmpV.set(s.side ? 0.45 : -0.45, 0.33, -2.02).applyMatrix4(group.matrixWorld);
      smoke.pos[i * 3] = tmpV.x;
      smoke.pos[i * 3 + 1] = tmpV.y;
      smoke.pos[i * 3 + 2] = tmpV.z;
      const eject = -(1.2 + Math.random() * 1.2) - Math.abs(s.accel) * 0.05;
      smoke.vel[i * 3] = fwdX * (mps + eject) + (Math.random() - 0.5) * 0.5;
      smoke.vel[i * 3 + 1] = 0.25 + Math.random() * 0.4;
      smoke.vel[i * 3 + 2] = fwdZ * (mps + eject) + (Math.random() - 0.5) * 0.5;
      smoke.life[i] = 1;
    }

    for (let i = 0; i < SMOKE_COUNT; i++) {
      const l = smoke.life[i];
      if (l <= 0) {
        smoke.col[i * 3] = smoke.col[i * 3 + 1] = smoke.col[i * 3 + 2] = 0;
        continue;
      }
      const drag = 1 - 1.8 * dt;
      smoke.vel[i * 3] *= drag;
      smoke.vel[i * 3 + 2] *= drag;
      smoke.vel[i * 3 + 1] += 0.5 * dt; // buoyancy
      smoke.pos[i * 3] += smoke.vel[i * 3] * dt;
      smoke.pos[i * 3 + 1] += smoke.vel[i * 3 + 1] * dt;
      smoke.pos[i * 3 + 2] += smoke.vel[i * 3 + 2] * dt;
      smoke.life[i] = l - dt * 1.1;
      const f = Math.max(smoke.life[i], 0);
      const k = f * f * 0.55;
      smoke.col[i * 3] = 0.55 * k;
      smoke.col[i * 3 + 1] = 0.7 * k;
      smoke.col[i * 3 + 2] = 0.85 * k;
    }
    (smoke.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (smoke.geo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
  });

  /* ------------------------------------------------------------------ */
  /* Render                                                              */
  /* ------------------------------------------------------------------ */
  const { windshield, rearGlass } = geo;

  return (
    <>
      <group ref={carGroupRef}>
        {/* ================= Sprung body ================= */}
        <group ref={chassisRef}>
          {/* Lower body + cabin */}
          <mesh geometry={geo.bodyGeo} material={mats.paint} castShadow receiveShadow />
          <mesh geometry={geo.cabinGeo} material={mats.paint} castShadow />

          {/* Glass */}
          <mesh geometry={geo.winGeo} material={mats.glass} position={[0.752, 0, 0]} />
          <mesh geometry={geo.winGeo} material={mats.glass} position={[-0.752, 0, 0]} />
          <mesh position={windshield.pos} rotation={[windshield.rotX, 0, 0]} material={mats.glass}>
            <planeGeometry args={[1.3, windshield.len * 0.88]} />
          </mesh>
          <mesh position={rearGlass.pos} rotation={[rearGlass.rotX, 0, 0]} material={mats.glass}>
            <planeGeometry args={[1.2, rearGlass.len * 0.82]} />
          </mesh>

          {/* Side skirts, door shut lines, handles */}
          {[-1, 1].map((sx) => (
            <group key={sx}>
              <mesh position={[sx * 0.9, 0.33, 0]} material={mats.carbon}>
                <boxGeometry args={[0.05, 0.07, 1.7]} />
              </mesh>
              <mesh position={[sx * 0.915, 0.58, 0.62]} material={mats.plastic}>
                <boxGeometry args={[0.01, 0.4, 0.012]} />
              </mesh>
              <mesh position={[sx * 0.915, 0.58, -0.62]} material={mats.plastic}>
                <boxGeometry args={[0.01, 0.4, 0.012]} />
              </mesh>
              <mesh position={[sx * 0.918, 0.72, -0.35]} material={mats.chrome}>
                <boxGeometry args={[0.015, 0.025, 0.16]} />
              </mesh>
              {/* Mirrors */}
              <group position={[sx * 0.88, 0.99, 0.62]}>
                <mesh material={mats.paint} castShadow>
                  <boxGeometry args={[0.16, 0.1, 0.12]} />
                </mesh>
                <mesh position={[sx * 0.0, 0, -0.065]} material={mats.glass}>
                  <boxGeometry args={[0.13, 0.08, 0.01]} />
                </mesh>
              </group>
            </group>
          ))}

          {/* Hood vents */}
          {[-0.3, 0.3].map((x) => (
            <mesh key={x} position={[x, 0.86, 1.0]} material={mats.carbon} rotation={[0.18, 0, 0]}>
              <boxGeometry args={[0.38, 0.015, 0.4]} />
            </mesh>
          ))}

          {/* ----- Front end ----- */}
          <mesh position={[0, 0.42, 1.9]} material={mats.plastic} rotation={[0.08, 0, 0]}>
            <boxGeometry args={[0.9, 0.12, 0.03]} />
          </mesh>
          <mesh position={[0, 0.36, 1.9]} material={mats.chrome}>
            <boxGeometry args={[0.92, 0.012, 0.035]} />
          </mesh>
          <mesh position={[0, 0.34, 1.89]} material={mats.plastic}>
            <boxGeometry args={[1.4, 0.1, 0.04]} />
          </mesh>
          {/* splitter */}
          <mesh position={[0, 0.27, 1.82]} material={mats.carbon} castShadow>
            <boxGeometry args={[1.76, 0.035, 0.34]} />
          </mesh>
          {/* plate */}
          <mesh position={[0, 0.48, 1.915]} material={mats.plate}>
            <boxGeometry args={[0.36, 0.1, 0.012]} />
          </mesh>

          {/* Headlights */}
          {[-1, 1].map((sx) => (
            <group key={sx}>
              <mesh
                geometry={geo.lightGeo}
                material={mats.lens}
                position={[sx * 0.64, 0.6, 1.8]}
                rotation={[0.72, 0, 0]}
              />
              <mesh
                geometry={geo.drlGeo}
                material={mats.head}
                position={[sx * 0.64, 0.605, 1.806]}
                rotation={[0.72, 0, 0]}
              />
              <mesh position={[sx * 0.62, 0.62, 1.79]} material={mats.head} rotation={[0.72, 0, 0]}>
                <circleGeometry args={[0.035, 14]} />
              </mesh>
            </group>
          ))}

          <spotLight
            ref={spotL}
            position={[-0.62, 0.6, 1.9]}
            color="#bae6fd"
            intensity={isIgnited ? 14 : 0}
            distance={36}
            angle={0.42}
            penumbra={0.7}
            decay={1.6}
          />
          <spotLight
            ref={spotR}
            position={[0.62, 0.6, 1.9]}
            color="#bae6fd"
            intensity={isIgnited ? 14 : 0}
            distance={36}
            angle={0.42}
            penumbra={0.7}
            decay={1.6}
          />
          <object3D ref={spotTarget} position={[0, -0.4, 16]} />

          {/* ----- Rear end ----- */}
          <mesh geometry={geo.tailGeo} material={mats.tail} position={[-0.58, 0.55, -1.93]} />
          <mesh geometry={geo.tailGeo} material={mats.tail} position={[0.58, 0.55, -1.93]} />
          <mesh position={[0, 0.56, -1.935]} material={mats.tail}>
            <boxGeometry args={[0.55, 0.035, 0.03]} />
          </mesh>
          <pointLight ref={tailLight} position={[0, 0.55, -2.2]} color="#ef4444" intensity={1.2} distance={5} />
          <mesh position={[0, 0.42, -1.93]} material={mats.plate}>
            <boxGeometry args={[0.4, 0.11, 0.012]} />
          </mesh>

          {/* Diffuser & exhausts */}
          <mesh position={[0, 0.3, -1.83]} material={mats.carbon}>
            <boxGeometry args={[1.3, 0.1, 0.3]} />
          </mesh>
          {[-0.45, 0.45].map((x) => (
            <group key={x} position={[x, 0.33, -1.95]} rotation={[Math.PI / 2, 0, 0]}>
              <mesh material={mats.chrome}>
                <cylinderGeometry args={[0.065, 0.065, 0.18, 20]} />
              </mesh>
              <mesh position={[0, -0.091, 0]} material={mats.plastic}>
                <cylinderGeometry args={[0.05, 0.05, 0.01, 16]} />
              </mesh>
            </group>
          ))}

          {/* Ducktail spoiler */}
          <mesh position={[0, 0.86, -1.72]} rotation={[-0.12, 0, 0]} material={mats.paintDark} castShadow>
            <boxGeometry args={[1.62, 0.035, 0.3]} />
          </mesh>

          {/* Underglow */}
          <pointLight position={[0, 0.1, 0]} color="#38bdf8" intensity={isIgnited ? 1.6 : 0} distance={3} />
        </group>

        {/* ================= Unsprung: wheels ================= */}
        <WheelAssembly side={-1} z={FRONT_Z} steerRef={flSteer} spinRef={flSpin} mats={mats} />
        <WheelAssembly side={1} z={FRONT_Z} steerRef={frSteer} spinRef={frSpin} mats={mats} />
        <WheelAssembly side={-1} z={REAR_Z} spinRef={rlSpin} mats={mats} />
        <WheelAssembly side={1} z={REAR_Z} spinRef={rrSpin} mats={mats} />

        {/* Wheel arch liners + flares (static with body) */}
        {[FRONT_Z, REAR_Z].map((z) =>
          [-1, 1].map((sx) => (
            <group key={`${z}-${sx}`} position={[sx * 0.905, WHEEL_R, z]}>
              <mesh rotation={[0, sx * Math.PI / 2, 0]} material={mats.plastic}>
                <circleGeometry args={[0.43, 28]} />
              </mesh>
              <mesh rotation={[0, Math.PI / 2, 0]} material={mats.paintDark} position={[sx * 0.04, 0, 0]}>
                <torusGeometry args={[0.435, 0.04, 8, 28, Math.PI]} />
              </mesh>
            </group>
          ))
        )}
      </group>

      {/* ================= Exhaust smoke (world space) ================= */}
      <points geometry={smoke.geo} frustumCulled={false}>
        <pointsMaterial
          size={0.22}
          vertexColors
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Wheel                                                               */
/* ------------------------------------------------------------------ */
type Mats = Record<string, THREE.Material>

interface WheelProps {
  side: 1 | -1;
  z: number;
  spinRef: React.RefObject<THREE.Group>;
  steerRef?: React.RefObject<THREE.Group>;
  mats: Mats;
}

function WheelAssembly({ side, z, spinRef, steerRef, mats }: WheelProps) {
  const spokes = [0, 1, 2, 3, 4, 5, 6];
  return (
    <group ref={steerRef} position={[side * (TRACK / 2), WHEEL_R, z]}>
      {/* Brake caliper (doesn't spin) */}
      <mesh position={[-side * 0.06, 0.13, -0.04]} material={mats.caliper}>
        <boxGeometry args={[0.07, 0.12, 0.15]} />
      </mesh>

      <group ref={spinRef}>
        {/* local +Y points outward */}
        <group rotation={[0, 0, side > 0 ? -Math.PI / 2 : Math.PI / 2]}>
          {/* Tire */}
          <mesh material={mats.rubber} castShadow>
            <cylinderGeometry args={[WHEEL_R, WHEEL_R, 0.26, 40]} />
          </mesh>
          {/* Sidewall lip */}
          <mesh position={[0, 0.131, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.rubber}>
            <torusGeometry args={[0.3, 0.035, 8, 40]} />
          </mesh>
          {/* Rim barrel */}
          <mesh material={mats.rim}>
            <cylinderGeometry args={[0.255, 0.255, 0.27, 36]} />
          </mesh>
          <mesh position={[0, 0.135, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.rim}>
            <torusGeometry args={[0.255, 0.014, 8, 36]} />
          </mesh>
          {/* Dark recess so the spokes read */}
          <mesh position={[0, 0.1, 0]} material={mats.plastic}>
            <cylinderGeometry args={[0.235, 0.235, 0.02, 28]} />
          </mesh>
          {/* Spokes */}
          {spokes.map((i) => (
            <group
              key={i}
              rotation={[0, (i * Math.PI * 2) / spokes.length, 0]}
              position={[0, 0.118, 0]}
            >
              <mesh position={[0, 0, 0.13]} material={mats.rim}>
                <boxGeometry args={[0.05, 0.03, 0.2]} />
              </mesh>
            </group>
          ))}
          {/* Hub cap */}
          <mesh position={[0, 0.13, 0]} material={mats.chrome}>
            <cylinderGeometry args={[0.065, 0.065, 0.03, 18]} />
          </mesh>
          {/* Brake disc (inboard) */}
          <mesh position={[0, -0.06, 0]} material={mats.disc}>
            <cylinderGeometry args={[0.2, 0.2, 0.025, 28]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

