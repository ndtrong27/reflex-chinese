"use client";

import React, { useEffect } from "react";
import confetti from "canvas-confetti";
import { Trophy, Sparkles, Zap, RotateCcw, ArrowRight, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface CelebrationModalProps {
  isOpen: boolean;
  score: number;
  accuracyLabel: string;
  reactionTimeSeconds: number;
  nativePolish: string;
  isLastQuestion: boolean;
  onRetry: () => void;
  onNext: () => void;
  onClose?: () => void;
}

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  isOpen,
  score,
  accuracyLabel,
  reactionTimeSeconds,
  nativePolish,
  isLastQuestion,
  onRetry,
  onNext,
  onClose
}) => {
  const { language, t } = useLanguage();

  useEffect(() => {
    if (isOpen) {
      try {
        confetti({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch {
        // Canvas not supported
      }

      const handleModalKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.code === "Space") {
          e.preventDefault();
          onNext();
        } else if (e.key === "r" || e.key === "R") {
          e.preventDefault();
          onRetry();
        } else if (e.key === "Escape" && onClose) {
          e.preventDefault();
          onClose();
        }
      };

      window.addEventListener("keydown", handleModalKeyDown);
      return () => {
        window.removeEventListener("keydown", handleModalKeyDown);
      };
    }
  }, [isOpen, onNext, onRetry, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="celebration-title"
        className="relative w-full max-w-lg bg-white dark:bg-[#1A242B] border-2 border-[#E7E2D7] dark:border-[#2C3D48] rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-5"
      >
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer absolute top-4 right-4 p-2 text-[#57534E] hover:text-[#1C1917] dark:text-slate-400 dark:hover:text-white rounded-xl hover:bg-[#F7F4EC] dark:hover:bg-[#223039] transition-colors"
            title="Đóng popup"
            aria-label="Đóng popup"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Floating Celebration Badge */}
        <div className="w-16 h-16 rounded-2xl bg-[#F59E0B] border-b-4 border-[#D97706] mx-auto flex items-center justify-center shadow-md">
          <Trophy className="w-8 h-8 text-white" />
        </div>

        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] dark:bg-emerald-500/15 border border-[#86EFAC] dark:border-emerald-400/30 text-[#15803D] dark:text-[#86EFAC] text-xs font-extrabold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#4ADE80]" />
            <span>{t.celebration.badge}</span>
          </div>
          <h3 id="celebration-title" className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] dark:text-[#F8FAFC] tracking-tight">
            {t.celebration.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#94A3B8] mt-1 max-w-sm mx-auto">
            {t.celebration.subtitle}
          </p>
        </div>

        {/* Score & Speed Metrics */}
        <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-[#FFFDF7] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
          <div className="text-center">
            <div className="text-xs text-[#57534E] dark:text-slate-400 font-semibold mb-0.5">{t.celebration.score}</div>
            <div className="text-2xl font-black text-[#16A34A] dark:text-[#4ADE80] font-mono">
              {score}/100
            </div>
            <div className="text-[11px] font-bold text-[#15803D] dark:text-emerald-300">{accuracyLabel}</div>
          </div>

          <div className="text-center border-l-2 border-[#E7E2D7] dark:border-[#2C3D48]">
            <div className="text-xs text-[#57534E] dark:text-slate-400 font-semibold mb-0.5">{t.celebration.speed}</div>
            <div className="text-2xl font-black text-[#D97706] dark:text-[#FBBF24] font-mono flex items-center justify-center gap-1">
              <Zap className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
              <span>{reactionTimeSeconds.toFixed(1)}s</span>
            </div>
            <div className="text-[11px] font-bold text-[#57534E] dark:text-slate-400">{language === "en" ? "Super Fast" : "Rất nhanh"}</div>
          </div>
        </div>

        {/* Native Polish Recap */}
        <div className="p-4 rounded-2xl glass-navy-card text-left text-xs text-white">
          <span className="text-[11px] font-extrabold text-[#FEF08A] uppercase tracking-wider block mb-1">
            {language === "en" ? "Native Polished Expression:" : "Câu chuẩn bản xứ:"}
          </span>
          <p className="font-bold text-white italic text-sm">
            "{nativePolish}"
          </p>
        </div>

        {/* 2 User Choices: Retry or Next Question */}
        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="cursor-pointer px-4 py-3 rounded-xl bg-[#F7F4EC] dark:bg-[#223039] hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-[#1C1917] dark:text-white font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4 text-[#16A34A] dark:text-[#4ADE80]" />
            <span>{t.celebration.retryBtn}</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-black/40 text-[#57534E] dark:text-slate-300 rounded border border-[#E7E2D7] dark:border-white/20">R</kbd>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="cursor-pointer px-5 py-3 rounded-xl btn-gamified-green font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 min-h-[44px]"
          >
            <span>{isLastQuestion ? (language === "en" ? "View Session Summary" : "Xem tổng kết phiên") : t.celebration.continueBtn}</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-black/20 text-white rounded border border-white/25">↵ Enter</kbd>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
