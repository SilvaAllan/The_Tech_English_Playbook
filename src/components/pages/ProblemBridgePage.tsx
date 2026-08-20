import React, { useState } from 'react';
import { FileCode, Mic, Video, Loader2, Sparkles, TrendingUp, CheckCircle2 } from 'lucide-react';
import { AudioButton } from '../AudioButton';
import { playSoundEffect } from '../../utils/audio';

export const ProblemBridgePage: React.FC = () => {
  const [commLevel, setCommLevel] = useState(25);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setCommLevel(val);
    if (val % 25 === 0) {
      playSoundEffect('toggle');
    }
  };

  return (
    <div className="space-y-10 animate-fadeIn text-[#121212]">
      {/* Title */}
      <header className="space-y-3 border-b border-black/10 pb-6">
        <div className="font-sans text-[10px] uppercase tracking-[0.4em] text-black/40 font-bold">
          CHAPTER 01 • THE CORE THESIS
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#121212] tracking-tight leading-tight max-w-xl">
            Code is universal.<br />
            <span className="italic font-normal">Spoken English is your bridge.</span>
          </h2>
          <AudioButton
            text="Code is universal. Spoken English is your bridge. What blocks most Brazilian tech professionals isn't technical vocabulary, it's the real-time confidence to speak up in a daily or a remote interview."
            label="Audio"
            size="sm"
          />
        </div>
      </header>

      {/* Editorial Article & Drop Cap */}
      <article className="font-serif text-lg leading-relaxed text-[#2a2a2a] max-w-3xl space-y-4">
        <p>
          <span className="float-left text-6xl font-serif font-bold leading-[0.75] mr-3.5 mt-1 text-[#121212]">
            Y
          </span>
          ou already read complex technical documentation with ease. You debug stack traces, architect clean microservices, and write production-grade algorithms. What holds back seasoned tech talent is not grammatical theory—it is the{' '}
          <span className="bg-[#e85d43] text-white px-2 py-0.5 font-sans text-xs font-bold uppercase tracking-wider">
            real-time confidence
          </span>{' '}
          to articulate trade-offs, ask for time, and pitch ideas without awkward multi-second buffers.
        </p>
      </article>

      {/* Comparison Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Technical Mastery Box */}
        <div className="p-6 rounded-xl bg-[#f4efe6] border border-black/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-sans text-xs uppercase font-bold tracking-widest text-black/70">
              Technical Competence
            </span>
            <div className="flex items-center gap-1.5 text-[#121212]">
              <FileCode className="w-4 h-4" />
              <span className="font-sans font-bold text-sm">100%</span>
            </div>
          </div>

          <div className="w-full bg-black/10 rounded-full h-2 overflow-hidden">
            <div className="bg-[#121212] h-full rounded-full w-full" />
          </div>

          <p className="text-xs font-sans text-black/60 leading-relaxed">
            You digest docs, inspect logs, and write clean, dependable logic with total ease.
          </p>
        </div>

        {/* Real-Time Communication Interactive Booster */}
        <div className="p-6 rounded-xl bg-[#1a1a1a] text-white border border-white/10 space-y-4 shadow-md">
          <div className="flex items-center justify-between">
            <span className="font-sans text-xs uppercase font-bold tracking-widest text-white/70">
              Spoken Resonance
            </span>
            <div className="flex items-center gap-1.5 text-[#e85d43]">
              <Mic className="w-4 h-4" />
              <span className="font-sans font-bold text-sm">{commLevel}%</span>
            </div>
          </div>

          <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-200 bg-[#e85d43]"
              style={{ width: `${commLevel}%` }}
            />
          </div>

          {/* Interactive slider */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[10px] font-sans uppercase tracking-widest text-white/50">
              <span>Fluency Dial:</span>
              <span className="text-[#e85d43] font-bold">Drag to simulate growth</span>
            </div>
            <input
              type="range"
              min="15"
              max="100"
              value={commLevel}
              onChange={handleSliderChange}
              className="w-full accent-[#e85d43] bg-white/20 rounded-lg cursor-pointer h-1.5"
            />
          </div>
        </div>
      </div>

      {/* Dynamic Status Feedback based on Comm Level */}
      <div className="p-5 rounded-xl bg-white border border-black/10 shadow-sm flex items-start gap-4">
        <div className="p-2.5 rounded-full bg-black/5 text-[#e85d43] shrink-0 mt-0.5">
          {commLevel < 40 ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : commLevel < 80 ? (
            <TrendingUp className="w-5 h-5" />
          ) : (
            <Sparkles className="w-5 h-5" />
          )}
        </div>

        <div className="space-y-1 text-xs sm:text-sm font-sans">
          <div className="font-serif font-bold text-base text-[#121212]">
            {commLevel < 40 && 'Phase 1: Translation Latency & Buffer Friction'}
            {commLevel >= 40 && commLevel < 80 && 'Phase 2: Tactical Fillers & Agile Cadence Unlocked'}
            {commLevel >= 80 && 'Phase 3: High-Resonance International Leadership'}
          </div>
          <p className="text-black/70 leading-relaxed">
            {commLevel < 40 &&
              'When called upon in a standup or panel interview, translating word-by-word creates 3-4 second pauses. The fix is automating standard syntax formulas.'}
            {commLevel >= 40 && commLevel < 40 &&
              'You naturally deploy seamless buy-time phrases ("tied up", "heads up", "retry") to maintain fluid conversational momentum.'}
            {commLevel >= 80 &&
              'You articulate complex architectural trade-offs effortlessly and command US/European remote benchmarks.'}
          </p>
        </div>
      </div>

      {/* Editorial Quote Card */}
      <blockquote className="p-6 rounded-xl bg-[#f4efe6] border-l-4 border-[#e85d43] space-y-2">
        <p className="font-serif italic text-lg text-[#121212] leading-relaxed">
          &ldquo;Automate sentence structures into muscle memory so 100% of your cognitive bandwidth stays focused on solving high-impact engineering problems.&rdquo;
        </p>
        <cite className="block font-sans not-italic text-xs font-bold uppercase tracking-widest text-black/50">
          &mdash; Allan, English Coach for Global Tech Professionals
        </cite>
      </blockquote>
    </div>
  );
};
