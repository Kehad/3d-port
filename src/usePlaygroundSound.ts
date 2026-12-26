import { useEffect, useRef, useState } from "react";
import type { LocomotionMode } from "./types/testsprite";

function channel(key: string) {
  try {
    return localStorage.getItem("kehad." + key) !== "off";
  } catch {
    return true;
  }
}
export function usePlaygroundSound() {
  const [movement, setMovement] = useState(() => channel("movement"));
  const [actions, setActions] = useState(() => channel("actions"));
  const loop = useRef<HTMLAudioElement | null>(null);
  const pop = useRef<HTMLAudioElement | null>(null);
  function action() {
    if (!actions) return;
    const tone = (pop.current ??= new Audio("/sfx/action.wav"));
    tone.volume = 0.38;
    tone.currentTime = 0;
    void tone.play().catch(() => {});
  }
  function motion(mode: LocomotionMode, strength: number) {
    if (!movement || strength < 0.035 || document.hidden) {
      loop.current?.pause();
      return;
    }
    const path = "/sfx/" + mode + ".wav";
    if (!loop.current?.src.endsWith(path)) {
      loop.current?.pause();
      loop.current = new Audio(path);
      loop.current.loop = true;
    }
    const sound = loop.current;
    sound.volume = (mode === "foot" ? 0.58 : 0.25) * Math.min(1, strength * 3);
    sound.playbackRate = 0.78 + 0.4 * strength;
    if (sound.paused) void sound.play().catch(() => {});
  }
  useEffect(() => {
    try {
      localStorage.setItem("kehad.movement", movement ? "on" : "off");
      localStorage.setItem("kehad.actions", actions ? "on" : "off");
    } catch {}
    if (!movement) loop.current?.pause();
    if (!actions) pop.current?.pause();
  }, [actions, movement]);
  useEffect(() => {
    const stop = () => loop.current?.pause();
    window.addEventListener("blur", stop);
    document.addEventListener("visibilitychange", stop);
    return () => {
      stop();
      pop.current?.pause();
      window.removeEventListener("blur", stop);
      document.removeEventListener("visibilitychange", stop);
    };
  }, []);
  return { motion, action, movement, setMovement, actions, setActions };
}
