"use client";

import React, { useState } from "react";
import { HskLevel, NicheCategory } from "@/types/drill";
import { ListeningDeck, ListeningProgressMap } from "@/types/skills";
import { LISTENING_DECKS } from "@/data/listeningDecks";
import {
  NICHE_CATEGORY_OPTIONS,
  getNicheCategoryLabel,
  resolveItemCategory,
} from "@/lib/nicheCategories";
import { useLanguage } from "@/context/LanguageContext";
import {
  Headphones,
  Briefcase,
  Target,
  Coffee,
  Plane,
  GraduationCap,
  Clock,
  Award,
  Volume2,
  ArrowRight,
  FileText,
} from "lucide-react";

interface ListeningHubProps {
  progress: ListeningProgressMap;
  onStartDeck: (deck: ListeningDeck) => void;
}

const LISTENING_TAGS: Record<string, { vi: string[]; en: string[] }> = {
  "listen-standup": {
    vi: ["Họp tuần", "Tiến độ", "商务"],
    en: ["Standup", "Progress", "Formal"],
  },
  "listen-coffee": {
    vi: ["Trà sữa", "Ít đá", "Alipay"],
    en: ["Milk Tea", "Ordering", "QR Pay"],
  },
  "listen-interview": {
    vi: ["Phỏng vấn HR", "Thử việc", "Hybrid"],
    en: ["HR Screen", "Probation", "Hybrid"],
  },
  "listen-airport": {
    vi: ["Phố Đông", "Đổi cổng", "Delay"],
    en: ["Airport", "Gate Change", "Delay"],
  },
  "listen-pitch": {
    vi: ["Thảo luận", "Phản xạ", "HSK 4–5"],
    en: ["Discussion", "Reflex", "HSK 4–5"],
  },
};

export const ListeningHub: React.FC<ListeningHubProps> = ({
  progress,
  onStartDeck,
}) => {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [selectedLevel, setSelectedLevel] = useState<HskLevel | "ALL">("ALL");
  const [selectedCategory, setSelectedCategory] = useState<NicheCategory | "ALL">("ALL");

  const totalDecks = LISTENING_DECKS.length;
  const completedDecks = LISTENING_DECKS.filter(
    (deck) => (progress[deck.id]?.completedCount || 0) > 0
  ).length;

  const filteredDecks = LISTENING_DECKS.filter((deck) => {
    const matchLevel = selectedLevel === "ALL" || deck.level === selectedLevel;
    const matchCategory =
      selectedCategory === "ALL" ||
      resolveItemCategory(deck.nicheCategory, deck.iconName) === selectedCategory;
    return matchLevel && matchCategory;
  });

  const renderIcon = (iconName: ListeningDeck["iconName"]) => {
    switch (iconName) {
      case "Briefcase":
        return {
          box: "bg-[#DBEAFE] dark:bg-blue-500/20 border-[#BFDBFE] dark:border-blue-400/30",
          icon: <Briefcase className="w-5 h-5 text-[#DC2626] dark:text-[#60A5FA]" />,
        };
      case "Target":
        return {
          box: "bg-[#FFE4E6] dark:bg-rose-500/20 border-[#FECDD3] dark:border-rose-400/30",
          icon: <Target className="w-5 h-5 text-[#E11D48] dark:text-[#FB7185]" />,
        };
      case "Coffee":
        return {
          box: "bg-[#FEF3C7] dark:bg-amber-500/20 border-[#FDE68A] dark:border-amber-400/30",
          icon: <Coffee className="w-5 h-5 text-[#D97706] dark:text-[#FBBF24]" />,
        };
      case "Plane":
        return {
          box: "bg-[#DCFCE7] dark:bg-emerald-500/20 border-[#BBF7D0] dark:border-emerald-400/30",
          icon: <Plane className="w-5 h-5 text-[#16A34A] dark:text-[#4ADE80]" />,
        };
      case "GraduationCap":
        return {
          box: "bg-[#EDE9FE] dark:bg-violet-500/20 border-[#DDD6FE] dark:border-violet-400/30",
          icon: <GraduationCap className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA]" />,
        };
    }
  };

  const levelOptions: Array<HskLevel | "ALL"> = ["ALL", "H2", "H3", "H4"];

  return (
    <div
      id="skill-panel-listening"
      role="tabpanel"
      aria-labelledby="skill-tab-listening"
      className="flex flex-col gap-3.5 lg:flex-1 lg:min-h-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-center gap-2.5">
          <h1 className="text-base sm:text-lg font-extrabold text-[#171923] dark:text-[#F8FAFC] flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-[#F59E0B]" />
            <span>{isEn ? "Chinese Listening Tracks" : "Chủ đề luyện nghe tiếng Trung"}</span>
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FCD34D] border border-[#FDE68A] dark:border-amber-400/30 tabular-nums">
            {completedDecks}/{totalDecks} {isEn ? "tracks" : "bài nghe"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {levelOptions.map((lvl) => {
            const isSelected = selectedLevel === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`cursor-pointer px-2.5 py-1 rounded-full text-xs font-extrabold border-2 transition-all ${
                  isSelected
                    ? "bg-[#F59E0B] text-white border-[#D97706]"
                    : "bg-white dark:bg-[#161E2E] text-[#525D73] dark:text-[#94A3B8] border-[#DCE5F5] dark:border-[#2B3A57] hover:border-[#FDE68A]"
                }`}
              >
                {lvl === "ALL" ? (isEn ? "All" : "Tất cả") : lvl}
              </button>
            );
          })}
        </div>
      </div>

      {/* Niche Category Filter Row */}
      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
        {NICHE_CATEGORY_OPTIONS.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`cursor-pointer px-3 py-1 rounded-full text-xs font-extrabold border-2 transition-all ${
                isSelected
                  ? "bg-[#DC2626] text-white border-[#B91C1C]"
                  : "bg-white dark:bg-[#161E2E] text-[#525D73] dark:text-[#94A3B8] border-[#DCE5F5] dark:border-[#2B3A57] hover:border-[#93C5FD]"
              }`}
            >
              {getNicheCategoryLabel(cat.id, language)}
            </button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:flex-1 lg:min-h-0 lg:auto-rows-fr">
        {filteredDecks.map((deck) => {
          const iconStyle = renderIcon(deck.iconName);
          const deckProg = progress[deck.id];
          const bestScore = deckProg?.bestScore;
          const tags = LISTENING_TAGS[deck.id]?.[isEn ? "en" : "vi"] || [];

          return (
            <div
              key={deck.id}
              className="glass-card rounded-2xl p-4 flex flex-col justify-between gap-3 group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${iconStyle.box}`}
                    >
                      {iconStyle.icon}
                    </div>
                    <h2 className="text-sm sm:text-base font-extrabold text-[#171923] dark:text-[#F8FAFC] leading-snug line-clamp-2">
                      {isEn ? deck.titleEn : deck.titleVi}
                    </h2>
                  </div>

                  <span className="shrink-0 text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-[#DBEAFE] dark:bg-blue-500/20 text-[#B91C1C] dark:text-[#93C5FD] border border-[#BFDBFE] dark:border-blue-400/30">
                    {deck.level}
                  </span>
                </div>

                {tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-lg text-[11px] font-bold bg-[#F0F4FC] dark:bg-[#1F2A40] text-[#525D73] dark:text-[#CBD5E1] border border-[#DCE5F5] dark:border-[#2B3A57]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-bold gap-2">
                    <span className="inline-flex items-center gap-1 text-[#525D73] dark:text-[#94A3B8]">
                      <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>{deck.durationLabel}</span>
                      <span>·</span>
                      <FileText className="w-3.5 h-3.5 text-[#DC2626]" />
                      <span>
                        {deck.comprehensionQuestions.length + deck.dictationItems.length}{" "}
                        {isEn ? "tasks" : "câu"}
                      </span>
                    </span>

                    {bestScore !== undefined && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FCD34D] border border-[#FDE68A] dark:border-amber-400/30 tabular-nums">
                        <Award className="w-3 h-3 text-[#D97706]" />
                        <span>{bestScore}%</span>
                      </span>
                    )}
                  </div>

                  <div className="w-full h-2 rounded-full bg-[#E2EAF9] dark:bg-[#1F2A40] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#F59E0B] dark:bg-[#FBBF24] transition-all duration-500"
                      style={{ width: `${bestScore ? Math.max(20, bestScore) : 10}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onStartDeck(deck)}
                className="cursor-pointer w-full py-2 px-4 rounded-xl btn-gamified-green font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 min-h-[40px]"
              >
                <Headphones className="w-4 h-4" />
                <span>{isEn ? "Start Listening" : "Bắt đầu nghe"}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
