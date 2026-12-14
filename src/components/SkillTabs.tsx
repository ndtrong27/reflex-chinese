"use client";

import React from "react";
import { SkillTabId } from "@/types/skills";
import {
  Zap,
  BookOpen,
  Headphones,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface SkillTabsProps {
  activeSkill: SkillTabId | null;
  onSelectSkill: (skill: SkillTabId) => void;
  onBackHome?: () => void;
  reflexTopicsCompleted: number;
  reflexTopicsTotal: number;
  vocabWordsMastered: number;
  vocabWordsTotal: number;
  listeningDecksCompleted: number;
  listeningDecksTotal: number;
}

export const SkillTabs: React.FC<SkillTabsProps> = ({
  activeSkill,
  onSelectSkill,
  onBackHome,
  reflexTopicsCompleted,
  reflexTopicsTotal,
  vocabWordsMastered,
  vocabWordsTotal,
  listeningDecksCompleted,
  listeningDecksTotal,
}) => {
  const { language, t } = useLanguage();
  const isEn = language === "en";

  const cards: {
    id: SkillTabId;
    title: string;
    desc: string;
    badge: string;
    highlights: string[];
    progressLabel: string;
    progressPercent: number;
    ctaLabel: string;
    icon: React.ReactNode;
    iconBox: string;
    badgeClass: string;
    barClass: string;
    btnClass: string;
    compactActiveClass: string;
  }[] = [
    {
      id: "reflex",
      title: t.skills.reflexTitle,
      desc: t.skills.reflexDesc,
      badge: t.skills.reflexBadge,
      highlights: isEn
        ? ["HSK 1–6", "Honorifics Coach", "Timed Speaking"]
        : ["HSK 1–6", "Chấm Kính ngữ", "Đếm ngược 6s–15s"],
      progressLabel: isEn
        ? `${reflexTopicsCompleted}/${reflexTopicsTotal} topics`
        : `${reflexTopicsCompleted}/${reflexTopicsTotal} chủ đề`,
      progressPercent:
        reflexTopicsTotal > 0
          ? Math.round((reflexTopicsCompleted / reflexTopicsTotal) * 100)
          : 0,
      ctaLabel: isEn ? "Practice Reflex" : "Vào luyện phản xạ",
      icon: <Zap className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />,
      iconBox:
        "bg-[#DBEAFE] dark:bg-blue-500/20 text-[#DC2626] dark:text-[#60A5FA] border-[#93C5FD] dark:border-blue-400/30",
      badgeClass:
        "bg-[#DBEAFE] dark:bg-blue-500/15 text-[#B91C1C] dark:text-[#93C5FD] border-[#93C5FD] dark:border-blue-400/30",
      barClass: "bg-[#DC2626] dark:bg-[#EF4444]",
      btnClass: "btn-gamified-green",
      compactActiveClass: "bg-[#DC2626] text-white border-[#B91C1C]",
    },
    {
      id: "vocab",
      title: t.skills.vocabTitle,
      desc: t.skills.vocabDesc,
      badge: t.skills.vocabBadge,
      highlights: isEn
        ? ["Sound Changes", "Hanja Roots", "Quick Quiz"]
        : ["Biến âm Patchim", "Gốc Hán-Việt", "Quiz nhanh"],
      progressLabel: isEn
        ? `${vocabWordsMastered}/${vocabWordsTotal} words`
        : `${vocabWordsMastered}/${vocabWordsTotal} từ`,
      progressPercent:
        vocabWordsTotal > 0
          ? Math.round((vocabWordsMastered / vocabWordsTotal) * 100)
          : 0,
      ctaLabel: isEn ? "Practice Vocabulary" : "Vào luyện từ vựng",
      icon: <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />,
      iconBox:
        "bg-[#E0F2FE] dark:bg-sky-500/20 text-[#0284C7] dark:text-[#38BDF8] border-[#BAE6FD] dark:border-sky-400/30",
      badgeClass:
        "bg-[#E0F2FE] dark:bg-sky-500/15 text-[#0369A1] dark:text-[#7DD3FC] border-[#BAE6FD] dark:border-sky-400/30",
      barClass: "bg-[#0EA5E9] dark:bg-[#38BDF8]",
      btnClass: "btn-gamified-sky",
      compactActiveClass: "bg-[#0EA5E9] text-white border-[#0284C7]",
    },
    {
      id: "listening",
      title: t.skills.listeningTitle,
      desc: t.skills.listeningDesc,
      badge: t.skills.listeningBadge,
      highlights: isEn
        ? ["0.75x – 1.15x", "Liaison Guide", "Dictation"]
        : ["Tốc độ 0.75x–1.15x", "Mẹo nối âm", "Dictation"],
      progressLabel: isEn
        ? `${listeningDecksCompleted}/${listeningDecksTotal} audio`
        : `${listeningDecksCompleted}/${listeningDecksTotal} bài nghe`,
      progressPercent:
        listeningDecksTotal > 0
          ? Math.round((listeningDecksCompleted / listeningDecksTotal) * 100)
          : 0,
      ctaLabel: isEn ? "Practice Listening" : "Vào luyện nghe",
      icon: <Headphones className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />,
      iconBox:
        "bg-[#FEF3C7] dark:bg-amber-500/20 text-[#D97706] dark:text-[#FBBF24] border-[#FDE68A] dark:border-amber-400/30",
      badgeClass:
        "bg-[#FEF3C7] dark:bg-amber-500/15 text-[#92400E] dark:text-[#FCD34D] border-[#FDE68A] dark:border-amber-400/30",
      barClass: "bg-[#F59E0B] dark:bg-[#FBBF24]",
      btnClass: "btn-gamified-amber",
      compactActiveClass: "bg-[#F59E0B] text-white border-[#D97706]",
    },
  ];

  if (activeSkill !== null) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#161E2E] border-2 border-[#DCE5F5] dark:border-[#2B3A57] hover:border-[#DC2626] text-xs font-extrabold text-[#171923] dark:text-[#F8FAFC] transition-colors min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4 text-[#DC2626] dark:text-[#60A5FA]" />
          <span>{isEn ? "All Skills" : "Trang chủ (3 kỹ năng)"}</span>
        </button>

        <div
          role="tablist"
          aria-label={t.skills.sectionLabel}
          className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[#F0F4FC] dark:bg-[#1F2A40] border-2 border-[#DCE5F5] dark:border-[#2B3A57]"
        >
          {cards.map((card) => {
            const isSelected = activeSkill === card.id;
            return (
              <button
                key={card.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onSelectSkill(card.id)}
                className={`cursor-pointer px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all inline-flex items-center gap-1.5 ${
                  isSelected
                    ? card.compactActiveClass
                    : "border-transparent text-[#525D73] dark:text-[#94A3B8] hover:text-[#171923] dark:hover:text-white"
                }`}
              >
                <span className="[&>svg]:w-3.5 [&>svg]:h-3.5">{card.icon}</span>
                <span>{card.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label={t.skills.sectionLabel}
      className="flex-1 min-h-0 flex flex-col justify-center gap-[clamp(1rem,3.8vh,2.75rem)] py-1 md:pb-[2vh]"
    >
      <div className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-3 shrink-0">
        <div className="home-xs-hide inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#DBEAFE] dark:bg-blue-500/15 border-2 border-[#93C5FD] dark:border-blue-400/30 text-[11px] sm:text-xs font-extrabold text-[#B91C1C] dark:text-[#93C5FD]">
          <Sparkles className="w-3.5 h-3.5 text-[#DC2626] dark:text-[#60A5FA]" />
          <span>
            {isEn ? "All-in-One Chinese Training · HSK 1–6" : "Luyện Tiếng Trung Toàn Diện · HSK 1–6"}
          </span>
        </div>

        <h1 className="text-[clamp(1.5rem,min(3.5vw,4.4vh),2.75rem)] font-extrabold tracking-tight text-[#171923] dark:text-[#F8FAFC] leading-[1.18]">
          {isEn ? "Choose a Skill to " : "Chọn Kỹ Năng Tiếng Trung "}
          <span className="text-[#DC2626] dark:text-[#60A5FA]">
            {isEn ? "Practice Today" : "Bạn Muốn Luyện"}
          </span>
        </h1>

        <p className="home-short-hide hidden sm:block text-xs sm:text-sm text-[#525D73] dark:text-[#94A3B8] font-medium">
          {isEn
            ? "Stop translating in your head — train Chinese reflexes, honorifics, pronunciation rules, and dictation."
            : "Bỏ thói quen dịch nhẩm — luyện phản xạ nói đúng Kính ngữ, từ vựng biến âm Hán-Việt và nghe chép chính tả."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 md:gap-5 lg:gap-6 flex-1 md:flex-none min-h-0 md:items-stretch">
        {cards.map((card) => (
          <div
            key={card.id}
            className="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-5 lg:p-6 md:min-h-[clamp(270px,40vh,350px)] flex flex-col justify-between group min-h-0"
          >
            <div className="space-y-1.5 md:space-y-4">
              <div className="flex items-center md:items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl sm:rounded-2xl border-2 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${card.iconBox}`}
                  >
                    {card.icon}
                  </div>
                  <div className="min-w-0 md:hidden">
                    <h2 className="text-sm sm:text-base font-extrabold text-[#171923] dark:text-[#F8FAFC] leading-tight truncate">
                      {card.title}
                    </h2>
                    <p className="text-[11px] text-[#525D73] dark:text-[#94A3B8] truncate">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 text-[10px] lg:text-[11px] font-extrabold px-2.5 py-0.5 lg:py-1 rounded-full border ${card.badgeClass}`}
                >
                  {card.badge}
                </span>
              </div>

              <div className="hidden md:block space-y-2.5 lg:space-y-3">
                <h2 className="text-lg lg:text-[22px] font-extrabold text-[#171923] dark:text-[#F8FAFC] tracking-tight leading-snug">
                  {card.title}
                </h2>
                <div className="home-short-hide flex flex-wrap items-center gap-1.5 md:min-h-[2rem]">
                  {card.highlights.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#F0F4FC] dark:bg-[#1F2A40] text-[#525D73] dark:text-[#CBD5E1] border border-[#DCE5F5] dark:border-[#2B3A57]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 md:pt-4 lg:pt-5 mt-1.5 md:mt-4 border-t-2 border-[#E9EFFB] dark:border-[#2B3A57] space-y-2 md:space-y-3.5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] sm:text-xs font-bold">
                  <span className="text-[#525D73] dark:text-[#94A3B8]">
                    {card.progressLabel}
                  </span>
                  <span className="text-[#171923] dark:text-white tabular-nums">
                    {card.progressPercent}%
                  </span>
                </div>
                <div className="w-full h-2 sm:h-2.5 rounded-full bg-[#E2EAF9] dark:bg-[#1F2A40] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${card.barClass}`}
                    style={{ width: `${Math.max(10, card.progressPercent)}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectSkill(card.id)}
                className={`cursor-pointer w-full py-2 md:py-2.5 lg:py-3 px-4 rounded-xl md:rounded-2xl ${card.btnClass} font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 min-h-[36px] md:min-h-[44px] lg:min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-2`}
              >
                <span>{card.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
