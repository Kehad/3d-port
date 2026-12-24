import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Group } from "three";
export const harbor = [
  { name: "Lighthouse", x: -26, z: 30 },
  { name: "Wind farm", x: 26, z: 30 },
  { name: "South pier", x: 0, z: 30 },
];
function Turbine({ x }: { x: number }) {
  const rotor = useRef<Group>(null!);
  useFrame((_, dt) => (rotor.current.rotation.z += dt * 0.75));
  return (
    <group position={[x, 0, 21]}>
      <mesh position={[0, 4, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.49, 8]} />
        <meshStandardMaterial color="ivory" />
      </mesh>
      <group ref={rotor} position={[0, 8, 0.44]}>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]}>
            <mesh position={[0, 2, 0]} castShadow>
              <boxGeometry args={[0.4, 4, 0.16]} />
              <meshStandardMaterial color="#fff4d8" />
            </mesh>
            <mesh position={[0, 3.8, 0]}>
              <boxGeometry args={[0.41, 0.52, 0.18]} />
              <meshStandardMaterial color="#ff6232" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
export function Harbor() {
  return (
    <>
      {[-32, 0, 32].map((x) => (
        <group key={x} position={[x, 0, 21]}>
          <mesh receiveShadow>
            <boxGeometry args={[6, 0.08, 18]} />
            <meshStandardMaterial color="#596071" />
          </mesh>
          {[-5, -3, -1, 1, 3, 5].map((z) => (
            <mesh key={z} position={[0, 0.06, z]}>
              <boxGeometry args={[0.13, 0.02, 1]} />
              <meshStandardMaterial color="#fff0cc" />
            </mesh>
          ))}
        </group>
      ))}
      {[9, 17, 25].map((x) => (
        <Turbine key={x} x={x} />
      ))}
      <group position={[-23, 0, 21]}>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[0, 1 + i * 2, 0]} castShadow>
            <cylinderGeometry args={[2.3 - i * 0.22, 2.52 - i * 0.22, 2, 16]} />
            <meshStandardMaterial color={i % 2 ? "#fc533a" : "#fff2d8"} />
          </mesh>
        ))}
        <mesh position={[0, 10, 0]}>
          <cylinderGeometry args={[2, 2, 0.4]} />
          <meshStandardMaterial color="#29394a" />
        </mesh>
        <mesh position={[0, 11, 0]}>
          <cylinderGeometry args={[1.2, 1.2, 1.65]} />
          <meshBasicMaterial color="#ffdc75" />
        </mesh>
        <mesh position={[0, 12.4, 0]}>
          <coneGeometry args={[1.85, 1.6, 12]} />
          <meshStandardMaterial color="#ed512b" />
        </mesh>
      </group>
      {Array.from({ length: 16 }, (_, j) => (
        <mesh key={j} position={[0, 0.02, 34 + j * 0.62]}>
          <boxGeometry args={[5, 0.18, 0.59]} />
          <meshStandardMaterial color={j % 2 ? "#bc7747" : "#cf8950"} />
        </mesh>
      ))}
    </>
  );
}
