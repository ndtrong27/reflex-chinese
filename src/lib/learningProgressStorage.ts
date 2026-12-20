import type { HskLevel, ReflexSpeedLevel, SessionResult, UserStats } from "@/types/drill";
import type { ListeningProgressMap, VocabProgressMap } from "@/types/skills";
import { APP_ID, clearLocalStudyPlan } from "@/lib/studyPlanStorage";
import { createClient } from "@/lib/supabase/client";

export interface UserLearningPreferences {
  speedLevel: ReflexSpeedLevel;
  customSeconds: number;
  targetLevel: HskLevel;
}

export interface UserLearningProgress {
  stats: UserStats;
  history: SessionResult[];
  bestTimes: Record<string, number>;
  vocabProgress: VocabProgressMap;
  listeningProgress: ListeningProgressMap;
  preferences: UserLearningPreferences;
  updatedAt?: string;
}

const VALID_SPEED_LEVELS: ReflexSpeedLevel[] = ["ninja", "standard", "relaxed", "custom"];
const VALID_LEVELS: HskLevel[] = ["H1","H2","H3","H4","H5+"];

export const EMPTY_USER_STATS: UserStats = {
  streakDays: 0,
  totalSessionsCompleted: 0,
  totalQuestionsAnswered: 0,
  avgReactionTimeSeconds: 0,
  trialDaysLeft: 6,
  trialExpiresAt: "2026-10-23",
  masteredPhrasesCount: 0,
};

export const DEFAULT_PREFERENCES: UserLearningPreferences = {
  speedLevel: "standard",
  customSeconds: 8,
  targetLevel: "H3",
};

export function createEmptyLearningProgress(): UserLearningProgress {
  return { stats: { ...EMPTY_USER_STATS }, history: [], bestTimes: {}, vocabProgress: {}, listeningProgress: {}, preferences: { ...DEFAULT_PREFERENCES } };
}

export function hasMeaningfulLearningProgress(progress: UserLearningProgress | null): boolean {
  if (!progress) return false;
  return (
    progress.stats.totalSessionsCompleted > 0 ||
    progress.stats.totalQuestionsAnswered > 0 ||
    progress.history.length > 0 ||
    Object.keys(progress.bestTimes).length > 0 ||
    Object.keys(progress.vocabProgress).length > 0 ||
    Object.keys(progress.listeningProgress).length > 0
  );
}

export function sanitizeLearningProgress(input: unknown): UserLearningProgress {
  const empty = createEmptyLearningProgress();
  if (!input || typeof input !== "object") return empty;
  const obj = input as Record<string, unknown>;
  const rawStats = obj.stats && typeof obj.stats === "object" ? (obj.stats as Record<string, unknown>) : {};
  const toNonNegNum = (val: unknown, fallback = 0) => {
    const n = Number(val);
    return Number.isFinite(n) && n >= 0 ? n : fallback;
  };
  const stats: UserStats = {
    streakDays: Math.floor(toNonNegNum(rawStats.streakDays, 0)),
    totalSessionsCompleted: Math.floor(toNonNegNum(rawStats.totalSessionsCompleted, 0)),
    totalQuestionsAnswered: Math.floor(toNonNegNum(rawStats.totalQuestionsAnswered, 0)),
    avgReactionTimeSeconds: toNonNegNum(rawStats.avgReactionTimeSeconds, 0),
    trialDaysLeft: Math.floor(toNonNegNum(rawStats.trialDaysLeft, 6)),
    trialExpiresAt: typeof rawStats.trialExpiresAt === "string" && rawStats.trialExpiresAt.length > 0 ? rawStats.trialExpiresAt : EMPTY_USER_STATS.trialExpiresAt,
    masteredPhrasesCount: Math.floor(toNonNegNum(rawStats.masteredPhrasesCount, 0)),
  };
  const history = Array.isArray(obj.history) ? (obj.history.slice(0, 100) as SessionResult[]) : [];
  const bestTimes: Record<string, number> = {};
  if (obj.bestTimes && typeof obj.bestTimes === "object") {
    for (const [k, v] of Object.entries(obj.bestTimes as Record<string, unknown>)) {
      const n = Number(v);
      if (Number.isFinite(n) && n >= 0) bestTimes[k] = n;
    }
  }
  const vocabProgress: VocabProgressMap = obj.vocabProgress && typeof obj.vocabProgress === "object" ? (obj.vocabProgress as VocabProgressMap) : {};
  const listeningProgress: ListeningProgressMap = obj.listeningProgress && typeof obj.listeningProgress === "object" ? (obj.listeningProgress as ListeningProgressMap) : {};
  const rawPrefs = obj.preferences && typeof obj.preferences === "object" ? (obj.preferences as Record<string, unknown>) : {};
  const speedLevel = VALID_SPEED_LEVELS.includes(rawPrefs.speedLevel as ReflexSpeedLevel) ? (rawPrefs.speedLevel as ReflexSpeedLevel) : DEFAULT_PREFERENCES.speedLevel;
  const customSeconds = Math.min(60, Math.max(3, Math.round(toNonNegNum(rawPrefs.customSeconds, 8) || 8)));
  const targetLevel = VALID_LEVELS.includes(rawPrefs.targetLevel as HskLevel) ? (rawPrefs.targetLevel as HskLevel) : DEFAULT_PREFERENCES.targetLevel;
  return { stats, history, bestTimes, vocabProgress, listeningProgress, preferences: { speedLevel, customSeconds, targetLevel }, updatedAt: typeof obj.updatedAt === "string" ? obj.updatedAt : undefined };
}

const PROGRESS_LOCAL_KEYS = ["reflex_zh_stats", "reflex_zh_history", "reflex_zh_best_times", "reflex_zh_speed_level", "reflex_zh_custom_seconds", "reflex_zh_target_level", "reflex_zh_vocab_progress", "reflex_zh_listening_progress"] as const;

export function loadGuestLearningProgress(): UserLearningProgress | null {
  if (typeof window === "undefined") return null;
  try {
    const savedStats = localStorage.getItem("reflex_zh_stats");
    const savedHistory = localStorage.getItem("reflex_zh_history");
    const savedBestTimes = localStorage.getItem("reflex_zh_best_times");
    const savedSpeedLevel = localStorage.getItem("reflex_zh_speed_level");
    const savedCustomSec = localStorage.getItem("reflex_zh_custom_seconds");
    const savedTargetLevel = localStorage.getItem("reflex_zh_target_level");
    const savedVocab = localStorage.getItem("reflex_zh_vocab_progress");
    const savedListening = localStorage.getItem("reflex_zh_listening_progress");
    if (!savedStats && !savedHistory && !savedBestTimes && !savedSpeedLevel && !savedCustomSec && !savedTargetLevel && !savedVocab && !savedListening) return null;
    return sanitizeLearningProgress({
      stats: savedStats ? JSON.parse(savedStats) : undefined,
      history: savedHistory ? JSON.parse(savedHistory) : undefined,
      bestTimes: savedBestTimes ? JSON.parse(savedBestTimes) : undefined,
      vocabProgress: savedVocab ? JSON.parse(savedVocab) : undefined,
      listeningProgress: savedListening ? JSON.parse(savedListening) : undefined,
      preferences: { speedLevel: savedSpeedLevel || undefined, customSeconds: savedCustomSec ? Number(savedCustomSec) : undefined, targetLevel: savedTargetLevel || undefined },
    });
  } catch { return null; }
}

export function saveGuestLearningProgress(progress: UserLearningProgress): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("reflex_zh_stats", JSON.stringify(progress.stats));
    localStorage.setItem("reflex_zh_history", JSON.stringify(progress.history));
    localStorage.setItem("reflex_zh_best_times", JSON.stringify(progress.bestTimes));
    localStorage.setItem("reflex_zh_speed_level", progress.preferences.speedLevel);
    localStorage.setItem("reflex_zh_custom_seconds", String(progress.preferences.customSeconds));
    localStorage.setItem("reflex_zh_target_level", progress.preferences.targetLevel);
    localStorage.setItem("reflex_zh_vocab_progress", JSON.stringify(progress.vocabProgress));
    localStorage.setItem("reflex_zh_listening_progress", JSON.stringify(progress.listeningProgress));
  } catch {}
}

export function clearGuestLearningProgress(): void {
  if (typeof window === "undefined") return;
  try { for (const key of PROGRESS_LOCAL_KEYS) localStorage.removeItem(key); } catch {}
}

export function clearAllUserLocalCache(): void {
  clearGuestLearningProgress();
  clearLocalStudyPlan();
}

export async function fetchRemoteLearningProgress(userId?: string): Promise<UserLearningProgress | null> {
  const supabase = createClient();
  if (supabase && userId) {
    const { data, error } = await supabase
      .from("user_app_learning_progress")
      .select("user_id, app_id, stats, history, best_times, vocab_progress, listening_progress, preferences, updated_at")
      .eq("user_id", userId)
      .eq("app_id", APP_ID)
      .maybeSingle();
    if (error) throw new Error(error.message || "Không thể tải kết quả học tập.");
    if (!data) return null;
    return sanitizeLearningProgress({ stats: data.stats, history: data.history, bestTimes: data.best_times, vocabProgress: data.vocab_progress, listeningProgress: data.listening_progress, preferences: data.preferences, updatedAt: data.updated_at });
  }
  const res = await fetch("/api/learning-progress", { method: "GET", cache: "no-store", credentials: "include" });
  if (res.status === 401) throw new Error("Phiên đăng nhập chưa được xác thực.");
  if (!res.ok) throw new Error("Không thể tải kết quả học tập.");
  const json = (await res.json()) as { progress: UserLearningProgress | null };
  return json.progress ? sanitizeLearningProgress(json.progress) : null;
}

export async function saveRemoteLearningProgress(progress: UserLearningProgress, userId?: string): Promise<UserLearningProgress> {
  const sanitized = sanitizeLearningProgress(progress);
  const supabase = createClient();
  if (supabase && userId) {
    const { data, error } = await supabase
      .from("user_app_learning_progress")
      .upsert({ user_id: userId, app_id: APP_ID, stats: sanitized.stats, history: sanitized.history, best_times: sanitized.bestTimes, vocab_progress: sanitized.vocabProgress, listening_progress: sanitized.listeningProgress, preferences: sanitized.preferences }, { onConflict: "user_id,app_id" })
      .select("user_id, app_id, stats, history, best_times, vocab_progress, listening_progress, preferences, updated_at")
      .single();
    if (error || !data) throw new Error(error?.message || "Không thể lưu kết quả học tập.");
    return sanitizeLearningProgress({ stats: data.stats, history: data.history, bestTimes: data.best_times, vocabProgress: data.vocab_progress, listeningProgress: data.listening_progress, preferences: data.preferences, updatedAt: data.updated_at });
  }
  const res = await fetch("/api/learning-progress", { method: "PUT", headers: { "Content-Type": "application/json" }, credentials: "include", body: JSON.stringify(sanitized) });
  if (!res.ok) throw new Error("Không thể lưu kết quả học tập.");
  const json = (await res.json()) as { progress: UserLearningProgress };
  return sanitizeLearningProgress(json.progress);
}
