import React, { useState } from 'react';
import {
  FileText,
  Mail,
  Github,
  Linkedin,
  MapPin,
  Download,
  User,
  BookOpen,
  Compass,
} from 'lucide-react';
import { HERO_BIO } from '../../data/mansionsData';

interface HeroInteriorProps {
  onExit: () => void;
}

type HeroTab = 'bio' | 'contact' | 'resume' | 'philosophy';

const TABS: { id: HeroTab; label: string }[] = [
  { id: 'bio', label: 'Bio' },
  { id: 'contact', label: 'Contact' },
  { id: 'resume', label: 'Résumé' },
  { id: 'philosophy', label: 'Philosophy' },
];

export const HeroInterior: React.FC<HeroInteriorProps> = ({ onExit: _onExit }) => {
  const [activeTab, setActiveTab] = useState<HeroTab>('bio');

  return (
    <div className="w-full h-full flex flex-col text-slate-100" style={{ fontFamily: "'Quicksand', system-ui, sans-serif" }}>
      {/* Title */}
      <div className="mb-3">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white" style={{ letterSpacing: '-0.03em' }}>
          {HERO_BIO.name}
        </h1>
        <p className="text-sm font-semibold mt-0.5" style={{ background: 'linear-gradient(90deg,#38bdf8,#818cf8,#fbbf24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          {HERO_BIO.headline}
        </p>
        <div className="flex items-center gap-1 text-xs text-slate-500 font-mono mt-1">
          <MapPin className="w-3 h-3" />
          {HERO_BIO.location}
        </div>
      </div>

      {/* Pill Tab Row */}
      <div
        className="flex items-center gap-1 p-1 rounded-full mb-4 flex-shrink-0 self-start"
        style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(255,255,255,0.07)' }}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-4 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer"
              style={{
                background: isActive ? 'rgb(37,99,235)' : 'transparent',
                color: isActive ? 'white' : 'rgb(148,163,184)',
                fontSize: '13px',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Status line */}
      <p className="text-xs font-mono text-slate-500 mb-3 flex-shrink-0">
        Hero Mansion · <span className="text-slate-400">{TABS.find(t => t.id === activeTab)?.label}</span>
      </p>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto min-h-0 space-y-3">
        {activeTab === 'bio' && (
          <>
            <div className="p-4 rounded-2xl" style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400">Professional Narrative</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{HERO_BIO.summary}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {HERO_BIO.stats.map((stat, i) => (
                <div key={i} className="p-3 rounded-xl text-center" style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="text-xl font-black font-mono text-sky-300">{stat.value}</div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'contact' && (
          <div className="space-y-3">
            <div className="p-4 rounded-2xl" style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="flex items-center gap-2 mb-3">
                <Mail className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400">Get In Touch</span>
              </div>
              <div className="flex flex-col gap-2.5">
                <a href={`mailto:${HERO_BIO.socials.email}`}
                  className="flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-white/5"
                  style={{ border: '1px solid rgba(255,255,255,0.07)' }}
                >
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-200 font-mono">{HERO_BIO.socials.email}</span>
                </a>
                <a href={HERO_BIO.socials.github} target="_blank" rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-white/5"
                  style={{ border: '1px solid rgba(255,255,255,0.07)' }}
                >
                  <Github className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-200 font-mono">GitHub Profile</span>
                </a>
                <a href={HERO_BIO.socials.linkedin} target="_blank" rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-white/5"
                  style={{ border: '1px solid rgba(255,255,255,0.07)' }}
                >
                  <Linkedin className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-200 font-mono">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'resume' && (
          <div className="space-y-3">
            <div className="p-4 rounded-2xl" style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400">Official Résumé</span>
              </div>
              <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                Full career overview: skills, experiences, shipped systems, and academic credentials.
              </p>
              <a
                href={HERO_BIO.resumeUrl}
                onClick={(e) => { e.preventDefault(); alert('Resume download triggered: Kehinde_Adigun_Resume_2026.pdf'); }}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm text-slate-950 transition-all hover:brightness-110"
                style={{ background: 'rgb(37,99,235)', color: 'white' }}
              >
                <Download className="w-4 h-4" />
                Download PDF Résumé
              </a>
            </div>
          </div>
        )}

        {activeTab === 'philosophy' && (
          <div className="space-y-3">
            <div className="p-4 rounded-2xl" style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="flex items-center gap-2 mb-3">
                <Compass className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400">Design Philosophy</span>
              </div>
              <blockquote className="text-sm text-slate-300 italic leading-relaxed border-l-2 border-sky-500 pl-4">
                &ldquo;{HERO_BIO.philosophy}&rdquo;
              </blockquote>
            </div>
            <div className="p-4 rounded-2xl" style={{ background: 'rgb(30,41,59)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">Summary</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{HERO_BIO.summary}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
