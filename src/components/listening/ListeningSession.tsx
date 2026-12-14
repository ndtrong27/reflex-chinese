"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import confetti from "canvas-confetti";
import { ListeningDeck } from "@/types/skills";
import { useLanguage } from "@/context/LanguageContext";
import {
  stopChineseSpeech,
  normalizeChineseForComparison,
} from "@/lib/speech";
import { useSmartVoices, speakWithSmartVoice } from "@/lib/tts";
import { VoicePickerBar } from "@/components/listening/VoicePickerBar";
import {
  X,
  Play,
  Square,
  Volume2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  Headphones,
  Lightbulb,
  PenLine,
} from "lucide-react";

interface ListeningSessionProps {
  deck: ListeningDeck;
  onComplete: (result: {
    deckId: string;
    scorePercent: number;
    answeredCount: number;
  }) => void;
  onExit: () => void;
}

type PlaybackSpeed = 0.75 | 1 | 1.15;

function normalizeText(value: string): string {
  return normalizeChineseForComparison(value);
}

export const ListeningSession: React.FC<ListeningSessionProps> = ({
  deck,
  onComplete,
  onExit,
}) => {
  const { language } = useLanguage();
  const isEn = language === "en";

  const [speed, setSpeed] = useState<PlaybackSpeed>(1);
  const [isPlayingDialogue, setIsPlayingDialogue] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);

  const {
    voices,
    filteredVoices,
    prefs,
    updatePrefs,
    activePrimaryVoice,
  } = useSmartVoices();

  const speakerSlotMap = useMemo(() => {
    const map = new Map<string, 0 | 1>();
    let nextSlot: 0 | 1 = 0;
    for (const line of deck.dialogue) {
      if (!map.has(line.speaker)) {
        map.set(line.speaker, nextSlot);
        nextSlot = nextSlot === 0 ? 1 : 0;
      }
    }
    return map;
  }, [deck.dialogue]);

  // Combined tasks: first comprehension questions, then dictation items
  const totalComp = deck.comprehensionQuestions.length;
  const totalDict = deck.dictationItems.length;
  const totalTasks = totalComp + totalDict;

  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [dictationInput, setDictationInput] = useState("");
  const [dictationChecked, setDictationChecked] = useState<null | boolean>(null);
  const [showDictationHint, setShowDictationHint] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const playCancelRef = useRef(false);

  const stopSpeech = useCallback(() => {
    playCancelRef.current = true;
    stopChineseSpeech();
    setIsPlayingDialogue(false);
    setActiveLineIdx(null);
  }, []);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [stopSpeech]);

  const speakSingleLine = useCallback(
    (text: string, pitch = 1, speakerSlot: 0 | 1 = 0) => {
      stopSpeech();
      playCancelRef.current = false;
      speakWithSmartVoice(text, {
        rate: speed,
        pitch: pitch === 1 ? undefined : pitch,
        speakerSlot,
        prefsOverride: prefs,
        voicesOverride: voices,
      });
    },
    [speed, stopSpeech, prefs, voices]
  );

  const playFullDialogue = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isPlayingDialogue) {
      stopSpeech();
      return;
    }

    stopSpeech();
    playCancelRef.current = false;
    setIsPlayingDialogue(true);

    const playNextLine = (idx: number) => {
      if (playCancelRef.current || idx >= deck.dialogue.length) {
        setIsPlayingDialogue(false);
        setActiveLineIdx(null);
        return;
      }

      const line = deck.dialogue[idx];
      const speakerSlot = speakerSlotMap.get(line.speaker) ?? ((idx % 2) as 0 | 1);
      setActiveLineIdx(idx);

      speakWithSmartVoice(line.textZh, {
        rate: speed,
        speakerSlot,
        prefsOverride: prefs,
        voicesOverride: voices,
        onEnd: () => {
          if (!playCancelRef.current) {
            setTimeout(() => playNextLine(idx + 1), 280);
          }
        },
        onError: () => {
          setIsPlayingDialogue(false);
          setActiveLineIdx(null);
        },
      });
    };

    playNextLine(0);
  }, [deck.dialogue, isPlayingDialogue, speed, stopSpeech, speakerSlotMap, prefs, voices]);

  const isComprehensionPhase = stepIndex < totalComp;
  const currentComp = isComprehensionPhase
    ? deck.comprehensionQuestions[stepIndex]
    : null;
  const currentDict = !isComprehensionPhase
    ? deck.dictationItems[stepIndex - totalComp]
    : null;

  const handleSelectCompOption = (optionId: string) => {
    if (selectedOption || !currentComp) return;
    setSelectedOption(optionId);
    if (optionId === currentComp.correctOptionId) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleCheckDictation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentDict || dictationChecked !== null || !dictationInput.trim()) return;
    const normalizedInput = normalizeText(dictationInput);
    const validCandidates = [
      currentDict.missingPhrase,
      currentDict.missingPinyin,
      ...(currentDict.acceptedAnswers || []),
    ].map(normalizeText);
    const isMatch = validCandidates.includes(normalizedInput);
    setDictationChecked(isMatch);
    if (isMatch) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNextStep = () => {
    stopSpeech();
    if (stepIndex + 1 < totalTasks) {
      setStepIndex((prev) => prev + 1);
      setSelectedOption(null);
      setDictationInput("");
      setDictationChecked(null);
      setShowDictationHint(false);
    } else {
      const scorePercent = Math.round((correctCount / totalTasks) * 100);
      setIsFinished(true);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#DC2626", "#F59E0B", "#FDE047", "#0F766E", "#FCA5A5"],
        });
      } catch {
        // Ignore
      }
      onComplete({
        deckId: deck.id,
        scorePercent,
        answeredCount: totalTasks,
      });
    }
  };

  const handleRestart = () => {
    stopSpeech();
    setStepIndex(0);
    setSelectedOption(null);
    setDictationInput("");
    setDictationChecked(null);
    setShowDictationHint(false);
    setCorrectCount(0);
    setIsFinished(false);
  };

  const progressPercent = Math.round(((stepIndex + 1) / totalTasks) * 100);

  if (isFinished) {
    const scorePercent = Math.round((correctCount / totalTasks) * 100);
    return (
      <div className="max-w-2xl mx-auto py-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-[#F59E0B] border-b-4 border-[#D97706] mx-auto flex items-center justify-center shadow-md">
            <Trophy className="w-8 h-8 text-white" />
          </div>

          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FCD34D] border border-[#FDE68A]">
              {isEn ? "Listening Practice Completed" : "Hoàn thành bài Luyện Nghe"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] dark:text-white mt-2">
              {isEn ? deck.titleEn : deck.titleVi}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-[#FFFDF7] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
              <div className="text-xs font-bold text-[#57534E] dark:text-slate-400">
                {isEn ? "Accuracy Score" : "Độ chính xác"}
              </div>
              <div className="text-3xl font-black text-[#16A34A] dark:text-[#4ADE80] font-mono mt-1">
                {scorePercent}%
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFDF7] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
              <div className="text-xs font-bold text-[#57534E] dark:text-slate-400">
                {isEn ? "Correct Answers" : "Câu trả lời đúng"}
              </div>
              <div className="text-3xl font-black text-[#D97706] dark:text-[#FBBF24] font-mono mt-1">
                {correctCount}/{totalTasks}
              </div>
            </div>
          </div>

          <div className="text-left p-4 rounded-2xl bg-[#FFFDF7] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] space-y-2">
            <div className="text-xs font-extrabold text-[#16A34A] dark:text-[#4ADE80] uppercase tracking-wider">
              {isEn ? "Full Dialogue Recap" : "Tóm tắt hội thoại đã nghe"}
            </div>
            {deck.dialogue.map((line, i) => (
              <div key={i} className="text-xs space-y-0.5 pb-2 border-b last:border-b-0 border-[#E7E2D7] dark:border-[#2C3D48]">
                <span className="font-extrabold text-[#171923] dark:text-white">{line.speaker}: </span>
                <span className="font-zh text-[#334155] dark:text-slate-200">{line.textZh}</span>
                <p className="font-zh text-[11px] text-[#DC2626] dark:text-[#60A5FA]">{line.pinyin}</p>
                <p className="text-[#64748B] dark:text-slate-400 italic">{line.textVi}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleRestart}
              className="cursor-pointer w-full sm:w-auto px-5 py-3 rounded-xl bg-[#F7F4EC] dark:bg-[#223039] hover:bg-[#EFEADE] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-[#1C1917] dark:text-white font-bold text-sm flex items-center justify-center gap-2 min-h-[44px]"
            >
              <RotateCcw className="w-4 h-4 text-[#F59E0B]" />
              <span>{isEn ? "Listen Again" : "Nghe & làm lại"}</span>
            </button>
            <button
              type="button"
              onClick={onExit}
              className="cursor-pointer w-full sm:w-auto px-6 py-3 rounded-xl btn-gamified-green font-extrabold text-sm flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>{isEn ? "Choose Another Track" : "Chọn bài nghe khác"}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-4 space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            stopSpeech();
            onExit();
          }}
          className="cursor-pointer flex items-center gap-1.5 text-xs font-bold text-[#57534E] dark:text-slate-400 hover:text-[#1C1917] dark:hover:text-white px-3 py-2 rounded-xl hover:bg-[#F7F4EC] dark:hover:bg-[#223039] border-2 border-transparent hover:border-[#E7E2D7] dark:hover:border-[#2C3D48] transition-colors"
        >
          <X className="w-4 h-4" />
          <span>{isEn ? "Exit" : "Thoát"}</span>
        </button>

        {/* Progress */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-extrabold text-[#1C1917] dark:text-white tabular-nums">
            {isEn ? `Task ${stepIndex + 1}/${totalTasks}` : `Bài ${stepIndex + 1}/${totalTasks}`}
          </span>
          <div className="w-32 sm:w-44 h-3 rounded-full bg-[#EFEADE] dark:bg-[#223039] overflow-hidden border border-[#E7E2D7] dark:border-[#2C3D48]">
            <div
              className="h-full bg-[#F59E0B] dark:bg-[#FBBF24] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#E0F2FE] dark:bg-sky-500/20 text-[#0369A1] dark:text-[#7DD3FC] border border-[#BAE6FD]">
          {deck.level}
        </span>
      </div>

      {/* Audio Player Console */}
      <div className="glass-navy-card rounded-3xl p-5 sm:p-6 text-white space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={playFullDialogue}
              className="cursor-pointer w-14 h-14 rounded-2xl btn-gamified-amber flex items-center justify-center shrink-0 shadow-md"
              aria-label={isPlayingDialogue ? "Stop audio" : "Play dialogue"}
            >
              {isPlayingDialogue ? (
                <Square className="w-5 h-5 fill-[#1C1917] text-[#1C1917]" />
              ) : (
                <Play className="w-6 h-6 fill-[#1C1917] text-[#1C1917] ml-0.5" />
              )}
            </button>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FEF08A] flex items-center gap-1">
                <Headphones className="w-3.5 h-3.5" />
                <span>
                  {isPlayingDialogue && activeLineIdx !== null
                    ? `${isEn ? "Speaking" : "Đang đọc"}: ${deck.dialogue[activeLineIdx]?.speaker}`
                    : isEn
                    ? "Press Play to listen to the dialogue"
                    : "Bấm Phát để nghe toàn bộ hội thoại"}
                </span>
              </span>
              <h3 className="text-lg font-extrabold text-white leading-snug">
                {isEn ? deck.titleEn : deck.titleVi}
              </h3>
            </div>
          </div>

          {/* Speed Pills */}
          <div className="flex items-center gap-1.5 bg-black/20 p-1 rounded-xl border border-white/20 self-start sm:self-center">
            {([0.75, 1, 1.15] as PlaybackSpeed[]).map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => {
                  stopSpeech();
                  setSpeed(rate);
                }}
                className={`cursor-pointer px-2.5 py-1 rounded-lg text-xs font-extrabold transition-all tabular-nums ${
                  speed === rate
                    ? "bg-[#FEF08A] text-[#1C1917]"
                    : "text-emerald-50 hover:bg-white/10"
                }`}
              >
                {rate}x
              </button>
            ))}
          </div>
        </div>

        {/* Smart Voice Picker */}
        <VoicePickerBar
          voices={voices}
          filteredVoices={filteredVoices}
          prefs={prefs}
          activePrimaryVoice={activePrimaryVoice}
          playbackRate={speed}
          onUpdatePrefs={updatePrefs}
          onBeforeAudio={stopSpeech}
        />

        {/* Transcript Toggle */}
        <div className="pt-2 border-t border-white/20 flex items-center justify-between gap-2">
          <span className="text-xs text-emerald-50 font-medium">
            {deck.dialogue.length} {isEn ? "turns in conversation" : "lượt hội thoại"}
          </span>
          <button
            type="button"
            onClick={() => setShowTranscript((prev) => !prev)}
            className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-extrabold text-white transition-colors"
          >
            {showTranscript ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>
              {showTranscript
                ? isEn
                  ? "Hide Transcript"
                  : "Ẩn Transcript"
                : isEn
                ? "Show Transcript (EN/VI)"
                : "Hiện Transcript & Dịch"}
            </span>
          </button>
        </div>

        {showTranscript && (
          <div className="space-y-2 bg-black/25 rounded-2xl p-4 border border-white/15">
            {deck.dialogue.map((line, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-xl transition-colors flex items-start justify-between gap-2 ${
                  activeLineIdx === idx ? "bg-white/20" : "hover:bg-white/10"
                }`}
              >
                <div className="text-xs space-y-0.5">
                  <span className="font-extrabold text-[#FEF08A]">{line.speaker}: </span>
                  <span className="font-zh text-white font-semibold">{line.textZh}</span>
                  <p className="font-zh text-blue-100/90 text-[11px]">{line.pinyin}</p>
                  <p className="text-white/80 italic">{line.textVi}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakSingleLine(line.textZh, line.pitch)}
                  className="cursor-pointer p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-[#FEF08A] shrink-0"
                  title={isEn ? "Replay line" : "Nghe lại câu này"}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PHASE A: COMPREHENSION QUESTION */}
      {isComprehensionPhase && currentComp && (
        <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-5">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FCD34D] border border-[#FDE68A] text-xs font-extrabold">
              <Headphones className="w-3.5 h-3.5 text-[#D97706]" />
              <span>
                {isEn
                  ? `Part 1 · Listening Comprehension (${stepIndex + 1}/${totalComp})`
                  : `Phần 1 · Nghe hiểu nội dung (${stepIndex + 1}/${totalComp})`}
              </span>
            </span>
            <h4 className="font-zh text-lg sm:text-xl font-extrabold text-[#171923] dark:text-white pt-1">
              {currentComp.questionZh}
            </h4>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-slate-400 font-medium">
              {isEn ? currentComp.questionEn : currentComp.questionVi}
            </p>
          </div>

          <div className="space-y-2.5">
            {currentComp.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              const isCorrect = opt.id === currentComp.correctOptionId;
              const revealed = selectedOption !== null;

              let optClass =
                "bg-[#FFFDF7] dark:bg-[#223039] border-[#E7E2D7] dark:border-[#2C3D48] text-[#1C1917] dark:text-[#F8FAFC] hover:border-[#F59E0B]";

              if (revealed) {
                if (isCorrect) {
                  optClass =
                    "bg-[#DCFCE7] dark:bg-emerald-500/20 border-[#16A34A] text-[#14532D] dark:text-[#86EFAC]";
                } else if (isSelected && !isCorrect) {
                  optClass =
                    "bg-rose-50 dark:bg-rose-500/20 border-rose-500 text-rose-800 dark:text-rose-200";
                } else {
                  optClass =
                    "bg-[#FFFDF7] dark:bg-[#223039] border-[#E7E2D7] dark:border-[#2C3D48] opacity-60";
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={revealed}
                  onClick={() => handleSelectCompOption(opt.id)}
                  className={`cursor-pointer w-full text-left p-4 rounded-2xl border-2 font-bold text-sm transition-all flex items-center gap-3 disabled:cursor-default ${optClass}`}
                >
                  <span className="w-7 h-7 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center text-xs font-black uppercase shrink-0">
                    {opt.id}
                  </span>
                  <div className="space-y-0.5">
                    <span className="font-zh block">{opt.textZh}</span>
                    {opt.textVi && !isEn && (
                      <span className="text-xs font-medium opacity-75 block">{opt.textVi}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {selectedOption && (
            <div className="space-y-4 pt-2 border-t-2 border-[#E7E2D7] dark:border-[#2C3D48]">
              <div
                className={`p-4 rounded-2xl border-2 flex items-start gap-3 text-xs sm:text-sm ${
                  selectedOption === currentComp.correctOptionId
                    ? "bg-[#F0FDF4] dark:bg-emerald-500/15 border-[#86EFAC] text-[#14532D] dark:text-emerald-200"
                    : "bg-rose-50 dark:bg-rose-500/15 border-rose-300 text-rose-900 dark:text-rose-200"
                }`}
              >
                {selectedOption === currentComp.correctOptionId ? (
                  <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
                <p className="font-semibold leading-relaxed">
                  {isEn ? currentComp.explanationEn : currentComp.explanationVi}
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="cursor-pointer px-6 py-3 rounded-xl btn-gamified-green font-extrabold text-sm flex items-center gap-2 min-h-[44px]"
                >
                  <span>
                    {stepIndex + 1 === totalComp
                      ? isEn
                        ? "Continue to Dictation"
                        : "Sang phần Nghe điền từ"
                      : isEn
                      ? "Next Question"
                      : "Câu tiếp theo"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* PHASE B: DICTATION (FILL IN THE BLANK) */}
      {!isComprehensionPhase && currentDict && (
        <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] dark:bg-emerald-500/20 text-[#15803D] dark:text-[#86EFAC] border border-[#86EFAC] text-xs font-extrabold">
              <PenLine className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>
                {isEn
                  ? `Part 2 · Active Dictation (${stepIndex - totalComp + 1}/${totalDict})`
                  : `Phần 2 · Nghe & Điền từ khóa (${stepIndex - totalComp + 1}/${totalDict})`}
              </span>
            </span>

            <button
              type="button"
              onClick={() => speakSingleLine(currentDict.fullSentenceZh)}
              className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl btn-gamified-amber text-xs font-extrabold"
            >
              <Volume2 className="w-4 h-4" />
              <span>{isEn ? "Play Sentence" : "Nghe riêng câu này"}</span>
            </button>
          </div>

          <div className="font-zh p-5 rounded-2xl bg-[#F8FAFF] dark:bg-[#1F2A40] border-2 border-[#DCE5F5] dark:border-[#2B3A57] text-base sm:text-lg font-bold text-[#171923] dark:text-white leading-relaxed">
            <span>{currentDict.sentenceBeforeBlank}</span>
            <span className="inline-block mx-1 px-3 py-0.5 rounded-lg bg-[#FEF3C7] dark:bg-amber-500/20 border-2 border-dashed border-[#F59E0B] text-[#92400E] dark:text-[#FCD34D]">
              {dictationChecked !== null ? currentDict.missingPhrase : "＿＿＿＿"}
            </span>
            <span>{currentDict.sentenceAfterBlank}</span>
          </div>

          <form onSubmit={handleCheckDictation} className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={dictationInput}
                disabled={dictationChecked !== null}
                onChange={(e) => setDictationInput(e.target.value)}
                placeholder={
                  isEn
                    ? "Type the exact word or phrase you heard..."
                    : "Gõ từ hoặc cụm từ bạn nghe được..."
                }
                className="flex-1 bg-white dark:bg-[#11181C] border-2 border-[#E7E2D7] dark:border-[#2C3D48] focus:border-[#16A34A] focus:outline-none focus:ring-4 focus:ring-[#16A34A]/15 rounded-2xl px-4 py-3 text-sm sm:text-base font-bold text-[#1C1917] dark:text-white"
              />
              {dictationChecked === null && (
                <button
                  type="submit"
                  disabled={!dictationInput.trim()}
                  className="cursor-pointer px-6 py-3 rounded-2xl btn-gamified-green font-extrabold text-sm disabled:opacity-40 min-h-[48px]"
                >
                  {isEn ? "Check Answer" : "Kiểm tra"}
                </button>
              )}
            </div>

            {dictationChecked === null && (
              <div className="flex items-center justify-between text-xs">
                {!showDictationHint ? (
                  <button
                    type="button"
                    onClick={() => setShowDictationHint(true)}
                    className="cursor-pointer inline-flex items-center gap-1 font-bold text-[#57534E] hover:text-[#D97706]"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>{isEn ? "Show first-letter hint" : "Xem gợi ý chữ cái đầu"}</span>
                  </button>
                ) : (
                  <span className="font-zh font-bold text-[#92400E] dark:text-[#FCD34D] bg-[#FEF3C7] dark:bg-amber-500/20 px-2.5 py-1 rounded-lg">
                    {isEn ? "Hint: " : "Gợi ý: "}
                    {currentDict.missingPhrase.slice(0, 1)}… {currentDict.missingPinyin} ({currentDict.missingPinyin})
                  </span>
                )}
              </div>
            )}
          </form>

          {dictationChecked !== null && (
            <div className="space-y-4 pt-2 border-t-2 border-[#E7E2D7] dark:border-[#2C3D48]">
              <div
                className={`p-4 rounded-2xl border-2 space-y-2 text-xs sm:text-sm ${
                  dictationChecked
                    ? "bg-[#F0FDF4] dark:bg-emerald-500/15 border-[#86EFAC] text-[#14532D] dark:text-emerald-200"
                    : "bg-rose-50 dark:bg-rose-500/15 border-rose-300 text-rose-900 dark:text-rose-200"
                }`}
              >
                <div className="flex items-center gap-2 font-extrabold">
                  {dictationChecked ? (
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-600" />
                  )}
                  <span>
                    {dictationChecked
                      ? isEn
                        ? "Great ear! Exact match."
                        : "Tuyệt vời! Bạn nghe rất chính xác."
                      : isEn
                      ? `Correct phrase: "${currentDict.missingPhrase}" ${currentDict.missingPinyin}`
                      : `Đáp án chuẩn: “${currentDict.missingPhrase}” ${currentDict.missingPinyin} (${currentDict.missingPinyin})`}
                  </span>
                </div>
                <p className="font-medium opacity-90">{currentDict.translationVi}</p>
                <div className="flex items-start gap-1.5 pt-1 text-xs">
                  <Lightbulb className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span className="font-semibold">
                    {isEn ? currentDict.pronunciationTipEn : currentDict.pronunciationTipVi}
                  </span>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="cursor-pointer px-6 py-3 rounded-xl btn-gamified-green font-extrabold text-sm flex items-center gap-2 min-h-[44px]"
                >
                  <span>
                    {stepIndex + 1 < totalTasks
                      ? isEn
                        ? "Next Sentence"
                        : "Câu tiếp theo"
                      : isEn
                      ? "Finish Listening"
                      : "Hoàn thành bài nghe"}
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
