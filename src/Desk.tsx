import { useEffect, useMemo, useState } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";

const quote = "“Make the next small thing work beautifully.”";
function useClock() {
  const [now, set] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => set(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return [
    now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }),
    now.toLocaleDateString([], { dateStyle: "full" }),
  ];
}

export function Monitor({ close }: { close: () => void }) {
  const [time, date] = useClock();
  return (
    <div className="monitor" role="dialog" aria-label="Desk monitor">
      <small>KEHAD / WORKSPACE</small>
      <time>{time}</time>
      <p>{date}</p>
      <blockquote>{quote}</blockquote>
      <button onClick={close}>O · Back to desk</button>
    </div>
  );
}

export function Desk({ sit }: { sit: () => void }) {
  const [time, date] = useClock();
  const screen = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 576;
    const map = new CanvasTexture(c);
    map.colorSpace = SRGBColorSpace;
    return map;
  }, []);
  useEffect(() => {
    const ctx = screen.image.getContext("2d");
    ctx.fillStyle = "#101d34";
    ctx.fillRect(0, 0, 1024, 576);
    ctx.textAlign = "center";
    ctx.fillStyle = "#62e6c2";
    ctx.font = "bold 35px monospace";
    ctx.fillText("KEHAD / WORKSPACE", 512, 82);
    ctx.font = "bold 130px Arial";
    ctx.fillStyle = "#fff6df";
    ctx.fillText(time, 512, 271, 980);
    ctx.font = "46px Arial";
    ctx.fillText(date, 512, 363, 970);
    ctx.fillStyle = "#ffb26d";
    ctx.font = "italic 40px Georgia";
    ctx.fillText(quote, 512, 491, 970);
    screen.needsUpdate = true;
  }, [time, date, screen]);
  return (
    <group position={[0, 0, -3.4]} onClick={sit}>
      <mesh position={[0, 0.86, 0]} castShadow>
        <boxGeometry args={[3.5, 0.13, 1.5]} />
        <meshStandardMaterial color="#ae6437" />
      </mesh>
      {[-1.48, 1.48].map((x) => (
        <mesh key={x} position={[x, 0.43, 0]}>
          <boxGeometry args={[0.14, 0.86, 1.34]} />
          <meshStandardMaterial color="#253144" />
        </mesh>
      ))}
      <mesh position={[0, 1.19, -0.33]}>
        <boxGeometry args={[0.2, 0.6, 0.16]} />
        <meshStandardMaterial color="#1d2840" />
      </mesh>
      <mesh position={[0, 2, -0.35]}>
        <boxGeometry args={[2.64, 1.54, 0.14]} />
        <meshStandardMaterial color="#0c1523" />
      </mesh>
      <mesh position={[0, 2, -0.27]}>
        <planeGeometry args={[2.5, 1.406]} />
        <meshBasicMaterial map={screen} />
      </mesh>
      <mesh position={[0, 0.96, 0.46]}>
        <boxGeometry args={[1.04, 0.07, 0.36]} />
        <meshStandardMaterial color="#172338" />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} position={[(i - 5.5) * 0.081, 1, 0.46]}>
          <boxGeometry args={[0.066, 0.015, 0.29]} />
          <meshStandardMaterial color={i === 11 ? "orange" : "#8996aa"} />
        </mesh>
      ))}
      <mesh position={[0.75, 1, 0.45]}>
        <sphereGeometry args={[0.1, 12, 10]} />
        <meshStandardMaterial color="#26354a" />
      </mesh>
      <mesh position={[0, 0.27, 1.26]}>
        <cylinderGeometry args={[0.08, 0.25, 0.54]} />
        <meshStandardMaterial color="#26354a" />
      </mesh>
      <mesh position={[0, 0.55, 1.26]}>
        <boxGeometry args={[0.84, 0.15, 0.74]} />
        <meshStandardMaterial color="#157c86" />
      </mesh>
      <mesh position={[0, 1, 1.62]}>
        <boxGeometry args={[0.84, 0.96, 0.15]} />
        <meshStandardMaterial color="#157c86" />
      </mesh>
    </group>
  );
}
