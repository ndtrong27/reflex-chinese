"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { DrillTopic, QuestionResult, ReflexSpeedLevel, Scenario, HskLevel, SpeechLevel } from "@/types/drill";
import {
  Zap,
  Volume2,
  Clock,
  ArrowRight,
  Sparkles,
  AlertCircle,
  X,
  MessageSquare,
  HelpCircle,
  CheckCircle2,
  Target,
  Lightbulb,
  CornerDownLeft,
  GraduationCap,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  Mic,
  MicOff,
  Keyboard
} from "lucide-react";
import { AiFeedbackModal } from "@/components/AiFeedbackModal";
import { CelebrationModal } from "@/components/CelebrationModal";
import { AiFeedbackEntry } from "@/types/drill";
import { useLanguage } from "@/context/LanguageContext";
import { getScenarioIdealPhrase, getScenarioKeywords } from "@/lib/aiCoach";
import { useSpeechRecognition } from "@/lib/useSpeechRecognition";
import { speakChinese, stopChineseSpeech } from "@/lib/speech";

const SPEECH_LEVEL_META: Record<
  SpeechLevel,
  { labelVi: string; labelEn: string; classes: string }
> = {
  formal: {
    labelVi: "商务/正式 · Trang trọng công sở",
    labelEn: "Formal · 商务/正式",
    classes:
      "bg-[#DBEAFE] dark:bg-blue-500/20 text-[#B91C1C] dark:text-[#93C5FD] border-[#93C5FD] dark:border-blue-400/30",
  },
  polite: {
    labelVi: "礼貌 · Lịch sự thân thiện",
    labelEn: "Polite · 礼貌",
    classes:
      "bg-[#E0F2FE] dark:bg-sky-500/20 text-[#0369A1] dark:text-[#7DD3FC] border-[#BAE6FD] dark:border-sky-400/30",
  },
  casual: {
    labelVi: "口语 · Bạn bè thân thiết",
    labelEn: "Casual · 口语",
    classes:
      "bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FCD34D] border-[#FDE68A] dark:border-amber-400/30",
  },
};

interface DrillSessionProps {
  topic: DrillTopic;
  speedLevel: ReflexSpeedLevel;
  customSeconds?: number;
  targetLevel?: HskLevel;
  soundEnabled: boolean;
  onComplete: (results: QuestionResult[]) => void;
  onExit: () => void;
}

export const DrillSession: React.FC<DrillSessionProps> = ({
  topic,
  speedLevel,
  customSeconds = 8,
  targetLevel = "H3",
  soundEnabled,
  onComplete,
  onExit
}) => {
  const { language, t } = useLanguage();
  // Speed limits based on selected difficulty
  const timeLimit =
    speedLevel === "ninja"
      ? 6
      : speedLevel === "relaxed"
      ? 15
      : speedLevel === "custom"
      ? Math.max(3, Math.min(60, customSeconds))
      : 10;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [isAnswering, setIsAnswering] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentResult, setCurrentResult] = useState<QuestionResult | null>(null);
  const [sessionResults, setSessionResults] = useState<QuestionResult[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [feedbackRated, setFeedbackRated] = useState<"helpful" | "unhelpful" | null>(null);
  const [showCelebrationModal, setShowCelebrationModal] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [showAlternatives, setShowAlternatives] = useState(false);
  const [inputMode, setInputMode] = useState<"voice" | "text">("voice");
  const [showPronunciation, setShowPronunciation] = useState(true);
  const [showRomanization, setShowRomanization] = useState(targetLevel === "H1" || targetLevel === "H2");

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const inputRef = useRef<HTMLInputElement>(null);
  const isAnsweringRef = useRef(true);
  const usedVoiceRef = useRef(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedMode = localStorage.getItem("reflex_zh_input_mode") as "voice" | "text" | null;
      if (savedMode) setInputMode(savedMode);
      const savedPron = localStorage.getItem("reflex_zh_show_pron");
      if (savedPron !== null) setShowPronunciation(savedPron === "true");
      const savedRom = localStorage.getItem("reflex_zh_show_roman");
      if (savedRom !== null) setShowRomanization(savedRom === "true");
    }
  }, []);

  const handleTogglePronunciation = () => {
    setShowPronunciation((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("reflex_zh_show_pron", String(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const handleToggleRomanization = () => {
    setShowRomanization((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("reflex_zh_show_roman", String(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const handleInputModeChange = (mode: "voice" | "text") => {
    setInputMode(mode);
    if (typeof window !== "undefined") {
      localStorage.setItem("reflex_zh_input_mode", mode);
    }
  };

  const handleSpeechResult = useCallback((text: string) => {
    if (!isAnsweringRef.current) return;
    setUserAnswer(text);
    usedVoiceRef.current = true;
  }, []);

  const {
    isSupported: isSpeechSupported,
    isListening,
    startListening,
    stopListening,
    resetTranscript,
    error: speechError
  } = useSpeechRecognition({
    lang: "zh-CN",
    onResult: handleSpeechResult
  });

  const toggleListening = () => {
    if (!isAnswering) return;
    if (isListening) {
      stopListening();
    } else {
      usedVoiceRef.current = true;
      startListening();
    }
  };

  const currentScenario: Scenario = topic.scenarios[currentIndex];
  const totalScenarios = topic.scenarios.length;

  const handleThumbsUp = async () => {
    if (!currentResult || feedbackRated) return;
    setFeedbackRated("helpful");
    const feedbackEntry: AiFeedbackEntry = {
      id: `fb-${Date.now()}`,
      scenarioId: currentScenario.id,
      contextPrompt: currentScenario.contextZh,
      userAnswer: currentResult.userAnswer,
      aiScore: currentResult.score,
      aiLabel: currentResult.accuracyLabel,
      rating: "helpful",
      createdAt: new Date().toLocaleString("vi-VN")
    };
    try {
      await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedbackEntry)
      });
      if (typeof window !== "undefined") {
        const existing = JSON.parse(localStorage.getItem("reflex_zh_ai_feedback") || "[]");
        localStorage.setItem("reflex_zh_ai_feedback", JSON.stringify([feedbackEntry, ...existing]));
      }
    } catch {
      // Ignore
    }
  };

  // Web Audio subtle sound effects
  const playSound = useCallback((type: "tick" | "success" | "timeout") => {
    if (!soundEnabled || typeof window === "undefined") return;
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "tick") {
        osc.frequency.setValueAtTime(600, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.05);
      } else if (type === "success") {
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.exponentialRampToValueAtTime(659.25, audioCtx.currentTime + 0.15); // E5
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
      } else if (type === "timeout") {
        osc.frequency.setValueAtTime(300, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.25);
      }
    } catch {
      // AudioContext may be restricted before user gesture
    }
  }, [soundEnabled]);

  // Text to Speech playback (Chinese ko-KR)
  const speakText = useCallback((text: string, onEnd?: () => void) => {
    speakChinese(text, {
      rate: 0.95,
      onEnd,
      onError: onEnd,
    });
  }, []);

  // Process submission and get instant coaching
  const handleEvaluate = useCallback(async (answer: string, timedOut: boolean = false) => {
    if (!isAnsweringRef.current) return;
    isAnsweringRef.current = false;
    stopListening();
    setIsAnswering(false);
    setIsSubmitting(true);
    if (timerRef.current) clearInterval(timerRef.current);

    const elapsedSeconds = Math.min(
      timeLimit,
      Math.max(0.5, (Date.now() - startTimeRef.current) / 1000)
    );

    if (timedOut) {
      playSound("timeout");
    } else {
      playSound("success");
    }

    const currentInputMethod: "voice" | "text" = usedVoiceRef.current ? "voice" : "text";

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenario: currentScenario,
          userAnswer: answer,
          reactionTimeSeconds: elapsedSeconds,
          timeLimitSeconds: timeLimit,
          targetLevel
        })
      });

      if (!response.ok) throw new Error("API analysis failed");
      const data = await response.json();

      const result: QuestionResult = {
        scenarioId: currentScenario.id,
        scenario: currentScenario,
        userAnswer: answer,
        reactionTimeSeconds: elapsedSeconds,
        timeLimitSeconds: timeLimit,
        score: data.score,
        accuracyLabel: data.accuracyLabel,
        nativePolish: data.nativePolish,
        nativePolishPinyin: data.nativePolishPinyin,
        nativePolishToneNote: data.nativePolishToneNote,
        grammarFeedbackVi: data.grammarFeedbackVi,
        alternatives: data.alternatives || [],
        timedOut,
        inputMethod: currentInputMethod
      };

      setCurrentResult(result);
      setSessionResults((prev) => [
        ...prev.filter((r) => r.scenarioId !== currentScenario.id),
        result
      ]);

      // Score >= 70 triggers congratulatory modal
      if (result.score >= 70) {
        setShowCelebrationModal(true);
      }
    } catch {
      // Fallback evaluation
      const idealPhrase = getScenarioIdealPhrase(currentScenario, targetLevel);
      const fallbackResult: QuestionResult = {
        scenarioId: currentScenario.id,
        scenario: currentScenario,
        userAnswer: answer,
        reactionTimeSeconds: elapsedSeconds,
        timeLimitSeconds: timeLimit,
        score: timedOut ? 0 : 80,
        accuracyLabel: timedOut ? "Hết giờ" : "Tốt",
        nativePolish: idealPhrase.text,
        nativePolishPinyin: idealPhrase.pinyin,
        nativePolishToneNote: idealPhrase.toneNote,
        grammarFeedbackVi: currentScenario.explanationVi,
        alternatives: currentScenario.alternativeExpressions,
        timedOut,
        inputMethod: currentInputMethod
      };
      setCurrentResult(fallbackResult);
      setSessionResults((prev) => [
        ...prev.filter((r) => r.scenarioId !== currentScenario.id),
        fallbackResult
      ]);

      if (fallbackResult.score >= 70) {
        setShowCelebrationModal(true);
      }
    } finally {
      setIsSubmitting(false);
    }
  }, [currentScenario, playSound, stopListening, timeLimit, targetLevel]);

  // Start timer for each scenario or retry attempt
  useEffect(() => {
    isAnsweringRef.current = true;
    setTimeLeft(timeLimit);
    setUserAnswer("");
    usedVoiceRef.current = false;
    resetTranscript();
    stopListening();
    setIsAnswering(true);
    setCurrentResult(null);
    setShowHint(false);
    setFeedbackRated(null);
    setIsFeedbackModalOpen(false);
    setShowCelebrationModal(false);
    setShowAlternatives(false);
    startTimeRef.current = Date.now();

    // Auto-focus input
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    if (soundEnabled && currentScenario.contextZh) {
      speakText(currentScenario.contextZh, () => {
        if (inputMode === "voice" && isAnsweringRef.current) {
          startListening();
        }
      });
    } else if (inputMode === "voice") {
      setTimeout(() => {
        if (isAnsweringRef.current) {
          startListening();
        }
      }, 300);
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          handleEvaluate("", true);
          return 0;
        }
        if (prev <= 4) {
          playSound("tick");
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      stopListening();
      stopChineseSpeech();
    };
  }, [
    currentIndex,
    retryCount,
    timeLimit,
    handleEvaluate,
    playSound,
    soundEnabled,
    currentScenario.contextZh,
    inputMode,
    resetTranscript,
    startListening,
    stopListening,
    speakText
  ]);

  // Retry the current question (mandated for < 70, optional for >= 70)
  const handleRetryCurrentQuestion = useCallback(() => {
    setShowCelebrationModal(false);
    setShowAlternatives(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setRetryCount((prev) => prev + 1);
  }, []);

  // Proceed to next question (only available when score >= 70)
  const handleNextQuestion = useCallback(() => {
    setShowCelebrationModal(false);
    setShowAlternatives(false);
    if (currentResult) {
      const updated = [
        ...sessionResults.filter((r) => r.scenarioId !== currentScenario.id),
        currentResult
      ];
      setSessionResults(updated);
      if (currentIndex + 1 < totalScenarios) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        onComplete(updated);
      }
    } else {
      if (currentIndex + 1 < totalScenarios) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        onComplete(sessionResults);
      }
    }
  }, [currentIndex, currentResult, currentScenario.id, onComplete, sessionResults, totalScenarios]);

  // Global reflex shortcut listener during feedback phase (Zero-mouse flow)
  useEffect(() => {
    if (!currentResult || isSubmitting || isFeedbackModalOpen || showCelebrationModal) return;

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Don't capture if user is typing in an input or textarea
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === "Enter" || e.code === "Space") {
        e.preventDefault();
        if (currentResult.score < 70) {
          handleRetryCurrentQuestion();
        } else {
          handleNextQuestion();
        }
      } else if ((e.key === "r" || e.key === "R") && currentResult.score >= 70) {
        e.preventDefault();
        handleRetryCurrentQuestion();
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, [currentResult, isSubmitting, isFeedbackModalOpen, showCelebrationModal, handleRetryCurrentQuestion, handleNextQuestion]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && isAnswering && userAnswer.trim().length > 0) {
      handleEvaluate(userAnswer.trim(), false);
    }
  };

  const progressPercentage = ((currentIndex + 1) / totalScenarios) * 100;
  const timerPercentage = (timeLeft / timeLimit) * 100;

  return (
    <div className="max-w-3xl mx-auto px-4 py-4 sm:py-6 animate-fade-in">
      {/* Top Bar with Progress & Exit */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onExit}
          className="cursor-pointer flex items-center gap-1.5 text-xs font-bold text-[#57534E] dark:text-slate-400 hover:text-[#1C1917] dark:hover:text-white px-3 py-2 rounded-xl hover:bg-[#F7F4EC] dark:hover:bg-[#223039] border-2 border-transparent hover:border-[#E7E2D7] dark:hover:border-[#2C3D48] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]"
        >
          <X className="w-4 h-4" />
          <span>{t.drill.exit}</span>
        </button>

        {/* Progress indicator */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-extrabold text-[#1C1917] dark:text-[#F8FAFC] tabular-nums">
            {t.drill.questionProgress.replace("{current}", String(currentIndex + 1)).replace("{total}", String(totalScenarios))}
          </span>
          <div className="w-28 sm:w-36 h-3 rounded-full bg-[#EFEADE] dark:bg-[#223039] overflow-hidden border border-[#E7E2D7] dark:border-[#2C3D48]" role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={totalScenarios}>
            <div
              className="h-full bg-[#16A34A] dark:bg-[#22C55E] transition-all duration-300 rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Badges: CEFR Level & Speed */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 text-[11px] font-extrabold text-[#0369A1] dark:text-[#7DD3FC] px-2.5 py-1.5 rounded-full bg-[#E0F2FE] dark:bg-sky-500/15 border border-[#BAE6FD] dark:border-sky-400/30">
            <GraduationCap className="w-3.5 h-3.5 text-[#0EA5E9] dark:text-[#38BDF8]" />
            <span>{targetLevel}</span>
          </div>

          <div className="flex items-center gap-1 text-[11px] font-extrabold text-[#92400E] dark:text-[#FCD34D] px-2.5 py-1.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/15 border border-[#FDE68A] dark:border-amber-400/30 tabular-nums">
            <Zap className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
            <span>{timeLimit}{t.drill.perQuestion}</span>
          </div>
        </div>
      </div>

      {/* Main Scenario Card (Two-Phase Adaptive Zero-Scroll Layout) */}
      <div className="glass-panel rounded-3xl p-5 sm:p-7 relative overflow-hidden mb-6 transition-all duration-300">
        {!currentResult || isSubmitting ? (
          /* ========================================================================= */
          /* PHASE 1: ANSWERING / SUBMITTING (Spacious, High-Focus Reflex Environment) */
          /* ========================================================================= */
          <div>
            {/* Countdown Progress Bar (Emerald -> Amber -> Critical Red) */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-[#EFEADE] dark:bg-[#223039] overflow-hidden">
              <div
                className={`h-full transition-all duration-1000 ease-linear ${
                  timeLeft <= 3
                    ? "bg-rose-500 timer-critical"
                    : timeLeft <= Math.ceil(timeLimit * 0.4)
                    ? "bg-[#F59E0B]"
                    : "bg-[#16A34A]"
                }`}
                style={{ width: `${timerPercentage}%` }}
              />
            </div>

            {/* Speaker Info & Audio Controls & Mode Toggle */}
            <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-full text-xs font-extrabold bg-[#DBEAFE] dark:bg-blue-500/15 text-[#B91C1C] dark:text-[#93C5FD] border border-[#93C5FD] dark:border-blue-400/30 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#DC2626] dark:text-[#60A5FA]" />
                  <span>{language !== "vi" ? (currentScenario.speakerRoleEn || currentScenario.speakerRole) : currentScenario.speakerRole}</span>
                </span>

                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${SPEECH_LEVEL_META[currentScenario.speechLevelRequired].classes}`}
                >
                  {language === "en"
                    ? SPEECH_LEVEL_META[currentScenario.speechLevelRequired].labelEn
                    : SPEECH_LEVEL_META[currentScenario.speechLevelRequired].labelVi}
                </span>

                {/* Mode Selector: Voice vs Keyboard */}
                <div className="flex items-center bg-[#F7F4EC] dark:bg-[#223039] p-1 rounded-xl border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      handleInputModeChange("voice");
                      if (isAnswering && !isListening) {
                        usedVoiceRef.current = true;
                        startListening();
                      }
                    }}
                    className={`cursor-pointer flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${
                      inputMode === "voice"
                        ? "bg-[#16A34A] text-white shadow-xs"
                        : "text-[#57534E] hover:text-[#1C1917] dark:text-[#94A3B8] dark:hover:text-white"
                    }`}
                    title={t.drill.modeVoice}
                  >
                    <Mic className="w-3 h-3" />
                    <span>{t.drill.modeVoice}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleInputModeChange("text");
                      stopListening();
                    }}
                    className={`cursor-pointer flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${
                      inputMode === "text"
                        ? "bg-white dark:bg-[#1A242B] text-[#1C1917] dark:text-white shadow-xs"
                        : "text-[#57534E] hover:text-[#1C1917] dark:text-[#94A3B8] dark:hover:text-white"
                    }`}
                    title={t.drill.modeKeyboard}
                  >
                    <Keyboard className="w-3 h-3" />
                    <span>{t.drill.modeKeyboard}</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTogglePronunciation}
                  className={`cursor-pointer px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border-2 transition-colors ${
                    showPronunciation
                      ? "bg-[#DBEAFE] dark:bg-blue-500/20 text-[#B91C1C] dark:text-[#93C5FD] border-[#93C5FD]"
                      : "bg-[#F0F4FC] dark:bg-[#1F2A40] text-[#525D73] dark:text-slate-400 border-[#DCE5F5] dark:border-[#2B3A57]"
                  }`}
                  title="Bật/tắt cách đọc biến âm thực tế [발음]"
                >
                  발음
                </button>
                <button
                  type="button"
                  onClick={handleToggleRomanization}
                  className={`cursor-pointer px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border-2 transition-colors ${
                    showRomanization
                      ? "bg-[#E0F2FE] dark:bg-sky-500/20 text-[#0369A1] dark:text-[#7DD3FC] border-[#BAE6FD]"
                      : "bg-[#F0F4FC] dark:bg-[#1F2A40] text-[#525D73] dark:text-slate-400 border-[#DCE5F5] dark:border-[#2B3A57]"
                  }`}
                  title="Bật/tắt phiên âm Latinh"
                >
                  ABC
                </button>
                <button
                  type="button"
                  onClick={() => speakText(currentScenario.contextZh)}
                  className="cursor-pointer p-2.5 rounded-xl bg-[#F0F4FC] dark:bg-[#1F2A40] hover:bg-[#E2EAF9] dark:hover:bg-[#2B3A57] text-[#DC2626] dark:text-[#60A5FA] border-2 border-[#DCE5F5] dark:border-[#2B3A57] transition-colors focus-visible:ring-2 focus-visible:ring-[#DC2626]"
                  title={t.drill.listenPrompt}
                  aria-label={t.drill.listenPrompt}
                >
                  <Volume2 className="w-4 h-4" />
                </button>

                {/* Timer Pill */}
                <div
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono font-extrabold text-sm tabular-nums border-2 transition-all ${
                    timeLeft <= 3
                      ? "bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300 scale-105"
                      : "bg-[#FEF3C7] dark:bg-amber-500/15 border-[#FDE68A] dark:border-amber-400/35 text-[#92400E] dark:text-[#FCD34D]"
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FBBF24]" />
                  <span>{timeLeft}s</span>
                </div>
              </div>
            </div>

            {/* Dialogue & Context */}
            <div className="space-y-4 mb-6">
              <div className="p-6 rounded-2xl glass-navy-card text-white space-y-2">
                <p className="font-zh text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
                  {currentScenario.contextZh}
                </p>
                {showPronunciation && currentScenario.contextZhPinyin && (
                  <p className="font-zh text-xs sm:text-sm text-blue-100/95 font-medium leading-relaxed">
                    {currentScenario.contextZhPinyin}
                  </p>
                )}
                {showRomanization && currentScenario.contextZhToneNote && (
                  <p className="text-xs text-[#FEF08A]/90 font-mono leading-relaxed">
                    {currentScenario.contextZhToneNote}
                  </p>
                )}
              </div>

              <div className="flex items-start gap-3 text-sm text-[#44403C] dark:text-[#CBD5E1] leading-relaxed bg-[#FFFDF7] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48] p-4 rounded-2xl">
                <div className="p-1.5 rounded-xl bg-[#DCFCE7] dark:bg-emerald-500/20 text-[#16A34A] dark:text-[#4ADE80] shrink-0">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[#1C1917] dark:text-[#F8FAFC] font-extrabold block sm:inline sm:mr-1">
                    {t.drill.mission}
                  </span>
                  <span>{language !== "vi" ? (currentScenario.contextMissionEn || currentScenario.contextVi) : currentScenario.contextVi}</span>
                </div>
              </div>
            </div>

            {/* Hint toggle */}
            {(() => {
              const activeKeywords = getScenarioKeywords(currentScenario, targetLevel);
              if (!activeKeywords || activeKeywords.length === 0) return null;
              return (
                <div className="mb-6">
                  {!showHint ? (
                    <button
                      type="button"
                      onClick={() => setShowHint(true)}
                      className="cursor-pointer text-xs font-bold text-[#57534E] dark:text-slate-400 hover:text-[#D97706] dark:hover:text-[#FBBF24] flex items-center gap-1.5 transition-colors focus-visible:underline"
                    >
                      <HelpCircle className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>{t.drill.showKeywords}</span>
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#44403C] dark:text-slate-300 p-3 rounded-2xl bg-[#FEF9E7] dark:bg-amber-500/10 border-2 border-[#FDE68A] dark:border-amber-400/25">
                      <span className="text-[#92400E] dark:text-amber-300 font-bold">{t.drill.keywordsLabel}</span>
                      {activeKeywords.map((kw, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-full bg-white dark:bg-[#1A242B] border border-[#FCD34D] dark:border-amber-400/35 text-[#92400E] dark:text-[#FCD34D] font-bold"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Input Form during Answering */}
            {isAnswering ? (
              <div className="space-y-3">
                <label htmlFor="reflex-input" className="sr-only">
                  {t.drill.yourAnswer}
                </label>
                <div className="relative">
                  <input
                    id="reflex-input"
                    ref={inputRef}
                    type="text"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={
                      isListening
                        ? t.drill.micListening
                        : inputMode === "voice"
                        ? (language === "en" ? "Speak into mic or type your response..." : "Nói vào micro hoặc gõ câu trả lời...")
                        : t.drill.inputPlaceholder
                    }
                    disabled={!isAnswering}
                    className={`w-full bg-[#FFFDF7] dark:bg-[#11181C] border-2 transition-all duration-200 ${
                      isListening
                        ? "border-[#16A34A] dark:border-[#4ADE80] ring-4 ring-[#16A34A]/20"
                        : "border-[#E7E2D7] dark:border-[#2C3D48] focus:border-[#16A34A] dark:focus:border-[#4ADE80] focus:outline-none focus:ring-4 focus:ring-[#16A34A]/15"
                    } text-[#1C1917] dark:text-[#F8FAFC] text-base sm:text-lg px-5 py-4 rounded-2xl placeholder:text-[#A8A29E] dark:placeholder:text-slate-500 font-semibold pr-36 sm:pr-56`}
                  />

                  {/* Actions inside input: Mic button + Submit */}
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                    {/* Mic Toggle Button */}
                    <button
                      type="button"
                      onClick={toggleListening}
                      className={`cursor-pointer p-2 sm:p-2.5 rounded-xl border-2 transition-all flex items-center justify-center shrink-0 ${
                        isListening
                          ? "bg-[#16A34A] text-white border-[#15803D] animate-pulse shadow-md ring-2 ring-[#86EFAC]"
                          : "bg-[#F7F4EC] hover:bg-[#EFEADE] dark:bg-[#223039] dark:hover:bg-[#2C3D48] text-[#16A34A] dark:text-[#4ADE80] border-[#E7E2D7] dark:border-[#2C3D48]"
                      }`}
                      title={isListening ? t.drill.micStop : t.drill.micStart}
                      aria-label={isListening ? t.drill.micStop : t.drill.micStart}
                    >
                      {isListening ? (
                        <MicOff className="w-4 h-4 text-white" />
                      ) : (
                        <Mic className="w-4 h-4" />
                      )}
                    </button>

                    {/* Submit Button */}
                    <button
                      type="button"
                      onClick={() => handleEvaluate(userAnswer.trim(), false)}
                      disabled={userAnswer.trim().length === 0}
                      className="cursor-pointer px-3 sm:px-4 py-2 rounded-xl btn-gamified-green disabled:opacity-40 disabled:cursor-not-allowed font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shrink-0 select-none"
                    >
                      <span className="hidden sm:inline">{t.drill.submit}</span>
                      <span className="sm:hidden">{language === "en" ? "Submit" : "Gửi"}</span>
                      <CornerDownLeft className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </div>

                {/* Sub-bar with listening status or helper */}
                <div className="flex items-center justify-between text-xs text-[#64748b] px-1">
                  {isListening ? (
                    <span className="flex items-center gap-1.5 text-red-600 dark:text-red-400 font-semibold animate-pulse">
                      <span className="w-2 h-2 rounded-full bg-red-600 dark:bg-red-400 animate-ping" />
                      <span>{t.drill.micListening}</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <Lightbulb className="w-3.5 h-3.5 text-[#b8972e]" />
                      <span>{inputMode === "voice" ? t.drill.micHint : t.drill.pressEnter}</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleEvaluate("", true)}
                    className="cursor-pointer hover:text-[#0b192c] dark:hover:text-white underline decoration-dotted transition-colors"
                  >
                    {t.drill.skip}
                  </button>
                </div>

                {/* Error / Not-supported feedback */}
                {!isSpeechSupported && (
                  <p className="text-[11px] text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 px-3 py-1.5 rounded-lg">
                    {t.drill.micNotSupported}
                  </p>
                )}
                {speechError === "not-allowed" && (
                  <p className="text-[11px] text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/50 px-3 py-1.5 rounded-lg">
                    {t.drill.micPermissionDenied}
                  </p>
                )}
              </div>
            ) : isSubmitting ? (
              <div className="py-8 flex flex-col items-center justify-center gap-3">
                <div className="w-8 h-8 border-3 border-[#0b192c] dark:border-[#d4af37] border-t-transparent rounded-full animate-spin" />
                <p className="text-sm font-medium text-[#475569] dark:text-slate-300">
                  {t.drill.analyzing}
                </p>
              </div>
            ) : null}
          </div>
        ) : (
          /* ========================================================================= */
          /* PHASE 2: FEEDBACK & ACTION (Zero-Scroll High-Impact Comparison Hub)       */
          /* ========================================================================= */
          <div className="space-y-4 animate-fade-in">
            {/* 1. Compact Header Strip: Prompt recap + Speed & Score metrics */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-white/10">
              {/* Left: Speaker role + English Dialogue + Mission */}
              <div className="flex items-center gap-2 flex-wrap text-xs">
                <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#0b192c]/10 dark:bg-white/10 text-[#0b192c] dark:text-white border border-[#0b192c]/20 dark:border-white/10 flex items-center gap-1 shrink-0">
                  <MessageSquare className="w-3 h-3 text-[#0b192c] dark:text-[#d4af37]" />
                  <span>{language !== "vi" ? (currentScenario.speakerRoleEn || currentScenario.speakerRole) : currentScenario.speakerRole}</span>
                </span>
                
                <span className="font-zh font-bold text-[#0b192c] dark:text-white text-sm tracking-tight flex items-center gap-1.5">
                  {currentScenario.contextZh}
                  <button
                    type="button"
                    onClick={() => speakText(currentScenario.contextZh)}
                    className="cursor-pointer p-1 rounded-md text-[#64748b] dark:text-slate-400 hover:text-[#0b192c] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                    title={t.drill.listenPrompt}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </span>

                <span className="text-[#64748b] dark:text-slate-400 text-xs hidden md:inline-block">
                  • {t.drill.mission} <span className="text-[#334155] dark:text-slate-300">{language === "en" ? (currentScenario.contextMissionEn || currentScenario.contextVi) : currentScenario.contextVi}</span>
                </span>
              </div>

              {/* Right: Metrics pill (Speed & Score) */}
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                {/* Speed */}
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/10 text-xs font-mono font-bold text-[#0b192c] dark:text-white">
                  <Zap className="w-3 h-3 text-[#d4af37] fill-[#d4af37]" />
                  <span>{currentResult.timedOut ? (language === "en" ? "Timed out" : "Hết giờ") : `${currentResult.reactionTimeSeconds.toFixed(1)}s`}</span>
                </div>

                {/* Score badge */}
                <div
                  className={`flex items-center gap-1 px-3 py-1 rounded-lg border text-xs font-bold ${
                    currentResult.score >= 70
                      ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300"
                      : currentResult.score >= 50
                      ? "bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300"
                      : "bg-red-50 dark:bg-red-950/50 border-red-300 dark:border-red-800 text-red-800 dark:text-red-300"
                  }`}
                >
                  {currentResult.score >= 70 ? (
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-3 h-3" />
                  )}
                  <span>
                    {language === "en"
                      ? currentResult.score >= 90
                        ? "Outstanding"
                        : currentResult.score >= 70
                        ? "Good"
                        : currentResult.score >= 50
                        ? "Fair"
                        : currentResult.timedOut
                        ? "Timed out"
                        : "Needs review"
                      : currentResult.accuracyLabel}{" "}
                    ({currentResult.score}/100)
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Main Comparison & Polish Grid (Side-by-Side Zero-Scroll) */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
              {/* Left Column (5 cols): What user said + Guidance */}
              <div className="sm:col-span-5 flex flex-col justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-white/10">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-[#64748b] dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <span>{t.drill.yourAnswer}:</span>
                      {currentResult.inputMethod && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                          {currentResult.inputMethod === "voice" ? (
                            <>
                              <Mic className="w-2.5 h-2.5 text-[#d4af37]" />
                              <span>{t.drill.voiceBadge}</span>
                            </>
                          ) : (
                            <>
                              <Keyboard className="w-2.5 h-2.5 text-slate-500" />
                              <span>{t.drill.keyboardBadge}</span>
                            </>
                          )}
                        </span>
                      )}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        currentResult.score >= 70
                          ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                          : currentResult.score >= 50
                          ? "bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                          : "bg-red-50 dark:bg-red-950/50 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800"
                      }`}
                    >
                      {language === "en"
                        ? (currentResult.score >= 70 ? "Standard Met" : currentResult.score >= 50 ? "Needs Polish" : "Keep Trying")
                        : (currentResult.score >= 70 ? "Đạt chuẩn" : currentResult.score >= 50 ? "Cần nâng cấp" : "Chưa đạt")}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-semibold text-[#0b192c] dark:text-white italic mb-3">
                    "{currentResult.userAnswer || (language === "en" ? "(No answer submitted)" : "(Không có phản hồi)")}"
                  </p>
                </div>

                {/* Adaptive feedback notice with specific error analysis */}
                <div
                  className={`p-3 rounded-xl text-xs leading-relaxed border ${
                    currentResult.score >= 70
                      ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200"
                      : currentResult.score >= 50
                      ? "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/80 text-amber-950 dark:text-amber-200"
                      : "bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800/80 text-red-950 dark:text-red-200"
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold mb-1.5 text-[11px] uppercase tracking-wider">
                    {currentResult.score >= 70 ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>{language === "en" ? "AI Feedback & Highlights:" : "Đánh giá & Điểm sáng phản xạ:"}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                        <span>{language === "en" ? "Specific Error Analysis:" : "Phân tích lỗi cụ thể:"}</span>
                      </>
                    )}
                  </div>

                  <div className="whitespace-pre-line text-xs font-medium space-y-1">
                    {currentResult.grammarFeedbackVi || (
                      language === "en"
                        ? "Review the native polish sentence on the right and retry to lock in the reflex."
                        : "Hãy quan sát câu mẫu chuẩn bản xứ bên cạnh và bấm làm lại để ghi nhớ phản xạ nhé!"
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column (7 cols): Hero Native Polish */}
              <div className="sm:col-span-7 flex flex-col justify-between p-4 sm:p-5 rounded-2xl glass-navy-card text-white">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#FEF08A] uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 text-[#FEF08A]" />
                      <span>{t.drill.nativePolish}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(currentResult.nativePolish)}
                      className="cursor-pointer flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors border border-white/25"
                      aria-label={t.drill.audioPronounce}
                    >
                      <Volume2 className="w-3 h-3 text-[#FEF08A]" />
                      <span>{language === "en" ? "Listen" : "Nghe mẫu"}</span>
                    </button>
                  </div>

                  <p className="font-zh text-base sm:text-lg font-extrabold text-white tracking-tight leading-snug mb-1.5">
                    “{currentResult.nativePolish}”
                  </p>
                  {showPronunciation && currentResult.nativePolishPinyin && (
                    <p className="font-zh text-xs text-blue-100/95 mb-1 leading-relaxed">
                      {currentResult.nativePolishPinyin}
                    </p>
                  )}
                  {showRomanization && currentResult.nativePolishToneNote && (
                    <p className="text-[11px] font-mono text-[#FEF08A]/90 mb-2 leading-relaxed">
                      {currentResult.nativePolishToneNote}
                    </p>
                  )}

                  <div className="text-xs text-emerald-50 leading-relaxed bg-black/25 p-3 rounded-xl border border-white/15 flex items-start gap-1.5 mb-2">
                    <Lightbulb className="w-3.5 h-3.5 text-[#FEF08A] shrink-0 mt-0.5" />
                    <span><strong className="text-[#FEF08A]">{language === "en" ? "Why:" : "Tại sao:"}</strong> {currentScenario.explanationVi}</span>
                  </div>
                </div>

                {/* Compact expandable alternatives */}
                {currentResult.alternatives.length > 0 && (
                  <div className="pt-1">
                    {!showAlternatives ? (
                      <button
                        type="button"
                        onClick={() => setShowAlternatives(true)}
                        className="cursor-pointer text-[11px] font-bold text-[#FEF08A] hover:text-white underline decoration-dotted transition-colors"
                      >
                        +{currentResult.alternatives.length} {language === "en" ? "natural alternatives" : "biến thể tự nhiên khác"}
                      </button>
                    ) : (
                      <div className="space-y-1 pt-1 border-t border-white/15">
                        {currentResult.alternatives.map((alt, idx) => (
                          <div key={idx} className="text-xs text-emerald-50 flex items-center justify-between">
                            <span className="italic">"{alt}"</span>
                            <button
                              type="button"
                              onClick={() => speakText(alt)}
                              className="cursor-pointer text-[#FEF08A] hover:text-white p-0.5"
                            >
                              <Volume2 className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* 3. Action Controls & Hotkey Hints & AI Rating Row */}
            <div className="pt-2 border-t-2 border-[#E7E2D7] dark:border-[#2C3D48] flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Thumbs Up / Down Rating */}
              <div className="flex items-center gap-2 text-xs text-[#57534E] dark:text-slate-400 w-full sm:w-auto justify-between sm:justify-start">
                <span className="font-bold text-[11px]">{language === "en" ? "Rate AI feedback:" : "AI nhận xét thế nào?"}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleThumbsUp}
                    disabled={feedbackRated !== null}
                    className={`cursor-pointer px-2.5 py-1.5 rounded-xl border-2 transition-all flex items-center gap-1 min-h-[36px] ${
                      feedbackRated === "helpful"
                        ? "bg-[#DCFCE7] dark:bg-emerald-950/50 border-[#86EFAC] dark:border-emerald-800 text-[#15803D] dark:text-emerald-300"
                        : "bg-[#F7F4EC] dark:bg-[#223039] border-[#E7E2D7] dark:border-[#2C3D48] text-[#44403C] dark:text-slate-300 hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48]"
                    }`}
                    title="AI nhận xét chuẩn xác"
                  >
                    <ThumbsUp className="w-3 h-3" />
                    <span className="text-[11px] font-bold">{t.drill.helpful}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsFeedbackModalOpen(true)}
                    disabled={feedbackRated === "unhelpful"}
                    className={`cursor-pointer px-2.5 py-1.5 rounded-xl border-2 transition-all flex items-center gap-1 min-h-[36px] ${
                      feedbackRated === "unhelpful"
                        ? "bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300"
                        : "bg-[#F7F4EC] dark:bg-[#223039] border-[#E7E2D7] dark:border-[#2C3D48] text-[#44403C] dark:text-slate-300 hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48]"
                    }`}
                    title="Chưa chuẩn - Góp ý hiệu chỉnh AI"
                  >
                    <ThumbsDown className="w-3 h-3" />
                    <span className="text-[11px] font-bold">{t.drill.unhelpful}</span>
                  </button>
                </div>
              </div>

              {/* Action Buttons with Keyboard Hotkeys */}
              <div className="w-full sm:w-auto flex items-center justify-end">
                {currentResult.score < 50 ? (
                  <button
                    type="button"
                    onClick={handleRetryCurrentQuestion}
                    className="cursor-pointer w-full sm:w-auto px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 border-b-4 border-rose-700 text-white font-extrabold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 group min-h-[44px]"
                  >
                    <RotateCcw className="w-4 h-4 group-hover:-rotate-45 transition-transform" />
                    <span>{t.drill.retryQuestion}</span>
                    <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-black/25 text-white rounded border border-white/20">↵ Enter</kbd>
                  </button>
                ) : currentResult.score < 70 ? (
                  <button
                    type="button"
                    onClick={handleRetryCurrentQuestion}
                    className="cursor-pointer w-full sm:w-auto px-5 py-2.5 rounded-xl btn-gamified-amber font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 group min-h-[44px]"
                  >
                    <RotateCcw className="w-4 h-4 group-hover:-rotate-45 transition-transform" />
                    <span>{language === "en" ? "Retry to boost score (≥ 70)" : "Làm lại để nâng điểm (≥ 70)"}</span>
                    <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-black/15 text-[#1C1917] rounded border border-black/15">↵ Enter</kbd>
                  </button>
                ) : (
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleRetryCurrentQuestion}
                      className="cursor-pointer w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#F7F4EC] dark:bg-[#223039] hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-[#1C1917] dark:text-white font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 min-h-[44px]"
                    >
                      <RotateCcw className="w-4 h-4 text-[#16A34A] dark:text-[#4ADE80]" />
                      <span>{language === "en" ? "Retry" : "Thử lại"}</span>
                      <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-black/30 text-[#57534E] dark:text-slate-300 rounded border border-[#E7E2D7] dark:border-white/20">R</kbd>
                    </button>

                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="cursor-pointer w-full sm:w-auto px-5 py-2.5 rounded-xl btn-gamified-green font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 group min-h-[44px]"
                    >
                      <span>{currentIndex + 1 < totalScenarios ? t.drill.nextQuestion : (language === "en" ? "View Session Summary" : "Xem tổng kết phiên")}</span>
                      <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-black/20 text-white rounded border border-white/25">↵ Enter</kbd>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Celebration Popup when score >= 70 */}
      <CelebrationModal
        isOpen={showCelebrationModal}
        score={currentResult ? currentResult.score : 0}
        accuracyLabel={currentResult ? currentResult.accuracyLabel : ""}
        reactionTimeSeconds={currentResult ? currentResult.reactionTimeSeconds : 0}
        nativePolish={currentResult ? currentResult.nativePolish : ""}
        isLastQuestion={currentIndex + 1 >= totalScenarios}
        onRetry={handleRetryCurrentQuestion}
        onNext={handleNextQuestion}
        onClose={() => setShowCelebrationModal(false)}
      />

      {/* Human-in-the-Loop Feedback Modal */}
      {currentResult && (
        <AiFeedbackModal
          isOpen={isFeedbackModalOpen}
          onClose={() => setIsFeedbackModalOpen(false)}
          scenarioId={currentScenario.id}
          contextPrompt={currentScenario.contextZh}
          userAnswer={currentResult.userAnswer}
          aiScore={currentResult.score}
          aiLabel={currentResult.accuracyLabel}
          onSubmitted={() => {
            setFeedbackRated("unhelpful");
          }}
        />
      )}
    </div>
  );
};
