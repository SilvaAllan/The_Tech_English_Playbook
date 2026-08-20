import React, { useState } from 'react';
import { Terminal, Copy, Check, Volume2, Sparkles, Lightbulb, RefreshCw } from 'lucide-react';
import { AudioButton } from '../AudioButton';
import { MicPractice } from '../MicPractice';
import { playSoundEffect } from '../../utils/audio';

const PRESET_ROLES = [
  'backend developer',
  'frontend developer',
  'full-stack engineer',
  'DevOps engineer',
  'data engineer',
  'mobile developer',
  'tech lead',
  'QA automation engineer',
];

const PRESET_STACKS = [
  'Python and cloud infrastructure',
  'React, TypeScript, and Next.js',
  'Node.js, AWS, and PostgreSQL',
  'Java, Spring Boot, and microservices',
  'Go, Kubernetes, and distributed systems',
  'Flutter, Firebase, and native Android',
  'C# .NET and Azure cloud services',
];

export const InterviewIntroPage: React.FC = () => {
  const [role, setRole] = useState('backend developer');
  const [years, setYears] = useState('4');
  const [techStack, setTechStack] = useState('Python and cloud infrastructure');
  const [copied, setCopied] = useState(false);
  const [practiceCount, setPracticeCount] = useState(0);

  const compiledEnglish = `I'm a ${role} with ${years} years of experience, mostly working with ${techStack}.`;

  const copyToClipboard = () => {
    playSoundEffect('click');
    navigator.clipboard.writeText(compiledEnglish);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePracticeSuccess = () => {
    setPracticeCount((prev) => Math.min(3, prev + 1));
  };

  return (
    <div className="space-y-8 animate-fadeIn text-[#121212]">
      {/* Title */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 pb-5">
        <div>
          <div className="font-sans text-[10px] uppercase tracking-[0.4em] text-black/40 font-bold mb-1">
            CHAPTER 02 • PHRASE 01
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#121212] tracking-tight">
            The 15-Second Interview Intro
          </h2>
          <p className="text-xs font-sans text-black/60 mt-1">
            Interpolate your custom tech profile into a fluid, confident opening pitch.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <AudioButton text={compiledEnglish} label="Listen to Pitch" />
        </div>
      </header>

      {/* Code Template Box */}
      <div className="rounded-xl bg-[#1a1a1a] text-white border border-white/10 p-5 font-mono text-xs sm:text-sm shadow-md overflow-x-auto">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-[11px] text-white/50 font-sans uppercase tracking-wider">
          <span>interviewTemplate.js</span>
          <span className="text-[#e85d43] font-bold">ES6 Template Literal</span>
        </div>
        <pre className="text-white/90 leading-relaxed">
          <span className="text-[#e85d43] font-bold">const</span>{' '}
          <span className="text-white font-bold">myIntro</span> ={' '}
          <span className="text-amber-200">&grave;I&apos;m a </span>
          <span className="bg-white/15 text-[#e85d43] px-1.5 py-0.5 rounded font-bold">${'{ROLE}'}</span>
          <span className="text-amber-200"> with </span>
          <span className="bg-white/15 text-[#e85d43] px-1.5 py-0.5 rounded font-bold">${'{YEARS}'}</span>
          <span className="text-amber-200"> of experience, mostly working with </span>
          <span className="bg-white/15 text-[#e85d43] px-1.5 py-0.5 rounded font-bold">${'{TECH_STACK}'}</span>
          <span className="text-amber-200">.&grave;</span>;
        </pre>
      </div>

      {/* Interactive Variable Builder */}
      <div className="p-6 rounded-xl bg-[#f4efe6] border border-black/10 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-sans font-bold uppercase tracking-widest text-[#121212]">
            Interpolation Variables:
          </span>
          <button
            type="button"
            onClick={() => {
              playSoundEffect('click');
              setRole('backend developer');
              setYears('4');
              setTechStack('Python and cloud infrastructure');
            }}
            className="text-[11px] font-sans uppercase font-bold text-black/50 hover:text-[#e85d43] flex items-center gap-1.5 transition"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset to Default</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Role selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-sans font-bold uppercase tracking-wider text-black/60">
              Role (${'{ROLE}'})
            </label>
            <select
              value={role}
              onChange={(e) => {
                playSoundEffect('toggle');
                setRole(e.target.value);
              }}
              className="w-full px-3 py-2.5 rounded-md bg-white border border-black/15 text-xs font-sans text-[#121212] focus:outline-none focus:border-black cursor-pointer shadow-sm"
            >
              {PRESET_ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {/* Years selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-sans font-bold uppercase tracking-wider text-black/60">
              Tenure: {years} {years === '1' ? 'Year' : 'Years'}
            </label>
            <input
              type="range"
              min="1"
              max="15"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              className="w-full accent-[#e85d43] bg-black/10 rounded-lg cursor-pointer h-2 mt-3"
            />
          </div>

          {/* Tech Stack selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-sans font-bold uppercase tracking-wider text-black/60">
              Primary Stack
            </label>
            <select
              value={techStack}
              onChange={(e) => {
                playSoundEffect('toggle');
                setTechStack(e.target.value);
              }}
              className="w-full px-3 py-2.5 rounded-md bg-white border border-black/15 text-xs font-sans text-[#121212] focus:outline-none focus:border-black cursor-pointer shadow-sm"
            >
              {PRESET_STACKS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Compiled Output Box + Pro Tip */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Output container */}
        <div className="lg:col-span-2 rounded-xl bg-white border border-black/10 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-black/50">
              Interpolated String:
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={copyToClipboard}
                className="px-3 py-1.5 rounded-md bg-black/5 hover:bg-black hover:text-white text-xs font-sans uppercase font-bold tracking-wider flex items-center gap-1.5 border border-black/10 transition"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#e85d43]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <AudioButton text={compiledEnglish} size="sm" />
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#f4efe6] border border-black/10">
            <p className="font-serif text-base sm:text-lg text-[#121212] font-semibold leading-relaxed">
              &ldquo;{compiledEnglish}&rdquo;
            </p>
          </div>

          {/* Translation */}
          <div className="text-xs text-black/50 italic font-serif">
            (Sou desenvolvedor {role} com {years} anos de experiência, atuando principalmente com {techStack}.)
          </div>
        </div>

        {/* Pro Tip Box */}
        <div className="p-6 rounded-xl bg-[#1a1a1a] text-white border border-white/10 space-y-3 shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#e85d43] font-bold text-xs font-sans uppercase tracking-widest">
              <Lightbulb className="w-4 h-4" />
              <span>Practice Target</span>
            </div>
            <span className="text-[10px] font-sans font-bold px-2 py-0.5 rounded bg-white/10 text-white">
              {practiceCount}/3 Completed
            </span>
          </div>

          <p className="text-xs text-white/80 font-sans leading-relaxed">
            Rehearse this out loud <strong className="text-white">3 times</strong> before screener interviews. The aim is muscle-memory automation.
          </p>

          {practiceCount >= 3 ? (
            <div className="p-2.5 rounded bg-[#2a2a2a] border border-[#e85d43]/40 text-white text-xs font-sans flex items-center gap-2">
              <Check className="w-4 h-4 text-[#e85d43] shrink-0" />
              <span>3x Cadence Reached! Ready for screeners.</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                playSoundEffect('click');
                handlePracticeSuccess();
              }}
              className="w-full py-2.5 rounded-md bg-[#e85d43] hover:bg-[#d44d34] text-white text-xs font-sans font-bold uppercase tracking-widest transition cursor-pointer"
            >
              + Log 1 Repetition ({practiceCount}/3)
            </button>
          )}
        </div>
      </div>

      {/* Voice Recording / Practice sandbox */}
      <MicPractice
        targetPhrase={compiledEnglish}
        onSuccess={handlePracticeSuccess}
        id="intro-mic-practice"
      />
    </div>
  );
};
