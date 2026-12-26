"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { SkillTabs } from "@/components/SkillTabs";
import { TopicCard } from "@/components/TopicCard";
import { DrillSession } from "@/components/DrillSession";
import { ResultSummary } from "@/components/ResultSummary";
import { PricingModal } from "@/components/PricingModal";
import { StatsDrawer } from "@/components/StatsDrawer";
import { KunLogo } from "@/components/KunLogo";
import { YouTubeLink } from "@/components/YouTubeLink";
import { VocabHub } from "@/components/vocab/VocabHub";
import { VocabSession } from "@/components/vocab/VocabSession";
import { ListeningHub } from "@/components/listening/ListeningHub";
import { ListeningSession } from "@/components/listening/ListeningSession";
import { DRILL_TOPICS } from "@/data/topics";
import { VOCAB_DECKS } from "@/data/vocabDecks";
import { LISTENING_DECKS } from "@/data/listeningDecks";
import {
  DrillTopic,
  QuestionResult,
  ReflexSpeedLevel,
  HskLevel,
  NicheCategory,
  SessionResult,
  UserStats,
} from "@/types/drill";
import {
  NICHE_CATEGORY_OPTIONS,
  getNicheCategoryLabel,
  resolveItemCategory,
} from "@/lib/nicheCategories";
import {
  SkillTabId,
  VocabDeck,
  VocabMode,
  VocabProgressMap,
  ListeningDeck,
  ListeningProgressMap,
} from "@/types/skills";
import {
  Zap,
  Target,
  Flame,
  Sparkles,
  Sliders,
  Minus,
  Plus,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { markStudyPlanResourceCompleted } from "@/lib/studyPlanStorage";
import {
  EMPTY_USER_STATS,
  createEmptyLearningProgress,
  hasMeaningfulLearningProgress,
  loadGuestLearningProgress,
  saveGuestLearningProgress,
  clearGuestLearningProgress,
  fetchRemoteLearningProgress,
  saveRemoteLearningProgress,
  type UserLearningProgress,
} from "@/lib/learningProgressStorage";

const HSK_LEVELS: HskLevel[] = ["H1", "H2", "H3", "H4", "H5+"];

export default function Home() {
  const { language, t } = useLanguage();
  const { user, isLoading: isAuthLoading } = useAuth();
  const prevUserIdRef = useRef<string | null>(null);
  const isEn = language === "en";

  // Active Skill Tab: null (Homepage 3 cards) | Reflex | Vocabulary | Listening
  const [activeSkill, setActiveSkill] = useState<SkillTabId | null>(null);

  // Reflex state
  const [activeTopic, setActiveTopic] = useState<DrillTopic | null>(null);
  const [isDrillActive, setIsDrillActive] = useState(false);
  const [completedResults, setCompletedResults] = useState<QuestionResult[] | null>(null);
  const [speedLevel, setSpeedLevel] = useState<ReflexSpeedLevel>("standard");
  const [customSeconds, setCustomSeconds] = useState<number>(8);
  const [isCustomPopoverOpen, setIsCustomPopoverOpen] = useState(false);
  const [targetLevel, setTargetLevel] = useState<HskLevel>("H3");
  const [soundEnabled, setSoundEnabled] = useState(true);

  const customPopoverRef = useRef<HTMLDivElement>(null);

  // Vocabulary state
  const [activeVocabDeck, setActiveVocabDeck] = useState<VocabDeck | null>(null);
  const [activeVocabMode, setActiveVocabMode] = useState<VocabMode>("flashcard");
  const [vocabProgress, setVocabProgress] = useState<VocabProgressMap>({});

  // Listening state
  const [activeListeningDeck, setActiveListeningDeck] = useState<ListeningDeck | null>(null);
  const [listeningProgress, setListeningProgress] = useState<ListeningProgressMap>({});

  // Modals & Drawers
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [isStatsOpen, setIsStatsOpen] = useState(false);

  const [stats, setStats] = useState<UserStats>(() => ({ ...EMPTY_USER_STATS }));

  const [history, setHistory] = useState<SessionResult[]>([]);
  const [bestTimes, setBestTimes] = useState<Record<string, number>>({});
  const [selectedCategory, setSelectedCategory] = useState<NicheCategory | "ALL">("ALL");

  // Close custom speed popover on outside click or Escape
  useEffect(() => {
    if (!isCustomPopoverOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (customPopoverRef.current && !customPopoverRef.current.contains(e.target as Node)) {
        setIsCustomPopoverOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCustomPopoverOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCustomPopoverOpen]);

  // Hydrate saved progress & URL ?skill= param
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const params = new URLSearchParams(window.location.search);
        const urlSkill = params.get("skill") as SkillTabId | null;
        const urlTopicId = params.get("topic");
        const urlDeckId = params.get("deck");
        if (urlSkill === "reflex" || urlSkill === "vocab" || urlSkill === "listening") {
          setActiveSkill(urlSkill);
          if (urlSkill === "reflex" && urlTopicId) {
            const matchedTopic = DRILL_TOPICS.find((item) => item.id === urlTopicId);
            if (matchedTopic) {
              setActiveTopic(matchedTopic);
              setIsDrillActive(true);
            }
          } else if (urlSkill === "vocab" && urlDeckId) {
            const matchedDeck = VOCAB_DECKS.find((item) => item.id === urlDeckId);
            if (matchedDeck) {
              setActiveVocabDeck(matchedDeck);
            }
          } else if (urlSkill === "listening" && urlDeckId) {
            const matchedDeck = LISTENING_DECKS.find((item) => item.id === urlDeckId);
            if (matchedDeck) {
              setActiveListeningDeck(matchedDeck);
            }
          }
        }
      } catch {
        // Fallback to default state
      }
    }
  }, []);
  useEffect(() => {
    if (isAuthLoading) return;
    let cancelled = false;
    const currentUserId = user?.id ?? null;
    const wasSignedIn = prevUserIdRef.current !== null;
    prevUserIdRef.current = currentUserId;

    const applyProgress = (p: UserLearningProgress) => {
      setStats(p.stats); setHistory(p.history); setBestTimes(p.bestTimes);
      setVocabProgress(p.vocabProgress); setListeningProgress(p.listeningProgress);
      setSpeedLevel(p.preferences.speedLevel); setCustomSeconds(p.preferences.customSeconds); setTargetLevel(p.preferences.targetLevel);
    };

    async function syncProgress() {
      if (!currentUserId) {
        if (wasSignedIn) {
          setActiveTopic(null); setIsDrillActive(false); setCompletedResults(null);
          setActiveVocabDeck(null); setActiveListeningDeck(null); setIsStatsOpen(false);
        }
        const guest = loadGuestLearningProgress();
        if (!cancelled) applyProgress(guest ?? createEmptyLearningProgress());
        return;
      }
      try {
        const remote = await fetchRemoteLearningProgress(currentUserId);
        if (cancelled) return;
        if (remote) { applyProgress(remote); clearGuestLearningProgress(); }
        else {
          const guest = loadGuestLearningProgress();
          if (guest && hasMeaningfulLearningProgress(guest)) {
            const migrated = await saveRemoteLearningProgress(guest, currentUserId);
            clearGuestLearningProgress();
            if (!cancelled) applyProgress(migrated);
          } else {
            clearGuestLearningProgress();
            if (!cancelled) applyProgress(createEmptyLearningProgress());
          }
        }
      } catch (err) {
        console.error("[ReflexChinese] Failed to load progress:", err);
        if (!cancelled) applyProgress(createEmptyLearningProgress());
      }
    }
    void syncProgress();
    return () => { cancelled = true; };
  }, [user?.id, isAuthLoading]);


  const handleSelectSkill = (skill: SkillTabId) => {
    setActiveSkill(skill);
    setActiveTopic(null);
    setIsDrillActive(false);
    setCompletedResults(null);
    setActiveVocabDeck(null);
    setActiveListeningDeck(null);
    setIsCustomPopoverOpen(false);

    if (typeof window !== "undefined") {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("skill", skill);
        window.history.replaceState({}, "", url.toString());
      } catch {
        // Ignore URL update errors
      }
    }
  };

  const handleBackToSkillHome = () => {
    setActiveSkill(null);
    setActiveTopic(null);
    setIsDrillActive(false);
    setCompletedResults(null);
    setActiveVocabDeck(null);
    setActiveListeningDeck(null);
    setIsCustomPopoverOpen(false);

    if (typeof window !== "undefined") {
      try {
        const url = new URL(window.location.href);
        url.searchParams.delete("skill");
        window.history.replaceState({}, "", url.toString());
      } catch {
        // Ignore URL update errors
      }
    }
  };

  const persistLearningProgress = (overrides: {
    stats?: UserStats; history?: SessionResult[]; bestTimes?: Record<string, number>;
    vocabProgress?: VocabProgressMap; listeningProgress?: ListeningProgressMap;
    speedLevel?: ReflexSpeedLevel; customSeconds?: number; targetLevel?: HskLevel;
  }) => {
    const nextProgress: UserLearningProgress = {
      stats: overrides.stats ?? stats,
      history: overrides.history ?? history,
      bestTimes: overrides.bestTimes ?? bestTimes,
      vocabProgress: overrides.vocabProgress ?? vocabProgress,
      listeningProgress: overrides.listeningProgress ?? listeningProgress,
      preferences: {
        speedLevel: overrides.speedLevel ?? speedLevel,
        customSeconds: overrides.customSeconds ?? customSeconds,
        targetLevel: overrides.targetLevel ?? targetLevel,
      },
    };
    if (user) {
      void saveRemoteLearningProgress(nextProgress, user.id).catch((err) => console.error("[ReflexChinese] Save failed:", err));
    } else {
      saveGuestLearningProgress(nextProgress);
    }
  };
  const handleSpeedLevelChange = (level: ReflexSpeedLevel) => { setSpeedLevel(level); if (level !== "custom") setIsCustomPopoverOpen(false); persistLearningProgress({ speedLevel: level }); };
  const handleCustomSecondsChange = (seconds: number) => { setCustomSeconds(seconds); persistLearningProgress({ customSeconds: seconds }); };
  const handleTargetLevelChange = (level: HskLevel) => { setTargetLevel(level); persistLearningProgress({ targetLevel: level }); };
  const saveUserData = (newStats: UserStats, newHistory: SessionResult[], newBestTimes: Record<string, number>) => {
    setStats(newStats); setHistory(newHistory); setBestTimes(newBestTimes);
    persistLearningProgress({ stats: newStats, history: newHistory, bestTimes: newBestTimes });
  };
  const handleSelectTopic = (topic: DrillTopic) => {
    setIsCustomPopoverOpen(false);
    setActiveTopic(topic);
    setIsDrillActive(true);
    setCompletedResults(null);
  };

  const handleCompleteDrill = (results: QuestionResult[]) => {
    if (!activeTopic) return;

    const validResults = results.filter((r) => !r.timedOut);
    const avgTime =
      validResults.length > 0
        ? validResults.reduce((acc, r) => acc + r.reactionTimeSeconds, 0) / validResults.length
        : 10;
    const fastest =
      validResults.length > 0
        ? Math.min(...validResults.map((r) => r.reactionTimeSeconds))
        : 0;
    const score = Math.round(
      results.reduce((acc, r) => acc + r.score, 0) / results.length
    );

    const newSession: SessionResult = {
      topicId: activeTopic.id,
      topicTitle: activeTopic.titleVi,
      completedAt: new Date().toLocaleDateString("vi-VN", {
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      results,
      avgReactionTimeSeconds: avgTime,
      totalScore: score,
      fastestResponseSeconds: fastest,
    };

    const newHistory = [newSession, ...history];
    const prevBest = bestTimes[activeTopic.id] || 999;
    const newBestTimes = {
      ...bestTimes,
      [activeTopic.id]: Math.min(prevBest, avgTime),
    };

    const newStats: UserStats = {
      ...stats,
      totalSessionsCompleted: stats.totalSessionsCompleted + 1,
      totalQuestionsAnswered: stats.totalQuestionsAnswered + results.length,
      avgReactionTimeSeconds:
        (stats.avgReactionTimeSeconds * stats.totalSessionsCompleted + avgTime) /
        (stats.totalSessionsCompleted + 1),
      masteredPhrasesCount: stats.masteredPhrasesCount + validResults.length,
    };

    saveUserData(newStats, newHistory, newBestTimes);
    setCompletedResults(results);
    setIsDrillActive(false);
    void markStudyPlanResourceCompleted("reflex", activeTopic.id, user?.id);
  };

  const handleCompleteVocab = (result: {
    deckId: string;
    masteredWordIds: string[];
    quizScore?: number;
    answeredCount: number;
  }) => {
    const prevEntry = vocabProgress[result.deckId];
    const prevMasteredCount = prevEntry?.masteredWordIds.length || 0;
    const newlyMastered = Math.max(0, result.masteredWordIds.length - prevMasteredCount);

    const nextVocabProgress: VocabProgressMap = {
      ...vocabProgress,
      [result.deckId]: {
        masteredWordIds: result.masteredWordIds,
        bestQuizScore:
          result.quizScore !== undefined
            ? Math.max(prevEntry?.bestQuizScore ?? 0, result.quizScore)
            : prevEntry?.bestQuizScore,
        lastPracticedAt: new Date().toLocaleDateString("vi-VN"),
      },
    };

    const nextStats: UserStats = { ...stats, totalSessionsCompleted: stats.totalSessionsCompleted + 1, totalQuestionsAnswered: stats.totalQuestionsAnswered + result.answeredCount, masteredPhrasesCount: stats.masteredPhrasesCount + newlyMastered };
    setVocabProgress(nextVocabProgress);
    setStats(nextStats);
    persistLearningProgress({ stats: nextStats, vocabProgress: nextVocabProgress });
    void markStudyPlanResourceCompleted("vocab", result.deckId, user?.id);
  };

  const handleCompleteListening = (result: {
    deckId: string;
    scorePercent: number;
    answeredCount: number;
  }) => {
    const prevEntry = listeningProgress[result.deckId];
    const nextListeningProgress: ListeningProgressMap = {
      ...listeningProgress,
      [result.deckId]: {
        bestScore: Math.max(prevEntry?.bestScore ?? 0, result.scorePercent),
        completedCount: (prevEntry?.completedCount ?? 0) + 1,
        lastPracticedAt: new Date().toLocaleDateString("vi-VN"),
      },
    };

    const nextStats: UserStats = { ...stats, totalSessionsCompleted: stats.totalSessionsCompleted + 1, totalQuestionsAnswered: stats.totalQuestionsAnswered + result.answeredCount, masteredPhrasesCount: stats.masteredPhrasesCount + (result.scorePercent >= 75 ? 2 : 1) };
    setListeningProgress(nextListeningProgress);
    setStats(nextStats);
    persistLearningProgress({ stats: nextStats, listeningProgress: nextListeningProgress });
    void markStudyPlanResourceCompleted("listening", result.deckId, user?.id);
  };

  const handleRetry = () => {
    setIsDrillActive(true);
    setCompletedResults(null);
  };

  const handleHome = () => {
    setActiveTopic(null);
    setIsDrillActive(false);
    setCompletedResults(null);
  };

  // Progress counts for SkillTabs & toolbar badges
  const reflexTopicsCompleted = DRILL_TOPICS.filter((topic) => Boolean(bestTimes[topic.id])).length;
  const vocabWordsTotal = VOCAB_DECKS.reduce((sum, d) => sum + d.words.length, 0);
  const vocabWordsMastered = VOCAB_DECKS.reduce(
    (sum, d) => sum + (vocabProgress[d.id]?.masteredWordIds.length || 0),
    0
  );
  const listeningDecksCompleted = LISTENING_DECKS.filter(
    (d) => (listeningProgress[d.id]?.completedCount || 0) > 0
  ).length;

  const isInActiveSession =
    (isDrillActive && Boolean(activeTopic)) ||
    (Boolean(completedResults) && Boolean(activeTopic)) ||
    Boolean(activeVocabDeck) ||
    Boolean(activeListeningDeck);

  const isHomepage = !isInActiveSession && activeSkill === null;
  const isSkillHub = !isInActiveSession && activeSkill !== null;

  const outerLayoutClass = isHomepage
    ? "h-dvh max-h-dvh overflow-hidden"
    : isSkillHub
    ? "min-h-screen lg:h-dvh lg:max-h-dvh lg:overflow-hidden"
    : "min-h-screen";

  const mainLayoutClass = isHomepage
    ? "flex-1 min-h-0 flex flex-col max-w-6xl w-full mx-auto px-4 sm:px-6 py-2 sm:py-4 overflow-hidden"
    : isSkillHub
    ? "flex-1 lg:min-h-0 flex flex-col max-w-6xl w-full mx-auto px-4 sm:px-6 pt-3.5 pb-16 lg:py-3.5 gap-3.5"
    : "flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 pb-24 sm:pb-16 space-y-7";

  return (
    <div
      className={`${outerLayoutClass} flex flex-col kun-ocean-canvas text-[#1C1917] dark:text-[#F8FAFC] selection:bg-[#DCFCE7] selection:text-[#15803D] dark:selection:bg-emerald-500/30 dark:selection:text-white transition-colors duration-300`}
    >
      {/* Crisp Gamified Top Navbar */}
      <Header
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onOpenPricing={() => setIsPricingOpen(true)}
        onLogoClick={handleBackToSkillHome}
      />

      <main className={mainLayoutClass}>
        {/* Top 3-Skill Selector (Full 3 cards on Homepage, compact bar inside a skill) */}
        {!isInActiveSession && (
          <SkillTabs
            activeSkill={activeSkill}
            onSelectSkill={handleSelectSkill}
            onBackHome={handleBackToSkillHome}
            reflexTopicsCompleted={reflexTopicsCompleted}
            reflexTopicsTotal={DRILL_TOPICS.length}
            vocabWordsMastered={vocabWordsMastered}
            vocabWordsTotal={vocabWordsTotal}
            listeningDecksCompleted={listeningDecksCompleted}
            listeningDecksTotal={LISTENING_DECKS.length}
          />
        )}

        {/* ============================================================ */}
        {/* ACTIVE SESSIONS (Reflex / Vocab / Listening)                 */}
        {/* ============================================================ */}
        {isDrillActive && activeTopic ? (
          <DrillSession
            topic={activeTopic}
            speedLevel={speedLevel}
            customSeconds={customSeconds}
            targetLevel={targetLevel}
            soundEnabled={soundEnabled}
            onComplete={handleCompleteDrill}
            onExit={handleHome}
          />
        ) : completedResults && activeTopic ? (
          <ResultSummary
            topicTitle={language !== "vi" ? activeTopic.titleEn : activeTopic.titleVi}
            results={completedResults}
            onRetry={handleRetry}
            onHome={handleHome}
            onOpenPricing={() => setIsPricingOpen(true)}
          />
        ) : activeVocabDeck ? (
          <VocabSession
            deck={activeVocabDeck}
            initialMode={activeVocabMode}
            soundEnabled={soundEnabled}
            initialMasteredIds={vocabProgress[activeVocabDeck.id]?.masteredWordIds || []}
            onComplete={handleCompleteVocab}
            onExit={() => setActiveVocabDeck(null)}
          />
        ) : activeListeningDeck ? (
          <ListeningSession
            deck={activeListeningDeck}
            onComplete={handleCompleteListening}
            onExit={() => setActiveListeningDeck(null)}
          />
        ) : activeSkill === null ? null : activeSkill === "vocab" ? (
          /* ============================================================ */
          /* TAB 2: LUYỆN TỪ VỰNG (UNIFIED SINGLE-PAGE HUB)               */
          /* ============================================================ */
          <VocabHub
            progress={vocabProgress}
            onStartDeck={(deck, mode) => {
              setActiveVocabDeck(deck);
              setActiveVocabMode(mode);
            }}
          />
        ) : activeSkill === "listening" ? (
          /* ============================================================ */
          /* TAB 3: LUYỆN NGHE (UNIFIED SINGLE-PAGE HUB)                  */
          /* ============================================================ */
          <ListeningHub
            progress={listeningProgress}
            onStartDeck={(deck) => setActiveListeningDeck(deck)}
          />
        ) : (
          /* ============================================================ */
          /* TAB 1: LUYỆN PHẢN XẠ (UNIFIED SINGLE-PAGE HUB)               */
          /* ============================================================ */
          <div
            id="skill-panel-reflex"
            role="tabpanel"
            aria-labelledby="skill-tab-reflex"
            className="flex flex-col gap-3.5 lg:flex-1 lg:min-h-0"
          >
            {/* Unified Single-Row Toolbar: Title + Compact Speed Pills + CEFR Pills */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 shrink-0">
              {/* Left: Title + Progress Pill */}
              <div className="flex items-center gap-2.5">
                <h1 className="text-base sm:text-lg font-extrabold text-[#171923] dark:text-[#F8FAFC] flex items-center gap-2">
                  <Target className="w-5 h-5 text-[#DC2626] dark:text-[#60A5FA]" />
                  <span>{t.hero.scenariosTitle}</span>
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#DBEAFE] dark:bg-blue-500/20 text-[#B91C1C] dark:text-[#93C5FD] border border-[#BFDBFE] dark:border-blue-400/30 tabular-nums">
                  {reflexTopicsCompleted}/{DRILL_TOPICS.length}{" "}
                  {isEn ? "topics" : "chủ đề"}
                </span>
              </div>

              {/* Right: Speed Pills (with Custom Popover) + CEFR Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Compact Speed Selector Pills */}
                <div
                  ref={customPopoverRef}
                  className="relative inline-flex items-center gap-1 p-1 rounded-full bg-[#F7F4EC] dark:bg-[#223039] border border-[#E7E2D7] dark:border-[#2C3D48]"
                >
                  <button
                    type="button"
                    onClick={() => handleSpeedLevelChange("ninja")}
                    title={t.speed.ninja}
                    className={`cursor-pointer px-2.5 py-1 rounded-full text-xs font-extrabold transition-all inline-flex items-center gap-1 ${
                      speedLevel === "ninja"
                        ? "bg-rose-500 text-white shadow-xs"
                        : "text-[#57534E] dark:text-[#CBD5E1] hover:text-[#1C1917] dark:hover:text-white"
                    }`}
                  >
                    <Zap className="w-3 h-3" />
                    <span>6s</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSpeedLevelChange("standard")}
                    title={t.speed.standard}
                    className={`cursor-pointer px-2.5 py-1 rounded-full text-xs font-extrabold transition-all inline-flex items-center gap-1 ${
                      speedLevel === "standard"
                        ? "bg-[#16A34A] text-white shadow-xs"
                        : "text-[#57534E] dark:text-[#CBD5E1] hover:text-[#1C1917] dark:hover:text-white"
                    }`}
                  >
                    <Flame className="w-3 h-3" />
                    <span>10s</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSpeedLevelChange("relaxed")}
                    title={t.speed.relaxed}
                    className={`cursor-pointer px-2.5 py-1 rounded-full text-xs font-extrabold transition-all inline-flex items-center gap-1 ${
                      speedLevel === "relaxed"
                        ? "bg-[#0EA5E9] text-white shadow-xs"
                        : "text-[#57534E] dark:text-[#CBD5E1] hover:text-[#1C1917] dark:hover:text-white"
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>15s</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      handleSpeedLevelChange("custom");
                      setIsCustomPopoverOpen((prev) => !prev);
                    }}
                    aria-expanded={isCustomPopoverOpen}
                    title={t.speed.custom}
                    className={`cursor-pointer px-2.5 py-1 rounded-full text-xs font-extrabold transition-all inline-flex items-center gap-1 tabular-nums ${
                      speedLevel === "custom"
                        ? "bg-[#F59E0B] text-white shadow-xs"
                        : "text-[#57534E] dark:text-[#CBD5E1] hover:text-[#1C1917] dark:hover:text-white"
                    }`}
                  >
                    <Sliders className="w-3 h-3" />
                    <span>
                      {speedLevel === "custom"
                        ? `${customSeconds}s`
                        : isEn
                        ? "Custom"
                        : "Tùy chỉnh"}
                    </span>
                  </button>

                  {/* Non-intrusive Custom Seconds Popover */}
                  {isCustomPopoverOpen && (
                    <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl bg-white dark:bg-[#1A242B] border-2 border-[#E7E2D7] dark:border-[#2C3D48] shadow-xl p-3.5 z-50 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#57534E] dark:text-[#94A3B8]">
                          {t.speed.customSlider}
                        </span>
                        <span className="font-black text-[#16A34A] dark:text-[#4ADE80] font-mono tabular-nums">
                          {customSeconds}s
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleCustomSecondsChange(Math.max(3, customSeconds - 1))
                          }
                          disabled={customSeconds <= 3}
                          className="cursor-pointer w-8 h-8 rounded-xl bg-[#F7F4EC] dark:bg-[#223039] border border-[#E7E2D7] dark:border-[#2C3D48] flex items-center justify-center disabled:opacity-40"
                          aria-label="Giảm 1 giây"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <input
                          type="range"
                          min={3}
                          max={60}
                          step={1}
                          value={customSeconds}
                          onChange={(e) =>
                            handleCustomSecondsChange(Number(e.target.value))
                          }
                          className="flex-1 h-2 bg-[#E7E2D7] dark:bg-[#2C3D48] rounded-full appearance-none cursor-pointer accent-[#16A34A]"
                          aria-label="Tùy chỉnh thời gian phản xạ"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            handleCustomSecondsChange(Math.min(60, customSeconds + 1))
                          }
                          disabled={customSeconds >= 60}
                          className="cursor-pointer w-8 h-8 rounded-xl bg-[#F7F4EC] dark:bg-[#223039] border border-[#E7E2D7] dark:border-[#2C3D48] flex items-center justify-center disabled:opacity-40"
                          aria-label="Tăng 1 giây"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Vertical Divider on desktop */}
                <span className="hidden sm:inline-block h-5 w-px bg-[#E7E2D7] dark:bg-[#2C3D48]" />

                {/* HSK Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {HSK_LEVELS.map((lvl) => {
                    const isSelected = targetLevel === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => handleTargetLevelChange(lvl)}
                        className={`cursor-pointer px-2.5 py-1 rounded-full text-xs font-extrabold border-2 transition-all ${
                          isSelected
                            ? "bg-[#DC2626] text-white border-[#B91C1C]"
                            : "bg-white dark:bg-[#161E2E] text-[#525D73] dark:text-[#94A3B8] border-[#DCE5F5] dark:border-[#2B3A57] hover:border-[#93C5FD]"
                        }`}
                      >
                        {lvl}
                      </button>
                    );
                  })}
                </div>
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

            {/* Single-Page 3x2 Topic Grid (identical to Vocabulary & Listening) */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:flex-1 lg:min-h-0 lg:auto-rows-fr">
              {DRILL_TOPICS.filter(
                (topic) =>
                  selectedCategory === "ALL" ||
                  resolveItemCategory(topic.nicheCategory, topic.iconName) === selectedCategory
              ).map((topic) => (
                <TopicCard
                  key={topic.id}
                  topic={topic}
                  targetLevel={targetLevel}
                  onSelect={handleSelectTopic}
                  bestAvgTime={bestTimes[topic.id]}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Clean Gamified Footer */}
      <footer
        className={`shrink-0 border-t-2 border-[#E7E2D7] dark:border-[#2C3D48] ${
          isHomepage || isSkillHub ? "py-2.5 sm:py-3" : "py-5"
        } text-xs text-[#57534E] dark:text-[#94A3B8] bg-white dark:bg-[#162026] transition-colors duration-200`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 items-center gap-2.5">
          {/* Left: Brand & Copyright */}
          <div
            className={`${
              isHomepage || isSkillHub ? "hidden sm:flex" : "flex justify-center sm:justify-start"
            } items-center gap-2.5`}
          >
            <KunLogo size="sm" showBadge={false} />
            <span className="text-[#57534E] dark:text-[#94A3B8] font-medium truncate">
              &copy; 2026 {t.footer.copyright}
            </span>
          </div>

          {/* Center: Highlighted Reflex Guide Pill (clearly visible & avoids right floating feedback button) */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#DBEAFE] dark:bg-blue-500/20 hover:bg-[#BFDBFE] dark:hover:bg-blue-500/30 border-2 border-[#93C5FD] dark:border-blue-400/40 border-b-[3px] border-b-[#60A5FA] dark:border-b-blue-500/60 active:translate-y-[1px] text-[#B91C1C] dark:text-[#93C5FD] font-extrabold text-xs sm:text-[13px] shadow-xs transition-all"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#DC2626] dark:text-[#60A5FA] shrink-0" />
              <span>
                {language === "vi"
                  ? "Cẩm nang phản xạ"
                  : language === "ko"
                  ? "순발력 가이드"
                  : language === "ja"
                  ? "瞬発力ガイド"
                  : "Reflex Guide"}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#DC2626] dark:text-[#60A5FA] transition-transform duration-150 group-hover:translate-x-0.5 shrink-0" />
            </Link>
            <YouTubeLink variant="footer-pill" placement="home_footer" />
          </div>

          {/* Right spacer keeps center pill balanced & leaves clear room for floating feedback widget */}
          <div className="hidden sm:block" aria-hidden="true" />
        </div>
      </footer>

      {/* Pricing / Trial Modal */}
      <PricingModal
        isOpen={isPricingOpen}
        onClose={() => setIsPricingOpen(false)}
        trialDaysLeft={stats.trialDaysLeft}
      />

      {/* Progress & Stats Drawer */}
      <StatsDrawer
        isOpen={isStatsOpen}
        onClose={() => setIsStatsOpen(false)}
        stats={stats}
        history={history}
      />
    </div>
  );
}
