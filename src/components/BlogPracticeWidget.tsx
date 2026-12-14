"use client";

import React, { useState, useEffect, useId } from "react";
import Link from "next/link";
import { ResolvedBlogPracticeKit } from "@/data/blogPracticeMap";
import { HskLevel } from "@/types/drill";
import { useLanguage } from "@/context/LanguageContext";
import { speakWithSmartVoice } from "@/lib/tts";
import {
  Target,
  Layers,
  Volume2,
  Timer,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  Headphones,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

interface BlogPracticeWidgetProps {
  slug: string;
  kit: ResolvedBlogPracticeKit;
}

const PREVIEW_LEVELS: HskLevel[] = ["H1", "H2", "H3", "H4", "H5+"];

export const BlogPracticeWidget: React.FC<BlogPracticeWidgetProps> = ({
  slug,
  kit,
}) => {
  const { language } = useLanguage();
  const isVi = language === "vi";
  const baseId = useId();

  const [activeTab, setActiveTab] = useState<"drill" | "vocab">("drill");
  const [selectedLevel, setSelectedLevel] = useState<HskLevel>("H3");
  const [userDraft, setUserDraft] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [revealedPhrases, setRevealedPhrases] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (secondsLeft === null || secondsLeft <= 0) return;
    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          setShowAnswer(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const speakText = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      speakWithSmartVoice(text, { rate: 0.94, speakerSlot: 0 });
    } catch {
      // Ignore browser TTS restriction errors
    }
  };

  const startQuickTimer = () => {
    setShowAnswer(false);
    setSecondsLeft(10);
    speakText(kit.scenario.contextZh);
  };

  const resetTimer = () => {
    setSecondsLeft(null);
    setUserDraft("");
    setShowAnswer(false);
  };

  const idealByLevel = kit.scenario.idealResponsesByLevel?.[selectedLevel];
  const idealAnswerText = idealByLevel?.text || kit.scenario.defaultIdealResponse;
  const idealPinyin = idealByLevel?.pinyin || kit.scenario.defaultIdealPinyin;

  const speechLevelLabel =
    kit.scenario.speechLevelRequired === "formal"
      ? "商务/正式 (Trang trọng)"
      : kit.scenario.speechLevelRequired === "polite"
      ? "礼貌 (Lịch sự)"
      : "口语 (Thân mật)";

  return (
    <section className="glass-navy-card rounded-3xl p-5 sm:p-6 text-white space-y-5 shadow-lg">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FEF08A] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isVi ? kit.badgeVi : kit.badgeEn}</span>
          </span>
          <h2 className="text-lg sm:text-xl font-black text-white leading-snug">
            {isVi
              ? "Thử Phản Xạ 10 Giây Ngay Tại Đây"
              : "Try a 10-Second Reflex Drill Right Here"}
          </h2>
        </div>

        {/* Tab Switcher */}
        <div
          role="tablist"
          className="inline-flex items-center bg-black/25 p-1 rounded-xl border border-white/20 text-xs"
        >
          <button
            id={`${baseId}-tab-drill`}
            type="button"
            role="tab"
            aria-selected={activeTab === "drill"}
            onClick={() => setActiveTab("drill")}
            className={`cursor-pointer px-3 py-1.5 rounded-lg font-extrabold flex items-center gap-1.5 transition-colors ${
              activeTab === "drill"
                ? "bg-[#FEF08A] text-[#1C1917]"
                : "text-red-50 hover:bg-white/10"
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>{isVi ? "Phản xạ 10s" : "10s Drill"}</span>
          </button>
          <button
            id={`${baseId}-tab-vocab`}
            type="button"
            role="tab"
            aria-selected={activeTab === "vocab"}
            onClick={() => setActiveTab("vocab")}
            className={`cursor-pointer px-3 py-1.5 rounded-lg font-extrabold flex items-center gap-1.5 transition-colors ${
              activeTab === "vocab"
                ? "bg-[#FEF08A] text-[#1C1917]"
                : "text-red-50 hover:bg-white/10"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>
              {isVi
                ? `Mẫu câu (${kit.quickPhrases.length})`
                : `Key Phrases (${kit.quickPhrases.length})`}
            </span>
          </button>
        </div>
      </div>

      {/* TAB 1: MINI 10-SECOND REFLEX DRILL */}
      {activeTab === "drill" && (
        <div className="space-y-4">
          {/* Prompt Box */}
          <div className="p-4 rounded-2xl bg-black/25 border border-white/15 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-extrabold text-[#FEF08A]">
                  {isVi
                    ? kit.scenario.speakerRole
                    : kit.scenario.speakerRoleEn || kit.scenario.speakerRole}
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/15 border border-white/25 font-bold text-white">
                  {speechLevelLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => speakText(kit.scenario.contextZh)}
                className="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold text-white transition-colors"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#FEF08A]" />
                <span>{isVi ? "Nghe câu hỏi" : "Listen Prompt"}</span>
              </button>
            </div>

            <p className="font-zh text-base sm:text-lg font-extrabold text-white leading-relaxed">
              “{kit.scenario.contextZh}”
            </p>
            <p className="text-xs font-mono text-amber-100/90">
              {kit.scenario.contextZhPinyin}
            </p>
            <p className="text-xs text-white/85 pt-1 border-t border-white/10">
              <strong className="text-[#FEF08A]">
                {isVi ? "Nhiệm vụ:" : "Mission:"}
              </strong>{" "}
              {isVi
                ? kit.scenario.contextVi
                : kit.scenario.contextMissionEn || kit.scenario.contextVi}
            </p>
          </div>

          {/* Timer + Draft Input */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={userDraft}
              onChange={(e) => setUserDraft(e.target.value)}
              placeholder={
                isVi
                  ? "Gõ nhanh câu trả lời tiếng Trung (chữ Hán hoặc Pinyin)..."
                  : "Type your Chinese reply quickly (Hanzi or Pinyin)..."
              }
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/15 border border-white/25 text-sm text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#FEF08A]"
            />

            {secondsLeft === null ? (
              <button
                type="button"
                onClick={startQuickTimer}
                className="cursor-pointer inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl btn-gamified-amber font-extrabold text-xs shrink-0"
              >
                <Timer className="w-4 h-4" />
                <span>{isVi ? "Bấm giờ 10s" : "Start 10s"}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={resetTimer}
                className="cursor-pointer inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-extrabold text-xs shrink-0 tabular-nums"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{secondsLeft > 0 ? `${secondsLeft}s` : isVi ? "Thử lại" : "Retry"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowAnswer((prev) => !prev)}
              className="cursor-pointer inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-extrabold text-xs shrink-0"
            >
              {showAnswer ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>
                {showAnswer
                  ? isVi
                    ? "Ẩn mẫu"
                    : "Hide Model"
                  : isVi
                  ? "Xem câu mẫu"
                  : "Show Model"}
              </span>
            </button>
          </div>

          {/* Model Answer by HSK Level */}
          {showAnswer && (
            <div className="p-4 rounded-2xl bg-emerald-950/55 border border-emerald-300/35 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#86EFAC]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isVi ? "Câu mẫu theo cấp độ HSK:" : "Model by HSK Level:"}</span>
                </span>
                <div className="flex items-center gap-1">
                  {PREVIEW_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setSelectedLevel(lvl)}
                      className={`cursor-pointer px-2 py-0.5 rounded-md text-[11px] font-extrabold transition-colors ${
                        selectedLevel === lvl
                          ? "bg-[#FEF08A] text-[#1C1917]"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="font-zh text-base font-black text-white">
                    “{idealAnswerText}”
                  </p>
                  {idealPinyin && (
                    <p className="text-xs font-mono text-amber-100">{idealPinyin}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => speakText(idealAnswerText)}
                  className="cursor-pointer p-2 rounded-xl bg-white/15 hover:bg-white/25 text-[#FEF08A] shrink-0"
                  aria-label="Listen model answer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-emerald-100/90 leading-relaxed border-t border-white/10 pt-2">
                {kit.scenario.explanationVi}
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: QUICK PHRASES FLASHCARDS */}
      {activeTab === "vocab" && (
        <div className="grid grid-cols-1 gap-2.5">
          {kit.quickPhrases.map((item, idx) => {
            const key = `${slug}-p-${idx}`;
            const revealed = !!revealedPhrases[key];
            return (
              <div
                key={key}
                className="p-3.5 rounded-2xl bg-black/25 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <p className="font-zh text-sm sm:text-base font-extrabold text-white">
                    {item.phrase}
                  </p>
                  <p className="text-xs font-mono text-amber-100/90">{item.pinyin}</p>
                  {revealed && (
                    <p className="text-xs text-[#FEF08A] font-semibold pt-1">
                      {isVi ? item.meaningVi : item.meaningEn}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => speakText(item.phrase)}
                    className="cursor-pointer p-2 rounded-xl bg-white/15 hover:bg-white/25 text-[#FEF08A]"
                    aria-label="Listen phrase"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedPhrases((prev) => ({ ...prev, [key]: !prev[key] }))
                    }
                    className="cursor-pointer px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-extrabold text-white"
                  >
                    {revealed
                      ? isVi
                        ? "Ẩn nghĩa"
                        : "Hide"
                      : isVi
                      ? "Xem nghĩa"
                      : "Meaning"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Deep Links into Full Practice App */}
      <div className="pt-3 border-t border-white/15 flex flex-wrap items-center gap-2.5">
        <Link
          href={`/?skill=reflex&topic=${kit.topic.id}&utm_source=blog&utm_medium=practice_widget&utm_campaign=${slug}`}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl btn-gamified-amber font-extrabold text-xs"
        >
          <Target className="w-3.5 h-3.5" />
          <span>{isVi ? "Luyện Full Bộ Phản Xạ" : "Full Reflex Drill"}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        <Link
          href={`/?skill=vocab&deck=${kit.vocabDeck.id}&utm_source=blog&utm_medium=practice_widget&utm_campaign=${slug}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-xs transition-colors"
        >
          <Layers className="w-3.5 h-3.5 text-[#FEF08A]" />
          <span>{isVi ? "Flashcard Từ vựng" : "Vocab Flashcards"}</span>
        </Link>

        <Link
          href={`/?skill=listening&deck=${kit.listeningDeck.id}&utm_source=blog&utm_medium=practice_widget&utm_campaign=${slug}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-xs transition-colors"
        >
          <Headphones className="w-3.5 h-3.5 text-[#FEF08A]" />
          <span>{isVi ? "Nghe Dictation" : "Listening & Dictation"}</span>
        </Link>
      </div>
    </section>
  );
};
