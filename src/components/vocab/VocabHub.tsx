"use client";

import React, { useState } from "react";
import { HskLevel, NicheCategory } from "@/types/drill";
import { VocabDeck, VocabMode, VocabProgressMap } from "@/types/skills";
import { VOCAB_DECKS } from "@/data/vocabDecks";
import {
  NICHE_CATEGORY_OPTIONS,
  getNicheCategoryLabel,
  resolveItemCategory,
} from "@/lib/nicheCategories";
import { useLanguage } from "@/context/LanguageContext";
import {
  Briefcase,
  Target,
  Coffee,
  Plane,
  GraduationCap,
  Layers,
  CheckCircle2,
  Sparkles,
  Award,
} from "lucide-react";

interface VocabHubProps {
  progress: VocabProgressMap;
  onStartDeck: (deck: VocabDeck, mode: VocabMode) => void;
}

const DECK_TAGS: Record<string, { vi: string[]; en: string[] }> = {
  "vocab-workplace": {
    vi: ["商务", "Tiến độ", "Hán-Việt"],
    en: ["Office", "Progress", "B2B"],
  },
  "vocab-interview": {
    vi: ["Phỏng vấn", "Song ngữ", "Deal lương"],
    en: ["Interview", "Bilingual", "Salary"],
  },
  "vocab-daily": {
    vi: ["Trà sữa", "Lẩu uyên ương", "Đời sống"],
    en: ["Milk Tea", "Hotpot", "Daily"],
  },
  "vocab-travel": {
    vi: ["Cao tốc", "Alipay", "Hoàn thuế"],
    en: ["High-Speed Rail", "Alipay", "Tax Refund"],
  },
  "vocab-academic": {
    vi: ["Lập luận", "Thành ngữ", "HSK 4–6"],
    en: ["Debate", "Idioms", "HSK 4–6"],
  },
};

export const VocabHub: React.FC<VocabHubProps> = ({ progress, onStartDeck }) => {
  const { language } = useLanguage();
  const [selectedLevel, setSelectedLevel] = useState<HskLevel | "ALL">("ALL");
  const [selectedCategory, setSelectedCategory] = useState<NicheCategory | "ALL">("ALL");

  const isEn = language === "en";

  const totalWords = VOCAB_DECKS.reduce((sum, deck) => sum + deck.words.length, 0);
  const totalMastered = VOCAB_DECKS.reduce((sum, deck) => {
    const masteredIds = progress[deck.id]?.masteredWordIds || [];
    return sum + masteredIds.length;
  }, 0);

  const filteredDecks = VOCAB_DECKS.filter((deck) => {
    const matchLevel =
      selectedLevel === "ALL" ||
      deck.level === selectedLevel ||
      deck.words.some((w) => w.level === selectedLevel);
    const matchCategory =
      selectedCategory === "ALL" ||
      resolveItemCategory(deck.nicheCategory, deck.iconName) === selectedCategory;
    return matchLevel && matchCategory;
  });

  const renderIcon = (iconName: VocabDeck["iconName"]) => {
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

  const levelOptions: Array<HskLevel | "ALL"> = ["ALL", "H1", "H2", "H3", "H4", "H5+"];

  return (
    <div
      id="skill-panel-vocab"
      role="tabpanel"
      aria-labelledby="skill-tab-vocab"
      className="flex flex-col gap-3.5 lg:flex-1 lg:min-h-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-center gap-2.5">
          <h1 className="text-base sm:text-lg font-extrabold text-[#171923] dark:text-[#F8FAFC] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#0EA5E9]" />
            <span>{isEn ? "Chinese Vocabulary Decks" : "Chủ đề từ vựng tiếng Trung"}</span>
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#E0F2FE] dark:bg-sky-500/20 text-[#0369A1] dark:text-[#7DD3FC] border border-[#BAE6FD] dark:border-sky-400/30 tabular-nums">
            {totalMastered}/{totalWords} {isEn ? "words" : "từ"}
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
                    ? "bg-[#0EA5E9] text-white border-[#0284C7]"
                    : "bg-white dark:bg-[#161E2E] text-[#525D73] dark:text-[#94A3B8] border-[#DCE5F5] dark:border-[#2B3A57] hover:border-[#BAE6FD]"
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
          const masteredCount = deckProg?.masteredWordIds.length || 0;
          const totalInDeck = deck.words.length;
          const deckPercent = Math.round((masteredCount / totalInDeck) * 100);
          const tags = DECK_TAGS[deck.id]?.[isEn ? "en" : "vi"] || [];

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
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="inline-flex items-center gap-1 text-[#0284C7] dark:text-[#38BDF8] tabular-nums">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {masteredCount}/{totalInDeck} {isEn ? "words" : "từ"}
                      </span>
                    </span>

                    {deckProg?.bestQuizScore !== undefined && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FCD34D] border border-[#FDE68A] dark:border-amber-400/30 tabular-nums">
                        <Award className="w-3 h-3 text-[#D97706]" />
                        <span>{deckProg.bestQuizScore}%</span>
                      </span>
                    )}
                  </div>

                  <div className="w-full h-2 rounded-full bg-[#E2EAF9] dark:bg-[#1F2A40] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0EA5E9] dark:bg-[#38BDF8] transition-all duration-500"
                      style={{ width: `${Math.max(10, deckPercent)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onStartDeck(deck, "flashcard")}
                  className="cursor-pointer py-2 px-3 rounded-xl btn-gamified-sky font-extrabold text-xs flex items-center justify-center gap-1.5 min-h-[40px]"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Flashcard</span>
                </button>
                <button
                  type="button"
                  onClick={() => onStartDeck(deck, "quiz")}
                  className="cursor-pointer py-2 px-3 rounded-xl btn-gamified-green font-extrabold text-xs flex items-center justify-center gap-1.5 min-h-[40px]"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isEn ? "Quick Quiz" : "Quiz nhanh"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
