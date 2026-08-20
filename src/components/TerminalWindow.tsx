import React from 'react';

interface TerminalWindowProps {
  title?: string;
  badge?: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
  headerRight?: React.ReactNode;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  title = 'THE TECH ENGLISH ARCHIVE',
  badge,
  children,
  className = '',
  id,
  headerRight,
}) => {
  return (
    <div
      id={id || 'artistic-frame'}
      className={`rounded-2xl bg-[#ffffff] border border-black/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] overflow-hidden transition-all text-[#1a1a1a] ${className}`}
    >
      {/* Archival Folio Header */}
      <div className="flex items-center justify-between px-6 sm:px-8 py-4 bg-[#f4efe6] border-b border-black/10 select-none">
        <div className="flex items-center gap-3">
          {/* Artistic Pill / Marker */}
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#e85d43] inline-block shadow-sm" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#1a1a1a] inline-block shadow-sm" />
            <span className="w-2.5 h-2.5 rounded-full bg-black/20 inline-block shadow-sm" />
          </div>
          <span className="font-sans text-[11px] uppercase tracking-[0.3em] font-bold text-black/60 truncate">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {badge && (
            <span className="px-2.5 py-0.5 rounded text-[10px] font-sans uppercase font-bold tracking-widest bg-[#e85d43] text-white">
              {badge}
            </span>
          )}
          {headerRight}
        </div>
      </div>

      {/* Frame Content */}
      <div className="p-6 sm:p-8 md:p-10">{children}</div>
    </div>
  );
};
