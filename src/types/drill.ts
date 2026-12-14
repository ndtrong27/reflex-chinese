export type ReflexSpeedLevel = "ninja" | "standard" | "relaxed" | "custom";
export type HskLevel = "H1" | "H2" | "H3" | "H4" | "H5+";
export type SpeechLevel = "casual" | "polite" | "formal";
export type NicheCategory =
  | "workplace"
  | "interview"
  | "daily"
  | "travel"
  | "academic";

export interface ChinesePhrase {
  text: string; // Chữ Hán giản thể (简体中文)
  pinyin: string; // Phiên âm Pinyin chuẩn có dấu thanh điệu
  toneNote?: string; // Ghi chú biến điệu (VD: thanh 3 + thanh 3, 不/一 biến điệu)
}

export interface Scenario {
  id: string;
  topicId: string;
  contextVi: string; // Nhiệm vụ tình huống bằng tiếng Việt
  contextZh: string; // Lời thoại đối phương bằng tiếng Trung giản thể
  contextZhPinyin: string; // Phiên âm Pinyin của lời thoại đối phương
  contextZhToneNote?: string; // Ghi chú biến điệu / ngữ điệu nếu có
  speechLevelRequired: SpeechLevel; // Mức độ lịch sự: 口语 / 礼貌 / 商务
  speakerRole: string; // Vai trò người nói (VD: "Quản lý (经理)")
  speakerRoleEn?: string;
  contextMissionEn?: string;
  speakerAvatar?: string;
  suggestedKeywords?: string[];
  suggestedKeywordsByLevel?: Partial<Record<HskLevel, string[]>>;
  defaultIdealResponse: string;
  defaultIdealPinyin?: string;
  defaultIdealToneNote?: string;
  idealResponsesByLevel?: Partial<Record<HskLevel, ChinesePhrase>>;
  alternativeExpressions: string[];
  explanationVi: string; // Giải thích văn hóa, ngữ pháp, lượng từ & biến điệu
}

export interface DrillTopic {
  id: string;
  nicheCategory?: NicheCategory;
  titleVi: string;
  titleEn: string;
  titleZh?: string;
  subtitleVi?: string;
  subtitleEn?: string;
  descriptionVi: string;
  descriptionEn?: string;
  iconName: string;
  category: "workplace" | "interview" | "daily" | "travel" | "academic";
  colorGradient: string;
  scenarios: Scenario[];
}

export interface QuestionResult {
  scenarioId: string;
  scenario: Scenario;
  userAnswer: string;
  reactionTimeSeconds: number;
  timeLimitSeconds: number;
  score: number; // 0 - 100
  accuracyLabel: "Tuyệt đỉnh" | "Tốt" | "Khá" | "Cần cải thiện" | "Hết giờ" | "Không hợp lệ";
  nativePolish: string;
  nativePolishPinyin?: string;
  nativePolishToneNote?: string;
  grammarFeedbackVi: string;
  alternatives: string[];
  timedOut: boolean;
  inputMethod?: "voice" | "text";
}

export interface AiFeedbackEntry {
  id: string;
  scenarioId: string;
  contextPrompt: string;
  userAnswer: string;
  aiScore: number;
  aiLabel: string;
  rating: "helpful" | "unhelpful";
  reasonTag?: string;
  userCorrection?: string;
  createdAt: string;
}

export interface SessionResult {
  topicId: string;
  topicTitle: string;
  completedAt: string;
  results: QuestionResult[];
  avgReactionTimeSeconds: number;
  totalScore: number;
  fastestResponseSeconds: number;
}

export interface UserStats {
  streakDays: number;
  totalSessionsCompleted: number;
  totalQuestionsAnswered: number;
  avgReactionTimeSeconds: number;
  trialDaysLeft: number;
  trialExpiresAt: string;
  masteredPhrasesCount: number;
}
