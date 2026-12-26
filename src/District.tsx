import { Door, Street, Entry } from "./Street";
import { Car } from "./components/ExperienceJourney/Car";
import { Bicycle } from "./components/Characters/Bicycle";
import { games } from "./Station";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { stopsExtra } from "./Station";
import { Suspense } from "react";
import { useTexture } from "@react-three/drei";
import { projectImages } from "./data/projectImages";
import { Harbor } from "./Harbor";
import { Keyboard3D } from "./components/Interiors/SkillsInterior";
import { Desk } from "./Desk";
import { memo, useMemo } from "react";
import { Float } from "@react-three/drei";
import * as T from "three";

export const stops = ["About", "Skills", "Experience", "Projects"];
export const street = [-24, -8, 8, 24];
const colors = ["#f55a39", "#168d97", "#9264ce", "#ffab24"];
const cream = "#fff0cc",
  ink = "#26354a",
  leaf = "#409967";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function box(
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: string,
) {
  return (
    <mesh position={[x, y, z]} castShadow receiveShadow>
      <boxGeometry args={[w, h, d]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
function ball(x: number, y: number, z: number, r: number, color: string) {
  return (
    <mesh position={[x, y, z]} castShadow>
      <dodecahedronGeometry args={[r, 0]} />
      <meshStandardMaterial color={color} flatShading />
    </mesh>
  );
}
function Sign({
  title,
  y,
  z,
  width,
}: {
  title: string;
  y: number;
  z: number;
  width: number;
}) {
  const map = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 192;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = ink;
    ctx.fillRect(0, 0, 1024, 192);
    ctx.fillStyle = cream;
    ctx.textAlign = "center";
    ctx.font = "900 130px Arial";
    ctx.fillText(title.toUpperCase(), 512, 142, 940);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [title]);
  return (
    <mesh position={[0, y, z]}>
      <planeGeometry args={[width, width * 0.1875]} />
      <meshBasicMaterial map={map} />
    </mesh>
  );
}
function Tree({ x, z, s = 1 }: { x: number; z: number; s?: number }) {
  return (
    <group position={[x, 0, z]} scale={s}>
      {box(0, 1, 0, 0.36, 2, 0.36, "#955335")}
      {ball(0, 2.55, 0, 1.4, leaf)}
      {ball(0.45, 3.45, 0, 1.05, "#80ba46")}
      {ball(-0.88, 2.65, 0.18, 0.85, "#62b751")}
    </group>
  );
}
function Sculpture({ i }: { i: number }) {
  return (
    <Float speed={2} floatIntensity={0.55} rotationIntensity={1}>
      <mesh castShadow rotation={[0.45, 0.5, 0.2]}>
        {i === 0 ? (
          <torusKnotGeometry args={[0.7, 0.23, 80, 10]} />
        ) : i === 1 ? (
          <icosahedronGeometry args={[1.15, 0]} />
        ) : i === 2 ? (
          <torusGeometry args={[0.9, 0.32, 8, 24]} />
        ) : (
          <boxGeometry args={[1.6, 1.6, 1.6]} />
        )}
        <meshStandardMaterial
          color={i === 1 ? "#79eedf" : "#ffbc35"}
          flatShading
        />
      </mesh>
    </Float>
  );
}
export const District = memo(function District({
  racing,
  visit,
  entry,
  station,
}: {
  racing: boolean;
  entry: Entry | null;
  visit: (i: number) => void;
  station: (index: number) => void;
}) {
  return (
    <>
      <color attach="background" args={["#88dce0"]} />
      {box(0, -1, 9, 77, 1.8, 54, "#ffcc87")}
      {box(0, -0.13, 9, 76, 0.18, 53, "#abd769")}
      {range(90).map((i) => (
        <group
          key={i}
          position={[((i * 37) % 103) - 51, -0.96, ((i * 47) % 79) - 39]}
        >
          {box(0, 0, 0, 1 + (i % 3), 0.02, 0.14, "#a5eff1")}
        </group>
      ))}
      {[-32, 0, 32].map((x) => (
        <group key={x} position={[x, 0, 6]}>
          {box(0, 0, 0, 6, 0.08, 12, "#596071")}
          {range(4).map((j) => (
            <group key={j}>
              {box(0, 0.06, j * 1.8 - 2.7, 0.12, 0.02, 0.95, cream)}
            </group>
          ))}
        </group>
      ))}
      <Harbor />
      <Street />
      {box(0, -1.05, -38, 250, 0.15, 218, "#44bfc9")}
      {[-1, 1].map((a) => (
        <group key={a}>
          {box(42.5 * a, -0.08, 30, 20, 0.2, 6, "#596071")}
          {box(51 * a, -0.35, 31, 26, 0.6, 9, "#e6bf80")}
          <group visible={!racing} position={[51 * a, 0, 24]}>
            <Sign
              title={a < 0 ? "Swim • 50 m" : "Race • 120 m"}
              y={5.5}
              z={0}
              width={9}
            />
            {[-1, 1].map((side) => (
              <group key={side}>
                {box(side * 4.48, 2.7, 0, 0.16, 5.4, 0.2, ink)}
              </group>
            ))}
          </group>
        </group>
      ))}
      {stopsExtra.map((h, i) => (
        <group
          key={h.x}
          position={[h.x, 0, 21]}
          onClick={(e) => {
            e.stopPropagation();
            station(i);
          }}
        >
          {box(0, 2, 0, 7, 4, 6, i ? "#7349ad" : "#dc562d")}
          {box(0, 4, 0, 7.4, 0.4, 6.4, cream)}
          {box(0, 1.55, 3, 5.9, 3.1, 0.25, ink)}
          <Sign title={h.name} width={6} y={3.86} z={3.28} />
          <group position={[0, 0, 3.2]}>
            <Door
              garage={i === 0}
              entry={entry?.index === i + 4 ? entry : undefined}
            />
          </group>
          {i === 1 &&
            [-2.26, 2.26].map((a, j) => (
              <group key={j} position={[a, 0, 3.15]}>
                {box(0, 1.25, 0, 1.5, 2.5, 0.85, colors[j])}
                {box(0, 1.72, 0.43, 1.23, 1.05, 0.09, ink)}
                {box(0, 1.12, 0.66, 1.5, 0.16, 0.65, cream)}
                {ball(-0.34, 1.34, 0.75, 0.13, "red")}
                {ball(0.3, 1.26, 0.75, 0.1, "orange")}
                <Sign
                  title={["Pairs", "Lights", "Reflex"][j]}
                  width={1.22}
                  y={1.7}
                  z={0.49}
                />
              </group>
            ))}
        </group>
      ))}
      {[0, 12, 30].map((z) => (
        <group key={z} position={[0, 0, z]}>
          {box(0, 0, 0, 70, 0.1, 6, "#596071")}
          {range(31).map((j) => (
            <group key={j}>
              {box(j * 2 - 30, 0.065, 0, 1, 0.02, 0.13, cream)}
            </group>
          ))}
        </group>
      ))}
      {street.map((x, i) => (
        <group key={x} position={[x, 0, 0]}>
          {box(0, 0, -8, 15.98, 0.15, 10, "#ffd69e")}
          {range(7).map((j) => (
            <group key={j}>
              {box(0, 0.08, j * 0.73 - 2.2, 2, 0.02, 0.38, cream)}
            </group>
          ))}
          <group
            position={[0, 0, -9]}
            onClick={(e) => {
              e.stopPropagation();
              visit(i);
            }}
          >
            {box(0, 2.6, 0, 10, 5, 7, colors[i])}
            {box(0, 5.2, 0, 10.6, 0.4, 7.6, cream)}
            {box(0, 5.55, 0, 10, 0.35, 7, colors[i])}
            <group position={[0, 0, 3.66]}>
              <Door entry={entry?.index === i ? entry : undefined} />
            </group>
            {[-3.05, 3.05].map((a) => (
              <group position={[a, 0, 3.58]} key={a}>
                {box(0, 1.85, 0, 3, 2.4, 0.16, cream)}
                {box(0, 1.85, 0.1, 2.72, 2.12, 0.15, ink)}
                {box(0, 1.85, 0.22, 0.1, 2.2, 0.1, cream)}
                {box(0, 0.74, 0.22, 3.2, 0.2, 0.55, cream)}
                {i === 0 &&
                  range(7).map((j) => (
                    <group key={j} rotation={[0.32, 0, 0]}>
                      {box(
                        j * 0.46 - 1.38,
                        3.27,
                        -0.52,
                        0.46,
                        0.24,
                        1.55,
                        j % 2 ? colors[i] : cream,
                      )}
                    </group>
                  ))}
              </group>
            ))}
            {box(0, 4.55, 3.64, 6.4, 1.42, 0.25, cream)}
            <Sign title={stops[i]} width={6.1} y={4.55} z={3.78} />
            <Landmark i={i} />
          </group>
          {[-6.35, 6.35].map((a) => (
            <group key={a}>
              <Tree x={a} z={-7} s={a > 0 ? 0.86 : 1.22} />
              {box(a, 1.3, -4, 0.13, 2.6, 0.13, ink)}
              {ball(a, 2.78, -4, 0.36, cream)}
              {ball(a, 0.38, -5.35, 0.62, leaf)}
            </group>
          ))}
          {box(0, 0.01, 6, 12, 0.16, 4.8, "#f7bd79")}
          {[-4, 4].map((a) => (
            <Tree key={a} x={a} z={7} />
          ))}
          {range(3).map((j) => (
            <group key={j}>
              {box(0, 0.6, 6 + j * 0.24, 2.8, 0.13, 0.2, "#ac5734")}
            </group>
          ))}
          {[-1, 1].map((a) => (
            <group key={a}>{box(a, 0.3, 6.2, 0.14, 0.6, 0.7, ink)}</group>
          ))}
        </group>
      ))}
      {range(19).map((j) => (
        <Tree key={j} x={j * 4 - 36} z={-15} s={1 + (j % 3) * 0.38} />
      ))}
    </>
  );
});

export const Gallery = memo(function Gallery({
  i,
  read,
  sit,
}: {
  i: number;
  read: (index?: number) => void;
  sit: () => void;
}) {
  const c = colors[i];
  if (i === 3) return <Studio choose={read} />;
  return (
    <>
      <color attach="background" args={["#c4e1dc"]} />
      {range(18).map((j) => (
        <group key={j}>
          {box(
            j - 8.5,
            -0.1,
            0,
            0.99,
            0.2,
            14,
            [
              ["#edb87e", "#f6c78c"],
              ["#49777d", "#568589"],
              ["#dbc8ec", "#e5daf0"],
              ["#395474", "#3c597a"],
            ][i][j % 2],
          )}
        </group>
      ))}
      {box(0, 3, -7, 18, 6, 0.3, c)}
      <RoomDetails room={i} />
      {box(0, 0.025, 1, 9, 0.04, 7, cream)}
      {box(0, 0.055, 1, 8.6, 0.03, 6.6, c)}
      <Sign
        title={
          [
            "About " + HERO_BIO.name,
            "Developer lab",
            "Career timeline",
            "Project studio",
          ][i]
        }
        width={7}
        y={4.85}
        z={-6.82}
      />
      {[-1, 1].map((a) => (
        <group key={a}>
          {box(a * 9, 2.6, 0, 0.3, 5.2, 14, cream)}
          {i === 0 ? (
            <>
              {box(a * 6, 2, -6, 4, 4, 1, ink)}
              {range(4).map((j) => (
                <group key={j}>
                  {box(a * 6, j + 0.1, -5.4, 4, 0.14, 0.45, cream)}
                  {range(8).map((k) => (
                    <group key={k}>
                      {box(
                        a * 6 + k * 0.43 - 1.5,
                        j + 0.48,
                        -5.4,
                        0.34,
                        0.52 + ((j + k) % 3) * 0.12,
                        0.33,
                        colors[(k + j + i) % 4],
                      )}
                    </group>
                  ))}
                </group>
              ))}
            </>
          ) : (
            <WallFeature room={i} x={a * 6} />
          )}
          {box(a * 7, 0.45, 3, 1.1, 0.9, 1.1, cream)}
          {ball(a * 7, 1.6, 3, 1, leaf)}
        </group>
      ))}
      {i === 1 && (
        <group onClick={() => read()}>
          <Keyboard3D />
        </group>
      )}

      {i === 0 && <Desk sit={sit} />}
      {stands(i).map((x, j) =>
        i === 0 && x === 0 ? null : (
          <group
            key={j}
            position={[x, 0, -3.4]}
            onClick={() => read(i === 2 ? j : 0)}
          >
            <Exhibit i={i} j={j} />
          </group>
        ),
      )}
      {box(0, 0.04, 6, 3, 0.08, 1, ink)}
    </>
  );
});
import { HERO_BIO } from "./data/mansionsData";

import { PROJECTS } from "./data/projects";
import { EXPERIENCES } from "./data/experiences";

const exhibits = [
  [HERO_BIO.name, "Full-stack + 3D", HERO_BIO.location.split(" (")[0]],
  [],
  EXPERIENCES.map((e) => e.company),
  PROJECTS.map((p) => p.title),
];
export function stands(i: number) {
  if (i === 1 || i === 3) return [];
  return exhibits[i].length === 4 ? [-5.7, -1.9, 1.9, 5.7] : [-4, 0, 4];
}
function Landmark({ i }: { i: number }) {
  if (!i)
    return (
      <>
        {[-1, 1].map((a) => (
          <group
            key={a}
            rotation={[0, 0, -a * 0.43]}
            position={[a * 2.65, 6.7, 0]}
          >
            {box(0, 0, 0, 6.1, 0.44, 8, "#a13727")}
          </group>
        ))}

        {range(11).map((j) => (
          <group key={j}>
            {box(0, 5.65 + j * 0.2, 0, 10 - j * 0.93, 0.23, 7, "#ffb774")}
          </group>
        ))}
        {box(3.4, 7, -1, 1, 3, 1, "#ab5035")}
        {box(3.4, 8.5, -1, 1.3, 0.3, 1.3, cream)}
        {[-3, 3].map((x) => (
          <group key={x} position={[x, 0, 4]}>
            {box(0, 0.65, 0, 3, 0.45, 0.65, "#ae543a")}
            {range(6).map((j) => (
              <group key={j}>
                {ball(j * 0.47 - 1.2, 1, 0, 0.29, j % 2 ? leaf : "#ffcf24")}
              </group>
            ))}
          </group>
        ))}
      </>
    );
  if (i === 1)
    return (
      <>
        {[-4, 4].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            {box(0, 6.5, 0, 1.2, 2, 2, ink)}
            {range(4).map((j) => (
              <group key={j}>
                {box(0, 6 + j * 0.4, 1, 0.85, 0.15, 0.1, "#79eedf")}
              </group>
            ))}
            {box(0, 8.4, 0, 0.12, 2, 0.12, cream)}
            {ball(0, 9.4, 0, 0.27, "#ff6540")}
          </group>
        ))}
        {box(0, 6.75, 1, 5.5, 2.8, 0.6, ink)}
        <Sign title="< / >" width={5} y={6.8} z={1.32} />
        {range(6).map((j) => (
          <group key={j}>
            {box(j * 0.8 - 2, 5.55, 3.8, 0.44, 0.45, 0.3, "#79eedf")}
          </group>
        ))}
      </>
    );
  if (i === 2)
    return (
      <>
        {[-4.7, -1.55, 1.55, 4.7].map((x) => (
          <group key={x} position={[x, 0, 4]}>
            <mesh position={[0, 2.5, 0]} castShadow>
              <cylinderGeometry args={[0.25, 0.38, 5, 12]} />
              <meshStandardMaterial color={cream} />
            </mesh>
            {[0.36, 4.95].map((y) => (
              <group key={y}>{box(0, y, 0, 0.9, 0.45, 0.9, cream)}</group>
            ))}
          </group>
        ))}
        {box(0, 5.35, 4, 11, 0.45, 1.3, cream)}
        {box(0, 6.95, 1, 3.7, 3.5, 4, colors[i])}
        {box(0, 8.8, 1, 4.2, 0.4, 4.4, ink)}
        <mesh position={[0, 7, 3.1]}>
          <circleGeometry args={[1.29, 36]} />
          <meshBasicMaterial color={cream} />
        </mesh>
        {box(0, 7.43, 3.17, 0.14, 0.96, 0.1, ink)}
        {box(0.37, 7, 3.17, 0.85, 0.15, 0.1, ink)}
      </>
    );
  return (
    <>
      {box(0, 6.5, 2, 9.5, 2, 0.6, ink)}
      <Sign title="SHOWROOM" width={8.5} y={6.5} z={2.32} />
      <group position={[-4.75, 7.55, 2]} rotation={[0, 0, 0.13]}>
        {box(4.75, 0.32, 0, 9.5, 0.64, 0.7, ink)}
        {range(9).map((j) => (
          <group
            key={j}
            position={[j + 0.65, 0.32, 0.37]}
            rotation={[0, 0, -0.5]}
          >
            {box(0, 0, 0, 0.45, 0.7, 0.04, cream)}
          </group>
        ))}
      </group>
      {[-4.7, 4.7].map((x) => (
        <group key={x}>
          {range(8).map((j) => (
            <group key={j}>{ball(x, 0.5 + j * 0.58, 3.65, 0.15, cream)}</group>
          ))}
        </group>
      ))}
    </>
  );
}
function Exhibit({ i, j }: { i: number; j: number }) {
  const label = exhibits[i][j];
  return (
    <>
      {box(0, 0.58, 0, 2.85, 1.16, 1.6, cream)}
      {box(0, 1.2, 0, 3, 0.16, 1.72, ink)}
      {i === 0 && (
        <>
          {box(0, 2.3, 0, 2.6, 2, 0.2, "#955335")}
          {box(0, 2.3, 0.12, 2.35, 1.74, 0.1, "#ffd294")}
          {j === 0 ? (
            <>
              {ball(0, 2.55, 0.25, 0.41, "#c48057")}
              {ball(0, 2.84, 0.24, 0.32, ink)}
              {box(0, 1.85, 0.26, 1.25, 0.6, 0.18, colors[0])}
            </>
          ) : (
            <Sign
              title={j === 1 ? "Developer" : HERO_BIO.location.split(" (")[0]}
              y={2.4}
              z={0.19}
              width={2.28}
            />
          )}
        </>
      )}
      {i === 2 && (
        <>
          {box(0, 1.6, 0, 0.22, 0.7, 0.22, ink)}
          <mesh position={[0, 2.25, 0]} castShadow>
            <cylinderGeometry args={[0.69, 0.21, 0.9, 12]} />
            <meshStandardMaterial color="#ffb823" />
          </mesh>
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.62, 2.38, 0]}>
              <torusGeometry args={[0.26, 0.065, 8, 18]} />
              <meshStandardMaterial color="#ffbc34" />
            </mesh>
          ))}
          <Sign title={EXPERIENCES[j].period} y={3.24} z={0} width={2.8} />
        </>
      )}
      {i === 3 && (
        <group position={[0, 2.48, 0]} scale={0.75}>
          <Sculpture i={j} />
        </group>
      )}
      <Sign title={label} width={2.8} y={0.75} z={0.83} />
    </>
  );
}

export const projectX = (i: number) => (i - 4) * 4.4;
function Studio({ choose }: { choose: (index: number) => void }) {
  return (
    <>
      <color attach="background" args={["#a8dacc"]} />
      {box(0, -0.1, 0, 44, 0.2, 14, "#395474")}
      {box(0, 3, -7, 44, 6, 0.35, "#b14338")}
      {box(0, 0.02, 1, 42, 0.04, 4, cream)}
      {box(0, 0.05, 1, 41.8, 0.02, 3.75, ink)}
      {[-1, 1].map((a) => (
        <group key={a}>
          {box(a * 22, 2.6, 0, 0.3, 5.2, 14, cream)}
          {box(0, 2.8 + a * 2.65, -6.75, 44, 0.25, 0.24, cream)}
        </group>
      ))}
      {PROJECTS.map((project, j) => (
        <group key={project.id} position={[projectX(j), 0, 0]}>
          {box(0, 0.06, -2, 3.8, 0.08, 1.85, "#f5aa39")}
          <Sign title={project.title} width={3.9} y={1.14} z={-5.42} />
          {box(0, 2.85, -5.75, 4.16, 2.68, 0.45, ink)}
          {ball(0, 4.9, -6.3, 0.23, "#ffe8a1")}
        </group>
      ))}
      <Suspense fallback={null}>
        <ProjectWall choose={choose} />
      </Suspense>
    </>
  );
}
function ProjectWall({ choose }: { choose: (index: number) => void }) {
  const maps = useTexture(PROJECTS.map((p) => projectImages[p.id]));
  return (
    <group position={[0, 2.85, -5.52]}>
      {maps.map((map, j) => {
        const ratio = map.image.width / map.image.height;
        const w = Math.min(3.64, 1.75 * ratio);
        return (
          <group
            key={j}
            position={[projectX(j), 0, 0.06]}
            onClick={(e) => {
              e.stopPropagation();
              choose(j);
            }}
          >
            {box(0, 0, 0, 3.79, 1.92, 0.14, cream)}
            <mesh position={[0, 0, 0.08]}>
              <planeGeometry args={[w, w / ratio]} />
              <meshBasicMaterial map={map} toneMapped={false} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
function RoomDetails({ room }: { room: number }) {
  return (
    <>
      {[-1, 1].map((side) => (
        <group key={side}>
          {box(side * 8.75, 0.26, 0, 0.24, 0.52, 14, ink)}
          {box(side * 8.75, 4.95, 0, 0.25, 0.22, 14, colors[room])}
          {range(4).map((j) => (
            <group key={j} position={[side * 8.7, 2.9, 3 * j - 4.5]}>
              {box(0, 0, 0, 0.18, 3, 2.48, ink)}
              {box(
                -side * 0.12,
                0,
                0,
                0.12,
                2.73,
                2.24,
                room === 3 ? "#cc513a" : "#9fe5ef",
              )}
              {box(-side * 0.22, 0, 0, 0.12, 0.12, 2.4, cream)}
              {box(-side * 0.22, 0, 0, 0.12, 2.9, 0.1, cream)}
            </group>
          ))}
          {range(9).map((j) => (
            <group key={j}>
              {box(side * 4, 0.077, j * 0.7 - 1.8, 0.16, 0.01, 0.33, cream)}
            </group>
          ))}
        </group>
      ))}
      {box(0, 0.22, -6.67, 18, 0.44, 0.32, ink)}
      {box(0, 5.86, -6.72, 18, 0.25, 0.4, cream)}
    </>
  );
}
function WallFeature({ room, x }: { room: number; x: number }) {
  return (
    <group position={[x, 0, -6]}>
      {room === 1 ? (
        <>
          {box(0, 2.35, 0, 3.6, 4.7, 1, ink)}
          {range(7).map((j) => (
            <group key={j} position={[0, 0.5 + j * 0.61, 0.56]}>
              {box(0, 0, 0, 3.3, 0.49, 0.09, "#426379")}
              {range(5).map((k) => (
                <group key={k}>
                  {ball(
                    k * 0.29 - 1.27,
                    0,
                    0.09,
                    0.09,
                    k === j % 5 ? "orange" : "#61ffd0",
                  )}
                </group>
              ))}
              {box(0.94, 0, 0.06, 1.12, 0.11, 0.1, ink)}
            </group>
          ))}
        </>
      ) : room === 2 ? (
        <>
          {[-1.3, 0, 1.3].map((a) => (
            <group key={a} position={[a, 0, 0]}>
              <mesh position={[0, 2.5, 0]} castShadow>
                <cylinderGeometry args={[0.36, 0.45, 5, 12]} />
                <meshStandardMaterial color={cream} />
              </mesh>
              {box(0, 5, 0, 1, 0.37, 1, cream)}
              {box(0, 0.31, 0, 1, 0.62, 1, cream)}
            </group>
          ))}
        </>
      ) : (
        <>
          {range(8).map((j) => (
            <group key={j}>
              {box(
                (j - 3.5) * 0.49,
                2.8,
                (j % 2) * 0.28,
                0.5,
                5.6,
                0.4,
                j % 2 ? "#cc433e" : "#902741",
              )}
            </group>
          ))}
        </>
      )}
    </group>
  );
}

const parkedCar = new T.Vector3(3.7, 0.07, -2);
const parkedBike = new T.Vector3(-3.7, 0.07, -2);
export function Facility({
  garage,
  choose,
  progress,
}: {
  garage: boolean;
  choose: (i: number) => void;
  progress: { current: number };
}) {
  const hinge = useRef<T.Group>(null!);
  useFrame(() => {
    if (hinge.current) {
      const p = progress.current;
      hinge.current.rotation.y =
        1.12 *
        T.MathUtils.smoothstep(p, 0, 0.36) *
        (1 - T.MathUtils.smoothstep(p, 1.45, 2.08));
    }
  });
  return (
    <>
      <color attach="background" args={["#acd8d4"]} />
      {box(0, -0.12, 0, 18, 0.24, 14, garage ? "#667386" : "#34274e")}
      {box(0, 3, -7, 18, 6, 0.28, garage ? "#e65732" : "#713eaa")}
      <Sign
        title={garage ? "Motor works" : "Game station"}
        width={7}
        y={4.92}
        z={-6.8}
      />
      {[-1, 1].map((a) => (
        <group key={a}>
          {box(a * 9, 2, 0, 0.28, 4, 14, ink)}
          {box(a * 8.8, 3.88, 0, 0.16, 0.2, 14, garage ? "#ffcf34" : "#6cfaff")}
          {range(8).map((j) => (
            <group key={j}>
              {box(a * 1.2, 0.012, j * 1.4 - 5, 0.11, 0.02, 0.72, cream)}
            </group>
          ))}
        </group>
      ))}
      {box(0, 0.03, 6, 3, 0.05, 0.9, "#49c69f")}
      {garage ? (
        <>
          {[-1, 1].map((a) => (
            <group key={a} position={[a * 3.7, 0, -2]}>
              {box(0, 0.025, 0, 4.4, 0.05, 5.8, "#ffc752")}
              {box(0, 0.052, 0, 4.1, 0.018, 5.5, ink)}
              <Sign
                title={a === 1 ? "Car" : "Motorcycle"}
                y={2.4}
                width={4}
                z={-4.72}
              />
              {range(3).map((j) => (
                <group key={j} position={[a * 3, 0.32 + j * 0.54, -3.4]}>
                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.57, 0.26, 8, 20]} />
                    <meshStandardMaterial color="#202435" />
                  </mesh>
                </group>
              ))}
            </group>
          ))}
          <group onClick={() => choose(0)}>
            <Bicycle
              parked
              position={parkedBike}
              gender="male"
              rotationY={0}
              speed={0}
              isIgnited={false}
            />
          </group>
          <group onClick={() => choose(1)}>
            <Car
              position={parkedCar}
              rotationY={0}
              speed={0}
              isIgnited={false}
            />
            <group position={[2.76, 0.07, -1.38]} ref={hinge}>
              {box(0, 0.59, -0.62, 0.05, 0.51, 1.24, "#0876b4")}
              {box(0, 0.99, -0.62, 0.035, 0.3, 1.15, "#15283f")}
              {box(-0.04, 0.73, -1, 0.06, 0.05, 0.18, cream)}
            </group>
          </group>
        </>
      ) : (
        games.map((name, j) => (
          <group
            key={name}
            position={[(j - 2) * 3.2, 0, -3]}
            onClick={() => choose(j)}
          >
            {box(0, 1.9, 0, 2.65, 3.8, 1.55, colors[j % 4])}
            {box(0, 2.26, 0.8, 2.34, 1.74, 0.14, ink)}
            <Sign title={name} width={2.18} y={3.48} z={0.8} />
            {range(5).map((k) => (
              <group key={k}>
                {box(
                  (k - 2) * 0.37,
                  2.26 + Math.sin(j + k) * 0.35,
                  0.9,
                  0.29,
                  0.29,
                  0.08,
                  colors[(k + j + 1) % 4],
                )}
              </group>
            ))}
            {box(0, 1.33, 1, 2.58, 0.18, 0.93, cream)}
            {box(-0.68, 1.62, 1.2, 0.1, 0.45, 0.1, ink)}
            {ball(-0.68, 1.87, 1.2, 0.19, "#ed4435")}
            {ball(0.56, 1.43, 1.24, 0.15, "orange")}
            {ball(0.99, 1.43, 1.24, 0.15, "red")}
          </group>
        ))
      )}
    </>
  );
}
