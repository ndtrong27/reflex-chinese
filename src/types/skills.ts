import { HskLevel, NicheCategory } from "./drill";

export type SkillTabId = "reflex" | "vocab" | "listening";

export type VocabMode = "flashcard" | "quiz";

export interface VocabWord {
  id: string;
  word: string; // Chữ Hán giản thể (简体)
  pinyin: string; // Pinyin có dấu thanh điệu
  hanViet?: string; // Âm Hán-Việt giúp người Việt nhớ siêu nhanh
  partOfSpeech: string;
  level: HskLevel;
  meaningVi: string;
  meaningEn: string;
  exampleZh: string;
  examplePinyin: string;
  exampleVi: string;
  tipVi: string;
  tipEn: string;
}

export interface VocabDeck {
  id: string;
  nicheCategory?: NicheCategory;
  titleVi: string;
  titleEn: string;
  titleZh?: string;
  subtitleVi: string;
  subtitleEn: string;
  descriptionVi: string;
  descriptionEn: string;
  iconName: "Briefcase" | "Target" | "Coffee" | "Plane" | "GraduationCap";
  level: HskLevel;
  words: VocabWord[];
}

export interface DialogueLine {
  speaker: string;
  textZh: string;
  pinyin: string;
  textVi: string;
  pitch?: number;
}

export interface ListeningComprehensionQuestion {
  id: string;
  questionZh: string;
  questionVi: string;
  questionEn: string;
  options: {
    id: string;
    textZh: string;
    textVi?: string;
    textEn?: string;
  }[];
  correctOptionId: string;
  explanationVi: string;
  explanationEn: string;
}

export interface ListeningDictationItem {
  id: string;
  sentenceBeforeBlank: string;
  missingPhrase: string;
  acceptedAnswers: string[]; // Chấp nhận chữ Hán và Pinyin (có/không dấu)
  missingPinyin: string;
  sentenceAfterBlank: string;
  fullSentenceZh: string;
  fullSentencePinyin: string;
  translationVi: string;
  pronunciationTipVi: string;
  pronunciationTipEn: string;
}

export interface ListeningDeck {
  id: string;
  nicheCategory?: NicheCategory;
  titleVi: string;
  titleEn: string;
  titleZh?: string;
  subtitleVi: string;
  subtitleEn: string;
  descriptionVi: string;
  descriptionEn: string;
  iconName: "Briefcase" | "Target" | "Coffee" | "Plane" | "GraduationCap";
  level: HskLevel;
  durationLabel: string;
  dialogue: DialogueLine[];
  comprehensionQuestions: ListeningComprehensionQuestion[];
  dictationItems: ListeningDictationItem[];
}

export interface VocabDeckProgress {
  masteredWordIds: string[];
  bestQuizScore?: number;
  lastPracticedAt?: string;
}

export type VocabProgressMap = Record<string, VocabDeckProgress>;

export interface ListeningDeckProgress {
  bestScore: number;
  completedCount: number;
  lastPracticedAt?: string;
}

export type ListeningProgressMap = Record<string, ListeningDeckProgress>;
