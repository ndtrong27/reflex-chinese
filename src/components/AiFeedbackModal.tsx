"use client";

import React, { useState } from "react";
import { X, Send, Sparkles, CheckCircle2, MessageSquare, AlertCircle } from "lucide-react";
import { AiFeedbackEntry } from "@/types/drill";
import { useLanguage } from "@/context/LanguageContext";

interface AiFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  scenarioId: string;
  contextPrompt: string;
  userAnswer: string;
  aiScore: number;
  aiLabel: string;
  onSubmitted: (entry: AiFeedbackEntry) => void;
}

const COMMON_REASONS_VI = [
  "Chấm điểm quá dễ dãi (từ vô nghĩa vẫn điểm cao)",
  "Chấm điểm quá khắt khe",
  "Câu Native Polish chưa tự nhiên trong thực tế",
  "Giải thích ngữ pháp chưa chính xác",
  "Khác"
];

const COMMON_REASONS_EN = [
  "Scoring is too lenient (nonsense phrase scored high)",
  "Scoring is too harsh or strict",
  "Native Polish phrase feels unnatural for this context",
  "Grammar explanation is inaccurate",
  "Other issue"
];

export const AiFeedbackModal: React.FC<AiFeedbackModalProps> = ({
  isOpen,
  onClose,
  scenarioId,
  contextPrompt,
  userAnswer,
  aiScore,
  aiLabel,
  onSubmitted
}) => {
  const { language, t } = useLanguage();
  const commonReasons = language === "en" ? COMMON_REASONS_EN : COMMON_REASONS_VI;
  const [selectedReason, setSelectedReason] = useState(commonReasons[0]);
  const [userCorrection, setUserCorrection] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const feedbackEntry: AiFeedbackEntry = {
      id: `fb-${Date.now()}`,
      scenarioId,
      contextPrompt,
      userAnswer,
      aiScore,
      aiLabel,
      rating: "unhelpful",
      reasonTag: selectedReason,
      userCorrection: userCorrection.trim() || undefined,
      createdAt: new Date().toLocaleString(language === "en" ? "en-US" : "vi-VN")
    };

    try {
      await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedbackEntry)
      });

      // Save locally to feedback history in localStorage
      if (typeof window !== "undefined") {
        const existing = JSON.parse(localStorage.getItem("reflex_zh_ai_feedback") || "[]");
        localStorage.setItem("reflex_zh_ai_feedback", JSON.stringify([feedbackEntry, ...existing]));
      }

      onSubmitted(feedbackEntry);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 1500);
    } catch {
      alert(language === "en" ? "Feedback recorded locally." : "Đã ghi nhận phản hồi vào dữ liệu cục bộ.");
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-title"
        className="relative w-full max-w-lg bg-[#FFFDF7] dark:bg-[#1A242B] border-2 border-[#E7E2D7] dark:border-[#2C3D48] rounded-3xl p-6 sm:p-8 shadow-2xl text-[#1C1917] dark:text-[#F8FAFC]"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer absolute top-5 right-5 p-2 rounded-xl text-[#57534E] hover:text-[#1C1917] dark:text-slate-400 dark:hover:text-white bg-[#F7F4EC] dark:bg-[#223039] hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48] border-2 border-[#E7E2D7] dark:border-[#2C3D48] transition-colors"
          aria-label="Đóng cửa sổ phản hồi"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#DCFCE7] dark:bg-emerald-950/50 text-[#16A34A] dark:text-emerald-400 border border-[#86EFAC] dark:border-emerald-800 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#1C1917] dark:text-white">
              {language === "en" ? "Feedback Recorded!" : "Ghi nhận thành công!"}
            </h3>
            <p className="text-xs text-[#57534E] dark:text-slate-400 max-w-xs">
              {t.aiFeedback.successToast}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] dark:bg-emerald-500/15 border border-[#86EFAC] dark:border-emerald-400/30 text-[#15803D] dark:text-[#86EFAC] text-xs font-extrabold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>{language === "en" ? "AI Coach Evaluation & Calibration" : "Hiệu Chỉnh & Đánh Giá AI Coach"}</span>
              </div>
              <h3 id="feedback-title" className="text-lg font-extrabold text-[#1C1917] dark:text-white tracking-tight">
                {t.aiFeedback.title}
              </h3>
              <p className="text-xs text-[#57534E] dark:text-slate-400 mt-1">
                {t.aiFeedback.yourAnswerLabel} <span className="text-[#1C1917] dark:text-white font-bold italic">"{userAnswer}"</span> ({aiScore} {language === "en" ? "pts" : "đ"} - {aiLabel})
              </p>
            </div>

            {/* Reason Radio Chips */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold text-[#44403C] dark:text-slate-300 uppercase tracking-wider block">
                {t.aiFeedback.reasonTitle}
              </label>
              <div className="space-y-1.5">
                {commonReasons.map((reason) => (
                  <button
                    key={reason}
                    type="button"
                    onClick={() => setSelectedReason(reason)}
                    className={`cursor-pointer w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all border-2 flex items-center justify-between min-h-[44px] ${
                      selectedReason === reason
                        ? "bg-[#16A34A] border-[#15803D] text-white shadow-xs"
                        : "bg-white dark:bg-[#223039] border-[#E7E2D7] dark:border-[#2C3D48] text-[#44403C] dark:text-slate-300 hover:bg-[#F7F4EC] dark:hover:bg-[#2C3D48]"
                    }`}
                  >
                    <span>{reason}</span>
                    {selectedReason === reason && (
                      <CheckCircle2 className="w-4 h-4 text-[#FEF08A] shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Correction Input */}
            <div className="space-y-1.5">
              <label htmlFor="user-correction" className="text-xs font-extrabold text-[#44403C] dark:text-slate-300 uppercase tracking-wider block">
                {t.aiFeedback.correctionLabel}
              </label>
              <input
                id="user-correction"
                type="text"
                value={userCorrection}
                onChange={(e) => setUserCorrection(e.target.value)}
                placeholder={t.aiFeedback.correctionPlaceholder}
                className="w-full bg-white dark:bg-[#11181C] border-2 border-[#E7E2D7] dark:border-[#2C3D48] focus:border-[#16A34A] dark:focus:border-[#4ADE80] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20 text-[#1C1917] dark:text-white text-xs px-4 py-3 rounded-xl placeholder:text-[#A8A29E] dark:placeholder:text-slate-500 transition-colors"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer px-4 py-2.5 rounded-xl text-[#57534E] dark:text-slate-300 hover:text-[#1C1917] dark:hover:text-white bg-[#F7F4EC] dark:bg-[#223039] hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48] border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-xs font-bold transition-colors min-h-[44px]"
              >
                {t.aiFeedback.cancelBtn}
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="cursor-pointer px-5 py-2.5 rounded-xl btn-gamified-green text-xs font-extrabold flex items-center gap-1.5 disabled:opacity-40 min-h-[44px]"
              >
                <span>{isSubmitting ? t.aiFeedback.submitting : t.aiFeedback.submitBtn}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

