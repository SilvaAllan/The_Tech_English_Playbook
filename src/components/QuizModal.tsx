import React, { useState } from 'react';
import { HelpCircle, Check, X, Award, RotateCcw, Volume2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ESSENTIAL_PHRASES, FALSE_FRIENDS } from '../data/playbookData';
import { AudioButton } from './AudioButton';
import { playSoundEffect } from '../utils/audio';

interface QuizQuestion {
  id: number;
  question: string;
  scenario: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'How should you professionally open a remote interview pitch?',
    scenario: 'The interviewer says: "So tell me a little bit about yourself."',
    options: [
      "I have 4 years and work with Python.",
      "I'm a backend developer with 4 years of experience, mostly working with Python.",
      "I pretend to be backend developer for 4 years.",
      "Actually I work 4 years in Python.",
    ],
    correctIndex: 1,
    explanation:
      "Use 'I am a [ROLE] with [X] years of experience' (never 'I have X years' or 'I pretend').",
  },
  {
    id: 2,
    question: 'The interviewer asks a rapid question with heavy background noise. What is the best error handling phrase?',
    scenario: 'You missed the last half of the sentence.',
    options: [
      "What did you say?",
      "Could you repeat that, please?",
      "I didn't hear, do again.",
      "I am disagree.",
    ],
    correctIndex: 1,
    explanation:
      "'Could you repeat that, please?' or 'Sorry, could you say that in other words?' are standard polite phrases.",
  },
  {
    id: 3,
    question: 'You want to say "no momento estou trabalhando com Docker". Which word is correct?',
    scenario: 'Describing your current tech stack in daily standup.',
    options: [
      "Actually, I am working with Docker.",
      "Currently, I am working with Docker.",
      "Pretending, I work with Docker.",
      "Pushing, I work with Docker.",
    ],
    correctIndex: 1,
    explanation:
      "'Currently' means 'atualmente'. 'Actually' means 'na verdade / de fato'.",
  },
  {
    id: 4,
    question: 'You joined a sync 3 minutes late because you were finishing a hotfix. How do you excuse yourself professionally?',
    scenario: 'Unmuting your microphone on Google Meet.',
    options: [
      "Sorry for the delay, I had many problems and forgot time.",
      "Sorry for the delay, I was tied up with another task.",
      "Sorry, I was pretending with another task.",
      "Sorry, my computer was broken.",
    ],
    correctIndex: 1,
    explanation:
      "'Tied up with another task' is the gold standard for polite, professional explanation of delays.",
  },
  {
    id: 5,
    question: 'In Slack, you need to confirm requirements before writing code to prevent building the wrong feature. Which template fits best?',
    scenario: 'A product manager wrote a confusing 3-paragraph ticket spec.',
    options: [
      "Just to make sure I understood — you want X, not Y, correct?",
      "Why did you write this spec?",
      "I push this later.",
      "I am agree with your ticket.",
    ],
    correctIndex: 0,
    explanation:
      "'Just to make sure I understood — you want X, not Y, correct?' eliminates misalignment without sounding confrontational.",
  },
];

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({ isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!isOpen) return null;

  const currentQ = QUIZ_QUESTIONS[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);

    if (idx === currentQ.correctIndex) {
      playSoundEffect('success');
      setScore((prev) => prev + 1);
    } else {
      playSoundEffect('beep');
    }
  };

  const handleNext = () => {
    playSoundEffect('click');
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
      confetti({
        particleCount: 60,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  };

  const handleRestart = () => {
    playSoundEffect('click');
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-xl rounded-2xl bg-[#1c2027] border border-slate-700 shadow-2xl p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-cyan-400" />
            <span className="font-mono font-bold text-white text-base">
              Tech English Fluency Quiz
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white font-mono text-sm"
          >
            ✕
          </button>
        </div>

        {!isFinished ? (
          <div className="space-y-5">
            {/* Progress */}
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>
                Question {currentIndex + 1} of {QUIZ_QUESTIONS.length}
              </span>
              <span className="text-cyan-300 font-bold">Score: {score}</span>
            </div>

            {/* Question Box */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 p-2 rounded-lg">
                <strong>Scenario:</strong> {currentQ.scenario}
              </div>
              <h3 className="text-base font-semibold text-white">
                {currentQ.question}
              </h3>
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQ.correctIndex;
                let btnStyle =
                  'bg-slate-800/80 border-slate-700 text-slate-200 hover:border-slate-500';

                if (selectedOption !== null) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-950 border-emerald-500 text-emerald-200';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-rose-950 border-rose-500 text-rose-200';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    disabled={selectedOption !== null}
                    className={`w-full p-3.5 rounded-xl border text-left font-mono text-xs sm:text-sm flex items-center justify-between transition ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {selectedOption !== null && isCorrect && (
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                    {selectedOption !== null && isSelected && !isCorrect && (
                      <X className="w-4 h-4 text-rose-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation box after answer */}
            {selectedOption !== null && (
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-300 space-y-2">
                <span className="font-mono font-bold text-cyan-300">Explanation:</span>
                <p>{currentQ.explanation}</p>
                <div className="pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-mono text-xs transition cursor-pointer"
                  >
                    {currentIndex + 1 < QUIZ_QUESTIONS.length
                      ? 'Next Question →'
                      : 'See Results'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center space-y-5 py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <Award className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-mono font-bold text-white">
                Quiz Completed!
              </h3>
              <p className="text-sm text-slate-300 font-mono">
                You scored <span className="text-emerald-400 font-bold">{score}</span> /{' '}
                {QUIZ_QUESTIONS.length}
              </p>
            </div>

            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              {score >= 4
                ? 'Excellent! You have internalized the essential tech English syntax and false-friend rules.'
                : 'Good effort! Review the pages again and practice with the voice sandbox to automate your muscle memory.'}
            </p>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleRestart}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Try Again</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs"
              >
                Back to Ebook
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
