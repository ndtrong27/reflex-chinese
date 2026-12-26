"use client";

import React, { useEffect, useState } from "react";
import { QuestionResult } from "@/types/drill";
import confetti from "canvas-confetti";
import {
  Trophy,
  Zap,
  RotateCcw,
  Home,
  CheckCircle,
  Volume2,
  Clock,
  ArrowRight,
  Flame,
  Crown,
  Target,
  Sparkles,
  Mic,
  Keyboard
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { speakChinese } from "@/lib/speech";
import { CulturalStamp } from "@/components/CulturalStamp";
import { YouTubeLink } from "@/components/YouTubeLink";

interface ResultSummaryProps {
  topicTitle: string;
  results: QuestionResult[];
  onRetry: () => void;
  onHome: () => void;
  onOpenPricing: () => void;
}

export const ResultSummary: React.FC<ResultSummaryProps> = ({
  topicTitle,
  results,
  onRetry,
  onHome,
  onOpenPricing
}) => {
  const { language, t } = useLanguage();

  // Fire celebration confetti
  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // Ignore if canvas is unavailable
    }
  }, []);

  const totalQuestions = results.length;
  const timedOutCount = results.filter((r) => r.timedOut).length;
  const validResults = results.filter((r) => !r.timedOut);

  const avgReactionTime =
    validResults.length > 0
      ? validResults.reduce((acc, r) => acc + r.reactionTimeSeconds, 0) / validResults.length
      : 0;

  const totalScore =
    results.length > 0
      ? Math.round(results.reduce((acc, r) => acc + r.score, 0) / results.length)
      : 0;

  const fastestTime =
    validResults.length > 0
      ? Math.min(...validResults.map((r) => r.reactionTimeSeconds))
      : 0;

  const speakText = (text: string) => {
    speakChinese(text, { rate: 0.95 });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:py-8 animate-fade-in">
      {/* Celebration Header (Traditional Chinese Yinzhang Seal) */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden mb-6">
        <CulturalStamp
          score={totalScore}
          className="absolute top-4 right-4 sm:top-6 sm:right-6"
        />
        <div className="w-16 h-16 rounded-2xl bg-[#F59E0B] border-b-4 border-[#D97706] mx-auto flex items-center justify-center shadow-md mb-4">
          <Trophy className="w-8 h-8 text-white" />
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#DCFCE7] dark:bg-emerald-500/15 border border-[#86EFAC] dark:border-emerald-400/30 text-[#15803D] dark:text-[#86EFAC]">
          {language === "en" ? "Session Completed" : "Hoàn thành xuất sắc"}
        </span>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] dark:text-white mt-2 mb-1">
          {topicTitle}
        </h2>
        <p className="text-sm text-[#57534E] dark:text-slate-300">
          {language === "en"
            ? `You completed the reflex session with ${totalQuestions} realistic dialogues.`
            : `Bạn vừa hoàn thành phiên phản xạ với ${totalQuestions} tình huống thực tế.`}
        </p>

        {/* Big Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t-2 border-[#E7E2D7] dark:border-[#2C3D48]">
          <div className="p-4 rounded-2xl bg-[#FFFDF7] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
            <div className="flex items-center justify-center gap-1 text-xs text-[#57534E] dark:text-slate-400 font-semibold mb-1">
              <Clock className="w-3.5 h-3.5 text-[#0EA5E9]" />
              <span>{t.summary.avgSpeed}</span>
            </div>
            <div className="text-xl sm:text-2xl font-black text-[#1C1917] dark:text-white font-mono">
              {avgReactionTime.toFixed(1)}s
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFFDF7] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
            <div className="flex items-center justify-center gap-1 text-xs text-[#57534E] dark:text-slate-400 font-semibold mb-1">
              <Zap className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
              <span>{t.summary.fastestSpeed}</span>
            </div>
            <div className="text-xl sm:text-2xl font-black text-[#D97706] dark:text-[#FBBF24] font-mono">
              {fastestTime > 0 ? `${fastestTime.toFixed(1)}s` : "-"}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFFDF7] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
            <div className="flex items-center justify-center gap-1 text-xs text-[#57534E] dark:text-slate-400 font-semibold mb-1">
              <CheckCircle className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#4ADE80]" />
              <span>{t.summary.accuracyScore}</span>
            </div>
            <div className="text-xl sm:text-2xl font-black text-[#16A34A] dark:text-[#4ADE80] font-mono">
              {totalScore}/100
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFFDF7] dark:bg-[#223039] border-2 border-[#E7E2D7] dark:border-[#2C3D48]">
            <div className="flex items-center justify-center gap-1 text-xs text-[#57534E] dark:text-slate-400 font-semibold mb-1">
              <Flame className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
              <span>{t.summary.masteredCount}</span>
            </div>
            <div className="text-xl sm:text-2xl font-black text-[#1C1917] dark:text-white font-mono">
              {totalQuestions - timedOutCount}/{totalQuestions}
            </div>
          </div>
        </div>

        {/* Free trial retention banner */}
        <div className="mt-6 p-4 rounded-2xl glass-navy-card flex flex-col sm:flex-row items-center justify-between gap-3 text-left text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 text-[#FEF08A] border border-white/25 flex items-center justify-center shrink-0">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">
                {t.summary.unlockProTitle}
              </h4>
              <p className="text-xs text-emerald-50">
                {t.summary.unlockProDesc}
              </p>
            </div>
          </div>
          <button
            onClick={onOpenPricing}
            className="cursor-pointer w-full sm:w-auto px-5 py-2.5 rounded-xl btn-gamified-amber text-xs font-black shrink-0 flex items-center justify-center gap-1 min-h-[44px]"
          >
            <span>{t.summary.unlockProBtn}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Review Section */}
      <div className="space-y-4 mb-8">
        <h3 className="text-base font-bold text-[#0b192c] dark:text-white flex items-center gap-2">
          <span>{t.summary.reviewTitle}</span>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-[#475569] dark:text-slate-300 font-semibold border border-slate-200 dark:border-white/10">
            {results.length} {language === "en" ? "prompts" : "câu"}
          </span>
        </h3>

        <div className="space-y-3">
          {results.map((item, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-white/10 space-y-3 bg-white dark:bg-slate-900/80 shadow-sm"
            >
              <div className="flex items-center justify-between text-xs text-[#64748b] dark:text-slate-400">
                <span className="font-bold text-[#0b192c] dark:text-white">
                  {language === "en" ? `Question ${idx + 1}` : `Câu ${idx + 1}`}
                </span>
                <div className="flex items-center gap-2">
                  {item.inputMethod && (
                    <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 font-medium">
                      {item.inputMethod === "voice" ? (
                        <>
                          <Mic className="w-2.5 h-2.5 text-[#d4af37]" />
                          <span>{t.drill.voiceBadge}</span>
                        </>
                      ) : (
                        <>
                          <Keyboard className="w-2.5 h-2.5 text-slate-400" />
                          <span>{t.drill.keyboardBadge}</span>
                        </>
                      )}
                    </span>
                  )}
                  <span className="font-mono flex items-center gap-1 font-bold text-[#0b192c] dark:text-white">
                    {!item.timedOut && <Zap className="w-3 h-3 text-[#d4af37]" />}
                    <span>{item.timedOut ? (language === "en" ? "Timeout" : "Hết giờ") : `${item.reactionTimeSeconds.toFixed(1)}s`}</span>
                  </span>
                </div>
              </div>

              <div>
                <p className="text-sm font-bold text-[#0b192c] dark:text-white">
                  {item.scenario.contextZh}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-[#475569] dark:text-slate-300 mt-1">
                  <Target className="w-3.5 h-3.5 text-[#b8972e] dark:text-[#d4af37] shrink-0" />
                  <span>{item.scenario.contextVi}</span>
                </div>
              </div>

              {item.userAnswer && (
                <div className="text-xs text-[#475569] dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 p-3 rounded-xl border border-slate-200 dark:border-white/10">
                  <span className="text-[#64748b] dark:text-slate-400">
                    {language === "en" ? "You said: " : "Bạn đã nói: "}
                  </span>
                  <span className="text-[#0b192c] dark:text-white font-semibold italic">
                    "{item.userAnswer}"
                  </span>
                </div>
              )}

              {item.grammarFeedbackVi && item.userAnswer && (
                <div className="text-xs p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-800/50 text-amber-950 dark:text-amber-200 whitespace-pre-line">
                  <div className="font-bold text-[11px] uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    <span>{language === "en" ? "AI Error Analysis:" : "Phân tích chi tiết câu trả lời:"}</span>
                  </div>
                  <div className="font-medium text-xs leading-relaxed">{item.grammarFeedbackVi}</div>
                </div>
              )}

              {/* Native version */}
              <div className="p-4 rounded-xl glass-navy-card flex items-start justify-between gap-3 text-white">
                <div>
                  <div className="text-[11px] font-extrabold text-[#FEF08A] uppercase tracking-wider mb-1">
                    {language === "en" ? "Native Polish:" : "Chuẩn người bản xứ:"}
                  </div>
                  <p className="text-sm font-bold text-white">
                    "{item.nativePolish}"
                  </p>
                </div>
                <button
                  onClick={() => speakText(item.nativePolish)}
                  className="cursor-pointer p-2.5 rounded-xl bg-white/15 text-[#FEF08A] hover:bg-white/25 transition-colors shrink-0 border border-white/25"
                  title="Nghe phát âm"
                  aria-label="Nghe phát âm chuẩn người bản xứ"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* YouTube Channel Daily Practice CTA */}
      <YouTubeLink variant="summary-card" placement="result_summary" className="mb-6" />

      {/* Footer Navigation Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={onRetry}
          className="cursor-pointer w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#F7F4EC] dark:bg-[#223039] hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-[#1C1917] dark:text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 min-h-[44px]"
        >
          <RotateCcw className="w-4 h-4 text-[#16A34A] dark:text-[#4ADE80]" />
          <span>{t.summary.retryTopic}</span>
        </button>

        <button
          onClick={onHome}
          className="cursor-pointer w-full sm:w-auto px-6 py-3.5 rounded-xl btn-gamified-green font-extrabold text-sm flex items-center justify-center gap-2 min-h-[44px]"
        >
          <Home className="w-4 h-4 text-[#FEF08A]" />
          <span>{t.summary.chooseOther}</span>
        </button>
      </div>
    </div>
  );
};
