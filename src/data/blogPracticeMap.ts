import { DRILL_TOPICS } from "@/data/topics";
import { VOCAB_DECKS } from "@/data/vocabDecks";
import { LISTENING_DECKS } from "@/data/listeningDecks";
import { DrillTopic, Scenario } from "@/types/drill";
import { VocabDeck, ListeningDeck } from "@/types/skills";

export interface BlogQuickPhrase {
  phrase: string; // Hanzi
  pinyin: string; // Pinyin có dấu thanh điệu
  meaningVi: string;
  meaningEn: string;
}

export interface BlogPracticeConfig {
  topicId: string;
  scenarioId?: string;
  vocabDeckId: string;
  listeningDeckId: string;
  badgeVi: string;
  badgeEn: string;
  quickPhrases: BlogQuickPhrase[];
}

export interface ResolvedBlogPracticeKit {
  topic: DrillTopic;
  scenario: Scenario;
  vocabDeck: VocabDeck;
  listeningDeck: ListeningDeck;
  badgeVi: string;
  badgeEn: string;
  quickPhrases: BlogQuickPhrase[];
}

export const BLOG_PRACTICE_MAP: Record<string, BlogPracticeConfig> = {
  "mau-cau-bao-cao-tien-do-va-xin-doi-deadline-cong-ty-trung-quoc": {
    topicId: "workplace-meetings",
    scenarioId: "wp-1",
    vocabDeckId: "vocab-workplace",
    listeningDeckId: "listen-standup",
    badgeVi: "Thực hành Công sở Trung Quốc",
    badgeEn: "Chinese Workplace Practice",
    quickPhrases: [
      {
        phrase: "目前已经完成百分之八十了。",
        pinyin: "Mùqián yǐjīng wánchéng bǎifēnzhī bāshí le.",
        meaningVi: "Hiện tại đã hoàn thành 80% rồi ạ.",
        meaningEn: "Currently 80% is already completed.",
      },
      {
        phrase: "不好意思，能不能宽限到明天上午？",
        pinyin: "Bùhǎoyìsi, néng bu néng kuānxiàn dào míngtiān shàngwǔ?",
        meaningVi: "Ngại quá, có thể gia hạn đến sáng mai không ạ?",
        meaningEn: "Sorry, could we extend this to tomorrow morning?",
      },
      {
        phrase: "收到，我马上核对并回复您。",
        pinyin: "Shōudào, wǒ mǎshàng héduì bìng huífù nín.",
        meaningVi: "Em đã rõ, em sẽ rà soát và phản hồi anh/chị ngay.",
        meaningEn: "Got it, I will double-check and reply right away.",
      },
    ],
  },
  "mau-cau-phong-van-cong-ty-trung-quoc-ghi-diem-tuyet-doi": {
    topicId: "job-interview",
    scenarioId: "ji-1",
    vocabDeckId: "vocab-interview",
    listeningDeckId: "listen-interview",
    badgeVi: "Thực hành Phỏng vấn Tiếng Trung",
    badgeEn: "Chinese Interview Practice",
    quickPhrases: [
      {
        phrase: "非常期待能加入贵公司。",
        pinyin: "Fēicháng qīdài néng jiārù guì gōngsī.",
        meaningVi: "Tôi rất mong chờ có cơ hội gia nhập quý công ty.",
        meaningEn: "I am very excited about joining your company.",
      },
      {
        phrase: "我最大的优势是中越双语沟通能力强。",
        pinyin: "Wǒ zuì dà de yōushì shì Zhōng-Yuè shuāngyǔ gōutōng nénglì qiáng.",
        meaningVi: "Ưu thế lớn nhất của tôi là giao tiếp song ngữ Trung-Việt tốt.",
        meaningEn: "My greatest strength is Chinese-Vietnamese bilingual communication.",
      },
      {
        phrase: "请问这个岗位前三个月最重要的目标是什么？",
        pinyin: "Qǐngwèn zhège gǎngwèi qián sān gè yuè zuì zhòngyào de mùbiāo shì shénme?",
        meaningVi: "Xin hỏi mục tiêu quan trọng nhất trong 3 tháng đầu của vị trí này là gì?",
        meaningEn: "What is the top goal for this role in the first three months?",
      },
    ],
  },
  "4-quy-tac-bien-dieu-thanh-3-va-bu-yi-tieng-trung-ban-xu": {
    topicId: "daily-smalltalk",
    scenarioId: "ds-1",
    vocabDeckId: "vocab-daily",
    listeningDeckId: "listen-coffee",
    badgeVi: "Luyện Biến điệu & Đời sống",
    badgeEn: "Tone Sandhi & Daily Drill",
    quickPhrases: [
      {
        phrase: "我要一杯大杯珍珠奶茶，少冰三分糖。",
        pinyin: "Wǒ yào yì bēi dàbēi zhēnzhū nǎichá, shǎobīng sānfēntáng.",
        meaningVi: "Cho tôi 1 ly trà sữa trân châu lớn, ít đá, 30% đường (chú ý 一 biến thành yì).",
        meaningEn: "One large pearl milk tea, less ice, 30% sugar.",
      },
      {
        phrase: "真不好意思，下次一定参加！",
        pinyin: "Zhēn bùhǎoyìsi, xià cì yídìng cānjiā!",
        meaningVi: "Thật ngại quá, lần sau nhất định tham gia! (一 trước thanh 4 đọc yí).",
        meaningEn: "So sorry, I will definitely join next time!",
      },
      {
        phrase: "哪里哪里，你过奖了！",
        pinyin: "Nǎli nǎli, nǐ guòjiǎng le!",
        meaningVi: "Đâu có đâu có, bạn quá khen rồi!",
        meaningEn: "Not at all, you flatter me!",
      },
    ],
  },
  "tieng-trung-du-lich-thuc-chien-cao-toc-alipay-hoan-thue": {
    topicId: "travel-emergencies",
    scenarioId: "tr-1",
    vocabDeckId: "vocab-travel",
    listeningDeckId: "listen-airport",
    badgeVi: "Phản xạ Du lịch Trung Quốc",
    badgeEn: "China Travel Reflex Kit",
    quickPhrases: [
      {
        phrase: "请问可以用支付宝扫码支付吗？",
        pinyin: "Qǐngwèn kěyǐ yòng Zhīfùbǎo sǎomǎ zhīfù ma?",
        meaningVi: "Xin hỏi ở đây có thanh toán quét mã Alipay được không ạ?",
        meaningEn: "Can I pay by scanning Alipay here?",
      },
      {
        phrase: "请问去天安门需要在哪一站换乘？",
        pinyin: "Qǐngwèn qù Tiān'ānmén xūyào zài nǎ yí zhàn huànchéng?",
        meaningVi: "Xin hỏi đi Thiên An Môn cần chuyển tuyến ở ga nào ạ?",
        meaningEn: "Which station should I transfer at to reach Tiananmen?",
      },
      {
        phrase: "不好意思我误车了，这张票还能改签吗？",
        pinyin: "Bùhǎoyìsi wǒ wùchē le, zhè zhāng piào hái néng gǎiqiān ma?",
        meaningVi: "Xin lỗi tôi bị trễ tàu, vé này còn đổi chuyến được không ạ?",
        meaningEn: "Sorry I missed the train, can I reschedule this ticket?",
      },
    ],
  },
  "tan-dung-am-han-viet-but-toc-phan-xa-tieng-trung-hsk": {
    topicId: "academic-debate",
    scenarioId: "ac-1",
    vocabDeckId: "vocab-academic",
    listeningDeckId: "listen-pitch",
    badgeVi: "Luyện Hán-Việt & HSK 4–6",
    badgeEn: "Sino-Vietnamese & HSK 4–6 Kit",
    quickPhrases: [
      {
        phrase: "善用工具可以显著提高效率。",
        pinyin: "Shànyòng gōngjù kěyǐ xiǎnzhù tígāo xiàolǜ.",
        meaningVi: "Khéo dùng công cụ có thể nâng cao hiệu suất rõ rệt (Hiệu suất).",
        meaningEn: "Smart tool usage significantly improves efficiency.",
      },
      {
        phrase: "你说的有一定道理，不过我有不同看法。",
        pinyin: "Nǐ shuō de yǒu yídìng dàolǐ, búguò wǒ yǒu bùtóng kànfǎ.",
        meaningVi: "Bạn nói có phần có lý, nhưng tôi có góc nhìn khác.",
        meaningEn: "You have a valid point, though I see it differently.",
      },
      {
        phrase: "综上所述，每天坚持十分钟最关键。",
        pinyin: "Zōngshàng suǒshù, měitiān jiānchí shí fēnzhōng zuì guānjiàn.",
        meaningVi: "Tóm lại, kiên trì 10 phút mỗi ngày là then chốt nhất.",
        meaningEn: "In summary, 10 minutes of daily consistency is key.",
      },
    ],
  },
};

export function resolveBlogPracticeKit(
  slug: string,
  fallbackTopicId?: string
): ResolvedBlogPracticeKit {
  const config = BLOG_PRACTICE_MAP[slug];

  const topic =
    DRILL_TOPICS.find((t) => t.id === (config?.topicId || fallbackTopicId)) ||
    DRILL_TOPICS[0];

  const scenario =
    topic.scenarios.find((s) => s.id === config?.scenarioId) || topic.scenarios[0];

  const vocabDeck =
    VOCAB_DECKS.find((d) => d.id === config?.vocabDeckId) || VOCAB_DECKS[0];

  const listeningDeck =
    LISTENING_DECKS.find((d) => d.id === config?.listeningDeckId) ||
    LISTENING_DECKS[0];

  const fallbackPhrases: BlogQuickPhrase[] = vocabDeck.words.slice(0, 3).map((w) => ({
    phrase: w.word,
    pinyin: w.pinyin,
    meaningVi: w.meaningVi,
    meaningEn: w.meaningEn,
  }));

  return {
    topic,
    scenario,
    vocabDeck,
    listeningDeck,
    badgeVi: config?.badgeVi || `Thực hành: ${topic.titleVi}`,
    badgeEn: config?.badgeEn || `Practice: ${topic.titleEn}`,
    quickPhrases: config?.quickPhrases || fallbackPhrases,
  };
}
