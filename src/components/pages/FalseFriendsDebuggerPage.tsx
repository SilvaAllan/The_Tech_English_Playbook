import React, { useState } from 'react';
import { Bug, Check, ArrowRight, ShieldCheck, Sparkles, Volume2, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { FALSE_FRIENDS } from '../../data/playbookData';
import { AudioButton } from '../AudioButton';
import { playSoundEffect } from '../../utils/audio';

export const FalseFriendsDebuggerPage: React.FC = () => {
  const [fixedBugs, setFixedBugs] = useState<Record<string, boolean>>({});

  const toggleFixBug = (id: string) => {
    playSoundEffect('bug_fixed');
    const newState = !fixedBugs[id];
    setFixedBugs((prev) => ({ ...prev, [id]: newState }));

    if (newState && Object.keys(fixedBugs).length + 1 >= FALSE_FRIENDS.length) {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#e85d43', '#121212', '#f4efe6'],
      });
    }
  };

  const fixAll = () => {
    playSoundEffect('success');
    const all: Record<string, boolean> = {};
    FALSE_FRIENDS.forEach((f) => (all[f.id] = true));
    setFixedBugs(all);
    confetti({
      particleCount: 60,
      spread: 80,
      origin: { y: 0.7 },
      colors: ['#e85d43', '#121212', '#f4efe6'],
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn text-[#121212]">
      {/* Title */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 pb-5">
        <div>
          <div className="font-sans text-[10px] uppercase tracking-[0.4em] text-black/40 font-bold mb-1">
            CHAPTER 07 • LINGUISTIC LINTER
          </div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#121212] tracking-tight">
              Debugging &ldquo;False Friends&rdquo;
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-sans text-black/60 mt-1">
            Common false cognates that create immediate friction in global engineering squads.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fixAll}
            className="px-4 py-2 rounded-md bg-[#121212] hover:bg-[#e85d43] text-white text-xs font-sans font-bold uppercase tracking-wider flex items-center gap-2 transition cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-[#e85d43]" />
            <span>Refactor All</span>
          </button>
        </div>
      </header>

      {/* Linter Table */}
      <div className="rounded-xl bg-white border border-black/10 shadow-sm overflow-hidden">
        <div className="px-5 py-3 bg-[#f4efe6] border-b border-black/10 flex items-center justify-between text-xs font-sans text-black/60">
          <span className="font-mono text-xs font-bold text-[#121212]">eslint-plugin-tech-false-friends.ts</span>
          <span className="text-[#e85d43] font-bold uppercase tracking-wider text-[10px]">5 Syntax Rules</span>
        </div>

        <div className="divide-y divide-black/10">
          {FALSE_FRIENDS.map((item, idx) => {
            const isFixed = !!fixedBugs[item.id];
            return (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-2 hover:bg-black/[0.02] transition"
              >
                {/* Red / Deprecated side */}
                <div
                  className={`p-5 flex items-start justify-between gap-3 border-b md:border-b-0 md:border-r border-black/10 ${
                    isFixed ? 'opacity-40 line-through bg-black/[0.02]' : 'bg-red-50/50'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="text-[10px] uppercase font-sans font-bold text-red-700 tracking-wider">
                      Bug 0{idx + 1} &bull; {item.category}
                    </div>
                    <div className="text-red-900 font-serif font-bold text-base">{item.wrong}</div>
                    <div className="text-xs text-black/50 italic font-serif">
                      Ex: &ldquo;{item.exampleWrong}&rdquo;
                    </div>
                  </div>
                </div>

                {/* Green / Correct side */}
                <div className="p-5 bg-emerald-50/40 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-sans font-bold text-emerald-800 tracking-wider">
                        Refactored Pattern
                      </span>
                      <AudioButton text={item.correct.replace(/\[\+\]/g, '').trim()} size="sm" />
                    </div>

                    <div className="text-emerald-950 font-serif font-bold text-base">{item.correct}</div>

                    <div className="text-xs text-black/70 font-serif leading-relaxed">
                      {item.explanationPt}
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => toggleFixBug(item.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-sans font-bold uppercase tracking-wider flex items-center gap-1.5 transition cursor-pointer ${
                        isFixed
                          ? 'bg-[#121212] text-white shadow-sm'
                          : 'bg-black/5 hover:bg-black hover:text-white text-black/70'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isFixed ? 'Squashed ✓' : 'Mark Mastered'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary Advice */}
      <div className="p-6 rounded-xl bg-[#f4efe6] border-l-4 border-[#e85d43] space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-[#121212]">
          <Sparkles className="w-4 h-4 text-[#e85d43]" />
          <span>Why this matters for global salaries:</span>
        </div>
        <p className="text-xs sm:text-sm font-serif text-[#2a2a2a] leading-relaxed">
          Saying <em>&quot;I pretend to finish this ticket tomorrow&quot;</em> causes immediate confusion in standups with US/EU team leads. Master these 5 refactors to eliminate the most common Brazilian English false friends instantly.
        </p>
      </div>
    </div>
  );
};
