import { Scenario, HskLevel, ChinesePhrase } from "@/types/drill";

export interface AnalysisInput {
  scenario: Scenario;
  userAnswer: string;
  reactionTimeSeconds: number;
  timeLimitSeconds: number;
  targetLevel?: HskLevel;
}

export interface AnalysisOutput {
  score: number;
  accuracyLabel: "Tuyệt đỉnh" | "Tốt" | "Khá" | "Cần cải thiện" | "Hết giờ" | "Không hợp lệ";
  nativePolish: string;
  nativePolishPinyin?: string;
  nativePolishToneNote?: string;
  grammarFeedbackVi: string;
  alternatives: string[];
  timedOut: boolean;
}

const HANZI_REGEX = /[\u4E00-\u9FFF]/;

// Các lỗi phổ biến của người Việt khi phản xạ tiếng Trung
const COMMON_MISTAKES_ZH: Array<{
  pattern: RegExp;
  onlyWhen?: "formal" | "polite";
  explanation: string;
}> = [
  {
    pattern: /不可以|不行|我不要|我不能/,
    onlyWhen: "formal",
    explanation:
      '• Từ chối trực diện ("不行 / 我不能") ➔ Trong môi trường công ty Trung Quốc, hãy nói mềm mỏng bằng "恐怕有点困难" (e là hơi khó) hoặc "可能来不及，不过…" kèm giải pháp.',
  },
  {
    pattern: /去[^\u4E00-\u9FFF]*坐(地铁|公交|出租车|高铁)|来[^\u4E00-\u9FFF]*坐/,
    explanation:
      '• Trật tự phương tiện kiểu Việt ("去公司坐地铁") ➔ Tiếng Trung đặt phương tiện TRƯỚC động từ: "坐地铁去公司" (ngồi tàu điện ngầm đi công ty).',
  },
  {
    pattern: /你(好|的|看|觉得|可以|能)/,
    onlyWhen: "formal",
    explanation:
      '• Dùng "你" trong tình huống trang trọng/phỏng vấn ➔ Hãy chuyển sang "您" (nín) và thêm "请问 / 麻烦您" để thể hiện sự tôn trọng với cấp trên/nhà tuyển dụng.',
  },
  {
    pattern: /我是同意|我很同意你/,
    explanation:
      '• Dịch thô "我是同意" ➔ Không dùng "是" trước "同意". Hãy nói tự nhiên: "我非常赞同您的看法" hoặc "我完全同意".',
  },
  {
    pattern: /今天我工作很忙在公司|吃饭在/,
    explanation:
      '• Đặt nơi chốn sau động từ ("吃饭在餐厅") ➔ Tiếng Trung đặt cụm "在 + địa điểm" TRƯỚC động từ: "在餐厅吃饭".',
  },
];

export function getScenarioIdealPhrase(scenario: Scenario, targetLevel?: HskLevel): ChinesePhrase {
  if (targetLevel && scenario.idealResponsesByLevel && scenario.idealResponsesByLevel[targetLevel]) {
    return scenario.idealResponsesByLevel[targetLevel]!;
  }
  return {
    text: scenario.defaultIdealResponse,
    pinyin: scenario.defaultIdealPinyin || "",
    toneNote: scenario.defaultIdealToneNote,
  };
}

export function getScenarioIdealResponse(scenario: Scenario, targetLevel?: HskLevel): string {
  return getScenarioIdealPhrase(scenario, targetLevel).text;
}

export function getScenarioKeywords(scenario: Scenario, targetLevel?: HskLevel): string[] {
  if (
    targetLevel &&
    scenario.suggestedKeywordsByLevel &&
    scenario.suggestedKeywordsByLevel[targetLevel]
  ) {
    return scenario.suggestedKeywordsByLevel[targetLevel]!;
  }
  if (scenario.suggestedKeywords && scenario.suggestedKeywords.length > 0) {
    return scenario.suggestedKeywords;
  }
  return [];
}

function normalizeZh(str: string): string {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[。、，！？；：""''「」『』（）()【】\[\].,!?;:'"\-~\s　]/g, "")
    .trim();
}

/**
 * Lớp 1: Gatekeeper cho Tiếng Trung (chấp nhận chữ Hán giản/phồn thể + Pinyin cho người mới)
 */
export function validateAnswerInput(text: string): {
  isValid: boolean;
  isPinyinOnly?: boolean;
  reason?: string;
} {
  const clean = text.trim();
  if (clean.length < 2) {
    return { isValid: false, reason: "Câu trả lời quá ngắn (cần ít nhất 2 ký tự)." };
  }

  const mashPattern = /(asdf|sdfg|dfgh|ghjk|hjkl|qwer|wert|erty|rtyu|zxcv|xcvb|cvbn)/i;
  if (mashPattern.test(clean)) {
    return { isValid: false, reason: "Phát hiện chuỗi gõ phím ngẫu nhiên (keyboard mashing)." };
  }
  if (/(.)\1{4,}/i.test(clean)) {
    return { isValid: false, reason: "Chuỗi ký tự lặp lại vô nghĩa." };
  }

  if (HANZI_REGEX.test(clean)) {
    const hanziOnly = clean.replace(/[^\u4E00-\u9FFF]/g, "");
    if (hanziOnly.length < 2) {
      return { isValid: false, reason: "Cần ít nhất 2 chữ Hán có nghĩa." };
    }
    return { isValid: true, isPinyinOnly: false };
  }

  // Cho phép người mới HSK 1-2 nhập bằng Pinyin (có dấu hoặc không dấu)
  const latinOnly = clean
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z\s'-]/g, "")
    .trim();
  const vowelCount = (latinOnly.match(/[aeiouyv]/g) || []).length;
  if (vowelCount === 0 || /[bcdfghjklmnpqrstwxz]{4,}/i.test(latinOnly)) {
    return {
      isValid: false,
      reason: "Không nhận diện được chữ Hán (简体中文) hoặc Pinyin hợp lệ.",
    };
  }

  return { isValid: true, isPinyinOnly: true };
}

export async function analyzeReflexResponse(input: AnalysisInput): Promise<AnalysisOutput> {
  const { scenario, userAnswer, reactionTimeSeconds, timeLimitSeconds, targetLevel } = input;
  const level: HskLevel = targetLevel || "H3";

  const idealPhrase = getScenarioIdealPhrase(scenario, level);
  const effectiveKeywords = getScenarioKeywords(scenario, level);

  // 1. Timeout
  if (!userAnswer || userAnswer.trim().length === 0 || reactionTimeSeconds >= timeLimitSeconds) {
    return {
      score: 0,
      accuracyLabel: "Hết giờ",
      nativePolish: idealPhrase.text,
      nativePolishPinyin: idealPhrase.pinyin,
      nativePolishToneNote: idealPhrase.toneNote,
      grammarFeedbackVi:
        "Bạn đã hết thời gian phản xạ. Hãy cố bật ra cụm tiếng Trung ngắn đầu tiên trong đầu thay vì dịch từng từ tiếng Việt!",
      alternatives: scenario.alternativeExpressions,
      timedOut: true,
    };
  }

  const cleanAnswer = userAnswer.trim();

  // 2. Lớp 1: Gatekeeper
  const validation = validateAnswerInput(cleanAnswer);
  if (!validation.isValid) {
    return {
      score: 0,
      accuracyLabel: "Không hợp lệ",
      nativePolish: idealPhrase.text,
      nativePolishPinyin: idealPhrase.pinyin,
      nativePolishToneNote: idealPhrase.toneNote,
      grammarFeedbackVi: `⚠️ ${validation.reason || "Câu trả lời không hợp lệ"}. Hãy nói vào Micro hoặc gõ tiếng Trung (chữ Hán / Pinyin)!`,
      alternatives: scenario.alternativeExpressions,
      timedOut: false,
    };
  }

  // 3. Kiểm tra lỗi người Việt hay mắc
  const detectedFlaws: string[] = [];
  for (const item of COMMON_MISTAKES_ZH) {
    if (item.onlyWhen && item.onlyWhen !== scenario.speechLevelRequired) continue;
    if (item.pattern.test(cleanAnswer)) {
      detectedFlaws.push(item.explanation);
    }
  }

  const hasFormalMarker = /(您|请问|麻烦|不好意思|抱歉|感谢|贵公司|请问一下|麻烦您|nin|qingwen|mafan|baoqian)/i.test(
    cleanAnswer
  );
  const hasPoliteMarker = /(请|谢谢|麻烦|可以吗|行吗|好吗|不好意思|qing|xiexie|keyi|buhaoyisi)/i.test(
    cleanAnswer
  );

  if (
    scenario.speechLevelRequired === "formal" &&
    !hasFormalMarker &&
    cleanAnswer.length >= 4
  ) {
    detectedFlaws.push(
      '• Gợi ý nâng sắc thái công sở: Thêm "您" (nín), "请问" (qǐngwèn) hoặc "麻烦您" (máfán nín) sẽ giúp câu nói chuyên nghiệp và lịch sự hơn nhiều.'
    );
  }

  // 4. Lớp 2: Heuristic Scoring chuẩn HSK H1 -> H5+
  const userNorm = normalizeZh(cleanAnswer);
  const allPossibleMatches: string[] = [
    idealPhrase.text,
    idealPhrase.pinyin,
    scenario.defaultIdealResponse,
    ...(scenario.alternativeExpressions || []),
  ]
    .filter(Boolean)
    .map(normalizeZh);

  if (scenario.idealResponsesByLevel) {
    for (const p of Object.values(scenario.idealResponsesByLevel)) {
      if (p) {
        allPossibleMatches.push(normalizeZh(p.text), normalizeZh(p.pinyin));
      }
    }
  }

  const isDirectMatch = allPossibleMatches.includes(userNorm);

  let keywordMatches = 0;
  for (const kw of effectiveKeywords) {
    const kwNorm = normalizeZh(kw);
    if (kwNorm && userNorm.includes(kwNorm)) {
      keywordMatches++;
    }
  }
  const keywordRatio = effectiveKeywords.length > 0 ? keywordMatches / effectiveKeywords.length : 0.5;
  const charLen = validation.isPinyinOnly ? Math.round(userNorm.length / 3) : userNorm.length;

  let contentScore = 0;
  if (isDirectMatch) {
    contentScore = 100;
  } else if (level === "H1" || level === "H2") {
    if (charLen >= 3) contentScore += 22;
    if (charLen >= 6) contentScore += 18;
    if (keywordMatches >= 1 || keywordRatio >= 0.25) contentScore += 28;
    if (keywordMatches >= 2 || keywordRatio >= 0.5) contentScore += 14;
    if (hasPoliteMarker || hasFormalMarker || scenario.speechLevelRequired === "casual") contentScore += 18;
  } else if (level === "H3") {
    if (charLen >= 5) contentScore += 16;
    if (charLen >= 10) contentScore += 16;
    if (keywordRatio >= 0.25) contentScore += 20;
    if (keywordRatio >= 0.5) contentScore += 20;
    if (hasPoliteMarker || hasFormalMarker || scenario.speechLevelRequired === "casual") contentScore += 18;
    if (charLen >= 14) contentScore += 10;
  } else {
    if (charLen >= 8) contentScore += 14;
    if (charLen >= 14) contentScore += 16;
    if (keywordRatio >= 0.3) contentScore += 22;
    if (keywordRatio >= 0.6) contentScore += 20;
    if (hasFormalMarker || scenario.speechLevelRequired === "casual") contentScore += 18;
    if (charLen >= 18) contentScore += 10;
  }

  if (detectedFlaws.length > 0 && !isDirectMatch) {
    contentScore = Math.max(25, contentScore - detectedFlaws.length * 10);
  }

  // Speed bonus
  const speedRatio = reactionTimeSeconds / timeLimitSeconds;
  const speedBonus = speedRatio <= 0.45 ? 6 : speedRatio <= 0.7 ? 3 : 0;
  let finalScore = Math.min(100, Math.round(contentScore + speedBonus));

  // 5. Lớp 3: Gemini 2.5 Flash AI Coach (khi có GEMINI_API_KEY)
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    try {
      const registerDesc =
        scenario.speechLevelRequired === "formal"
          ? "商务/正式 (Trang trọng công sở — dùng 您, 请问, 感谢)"
          : scenario.speechLevelRequired === "polite"
          ? "礼貌 (Lịch sự tự nhiên — dùng 请, 谢谢, 不好意思)"
          : "口语 (Thân mật tự nhiên hàng ngày)";

      const prompt = `Bạn là chuyên gia huấn luyện phản xạ tiếng Trung (HSK 1-6) cho người Việt.
Tình huống đối phương nói: "${scenario.contextZh}" (${scenario.contextZhPinyin})
Nhiệm vụ của học viên: ${scenario.contextVi}
Sắc thái yêu cầu: ${registerDesc}
Cấp độ mục tiêu của học viên: ${level}
Câu trả lời mẫu tham khảo (${level}): "${idealPhrase.text}" (${idealPhrase.pinyin})
Câu trả lời của học viên (trong ${reactionTimeSeconds.toFixed(1)}s / giới hạn ${timeLimitSeconds}s): "${cleanAnswer}"

Hãy chấm điểm (0-100) và nhận xét ngắn gọn, súc tích bằng tiếng Việt (tối đa 3 câu):
- Kiểm tra xem câu có đúng ý nhiệm vụ, đúng trật tự từ tiếng Trung (thời gian/địa điểm/phương tiện trước động từ), đúng lượng từ và sắc thái (${registerDesc}) không.
- Nếu học viên gõ Pinyin, vẫn chấm ý và gợi ý lại chữ Hán chuẩn.
- Trả về JSON hợp lệ theo đúng cấu trúc sau (không thêm markdown code fence):
{
  "score": number,
  "accuracyLabel": "Tuyệt đỉnh" | "Tốt" | "Khá" | "Cần cải thiện",
  "nativePolish": "Câu tiếng Trung giản thể tự nhiên nhất ở cấp độ ${level}",
  "nativePolishPinyin": "Phiên âm Pinyin chuẩn có dấu thanh điệu của nativePolish",
  "grammarFeedbackVi": "Nhận xét cụ thể bằng tiếng Việt (khen điểm tốt + sửa lỗi nếu có + mẹo tự nhiên hơn)"
}`;

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.3,
              responseMimeType: "application/json",
            },
          }),
        }
      );

      if (geminiRes.ok) {
        const data = await geminiRes.json();
        const rawText: string =
          data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        const parsed = JSON.parse(rawText);
        if (typeof parsed.score === "number" && parsed.nativePolish) {
          return {
            score: Math.max(0, Math.min(100, Math.round(parsed.score))),
            accuracyLabel: parsed.accuracyLabel || getLabelFromScore(parsed.score),
            nativePolish: parsed.nativePolish,
            nativePolishPinyin: parsed.nativePolishPinyin || idealPhrase.pinyin,
            nativePolishToneNote: idealPhrase.toneNote,
            grammarFeedbackVi: parsed.grammarFeedbackVi || scenario.explanationVi,
            alternatives: scenario.alternativeExpressions,
            timedOut: false,
          };
        }
      }
    } catch {
      // Fall back cleanly to offline heuristic below
    }
  }

  // Fallback Heuristic feedback
  const feedbackParts: string[] = [];
  if (isDirectMatch) {
    feedbackParts.push(
      `🎯 Phản xạ xuất sắc trong ${reactionTimeSeconds.toFixed(1)}s! Câu tiếng Trung của bạn tự nhiên và khớp chuẩn ${level}.`
    );
  } else if (finalScore >= 75) {
    feedbackParts.push(
      `👍 Rất tốt (${reactionTimeSeconds.toFixed(1)}s)! Bạn đã truyền đạt đúng ý chính ở mục tiêu ${level}.`
    );
  } else {
    feedbackParts.push(
      `💡 Bạn đã phản xạ kịp giờ (${reactionTimeSeconds.toFixed(1)}s). Hãy tham khảo câu mẫu chuẩn bản xứ bên trên để tự nhiên hơn ở mức ${level}.`
    );
  }

  if (validation.isPinyinOnly) {
    feedbackParts.push(
      "• Bạn đang nhập bằng Pinyin — rất tốt cho phản xạ nhanh! Hãy nhìn kỹ chữ Hán ở câu mẫu để nhớ mặt chữ song song."
    );
  }

  if (detectedFlaws.length > 0) {
    feedbackParts.push(...detectedFlaws);
  } else {
    feedbackParts.push(`• Ghi chú bản xứ: ${scenario.explanationVi}`);
  }

  finalScore = Math.max(20, Math.min(100, finalScore));

  return {
    score: finalScore,
    accuracyLabel: getLabelFromScore(finalScore),
    nativePolish: idealPhrase.text,
    nativePolishPinyin: idealPhrase.pinyin,
    nativePolishToneNote: idealPhrase.toneNote,
    grammarFeedbackVi: feedbackParts.join("\n"),
    alternatives: scenario.alternativeExpressions,
    timedOut: false,
  };
}

function getLabelFromScore(
  score: number
): "Tuyệt đỉnh" | "Tốt" | "Khá" | "Cần cải thiện" {
  if (score >= 90) return "Tuyệt đỉnh";
  if (score >= 75) return "Tốt";
  if (score >= 55) return "Khá";
  return "Cần cải thiện";
}
