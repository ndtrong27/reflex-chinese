import { Language } from "@/context/LanguageContext";
import { BlogPost } from "@/lib/blog";

export interface BlogUiStrings {
  headerCta: string;
  allArticles: string;
  practiceCta: string;
  heroBadge: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroDesc: string;
  readArticle: string;
  readNow: string;
  updatedLabel: string;
  scenarioBoxTitle: string;
  countdownBadge: string;
  speakerSays: string;
  scenarioChallenge: string;
  scenarioTryBtn: string;
  aiCoachInstantBadge: string;
  relatedHeading: string;
  bottomBadge: string;
  bottomHeading: string;
  bottomDesc: string;
  bottomBtn: string;
  footerCopyright: string;
  footerLibrary: string;
  footerHome: string;
}

export const BLOG_UI_STRINGS: Record<Language, BlogUiStrings> = {
  vi: {
    headerCta: "Bấm Giờ Luyện Phản Xạ",
    allArticles: "Tất Cả Bài Viết",
    practiceCta: "Thực Hành Phản Xạ",
    heroBadge: "THƯ VIỆN PHẢN XẠ TIẾNG HÀN THỰC CHIẾN",
    heroTitlePrefix: "Bỏ Thói Quen Dịch Nhẩm &",
    heroTitleHighlight: "Bật Ra Tiếng Trung Trong 3 Giây",
    heroDesc:
      "Tổng hợp mẫu câu phản xạ chuẩn HSK (1–6) cho công sở Trung Quốc, phỏng vấn doanh nghiệp, đời sống Seoul và du lịch — kết hợp đếm ngược và chấm Kính ngữ chuẩn bản xứ.",
    readArticle: "Đọc bài viết",
    readNow: "Đọc ngay",
    updatedLabel: "Cập nhật:",
    scenarioBoxTitle: "Tình Huống Thực Tế Trong Bài Tập:",
    countdownBadge: "Áp lực đếm ngược: 6s – 10s",
    speakerSays: "nói với bạn:",
    scenarioChallenge: "Bạn có thể bật ra câu tiếng Trung đúng Kính ngữ trong 8 giây không?",
    scenarioTryBtn: "Thử Trả Lời & Chấm Điểm Ngay ➜",
    aiCoachInstantBadge: "NATIVE HONORIFICS COACH • CHẤM ĐIỂM TỨC THÌ",
    relatedHeading: "Bài Viết Luyện Phản Xạ Cùng Chủ Đề",
    bottomBadge: "THỰC HÀNH NGAY TRONG 2 PHÚT",
    bottomHeading: "Đọc Lý Thuyết Chưa Đủ — Hãy Thử Phản Xạ Tiếng Trung Trong 8 Giây!",
    bottomDesc:
      "Chọn cấp độ HSK (1–6), bật đồng hồ bấm giờ và nhận phân tích sửa lỗi tiểu từ, Kính ngữ và biến âm hoàn toàn miễn phí.",
    bottomBtn: "Bắt Đầu Phiên Luyện Tập Miễn Phí ➜",
    footerCopyright: "© 2026 ReflexChinese. Luyện phản xạ tiếng Trung chuẩn HSK 1–6.",
    footerLibrary: "Thư Viện Bài Viết",
    footerHome: "Trang Chủ Luyện Tập",
  },
  en: {
    headerCta: "Start Timed Reflex Drill",
    allArticles: "All Articles",
    practiceCta: "Practice Reflex",
    heroBadge: "REAL-WORLD KOREAN REFLEX LIBRARY",
    heroTitlePrefix: "Stop Mental Translation &",
    heroTitleHighlight: "Speak Chinese Instinctively in 3 Seconds",
    heroDesc:
      "Practical HSK (1–6) speaking frameworks for Chinese offices, job interviews, Seoul cafés, and travel — paired with live countdown drills and honorifics coaching.",
    readArticle: "Read article",
    readNow: "Read now",
    updatedLabel: "Updated:",
    scenarioBoxTitle: "Live Drill Scenario:",
    countdownBadge: "Countdown pressure: 6s – 10s",
    speakerSays: "says to you:",
    scenarioChallenge: "Can you deliver a natural Chinese response with the right speech level in 8 seconds?",
    scenarioTryBtn: "Try Answering & Get Score ➜",
    aiCoachInstantBadge: "NATIVE HONORIFICS COACH • INSTANT EVALUATION",
    relatedHeading: "Related Chinese Reflex Guides",
    bottomBadge: "PRACTICE NOW IN 2 MINUTES",
    bottomHeading: "Reading Isn't Enough — Test Your Chinese Reflex Under an 8-Second Timer!",
    bottomDesc:
      "Pick your HSK level (1–6), turn on the countdown, and get instant feedback on particles, phrasing, and speech levels.",
    bottomBtn: "Start Free Practice Session ➜",
    footerCopyright: "© 2026 ReflexChinese. Rapid Chinese Reflex Training for HSK 1–6.",
    footerLibrary: "Article Library",
    footerHome: "Practice Home",
  },
  ko: {
    headerCta: "타이머 순발력 훈련 시작",
    allArticles: "전체 가이드",
    practiceCta: "순발력 연습",
    heroBadge: "실전 한국어 순발력 가이드 라이브러리",
    heroTitlePrefix: "머릿속 번역을 멈추고",
    heroTitleHighlight: "3초 만에 자연스러운 한국어 말하기",
    heroDesc:
      "HSK 1–6 기준의 한국 직장, 면접, 일상 카페 및 여행 실전 회화 가이드를 타이머 훈련과 함께 연습하세요.",
    readArticle: "가이드 읽기",
    readNow: "지금 읽기",
    updatedLabel: "업데이트:",
    scenarioBoxTitle: "실전 훈련 시나리오:",
    countdownBadge: "카운트다운: 6초 – 10초",
    speakerSays: "의 질문:",
    scenarioChallenge: "8초 안에 상황에 맞는 높임말로 자연스럽게 답변할 수 있나요?",
    scenarioTryBtn: "직접 답변하고 평가받기 ➜",
    aiCoachInstantBadge: "네이티브 높임말 코치 • 즉시 피드백",
    relatedHeading: "관련 한국어 회화 가이드",
    bottomBadge: "2분 만에 바로 실습하기",
    bottomHeading: "읽기만으로는 부족합니다 — 8초 타이머로 한국어 순발력을 테스트하세요!",
    bottomDesc: "HSK 레벨을 선택하고 조사와 높임말에 대한 즉각적인 피드백을 받아보세요.",
    bottomBtn: "무료 순발력 훈련 시작하기 ➜",
    footerCopyright: "© 2026 ReflexChinese. HSK 1–6 한국어 순발력 트레이너.",
    footerLibrary: "아티클 라이브러리",
    footerHome: "훈련 홈",
  },
  ja: {
    headerCta: "瞬発力ドリルを始める",
    allArticles: "すべての記事",
    practiceCta: "瞬発力を練習",
    heroBadge: "実践韓国語瞬発力ライブラリ",
    heroTitlePrefix: "頭の中の翻訳をやめて",
    heroTitleHighlight: "3秒で自然な韓国語を話す",
    heroDesc:
      "HSK 1〜6対応。韓国の職場・面接・カフェ・ソウル旅行の実践フレーズをカウントダウンドリルで身につけましょう。",
    readArticle: "記事を読む",
    readNow: "今すぐ読む",
    updatedLabel: "更新日:",
    scenarioBoxTitle: "実践ドリルシナリオ:",
    countdownBadge: "制限時間: 6秒〜10秒",
    speakerSays: "の発言:",
    scenarioChallenge: "8秒以内に適切な敬語で自然に返答できますか？",
    scenarioTryBtn: "回答してスコアを確認 ➜",
    aiCoachInstantBadge: "ネイティブ敬語コーチ • 即時フィードバック",
    relatedHeading: "関連する韓国語瞬発力ガイド",
    bottomBadge: "2分で実践トレーニング",
    bottomHeading: "読むだけでは不十分 — 8秒カウントダウンで韓国語瞬発力を試そう！",
    bottomDesc: "HSKレベルを選んで、助詞や敬語の細かなフィードバックを無料で体験してください。",
    bottomBtn: "無料トレーニングを開始 ➜",
    footerCopyright: "© 2026 ReflexChinese. HSK 1–6対応・韓国語瞬発力トレーナー。",
    footerLibrary: "記事ライブラリ",
    footerHome: "トレーニングホーム",
  },
};

export interface LocalizedBlogPost {
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  dateFormatted: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  ctaHeading: string;
  ctaSubheading: string;
  ctaButtonText: string;
  contentHtml: string;
  topicId: string;
}

export function getLocalizedPost(post: BlogPost, language: Language): LocalizedBlogPost {
  const ui = BLOG_UI_STRINGS[language];

  const title =
    language === "en"
      ? post.titleEn || post.title
      : language === "ko"
      ? post.titleKo || post.titleEn || post.title
      : language === "ja"
      ? post.titleJa || post.titleEn || post.title
      : post.title;

  const excerpt =
    language === "en"
      ? post.excerptEn || post.excerpt
      : language === "ko"
      ? post.excerptKo || post.excerptEn || post.excerpt
      : language === "ja"
      ? post.excerptJa || post.excerptEn || post.excerpt
      : post.excerpt;

  const contentHtml =
    language === "en"
      ? post.contentHtmlEn || post.contentHtml
      : language === "ko"
      ? post.contentHtmlKo || post.contentHtmlEn || post.contentHtml
      : language === "ja"
      ? post.contentHtmlJa || post.contentHtmlEn || post.contentHtml
      : post.contentHtml;

  const ctaHeading =
    language === "en"
      ? post.ctaHeadingEn || ui.bottomHeading
      : language === "ko"
      ? post.ctaHeadingKo || ui.bottomHeading
      : language === "ja"
      ? post.ctaHeadingJa || ui.bottomHeading
      : post.ctaHeading || ui.bottomHeading;

  const ctaSubheading =
    language === "en"
      ? post.ctaSubheadingEn || ui.bottomDesc
      : language === "ko"
      ? post.ctaSubheadingKo || ui.bottomDesc
      : language === "ja"
      ? post.ctaSubheadingJa || ui.bottomDesc
      : post.ctaSubheading || ui.bottomDesc;

  const ctaButtonText =
    language === "en"
      ? post.ctaButtonTextEn || ui.bottomBtn
      : language === "ko"
      ? post.ctaButtonTextKo || ui.bottomBtn
      : language === "ja"
      ? post.ctaButtonTextJa || ui.bottomBtn
      : post.ctaButtonText || ui.bottomBtn;

  return {
    slug: post.slug,
    title,
    category: post.category,
    readingTime: post.readingTime,
    dateFormatted: post.dateFormatted,
    coverImage: post.coverImage,
    coverAlt: post.coverAlt,
    excerpt,
    ctaHeading,
    ctaSubheading,
    ctaButtonText,
    contentHtml,
    topicId: post.topicId,
  };
}
