import React, { useState } from 'react';
import { GitPullRequest, Bell, Rocket, Cpu, RotateCcw, Cloud, Server, Sparkles, CheckCircle2, AlertTriangle } from 'lucide-react';
import { AGILE_DEPLOY_TERMS } from '../../data/playbookData';
import { AudioButton } from '../AudioButton';
import { MicPractice } from '../MicPractice';
import { playSoundEffect } from '../../utils/audio';

export const AgileMapPart2Page: React.FC = () => {
  const [selectedTermId, setSelectedTermId] = useState('code-review');
  const [deployState, setDeployState] = useState<'idle' | 'shipping' | 'edge-case' | 'rollback'>('idle');

  const selectedTerm =
    AGILE_DEPLOY_TERMS.find((t) => t.id === selectedTermId) || AGILE_DEPLOY_TERMS[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GitPullRequest':
        return <GitPullRequest className="w-4 h-4" />;
      case 'Bell':
        return <Bell className="w-4 h-4" />;
      case 'Rocket':
        return <Rocket className="w-4 h-4" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4" />;
      case 'RotateCcw':
        return <RotateCcw className="w-4 h-4" />;
      default:
        return <Server className="w-4 h-4" />;
    }
  };

  const handleSimulateDeploy = () => {
    playSoundEffect('click');
    setDeployState('shipping');
    setTimeout(() => {
      playSoundEffect('beep');
      setDeployState('edge-case');
    }, 1800);
  };

  const handleTriggerRollback = () => {
    playSoundEffect('toggle');
    setDeployState('rollback');
    setTimeout(() => {
      playSoundEffect('success');
      setDeployState('idle');
    }, 2200);
  };

  return (
    <div className="space-y-8 animate-fadeIn text-[#121212]">
      {/* Title */}
      <header className="border-b border-black/10 pb-5">
        <div className="font-sans text-[10px] uppercase tracking-[0.4em] text-black/40 font-bold mb-1">
          CHAPTER 03 • PIPELINE TAXONOMY
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#121212] tracking-tight">
          The Agile Vocabulary Map <span className="font-normal italic text-black/60">(Part 2: The Deploy)</span>
        </h2>
      </header>

      {/* Interactive Deploy Pipeline Grid */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {/* code review */}
          <button
            type="button"
            onClick={() => {
              playSoundEffect('click');
              setSelectedTermId('code-review');
            }}
            className={`p-5 rounded-xl border text-left transition cursor-pointer ${
              selectedTermId === 'code-review'
                ? 'bg-[#121212] text-white border-black shadow-md'
                : 'bg-white text-[#121212] border-black/10 hover:border-black/30'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-serif font-bold text-base">code review</span>
              <GitPullRequest className={`w-4 h-4 ${selectedTermId === 'code-review' ? 'text-[#e85d43]' : 'text-black/50'}`} />
            </div>
            <p className={`text-xs font-sans ${selectedTermId === 'code-review' ? 'text-white/70' : 'text-black/50'}`}>
              Revisão de código feita por outro dev
            </p>
          </button>

          {/* heads up */}
          <button
            type="button"
            onClick={() => {
              playSoundEffect('click');
              setSelectedTermId('heads-up');
            }}
            className={`p-5 rounded-xl border text-left transition cursor-pointer ${
              selectedTermId === 'heads-up'
                ? 'bg-[#121212] text-white border-black shadow-md'
                : 'bg-white text-[#121212] border-black/10 hover:border-black/30'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-serif font-bold text-base">heads up / flag</span>
              <Bell className={`w-4 h-4 ${selectedTermId === 'heads-up' ? 'text-[#e85d43]' : 'text-black/50'}`} />
            </div>
            <p className={`text-xs font-sans ${selectedTermId === 'heads-up' ? 'text-white/70' : 'text-black/50'}`}>
              Aviso rápido e informal / Sinalizar
            </p>
          </button>

          {/* to ship */}
          <button
            type="button"
            onClick={() => {
              playSoundEffect('click');
              setSelectedTermId('to-ship');
            }}
            className={`p-5 rounded-xl border text-left transition cursor-pointer ${
              selectedTermId === 'to-ship'
                ? 'bg-[#121212] text-white border-black shadow-md'
                : 'bg-white text-[#121212] border-black/10 hover:border-black/30'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-serif font-bold text-base">to ship</span>
              <Rocket className={`w-4 h-4 ${selectedTermId === 'to-ship' ? 'text-[#e85d43]' : 'text-black/50'}`} />
            </div>
            <p className={`text-xs font-sans ${selectedTermId === 'to-ship' ? 'text-white/70' : 'text-black/50'}`}>
              Lançar / colocar em produção
            </p>
          </button>
        </div>

        {/* Branch row: Edge Case & Rollback */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          {/* edge case */}
          <button
            type="button"
            onClick={() => {
              playSoundEffect('click');
              setSelectedTermId('edge-case');
            }}
            className={`p-5 rounded-xl border text-left transition cursor-pointer ${
              selectedTermId === 'edge-case'
                ? 'bg-[#121212] text-white border-black shadow-md'
                : 'bg-white text-[#121212] border-black/10 hover:border-black/30'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-serif font-bold text-base">edge case</span>
              <Cpu className={`w-4 h-4 ${selectedTermId === 'edge-case' ? 'text-[#e85d43]' : 'text-black/50'}`} />
            </div>
            <p className={`text-xs font-sans ${selectedTermId === 'edge-case' ? 'text-white/70' : 'text-black/50'}`}>
              Caso extremo, situação fora do padrão
            </p>
          </button>

          {/* rollback */}
          <button
            type="button"
            onClick={() => {
              playSoundEffect('click');
              setSelectedTermId('rollback');
            }}
            className={`p-5 rounded-xl border text-left transition cursor-pointer ${
              selectedTermId === 'rollback'
                ? 'bg-[#121212] text-white border-black shadow-md'
                : 'bg-white text-[#121212] border-black/10 hover:border-black/30'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-serif font-bold text-base">rollback</span>
              <div className="flex items-center gap-1">
                <RotateCcw className={`w-4 h-4 ${selectedTermId === 'rollback' ? 'text-[#e85d43]' : 'text-black/50'}`} />
              </div>
            </div>
            <p className={`text-xs font-sans ${selectedTermId === 'rollback' ? 'text-white/70' : 'text-black/50'}`}>
              Reverter uma mudança ou deploy
            </p>
          </button>
        </div>
      </div>

      {/* Selected Term Inspector */}
      <div className="p-6 rounded-xl bg-white border border-black/10 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/10 pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-black/5 text-[#e85d43]">
              {getIcon(selectedTerm.iconName)}
            </div>
            <div>
              <span className="text-[10px] font-sans text-black/40 uppercase tracking-widest">
                Selected Concept
              </span>
              <div className="font-serif font-bold text-lg text-[#121212]">{selectedTerm.term}</div>
            </div>
          </div>
          <AudioButton text={selectedTerm.term} label={`Pronounce "${selectedTerm.term}"`} size="sm" />
        </div>

        <div className="p-4 rounded-lg bg-[#f4efe6] text-xs sm:text-sm font-serif text-[#2a2a2a]">
          <strong className="font-sans text-[10px] uppercase font-bold text-[#e85d43] mr-2">Contexto de Squad:</strong>
          {selectedTerm.meaningPt}
        </div>

        {/* Dialogue example */}
        <div className="space-y-2">
          {selectedTerm.exampleDialog.map((line, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-lg text-xs flex items-center justify-between gap-3 ${
                line.speaker.includes('You')
                  ? 'bg-[#121212] text-white border border-black'
                  : 'bg-[#f4efe6] text-[#121212]'
              }`}
            >
              <div>
                <span className={`text-[10px] font-sans uppercase font-bold tracking-wider block mb-0.5 ${line.speaker.includes('You') ? 'text-[#e85d43]' : 'text-black/40'}`}>
                  {line.speaker}:
                </span>
                <span className="font-serif text-sm">&ldquo;{line.text}&rdquo;</span>
              </div>
              <AudioButton
                text={line.text}
                size="sm"
                variant={line.speaker.includes('You') ? 'dark' : 'ghost'}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Deployment Simulation Sandbox */}
      <div className="p-6 rounded-xl bg-[#1a1a1a] text-white border border-white/10 space-y-4 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e85d43]" />
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-white/90">
              Deploy & Incident Simulation
            </span>
          </div>
          <span className="text-[10px] font-sans uppercase tracking-widest text-white/40">
            Production Sandbox
          </span>
        </div>

        <div className="p-4 rounded-lg bg-[#2a2a2a] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="font-sans text-xs text-white/80">
              Pipeline status:{' '}
              <span className="text-[#e85d43] font-bold">
                {deployState === 'idle' && 'v2.4.0 ready in Staging'}
                {deployState === 'shipping' && '🚀 Deploying to Production...'}
                {deployState === 'edge-case' && '⚠️ Alert: 500 error spike detected on rare edge case!'}
                {deployState === 'rollback' && '🔄 Rolling back to stable v2.3.9...'}
              </span>
            </div>
            <p className="text-[11px] font-sans text-white/50">
              Practice using &ldquo;to ship&rdquo;, &ldquo;edge case&rdquo;, and &ldquo;rollback&rdquo; under simulated squad pressure.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {deployState === 'idle' && (
              <button
                type="button"
                onClick={handleSimulateDeploy}
                className="px-4 py-2 rounded-md bg-[#e85d43] hover:bg-[#d44d34] text-white font-bold font-sans text-xs uppercase tracking-wider transition cursor-pointer"
              >
                &ldquo;Ready to ship!&rdquo;
              </button>
            )}

            {deployState === 'edge-case' && (
              <button
                type="button"
                onClick={handleTriggerRollback}
                className="px-4 py-2 rounded-md bg-white text-black hover:bg-[#e85d43] hover:text-white font-bold font-sans text-xs uppercase tracking-wider transition animate-pulse cursor-pointer"
              >
                &ldquo;Trigger Rollback!&rdquo;
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mic Practice */}
      {selectedTerm.exampleDialog[0] && (
        <MicPractice
          targetPhrase={selectedTerm.exampleDialog[0].text}
          id="agile-deploy-mic"
        />
      )}
    </div>
  );
};
