"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import confetti from "canvas-confetti";
import { VocabDeck, VocabMode, VocabWord } from "@/types/skills";
import { VOCAB_DECKS } from "@/data/vocabDecks";
import { useLanguage } from "@/context/LanguageContext";
import { speakChinese, stopChineseSpeech } from "@/lib/speech";
import {
  X,
  Volume2,
  RotateCw,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Layers,
  Trophy,
  ArrowRight,
  Lightbulb,
  AlertCircle,
} from "lucide-react";

interface VocabSessionProps {
  deck: VocabDeck;
  initialMode: VocabMode;
  soundEnabled: boolean;
  initialMasteredIds: string[];
  onComplete: (result: {
    deckId: string;
    masteredWordIds: string[];
    quizScore?: number;
    answeredCount: number;
  }) => void;
  onExit: () => void;
}

function buildQuizOptions(target: VocabWord, allWords: VocabWord[], isEn: boolean) {
  const distractors = allWords
    .filter((w) => w.id !== target.id)
    .sort((a, b) => {
      const ha = (a.id.charCodeAt(a.id.length - 1) + target.id.charCodeAt(target.id.length - 1)) % 7;
      const hb = (b.id.charCodeAt(b.id.length - 1) + target.id.charCodeAt(target.id.length - 1)) % 7;
      return ha - hb;
    })
    .slice(0, 3);

  const combined = [target, ...distractors].map((item) => ({
    id: item.id,
    label: isEn ? item.meaningEn : item.meaningVi,
  }));

  // Deterministic shuffle per target word
  const shift = target.word.length % combined.length;
  return [...combined.slice(shift), ...combined.slice(0, shift)];
}

export const VocabSession: React.FC<VocabSessionProps> = ({
  deck,
  initialMode,
  soundEnabled,
  initialMasteredIds,
  onComplete,
  onExit,
}) => {
  const { language } = useLanguage();
  const isEn = language === "en";

  const [mode, setMode] = useState<VocabMode>(initialMode);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasFlippedCurrent, setHasFlippedCurrent] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>(initialMasteredIds);
  const [reviewIds, setReviewIds] = useState<string[]>([]);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const allWords = useMemo(() => VOCAB_DECKS.flatMap((d) => d.words), []);
  const currentWord = deck.words[currentIndex];
  const totalWords = deck.words.length;

  const quizOptions = useMemo(
    () => (currentWord ? buildQuizOptions(currentWord, allWords, isEn) : []),
    [currentWord, allWords, isEn]
  );

  const speakWord = useCallback((text: string) => {
    speakChinese(text, { rate: 0.9 });
  }, []);

  useEffect(() => {
    if (!isFinished && soundEnabled && currentWord) {
      speakWord(currentWord.word);
    }
    return () => {
      stopChineseSpeech();
    };
  }, [currentIndex, mode, isFinished, soundEnabled, currentWord, speakWord]);

  const finishSession = useCallback(
    (finalMastered: string[], finalCorrect: number, finalMode: VocabMode) => {
      setIsFinished(true);
      try {
        confetti({
          particleCount: 75,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#DC2626", "#F59E0B", "#FDE047", "#0F766E", "#FCA5A5"],
        });
      } catch {
        // Ignore
      }
      const quizScore =
        finalMode === "quiz" ? Math.round((finalCorrect / totalWords) * 100) : undefined;
      onComplete({
        deckId: deck.id,
        masteredWordIds: finalMastered,
        quizScore,
        answeredCount: totalWords,
      });
    },
    [deck.id, onComplete, totalWords]
  );

  const handleFlashcardDecision = useCallback(
    (known: boolean) => {
      if (!currentWord) return;
      const nextMastered = known
        ? Array.from(new Set([...masteredIds, currentWord.id]))
        : masteredIds.filter((id) => id !== currentWord.id);

      setMasteredIds(nextMastered);
      if (!known) {
        setReviewIds((prev) => Array.from(new Set([...prev, currentWord.id])));
      }

      if (currentIndex + 1 < totalWords) {
        setCurrentIndex((prev) => prev + 1);
        setIsFlipped(false);
        setHasFlippedCurrent(false);
      } else {
        finishSession(nextMastered, correctCount, "flashcard");
      }
    },
    [currentWord, masteredIds, currentIndex, totalWords, finishSession, correctCount]
  );

  const handleSelectQuizOption = (optionId: string) => {
    if (selectedOptionId || !currentWord) return;
    setSelectedOptionId(optionId);
    const isCorrect = optionId === currentWord.id;
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
      setMasteredIds((prev) => Array.from(new Set([...prev, currentWord.id])));
    } else {
      setReviewIds((prev) => Array.from(new Set([...prev, currentWord.id])));
    }
  };

  const handleNextQuizQuestion = () => {
    if (currentIndex + 1 < totalWords) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
    } else {
      finishSession(masteredIds, correctCount, "quiz");
    }
  };

  const handleToggleFlip = useCallback(() => {
    setHasFlippedCurrent(true);
    setIsFlipped((prev) => !prev);
  }, []);

  const handleSwitchMode = (nextMode: VocabMode) => {
    setMode(nextMode);
    setCurrentIndex(0);
    setIsFlipped(false);
    setHasFlippedCurrent(false);
    setSelectedOptionId(null);
    setCorrectCount(0);
    setReviewIds([]);
    setIsFinished(false);
  };

  // Spacebar flips card in flashcard mode
  useEffect(() => {
    if (mode !== "flashcard" || isFinished) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        handleToggleFlip();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, isFinished, handleToggleFlip]);

  const progressPercent = Math.round(((currentIndex + 1) / totalWords) * 100);

  if (isFinished) {
    const scorePercent =
      mode === "quiz"
        ? Math.round((correctCount / totalWords) * 100)
        : Math.round((masteredIds.length / totalWords) * 100);

    return (
      <div className="max-w-2xl mx-auto py-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-[#F59E0B] border-b-4 border-[#D97706] mx-auto flex items-center justify-center shadow-md">
            <Trophy className="w-8 h-8 text-white" />
          </div>

          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#DCFCE7] dark:bg-emerald-500/15 text-[#15803D] dark:text-[#86EFAC] border border-[#86EFAC]">
              {mode === "quiz"
                ? isEn
                  ? "Vocabulary Quiz Completed"
                  : "Hoàn thành Quiz từ vựng"
                : isEn
                ? "Flashcard Deck Completed"
                : "Hoàn thành bộ Flashcard"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] dark:text-white mt-2">
              {isEn ? deck.titleEn : deck.titleVi}
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-[#FFFDF7] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
              <div className="text-xs font-bold text-[#57534E] dark:text-slate-400">
                {mode === "quiz" ? (isEn ? "Score" : "Điểm số") : isEn ? "Mastered" : "Đã thuộc"}
              </div>
              <div className="text-2xl font-black text-[#16A34A] dark:text-[#4ADE80] font-mono mt-1">
                {scorePercent}%
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFDF7] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
              <div className="text-xs font-bold text-[#57534E] dark:text-slate-400">
                {isEn ? "Known Words" : "Từ ghi nhớ"}
              </div>
              <div className="text-2xl font-black text-[#0EA5E9] dark:text-[#38BDF8] font-mono mt-1">
                {masteredIds.length}/{totalWords}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFDF7] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
              <div className="text-xs font-bold text-[#57534E] dark:text-slate-400">
                {isEn ? "To Review" : "Cần ôn thêm"}
              </div>
              <div className="text-2xl font-black text-[#D97706] dark:text-[#FBBF24] font-mono mt-1">
                {reviewIds.length}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleSwitchMode(mode === "flashcard" ? "quiz" : "flashcard")}
              className="cursor-pointer w-full sm:w-auto px-5 py-3 rounded-xl btn-gamified-sky font-extrabold text-sm flex items-center justify-center gap-2 min-h-[44px]"
            >
              {mode === "flashcard" ? <Sparkles className="w-4 h-4" /> : <Layers className="w-4 h-4" />}
              <span>
                {mode === "flashcard"
                  ? isEn
                    ? "Test with Quick Quiz"
                    : "Kiểm tra bằng Quiz nhanh"
                  : isEn
                  ? "Review Flashcards"
                  : "Ôn lại Flashcard"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleSwitchMode(mode)}
              className="cursor-pointer w-full sm:w-auto px-5 py-3 rounded-xl bg-[#F7F4EC] dark:bg-[#223039] hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-[#1C1917] dark:text-white font-bold text-sm flex items-center justify-center gap-2 min-h-[44px]"
            >
              <RotateCcw className="w-4 h-4 text-[#16A34A]" />
              <span>{isEn ? "Practice Again" : "Học lại bộ này"}</span>
            </button>

            <button
              type="button"
              onClick={onExit}
              className="cursor-pointer w-full sm:w-auto px-5 py-3 rounded-xl btn-gamified-green font-extrabold text-sm flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>{isEn ? "Back to Decks" : "Chọn bộ khác"}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-4 space-y-5">
      {/* Top Session Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="cursor-pointer flex items-center gap-1.5 text-xs font-bold text-[#57534E] dark:text-slate-400 hover:text-[#1C1917] dark:hover:text-white px-3 py-2 rounded-xl hover:bg-[#F7F4EC] dark:hover:bg-[#223039] border-2 border-transparent hover:border-[#E7E2D7] dark:hover:border-[#2C3D48] transition-colors"
        >
          <X className="w-4 h-4" />
          <span>{isEn ? "Exit" : "Thoát"}</span>
        </button>

        {/* Progress Bar */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-extrabold text-[#1C1917] dark:text-white tabular-nums">
            {currentIndex + 1}/{totalWords}
          </span>
          <div className="w-32 sm:w-44 h-3 rounded-full bg-[#EFEADE] dark:bg-[#223039] overflow-hidden border border-[#E7E2D7] dark:border-[#2C3D48]">
            <div
              className="h-full bg-[#0EA5E9] dark:bg-[#38BDF8] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center bg-[#F7F4EC] dark:bg-[#223039] p-1 rounded-xl border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-xs">
          <button
            type="button"
            onClick={() => handleSwitchMode("flashcard")}
            className={`cursor-pointer px-3 py-1 rounded-lg font-extrabold flex items-center gap-1 transition-all ${
              mode === "flashcard"
                ? "bg-[#0EA5E9] text-white"
                : "text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917]"
            }`}
          >
            <Layers className="w-3 h-3" />
            <span>Flashcard</span>
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode("quiz")}
            className={`cursor-pointer px-3 py-1 rounded-lg font-extrabold flex items-center gap-1 transition-all ${
              mode === "quiz"
                ? "bg-[#16A34A] text-white"
                : "text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917]"
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>Quiz</span>
          </button>
        </div>
      </div>

      {/* MODE 1: FLASHCARD (3D Physical Flip) */}
      {mode === "flashcard" && currentWord && (
        <div className="space-y-4">
          <div
            key={currentWord.id}
            role="button"
            tabIndex={0}
            onClick={handleToggleFlip}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleToggleFlip();
              }
            }}
            className="flashcard-scene flashcard-enter cursor-pointer select-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#DC2626]/35 rounded-3xl"
            aria-label={isEn ? "Flip flashcard" : "Lật thẻ từ vựng"}
          >
            <div
              className={`flashcard-inner ${isFlipped ? "is-flipped" : ""} ${
                hasFlippedCurrent ? "has-flipped-once" : ""
              }`}
            >
              {/* FRONT FACE */}
              <div
                aria-hidden={isFlipped}
                className={`flashcard-face flashcard-face-front glass-panel rounded-3xl p-6 sm:p-10 min-h-[360px] flex flex-col justify-between hover:border-[#60A5FA] transition-colors ${
                  isFlipped ? "pointer-events-none" : ""
                }`}
              >
                {/* Card Header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-[#DBEAFE] dark:bg-blue-500/20 text-[#B91C1C] dark:text-[#93C5FD] border border-[#BFDBFE]">
                      {currentWord.level}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#F0F4FC] dark:bg-[#1F2A40] text-[#525D73] dark:text-[#94A3B8] border border-[#DCE5F5] dark:border-[#2B3A57]">
                      {currentWord.partOfSpeech}
                    </span>
                    {currentWord.hanViet && currentWord.hanViet !== "—" && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FCD34D] border border-[#FDE68A]">
                        Hán-Việt: {currentWord.hanViet}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    tabIndex={isFlipped ? -1 : 0}
                    onClick={(e) => {
                      e.stopPropagation();
                      speakWord(currentWord.word);
                    }}
                    className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#DCFCE7] dark:bg-emerald-500/20 text-[#15803D] dark:text-[#86EFAC] border border-[#86EFAC] dark:border-emerald-400/30 text-xs font-extrabold hover:brightness-95"
                    title={isEn ? "Listen pronunciation" : "Nghe phát âm"}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{isEn ? "Listen" : "Phát âm"}</span>
                  </button>
                </div>

                {/* Front Center Content */}
                <div className="my-auto py-8 text-center space-y-2.5">
                  <h3 className="font-zh text-3xl sm:text-5xl font-black text-[#171923] dark:text-white tracking-tight">
                    {currentWord.word}
                  </h3>
                  <p className="font-zh text-sm sm:text-base text-[#DC2626] dark:text-[#60A5FA] font-bold">
                    {currentWord.pinyin}
                  </p>
                  <p className="text-sm sm:text-base font-mono text-[#0284C7] dark:text-[#38BDF8] font-semibold">
                    {currentWord.hanViet}
                  </p>
                  <p className="font-zh text-sm sm:text-base text-[#525D73] dark:text-slate-300 max-w-xl mx-auto pt-2">
                    “{currentWord.exampleZh}”
                  </p>
                </div>

                {/* Front Flip Hint */}
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#78716C] dark:text-slate-400 pt-2">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>
                    {isEn
                      ? "Click card or press Space to reveal meaning"
                      : "Bấm thẻ hoặc phím Space để lật xem nghĩa"}
                  </span>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                aria-hidden={!isFlipped}
                className={`flashcard-face flashcard-face-back glass-panel rounded-3xl p-6 sm:p-10 min-h-[360px] flex flex-col justify-between border-[#86EFAC] dark:border-emerald-400/40 ${
                  !isFlipped ? "pointer-events-none" : ""
                }`}
              >
                {/* Back Header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-[#DBEAFE] dark:bg-blue-500/20 text-[#B91C1C] dark:text-[#93C5FD] border border-[#BFDBFE]">
                      {currentWord.level}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#F0F4FC] dark:bg-[#1F2A40] text-[#525D73] dark:text-[#94A3B8] border border-[#DCE5F5] dark:border-[#2B3A57]">
                      {currentWord.partOfSpeech}
                    </span>
                    {currentWord.hanViet && currentWord.hanViet !== "—" && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FCD34D] border border-[#FDE68A]">
                        Hán-Việt: {currentWord.hanViet}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    tabIndex={isFlipped ? 0 : -1}
                    onClick={(e) => {
                      e.stopPropagation();
                      speakWord(currentWord.word);
                    }}
                    className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#DCFCE7] dark:bg-emerald-500/20 text-[#15803D] dark:text-[#86EFAC] border border-[#86EFAC] dark:border-emerald-400/30 text-xs font-extrabold hover:brightness-95"
                    title={isEn ? "Listen pronunciation" : "Nghe phát âm"}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{isEn ? "Listen" : "Phát âm"}</span>
                  </button>
                </div>

                {/* Back Center Content: Bold Big Answer + Context Example */}
                <div className="my-auto py-4 space-y-3.5 text-left">
                  <div className="px-5 py-5 rounded-2xl bg-[#F0FDF4] dark:bg-emerald-500/15 border-2 border-[#86EFAC] dark:border-emerald-400/35 text-center space-y-1.5">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#15803D] dark:text-[#86EFAC]">
                      {isEn ? "Meaning" : "Nghĩa tiếng Việt"}
                    </div>
                    <p className="text-2xl sm:text-3xl font-black text-[#14532D] dark:text-white tracking-tight leading-snug">
                      {isEn ? currentWord.meaningEn : currentWord.meaningVi}
                    </p>
                    {!isEn && (
                      <p className="text-xs font-semibold text-[#57534E] dark:text-slate-300">
                        EN: {currentWord.meaningEn}
                      </p>
                    )}
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FFFDF7] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                        {isEn ? "Example in Context" : "Ví dụ ngữ cảnh"}
                      </span>
                      <button
                        type="button"
                        tabIndex={isFlipped ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation();
                          speakWord(currentWord.exampleZh);
                        }}
                        className="cursor-pointer p-1.5 rounded-lg bg-[#E0F2FE] dark:bg-sky-500/20 text-[#0284C7] dark:text-[#38BDF8]"
                        aria-label="Listen example"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="font-zh text-sm font-bold text-[#171923] dark:text-white">
                      “{currentWord.exampleZh}”
                    </p>
                    <p className="font-zh text-xs text-[#DC2626] dark:text-[#60A5FA]">
                      {currentWord.examplePinyin}
                    </p>
                    <p className="text-xs text-[#525D73] dark:text-slate-300">
                      {currentWord.exampleVi}
                    </p>
                  </div>

                  <div className="flex items-start gap-2 text-xs bg-[#FEF9E7] dark:bg-amber-500/15 border border-[#FDE68A] dark:border-amber-400/30 p-3 rounded-xl text-[#92400E] dark:text-[#FCD34D]">
                    <Lightbulb className="w-4 h-4 shrink-0 text-[#F59E0B] mt-0.5" />
                    <span className="font-semibold">
                      {isEn ? currentWord.tipEn : currentWord.tipVi}
                    </span>
                  </div>
                </div>

                {/* Back Flip Hint */}
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#78716C] dark:text-slate-400 pt-2">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>
                    {isEn
                      ? "Click card or press Space to view front"
                      : "Bấm thẻ hoặc phím Space để xem mặt trước"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Flashcard Controls */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleFlashcardDecision(false)}
              className="cursor-pointer py-3.5 px-4 rounded-2xl btn-gamified-amber font-extrabold text-sm flex items-center justify-center gap-2 min-h-[50px]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{isEn ? "Review Again" : "Cần ôn lại"}</span>
            </button>

            <button
              type="button"
              onClick={() => handleFlashcardDecision(true)}
              className="cursor-pointer py-3.5 px-4 rounded-2xl btn-gamified-green font-extrabold text-sm flex items-center justify-center gap-2 min-h-[50px]"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isEn ? "I Know This!" : "Đã thuộc từ này!"}</span>
            </button>
          </div>
        </div>
      )}

      {/* MODE 2: QUICK QUIZ */}
      {mode === "quiz" && currentWord && (
        <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-3">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-[#E0F2FE] dark:bg-sky-500/20 text-[#0369A1] dark:text-[#7DD3FC] border border-[#BAE6FD]">
              {isEn ? "Choose the matching meaning" : "Chọn nghĩa đúng của từ / cụm từ sau"}
            </span>
            <h3 className="font-zh text-3xl sm:text-4xl font-black text-[#171923] dark:text-white">
              {currentWord.word}
            </h3>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <span className="font-zh text-sm text-[#DC2626] dark:text-[#60A5FA] font-bold">
                {currentWord.pinyin}
              </span>
              <span className="text-xs font-mono text-[#0284C7] dark:text-[#38BDF8] font-semibold">
                ({currentWord.hanViet})
              </span>
              <button
                type="button"
                onClick={() => speakWord(currentWord.word)}
                className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#DBEAFE] dark:bg-blue-500/20 text-[#B91C1C] dark:text-[#93C5FD] text-xs font-bold"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{isEn ? "Listen" : "Nghe"}</span>
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {quizOptions.map((option, idx) => {
              const isSelected = selectedOptionId === option.id;
              const isCorrectOption = option.id === currentWord.id;
              const showFeedback = selectedOptionId !== null;

              let btnClass =
                "bg-[#FFFDF7] dark:bg-[#223039] border-[#E7E2D7] dark:border-[#2C3D48] text-[#1C1917] dark:text-[#F8FAFC] hover:border-[#0EA5E9]";

              if (showFeedback) {
                if (isCorrectOption) {
                  btnClass =
                    "bg-[#DCFCE7] dark:bg-emerald-500/20 border-[#16A34A] text-[#14532D] dark:text-[#86EFAC]";
                } else if (isSelected && !isCorrectOption) {
                  btnClass =
                    "bg-rose-50 dark:bg-rose-500/20 border-rose-500 text-rose-800 dark:text-rose-200";
                } else {
                  btnClass =
                    "bg-[#FFFDF7] dark:bg-[#223039] border-[#E7E2D7] dark:border-[#2C3D48] opacity-60 text-[#57534E] dark:text-slate-400";
                }
              }

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={showFeedback}
                  onClick={() => handleSelectQuizOption(option.id)}
                  className={`cursor-pointer text-left p-4 rounded-2xl border-2 font-bold text-sm transition-all flex items-start gap-3 min-h-[64px] disabled:cursor-default ${btnClass}`}
                >
                  <span className="w-6 h-6 rounded-lg bg-black/5 dark:bg-white/10 flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="leading-snug">{option.label}</span>
                </button>
              );
            })}
          </div>

          {selectedOptionId && (
            <div className="space-y-4 pt-2 border-t-2 border-[#E7E2D7] dark:border-[#2C3D48]">
              <div
                className={`p-4 rounded-2xl border-2 flex items-start gap-3 text-xs sm:text-sm ${
                  selectedOptionId === currentWord.id
                    ? "bg-[#F0FDF4] dark:bg-emerald-500/15 border-[#86EFAC] text-[#14532D] dark:text-emerald-200"
                    : "bg-rose-50 dark:bg-rose-500/15 border-rose-300 text-rose-900 dark:text-rose-200"
                }`}
              >
                {selectedOptionId === currentWord.id ? (
                  <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <div className="font-extrabold">
                    {selectedOptionId === currentWord.id
                      ? isEn
                        ? "Spot on!"
                        : "Chính xác!"
                      : isEn
                      ? "Not quite — remember this example:"
                      : "Chưa đúng rồi — ghi nhớ qua ví dụ này nhé:"}
                  </div>
                  <p className="font-zh font-semibold">“{currentWord.exampleZh}”</p>
                  <p className="font-zh text-xs opacity-85">{currentWord.examplePinyin}</p>
                  <p className="opacity-90">{currentWord.exampleVi}</p>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextQuizQuestion}
                  className="cursor-pointer px-6 py-3 rounded-xl btn-gamified-green font-extrabold text-sm flex items-center gap-2 min-h-[44px]"
                >
                  <span>
                    {currentIndex + 1 < totalWords
                      ? isEn
                        ? "Next Word"
                        : "Từ tiếp theo"
                      : isEn
                      ? "Finish Quiz"
                      : "Xem kết quả"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
