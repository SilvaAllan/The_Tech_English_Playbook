import React from 'react';
import { Play, Sparkles, BookOpen, Terminal, CheckCircle2, ArrowRight } from 'lucide-react';
import { AudioButton } from '../AudioButton';
import { playSoundEffect } from '../../utils/audio';

interface CoverPageProps {
  onStart: () => void;
  onJumpToPage: (page: number) => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({ onStart, onJumpToPage }) => {
  return (
    <div className="space-y-10 animate-fadeIn">
      {/* Editorial Header */}
      <header className="space-y-4">
        <div className="font-sans text-[11px] uppercase tracking-[0.4em] text-black/50 font-bold">
          SECTION I • NARRATIVE & PHONETICS
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-serif tracking-tight text-[#121212] leading-[1.05]">
          The Tech English<br />
          <span className="italic font-normal">Playbook</span>
        </h1>

        <div className="w-20 h-1 bg-[#121212]"></div>

        <p className="text-lg sm:text-xl font-serif text-[#2a2a2a] leading-relaxed max-w-2xl pt-2">
          10 Essential Spoken Patterns for Interviews, Agile Squads, and Global Tech Teams. Curated by <span className="font-bold text-black underline decoration-[#e85d43] decoration-2">Allan</span>.
        </p>
      </header>

      {/* Interactive Insight Banner */}
      <div className="p-6 rounded-xl bg-[#1a1a1a] text-white border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-md">
        <div className="space-y-2 max-w-lg">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e85d43]" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-white/60">
              Interactive Audio Archive
            </span>
          </div>
          <p className="text-sm text-white/80 font-sans leading-relaxed">
            Every entry features native phonetic audio playback, dynamic JavaScript syntax generators, and real-time microphone resonance practice.
          </p>
        </div>
        <AudioButton
          text="Welcome to the Tech English Playbook. Let's master the 10 essential phrases for your global tech career."
          label="Listen to Audio"
          variant="dark"
        />
      </div>

      {/* Narrative Highlights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <button
          type="button"
          onClick={() => {
            playSoundEffect('click');
            onJumpToPage(3);
          }}
          className="p-5 rounded-xl bg-[#f4efe6] hover:bg-black hover:text-white border border-black/10 text-left transition duration-200 group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-sans uppercase font-bold tracking-widest text-[#e85d43]">
              01 • COMPILER
            </span>
            <ArrowRight className="w-4 h-4 text-black/40 group-hover:text-white group-hover:translate-x-1 transition" />
          </div>
          <h3 className="text-base font-serif font-bold mb-1 group-hover:text-white">
            Live Intro Pitch
          </h3>
          <p className="text-xs font-sans text-black/60 group-hover:text-white/70 leading-relaxed">
            Craft your personalized interview opening with reactive template literals.
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            playSoundEffect('click');
            onJumpToPage(5);
          }}
          className="p-5 rounded-xl bg-[#f4efe6] hover:bg-black hover:text-white border border-black/10 text-left transition duration-200 group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-sans uppercase font-bold tracking-widest text-[#e85d43]">
              02 • SQUAD MAP
            </span>
            <ArrowRight className="w-4 h-4 text-black/40 group-hover:text-white group-hover:translate-x-1 transition" />
          </div>
          <h3 className="text-base font-serif font-bold mb-1 group-hover:text-white">
            Agile Pipeline
          </h3>
          <p className="text-xs font-sans text-black/60 group-hover:text-white/70 leading-relaxed">
            Step through Build & Deploy milestones with interactive squad roleplay.
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            playSoundEffect('click');
            onJumpToPage(9);
          }}
          className="p-5 rounded-xl bg-[#f4efe6] hover:bg-black hover:text-white border border-black/10 text-left transition duration-200 group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-sans uppercase font-bold tracking-widest text-[#e85d43]">
              03 • DEBUGGER
            </span>
            <ArrowRight className="w-4 h-4 text-black/40 group-hover:text-white group-hover:translate-x-1 transition" />
          </div>
          <h3 className="text-base font-serif font-bold mb-1 group-hover:text-white">
            False Friends Linter
          </h3>
          <p className="text-xs font-sans text-black/60 group-hover:text-white/70 leading-relaxed">
            Squash 5 insidious translation bugs before your next international standup.
          </p>
        </button>
      </div>

      {/* Start Button CTA */}
      <footer className="pt-4 flex flex-col sm:flex-row items-center gap-5 border-t border-black/10">
        <button
          id="btn-start-playbook"
          type="button"
          onClick={() => {
            playSoundEffect('click');
            onStart();
          }}
          className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-[#121212] hover:bg-[#e85d43] text-white font-sans font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 shadow-md active:scale-95 transition cursor-pointer"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>Begin Reading & Practice</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-sans text-black/50 uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4 text-[#e85d43]" />
          <span>11 Folios • Audio & Voice Sandbox Included</span>
        </div>
      </footer>
    </div>
  );
};
