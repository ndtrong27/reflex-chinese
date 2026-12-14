"use client";

import { speakWithSmartVoice } from "@/lib/tts";

export interface SpeakChineseOptions {
  rate?: number;
  pitch?: number;
  speakerSlot?: 0 | 1;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function stopChineseSpeech(): void {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakChinese(text: string, options: SpeakChineseOptions = {}): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    options.onError?.();
    return false;
  }

  window.speechSynthesis.cancel();
  return speakWithSmartVoice(text, {
    rate: options.rate ?? 0.94,
    pitch: options.pitch,
    speakerSlot: options.speakerSlot ?? 0,
    onStart: options.onStart,
    onEnd: options.onEnd,
    onError: options.onError,
  });
}

/**
 * Chuẩn hóa chữ Hán & Pinyin (bỏ dấu câu, khoảng trắng và dấu thanh điệu Pinyin)
 * để người học gõ chữ Hán hay Pinyin không dấu đều được so khớp chính xác.
 */
export function normalizeChineseForComparison(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[。、，！？；：""''「」『』（）()【】\[\].,!?;:'"\-~\s　]/g, "")
    .trim();
}
