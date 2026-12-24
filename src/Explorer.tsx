import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Group, Vector3 } from "three";
import { Bike, Car, Footprints, X } from "lucide-react";
import { PlayerRig } from "./components/Characters/PlayerRig";
import { PlayerCustomization } from "./types/testsprite";

const zero = new Vector3();
function Preview({ config }: { config: PlayerCustomization }) {
  const ref = useRef<Group>(null!);
  const car = config.locomotion === "car";
  useFrame(({ clock }) => {
    ref.current.rotation.y = 0.85 + Math.sin(clock.elapsedTime * 0.8) * 0.38;
  });
  return (
    <group ref={ref} scale={car ? 0.7 : 1.14}>
      <PlayerRig
        {...config}
        position={zero}
        rotationY={0}
        speed={config.locomotion === "foot" ? 0.55 : 0.19}
        steeringAngle={0.12}
      />
    </group>
  );
}
export function Explorer({
  config,
  save,
  close,
}: {
  config: PlayerCustomization;
  save: (c: PlayerCustomization) => void;
  close: () => void;
}) {
  const [draft, set] = useState(config);
  return (
    <div className="picker">
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Select your explorer"
      >
        <button className="dismiss" aria-label="Cancel" onClick={close}>
          <X />
        </button>
        <h1>Select your explorer</h1>
        <div className="stage">
          <Canvas
            camera={{ position: [0, 2.1, 5], fov: 35, rotation: [-0.23, 0, 0] }}
          >
            <hemisphereLight intensity={2.1} />
            <directionalLight position={[4, 6, 5]} intensity={2} />
            <mesh position={[0, -0.17, 0]}>
              <cylinderGeometry args={[2, 1.9, 0.32, 48]} />
              <meshStandardMaterial color="#9cd16c" />
            </mesh>
            <Preview key={draft.locomotion} config={draft} />
          </Canvas>
        </div>
        <div className="rides">
          {(["foot", "bicycle", "car"] as const).map((mode, i) => {
            const Icon = [Footprints, Bike, Car][i];
            return (
              <button
                key={mode}
                aria-pressed={draft.locomotion === mode}
                onClick={() => set({ ...draft, locomotion: mode })}
              >
                <Icon />
                {["Walk", "Bike", "Drive"][i]}
              </button>
            );
          })}
        </div>
        <div className="options">
          {(["male", "female"] as const).map((g) => (
            <button
              key={g}
              aria-pressed={draft.gender === g}
              onClick={() => set({ ...draft, gender: g })}
            >
              {g}
            </button>
          ))}
          <label>
            Outfit
            <input
              type="color"
              value={draft.outfitColor}
              onChange={(e) => set({ ...draft, outfitColor: e.target.value })}
            />
          </label>
          <label>
            Hair
            <input
              type="color"
              value={draft.hairColor}
              onChange={(e) => set({ ...draft, hairColor: e.target.value })}
            />
          </label>
        </div>
        <button className="go" onClick={() => save(draft)}>
          Start exploring →
        </button>
      </section>
    </div>
  );
}
