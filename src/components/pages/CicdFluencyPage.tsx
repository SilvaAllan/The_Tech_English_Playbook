import React, { useState } from 'react';
import { GitCommit, Mic, Library, PlayCircle, Eye, Sparkles, CheckCircle2, Flame } from 'lucide-react';
import { CICD_STEPS } from '../../data/playbookData';
import { AudioButton } from '../AudioButton';
import { MicPractice } from '../MicPractice';
import { playSoundEffect } from '../../utils/audio';

export const CicdFluencyPage: React.FC = () => {
  const [activeStepNum, setActiveStepNum] = useState(1);
  const [dailyStreak, setDailyStreak] = useState(3);
  const [committedToday, setCommittedToday] = useState(false);

  const activeStep = CICD_STEPS.find((s) => s.number === activeStepNum) || CICD_STEPS[0];

  const handleCommitToday = () => {
    playSoundEffect('success');
    if (!committedToday) {
      setDailyStreak((prev) => prev + 1);
      setCommittedToday(true);
    }
  };

  const getStepIcon = (num: number) => {
    switch (num) {
      case 1:
        return <GitCommit className="w-4 h-4" />;
      case 2:
        return <Mic className="w-4 h-4" />;
      case 3:
        return <Library className="w-4 h-4" />;
      case 4:
        return <PlayCircle className="w-4 h-4" />;
      case 5:
        return <Eye className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-[#121212]">
      {/* Title & Streak Counter */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 pb-5">
        <div>
          <div className="font-sans text-[10px] uppercase tracking-[0.4em] text-black/40 font-bold mb-1">
            CHAPTER 06 • COMPOUND MOMENTUM
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#121212] tracking-tight">
            The CI/CD of Language Fluency
          </h2>
          <p className="text-xs sm:text-sm font-sans text-black/60 mt-1">
            5 high-yield iterative habits for engineering fluency.
          </p>
        </div>

        {/* Daily streak */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/5 border border-black/10 text-[#121212] font-sans text-xs font-bold">
            <Flame className="w-4 h-4 fill-[#e85d43] text-[#e85d43]" />
            <span>Streak: {dailyStreak} Days</span>
          </div>

          <button
            type="button"
            onClick={handleCommitToday}
            className={`px-4 py-1.5 rounded-full text-xs font-sans font-bold uppercase tracking-wider transition cursor-pointer ${
              committedToday
                ? 'bg-[#121212] text-white shadow-sm'
                : 'bg-[#e85d43] hover:bg-[#d44d34] text-white'
            }`}
          >
            {committedToday ? 'Committed Today ✓' : '+ Daily 10-Min Commit'}
          </button>
        </div>
      </header>

      {/* Step Selector Pipeline Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
        {CICD_STEPS.map((step) => {
          const isSelected = step.number === activeStepNum;
          return (
            <button
              key={step.number}
              type="button"
              onClick={() => {
                playSoundEffect('click');
                setActiveStepNum(step.number);
              }}
              className={`p-4 rounded-xl border text-left flex flex-col justify-between transition cursor-pointer ${
                isSelected
                  ? 'bg-[#121212] text-white border-black ring-2 ring-[#e85d43] ring-offset-1 shadow-md'
                  : 'bg-white text-[#121212] border-black/10 hover:border-black/30'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center font-sans font-bold text-xs ${
                    isSelected ? 'bg-[#e85d43] text-white' : 'bg-black/5 text-black/70'
                  }`}
                >
                  {step.number}
                </span>
                <div className={isSelected ? 'text-[#e85d43]' : 'text-black/40'}>
                  {getStepIcon(step.number)}
                </div>
              </div>

              <div>
                <div className="font-serif font-bold text-sm">
                  {step.title}
                </div>
                <div className={`text-[11px] font-sans mt-1 line-clamp-1 ${isSelected ? 'text-white/70' : 'text-black/50'}`}>
                  {step.summary}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed Action Card for Active Step */}
      <div className="p-6 rounded-xl bg-white border border-black/10 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/10 pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-black/5 text-[#e85d43]">
              {getStepIcon(activeStep.number)}
            </div>
            <div>
              <span className="text-[10px] font-sans uppercase tracking-widest text-black/40">
                Pipeline Principle 0{activeStep.number}
              </span>
              <h3 className="text-xl font-serif font-bold text-[#121212]">
                {activeStep.title}: <span className="font-normal italic text-black/60">{activeStep.summary}</span>
              </h3>
            </div>
          </div>
          <AudioButton text={`${activeStep.title}. ${activeStep.summary}.`} size="sm" />
        </div>

        <p className="text-sm sm:text-base font-serif text-[#2a2a2a] leading-relaxed">
          {activeStep.detailPt}
        </p>

        {/* Actionable Exercise Box */}
        <div className="p-4 rounded-lg bg-[#f4efe6] border border-black/10 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#e85d43] shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm">
            <span className="font-sans font-bold uppercase tracking-wider text-[11px] text-[#121212]">
              Exercício Prático Imediato:
            </span>
            <p className="font-serif text-[#2a2a2a] leading-relaxed">{activeStep.actionableExercise}</p>
          </div>
        </div>
      </div>

      {/* Voice Recorder Sandbox */}
      <div className="space-y-2">
        <span className="text-xs font-sans font-bold uppercase tracking-widest text-black/50 block">
          Step 2 Sandbox: Voice Logging Practice
        </span>
        <MicPractice
          targetPhrase="I'm logging my daily speech data to identify pronunciation patterns and improve."
          id="cicd-voice-log"
        />
      </div>
    </div>
  );
};
