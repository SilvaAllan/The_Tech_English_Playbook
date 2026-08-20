import React, { useState } from 'react';
import { Volume2, Sparkles, Filter, Check, Copy, Bookmark } from 'lucide-react';
import { ESSENTIAL_PHRASES } from '../data/playbookData';
import { AudioButton } from './AudioButton';
import { playSoundEffect } from '../utils/audio';

interface PhraseDeckModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToPage: (page: number) => void;
}

export const PhraseDeckModal: React.FC<PhraseDeckModalProps> = ({
  isOpen,
  onClose,
  onJumpToPage,
}) => {
  const [filter, setFilter] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredPhrases =
    filter === 'all'
      ? ESSENTIAL_PHRASES
      : ESSENTIAL_PHRASES.filter((p) => p.category.includes(filter));

  const handleCopy = (id: string, text: string) => {
    playSoundEffect('click');
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getPageForPhrase = (category: string) => {
    switch (category) {
      case 'interview':
        return 3;
      case 'error-handling':
        return 4;
      case 'agile-build':
        return 5;
      case 'agile-deploy':
        return 6;
      case 'slack':
        return 7;
      case 'meeting':
        return 8;
      default:
        return 1;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-3xl rounded-2xl bg-[#1c2027] border border-slate-700 shadow-2xl p-6 space-y-5 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <h3 className="font-mono font-bold text-white text-base">
              The 10 Essential Audio Phrase Deck
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white font-mono text-sm"
          >
            ✕
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-2">
          {['all', 'interview', 'error-handling', 'agile', 'slack', 'meeting'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                playSoundEffect('toggle');
                setFilter(cat);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-mono capitalize transition ${
                filter === cat
                  ? 'bg-emerald-500 text-slate-950 font-bold'
                  : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {cat.replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Phrases List */}
        <div className="overflow-y-auto space-y-3 pr-1 flex-1">
          {filteredPhrases.map((phrase, idx) => (
            <div
              key={phrase.id}
              className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-400">
                    {phrase.tag || phrase.category}
                  </span>
                  <span className="text-xs text-slate-400">{phrase.context}</span>
                </div>
                <div className="font-mono text-sm text-slate-100 font-medium">
                  &ldquo;{phrase.phrase}&rdquo;
                </div>
                <div className="text-xs text-slate-400 italic">
                  {phrase.translationPt}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(phrase.id, phrase.phrase)}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                  title="Copy phrase"
                >
                  {copiedId === phrase.id ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <AudioButton text={phrase.phrase} size="sm" />
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onJumpToPage(getPageForPhrase(phrase.category));
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-mono text-slate-300 hover:text-white"
                >
                  Open Page
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
