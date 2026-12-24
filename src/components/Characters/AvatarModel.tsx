import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { AvatarGender } from "../../types/testsprite";

interface AvatarModelProps {
  gender: AvatarGender;
  stroke?: React.MutableRefObject<number>;
  reach?: React.MutableRefObject<number>;
  pose?: "swimming" | "standing" | "walking" | "biking" | "driving";
  boarding?: "car" | "bicycle" | null;
  sit?: React.MutableRefObject<number>;
  speed?: number;
  steeringAngle?: number;
  outfitColor?: string;
  hairColor?: string;
}

/**
 * Helper to create a smooth anatomical LatheGeometry from [radius, y] profile points,
 * optionally scaled in X/Z for realistic elliptical cross-sections (chest, calves, etc.).
 */
function createSculptedLimb(
  profile: Array<[number, number]>,
  segments = 20,
  scaleX = 1,
  scaleZ = 1,
): THREE.BufferGeometry {
  const pts = profile.map(([r, y]) => new THREE.Vector2(r, y));
  const geo = new THREE.LatheGeometry(pts, segments);
  if (scaleX !== 1 || scaleZ !== 1) {
    geo.scale(scaleX, 1, scaleZ);
  }
  geo.computeVertexNormals();
  return geo;
}

export const AvatarModel: React.FC<AvatarModelProps> = ({
  gender = "male",
  stroke,
  reach,
  pose = "walking",
  boarding,
  sit,
  speed = 0,
  steeringAngle = 0,
  outfitColor,
  hairColor,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const pelvisRef = useRef<THREE.Group>(null);
  const spineRef = useRef<THREE.Group>(null);
  const chestRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  // Articulated Lower Body (Thigh -> Knee -> Ankle)
  const leftThighRef = useRef<THREE.Group>(null);
  const leftKneeRef = useRef<THREE.Group>(null);
  const leftAnkleRef = useRef<THREE.Group>(null);

  const rightThighRef = useRef<THREE.Group>(null);
  const rightKneeRef = useRef<THREE.Group>(null);
  const rightAnkleRef = useRef<THREE.Group>(null);

  // Articulated Upper Body (Shoulder -> Elbow -> Wrist)
  const leftShoulderRef = useRef<THREE.Group>(null);
  const leftElbowRef = useRef<THREE.Group>(null);
  const rightShoulderRef = useRef<THREE.Group>(null);
  const rightElbowRef = useRef<THREE.Group>(null);

  // Secondary motion refs (coat tails, female hair, handbag)
  const coatTailRef = useRef<THREE.Group>(null);
  const hairBackRef = useRef<THREE.Group>(null);
  const handbagRef = useRef<THREE.Group>(null);

  const animCycle = useRef(0);
  const runBlend = useRef(0);
  const isFemale = gender === "female";

  // Sculpted anatomical geometries
  const geo = useMemo(() => {
    // Pelvis / Hips
    const pelvisGeo = createSculptedLimb(
      [
        [0.01, -0.1],
        [isFemale ? 0.145 : 0.155, -0.06],
        [isFemale ? 0.175 : 0.17, 0.02],
        [isFemale ? 0.14 : 0.155, 0.1],
        [0.01, 0.12],
      ],
      24,
      1.05,
      0.72,
    );

    // Sculpted Torso (waist -> ribcage -> chest -> shoulders)
    const torsoGeo = isFemale
      ? createSculptedLimb(
          [
            [0.01, 0.0],
            [0.125, 0.02],
            [0.115, 0.14], // tapered waist
            [0.145, 0.28], // ribcage / bust
            [0.158, 0.39], // upper chest
            [0.135, 0.46], // shoulder slope
            [0.055, 0.49], // neck base
            [0.01, 0.5],
          ],
          24,
          1.08,
          0.74,
        )
      : createSculptedLimb(
          [
            [0.01, 0.0],
            [0.155, 0.02], // sweatshirt ribbed hem
            [0.165, 0.14], // relaxed waist
            [0.185, 0.3], // chest / lats
            [0.195, 0.41], // broad shoulders
            [0.165, 0.48], // trapezius slope
            [0.072, 0.51], // crew collar
            [0.01, 0.52],
          ],
          24,
          1.12,
          0.76,
        );

    // Sculpted Thigh (tapered from hip to knee)
    const thighGeo = createSculptedLimb(
      [
        [0.01, -0.43],
        [0.062, -0.41], // knee top
        [0.072, -0.26], // lower quad
        [0.088, -0.1], // upper quad/hamstring
        [0.094, -0.01], // hip root
        [0.01, 0.01],
      ],
      18,
      0.95,
      1.02,
    );

    // Sculpted Calf/Shin (with realistic gastrocnemius muscle curve)
    const shinGeo = createSculptedLimb(
      [
        [0.01, -0.4],
        [0.044, -0.38], // ankle
        [0.052, -0.25], // Achilles taper
        [0.068, -0.13], // calf muscle belly
        [0.062, -0.02], // knee bottom
        [0.01, 0.0],
      ],
      18,
      0.92,
      1.04,
    );

    // Sculpted Upper Arm (deltoid to elbow)
    const upperArmGeo = createSculptedLimb(
      [
        [0.01, -0.29],
        [0.045, -0.27], // elbow
        [0.054, -0.15], // bicep/tricep
        [0.06, -0.03], // deltoid
        [0.01, 0.0],
      ],
      16,
      0.96,
      0.96,
    );

    // Sculpted Forearm (elbow to wrist)
    const forearmGeo = createSculptedLimb(
      [
        [0.01, -0.26],
        [0.034, -0.24], // wrist
        [0.046, -0.1], // brachioradialis
        [0.048, -0.01], // elbow
        [0.01, 0.0],
      ],
      16,
      0.95,
      0.95,
    );

    // Sculpted Shoe / Boot (sleek low-poly foot profile extruded)
    const shoeShape = new THREE.Shape();
    shoeShape.moveTo(-0.075, 0.0);
    shoeShape.lineTo(0.145, 0.0);
    shoeShape.quadraticCurveTo(0.18, 0.01, 0.175, 0.045); // rounded toe
    shoeShape.quadraticCurveTo(0.14, 0.075, 0.04, 0.085); // vamp/instep
    shoeShape.lineTo(-0.045, 0.095); // ankle collar
    shoeShape.quadraticCurveTo(-0.085, 0.09, -0.08, 0.035); // heel counter
    shoeShape.closePath();

    const shoeGeo = new THREE.ExtrudeGeometry(shoeShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.014,
      bevelSegments: 3,
      curveSegments: 12,
    });
    shoeGeo.translate(0, -0.04, -0.045);
    shoeGeo.rotateY(-Math.PI / 2); // align toe along +Z
    shoeGeo.computeVertexNormals();

    return {
      pelvisGeo,
      torsoGeo,
      thighGeo,
      shinGeo,
      upperArmGeo,
      forearmGeo,
      shoeGeo,
    };
  }, [isFemale]);

  // Realistic PBR Materials
  const mats = useMemo(() => {
    const skinTone = isFemale ? "#f4bfa0" : "#e6ab88";
    const skinMat = new THREE.MeshStandardMaterial({
      color: skinTone,
      roughness: 0.55,
      metalness: 0.02,
    });

    const lipMat = new THREE.MeshStandardMaterial({
      color: isFemale ? "#c86d6d" : "#b9786b",
      roughness: 0.45,
    });

    const eyeWhiteMat = new THREE.MeshStandardMaterial({
      color: "#f8fafc",
      roughness: 0.2,
    });

    const irisMat = new THREE.MeshStandardMaterial({
      color: isFemale ? "#3b5249" : "#2d1e17",
      roughness: 0.15,
    });

    const maleSweatshirt = new THREE.MeshStandardMaterial({
      color: outfitColor || "#b8859e", // Dusty mauve sweatshirt (Image 1)
      roughness: 0.88,
    });

    const maleChinos = new THREE.MeshStandardMaterial({
      color: "#4b6584", // Slate blue chinos (Image 1)
      roughness: 0.78,
    });

    const femaleCoat = new THREE.MeshStandardMaterial({
      color: outfitColor || "#b87b44", // Camel wool trench coat (Image 2)
      roughness: 0.84,
    });

    const femaleTurtleneck = new THREE.MeshStandardMaterial({
      color: "#18202c", // Deep charcoal/navy turtleneck
      roughness: 0.72,
    });

    const femaleDenim = new THREE.MeshStandardMaterial({
      color: "#253952", // Indigo slim jeans
      roughness: 0.82,
    });

    const femaleBoot = new THREE.MeshStandardMaterial({
      color: "#9c5a2d", // Tan suede ankle boots
      roughness: 0.68,
    });

    const shoeWhite = new THREE.MeshStandardMaterial({
      color: "#f8fafc", // Crisp white sneakers
      roughness: 0.35,
    });

    const soleMat = new THREE.MeshStandardMaterial({
      color: isFemale ? "#291a11" : "#e2e8f0",
      roughness: 0.7,
    });

    const hairMat = new THREE.MeshStandardMaterial({
      color: hairColor || (isFemale ? "#3d2214" : "#1b1411"),
      roughness: 0.65,
    });

    return {
      skin: skinMat,
      lip: lipMat,
      eyeWhite: eyeWhiteMat,
      iris: irisMat,
      maleSweatshirt,
      maleChinos,
      femaleCoat,
      femaleTurtleneck,
      femaleDenim,
      femaleBoot,
      shoeWhite,
      sole: soleMat,
      hair: hairMat,
      darkTrim: new THREE.MeshStandardMaterial({
        color: "#0f172a",
        roughness: 0.6,
      }),
      goldAccent: new THREE.MeshStandardMaterial({
        color: "#d97706",
        metalness: 0.85,
        roughness: 0.25,
      }),
    };
  }, [outfitColor, hairColor, isFemale]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const absSpeed = Math.abs(speed);
    const isMoving = absSpeed > 0.01;
    const dir = speed >= 0 ? 1 : -1;

    if (pose === "swimming") {
      const phase = stroke?.current ?? 0;
      if (pelvisRef.current)
        pelvisRef.current.rotation.z = 0.12 * Math.sin(phase);
      if (headRef.current)
        headRef.current.rotation.set(-0.55, 0.5 * Math.sin(phase), 0);
      for (const side of [-1, 1]) {
        const cycle = phase + (side === 1 ? Math.PI : 0);
        const shoulder =
          side === 1 ? rightShoulderRef.current : leftShoulderRef.current;
        const elbow = side === 1 ? rightElbowRef.current : leftElbowRef.current;
        const hip = side === 1 ? rightThighRef.current : leftThighRef.current;
        const knee = side === 1 ? rightKneeRef.current : leftKneeRef.current;
        if (shoulder) shoulder.rotation.set(cycle, 0, side * 0.28);
        if (elbow)
          elbow.rotation.x = -0.28 - 0.48 * Math.max(0, Math.sin(cycle));
        if (hip) hip.rotation.x = side * 0.32 * Math.sin(phase * 2);
        if (knee) knee.rotation.x = 0.27 + 0.26 * side * Math.cos(phase * 2);
      }
    } else if (pose === "walking") {
      // Smoothly blend between idle standing and active running/jogging
      runBlend.current = THREE.MathUtils.lerp(
        runBlend.current,
        isMoving ? Math.min(1, 0.35 + absSpeed * 0.75) : 0,
        1 - Math.exp(-dt * 10),
      );
      const blend = runBlend.current;

      // Realistic human running cadence: ~2.0 - 3.3 strides/sec (6 to 13.5 rad/s)
      // Direction sign reverses cycle cleanly when moving backward (backpedaling)
      const cadence = isMoving ? 5.5 + absSpeed * 8.0 : 2.2;
      animCycle.current += dt * cadence * (isMoving ? dir : 1);
      const cycle = animCycle.current;

      // Idle breathing baseline
      const idleBreath = Math.sin(t * 2.1);

      // Gait parameters scaled by speed & direction
      const strideAmp =
        THREE.MathUtils.clamp(0.45 + absSpeed * 0.55, 0.45, 1.0) * blend;
      // Lean forward when running forward, stay upright/slightly braced when backpedaling
      const targetLean =
        dir > 0 ? (0.1 + absSpeed * 0.18) * blend : -0.06 * blend;

      // --- 1. Pelvis (Flight phase bounce, lateral sway, pelvic yaw) ---
      if (pelvisRef.current) {
        // Double-frequency vertical bounce: lowest at mid-stance, highest in flight phase
        const flightBounce =
          Math.abs(Math.sin(cycle)) * (0.06 + absSpeed * 0.06) * blend;
        const stanceDrop = -0.03 * blend;
        pelvisRef.current.position.y =
          0.94 + stanceDrop + flightBounce + idleBreath * 0.008 * (1 - blend);
        pelvisRef.current.position.z = 0;
        pelvisRef.current.rotation.x = targetLean;
        pelvisRef.current.rotation.y = Math.sin(cycle) * 0.11 * blend;
        pelvisRef.current.rotation.z = -Math.sin(cycle) * 0.045 * blend;
      }

      // --- 2. Spine & Chest (Counter-rotation against pelvis + breathing) ---
      if (spineRef.current) {
        spineRef.current.rotation.y = -Math.sin(cycle) * 0.16 * blend;
        spineRef.current.rotation.x =
          targetLean * 0.25 + idleBreath * 0.015 * (1 - blend);
      }

      if (headRef.current) {
        // Head stabilizes forward against torso lean
        headRef.current.rotation.x = -targetLean * 0.85;
        headRef.current.rotation.y = Math.sin(cycle) * 0.04 * blend;
      }

      // --- 3. Realistic Human Running Legs (Right-Hand Rule: -X = Forward, +X = Back) ---
      const lPhase = Math.sin(cycle); // +1 = left leg driving forward, -1 = pushing back
      const rPhase = -lPhase;

      // Left Leg
      if (leftThighRef.current && leftKneeRef.current && leftAnkleRef.current) {
        // Thigh swings forward (-X) during drive, backward (+X) during push-off
        const thighSwing =
          lPhase > 0 ? -lPhase * 0.92 * strideAmp : -lPhase * 0.65 * strideAmp;
        leftThighRef.current.rotation.x = thighSwing;

        // Knee bends (+X) deeply during heel-kick recovery (when lPhase < 0 or transitioning forward),
        // and extends slightly before foot strike
        const recoveryCurl = Math.max(0, -Math.cos(cycle)) * 1.45 * blend;
        const stanceBend = 0.22 * blend;
        leftKneeRef.current.rotation.x = stanceBend + recoveryCurl;

        // Ankle: plantarflexion (+X) on push-off, dorsiflexion (-X) on swing
        leftAnkleRef.current.rotation.x = (lPhase > 0 ? -0.22 : 0.28) * blend;
      }

      // Right Leg
      if (
        rightThighRef.current &&
        rightKneeRef.current &&
        rightAnkleRef.current
      ) {
        const thighSwing =
          rPhase > 0 ? -rPhase * 0.92 * strideAmp : -rPhase * 0.65 * strideAmp;
        rightThighRef.current.rotation.x = thighSwing;

        const recoveryCurl = Math.max(0, Math.cos(cycle)) * 1.45 * blend;
        const stanceBend = 0.22 * blend;
        rightKneeRef.current.rotation.x = stanceBend + recoveryCurl;

        rightAnkleRef.current.rotation.x = (rPhase > 0 ? -0.22 : 0.28) * blend;
      }

      // --- 4. Contralateral Running Arms (Opposing legs, bent ~90° at elbow) ---
      if (leftShoulderRef.current && leftElbowRef.current) {
        // Left arm swings forward (-X) when Right leg drives forward (rPhase > 0)
        const runArmX = -rPhase * 0.95 * strideAmp;
        const idleArmX = isFemale ? 0.06 : 0.04;
        leftShoulderRef.current.rotation.x = THREE.MathUtils.lerp(
          idleArmX,
          runArmX,
          blend,
        );
        leftShoulderRef.current.rotation.z = THREE.MathUtils.lerp(
          -0.08,
          -0.14,
          blend,
        );
        leftShoulderRef.current.rotation.y = 0;

        // Elbow bends forward (-X)
        const runElbowX = -1.42 - Math.max(0, rPhase) * 0.35 * blend;
        const idleElbowX = isFemale ? -0.18 : -0.15;
        leftElbowRef.current.rotation.x = THREE.MathUtils.lerp(
          idleElbowX,
          runElbowX,
          blend,
        );
      }

      if (rightShoulderRef.current && rightElbowRef.current) {
        const runArmX = -lPhase * 0.95 * strideAmp;
        const idleArmX = isFemale ? -0.08 : -0.58; // Male holds phone when idle
        const idleArmY = isFemale ? 0 : -0.22;
        const idleArmZ = isFemale ? 0.08 : 0.28;

        rightShoulderRef.current.rotation.x = THREE.MathUtils.lerp(
          idleArmX,
          runArmX,
          blend,
        );
        rightShoulderRef.current.rotation.y = THREE.MathUtils.lerp(
          idleArmY,
          0,
          blend,
        );
        rightShoulderRef.current.rotation.z = THREE.MathUtils.lerp(
          idleArmZ,
          0.14,
          blend,
        );

        const runElbowX = -1.42 - Math.max(0, lPhase) * 0.35 * blend;
        const idleElbowX = isFemale ? -0.16 : -1.75; // Male elbow bent to ear when idle
        rightElbowRef.current.rotation.x = THREE.MathUtils.lerp(
          idleElbowX,
          runElbowX,
          blend,
        );
      }

      // --- 5. Secondary Cloth & Hair Dynamics ---
      if (coatTailRef.current) {
        coatTailRef.current.rotation.x =
          (dir > 0 ? 0.32 : -0.15) * blend + Math.sin(cycle * 2) * 0.12 * blend;
      }
      if (hairBackRef.current) {
        hairBackRef.current.rotation.x =
          0.22 * blend + Math.abs(Math.sin(cycle)) * 0.1 * blend;
      }
      if (handbagRef.current) {
        handbagRef.current.rotation.x =
          0.25 * blend + Math.sin(cycle) * 0.25 * blend;
      }

      if (reach?.current && rightShoulderRef.current && rightElbowRef.current) {
        rightShoulderRef.current.rotation.x = -1.16 * reach.current;
        rightElbowRef.current.rotation.x = -0.37 * reach.current;
      }
      // Blend from the current stride into a seated pose, then alternate the wrists.
      const amount = sit?.current ?? 0;
      if (amount > 0) {
        const blendJoint = (
          joint: THREE.Group | null,
          x: number,
          y = 0,
          z = 0,
        ) => {
          if (!joint) return;
          const r = joint.rotation;
          r.set(
            THREE.MathUtils.lerp(r.x, x, amount),
            THREE.MathUtils.lerp(r.y, y, amount),
            THREE.MathUtils.lerp(r.z, z, amount),
          );
        };
        if (pelvisRef.current)
          pelvisRef.current.position.y = THREE.MathUtils.lerp(
            0.94,
            0.65,
            amount,
          );
        blendJoint(pelvisRef.current, 0);
        blendJoint(spineRef.current, boarding === "bicycle" ? 0.42 : 0.16);
        blendJoint(
          headRef.current,
          -0.22 + 0.075 * Math.sin(t * 2.1),
          0.06 * Math.sin(t * 1.3),
        );
        for (const side of [-1, 1]) {
          const tap =
            Math.sin(t * 16 + side * 1.57) * 0.085 + Math.sin(t * 23) * 0.025;
          blendJoint(
            side < 0 ? leftThighRef.current : rightThighRef.current,
            boarding === "bicycle" ? -0.83 : -1.46,
            0,
            boarding === "bicycle"
              ? side *
                  (0.28 + (side < 0 ? 1.75 * Math.sin(amount * Math.PI) : 0))
              : 0,
          );
          blendJoint(
            side < 0 ? leftKneeRef.current : rightKneeRef.current,
            boarding === "bicycle" ? 1.15 : 1.55,
          );
          blendJoint(
            side < 0 ? leftShoulderRef.current : rightShoulderRef.current,
            -0.86 + tap * 0.35,
            -side * 0.1,
          );
          blendJoint(
            side < 0 ? leftElbowRef.current : rightElbowRef.current,
            boarding ? -0.46 : -0.95 + tap,
            side * 0.1 * Math.sin(t * 3),
          );
        }
      }
    } else if (pose === "standing") {
      // Relaxed standing in interior
      if (pelvisRef.current) {
        pelvisRef.current.position.set(0, 0.94 + Math.sin(t * 2.0) * 0.008, 0);
        pelvisRef.current.rotation.set(0, 0, 0);
      }
      if (spineRef.current)
        spineRef.current.rotation.set(Math.sin(t * 2.0) * 0.015, 0, 0);
      if (headRef.current)
        headRef.current.rotation.set(0, Math.sin(t * 0.7) * 0.05, 0);
      if (leftThighRef.current) leftThighRef.current.rotation.set(0, 0, 0);
      if (rightThighRef.current) rightThighRef.current.rotation.set(0, 0, 0);
      if (leftKneeRef.current) leftKneeRef.current.rotation.set(0, 0, 0);
      if (rightKneeRef.current) rightKneeRef.current.rotation.set(0, 0, 0);
      if (leftAnkleRef.current) leftAnkleRef.current.rotation.set(0, 0, 0);
      if (rightAnkleRef.current) rightAnkleRef.current.rotation.set(0, 0, 0);

      if (!isFemale) {
        if (rightShoulderRef.current && rightElbowRef.current) {
          rightShoulderRef.current.rotation.set(-0.58, -0.22, 0.28);
          rightElbowRef.current.rotation.set(-1.75, 0, 0);
        }
        if (leftShoulderRef.current && leftElbowRef.current) {
          leftShoulderRef.current.rotation.set(0.04, 0, -0.08);
          leftElbowRef.current.rotation.set(-0.15, 0, 0);
        }
      } else {
        if (leftShoulderRef.current && leftElbowRef.current) {
          leftShoulderRef.current.rotation.set(0.06, 0, -0.08);
          leftElbowRef.current.rotation.set(-0.18, 0, 0);
        }
        if (rightShoulderRef.current && rightElbowRef.current) {
          rightShoulderRef.current.rotation.set(-0.08, 0, 0.08);
          rightElbowRef.current.rotation.set(-0.16, 0, 0);
        }
      }
    } else if (pose === "biking") {
      if (pelvisRef.current) {
        pelvisRef.current.position.set(0, 0.68, 0);
        pelvisRef.current.rotation.set(
          0.42,
          steeringAngle * 0.08,
          -steeringAngle * 0.32,
        );
      }
      if (spineRef.current)
        spineRef.current.rotation.set(
          0.15,
          steeringAngle * 0.12,
          -steeringAngle * 0.18,
        );
      if (headRef.current)
        headRef.current.rotation.set(
          -0.48,
          steeringAngle * 0.18,
          -steeringAngle * 0.12,
        );
      if (leftShoulderRef.current && rightShoulderRef.current) {
        leftShoulderRef.current.rotation.set(
          -0.78,
          0.12 - steeringAngle * 0.18,
          -0.08,
        );
        rightShoulderRef.current.rotation.set(
          -0.78,
          -0.12 - steeringAngle * 0.18,
          0.08,
        );
      }
      if (leftElbowRef.current && rightElbowRef.current) {
        leftElbowRef.current.rotation.set(-0.35, steeringAngle * 0.12, 0);
        rightElbowRef.current.rotation.set(-0.35, steeringAngle * 0.12, 0);
      }
      animCycle.current += dt * speed * 35;
      const pedalCycle = animCycle.current;
      if (leftThighRef.current && rightThighRef.current) {
        leftThighRef.current.rotation.x = -0.65 + Math.sin(pedalCycle) * 0.35;
        rightThighRef.current.rotation.x = -0.65 - Math.sin(pedalCycle) * 0.35;
      }
      if (leftKneeRef.current && rightKneeRef.current) {
        leftKneeRef.current.rotation.x = 1.05 - Math.sin(pedalCycle) * 0.35;
        rightKneeRef.current.rotation.x = 1.05 + Math.sin(pedalCycle) * 0.35;
      }
    } else if (pose === "driving") {
      if (pelvisRef.current) {
        pelvisRef.current.position.set(0, 0.38, -0.1);
        pelvisRef.current.rotation.set(-0.12, 0, 0);
      }
      if (spineRef.current)
        spineRef.current.rotation.set(0, steeringAngle * 0.08, 0);
      if (headRef.current)
        headRef.current.rotation.set(0.1, steeringAngle * 0.16, 0);
      if (leftThighRef.current && rightThighRef.current) {
        leftThighRef.current.rotation.x = -1.15;
        rightThighRef.current.rotation.x = -1.15;
      }
      if (leftKneeRef.current && rightKneeRef.current) {
        leftKneeRef.current.rotation.x = 1.25;
        rightKneeRef.current.rotation.x = 1.25;
      }
      if (leftShoulderRef.current && rightShoulderRef.current) {
        leftShoulderRef.current.rotation.set(
          -0.55,
          0.2 - steeringAngle * 0.24,
          0,
        );
        rightShoulderRef.current.rotation.set(
          -0.55,
          -0.2 - steeringAngle * 0.24,
          0,
        );
      }
      if (leftElbowRef.current && rightElbowRef.current) {
        leftElbowRef.current.rotation.set(-0.45, steeringAngle * 0.12, 0);
        rightElbowRef.current.rotation.set(-0.45, steeringAngle * 0.12, 0);
      }
    }
  });

  const legMat = isFemale ? mats.femaleDenim : mats.maleChinos;
  const armMat = isFemale ? mats.femaleCoat : mats.maleSweatshirt;
  const shoeMat = isFemale ? mats.femaleBoot : mats.shoeWhite;

  return (
    <group ref={rootRef}>
      {/* ================= PELVIS / HIPS ================= */}
      <group ref={pelvisRef} position={[0, 0.94, 0]}>
        <mesh
          geometry={geo.pelvisGeo}
          material={legMat}
          castShadow
          receiveShadow
        />

        {/* ================= SPINE & UPPER TORSO ================= */}
        <group ref={spineRef} position={[0, 0.08, 0]}>
          <group ref={chestRef}>
            {/* Male Crewneck Sweatshirt Torso */}
            {!isFemale && (
              <group>
                <mesh
                  geometry={geo.torsoGeo}
                  material={mats.maleSweatshirt}
                  castShadow
                  receiveShadow
                />
                {/* Ribbed Crew Collar */}
                <mesh
                  position={[0, 0.495, 0.01]}
                  rotation={[Math.PI / 2, 0, 0]}
                  material={mats.maleSweatshirt}
                >
                  <torusGeometry args={[0.075, 0.018, 10, 24]} />
                </mesh>
                {/* Ribbed Waist Hem */}
                <mesh
                  position={[0, 0.025, 0]}
                  scale={[1.14, 1, 0.78]}
                  rotation={[Math.PI / 2, 0, 0]}
                  material={mats.maleSweatshirt}
                >
                  <torusGeometry args={[0.155, 0.022, 10, 24]} />
                </mesh>
                {/* Cargo Sleeve Pocket Detail */}
                <mesh
                  position={[-0.225, 0.34, 0.02]}
                  rotation={[0, 0, 0.1]}
                  material={mats.maleSweatshirt}
                  castShadow
                >
                  <boxGeometry args={[0.03, 0.09, 0.07]} />
                </mesh>
              </group>
            )}

            {/* Female Tailored Trench Coat & Turtleneck */}
            {isFemale && (
              <group>
                {/* Inner Dark Turtleneck */}
                <mesh
                  geometry={geo.torsoGeo}
                  material={mats.femaleTurtleneck}
                  castShadow
                />
                {/* Turtleneck Collar */}
                <mesh
                  position={[0, 0.52, 0.01]}
                  material={mats.femaleTurtleneck}
                >
                  <cylinderGeometry args={[0.056, 0.062, 0.07, 18]} />
                </mesh>

                {/* Open Camel Wool Trench Coat (Left & Right Tailored Panels) */}
                <mesh
                  position={[0, 0.24, -0.02]}
                  scale={[1.14, 1.02, 0.84]}
                  material={mats.femaleCoat}
                  castShadow
                >
                  <cylinderGeometry
                    args={[
                      0.165,
                      0.145,
                      0.46,
                      20,
                      1,
                      false,
                      Math.PI * 0.16,
                      Math.PI * 1.68,
                    ]}
                  />
                </mesh>

                {/* Sculpted Trench Lapels */}
                {[-1, 1].map((sx) => (
                  <mesh
                    key={sx}
                    position={[sx * 0.095, 0.36, 0.115]}
                    rotation={[0.08, sx * 0.25, -sx * 0.12]}
                    material={mats.femaleCoat}
                    castShadow
                  >
                    <boxGeometry args={[0.075, 0.24, 0.02]} />
                  </mesh>
                ))}

                {/* Waist Belt & Gold Buckle */}
                <mesh
                  position={[0, 0.13, 0]}
                  scale={[1.14, 1, 0.82]}
                  rotation={[Math.PI / 2, 0, 0]}
                  material={mats.femaleCoat}
                >
                  <torusGeometry args={[0.132, 0.016, 8, 24]} />
                </mesh>
                <mesh position={[0, 0.13, 0.12]} material={mats.goldAccent}>
                  <boxGeometry args={[0.052, 0.042, 0.018]} />
                </mesh>
              </group>
            )}

            {/* Female Flowing Trench Coat Skirt */}
            {isFemale && (
              <group ref={coatTailRef} position={[0, 0.06, -0.01]}>
                <mesh
                  position={[0, -0.22, 0]}
                  scale={[1.16, 1, 0.86]}
                  material={mats.femaleCoat}
                  castShadow
                >
                  <cylinderGeometry
                    args={[
                      0.148,
                      0.195,
                      0.44,
                      20,
                      1,
                      true,
                      Math.PI * 0.15,
                      Math.PI * 1.7,
                    ]}
                  />
                </mesh>
              </group>
            )}

            {/* ================= ANATOMICAL HEAD & FACE ================= */}
            <group ref={headRef} position={[0, 0.51, 0.015]}>
              {/* Neck */}
              <mesh position={[0, 0.045, 0]} material={mats.skin} castShadow>
                <cylinderGeometry args={[0.048, 0.056, 0.11, 16]} />
              </mesh>

              {/* Head Cranium + Jawline */}
              <group position={[0, 0.185, 0.01]}>
                {/* Upper Cranium */}
                <mesh
                  scale={[0.92, 1.06, 0.98]}
                  material={mats.skin}
                  castShadow
                >
                  <sphereGeometry args={[0.115, 24, 24]} />
                </mesh>
                {/* Sculpted Lower Jaw & Chin */}
                <mesh
                  position={[0, -0.055, 0.018]}
                  scale={[0.78, 0.85, 0.88]}
                  material={mats.skin}
                  castShadow
                >
                  <sphereGeometry args={[0.088, 20, 20]} />
                </mesh>

                {/* Ears */}
                {[-1, 1].map((sx) => (
                  <mesh
                    key={sx}
                    position={[sx * 0.104, -0.01, -0.005]}
                    scale={[0.45, 0.85, 0.6]}
                    material={mats.skin}
                  >
                    <sphereGeometry args={[0.028, 12, 12]} />
                  </mesh>
                ))}

                {/* Nose */}
                <mesh
                  position={[0, -0.012, 0.106]}
                  rotation={[-0.25, 0, 0]}
                  material={mats.skin}
                >
                  <coneGeometry args={[0.016, 0.045, 10]} />
                </mesh>

                {/* Eyes (Sclera + Iris) & Eyebrows */}
                {[-1, 1].map((sx) => (
                  <group key={sx} position={[sx * 0.04, 0.015, 0.095]}>
                    {/* Sclera */}
                    <mesh scale={[1.1, 0.78, 0.6]} material={mats.eyeWhite}>
                      <sphereGeometry args={[0.016, 12, 12]} />
                    </mesh>
                    {/* Iris */}
                    <mesh
                      position={[0, 0, 0.007]}
                      scale={[0.95, 0.95, 0.6]}
                      material={mats.iris}
                    >
                      <sphereGeometry args={[0.009, 10, 10]} />
                    </mesh>
                    {/* Eyebrow */}
                    <mesh
                      position={[0, 0.022, 0.004]}
                      rotation={[0, sx * -0.1, sx * -0.06]}
                      material={mats.hair}
                    >
                      <boxGeometry args={[0.032, 0.007, 0.008]} />
                    </mesh>
                  </group>
                ))}

                {/* Lips / Mouth */}
                <mesh
                  position={[0, -0.052, 0.092]}
                  scale={[1.25, 0.5, 0.6]}
                  material={mats.lip}
                >
                  <sphereGeometry args={[0.016, 12, 12]} />
                </mesh>

                {/* Hair Styles */}
                {!isFemale ? (
                  /* Male Short Styled Hair (Image 1) */
                  <group>
                    <mesh
                      position={[0, 0.042, -0.012]}
                      scale={[0.98, 0.92, 1.02]}
                      material={mats.hair}
                      castShadow
                    >
                      <sphereGeometry
                        args={[
                          0.118,
                          22,
                          22,
                          0,
                          Math.PI * 2,
                          0,
                          Math.PI * 0.62,
                        ]}
                      />
                    </mesh>
                    {/* Front Volume Sweep */}
                    <mesh
                      position={[0.01, 0.088, 0.055]}
                      rotation={[0.35, 0.1, -0.1]}
                      scale={[1.1, 0.55, 0.8]}
                      material={mats.hair}
                    >
                      <sphereGeometry args={[0.065, 16, 16]} />
                    </mesh>
                  </group>
                ) : (
                  /* Female Shoulder-Length Hair with Bangs (Image 2) */
                  <group>
                    <mesh
                      position={[0, 0.038, -0.015]}
                      scale={[1.02, 0.95, 1.05]}
                      material={mats.hair}
                      castShadow
                    >
                      <sphereGeometry
                        args={[
                          0.122,
                          22,
                          22,
                          0,
                          Math.PI * 2,
                          0,
                          Math.PI * 0.68,
                        ]}
                      />
                    </mesh>
                    {/* Forehead Bangs / Fringe */}
                    <mesh
                      position={[0, 0.065, 0.082]}
                      rotation={[0.45, 0, 0]}
                      scale={[1.35, 0.65, 0.5]}
                      material={mats.hair}
                    >
                      <sphereGeometry args={[0.062, 16, 16]} />
                    </mesh>
                    {/* Flowing Back & Side Hair Strands */}
                    <group ref={hairBackRef} position={[0, 0.01, -0.04]}>
                      <mesh
                        position={[0, -0.11, -0.055]}
                        scale={[1.2, 1, 0.55]}
                        material={mats.hair}
                        castShadow
                      >
                        <capsuleGeometry args={[0.085, 0.16, 8, 16]} />
                      </mesh>
                      {[-1, 1].map((sx) => (
                        <mesh
                          key={sx}
                          position={[sx * 0.095, -0.09, 0.01]}
                          rotation={[0.05, 0, sx * 0.08]}
                          material={mats.hair}
                          castShadow
                        >
                          <capsuleGeometry args={[0.032, 0.16, 6, 12]} />
                        </mesh>
                      ))}
                    </group>
                  </group>
                )}
              </group>
            </group>

            {/* ================= LEFT ARM (Shoulder -> Elbow -> Hand) ================= */}
            <group
              ref={leftShoulderRef}
              position={[isFemale ? -0.2 : -0.23, 0.42, 0]}
            >
              {/* Shoulder Deltoid Cap */}
              <mesh material={armMat} castShadow>
                <sphereGeometry args={[0.062, 16, 16]} />
              </mesh>
              <mesh geometry={geo.upperArmGeo} material={armMat} castShadow />

              {/* Elbow Joint */}
              <group ref={leftElbowRef} position={[0, -0.29, 0]}>
                <mesh material={armMat} castShadow>
                  <sphereGeometry args={[0.048, 14, 14]} />
                </mesh>
                <mesh geometry={geo.forearmGeo} material={armMat} castShadow />

                {/* Wrist & Sculpted Hand */}
                <group position={[0, -0.26, 0]}>
                  <mesh
                    position={[0, -0.03, 0.005]}
                    scale={[0.75, 1.15, 0.55]}
                    material={mats.skin}
                    castShadow
                  >
                    <sphereGeometry args={[0.042, 14, 14]} />
                  </mesh>
                  {/* Thumb */}
                  <mesh
                    position={[0.025, -0.025, 0.022]}
                    rotation={[0.4, 0, -0.4]}
                    material={mats.skin}
                  >
                    <capsuleGeometry args={[0.011, 0.025, 6, 8]} />
                  </mesh>

                  {/* Female White Structured Handbag */}
                  {isFemale && (
                    <group ref={handbagRef} position={[-0.03, -0.1, 0.03]}>
                      <mesh castShadow material={mats.shoeWhite}>
                        <boxGeometry args={[0.09, 0.14, 0.16]} />
                      </mesh>
                      <mesh
                        position={[0, 0.09, 0]}
                        rotation={[0, Math.PI / 2, 0]}
                        material={mats.shoeWhite}
                      >
                        <torusGeometry args={[0.045, 0.008, 8, 16, Math.PI]} />
                      </mesh>
                      <mesh
                        position={[-0.046, 0.02, 0]}
                        material={mats.goldAccent}
                      >
                        <boxGeometry args={[0.008, 0.025, 0.03]} />
                      </mesh>
                    </group>
                  )}
                </group>
              </group>
            </group>

            {/* ================= RIGHT ARM (Shoulder -> Elbow -> Hand) ================= */}
            <group
              ref={rightShoulderRef}
              position={[isFemale ? 0.2 : 0.23, 0.42, 0]}
            >
              <mesh material={armMat} castShadow>
                <sphereGeometry args={[0.062, 16, 16]} />
              </mesh>
              <mesh geometry={geo.upperArmGeo} material={armMat} castShadow />

              {/* Elbow Joint */}
              <group ref={rightElbowRef} position={[0, -0.29, 0]}>
                <mesh material={armMat} castShadow>
                  <sphereGeometry args={[0.048, 14, 14]} />
                </mesh>
                <mesh geometry={geo.forearmGeo} material={armMat} castShadow />

                {/* Wrist & Sculpted Hand */}
                <group position={[0, -0.26, 0]}>
                  <mesh
                    position={[0, -0.03, 0.005]}
                    scale={[0.75, 1.15, 0.55]}
                    material={mats.skin}
                    castShadow
                  >
                    <sphereGeometry args={[0.042, 14, 14]} />
                  </mesh>
                  <mesh
                    position={[-0.025, -0.025, 0.022]}
                    rotation={[0.4, 0, 0.4]}
                    material={mats.skin}
                  >
                    <capsuleGeometry args={[0.011, 0.025, 6, 8]} />
                  </mesh>

                  {/* Male Smartphone (Image 1) */}
                  {!isFemale && (
                    <mesh
                      position={[0.01, -0.04, 0.03]}
                      rotation={[0.2, 0, 0]}
                      material={mats.darkTrim}
                    >
                      <boxGeometry args={[0.014, 0.115, 0.062]} />
                    </mesh>
                  )}
                </group>
              </group>
            </group>
          </group>
        </group>

        {/* ================= LEFT LEG (Hip -> Thigh -> Knee -> Shin -> Ankle -> Shoe) ================= */}
        <group ref={leftThighRef} position={[-0.105, -0.06, 0]}>
          <mesh material={legMat} castShadow>
            <sphereGeometry args={[0.092, 16, 16]} />
          </mesh>
          <mesh
            geometry={geo.thighGeo}
            material={legMat}
            castShadow
            receiveShadow
          />

          {/* Knee Joint */}
          <group ref={leftKneeRef} position={[0, -0.43, 0]}>
            <mesh material={legMat} castShadow>
              <sphereGeometry args={[0.064, 16, 16]} />
            </mesh>
            <mesh
              geometry={geo.shinGeo}
              material={legMat}
              castShadow
              receiveShadow
            />

            {/* Ankle & Sculpted Shoe */}
            <group ref={leftAnkleRef} position={[0, -0.4, 0]}>
              <mesh material={shoeMat} castShadow>
                <sphereGeometry args={[0.048, 12, 12]} />
              </mesh>
              <mesh
                position={[0, -0.02, 0.04]}
                geometry={geo.shoeGeo}
                material={shoeMat}
                castShadow
                receiveShadow
              />
              {/* Shoe Outsole */}
              <mesh position={[0, -0.056, 0.042]} material={mats.sole}>
                <boxGeometry args={[0.105, 0.022, 0.25]} />
              </mesh>
            </group>
          </group>
        </group>

        {/* ================= RIGHT LEG (Hip -> Thigh -> Knee -> Shin -> Ankle -> Shoe) ================= */}
        <group ref={rightThighRef} position={[0.105, -0.06, 0]}>
          <mesh material={legMat} castShadow>
            <sphereGeometry args={[0.092, 16, 16]} />
          </mesh>
          <mesh
            geometry={geo.thighGeo}
            material={legMat}
            castShadow
            receiveShadow
          />

          {/* Knee Joint */}
          <group ref={rightKneeRef} position={[0, -0.43, 0]}>
            <mesh material={legMat} castShadow>
              <sphereGeometry args={[0.064, 16, 16]} />
            </mesh>
            <mesh
              geometry={geo.shinGeo}
              material={legMat}
              castShadow
              receiveShadow
            />

            {/* Ankle & Sculpted Shoe */}
            <group ref={rightAnkleRef} position={[0, -0.4, 0]}>
              <mesh material={shoeMat} castShadow>
                <sphereGeometry args={[0.048, 12, 12]} />
              </mesh>
              <mesh
                position={[0, -0.02, 0.04]}
                geometry={geo.shoeGeo}
                material={shoeMat}
                castShadow
                receiveShadow
              />
              <mesh position={[0, -0.056, 0.042]} material={mats.sole}>
                <boxGeometry args={[0.105, 0.022, 0.25]} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};
