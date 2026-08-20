import React, { useState } from 'react';
import { Users, ShieldAlert, Clock, PauseCircle, CheckCircle, Volume2, Sparkles, MessageSquare } from 'lucide-react';
import { AGILE_BUILD_TERMS } from '../../data/playbookData';
import { AudioButton } from '../AudioButton';
import { MicPractice } from '../MicPractice';
import { playSoundEffect } from '../../utils/audio';

export const AgileMapPart1Page: React.FC = () => {
  const [selectedTermId, setSelectedTermId] = useState('standup');

  const selectedTerm =
    AGILE_BUILD_TERMS.find((t) => t.id === selectedTermId) || AGILE_BUILD_TERMS[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="w-4 h-4" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-4 h-4" />;
      case 'Clock':
        return <Clock className="w-4 h-4" />;
      case 'PauseCircle':
        return <PauseCircle className="w-4 h-4" />;
      default:
        return <Users className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-[#121212]">
      {/* Title */}
      <header className="border-b border-black/10 pb-5">
        <div className="font-sans text-[10px] uppercase tracking-[0.4em] text-black/40 font-bold mb-1">
          CHAPTER 03 • SQUAD TAXONOMY
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#121212] tracking-tight">
          The Agile Vocabulary Map <span className="font-normal italic text-black/60">(Part 1: The Build)</span>
        </h2>
      </header>

      {/* Interactive Timeline Milestone Bar */}
      <div className="relative py-2">
        <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-black/10 -translate-y-1/2 rounded-full" />

        <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-4">
          {AGILE_BUILD_TERMS.map((item) => {
            const isSelected = item.id === selectedTermId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playSoundEffect('click');
                  setSelectedTermId(item.id);
                }}
                className={`p-4 rounded-xl border flex flex-col items-center text-center transition-all cursor-pointer z-10 ${
                  isSelected
                    ? 'bg-[#121212] text-white border-black ring-2 ring-[#e85d43] ring-offset-2 scale-105 shadow-lg'
                    : 'bg-white text-[#121212] border-black/10 hover:border-black/30'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 transition ${
                    isSelected
                      ? 'bg-[#e85d43] text-white shadow-sm'
                      : 'bg-black/5 text-black/70'
                  }`}
                >
                  {getIcon(item.iconName)}
                </div>

                <div className="font-serif font-bold text-sm sm:text-base">
                  {item.term}
                </div>

                <div
                  className={`text-[11px] font-sans mt-1 line-clamp-2 ${
                    isSelected ? 'text-white/70' : 'text-black/50'
                  }`}
                >
                  {item.meaningPt}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail Showcase & Dialogue Simulator */}
      <div className="p-6 rounded-xl bg-white border border-black/10 space-y-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-black/5 text-[#e85d43]">
              {getIcon(selectedTerm.iconName)}
            </div>
            <div>
              <span className="text-[10px] font-sans uppercase tracking-widest text-black/40">
                Active Agile Milestone
              </span>
              <h3 className="text-xl font-serif font-bold text-[#121212]">
                {selectedTerm.term}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <AudioButton text={selectedTerm.term} label={`Pronounce "${selectedTerm.term}"`} size="sm" />
          </div>
        </div>

        {/* Portuguese Meaning Card */}
        <div className="p-4 rounded-lg bg-[#f4efe6] border border-black/10 text-xs sm:text-sm font-serif text-[#2a2a2a]">
          <strong className="font-sans text-[11px] uppercase font-bold text-[#e85d43] mr-2">[Significado]:</strong>
          {selectedTerm.meaningPt}
        </div>

        {/* Real Squad Conversation Simulation */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-sans text-black/60 font-bold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5 text-[#e85d43]" />
            <span>Real-World Squad Dialogue Simulation:</span>
          </div>

          <div className="space-y-2.5">
            {selectedTerm.exampleDialog.map((msg, i) => (
              <div
                key={i}
                className={`p-4 rounded-xl text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  msg.speaker.includes('You')
                    ? 'bg-[#121212] text-white border border-black'
                    : 'bg-[#f4efe6] border border-black/10 text-[#121212]'
                }`}
              >
                <div className="space-y-1">
                  <div className={`font-sans text-[10px] uppercase tracking-wider font-bold ${msg.speaker.includes('You') ? 'text-[#e85d43]' : 'text-black/40'}`}>
                    {msg.speaker}
                  </div>
                  <div className="font-serif text-sm sm:text-base font-medium">&ldquo;{msg.text}&rdquo;</div>
                </div>

                <AudioButton
                  text={msg.text}
                  size="sm"
                  variant={msg.speaker.includes('You') ? 'dark' : 'ghost'}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Voice Practice */}
      {selectedTerm.exampleDialog[1] && (
        <MicPractice
          targetPhrase={selectedTerm.exampleDialog[1].text}
          id="agile-build-mic"
        />
      )}
    </div>
  );
};
