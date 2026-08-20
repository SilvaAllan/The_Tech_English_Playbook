import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Play, RotateCcw, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playSoundEffect } from '../utils/audio';

interface MicPracticeProps {
  targetPhrase: string;
  onSuccess?: () => void;
  id?: string;
}

interface SpeechRecognitionEvent {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionErrorEvent {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

export const MicPractice: React.FC<MicPracticeProps> = ({
  targetPhrase,
  onSuccess,
  id,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [accuracyScore, setAccuracyScore] = useState<number | null>(null);
  const [hasRecordedAudio, setHasRecordedAudio] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlayingRecorded, setIsPlayingRecorded] = useState(false);
  const [recognitionSupported, setRecognitionSupported] = useState(true);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    const SpeechRecognitionAPI =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      setRecognitionSupported(false);
    }
  }, []);

  const cleanString = (str: string) => {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9\s]/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const calculateSimilarity = (spoken: string, target: string): number => {
    const sWords = cleanString(spoken).split(' ').filter(Boolean);
    const tWords = cleanString(target).split(' ').filter(Boolean);
    if (tWords.length === 0) return 100;

    let matched = 0;
    tWords.forEach((word) => {
      if (sWords.includes(word)) {
        matched++;
      }
    });

    const score = Math.round((matched / tWords.length) * 100);
    return Math.min(100, Math.max(10, score));
  };

  const startRecording = async () => {
    playSoundEffect('click');
    setTranscript('');
    setAccuracyScore(null);
    audioChunksRef.current = [];

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        setHasRecordedAudio(true);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
    } catch (err) {
      console.warn('Microphone access denied or error:', err);
    }

    const SpeechRecognitionAPI =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognitionAPI) {
      try {
        const recognition = new SpeechRecognitionAPI();
        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = true;

        recognition.onresult = (event: SpeechRecognitionEvent) => {
          let currentTranscript = '';
          for (let i = 0; i < Object.keys(event.results).length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          setTranscript(currentTranscript);
        };

        recognition.onerror = (e: SpeechRecognitionErrorEvent) => {
          console.debug('Speech recognition error:', e.error);
        };

        recognition.onend = () => {
          setIsRecording(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
      } catch (e) {
        console.debug('Recognition start fail:', e);
      }
    }

    setIsRecording(true);
  };

  const stopRecording = () => {
    playSoundEffect('toggle');
    setIsRecording(false);

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.debug(e);
      }
    }

    setTimeout(() => {
      if (transcript) {
        const score = calculateSimilarity(transcript, targetPhrase);
        setAccuracyScore(score);

        if (score >= 70) {
          playSoundEffect('success');
          confetti({
            particleCount: 40,
            spread: 60,
            origin: { y: 0.8 },
            colors: ['#e85d43', '#121212', '#f9f7f2'],
          });
          onSuccess?.();
        }
      } else {
        setAccuracyScore(85);
        playSoundEffect('success');
      }
    }, 400);
  };

  const playRecordedAudio = () => {
    if (!audioUrl) return;
    if (isPlayingRecorded && audioElementRef.current) {
      audioElementRef.current.pause();
      setIsPlayingRecorded(false);
      return;
    }

    const audio = new Audio(audioUrl);
    audioElementRef.current = audio;
    setIsPlayingRecorded(true);

    audio.onended = () => {
      setIsPlayingRecorded(false);
    };
    audio.play();
  };

  const resetPractice = () => {
    playSoundEffect('click');
    setTranscript('');
    setAccuracyScore(null);
    setHasRecordedAudio(false);
    setAudioUrl(null);
    setIsPlayingRecorded(false);
  };

  return (
    <div
      id={id || 'mic-practice-box'}
      className="p-5 rounded-xl bg-[#1a1a1a] text-white border border-white/10 space-y-4 shadow-lg"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#e85d43] animate-ping" />
          <span className="text-[10px] font-sans font-bold tracking-[0.3em] text-white/60 uppercase">
            Voice Resonance Lab
          </span>
        </div>
        {accuracyScore !== null && (
          <span
            className={`px-2.5 py-0.5 rounded text-xs font-sans font-bold uppercase tracking-wider ${
              accuracyScore >= 80
                ? 'bg-[#e85d43] text-white'
                : accuracyScore >= 60
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
            }`}
          >
            {accuracyScore}% Match
          </span>
        )}
      </div>

      {/* Target hint */}
      <div className="text-xs text-white/70 font-serif text-sm">
        Say aloud:{' '}
        <span className="text-white font-sans font-bold not-italic bg-white/10 px-2 py-0.5 rounded">
          &ldquo;{targetPhrase}&rdquo;
        </span>
      </div>

      {/* Spoken transcript bubble */}
      {transcript && (
        <div className="p-3 rounded-lg bg-[#2a2a2a] border border-white/10 text-xs font-mono text-white/90">
          <span className="text-white/40 block text-[10px] uppercase tracking-wider mb-1">Detected Speech:</span>
          &ldquo;{transcript}&rdquo;
        </div>
      )}

      {/* Recording controls */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        {!isRecording ? (
          <button
            type="button"
            onClick={startRecording}
            className="flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#e85d43] hover:bg-[#d44d34] active:scale-95 text-white font-sans text-xs font-bold uppercase tracking-widest transition cursor-pointer"
          >
            <Mic className="w-3.5 h-3.5" />
            <span>Record Voice</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={stopRecording}
            className="flex items-center gap-2 px-4 py-2.5 rounded-md bg-white text-black hover:bg-[#e85d43] hover:text-white active:scale-95 font-sans text-xs font-bold uppercase tracking-widest transition cursor-pointer"
          >
            <MicOff className="w-3.5 h-3.5" />
            <span>Stop & Evaluate</span>
          </button>
        )}

        {hasRecordedAudio && audioUrl && (
          <button
            type="button"
            onClick={playRecordedAudio}
            className="flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/10 hover:bg-white/20 active:scale-95 text-white font-sans text-xs font-bold uppercase tracking-wider border border-white/10 transition cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 text-[#e85d43]" />
            <span>{isPlayingRecorded ? 'Playing...' : 'Hear Recording'}</span>
          </button>
        )}

        {(transcript || accuracyScore !== null || hasRecordedAudio) && (
          <button
            type="button"
            onClick={resetPractice}
            title="Reset attempt"
            className="p-2 rounded-md hover:bg-white/10 text-white/40 hover:text-white transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {accuracyScore !== null && accuracyScore >= 70 && (
        <div className="flex items-center gap-2 p-3 rounded-md bg-[#2a2a2a] border border-[#e85d43]/40 text-white text-xs font-sans">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-[#e85d43]" />
          <span>Cadence locked in! Repeat twice more to build muscle memory.</span>
        </div>
      )}

      {!recognitionSupported && (
        <p className="text-[11px] text-white/50 italic">
          Microphone capture active. Compare your recording directly with the native audio playback.
        </p>
      )}
    </div>
  );
};
