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
  visit,
}: {
  visit: (i: number) => void;
}) {
  return (
    <>
      <color attach="background" args={["#88dce0"]} />
      {box(0, -1, 0, 77, 1.8, 36, "#ffcc87")}
      {box(0, -0.13, 0, 76, 0.18, 35, "#abd769")}
      {box(0, -1.05, 0, 220, 0.15, 180, "#44bfc9")}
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
      {[0, 12].map((z) => (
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
            {box(0, 1.6, 3.55, 2.45, 3.2, 0.2, ink)}
            {box(0, 1.65, 3.69, 2, 2.96, 0.12, "#367086")}
            {box(0.7, 1.45, 3.8, 0.12, 0.5, 0.15, cream)}
            {[-3.05, 3.05].map((a) => (
              <group position={[a, 0, 3.58]} key={a}>
                {box(0, 1.85, 0, 3, 2.4, 0.16, cream)}
                {box(0, 1.85, 0.1, 2.72, 2.12, 0.15, ink)}
                {box(0, 1.85, 0.22, 0.1, 2.2, 0.1, cream)}
                {box(0, 0.74, 0.22, 3.2, 0.2, 0.55, cream)}
                {range(7).map((j) => (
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
            <group position={[0, 7, 0]}>
              <Sculpture i={i} />
            </group>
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
}: {
  i: number;
  read: () => void;
}) {
  const c = colors[i];
  return (
    <>
      <color attach="background" args={["#c4e1dc"]} />
      {range(18).map((j) => (
        <group key={j}>
          {box(j - 8.5, -0.1, 0, 0.99, 0.2, 14, j % 2 ? "#edb87e" : "#f6c78c")}
        </group>
      ))}
      {box(0, 3, -7, 18, 6, 0.3, c)}
      {box(0, 0.025, 1, 9, 0.04, 7, cream)}
      {box(0, 0.055, 1, 8.6, 0.03, 6.6, c)}
      <Sign title={stops[i]} width={7} y={4.85} z={-6.82} />
      {[-1, 1].map((a) => (
        <group key={a}>
          {box(a * 9, 2.6, 0, 0.3, 5.2, 14, cream)}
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
          {box(a * 7, 0.45, 3, 1.1, 0.9, 1.1, cream)}
          {ball(a * 7, 1.6, 3, 1, leaf)}
        </group>
      ))}
      {[-4, 0, 4].map((x, j) => (
        <group key={j} position={[x, 0, -3.4]} onClick={read}>
          {box(0, 0.64, 0, 2, 1.28, 2, cream)}
          {box(0, 1.3, 0, 2.14, 0.14, 2.14, ink)}
          <group position={[0, 2.62, 0]} scale={0.78}>
            <Sculpture i={(i + j) % 4} />
          </group>
        </group>
      ))}
      {box(0, 0.04, 6, 3, 0.08, 1, ink)}
    </>
  );
});
