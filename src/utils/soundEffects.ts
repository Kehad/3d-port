/**
 * Procedural Audio Synthesizer via Web Audio API
 * Generates dynamic engine hum pitch matching car velocity and smooth milestone chime.
 */

let audioCtx: AudioContext | null = null;
let engineOsc: OscillatorNode | null = null;
let engineGain: GainNode | null = null;
let engineFilter: BiquadFilterNode | null = null;
let subOsc: OscillatorNode | null = null;
let subGain: GainNode | null = null;
let isAudioEnabled = false;

export function toggleAudio(enable?: boolean): boolean {
  if (typeof window === 'undefined') return false;

  const targetState = enable !== undefined ? enable : !isAudioEnabled;

  if (targetState) {
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtx = new AudioContextClass();
      }

      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      if (!engineOsc) {
        // Main combustion oscillator
        engineOsc = audioCtx.createOscillator();
        engineGain = audioCtx.createGain();

        engineOsc.type = 'sawtooth';
        engineOsc.frequency.setValueAtTime(42, audioCtx.currentTime); // Throaty idle
        engineGain.gain.setValueAtTime(0.015, audioCtx.currentTime);

        // Lowpass filter for warm engine rumble
        engineFilter = audioCtx.createBiquadFilter();
        engineFilter.type = 'lowpass';
        engineFilter.frequency.setValueAtTime(160, audioCtx.currentTime);

        // Sub-bass cylinder rumble oscillator
        subOsc = audioCtx.createOscillator();
        subGain = audioCtx.createGain();
        subOsc.type = 'triangle';
        subOsc.frequency.setValueAtTime(28, audioCtx.currentTime);
        subGain.gain.setValueAtTime(0.02, audioCtx.currentTime);

        engineOsc.connect(engineFilter);
        engineFilter.connect(engineGain);
        engineGain.connect(audioCtx.destination);

        subOsc.connect(subGain);
        subGain.connect(audioCtx.destination);

        engineOsc.start();
        subOsc.start();
      }

      isAudioEnabled = true;
    } catch {
      isAudioEnabled = false;
    }
  } else {
    if (engineGain && audioCtx) {
      engineGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.1);
    }
    if (subGain && audioCtx) {
      subGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.1);
    }
    isAudioEnabled = false;
  }

  return isAudioEnabled;
}

/**
 * Realistic 5-speed transmission RPM simulation
 * Computes authentic engine revs, gear shifts, and exhaust resonance
 */
export function updateEnginePitch(normalizedSpeed: number) {
  if (!isAudioEnabled || !audioCtx || !engineOsc || !engineGain || !engineFilter) return;

  const absSpeed = Math.abs(normalizedSpeed); // 0.0 to 1.0+
  const now = audioCtx.currentTime;

  // Multi-gear gear ratios (simulating a 5-speed dual-clutch sports car)
  // Gears engage across speed ranges [0-0.18], [0.18-0.38], [0.38-0.62], [0.62-0.85], [0.85-1.0]
  const gearThresholds = [0, 0.18, 0.38, 0.62, 0.85, 1.2];
  let gear = 0;
  for (let g = 0; g < gearThresholds.length - 1; g++) {
    if (absSpeed >= gearThresholds[g] && absSpeed <= gearThresholds[g + 1]) {
      gear = g;
      break;
    }
  }

  const gearMin = gearThresholds[gear];
  const gearMax = gearThresholds[gear + 1];
  const gearProgress = Math.min(Math.max((absSpeed - gearMin) / (gearMax - gearMin), 0), 1);

  // RPM ranges from idle (42Hz) up to high revs (145Hz in gear, dropping on upshifts)
  const idleFreq = 42;
  const gearBaseFreq = idleFreq + gear * 12;
  const gearTopFreq = gearBaseFreq + 58;
  const targetEngineFreq = THREE_CLAMP(gearBaseFreq + gearProgress * (gearTopFreq - gearBaseFreq), 40, 210);

  // Filter opens up under higher RPMs to let exhaust harmonics roar
  const targetFilterFreq = THREE_CLAMP(140 + gearProgress * 280 + absSpeed * 180, 120, 680);
  const targetGain = THREE_CLAMP(0.012 + absSpeed * 0.025, 0.01, 0.038);

  engineOsc.frequency.setTargetAtTime(targetEngineFreq, now, 0.04);
  engineFilter.frequency.setTargetAtTime(targetFilterFreq, now, 0.05);
  engineGain.gain.setTargetAtTime(targetGain, now, 0.04);

  if (subOsc && subGain) {
    const subFreq = THREE_CLAMP(targetEngineFreq * 0.5, 20, 95);
    subOsc.frequency.setTargetAtTime(subFreq, now, 0.04);
    subGain.gain.setTargetAtTime(targetGain * 0.85, now, 0.04);
  }
}

export function playMilestoneChime() {
  if (!isAudioEnabled || !audioCtx) return;
  try {
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    // Arpeggio chord effect (F# maj 7)
    osc.frequency.setValueAtTime(587.33, now); // D5
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.18); // A5

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.6);
  } catch {
    // Audio context may not be allowed until user interaction
  }
}

function THREE_CLAMP(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

