// import React, { useEffect, useRef } from 'react';
// import { useFrame } from '@react-three/fiber';
// import { Float, Text } from '@react-three/drei';
// import * as THREE from 'three';
// import { MansionId } from '../../types/testsprite';
// import { AvatarModel } from '../Characters/AvatarModel';
// import { AvatarGender } from '../../types/testsprite';

// interface InteriorSceneProps {
//   mansionId: MansionId;
//   gender: AvatarGender;
//   onExit: () => void;
// }

// export const InteriorScene: React.FC<InteriorSceneProps> = ({
//   mansionId,
//   gender,
//   onExit,
// }) => {
//   const avatarRef = useRef<THREE.Group>(null);
//   const keysRef = useRef({ up: false, down: false, left: false, right: false, action: false });

//   useEffect(() => {
//     const setKey = (event: KeyboardEvent, pressed: boolean) => {
//       switch (event.code) {
//         case 'ArrowUp': case 'KeyW': keysRef.current.up = pressed; break;
//         case 'ArrowDown': case 'KeyS': keysRef.current.down = pressed; break;
//         case 'ArrowLeft': case 'KeyA': keysRef.current.left = pressed; break;
//         case 'ArrowRight': case 'KeyD': keysRef.current.right = pressed; break;
//         case 'KeyE': keysRef.current.action = pressed; break;
//       }
//     };
//     const onKeyDown = (event: KeyboardEvent) => setKey(event, true);
//     const onKeyUp = (event: KeyboardEvent) => setKey(event, false);
//     window.addEventListener('keydown', onKeyDown);
//     window.addEventListener('keyup', onKeyUp);
//     return () => {
//       window.removeEventListener('keydown', onKeyDown);
//       window.removeEventListener('keyup', onKeyUp);
//     };
//   }, []);

//   useFrame((state, delta) => {
//     const avatar = avatarRef.current;
//     if (!avatar) return;

//     const keys = keysRef.current;
//     const moveX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
//     const moveZ = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
//     const moveLength = Math.hypot(moveX, moveZ);

//     if (moveLength > 0) {
//       const speed = 3.8;
//       avatar.position.x += (moveX / moveLength) * speed * Math.min(delta, 0.05);
//       avatar.position.z += (moveZ / moveLength) * speed * Math.min(delta, 0.05);
//       avatar.position.x = THREE.MathUtils.clamp(avatar.position.x, -7.4, 7.4);
//       avatar.position.z = THREE.MathUtils.clamp(avatar.position.z, -5.6, 5.6);
//       avatar.rotation.y = Math.atan2(moveX, moveZ);

//       if (keys.action && avatar.position.z > 5.0 && Math.abs(avatar.position.x) < 2.0) {
//         onExit();
//       }
//     }

//     const targetCamera = new THREE.Vector3(
//       avatar.position.x,
//       3.6,
//       avatar.position.z + 9.8
//     );
//     state.camera.position.lerp(targetCamera, 1 - Math.exp(-delta * 4));
//     state.camera.lookAt(avatar.position.x, 1.8, avatar.position.z);
//   });

//   return (
//     <group position={[0, 0, 0]}>
//       <color attach="background" args={[mansionId === 'hero' ? '#dbeafe' : '#e2e8f0']} />

//       {/* Interior Ambient & Warm Room Lighting */}
//       <ambientLight intensity={1.15} color="#fffaf0" />
//       <hemisphereLight args={['#dbeafe', '#78716c', 1.1]} />
//       <directionalLight position={[10, 15, 8]} intensity={2.2} castShadow color="#fffbeb" />

//       {/* Ceiling */}
//       <mesh position={[0, 9.2, 0]} receiveShadow>
//         <boxGeometry args={[18, 0.18, 14]} />
//         <meshStandardMaterial color="#f8fafc" roughness={0.82} />
//       </mesh>

//       {/* Room Floor (Hardwood / Polished Concrete) */}
//       <mesh position={[0, -0.05, 0]} receiveShadow>
//         <boxGeometry args={[18, 0.1, 14]} />
//         <meshStandardMaterial
//           color={
//             mansionId === 'hero'
//               ? '#78350f' // Warm mahogany floor
//               : mansionId === 'skills'
//               ? '#1e293b' // Industrial slate
//               : mansionId === 'experience'
//               ? '#cbd5e1' // Marble tiles
//               : '#090d16' // Dark showroom
//           }
//           roughness={0.4}
//         />
//       </mesh>

//       {/* Center Persian / Themed Area Rug */}
//       <mesh position={[0, 0.02, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
//         <planeGeometry args={[10, 7]} />
//         <meshStandardMaterial
//           color={
//             mansionId === 'hero'
//               ? '#991b1b'
//               : mansionId === 'skills'
//               ? '#3b82f6'
//               : mansionId === 'experience'
//               ? '#047857'
//               : '#f59e0b'
//           }
//           roughness={0.8}
//         />
//       </mesh>

//       {/* Back Wall */}
//       <mesh position={[0, 4.5, -6.8]} receiveShadow>
//         <boxGeometry args={[18, 9, 0.4]} />
//         <meshStandardMaterial
//           color={
//             mansionId === 'hero'
//               ? '#f1f5f9'
//               : mansionId === 'skills'
//               ? '#0f172a'
//               : mansionId === 'experience'
//               ? '#f8fafc'
//               : '#020617'
//           }
//           roughness={0.7}
//         />
//       </mesh>

//       {/* Left Wall */}
//       <mesh position={[-8.8, 4.5, 0]} receiveShadow>
//         <boxGeometry args={[0.4, 9, 14]} />
//         <meshStandardMaterial color="#1e293b" roughness={0.7} />
//       </mesh>

//       {/* Right Wall */}
//       <mesh position={[8.8, 4.5, 0]} receiveShadow>
//         <boxGeometry args={[0.4, 9, 14]} />
//         <meshStandardMaterial color="#1e293b" roughness={0.7} />
//       </mesh>

//       {/* THEMED 3D INTERIOR PROPS PER MANSION */}
//       {mansionId === 'hero' && (
//         // Warm living room with a sofa, coffee table, and bookcases
//         <group position={[0, 0, -2]}>
//           <group position={[0, 0, -3.2]}>
//             <mesh position={[0, 0.8, 0]} castShadow>
//               <boxGeometry args={[5.4, 1.2, 1.8]} />
//               <meshStandardMaterial color="#168a9a" roughness={0.72} />
//             </mesh>
//             <mesh position={[0, 1.55, -0.75]} castShadow>
//               <boxGeometry args={[5.4, 1.5, 0.28]} />
//               <meshStandardMaterial color="#168a9a" roughness={0.78} />
//             </mesh>
//             {[-1.8, 0, 1.8].map((seatX) => (
//               <mesh key={seatX} position={[seatX, 1.35, 0.15]} castShadow>
//                 <boxGeometry args={[1.5, 0.25, 1.25]} />
//                 <meshStandardMaterial color="#38bdf8" roughness={0.68} />
//               </mesh>
//             ))}
//           </group>
//           <mesh position={[0, 0.95, 0.8]} castShadow>
//             <boxGeometry args={[3.4, 0.18, 1.8]} />
//             <meshStandardMaterial color="#d6b38b" roughness={0.62} />
//           </mesh>
//           {/* Executive Desk */}
//           <mesh position={[-3.2, 0.85, -2]} castShadow>
//             <boxGeometry args={[3.2, 0.1, 1.8]} />
//             <meshStandardMaterial color="#451a03" roughness={0.4} />
//           </mesh>
//           <mesh position={[-4.5, 0.42, -2]} castShadow>
//             <boxGeometry args={[0.2, 0.8, 1.6]} />
//             <meshStandardMaterial color="#451a03" />
//           </mesh>
//           <mesh position={[-1.9, 0.42, -2]} castShadow>
//             <boxGeometry args={[0.2, 0.8, 1.6]} />
//             <meshStandardMaterial color="#451a03" />
//           </mesh>
//           {/* Desk Lamp */}
//           <mesh position={[-4.0, 1.3, -2]}>
//             <cylinderGeometry args={[0.15, 0.25, 0.2, 8]} />
//             <meshStandardMaterial color="#10b981" />
//           </mesh>
//           <pointLight position={[-4.0, 1.4, -2]} color="#fef08a" intensity={3} distance={5} />

//           {/* Bookcases along back wall */}
//           <mesh position={[4.0, 3.2, -6.4]} castShadow>
//             <boxGeometry args={[5.2, 6.2, 0.8]} />
//             <meshStandardMaterial color="#78350f" roughness={0.5} />
//           </mesh>
//         </group>
//       )}

//       {mansionId === 'skills' && (
//         // Workshop Lab: Toolboards, Server Rack, Tech Hologram
//         <group position={[0, 0, -2]}>
//           {/* Industrial Workbench */}
//           <mesh position={[-3.5, 0.9, -2]} castShadow>
//             <boxGeometry args={[3.8, 0.12, 1.8]} />
//             <meshStandardMaterial color="#334155" metalness={0.8} />
//           </mesh>
//           {/* Server Rack with blinking lights */}
//           <mesh position={[4.5, 3.0, -6.2]} castShadow>
//             <boxGeometry args={[2.5, 5.8, 1.2]} />
//             <meshStandardMaterial color="#0f172a" metalness={0.9} />
//           </mesh>
//           {/* Floating Tech Cube Hologram */}
//           <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5} position={[0, 3.0, -2]}>
//             <mesh>
//               <dodecahedronGeometry args={[0.9, 0]} />
//               <meshStandardMaterial color="#a855f7" wireframe emissive="#a855f7" emissiveIntensity={3} />
//             </mesh>
//           </Float>
//         </group>
//       )}

//       {mansionId === 'experience' && (
//         // Trophy Room / Gallery: Marble Pedestals, Golden Statuettes
//         <group position={[0, 0, -2]}>
//           {[-4, -1.5, 1.5, 4].map((px, i) => (
//             <group key={i} position={[px, 0, -3]}>
//               <mesh position={[0, 0.75, 0]} castShadow>
//                 <cylinderGeometry args={[0.45, 0.5, 1.5, 16]} />
//                 <meshStandardMaterial color="#e2e8f0" />
//               </mesh>
//               {/* Golden Award / Trophy */}
//               <mesh position={[0, 1.8, 0]} castShadow>
//                 <torusKnotGeometry args={[0.22, 0.08, 32, 8]} />
//                 <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.1} />
//               </mesh>
//               <spotLight position={[0, 4, 0]} color="#fef08a" intensity={4} distance={6} angle={0.5} />
//             </group>
//           ))}
//         </group>
//       )}

//       {mansionId === 'projects' && (
//         // Exhibition Room: Hologram Pedestals with Live Rotating Polyhedra
//         <group position={[0, 0, -2]}>
//           {[-3.5, 0, 3.5].map((px, i) => (
//             <group key={i} position={[px, 0, -2]}>
//               <mesh position={[0, 0.6, 0]} castShadow>
//                 <cylinderGeometry args={[0.7, 0.8, 1.2, 16]} />
//                 <meshStandardMaterial color="#020617" roughness={0.2} metalness={0.9} />
//               </mesh>
//               <Float speed={2.5} rotationIntensity={0.8} floatIntensity={0.4} position={[0, 2.2, 0]}>
//                 <mesh>
//                   {i === 0 && <torusKnotGeometry args={[0.5, 0.15, 64, 16]} />}
//                   {i === 1 && <octahedronGeometry args={[0.65, 0]} />}
//                   {i === 2 && <icosahedronGeometry args={[0.6, 1]} />}
//                   <meshStandardMaterial color="#38bdf8" wireframe emissive="#38bdf8" emissiveIntensity={2.5} />
//                 </mesh>
//               </Float>
//             </group>
//           ))}
//         </group>
//       )}

//       {/* 3D INTERACTIVE EXIT DOOR (PRD Section 4.4: Walking to door prompts Exit Building) */}
//       <group position={[0, 0, 6.2]} onClick={onExit}>
//         {/* Door Frame */}
//         <mesh position={[0, 2.8, 0]}>
//           <boxGeometry args={[3.2, 5.4, 0.3]} />
//           <meshStandardMaterial color="#334155" metalness={0.7} />
//         </mesh>
//         {/* Door Leaf */}
//         <mesh position={[0, 2.6, -0.05]}>
//           <boxGeometry args={[2.8, 4.8, 0.12]} />
//           <meshStandardMaterial color="#451a03" roughness={0.4} />
//         </mesh>
//         {/* Brass Door Handle */}
//         <mesh position={[1.1, 2.6, -0.15]} rotation={[0, 0, Math.PI / 2]}>
//           <cylinderGeometry args={[0.03, 0.03, 0.22, 8]} />
//           <meshStandardMaterial color="#fbbf24" metalness={0.9} />
//         </mesh>

//         {/* Illuminated 3D EXIT Sign */}
//         <group position={[0, 5.6, -0.2]}>
//           <mesh>
//             <boxGeometry args={[2.0, 0.6, 0.1]} />
//             <meshStandardMaterial color="#065f46" />
//           </mesh>
//           <Text
//             position={[0, 0, 0.06]}
//             fontSize={0.28}
//             color="#ecfdf5"
//             anchorX="center"
//             anchorY="middle"
//             fontWeight="bold"
//           >
//             EXIT TO OVERWORLD
//           </Text>
//         </group>
//       </group>

//       {/* Walkable avatar */}
//       <group ref={avatarRef} position={[1.8, 0, 0.8]} scale={[2.1, 2.1, 2.1]}>
//         <AvatarModel gender={gender} pose="walking" speed={1.2} />
//       </group>
//     </group>
//   );
// };

import React, { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import * as THREE from 'three';
import { MansionId, AvatarGender } from '../../types/testsprite';
import { AvatarModel } from '../Characters/AvatarModel';
// import { Wall } from '../Mansions/HeroMansion';
// Shared pieces exported from HeroMansion so inside and outside always match.
// Adjust this path if HeroMansion lives in a different folder.
import {
  Balloons,
  BallPit,
  BeanBag,
  Box,
  Bunting,
  Frame,
  KidsTable,
  Opening,
  PendantLamp,
  PlayFort,
  Rug,
  Sofa,
  Teepee,
  ToyBlocks,
  ToyChest,
  TRIM,
  Wall,
  WOOD_DARK,
  useHouseTextures,
} from '../Mansions/HeroMansion';

interface InteriorSceneProps {
  mansionId: MansionId;
  gender: AvatarGender;
  onExit: () => void;
}

/* -------------------------------------------------------------------------- */
/*  Hero house playground (room is 17.2 x 13.2, ceiling at 9.2, front open    */
/*  towards the camera like a dolls'-house cutaway)                           */
/* -------------------------------------------------------------------------- */

const ROOM_H = 9.2;
const DOOR_X = -2.8; // exit door sits in the back wall, facing the camera

interface Rect {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

// Furniture footprints the avatar can't walk through
const HERO_COLLIDERS: Rect[] = [
  { minX: -1.9, maxX: 1.9, minZ: -0.4, maxZ: 3.4 }, // kids table
  { minX: -8.6, maxX: -6.5, minZ: -2.8, maxZ: 2.4 }, // sofa
  { minX: -8.6, maxX: -7.0, minZ: -6.6, maxZ: -3.3 }, // toy chest
  { minX: -8.4, maxX: -5.2, minZ: 2.7, maxZ: 5.9 }, // teepee
  { minX: -4.7, maxX: -2.5, minZ: 4.3, maxZ: 6.5 }, // bean bag
  { minX: 1.1, maxX: 3.3, minZ: 4.5, maxZ: 6.7 }, // bean bag
  { minX: 4.5, maxX: 8.6, minZ: -5.6, maxZ: -2.2 }, // play fort
  { minX: 0.3, maxX: 4.7, minZ: -4.65, maxZ: -3.55 }, // slide
  { minX: 3.9, maxX: 8.6, minZ: 1.3, maxZ: 5.5 }, // ball pit
];

const AVATAR_RADIUS = 0.55;

const HeroRoom: React.FC<{ onExit: () => void; promptRef: React.RefObject<THREE.Group> }> = ({
  onExit,
  promptRef,
}) => {
  const tex = useHouseTextures();

  const sideWindows: Opening[] = [-3.2, 3.2].map((c) => ({
    center: c,
    width: 3.2,
    sill: 3.2,
    height: 3.4,
    kind: 'window',
  }));
  const backOpenings: Opening[] = [
    { center: -7, width: 2.4, sill: 3.2, height: 3.4, kind: 'window' },
    { center: DOOR_X, width: 3.2, sill: 0, height: 6.2, kind: 'door', open: 0 },
    { center: 2.6, width: 2.6, sill: 3.2, height: 3.4, kind: 'window' },
  ];

  return (
    <group>
      {/* Wood floor (same boards as the exterior view) */}
      <Box s={[18.2, 0.12, 14]} p={[0, -0.06, 0]} c="#ffffff" map={tex.floor} r={0.5} />

      {/* Walls with real window + door openings */}
      <Wall length={18.2} position={[0, 0, -6.85]} interior={1} height={ROOM_H} openings={backOpenings} />
      <Wall
        length={13.2}
        position={[-8.85, 0, 0]}
        rotationY={Math.PI / 2}
        interior={1}
        height={ROOM_H}
        openings={sideWindows}
      />
      <Wall
        length={13.2}
        position={[8.85, 0, 0]}
        rotationY={Math.PI / 2}
        interior={-1}
        height={ROOM_H}
        openings={sideWindows}
      />

      {/* Ceiling + beams */}
      <Box s={[18.2, 0.2, 13.4]} p={[0, ROOM_H + 0.1, 0]} c="#f7f3ea" r={0.9} />
      {[-6, -3, 3, 6].map((bx) => (
        <Box key={bx} s={[0.5, 0.5, 13.2]} p={[bx, ROOM_H - 0.25, 0]} c={WOOD_DARK} r={0.6} />
      ))}

      {/* Baseboards */}
      <Box s={[4.2, 0.45, 0.12]} p={[-6.5, 0.22, -6.54]} c={TRIM} r={0.5} cast={false} />
      <Box s={[9.8, 0.45, 0.12]} p={[3.7, 0.22, -6.54]} c={TRIM} r={0.5} cast={false} />
      {[-8.54, 8.54].map((bx) => (
        <Box key={bx} s={[0.12, 0.45, 13.2]} p={[bx, 0.22, 0]} c={TRIM} r={0.5} cast={false} />
      ))}

      {/* Exit door: sign, click target and "press E" prompt */}
      <group position={[DOOR_X, 7.1, -6.5]}>
        <Box s={[2.9, 0.6, 0.1]} c="#065f46" r={0.5} />
        <Text position={[0, 0, 0.07]} fontSize={0.26} color="#ecfdf5" anchorX="center" anchorY="middle" fontWeight="bold">
          EXIT TO OVERWORLD
        </Text>
      </group>
      <Box s={[6, 1, 0.14]} p={[DOOR_X, 8.3, -6.53]} c={WOOD_DARK} r={0.55} />
      <Text
        position={[DOOR_X, 8.3, -6.44]}
        fontSize={0.48}
        color="#fff3d6"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        HOME PLAYGROUND
      </Text>
      <mesh
        position={[DOOR_X, 3.1, -6.4]}
        onClick={onExit}
        onPointerOver={() => (document.body.style.cursor = 'pointer')}
        onPointerOut={() => (document.body.style.cursor = 'auto')}
      >
        <boxGeometry args={[3.2, 6.2, 0.1]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <group ref={promptRef} position={[DOOR_X, 4.6, -5.6]} visible={false}>
        <Box s={[3.1, 0.65, 0.08]} c="#0f172a" r={0.6} cast={false} />
        <Text position={[0, 0, 0.06]} fontSize={0.28} color="#ffffff" anchorX="center" anchorY="middle">
          Press E to exit
        </Text>
      </group>

      {/* Wall art */}
      <group position={[-8.5, 5.2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <Frame position={[0, 0, 0]} art="#7dd3fc" />
      </group>
      <group position={[8.5, 5.2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <Frame position={[0, 0, 0]} art="#fca5a5" />
      </group>

      {/* Central play area */}
      <Rug position={[0, 0, 1.5]} />
      <KidsTable position={[0, 0, 1.5]} />
      <PendantLamp position={[0, 0, 1.5]} ceil={ROOM_H} />
      <ToyBlocks position={[-3.2, 0.04, 3.4]} />

      {/* Lounge corner (left) */}
      <Sofa position={[-7.6, 0, -0.2]} rotationY={Math.PI / 2} color="#26a6b8" accent="#f2b84b" teddy />
      <ToyChest position={[-7.9, 0, -4.9]} />
      <Teepee position={[-6.8, 0, 4.3]} />
      <BeanBag position={[-3.6, 0, 5.4]} color="#ef6f6c" />
      <BeanBag position={[2.2, 0, 5.6]} color="#f2b84b" />

      {/* Active play (right): fort + slide down the middle, ball pit in front */}
      <group position={[6, 0, -4.1]} scale={0.85}>
        <PlayFort position={[0, 0, 0]} />
      </group>
      <BallPit position={[6.2, 0, 3.4]} />

      {/* Decoration */}
      <Bunting ceil={ROOM_H} half={6.2} x={-4.4} />
      <group scale={0.9}>
        <Balloons position={[0, 0, -6.4]} />
      </group>

      {/* Warm lights (the pendant adds the main one) */}
      <pointLight position={[-6, 5.5, -0.2]} color="#fde68a" intensity={5} distance={10} />
      <pointLight position={[5, 5.5, 2]} color="#fff1d6" intensity={5} distance={12} />
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  Scene                                                                     */
/* -------------------------------------------------------------------------- */

export const InteriorScene: React.FC<InteriorSceneProps> = ({ mansionId, gender, onExit }) => {
  const avatarRef = useRef<THREE.Group>(null);
  const promptRef = useRef<THREE.Group>(null);
  const camTarget = useRef(new THREE.Vector3());
  const exitedRef = useRef(false);
  const keysRef = useRef({ up: false, down: false, left: false, right: false, action: false });
  const isHero = mansionId === 'hero';

  useEffect(() => {
    const setKey = (event: KeyboardEvent, pressed: boolean) => {
      switch (event.code) {
        case 'ArrowUp': case 'KeyW': keysRef.current.up = pressed; break;
        case 'ArrowDown': case 'KeyS': keysRef.current.down = pressed; break;
        case 'ArrowLeft': case 'KeyA': keysRef.current.left = pressed; break;
        case 'ArrowRight': case 'KeyD': keysRef.current.right = pressed; break;
        case 'KeyE': keysRef.current.action = pressed; break;
      }
    };
    const onKeyDown = (event: KeyboardEvent) => setKey(event, true);
    const onKeyUp = (event: KeyboardEvent) => setKey(event, false);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      document.body.style.cursor = 'auto';
    };
  }, []);

  useFrame((state, delta) => {
    const avatar = avatarRef.current;
    if (!avatar) return;

    const keys = keysRef.current;
    const moveX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    const moveZ = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
    const moveLength = Math.hypot(moveX, moveZ);

    const bounds = isHero
      ? { minX: -7.9, maxX: 7.9, minZ: -6.0, maxZ: 5.9 }
      : { minX: -7.4, maxX: 7.4, minZ: -5.6, maxZ: 5.6 };

    const blocked = (px: number, pz: number) =>
      isHero &&
      HERO_COLLIDERS.some(
        (c) =>
          px > c.minX - AVATAR_RADIUS &&
          px < c.maxX + AVATAR_RADIUS &&
          pz > c.minZ - AVATAR_RADIUS &&
          pz < c.maxZ + AVATAR_RADIUS
      );

    if (moveLength > 0) {
      const step = 3.8 * Math.min(delta, 0.05);
      const nx = THREE.MathUtils.clamp(avatar.position.x + (moveX / moveLength) * step, bounds.minX, bounds.maxX);
      if (!blocked(nx, avatar.position.z)) avatar.position.x = nx;
      const nz = THREE.MathUtils.clamp(avatar.position.z + (moveZ / moveLength) * step, bounds.minZ, bounds.maxZ);
      if (!blocked(avatar.position.x, nz)) avatar.position.z = nz;
      avatar.rotation.y = Math.atan2(moveX, moveZ);
    }

    // Exit: door in the back wall (hero house) or the original front door
    const nearExit = isHero
      ? avatar.position.z < -5.2 && Math.abs(avatar.position.x - DOOR_X) < 2.0
      : avatar.position.z > 5.0 && Math.abs(avatar.position.x) < 2.0;
    if (promptRef.current) promptRef.current.visible = nearExit;
    if (keys.action && nearExit && !exitedRef.current) {
      exitedRef.current = true;
      onExit();
    }

    camTarget.current.set(avatar.position.x, 3.6, avatar.position.z + 9.8);
    state.camera.position.lerp(camTarget.current, 1 - Math.exp(-delta * 4));
    state.camera.lookAt(avatar.position.x, 1.8, avatar.position.z);
  });

  return (
    <group position={[0, 0, 0]}>
      <color attach="background" args={[isHero ? '#dbeafe' : '#e2e8f0']} />

      {/* Lighting */}
      <ambientLight intensity={isHero ? 0.6 : 1.15} color="#fffaf0" />
      <hemisphereLight args={['#dbeafe', isHero ? '#c8b79c' : '#78716c', isHero ? 0.8 : 1.1]} />
      <directionalLight
        position={[10, 15, 8]}
        intensity={isHero ? 1.6 : 2.2}
        castShadow
        color="#fffbeb"
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-camera-near={1}
        shadow-camera-far={40}
      />

      {isHero ? (
        <HeroRoom onExit={onExit} promptRef={promptRef} />
      ) : (
        <>
          {/* Ceiling */}
          <mesh position={[0, 9.2, 0]} receiveShadow>
            <boxGeometry args={[18, 0.18, 14]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.82} />
          </mesh>

          {/* Room Floor */}
          <mesh position={[0, -0.05, 0]} receiveShadow>
            <boxGeometry args={[18, 0.1, 14]} />
            <meshStandardMaterial
              color={mansionId === 'skills' ? '#1e293b' : mansionId === 'experience' ? '#cbd5e1' : '#090d16'}
              roughness={0.4}
            />
          </mesh>

          {/* Center Rug */}
          <mesh position={[0, 0.02, 0.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[10, 7]} />
            <meshStandardMaterial
              color={mansionId === 'skills' ? '#3b82f6' : mansionId === 'experience' ? '#047857' : '#f59e0b'}
              roughness={0.8}
            />
          </mesh>

          {/* Back Wall */}
          <mesh position={[0, 4.5, -6.8]} receiveShadow>
            <boxGeometry args={[18, 9, 0.4]} />
            <meshStandardMaterial
              color={mansionId === 'skills' ? '#0f172a' : mansionId === 'experience' ? '#f8fafc' : '#020617'}
              roughness={0.7}
            />
          </mesh>

          {/* Side Walls */}
          {[-8.8, 8.8].map((wx) => (
            <mesh key={wx} position={[wx, 4.5, 0]} receiveShadow>
              <boxGeometry args={[0.4, 9, 14]} />
              <meshStandardMaterial color="#1e293b" roughness={0.7} />
            </mesh>
          ))}

          {mansionId === 'skills' && (
            <group position={[0, 0, -2]}>
              <mesh position={[-3.5, 0.9, -2]} castShadow>
                <boxGeometry args={[3.8, 0.12, 1.8]} />
                <meshStandardMaterial color="#334155" metalness={0.8} />
              </mesh>
              <mesh position={[4.5, 3.0, -6.2]} castShadow>
                <boxGeometry args={[2.5, 5.8, 1.2]} />
                <meshStandardMaterial color="#0f172a" metalness={0.9} />
              </mesh>
              <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5} position={[0, 3.0, -2]}>
                <mesh>
                  <dodecahedronGeometry args={[0.9, 0]} />
                  <meshStandardMaterial color="#a855f7" wireframe emissive="#a855f7" emissiveIntensity={3} />
                </mesh>
              </Float>
            </group>
          )}

          {mansionId === 'experience' && (
            <group position={[0, 0, -2]}>
              {[-4, -1.5, 1.5, 4].map((px, i) => (
                <group key={i} position={[px, 0, -3]}>
                  <mesh position={[0, 0.75, 0]} castShadow>
                    <cylinderGeometry args={[0.45, 0.5, 1.5, 16]} />
                    <meshStandardMaterial color="#e2e8f0" />
                  </mesh>
                  <mesh position={[0, 1.8, 0]} castShadow>
                    <torusKnotGeometry args={[0.22, 0.08, 32, 8]} />
                    <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.1} />
                  </mesh>
                  <spotLight position={[0, 4, 0]} color="#fef08a" intensity={4} distance={6} angle={0.5} />
                </group>
              ))}
            </group>
          )}

          {mansionId === 'projects' && (
            <group position={[0, 0, -2]}>
              {[-3.5, 0, 3.5].map((px, i) => (
                <group key={i} position={[px, 0, -2]}>
                  <mesh position={[0, 0.6, 0]} castShadow>
                    <cylinderGeometry args={[0.7, 0.8, 1.2, 16]} />
                    <meshStandardMaterial color="#020617" roughness={0.2} metalness={0.9} />
                  </mesh>
                  <Float speed={2.5} rotationIntensity={0.8} floatIntensity={0.4} position={[0, 2.2, 0]}>
                    <mesh>
                      {i === 0 && <torusKnotGeometry args={[0.5, 0.15, 64, 16]} />}
                      {i === 1 && <octahedronGeometry args={[0.65, 0]} />}
                      {i === 2 && <icosahedronGeometry args={[0.6, 1]} />}
                      <meshStandardMaterial color="#38bdf8" wireframe emissive="#38bdf8" emissiveIntensity={2.5} />
                    </mesh>
                  </Float>
                </group>
              ))}
            </group>
          )}

          {/* Original front exit door for the other buildings */}
          <group position={[0, 0, 6.2]} onClick={onExit}>
            <mesh position={[0, 2.8, 0]}>
              <boxGeometry args={[3.2, 5.4, 0.3]} />
              <meshStandardMaterial color="#334155" metalness={0.7} />
            </mesh>
            <mesh position={[0, 2.6, -0.05]}>
              <boxGeometry args={[2.8, 4.8, 0.12]} />
              <meshStandardMaterial color="#451a03" roughness={0.4} />
            </mesh>
            <mesh position={[1.1, 2.6, -0.15]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.03, 0.03, 0.22, 8]} />
              <meshStandardMaterial color="#fbbf24" metalness={0.9} />
            </mesh>
            <group position={[0, 5.6, -0.2]}>
              <mesh>
                <boxGeometry args={[2.0, 0.6, 0.1]} />
                <meshStandardMaterial color="#065f46" />
              </mesh>
              <Text position={[0, 0, 0.06]} fontSize={0.28} color="#ecfdf5" anchorX="center" anchorY="middle" fontWeight="bold">
                EXIT TO OVERWORLD
              </Text>
            </group>
          </group>
        </>
      )}

      {/* Walkable avatar: spawns at the door in the hero house */}
      <group ref={avatarRef} position={isHero ? [DOOR_X, 0, -4.6] : [1.8, 0, 0.8]} scale={[2.1, 2.1, 2.1]}>
        <AvatarModel gender={gender} pose="walking" speed={1.2} />
      </group>
    </group>
  );
};
