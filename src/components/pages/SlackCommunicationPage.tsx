import React, { useState } from 'react';
import { MessageSquare, Clock, Users, Send, Copy, Check, Sparkles, CornerDownRight } from 'lucide-react';
import { AudioButton } from '../AudioButton';
import { MicPractice } from '../MicPractice';
import { playSoundEffect } from '../../utils/audio';

export const SlackCommunicationPage: React.FC = () => {
  const [activeTag, setActiveTag] = useState<'clarifying' | 'buying-time' | 'aligning'>('clarifying');
  const [valX, setValX] = useState('a GraphQL query');
  const [valY, setValY] = useState('a REST endpoint');
  const [timeframe, setTimeframe] = useState('end of day');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const getPhraseText = (tag: 'clarifying' | 'buying-time' | 'aligning') => {
    switch (tag) {
      case 'clarifying':
        return `Just to make sure I understood — you want ${valX}, not ${valY}, correct?`;
      case 'buying-time':
        return `I'll take a look and get back to you by ${timeframe}.`;
      case 'aligning':
        return "Let's sync up later today.";
    }
  };

  const handleCopy = (tag: 'clarifying' | 'buying-time' | 'aligning') => {
    playSoundEffect('click');
    const text = getPhraseText(tag);
    navigator.clipboard.writeText(text);
    setCopiedId(tag);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8 animate-fadeIn text-[#121212]">
      {/* Title */}
      <header className="border-b border-black/10 pb-5 space-y-1">
        <div className="font-sans text-[10px] uppercase tracking-[0.4em] text-black/40 font-bold mb-1">
          CHAPTER 04 • ASYNC PRECISION
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#121212] tracking-tight">
          Slack Communication: The Async API
        </h2>
        <p className="text-xs sm:text-sm font-sans text-black/60">
          Right phrase, right time. You don&apos;t need complex prose—you need exact formulas.
        </p>
      </header>

      {/* Slack Mock Container */}
      <div className="rounded-xl bg-white border border-black/10 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="px-5 py-3 bg-[#f4efe6] border-b border-black/10 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#121212] font-sans text-xs"># sprint-sync</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-black/5 text-black/60 font-sans uppercase tracking-wider font-bold">
              async channel
            </span>
          </div>
          <span className="text-black/40 font-sans text-[11px]">3 engineers active</span>
        </div>

        {/* Message Threads */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* 1. Clarifying */}
          <div
            onClick={() => {
              playSoundEffect('click');
              setActiveTag('clarifying');
            }}
            className={`p-5 rounded-xl border transition-all cursor-pointer ${
              activeTag === 'clarifying'
                ? 'bg-[#121212] text-white border-black shadow-md'
                : 'bg-[#fcfaf7] text-[#121212] border-black/10 hover:border-black/30'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className={`w-8 h-8 rounded-full font-bold flex items-center justify-center text-xs shrink-0 ${activeTag === 'clarifying' ? 'bg-[#e85d43] text-white' : 'bg-black text-white'}`}>
                  You
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold font-sans ${activeTag === 'clarifying' ? 'text-white' : 'text-[#121212]'}`}>You</span>
                    <span className={`text-[10px] font-sans ${activeTag === 'clarifying' ? 'text-white/40' : 'text-black/40'}`}>10:42 AM</span>
                  </div>

                  <p className="font-serif text-base sm:text-lg font-semibold leading-relaxed">
                    &ldquo;Just to make sure I understood &mdash; you want{' '}
                    <span className={`px-1.5 py-0.5 rounded text-xs font-sans font-bold uppercase tracking-wider ${activeTag === 'clarifying' ? 'bg-[#e85d43] text-white' : 'bg-black/10 text-[#121212]'}`}>
                      {valX}
                    </span>, not{' '}
                    <span className={`px-1.5 py-0.5 rounded text-xs font-sans font-bold uppercase tracking-wider ${activeTag === 'clarifying' ? 'bg-[#e85d43] text-white' : 'bg-black/10 text-[#121212]'}`}>
                      {valY}
                    </span>, correct?&rdquo;
                  </p>

                  <p className={`text-xs italic font-serif ${activeTag === 'clarifying' ? 'text-white/70' : 'text-black/60'}`}>
                    (Só para ter certeza de que entendi &mdash; você quer {valX}, e não {valY}, correto?)
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="flex sm:flex-col items-end justify-between gap-2 shrink-0">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider ${activeTag === 'clarifying' ? 'bg-white/10 text-white' : 'bg-black/5 text-black/60'}`}>
                  Clarifying
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy('clarifying');
                    }}
                    className={`p-2 rounded transition cursor-pointer ${activeTag === 'clarifying' ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/5 hover:bg-black/10 text-black/70'}`}
                    title="Copy text"
                  >
                    {copiedId === 'clarifying' ? <Check className="w-3.5 h-3.5 text-[#e85d43]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <AudioButton
                    text={getPhraseText('clarifying')}
                    size="sm"
                    variant={activeTag === 'clarifying' ? 'dark' : 'primary'}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 2. Buying Time */}
          <div
            onClick={() => {
              playSoundEffect('click');
              setActiveTag('buying-time');
            }}
            className={`p-5 rounded-xl border transition-all cursor-pointer ${
              activeTag === 'buying-time'
                ? 'bg-[#121212] text-white border-black shadow-md'
                : 'bg-[#fcfaf7] text-[#121212] border-black/10 hover:border-black/30'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className={`w-8 h-8 rounded-full font-bold flex items-center justify-center text-xs shrink-0 ${activeTag === 'buying-time' ? 'bg-[#e85d43] text-white' : 'bg-black text-white'}`}>
                  You
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold font-sans ${activeTag === 'buying-time' ? 'text-white' : 'text-[#121212]'}`}>You</span>
                    <span className={`text-[10px] font-sans ${activeTag === 'buying-time' ? 'text-white/40' : 'text-black/40'}`}>11:15 AM</span>
                  </div>

                  <p className="font-serif text-base sm:text-lg font-semibold leading-relaxed">
                    &ldquo;I&apos;ll take a look and get back to you by{' '}
                    <span className={`px-1.5 py-0.5 rounded text-xs font-sans font-bold uppercase tracking-wider ${activeTag === 'buying-time' ? 'bg-[#e85d43] text-white' : 'bg-black/10 text-[#121212]'}`}>
                      {timeframe}
                    </span>.&rdquo;
                  </p>

                  <p className={`text-xs italic font-serif ${activeTag === 'buying-time' ? 'text-white/70' : 'text-black/60'}`}>
                    (Vou dar uma olhada e te dou um retorno até {timeframe === 'end of day' ? 'o fim do dia' : timeframe}.)
                  </p>
                </div>
              </div>

              <div className="flex sm:flex-col items-end justify-between gap-2 shrink-0">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider ${activeTag === 'buying-time' ? 'bg-white/10 text-white' : 'bg-black/5 text-black/60'}`}>
                  Buying Time
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy('buying-time');
                    }}
                    className={`p-2 rounded transition cursor-pointer ${activeTag === 'buying-time' ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/5 hover:bg-black/10 text-black/70'}`}
                    title="Copy text"
                  >
                    {copiedId === 'buying-time' ? <Check className="w-3.5 h-3.5 text-[#e85d43]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <AudioButton
                    text={getPhraseText('buying-time')}
                    size="sm"
                    variant={activeTag === 'buying-time' ? 'dark' : 'primary'}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3. Aligning */}
          <div
            onClick={() => {
              playSoundEffect('click');
              setActiveTag('aligning');
            }}
            className={`p-5 rounded-xl border transition-all cursor-pointer ${
              activeTag === 'aligning'
                ? 'bg-[#121212] text-white border-black shadow-md'
                : 'bg-[#fcfaf7] text-[#121212] border-black/10 hover:border-black/30'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className={`w-8 h-8 rounded-full font-bold flex items-center justify-center text-xs shrink-0 ${activeTag === 'aligning' ? 'bg-[#e85d43] text-white' : 'bg-black text-white'}`}>
                  You
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold font-sans ${activeTag === 'aligning' ? 'text-white' : 'text-[#121212]'}`}>You</span>
                    <span className={`text-[10px] font-sans ${activeTag === 'aligning' ? 'text-white/40' : 'text-black/40'}`}>2:30 PM</span>
                  </div>

                  <p className="font-serif text-base sm:text-lg font-semibold leading-relaxed">
                    &ldquo;Let&apos;s sync up later today.&rdquo;
                  </p>

                  <p className={`text-xs italic font-serif ${activeTag === 'aligning' ? 'text-white/70' : 'text-black/60'}`}>
                    (Vamos nos alinhar mais tarde hoje.)
                  </p>
                </div>
              </div>

              <div className="flex sm:flex-col items-end justify-between gap-2 shrink-0">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider ${activeTag === 'aligning' ? 'bg-white/10 text-white' : 'bg-black/5 text-black/60'}`}>
                  Aligning
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy('aligning');
                    }}
                    className={`p-2 rounded transition cursor-pointer ${activeTag === 'aligning' ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/5 hover:bg-black/10 text-black/70'}`}
                    title="Copy text"
                  >
                    {copiedId === 'aligning' ? <Check className="w-3.5 h-3.5 text-[#e85d43]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <AudioButton
                    text={getPhraseText('aligning')}
                    size="sm"
                    variant={activeTag === 'aligning' ? 'dark' : 'primary'}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Customizer */}
      <div className="p-6 rounded-xl bg-[#f4efe6] border border-black/10 space-y-4">
        <div className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-[#121212]">
          <Sparkles className="w-4 h-4 text-[#e85d43]" />
          <span>Interactive Formula Customizer:</span>
        </div>

        {activeTag === 'clarifying' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="text-xs font-sans font-bold uppercase tracking-wider text-black/60 block mb-1.5">
                Target X (Wanted):
              </label>
              <input
                type="text"
                value={valX}
                onChange={(e) => setValX(e.target.value)}
                className="w-full px-3 py-2 rounded-md bg-white border border-black/15 text-xs font-sans text-[#121212] focus:outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="text-xs font-sans font-bold uppercase tracking-wider text-black/60 block mb-1.5">
                Target Y (Unwanted):
              </label>
              <input
                type="text"
                value={valY}
                onChange={(e) => setValY(e.target.value)}
                className="w-full px-3 py-2 rounded-md bg-white border border-black/15 text-xs font-sans text-[#121212] focus:outline-none focus:border-black"
              />
            </div>
          </div>
        )}

        {activeTag === 'buying-time' && (
          <div className="pt-1">
            <label className="text-xs font-sans font-bold uppercase tracking-wider text-black/60 block mb-1.5">
              Time Horizon:
            </label>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md bg-white border border-black/15 text-xs font-sans text-[#121212] focus:outline-none focus:border-black cursor-pointer"
            >
              <option value="end of day">end of day</option>
              <option value="3 PM">3 PM</option>
              <option value="after my standup">after my standup</option>
              <option value="tomorrow morning">tomorrow morning</option>
            </select>
          </div>
        )}

        {activeTag === 'aligning' && (
          <p className="text-xs font-serif text-[#2a2a2a] leading-relaxed">
            Deploy this clean phrase whenever an asynchronous Slack thread is going back-and-forth for more than 5 messages without resolution.
          </p>
        )}
      </div>

      {/* Mic Practice */}
      <MicPractice
        targetPhrase={getPhraseText(activeTag)}
        id="slack-mic-practice"
      />
    </div>
  );
};
