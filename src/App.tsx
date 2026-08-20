import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Volume2,
  Sparkles,
  HelpCircle,
  BookOpen,
  Bookmark,
  Layers,
  CheckCircle,
  Clock,
  Compass,
} from 'lucide-react';
import { PLAYBOOK_PAGES } from './data/playbookData';
import { TerminalWindow } from './components/TerminalWindow';
import { CoverPage } from './components/pages/CoverPage';
import { ProblemBridgePage } from './components/pages/ProblemBridgePage';
import { InterviewIntroPage } from './components/pages/InterviewIntroPage';
import { ErrorHandlingPage } from './components/pages/ErrorHandlingPage';
import { AgileMapPart1Page } from './components/pages/AgileMapPart1Page';
import { AgileMapPart2Page } from './components/pages/AgileMapPart2Page';
import { SlackCommunicationPage } from './components/pages/SlackCommunicationPage';
import { MeetingNavigationPage } from './components/pages/MeetingNavigationPage';
import { FalseFriendsDebuggerPage } from './components/pages/FalseFriendsDebuggerPage';
import { CicdFluencyPage } from './components/pages/CicdFluencyPage';
import { PushToProdPage } from './components/pages/PushToProdPage';
import { QuizModal } from './components/QuizModal';
import { PhraseDeckModal } from './components/PhraseDeckModal';
import { playSoundEffect } from './utils/audio';

export default function App() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showToc, setShowToc] = useState<boolean>(false);
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [showDeck, setShowDeck] = useState<boolean>(false);
  const [visitedPages, setVisitedPages] = useState<Set<number>>(new Set([1]));

  const totalPages = PLAYBOOK_PAGES.length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        goToNextPage();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        goToPrevPage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage]);

  const goToPage = (pageNumber: number) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      playSoundEffect('click');
      setCurrentPage(pageNumber);
      setVisitedPages((prev) => new Set([...prev, pageNumber]));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const activePageInfo = PLAYBOOK_PAGES[currentPage - 1];

  const renderCurrentPageComponent = () => {
    switch (currentPage) {
      case 1:
        return <CoverPage onStart={goToNextPage} onJumpToPage={goToPage} />;
      case 2:
        return <ProblemBridgePage />;
      case 3:
        return <InterviewIntroPage />;
      case 4:
        return <ErrorHandlingPage />;
      case 5:
        return <AgileMapPart1Page />;
      case 6:
        return <AgileMapPart2Page />;
      case 7:
        return <SlackCommunicationPage />;
      case 8:
        return <MeetingNavigationPage />;
      case 9:
        return <FalseFriendsDebuggerPage />;
      case 10:
        return <CicdFluencyPage />;
      case 11:
        return <PushToProdPage />;
      default:
        return <CoverPage onStart={goToNextPage} onJumpToPage={goToPage} />;
    }
  };

  const progressPercent = Math.round((visitedPages.size / totalPages) * 100);

  return (
    <div className="min-h-screen bg-[#f9f7f2] text-[#121212] flex flex-col selection:bg-[#e85d43] selection:text-white">
      {/* Top Reading Progress Rule */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-black/10 z-50">
        <div
          className="h-full bg-[#e85d43] transition-all duration-300"
          style={{ width: `${(currentPage / totalPages) * 100}%` }}
        />
      </div>

      {/* Global Archival Header */}
      <header className="sticky top-0 z-40 bg-[#f9f7f2]/95 border-b border-black/10 backdrop-blur-md px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          {/* Brand & Editorial Title */}
          <div
            onClick={() => goToPage(1)}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-8 h-8 rounded-full border border-black flex items-center justify-center text-xs font-sans font-bold group-hover:bg-[#e85d43] group-hover:border-[#e85d43] group-hover:text-white transition">
              {currentPage < 10 ? `0${currentPage}` : currentPage}
            </div>
            <div>
              <span className="font-serif font-bold text-base text-[#121212] tracking-tight block">
                The Tech English Playbook
              </span>
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-black/50 hidden sm:block">
                Archive • by Allan
              </span>
            </div>
          </div>

          {/* Quick Tools & Modals */}
          <div className="flex items-center gap-2.5">
            <button
              id="nav-btn-deck"
              type="button"
              onClick={() => {
                playSoundEffect('click');
                setShowDeck(true);
              }}
              className="px-3 py-1.5 rounded-md border border-black/15 hover:border-black hover:bg-[#e85d43] hover:text-white text-[11px] font-sans uppercase font-bold tracking-wider text-black/70 flex items-center gap-1.5 transition cursor-pointer"
              title="10 Essential Audio Phrases Deck"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">10 Phrases</span>
            </button>

            <button
              id="nav-btn-quiz"
              type="button"
              onClick={() => {
                playSoundEffect('click');
                setShowQuiz(true);
              }}
              className="px-3 py-1.5 rounded-md border border-black/15 hover:border-black hover:bg-[#e85d43] hover:text-white text-[11px] font-sans uppercase font-bold tracking-wider text-black/70 flex items-center gap-1.5 transition cursor-pointer"
              title="Test your knowledge in the Fluency Quiz"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Practice Quiz</span>
            </button>

            {/* Table of Contents / Index Button */}
            <button
              id="nav-btn-toc"
              type="button"
              onClick={() => {
                playSoundEffect('click');
                setShowToc(!showToc);
              }}
              className={`px-3 py-1.5 rounded-md text-[11px] font-sans uppercase font-bold tracking-wider flex items-center gap-1.5 border transition cursor-pointer ${
                showToc
                  ? 'bg-black text-white border-black'
                  : 'border-black/15 text-black/70 hover:border-black hover:bg-black hover:text-white'
              }`}
              title="Table of Contents"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Index</span>
            </button>
          </div>
        </div>
      </header>

      {/* Table of Contents Drawer */}
      {showToc && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-sm bg-[#f9f7f2] border-l border-black/10 h-full p-6 overflow-y-auto flex flex-col justify-between shadow-2xl">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-black/10 pb-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#e85d43]" />
                  <span className="font-serif font-bold text-base text-[#121212]">
                    Table of Contents
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowToc(false)}
                  className="p-1 rounded-md text-black/50 hover:text-black hover:bg-black/5"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Summary */}
              <div className="p-3.5 rounded-lg bg-black/5 border border-black/10 text-xs font-sans text-black/60 flex items-center justify-between">
                <span className="uppercase tracking-wider font-bold text-[10px]">
                  Archive Progress
                </span>
                <span className="text-[#e85d43] font-bold">
                  {visitedPages.size}/{totalPages} Explored ({progressPercent}%)
                </span>
              </div>

              {/* Page Links */}
              <div className="space-y-2">
                {PLAYBOOK_PAGES.map((p) => {
                  const isActive = p.id === currentPage;
                  const isVisited = visitedPages.has(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        goToPage(p.id);
                        setShowToc(false);
                      }}
                      className={`w-full p-3 rounded-lg text-left font-sans text-xs flex items-center justify-between transition cursor-pointer ${
                        isActive
                          ? 'bg-[#121212] text-white font-bold shadow-sm'
                          : 'bg-white text-[#121212] hover:bg-[#e85d43] hover:text-white border border-black/10'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider ${
                              isActive ? 'text-[#e85d43]' : 'text-black/40'
                            }`}
                          >
                            {p.id < 10 ? `0${p.id}` : p.id}
                          </span>
                          <span className="font-serif font-bold text-sm">{p.title}</span>
                        </div>
                        <p className={`text-[11px] truncate max-w-[200px] ${isActive ? 'text-white/70' : 'text-black/50'}`}>
                          {p.subtitle}
                        </p>
                      </div>
                      {isVisited && (
                        <CheckCircle
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? 'text-[#e85d43]' : 'text-black/40'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-black/10 text-[10px] font-sans uppercase tracking-[0.2em] text-black/40 text-center">
              Use &larr; / &rarr; keys to flip pages
            </div>
          </div>
        </div>
      )}

      {/* Main Archival Layout */}
      <div className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-10 flex flex-col md:flex-row gap-8 items-start">
        {/* Left Side Archival Chapter Navigation */}
        <aside className="hidden lg:flex flex-col items-center gap-6 py-6 px-4 bg-white rounded-2xl border border-black/10 shadow-sm shrink-0 w-20">
          <div className="text-[10px] font-sans font-bold uppercase tracking-[0.4em] transform -rotate-90 origin-center whitespace-nowrap text-black/40 mb-8 mt-4">
            CHAPTERS
          </div>

          <div className="flex flex-col gap-3 items-center">
            {PLAYBOOK_PAGES.map((p) => {
              const isActive = p.id === currentPage;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => goToPage(p.id)}
                  title={`Page ${p.id}: ${p.title}`}
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-sans font-bold transition cursor-pointer ${
                    isActive
                      ? 'bg-[#121212] text-white ring-2 ring-[#e85d43] ring-offset-2'
                      : visitedPages.has(p.id)
                      ? 'border border-black text-[#121212] hover:bg-[#e85d43] hover:border-[#e85d43] hover:text-white'
                      : 'border border-black/20 text-black/40 hover:border-black hover:text-black'
                  }`}
                >
                  {p.id < 10 ? `0${p.id}` : p.id}
                </button>
              );
            })}
          </div>

          <div className="h-12 w-px bg-black/10 mt-2"></div>
        </aside>

        {/* Center Content Folio */}
        <main className="flex-1 w-full flex flex-col justify-between space-y-6">
          <TerminalWindow
            title={`SECTION ${currentPage < 10 ? `0${currentPage}` : currentPage} • ${activePageInfo.title}`}
            badge={activePageInfo.tag}
            headerRight={
              <div className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-black/60">
                <span>PAGE {currentPage < 10 ? `0${currentPage}` : currentPage} / {totalPages}</span>
              </div>
            }
          >
            {renderCurrentPageComponent()}
          </TerminalWindow>

          {/* Bottom Pagination & Navigation Controls */}
          <footer className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-black/10 shadow-sm">
            <button
              id="btn-prev-page"
              type="button"
              onClick={goToPrevPage}
              disabled={currentPage === 1}
              className={`px-5 py-2.5 rounded-md font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition ${
                currentPage === 1
                  ? 'opacity-30 cursor-not-allowed text-black/30 border border-black/10'
                  : 'bg-transparent hover:bg-black hover:text-white text-[#121212] border border-black/20 active:scale-95 cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Page</span>
            </button>

            {/* Mobile / Tablet Page Indicator */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-sans uppercase font-bold tracking-widest text-black/50">
                PAGE {currentPage < 10 ? `0${currentPage}` : currentPage} OF {totalPages}
              </span>
              <div className="w-24 h-1 bg-black/10 rounded-full overflow-hidden hidden sm:block">
                <div
                  className="h-full bg-[#121212]"
                  style={{ width: `${(currentPage / totalPages) * 100}%` }}
                />
              </div>
            </div>

            <button
              id="btn-next-page"
              type="button"
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className={`px-6 py-2.5 rounded-md font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition ${
                currentPage === totalPages
                  ? 'opacity-30 cursor-not-allowed text-black/30 bg-black/5'
                  : 'bg-[#121212] hover:bg-[#e85d43] text-white active:scale-95 shadow-sm cursor-pointer'
              }`}
            >
              <span>{currentPage === totalPages ? 'Completed' : 'Next Page'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </footer>
        </main>
      </div>

      {/* Modals */}
      <QuizModal isOpen={showQuiz} onClose={() => setShowQuiz(false)} />
      <PhraseDeckModal
        isOpen={showDeck}
        onClose={() => setShowDeck(false)}
        onJumpToPage={goToPage}
      />
    </div>
  );
}
