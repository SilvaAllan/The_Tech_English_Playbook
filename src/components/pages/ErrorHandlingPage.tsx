import React, { useState } from 'react';
import { AlertCircle, RefreshCw, Volume2, ShieldAlert, Sparkles, CheckCircle2, Play } from 'lucide-react';
import { AudioButton } from '../AudioButton';
import { MicPractice } from '../MicPractice';
import { playSoundEffect, speakText } from '../../utils/audio';

const PHRASES = [
  {
    id: 'repeat',
    code: 'Could you repeat that, please?',
    phrase: 'Could you repeat that, please?',
    translationPt: 'Você poderia repetir isso, por favor?',
    useCase: 'Audio lag, fast speech, or sudden connection jitter.',
    category: 'Audio Glitch',
  },
  {
    id: 'rephrase',
    code: 'Sorry, could you say that in other words?',
    phrase: 'Sorry, could you say that in other words?',
    translationPt: 'Desculpe, você poderia dizer isso com outras palavras?',
    useCase: 'Complex business logic or heavy foreign accent.',
    category: 'Clarification',
  },
  {
    id: 'improving',
    code: "Right now I'm focused on improving my English so I can work more comfortably with international teams.",
    phrase: "Right now I'm focused on improving my English so I can work more comfortably with international teams.",
    translationPt: 'No momento estou focado em melhorar meu inglês para trabalhar mais confortavelmente com times internacionais.',
    useCase: 'Strategic vulnerability showing high self-awareness and growth mindset.',
    category: 'Growth Mindset',
  },
];

export const ErrorHandlingPage: React.FC = () => {
  const [selectedPhrase, setSelectedPhrase] = useState(PHRASES[0]);
  const [simulatorState, setSimulatorState] = useState<'idle' | 'glitch' | 'recovered'>('idle');

  const triggerInterviewerGlitch = () => {
    playSoundEffect('beep');
    setSimulatorState('glitch');
    speakText(
      "So our downstream Kafka cluster shards based on partition keys with high cardinality and...",
      1.35
    );
  };

  const handleRecover = (phraseText: string) => {
    playSoundEffect('success');
    setSimulatorState('recovered');
    speakText(phraseText, 0.9);
  };

  return (
    <div className="space-y-8 animate-fadeIn text-[#121212]">
      {/* Editorial Header Banner */}
      <header className="p-6 rounded-xl bg-[#f4efe6] border border-black/10 text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121212] text-white font-sans text-[10px] font-bold uppercase tracking-widest">
          <AlertCircle className="w-3.5 h-3.5 text-[#e85d43]" />
          <span>Error Handling: When You Don&apos;t Understand</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#121212]">
          Asking for a retry is a feature, not a bug.
        </h2>
      </header>

      {/* Phrases List Cards */}
      <div className="space-y-3">
        {PHRASES.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => {
              playSoundEffect('click');
              setSelectedPhrase(item);
            }}
            className={`p-5 rounded-xl border transition cursor-pointer ${
              selectedPhrase.id === item.id
                ? 'bg-[#121212] text-white border-black shadow-md'
                : 'bg-white text-[#121212] border-black/10 hover:border-black/30'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-sans font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                      selectedPhrase.id === item.id
                        ? 'bg-[#e85d43] text-white'
                        : 'bg-black/5 text-black/60'
                    }`}
                  >
                    Phrase 0{idx + 2} • {item.category}
                  </span>
                  <span
                    className={`text-xs font-sans ${
                      selectedPhrase.id === item.id ? 'text-white/60' : 'text-black/50'
                    }`}
                  >
                    {item.useCase}
                  </span>
                </div>

                <div className="font-serif text-lg sm:text-xl font-bold">
                  &ldquo;{item.code}&rdquo;
                </div>

                <div
                  className={`text-xs italic font-serif ${
                    selectedPhrase.id === item.id ? 'text-white/70' : 'text-black/60'
                  }`}
                >
                  {item.translationPt}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <AudioButton
                  text={item.phrase}
                  size="sm"
                  variant={selectedPhrase.id === item.id ? 'dark' : 'primary'}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Retry Simulator */}
      <div className="p-6 rounded-xl bg-white border border-black/10 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e85d43]" />
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-[#121212]">
              Interactive Scenario: Rapid-Fire Interviewer
            </span>
          </div>
          <span className="text-[10px] font-sans uppercase tracking-wider text-black/40">
            Real-time simulation
          </span>
        </div>

        <div className="p-4 rounded-lg bg-[#f4efe6] border border-black/10 space-y-3">
          <div className="text-xs font-sans text-black/70">
            Interviewer audio stream status:{' '}
            <span
              className={`font-bold uppercase tracking-wider ${
                simulatorState === 'glitch'
                  ? 'text-[#e85d43]'
                  : simulatorState === 'recovered'
                  ? 'text-emerald-700'
                  : 'text-black'
              }`}
            >
              {simulatorState === 'glitch'
                ? '⚠️ Fast / Unclear technical speech detected'
                : simulatorState === 'recovered'
                ? '✅ Recovery executed successfully'
                : 'Ready for test'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={triggerInterviewerGlitch}
              className="px-4 py-2 rounded-md bg-[#121212] hover:bg-[#e85d43] text-xs font-sans font-bold uppercase tracking-wider text-white flex items-center gap-2 transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Simulate Fast Question</span>
            </button>

            {simulatorState === 'glitch' && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-sans text-black/60">Deploy recovery:</span>
                <button
                  type="button"
                  onClick={() => handleRecover("Could you repeat that, please?")}
                  className="px-3 py-1.5 rounded-md bg-[#e85d43] hover:bg-[#d44d34] text-white font-sans text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                >
                  &quot;Repeat, please?&quot;
                </button>
                <button
                  type="button"
                  onClick={() => handleRecover("Sorry, could you say that in other words?")}
                  className="px-3 py-1.5 rounded-md bg-[#121212] hover:bg-[#e85d43] text-white font-sans text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                >
                  &quot;Other words?&quot;
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Real-life note */}
      <div className="p-5 rounded-xl bg-[#f4efe6] border-l-4 border-black space-y-1">
        <div className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-[#121212]">
          <CheckCircle2 className="w-4 h-4 text-[#e85d43]" />
          <span>Real-World Insight:</span>
        </div>
        <p className="text-xs sm:text-sm font-serif text-[#2a2a2a] leading-relaxed">
          Asking for clarification is <strong>not a weakness</strong>—it is an essential communication signal of senior engineering maturity. Clarifying scope early saves hours of sprint rework.
        </p>
      </div>

      {/* Mic Practice */}
      <MicPractice
        targetPhrase={selectedPhrase.phrase}
        id="error-handling-mic"
      />
    </div>
  );
};
