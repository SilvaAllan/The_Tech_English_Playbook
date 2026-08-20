import React, { useState } from 'react';
import { Video, Mic, Share2, PhoneOff, Users, MessageSquare, Lightbulb, CheckCircle2, XCircle } from 'lucide-react';
import { AudioButton } from '../AudioButton';
import { MicPractice } from '../MicPractice';
import { playSoundEffect } from '../../utils/audio';

const MEETING_PHRASES = [
  {
    id: 'deadline',
    text: 'Quick question — do we have a deadline for this?',
    translationPt: 'Pergunta rápida — nós temos um prazo para isso?',
    tag: 'Priority Alignment',
    speaker: 'You (in Sprint Planning)',
  },
  {
    id: 'tied-up',
    text: 'Sorry for the delay, I was tied up with another task.',
    translationPt: 'Desculpe pelo atraso, eu estava enrolado/ocupado com outra tarefa.',
    tag: 'Professional Justification',
    speaker: 'You (Joining late / Standup)',
  },
];

export const MeetingNavigationPage: React.FC = () => {
  const [selectedPhrase, setSelectedPhrase] = useState(MEETING_PHRASES[1]);
  const [isMuted, setIsMuted] = useState(false);

  return (
    <div className="space-y-8 animate-fadeIn text-[#121212]">
      {/* Title */}
      <header className="border-b border-black/10 pb-5">
        <div className="font-sans text-[10px] uppercase tracking-[0.4em] text-black/40 font-bold mb-1">
          CHAPTER 05 • SYNCHRONOUS CADENCE
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#121212] tracking-tight">
          Meeting Navigation: Managing Expectations
        </h2>
        <p className="text-xs sm:text-sm font-sans text-black/60 mt-1">
          Polite, direct, and authoritative in remote squad calls.
        </p>
      </header>

      {/* Video Call Mock Window */}
      <div className="rounded-xl bg-[#1a1a1a] text-white border border-white/10 shadow-md overflow-hidden">
        {/* Call Header */}
        <div className="px-5 py-3 bg-[#222222] border-b border-white/10 flex items-center justify-between text-xs font-sans">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#e85d43] animate-pulse" />
            <span className="font-bold text-white uppercase tracking-wider text-[11px]">
              Live Squad Sync &bull; 3 Engineers
            </span>
          </div>
          <span className="text-white/50 text-[11px] font-mono">00:14:28</span>
        </div>

        {/* Video Grid & Active Subtitles */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* Active Speaker Subtitle Bubbles */}
          <div className="space-y-3">
            {MEETING_PHRASES.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  playSoundEffect('click');
                  setSelectedPhrase(item);
                }}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedPhrase.id === item.id
                    ? 'bg-[#2a2a2a] border-[#e85d43] shadow-md'
                    : 'bg-[#181818] border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-sans font-bold px-2 py-0.5 rounded bg-[#e85d43] text-white uppercase tracking-wider">
                        {item.tag}
                      </span>
                      <span className="text-xs text-white/50 font-sans">
                        {item.speaker}
                      </span>
                    </div>

                    <div className="font-serif text-base sm:text-lg text-white font-semibold">
                      &ldquo;{item.text}&rdquo;
                    </div>

                    <div className="text-xs text-white/60 italic font-serif">
                      {item.translationPt}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <AudioButton text={item.text} size="sm" variant="dark" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Video Mock Avatars */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="p-4 rounded-xl bg-[#252525] border border-[#e85d43]/50 flex flex-col items-center justify-center text-center space-y-2 relative">
              <div className="w-10 h-10 rounded-full bg-[#e85d43] text-white font-bold flex items-center justify-center text-sm shadow-md">
                You
              </div>
              <span className="text-xs font-sans text-white font-semibold">You (Speaking)</span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#e85d43] animate-ping" />
            </div>

            <div className="p-4 rounded-xl bg-[#202020] border border-white/5 flex flex-col items-center justify-center text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-white/10 text-white font-bold flex items-center justify-center text-sm">
                TL
              </div>
              <span className="text-xs font-sans text-white/60">Sarah (Tech Lead)</span>
            </div>

            <div className="p-4 rounded-xl bg-[#202020] border border-white/5 flex flex-col items-center justify-center text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-white/10 text-white font-bold flex items-center justify-center text-sm">
                PM
              </div>
              <span className="text-xs font-sans text-white/60">Alex (Product Mgr)</span>
            </div>
          </div>

          {/* Call Controls Bar */}
          <div className="p-2.5 rounded-xl bg-[#141414] border border-white/10 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                playSoundEffect('toggle');
                setIsMuted(!isMuted);
              }}
              className={`p-2.5 rounded-full border transition cursor-pointer ${
                isMuted ? 'bg-[#e85d43] border-[#e85d43] text-white' : 'bg-white/10 border-white/10 text-white'
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>
            <div className="p-2.5 rounded-full bg-white/10 border border-white/10 text-white">
              <Video className="w-4 h-4" />
            </div>
            <div className="p-2.5 rounded-full bg-white/10 border border-white/10 text-white">
              <Share2 className="w-4 h-4" />
            </div>
            <div className="p-2.5 rounded-full bg-red-600/30 border border-red-600/40 text-red-300">
              <PhoneOff className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Insight Deep Dive Box */}
      <div className="p-6 rounded-xl bg-[#f4efe6] border border-black/10 space-y-4">
        <div className="flex items-center gap-2 text-[#121212] font-bold text-xs font-sans uppercase tracking-widest">
          <Lightbulb className="w-4 h-4 text-[#e85d43]" />
          <span>Linguistic Nuance: &ldquo;Tied Up&rdquo;</span>
        </div>

        <p className="text-xs sm:text-sm font-serif text-[#2a2a2a] leading-relaxed">
          Notice how <strong className="text-[#121212]">&apos;tied up&apos;</strong> sounds far more senior and professional than inventing elaborate excuses. It cleanly justifies sudden delays without signaling disorganization.
        </p>

        {/* Comparison */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="p-4 rounded-lg bg-white border border-black/10 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 text-black/50 font-bold font-sans uppercase tracking-wider text-[10px]">
              <XCircle className="w-3.5 h-3.5 text-[#e85d43]" />
              <span>Clumsy / Weak Excuse:</span>
            </div>
            <p className="text-black/60 italic font-serif text-sm">
              &ldquo;Sorry, I had many problems and forgot the meeting time...&rdquo;
            </p>
          </div>

          <div className="p-4 rounded-lg bg-[#121212] text-white border border-black text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 text-[#e85d43] font-bold font-sans uppercase tracking-wider text-[10px]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Pro Tech English (Recommended):</span>
            </div>
            <p className="text-white font-serif text-sm font-semibold">
              &ldquo;Sorry for the delay, I was tied up with another task.&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Voice Practice */}
      <MicPractice
        targetPhrase={selectedPhrase.text}
        id="meeting-mic-practice"
      />
    </div>
  );
};
