import React, { useState } from 'react';
import { Wrench, CheckCircle2, Cpu, ShieldCheck, Zap } from 'lucide-react';
import { SKILL_GATES } from '../../data/skills';

interface SkillsInteriorProps {
  onExit: () => void;
}

export const SkillsInterior: React.FC<SkillsInteriorProps> = ({ onExit: _onExit }) => {
  const [selectedCategory, setSelectedCategory] = useState(SKILL_GATES[0].id);
  const activeGate = SKILL_GATES.find((g) => g.id === selectedCategory) || SKILL_GATES[0];
  const [selectedSkillName, setSelectedSkillName] = useState(activeGate.skills[0].name);

  const currentSkill =
    activeGate.skills.find((s) => s.name === selectedSkillName) || activeGate.skills[0];

  const getSkillMeta = (name: string, level: number) => {
    const years = level > 92 ? '5+ Years' : level > 85 ? '3-4 Years' : '2+ Years';
    const status = level > 92 ? 'Mastery / Production Core' : level > 85 ? 'Advanced / High-Throughput' : 'Proficient / Production';
    const relatedProject =
      name.includes('Three') || name.includes('GLSL')
        ? 'NeuroSpatial 3D Engine & TestSprite Portfolio'
        : name.includes('React') || name.includes('TypeScript')
        ? 'AeroDynamics Telemetry Studio'
        : name.includes('Rust') || name.includes('Wasm')
        ? 'QuantumLedger Zero-Knowledge Rollup'
        : 'Enterprise High-Scale Microservices';
    return { years, status, relatedProject };
  };

  const meta = getSkillMeta(currentSkill.name, currentSkill.level);

  return (
    <div className="w-full h-full flex flex-col text-slate-100" style={{ fontFamily: "'Quicksand', system-ui, sans-serif" }}>
      {/* Title */}
      <div className="mb-3">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white" style={{ letterSpacing: '-0.03em' }}>
          SKILLS LABORATORY
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">Select a category and inspect any tool below.</p>
      </div>

      {/* Pill Tab Row — categories */}
      <div
        className="flex items-center gap-1 p-1 rounded-full mb-3 flex-shrink-0 self-start flex-wrap"
        style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(255,255,255,0.07)' }}
      >
        {SKILL_GATES.map((gate) => {
          const isActive = selectedCategory === gate.id;
          return (
            <button
              key={gate.id}
              onClick={() => { setSelectedCategory(gate.id); setSelectedSkillName(gate.skills[0].name); }}
              className="px-3 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer"
              style={{
                background: isActive ? 'rgb(37,99,235)' : 'transparent',
                color: isActive ? 'white' : 'rgb(148,163,184)',
                fontSize: '13px',
              }}
            >
              {gate.category.split('&')[0].trim()}
            </button>
          );
        })}
      </div>

      {/* Status line */}
      <p className="text-xs font-mono text-slate-500 mb-3 flex-shrink-0">
        Skills Lab · <span className="text-slate-400">{activeGate.category}</span> · {activeGate.skills.length} tools
      </p>

      {/* Content */}
      <div className="flex-1 overflow-y-auto min-h-0 space-y-3">
        {/* Gate description */}
        <div className="p-3 rounded-xl" style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeGate.accentColor }} />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">{activeGate.gateName}</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">{activeGate.description}</p>
        </div>

        {/* Skill Gauges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {activeGate.skills.map((skill) => {
            const isSkillSelected = currentSkill.name === skill.name;
            return (
              <button
                key={skill.name}
                onClick={() => setSelectedSkillName(skill.name)}
                className="p-3 rounded-xl text-left transition-all cursor-pointer"
                style={{
                  background: isSkillSelected ? 'rgba(37,99,235,0.15)' : 'rgb(30,41,59)',
                  border: isSkillSelected ? '1px solid rgba(37,99,235,0.6)' : '1px solid rgba(255,255,255,0.07)',
                  transform: isSkillSelected ? 'scale(1.02)' : 'scale(1)',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" style={{ color: activeGate.accentColor }} />
                    {skill.name}
                  </span>
                  <span className="text-xs font-mono font-bold" style={{ color: activeGate.accentColor }}>
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${skill.level}%`, backgroundColor: activeGate.accentColor }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>{isSkillSelected ? '▶ INSPECTING' : 'click to inspect'}</span>
                  {skill.tag && (
                    <span className="px-1.5 py-0.5 rounded text-slate-300" style={{ background: 'rgba(255,255,255,0.08)' }}>
                      {skill.tag}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Inspection Panel */}
        <div className="p-4 rounded-2xl" style={{ background: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.3)' }}>
          <div className="flex items-center justify-between gap-2 mb-3 pb-2" style={{ borderBottom: '1px solid rgba(37,99,235,0.15)' }}>
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-300">
                CHIP INSPECT // {currentSkill.name}
              </span>
            </div>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full text-blue-200" style={{ background: 'rgba(37,99,235,0.2)', border: '1px solid rgba(37,99,235,0.3)' }}>
              {meta.status}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs mb-3">
            <div className="p-2.5 rounded-xl" style={{ background: 'rgb(15,23,42)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <span className="text-[10px] font-mono text-slate-500 block mb-0.5">DEPTH</span>
              <span className="font-bold text-white flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                {meta.years}
              </span>
            </div>
            <div className="p-2.5 rounded-xl" style={{ background: 'rgb(15,23,42)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <span className="text-[10px] font-mono text-slate-500 block mb-0.5">SCORE</span>
              <span className="font-bold text-blue-300 font-mono">{currentSkill.level} / 100</span>
            </div>
            <div className="p-2.5 rounded-xl" style={{ background: 'rgb(15,23,42)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <span className="text-[10px] font-mono text-slate-500 block mb-0.5">AUDIT</span>
              <span className="font-bold text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified
              </span>
            </div>
          </div>
          <div className="text-xs font-mono text-slate-400">
            Shipped in: <span className="font-bold text-sky-300">{meta.relatedProject}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
