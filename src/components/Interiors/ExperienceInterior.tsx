import React, { useState } from 'react';
import { Award, Calendar, MapPin, Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../../data/experiences';

interface ExperienceInteriorProps {
  onExit: () => void;
}

export const ExperienceInterior: React.FC<ExperienceInteriorProps> = ({ onExit: _onExit }) => {
  const [selectedExpId, setSelectedExpId] = useState(EXPERIENCES[0].id);
  const activeExp = EXPERIENCES.find((e) => e.id === selectedExpId) || EXPERIENCES[0];

  return (
    <div className="w-full h-full flex flex-col text-slate-100" style={{ fontFamily: "'Quicksand', system-ui, sans-serif" }}>
      {/* Title */}
      <div className="mb-3">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white" style={{ letterSpacing: '-0.03em' }}>
          EXPERIENCE GALLERY
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">Career milestones, shipped systems & leadership.</p>
      </div>

      {/* Pill Tab Row — experience stations */}
      <div
        className="flex items-center gap-1 p-1 rounded-full mb-3 flex-shrink-0 self-start flex-wrap"
        style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(255,255,255,0.07)' }}
      >
        {EXPERIENCES.map((exp) => {
          const isActive = selectedExpId === exp.id;
          return (
            <button
              key={exp.id}
              onClick={() => setSelectedExpId(exp.id)}
              className="px-3 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer"
              style={{
                background: isActive ? 'rgb(37,99,235)' : 'transparent',
                color: isActive ? 'white' : 'rgb(148,163,184)',
                fontSize: '13px',
              }}
            >
              {exp.company}
            </button>
          );
        })}
      </div>

      {/* Status line */}
      <p className="text-xs font-mono text-slate-500 mb-3 flex-shrink-0">
        Experience Gallery · <span className="text-slate-400">Stop 0{activeExp.stationNumber}</span>
      </p>

      {/* Detail view */}
      <div className="flex-1 overflow-y-auto min-h-0 space-y-3">
        {/* Role header card */}
        <div className="p-4 rounded-2xl" style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span
              className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider font-mono text-slate-950"
              style={{ backgroundColor: activeExp.accentColor }}
            >
              {activeExp.type}
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {activeExp.period}
            </span>
          </div>
          <h2 className="text-xl font-bold text-white mb-1">{activeExp.role}</h2>
          <div className="flex items-center gap-2 text-sm font-semibold mb-3" style={{ color: activeExp.accentColor }}>
            <Award className="w-4 h-4" />
            <span>{activeExp.company}</span>
            <span className="text-slate-600">·</span>
            <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
              <MapPin className="w-3.5 h-3.5" />
              {activeExp.location}
            </span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{activeExp.summary}</p>
        </div>

        {/* Metrics */}
        {activeExp.metrics && (
          <div className="grid grid-cols-2 gap-2.5">
            {activeExp.metrics.map((m, i) => (
              <div key={i} className="p-3 rounded-xl" style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">{m.label}</div>
                <div className="text-base font-bold font-mono text-emerald-300">{m.value}</div>
              </div>
            ))}
          </div>
        )}

        {/* Accomplishments */}
        <div className="p-4 rounded-2xl" style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
            Key Accomplishments
          </div>
          <ul className="space-y-2.5">
            {activeExp.highlights.map((h, i) => (
              <li key={i} className="text-sm text-slate-300 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="leading-snug">{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5">
          {activeExp.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs rounded-lg font-mono text-slate-300"
              style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
