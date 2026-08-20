import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { speakText, stopSpeaking, playSoundEffect } from '../utils/audio';

interface AudioButtonProps {
  text: string;
  rate?: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'ghost' | 'outline' | 'terminal' | 'dark';
  className?: string;
  id?: string;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  rate = 0.95,
  label,
  size = 'md',
  variant = 'primary',
  className = '',
  id,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentRate, setCurrentRate] = useState(rate);

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
      return;
    }

    playSoundEffect('click');
    setIsPlaying(true);
    speakText(
      text,
      currentRate,
      () => setIsPlaying(true),
      () => setIsPlaying(false)
    );
  };

  const toggleRate = (e: React.MouseEvent) => {
    e.stopPropagation();
    playSoundEffect('toggle');
    const newRate = currentRate === 0.95 ? 0.75 : 0.95;
    setCurrentRate(newRate);
  };

  const sizeClasses = {
    sm: 'text-[11px] px-3 py-1.5 gap-1.5',
    md: 'text-xs px-4 py-2 gap-2',
    lg: 'text-sm px-5 py-2.5 gap-2.5',
  }[size];

  const variantClasses = {
    primary:
      'bg-[#121212] hover:bg-[#e85d43] text-white font-sans uppercase font-bold tracking-wider active:scale-95 transition-colors',
    ghost:
      'hover:bg-black/5 text-[#121212] active:scale-95 font-sans uppercase font-semibold text-xs',
    outline:
      'border border-black/20 hover:border-black text-[#121212] hover:bg-black hover:text-white bg-transparent font-sans uppercase font-bold tracking-wider active:scale-95 transition-colors',
    terminal:
      'bg-[#1a1a1a] hover:bg-[#e85d43] text-white border border-white/10 font-sans uppercase font-bold tracking-wider active:scale-95 transition-colors',
    dark:
      'bg-white text-black hover:bg-[#e85d43] hover:text-white font-sans uppercase font-bold tracking-widest active:scale-95 transition-colors',
  }[variant];

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <button
        id={id || `audio-btn-${text.slice(0, 12).replace(/\s+/g, '-').toLowerCase()}`}
        type="button"
        onClick={handlePlay}
        title={isPlaying ? 'Stop audio' : 'Listen to native pronunciation'}
        aria-label={isPlaying ? 'Stop audio' : 'Listen to native pronunciation'}
        className={`inline-flex items-center justify-center rounded-md transition-all duration-150 cursor-pointer select-none ${sizeClasses} ${variantClasses} ${
          isPlaying ? 'ring-2 ring-[#e85d43] ring-offset-2' : ''
        }`}
      >
        {isPlaying ? (
          <>
            <VolumeX className="w-3.5 h-3.5 text-[#e85d43]" />
            <span>{label || 'Stop'}</span>
            <span className="flex items-center gap-0.5 ml-1">
              <span className="w-1 h-3 bg-[#e85d43] animate-bounce rounded-full [animation-delay:-0.3s]"></span>
              <span className="w-1 h-4 bg-[#e85d43] animate-bounce rounded-full [animation-delay:-0.15s]"></span>
              <span className="w-1 h-2 bg-[#e85d43] animate-bounce rounded-full"></span>
            </span>
          </>
        ) : (
          <>
            <Volume2 className="w-3.5 h-3.5" />
            <span>{label || 'Listen'}</span>
          </>
        )}
      </button>

      {/* Speed control badge */}
      <button
        type="button"
        onClick={toggleRate}
        title="Toggle audio speed (0.95x / 0.75x slow-mo)"
        className="px-2 py-1 rounded text-[10px] font-sans font-bold tracking-wider bg-black/5 hover:bg-[#e85d43] hover:text-white text-black/60 transition border border-black/10"
      >
        {currentRate}x
      </button>
    </div>
  );
};
