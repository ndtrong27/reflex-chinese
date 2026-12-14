"use client";

import React from "react";
import { HskLevel } from "@/types/drill";
import { GraduationCap, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface LevelSelectorProps {
  selectedLevel: HskLevel;
  onSelectLevel: (level: HskLevel) => void;
}

interface LevelDetail {
  code: HskLevel;
  fullLabel: string;
  shortVi: string;
  shortEn: string;
  badgeVi: string;
  badgeEn: string;
  focusVi: string;
  focusEn: string;
  colorClasses: string;
}

const LEVEL_DETAILS: Record<HskLevel, LevelDetail> = {
  H1: {
    code: "H1",
    fullLabel: "HSK 1",
    shortVi: "Sơ cấp 1",
    shortEn: "Beginner",
    badgeVi: "Nền tảng",
    badgeEn: "Foundation",
    focusVi: "Chào hỏi & mẫu câu khẩu ngữ ngắn",
    focusEn: "Greetings & short basic phrases",
    colorClasses:
      "text-[#0369A1] dark:text-sky-300 bg-[#E0F2FE] dark:bg-sky-500/15 border-[#BAE6FD] dark:border-sky-400/30",
  },
  H2: {
    code: "H2",
    fullLabel: "HSK 2",
    shortVi: "Sơ cấp 2",
    shortEn: "Elementary",
    badgeVi: "Đời sống",
    badgeEn: "Daily Life",
    focusVi: "Trà sữa, ăn uống & du lịch Trung Quốc",
    focusEn: "Milk tea, dining & China travel",
    colorClasses:
      "text-[#B91C1C] dark:text-red-300 bg-[#FEE2E2] dark:bg-red-500/15 border-[#FCA5A5] dark:border-red-400/30",
  },
  H3: {
    code: "H3",
    fullLabel: "HSK 3",
    shortVi: "Trung cấp 1",
    shortEn: "Intermediate",
    badgeVi: "Phổ biến nhất",
    badgeEn: "Most Popular",
    focusVi: "Giao tiếp tự nhiên & công sở cơ bản",
    focusEn: "Natural & workplace Mandarin",
    colorClasses:
      "text-[#B91C1C] dark:text-red-300 bg-[#FEE2E2] dark:bg-red-500/15 border-[#FCA5A5] dark:border-red-400/30",
  },
  H4: {
    code: "H4",
    fullLabel: "HSK 4",
    shortVi: "Trung cấp 2",
    shortEn: "Business",
    badgeVi: "Công sở chuẩn",
    badgeEn: "Business Mandarin",
    focusVi: "Họp công ty Trung Quốc, phỏng vấn & thuyết trình",
    focusEn: "Chinese office meetings & interviews",
    colorClasses:
      "text-[#6D28D9] dark:text-violet-300 bg-[#EDE9FE] dark:bg-violet-500/15 border-[#DDD6FE] dark:border-violet-400/30",
  },
  "H5+": {
    code: "H5+",
    fullLabel: "HSK 5–6",
    shortVi: "Cao cấp",
    shortEn: "Advanced",
    badgeVi: "Chuẩn bản xứ",
    badgeEn: "Near-Native",
    focusVi: "Thành ngữ 4 chữ, lập luận & đàm phán chuyên sâu",
    focusEn: "Idioms, executive nuance & debate",
    colorClasses:
      "text-[#92400E] dark:text-amber-300 bg-[#FEF3C7] dark:bg-amber-500/15 border-[#FDE68A] dark:border-amber-400/30",
  },
};

export const LevelSelector: React.FC<LevelSelectorProps> = ({
  selectedLevel,
  onSelectLevel,
}) => {
  const { language, t } = useLanguage();
  const isEn = language === "en";
  const currentDetail = LEVEL_DETAILS[selectedLevel];
  const levels: HskLevel[] = ["H1", "H2", "H3", "H4", "H5+"];

  const currentShort = isEn ? currentDetail.shortEn : currentDetail.shortVi;
  const currentBadge = isEn ? currentDetail.badgeEn : currentDetail.badgeVi;
  const currentFocus = isEn ? currentDetail.focusEn : currentDetail.focusVi;

  return (
    <div className="w-full glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 h-full">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <label className="text-xs font-extrabold text-[#1C1917] dark:text-[#F8FAFC] uppercase tracking-wider flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4 text-[#DC2626] dark:text-[#F87171]" />
            <span>{t.level.title}</span>
          </label>
          <span
            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${currentDetail.colorClasses}`}
          >
            {currentBadge}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {levels.map((lvl) => {
            const isSelected = selectedLevel === lvl;
            const isPopular = lvl === "H3";

            return (
              <button
                key={lvl}
                type="button"
                onClick={() => onSelectLevel(lvl)}
                className={`cursor-pointer relative py-2.5 px-1.5 rounded-xl font-extrabold text-xs sm:text-sm border-2 transition-all flex flex-col items-center justify-center ${
                  isSelected
                    ? "bg-[#DC2626] text-white border-[#B91C1C] shadow-sm"
                    : "bg-[#FFFBF7] dark:bg-[#221A1D] text-[#57534E] dark:text-[#A1A1AA] border-[#F2E4DC] dark:border-[#36282C] hover:border-[#FCA5A5]"
                }`}
              >
                <span>{lvl}</span>
                {isPopular && !isSelected && (
                  <span className="absolute -top-1.5 -right-1 w-2 h-2 rounded-full bg-[#F59E0B]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-2.5 border-t border-[#F2E4DC] dark:border-[#36282C] flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 text-[#57534E] dark:text-slate-300 font-medium truncate">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
          <span className="truncate">
            <strong className="text-[#1C1917] dark:text-white">
              {currentDetail.fullLabel} ({currentShort}):
            </strong>{" "}
            {currentFocus}
          </span>
        </div>
      </div>
    </div>
  );
};
