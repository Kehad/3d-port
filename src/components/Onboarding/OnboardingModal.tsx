import React, { useState, useEffect, useRef } from 'react';
import { AvatarGender, LocomotionMode, PlayerCustomization } from '../../types/testsprite';

interface OnboardingModalProps {
  onConfirm: (config: PlayerCustomization) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onConfirm }) => {
  const [gender, setGender] = useState<AvatarGender>('male');
  const [locomotion, setLocomotion] = useState<LocomotionMode>('bicycle');
  const [outfitColor, setOutfitColor] = useState('#c49bb0'); // Mauve Pink default

  const stageRef = useRef<HTMLDivElement>(null);

  // 3D Isometric perspective tilt on mousemove
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!stageRef.current) return;
      const { innerWidth, innerHeight } = window;
      const xOffset = (e.clientX / innerWidth - 0.5) * 16;
      const yOffset = (e.clientY / innerHeight - 0.5) * -16;
      stageRef.current.style.transform = `rotateX(${yOffset}deg) rotateY(${xOffset}deg)`;
    };

    const handleMouseLeave = () => {
      if (stageRef.current) {
        stageRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '1') selectCharacter('male');
      if (e.key === '2') selectCharacter('female');
      if (e.key === 'Enter') handleLaunch();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gender, locomotion, outfitColor]);

  const selectCharacter = (char: AvatarGender) => {
    setGender(char);
    if (char === 'male' && outfitColor === '#b45309') {
      setOutfitColor('#c49bb0');
    } else if (char === 'female' && outfitColor === '#c49bb0') {
      setOutfitColor('#b45309');
    }
  };

  const selectVehicle = (veh: LocomotionMode) => {
    setLocomotion(veh);
  };

  const handleLaunch = () => {
    onConfirm({
      gender,
      locomotion,
      outfitColor,
      hairColor: gender === 'female' ? '#382218' : '#1c1917',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 select-none overflow-y-auto bg-slate-950/80 backdrop-blur-md">
      <style>{`
        .font-mono-code {
          font-family: 'JetBrains Mono', monospace, ui-monospace;
        }
        .font-tech {
          font-family: 'Space Grotesk', system-ui, -apple-system, sans-serif;
        }

        .iso-grid {
          background-size: 50px 50px;
          background-image: 
            linear-gradient(to right, rgba(99, 102, 241, 0.07) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(99, 102, 241, 0.07) 1px, transparent 1px);
          mask-image: radial-gradient(ellipse at center, rgba(0,0,0,0.85) 20%, transparent 75%);
        }

        .console-stage {
          transform-style: preserve-3d;
          transition: transform 0.15s cubic-bezier(0.2, 0.8, 0.2, 1);
          will-change: transform;
        }

        .deck-base {
          background: linear-gradient(180deg, #2a3147 0%, #1a1f30 40%, #121624 100%);
          box-shadow: 
            0 40px 80px -15px rgba(0, 0, 0, 0.9),
            0 15px 30px -10px rgba(7, 10, 20, 0.8),
            inset 0 1px 2px rgba(255, 255, 255, 0.25),
            inset 0 -8px 20px rgba(0, 0, 0, 0.7);
        }

        .pedestal {
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          transform-style: preserve-3d;
          background: radial-gradient(circle at 50% 30%, #2f3750 0%, #181d2c 85%);
          box-shadow: 
            0 16px 28px -4px rgba(0,0,0,0.7),
            inset 0 2px 3px rgba(255,255,255,0.2),
            inset 0 -6px 12px rgba(0,0,0,0.6);
        }
        .pedestal.active {
          transform: translateY(-4px) scale(1.02);
        }

        .tactile-pad {
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          background: linear-gradient(180deg, #283046 0%, #191e2e 100%);
          box-shadow: 
            0 8px 18px rgba(0, 0, 0, 0.6),
            inset 0 1px 1px rgba(255, 255, 255, 0.15),
            inset 0 -3px 6px rgba(0, 0, 0, 0.5);
        }
        .tactile-pad:hover {
          transform: translateY(-3px);
        }
        .tactile-pad.selected {
          transform: translateY(2px);
          box-shadow: 
            0 2px 6px rgba(0, 0, 0, 0.8),
            inset 0 2px 5px rgba(0,0,0,0.7),
            inset 0 0 16px rgba(245, 158, 11, 0.25);
        }

        .glass-chamber {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.03) 60%, rgba(99, 102, 241, 0.08) 100%);
          backdrop-filter: blur(2px);
          border: 1px solid rgba(255, 255, 255, 0.22);
          box-shadow: 
            inset 1px 1px 8px rgba(255, 255, 255, 0.3),
            inset -2px -2px 10px rgba(0, 0, 0, 0.5),
            0 10px 25px rgba(0,0,0,0.4);
        }

        .neon-tube-pink {
          box-shadow: 0 0 15px #f43f5e, 0 0 30px rgba(244, 63, 94, 0.4), inset 0 0 6px #ffe4e6;
        }
        .neon-tube-cyan {
          box-shadow: 0 0 15px #06b6d4, 0 0 30px rgba(6, 182, 212, 0.4), inset 0 0 6px #cffafe;
        }

        .spring-launch-btn {
          background: linear-gradient(90deg, #f59e0b 0%, #ea580c 45%, #0284c7 95%, #06b6d4 100%);
          box-shadow: 
            0 12px 0 #923406, 
            0 16px 25px rgba(0, 0, 0, 0.8),
            0 0 30px rgba(245, 158, 11, 0.4),
            inset 0 2px 2px rgba(255, 255, 255, 0.45);
          transition: all 0.12s cubic-bezier(0.1, 0.9, 0.2, 1);
        }
        .spring-launch-btn:hover {
          filter: brightness(1.1);
          transform: translateY(-2px);
          box-shadow: 
            0 14px 0 #923406, 
            0 20px 30px rgba(0, 0, 0, 0.85),
            0 0 40px rgba(245, 158, 11, 0.6),
            inset 0 2px 2px rgba(255, 255, 255, 0.5);
        }
        .spring-launch-btn:active {
          transform: translateY(10px);
          box-shadow: 
            0 2px 0 #923406, 
            0 4px 10px rgba(0, 0, 0, 0.9),
            0 0 20px rgba(245, 158, 11, 0.5),
            inset 0 1px 1px rgba(0, 0, 0, 0.4);
        }

        .marble-sphere {
          position: relative;
          border-radius: 9999px;
          box-shadow: 
            0 8px 16px rgba(0, 0, 0, 0.7),
            inset -4px -6px 12px rgba(0, 0, 0, 0.7),
            inset 4px 6px 10px rgba(255, 255, 255, 0.5);
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s;
        }
        .marble-sphere::after {
          content: '';
          position: absolute;
          top: 15%;
          left: 20%;
          width: 35%;
          height: 25%;
          background: radial-gradient(ellipse at center, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 80%);
          border-radius: 50%;
          transform: rotate(-30deg);
        }
        .marble-sphere:hover {
          transform: scale(1.15) translateY(-2px);
        }
        .marble-sphere.active {
          transform: scale(1.18);
          outline: 3px solid rgba(255, 255, 255, 0.8);
          outline-offset: 3px;
        }

        @keyframes bob {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-7px) rotate(0.5deg); }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.85; filter: drop-shadow(0 0 15px #f43f5e); }
          50% { opacity: 1; filter: drop-shadow(0 0 28px #fb7185); }
        }
        @keyframes hologramBeams {
          0% { transform: translateY(100%) scaleY(0); opacity: 0; }
          50% { opacity: 0.45; }
          100% { transform: translateY(-120%) scaleY(1.4); opacity: 0; }
        }
        .animate-bob {
          animation: bob 3.4s ease-in-out infinite;
        }
        .animate-glow-ring {
          animation: glowPulse 2.5s ease-in-out infinite;
        }
        .hologram-beam {
          animation: hologramBeams 2.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .spring-coil {
          background: repeating-linear-gradient(
            0deg,
            #475569,
            #475569 4px,
            #1e293b 4px,
            #1e293b 10px
          );
        }
      `}</style>

      {/* Ambient Isometric Background Grid & Star Accents */}
      <div className="fixed inset-0 iso-grid pointer-events-none z-0" />
      <div className="fixed top-12 left-12 w-2 h-2 rounded-full bg-cyan-400 blur-[1px] opacity-70 animate-ping pointer-events-none" />
      <div className="fixed bottom-20 left-1/4 w-1.5 h-1.5 rounded-full bg-pink-400 opacity-60 pointer-events-none" />
      <div className="fixed top-1/3 right-16 w-2.5 h-2.5 rounded-full bg-amber-400 blur-[1px] opacity-80 pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/4 w-1 h-1 rounded-full bg-white opacity-40 pointer-events-none" />

      {/* Perspective Controller / 3D Deck Stage */}
      <div
        ref={stageRef}
        id="interactiveConsole"
        className="console-stage relative z-10 w-full max-w-[820px] my-auto"
      >
        {/* CONSOLE TOP HEADER / HUD */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 px-2 gap-2">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono-code font-bold tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.25)]">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
              TESTSPRITE // CHARACTER STUDIO
            </div>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-900/80 border border-slate-700/60 text-slate-400 text-xs font-mono-code">
            <span className="text-slate-300 font-semibold">v2.5</span>
            <span className="text-slate-600">//</span>
            <span>Official Outfits</span>
          </div>
        </div>

        {/* MAIN ISOMETRIC 3D CONSOLE CHASSIS */}
        <div className="deck-base rounded-[36px] p-4 sm:p-7 border border-slate-700/70 relative">
          {/* Physical Exterior Tubes & Neon Bus Pipes */}
          <div className="absolute -top-3 left-14 h-4 w-28 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 neon-tube-pink opacity-90 hidden sm:block" />
          <div className="absolute -top-3 right-14 h-4 w-28 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 neon-tube-cyan opacity-90 hidden sm:block" />

          {/* Chrome Hardware Corner Bolting Screws */}
          <div className="absolute top-4 left-4 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-slate-400 to-slate-800 shadow-inner border border-slate-500 flex items-center justify-center">
            <div className="w-2 h-0.5 bg-slate-900 rotate-45" />
          </div>
          <div className="absolute top-4 right-4 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-slate-400 to-slate-800 shadow-inner border border-slate-500 flex items-center justify-center">
            <div className="w-2 h-0.5 bg-slate-900 -rotate-12" />
          </div>
          <div className="absolute bottom-4 left-4 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-slate-400 to-slate-800 shadow-inner border border-slate-500 flex items-center justify-center">
            <div className="w-2 h-0.5 bg-slate-900 rotate-90" />
          </div>
          <div className="absolute bottom-4 right-4 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-slate-400 to-slate-800 shadow-inner border border-slate-500 flex items-center justify-center">
            <div className="w-2 h-0.5 bg-slate-900 rotate-30" />
          </div>

          {/* TITLE SECTION WITH GLOW */}
          <div className="mb-6 px-1">
            <h1 className="text-2xl sm:text-4xl font-extrabold font-tech tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300 drop-shadow-sm flex items-center gap-3">
              Select Your Explorer
              <span className="text-xs px-2.5 py-0.5 rounded bg-pink-500/10 border border-pink-500/30 text-pink-400 font-mono-code font-normal uppercase tracking-wider hidden md:inline-block">
                Ready
              </span>
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-xl font-normal leading-relaxed">
              Choose your tailored character model and preferred locomotion mode to travel across the portfolio world.
            </p>
          </div>

          {/* SECTION 1: CHARACTER MODEL SELECTION TIER (TOP DECK) */}
          <div className="mb-7">
            <div className="flex items-center gap-2 mb-3 text-xs font-mono-code font-semibold tracking-wider text-cyan-300 uppercase">
              <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              1. Select Character Model
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* CARD A: MALE MODEL PEDESTAL */}
              <div
                onClick={() => selectCharacter('male')}
                className={`pedestal group cursor-pointer rounded-2xl p-4 sm:p-5 border-2 relative overflow-hidden transition-all duration-300 ${
                  gender === 'male'
                    ? 'active border-pink-500/80 shadow-[0_0_24px_rgba(244,63,94,0.35)]'
                    : 'border-slate-700/80 hover:border-slate-500'
                }`}
              >
                {/* Hologram Light Rays Container */}
                <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-pink-500/15 to-transparent pointer-events-none" />
                <div className="absolute inset-x-8 bottom-4 h-24 overflow-hidden pointer-events-none opacity-40">
                  <div className="hologram-beam w-full h-full bg-gradient-to-t from-pink-400 to-transparent" />
                </div>

                {/* Pedestal Header & Details */}
                <div className="flex items-start justify-between relative z-10">
                  <div>
                    <span className="text-xs font-mono-code uppercase px-2 py-0.5 rounded bg-pink-950/70 text-pink-300 border border-pink-500/40">
                      Active Holo-Deck
                    </span>
                    <h2 className="text-xl font-bold font-tech text-white mt-1 group-hover:text-pink-200 transition-colors">
                      Male Model
                    </h2>
                  </div>
                  {/* Glowing Custom Radio Indicator */}
                  <div
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                      gender === 'male'
                        ? 'border-pink-400 shadow-[0_0_12px_#f43f5e] bg-pink-950/80'
                        : 'border-slate-600 bg-slate-900/80'
                    }`}
                  >
                    <div
                      className={`w-3 h-3 rounded-full transition-all ${
                        gender === 'male'
                          ? 'bg-pink-400 shadow-[0_0_8px_#f43f5e]'
                          : 'bg-transparent'
                      }`}
                    />
                  </div>
                </div>

                {/* 3D Mini-Figure Model Stage */}
                <div className="my-3 py-2 flex items-center justify-center relative min-h-[170px]">
                  {/* Ambient Neon Ground Disc */}
                  <div className="absolute bottom-1 w-36 h-12 rounded-[50%] bg-pink-500/20 blur-md animate-glow-ring" />
                  {/* Metallic Stage Ring */}
                  <div className="absolute bottom-2 w-32 h-9 rounded-[50%] border-4 border-pink-400/90 bg-gradient-to-b from-pink-950/80 to-slate-900 shadow-[0_0_20px_rgba(244,63,94,0.7)] flex items-center justify-center">
                    <div className="w-24 h-5 rounded-[50%] border border-pink-300/50" />
                  </div>

                  {/* Stylized 3D Male Mini-Figure */}
                  <div className="relative z-10 animate-bob transition-transform duration-300">
                    <svg width="125" height="150" viewBox="0 0 120 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="maleHoodie" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f472b6" />
                          <stop offset="60%" stopColor="#db2777" />
                          <stop offset="100%" stopColor="#9d174d" />
                        </linearGradient>
                        <linearGradient id="slatePants" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#64748b" />
                          <stop offset="100%" stopColor="#334155" />
                        </linearGradient>
                        <linearGradient id="phoneGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#38bdf8" />
                          <stop offset="100%" stopColor="#0284c7" />
                        </linearGradient>
                        <filter id="shadowFilter" x="-20%" y="-20%" width="140%" height="140%">
                          <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000" floodOpacity="0.45" />
                        </filter>
                      </defs>

                      {/* Character Shadow Base */}
                      <ellipse cx="60" cy="142" rx="28" ry="7" fill="#090d16" opacity="0.75" />

                      {/* Shoes: White Chunky Sneakers */}
                      <g filter="url(#shadowFilter)">
                        <rect x="42" y="132" width="14" height="9" rx="4" fill="#f8fafc" />
                        <rect x="64" y="132" width="14" height="9" rx="4" fill="#f8fafc" />
                        <path d="M42 137h14M64 137h14" stroke="#cbd5e1" strokeWidth="1.5" />
                      </g>

                      {/* Legs: Slate Chinos */}
                      <path d="M44 95 L46 133 L54 133 L57 95 Z" fill="url(#slatePants)" />
                      <path d="M63 95 L66 133 L74 133 L76 95 Z" fill="url(#slatePants)" />

                      {/* Torso: Mauve Hoodie / Sweatshirt */}
                      <g filter="url(#shadowFilter)">
                        <path d="M36 54 C36 48 46 44 60 44 C74 44 84 48 84 54 L81 97 C81 100 78 102 74 102 L46 102 C42 102 39 100 39 97 Z" fill="url(#maleHoodie)" />
                        <rect x="46" y="80" width="28" height="15" rx="4" fill="#be185d" opacity="0.7" />
                        <line x1="56" y1="52" x2="56" y2="64" stroke="#fce7f3" strokeWidth="1.5" strokeLinecap="round" />
                        <line x1="64" y1="52" x2="64" y2="64" stroke="#fce7f3" strokeWidth="1.5" strokeLinecap="round" />
                      </g>

                      {/* Arms */}
                      <path d="M37 54 L30 80 C29 84 32 88 36 88 L38 88 L42 60 Z" fill="#db2777" />
                      <path d="M83 54 L92 74 L84 84 L76 72 Z" fill="#db2777" />

                      {/* Glowing Smartphone in Hand */}
                      <g filter="url(#shadowFilter)">
                        <rect x="80" y="66" width="10" height="16" rx="2" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1" />
                        <rect x="82" y="68" width="6" height="12" rx="1" fill="url(#phoneGlow)" />
                        <circle cx="85" cy="74" r="7" fill="#38bdf8" opacity="0.3" />
                      </g>

                      {/* Head & Hair */}
                      <g filter="url(#shadowFilter)">
                        <rect x="54" y="38" width="12" height="9" fill="#fcd34d" rx="2" />
                        <ellipse cx="60" cy="30" rx="15" ry="16" fill="#fde68a" />
                        <circle cx="55" cy="30" r="2" fill="#1e293b" />
                        <circle cx="65" cy="30" r="2" fill="#1e293b" />
                        <path d="M58 35 Q60 38 62 35" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" />
                        <circle cx="52" cy="33" r="2" fill="#f472b6" opacity="0.5" />
                        <circle cx="68" cy="33" r="2" fill="#f472b6" opacity="0.5" />
                        <path d="M44 26 C44 14 52 10 60 10 C69 10 76 13 76 24 C76 28 75 32 75 32 C70 24 64 24 57 26 C52 28 47 28 44 26 Z" fill="#451a03" />
                      </g>
                    </svg>
                  </div>
                </div>

                {/* Outfit Specs Tag List */}
                <div className="mt-2 pt-2 border-t border-slate-700/60 font-mono-code text-[11px] leading-relaxed text-slate-300">
                  <span className="text-pink-400 font-semibold">Mauve Sweatshirt</span> • Slate Chinos<br />
                  <span className="text-slate-400">White Sneakers • Smartphone</span>
                </div>
              </div>

              {/* CARD B: FEMALE MODEL PEDESTAL (IN ACRYLIC SPECIMEN CAPSULE) */}
              <div
                onClick={() => selectCharacter('female')}
                className={`pedestal group cursor-pointer rounded-2xl p-4 sm:p-5 border-2 relative overflow-hidden transition-all duration-300 ${
                  gender === 'female'
                    ? 'active border-amber-400/80 shadow-[0_0_24px_rgba(245,158,11,0.35)]'
                    : 'border-slate-700/80 hover:border-slate-500'
                }`}
              >
                {/* Capsule Reflection Highlight */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent pointer-events-none" />

                {/* Pedestal Header & Details */}
                <div className="flex items-start justify-between relative z-10">
                  <div>
                    <span className="text-xs font-mono-code uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      Display Chamber
                    </span>
                    <h2 className="text-xl font-bold font-tech text-white mt-1 group-hover:text-amber-200 transition-colors">
                      Female Model
                    </h2>
                  </div>
                  {/* Radio Indicator */}
                  <div
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                      gender === 'female'
                        ? 'border-amber-400 shadow-[0_0_12px_#f59e0b] bg-amber-950/80'
                        : 'border-slate-600 bg-slate-900/80'
                    }`}
                  >
                    <div
                      className={`w-3 h-3 rounded-full transition-all ${
                        gender === 'female'
                          ? 'bg-amber-400 shadow-[0_0_8px_#f59e0b]'
                          : 'bg-transparent'
                      }`}
                    />
                  </div>
                </div>

                {/* Acrylic 3D Display Capsule with Mini-Figure */}
                <div className="my-3 py-2 flex items-center justify-center relative min-h-[170px]">
                  {/* 3D Acrylic Glass Enclosure */}
                  <div className="absolute inset-x-12 inset-y-0 glass-chamber rounded-2xl pointer-events-none flex flex-col justify-between p-2">
                    <div className="flex justify-between items-center opacity-60">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
                      <span className="text-[9px] font-mono-code text-cyan-200 tracking-widest">SPECIMEN // 02</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
                    </div>
                    <div className="w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-lg" />
                  </div>

                  {/* Capsule Platform Base */}
                  <div className="absolute bottom-2 w-32 h-8 rounded-xl bg-slate-900 border-2 border-slate-700 shadow-lg flex items-center justify-center">
                    <div className="w-24 h-2 rounded bg-slate-800" />
                  </div>

                  {/* Stylized 3D Female Mini-Figure */}
                  <div className="relative z-10 animate-bob transition-transform duration-300" style={{ animationDelay: '-1.7s' }}>
                    <svg width="125" height="150" viewBox="0 0 120 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="trenchCoat" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#d97706" />
                          <stop offset="40%" stopColor="#b45309" />
                          <stop offset="100%" stopColor="#78350f" />
                        </linearGradient>
                        <linearGradient id="turtleNeck" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#1e293b" />
                          <stop offset="100%" stopColor="#0f172a" />
                        </linearGradient>
                      </defs>

                      {/* Ground Contact Shadow */}
                      <ellipse cx="60" cy="142" rx="26" ry="6" fill="#090d16" opacity="0.65" />

                      {/* Footwear: Ankle Boots */}
                      <rect x="44" y="130" width="12" height="12" rx="3" fill="#451a03" />
                      <rect x="64" y="130" width="12" height="12" rx="3" fill="#451a03" />

                      {/* Legs: Dark Fitted Slacks */}
                      <rect x="46" y="105" width="8" height="26" fill="#1e293b" />
                      <rect x="66" y="105" width="8" height="26" fill="#1e293b" />

                      {/* Trench Coat: Camel Brown Classic */}
                      <path d="M40 56 L34 116 L86 116 L80 56 Z" fill="url(#trenchCoat)" />
                      <rect x="52" y="44" width="16" height="30" fill="url(#turtleNeck)" rx="3" />

                      {/* Front Coat Flaps & Belt */}
                      <path d="M42 56 L47 114 L56 114 L55 56 Z" fill="#d97706" />
                      <path d="M78 56 L73 114 L64 114 L65 56 Z" fill="#92400e" />
                      <rect x="46" y="78" width="28" height="5" fill="#78350f" rx="1" />
                      <rect x="58" y="77" width="5" height="7" fill="#fbbf24" rx="1" />

                      {/* Left Arm with Handbag */}
                      <path d="M38 56 L32 84 L37 84 L43 60 Z" fill="#b45309" />
                      <g>
                        <path d="M30 84 Q30 78 35 78 Q40 78 40 84" stroke="#cbd5e1" strokeWidth="1.5" fill="none" />
                        <rect x="29" y="84" width="12" height="14" rx="2" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
                        <rect x="33" y="87" width="4" height="2" fill="#94a3b8" />
                      </g>

                      {/* Right Arm */}
                      <path d="M82 56 L88 84 L82 86 L78 60 Z" fill="#b45309" />

                      {/* Head & Styled Bob Hair */}
                      <rect x="55" y="38" width="10" height="8" fill="#fcd34d" rx="2" />
                      <ellipse cx="60" cy="30" rx="14" ry="15" fill="#fde68a" />

                      <circle cx="55" cy="30" r="1.8" fill="#0f172a" />
                      <circle cx="65" cy="30" r="1.8" fill="#0f172a" />
                      <path d="M58 35 Q60 37 62 35" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M53 26 Q56 25 58 26" stroke="#451a03" strokeWidth="1" />
                      <path d="M62 26 Q64 25 67 26" stroke="#451a03" strokeWidth="1" />

                      <path d="M44 26 C44 14 52 10 60 10 C68 10 76 14 76 26 L77 38 C75 40 73 35 72 30 C68 23 52 23 48 30 C47 35 45 40 43 38 Z" fill="#291b12" />
                    </svg>
                  </div>
                </div>

                {/* Outfit Specs Tag List */}
                <div className="mt-2 pt-2 border-t border-slate-700/60 font-mono-code text-[11px] leading-relaxed text-slate-300">
                  <span className="text-amber-400 font-semibold">Camel Trench</span> • Turtleneck<br />
                  <span className="text-slate-400">Ankle Boots • White Handbag</span>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: TRANSPORTATION MODE TIER (TACTILE PEDESTAL BUTTONS) */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3 text-xs font-mono-code font-semibold tracking-wider text-amber-300 uppercase">
              <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              2. Select Transportation Mode
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {/* VEHICLE 1: YELLOW CRUISER */}
              <button
                type="button"
                onClick={() => selectVehicle('bicycle')}
                className={`tactile-pad text-left p-3.5 rounded-2xl border-2 relative overflow-hidden group focus:outline-none cursor-pointer ${
                  locomotion === 'bicycle'
                    ? 'selected border-amber-400/90'
                    : 'border-slate-700/80 hover:border-slate-500'
                }`}
              >
                {locomotion === 'bicycle' && (
                  <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-amber-500/20 rounded-full blur-xl pointer-events-none" />
                )}

                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-950/70 border border-amber-500/50 flex items-center justify-center text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.4)]">
                    <svg className="w-6 h-6 transform group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="5.5" cy="17.5" r="3.5" />
                      <circle cx="18.5" cy="17.5" r="3.5" />
                      <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5L9 9l4.5-2L16 11h3" />
                      <path d="M5.5 17.5 9 9" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-mono-code font-bold bg-amber-500/20 text-amber-300 border border-amber-400/40 px-2 py-0.5 rounded">
                    Image 3
                  </span>
                </div>

                <div className="font-bold text-white text-sm font-tech">Yellow Cruiser</div>
                <div className="text-[11px] text-amber-200/70 font-mono-code">Golden Bike</div>
              </button>

              {/* VEHICLE 2: ON FOOT */}
              <button
                type="button"
                onClick={() => selectVehicle('foot')}
                className={`tactile-pad text-left p-3.5 rounded-2xl border-2 relative overflow-hidden group focus:outline-none cursor-pointer ${
                  locomotion === 'foot'
                    ? 'selected border-emerald-400/90'
                    : 'border-slate-700/80 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-emerald-400 group-hover:border-emerald-500/50 transition-colors">
                    <svg className="w-6 h-6 transform group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 16v-2.38C4 11.5 5.5 9 8 9h1a3 3 0 0 1 3 3v4" />
                      <path d="M4 16h8" />
                      <path d="M14 16v-2.38C14 11.5 15.5 9 18 9h1a3 3 0 0 1 3 3v4" />
                      <path d="M14 16h8" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-mono-code bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded">
                    1.0X
                  </span>
                </div>

                <div className="font-bold text-white text-sm font-tech">On Foot</div>
                <div className="text-[11px] text-slate-400 font-mono-code">Casual Walk</div>
              </button>

              {/* VEHICLE 3: SPORTS CAR */}
              <button
                type="button"
                onClick={() => selectVehicle('car')}
                className={`tactile-pad text-left p-3.5 rounded-2xl border-2 relative overflow-hidden group focus:outline-none cursor-pointer ${
                  locomotion === 'car'
                    ? 'selected border-cyan-400/90'
                    : 'border-slate-700/80 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-cyan-400 group-hover:border-cyan-500/50 transition-colors">
                    <svg className="w-6 h-6 transform group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C2.1 11.2 2 11.8 2 12.3V16c0 .6.4 1 1 1h2" />
                      <circle cx="7" cy="17" r="2" />
                      <path d="M9 17h6" />
                      <circle cx="17" cy="17" r="2" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-mono-code bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded">
                    3.5X
                  </span>
                </div>

                <div className="font-bold text-white text-sm font-tech">Sports Car</div>
                <div className="text-[11px] text-slate-400 font-mono-code">Highway Drive</div>
              </button>
            </div>
          </div>

          {/* SECTION 3: BOTTOM CONTROLS & PALETTE SPHERES */}
          <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-5">
            {/* PALETTE ACCENT SPHERES */}
            <div className="flex flex-col gap-2 w-full sm:w-auto">
              <span className="text-[11px] font-mono-code uppercase font-semibold text-slate-400 tracking-wider">
                Palette Accent
              </span>
              <div className="flex items-center gap-3">
                {/* Marble 1: Mauve Pink */}
                <button
                  type="button"
                  onClick={() => setOutfitColor('#ec4899')}
                  className={`marble-sphere w-8 h-8 focus:outline-none cursor-pointer ${
                    outfitColor === '#ec4899' || outfitColor === '#c49bb0' ? 'active' : ''
                  }`}
                  style={{ background: 'radial-gradient(circle at 35% 30%, #f472b6, #db2777 50%, #831843 90%)' }}
                  title="Mauve Pink"
                />
                {/* Marble 2: Tan Camel */}
                <button
                  type="button"
                  onClick={() => setOutfitColor('#b45309')}
                  className={`marble-sphere w-8 h-8 focus:outline-none cursor-pointer ${
                    outfitColor === '#b45309' || outfitColor === '#b88251' ? 'active' : ''
                  }`}
                  style={{ background: 'radial-gradient(circle at 35% 30%, #d97706, #b45309 50%, #451a03 90%)' }}
                  title="Tan Camel"
                />
                {/* Marble 3: Gold Yellow */}
                <button
                  type="button"
                  onClick={() => setOutfitColor('#f59e0b')}
                  className={`marble-sphere w-8 h-8 focus:outline-none cursor-pointer ${
                    outfitColor === '#f59e0b' ? 'active' : ''
                  }`}
                  style={{ background: 'radial-gradient(circle at 35% 30%, #fbbf24, #d97706 50%, #78350f 90%)' }}
                  title="Warm Gold"
                />
                {/* Marble 4: Slate Blue */}
                <button
                  type="button"
                  onClick={() => setOutfitColor('#0284c7')}
                  className={`marble-sphere w-8 h-8 focus:outline-none cursor-pointer ${
                    outfitColor === '#0284c7' || outfitColor === '#56748e' ? 'active' : ''
                  }`}
                  style={{ background: 'radial-gradient(circle at 35% 30%, #38bdf8, #0284c7 50%, #0c4a6e 90%)' }}
                  title="Slate Blue"
                />
              </div>
            </div>

            {/* GIANT 3D MECHANICAL SPRING EXPEDITION BUTTON */}
            <div className="w-full sm:w-auto flex-1 max-w-sm sm:max-w-md relative pb-2">
              {/* Mechanical Spring Mount Base */}
              <div className="absolute inset-x-3 bottom-0 h-4 rounded-xl bg-slate-900 border border-slate-700 shadow-inner flex items-center justify-around px-4">
                <div className="w-4 h-full spring-coil rounded-sm opacity-80" />
                <div className="w-4 h-full spring-coil rounded-sm opacity-80" />
                <div className="w-4 h-full spring-coil rounded-sm opacity-80" />
              </div>

              {/* Spring-Loaded Action Trigger */}
              <button
                type="button"
                id="launchBtn"
                onClick={handleLaunch}
                className="spring-launch-btn relative z-10 w-full py-4 px-6 rounded-2xl flex items-center justify-center gap-3 text-white font-extrabold text-sm sm:text-base font-tech tracking-wider cursor-pointer"
              >
                <svg
                  className="w-5 h-5 text-amber-200 animate-spin"
                  style={{ animationDuration: '8s' }}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span>START PORTFOLIO EXPEDITION</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* FOOTER KEYBOARD & WORLD GUIDE */}
          <div className="mt-6 pt-3 text-center border-t border-slate-800/40 text-[11px] font-mono-code text-slate-500">
            Controls: <span className="text-slate-400 font-semibold">WASD</span> or <span className="text-slate-400 font-semibold">Arrow Keys</span> to steer/move • Press <span className="text-cyan-400 font-semibold">E</span> to enter mansions.
          </div>
        </div>
      </div>
    </div>
  );
};
