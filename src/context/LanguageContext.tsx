"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "vi" | "en" | "ko" | "ja";

export interface Translations {
  header: {
    subtitle: string;
    streakDays: string;
    streakTooltip: string;
    trialDaysLeft: string;
    soundMute: string;
    soundUnmute: string;
    themeLight: string;
    themeDark: string;
    stats: string;
    upgradePro: string;
    langSelect: string;
  };
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    desc: string;
    scenariosTitle: string;
    scenariosSub: string;
    aiCoachBadge: string;
    customCardBadge: string;
    customCardTitle: string;
    customCardDesc: string;
    levelLabel: string;
    autoSave: string;
    whyTitle: string;
    pillar1Title: string;
    pillar1Desc: string;
    pillar2Title: string;
    pillar2Desc: string;
    pillar3Title: string;
    pillar3Desc: string;
  };
  speed: {
    title: string;
    subtitle: string;
    ninja: string;
    ninjaDesc: string;
    standard: string;
    standardDesc: string;
    relaxed: string;
    relaxedDesc: string;
    custom: string;
    customDesc: string;
    customSlider: string;
    secondsUnit: string;
  };
  level: {
    title: string;
    subtitle: string;
    targetFocus: string;
    a1Desc: string;
    a2Desc: string;
    b1Desc: string;
    b2Desc: string;
    c1Desc: string;
  };
  topicCard: {
    scenariosCount: string;
    bestRecord: string;
    notPracticed: string;
    startDrill: string;
  };
  drill: {
    exit: string;
    questionProgress: string;
    perQuestion: string;
    listenPrompt: string;
    mission: string;
    showKeywords: string;
    keywordsLabel: string;
    inputPlaceholder: string;
    pressEnter: string;
    skip: string;
    submit: string;
    analyzing: string;
    evaluatingFeedback: string;
    evaluatingNotes: string;
    yourAnswer: string;
    nativePolish: string;
    grammarNotes: string;
    alternatives: string;
    helpful: string;
    unhelpful: string;
    retryQuestion: string;
    nextQuestion: string;
    finishDrill: string;
    scoreLabel: string;
    reactionSpeed: string;
    timeUpLabel: string;
    timeUpAdvice: string;
    audioPronounce: string;
    modeKeyboard: string;
    modeVoice: string;
    micStart: string;
    micStop: string;
    micListening: string;
    micNotSupported: string;
    micPermissionDenied: string;
    micHint: string;
    voiceBadge: string;
    keyboardBadge: string;
  };
  celebration: {
    badge: string;
    title: string;
    subtitle: string;
    score: string;
    speed: string;
    retryBtn: string;
    continueBtn: string;
  };
  summary: {
    title: string;
    subtitle: string;
    avgSpeed: string;
    accuracyScore: string;
    fastestSpeed: string;
    masteredCount: string;
    reviewTitle: string;
    retryTopic: string;
    chooseOther: string;
    unlockProTitle: string;
    unlockProDesc: string;
    unlockProBtn: string;
  };
  stats: {
    title: string;
    tabHistory: string;
    tabFeedback: string;
    streakDays: string;
    totalSessions: string;
    totalQuestions: string;
    avgReaction: string;
    speedGoalTitle: string;
    speedGoalSub: string;
    emptyHistory: string;
    emptyFeedback: string;
    fastestResponse: string;
    score: string;
    helpfulTag: string;
    unhelpfulTag: string;
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    monthly: string;
    yearly: string;
    saveBadge: string;
    mostPopular: string;
    starterTitle: string;
    starterPrice: string;
    starterPeriod: string;
    starterDesc: string;
    proTitle: string;
    proPrice: string;
    proPeriod: string;
    proDesc: string;
    btnStarter: string;
    btnPro: string;
    guarantee: string;
    featuresStarter: string[];
    featuresPro: string[];
  };
  aiFeedback: {
    title: string;
    subtitle: string;
    scenarioLabel: string;
    yourAnswerLabel: string;
    aiScoreLabel: string;
    reasonTitle: string;
    r1: string;
    r2: string;
    r3: string;
    r4: string;
    correctionLabel: string;
    correctionPlaceholder: string;
    submitBtn: string;
    cancelBtn: string;
    submitting: string;
    successToast: string;
  };
  footer: {
    freeTrial: string;
    proPricing: string;
    myProgress: string;
    copyright: string;
  };
  feedbackWidget: {
    triggerBtn: string;
    triggerAria: string;
    dialogAria: string;
    closeAria: string;
    title: string;
    subtitle: string;
    ratingLabel: string;
    starsUnit: string;
    starAria: string;
    categoryLabel: string;
    catFeature: string;
    catAiCoach: string;
    catBug: string;
    catGeneral: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailHint: string;
    emailPlaceholder: string;
    emailError: string;
    messageLabel: string;
    messageHint: string;
    messagePlaceholder: string;
    messageError: string;
    submitBtn: string;
    submittingBtn: string;
    thankYouTitle: string;
    thankYouDescPrefix: string;
    thankYouDescSuffix: string;
    sendAnotherBtn: string;
    closeBtn: string;
    minCharsError: string;
    genericError: string;
    anonymousUser: string;
  };
  skills: {
    sectionLabel: string;
    reflexTitle: string;
    reflexDesc: string;
    reflexBadge: string;
    vocabTitle: string;
    vocabDesc: string;
    vocabBadge: string;
    listeningTitle: string;
    listeningDesc: string;
    listeningBadge: string;
  };
}

export const translations: Record<Language, Translations> = {
  vi: {
    header: {
      subtitle: "Luyện Phản Xạ Tiếng Trung Cấp Tốc",
      streakDays: "ngày",
      streakTooltip: "Chuỗi ngày luyện tập liên tiếp",
      trialDaysLeft: "Trial: Còn {days} ngày",
      soundMute: "Tắt âm thanh",
      soundUnmute: "Bật âm thanh",
      themeLight: "Sáng",
      themeDark: "Tối",
      stats: "Thống Kê",
      upgradePro: "Nâng cấp gói Pro",
      langSelect: "Chọn ngôn ngữ"
    },
    hero: {
      badge: "Bỏ thói quen dịch nhẩm tiếng Việt trong đầu",
      title: "Luyện Phản Xạ Tiếng Trung",
      titleHighlight: "Thần Tốc & Bản Xứ",
      desc: "Tự do thiết lập áp lực thời gian và chọn cấp độ HSK từ HSK 1 đến 6 để AI Native Coach phân tích câu nói phù hợp nhất với bạn.",
      scenariosTitle: "Chọn kịch bản thực chiến",
      scenariosSub: "Mỗi chủ đề gồm 5 tình huống đối thoại thực tế với người bản xứ.",
      aiCoachBadge: "AI Native Coach tích hợp",
      customCardBadge: "Cá nhân hóa phản xạ",
      customCardTitle: "Cấu Hình Hiện Tại",
      customCardDesc: "Bạn đang tập ở mức Cấp độ {level} với áp lực thời gian {speed}.",
      levelLabel: "Cấp độ",
      autoSave: "Tự động ghi nhớ",
      whyTitle: "Tại sao phương pháp Flash-Drill mang lại hiệu quả vượt trội?",
      pillar1Title: "Cắt bỏ bước dịch nhẩm",
      pillar1Desc: "Áp lực 3 - 6 giây buộc não bộ phản xạ theo bản năng thay vì dịch từng từ từ tiếng mẹ đẻ sang Tiếng Trung.",
      pillar2Title: "AI Chỉnh Sửa Chuẩn Bản Xứ",
      pillar2Desc: "Không chỉ chấm đúng/sai ngữ pháp, AI chỉ cho bạn cách người bản xứ nói thực tế mượt mà và tự nhiên nhất.",
      pillar3Title: "Đo lường thời gian phản xạ",
      pillar3Desc: "Theo dõi mili-giây thời gian phản xạ theo từng ngày để nhận thấy sự tiến bộ rõ rệt trong các buổi họp."
    },
    speed: {
      title: "Tốc độ phản xạ mục tiêu",
      subtitle: "Áp lực thời gian buộc não phản xạ không kịp dịch nhẩm",
      ninja: "Ninja (6s)",
      ninjaDesc: "Tốc độ nói tự nhiên trong họp quốc tế",
      standard: "Chuẩn (10s)",
      standardDesc: "Cân bằng giữa suy nghĩ và độ chính xác",
      relaxed: "Thư thả (15s)",
      relaxedDesc: "Phù hợp để làm quen và ghi nhớ cấu trúc",
      custom: "Tùy chỉnh",
      customDesc: "Tự do cài đặt số giây thử thách cá nhân",
      customSlider: "Cài đặt số giây tùy chỉnh:",
      secondsUnit: "giây"
    },
    level: {
      title: "Trình độ HSK mục tiêu",
      subtitle: "AI sẽ điều chỉnh từ vựng và câu bản xứ tương ứng với cấp độ",
      targetFocus: "Mục tiêu trọng tâm:",
      a1Desc: "Từ vựng sinh hoạt hàng ngày, câu ngắn gọn, phát âm rõ ràng.",
      a2Desc: "Giao tiếp công sở đơn giản, tình huống đời sống quen thuộc.",
      b1Desc: "Diễn đạt ý kiến cá nhân, giải thích lý do, đàm phán cơ bản.",
      b2Desc: "Thuyết trình, trao đổi công việc chuyên sâu, lập luận logic.",
      c1Desc: "Ngữ điệu bản xứ tự nhiên, thành ngữ công sở cao cấp, phản xạ tinh tế."
    },
    topicCard: {
      scenariosCount: "tình huống",
      bestRecord: "Kỷ lục:",
      notPracticed: "Chưa luyện",
      startDrill: "Bắt đầu luyện"
    },
    drill: {
      exit: "Thoát",
      questionProgress: "Câu {current} / {total}",
      perQuestion: "s / câu",
      listenPrompt: "Nghe câu thoại Tiếng Trung",
      mission: "Nhiệm vụ phản xạ:",
      showKeywords: "Xem từ khóa gợi ý",
      keywordsLabel: "Từ khóa nên dùng:",
      inputPlaceholder: "Gõ nhanh câu trả lời Tiếng Trung rồi nhấn Enter...",
      pressEnter: "Nhấn Enter để gửi",
      skip: "Bỏ qua (Esc)",
      submit: "Gửi câu trả lời",
      analyzing: "Đang phân tích phản xạ với AI Native Coach...",
      evaluatingFeedback: "Đang tạo phân tích chuẩn bản xứ...",
      evaluatingNotes: "Đang tổng hợp nhận xét phản xạ của bạn...",
      yourAnswer: "Câu trả lời của bạn",
      nativePolish: "Cách người bản xứ diễn đạt (Native Polish)",
      grammarNotes: "Ghi chú & Tối ưu phản xạ",
      alternatives: "Cách diễn đạt tự nhiên khác",
      helpful: "Hữu ích",
      unhelpful: "Cần cải thiện",
      retryQuestion: "Làm lại câu này",
      nextQuestion: "Câu tiếp theo",
      finishDrill: "Hoàn thành buổi luyện",
      scoreLabel: "Điểm phản xạ",
      reactionSpeed: "Tốc độ phản xạ",
      timeUpLabel: "Hết giờ!",
      timeUpAdvice: "Bạn chưa kịp trả lời trong thời gian quy định. Hãy xem câu mẫu bản xứ bên dưới rồi bấm thử lại nhé!",
      audioPronounce: "Nghe phát âm bản xứ",
      modeKeyboard: "Bàn phím",
      modeVoice: "Nói (Mic)",
      micStart: "Nói câu trả lời",
      micStop: "Dừng nghe",
      micListening: "Đang lắng nghe... Hãy nói câu Tiếng Trung của bạn!",
      micNotSupported: "Trình duyệt chưa hỗ trợ nhận diện giọng nói (khuyên dùng Chrome/Edge).",
      micPermissionDenied: "Chưa cấp quyền micro. Vui lòng cho phép truy cập micro trong trình duyệt.",
      micHint: "Nói Tiếng Trung tự nhiên, hệ thống sẽ tự điền chữ theo thời gian thực",
      voiceBadge: "Giọng nói",
      keyboardBadge: "Bàn phím"
    },
    celebration: {
      badge: "Phản xạ xuất sắc",
      title: "Xuất Sắc! Phản Xạ Đỉnh Cao!",
      subtitle: "Bạn đã vượt qua câu hỏi với phản xạ rất tự tin và chính xác.",
      score: "Điểm số",
      speed: "Tốc độ",
      retryBtn: "Thử lại để nâng cao",
      continueBtn: "Tiếp tục câu tiếp theo"
    },
    summary: {
      title: "Tổng kết buổi luyện phản xạ",
      subtitle: "Phân tích chi tiết từng câu và độ chuẩn xác phản xạ của bạn.",
      avgSpeed: "Tốc độ trung bình",
      accuracyScore: "Điểm chuẩn xác",
      fastestSpeed: "Phản xạ nhanh nhất",
      masteredCount: "Câu đạt chuẩn",
      reviewTitle: "Xem lại chi tiết từng câu",
      retryTopic: "Luyện lại chủ đề này",
      chooseOther: "Chọn chủ đề khác",
      unlockProTitle: "Nâng cấp lên Reflex Pro",
      unlockProDesc: "Mở khóa 50+ kịch bản đối thoại chuyên sâu và phản hồi AI không giới hạn.",
      unlockProBtn: "Xem các gói Pro"
    },
    stats: {
      title: "Hồ sơ & Thống kê phản xạ",
      tabHistory: "Lịch sử buổi luyện",
      tabFeedback: "Đóng góp AI",
      streakDays: "Chuỗi ngày",
      totalSessions: "Buổi hoàn thành",
      totalQuestions: "Câu đã luyện",
      avgReaction: "Tốc độ phản xạ TB",
      speedGoalTitle: "Mục tiêu phản xạ",
      speedGoalSub: "Mục tiêu chuẩn quốc tế: dưới 3.0 giây",
      emptyHistory: "Chưa có buổi luyện nào hoàn thành. Hãy bắt đầu ngay một chủ đề!",
      emptyFeedback: "Chưa có đánh giá đóng góp nào được ghi nhận.",
      fastestResponse: "Nhanh nhất:",
      score: "Điểm:",
      helpfulTag: "Hữu ích",
      unhelpfulTag: "Cần cải thiện"
    },
    pricing: {
      badge: "Gói Dành Cho Người Đi Làm",
      title: "Nâng Cấp Gói Pro - Phản Xạ Không Giới Hạn",
      subtitle: "Mở khóa toàn bộ 50+ chủ đề chuyên sâu và phản hồi AI không giới hạn.",
      monthly: "Theo tháng",
      yearly: "Theo năm",
      saveBadge: "Tiết kiệm 30%",
      mostPopular: "Phổ biến nhất",
      starterTitle: "Gói Starter",
      starterPrice: "149.000đ",
      starterPeriod: "/tháng",
      starterDesc: "Dành cho người mới bắt đầu muốn hình thành phản xạ nói.",
      proTitle: "Gói Pro Executive",
      proPrice: "299.000đ",
      proPeriod: "/tháng",
      proDesc: "Tối ưu cho người đi làm cần giao tiếp và đàm phán tự tin.",
      btnStarter: "Bắt đầu dùng thử",
      btnPro: "Nâng cấp gói Pro",
      guarantee: "Hủy bất kỳ lúc nào • Hoàn tiền trong 7 ngày nếu không hài lòng",
      featuresStarter: [
        "15 chủ đề giao tiếp cơ bản",
        "Tối đa 20 câu luyện mỗi ngày",
        "Đo lường thời gian phản xạ",
        "Hỗ trợ qua cộng đồng"
      ],
      featuresPro: [
        "Toàn bộ 50+ chủ đề chuyên sâu (Họp, Phỏng vấn, Đàm phán)",
        "Luyện tập phản xạ không giới hạn số lượng",
        "AI Native Coach phân tích chi tiết & sửa ngữ điệu",
        "Tùy chỉnh áp lực thời gian & cấp độ HSK linh hoạt",
        "Báo cáo tiến độ và chứng nhận hoàn thành"
      ]
    },
    aiFeedback: {
      title: "Góp ý chất lượng phản hồi AI",
      subtitle: "Ý kiến của bạn giúp AI Native Coach ngày càng thông minh hơn.",
      scenarioLabel: "Tình huống đang luyện:",
      yourAnswerLabel: "Câu bạn đã trả lời:",
      aiScoreLabel: "Điểm AI chấm:",
      reasonTitle: "Lý do bạn chưa hài lòng:",
      r1: "Gợi ý câu bản xứ chưa tự nhiên",
      r2: "Chấm điểm quá khắt khe hoặc quá dễ",
      r3: "Ghi chú ngữ pháp chưa chính xác",
      r4: "Khác",
      correctionLabel: "Câu gợi ý của bạn (nếu có):",
      correctionPlaceholder: "Ví dụ: Trong tình huống này nên nói là...",
      submitBtn: "Gửi đóng góp",
      cancelBtn: "Hủy",
      submitting: "Đang gửi...",
      successToast: "Cảm ơn bạn đã đóng góp ý kiến!"
    },
    footer: {
      freeTrial: "Dùng thử miễn phí 7 ngày",
      proPricing: "Bảng giá Pro",
      myProgress: "Tiến độ của tôi",
      copyright: "Dự án SaaS"
    },
    feedbackWidget: {
      triggerBtn: "Góp ý",
      triggerAria: "Mở hộp thư góp ý ứng dụng",
      dialogAria: "Hộp thư góp ý ứng dụng ReflexChinese",
      closeAria: "Đóng hộp góp ý",
      title: "Góp Ý Cải Thiện Ứng Dụng",
      subtitle: "Gửi trực tiếp tới đội ngũ phát triển",
      ratingLabel: "Trải nghiệm của bạn với ReflexChinese:",
      starsUnit: "sao",
      starAria: "Đánh giá {star} sao",
      categoryLabel: "Chủ đề góp ý:",
      catFeature: "💡 Đề xuất thêm tính năng / chủ đề",
      catAiCoach: "🤖 Góp ý AI Native Coach chấm điểm",
      catBug: "🐞 Báo lỗi (Bug / Giao diện / Mic)",
      catGeneral: "💬 Nhận xét & góp ý khác",
      nameLabel: "Tên của bạn (tùy chọn)",
      namePlaceholder: "VD: Minh Anh",
      emailLabel: "Email nhận phản hồi",
      emailHint: "VD: ban@gmail.com (không bắt buộc)",
      emailPlaceholder: "ban@example.com",
      emailError: "Vui lòng nhập đúng định dạng email.",
      messageLabel: "Nội dung góp ý",
      messageHint: "Chia sẻ điều bạn thích hoặc điểm cần cải thiện (tối thiểu 5 ký tự)",
      messagePlaceholder: "Ví dụ: Mình muốn thêm chủ đề Tiếng Trung chuyên ngành IT / Marketing...",
      messageError: "Vui lòng nhập ít nhất 5 ký tự góp ý.",
      submitBtn: "Gửi Góp Ý Ngay",
      submittingBtn: "Đang gửi góp ý...",
      thankYouTitle: "Cảm ơn bạn đã góp ý!",
      thankYouDescPrefix: "Góp ý mã",
      thankYouDescSuffix: "đã được chuyển thẳng về email của đội ngũ phát triển.",
      sendAnotherBtn: "Gửi thêm góp ý khác",
      closeBtn: "Đóng",
      minCharsError: "Vui lòng nhập nội dung góp ý (tối thiểu 3 ký tự).",
      genericError: "Không thể gửi góp ý lúc này. Vui lòng thử lại sau.",
      anonymousUser: "Người dùng ẩn danh"
    },
    skills: {
      sectionLabel: "Chọn kỹ năng luyện tập",
      reflexTitle: "Luyện phản xạ",
      reflexDesc: "Bật câu nói bản xứ dưới áp lực đếm ngược",
      reflexBadge: "Phản xạ nói",
      vocabTitle: "Luyện từ vựng",
      vocabDesc: "Flashcard lật thẻ & quiz từ vựng thực chiến",
      vocabBadge: "Flashcard + Quiz",
      listeningTitle: "Luyện nghe",
      listeningDesc: "Nghe hội thoại tốc độ tùy chỉnh & điền từ",
      listeningBadge: "Nghe hiểu + Dictation"
    }
  },
  en: {
    header: {
      subtitle: "Rapid Chinese Reflex Trainer",
      streakDays: "days",
      streakTooltip: "Consecutive daily practice streak",
      trialDaysLeft: "Trial: {days} days left",
      soundMute: "Mute sound",
      soundUnmute: "Unmute sound",
      themeLight: "Light",
      themeDark: "Dark",
      stats: "Stats",
      upgradePro: "Upgrade to Pro",
      langSelect: "Select language"
    },
    hero: {
      badge: "Stop translating in your head",
      title: "Master Rapid Chinese",
      titleHighlight: "Reflex & Fluency",
      desc: "Customize response time limits and choose HSK levels from HSK 1 to 6 for AI Native Coach feedback tailored precisely to you.",
      scenariosTitle: "Choose Real-world Scenario",
      scenariosSub: "Each topic contains 5 authentic dialogue simulations with native speakers.",
      aiCoachBadge: "Integrated AI Native Coach",
      customCardBadge: "Personalized Reflex",
      customCardTitle: "Current Setup",
      customCardDesc: "You are practicing at Level {level} with time pressure {speed}.",
      levelLabel: "Level",
      autoSave: "Auto saved",
      whyTitle: "Why Flash-Drill Reflex Training Works?",
      pillar1Title: "Eliminate Mental Translation",
      pillar1Desc: "A 3 - 6 second pressure forces your brain to react instinctively rather than translating word-by-word from your native tongue.",
      pillar2Title: "Native AI Polish",
      pillar2Desc: "Beyond basic grammar checks, the AI teaches authentic expressions that native speakers actually use in daily conversations.",
      pillar3Title: "Track Reflex Latency",
      pillar3Desc: "Track millisecond reaction times daily to see tangible, measurable progress in international meetings."
    },
    speed: {
      title: "Target Reflex Speed",
      subtitle: "Time pressure prevents mental translation and triggers instant speaking",
      ninja: "Ninja (6s)",
      ninjaDesc: "Natural conversational pace in global meetings",
      standard: "Standard (10s)",
      standardDesc: "Balanced between careful thought and accuracy",
      relaxed: "Relaxed (15s)",
      relaxedDesc: "Great for familiarizing with new phrase structures",
      custom: "Custom",
      customDesc: "Set your own challenge duration in seconds",
      customSlider: "Custom seconds limit:",
      secondsUnit: "seconds"
    },
    level: {
      title: "Target HSK Level",
      subtitle: "AI adapts vocabulary and native phrasing to match your selected tier",
      targetFocus: "Core Focus:",
      a1Desc: "Everyday survival vocabulary, short sentences, clear articulation.",
      a2Desc: "Basic workplace exchanges, familiar daily routines and tasks.",
      b1Desc: "Expressing opinions, justifying decisions, everyday negotiation.",
      b2Desc: "Formal presentations, deep technical discussions, structured logic.",
      c1Desc: "Authentic native cadence, executive idioms, nuanced diplomacy."
    },
    topicCard: {
      scenariosCount: "scenarios",
      bestRecord: "Best:",
      notPracticed: "Not started",
      startDrill: "Start Drill"
    },
    drill: {
      exit: "Exit",
      questionProgress: "Question {current} / {total}",
      perQuestion: "s / prompt",
      listenPrompt: "Listen to Chinese prompt",
      mission: "Reflex Mission:",
      showKeywords: "Show keyword hints",
      keywordsLabel: "Suggested keywords:",
      inputPlaceholder: "Quickly type your Chinese response and press Enter...",
      pressEnter: "Press Enter to submit",
      skip: "Skip (Esc)",
      submit: "Submit Answer",
      analyzing: "Analyzing reflex with AI Native Coach...",
      evaluatingFeedback: "Generating native polished phrasing...",
      evaluatingNotes: "Summarizing feedback on your response...",
      yourAnswer: "Your Answer",
      nativePolish: "Native Speaker Polish",
      grammarNotes: "Reflex & Grammar Notes",
      alternatives: "Alternative Natural Phrasings",
      helpful: "Helpful",
      unhelpful: "Needs improvement",
      retryQuestion: "Retry this question",
      nextQuestion: "Next question",
      finishDrill: "Finish Session",
      scoreLabel: "Reflex Score",
      reactionSpeed: "Reaction Time",
      timeUpLabel: "Time's up!",
      timeUpAdvice: "You ran out of time for this prompt. Check the native polish below and try again!",
      audioPronounce: "Listen to native pronunciation",
      modeKeyboard: "Keyboard",
      modeVoice: "Voice (Mic)",
      micStart: "Speak response",
      micStop: "Stop listening",
      micListening: "Listening... Speak your Chinese response now!",
      micNotSupported: "Voice recognition not supported (Chrome/Edge recommended).",
      micPermissionDenied: "Microphone permission denied. Please allow microphone access.",
      micHint: "Speak naturally in Chinese, speech is transcribed in real-time",
      voiceBadge: "Voice",
      keyboardBadge: "Keyboard"
    },
    celebration: {
      badge: "Outstanding Reflex",
      title: "Superb! Masterful Reflex!",
      subtitle: "You completed the challenge with high confidence and precision.",
      score: "Score",
      speed: "Speed",
      retryBtn: "Retry to improve",
      continueBtn: "Continue to next"
    },
    summary: {
      title: "Session Reflex Summary",
      subtitle: "Detailed breakdown of each question and your fluency accuracy.",
      avgSpeed: "Avg Speed",
      accuracyScore: "Accuracy Score",
      fastestSpeed: "Fastest Response",
      masteredCount: "Mastered Phrases",
      reviewTitle: "Detailed Question Review",
      retryTopic: "Retry this topic",
      chooseOther: "Choose another topic",
      unlockProTitle: "Upgrade to Reflex Pro",
      unlockProDesc: "Unlock 50+ deep scenario modules and unlimited AI feedback.",
      unlockProBtn: "View Pro Plans"
    },
    stats: {
      title: "Reflex Profile & Statistics",
      tabHistory: "Session History",
      tabFeedback: "AI Feedback Log",
      streakDays: "Day Streak",
      totalSessions: "Completed Sessions",
      totalQuestions: "Questions Practiced",
      avgReaction: "Avg Reaction Time",
      speedGoalTitle: "Reflex Benchmark Goal",
      speedGoalSub: "Global professional benchmark: under 3.0 seconds",
      emptyHistory: "No completed sessions yet. Start a drill topic now!",
      emptyFeedback: "No AI feedback has been recorded yet.",
      fastestResponse: "Fastest:",
      score: "Score:",
      helpfulTag: "Helpful",
      unhelpfulTag: "Needs review"
    },
    pricing: {
      badge: "Built for Professionals",
      title: "Upgrade to Pro - Unlimited Reflex Fluency",
      subtitle: "Unlock all 50+ executive topics and unlimited real-time AI feedback.",
      monthly: "Monthly",
      yearly: "Yearly",
      saveBadge: "Save 30%",
      mostPopular: "Most Popular",
      starterTitle: "Starter Plan",
      starterPrice: "149,000 VND",
      starterPeriod: "/month",
      starterDesc: "For learners who want to build daily speaking reflexes.",
      proTitle: "Pro Executive Plan",
      proPrice: "299,000 VND",
      proPeriod: "/month",
      proDesc: "Tailored for working executives who need fluent conference presence.",
      btnStarter: "Start Free Trial",
      btnPro: "Upgrade to Pro",
      guarantee: "Cancel anytime • 7-day money-back guarantee",
      featuresStarter: [
        "15 foundational speaking topics",
        "Up to 20 practice questions daily",
        "Latency & reaction tracking",
        "Community support"
      ],
      featuresPro: [
        "All 50+ advanced modules (Meetings, Interviews, Negotiations)",
        "Unlimited practice sessions with zero daily caps",
        "AI Native Coach detailed feedback & pronunciation notes",
        "Flexible timer pressure & HSK customization",
        "Progress analytics and completion certificates"
      ]
    },
    aiFeedback: {
      title: "AI Response Quality Feedback",
      subtitle: "Your feedback helps our AI Native Coach improve continuously.",
      scenarioLabel: "Current Scenario:",
      yourAnswerLabel: "Your Response:",
      aiScoreLabel: "AI Score:",
      reasonTitle: "Reason for feedback:",
      r1: "Native phrasing feels unnatural",
      r2: "Scoring is too strict or too lenient",
      r3: "Grammar explanation is inaccurate",
      r4: "Other issue",
      correctionLabel: "Your suggested phrasing (optional):",
      correctionPlaceholder: "e.g., In this situation, a better response would be...",
      submitBtn: "Submit Feedback",
      cancelBtn: "Cancel",
      submitting: "Submitting...",
      successToast: "Thank you for your valuable feedback!"
    },
    footer: {
      freeTrial: "7-Day Free Trial",
      proPricing: "Pro Pricing",
      myProgress: "My Progress",
      copyright: "SaaS Project"
    },
    feedbackWidget: {
      triggerBtn: "Feedback",
      triggerAria: "Open app feedback messenger",
      dialogAria: "ReflexChinese Feedback Messenger",
      closeAria: "Close feedback box",
      title: "Send App Feedback",
      subtitle: "Delivered directly to our dev team's inbox",
      ratingLabel: "How is your experience with ReflexChinese?",
      starsUnit: "stars",
      starAria: "Rate {star} stars",
      categoryLabel: "Feedback topic:",
      catFeature: "💡 Feature or topic request",
      catAiCoach: "🤖 AI Native Coach scoring feedback",
      catBug: "🐞 Report a bug (UI / Audio / Mic)",
      catGeneral: "💬 General thoughts & comments",
      nameLabel: "Your name (optional)",
      namePlaceholder: "e.g. Alex Nguyen",
      emailLabel: "Reply-to email",
      emailHint: "e.g. you@gmail.com (optional)",
      emailPlaceholder: "you@example.com",
      emailError: "Please enter a valid email address.",
      messageLabel: "Your feedback",
      messageHint: "Share what you love or what we can improve (min 5 characters)",
      messagePlaceholder: "e.g. I'd love more topics on IT / Software Engineering meetings...",
      messageError: "Please enter at least 5 characters.",
      submitBtn: "Send Feedback",
      submittingBtn: "Sending feedback...",
      thankYouTitle: "Thank you for your feedback!",
      thankYouDescPrefix: "Feedback ID",
      thankYouDescSuffix: "has been sent directly to our development team's email.",
      sendAnotherBtn: "Send another note",
      closeBtn: "Close",
      minCharsError: "Please enter your feedback message (at least 3 characters).",
      genericError: "Unable to send feedback right now. Please try again.",
      anonymousUser: "Anonymous User"
    },
    skills: {
      sectionLabel: "Choose your skill to practice",
      reflexTitle: "Reflex Speaking",
      reflexDesc: "Respond naturally under countdown pressure",
      reflexBadge: "Timed Speaking",
      vocabTitle: "Vocabulary",
      vocabDesc: "Flip flashcards & quick contextual quizzes",
      vocabBadge: "Flashcards + Quiz",
      listeningTitle: "Listening",
      listeningDesc: "Multi-speed dialogues, quiz & dictation",
      listeningBadge: "Audio + Dictation"
    }
  },
  ko: {
    header: {
      subtitle: "초고속 한국어 순발력 트레이너",
      streakDays: "일 연속",
      streakTooltip: "연속 일일 학습 기록",
      trialDaysLeft: "체험판: {days}일 남음",
      soundMute: "소리 끄기",
      soundUnmute: "소리 켜기",
      themeLight: "라이트",
      themeDark: "다크",
      stats: "통계",
      upgradePro: "Pro 업그레이드",
      langSelect: "언어 선택"
    },
    hero: {
      badge: "머릿속으로 번역하는 습관을 버리세요",
      title: "초고속 한국어 순발력",
      titleHighlight: "& 원어민 표현 마스터",
      desc: "응답 제한 시간과 HSK 레벨(N5~N1)을 자유롭게 설정하여 나에게 꼭 맞는 AI 네이티브 코치 피드백을 받아보세요.",
      scenariosTitle: "실전 시나리오 선택",
      scenariosSub: "각 주제에는 원어민과의 실제 대화 시뮬레이션 5가지가 포함되어 있습니다.",
      aiCoachBadge: "AI 네이티브 코치 탑재",
      customCardBadge: "맞춤형 순발력 훈련",
      customCardTitle: "현재 설정",
      customCardDesc: "현재 레벨 {level}, 제한 시간 {speed} 설정으로 연습 중입니다.",
      levelLabel: "레벨",
      autoSave: "자동 저장됨",
      whyTitle: "Flash-Drill 순발력 훈련이 효과적인 이유",
      pillar1Title: "머릿속 번역 단계 제거",
      pillar1Desc: "3~6초의 시간 압박이 모국어에서 한국어로 단어마다 번역하는 대신 본능적으로 반응하도록 두뇌를 훈련합니다.",
      pillar2Title: "AI 원어민 표현 교정",
      pillar2Desc: "단순한 문법 체크를 넘어 원어민이 실제 일상 및 비즈니스 대화에서 사용하는 자연스러운 표현을 알려줍니다.",
      pillar3Title: "반응 속도 밀리초 측정",
      pillar3Desc: "매일 반응 속도를 초 단위로 기록하여 글로벌 회의에서의 실질적인 유창성 향상을 확인하세요."
    },
    speed: {
      title: "목표 반응 속도",
      subtitle: "시간 압박으로 머릿속 번역을 막고 즉각적인 발화를 유도합니다",
      ninja: "닌자 (6초)",
      ninjaDesc: "글로벌 회의에서의 자연스러운 대화 속도",
      standard: "표준 (10초)",
      standardDesc: "신중한 생각과 정확성 사이의 균형",
      relaxed: "여유 (15초)",
      relaxedDesc: "새로운 문장 구조에 익숙해지기에 적합",
      custom: "사용자 지정",
      customDesc: "나만의 챌린지 제한 시간을 초 단위로 설정",
      customSlider: "사용자 지정 초 설정:",
      secondsUnit: "초"
    },
    level: {
      title: "목표 HSK 레벨",
      subtitle: "선택한 레벨에 맞춰 AI가 어휘와 원어민 표현 수준을 조정합니다",
      targetFocus: "핵심 목표:",
      a1Desc: "일상 필수 어휘, 짧고 명확한 문장, 정확한 발음.",
      a2Desc: "기본적인 업무 대화, 친숙한 일상 루틴 및 상황.",
      b1Desc: "개인 의견 표현, 이유 설명, 기본적인 업무 협상.",
      b2Desc: "공식 프레젠테이션, 심층적인 실무 논의, 논리적 전개.",
      c1Desc: "자연스러운 원어민 억양, 고급 비즈니스 관용구, 세련된 화법."
    },
    topicCard: {
      scenariosCount: "시나리오",
      bestRecord: "최고 기록:",
      notPracticed: "미진행",
      startDrill: "훈련 시작"
    },
    drill: {
      exit: "나가기",
      questionProgress: "질문 {current} / {total}",
      perQuestion: "초 / 질문",
      listenPrompt: "한국어 대사 듣기",
      mission: "순발력 미션:",
      showKeywords: "추천 키워드 보기",
      keywordsLabel: "추천 키워드:",
      inputPlaceholder: "한국어로 빠르게 답변을 입력하고 Enter를 누르세요...",
      pressEnter: "Enter를 눌러 제출",
      skip: "건너뛰기 (Esc)",
      submit: "답변 제출",
      analyzing: "AI 네이티브 코치가 순발력을 분석 중입니다...",
      evaluatingFeedback: "원어민 교정 표현 생성 중...",
      evaluatingNotes: "답변에 대한 피드백 요약 중...",
      yourAnswer: "나의 답변",
      nativePolish: "원어민 추천 표현 (Native Polish)",
      grammarNotes: "순발력 & 문법 노트",
      alternatives: "다른 자연스러운 표현",
      helpful: "도움됨",
      unhelpful: "개선 필요",
      retryQuestion: "이 질문 다시 풀기",
      nextQuestion: "다음 질문",
      finishDrill: "훈련 완료",
      scoreLabel: "순발력 점수",
      reactionSpeed: "반응 시간",
      timeUpLabel: "시간 초과!",
      timeUpAdvice: "제한 시간 내에 답변하지 못했습니다. 아래 원어민 추천 표현을 확인하고 다시 도전해 보세요!",
      audioPronounce: "원어민 발음 듣기",
      modeKeyboard: "키보드",
      modeVoice: "음성 (마이크)",
      micStart: "음성으로 답변하기",
      micStop: "듣기 중지",
      micListening: "듣고 있습니다... 한국어로 답변을 말씀해 주세요!",
      micNotSupported: "이 브라우저에서는 음성 인식이 지원되지 않습니다 (Chrome/Edge 권장).",
      micPermissionDenied: "마이크 권한이 거부되었습니다. 브라우저에서 마이크 접근을 허용해 주세요.",
      micHint: "자연스럽게 한국어로 말하면 실시간으로 텍스트가 입력됩니다",
      voiceBadge: "음성",
      keyboardBadge: "키보드"
    },
    celebration: {
      badge: "뛰어난 순발력",
      title: "훌륭합니다! 완벽한 순발력!",
      subtitle: "높은 자신감과 정확도로 챌린지를 통과했습니다.",
      score: "점수",
      speed: "반응 속도",
      retryBtn: "더 완벽하게 다시 도전",
      continueBtn: "다음 질문으로 계속"
    },
    summary: {
      title: "세션 순발력 요약",
      subtitle: "각 질문별 상세 분석과 유창성 정확도 결과입니다.",
      avgSpeed: "평균 속도",
      accuracyScore: "정확도 점수",
      fastestSpeed: "최고 반응 속도",
      masteredCount: "마스터한 문장",
      reviewTitle: "질문별 상세 리뷰",
      retryTopic: "이 주제 다시 연습",
      chooseOther: "다른 주제 선택",
      unlockProTitle: "Reflex Pro로 업그레이드",
      unlockProDesc: "50개 이상의 심화 시나리오와 무제한 AI 피드백을 잠금 해제하세요.",
      unlockProBtn: "Pro 요금제 보기"
    },
    stats: {
      title: "순발력 프로필 & 통계",
      tabHistory: "세션 기록",
      tabFeedback: "AI 피드백 로그",
      streakDays: "연속 학습일",
      totalSessions: "완료한 세션",
      totalQuestions: "연습한 질문",
      avgReaction: "평균 반응 시간",
      speedGoalTitle: "목표 반응 속도 기준",
      speedGoalSub: "글로벌 비즈니스 기준: 3.0초 이내",
      emptyHistory: "아직 완료한 세션이 없습니다. 지금 주제를 선택해 시작해 보세요!",
      emptyFeedback: "아직 기록된 AI 피드백이 없습니다.",
      fastestResponse: "최고 속도:",
      score: "점수:",
      helpfulTag: "도움됨",
      unhelpfulTag: "검토 필요"
    },
    pricing: {
      badge: "직장인 및 전문가용",
      title: "Pro 업그레이드 - 무제한 한국어 순발력",
      subtitle: "50개 이상의 모든 비즈니스 주제와 실시간 무제한 AI 피드백을 이용하세요.",
      monthly: "월간 결제",
      yearly: "연간 결제",
      saveBadge: "30% 할인",
      mostPopular: "인기 플랜",
      starterTitle: "Starter 플랜",
      starterPrice: "149,000 VND",
      starterPeriod: "/월",
      starterDesc: "매일 한국어 말하기 순발력을 기르고 싶은 입문자용.",
      proTitle: "Pro Executive 플랜",
      proPrice: "299,000 VND",
      proPeriod: "/월",
      proDesc: "글로벌 회의와 협상에서 유창한 한국어가 필요한 직장인 맞춤형.",
      btnStarter: "무료 체험 시작",
      btnPro: "Pro로 업그레이드",
      guarantee: "언제든 해지 가능 • 7일 이내 환불 보장",
      featuresStarter: [
        "15개 기본 회화 주제",
        "하루 최대 20개 질문 연습",
        "반응 시간 및 속도 추적",
        "커뮤니티 지원"
      ],
      featuresPro: [
        "50개 이상의 모든 고급 모듈 (회의, 면접, 협상)",
        "일일 제한 없는 무제한 연습 세션",
        "AI 네이티브 코치 상세 피드백 & 발음 가이드",
        "자유로운 타이머 시간 & HSK 레벨 설정",
        "학습 분석 리포트 및 수료 인증서"
      ]
    },
    aiFeedback: {
      title: "AI 피드백 품질 평가",
      subtitle: "여러분의 소중한 의견이 AI 네이티브 코치를 더욱 똑똑하게 만듭니다.",
      scenarioLabel: "현재 시나리오:",
      yourAnswerLabel: "나의 답변:",
      aiScoreLabel: "AI 점수:",
      reasonTitle: "피드백 사유:",
      r1: "원어민 추천 표현이 부자연스러움",
      r2: "채점이 너무 엄격하거나 너무 관대함",
      r3: "문법 설명이 부정확함",
      r4: "기타 의견",
      correctionLabel: "제안하는 표현 (선택 사항):",
      correctionPlaceholder: "예: 이 상황에서는 이렇게 말하는 것이 더 자연스럽습니다...",
      submitBtn: "의견 보내기",
      cancelBtn: "취소",
      submitting: "전송 중...",
      successToast: "소중한 피드백 감사합니다!"
    },
    footer: {
      freeTrial: "7일 무료 체험",
      proPricing: "Pro 요금제",
      myProgress: "나의 진도",
      copyright: "SaaS 프로젝트"
    },
    feedbackWidget: {
      triggerBtn: "피드백",
      triggerAria: "앱 피드백 창 열기",
      dialogAria: "ReflexChinese 피드백 메신저",
      closeAria: "피드백 창 닫기",
      title: "앱 개선 의견 보내기",
      subtitle: "개발팀에게 직접 전달됩니다",
      ratingLabel: "ReflexChinese 사용 경험은 어떠셨나요?",
      starsUnit: "점",
      starAria: "별점 {star}점",
      categoryLabel: "피드백 주제:",
      catFeature: "💡 새로운 기능 / 주제 제안",
      catAiCoach: "🤖 AI 네이티브 코치 채점 피드백",
      catBug: "🐞 버그 신고 (UI / 오디오 / 마이크)",
      catGeneral: "💬 일반 의견 및 코멘트",
      nameLabel: "이름 (선택 사항)",
      namePlaceholder: "예: 김민수",
      emailLabel: "답변 받을 이메일",
      emailHint: "예: you@gmail.com (선택 사항)",
      emailPlaceholder: "you@example.com",
      emailError: "올바른 이메일 주소를 입력해 주세요.",
      messageLabel: "피드백 내용",
      messageHint: "좋았던 점이나 개선할 점을 알려주세요 (최소 5자 이상)",
      messagePlaceholder: "예: IT / 소프트웨어 엔지니어링 회의 주제가 더 추가되면 좋겠습니다...",
      messageError: "최소 5자 이상 입력해 주세요.",
      submitBtn: "피드백 보내기",
      submittingBtn: "전송 중...",
      thankYouTitle: "피드백을 보내주셔서 감사합니다!",
      thankYouDescPrefix: "피드백 ID",
      thankYouDescSuffix: "가 개발팀 이메일로 직접 전달되었습니다.",
      sendAnotherBtn: "다른 의견 더 보내기",
      closeBtn: "닫기",
      minCharsError: "피드백 내용을 입력해 주세요 (최소 3자 이상).",
      genericError: "지금은 피드백을 보낼 수 없습니다. 잠시 후 다시 시도해 주세요.",
      anonymousUser: "익명 사용자"
    },
    skills: {
      sectionLabel: "연습할 스킬 선택",
      reflexTitle: "순발력 회화",
      reflexDesc: "카운트다운 압박 속 원어민 표현 훈련",
      reflexBadge: "스피킹 반사",
      vocabTitle: "어휘 학습",
      vocabDesc: "플래시카드 및 실전 퀴즈로 핵심 표현 암기",
      vocabBadge: "카드 + 퀴즈",
      listeningTitle: "리스닝 연습",
      listeningDesc: "속도 조절 대화 청취 및 받아쓰기",
      listeningBadge: "청해 + 딕테이션"
    }
  },
  ja: {
    header: {
      subtitle: "超高速・韓国語瞬発力トレーナー",
      streakDays: "日連続",
      streakTooltip: "連続学習ストリーク",
      trialDaysLeft: "体験版: 残り{days}日",
      soundMute: "ミュート",
      soundUnmute: "ミュート解除",
      themeLight: "ライト",
      themeDark: "ダーク",
      stats: "統計",
      upgradePro: "Proへアップグレード",
      langSelect: "言語を選択"
    },
    hero: {
      badge: "頭の中で翻訳する癖をなくす",
      title: "韓国語の瞬発力と",
      titleHighlight: "ネイティブ表現を習得",
      desc: "回答の制限時間とHSKレベル（N5〜N1）を自由に設定し、AIネイティブコーチからあなたに最適なフィードバックを受けられます。",
      scenariosTitle: "実践シナリオを選択",
      scenariosSub: "各トピックには、ネイティブスピーカーとの実践的な対話シミュレーションが5つ含まれています。",
      aiCoachBadge: "AIネイティブコーチ搭載",
      customCardBadge: "パーソナライズ瞬発力",
      customCardTitle: "現在の設定",
      customCardDesc: "現在、レベル{level}・制限時間{speed}で練習中です。",
      levelLabel: "レベル",
      autoSave: "自動保存済み",
      whyTitle: "なぜFlash-Drill瞬発力トレーニングが効果的なのか？",
      pillar1Title: "頭の中の翻訳プロセスを排除",
      pillar1Desc: "3〜6秒のタイムプレッシャーにより、母国語から一語ずつ翻訳するのではなく、反射的に韓国語で反応する脳を鍛えます。",
      pillar2Title: "AIによるネイティブ表現への添削",
      pillar2Desc: "単なる文法チェックにとどまらず、ネイティブが実際の会話や会議で使う自然で洗練された表現を提案します。",
      pillar3Title: "反応速度をミリ秒単位で計測",
      pillar3Desc: "日々の反応時間を記録し、国際会議や面接での流暢さの向上を数値で実感できます。"
    },
    speed: {
      title: "目標の反応スピード",
      subtitle: "時間制限が頭の中の翻訳を防ぎ、即座の発話を促します",
      ninja: "ニンジャ (6秒)",
      ninjaDesc: "グローバル会議での自然な会話スピード",
      standard: "標準 (10秒)",
      standardDesc: "思考と正確さのバランスが取れた速度",
      relaxed: "ゆったり (15秒)",
      relaxedDesc: "新しい文構造に慣れるのに最適",
      custom: "カスタム",
      customDesc: "自分のペースに合わせて秒数を自由に設定",
      customSlider: "カスタム秒数の設定:",
      secondsUnit: "秒"
    },
    level: {
      title: "目標HSKレベル",
      subtitle: "選択したレベルに合わせてAIが語彙やネイティブ表現を調整します",
      targetFocus: "重点目標:",
      a1Desc: "日常の基本語彙、 짧く簡潔な文、はっきりとした発音。",
      a2Desc: "基本的な職場のやり取り、身近な日常業務やルーティン。",
      b1Desc: "意見の表明、理由の説明、基本的なビジネス交渉。",
      b2Desc: "公式なプレゼンテーション、深い専門的議論、論理的な構成。",
      c1Desc: "自然なネイティブの語조、高度なビジネス慣用句、洗練された表現。"
    },
    topicCard: {
      scenariosCount: "シナリオ",
      bestRecord: "自己ベスト:",
      notPracticed: "未プレイ",
      startDrill: "練習を開始"
    },
    drill: {
      exit: "終了",
      questionProgress: "質問 {current} / {total}",
      perQuestion: "秒 / 問",
      listenPrompt: "韓国語の音声を聞く",
      mission: "瞬発力ミッション:",
      showKeywords: "ヒントのキーワードを表示",
      keywordsLabel: "おすすめキーワード:",
      inputPlaceholder: "韓国語の回答を素早く入力してEnterを押してください...",
      pressEnter: "Enterキーで送信",
      skip: "スキップ (Esc)",
      submit: "回答を送信",
      analyzing: "AIネイティブコーチが回答を分析中...",
      evaluatingFeedback: "ネイティブの自然な表現を生成中...",
      evaluatingNotes: "フィードバックをまとめています...",
      yourAnswer: "あなたの回答",
      nativePolish: "ネイティブの自然な表現 (Native Polish)",
      grammarNotes: "瞬発力＆文法アドバイス",
      alternatives: "その他の自然な言い回し",
      helpful: "役に立った",
      unhelpful: "改善が必要",
      retryQuestion: "この質問をやり直す",
      nextQuestion: "次の質問へ",
      finishDrill: "セッション完了",
      scoreLabel: "瞬発力スコア",
      reactionSpeed: "反応時間",
      timeUpLabel: "時間切れ！",
      timeUpAdvice: "制限時間内に回答できませんでした。下のネイティブ表現を確認して、もう一度挑戦しましょう！",
      audioPronounce: "ネイティブ発音を聞く",
      modeKeyboard: "キーボード",
      modeVoice: "音声 (マイク)",
      micStart: "音声で回答する",
      micStop: "録音を停止",
      micListening: "聞き取り中... 韓国語で回答を話してください！",
      micNotSupported: "このブラウザは音声認識に対応していません（Chrome/Edge推奨）。",
      micPermissionDenied: "マイクの許可がありません。ブラウザの設定でマイクを許可してください。",
      micHint: "自然な韓国語で話すと、リアルタイムでテキストに変換されます",
      voiceBadge: "音声",
      keyboardBadge: "キーボード"
    },
    celebration: {
      badge: "抜群の瞬発力",
      title: "素晴らしい！完璧な瞬発力です！",
      subtitle: "高い自信と正確さでチャレンジをクリアしました。",
      score: "スコア",
      speed: "反応速度",
      retryBtn: "さらに磨くため再挑戦",
      continueBtn: "次の質問へ進む"
    },
    summary: {
      title: "セッション結果サマリー",
      subtitle: "各質問の詳細な分析と流暢さ・正確さのスコアです。",
      avgSpeed: "平均スピード",
      accuracyScore: "正確さスコア",
      fastestSpeed: "最速レスポンス",
      masteredCount: "習得フレーズ",
      reviewTitle: "質問別の詳細レビュー",
      retryTopic: "このトピックを再練習",
      chooseOther: "別のトピックを選択",
      unlockProTitle: "Reflex Proにアップグレード",
      unlockProDesc: "50以上の実践シナリオと無制限のAIフィードバックを解放しましょう。",
      unlockProBtn: "Proプランを見る"
    },
    stats: {
      title: "瞬発力プロフィール＆統計",
      tabHistory: "練習履歴",
      tabFeedback: "AIフィードバック履歴",
      streakDays: "連続日数",
      totalSessions: "完了セッション",
      totalQuestions: "回答した質問数",
      avgReaction: "平均反応時間",
      speedGoalTitle: "瞬発力ベンチマーク目標",
      speedGoalSub: "グローバルビジネス基準: 3.0秒以内",
      emptyHistory: "完了したセッションはまだありません。トピックを選んで始めましょう！",
      emptyFeedback: "AIフィードバックの記録はまだありません。",
      fastestResponse: "最速:",
      score: "スコア:",
      helpfulTag: "役に立った",
      unhelpfulTag: "要確認"
    },
    pricing: {
      badge: "ビジネスプロフェッショナル向け",
      title: "Proへアップグレード - 無制限の韓国語瞬発力",
      subtitle: "50以上の実践ビジネストピックとリアルタイムAI添削を無制限で利用可能。",
      monthly: "月額プラン",
      yearly: "年額プラン",
      saveBadge: "30%お得",
      mostPopular: "一番人気",
      starterTitle: "Starterプラン",
      starterPrice: "149,000 VND",
      starterPeriod: "/月",
      starterDesc: "毎日のスピーキング瞬発力を身につけたい初級者向け。",
      proTitle: "Pro Executiveプラン",
      proPrice: "299,000 VND",
      proPeriod: "/月",
      proDesc: "国際会議や交渉で堂々と話す必要があるビジネスパーソン向け。",
      btnStarter: "無料トライアル開始",
      btnPro: "Proにアップグレード",
      guarantee: "いつでも解約可能 • 7日間返金保証",
      featuresStarter: [
        "15の基礎スピーキングトピック",
        "1日最大20問の練習",
        "反応時間・スピードの計測",
        "コミュニティサポート"
      ],
      featuresPro: [
        "全50以上の高度なモジュール（会議・面接・交渉）",
        "1日の制限なしで無制限に練習可能",
        "AIネイティブコーチによる詳細添削＆発音ガイド",
        "タイマー制限時間＆HSKレベルの自由なカスタマイズ",
        "進捗レポートと修了証明書"
      ]
    },
    aiFeedback: {
      title: "AIフィードバックの品質評価",
      subtitle: "あなたのフィードバックがAIネイティブコーチの精度をさらに高めます。",
      scenarioLabel: "現在のシナリオ:",
      yourAnswerLabel: "あなたの回答:",
      aiScoreLabel: "AIスコア:",
      reasonTitle: "フィードバックの理由:",
      r1: "ネイティブ表現が不自然に感じる",
      r2: "採点が厳しすぎる、または甘すぎる",
      r3: "文法の解説が正確でない",
      r4: "その他",
      correctionLabel: "提案する表現（任意）:",
      correctionPlaceholder: "例: この場面ではこう言った方が自然です...",
      submitBtn: "フィードバックを送信",
      cancelBtn: "キャンセル",
      submitting: "送信中...",
      successToast: "貴重なフィードバックをありがとうございます！"
    },
    footer: {
      freeTrial: "7日間無料トライアル",
      proPricing: "Pro料金プラン",
      myProgress: "学習の進捗",
      copyright: "SaaSプロジェクト"
    },
    feedbackWidget: {
      triggerBtn: "ご意見",
      triggerAria: "アプリのフィードバックボックスを開く",
      dialogAria: "ReflexChinese フィードバックメッセンジャー",
      closeAria: "フィードバックを閉じる",
      title: "アプリ改善のフィードバック",
      subtitle: "開発チームの受信箱へ直接届きます",
      ratingLabel: "ReflexChineseの使い心地はいかがですか？",
      starsUnit: "星",
      starAria: "{star}つ星と評価",
      categoryLabel: "フィードバックのカテゴリ:",
      catFeature: "💡 新機能・トピックのリクエスト",
      catAiCoach: "🤖 AIネイティブコーチの採点について",
      catBug: "🐞 バグ報告（UI / 音声 / マイク）",
      catGeneral: "💬 一般的なご意見・ご感想",
      nameLabel: "お名前（任意）",
      namePlaceholder: "例: 佐藤 健",
      emailLabel: "返信先メールアドレス",
      emailHint: "例: you@gmail.com（任意）",
      emailPlaceholder: "you@example.com",
      emailError: "有効なメールアドレスを入力してください。",
      messageLabel: "フィードバック内容",
      messageHint: "良かった点や改善してほしい点を教えてください（5文字以上）",
      messagePlaceholder: "例: ITやソフトウェア開発の会議トピックをもっと増やしてほしいです...",
      messageError: "5文字以上で入力してください。",
      submitBtn: "フィードバックを送信",
      submittingBtn: "送信中...",
      thankYouTitle: "フィードバックありがとうございます！",
      thankYouDescPrefix: "フィードバックID",
      thankYouDescSuffix: "は開発チームのメールに直接送信されました。",
      sendAnotherBtn: "別のフィードバックを送る",
      closeBtn: "閉じる",
      minCharsError: "メッセージを3文字以上で入力してください。",
      genericError: "現在フィードバックを送信できません。後でもう一度お試しください。",
      anonymousUser: "匿名ユーザー"
    },
    skills: {
      sectionLabel: "トレーニングするスキルを選択",
      reflexTitle: "瞬発力スピーキング",
      reflexDesc: "カウントダウン形式で即座に韓国語を返す",
      reflexBadge: "瞬間英作文",
      vocabTitle: "単語・フレーズ",
      vocabDesc: "フラッシュカードとクイズで定着",
      vocabBadge: "カード + クイズ",
      listeningTitle: "リスニング",
      listeningDesc: "再生速度調整＆ディクテーション演習",
      listeningBadge: "聴解 + 書き取り"
    }
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("vi");

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("reflex_zh_language") as Language | null;
      if (savedLang === "vi" || savedLang === "en" || savedLang === "ko" || savedLang === "ja") {
        setLanguageState(savedLang);
        document.documentElement.lang = savedLang;
      }
    } catch {
      // Ignore localStorage access issues
    }
  }, []);

  const setLanguage = (lang: Language) => {
    if (typeof window !== "undefined") {
      const doc = window.document as unknown as {
        startViewTransition?: (cb: () => void) => void;
        documentElement: HTMLElement;
      };

      if (typeof doc.startViewTransition === "function") {
        doc.startViewTransition(() => {
          setLanguageState(lang);
          doc.documentElement.lang = lang;
        });
      } else {
        setLanguageState(lang);
        doc.documentElement.lang = lang;
      }

      try {
        localStorage.setItem("reflex_zh_language", lang);
      } catch {
        // Ignore
      }
    } else {
      setLanguageState(lang);
    }
  };

  const toggleLanguage = () => {
    const order: Language[] = ["vi", "en", "ko", "ja"];
    const nextIdx = (order.indexOf(language) + 1) % order.length;
    setLanguage(order[nextIdx]);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    // SSR Fallback
    return {
      language: "vi",
      setLanguage: () => {},
      toggleLanguage: () => {},
      t: translations.vi
    };
  }
  return context;
};



