import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { AvatarModel } from "./AvatarModel";
import { AvatarGender } from "../../types/testsprite";

interface MotorcycleProps {
  parked?: boolean;
  gender: AvatarGender;
  position: THREE.Vector3;
  rotationY: number;
  speed: number;
  steeringAngle?: number;
  isIgnited?: boolean;
  outfitColor?: string;
  hairColor?: string;
}

const WHEEL_RADIUS = 0.35;
const SPEED_SCALE = 45;

export const Bicycle: React.FC<MotorcycleProps> = ({
  parked = false,
  gender,
  position,
  rotationY,
  speed,
  steeringAngle = 0,
  isIgnited = true,
  outfitColor,
  hairColor,
}) => {
  const rootGroupRef = useRef<THREE.Group>(null);
  const leanGroupRef = useRef<THREE.Group>(null);
  const chassisRef = useRef<THREE.Group>(null);
  const forkAssemblyRef = useRef<THREE.Group>(null);
  const frontWheelSpinRef = useRef<THREE.Group>(null);
  const rearWheelSpinRef = useRef<THREE.Group>(null);
  const headlightBeamRef = useRef<THREE.SpotLight>(null);
  const tailLightRef = useRef<THREE.PointLight>(null);

  const wheelAngle = useRef(0);
  const currentLean = useRef(0);
  const currentPitch = useRef(0);
  const prevSpeed = useRef(speed);

  // High-detail PBR Materials
  const mats = useMemo(() => {
    const bodyPaint = new THREE.MeshPhysicalMaterial({
      color: "#f59e0b", // Vibrant golden amber / sunflower
      roughness: 0.16,
      metalness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.5,
    });

    const engineBlock = new THREE.MeshStandardMaterial({
      color: "#1e293b",
      roughness: 0.45,
      metalness: 0.85,
    });

    const polishedChrome = new THREE.MeshStandardMaterial({
      color: "#f1f5f9",
      metalness: 0.98,
      roughness: 0.1,
    });

    const burntExhaustPipe = new THREE.MeshStandardMaterial({
      color: "#cbd5e1",
      metalness: 0.92,
      roughness: 0.22,
    });

    const darkLeatherSaddle = new THREE.MeshStandardMaterial({
      color: "#271710",
      roughness: 0.75,
      metalness: 0.05,
    });

    const rubberTire = new THREE.MeshStandardMaterial({
      color: "#111827",
      roughness: 0.9,
      metalness: 0.02,
    });

    const brakeRotor = new THREE.MeshStandardMaterial({
      color: "#94a3b8",
      metalness: 0.95,
      roughness: 0.25,
    });

    const brakeCaliper = new THREE.MeshStandardMaterial({
      color: "#dc2626",
      roughness: 0.35,
      metalness: 0.4,
    });

    const headlightLens = new THREE.MeshPhysicalMaterial({
      color: "#fef08a",
      emissive: "#fde047",
      emissiveIntensity: 2.2,
      roughness: 0.05,
      transmission: 0.7,
      thickness: 0.4,
      toneMapped: false,
    });

    const tailLightLens = new THREE.MeshStandardMaterial({
      color: "#7f1d1d",
      emissive: "#ef4444",
      emissiveIntensity: 2.5,
      toneMapped: false,
    });

    const frameSteel = new THREE.MeshStandardMaterial({
      color: "#0f172a",
      roughness: 0.5,
      metalness: 0.8,
    });

    return {
      bodyPaint,
      engineBlock,
      polishedChrome,
      burntExhaustPipe,
      darkLeatherSaddle,
      rubberTire,
      brakeRotor,
      brakeCaliper,
      headlightLens,
      tailLightLens,
      frameSteel,
    };
  }, []);

  useFrame((state, delta) => {
    if (!rootGroupRef.current) return;
    const dt = Math.min(delta, 1 / 30);
    const t = state.clock.getElapsedTime();

    rootGroupRef.current.position.copy(position);
    rootGroupRef.current.rotation.y = rotationY;

    // Wheel spin kinematics
    const distanceTraveled = speed * dt * SPEED_SCALE;
    wheelAngle.current -= distanceTraveled / WHEEL_RADIUS;

    if (frontWheelSpinRef.current)
      frontWheelSpinRef.current.rotation.x = wheelAngle.current;
    if (rearWheelSpinRef.current)
      rearWheelSpinRef.current.rotation.x = wheelAngle.current;

    // Progressive counter-steering & banking lean
    if (forkAssemblyRef.current) {
      forkAssemblyRef.current.rotation.y = steeringAngle;
    }

    if (leanGroupRef.current) {
      const speedFactor = THREE.MathUtils.clamp(
        Math.abs(speed) * 2.5,
        0.2,
        1.2,
      );
      const targetLean = -steeringAngle * 2.2 * speedFactor;
      currentLean.current = THREE.MathUtils.lerp(
        currentLean.current,
        targetLean,
        0.12,
      );
      leanGroupRef.current.rotation.z = currentLean.current;
    }

    // Acceleration dive / squat & high-frequency engine rumble
    if (chassisRef.current) {
      const accel = (speed - prevSpeed.current) / dt;
      prevSpeed.current = speed;

      const targetPitch = THREE.MathUtils.clamp(-accel * 0.015, -0.07, 0.06);
      currentPitch.current = THREE.MathUtils.lerp(
        currentPitch.current,
        targetPitch,
        0.14,
      );

      const engineVibe = isIgnited
        ? Math.sin(t * 54) * (Math.abs(speed) > 0.001 ? 0.002 : 0.004)
        : 0;

      chassisRef.current.position.y = engineVibe;
      chassisRef.current.rotation.x = currentPitch.current;
    }

    // Dynamic light beam intensity
    if (headlightBeamRef.current) {
      const targetHeadlight = isIgnited
        ? Math.abs(speed) > 0.01
          ? 28
          : 16
        : 0;
      headlightBeamRef.current.intensity = THREE.MathUtils.lerp(
        headlightBeamRef.current.intensity,
        targetHeadlight,
        0.1,
      );
    }

    if (tailLightRef.current) {
      const accel = (speed - prevSpeed.current) / dt;
      const isBraking = accel < -0.035;
      tailLightRef.current.intensity = isIgnited ? (isBraking ? 4.5 : 1.2) : 0;
    }
  });

  return (
    <group ref={rootGroupRef}>
      {/* Banking Lean Node */}
      <group ref={leanGroupRef}>
        {/* Sprung Chassis & Engine Assembly */}
        <group ref={chassisRef} position={[0, 0, 0]}>
          {/* ================= TUBULAR TRELLIS FRAME ================= */}
          <group position={[0, 0.48, -0.05]}>
            {/* Upper Frame Spars */}
            <mesh
              position={[-0.12, 0.14, 0.05]}
              rotation={[0.42, 0, 0]}
              castShadow
            >
              <cylinderGeometry args={[0.022, 0.022, 0.9, 12]} />
              <primitive object={mats.frameSteel} />
            </mesh>
            <mesh
              position={[0.12, 0.14, 0.05]}
              rotation={[0.42, 0, 0]}
              castShadow
            >
              <cylinderGeometry args={[0.022, 0.022, 0.9, 12]} />
              <primitive object={mats.frameSteel} />
            </mesh>

            {/* Diagonal Cradle Struts */}
            <mesh
              position={[-0.11, -0.08, 0.1]}
              rotation={[-0.6, 0, 0]}
              castShadow
            >
              <cylinderGeometry args={[0.02, 0.02, 0.72, 10]} />
              <primitive object={mats.frameSteel} />
            </mesh>
            <mesh
              position={[0.11, -0.08, 0.1]}
              rotation={[-0.6, 0, 0]}
              castShadow
            >
              <cylinderGeometry args={[0.02, 0.02, 0.72, 10]} />
              <primitive object={mats.frameSteel} />
            </mesh>
          </group>

          {/* ================= SCULPTED FUEL TANK ================= */}
          <group position={[0, 0.76, 0.18]}>
            {/* Teardrop Main Shell */}
            <mesh
              castShadow
              receiveShadow
              position={[0, 0, 0]}
              scale={[1, 0.85, 1.45]}
            >
              <sphereGeometry args={[0.26, 24, 20]} />
              <primitive object={mats.bodyPaint} />
            </mesh>
            {/* Chrome Billet Gas Cap */}
            <mesh position={[0, 0.23, 0.08]}>
              <cylinderGeometry args={[0.045, 0.045, 0.02, 16]} />
              <primitive object={mats.polishedChrome} />
            </mesh>
            {/* Knee Recess Grips */}
            <mesh position={[-0.22, -0.02, -0.08]} rotation={[0, 0, -0.3]}>
              <boxGeometry args={[0.03, 0.14, 0.26]} />
              <primitive object={mats.rubberTire} />
            </mesh>
            <mesh position={[0.22, -0.02, -0.08]} rotation={[0, 0, 0.3]}>
              <boxGeometry args={[0.03, 0.14, 0.26]} />
              <primitive object={mats.rubberTire} />
            </mesh>
          </group>

          {/* ================= CAFE RACER / ROADSTER SADDLE ================= */}
          <group position={[0, 0.69, -0.36]}>
            {/* Tuck & Roll Stitched Seat */}
            <mesh castShadow position={[0, 0, 0]}>
              <boxGeometry args={[0.28, 0.1, 0.58]} />
              <primitive object={mats.darkLeatherSaddle} />
            </mesh>
            {/* Aerodynamic Tail Cowl */}
            <mesh
              castShadow
              position={[0, 0.06, -0.32]}
              rotation={[-0.2, 0, 0]}
            >
              <boxGeometry args={[0.26, 0.14, 0.32]} />
              <primitive object={mats.bodyPaint} />
            </mesh>
            {/* Rear LED Strip Tail Light */}
            <mesh position={[0, 0.06, -0.49]}>
              <boxGeometry args={[0.18, 0.035, 0.02]} />
              <primitive object={mats.tailLightLens} />
            </mesh>
            <pointLight
              ref={tailLightRef}
              position={[0, 0.06, -0.6]}
              color="#ef4444"
              intensity={isIgnited ? 1.4 : 0}
              distance={3.5}
            />
          </group>

          {/* ================= V-TWIN / BIG-BORE ENGINE BLOCK ================= */}
          <group position={[0, 0.38, 0.04]}>
            {/* Crankcase & Transmission Box */}
            <mesh castShadow material={mats.engineBlock}>
              <boxGeometry args={[0.34, 0.28, 0.42]} />
            </mesh>
            {/* Polished Alternator Cover */}
            <mesh position={[-0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.11, 0.11, 0.06, 20]} />
              <primitive object={mats.polishedChrome} />
            </mesh>
            {/* Cooling Fin Cylinders */}
            <group position={[0, 0.14, 0.06]} rotation={[0.38, 0, 0]}>
              <mesh castShadow material={mats.engineBlock}>
                <cylinderGeometry args={[0.1, 0.1, 0.26, 16]} />
              </mesh>
              {/* Cylinder Head */}
              <mesh position={[0, 0.14, 0]} material={mats.polishedChrome}>
                <boxGeometry args={[0.22, 0.08, 0.22]} />
              </mesh>
            </group>
            <group position={[0, 0.14, -0.12]} rotation={[-0.38, 0, 0]}>
              <mesh castShadow material={mats.engineBlock}>
                <cylinderGeometry args={[0.1, 0.1, 0.26, 16]} />
              </mesh>
              <mesh position={[0, 0.14, 0]} material={mats.polishedChrome}>
                <boxGeometry args={[0.22, 0.08, 0.22]} />
              </mesh>
            </group>

            {/* Swept Chrome Exhaust Headers */}
            <mesh position={[0.18, 0.04, 0.08]} rotation={[-0.2, 0, 0.3]}>
              <cylinderGeometry args={[0.028, 0.028, 0.48, 12]} />
              <primitive object={mats.burntExhaustPipe} />
            </mesh>
            {/* Upswept Megaphone Muffler */}
            <mesh
              position={[0.2, -0.06, -0.62]}
              rotation={[-0.18, 0, 0.04]}
              castShadow
            >
              <cylinderGeometry args={[0.052, 0.032, 0.65, 18]} />
              <primitive object={mats.burntExhaustPipe} />
            </mesh>
            {/* Exhaust Billet Outlet */}
            <mesh position={[0.2, -0.02, -0.95]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.045, 0.012, 10, 18]} />
              <primitive object={mats.polishedChrome} />
            </mesh>

            {/* Rider Footpegs & Shifter */}
            <mesh
              position={[-0.22, -0.12, -0.18]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.016, 0.016, 0.14, 8]} />
              <primitive object={mats.rubberTire} />
            </mesh>
            <mesh
              position={[0.22, -0.12, -0.18]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.016, 0.016, 0.14, 8]} />
              <primitive object={mats.rubberTire} />
            </mesh>
          </group>

          {/* ================= REAR SWINGARM & MONOSHOCK ================= */}
          <group position={[0, 0.35, -0.22]}>
            {/* Left & Right Swingarm Blades */}
            <mesh
              position={[-0.12, -0.01, -0.38]}
              rotation={[-0.08, 0, 0]}
              castShadow
            >
              <boxGeometry args={[0.04, 0.065, 0.72]} />
              <primitive object={mats.frameSteel} />
            </mesh>
            <mesh
              position={[0.12, -0.01, -0.38]}
              rotation={[-0.08, 0, 0]}
              castShadow
            >
              <boxGeometry args={[0.04, 0.065, 0.72]} />
              <primitive object={mats.frameSteel} />
            </mesh>
            {/* Monoshock Spring Damper */}
            <mesh position={[0, 0.14, -0.16]} rotation={[0.78, 0, 0]}>
              <cylinderGeometry args={[0.035, 0.035, 0.32, 12]} />
              <primitive object={mats.brakeCaliper} />
            </mesh>
          </group>

          {/* ================= REAR WHEEL ASSEMBLY ================= */}
          <group position={[0, 0.35, -0.92]}>
            <group ref={rearWheelSpinRef}>
              <WheelMesh mats={mats} width={0.18} />
            </group>
            {/* Fixed Rear Brake Caliper */}
            <mesh position={[-0.1, 0.16, 0.02]} material={mats.brakeCaliper}>
              <boxGeometry args={[0.04, 0.08, 0.1]} />
            </mesh>
          </group>
        </group>

        {/* ================= STEERABLE FRONT FORK ASSEMBLY ================= */}
        <group ref={forkAssemblyRef} position={[0, 0.35, 0.65]}>
          {/* Triple Trees & Inverted (USD) Chrome Forks */}
          <group rotation={[-0.42, 0, 0]}>
            {/* Upper Triple Tree Clamp */}
            <mesh position={[0, 0.62, 0]}>
              <boxGeometry args={[0.32, 0.04, 0.08]} />
              <primitive object={mats.frameSteel} />
            </mesh>
            {/* Lower Triple Tree Clamp */}
            <mesh position={[0, 0.44, 0]}>
              <boxGeometry args={[0.32, 0.04, 0.08]} />
              <primitive object={mats.frameSteel} />
            </mesh>

            {/* Left & Right Stanchions */}
            <mesh position={[-0.13, 0.22, 0]} castShadow>
              <cylinderGeometry args={[0.026, 0.026, 0.78, 16]} />
              <primitive object={mats.polishedChrome} />
            </mesh>
            <mesh position={[0.13, 0.22, 0]} castShadow>
              <cylinderGeometry args={[0.026, 0.026, 0.78, 16]} />
              <primitive object={mats.polishedChrome} />
            </mesh>

            {/* Front Mudguard / Fender */}
            <mesh position={[0, 0.08, 0]} rotation={[0, 0, 0]} castShadow>
              <boxGeometry args={[0.16, 0.04, 0.46]} />
              <primitive object={mats.bodyPaint} />
            </mesh>

            {/* Vintage Round Billet Headlight */}
            <group position={[0, 0.48, 0.12]} rotation={[0.42, 0, 0]}>
              {/* Chrome Bucket */}
              <mesh castShadow>
                <sphereGeometry
                  args={[0.13, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.52]}
                />
                <primitive object={mats.polishedChrome} />
              </mesh>
              {/* Frosted Lens */}
              <mesh position={[0, 0, 0.06]} rotation={[Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.115, 24]} />
                <primitive object={mats.headlightLens} />
              </mesh>
              {/* High-Intensity Forward Spot */}
              <spotLight
                ref={headlightBeamRef}
                position={[0, 0, 0.1]}
                target-position={[0, -0.4, 18]}
                color="#fef08a"
                intensity={isIgnited ? 24 : 0}
                distance={38}
                angle={0.46}
                penumbra={0.65}
              />
            </group>

            {/* Low-Rise Tracker Handlebars */}
            <group position={[0, 0.66, 0]} rotation={[0.42, 0, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.015, 0.015, 0.68, 12]} />
                <primitive object={mats.polishedChrome} />
              </mesh>
              {/* Rubber Handgrips & Bar-End Mirrors */}
              {[-0.31, 0.31].map((x) => (
                <group key={x} position={[x, 0, 0]}>
                  <mesh rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.022, 0.022, 0.12, 10]} />
                    <primitive object={mats.rubberTire} />
                  </mesh>
                  {/* Round Bar-End Mirror */}
                  <mesh position={[Math.sign(x) * 0.08, 0.06, 0]}>
                    <circleGeometry args={[0.04, 16]} />
                    <primitive object={mats.polishedChrome} />
                  </mesh>
                </group>
              ))}
              {/* Instrument Speedometer Pod */}
              <mesh position={[0, 0.05, -0.06]} rotation={[-0.4, 0, 0]}>
                <cylinderGeometry args={[0.05, 0.05, 0.04, 16]} />
                <primitive object={mats.polishedChrome} />
              </mesh>
            </group>
          </group>

          {/* Steerable Front Wheel */}
          <group position={[0, 0, 0.28]}>
            <group ref={frontWheelSpinRef}>
              <WheelMesh mats={mats} width={0.14} />
            </group>
            {/* Dual Front Brake Calipers */}
            <mesh position={[-0.09, 0.14, 0]} material={mats.brakeCaliper}>
              <boxGeometry args={[0.035, 0.08, 0.09]} />
            </mesh>
            <mesh position={[0.09, 0.14, 0]} material={mats.brakeCaliper}>
              <boxGeometry args={[0.035, 0.08, 0.09]} />
            </mesh>
          </group>
        </group>

        {/* ================= AVATAR RIDER IN MOTORCYCLE POSE ================= */}
        {!parked && (
          <group position={[0, 0.44, -0.24]}>
            <AvatarModel
              gender={gender}
              pose="biking"
              speed={speed}
              steeringAngle={steeringAngle}
              outfitColor={outfitColor}
              hairColor={hairColor}
            />
          </group>
        )}
      </group>
    </group>
  );
};

interface WheelMeshProps {
  mats: Record<string, THREE.Material>;
  width: number;
}

function WheelMesh({ mats, width }: WheelMeshProps) {
  const spokes = [0, 1, 2, 3, 4, 5];

  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      {/* Heavy-Profile Rubber Tire */}
      <mesh material={mats.rubberTire} castShadow>
        <cylinderGeometry args={[WHEEL_RADIUS, WHEEL_RADIUS, width, 36]} />
      </mesh>
      {/* Rounded Sidewall Lip */}
      <mesh
        position={[0, width / 2, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        material={mats.rubberTire}
      >
        <torusGeometry args={[WHEEL_RADIUS - 0.05, 0.04, 10, 36]} />
      </mesh>
      <mesh
        position={[0, -width / 2, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        material={mats.rubberTire}
      >
        <torusGeometry args={[WHEEL_RADIUS - 0.05, 0.04, 10, 36]} />
      </mesh>

      {/* Gloss Golden Deep-Dish Rim Barrel */}
      <mesh material={mats.bodyPaint}>
        <cylinderGeometry args={[0.26, 0.26, width + 0.005, 28]} />
      </mesh>

      {/* Dual Directional Sport Alloy Spokes */}
      {spokes.map((i) => (
        <group key={i} rotation={[0, (i * Math.PI * 2) / spokes.length, 0]}>
          <mesh position={[0, 0, 0.13]} material={mats.polishedChrome}>
            <boxGeometry args={[width * 0.45, 0.025, 0.22]} />
          </mesh>
        </group>
      ))}

      {/* Center Wheel Hub Axle */}
      <mesh material={mats.polishedChrome}>
        <cylinderGeometry args={[0.065, 0.065, width + 0.04, 20]} />
      </mesh>

      {/* Twin Perforated Stainless Disc Rotors */}
      <mesh position={[0, width / 2 + 0.015, 0]} material={mats.brakeRotor}>
        <cylinderGeometry args={[0.21, 0.21, 0.008, 28]} />
      </mesh>
      <mesh position={[0, -(width / 2 + 0.015), 0]} material={mats.brakeRotor}>
        <cylinderGeometry args={[0.21, 0.21, 0.008, 28]} />
      </mesh>
    </group>
  );
}
