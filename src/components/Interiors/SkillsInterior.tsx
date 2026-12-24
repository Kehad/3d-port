import { useMemo, useState } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";
import { keyboardGrid, logos, Keycap } from "../../data/keyboard";

function Cap({ cap, x, y }: { cap: Keycap; x: number; y: number }) {
  const width = cap.colSpan ?? 1;
  const face = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 160 * width;
    canvas.height = 160;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = cap.accent ? "#ed5028" : "#182338";
    ctx.fillRect(0, 0, canvas.width, 160);
    ctx.fillStyle = "#" + cap.color;
    const logo = logos[cap.icon ?? ""];
    if (logo) {
      ctx.save();
      ctx.translate(38, 15);
      ctx.scale(3.5, 3.5);
      ctx.fill(new Path2D(logo.path));
      ctx.restore();
    }
    ctx.font = "bold 38px monospace";
    ctx.textAlign = "center";
    ctx.fillStyle = "white";
    ctx.fillText(cap.label, canvas.width / 2, logo ? 141 : 94);
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = 4;
    return map;
  }, [cap, width]);
  const [down, press] = useState(false);
  return (
    <group
      position={[x, y, down ? 0.07 : 0.2]}
      onPointerOver={() => press(true)}
      onPointerOut={() => press(false)}
    >
      <mesh>
        <boxGeometry args={[width - 0.07, 0.94, 0.32]} />
        <meshStandardMaterial color="#475572" />
      </mesh>
      <mesh position={[0, 0, 0.161]}>
        <planeGeometry args={[width - 0.1, 0.91]} />
        <meshBasicMaterial map={face} />
      </mesh>
    </group>
  );
}
export function Keyboard3D() {
  return (
    <group position={[0, 2.16, -3.4]} rotation={[-0.45, 0, 0]} scale={1.13}>
      <mesh castShadow>
        <boxGeometry args={[6.36, 4.35, 0.24]} />
        <meshStandardMaterial color="#10182b" />
      </mesh>
      {keyboardGrid.map((row, r) => {
        let start = -3;
        return row.map((cap) => {
          const width = cap.colSpan ?? 1,
            x = start + width / 2;
          start += width;
          return cap.empty ? null : (
            <Cap cap={cap} key={cap.id} x={x} y={1.5 - r} />
          );
        });
      })}
    </group>
  );
}
export function SkillsInterior({ onExit }: { onExit: () => void }) {
  const [selected, select] = useState("javascript");
  return (
    <div className="toolchain">
      <h2>Developer toolchain</h2>
      <output aria-live="polite">
        {logos[selected]?.title ?? "Select a key"}
      </output>
      <div className="keys">
        {keyboardGrid.flat().map((cap) => {
          const icon = logos[cap.icon ?? ""];
          return cap.empty ? (
            <span key={cap.id} />
          ) : (
            <button
              key={cap.id}
              aria-label={
                icon?.title ?? (cap.accent ? "Enter — close" : "Space — clear")
              }
              aria-pressed={!!icon && selected === cap.icon}
              style={{
                gridColumn: "span " + (cap.colSpan ?? 1),
                background: cap.accent ? "#e95027" : undefined,
              }}
              onClick={() => (cap.accent ? onExit() : select(cap.icon ?? ""))}
            >
              {icon && (
                <svg viewBox="0 0 24 24" fill={"#" + cap.color}>
                  <path d={icon.path} />
                </svg>
              )}
              {cap.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
