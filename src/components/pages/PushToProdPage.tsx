import React, { useState } from 'react';
import { Calendar, Terminal, CheckCircle2, User, ExternalLink, Sparkles, Download, Copy, Check, MessageSquare, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ESSENTIAL_PHRASES, FALSE_FRIENDS } from '../../data/playbookData';
import { AudioButton } from '../AudioButton';
import { playSoundEffect } from '../../utils/audio';

export const PushToProdPage: React.FC = () => {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState('Remote US Job Interviews');
  const [selectedStack, setSelectedStack] = useState('Full Stack / Backend');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [cheatsheetCopied, setCheatsheetCopied] = useState(false);

  const handleOpenBooking = () => {
    playSoundEffect('click');
    setShowBookingModal(true);
  };

  const handleConfirmTrial = (e: React.FormEvent) => {
    e.preventDefault();
    playSoundEffect('success');
    setBookingConfirmed(true);
    confetti({
      particleCount: 70,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#e85d43', '#121212', '#f4efe6'],
    });
  };

  const exportCheatsheet = () => {
    playSoundEffect('click');
    const content = `# The Tech English Playbook - Cheatsheet
Author: Allan - English Teacher for Tech Professionals

## 10 Essential Phrases:
${ESSENTIAL_PHRASES.map((p, i) => `${i + 1}. ${p.phrase}\n   PT: ${p.translationPt}\n   Context: ${p.context}`).join('\n\n')}

## False Friends Debugger:
${FALSE_FRIENDS.map((f, i) => `${i + 1}. WRONG: ${f.wrong}\n   CORRECT: ${f.correct}\n   Rule: ${f.explanationPt}`).join('\n\n')}
`;

    navigator.clipboard.writeText(content);
    setCheatsheetCopied(true);
    setTimeout(() => setCheatsheetCopied(false), 2500);
  };

  return (
    <div className="space-y-10 animate-fadeIn text-[#121212]">
      {/* Title */}
      <header className="text-center space-y-3 max-w-2xl mx-auto border-b border-black/10 pb-8">
        <div className="font-sans text-[10px] uppercase tracking-[0.4em] text-black/40 font-bold">
          CHAPTER 08 • THE CALL TO SHIP
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#121212] tracking-tight">
          Ready to push to production?
        </h2>
        <p className="text-base font-serif text-black/70 leading-relaxed max-w-xl mx-auto">
          These phrases are just the baseline. In a dedicated 1-on-1 trial session, we calibrate your spoken pace, diagnose speech habits, and architect a tailored roadmap for your international career.
        </p>
      </header>

      {/* Main CTA */}
      <div className="max-w-md mx-auto space-y-4">
        <button
          id="btn-book-preply"
          type="button"
          onClick={handleOpenBooking}
          className="w-full py-4 px-6 rounded-xl bg-[#121212] hover:bg-[#e85d43] text-white font-sans font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 shadow-lg transition duration-200 cursor-pointer"
        >
          <span>Book Trial on Preply</span>
          <ExternalLink className="w-4 h-4 text-[#e85d43] group-hover:text-white" />
        </button>

        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={exportCheatsheet}
            className="px-4 py-2 rounded-lg bg-black/5 hover:bg-black hover:text-white text-black/70 text-xs font-sans font-bold uppercase tracking-wider flex items-center gap-2 border border-black/10 transition cursor-pointer"
          >
            {cheatsheetCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#e85d43]" />
                <span>Cheatsheet Markdown Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy 10-Phrase Cheatsheet</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Author Card Footer */}
      <div className="p-6 rounded-xl bg-[#f4efe6] border border-black/10 max-w-lg mx-auto flex items-center gap-4 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-[#121212] text-white flex items-center justify-center font-serif text-lg font-bold shrink-0">
          A
        </div>
        <div className="space-y-0.5">
          <span className="text-sm font-serif font-bold text-[#121212] block">
            Allan &bull; English Coach for Tech Professionals
          </span>
          <span className="text-xs font-sans text-black/60 block leading-relaxed">
            Specialized in Remote Squad Fluency, US Tech Screeners & Architecture Reviews.
          </span>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md rounded-xl bg-white border border-black/10 p-6 shadow-2xl space-y-5 text-[#121212]">
            <div className="flex items-center justify-between border-b border-black/10 pb-3">
              <div className="flex items-center gap-2 font-serif font-bold text-lg text-[#121212]">
                <Calendar className="w-5 h-5 text-[#e85d43]" />
                <span>Book Experimental Trial</span>
              </div>
              <button
                type="button"
                onClick={() => setShowBookingModal(false)}
                className="text-black/40 hover:text-black font-sans text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {!bookingConfirmed ? (
              <form onSubmit={handleConfirmTrial} className="space-y-4 text-xs font-sans">
                <div className="space-y-1.5">
                  <label className="text-black/70 uppercase font-bold text-[10px] tracking-wider block">
                    Your Primary Career Milestone:
                  </label>
                  <select
                    value={selectedGoal}
                    onChange={(e) => setSelectedGoal(e.target.value)}
                    className="w-full p-2.5 rounded-md bg-[#f4efe6] border border-black/15 text-[#121212] focus:outline-none focus:border-black font-sans cursor-pointer"
                  >
                    <option value="Remote US Job Interviews">Remote US Job Interviews</option>
                    <option value="Daily Standups & Squad Confidence">Daily Standups & Squad Confidence</option>
                    <option value="International Relocation (Europe / Canada)">International Relocation (Europe / Canada)</option>
                    <option value="Leading Architecture Reviews in English">Leading Architecture Reviews in English</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-black/70 uppercase font-bold text-[10px] tracking-wider block">
                    Your Primary Stack:
                  </label>
                  <input
                    type="text"
                    value={selectedStack}
                    onChange={(e) => setSelectedStack(e.target.value)}
                    placeholder="e.g. React / Python / AWS"
                    className="w-full p-2.5 rounded-md bg-[#f4efe6] border border-black/15 text-[#121212] focus:outline-none focus:border-black font-sans"
                  />
                </div>

                <div className="p-3.5 rounded-md bg-[#f4efe6] text-xs font-serif text-[#2a2a2a] leading-relaxed">
                  💡 In our 50-minute trial, we evaluate your spoken fluency baseline, diagnose false-friend habits, and build your custom technical roadmap.
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-md bg-[#121212] hover:bg-[#e85d43] text-white font-bold font-sans uppercase tracking-widest text-xs transition cursor-pointer"
                >
                  Generate Plan & Open Preply Profile &rarr;
                </button>
              </form>
            ) : (
              <div className="text-center space-y-4 py-3">
                <div className="w-12 h-12 rounded-full bg-[#121212] text-[#e85d43] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-serif font-bold text-[#121212]">Custom Plan Generated!</h4>
                  <p className="text-xs font-serif text-black/70">
                    Goal: <span className="font-sans font-bold text-[#121212]">{selectedGoal}</span>
                    <br />
                    Stack: <span className="font-sans font-bold text-[#e85d43]">{selectedStack}</span>
                  </p>
                </div>

                <a
                  href="https://preply.com"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#121212] hover:bg-[#e85d43] text-white font-sans font-bold uppercase tracking-widest text-xs transition"
                >
                  <span>Proceed to Preply Schedule</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
