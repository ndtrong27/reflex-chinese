"use client";

import React, { useId } from "react";
import {
  TtsGenderFilter,
  TtsPreferences,
  RankedVoice,
  speakWithSmartVoice,
} from "@/lib/tts";
import { useLanguage } from "@/context/LanguageContext";
import { Volume2, Mic2, Users } from "lucide-react";

interface VoicePickerBarProps {
  voices: RankedVoice[];
  filteredVoices: RankedVoice[];
  prefs: TtsPreferences;
  activePrimaryVoice: RankedVoice | null;
  playbackRate: number;
  onUpdatePrefs: (patch: Partial<TtsPreferences>) => void;
  onBeforeAudio?: () => void;
}

export const VoicePickerBar: React.FC<VoicePickerBarProps> = ({
  voices,
  filteredVoices,
  prefs,
  activePrimaryVoice,
  playbackRate,
  onUpdatePrefs,
  onBeforeAudio,
}) => {
  const { language } = useLanguage();
  const isEn = language === "en";
  const selectId = useId();

  const genderOptions: Array<{ id: TtsGenderFilter; label: string }> = [
    { id: "ALL", label: isEn ? "All" : "Tất cả" },
    { id: "female", label: isEn ? "Female" : "Giọng Nữ" },
    { id: "male", label: isEn ? "Male" : "Giọng Nam" },
  ];

  const handleTestVoice = () => {
    onBeforeAudio?.();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    speakWithSmartVoice(
      "你好！今天我们一起练习自然流利的中文听力吧！",
      {
        rate: playbackRate,
        speakerSlot: 0,
        prefsOverride: prefs,
        voicesOverride: voices,
      }
    );
  };

  const handleGenderChange = (gender: TtsGenderFilter) => {
    onBeforeAudio?.();
    onUpdatePrefs({ gender, voiceURI: "" });
  };

  const handleVoiceChange = (voiceURI: string) => {
    onBeforeAudio?.();
    onUpdatePrefs({ voiceURI });
  };

  return (
    <div className="p-3.5 sm:p-4 rounded-2xl bg-black/20 border border-white/15 space-y-2.5">
      {/* Row 1: Label on left, Gender + Dual-Voice pills on right */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#FEF08A] uppercase tracking-wider">
          <Mic2 className="w-3.5 h-3.5" />
          <span>{isEn ? "Mandarin Voice" : "Giọng đọc tiếng Trung"}</span>
        </span>

        <div className="inline-flex flex-wrap items-center gap-1.5">
          {genderOptions.map((opt) => {
            const isSelected = prefs.gender === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleGenderChange(opt.id)}
                className={`cursor-pointer px-2.5 py-1 rounded-lg text-xs font-extrabold border transition-colors ${
                  isSelected
                    ? "bg-[#FEF08A] text-[#1C1917] border-[#FDE047]"
                    : "bg-white/10 text-red-50 border-white/15 hover:bg-white/20"
                }`}
              >
                {opt.label}
              </button>
            );
          })}

          <button
            type="button"
            aria-pressed={prefs.dualVoice}
            onClick={() => {
              onBeforeAudio?.();
              onUpdatePrefs({ dualVoice: !prefs.dualVoice });
            }}
            className={`cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold border transition-colors ${
              prefs.dualVoice
                ? "bg-emerald-400/25 text-[#BBF7D0] border-emerald-300/45"
                : "bg-white/10 text-red-50 border-white/15 hover:bg-white/20"
            }`}
            title={
              isEn
                ? "Use 2 distinct voices for multi-speaker dialogues"
                : "Dùng 2 giọng đọc khác nhau cho hội thoại nhiều nhân vật"
            }
          >
            <Users className="w-3 h-3" />
            <span>{isEn ? "Dual-Voice" : "2 Giọng"}</span>
          </button>
        </div>
      </div>

      {/* Row 2: Full-width Voice Select + Test Voice Button */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <label htmlFor={selectId} className="sr-only">
          {isEn ? "Select Mandarin voice" : "Chọn giọng đọc tiếng Trung"}
        </label>

        <select
          id={selectId}
          name="tts-voice"
          value={prefs.voiceURI}
          onChange={(e) => handleVoiceChange(e.target.value)}
          className="kun-voice-select flex-1 min-w-0 w-full h-10 focus:outline-none focus:ring-2 focus:ring-[#FEF08A]"
        >
          <option value="">
            {activePrimaryVoice
              ? `${isEn ? "Auto Best:" : "Tự động chuẩn nhất:"} ${activePrimaryVoice.displayName}`
              : isEn
              ? "Auto Best Mandarin Voice"
              : "Tự động chọn giọng Trung tốt nhất"}
          </option>
          {filteredVoices.map((v) => (
            <option key={v.voiceURI} value={v.voiceURI}>
              {v.displayName}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={handleTestVoice}
          className="cursor-pointer inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs font-extrabold transition-colors shrink-0"
        >
          <Volume2 className="w-3.5 h-3.5 text-[#FEF08A]" />
          <span>{isEn ? "Test Voice" : "Nghe thử"}</span>
        </button>
      </div>
    </div>
  );
};
