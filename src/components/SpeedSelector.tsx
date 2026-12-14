"use client";

import React from "react";
import { ReflexSpeedLevel } from "@/types/drill";
import { Zap, Clock, Sliders, Minus, Plus, Flame, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface SpeedSelectorProps {
  speedLevel: ReflexSpeedLevel;
  customSeconds: number;
  onSelectLevel: (level: ReflexSpeedLevel) => void;
  onChangeCustomSeconds: (seconds: number) => void;
}

export const SpeedSelector: React.FC<SpeedSelectorProps> = ({
  speedLevel,
  customSeconds,
  onSelectLevel,
  onChangeCustomSeconds,
}) => {
  const { language, t } = useLanguage();

  const getIntensityLabel = (seconds: number) => {
    if (seconds <= 6) {
      return {
        text:
          language === "vi"
            ? "Phản xạ siêu tốc (Ninja)"
            : language === "ko"
            ? "초고속 순발력 (닌자)"
            : language === "ja"
            ? "超高速レスポンス (ニンジャ)"
            : "Hyper Reflex (Ninja)",
        color:
          "text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-400/30",
      };
    }
    if (seconds <= 12) {
      return {
        text:
          language === "vi"
            ? "Chuẩn giao tiếp tự nhiên"
            : language === "ko"
            ? "자연스러운 회화 속도"
            : language === "ja"
            ? "自然な会話スピード"
            : "Natural Conversational",
        color:
          "text-[#15803D] dark:text-emerald-300 bg-[#DCFCE7] dark:bg-emerald-500/15 border-[#86EFAC] dark:border-emerald-400/30",
      };
    }
    if (seconds <= 25) {
      return {
        text:
          language === "vi"
            ? "Thực hành cấu trúc câu"
            : language === "ko"
            ? "문장 구조 연습"
            : language === "ja"
            ? "文構造のトレーニング"
            : "Structure Practice",
        color:
          "text-[#92400E] dark:text-amber-300 bg-[#FEF3C7] dark:bg-amber-500/15 border-[#FDE68A] dark:border-amber-400/30",
      };
    }
    return {
      text:
        language === "vi"
          ? "Thư thả làm quen"
          : language === "ko"
          ? "여유로운 적응 단계"
          : language === "ja"
          ? "リラックス練習"
          : "Relaxed Familiarization",
      color:
        "text-[#0369A1] dark:text-sky-300 bg-[#E0F2FE] dark:bg-sky-500/15 border-[#BAE6FD] dark:border-sky-400/30",
    };
  };

  const intensity = getIntensityLabel(
    speedLevel === "ninja"
      ? 6
      : speedLevel === "relaxed"
      ? 15
      : speedLevel === "standard"
      ? 10
      : customSeconds
  );

  return (
    <div className="w-full glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between h-full">
      <div className="flex items-center justify-between gap-2 mb-3">
        <label className="text-xs font-extrabold text-[#1C1917] dark:text-[#F8FAFC] uppercase tracking-wider flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-[#16A34A] dark:text-[#4ADE80]" />
          <span>{t.speed.title}</span>
        </label>
        <span
          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border text-center min-w-[145px] sm:min-w-[160px] inline-block ${intensity.color}`}
        >
          {intensity.text}
        </span>
      </div>

      {/* Gamified Segmented Speed Pills (Sample 1 style) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[#F7F4EC] dark:bg-[#223039] border border-[#E7E2D7] dark:border-[#2C3D48]">
        <button
          type="button"
          onClick={() => onSelectLevel("ninja")}
          className={`cursor-pointer px-3 py-2.5 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
            speedLevel === "ninja"
              ? "bg-rose-500 text-white border-b-4 border-rose-700 shadow-xs"
              : "text-[#57534E] dark:text-[#CBD5E1] hover:bg-white/80 dark:hover:bg-[#2C3D48] hover:text-[#1C1917] dark:hover:text-white"
          }`}
        >
          <Zap
            className={`w-3.5 h-3.5 shrink-0 ${
              speedLevel === "ninja" ? "text-amber-200" : "text-rose-500 dark:text-rose-400"
            }`}
          />
          <span>{t.speed.ninja}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectLevel("standard")}
          className={`cursor-pointer px-3 py-2.5 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 min-h-[42px] relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] ${
            speedLevel === "standard"
              ? "bg-[#16A34A] text-white border-b-4 border-[#15803D] shadow-xs"
              : "text-[#57534E] dark:text-[#CBD5E1] hover:bg-white/80 dark:hover:bg-[#2C3D48] hover:text-[#1C1917] dark:hover:text-white"
          }`}
        >
          <Flame
            className={`w-3.5 h-3.5 shrink-0 ${
              speedLevel === "standard" ? "text-[#FEF08A]" : "text-[#F59E0B]"
            }`}
          />
          <span>{t.speed.standard}</span>
          <span className="absolute -top-2 -right-1 px-1.5 py-0.5 text-[8px] font-black uppercase rounded-full bg-[#F59E0B] text-white shadow-xs">
            Top
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectLevel("relaxed")}
          className={`cursor-pointer px-3 py-2.5 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] ${
            speedLevel === "relaxed"
              ? "bg-[#0EA5E9] text-white border-b-4 border-[#0284C7] shadow-xs"
              : "text-[#57534E] dark:text-[#CBD5E1] hover:bg-white/80 dark:hover:bg-[#2C3D48] hover:text-[#1C1917] dark:hover:text-white"
          }`}
        >
          <Sparkles
            className={`w-3.5 h-3.5 shrink-0 ${
              speedLevel === "relaxed" ? "text-sky-100" : "text-[#0EA5E9]"
            }`}
          />
          <span>{t.speed.relaxed}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectLevel("custom")}
          className={`cursor-pointer px-3 py-2.5 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
            speedLevel === "custom"
              ? "bg-[#F59E0B] text-white border-b-4 border-[#D97706] shadow-xs"
              : "text-[#57534E] dark:text-[#CBD5E1] hover:bg-white/80 dark:hover:bg-[#2C3D48] hover:text-[#1C1917] dark:hover:text-white"
          }`}
        >
          <Sliders
            className={`w-3.5 h-3.5 shrink-0 ${
              speedLevel === "custom" ? "text-white" : "text-[#F59E0B]"
            }`}
          />
          <span>{t.speed.custom}</span>
        </button>
      </div>

      {/* Custom Duration Controller */}
      {speedLevel === "custom" && (
        <div className="mt-4 pt-4 border-t-2 border-[#F2EFE8] dark:border-[#2C3D48] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#57534E] dark:text-[#94A3B8] font-semibold">
              {t.speed.customSlider}
            </span>
            <span className="text-lg font-black text-[#16A34A] dark:text-[#4ADE80] font-mono tabular-nums">
              {customSeconds} {t.speed.secondsUnit}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onChangeCustomSeconds(Math.max(3, customSeconds - 1))}
              disabled={customSeconds <= 3}
              className="cursor-pointer w-10 h-10 rounded-xl bg-[#F7F4EC] dark:bg-[#223039] hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48] disabled:opacity-40 disabled:cursor-not-allowed border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-[#1C1917] dark:text-white flex items-center justify-center transition-colors min-w-[40px] min-h-[40px]"
              aria-label="Giảm 1 giây"
            >
              <Minus className="w-4 h-4" />
            </button>

            <div className="flex-1 relative flex items-center">
              <input
                type="range"
                min={3}
                max={60}
                step={1}
                value={customSeconds}
                onChange={(e) => onChangeCustomSeconds(Number(e.target.value))}
                className="w-full h-2.5 bg-[#E7E2D7] dark:bg-[#2C3D48] rounded-full appearance-none cursor-pointer accent-[#16A34A] dark:accent-[#4ADE80] focus:outline-none focus:ring-2 focus:ring-[#16A34A]/40"
                aria-label="Thanh trượt tùy chỉnh thời gian phản xạ (3 đến 60 giây)"
              />
            </div>

            <button
              type="button"
              onClick={() => onChangeCustomSeconds(Math.min(60, customSeconds + 1))}
              disabled={customSeconds >= 60}
              className="cursor-pointer w-10 h-10 rounded-xl bg-[#F7F4EC] dark:bg-[#223039] hover:bg-[#EFEADE] dark:hover:bg-[#2C3D48] disabled:opacity-40 disabled:cursor-not-allowed border-2 border-[#E7E2D7] dark:border-[#2C3D48] text-[#1C1917] dark:text-white flex items-center justify-center transition-colors min-w-[40px] min-h-[40px]"
              aria-label="Tăng 1 giây"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#57534E] dark:text-[#94A3B8] font-mono px-1">
            <span>3s ({language === "en" ? "Ultra" : "Cực hạn"})</span>
            <span>30s</span>
            <span>60s ({language === "en" ? "Casual" : "Thoải mái"})</span>
          </div>
        </div>
      )}
    </div>
  );
};
