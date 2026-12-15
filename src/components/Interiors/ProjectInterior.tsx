import React, { useState } from 'react';
import { ExternalLink, Github, Layers } from 'lucide-react';
import { PROJECTS } from '../../data/projects';

interface ProjectInteriorProps {
  onExit: () => void;
}

export const ProjectInterior: React.FC<ProjectInteriorProps> = ({ onExit: _onExit }) => {
  const [selectedProjId, setSelectedProjId] = useState(PROJECTS[0].id);
  const activeProj = PROJECTS.find((p) => p.id === selectedProjId) || PROJECTS[0];

  return (
    <div className="w-full h-full flex flex-col text-slate-100" style={{ fontFamily: "'Quicksand', system-ui, sans-serif" }}>
      {/* Title */}
      <div className="mb-3">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white" style={{ letterSpacing: '-0.03em' }}>
          PROJECTS SHOWCASE
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">Shipped systems, live demos & architecture overviews.</p>
      </div>

      {/* Pill Tab Row — project selector */}
      <div
        className="flex items-center gap-1 p-1 rounded-full mb-3 flex-shrink-0 self-start flex-wrap"
        style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(255,255,255,0.07)' }}
      >
        {PROJECTS.map((proj) => {
          const isActive = selectedProjId === proj.id;
          return (
            <button
              key={proj.id}
              onClick={() => setSelectedProjId(proj.id)}
              className="px-3 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer"
              style={{
                background: isActive ? 'rgb(37,99,235)' : 'transparent',
                color: isActive ? 'white' : 'rgb(148,163,184)',
                fontSize: '13px',
                maxWidth: '140px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
              title={proj.title}
            >
              {proj.title.length > 14 ? proj.title.slice(0, 13) + '…' : proj.title}
            </button>
          );
        })}
      </div>

      {/* Status line */}
      <p className="text-xs font-mono text-slate-500 mb-3 flex-shrink-0">
        Projects Hall · <span className="text-slate-400">Bay 0{activeProj.bayNumber}</span> · {activeProj.hologramType.toUpperCase()}
      </p>

      {/* Detail content */}
      <div className="flex-1 overflow-y-auto min-h-0 space-y-3">
        {/* Project header */}
        <div className="p-4 rounded-2xl" style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span
              className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider font-mono text-slate-950"
              style={{ backgroundColor: activeProj.accentColor }}
            >
              Bay 0{activeProj.bayNumber} · Shipped
            </span>
            <span className="text-xs font-mono text-slate-500 uppercase">{activeProj.hologramType} Hologram</span>
          </div>
          <h2 className="text-xl font-bold text-white mb-1">{activeProj.title}</h2>
          <p className="text-sm font-mono mb-3" style={{ color: activeProj.accentColor }}>{activeProj.subtitle}</p>
          <p className="text-sm text-slate-300 leading-relaxed">{activeProj.description}</p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-2.5">
          {activeProj.metrics.map((m, i) => (
            <div key={i} className="p-3 rounded-xl" style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">{m.label}</div>
              <div className="text-base font-bold font-mono text-amber-300">{m.value}</div>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="p-4 rounded-2xl" style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            Architecture & Libraries
          </div>
          <div className="flex flex-wrap gap-1.5">
            {activeProj.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs rounded-lg font-mono text-slate-300"
                style={{ background: 'rgb(15,23,42)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          {activeProj.liveUrl && (
            <a
              href={activeProj.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-3 px-4 rounded-xl font-bold text-sm text-white transition-all flex items-center justify-center gap-2 hover:brightness-110"
              style={{ background: 'rgb(37,99,235)' }}
            >
              <span>Launch Live Demo</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          {activeProj.githubUrl && (
            <a
              href={activeProj.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="py-3 px-5 rounded-xl font-bold text-sm text-white transition-all flex items-center gap-2 hover:bg-white/10"
              style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <Github className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
