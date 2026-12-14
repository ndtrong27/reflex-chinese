"use client";

import { useState, useEffect, useCallback } from "react";

export type TtsGenderFilter = "ALL" | "female" | "male";

export interface TtsPreferences {
  gender: TtsGenderFilter;
  voiceURI: string; // "" means Auto-select best Mandarin voice
  dualVoice: boolean; // Pair 2 distinct Mandarin voices for multi-speaker dialogues
}

export interface RankedVoice {
  voice: SpeechSynthesisVoice;
  voiceURI: string;
  name: string;
  displayName: string;
  lang: string;
  genderHint: "female" | "male" | "unknown";
  qualityScore: number;
  qualityBadge: "HD" | "Natural" | "";
}

const STORAGE_KEY = "reflex_zh_tts_prefs";
const PREFS_EVENT = "reflex-zh-tts-prefs-changed";

export const DEFAULT_TTS_PREFS: TtsPreferences = {
  gender: "ALL",
  voiceURI: "",
  dualVoice: true,
};

const FEMALE_NAME_REGEX =
  /(xiaoxiao|xiaoyi|xiaochen|xiaohan|xiaomeng|xiaomo|xiaoqiu|xiaorui|xiaoshuang|xiaoxuan|xiaoyan|xiaoyou|huihui|yaoyao|tingting|ting-ting|meijia|mei-jia|sinji|hsiaochen|hsiaoyu|female|女)/i;

const MALE_NAME_REGEX =
  /(yunxi|yunjian|yunyang|yunfeng|yunhao|yunxia|yunye|yunze|kangkang|yunjhe|male|男)/i;

const NEURAL_TIER1_REGEX =
  /(natural|online|xiaoxiao|yunxi|yunjian|xiaoyi|yunyang|xiaochen|xiaohan|multilingual)/i;

const GOOGLE_TIER2_REGEX = /(google\s*普通话|google\s*mandarin|google\s*chinese)/i;

const APPLE_TIER3_REGEX = /(tingting|ting-ting|meijia|mei-jia|li-mu|yu-shu|siri|enhanced|premium)/i;

const LEGACY_ROBOTIC_REGEX = /(microsoft\s+(huihui|kangkang|yaoyao)|espeak|compact)/i;

function cleanVoiceDisplayName(
  rawName: string,
  lang: string,
  qualityBadge: RankedVoice["qualityBadge"]
): string {
  let clean = rawName
    .replace(/^Microsoft\s+/i, "")
    .replace(/\s*Online\s*\(Natural\)/i, "")
    .replace(/\s*-\s*Chinese\s*\([^)]+\)/i, "")
    .replace(/\s*\(Chinese[^)]*\)/i, "")
    .replace(/\s+Desktop$/i, "")
    .trim();

  if (!clean) clean = rawName;
  const region = lang.toLowerCase().includes("tw")
    ? "TW"
    : lang.toLowerCase().includes("hk")
    ? "HK"
    : "CN";
  const suffix = qualityBadge ? `${region} · ${qualityBadge}` : region;
  return `${clean} (${suffix})`;
}

export function scoreVoice(voice: SpeechSynthesisVoice): {
  qualityScore: number;
  qualityBadge: RankedVoice["qualityBadge"];
} {
  const name = voice.name || "";
  const lang = (voice.lang || "").toLowerCase().replace("_", "-");
  let score = 50;

  if (NEURAL_TIER1_REGEX.test(name)) {
    score += 50;
  } else if (GOOGLE_TIER2_REGEX.test(name)) {
    score += 38;
  } else if (APPLE_TIER3_REGEX.test(name)) {
    score += 30;
  }

  if (LEGACY_ROBOTIC_REGEX.test(name)) {
    score -= 30;
  }

  // Prefer Mainland Mandarin (zh-CN) for HSK training
  if (lang === "zh-cn" || lang === "zh-hans-cn") {
    score += 8;
  } else if (lang === "zh-tw") {
    score += 2;
  }

  const qualityBadge: RankedVoice["qualityBadge"] =
    score >= 90 ? "HD" : score >= 75 ? "Natural" : "";

  return { qualityScore: score, qualityBadge };
}

export function getRankedChineseVoices(): RankedVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return [];
  }

  const rawVoices = window.speechSynthesis.getVoices() || [];
  const seen = new Set<string>();
  const ranked: RankedVoice[] = [];

  for (const voice of rawVoices) {
    const lang = (voice.lang || "").toLowerCase().replace("_", "-");
    // Prefer Mandarin (zh-CN, zh-TW, zh) and skip Cantonese (yue / zh-HK) unless no Mandarin
    if (!lang.startsWith("zh")) continue;
    if (lang.startsWith("zh-hk")) continue;

    const key = voice.voiceURI || `${voice.name}-${voice.lang}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const { qualityScore, qualityBadge } = scoreVoice(voice);
    const genderHint: RankedVoice["genderHint"] = FEMALE_NAME_REGEX.test(voice.name)
      ? "female"
      : MALE_NAME_REGEX.test(voice.name)
      ? "male"
      : "unknown";

    ranked.push({
      voice,
      voiceURI: voice.voiceURI,
      name: voice.name,
      displayName: cleanVoiceDisplayName(voice.name, voice.lang, qualityBadge),
      lang: voice.lang,
      genderHint,
      qualityScore,
      qualityBadge,
    });
  }

  return ranked.sort((a, b) => {
    if (b.qualityScore !== a.qualityScore) return b.qualityScore - a.qualityScore;
    return a.name.localeCompare(b.name);
  });
}

export function loadTtsPreferences(): TtsPreferences {
  if (typeof window === "undefined") return DEFAULT_TTS_PREFS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_TTS_PREFS;
    const parsed = JSON.parse(raw) as Partial<TtsPreferences>;
    const validGender: TtsGenderFilter =
      parsed.gender === "female" || parsed.gender === "male" ? parsed.gender : "ALL";
    return {
      gender: validGender,
      voiceURI: typeof parsed.voiceURI === "string" ? parsed.voiceURI : "",
      dualVoice: typeof parsed.dualVoice === "boolean" ? parsed.dualVoice : true,
    };
  } catch {
    return DEFAULT_TTS_PREFS;
  }
}

export function saveTtsPreferences(prefs: TtsPreferences): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    window.dispatchEvent(new CustomEvent(PREFS_EVENT, { detail: prefs }));
  } catch {
    // Ignore localStorage quota/private mode errors
  }
}

export function filterVoicesByGender(
  voices: RankedVoice[],
  gender: TtsGenderFilter
): RankedVoice[] {
  if (gender === "ALL") return voices;
  const matched = voices.filter((v) => v.genderHint === gender);
  return matched.length > 0 ? matched : voices;
}

export function resolvePrimaryVoice(
  voices: RankedVoice[],
  prefs: TtsPreferences
): RankedVoice | null {
  if (voices.length === 0) return null;

  if (prefs.voiceURI) {
    const exact = voices.find((v) => v.voiceURI === prefs.voiceURI);
    if (exact) return exact;
  }

  const pool = filterVoicesByGender(voices, prefs.gender);
  return pool[0] || voices[0] || null;
}

export function resolveSecondaryVoice(
  voices: RankedVoice[],
  primary: RankedVoice | null
): RankedVoice | null {
  if (!primary || voices.length < 2) return null;

  const others = voices.filter((v) => v.voiceURI !== primary.voiceURI);
  const targetGender =
    primary.genderHint === "female"
      ? "male"
      : primary.genderHint === "male"
      ? "female"
      : null;

  if (targetGender) {
    const opposite = others.find((v) => v.genderHint === targetGender);
    if (opposite) return opposite;
  }

  return others[0] || null;
}

export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  speakerSlot?: 0 | 1;
  prefsOverride?: TtsPreferences;
  voicesOverride?: RankedVoice[];
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function speakWithSmartVoice(text: string, options: SpeakOptions = {}): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    options.onError?.();
    return false;
  }

  const cleaned = text.replace(/["'“”‘’「」『』]/g, "").trim();
  if (!cleaned) {
    options.onEnd?.();
    return false;
  }

  const prefs = options.prefsOverride || loadTtsPreferences();
  const voices = options.voicesOverride || getRankedChineseVoices();
  const primary = resolvePrimaryVoice(voices, prefs);
  const secondary =
    prefs.dualVoice && options.speakerSlot === 1
      ? resolveSecondaryVoice(voices, primary)
      : null;

  const chosen = secondary || primary;
  const utterance = new SpeechSynthesisUtterance(cleaned);

  if (chosen) {
    utterance.voice = chosen.voice;
    utterance.lang = chosen.lang;
  } else {
    utterance.lang = "zh-CN";
  }

  utterance.rate = options.rate ?? 0.94;

  if (typeof options.pitch === "number") {
    utterance.pitch = options.pitch;
  } else if (prefs.dualVoice && options.speakerSlot === 1 && !secondary) {
    utterance.pitch = 0.96;
  } else {
    utterance.pitch = 1.0;
  }

  if (options.onStart) utterance.onstart = options.onStart;
  if (options.onEnd) utterance.onend = options.onEnd;
  if (options.onError) utterance.onerror = options.onError;

  window.speechSynthesis.speak(utterance);
  return true;
}

export function useSmartVoices() {
  const [voices, setVoices] = useState<RankedVoice[]>([]);
  const [prefs, setPrefs] = useState<TtsPreferences>(DEFAULT_TTS_PREFS);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const syncVoices = () => setVoices(getRankedChineseVoices());
    const syncPrefs = () => setPrefs(loadTtsPreferences());

    syncVoices();
    syncPrefs();

    const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
    synth?.addEventListener?.("voiceschanged", syncVoices);
    window.addEventListener(PREFS_EVENT, syncPrefs);

    const retryTimer = window.setTimeout(syncVoices, 350);

    return () => {
      synth?.removeEventListener?.("voiceschanged", syncVoices);
      window.removeEventListener(PREFS_EVENT, syncPrefs);
      window.clearTimeout(retryTimer);
    };
  }, []);

  const updatePrefs = useCallback((patch: Partial<TtsPreferences>) => {
    setPrefs((prev) => {
      const next: TtsPreferences = { ...prev, ...patch };
      saveTtsPreferences(next);
      return next;
    });
  }, []);

  const filteredVoices = filterVoicesByGender(voices, prefs.gender);
  const activePrimaryVoice = resolvePrimaryVoice(voices, prefs);
  const activeSecondaryVoice = prefs.dualVoice
    ? resolveSecondaryVoice(voices, activePrimaryVoice)
    : null;

  return {
    voices,
    filteredVoices,
    prefs,
    updatePrefs,
    activePrimaryVoice,
    activeSecondaryVoice,
  };
}
