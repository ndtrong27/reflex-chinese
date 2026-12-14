"use client";

import React from "react";
import { DrillTopic, HskLevel } from "@/types/drill";
import {
  Briefcase,
  Target,
  Coffee,
  Plane,
  GraduationCap,
  ArrowRight,
  Clock,
  Award,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface TopicCardProps {
  topic: DrillTopic;
  targetLevel?: HskLevel;
  onSelect: (topic: DrillTopic) => void;
  bestAvgTime?: number;
}

const TOPIC_TAGS: Record<
  string,
  { vi: string[]; en: string[]; ko: string[]; ja: string[] }
> = {
  "workplace-meetings": {
    vi: ["합쇼체", "Deadline", "Hoesik"],
    en: ["Honorifics", "Deadlines", "Hoesik"],
    ko: ["합쇼체", "일정 조정", "회식"],
    ja: ["敬語", "納期調整", "会食"],
  },
  "job-interview": {
    vi: ["자기소개", "Lý do ứng tuyển", "Câu hỏi ngược"],
    en: ["Self-Intro", "Motivation", "Q&A"],
    ko: ["자기소개", "지원동기", "역질문"],
    ja: ["自己紹介", "志望動機", "逆質問"],
  },
  "daily-smalltalk": {
    vi: ["Cafe Seoul", "Độ cay", "Olive Young"],
    en: ["Seoul Café", "Spice Level", "Shopping"],
    ko: ["카페 주문", "맵기 조절", "올리브영"],
    ja: ["カフェ注文", "辛さ調整", "買い物"],
  },
  "travel-emergencies": {
    vi: ["Incheon", "T-money", "Tax Refund"],
    en: ["Incheon", "Subway", "Tax Refund"],
    ko: ["입국 심사", "지하철 환승", "즉시 환급"],
    ja: ["入国審査", "地下鉄乗換", "免税"],
  },
  "academic-debate": {
    vi: ["Hỏi thầy cô", "Bài nhóm", "HSK Nói"],
    en: ["Ask Teacher", "Group Work", "HSK"],
    ko: ["선생님 질문", "조별과제", "토픽 말하기"],
    ja: ["先生に質問", "グループ課題", "HSK"],
  },
};

export const TopicCard: React.FC<TopicCardProps> = ({
  topic,
  targetLevel = "H3",
  onSelect,
  bestAvgTime,
}) => {
  const { language, t } = useLanguage();

  const renderIconBox = () => {
    switch (topic.iconName) {
      case "Briefcase":
        return {
          box: "bg-[#DBEAFE] dark:bg-blue-500/20 border-[#BFDBFE] dark:border-blue-400/30",
          icon: <Briefcase className="w-5 h-5 text-[#DC2626] dark:text-[#60A5FA]" />,
          bar: "bg-[#DC2626]",
        };
      case "Target":
        return {
          box: "bg-[#FFE4E6] dark:bg-rose-500/20 border-[#FECDD3] dark:border-rose-400/30",
          icon: <Target className="w-5 h-5 text-[#E11D48] dark:text-[#FB7185]" />,
          bar: "bg-[#DC2626]",
        };
      case "Coffee":
        return {
          box: "bg-[#FEF3C7] dark:bg-amber-500/20 border-[#FDE68A] dark:border-amber-400/30",
          icon: <Coffee className="w-5 h-5 text-[#D97706] dark:text-[#FBBF24]" />,
          bar: "bg-[#DC2626]",
        };
      case "Plane":
        return {
          box: "bg-[#DCFCE7] dark:bg-emerald-500/20 border-[#BBF7D0] dark:border-emerald-400/30",
          icon: <Plane className="w-5 h-5 text-[#16A34A] dark:text-[#4ADE80]" />,
          bar: "bg-[#DC2626]",
        };
      case "GraduationCap":
        return {
          box: "bg-[#EDE9FE] dark:bg-violet-500/20 border-[#DDD6FE] dark:border-violet-400/30",
          icon: <GraduationCap className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA]" />,
          bar: "bg-[#0EA5E9]",
        };
      default:
        return {
          box: "bg-[#DBEAFE] dark:bg-blue-500/20 border-[#BFDBFE] dark:border-blue-400/30",
          icon: <Briefcase className="w-5 h-5 text-[#DC2626] dark:text-[#60A5FA]" />,
          bar: "bg-[#DC2626]",
        };
    }
  };

  const iconStyle = renderIconBox();

  const primaryTitle =
    language === "vi"
      ? topic.titleVi
      : language === "ko" && topic.titleZh
      ? topic.titleZh
      : topic.titleEn;

  const tags =
    TOPIC_TAGS[topic.id]?.[language] || TOPIC_TAGS[topic.id]?.vi || [];

  const progressWidth = bestAvgTime
    ? Math.min(100, Math.max(60, Math.round(115 - bestAvgTime * 10)))
    : 15;

  return (
    <div className="glass-card rounded-2xl p-4 flex flex-col justify-between gap-3 group relative overflow-hidden">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${iconStyle.box}`}
            >
              {iconStyle.icon}
            </div>
            <h2 className="text-sm sm:text-base font-extrabold text-[#171923] dark:text-[#F8FAFC] group-hover:text-[#DC2626] dark:group-hover:text-[#60A5FA] transition-colors tracking-tight leading-snug line-clamp-2">
              {primaryTitle}
            </h2>
          </div>

          <span className="shrink-0 text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-[#DBEAFE] dark:bg-blue-500/20 text-[#B91C1C] dark:text-[#93C5FD] border border-[#BFDBFE] dark:border-blue-400/30">
            {targetLevel}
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
            <span className="inline-flex items-center gap-1 text-[#525D73] dark:text-[#94A3B8]">
              <Clock className="w-3.5 h-3.5 text-[#DC2626] dark:text-[#60A5FA]" />
              <span>
                {topic.scenarios.length} {t.topicCard.scenariosCount}
              </span>
            </span>

            {bestAvgTime ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-[#FCD34D] border border-[#FDE68A] dark:border-amber-400/30 tabular-nums">
                <Award className="w-3 h-3 text-[#D97706] dark:text-[#FBBF24] shrink-0" />
                <span>{bestAvgTime.toFixed(1)}s</span>
              </span>
            ) : (
              <span className="text-[#78716C] dark:text-slate-400 font-semibold">
                {t.topicCard.notPracticed}
              </span>
            )}
          </div>

          <div className="w-full h-2 rounded-full bg-[#E2EAF9] dark:bg-[#1F2A40] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${iconStyle.bar}`}
              style={{ width: `${progressWidth}%` }}
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelect(topic)}
        aria-label={`${t.topicCard.startDrill}: ${primaryTitle}`}
        className="cursor-pointer w-full py-2 px-4 rounded-xl btn-gamified-green font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-2"
      >
        <span>{t.topicCard.startDrill}</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </button>
    </div>
  );
};
