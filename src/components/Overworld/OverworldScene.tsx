import React, { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { PlayerRig } from "../Characters/PlayerRig";
import { SplineRoad } from "../ExperienceJourney/SplineRoad";
import { SceneryProps } from "../ExperienceJourney/SceneryProps";
import { HeroMansion } from "../Mansions/HeroMansion";
import { SkillsMansion } from "../Mansions/SkillsMansion";
import { ExperienceMansion } from "../Mansions/ExperienceMansion";
import { ProjectMansion } from "../Mansions/ProjectMansion";
import { MansionEntranceZone } from "../Mansions/MansionEntranceZone";
import { MANSION_WAYPOINTS } from "../../data/mansionsData";
import { getCurveTransform } from "../../utils/roadCurve";
import {
  AvatarGender,
  LocomotionMode,
  MansionWaypoint,
} from "../../types/testsprite";
import { VehicleControlsState } from "../../hooks/useVehicleControls";
import { updateEnginePitch } from "../../utils/soundEffects";

interface OverworldSceneProps {
  gender: AvatarGender;
  locomotion: LocomotionMode;
  outfitColor?: string;
  hairColor?: string;
  controls: VehicleControlsState;
  progress: number;
  onUpdateProgress: (newProgress: number) => void;
  onEnterMansion: (waypoint: MansionWaypoint) => void;
  onReportTelemetry: (pos: THREE.Vector3, speed: number) => void;
  onNearbyMansionChange?: (waypoint: MansionWaypoint | null) => void;
}

export const OverworldScene: React.FC<OverworldSceneProps> = ({
  gender,
  locomotion,
  outfitColor,
  hairColor,
  controls,
  progress,
  onUpdateProgress,
  onEnterMansion,
  onReportTelemetry,
  onNearbyMansionChange,
}) => {
  const { camera } = useThree();

  const velocityRef = useRef(0);
  const laneOffsetRef = useRef(0);
  const steerAngleRef = useRef(0);
  const yawOffsetRef = useRef(0);
  const smoothedLookTargetRef = useRef(new THREE.Vector3(0, 0, -220));
  const lastNearbyRef = useRef<MansionWaypoint | null>(null);
  const enterCooldownRef = useRef(false);

  const totalCurveLength = 720;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const isCar = locomotion === "car";
    const isFoot = locomotion === "foot";
    const isBike = locomotion === "bicycle";

    let v = velocityRef.current;

    if (isCar) {
      // -------------------------------------------------------------
      // REALISTIC CAR POWERTRAIN & ACCELERATION PHYSICS
      // -------------------------------------------------------------
      const maxForwardSpeed = 38.0; // ~137 km/h highway speed
      const maxReverseSpeed = -7.0; // ~25 km/h reverse speed

      // Accelerator Pedal (Up Arrow / W)
      if (controls.up) {
        // Torque curve: punchy low-end acceleration with progressive tapering as terminal velocity nears
        const speedRatio = Math.max(0, v) / maxForwardSpeed;
        const torqueFactor = Math.max(
          0.14,
          1.0 - Math.pow(Math.min(speedRatio, 1.0), 1.35),
        );
        const engineAccel = 25.0 * torqueFactor;
        v += engineAccel * dt;
        if (v > maxForwardSpeed) v = maxForwardSpeed;
      }
      // Brake Pedal / Reverse (Down Arrow / S)
      else if (controls.down) {
        if (v > 0.5) {
          // Hydraulic brake discs bite with progressive deceleration
          v -= 36.0 * dt;
          if (v < 0) v = 0;
        } else {
          // Reverse gear engagement from stopped position
          v -= 11.0 * dt;
          if (v < maxReverseSpeed) v = maxReverseSpeed;
        }
      }
      // Coasting (Natural aerodynamic drag & rolling tire resistance)
      else {
        if (Math.abs(v) > 0.05) {
          const aeroDrag = 0.0032 * v * Math.abs(v);
          const rollingResistance = Math.sign(v) * 1.5;
          const coastDecel = (aeroDrag + rollingResistance) * dt;
          if (Math.abs(v) <= Math.abs(coastDecel)) {
            v = 0;
          } else {
            v -= coastDecel;
          }
        } else {
          v = 0;
        }
      }

      velocityRef.current = v;

      // -------------------------------------------------------------
      // SPEED-SENSITIVE ACKERMANN STEERING & LATERAL PHYSICS
      // -------------------------------------------------------------
      // At low parking speeds full steering lock is responsive.
      // At high speeds power-steering dampens steering angle to prevent spinouts.
      const steerSensitivity = 1 / (1 + 0.038 * Math.abs(v));
      let targetSteer = 0;
      if (controls.left) targetSteer = -0.52 * steerSensitivity;
      if (controls.right) targetSteer = 0.52 * steerSensitivity;

      // Steering rack inertial smoothing
      steerAngleRef.current +=
        (targetSteer - steerAngleRef.current) * (1 - Math.exp(-dt * 9.5));

      // CRITICAL REAL-WORLD PRINCIPLE:
      // Lateral movement ONLY occurs when the car has forward or reverse velocity!
      // Turning the wheel while stopped does NOT slide the vehicle sideways.
      const lateralVel = v * Math.tan(steerAngleRef.current * 0.92);
      laneOffsetRef.current += lateralVel * dt;

      // Road shoulder curb boundaries
      laneOffsetRef.current = THREE.MathUtils.clamp(
        laneOffsetRef.current,
        -2.15,
        2.15,
      );

      // Natural chassis slip / yaw angle during lane transitions
      const targetSlipYaw = Math.atan2(lateralVel, Math.max(Math.abs(v), 2.4));
      yawOffsetRef.current +=
        (targetSlipYaw - yawOffsetRef.current) * (1 - Math.exp(-dt * 7.5));
    } else {
      // -------------------------------------------------------------
      // BICYCLE & ON-FOOT LOCOMOTION
      // -------------------------------------------------------------
      const maxSpeed = isFoot ? 12.0 : 18.0;
      const maxReverseSpeed = isFoot ? -6.5 : -4.5;
      const accel = isFoot ? 22.0 : 20.0;
      const reverseAccel = isFoot ? 16.0 : 9.0;
      const brakeForce = isFoot ? 32.0 : 28.0;
      const friction = isFoot ? 18.0 : 6.5;
      const steerSpeed = isFoot ? 4.2 : 4.8;

      if (controls.up) {
        v += accel * dt;
        if (v > maxSpeed) v = maxSpeed;
      } else if (controls.down) {
        if (v > 0.4) {
          v -= brakeForce * dt;
          if (v < 0) v = 0;
        } else {
          v -= reverseAccel * dt;
          if (v < maxReverseSpeed) v = maxReverseSpeed;
        }
      } else {
        if (Math.abs(v) > 0.05) {
          v = Math.sign(v) * Math.max(0, Math.abs(v) - friction * dt);
        } else {
          v = 0;
        }
      }
      velocityRef.current = v;

      let steerTarget = 0;
      if (controls.left) steerTarget = -0.38;
      if (controls.right) steerTarget = 0.38;

      // Speed-dependent steering prevents a bike or walker from snapping sideways.
      const steeringSmoothing = isFoot ? 7.5 : 9.0;
      steerAngleRef.current +=
        (steerTarget - steerAngleRef.current) *
        (1 - Math.exp(-dt * steeringSmoothing));

      if (Math.abs(v) > 0.05) {
        const lateralVel =
          v * Math.tan(steerAngleRef.current * (isFoot ? 0.35 : 0.72));
        laneOffsetRef.current += lateralVel * dt;
      }
      laneOffsetRef.current = THREE.MathUtils.clamp(
        laneOffsetRef.current,
        -2.1,
        2.1,
      );

      const targetYaw = isFoot
        ? steerAngleRef.current * 0.18
        : Math.atan2(
            v * Math.tan(steerAngleRef.current * 0.72),
            Math.max(Math.abs(v), 3.0),
          );
      yawOffsetRef.current +=
        (targetYaw - yawOffsetRef.current) * (1 - Math.exp(-dt * 8.0));
    }

    // Update progress along spline
    if (Math.abs(v) > 0.0001) {
      const deltaT = (v * dt) / totalCurveLength;
      const nextProgress = THREE.MathUtils.clamp(progress + deltaT, 0, 0.999);
      onUpdateProgress(nextProgress);
    }

    const maxSpeedForMode = isCar ? 38.0 : isBike ? 18.0 : 12.0;
    const normalizedSpeed = v / maxSpeedForMode;

    if (isCar) {
      updateEnginePitch(normalizedSpeed);
    }

    // Compute player world position
    const currentTransform = getCurveTransform(progress);
    const playerPos = currentTransform.position.clone();
    playerPos.addScaledVector(currentTransform.binormal, laneOffsetRef.current);
    playerPos.y += isFoot ? 0.0 : 0.04;

    onReportTelemetry(playerPos, normalizedSpeed);

    // Check proximity to landmarks for HUD prompt and interaction
    let closestWp: MansionWaypoint | null = null;
    let minDist = 18.0;
    for (const wp of MANSION_WAYPOINTS) {
      const ePos = new THREE.Vector3(...wp.coordinates);
      const d = playerPos.distanceTo(ePos);
      const isNearProgress = Math.abs(progress - wp.progress) < 0.045;
      if (d < minDist || isNearProgress) {
        if (d < minDist) {
          minDist = d;
        }
        closestWp = wp;
      }
    }

    if (closestWp?.id !== lastNearbyRef.current?.id) {
      lastNearbyRef.current = closestWp;
      onNearbyMansionChange?.(closestWp);
    }

    if (controls.action && closestWp && !enterCooldownRef.current) {
      enterCooldownRef.current = true;
      onEnterMansion(closestWp);
      setTimeout(() => {
        enterCooldownRef.current = false;
      }, 1000);
    }

    // -------------------------------------------------------------
    // DYNAMIC CINEMATIC CHASE CAMERA
    // -------------------------------------------------------------
    const targetCamPos = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();

    const speedAbs = Math.abs(normalizedSpeed);
    const backDist = isFoot ? 6.2 : isBike ? 8.2 : 10.2 + speedAbs * 2.2;
    const height = isFoot ? 2.6 : isBike ? 3.6 : 4.3 + speedAbs * 0.7;
    const sideOffset = laneOffsetRef.current * (isCar ? 0.42 : 0.35);

    targetCamPos
      .copy(playerPos)
      .addScaledVector(currentTransform.tangent, -backDist)
      .addScaledVector(currentTransform.binormal, -sideOffset);
    targetCamPos.y = playerPos.y + height;

    const lookAheadDist = isCar ? 9.5 + speedAbs * 6.5 : 7.5;
    lookTarget
      .copy(playerPos)
      .addScaledVector(currentTransform.tangent, lookAheadDist);
    lookTarget.y = playerPos.y + (isFoot ? 1.2 : 0.9);

    camera.position.lerp(targetCamPos, isCar ? 0.08 : 0.09);
    smoothedLookTargetRef.current.lerp(lookTarget, isCar ? 0.1 : 0.12);
    camera.lookAt(smoothedLookTargetRef.current);

    // Dynamic FOV speed-warp effect (smooth 50° to 62°)
    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = isCar ? 50 + speedAbs * 12 : 50;
      camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.06);
      camera.updateProjectionMatrix();
    }
  });

  const currentTransform = getCurveTransform(progress);
  const playerPos = currentTransform.position.clone();
  playerPos.addScaledVector(currentTransform.binormal, laneOffsetRef.current);
  playerPos.y += locomotion === "foot" ? 0.0 : 0.04;

  const playerRotationY = currentTransform.rotationY + yawOffsetRef.current;

  return (
    <>
      {/* Daylight Atmosphere & Lighting */}
      <fog attach="fog" args={["#dbeafe", 60, 380]} />
      <color attach="background" args={["#bae6fd"]} />

      <ambientLight intensity={0.75} color="#f8fafc" />
      <hemisphereLight
        args={["#93c5fd", "#3f6212", 0.85]}
        position={[0, 80, 0]}
      />

      <directionalLight
        position={[60, 95, -40]}
        intensity={2.2}
        color="#fffbeb"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={10}
        shadow-camera-far={320}
        shadow-camera-left={-85}
        shadow-camera-right={85}
        shadow-camera-top={85}
        shadow-camera-bottom={-85}
        shadow-bias={-0.0004}
      />

      {/* OVERWORLD ROADWAY & TERRAIN */}
      <SplineRoad />
      <SceneryProps />

      {/* THE 4 LANDMARK MANSIONS ALONG THE ROUTE */}
      <HeroMansion waypoint={MANSION_WAYPOINTS[0]} />
      <SkillsMansion waypoint={MANSION_WAYPOINTS[1]} />
      <ExperienceMansion waypoint={MANSION_WAYPOINTS[2]} />
      <ProjectMansion waypoint={MANSION_WAYPOINTS[3]} />

      {/* MANSION ENTRANCE ACTION ZONES */}
      {MANSION_WAYPOINTS.map((wp) => (
        <MansionEntranceZone
          key={wp.id}
          waypoint={wp}
          playerPos={playerPos}
          progress={progress}
          onEnter={() => onEnterMansion(wp)}
        />
      ))}

      {/* PLAYER AVATAR & SELECTED LOCOMOTION VEHICLE */}
      <PlayerRig
        gender={gender}
        locomotion={locomotion}
        position={playerPos}
        rotationY={playerRotationY}
        speed={
          velocityRef.current /
          (locomotion === "foot"
            ? 12.0
            : locomotion === "bicycle"
              ? 18.0
              : 38.0)
        }
        steeringAngle={steerAngleRef.current}
        outfitColor={outfitColor}
        hairColor={hairColor}
      />
    </>
  );
};
