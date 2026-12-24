// import React from "react";
// import { Text } from "@react-three/drei";
// import { MansionWaypoint } from "../../types/testsprite";

// interface HeroMansionProps {
//   waypoint: MansionWaypoint;
// }

// const LoungeSofa: React.FC<{
//   position: [number, number, number];
//   color: string;
// }> = ({ position, color }) => (
//   <group position={position}>
//     <mesh position={[0, 0.75, 0]} castShadow>
//       <boxGeometry args={[4.8, 1.15, 1.7]} />
//       <meshStandardMaterial color={color} roughness={0.78} />
//     </mesh>
//     <mesh position={[0, 1.55, -0.72]} castShadow>
//       <boxGeometry args={[4.8, 1.65, 0.28]} />
//       <meshStandardMaterial color={color} roughness={0.82} />
//     </mesh>
//     {[-1.85, 0, 1.85].map((seatZ) => (
//       <mesh key={seatZ} position={[0, 1.35, seatZ]} castShadow>
//         <boxGeometry args={[1.35, 0.28, 0.65]} />
//         <meshStandardMaterial color="#0ea5e9" roughness={0.7} />
//       </mesh>
//     ))}
//   </group>
// );

// const ActivityTable: React.FC<{
//   position: [number, number, number];
//   rotation?: number;
// }> = ({ position, rotation = 0 }) => (
//   <group position={position} rotation={[0, rotation, 0]}>
//     <mesh position={[0, 1.15, 0]} castShadow>
//       <boxGeometry args={[3.2, 0.18, 1.8]} />
//       <meshStandardMaterial color="#d6b38b" roughness={0.62} />
//     </mesh>
//     {[-1.25, 1.25].map((x) =>
//       [-0.65, 0.65].map((z) => (
//         <mesh key={`${x}-${z}`} position={[x, 0.55, z]} castShadow>
//           <boxGeometry args={[0.12, 1.1, 0.12]} />
//           <meshStandardMaterial color="#b45309" roughness={0.68} />
//         </mesh>
//       )),
//     )}
//   </group>
// );

// const Plant: React.FC<{ position: [number, number, number] }> = ({
//   position,
// }) => (
//   <group position={position}>
//     <mesh position={[0, 0.72, 0]} castShadow>
//       <cylinderGeometry args={[0.48, 0.34, 1.25, 14]} />
//       <meshStandardMaterial color="#b45309" roughness={0.75} />
//     </mesh>
//     {[0, 1.05, 2.1, 3.15, 4.2, 5.25].map((angle) => (
//       <mesh
//         key={angle}
//         position={[Math.cos(angle) * 0.32, 1.55, Math.sin(angle) * 0.32]}
//         rotation={[0.15, angle, 0.55]}
//         castShadow
//       >
//         <sphereGeometry args={[0.58, 12, 8]} />
//         <meshStandardMaterial color="#16a34a" roughness={0.68} />
//       </mesh>
//     ))}
//   </group>
// );

// export const HeroMansion: React.FC<HeroMansionProps> = ({ waypoint }) => {
//   const [x, y, z] = waypoint.coordinates;
//   const buildingPos = waypoint.buildingCoordinates || [x + 8, y, z];

//   return (
//     <group position={buildingPos}>
//       {/* Raised stone foundation */}
//       <mesh position={[0, 0.35, 0]} receiveShadow>
//         <boxGeometry args={[26, 0.7, 22]} />
//         <meshStandardMaterial color="#d6d3d1" roughness={0.82} />
//       </mesh>

//       {/* Warm wood floor */}
//       <mesh position={[-0.5, 0.75, 0]} receiveShadow>
//         <boxGeometry args={[24, 0.12, 20]} />
//         <meshStandardMaterial color="#c7b49a" roughness={0.78} />
//       </mesh>

//       {[-8, -4, 0, 4, 8].map((floorZ) => (
//         <mesh key={floorZ} position={[-0.5, 0.83, floorZ]}>
//           <boxGeometry args={[23.8, 0.015, 0.025]} />
//           <meshStandardMaterial color="#a79479" roughness={0.9} />
//         </mesh>
//       ))}

//       {/* Wide entrance steps */}
//       {[-2.8, -1.8, -0.8].map((stepX, i) => (
//         <mesh
//           key={stepX}
//           position={[stepX - 10.2, 0.28 + i * 0.2, 0]}
//           receiveShadow
//         >
//           <boxGeometry args={[2.4, 0.22, 8]} />
//           <meshStandardMaterial color="#94a3b8" roughness={0.82} />
//         </mesh>
//       ))}

//       {/* Cutaway room walls */}
//       <mesh position={[10.8, 5.6, 0]} castShadow receiveShadow>
//         <boxGeometry args={[0.55, 9.8, 20.8]} />
//         <meshStandardMaterial color="#e8e3dc" roughness={0.72} />
//       </mesh>
//       {[-10.2, 10.2].map((wallZ) => (
//         <mesh key={wallZ} position={[0.5, 5.6, wallZ]} castShadow receiveShadow>
//           <boxGeometry args={[21, 9.8, 0.55]} />
//           <meshStandardMaterial color="#eeeae3" roughness={0.72} />
//         </mesh>
//       ))}

//       {/* Front entrance frame */}
//       <group position={[-11.15, 0, 0]}>
//         <mesh position={[0, 4.8, -4.4]} castShadow>
//           <boxGeometry args={[0.45, 8.4, 0.45]} />
//           <meshStandardMaterial color="#d7bd96" roughness={0.58} />
//         </mesh>
//         <mesh position={[0, 4.8, 4.4]} castShadow>
//           <boxGeometry args={[0.45, 8.4, 0.45]} />
//           <meshStandardMaterial color="#d7bd96" roughness={0.58} />
//         </mesh>
//         <mesh position={[0, 8.7, 0]} castShadow>
//           <boxGeometry args={[0.45, 0.45, 9.2]} />
//           <meshStandardMaterial color="#d7bd96" roughness={0.58} />
//         </mesh>
//         <mesh position={[0.25, 4.6, 0]} castShadow>
//           <boxGeometry args={[0.12, 7.8, 2.6]} />
//           <meshStandardMaterial color="#7c4a32" roughness={0.52} />
//         </mesh>
//       </group>

//       {/* Broad, simple roof */}
//       <mesh position={[0.3, 11.1, 0]} castShadow receiveShadow>
//         <boxGeometry args={[23.5, 0.65, 21.8]} />
//         <meshStandardMaterial color="#536273" roughness={0.55} />
//       </mesh>
//       <mesh position={[0.3, 10.72, 0]}>
//         <boxGeometry args={[23.2, 0.08, 21.5]} />
//         <meshStandardMaterial color="#d7b98c" roughness={0.72} />
//       </mesh>

//       {/* Large windows on the side walls */}
//       {[-5.8, 0, 5.8].map((windowZ) => (
//         <group key={windowZ}>
//           <mesh position={[10.53, 6.8, windowZ]}>
//             <boxGeometry args={[0.08, 3.1, 3.4]} />
//             <meshPhysicalMaterial
//               color="#bae6fd"
//               roughness={0.08}
//               metalness={0.05}
//               transparent
//               opacity={0.72}
//             />
//           </mesh>
//         </group>
//       ))}

//       {/* Central activity rug */}
//       <mesh
//         position={[-1.2, 0.86, 0]}
//         rotation={[-Math.PI / 2, 0, 0]}
//         receiveShadow
//       >
//         <planeGeometry args={[7.2, 5.1]} />
//         <meshStandardMaterial color="#e6b84a" roughness={0.92} />
//       </mesh>

//       {/* Lounge sofas */}
//       <LoungeSofa position={[-4.8, 0.8, -6.8]} color="#26a6b8" />
//       <LoungeSofa position={[-4.8, 0.8, 6.8]} color="#26a6b8" />

//       {/* Low coffee tables */}
//       {[-6.8, 6.8].map((tableZ) => (
//         <group key={tableZ} position={[-1.1, 0, tableZ]}>
//           <mesh position={[0, 1.05, 0]} castShadow>
//             <boxGeometry args={[3.2, 0.16, 1.55]} />
//             <meshStandardMaterial color="#f4ede1" roughness={0.72} />
//           </mesh>
//           {[-1.2, 1.2].map((x) => (
//             <mesh key={x} position={[x, 0.52, 0]} castShadow>
//               <boxGeometry args={[0.12, 1.05, 1.05]} />
//               <meshStandardMaterial color="#b45309" roughness={0.65} />
//             </mesh>
//           ))}
//         </group>
//       ))}

//       {/* Activity tables */}
//       <ActivityTable position={[5.7, 0.8, -5.4]} />
//       <ActivityTable position={[5.7, 0.8, 5.4]} />

//       {/* Chairs tucked around the tables */}
//       {[-5.4, 5.4].map((chairZ) => (
//         <group key={chairZ} position={[6.7, 0.8, chairZ]}>
//           <mesh position={[0, 0.9, 0]} castShadow>
//             <boxGeometry args={[1.1, 0.18, 1.1]} />
//             <meshStandardMaterial color="#a78b71" roughness={0.78} />
//           </mesh>
//           <mesh position={[0, 1.5, -0.48]} castShadow>
//             <boxGeometry args={[1.1, 1.1, 0.16]} />
//             <meshStandardMaterial color="#a78b71" roughness={0.78} />
//           </mesh>
//           {[-0.42, 0.42].map((legX) => (
//             <mesh key={legX} position={[legX, 0.43, 0]}>
//               <boxGeometry args={[0.1, 0.86, 0.1]} />
//               <meshStandardMaterial color="#7c4a32" roughness={0.75} />
//             </mesh>
//           ))}
//         </group>
//       ))}

//       {/* Plants, toy lamps, and playful wall details */}
//       <Plant position={[-8.8, 0.8, -8.6]} />
//       <Plant position={[-8.8, 0.8, 8.6]} />
//       <Plant position={[8.7, 0.8, -8.7]} />
//       <Plant position={[8.7, 0.8, 8.7]} />

//       {[-6.4, 0, 6.4].map((toyZ) => (
//         <group key={toyZ} position={[9.1, 2.4, toyZ]}>
//           <mesh castShadow>
//             <sphereGeometry args={[0.42, 12, 12]} />
//             <meshStandardMaterial
//               color="#f97316"
//               emissive="#fb923c"
//               emissiveIntensity={0.75}
//               roughness={0.5}
//             />
//           </mesh>
//           <pointLight color="#fed7aa" intensity={2.5} distance={5} />
//         </group>
//       ))}

//       {/* Playground sign */}
//       <Text
//         position={[10.72, 8.9, 0]}
//         rotation={[0, -Math.PI / 2, 0]}
//         fontSize={0.58}
//         color="#334155"
//         anchorX="center"
//         anchorY="middle"
//         fontWeight="bold"
//       >
//         HOME PLAYGROUND
//       </Text>

//       {/* Warm interior lighting */}
//       <pointLight
//         position={[1, 8.5, 0]}
//         color="#fff7ed"
//         intensity={16}
//         distance={23}
//         decay={2}
//       />
//       <pointLight
//         position={[-8.5, 4.5, -6]}
//         color="#fde68a"
//         intensity={5}
//         distance={10}
//       />
//       <pointLight
//         position={[-8.5, 4.5, 6]}
//         color="#fde68a"
//         intensity={5}
//         distance={10}
//       />
//     </group>
//   );
// };


// METHOD 2

// import React, { useLayoutEffect, useMemo, useRef } from 'react';
// import * as THREE from 'three';
// import { Text } from '@react-three/drei';
// import { MansionWaypoint } from '../../types/testsprite';

// interface HeroMansionProps {
//   waypoint: MansionWaypoint;
//   /** Hide roof + ceiling + gables to look into the house from above. */
//   showRoof?: boolean;
// }

// type Vec3 = [number, number, number];

// /* -------------------------------------------------------------------------- */
// /*  Palette & key dimensions                                                  */
// /* -------------------------------------------------------------------------- */

// const WALL = '#f1ebe0';
// const TRIM = '#fbf8f2';
// const DOOR = '#1f6f78';
// const WOOD_DARK = '#6b4a32';
// const WOOD_MID = '#b8895b';
// const ROOF = '#4b5a6a';
// const FY = 0.82; // finished floor height (top of the floor boards)
// const WALL_BASE = 0.7; // top of foundation
// const WALL_H = 10; // wall height from foundation
// const CEIL = WALL_BASE + WALL_H - 0.15 - FY; // ceiling height in floor-local space

// /* -------------------------------------------------------------------------- */
// /*  Procedural textures (no external assets)                                  */
// /* -------------------------------------------------------------------------- */

// const mulberry = (seed: number) => () => {
//   seed |= 0;
//   seed = (seed + 0x6d2b79f5) | 0;
//   let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
//   t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
//   return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
// };

// const canvasTexture = (
//   size: number,
//   repeat: [number, number],
//   draw: (ctx: CanvasRenderingContext2D, size: number) => void
// ) => {
//   const canvas = document.createElement('canvas');
//   canvas.width = canvas.height = size;
//   const ctx = canvas.getContext('2d')!;
//   draw(ctx, size);
//   const tex = new THREE.CanvasTexture(canvas);
//   tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
//   tex.repeat.set(repeat[0], repeat[1]);
//   tex.colorSpace = THREE.SRGBColorSpace;
//   tex.anisotropy = 8;
//   return tex;
// };

// const useHouseTextures = () => {
//   const textures = useMemo(() => {
//     const floor = canvasTexture(512, [3, 3], (ctx, size) => {
//       const rand = mulberry(7);
//       const rows = 8;
//       const h = size / rows;
//       for (let r = 0; r < rows; r++) {
//         ctx.fillStyle = `hsl(32 ${26 + rand() * 10}% ${60 + rand() * 9}%)`;
//         ctx.fillRect(0, r * h, size, h);
//         for (let k = 0; k < 24; k++) {
//           const y = r * h + rand() * h;
//           ctx.strokeStyle = `rgba(90,60,30,${0.05 + rand() * 0.09})`;
//           ctx.lineWidth = 1;
//           ctx.beginPath();
//           ctx.moveTo(0, y);
//           ctx.bezierCurveTo(size * 0.3, y + (rand() - 0.5) * 4, size * 0.65, y + (rand() - 0.5) * 4, size, y);
//           ctx.stroke();
//         }
//         ctx.fillStyle = 'rgba(60,40,20,0.55)';
//         ctx.fillRect(0, r * h, size, 2);
//         ctx.fillRect(rand() * size, r * h, 2, h);
//       }
//     });

//     const shingles = canvasTexture(512, [7, 3], (ctx, size) => {
//       const rand = mulberry(21);
//       const rows = 14;
//       const cols = 7;
//       const h = size / rows;
//       const w = size / cols;
//       for (let r = 0; r < rows; r++) {
//         const off = r % 2 ? w / 2 : 0;
//         for (let c = -1; c <= cols; c++) {
//           ctx.fillStyle = `hsl(212 ${12 + rand() * 8}% ${30 + rand() * 10}%)`;
//           ctx.fillRect(c * w + off, r * h, w - 1.5, h);
//           ctx.fillStyle = 'rgba(0,0,0,0.28)';
//           ctx.fillRect(c * w + off, r * h + h - 3, w - 1.5, 3);
//         }
//       }
//     });

//     const stone = canvasTexture(512, [6, 1], (ctx, size) => {
//       const rand = mulberry(99);
//       ctx.fillStyle = '#9a948a';
//       ctx.fillRect(0, 0, size, size);
//       const rows = 5;
//       const h = size / rows;
//       for (let r = 0; r < rows; r++) {
//         let x = -rand() * 40;
//         while (x < size) {
//           const w = 50 + rand() * 70;
//           ctx.fillStyle = `hsl(35 ${5 + rand() * 8}% ${62 + rand() * 14}%)`;
//           ctx.fillRect(x + 2, r * h + 2, w - 4, h - 4);
//           x += w;
//         }
//       }
//     });

//     return { floor, shingles, stone };
//   }, []);

//   useLayoutEffect(() => () => Object.values(textures).forEach((t) => t.dispose()), [textures]);
//   return textures;
// };

// /* -------------------------------------------------------------------------- */
// /*  Tiny primitives to keep the scene readable                                */
// /* -------------------------------------------------------------------------- */

// interface BoxProps {
//   s: Vec3;
//   p?: Vec3;
//   c: string;
//   rot?: Vec3;
//   r?: number;
//   m?: number;
//   map?: THREE.Texture;
//   cast?: boolean;
//   receive?: boolean;
// }

// const Box: React.FC<BoxProps> = ({ s, p, c, rot, r = 0.7, m = 0, map, cast = true, receive = true }) => (
//   <mesh position={p} rotation={rot} castShadow={cast} receiveShadow={receive}>
//     <boxGeometry args={s} />
//     <meshStandardMaterial color={c} roughness={r} metalness={m} map={map} />
//   </mesh>
// );

// interface CylProps {
//   rad: number | [number, number];
//   h: number;
//   p?: Vec3;
//   c: string;
//   r?: number;
//   seg?: number;
//   rot?: Vec3;
//   emissive?: string;
// }

// const Cyl: React.FC<CylProps> = ({ rad, h, p, c, r = 0.7, seg = 20, rot, emissive }) => {
//   const [top, bottom] = Array.isArray(rad) ? rad : [rad, rad];
//   return (
//     <mesh position={p} rotation={rot} castShadow receiveShadow>
//       <cylinderGeometry args={[top, bottom, h, seg]} />
//       <meshStandardMaterial color={c} roughness={r} emissive={emissive} emissiveIntensity={emissive ? 1 : 0} />
//     </mesh>
//   );
// };

// const Ball: React.FC<{ p: Vec3; rad: number; c: string; r?: number; scale?: Vec3 }> = ({
//   p,
//   rad,
//   c,
//   r = 0.8,
//   scale,
// }) => (
//   <mesh position={p} scale={scale} castShadow>
//     <sphereGeometry args={[rad, 20, 14]} />
//     <meshStandardMaterial color={c} roughness={r} />
//   </mesh>
// );

// /* -------------------------------------------------------------------------- */
// /*  Walls with real window / door openings                                    */
// /* -------------------------------------------------------------------------- */

// interface Opening {
//   center: number;
//   width: number;
//   sill: number;
//   height: number;
//   kind: 'window' | 'door';
// }

// interface WallProps {
//   length: number;
//   position: Vec3;
//   rotationY?: number;
//   /** Which local-z direction points into the house (1 or -1). */
//   interior: 1 | -1;
//   openings?: Opening[];
//   thickness?: number;
//   height?: number;
// }

// const Wall: React.FC<WallProps> = ({
//   length,
//   position,
//   rotationY = 0,
//   interior,
//   openings = [],
//   thickness = 0.5,
//   height = WALL_H,
// }) => {
//   const sorted = [...openings].sort((a, b) => a.center - b.center);
//   const pieces: { x: number; y: number; w: number; h: number }[] = [];
//   let cursor = -length / 2;

//   sorted.forEach((o) => {
//     const left = o.center - o.width / 2;
//     const right = o.center + o.width / 2;
//     if (left > cursor) pieces.push({ x: (cursor + left) / 2, y: height / 2, w: left - cursor, h: height });
//     if (o.sill > 0.001) pieces.push({ x: o.center, y: o.sill / 2, w: o.width, h: o.sill });
//     const top = o.sill + o.height;
//     if (top < height) pieces.push({ x: o.center, y: (top + height) / 2, w: o.width, h: height - top });
//     cursor = right;
//   });
//   if (cursor < length / 2) {
//     pieces.push({ x: (cursor + length / 2) / 2, y: height / 2, w: length / 2 - cursor, h: height });
//   }

//   return (
//     <group position={position} rotation={[0, rotationY, 0]}>
//       {pieces.map((pc, i) => (
//         <Box key={i} s={[pc.w, pc.h, thickness]} p={[pc.x, pc.y, 0]} c={WALL} r={0.9} />
//       ))}

//       {sorted.map((o, i) => {
//         const top = o.sill + o.height;
//         const depth = thickness + 0.14;
//         return (
//           <group key={`o${i}`}>
//             {/* frame */}
//             <Box s={[o.width + 0.4, 0.26, depth]} p={[o.center, top + 0.13, 0]} c={TRIM} r={0.5} />
//             {[-1, 1].map((side) => (
//               <Box
//                 key={side}
//                 s={[0.2, o.height, depth]}
//                 p={[o.center + side * (o.width / 2 + 0.1), o.sill + o.height / 2, 0]}
//                 c={TRIM}
//                 r={0.5}
//               />
//             ))}

//             {o.kind === 'window' ? (
//               <>
//                 <Box s={[o.width + 0.6, 0.16, thickness + 0.5]} p={[o.center, o.sill - 0.08, 0]} c={TRIM} r={0.5} />
//                 <mesh position={[o.center, o.sill + o.height / 2, 0]}>
//                   <boxGeometry args={[o.width, o.height, 0.05]} />
//                   <meshPhysicalMaterial
//                     color="#cfeefc"
//                     transparent
//                     opacity={0.26}
//                     roughness={0.04}
//                     metalness={0}
//                     clearcoat={1}
//                     depthWrite={false}
//                   />
//                 </mesh>
//                 <Box s={[0.08, o.height, 0.1]} p={[o.center, o.sill + o.height / 2, 0]} c={TRIM} r={0.5} />
//                 <Box s={[o.width, 0.08, 0.1]} p={[o.center, o.sill + o.height / 2, 0]} c={TRIM} r={0.5} />

//                 {/* shutters outside */}
//                 {[-1, 1].map((side) => (
//                   <Box
//                     key={`sh${side}`}
//                     s={[0.95, o.height + 0.2, 0.1]}
//                     p={[o.center + side * (o.width / 2 + 0.75), o.sill + o.height / 2, -interior * (thickness / 2 + 0.1)]}
//                     c={DOOR}
//                     r={0.55}
//                   />
//                 ))}

//                 {/* curtains + rod inside */}
//                 <Box
//                   s={[o.width + 1.1, 0.08, 0.08]}
//                   p={[o.center, top + 0.55, interior * (thickness / 2 + 0.25)]}
//                   c="#3b2f26"
//                   m={0.4}
//                 />
//                 {[-1, 1].map((side) => (
//                   <Box
//                     key={`cu${side}`}
//                     s={[o.width * 0.24, o.height + 0.9, 0.16]}
//                     p={[o.center + side * (o.width * 0.5 - o.width * 0.1), o.sill + o.height / 2 - 0.15, interior * (thickness / 2 + 0.25)]}
//                     c="#f2c9a0"
//                     r={0.95}
//                   />
//                 ))}
//               </>
//             ) : (
//               <>
//                 {/* door leaf, hinged and standing open */}
//                 <group
//                   position={[o.center - o.width / 2 + 0.05, o.sill, -interior * (thickness / 2)]}
//                   rotation={[0, -interior * 1.15, 0]}
//                 >
//                   <Box s={[o.width - 0.1, o.height - 0.05, 0.2]} p={[(o.width - 0.1) / 2, o.height / 2, 0]} c={DOOR} r={0.45} />
//                   {[1.9, 5.1].map((py) => (
//                     <Box key={py} s={[o.width - 0.9, 2.2, 0.08]} p={[(o.width - 0.1) / 2, py, 0.12]} c="#25808a" r={0.5} />
//                   ))}
//                   <Ball p={[o.width - 0.45, 3.4, 0.24]} rad={0.14} c="#d9b45a" r={0.25} />
//                 </group>
//               </>
//             )}
//           </group>
//         );
//       })}
//     </group>
//   );
// };

// /* -------------------------------------------------------------------------- */
// /*  Roof                                                                      */
// /* -------------------------------------------------------------------------- */

// const Roof: React.FC<{ shingles: THREE.Texture }> = ({ shingles }) => {
//   const rise = 4;
//   const run = 11.5;
//   const angle = Math.atan(rise / run);
//   const slope = Math.sqrt(run * run + rise * rise) + 0.2;
//   const eaveY = WALL_BASE + WALL_H;

//   const gable = useMemo(() => {
//     const shape = new THREE.Shape();
//     shape.moveTo(-10.5, 0);
//     shape.lineTo(10.5, 0);
//     shape.lineTo(0, 3.5);
//     shape.closePath();
//     return shape;
//   }, []);

//   return (
//     <group>
//       {[1, -1].map((side) => (
//         <group key={side} position={[0, eaveY + 1.8, side * (run / 2)]} rotation={[side * angle, 0, 0]}>
//           <Box s={[24, 0.4, slope]} c="#7d8a99" map={shingles} r={0.6} />
//           {Array.from({ length: 9 }, (_, k) => (
//             <Box key={k} s={[24.02, 0.04, 0.05]} p={[0, 0.21, -slope / 2 + (k + 1) * (slope / 10)]} c="#2f3b47" cast={false} />
//           ))}
//         </group>
//       ))}
//       <Box s={[24.2, 0.35, 0.8]} p={[0, eaveY + 3.95, 0]} c="#3c4856" r={0.5} />

//       {[-10.75, 10.75].map((gx) => (
//         <mesh key={gx} position={[gx, eaveY, 0]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
//           <shapeGeometry args={[gable]} />
//           <meshStandardMaterial color={WALL} roughness={0.9} side={THREE.DoubleSide} />
//         </mesh>
//       ))}

//       {/* chimney */}
//       <Box s={[2, 5, 2]} p={[5, eaveY + 3.7, -4.5]} c="#a85c47" r={0.95} />
//       <Box s={[2.4, 0.3, 2.4]} p={[5, eaveY + 6.3, -4.5]} c="#6e6a64" r={0.8} />
//     </group>
//   );
// };

// /* -------------------------------------------------------------------------- */
// /*  Front porch, garden & exterior details                                    */
// /* -------------------------------------------------------------------------- */

// const Porch: React.FC = () => (
//   <group>
//     <Box s={[4.4, 0.4, 10.4]} p={[-13.2, 0.5, 0]} c="#b99a78" r={0.75} />
//     {[-1, 1].map((side) => (
//       <group key={side}>
//         <Cyl rad={0.24} h={7.6} p={[-15.1, 4.5, side * 4.7]} c={TRIM} r={0.5} />
//         <Box s={[0.7, 0.35, 0.7]} p={[-15.1, 0.9, side * 4.7]} c={TRIM} r={0.5} />
//         <Box s={[0.7, 0.3, 0.7]} p={[-15.1, 8.15, side * 4.7]} c={TRIM} r={0.5} />
//       </group>
//     ))}
//     <Box s={[4.8, 0.35, 10.8]} p={[-13.2, 8.5, 0]} rot={[0, 0, 0.06]} c={ROOF} r={0.55} />
//     {/* steps */}
//     <Box s={[1.1, 0.46, 6]} p={[-15.95, 0.23, 0]} c="#b3ada3" r={0.85} />
//     <Box s={[1.1, 0.22, 6]} p={[-17.05, 0.11, 0]} c="#b3ada3" r={0.85} />
//     {/* lantern */}
//     <Ball p={[-11.4, 6.6, 3.1]} rad={0.2} c="#ffd98a" r={0.3} />
//     <pointLight position={[-11.8, 6.4, 3.1]} color="#ffd9a0" intensity={4} distance={8} />
//   </group>
// );

// const Bush: React.FC<{ position: Vec3; scale?: number }> = ({ position, scale = 1 }) => (
//   <group position={position} scale={scale}>
//     {[
//       [0, 0.9, 0, 1.1],
//       [0.9, 0.7, 0.3, 0.8],
//       [-0.8, 0.65, -0.2, 0.75],
//       [0.2, 0.6, 0.9, 0.7],
//     ].map(([x, y, z, rad], i) => (
//       <Ball key={i} p={[x, y, z]} rad={rad} c={i % 2 ? '#2f8f4e' : '#3aa35d'} r={0.95} />
//     ))}
//   </group>
// );

// const FlowerBed: React.FC<{ position: Vec3 }> = ({ position }) => {
//   const colors = ['#f472b6', '#facc15', '#f97316', '#fb7185', '#c084fc'];
//   return (
//     <group position={position}>
//       <Box s={[1.4, 0.35, 5]} p={[0, 0.18, 0]} c="#5a3d2b" r={1} />
//       {Array.from({ length: 9 }, (_, i) => (
//         <group key={i} position={[((i * 37) % 10) / 10 - 0.5, 0.45, -2.2 + i * 0.55]}>
//           <Cyl rad={0.025} h={0.5} p={[0, 0.15, 0]} c="#3f8f4e" seg={6} />
//           <Ball p={[0, 0.45, 0]} rad={0.2} c={colors[i % colors.length]} r={0.6} />
//         </group>
//       ))}
//     </group>
//   );
// };

// /* -------------------------------------------------------------------------- */
// /*  Furniture & toys (floor-local space: y = 0 is the floor surface)          */
// /* -------------------------------------------------------------------------- */

// const Sofa: React.FC<{ position: Vec3; rotationY?: number; color: string; accent: string; teddy?: boolean }> = ({
//   position,
//   rotationY = 0,
//   color,
//   accent,
//   teddy,
// }) => (
//   <group position={position} rotation={[0, rotationY, 0]}>
//     <Box s={[4.6, 0.7, 1.8]} p={[0, 0.6, 0]} c={color} r={0.88} />
//     <Box s={[4.8, 1.5, 0.45]} p={[0, 1.55, -0.78]} c={color} r={0.9} />
//     {[-1, 1].map((side) => (
//       <Box key={side} s={[0.5, 1.2, 1.9]} p={[side * 2.15, 1.2, 0]} c={color} r={0.9} />
//     ))}
//     {[-0.95, 0.95].map((x) => (
//       <Box key={x} s={[1.85, 0.4, 1.4]} p={[x, 1.15, 0.15]} c={color} r={0.95} />
//     ))}
//     {[-0.95, 0.95].map((x) => (
//       <Box key={`b${x}`} s={[1.7, 1.1, 0.4]} p={[x, 1.8, -0.4]} rot={[-0.25, 0, 0]} c={color} r={0.95} />
//     ))}
//     <Box s={[0.8, 0.8, 0.28]} p={[1.45, 1.65, 0.1]} rot={[-0.2, -0.45, 0.1]} c={accent} r={0.95} />
//     {[-2.1, 2.1].map((x) =>
//       [-0.7, 0.7].map((z) => <Cyl key={`${x}${z}`} rad={[0.06, 0.09]} h={0.3} p={[x, 0.15, z]} c={WOOD_DARK} seg={8} />)
//     )}
//     {teddy && (
//       <group position={[-1.4, 1.55, 0.2]} rotation={[0, 0.4, 0]}>
//         <Ball p={[0, 0.3, 0]} rad={0.42} c="#b98a5e" />
//         <Ball p={[0, 0.95, 0]} rad={0.3} c="#b98a5e" />
//         <Ball p={[-0.22, 1.2, 0]} rad={0.1} c="#b98a5e" />
//         <Ball p={[0.22, 1.2, 0]} rad={0.1} c="#b98a5e" />
//         <Ball p={[0, 0.9, 0.27]} rad={0.1} c="#e6c9a8" />
//         <Ball p={[-0.52, 0.35, 0.1]} rad={0.14} c="#b98a5e" />
//         <Ball p={[0.52, 0.35, 0.1]} rad={0.14} c="#b98a5e" />
//       </group>
//     )}
//   </group>
// );

// const KidsChair: React.FC<{ position: Vec3; rotationY: number; color: string }> = ({ position, rotationY, color }) => (
//   <group position={position} rotation={[0, rotationY, 0]}>
//     <Box s={[1, 0.16, 1]} p={[0, 1, 0]} c={color} r={0.6} />
//     <Box s={[1, 0.95, 0.14]} p={[0, 1.55, -0.43]} c={color} r={0.6} />
//     {[-0.4, 0.4].map((x) =>
//       [-0.4, 0.4].map((z) => <Box key={`${x}${z}`} s={[0.1, 0.95, 0.1]} p={[x, 0.48, z]} c={WOOD_DARK} />)
//     )}
//   </group>
// );

// const KidsTable: React.FC<{ position: Vec3 }> = ({ position }) => {
//   const chairColors = ['#ef6f6c', '#26a6b8', '#f2b84b', '#7fc97f'];
//   return (
//     <group position={position}>
//       <Cyl rad={1.7} h={0.14} p={[0, 1.85, 0]} c="#e9d3b0" r={0.55} seg={36} />
//       <Cyl rad={0.22} h={1.8} p={[0, 0.9, 0]} c={WOOD_MID} />
//       <Cyl rad={0.9} h={0.1} p={[0, 0.05, 0]} c={WOOD_MID} seg={28} />
//       {chairColors.map((col, i) => {
//         const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
//         return (
//           <KidsChair
//             key={i}
//             position={[Math.cos(a) * 2.6, 0, Math.sin(a) * 2.6]}
//             rotationY={Math.atan2(-Math.cos(a), -Math.sin(a))}
//             color={col}
//           />
//         );
//       })}
//       {/* things on the table */}
//       <Box s={[1.1, 0.03, 0.85]} p={[-0.6, 1.94, 0.4]} rot={[0, 0.3, 0]} c="#fffdf6" r={0.9} />
//       <Cyl rad={0.2} h={0.45} p={[0.7, 2.15, -0.5]} c="#ef6f6c" seg={14} />
//       {['#2563eb', '#facc15', '#16a34a'].map((col, i) => (
//         <Cyl key={col} rad={0.03} h={0.6} p={[0.62 + i * 0.08, 2.5, -0.5]} c={col} seg={6} rot={[0, 0, (i - 1) * 0.2]} />
//       ))}
//     </group>
//   );
// };

// const Rug: React.FC<{ position: Vec3 }> = ({ position }) => (
//   <group position={position}>
//     <Cyl rad={4.2} h={0.03} p={[0, 0.02, 0]} c="#d99a3d" r={1} seg={48} />
//     <Cyl rad={3.6} h={0.035} p={[0, 0.03, 0]} c="#ef6f6c" r={1} seg={48} />
//     <Cyl rad={3.0} h={0.04} p={[0, 0.04, 0]} c="#fff1d0" r={1} seg={48} />
//     <Cyl rad={2.5} h={0.045} p={[0, 0.045, 0]} c="#26a6b8" r={1} seg={48} />
//   </group>
// );

// const BeanBag: React.FC<{ position: Vec3; color: string }> = ({ position, color }) => (
//   <group position={position}>
//     <Ball p={[0, 0.75, 0]} rad={1.2} c={color} r={0.95} scale={[1, 0.65, 1]} />
//     <Ball p={[0, 1.3, 0.2]} rad={0.7} c={color} r={0.95} scale={[1, 0.55, 1]} />
//   </group>
// );

// const Teepee: React.FC<{ position: Vec3 }> = ({ position }) => (
//   <group position={position}>
//     <mesh position={[0, 2.1, 0]} castShadow>
//       <coneGeometry args={[1.7, 4.2, 8, 1, true]} />
//       <meshStandardMaterial color="#f7f1e3" roughness={0.95} side={THREE.DoubleSide} />
//     </mesh>
//     <mesh position={[0, 1.4, 0]} rotation={[0, Math.PI / 8, 0]}>
//       <coneGeometry args={[1.28, 2.9, 8, 1, true]} />
//       <meshStandardMaterial color="#26a6b8" roughness={0.95} side={THREE.DoubleSide} transparent opacity={0.0} />
//     </mesh>
//     {Array.from({ length: 8 }, (_, i) => {
//       const a = (i / 8) * Math.PI * 2;
//       return (
//         <Box
//           key={i}
//           s={[0.1, 4.5, 0.1]}
//           p={[Math.cos(a) * 0.85, 2.15, Math.sin(a) * 0.85]}
//           rot={[Math.sin(a) * 0.38, 0, -Math.cos(a) * 0.38]}
//           c={WOOD_MID}
//         />
//       );
//     })}
//     {[0.5, 1.3, 2.1].map((y, i) => (
//       <Cyl key={y} rad={[1.55 - i * 0.55, 1.7 - i * 0.55]} h={0.18} p={[0, y, 0]} c={i % 2 ? '#ef6f6c' : '#f2b84b'} seg={8} />
//     ))}
//     <Ball p={[0.2, 0.28, 0.6]} rad={0.6} c="#f2b84b" r={0.95} scale={[1, 0.45, 1]} />
//   </group>
// );

// const ToyChest: React.FC<{ position: Vec3 }> = ({ position }) => (
//   <group position={position}>
//     <Box s={[1.4, 1.2, 3]} p={[0, 0.6, 0]} c="#3b82f6" r={0.55} />
//     <Box s={[1.5, 0.14, 3.1]} p={[0, 1.27, 0]} c="#2563eb" r={0.55} />
//     {[-1, 1].map((z) => (
//       <Box key={z} s={[1.52, 1.3, 0.14]} p={[0, 0.65, z * 0.9]} c="#fbbf24" m={0.3} r={0.4} />
//     ))}
//     <Ball p={[-0.7, 1.5, 0.3]} rad={0.28} c="#ef4444" />
//     <Box s={[0.4, 0.4, 0.4]} p={[0.1, 1.5, -0.8]} rot={[0, 0.5, 0]} c="#22c55e" />
//   </group>
// );

// const LowShelf: React.FC<{ position: Vec3 }> = ({ position }) => {
//   const bins = ['#ef6f6c', '#26a6b8', '#f2b84b', '#7fc97f', '#a78bfa'];
//   return (
//     <group position={position}>
//       <Box s={[1.2, 3, 7.2]} p={[0, 1.5, 0]} c="#c9a27a" r={0.7} />
//       {[-2.9, -0.95, 0.95, 2.9].map((z) => (
//         <Box key={z} s={[0.1, 2.7, 0.1]} p={[-0.62, 1.5, z * 0.5 + 0.0]} c={WOOD_DARK} cast={false} />
//       ))}
//       {bins.map((col, i) => (
//         <Box key={col} s={[0.9, 0.7, 1.15]} p={[-0.45, 0.55, -2.8 + i * 1.4]} c={col} r={0.6} />
//       ))}
//       {bins.slice().reverse().map((col, i) => (
//         <Box key={`t${col}`} s={[0.8, 0.8, 1.0]} p={[-0.15, 3.4, -2.8 + i * 1.4]} c={col} r={0.7} />
//       ))}
//     </group>
//   );
// };

// const ToyBlocks: React.FC<{ position: Vec3 }> = ({ position }) => {
//   const blocks: { p: Vec3; c: string; rot: number; letter?: string }[] = [
//     { p: [0, 0.4, 0], c: '#ef4444', rot: 0.2, letter: 'A' },
//     { p: [0.95, 0.4, 0.3], c: '#3b82f6', rot: -0.1, letter: 'B' },
//     { p: [0.45, 1.2, 0.15], c: '#facc15', rot: 0.4, letter: 'C' },
//     { p: [-1.1, 0.4, 0.9], c: '#22c55e', rot: 0.7 },
//   ];
//   return (
//     <group position={position}>
//       {blocks.map((b, i) => (
//         <group key={i} position={b.p} rotation={[0, b.rot, 0]}>
//           <Box s={[0.8, 0.8, 0.8]} c={b.c} r={0.55} />
//           {b.letter && (
//             <Text position={[0, 0, 0.41]} fontSize={0.5} color="#ffffff" anchorX="center" anchorY="middle">
//               {b.letter}
//             </Text>
//           )}
//         </group>
//       ))}
//     </group>
//   );
// };

// /* ---- indoor play fort with slide + ball pit ------------------------------- */

// const PlayFort: React.FC<{ position: Vec3 }> = ({ position }) => {
//   const slideAngle = Math.atan(2.25 / 4.6);
//   return (
//     <group position={position}>
//       {/* deck */}
//       <Box s={[3.2, 0.2, 3.2]} p={[0, 2.4, 0]} c="#f59e0b" r={0.6} />
//       {[-1.5, 1.5].map((x) =>
//         [-1.5, 1.5].map((z) => <Box key={`${x}${z}`} s={[0.22, 4.8, 0.22]} p={[x, 2.4, z]} c="#ef4444" r={0.5} />)
//       )}
//       {/* guard rails (open on slide + ladder sides) */}
//       <Box s={[3.2, 0.8, 0.12]} p={[0, 3.0, -1.5]} c="#fde68a" r={0.6} />
//       <Box s={[0.12, 0.8, 3.2]} p={[1.5, 3.0, 0]} c="#fde68a" r={0.6} />
//       {[-0.9, 0, 0.9].map((z) => (
//         <Box key={z} s={[0.1, 0.9, 0.1]} p={[-1.5, 3.0, z]} c="#fde68a" cast={false} />
//       ))}
//       {/* canopy */}
//       <mesh position={[0, 5.9, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
//         <coneGeometry args={[2.9, 1.9, 4]} />
//         <meshStandardMaterial color="#3b82f6" roughness={0.6} />
//       </mesh>
//       <Cyl rad={0.03} h={1.2} p={[0, 7.4, 0]} c="#e5e7eb" seg={6} />
//       <Box s={[0.7, 0.4, 0.04]} p={[0.35, 7.7, 0]} c="#ef4444" cast={false} />

//       {/* slide */}
//       <group position={[-3.9, 1.375, 0]} rotation={[0, 0, slideAngle]}>
//         <Box s={[5.12, 0.1, 1.3]} c="#38bdf8" r={0.25} m={0.1} />
//         {[-0.65, 0.65].map((z) => (
//           <Box key={z} s={[5.12, 0.4, 0.1]} p={[0, 0.22, z]} c="#0ea5e9" r={0.4} />
//         ))}
//       </group>

//       {/* ladder */}
//       <group position={[0, 1.2, 2.0]} rotation={[-0.3, 0, 0]}>
//         {[-0.45, 0.45].map((x) => (
//           <Box key={x} s={[0.1, 2.6, 0.12]} p={[x, 0, 0]} c={WOOD_MID} />
//         ))}
//         {Array.from({ length: 6 }, (_, k) => (
//           <Box key={k} s={[0.9, 0.08, 0.12]} p={[0, -1 + k * 0.42, 0]} c="#fde68a" />
//         ))}
//       </group>
//     </group>
//   );
// };

// const BallPit: React.FC<{ position: Vec3 }> = ({ position }) => {
//   const ref = useRef<THREE.InstancedMesh>(null);
//   const balls = useMemo(() => {
//     const rand = mulberry(5);
//     const palette = ['#ef4444', '#3b82f6', '#facc15', '#22c55e', '#f97316', '#a855f7', '#ec4899'];
//     return Array.from({ length: 280 }, () => ({
//       pos: [(rand() - 0.5) * 4.0, 0.45 + rand() * 0.45, (rand() - 0.5) * 3.6] as Vec3,
//       color: palette[Math.floor(rand() * palette.length)],
//     }));
//   }, []);

//   useLayoutEffect(() => {
//     const mesh = ref.current;
//     if (!mesh) return;
//     const dummy = new THREE.Object3D();
//     const color = new THREE.Color();
//     balls.forEach((b, i) => {
//       dummy.position.set(...b.pos);
//       dummy.updateMatrix();
//       mesh.setMatrixAt(i, dummy.matrix);
//       mesh.setColorAt(i, color.set(b.color));
//     });
//     mesh.instanceMatrix.needsUpdate = true;
//     if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
//   }, [balls]);

//   return (
//     <group position={position}>
//       <Box s={[4.6, 0.12, 4.2]} p={[0, 0.06, 0]} c="#1d4ed8" />
//       {/* padded walls */}
//       <Box s={[4.6, 1.3, 0.3]} p={[0, 0.65, -2.0]} c="#38bdf8" r={0.45} />
//       <Box s={[4.6, 1.3, 0.3]} p={[0, 0.65, 2.0]} c="#38bdf8" r={0.45} />
//       <Box s={[0.3, 1.3, 4.2]} p={[-2.15, 0.65, 0]} c="#38bdf8" r={0.45} />
//       <Box s={[0.3, 1.3, 4.2]} p={[2.15, 0.65, 0]} c="#38bdf8" r={0.45} />
//       <instancedMesh ref={ref} args={[undefined, undefined, balls.length]} castShadow receiveShadow>
//         <sphereGeometry args={[0.32, 14, 10]} />
//         <meshStandardMaterial roughness={0.3} />
//       </instancedMesh>
//     </group>
//   );
// };

// const FoamMats: React.FC<{ position: Vec3 }> = ({ position }) => {
//   const colors = ['#ef4444', '#facc15', '#3b82f6', '#22c55e', '#f97316', '#a855f7'];
//   return (
//     <group position={position}>
//       {colors.map((c, i) => (
//         <Box
//           key={i}
//           s={[1.55, 0.1, 1.55]}
//           p={[(i % 3) * 1.6 - 1.6, 0.05, Math.floor(i / 3) * 1.6 - 0.8]}
//           c={c}
//           r={0.85}
//           cast={false}
//         />
//       ))}
//     </group>
//   );
// };

// /* ---- ceiling & wall decoration ------------------------------------------- */

// const Bunting: React.FC = () => {
//   const colors = ['#ef6f6c', '#f2b84b', '#26a6b8', '#7fc97f', '#a78bfa'];
//   const pts = Array.from({ length: 15 }, (_, i) => {
//     const t = i / 14;
//     return { z: -9.6 + t * 19.2, y: CEIL - 0.5 - 0.9 * (1 - Math.pow(t * 2 - 1, 2)) };
//   });
//   return (
//     <group position={[-2.5, 0, 0]}>
//       {pts.slice(1).map((pt, i) => {
//         const prev = pts[i];
//         const dy = pt.y - prev.y;
//         const dz = pt.z - prev.z;
//         const len = Math.sqrt(dy * dy + dz * dz);
//         return (
//           <mesh key={i} position={[0, (pt.y + prev.y) / 2, (pt.z + prev.z) / 2]} rotation={[-Math.atan2(dy, dz), 0, 0]}>
//             <boxGeometry args={[0.04, 0.04, len]} />
//             <meshStandardMaterial color="#6b5a4a" />
//           </mesh>
//         );
//       })}
//       {pts.map((pt, i) => (
//         <mesh key={`f${i}`} position={[0, pt.y - 0.3, pt.z]} rotation={[0, 0, Math.PI]} scale={[0.35, 1, 1.6]}>
//           <coneGeometry args={[0.35, 0.65, 3]} />
//           <meshStandardMaterial color={colors[i % colors.length]} roughness={0.9} />
//         </mesh>
//       ))}
//     </group>
//   );
// };

// const Balloons: React.FC<{ position: Vec3 }> = ({ position }) => {
//   const list: { p: Vec3; c: string }[] = [
//     { p: [0, 7.4, 0], c: '#ef4444' },
//     { p: [0.7, 8.1, 0.3], c: '#3b82f6' },
//     { p: [-0.5, 7.9, 0.6], c: '#facc15' },
//     { p: [0.3, 8.6, -0.5], c: '#22c55e' },
//     { p: [-0.9, 7.2, -0.3], c: '#ec4899' },
//   ];
//   return (
//     <group position={position}>
//       <Box s={[0.5, 0.4, 0.5]} p={[0, 0.2, 0]} c="#6b7280" />
//       {list.map((b, i) => (
//         <group key={i}>
//           <Ball p={b.p} rad={0.55} c={b.c} r={0.2} scale={[1, 1.2, 1]} />
//           <Cyl rad={0.012} h={b.p[1] - 0.6} p={[b.p[0] / 2, (b.p[1] - 0.6) / 2 + 0.4, b.p[2] / 2]} c="#e5e7eb" seg={4} />
//         </group>
//       ))}
//     </group>
//   );
// };

// const Frame: React.FC<{ position: Vec3; art: string }> = ({ position, art }) => (
//   <group position={position}>
//     <Box s={[1.7, 2.1, 0.12]} c={WOOD_DARK} r={0.5} />
//     <Box s={[1.35, 1.75, 0.14]} c={art} r={0.9} />
//     <Ball p={[0.1, 0.25, 0.1]} rad={0.28} c="#fff7d6" r={0.9} />
//     <Box s={[1.35, 0.5, 0.15]} p={[0, -0.6, 0.01]} c="#ffffff" r={0.9} cast={false} />
//   </group>
// );

// const PendantLamp: React.FC<{ position: Vec3 }> = ({ position }) => (
//   <group position={position}>
//     <Cyl rad={0.02} h={3} p={[0, CEIL - 1.5, 0]} c="#222" seg={6} />
//     <mesh position={[0, CEIL - 3.2, 0]} castShadow>
//       <coneGeometry args={[1.1, 0.9, 28, 1, true]} />
//       <meshStandardMaterial color="#f2b84b" roughness={0.5} side={THREE.DoubleSide} />
//     </mesh>
//     <mesh position={[0, CEIL - 3.35, 0]}>
//       <sphereGeometry args={[0.28, 16, 12]} />
//       <meshStandardMaterial color="#fff2c9" emissive="#ffdf9a" emissiveIntensity={2.2} />
//     </mesh>
//     <pointLight position={[0, CEIL - 3.6, 0]} color="#fff0d2" intensity={18} distance={24} decay={2} />
//   </group>
// );

// /* -------------------------------------------------------------------------- */
// /*  House                                                                     */
// /* -------------------------------------------------------------------------- */

// export const HeroMansion: React.FC<HeroMansionProps> = ({ waypoint, showRoof = true }) => {
//   const [x, y, z] = waypoint.coordinates;
//   const buildingPos = waypoint.buildingCoordinates || [x + 8, y, z];
//   const tex = useHouseTextures();

//   const sideWindows: Opening[] = [-5.8, 0, 5.8].map((c) => ({ center: c, width: 3.4, sill: 3.2, height: 3.4, kind: 'window' }));
//   const frontOpenings: Opening[] = [
//     { center: 0, width: 3.2, sill: 0.12, height: 7, kind: 'door' },
//     { center: -6.6, width: 2.8, sill: 3.2, height: 3.4, kind: 'window' },
//     { center: 6.6, width: 2.8, sill: 3.2, height: 3.4, kind: 'window' },
//   ];

//   return (
//     <group position={buildingPos}>
//       {/* Foundation (stone) */}
//       <Box s={[24, 0.7, 22.4]} p={[0, 0.35, 0]} c="#cfc9bd" map={tex.stone} r={0.9} />

//       {/* Wood floor */}
//       <Box s={[21, 0.12, 20]} p={[0, 0.76, 0]} c="#ffffff" map={tex.floor} r={0.5} />

//       {/* Walls */}
//       <Wall length={22} position={[0, WALL_BASE, 10.25]} interior={-1} openings={sideWindows} />
//       <Wall length={22} position={[0, WALL_BASE, -10.25]} interior={1} openings={sideWindows} />
//       <Wall
//         length={20}
//         position={[10.75, WALL_BASE, 0]}
//         rotationY={Math.PI / 2}
//         interior={-1}
//         openings={[-5.8, 5.8].map((c) => ({ center: c, width: 3.4, sill: 3.2, height: 3.4, kind: 'window' as const }))}
//       />
//       <Wall length={20} position={[-10.75, WALL_BASE, 0]} rotationY={Math.PI / 2} interior={1} openings={frontOpenings} />

//       {/* Corner trim */}
//       {[-1, 1].map((sx) =>
//         [-1, 1].map((sz) => (
//           <Box key={`${sx}${sz}`} s={[0.62, 10.1, 0.62]} p={[sx * 10.8, 5.75, sz * 10.2]} c={TRIM} r={0.5} />
//         ))
//       )}

//       {/* Baseboards */}
//       <Box s={[0.12, 0.45, 20]} p={[10.44, 1.05, 0]} c={TRIM} r={0.5} cast={false} />
//       {[-1, 1].map((s) => (
//         <React.Fragment key={s}>
//           <Box s={[21, 0.45, 0.12]} p={[0, 1.05, s * 9.94]} c={TRIM} r={0.5} cast={false} />
//           <Box s={[0.12, 0.45, 8.4]} p={[-10.44, 1.05, s * 5.8]} c={TRIM} r={0.5} cast={false} />
//         </React.Fragment>
//       ))}

//       {/* Porch, steps, garden */}
//       <Porch />
//       {[-7, -2, 3, 8].map((bx) => (
//         <React.Fragment key={bx}>
//           <Bush position={[bx, 0.2, 12.4]} scale={0.9 + ((bx + 7) % 3) * 0.12} />
//           <Bush position={[bx + 1.5, 0.2, -12.4]} scale={1 + ((bx + 9) % 3) * 0.1} />
//         </React.Fragment>
//       ))}
//       <FlowerBed position={[-12.7, 0.2, 7.6]} />
//       <FlowerBed position={[-12.7, 0.2, -7.6]} />
//       {[0, 1, 2, 3].map((i) => (
//         <Cyl key={i} rad={0.85} h={0.12} p={[-19.4 - i * 2.2, 0.06, (i % 2) * 0.5 - 0.25]} c="#b3ada3" r={0.9} seg={10} />
//       ))}

//       {/* Roof + ceiling */}
//       {showRoof && (
//         <>
//           <Roof shingles={tex.shingles} />
//           <Box s={[21, 0.2, 20]} p={[0, WALL_BASE + WALL_H - 0.15, 0]} c="#f7f3ea" r={0.9} />
//         </>
//       )}

//       {/* Front gable sign */}
//       <Box s={[0.14, 1.3, 6.2]} p={[-11.1, 11.9, 0]} c={WOOD_DARK} r={0.55} />
//       <Text
//         position={[-11.2, 11.9, 0]}
//         rotation={[0, -Math.PI / 2, 0]}
//         fontSize={0.52}
//         color="#fff3d6"
//         anchorX="center"
//         anchorY="middle"
//         fontWeight="bold"
//       >
//         HOME PLAYGROUND
//       </Text>

//       {/* ------------------------------ Interior ------------------------------ */}
//       <group position={[0, FY, 0]}>
//         {/* ceiling beams */}
//         {showRoof && [-6, 0, 6].map((bx) => <Box key={bx} s={[0.5, 0.5, 20]} p={[bx, CEIL - 0.3, 0]} c={WOOD_DARK} r={0.6} />)}

//         {/* back wall sign */}
//         <Box s={[0.14, 1.3, 6.2]} p={[10.4, 6.6, 0]} c={WOOD_DARK} r={0.55} />
//         <Text
//           position={[10.3, 6.6, 0]}
//           rotation={[0, -Math.PI / 2, 0]}
//           fontSize={0.52}
//           color="#fff3d6"
//           anchorX="center"
//           anchorY="middle"
//           fontWeight="bold"
//         >
//           HOME PLAYGROUND
//         </Text>

//         {/* wall art between windows */}
//         {[
//           [-2.9, '#7dd3fc'],
//           [2.9, '#fca5a5'],
//         ].map(([fx, art]) => (
//           <React.Fragment key={fx as number}>
//             <Frame position={[fx as number, 5.2, 9.9]} art={art as string} />
//             <Frame position={[fx as number, 5.2, -9.9]} art={art as string} />
//           </React.Fragment>
//         ))}

//         <Rug position={[0.5, 0, 0]} />
//         <KidsTable position={[0.5, 0, 0]} />
//         <PendantLamp position={[0.5, 0, 0]} />
//         <ToyBlocks position={[-3.4, 0.04, 1.2]} />

//         <Sofa position={[-4.8, 0, -8.8]} color="#26a6b8" accent="#f2b84b" teddy />
//         <Sofa position={[-4.8, 0, 8.8]} rotationY={Math.PI} color="#26a6b8" accent="#ef6f6c" />
//         <BeanBag position={[-0.8, 0, -8]} color="#ef6f6c" />
//         <BeanBag position={[-0.8, 0, 8]} color="#f2b84b" />

//         <Teepee position={[-8.4, 0, 5.4]} />
//         <ToyChest position={[-9.7, 0, -4.6]} />
//         <LowShelf position={[9.7, 0, 0]} />

//         <FoamMats position={[3.8, 0, -6.5]} />
//         <PlayFort position={[8, 0, -6.5]} />
//         <BallPit position={[7, 0, 6.5]} />

//         {showRoof && <Bunting />}
//         <Balloons position={[-9.3, 0, 8.8]} />
//       </group>

//       {/* Soft fill + warm lights */}
//       <hemisphereLight args={['#fff7ed', '#c8b79c', 0.35]} />
//       <pointLight position={[-4.8, 6.5, -7]} color="#fde68a" intensity={5} distance={10} />
//       <pointLight position={[-4.8, 6.5, 7]} color="#fde68a" intensity={5} distance={10} />
//       <pointLight position={[7, 6.5, 0]} color="#fff1d6" intensity={5} distance={12} />
//     </group>
//   );
// };

import React, { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import { MansionWaypoint } from '../../types/testsprite';

interface HeroMansionProps {
  waypoint: MansionWaypoint;
  /** Hide roof + ceiling + gables to look into the house from above. */
  showRoof?: boolean;
}

type Vec3 = [number, number, number];

/* -------------------------------------------------------------------------- */
/*  Palette & key dimensions                                                  */
/* -------------------------------------------------------------------------- */

export const WALL = '#f1ebe0';
export const TRIM = '#fbf8f2';
export const DOOR = '#1f6f78';
export const WOOD_DARK = '#6b4a32';
export const WOOD_MID = '#b8895b';
const ROOF = '#4b5a6a';
const FY = 0.82; // finished floor height (top of the floor boards)
const WALL_BASE = 0.7; // top of foundation
const WALL_H = 10; // wall height from foundation
const CEIL = WALL_BASE + WALL_H - 0.15 - FY; // ceiling height in floor-local space

/* -------------------------------------------------------------------------- */
/*  Procedural textures (no external assets)                                  */
/* -------------------------------------------------------------------------- */

const mulberry = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const canvasTexture = (
  size: number,
  repeat: [number, number],
  draw: (ctx: CanvasRenderingContext2D, size: number) => void
) => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat[0], repeat[1]);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
};

export const useHouseTextures = () => {
  const textures = useMemo(() => {
    const floor = canvasTexture(512, [3, 3], (ctx, size) => {
      const rand = mulberry(7);
      const rows = 8;
      const h = size / rows;
      for (let r = 0; r < rows; r++) {
        ctx.fillStyle = `hsl(32 ${26 + rand() * 10}% ${60 + rand() * 9}%)`;
        ctx.fillRect(0, r * h, size, h);
        for (let k = 0; k < 24; k++) {
          const y = r * h + rand() * h;
          ctx.strokeStyle = `rgba(90,60,30,${0.05 + rand() * 0.09})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.bezierCurveTo(size * 0.3, y + (rand() - 0.5) * 4, size * 0.65, y + (rand() - 0.5) * 4, size, y);
          ctx.stroke();
        }
        ctx.fillStyle = 'rgba(60,40,20,0.55)';
        ctx.fillRect(0, r * h, size, 2);
        ctx.fillRect(rand() * size, r * h, 2, h);
      }
    });

    const shingles = canvasTexture(512, [7, 3], (ctx, size) => {
      const rand = mulberry(21);
      const rows = 14;
      const cols = 7;
      const h = size / rows;
      const w = size / cols;
      for (let r = 0; r < rows; r++) {
        const off = r % 2 ? w / 2 : 0;
        for (let c = -1; c <= cols; c++) {
          ctx.fillStyle = `hsl(212 ${12 + rand() * 8}% ${30 + rand() * 10}%)`;
          ctx.fillRect(c * w + off, r * h, w - 1.5, h);
          ctx.fillStyle = 'rgba(0,0,0,0.28)';
          ctx.fillRect(c * w + off, r * h + h - 3, w - 1.5, 3);
        }
      }
    });

    const stone = canvasTexture(512, [6, 1], (ctx, size) => {
      const rand = mulberry(99);
      ctx.fillStyle = '#9a948a';
      ctx.fillRect(0, 0, size, size);
      const rows = 5;
      const h = size / rows;
      for (let r = 0; r < rows; r++) {
        let x = -rand() * 40;
        while (x < size) {
          const w = 50 + rand() * 70;
          ctx.fillStyle = `hsl(35 ${5 + rand() * 8}% ${62 + rand() * 14}%)`;
          ctx.fillRect(x + 2, r * h + 2, w - 4, h - 4);
          x += w;
        }
      }
    });

    return { floor, shingles, stone };
  }, []);

  useLayoutEffect(() => () => Object.values(textures).forEach((t) => t.dispose()), [textures]);
  return textures;
};

/* -------------------------------------------------------------------------- */
/*  Tiny primitives to keep the scene readable                                */
/* -------------------------------------------------------------------------- */

interface BoxProps {
  s: Vec3;
  p?: Vec3;
  c: string;
  rot?: Vec3;
  r?: number;
  m?: number;
  map?: THREE.Texture;
  cast?: boolean;
  receive?: boolean;
}

export const Box: React.FC<BoxProps> = ({ s, p, c, rot, r = 0.7, m = 0, map, cast = true, receive = true }) => (
  <mesh position={p} rotation={rot} castShadow={cast} receiveShadow={receive}>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={r} metalness={m} map={map} />
  </mesh>
);

interface CylProps {
  rad: number | [number, number];
  h: number;
  p?: Vec3;
  c: string;
  r?: number;
  seg?: number;
  rot?: Vec3;
  emissive?: string;
}

export const Cyl: React.FC<CylProps> = ({ rad, h, p, c, r = 0.7, seg = 20, rot, emissive }) => {
  const [top, bottom] = Array.isArray(rad) ? rad : [rad, rad];
  return (
    <mesh position={p} rotation={rot} castShadow receiveShadow>
      <cylinderGeometry args={[top, bottom, h, seg]} />
      <meshStandardMaterial color={c} roughness={r} emissive={emissive} emissiveIntensity={emissive ? 1 : 0} />
    </mesh>
  );
};

export const Ball: React.FC<{ p: Vec3; rad: number; c: string; r?: number; scale?: Vec3 }> = ({
  p,
  rad,
  c,
  r = 0.8,
  scale,
}) => (
  <mesh position={p} scale={scale} castShadow>
    <sphereGeometry args={[rad, 20, 14]} />
    <meshStandardMaterial color={c} roughness={r} />
  </mesh>
);

/* -------------------------------------------------------------------------- */
/*  Walls with real window / door openings                                    */
/* -------------------------------------------------------------------------- */

export interface Opening {
  center: number;
  width: number;
  sill: number;
  height: number;
  kind: 'window' | 'door';
  /** Door swing in radians (0 = closed). Defaults to 1.15. */
  open?: number;
}

interface WallProps {
  length: number;
  position: Vec3;
  rotationY?: number;
  /** Which local-z direction points into the house (1 or -1). */
  interior: 1 | -1;
  openings?: Opening[];
  thickness?: number;
  height?: number;
}

export const Wall: React.FC<WallProps> = ({
  length,
  position,
  rotationY = 0,
  interior,
  openings = [],
  thickness = 0.5,
  height = WALL_H,
}) => {
  const sorted = [...openings].sort((a, b) => a.center - b.center);
  const pieces: { x: number; y: number; w: number; h: number }[] = [];
  let cursor = -length / 2;

  sorted.forEach((o) => {
    const left = o.center - o.width / 2;
    const right = o.center + o.width / 2;
    if (left > cursor) pieces.push({ x: (cursor + left) / 2, y: height / 2, w: left - cursor, h: height });
    if (o.sill > 0.001) pieces.push({ x: o.center, y: o.sill / 2, w: o.width, h: o.sill });
    const top = o.sill + o.height;
    if (top < height) pieces.push({ x: o.center, y: (top + height) / 2, w: o.width, h: height - top });
    cursor = right;
  });
  if (cursor < length / 2) {
    pieces.push({ x: (cursor + length / 2) / 2, y: height / 2, w: length / 2 - cursor, h: height });
  }

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {pieces.map((pc, i) => (
        <Box key={i} s={[pc.w, pc.h, thickness]} p={[pc.x, pc.y, 0]} c={WALL} r={0.9} />
      ))}

      {sorted.map((o, i) => {
        const top = o.sill + o.height;
        const depth = thickness + 0.14;
        return (
          <group key={`o${i}`}>
            {/* frame */}
            <Box s={[o.width + 0.4, 0.26, depth]} p={[o.center, top + 0.13, 0]} c={TRIM} r={0.5} />
            {[-1, 1].map((side) => (
              <Box
                key={side}
                s={[0.2, o.height, depth]}
                p={[o.center + side * (o.width / 2 + 0.1), o.sill + o.height / 2, 0]}
                c={TRIM}
                r={0.5}
              />
            ))}

            {o.kind === 'window' ? (
              <>
                <Box s={[o.width + 0.6, 0.16, thickness + 0.5]} p={[o.center, o.sill - 0.08, 0]} c={TRIM} r={0.5} />
                <mesh position={[o.center, o.sill + o.height / 2, 0]}>
                  <boxGeometry args={[o.width, o.height, 0.05]} />
                  <meshPhysicalMaterial
                    color="#cfeefc"
                    transparent
                    opacity={0.26}
                    roughness={0.04}
                    metalness={0}
                    clearcoat={1}
                    depthWrite={false}
                  />
                </mesh>
                <Box s={[0.08, o.height, 0.1]} p={[o.center, o.sill + o.height / 2, 0]} c={TRIM} r={0.5} />
                <Box s={[o.width, 0.08, 0.1]} p={[o.center, o.sill + o.height / 2, 0]} c={TRIM} r={0.5} />

                {/* shutters outside */}
                {[-1, 1].map((side) => (
                  <Box
                    key={`sh${side}`}
                    s={[0.95, o.height + 0.2, 0.1]}
                    p={[o.center + side * (o.width / 2 + 0.75), o.sill + o.height / 2, -interior * (thickness / 2 + 0.1)]}
                    c={DOOR}
                    r={0.55}
                  />
                ))}

                {/* curtains + rod inside */}
                <Box
                  s={[o.width + 1.1, 0.08, 0.08]}
                  p={[o.center, top + 0.55, interior * (thickness / 2 + 0.25)]}
                  c="#3b2f26"
                  m={0.4}
                />
                {[-1, 1].map((side) => (
                  <Box
                    key={`cu${side}`}
                    s={[o.width * 0.24, o.height + 0.9, 0.16]}
                    p={[o.center + side * (o.width * 0.5 - o.width * 0.1), o.sill + o.height / 2 - 0.15, interior * (thickness / 2 + 0.25)]}
                    c="#f2c9a0"
                    r={0.95}
                  />
                ))}
              </>
            ) : (
              <>
                {/* door leaf, hinged and standing open */}
                <group
                  position={[o.center - o.width / 2 + 0.05, o.sill, -interior * (thickness / 2)]}
                  rotation={[0, -interior * (o.open ?? 1.15), 0]}
                >
                  <Box s={[o.width - 0.1, o.height - 0.05, 0.2]} p={[(o.width - 0.1) / 2, o.height / 2, 0]} c={DOOR} r={0.45} />
                  {[1.9, 5.1].map((py) => (
                    <Box key={py} s={[o.width - 0.9, 2.2, 0.08]} p={[(o.width - 0.1) / 2, py, 0.12]} c="#25808a" r={0.5} />
                  ))}
                  <Ball p={[o.width - 0.45, 3.4, 0.24]} rad={0.14} c="#d9b45a" r={0.25} />
                </group>
              </>
            )}
          </group>
        );
      })}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  Roof                                                                      */
/* -------------------------------------------------------------------------- */

const Roof: React.FC<{ shingles: THREE.Texture }> = ({ shingles }) => {
  const rise = 4;
  const run = 11.5;
  const angle = Math.atan(rise / run);
  const slope = Math.sqrt(run * run + rise * rise) + 0.2;
  const eaveY = WALL_BASE + WALL_H;

  const gable = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-10.5, 0);
    shape.lineTo(10.5, 0);
    shape.lineTo(0, 3.5);
    shape.closePath();
    return shape;
  }, []);

  return (
    <group>
      {[1, -1].map((side) => (
        <group key={side} position={[0, eaveY + 1.8, side * (run / 2)]} rotation={[side * angle, 0, 0]}>
          <Box s={[24, 0.4, slope]} c="#7d8a99" map={shingles} r={0.6} />
          {Array.from({ length: 9 }, (_, k) => (
            <Box key={k} s={[24.02, 0.04, 0.05]} p={[0, 0.21, -slope / 2 + (k + 1) * (slope / 10)]} c="#2f3b47" cast={false} />
          ))}
        </group>
      ))}
      <Box s={[24.2, 0.35, 0.8]} p={[0, eaveY + 3.95, 0]} c="#3c4856" r={0.5} />

      {[-10.75, 10.75].map((gx) => (
        <mesh key={gx} position={[gx, eaveY, 0]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
          <shapeGeometry args={[gable]} />
          <meshStandardMaterial color={WALL} roughness={0.9} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* chimney */}
      <Box s={[2, 5, 2]} p={[5, eaveY + 3.7, -4.5]} c="#a85c47" r={0.95} />
      <Box s={[2.4, 0.3, 2.4]} p={[5, eaveY + 6.3, -4.5]} c="#6e6a64" r={0.8} />
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  Front porch, garden & exterior details                                    */
/* -------------------------------------------------------------------------- */

const Porch: React.FC = () => (
  <group>
    <Box s={[4.4, 0.4, 10.4]} p={[-13.2, 0.5, 0]} c="#b99a78" r={0.75} />
    {[-1, 1].map((side) => (
      <group key={side}>
        <Cyl rad={0.24} h={7.6} p={[-15.1, 4.5, side * 4.7]} c={TRIM} r={0.5} />
        <Box s={[0.7, 0.35, 0.7]} p={[-15.1, 0.9, side * 4.7]} c={TRIM} r={0.5} />
        <Box s={[0.7, 0.3, 0.7]} p={[-15.1, 8.15, side * 4.7]} c={TRIM} r={0.5} />
      </group>
    ))}
    <Box s={[4.8, 0.35, 10.8]} p={[-13.2, 8.5, 0]} rot={[0, 0, 0.06]} c={ROOF} r={0.55} />
    {/* steps */}
    <Box s={[1.1, 0.46, 6]} p={[-15.95, 0.23, 0]} c="#b3ada3" r={0.85} />
    <Box s={[1.1, 0.22, 6]} p={[-17.05, 0.11, 0]} c="#b3ada3" r={0.85} />
    {/* lantern */}
    <Ball p={[-11.4, 6.6, 3.1]} rad={0.2} c="#ffd98a" r={0.3} />
    <pointLight position={[-11.8, 6.4, 3.1]} color="#ffd9a0" intensity={4} distance={8} />
  </group>
);

const Bush: React.FC<{ position: Vec3; scale?: number }> = ({ position, scale = 1 }) => (
  <group position={position} scale={scale}>
    {[
      [0, 0.9, 0, 1.1],
      [0.9, 0.7, 0.3, 0.8],
      [-0.8, 0.65, -0.2, 0.75],
      [0.2, 0.6, 0.9, 0.7],
    ].map(([x, y, z, rad], i) => (
      <Ball key={i} p={[x, y, z]} rad={rad} c={i % 2 ? '#2f8f4e' : '#3aa35d'} r={0.95} />
    ))}
  </group>
);

const FlowerBed: React.FC<{ position: Vec3 }> = ({ position }) => {
  const colors = ['#f472b6', '#facc15', '#f97316', '#fb7185', '#c084fc'];
  return (
    <group position={position}>
      <Box s={[1.4, 0.35, 5]} p={[0, 0.18, 0]} c="#5a3d2b" r={1} />
      {Array.from({ length: 9 }, (_, i) => (
        <group key={i} position={[((i * 37) % 10) / 10 - 0.5, 0.45, -2.2 + i * 0.55]}>
          <Cyl rad={0.025} h={0.5} p={[0, 0.15, 0]} c="#3f8f4e" seg={6} />
          <Ball p={[0, 0.45, 0]} rad={0.2} c={colors[i % colors.length]} r={0.6} />
        </group>
      ))}
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  Furniture & toys (floor-local space: y = 0 is the floor surface)          */
/* -------------------------------------------------------------------------- */

export const Sofa: React.FC<{ position: Vec3; rotationY?: number; color: string; accent: string; teddy?: boolean }> = ({
  position,
  rotationY = 0,
  color,
  accent,
  teddy,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <Box s={[4.6, 0.7, 1.8]} p={[0, 0.6, 0]} c={color} r={0.88} />
    <Box s={[4.8, 1.5, 0.45]} p={[0, 1.55, -0.78]} c={color} r={0.9} />
    {[-1, 1].map((side) => (
      <Box key={side} s={[0.5, 1.2, 1.9]} p={[side * 2.15, 1.2, 0]} c={color} r={0.9} />
    ))}
    {[-0.95, 0.95].map((x) => (
      <Box key={x} s={[1.85, 0.4, 1.4]} p={[x, 1.15, 0.15]} c={color} r={0.95} />
    ))}
    {[-0.95, 0.95].map((x) => (
      <Box key={`b${x}`} s={[1.7, 1.1, 0.4]} p={[x, 1.8, -0.4]} rot={[-0.25, 0, 0]} c={color} r={0.95} />
    ))}
    <Box s={[0.8, 0.8, 0.28]} p={[1.45, 1.65, 0.1]} rot={[-0.2, -0.45, 0.1]} c={accent} r={0.95} />
    {[-2.1, 2.1].map((x) =>
      [-0.7, 0.7].map((z) => <Cyl key={`${x}${z}`} rad={[0.06, 0.09]} h={0.3} p={[x, 0.15, z]} c={WOOD_DARK} seg={8} />)
    )}
    {teddy && (
      <group position={[-1.4, 1.55, 0.2]} rotation={[0, 0.4, 0]}>
        <Ball p={[0, 0.3, 0]} rad={0.42} c="#b98a5e" />
        <Ball p={[0, 0.95, 0]} rad={0.3} c="#b98a5e" />
        <Ball p={[-0.22, 1.2, 0]} rad={0.1} c="#b98a5e" />
        <Ball p={[0.22, 1.2, 0]} rad={0.1} c="#b98a5e" />
        <Ball p={[0, 0.9, 0.27]} rad={0.1} c="#e6c9a8" />
        <Ball p={[-0.52, 0.35, 0.1]} rad={0.14} c="#b98a5e" />
        <Ball p={[0.52, 0.35, 0.1]} rad={0.14} c="#b98a5e" />
      </group>
    )}
  </group>
);

const KidsChair: React.FC<{ position: Vec3; rotationY: number; color: string }> = ({ position, rotationY, color }) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <Box s={[1, 0.16, 1]} p={[0, 1, 0]} c={color} r={0.6} />
    <Box s={[1, 0.95, 0.14]} p={[0, 1.55, -0.43]} c={color} r={0.6} />
    {[-0.4, 0.4].map((x) =>
      [-0.4, 0.4].map((z) => <Box key={`${x}${z}`} s={[0.1, 0.95, 0.1]} p={[x, 0.48, z]} c={WOOD_DARK} />)
    )}
  </group>
);

export const KidsTable: React.FC<{ position: Vec3 }> = ({ position }) => {
  const chairColors = ['#ef6f6c', '#26a6b8', '#f2b84b', '#7fc97f'];
  return (
    <group position={position}>
      <Cyl rad={1.7} h={0.14} p={[0, 1.85, 0]} c="#e9d3b0" r={0.55} seg={36} />
      <Cyl rad={0.22} h={1.8} p={[0, 0.9, 0]} c={WOOD_MID} />
      <Cyl rad={0.9} h={0.1} p={[0, 0.05, 0]} c={WOOD_MID} seg={28} />
      {chairColors.map((col, i) => {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        return (
          <KidsChair
            key={i}
            position={[Math.cos(a) * 2.6, 0, Math.sin(a) * 2.6]}
            rotationY={Math.atan2(-Math.cos(a), -Math.sin(a))}
            color={col}
          />
        );
      })}
      {/* things on the table */}
      <Box s={[1.1, 0.03, 0.85]} p={[-0.6, 1.94, 0.4]} rot={[0, 0.3, 0]} c="#fffdf6" r={0.9} />
      <Cyl rad={0.2} h={0.45} p={[0.7, 2.15, -0.5]} c="#ef6f6c" seg={14} />
      {['#2563eb', '#facc15', '#16a34a'].map((col, i) => (
        <Cyl key={col} rad={0.03} h={0.6} p={[0.62 + i * 0.08, 2.5, -0.5]} c={col} seg={6} rot={[0, 0, (i - 1) * 0.2]} />
      ))}
    </group>
  );
};

export const Rug: React.FC<{ position: Vec3 }> = ({ position }) => (
  <group position={position}>
    <Cyl rad={4.2} h={0.03} p={[0, 0.02, 0]} c="#d99a3d" r={1} seg={48} />
    <Cyl rad={3.6} h={0.035} p={[0, 0.03, 0]} c="#ef6f6c" r={1} seg={48} />
    <Cyl rad={3.0} h={0.04} p={[0, 0.04, 0]} c="#fff1d0" r={1} seg={48} />
    <Cyl rad={2.5} h={0.045} p={[0, 0.045, 0]} c="#26a6b8" r={1} seg={48} />
  </group>
);

export const BeanBag: React.FC<{ position: Vec3; color: string }> = ({ position, color }) => (
  <group position={position}>
    <Ball p={[0, 0.75, 0]} rad={1.2} c={color} r={0.95} scale={[1, 0.65, 1]} />
    <Ball p={[0, 1.3, 0.2]} rad={0.7} c={color} r={0.95} scale={[1, 0.55, 1]} />
  </group>
);

export const Teepee: React.FC<{ position: Vec3 }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 2.1, 0]} castShadow>
      <coneGeometry args={[1.7, 4.2, 8, 1, true]} />
      <meshStandardMaterial color="#f7f1e3" roughness={0.95} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, 1.4, 0]} rotation={[0, Math.PI / 8, 0]}>
      <coneGeometry args={[1.28, 2.9, 8, 1, true]} />
      <meshStandardMaterial color="#26a6b8" roughness={0.95} side={THREE.DoubleSide} transparent opacity={0.0} />
    </mesh>
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <Box
          key={i}
          s={[0.1, 4.5, 0.1]}
          p={[Math.cos(a) * 0.85, 2.15, Math.sin(a) * 0.85]}
          rot={[Math.sin(a) * 0.38, 0, -Math.cos(a) * 0.38]}
          c={WOOD_MID}
        />
      );
    })}
    {[0.5, 1.3, 2.1].map((y, i) => (
      <Cyl key={y} rad={[1.55 - i * 0.55, 1.7 - i * 0.55]} h={0.18} p={[0, y, 0]} c={i % 2 ? '#ef6f6c' : '#f2b84b'} seg={8} />
    ))}
    <Ball p={[0.2, 0.28, 0.6]} rad={0.6} c="#f2b84b" r={0.95} scale={[1, 0.45, 1]} />
  </group>
);

export const ToyChest: React.FC<{ position: Vec3 }> = ({ position }) => (
  <group position={position}>
    <Box s={[1.4, 1.2, 3]} p={[0, 0.6, 0]} c="#3b82f6" r={0.55} />
    <Box s={[1.5, 0.14, 3.1]} p={[0, 1.27, 0]} c="#2563eb" r={0.55} />
    {[-1, 1].map((z) => (
      <Box key={z} s={[1.52, 1.3, 0.14]} p={[0, 0.65, z * 0.9]} c="#fbbf24" m={0.3} r={0.4} />
    ))}
    <Ball p={[-0.7, 1.5, 0.3]} rad={0.28} c="#ef4444" />
    <Box s={[0.4, 0.4, 0.4]} p={[0.1, 1.5, -0.8]} rot={[0, 0.5, 0]} c="#22c55e" />
  </group>
);

const LowShelf: React.FC<{ position: Vec3 }> = ({ position }) => {
  const bins = ['#ef6f6c', '#26a6b8', '#f2b84b', '#7fc97f', '#a78bfa'];
  return (
    <group position={position}>
      <Box s={[1.2, 3, 7.2]} p={[0, 1.5, 0]} c="#c9a27a" r={0.7} />
      {[-2.9, -0.95, 0.95, 2.9].map((z) => (
        <Box key={z} s={[0.1, 2.7, 0.1]} p={[-0.62, 1.5, z * 0.5 + 0.0]} c={WOOD_DARK} cast={false} />
      ))}
      {bins.map((col, i) => (
        <Box key={col} s={[0.9, 0.7, 1.15]} p={[-0.45, 0.55, -2.8 + i * 1.4]} c={col} r={0.6} />
      ))}
      {bins.slice().reverse().map((col, i) => (
        <Box key={`t${col}`} s={[0.8, 0.8, 1.0]} p={[-0.15, 3.4, -2.8 + i * 1.4]} c={col} r={0.7} />
      ))}
    </group>
  );
};

export const ToyBlocks: React.FC<{ position: Vec3 }> = ({ position }) => {
  const blocks: { p: Vec3; c: string; rot: number; letter?: string }[] = [
    { p: [0, 0.4, 0], c: '#ef4444', rot: 0.2, letter: 'A' },
    { p: [0.95, 0.4, 0.3], c: '#3b82f6', rot: -0.1, letter: 'B' },
    { p: [0.45, 1.2, 0.15], c: '#facc15', rot: 0.4, letter: 'C' },
    { p: [-1.1, 0.4, 0.9], c: '#22c55e', rot: 0.7 },
  ];
  return (
    <group position={position}>
      {blocks.map((b, i) => (
        <group key={i} position={b.p} rotation={[0, b.rot, 0]}>
          <Box s={[0.8, 0.8, 0.8]} c={b.c} r={0.55} />
          {b.letter && (
            <Text position={[0, 0, 0.41]} fontSize={0.5} color="#ffffff" anchorX="center" anchorY="middle">
              {b.letter}
            </Text>
          )}
        </group>
      ))}
    </group>
  );
};

/* ---- indoor play fort with slide + ball pit ------------------------------- */

export const PlayFort: React.FC<{ position: Vec3 }> = ({ position }) => {
  const slideAngle = Math.atan(2.25 / 4.6);
  return (
    <group position={position}>
      {/* deck */}
      <Box s={[3.2, 0.2, 3.2]} p={[0, 2.4, 0]} c="#f59e0b" r={0.6} />
      {[-1.5, 1.5].map((x) =>
        [-1.5, 1.5].map((z) => <Box key={`${x}${z}`} s={[0.22, 4.8, 0.22]} p={[x, 2.4, z]} c="#ef4444" r={0.5} />)
      )}
      {/* guard rails (open on slide + ladder sides) */}
      <Box s={[3.2, 0.8, 0.12]} p={[0, 3.0, -1.5]} c="#fde68a" r={0.6} />
      <Box s={[0.12, 0.8, 3.2]} p={[1.5, 3.0, 0]} c="#fde68a" r={0.6} />
      {[-0.9, 0, 0.9].map((z) => (
        <Box key={z} s={[0.1, 0.9, 0.1]} p={[-1.5, 3.0, z]} c="#fde68a" cast={false} />
      ))}
      {/* canopy */}
      <mesh position={[0, 5.9, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.9, 1.9, 4]} />
        <meshStandardMaterial color="#3b82f6" roughness={0.6} />
      </mesh>
      <Cyl rad={0.03} h={1.2} p={[0, 7.4, 0]} c="#e5e7eb" seg={6} />
      <Box s={[0.7, 0.4, 0.04]} p={[0.35, 7.7, 0]} c="#ef4444" cast={false} />

      {/* slide */}
      <group position={[-3.9, 1.375, 0]} rotation={[0, 0, slideAngle]}>
        <Box s={[5.12, 0.1, 1.3]} c="#38bdf8" r={0.25} m={0.1} />
        {[-0.65, 0.65].map((z) => (
          <Box key={z} s={[5.12, 0.4, 0.1]} p={[0, 0.22, z]} c="#0ea5e9" r={0.4} />
        ))}
      </group>

      {/* ladder */}
      <group position={[0, 1.2, 2.0]} rotation={[-0.3, 0, 0]}>
        {[-0.45, 0.45].map((x) => (
          <Box key={x} s={[0.1, 2.6, 0.12]} p={[x, 0, 0]} c={WOOD_MID} />
        ))}
        {Array.from({ length: 6 }, (_, k) => (
          <Box key={k} s={[0.9, 0.08, 0.12]} p={[0, -1 + k * 0.42, 0]} c="#fde68a" />
        ))}
      </group>
    </group>
  );
};

export const BallPit: React.FC<{ position: Vec3 }> = ({ position }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const balls = useMemo(() => {
    const rand = mulberry(5);
    const palette = ['#ef4444', '#3b82f6', '#facc15', '#22c55e', '#f97316', '#a855f7', '#ec4899'];
    return Array.from({ length: 280 }, () => ({
      pos: [(rand() - 0.5) * 4.0, 0.45 + rand() * 0.45, (rand() - 0.5) * 3.6] as Vec3,
      color: palette[Math.floor(rand() * palette.length)],
    }));
  }, []);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    balls.forEach((b, i) => {
      dummy.position.set(...b.pos);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, color.set(b.color));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [balls]);

  return (
    <group position={position}>
      <Box s={[4.6, 0.12, 4.2]} p={[0, 0.06, 0]} c="#1d4ed8" />
      {/* padded walls */}
      <Box s={[4.6, 1.3, 0.3]} p={[0, 0.65, -2.0]} c="#38bdf8" r={0.45} />
      <Box s={[4.6, 1.3, 0.3]} p={[0, 0.65, 2.0]} c="#38bdf8" r={0.45} />
      <Box s={[0.3, 1.3, 4.2]} p={[-2.15, 0.65, 0]} c="#38bdf8" r={0.45} />
      <Box s={[0.3, 1.3, 4.2]} p={[2.15, 0.65, 0]} c="#38bdf8" r={0.45} />
      <instancedMesh ref={ref} args={[undefined, undefined, balls.length]} castShadow receiveShadow>
        <sphereGeometry args={[0.32, 14, 10]} />
        <meshStandardMaterial roughness={0.3} />
      </instancedMesh>
    </group>
  );
};

const FoamMats: React.FC<{ position: Vec3 }> = ({ position }) => {
  const colors = ['#ef4444', '#facc15', '#3b82f6', '#22c55e', '#f97316', '#a855f7'];
  return (
    <group position={position}>
      {colors.map((c, i) => (
        <Box
          key={i}
          s={[1.55, 0.1, 1.55]}
          p={[(i % 3) * 1.6 - 1.6, 0.05, Math.floor(i / 3) * 1.6 - 0.8]}
          c={c}
          r={0.85}
          cast={false}
        />
      ))}
    </group>
  );
};

/* ---- ceiling & wall decoration ------------------------------------------- */

export const Bunting: React.FC<{ ceil?: number; half?: number; x?: number }> = ({ ceil = CEIL, half = 9.6, x = -2.5 }) => {
  const colors = ['#ef6f6c', '#f2b84b', '#26a6b8', '#7fc97f', '#a78bfa'];
  const pts = Array.from({ length: 15 }, (_, i) => {
    const t = i / 14;
    return { z: -half + t * half * 2, y: ceil - 0.5 - 0.9 * (1 - Math.pow(t * 2 - 1, 2)) };
  });
  return (
    <group position={[x, 0, 0]}>
      {pts.slice(1).map((pt, i) => {
        const prev = pts[i];
        const dy = pt.y - prev.y;
        const dz = pt.z - prev.z;
        const len = Math.sqrt(dy * dy + dz * dz);
        return (
          <mesh key={i} position={[0, (pt.y + prev.y) / 2, (pt.z + prev.z) / 2]} rotation={[-Math.atan2(dy, dz), 0, 0]}>
            <boxGeometry args={[0.04, 0.04, len]} />
            <meshStandardMaterial color="#6b5a4a" />
          </mesh>
        );
      })}
      {pts.map((pt, i) => (
        <mesh key={`f${i}`} position={[0, pt.y - 0.3, pt.z]} rotation={[0, 0, Math.PI]} scale={[0.35, 1, 1.6]}>
          <coneGeometry args={[0.35, 0.65, 3]} />
          <meshStandardMaterial color={colors[i % colors.length]} roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
};

export const Balloons: React.FC<{ position: Vec3 }> = ({ position }) => {
  const list: { p: Vec3; c: string }[] = [
    { p: [0, 7.4, 0], c: '#ef4444' },
    { p: [0.7, 8.1, 0.3], c: '#3b82f6' },
    { p: [-0.5, 7.9, 0.6], c: '#facc15' },
    { p: [0.3, 8.6, -0.5], c: '#22c55e' },
    { p: [-0.9, 7.2, -0.3], c: '#ec4899' },
  ];
  return (
    <group position={position}>
      <Box s={[0.5, 0.4, 0.5]} p={[0, 0.2, 0]} c="#6b7280" />
      {list.map((b, i) => (
        <group key={i}>
          <Ball p={b.p} rad={0.55} c={b.c} r={0.2} scale={[1, 1.2, 1]} />
          <Cyl rad={0.012} h={b.p[1] - 0.6} p={[b.p[0] / 2, (b.p[1] - 0.6) / 2 + 0.4, b.p[2] / 2]} c="#e5e7eb" seg={4} />
        </group>
      ))}
    </group>
  );
};

export const Frame: React.FC<{ position: Vec3; art: string }> = ({ position, art }) => (
  <group position={position}>
    <Box s={[1.7, 2.1, 0.12]} c={WOOD_DARK} r={0.5} />
    <Box s={[1.35, 1.75, 0.14]} c={art} r={0.9} />
    <Ball p={[0.1, 0.25, 0.1]} rad={0.28} c="#fff7d6" r={0.9} />
    <Box s={[1.35, 0.5, 0.15]} p={[0, -0.6, 0.01]} c="#ffffff" r={0.9} cast={false} />
  </group>
);

export const PendantLamp: React.FC<{ position: Vec3; ceil?: number }> = ({ position, ceil = CEIL }) => (
  <group position={position}>
    <Cyl rad={0.02} h={3} p={[0, ceil - 1.5, 0]} c="#222" seg={6} />
    <mesh position={[0, ceil - 3.2, 0]} castShadow>
      <coneGeometry args={[1.1, 0.9, 28, 1, true]} />
      <meshStandardMaterial color="#f2b84b" roughness={0.5} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, ceil - 3.35, 0]}>
      <sphereGeometry args={[0.28, 16, 12]} />
      <meshStandardMaterial color="#fff2c9" emissive="#ffdf9a" emissiveIntensity={2.2} />
    </mesh>
    <pointLight position={[0, ceil - 3.6, 0]} color="#fff0d2" intensity={18} distance={24} decay={2} />
  </group>
);

/* -------------------------------------------------------------------------- */
/*  House                                                                     */
/* -------------------------------------------------------------------------- */

export const HeroMansion: React.FC<HeroMansionProps> = ({ waypoint, showRoof = true }) => {
  const [x, y, z] = waypoint.coordinates;
  const buildingPos = waypoint.buildingCoordinates || [x + 8, y, z];
  const tex = useHouseTextures();

  const sideWindows: Opening[] = [-5.8, 0, 5.8].map((c) => ({ center: c, width: 3.4, sill: 3.2, height: 3.4, kind: 'window' }));
  const frontOpenings: Opening[] = [
    { center: 0, width: 3.2, sill: 0.12, height: 7, kind: 'door' },
    { center: -6.6, width: 2.8, sill: 3.2, height: 3.4, kind: 'window' },
    { center: 6.6, width: 2.8, sill: 3.2, height: 3.4, kind: 'window' },
  ];

  return (
    <group position={buildingPos}>
      {/* Foundation (stone) */}
      <Box s={[24, 0.7, 22.4]} p={[0, 0.35, 0]} c="#cfc9bd" map={tex.stone} r={0.9} />

      {/* Wood floor */}
      <Box s={[21, 0.12, 20]} p={[0, 0.76, 0]} c="#ffffff" map={tex.floor} r={0.5} />

      {/* Walls */}
      <Wall length={22} position={[0, WALL_BASE, 10.25]} interior={-1} openings={sideWindows} />
      <Wall length={22} position={[0, WALL_BASE, -10.25]} interior={1} openings={sideWindows} />
      <Wall
        length={20}
        position={[10.75, WALL_BASE, 0]}
        rotationY={Math.PI / 2}
        interior={-1}
        openings={[-5.8, 5.8].map((c) => ({ center: c, width: 3.4, sill: 3.2, height: 3.4, kind: 'window' as const }))}
      />
      <Wall length={20} position={[-10.75, WALL_BASE, 0]} rotationY={Math.PI / 2} interior={1} openings={frontOpenings} />

      {/* Corner trim */}
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <Box key={`${sx}${sz}`} s={[0.62, 10.1, 0.62]} p={[sx * 10.8, 5.75, sz * 10.2]} c={TRIM} r={0.5} />
        ))
      )}

      {/* Baseboards */}
      <Box s={[0.12, 0.45, 20]} p={[10.44, 1.05, 0]} c={TRIM} r={0.5} cast={false} />
      {[-1, 1].map((s) => (
        <React.Fragment key={s}>
          <Box s={[21, 0.45, 0.12]} p={[0, 1.05, s * 9.94]} c={TRIM} r={0.5} cast={false} />
          <Box s={[0.12, 0.45, 8.4]} p={[-10.44, 1.05, s * 5.8]} c={TRIM} r={0.5} cast={false} />
        </React.Fragment>
      ))}

      {/* Porch, steps, garden */}
      <Porch />
      {[-7, -2, 3, 8].map((bx) => (
        <React.Fragment key={bx}>
          <Bush position={[bx, 0.2, 12.4]} scale={0.9 + ((bx + 7) % 3) * 0.12} />
          <Bush position={[bx + 1.5, 0.2, -12.4]} scale={1 + ((bx + 9) % 3) * 0.1} />
        </React.Fragment>
      ))}
      <FlowerBed position={[-12.7, 0.2, 7.6]} />
      <FlowerBed position={[-12.7, 0.2, -7.6]} />
      {[0, 1, 2, 3].map((i) => (
        <Cyl key={i} rad={0.85} h={0.12} p={[-19.4 - i * 2.2, 0.06, (i % 2) * 0.5 - 0.25]} c="#b3ada3" r={0.9} seg={10} />
      ))}

      {/* Roof + ceiling */}
      {showRoof && (
        <>
          <Roof shingles={tex.shingles} />
          <Box s={[21, 0.2, 20]} p={[0, WALL_BASE + WALL_H - 0.15, 0]} c="#f7f3ea" r={0.9} />
        </>
      )}

      {/* Front gable sign */}
      <Box s={[0.14, 1.3, 6.2]} p={[-11.1, 11.9, 0]} c={WOOD_DARK} r={0.55} />
      <Text
        position={[-11.2, 11.9, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        fontSize={0.52}
        color="#fff3d6"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        HOME PLAYGROUND
      </Text>

      {/* ------------------------------ Interior ------------------------------ */}
      <group position={[0, FY, 0]}>
        {/* ceiling beams */}
        {showRoof && [-6, 0, 6].map((bx) => <Box key={bx} s={[0.5, 0.5, 20]} p={[bx, CEIL - 0.3, 0]} c={WOOD_DARK} r={0.6} />)}

        {/* back wall sign */}
        <Box s={[0.14, 1.3, 6.2]} p={[10.4, 6.6, 0]} c={WOOD_DARK} r={0.55} />
        <Text
          position={[10.3, 6.6, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          fontSize={0.52}
          color="#fff3d6"
          anchorX="center"
          anchorY="middle"
          fontWeight="bold"
        >
          HOME PLAYGROUND
        </Text>

        {/* wall art between windows */}
        {[
          [-2.9, '#7dd3fc'],
          [2.9, '#fca5a5'],
        ].map(([fx, art]) => (
          <React.Fragment key={fx as number}>
            <Frame position={[fx as number, 5.2, 9.9]} art={art as string} />
            <Frame position={[fx as number, 5.2, -9.9]} art={art as string} />
          </React.Fragment>
        ))}

        <Rug position={[0.5, 0, 0]} />
        <KidsTable position={[0.5, 0, 0]} />
        <PendantLamp position={[0.5, 0, 0]} />
        <ToyBlocks position={[-3.4, 0.04, 1.2]} />

        <Sofa position={[-4.8, 0, -8.8]} color="#26a6b8" accent="#f2b84b" teddy />
        <Sofa position={[-4.8, 0, 8.8]} rotationY={Math.PI} color="#26a6b8" accent="#ef6f6c" />
        <BeanBag position={[-0.8, 0, -8]} color="#ef6f6c" />
        <BeanBag position={[-0.8, 0, 8]} color="#f2b84b" />

        <Teepee position={[-8.4, 0, 5.4]} />
        <ToyChest position={[-9.7, 0, -4.6]} />
        <LowShelf position={[9.7, 0, 0]} />

        <FoamMats position={[3.8, 0, -6.5]} />
        <PlayFort position={[8, 0, -6.5]} />
        <BallPit position={[7, 0, 6.5]} />

        {showRoof && <Bunting />}
        <Balloons position={[-9.3, 0, 8.8]} />
      </group>

      {/* Soft fill + warm lights */}
      <hemisphereLight args={['#fff7ed', '#c8b79c', 0.35]} />
      <pointLight position={[-4.8, 6.5, -7]} color="#fde68a" intensity={5} distance={10} />
      <pointLight position={[-4.8, 6.5, 7]} color="#fde68a" intensity={5} distance={10} />
      <pointLight position={[7, 6.5, 0]} color="#fff1d6" intensity={5} distance={12} />
    </group>
  );
};  