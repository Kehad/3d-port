import React from 'react';
import { Text } from '@react-three/drei';
import { MansionWaypoint } from '../../types/testsprite';

interface HeroMansionProps {
  waypoint: MansionWaypoint;
}

const LoungeSofa: React.FC<{ position: [number, number, number]; color: string }> = ({
  position,
  color,
}) => (
  <group position={position}>
    <mesh position={[0, 0.75, 0]} castShadow>
      <boxGeometry args={[4.8, 1.15, 1.7]} />
      <meshStandardMaterial color={color} roughness={0.78} />
    </mesh>
    <mesh position={[0, 1.55, -0.72]} castShadow>
      <boxGeometry args={[4.8, 1.65, 0.28]} />
      <meshStandardMaterial color={color} roughness={0.82} />
    </mesh>
    {[-1.85, 0, 1.85].map((seatZ) => (
      <mesh key={seatZ} position={[0, 1.35, seatZ]} castShadow>
        <boxGeometry args={[1.35, 0.28, 0.65]} />
        <meshStandardMaterial color="#0ea5e9" roughness={0.7} />
      </mesh>
    ))}
  </group>
);

const ActivityTable: React.FC<{ position: [number, number, number]; rotation?: number }> = ({
  position,
  rotation = 0,
}) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <mesh position={[0, 1.15, 0]} castShadow>
      <boxGeometry args={[3.2, 0.18, 1.8]} />
      <meshStandardMaterial color="#d6b38b" roughness={0.62} />
    </mesh>
    {[-1.25, 1.25].map((x) =>
      [-0.65, 0.65].map((z) => (
        <mesh key={`${x}-${z}`} position={[x, 0.55, z]} castShadow>
          <boxGeometry args={[0.12, 1.1, 0.12]} />
          <meshStandardMaterial color="#b45309" roughness={0.68} />
        </mesh>
      ))
    )}
  </group>
);

const Plant: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 0.72, 0]} castShadow>
      <cylinderGeometry args={[0.48, 0.34, 1.25, 14]} />
      <meshStandardMaterial color="#b45309" roughness={0.75} />
    </mesh>
    {[0, 1.05, 2.1, 3.15, 4.2, 5.25].map((angle) => (
      <mesh
        key={angle}
        position={[Math.cos(angle) * 0.32, 1.55, Math.sin(angle) * 0.32]}
        rotation={[0.15, angle, 0.55]}
        castShadow
      >
        <sphereGeometry args={[0.58, 12, 8]} />
        <meshStandardMaterial color="#16a34a" roughness={0.68} />
      </mesh>
    ))}
  </group>
);

export const HeroMansion: React.FC<HeroMansionProps> = ({ waypoint }) => {
  const [x, y, z] = waypoint.coordinates;
  const buildingPos = waypoint.buildingCoordinates || [x + 8, y, z];

  return (
    <group position={buildingPos}>
      {/* Raised stone foundation */}
      <mesh position={[0, 0.35, 0]} receiveShadow>
        <boxGeometry args={[26, 0.7, 22]} />
        <meshStandardMaterial color="#d6d3d1" roughness={0.82} />
      </mesh>

      {/* Warm wood floor */}
      <mesh position={[-0.5, 0.75, 0]} receiveShadow>
        <boxGeometry args={[24, 0.12, 20]} />
        <meshStandardMaterial color="#c7b49a" roughness={0.78} />
      </mesh>

      {[-8, -4, 0, 4, 8].map((floorZ) => (
        <mesh key={floorZ} position={[-0.5, 0.83, floorZ]}>
          <boxGeometry args={[23.8, 0.015, 0.025]} />
          <meshStandardMaterial color="#a79479" roughness={0.9} />
        </mesh>
      ))}

      {/* Wide entrance steps */}
      {[-2.8, -1.8, -0.8].map((stepX, i) => (
        <mesh key={stepX} position={[stepX - 10.2, 0.28 + i * 0.2, 0]} receiveShadow>
          <boxGeometry args={[2.4, 0.22, 8]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.82} />
        </mesh>
      ))}

      {/* Cutaway room walls */}
      <mesh position={[10.8, 5.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.55, 9.8, 20.8]} />
        <meshStandardMaterial color="#e8e3dc" roughness={0.72} />
      </mesh>
      {[-10.2, 10.2].map((wallZ) => (
        <mesh key={wallZ} position={[0.5, 5.6, wallZ]} castShadow receiveShadow>
          <boxGeometry args={[21, 9.8, 0.55]} />
          <meshStandardMaterial color="#eeeae3" roughness={0.72} />
        </mesh>
      ))}

      {/* Front entrance frame */}
      <group position={[-11.15, 0, 0]}>
        <mesh position={[0, 4.8, -4.4]} castShadow>
          <boxGeometry args={[0.45, 8.4, 0.45]} />
          <meshStandardMaterial color="#d7bd96" roughness={0.58} />
        </mesh>
        <mesh position={[0, 4.8, 4.4]} castShadow>
          <boxGeometry args={[0.45, 8.4, 0.45]} />
          <meshStandardMaterial color="#d7bd96" roughness={0.58} />
        </mesh>
        <mesh position={[0, 8.7, 0]} castShadow>
          <boxGeometry args={[0.45, 0.45, 9.2]} />
          <meshStandardMaterial color="#d7bd96" roughness={0.58} />
        </mesh>
        <mesh position={[0.25, 4.6, 0]} castShadow>
          <boxGeometry args={[0.12, 7.8, 2.6]} />
          <meshStandardMaterial color="#7c4a32" roughness={0.52} />
        </mesh>
      </group>

      {/* Broad, simple roof */}
      <mesh position={[0.3, 11.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[23.5, 0.65, 21.8]} />
        <meshStandardMaterial color="#536273" roughness={0.55} />
      </mesh>
      <mesh position={[0.3, 10.72, 0]}>
        <boxGeometry args={[23.2, 0.08, 21.5]} />
        <meshStandardMaterial color="#d7b98c" roughness={0.72} />
      </mesh>

      {/* Large windows on the side walls */}
      {[-5.8, 0, 5.8].map((windowZ) => (
        <group key={windowZ}>
          <mesh position={[10.53, 6.8, windowZ]}>
            <boxGeometry args={[0.08, 3.1, 3.4]} />
            <meshPhysicalMaterial
              color="#bae6fd"
              roughness={0.08
              }
              metalness={0.05}
              transparent
              opacity={0.72}
            />
          </mesh>
        </group>
      ))}

      {/* Central activity rug */}
      <mesh position={[-1.2, 0.86, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[7.2, 5.1]} />
        <meshStandardMaterial color="#e6b84a" roughness={0.92} />
      </mesh>

      {/* Lounge sofas */}
      <LoungeSofa position={[-4.8, 0.8, -6.8]} color="#26a6b8" />
      <LoungeSofa position={[-4.8, 0.8, 6.8]} color="#26a6b8" />

      {/* Low coffee tables */}
      {[-6.8, 6.8].map((tableZ) => (
        <group key={tableZ} position={[-1.1, 0, tableZ]}>
          <mesh position={[0, 1.05, 0]} castShadow>
            <boxGeometry args={[3.2, 0.16, 1.55]} />
            <meshStandardMaterial color="#f4ede1" roughness={0.72} />
          </mesh>
          {[-1.2, 1.2].map((x) => (
            <mesh key={x} position={[x, 0.52, 0]} castShadow>
              <boxGeometry args={[0.12, 1.05, 1.05]} />
              <meshStandardMaterial color="#b45309" roughness={0.65} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Activity tables */}
      <ActivityTable position={[5.7, 0.8, -5.4]} />
      <ActivityTable position={[5.7, 0.8, 5.4]} />

      {/* Chairs tucked around the tables */}
      {[-5.4, 5.4].map((chairZ) => (
        <group key={chairZ} position={[6.7, 0.8, chairZ]}>
          <mesh position={[0, 0.9, 0]} castShadow>
            <boxGeometry args={[1.1, 0.18, 1.1]} />
            <meshStandardMaterial color="#a78b71" roughness={0.78} />
          </mesh>
          <mesh position={[0, 1.5, -0.48]} castShadow>
            <boxGeometry args={[1.1, 1.1, 0.16]} />
            <meshStandardMaterial color="#a78b71" roughness={0.78} />
          </mesh>
          {[-0.42, 0.42].map((legX) => (
            <mesh key={legX} position={[legX, 0.43, 0]}>
              <boxGeometry args={[0.1, 0.86, 0.1]} />
              <meshStandardMaterial color="#7c4a32" roughness={0.75} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Plants, toy lamps, and playful wall details */}
      <Plant position={[-8.8, 0.8, -8.6]} />
      <Plant position={[-8.8, 0.8, 8.6]} />
      <Plant position={[8.7, 0.8, -8.7]} />
      <Plant position={[8.7, 0.8, 8.7]} />

      {[-6.4, 0, 6.4].map((toyZ) => (
        <group key={toyZ} position={[9.1, 2.4, toyZ]}>
          <mesh castShadow>
            <sphereGeometry args={[0.42, 12, 12]} />
            <meshStandardMaterial
              color="#f97316"
              emissive="#fb923c"
              emissiveIntensity={0.75}
              roughness={0.5}
            />
          </mesh>
          <pointLight color="#fed7aa" intensity={2.5} distance={5} />
        </group>
      ))}

      {/* Playground sign */}
      <Text
        position={[10.72, 8.9, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        fontSize={0.58}
        color="#334155"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        HOME PLAYGROUND
      </Text>

      {/* Warm interior lighting */}
      <pointLight position={[1, 8.5, 0]} color="#fff7ed" intensity={16} distance={23} decay={2} />
      <pointLight position={[-8.5, 4.5, -6]} color="#fde68a" intensity={5} distance={10} />
      <pointLight position={[-8.5, 4.5, 6]} color="#fde68a" intensity={5} distance={10} />
    </group>
  );
};

