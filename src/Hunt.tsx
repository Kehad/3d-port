import { Float } from "@react-three/drei";
import { Shape } from "three";
export const coins = [
  [-5, 3],
  [-6, -1],
  [0, 0],
  [6, -1],
  [5, 4],
];
const star = new Shape();
for (let i = 0; i < 10; i++) {
  const t = (i * Math.PI) / 5,
    r = i % 2 ? 0.27 : 0.56;
  if (!i) star.moveTo(0, r);
  else star.lineTo(Math.sin(t) * r, Math.cos(t) * r);
}
star.closePath();
export function Hunt({ found }: { found: number[] }) {
  return (
    <>
      {coins.map(([x, z], j) =>
        found.includes(j) ? null : (
          <group key={j} position={[x, 0.92, z]}>
            <Float speed={3} rotationIntensity={0.5}>
              <mesh rotation={[-0.55, 0, 0]}>
                <extrudeGeometry
                  args={[
                    star,
                    { depth: 0.12, bevelThickness: 0.04, bevelSize: 0.04 },
                  ]}
                />
                <meshStandardMaterial
                  color="#ffbe00"
                  emissive="#ec8500"
                  emissiveIntensity={0.55}
                />
              </mesh>
            </Float>
            <mesh position={[0, -0.82, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.48, 0.55, 32]} />
              <meshBasicMaterial color="#fff494" />
            </mesh>
          </group>
        ),
      )}
    </>
  );
}
