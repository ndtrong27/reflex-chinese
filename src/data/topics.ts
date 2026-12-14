import { DrillTopic } from "@/types/drill";

export const DRILL_TOPICS: DrillTopic[] = [
  {
    id: "workplace-meetings",
    nicheCategory: "workplace",
    titleVi: "Công Sở & Họp Công Ty Trung Quốc",
    titleEn: "Chinese Workplace & Meetings",
    titleZh: "职场会议与沟通",
    subtitleVi: "Báo cáo tiến độ, xin gia hạn & giao tiếp đồng nghiệp",
    subtitleEn: "Status updates, deadlines & office etiquette",
    descriptionVi:
      "Luyện phản xạ báo cáo tiến độ, xin dời deadline khéo léo và xử lý tình huống trong công ty Trung Quốc đúng sắc thái trang trọng.",
    descriptionEn:
      "Practice status updates, polite deadline extensions, and natural Chinese business etiquette under time pressure.",
    iconName: "Briefcase",
    category: "workplace",
    colorGradient: "from-red-600 to-rose-600",
    scenarios: [
      {
        id: "wp-1",
        topicId: "workplace-meetings",
        contextVi:
          "Sếp hỏi tiến độ báo cáo quý này. Hãy báo rằng bạn đã làm xong 80% và sẽ gửi bản hoàn chỉnh trước 5 giờ chiều nay.",
        contextMissionEn:
          "Your manager asks about the quarterly report. Reply that it's 80% done and you will send the final version before 5 PM today.",
        contextZh: "这个季度的报告进展怎么样了？今天能发给我吗？",
        contextZhPinyin: "Zhège jìdù de bàogào jìnzhǎn zěnmeyàng le? Jīntiān néng fā gěi wǒ ma?",
        speechLevelRequired: "formal",
        speakerRole: "Quản lý (经理)",
        speakerRoleEn: "Manager (经理)",
        suggestedKeywords: ["完成", "百分之八十", "五点前", "发给您"],
        suggestedKeywordsByLevel: {
          H1: ["今天", "五点", "发给您"],
          H2: ["快好了", "下午五点", "发给您"],
          H3: ["完成了", "百分之八十", "五点前", "发给您"],
          H4: ["进度", "百分之八十", "完整版", "发给您"],
          "H5+": ["稳步推进", "终稿", "下班前", "提交给您"],
        },
        defaultIdealResponse: "经理您好，目前已经完成百分之八十了，今天下午五点前发给您。",
        defaultIdealPinyin:
          "Jīnglǐ nín hǎo, mùqián yǐjīng wánchéng bǎifēnzhī bāshí le, jīntiān xiàwǔ wǔ diǎn qián fā gěi nín.",
        idealResponsesByLevel: {
          H1: {
            text: "经理好，快好了，今天五点发给您。",
            pinyin: "Jīnglǐ hǎo, kuài hǎo le, jīntiān wǔ diǎn fā gěi nín.",
          },
          H2: {
            text: "经理您好，已经做好大部分了，下午五点前发给您。",
            pinyin: "Jīnglǐ nín hǎo, yǐjīng zuòhǎo dàbùfen le, xiàwǔ wǔ diǎn qián fā gěi nín.",
          },
          H3: {
            text: "经理您好，目前已经完成百分之八十了，今天下午五点前发给您。",
            pinyin:
              "Jīnglǐ nín hǎo, mùqián yǐjīng wánchéng bǎifēnzhī bāshí le, jīntiān xiàwǔ wǔ diǎn qián fā gěi nín.",
          },
          H4: {
            text: "经理您好，报告目前完成了百分之八十，我会在今天下午五点前把完整版发给您。",
            pinyin:
              "Jīnglǐ nín hǎo, bàogào mùqián wánchéng le bǎifēnzhī bāshí, wǒ huì zài jīntiān xiàwǔ wǔ diǎn qián bǎ wánzhěngbǎn fā gěi nín.",
          },
          "H5+": {
            text: "经理您好，报告进度已达百分之八十，目前正在核对最后的数据，保证今天五点前将终稿提交给您。",
            pinyin:
              "Jīnglǐ nín hǎo, bàogào jìndù yǐ dá bǎifēnzhī bāshí, mùqián zhèngzài héduì zuìhòu de shùjù, bǎozhèng jīntiān wǔ diǎn qián jiāng zhōnggǎo tíjiāo gěi nín.",
          },
        },
        alternativeExpressions: [
          "目前进度大概百分之八十，下午五点前一定发给您。",
          "已经差不多完成了，五点之前发到您邮箱。",
        ],
        explanationVi:
          "Trong công ty Trung Quốc, gọi chức danh + 您好 (经理您好) và dùng 您 thay vì 你 thể hiện sự chuyên nghiệp. Phần trăm nói là 百分之 + số (百分之八十 = 80%).",
      },
      {
        id: "wp-2",
        topicId: "workplace-meetings",
        contextVi:
          "Khách hàng vừa đổi yêu cầu gấp nên deadline hôm nay không kịp. Hãy xin sếp dời sang sáng mai và giải thích ngắn gọn lý do.",
        contextMissionEn:
          "The client just changed requirements. Politely ask your manager to extend today's deadline to tomorrow morning.",
        contextZh: "这个方案今天下班前必须定稿，没问题吧？",
        contextZhPinyin: "Zhège fāng'àn jīntiān xiàbān qián bìxū dìnggǎo, méi wèntí ba?",
        speechLevelRequired: "formal",
        speakerRole: "Trưởng nhóm (组长)",
        speakerRoleEn: "Team Lead (组长)",
        suggestedKeywords: ["不好意思", "客户", "修改", "明天上午"],
        defaultIdealResponse:
          "不好意思组长，客户刚刚临时改了需求，能不能宽限到明天上午十点？",
        defaultIdealPinyin:
          "Bùhǎoyìsi zǔzhǎng, kèhù gānggāng línshí gǎi le xūqiú, néng bu néng kuānxiàn dào míngtiān shàngwǔ shí diǎn?",
        idealResponsesByLevel: {
          H1: {
            text: "对不起，客户改了要求，明天上午可以吗？",
            pinyin: "Duìbuqǐ, kèhù gǎi le yāoqiú, míngtiān shàngwǔ kěyǐ ma?",
          },
          H2: {
            text: "不好意思，客户刚改了需求，今天可能来不及，明天上午给您行吗？",
            pinyin:
              "Bùhǎoyìsi, kèhù gāng gǎi le xūqiú, jīntiān kěnéng láibují, míngtiān shàngwǔ gěi nín xíng ma?",
          },
          H3: {
            text: "不好意思组长，客户刚刚临时改了需求，能不能宽限到明天上午十点？",
            pinyin:
              "Bùhǎoyìsi zǔzhǎng, kèhù gānggāng línshí gǎi le xūqiú, néng bu néng kuānxiàn dào míngtiān shàngwǔ shí diǎn?",
          },
          H4: {
            text: "抱歉组长，由于客户临时调整了需求，今天下班前恐怕有点赶，方便顺延到明天上午吗？",
            pinyin:
              "Bàoqiàn zǔzhǎng, yóuyú kèhù línshí tiáozhěng le xūqiú, jīntiān xiàbān qián kǒngpà yǒudiǎn gǎn, fāngbiàn shùnyán dào míngtiān shàngwǔ ma?",
          },
          "H5+": {
            text: "实在抱歉，客户刚临时变更了核心需求，为确保方案质量，恳请将截止时间延至明天上午十点，我会优先处理。",
            pinyin:
              "Shízài bàoqiàn, kèhù gāng línshí biàngēng le héxīn xūqiú, wèi quèbǎo fāng'àn zhìliàng, kěnqǐng jiāng jiézhǐ shíjiān yán zhì míngtiān shàngwǔ shí diǎn, wǒ huì yōuxiān chǔlǐ.",
          },
        },
        alternativeExpressions: [
          "不好意思，客户临时加了改动，今天可能来不及，明早十点前发您。",
        ],
        explanationVi:
          "Tránh nói thẳng '不行' (không được). Mở đầu bằng 不好意思 / 抱歉 rồi nêu lý do khách quan + chốt mốc thời gian mới cụ thể (明天上午十点).",
      },
      {
        id: "wp-3",
        topicId: "workplace-meetings",
        contextVi:
          "Trong cuộc họp online, bạn nghe không rõ đoạn đồng nghiệp vừa nói do mạng bị lag. Hãy xin họ nhắc lại phần vừa rồi.",
        contextMissionEn:
          "The audio lagged during an online meeting. Politely ask your colleague to repeat the last point.",
        contextZh: "……所以第三季度的预算我们决定按这个比例分配。",
        contextZhPinyin: "...Suǒyǐ dì-sān jìdù de yùsuàn wǒmen juédìng àn zhège bǐlì fēnpèi.",
        speechLevelRequired: "polite",
        speakerRole: "Đồng nghiệp (同事)",
        speakerRoleEn: "Colleague (同事)",
        suggestedKeywords: ["不好意思", "网络", "卡了一下", "再说一遍"],
        defaultIdealResponse: "不好意思，刚才网络有点卡，麻烦您把最后那段再说一遍可以吗？",
        defaultIdealPinyin:
          "Bùhǎoyìsi, gāngcái wǎngluò yǒudiǎn kǎ, máfan nín bǎ zuìhòu nà duàn zài shuō yí biàn kěyǐ ma?",
        idealResponsesByLevel: {
          H1: {
            text: "对不起，我没听清楚，请再说一遍。",
            pinyin: "Duìbuqǐ, wǒ méi tīng qīngchu, qǐng zài shuō yí biàn.",
          },
          H2: {
            text: "不好意思，刚才有点卡，可以再说一遍吗？",
            pinyin: "Bùhǎoyìsi, gāngcái yǒudiǎn kǎ, kěyǐ zài shuō yí biàn ma?",
          },
          H3: {
            text: "不好意思，刚才网络有点卡，麻烦您把最后那段再说一遍可以吗？",
            pinyin:
              "Bùhǎoyìsi, gāngcái wǎngluò yǒudiǎn kǎ, máfan nín bǎ zuìhòu nà duàn zài shuō yí biàn kěyǐ ma?",
          },
          H4: {
            text: "抱歉打断一下，刚才信号不太稳定没听清，能麻烦您重复一下预算分配的部分吗？",
            pinyin:
              "Bàoqiàn dǎduàn yíxià, gāngcái xìnhào bú tài wěndìng méi tīngqīng, néng máfan nín chóngfù yíxià yùsuàn fēnpèi de bùfen ma?",
          },
          "H5+": {
            text: "抱歉插一句，刚才这边网络出现短暂卡顿，麻烦您重新说明一下第三季度预算分配的细节，谢谢。",
            pinyin:
              "Bàoqiàn chā yí jù, gāngcái zhèbiān wǎngluò chūxiàn duǎnzàn kǎdùn, máfan nín chóngxīn shuōmíng yíxià dì-sān jìdù yùsuàn fēnpèi de xìjié, xièxie.",
          },
        },
        alternativeExpressions: [
          "不好意思，刚才断线了，能再重复一下吗？",
        ],
        explanationVi:
          "Mạng bị lag/giật trong khẩu ngữ Trung Quốc dùng từ 卡 (kǎ) rất phổ biến: 网络有点卡 (mạng hơi lag). Dùng 一遍 (yí biàn) khi muốn nghe lại trọn vẹn 1 lượt.",
      },
      {
        id: "wp-4",
        topicId: "workplace-meetings",
        contextVi:
          "Đồng nghiệp nhờ bạn hỗ trợ kiểm tra bảng dữ liệu, nhưng bạn đang bận họp. Hãy nói bạn sẽ xem giúp ngay sau khi họp xong lúc 3 giờ.",
        contextMissionEn:
          "A colleague asks you to check a spreadsheet, but you're in a meeting. Tell them you'll check right after your meeting ends at 3 PM.",
        contextZh: "小张，有空帮我核对一下这份数据表吗？",
        contextZhPinyin: "Xiǎo Zhāng, yǒukòng bāng wǒ héduì yíxià zhè fèn shùjùbiǎo ma?",
        speechLevelRequired: "polite",
        speakerRole: "Đồng nghiệp (同事)",
        speakerRoleEn: "Colleague (同事)",
        suggestedKeywords: ["开会", "三点", "马上", "帮你看"],
        defaultIdealResponse: "我现在正在开会，三点开完会马上帮你核对，行吗？",
        defaultIdealPinyin:
          "Wǒ xiànzài zhèngzài kāihuì, sān diǎn kāiwán huì mǎshàng bāng nǐ héduì, xíng ma?",
        idealResponsesByLevel: {
          H1: {
            text: "我现在在开会，三点以后帮你看。",
            pinyin: "Wǒ xiànzài zài kāihuì, sān diǎn yǐhòu bāng nǐ kàn.",
          },
          H2: {
            text: "不好意思，我现在在开会，三点结束了马上帮你看。",
            pinyin: "Bùhǎoyìsi, wǒ xiànzài zài kāihuì, sān diǎn jiéshù le mǎshàng bāng nǐ kàn.",
          },
          H3: {
            text: "我现在正在开会，三点开完会马上帮你核对，行吗？",
            pinyin:
              "Wǒ xiànzài zhèngzài kāihuì, sān diǎn kāiwán huì mǎshàng bāng nǐ héduì, xíng ma?",
          },
          H4: {
            text: "没问题，不过我手头正在开会，大概三点结束，散会后第一时间帮你核对。",
            pinyin:
              "Méi wèntí, búguò wǒ shǒutóu zhèngzài kāihuì, dàgài sān diǎn jiéshù, sànhuì hòu dì-yī shíjiān bāng nǐ héduì.",
          },
          "H5+": {
            text: "好的，我现在刚好在会议中，三点散会后我立刻帮你复核数据，确认无误后马上回复你。",
            pinyin:
              "Hǎo de, wǒ xiànzài gānghǎo zài huìyì zhōng, sān diǎn sànhuì hòu wǒ lìkè bāng nǐ fùhé shùjù, quèrèn wúwù hòu mǎshàng huífù nǐ.",
          },
        },
        alternativeExpressions: [
          "等我三点开完会马上帮你看，不急吧？",
        ],
        explanationVi:
          "Động từ ly hợp 开会 khi thêm bổ ngữ kết quả 完 sẽ tách ra thành 开完会 (kāiwán huì - họp xong). Cụm 第一时间 (ngay lập tức) nghe rất chuyên nghiệp.",
      },
      {
        id: "wp-5",
        topicId: "workplace-meetings",
        contextVi:
          "Cuối buổi họp, hãy tóm tắt lại rằng bạn sẽ phụ trách gửi biên bản họp và xác nhận lại lịch với khách hàng trong hôm nay.",
        contextMissionEn:
          "Wrap up the meeting by confirming you'll send the meeting notes and confirm the schedule with the client today.",
        contextZh: "那今天的会议就到这里，后续跟进怎么分工？",
        contextZhPinyin: "Nà jīntiān de huìyì jiù dào zhèlǐ, hòuxù gēnjìn zěnme fēngōng?",
        speechLevelRequired: "formal",
        speakerRole: "Quản lý dự án (项目经理)",
        speakerRoleEn: "Project Manager (项目经理)",
        suggestedKeywords: ["负责", "会议纪要", "确认", "时间"],
        defaultIdealResponse: "好的，我来负责整理会议纪要，今天之内跟客户确认好时间。",
        defaultIdealPinyin:
          "Hǎo de, wǒ lái fùzé zhěnglǐ huìyì jìyào, jīntiān zhīnèi gēn kèhù quèrèn hǎo shíjiān.",
        idealResponsesByLevel: {
          H1: {
            text: "好的，我发会议记录，今天问客户时间。",
            pinyin: "Hǎo de, wǒ fā huìyì jìlù, jīntiān wèn kèhù shíjiān.",
          },
          H2: {
            text: "好的，我负责发会议记录，今天和客户确认时间。",
            pinyin: "Hǎo de, wǒ fùzé fā huìyì jìlù, jīntiān hé kèhù quèrèn shíjiān.",
          },
          H3: {
            text: "好的，我来负责整理会议纪要，今天之内跟客户确认好时间。",
            pinyin:
              "Hǎo de, wǒ lái fùzé zhěnglǐ huìyì jìyào, jīntiān zhīnèi gēn kèhù quèrèn hǎo shíjiān.",
          },
          H4: {
            text: "没问题，会议纪要由我来整理发出，同时我今天会和客户敲定最终日程。",
            pinyin:
              "Méi wèntí, huìyì jìyào yóu wǒ lái zhěnglǐ fāchū, tóngshí wǒ jīntiān huì hé kèhù qiāodìng zuìzhōng rìchéng.",
          },
          "H5+": {
            text: "收到，我负责汇总今天的会议纪要并同步全员，另外会在今日下班前与客户最终敲定排期。",
            pinyin:
              "Shōudào, wǒ fùzé huìzǒng jīntiān de huìyì jìyào bìng tóngbù quányuán, lìngwài huì zài jīnrì xiàbān qián yǔ kèhù zuìzhōng qiāodìng páiqī.",
          },
        },
        alternativeExpressions: [
          "会议纪要我来写，客户那边我今天去确认。",
        ],
        explanationVi:
          "Từ 会议纪要 (huìyì jìyào - biên bản cuộc họp) và 收到 (shōudào - đã rõ/đã nhận nhiệm vụ) là 2 từ khóa cửa miệng cực kỳ phổ biến ở văn phòng Trung Quốc.",
      },
    ],
  },
  {
    id: "job-interview",
    nicheCategory: "interview",
    titleVi: "Phỏng Vấn Công Ty Trung Quốc",
    titleEn: "Chinese Job Interviews",
    titleZh: "中文面试实战",
    subtitleVi: "Giới thiệu bản thân, điểm mạnh, deal lương & hỏi HR",
    subtitleEn: "Self-intro, strengths, salary & HR questions",
    descriptionVi:
      "Chinh phục nhà tuyển dụng Trung Quốc với cấu trúc trả lời mạch lạc, dùng từ vựng chuyên nghiệp và kính ngữ 您 chuẩn mực.",
    descriptionEn:
      "Ace Chinese job interviews with crisp structure, professional vocabulary, and polished formal expressions.",
    iconName: "Target",
    category: "interview",
    colorGradient: "from-amber-500 to-orange-600",
    scenarios: [
      {
        id: "ji-1",
        topicId: "job-interview",
        contextVi:
          "HR mời bạn giới thiệu bản thân ngắn gọn. Hãy chào, nêu kinh nghiệm 3 năm và lý do bạn hào hứng với vị trí này.",
        contextMissionEn:
          "HR asks for a brief self-introduction. Greet them, mention 3 years of experience, and express excitement for the role.",
        contextZh: "你好，请先用一分钟简单介绍一下你自己吧。",
        contextZhPinyin: "Nǐ hǎo, qǐng xiān yòng yì fēnzhōng jiǎndān jièshào yíxià nǐ zìjǐ ba.",
        speechLevelRequired: "formal",
        speakerRole: "Nhà tuyển dụng (面试官)",
        speakerRoleEn: "Interviewer (面试官)",
        suggestedKeywords: ["您好", "三年", "经验", "岗位"],
        defaultIdealResponse:
          "面试官您好，我有三年相关工作经验，非常期待能加入贵公司担任这个岗位。",
        defaultIdealPinyin:
          "Miànshìguān nín hǎo, wǒ yǒu sān nián xiāngguān gōngzuò jīngyàn, fēicháng qīdài néng jiārù guì gōngsī dānrèn zhège gǎngwèi.",
        idealResponsesByLevel: {
          H1: {
            text: "您好，我工作三年了，很想来贵公司工作。",
            pinyin: "Nín hǎo, wǒ gōngzuò sān nián le, hěn xiǎng lái guì gōngsī gōngzuò.",
          },
          H2: {
            text: "您好，我有三年工作经验，非常希望能加入贵公司。",
            pinyin: "Nín hǎo, wǒ yǒu sān nián gōngzuò jīngyàn, fēicháng xīwàng néng jiārù guì gōngsī.",
          },
          H3: {
            text: "面试官您好，我有三年相关工作经验，非常期待能加入贵公司担任这个岗位。",
            pinyin:
              "Miànshìguān nín hǎo, wǒ yǒu sān nián xiāngguān gōngzuò jīngyàn, fēicháng qīdài néng jiārù guì gōngsī dānrèn zhège gǎngwèi.",
          },
          H4: {
            text: "面试官您好，感谢给我这次机会。我拥有三年相关行业经验，擅长跨团队协作，非常希望能为贵公司贡献价值。",
            pinyin:
              "Miànshìguān nín hǎo, gǎnxiè gěi wǒ zhè cì jīhuì. Wǒ yōngyǒu sān nián xiāngguān hángyè jīngyàn, shàncháng kuà tuánduì xiézuò, fēicháng xīwàng néng wèi guì gōngsī gòngxiàn jiàzhí.",
          },
          "H5+": {
            text: "各位面试官您好，非常荣幸参与今天的面试。我深耕该领域三年，具备丰富的项目落地经验，十分看好贵公司的发展前景，期待能够发挥所长。",
            pinyin:
              "Gèwèi miànshìguān nín hǎo, fēicháng róngxìng cānyù jīntiān de miànshì. Wǒ shēngēng gāi lǐngyù sān nián, jùbèi fēngfù de xiàngmù luòdì jīngyàn, shífēn kànhǎo guì gōngsī de fāzhǎn qiánjǐng, qīdài nénggòu fāhuī suǒcháng.",
          },
        },
        alternativeExpressions: [
          "您好，感谢面试机会，我有三年经验，非常看好这个职位。",
        ],
        explanationVi:
          "Khi nói về công ty đang phỏng vấn, hãy dùng 贵公司 (guì gōngsī - quý công ty) thay vì 你们公司 để ghi điểm tuyệt đối về phép lịch sự.",
      },
      {
        id: "ji-2",
        topicId: "job-interview",
        contextVi:
          "Nhà tuyển dụng hỏi điểm mạnh lớn nhất của bạn là gì. Hãy trả lời là khả năng giao tiếp song ngữ Trung-Việt và giải quyết vấn đề nhanh.",
        contextMissionEn:
          "The interviewer asks about your greatest strength. Highlight bilingual Chinese-Vietnamese communication and fast problem-solving.",
        contextZh: "你觉得自己最大的优势是什么？",
        contextZhPinyin: "Nǐ juéde zìjǐ zuì dà de yōushì shì shénme?",
        speechLevelRequired: "formal",
        speakerRole: "Nhà tuyển dụng (面试官)",
        speakerRoleEn: "Interviewer (面试官)",
        suggestedKeywords: ["优势", "中越双语", "沟通", "解决问题"],
        defaultIdealResponse: "我最大的优势是中越双语沟通能力强，而且解决问题非常高效。",
        defaultIdealPinyin:
          "Wǒ zuì dà de yōushì shì Zhōng-Yuè shuāngyǔ gōutōng nénglì qiáng, érqiě jiějué wèntí fēicháng gāoxiào.",
        idealResponsesByLevel: {
          H1: {
            text: "我会说中文和越南语，工作很快。",
            pinyin: "Wǒ huì shuō Zhōngwén hé Yuènányǔ, gōngzuò hěn kuài.",
          },
          H2: {
            text: "我的优点是中文沟通好，能很快解决问题。",
            pinyin: "Wǒ de yōudiǎn shì Zhōngwén gōutōng hǎo, néng hěn kuài jiějué wèntí.",
          },
          H3: {
            text: "我最大的优势是中越双语沟通能力强，而且解决问题非常高效。",
            pinyin:
              "Wǒ zuì dà de yōushì shì Zhōng-Yuè shuāngyǔ gōutōng nénglì qiáng, érqiě jiějué wèntí fēicháng gāoxiào.",
          },
          H4: {
            text: "我认为自己最大的优势在于流利的中越双语沟通能力，以及在高压下迅速定位并解决问题的执行力。",
            pinyin:
              "Wǒ rènwéi zìjǐ zuì dà de yōushì zàiyú liúlì de Zhōng-Yuè shuāngyǔ gōutōng nénglì, yǐjí zài gāoyā xià xùnsù dìngwèi bìng jiějué wèntí de zhíxínglì.",
          },
          "H5+": {
            text: "我的核心竞争力体现在中越跨文化沟通与高效的问题拆解能力上，能够快速打通中越两地团队的协作壁垒。",
            pinyin:
              "Wǒ de héxīn jìngzhēnglì tǐxiàn zài Zhōng-Yuè kuà wénhuà gōutōng yǔ gāoxiào de wèntí chāijiě nénglì shàng, nénggòu kuàisù dǎtōng Zhōng-Yuè liǎngdì tuánduì de xiézuò bìlěi.",
          },
        },
        alternativeExpressions: [
          "我擅长中越双语沟通，处理突发情况也比较冷静高效。",
        ],
        explanationVi:
          "Từ 优势 (yōushì - ưu thế/lợi thế cạnh tranh) và 双语沟通 (giao tiếp song ngữ) cực kỳ ăn điểm khi ứng tuyển công ty Trung Quốc tại Việt Nam.",
      },
      {
        id: "ji-3",
        topicId: "job-interview",
        contextVi:
          "HR hỏi mức lương mong muốn của bạn. Hãy nói bạn linh hoạt theo năng lực và đề xuất trao đổi dựa trên dải lương của công ty.",
        contextMissionEn:
          "HR asks your expected salary. Stay flexible based on skills and ask about the role's salary range.",
        contextZh: "方便问一下，你对这个岗位的期望薪资是多少？",
        contextZhPinyin: "Fāngbiàn wèn yíxià, nǐ duì zhège gǎngwèi de qīwàng xīnzī shì duōshao?",
        speechLevelRequired: "formal",
        speakerRole: "HR (人事经理)",
        speakerRoleEn: "HR Manager (人事经理)",
        suggestedKeywords: ["期望薪资", "能力", "薪资范围", "沟通"],
        defaultIdealResponse:
          "我更看重发展机会，薪资方面可以参考贵公司的薪资范围，结合我的能力来定。",
        defaultIdealPinyin:
          "Wǒ gèng kànzhòng fāzhǎn jīhuì, xīnzī fāngmiàn kěyǐ cānkǎo guì gōngsī de xīnzī fànwéi, jiéhé wǒ de nénglì lái dìng.",
        idealResponsesByLevel: {
          H1: {
            text: "按公司的标准就可以，我们可以商量。",
            pinyin: "Àn gōngsī de biāozhǔn jiù kěyǐ, wǒmen kěyǐ shāngliang.",
          },
          H2: {
            text: "我希望按我的能力来定，请问公司的薪资范围是多少？",
            pinyin: "Wǒ xīwàng àn wǒ de nénglì lái dìng, qǐngwèn gōngsī de xīnzī fànwéi shì duōshao?",
          },
          H3: {
            text: "我更看重发展机会，薪资方面可以参考贵公司的薪资范围，结合我的能力来定。",
            pinyin:
              "Wǒ gèng kànzhòng fāzhǎn jīhuì, xīnzī fāngmiàn kěyǐ cānkǎo guì gōngsī de xīnzī fànwéi, jiéhé wǒ de nénglì lái dìng.",
          },
          H4: {
            text: "我比较看重长期成长空间，薪资方面弹性较大，不知道贵公司对这个岗位的预算范围大概是多少？",
            pinyin:
              "Wǒ bǐjiào kànzhòng chángqī chéngzhǎng kōngjiān, xīnzī fāngmiàn tánxìng jiàodà, bù zhīdào guì gōngsī duì zhège gǎngwèi de yùsuàn fànwéi dàgài shì duōshao?",
          },
          "H5+": {
            text: "我对薪资持开放态度，更看重平台与成长潜力。如果方便的话，想先了解一下贵司该职级的薪酬架构，我们再结合岗位职责进一步探讨。",
            pinyin:
              "Wǒ duì xīnzī chí kāifàng tàidù, gèng kànzhòng píngtái yǔ chéngzhǎng qiánlì. Rúguǒ fāngbiàn de huà, xiǎng xiān liǎojiě yíxià guìsī gāi zhíjí de xīnchóu jiàgòu, wǒmen zài jiéhé gǎngwèi zhízé jìnyíbù tàntǎo.",
          },
        },
        alternativeExpressions: [
          "薪资可以商量，我想先了解一下贵公司这个岗位的预算范围。",
        ],
        explanationVi:
          "Trong phỏng vấn tiếng Trung, 薪资 (xīnzī) trang trọng hơn 工资 (gōngzī). Hỏi ngược bằng 不知道贵公司…大概是多少? rất khéo léo.",
      },
      {
        id: "ji-4",
        topicId: "job-interview",
        contextVi:
          "Nhà tuyển dụng hỏi lý do bạn rời công ty cũ. Hãy trả lời tích cực: bạn muốn tìm một môi trường có nhiều cơ hội thử thách và phát triển hơn.",
        contextMissionEn:
          "The interviewer asks why you left your previous job. Answer positively: seeking bigger challenges and growth.",
        contextZh: "你为什么决定离开上一家公司？",
        contextZhPinyin: "Nǐ wèishénme juédìng líkāi shàng yì jiā gōngsī?",
        speechLevelRequired: "formal",
        speakerRole: "Nhà tuyển dụng (面试官)",
        speakerRoleEn: "Interviewer (面试官)",
        suggestedKeywords: ["感谢", "成长空间", "挑战", "发展"],
        defaultIdealResponse:
          "在上一家公司学到了很多，但我希望寻找更大的发展平台和新的挑战。",
        defaultIdealPinyin:
          "Zài shàng yì jiā gōngsī xuédào le hěn duō, dàn wǒ xīwàng xúnzhǎo gèng dà de fāzhǎn píngtái hé xīn de tiǎozhàn.",
        idealResponsesByLevel: {
          H1: {
            text: "我想学更多新东西，找到更好的发展机会。",
            pinyin: "Wǒ xiǎng xué gèng duō xīn dōngxi, zhǎodào gèng hǎo de fāzhǎn jīhuì.",
          },
          H2: {
            text: "以前的公司很好，但是我想找更大的发展机会。",
            pinyin: "Yǐqián de gōngsī hěn hǎo, dànshì wǒ xiǎng zhǎo gèng dà de fāzhǎn jīhuì.",
          },
          H3: {
            text: "在上一家公司学到了很多，但我希望寻找更大的发展平台和新的挑战。",
            pinyin:
              "Zài shàng yì jiā gōngsī xuédào le hěn duō, dàn wǒ xīwàng xúnzhǎo gèng dà de fāzhǎn píngtái hé xīn de tiǎozhàn.",
          },
          H4: {
            text: "非常感谢前公司对我的培养，不过目前的业务方向比较稳定，我希望能在一个更有挑战性的平台上继续突破自己。",
            pinyin:
              "Fēicháng gǎnxiè qián gōngsī duì wǒ de péiyǎng, búguò mùqián de yèwù fāngxiàng bǐjiào wěndìng, wǒ xīwàng néng zài yígè gèng yǒu tiǎozhànxìng de píngtái shàng jìxù tūpò zìjǐ.",
          },
          "H5+": {
            text: "前司给予了我扎实的职业积累，但结合我未来三年的职业规划，我更渴望加入贵司这样高速成长的平台，承担更具挑战性的核心项目。",
            pinyin:
              "Qiánsī jǐyǔ le wǒ zhāshi de zhíyè jīlěi, dàn jiéhé wǒ wèilái sān nián de zhíyè guīhuà, wǒ gèng kěwàng jiārù guìsī zhèyàng gāosù chéngzhǎng de píngtái, chéngdān gèng jù tiǎozhànxìng de héxīn xiàngmù.",
          },
        },
        alternativeExpressions: [
          "我想突破自己，寻找一个更有成长空间的新平台。",
        ],
        explanationVi:
          "Tuyệt đối không chê công ty cũ. Công thức vàng: 感谢前公司 (cảm ơn công ty cũ) + 寻找更大的发展平台 (tìm nền tảng phát triển lớn hơn).",
      },
      {
        id: "ji-5",
        topicId: "job-interview",
        contextVi:
          "Cuối buổi phỏng vấn, HR hỏi bạn có câu hỏi nào không. Hãy hỏi về mục tiêu quan trọng nhất của vị trí này trong 3 tháng đầu.",
        contextMissionEn:
          "At the end of the interview, ask about the top priority for this role in the first 3 months.",
        contextZh: "我们这边的问题差不多了，你还有什么想问我们的吗？",
        contextZhPinyin: "Wǒmen zhèbiān de wèntí chàbuduō le, nǐ hái yǒu shénme xiǎng wèn wǒmen de ma?",
        speechLevelRequired: "formal",
        speakerRole: "Nhà tuyển dụng (面试官)",
        speakerRoleEn: "Interviewer (面试官)",
        suggestedKeywords: ["请问", "前三个月", "目标", "期待"],
        defaultIdealResponse:
          "请问如果我有幸入职，公司对这个岗位前三个月最重要的目标是什么？",
        defaultIdealPinyin:
          "Qǐngwèn rúguǒ wǒ yǒuxìng rùzhí, gōngsī duì zhège gǎngwèi qián sān gè yuè zuì zhòngyào de mùbiāo shì shénme?",
        idealResponsesByLevel: {
          H1: {
            text: "请问，前三个月我主要做什么工作？",
            pinyin: "Qǐngwèn, qián sān gè yuè wǒ zhǔyào zuò shénme gōngzuò?",
          },
          H2: {
            text: "请问入职以后，前三个月最重要的目标是什么？",
            pinyin: "Qǐngwèn rùzhí yǐhòu, qián sān gè yuè zuì zhòngyào de mùbiāo shì shénme?",
          },
          H3: {
            text: "请问如果我有幸入职，公司对这个岗位前三个月最重要的目标是什么？",
            pinyin:
              "Qǐngwèn rúguǒ wǒ yǒuxìng rùzhí, gōngsī duì zhège gǎngwèi qián sān gè yuè zuì zhòngyào de mùbiāo shì shénme?",
          },
          H4: {
            text: "谢谢您。我想了解一下，如果顺利入职，团队在试用期前三个月最看重哪些成果？",
            pinyin:
              "Xièxie nín. Wǒ xiǎng liǎojiě yíxià, rúguǒ shùnlì rùzhí, tuánduì zài shìyòngqī qián sān gè yuè zuì kànzhòng nǎxiē chéngguǒ?",
          },
          "H5+": {
            text: "感谢您的时间。我想请教一下，若能有幸加入团队，您期望新人在前九十天内优先攻克哪些核心目标？",
            pinyin:
              "Gǎnxiè nín de shíjiān. Wǒ xiǎng qǐngjiào yíxià, ruò néng yǒuxìng jiārù tuánduì, nín qīwàng xīnrén zài qián jiǔshí tiān nèi yōuxiān gōngkè nǎxiē héxīn mùbiāo?",
          },
        },
        alternativeExpressions: [
          "我想了解一下这个岗位试用期最重要的考核目标是什么？",
        ],
        explanationVi:
          "Dùng 有幸入职 (nếu vinh dự được nhận vào làm) và 试用期 (thời gian thử việc) cho thấy bạn tư duy định hướng kết quả rất cao.",
      },
    ],
  },
  {
    id: "daily-smalltalk",
    nicheCategory: "daily",
    titleVi: "Đời Sống, Trà Sữa & Giao Tiếp Hàng Ngày",
    titleEn: "Daily Life, Milk Tea & Small Talk",
    titleZh: "日常生活与社交",
    subtitleVi: "Gọi trà sữa ít đường, rủ bạn đi ăn & từ chối khéo",
    subtitleEn: "Ordering bubble tea, dining & casual chats",
    descriptionVi:
      "Bật phản xạ tự nhiên như người bản xứ khi gọi trà sữa, ăn lẩu, hẹn bạn bè cuối tuần và trò chuyện hàng ngày.",
    descriptionEn:
      "Build instant fluency for ordering milk tea, hotpot dining, weekend plans, and natural everyday conversations.",
    iconName: "Coffee",
    category: "daily",
    colorGradient: "from-emerald-500 to-teal-600",
    scenarios: [
      {
        id: "ds-1",
        topicId: "daily-smalltalk",
        contextVi:
          "Ở quán trà sữa, nhân viên hỏi bạn uống gì. Hãy gọi 1 ly trà sữa trân châu size lớn, ít đá, 30% đường và mang đi.",
        contextMissionEn:
          "Order a large pearl milk tea with less ice, 30% sugar, to go.",
        contextZh: "欢迎光临！请问今天想喝点什么？",
        contextZhPinyin: "Huānyíng guānglín! Qǐngwèn jīntiān xiǎng hē diǎn shénme?",
        speechLevelRequired: "polite",
        speakerRole: "Nhân viên quán trà sữa (店员)",
        speakerRoleEn: "Barista (店员)",
        suggestedKeywords: ["大杯", "珍珠奶茶", "少冰", "三分糖", "打包"],
        defaultIdealResponse: "您好，我要一杯大杯珍珠奶茶，少冰三分糖，打包带走。",
        defaultIdealPinyin:
          "Nínhǎo, wǒ yào yì bēi dàbēi zhēnzhū nǎichá, shǎobīng sānfēntáng, dǎbāo dàizǒu.",
        idealResponsesByLevel: {
          H1: {
            text: "你好，我要一杯大杯珍珠奶茶，少冰，带走。",
            pinyin: "Nǐ hǎo, wǒ yào yì bēi dàbēi zhēnzhū nǎichá, shǎobīng, dàizǒu.",
          },
          H2: {
            text: "你好，我要一杯大杯珍珠奶茶，少冰，少糖，打包。",
            pinyin: "Nǐ hǎo, wǒ yào yì bēi dàbēi zhēnzhū nǎichá, shǎobīng, shǎotáng, dǎbāo.",
          },
          H3: {
            text: "您好，我要一杯大杯珍珠奶茶，少冰三分糖，打包带走。",
            pinyin:
              "Nínhǎo, wǒ yào yì bēi dàbēi zhēnzhū nǎichá, shǎobīng sānfēntáng, dǎbāo dàizǒu.",
          },
          H4: {
            text: "你好，麻烦来一杯大杯的珍珠奶茶，少冰三分糖，帮我打包一下，谢谢。",
            pinyin:
              "Nǐ hǎo, máfan lái yì bēi dàbēi de zhēnzhū nǎichá, shǎobīng sānfēntáng, bāng wǒ dǎbāo yíxià, xièxie.",
          },
          "H5+": {
            text: "你好，请帮我点一杯大杯珍珠奶茶，要少冰、三分糖，直接打包带走，我扫微信支付。",
            pinyin:
              "Nǐ hǎo, qǐng bāng wǒ diǎn yì bēi dàbēi zhēnzhū nǎichá, yào shǎobīng, sānfēntáng, zhíjiē dǎbāo dàizǒu, wǒ sǎo Wēixìn zhīfù.",
          },
        },
        alternativeExpressions: [
          "来一杯大杯珍珠奶茶，少冰三分糖，带走，谢谢。",
        ],
        explanationVi:
          "Mức đường ở quán trà sữa Trung Quốc: 全糖 (100%), 七分糖 (70%), 半糖 (50%), 三分糖 (30%), 无糖 (0%). Đá: 正常冰 / 少冰 / 去冰 (không đá). Mang đi là 打包 (dǎbāo).",
      },
      {
        id: "ds-2",
        topicId: "daily-smalltalk",
        contextVi:
          "Bạn bè rủ tối nay đi ăn lẩu Tứ Xuyên, nhưng bạn không ăn được cay nhiều. Hãy đồng ý đi nhưng đề nghị gọi nồi 2 ngăn (uyên ương).",
        contextMissionEn:
          "Your friend invites you for Sichuan hotpot. Agree to go, but say you can't handle much spice and suggest a half-and-half pot.",
        contextZh: "今晚下班一起去吃四川火锅吧，超级香！",
        contextZhPinyin: "Jīnwǎn xiàbān yìqǐ qù chī Sìchuān huǒguō ba, chāojí xiāng!",
        speechLevelRequired: "casual",
        speakerRole: "Bạn thân (好朋友)",
        speakerRoleEn: "Close Friend (好朋友)",
        suggestedKeywords: ["好呀", "不太能吃辣", "鸳鸯锅"],
        defaultIdealResponse: "好呀！不过我不太能吃辣，咱们点个鸳鸯锅吧！",
        defaultIdealPinyin:
          "Hǎo ya! Búguò wǒ bú tài néng chī là, zánmen diǎn ge yuānyangguō ba!",
        idealResponsesByLevel: {
          H1: {
            text: "好啊！但是我不能吃太辣，点不辣的吧。",
            pinyin: "Hǎo a! Dànshì wǒ bù néng chī tài là, diǎn bú là de ba.",
          },
          H2: {
            text: "好呀！我不太能吃辣，我们点鸳鸯锅好不好？",
            pinyin: "Hǎo ya! Wǒ bú tài néng chī là, wǒmen diǎn yuānyangguō hǎo bu hǎo?",
          },
          H3: {
            text: "好呀！不过我不太能吃辣，咱们点个鸳鸯锅吧！",
            pinyin:
              "Hǎo ya! Búguò wǒ bú tài néng chī là, zánmen diǎn ge yuānyangguō ba!",
          },
          H4: {
            text: "太棒了！不过我吃辣能力有限，要不咱们点个微辣加番茄的鸳鸯锅吧？",
            pinyin:
              "Tài bàng le! Búguò wǒ chīlà nénglì yǒuxiàn, yàobu zánmen diǎn ge wēilà jiā fānqié de yuānyangguō ba?",
          },
          "H5+": {
            text: "走起！我就好这一口，不过我实在扛不住特辣，咱们点个鸳鸯锅各取所需怎么样？",
            pinyin:
              "Zǒuqǐ! Wǒ jiù hào zhè yì kǒu, búguò wǒ shízài kángbuzhù tèlǎ, zánmen diǎn ge yuānyangguō gèqǔsuǒxū zěnmeyàng?",
          },
        },
        alternativeExpressions: [
          "可以啊，但我不太能吃辣，点鸳鸯锅行吗？",
        ],
        explanationVi:
          "鸳鸯锅 (yuānyangguō - lẩu uyên ương 2 ngăn cay & không cay) là từ sinh tồn khi ăn lẩu Trung Quốc! Dùng 咱们 (zánmen - tụi mình) nghe cực kỳ thân mật.",
      },
      {
        id: "ds-3",
        topicId: "daily-smalltalk",
        contextVi:
          "Đồng nghiệp rủ tối thứ Sáu đi hát KTV nhưng bạn đã có hẹn với gia đình. Hãy từ chối khéo và hẹn lần sau nhất định tham gia.",
        contextMissionEn:
          "A colleague invites you to KTV on Friday night, but you have family plans. Politely decline and promise to join next time.",
        contextZh: "周五晚上大家一起去唱K，你也一起来吧！",
        contextZhPinyin: "Zhōuwǔ wǎnshang dàjiā yìqǐ qù chàng K, nǐ yě yìqǐ lái ba!",
        speechLevelRequired: "polite",
        speakerRole: "Đồng nghiệp (同事)",
        speakerRoleEn: "Colleague (同事)",
        suggestedKeywords: ["真不好意思", "家里有事", "下次一定"],
        defaultIdealResponse: "真不好意思，周五晚上我已经和家人约好了，下次一定参加！",
        defaultIdealPinyin:
          "Zhēn bùhǎoyìsi, zhōuwǔ wǎnshang wǒ yǐjīng hé jiārén yuēhǎo le, xià cì yídìng cānjiā!",
        idealResponsesByLevel: {
          H1: {
            text: "对不起，周五我和家人有约，下次去吧。",
            pinyin: "Duìbuqǐ, zhōuwǔ wǒ hé jiārén yǒuyuē, xià cì qù ba.",
          },
          H2: {
            text: "真不好意思，周五晚上家里有事，下次我一定去！",
            pinyin: "Zhēn bùhǎoyìsi, zhōuwǔ wǎnshang jiālǐ yǒushì, xià cì wǒ yídìng qù!",
          },
          H3: {
            text: "真不好意思，周五晚上我已经和家人约好了，下次一定参加！",
            pinyin:
              "Zhēn bùhǎoyìsi, zhōuwǔ wǎnshang wǒ yǐjīng hé jiārén yuēhǎo le, xià cì yídìng cānjiā!",
          },
          H4: {
            text: "太遗憾了，周五晚上早就和家人订好饭局了，这次去不了，下次聚会我一定补上！",
            pinyin:
              "Tài yíhàn le, zhōuwǔ wǎnshang zǎojiù hé jiārén dìnghǎo fànjú le, zhè cì qùbuliǎo, xià cì jùhuì wǒ yídìng bǔshàng!",
          },
          "H5+": {
            text: "真不巧，周五晚上已经提前跟家里人约好了，实在抽不开身。祝大家玩得开心，下次聚餐我一定准时赴约！",
            pinyin:
              "Zhēn bùqiǎo, zhōuwǔ wǎnshang yǐjīng tíqián gēn jiālǐrén yuēhǎo le, shízài chōubukāishēn. Zhù dàjiā wán de kāixīn, xià cì jùcān wǒ yídìng zhǔnshí fùyuē!",
          },
        },
        alternativeExpressions: [
          "真不巧，周五晚上有家庭聚餐，下次一定一起！",
        ],
        explanationVi:
          "Cụm 真不巧 (zhēn bùqiǎo - thật không khéo / tiếc quá trùng lịch rồi) là cách từ chối siêu tự nhiên và giữ thể diện cho cả hai bên.",
      },
      {
        id: "ds-4",
        topicId: "daily-smalltalk",
        contextVi:
          "Người bạn Trung Quốc khen tiếng Trung của bạn nói rất chuẩn. Hãy đáp lại một cách khiêm tốn và cảm ơn họ.",
        contextMissionEn:
          "A Chinese friend compliments your fluent Mandarin. Respond modestly and thank them.",
        contextZh: "哇，你的中文说得太地道了，简直像中国人一样！",
        contextZhPinyin: "Wa, nǐ de Zhōngwén shuō de tài dìdao le, jiǎnzhí xiàng Zhōngguórén yíyàng!",
        speechLevelRequired: "casual",
        speakerRole: "Bạn Trung Quốc (中国朋友)",
        speakerRoleEn: "Chinese Friend (中国朋友)",
        suggestedKeywords: ["哪里哪里", "过奖了", "还要多练习"],
        defaultIdealResponse: "哪里哪里，你过奖了！我还有很多要向你学习呢。",
        defaultIdealPinyin:
          "Nǎli nǎli, nǐ guòjiǎng le! Wǒ hái yǒu hěn duō yào xiàng nǐ xuéxí ne.",
        idealResponsesByLevel: {
          H1: {
            text: "谢谢你，我还说得不好，要多练习。",
            pinyin: "Xièxie nǐ, wǒ hái shuō de bù hǎo, yào duō liànxí.",
          },
          H2: {
            text: "谢谢夸奖，我还差得远呢，还要继续努力。",
            pinyin: "Xièxie kuājiǎng, wǒ hái chà de yuǎn ne, hái yào jìxù nǔlì.",
          },
          H3: {
            text: "哪里哪里，你过奖了！我还有很多要向你学习呢。",
            pinyin: "Nǎli nǎli, nǐ guòjiǎng le! Wǒ hái yǒu hěn duō yào xiàng nǐ xuéxí ne.",
          },
          H4: {
            text: "你太会夸人了，谢谢！其实平时多亏了你们帮我纠音，我还有很大进步空间。",
            pinyin:
              "Nǐ tài huì kuārén le, xièxie! Qíshí píngshí duōkuī le nǐmen bāng wǒ jiūyīn, wǒ hái yǒu hěn dà jìnbù kōngjiān.",
          },
          "H5+": {
            text: "过奖过奖，听你这么说太受鼓舞了！其实我离地道表达还有一段距离，以后还得麻烦你多多指教。",
            pinyin:
              "Guòjiǎng guòjiǎng, tīng nǐ zhème shuō tài shòu gǔwǔ le! Qíshí wǒ lí dìdao biǎodá hái yǒu yí duàn jùlí, yǐhòu hái děi máfan nǐ duōduō zhǐjiào.",
          },
        },
        alternativeExpressions: [
          "谢谢夸奖，其实我还在努力练习呢！",
        ],
        explanationVi:
          "哪里哪里 (nǎli nǎli - đâu có đâu có) hoặc 过奖了 (quá khen rồi) là nét văn hóa khiêm tốn kinh điển của người Trung Quốc khi nhận lời khen.",
      },
      {
        id: "ds-5",
        topicId: "daily-smalltalk",
        contextVi:
          "Bạn muốn hỏi người bạn cùng lớp xem cuối tuần này có rảnh đi xem phim không.",
        contextMissionEn:
          "Ask your classmate if they are free to watch a movie this weekend.",
        contextZh: "这周终于快结束了，累死我了！",
        contextZhPinyin: "Zhè zhōu zhōngyú kuài jiéshù le, lèi sǐ wǒ le!",
        speechLevelRequired: "casual",
        speakerRole: "Bạn học (同学)",
        speakerRoleEn: "Classmate (同学)",
        suggestedKeywords: ["周末", "有空", "看电影", "放松"],
        defaultIdealResponse: "是啊！周末你有空吗？一起去看场电影放松一下吧。",
        defaultIdealPinyin:
          "Shì a! Zhōumò nǐ yǒukòng ma? Yìqǐ qù kàn chǎng diànyǐng fàngsōng yíxià ba.",
        idealResponsesByLevel: {
          H1: {
            text: "周末你有空吗？我们一起看电影吧。",
            pinyin: "Zhōumò nǐ yǒukòng ma? Wǒmen yìqǐ kàn diànyǐng ba.",
          },
          H2: {
            text: "我也好累！周末有空的话，一起去看电影吧。",
            pinyin: "Wǒ yě hǎo lèi! Zhōumò yǒukòng de huà, yìqǐ qù kàn diànyǐng ba.",
          },
          H3: {
            text: "是啊！周末你有空吗？一起去看场电影放松一下吧。",
            pinyin:
              "Shì a! Zhōumò nǐ yǒukòng ma? Yìqǐ qù kàn chǎng diànyǐng fàngsōng yíxià ba.",
          },
          H4: {
            text: "太有同感了！听说周末有部新片上映，你有空一起去影院放松一下吗？",
            pinyin:
              "Tài yǒu tónggǎn le! Tīngshuō zhōumò yǒu bù xīnpiàn shàngyìng, nǐ yǒukòng yìqǐ qù yǐngyuàn fàngsōng yíxià ma?",
          },
          "H5+": {
            text: "可不是嘛，这周简直连轴转！周末要是不忙的话，咱们约着看场口碑不错的新片解压怎么样？",
            pinyin:
              "Kěbushì ma, zhè zhōu jiǎnzhí liánzhóuzhuǎn! Zhōumò yàoshi bù máng de huà, zánmen yuēzhe kàn chǎng kǒubēi búcuò de xīnpiàn jiěyā zěnmeyàng?",
          },
        },
        alternativeExpressions: [
          "周末一起去看电影放松一下怎么样？",
        ],
        explanationVi:
          "Lượng từ của 电影 là 场 (chǎng - suất chiếu: 看场电影) hoặc 部 (bù - bộ phim: 一部新片).",
      },
    ],
  },
  {
    id: "travel-emergencies",
    nicheCategory: "travel",
    titleVi: "Du Lịch Trung Quốc & Xử Lý Sự Cố",
    titleEn: "China Travel & Emergencies",
    titleZh: "中国旅游与应急",
    subtitleVi: "Tàu cao tốc, thanh toán Alipay/WeChat, khách sạn & hoàn thuế",
    subtitleEn: "High-speed rail, Alipay/WeChat Pay, hotels & tax refund",
    descriptionVi:
      "Tự tin du lịch Bắc Kinh, Thượng Hải, Trùng Khánh: hỏi đường tàu điện ngầm, quét mã thanh toán, đổi phòng khách sạn và xử lý sự cố.",
    descriptionEn:
      "Navigate China confidently: high-speed trains, mobile payments, hotel check-ins, and travel emergencies.",
    iconName: "Plane",
    category: "travel",
    colorGradient: "from-sky-500 to-blue-600",
    scenarios: [
      {
        id: "tr-1",
        topicId: "travel-emergencies",
        contextVi:
          "Ở quầy thu ngân Thượng Hải, hãy hỏi xem cửa hàng có hỗ trợ thanh toán bằng Alipay (支付宝) hoặc thẻ Visa quốc tế không.",
        contextMissionEn:
          "At a Shanghai checkout counter, ask if they accept Alipay or international Visa cards.",
        contextZh: "您好，一共是三百二十元，请问您怎么支付？",
        contextZhPinyin: "Nínhǎo, yígòng shì sānbǎi èrshí yuán, qǐngwèn nín zěnme zhīfù?",
        speechLevelRequired: "polite",
        speakerRole: "Thu ngân (收银员)",
        speakerRoleEn: "Cashier (收银员)",
        suggestedKeywords: ["支付宝", "Visa", "刷卡", "可以吗"],
        defaultIdealResponse: "请问可以用支付宝或者国际Visa卡支付吗？",
        defaultIdealPinyin:
          "Qǐngwèn kěyǐ yòng Zhīfùbǎo huòzhě guójì Visa kǎ zhīfù ma?",
        idealResponsesByLevel: {
          H1: {
            text: "可以用支付宝吗？",
            pinyin: "Kěyǐ yòng Zhīfùbǎo ma?",
          },
          H2: {
            text: "请问，可以用支付宝或者刷卡吗？",
            pinyin: "Qǐngwèn, kěyǐ yòng Zhīfùbǎo huòzhě shuākǎ ma?",
          },
          H3: {
            text: "请问可以用支付宝或者国际Visa卡支付吗？",
            pinyin: "Qǐngwèn kěyǐ yòng Zhīfùbǎo huòzhě guójì Visa kǎ zhīfù ma?",
          },
          H4: {
            text: "你好，请问这边支持扫码用支付宝付款，或者刷境外Visa信用卡吗？",
            pinyin:
              "Nǐ hǎo, qǐngwèn zhèbiān zhīchí sǎomǎ yòng Zhīfùbǎo fùkuǎn, huòzhě shuā jìngwài Visa xìnyòngkǎ ma?",
          },
          "H5+": {
            text: "您好，请问这里支持绑定境外卡的支付宝扫码支付吗？另外可以开具离境退税单吗？",
            pinyin:
              "Nínhǎo, qǐngwèn zhèlǐ zhīchí bǎngdìng jìngwàikǎ de Zhīfùbǎo sǎomǎ zhīfù ma? Lìngwài kěyǐ kāijù líjìng tuìshuìdān ma?",
          },
        },
        alternativeExpressions: [
          "我用支付宝扫码付，可以吗？",
        ],
        explanationVi:
          "Đi du lịch Trung Quốc gần như 100% dùng 支付宝 (Alipay) và 微信支付 (WeChat Pay). Cụm 扫码支付 (quét mã thanh toán) dùng mỗi ngày!",
      },
      {
        id: "tr-2",
        topicId: "travel-emergencies",
        contextVi:
          "Bạn đang ở ga tàu điện ngầm Bắc Kinh và muốn đi tới quảng trường Thiên An Môn. Hãy hỏi nhân viên nên đi tuyến số mấy và đổi tàu ở đâu.",
        contextMissionEn:
          "Ask a Beijing subway staff member which line to take and where to transfer to reach Tiananmen Square.",
        contextZh: "您好，请问有什么可以帮您？",
        contextZhPinyin: "Nínhǎo, qǐngwèn yǒu shénme kěyǐ bāng nín?",
        speechLevelRequired: "polite",
        speakerRole: "Nhân viên ga tàu (地铁工作人员)",
        speakerRoleEn: "Subway Staff (地铁工作人员)",
        suggestedKeywords: ["去天安门", "几号线", "换乘"],
        defaultIdealResponse: "您好，请问去天安门广场坐几号线？需要在哪一站换乘？",
        defaultIdealPinyin:
          "Nínhǎo, qǐngwèn qù Tiān'ānmén Guǎngchǎng zuò jǐ hào xiàn? Xūyào zài nǎ yí zhàn huànchéng?",
        idealResponsesByLevel: {
          H1: {
            text: "请问，去天安门坐几号线？",
            pinyin: "Qǐngwèn, qù Tiān'ānmén zuò jǐ hào xiàn?",
          },
          H2: {
            text: "您好，去天安门广场要坐几号线？在哪里换车？",
            pinyin: "Nínhǎo, qù Tiān'ānmén Guǎngchǎng yào zuò jǐ hào xiàn? Zài nǎlǐ huànchē?",
          },
          H3: {
            text: "您好，请问去天安门广场坐几号线？需要在哪一站换乘？",
            pinyin:
              "Nínhǎo, qǐngwèn qù Tiān'ānmén Guǎngchǎng zuò jǐ hào xiàn? Xūyào zài nǎ yí zhàn huànchéng?",
          },
          H4: {
            text: "麻烦问一下，从这里去天安门广场怎么坐地铁最方便？中途需要在哪站换乘？",
            pinyin:
              "Máfan wèn yíxià, cóng zhèlǐ qù Tiān'ānmén Guǎngchǎng zěnme zuò dìtiě zuì fāngbiàn? Zhōngtú xūyào zài nǎ zhàn huànchéng?",
          },
          "H5+": {
            text: "您好，打扰一下，我想前往天安门广场，请问搭乘几号线最快捷，到站后从哪个出口出去最近？",
            pinyin:
              "Nínhǎo, dǎrǎo yíxià, wǒ xiǎng qiánwǎng Tiān'ānmén Guǎngchǎng, qǐngwèn dāchéng jǐ hào xiàn zuì kuàijié, dàozhàn hòu cóng nǎge chūkǒu chūqù zuì jìn?",
          },
        },
        alternativeExpressions: [
          "请问去天安门怎么换乘地铁？",
        ],
        explanationVi:
          "Chuyển tuyến tàu điện ngầm dùng từ 换乘 (huànchéng - Hán Việt: hoán thừa). Tuyến tàu gọi là 几号线 (jǐ hào xiàn).",
      },
      {
        id: "tr-3",
        topicId: "travel-emergencies",
        contextVi:
          "Phòng khách sạn bạn vừa nhận bị hỏng điều hòa và khá ồn. Hãy lịch sự yêu cầu lễ tân đổi sang phòng yên tĩnh hơn.",
        contextMissionEn:
          "Your hotel room's AC is broken and it's noisy. Politely ask the reception to switch to a quieter room.",
        contextZh: "您好，这里是前台，请问有什么需要帮忙的吗？",
        contextZhPinyin: "Nínhǎo, zhèlǐ shì qiántái, qǐngwèn yǒu shénme xūyào bāngmáng de ma?",
        speechLevelRequired: "polite",
        speakerRole: "Lễ tân khách sạn (酒店前台)",
        speakerRoleEn: "Hotel Reception (酒店前台)",
        suggestedKeywords: ["空调坏了", "有点吵", "换一间", "安静"],
        defaultIdealResponse: "您好，我房间的空调坏了，而且外面有点吵，能帮我换一间安静点的房吗？",
        defaultIdealPinyin:
          "Nínhǎo, wǒ fángjiān de kōngtiáo huài le, érqiě wàimiàn yǒudiǎn chǎo, néng bāng wǒ huàn yì jiān ānjìng diǎn de fáng ma?",
        idealResponsesByLevel: {
          H1: {
            text: "你好，空调坏了，我想换一个房间。",
            pinyin: "Nǐ hǎo, kōngtiáo huài le, wǒ xiǎng huàn yígè fángjiān.",
          },
          H2: {
            text: "您好，我房间空调坏了，也有点吵，可以换一间吗？",
            pinyin: "Nínhǎo, wǒ fángjiān kōngtiáo huài le, yě yǒudiǎn chǎo, kěyǐ huàn yì jiān ma?",
          },
          H3: {
            text: "您好，我房间的空调坏了，而且外面有点吵，能帮我换一间安静点的房吗？",
            pinyin:
              "Nínhǎo, wǒ fángjiān de kōngtiáo huài le, érqiě wàimiàn yǒudiǎn chǎo, néng bāng wǒ huàn yì jiān ānjìng diǎn de fáng ma?",
          },
          H4: {
            text: "你好，实在不好意思，我刚入住的房间空调不制冷，而且临街太吵了，方便帮我调换一间安静的房间吗？",
            pinyin:
              "Nǐ hǎo, shízài bùhǎoyìsi, wǒ gāng rùzhù de fángjiān kōngtiáo bù zhìlěng, érqiě línjiē tài chǎo le, fāngbiàn bāng wǒ diàohuàn yì jiān ānjìng de fángjiān ma?",
          },
          "H5+": {
            text: "您好，刚入住发现房间空调出现故障，且隔音效果不太理想，麻烦您帮我更换一间高层、背街的安静客房，非常感谢。",
            pinyin:
              "Nínhǎo, gāng rùzhù fāxiàn fángjiān kōngtiáo chūxiàn gùzhàng, qiě géyīn xiàoguǒ bú tài lǐxiǎng, máfan nín bāng wǒ gēnghuàn yì jiān gāocéng, bèijiē de ānjìng kèfáng, fēicháng gǎnxiè.",
          },
        },
        alternativeExpressions: [
          "房间空调不好使，可以给我换一间安静的房间吗？",
        ],
        explanationVi:
          "Lượng từ của phòng (房间) là 间 (jiān): 换一间房. Điều hòa không mát nói tự nhiên là 空调不制冷 (không làm lạnh) hoặc 空调坏了.",
      },
      {
        id: "tr-4",
        topicId: "travel-emergencies",
        contextVi:
          "Bạn bị trễ chuyến tàu cao tốc (高铁) 10 phút. Hãy hỏi nhân viên ga xem vé có thể đổi sang chuyến kế tiếp (改签) được không.",
        contextMissionEn:
          "You missed your high-speed train by 10 minutes. Ask the station staff if you can reschedule your ticket to the next train.",
        contextZh: "您好，您这趟G12次列车已经停止检票了。",
        contextZhPinyin: "Nínhǎo, nín zhè tàng G12 cì lièchē yǐjīng tíngzhǐ jiǎnpiào le.",
        speechLevelRequired: "polite",
        speakerRole: "Nhân viên soát vé (检票员)",
        speakerRoleEn: "Ticket Inspector (检票员)",
        suggestedKeywords: ["误车了", "改签", "下一班", "高铁"],
        defaultIdealResponse: "不好意思我赶晚了，请问这张票还能改签到下一班高铁吗？",
        defaultIdealPinyin:
          "Bùhǎoyìsi wǒ gǎn wǎn le, qǐngwèn zhè zhāng piào hái néng gǎiqiān dào xià yì bān gāotiě ma?",
        idealResponsesByLevel: {
          H1: {
            text: "对不起，我可以换下一班车吗？",
            pinyin: "Duìbuqǐ, wǒ kěyǐ huàn xià yì bān chē ma?",
          },
          H2: {
            text: "不好意思我迟到了，这张票可以改签下一班吗？",
            pinyin: "Bùhǎoyìsi wǒ chídào le, zhè zhāng piào kěyǐ gǎiqiān xià yì bān ma?",
          },
          H3: {
            text: "不好意思我赶晚了，请问这张票还能改签到下一班高铁吗？",
            pinyin:
              "Bùhǎoyìsi wǒ gǎn wǎn le, qǐngwèn zhè zhāng piào hái néng gǎiqiān dào xià yì bān gāotiě ma?",
          },
          H4: {
            text: "实在不好意思，刚才路上堵车误车了，请问我现在去窗口还能办理改签吗？",
            pinyin:
              "Shízài bùhǎoyìsi, gāngcái lùshang dǔchē wùchē le, qǐngwèn wǒ xiànzài qù chuāngkǒu hái néng bànlǐ gǎiqiān ma?",
          },
          "H5+": {
            text: "真抱歉误了这趟车，请问我现在在12306上或者去改签窗口，能否免费改签至今天最近的一班高铁？",
            pinyin:
              "Zhēn bàoqiàn wù le zhè tàng chē, qǐngwèn wǒ xiànzài zài 12306 shàng huòzhě qù gǎiqiān chuāngkǒu, néngfǒu miǎnfèi gǎiqiān zhì jīntiān zuìjìn de yì bān gāotiě?",
          },
        },
        alternativeExpressions: [
          "请问我错过了这班车，怎么办理改签？",
        ],
        explanationVi:
          "改签 (gǎiqiān - đổi chuyến vé tàu/máy bay) là từ khóa cực kỳ hữu ích khi đi tàu cao tốc 高铁 ở Trung Quốc.",
      },
      {
        id: "tr-5",
        topicId: "travel-emergencies",
        contextVi:
          "Bạn bị dị ứng hải sản và muốn nhắc phục vụ nhà hàng đừng cho tôm hay dầu hào vào món ăn.",
        contextMissionEn:
          "Tell the waiter you are allergic to seafood and ask them not to include shrimp or oyster sauce.",
        contextZh: "先生/女士，点好菜了吗？还有什么忌口吗？",
        contextZhPinyin: "Xiānsheng/Nǚshì, diǎnhǎo cài le ma? Hái yǒu shénme jìkǒu ma?",
        speechLevelRequired: "polite",
        speakerRole: "Phục vụ nhà hàng (服务员)",
        speakerRoleEn: "Waiter (服务员)",
        suggestedKeywords: ["过敏", "海鲜", "不要放", "虾"],
        defaultIdealResponse: "我对海鲜过敏，麻烦千万不要放虾和蚝油，谢谢！",
        defaultIdealPinyin:
          "Wǒ duì hǎixiān guòmǐn, máfan qiānwàn búyào fàng xiā hé háoyóu, xièxie!",
        idealResponsesByLevel: {
          H1: {
            text: "我不能吃海鲜，不要放虾，谢谢。",
            pinyin: "Wǒ bù néng chī hǎixiān, búyào fàng xiā, xièxie.",
          },
          H2: {
            text: "我对海鲜过敏，请不要放虾，谢谢。",
            pinyin: "Wǒ duì hǎixiān guòmǐn, qǐng búyào fàng xiā, xièxie.",
          },
          H3: {
            text: "我对海鲜过敏，麻烦千万不要放虾和蚝油，谢谢！",
            pinyin: "Wǒ duì hǎixiān guòmǐn, máfan qiānwàn búyào fàng xiā hé háoyóu, xièxie!",
          },
          H4: {
            text: "有的，我对海鲜严重过敏，麻烦跟后厨备注一下，所有菜都不要放虾和蚝油。",
            pinyin:
              "Yǒu de, wǒ duì hǎixiān yánzhòng guòmǐn, máfan gēn hòuchú bèizhù yíxià, suǒyǒu cài dōu búyào fàng xiā hé háoyóu.",
          },
          "H5+": {
            text: "是的，我对甲壳类海鲜有严重过敏反应，请务必叮嘱厨房绝对不要添加虾仁、虾米或蚝油，非常感谢。",
            pinyin:
              "Shì de, wǒ duì jiǎkélèi hǎixiān yǒu yánzhòng guòmǐn fǎnyìng, qǐng wùbì dīngzhǔ chúfáng juéduì búyào tiānjiā xiārén, xiāmǐ huò háoyóu, fēicháng gǎnxiè.",
          },
        },
        alternativeExpressions: [
          "我对虾过敏，做菜的时候请不要放海鲜和蚝油。",
        ],
        explanationVi:
          "Cấu trúc dị ứng: 对 + [thứ bị dị ứng] + 过敏 (guòmǐn). Từ 忌口 (jìkǒu - kiêng kỵ ăn uống) phục vụ Trung Quốc hỏi rất thường xuyên!",
      },
    ],
  },
  {
    id: "academic-debate",
    nicheCategory: "academic",
    titleVi: "Học Thuật, Thuyết Trình & HSK Nâng Cao",
    titleEn: "Academic, Presentations & Advanced HSK",
    titleZh: "学术演讲与辩论",
    subtitleVi: "Trình bày quan điểm, phản biện & thuyết trình bằng tiếng Trung",
    subtitleEn: "Structured arguments, debates & presentations",
    descriptionVi:
      "Nâng cấp tư duy lập luận lên HSK 4–6: mở bài sắc bén, trình bày đa góc nhìn, phản biện lịch sự và chốt kết luận ấn tượng.",
    descriptionEn:
      "Elevate your Mandarin to HSK 4–6 with structured viewpoints, polite counterarguments, and clear conclusions.",
    iconName: "GraduationCap",
    category: "academic",
    colorGradient: "from-violet-600 to-purple-600",
    scenarios: [
      {
        id: "ac-1",
        topicId: "academic-debate",
        contextVi:
          "Giảng viên hỏi quan điểm của bạn về việc dùng AI hỗ trợ học ngoại ngữ. Hãy nói bạn ủng hộ nhưng nhấn mạnh cần kết hợp luyện nói thực tế.",
        contextMissionEn:
          "Your professor asks your view on using AI for language learning. Support it while stressing real speaking practice.",
        contextZh: "你怎么看用人工智能来学习外语这个趋势？",
        contextZhPinyin: "Nǐ zěnme kàn yòng réngōng zhìnéng lái xuéxí wàiyǔ zhège qūshì?",
        speechLevelRequired: "formal",
        speakerRole: "Giảng viên (教授)",
        speakerRoleEn: "Professor (教授)",
        suggestedKeywords: ["赞成", "提高效率", "同时", "实际交流"],
        defaultIdealResponse:
          "我非常赞成用AI辅助学习，它能大大提高效率，但同时也不能忽视实际口语交流。",
        defaultIdealPinyin:
          "Wǒ fēicháng zànchéng yòng AI fǔzhù xuéxí, tā néng dàdà tígāo xiàolǜ, dàn tóngshí yě bù néng hūshì shíjì kǒuyǔ jiāoliú.",
        idealResponsesByLevel: {
          H1: {
            text: "我觉得AI很有用，但是我们也要多说。",
            pinyin: "Wǒ juéde AI hěn yǒuyòng, dànshì wǒmen yě yào duō shuō.",
          },
          H2: {
            text: "我同意用AI学习，很方便，但是还是要多练习说话。",
            pinyin: "Wǒ tóngyì yòng AI xuéxí, hěn fāngbiàn, dànshì háishì yào duō liànxí shuōhuà.",
          },
          H3: {
            text: "我非常赞成用AI辅助学习，它能大大提高效率，但同时也不能忽视实际口语交流。",
            pinyin:
              "Wǒ fēicháng zànchéng yòng AI fǔzhù xuéxí, tā néng dàdà tígāo xiàolǜ, dàn tóngshí yě bù néng hūshì shíjì kǒuyǔ jiāoliú.",
          },
          H4: {
            text: "我认为AI是极佳的辅助工具，能随时提供纠错并提高效率；不过语言的核心仍是沟通，必须结合真实场景练习。",
            pinyin:
              "Wǒ rènwéi AI shì jíjiā de fǔzhù gōngjù, néng suíshí tígōng jiūcuò bìng tígāo xiàolǜ; búguò yǔyán de héxīn réng shì gōutōng, bìxū jiéhé zhēnshí chǎngjǐng liànxí.",
          },
          "H5+": {
            text: "从长远来看，我对AI赋能语言学习持积极态度。它不仅打破了时空限制、显著提升了学习效率，但归根结底，真正的语感仍需在真实的人际互动中不断打磨。",
            pinyin:
              "Cóng chángyuǎn lái kàn, wǒ duì AI fùnéng yǔyán xuéxí chí jījí tàidù. Tā bùjǐn dǎpò le shíkōng xiànzhì, xiǎnzhù tíshēng le xuéxí xiàolǜ, dàn guīgēnjiédǐ, zhēnzhèng de yǔgǎn réng xū zài zhēnshí de rénjì hùdòng zhōng búduàn dǎmó.",
          },
        },
        alternativeExpressions: [
          "AI能帮我们高效练习，但还是要结合真实对话。",
        ],
        explanationVi:
          "Từ 辅助 (phụ trợ), 效率 (hiệu suất), 从长远来看 (nhìn về dài hạn) đều có âm Hán-Việt gần gũi, giúp tăng điểm HSK 4–6 rất nhanh.",
      },
      {
        id: "ac-2",
        topicId: "academic-debate",
        contextVi:
          "Bạn không hoàn toàn đồng ý với ý kiến của bạn cùng nhóm về việc làm việc từ xa 100%. Hãy phản biện lịch sự rằng mô hình hybrid sẽ hiệu quả hơn.",
        contextMissionEn:
          "Politely disagree with 100% remote work and argue that a hybrid model is more effective.",
        contextZh: "我觉得以后所有公司都应该实行百分之百远程办公。",
        contextZhPinyin: "Wǒ juéde yǐhòu suǒyǒu gōngsī dōu yīnggāi shíxíng bǎifēnzhībǎi yuǎnchéng bàngōng.",
        speechLevelRequired: "polite",
        speakerRole: "Bạn tranh luận (辩友)",
        speakerRoleEn: "Debate Partner (辩友)",
        suggestedKeywords: ["有道理", "但是", "混合办公", "团队协作"],
        defaultIdealResponse:
          "你说的有一定道理，不过完全远程可能会影响团队协作，我觉得混合办公更合适。",
        defaultIdealPinyin:
          "Nǐ shuō de yǒu yídìng dàolǐ, búguò wánquán yuǎnchéng kěnéng huì yǐngxiǎng tuánduì xiézuò, wǒ juéde hùnhé bàngōng gèng héshì.",
        idealResponsesByLevel: {
          H1: {
            text: "在家工作很好，但是去公司一起工作也很重要。",
            pinyin: "Zài jiā gōngzuò hěn hǎo, dànshì qù gōngsī yìqǐ gōngzuò yě hěn zhòngyào.",
          },
          H2: {
            text: "你说得对，但是在家工作不好沟通，结合起来更好。",
            pinyin: "Nǐ shuō de duì, dànshì zài jiā gōngzuò bù hǎo gōutōng, jiéhé qǐlái gèng hǎo.",
          },
          H3: {
            text: "你说的有一定道理，不过完全远程可能会影响团队协作，我觉得混合办公更合适。",
            pinyin:
              "Nǐ shuō de yǒu yídìng dàolǐ, búguò wánquán yuǎnchéng kěnéng huì yǐngxiǎng tuánduì xiézuò, wǒ juéde hùnhé bàngōng gèng héshì.",
          },
          H4: {
            text: "我理解你的出发点，远程确实节省通勤时间；但面对面交流对激发创意至关重要，因此混合办公模式更具优势。",
            pinyin:
              "Wǒ lǐjiě nǐ de chūfādiǎn, yuǎnchéng quèshí jiéshěng tōngqín shíjiān; dàn miànduìmiàn jiāoliú duì jīfā chuàngyì zhìguān zhòngyào, yīncǐ hùnhé bàngōng móshì gèng jù yōushì.",
          },
          "H5+": {
            text: "你的观点很有启发，不过全员远程难免削弱团队凝聚力。综合来看，兼顾灵活性与沟通效率的混合办公模式才是更可持续的方案。",
            pinyin:
              "Nǐ de guāndiǎn hěn yǒu qǐfā, búguò quányuán yuǎnchéng nánmiǎn xuēruò tuánduì níngjùlì. Zōnghé lái kàn, jiāngù línghuóxìng yǔ gōutōng xiàolǜ de hùnhé bàngōng móshì cái shì gèng kě chíxù de fāng'àn.",
          },
        },
        alternativeExpressions: [
          "我部分同意你的看法，但混合办公能更好平衡效率和沟通。",
        ],
        explanationVi:
          "Kỹ thuật phản biện lịch sự trong tiếng Trung: khen trước (你说的有一定道理 / 我理解你的出发点) rồi mới chuyển ý bằng 不过 / 然而.",
      },
      {
        id: "ac-3",
        topicId: "academic-debate",
        contextVi:
          "Bắt đầu bài thuyết trình 3 phút bằng tiếng Trung. Hãy chào khán giả và giới thiệu chủ đề hôm nay chia làm 3 phần chính.",
        contextMissionEn:
          "Open a 3-minute presentation: greet the audience and introduce that your talk has 3 main parts.",
        contextZh: "下面有请下一位同学上台做分享。",
        contextZhPinyin: "Xiàmiàn yǒuqǐng xià yí wèi tóngxué shàngtái zuò fēnxiǎng.",
        speechLevelRequired: "formal",
        speakerRole: "MC hội thảo (主持人)",
        speakerRoleEn: "Moderator (主持人)",
        suggestedKeywords: ["大家好", "今天", "主题", "三个部分"],
        defaultIdealResponse:
          "各位老师、同学大家好！今天我分享的主题主要分为三个部分。",
        defaultIdealPinyin:
          "Gèwèi lǎoshī, tóngxué dàjiā hǎo! Jīntiān wǒ fēnxiǎng de zhǔtí zhǔyào fēnwéi sān gè bùfen.",
        idealResponsesByLevel: {
          H1: {
            text: "大家好！今天我要讲三个部分。",
            pinyin: "Dàjiā hǎo! Jīntiān wǒ yào jiǎng sān gè bùfen.",
          },
          H2: {
            text: "老师好，同学们好！今天我的报告有三个部分。",
            pinyin: "Lǎoshī hǎo, tóngxuémen hǎo! Jīntiān wǒ de bàogào yǒu sān gè bùfen.",
          },
          H3: {
            text: "各位老师、同学大家好！今天我分享的主题主要分为三个部分。",
            pinyin:
              "Gèwèi lǎoshī, tóngxué dàjiā hǎo! Jīntiān wǒ fēnxiǎng de zhǔtí zhǔyào fēnwéi sān gè bùfen.",
          },
          H4: {
            text: "各位老师、同学们大家好，非常高兴今天能在这里和大家交流。接下来我将从三个方面展开介绍。",
            pinyin:
              "Gèwèi lǎoshī, tóngxuémen dàjiā hǎo, fēicháng gāoxìng jīntiān néng zài zhèlǐ hé dàjiā jiāoliú. Jiēxiàlái wǒ jiāng cóng sān gè fāngmiàn zhǎnkāi jièshào.",
          },
          "H5+": {
            text: "尊敬的各位评委、老师及同学们，大家好！今天我将围绕这一核心议题，从背景、数据洞察与落地建议三个维度为大家展开汇报。",
            pinyin:
              "Zūnjìng de gèwèi píngwěi, lǎoshī jí tóngxuémen, dàjiā hǎo! Jīntiān wǒ jiāng wéirào zhè yì héxīn yìtí, cóng bèijǐng, shùjù dòngchá yǔ luòdì jiànyì sān gè wéidù wèi dàjiā zhǎnkāi huìbào.",
          },
        },
        alternativeExpressions: [
          "大家好，今天我的分享分为三个部分，首先来看第一点。",
        ],
        explanationVi:
          "Cấu trúc 分为三个部分 (chia làm 3 phần) hoặc 从三个方面展开 (triển khai từ 3 khía cạnh) giúp bài thuyết trình tiếng Trung nghe cực kỳ mạch lạc.",
      },
      {
        id: "ac-4",
        topicId: "academic-debate",
        contextVi:
          "Trong phần Q&A, có người đặt câu hỏi rất hay nhưng bạn cần thêm số liệu để trả lời chính xác. Hãy khen câu hỏi và hẹn gửi số liệu chi tiết sau buổi chia sẻ.",
        contextMissionEn:
          "Someone asks a great Q&A question that needs exact figures. Praise the question and offer to follow up with exact data after the talk.",
        contextZh: "请问关于东南亚市场的具体增长率，你有最新数据吗？",
        contextZhPinyin: "Qǐngwèn guānyú Dōngnányà shìchǎng de jùtǐ zēngzhǎnglǜ, nǐ yǒu zuìxīn shùjù ma?",
        speechLevelRequired: "formal",
        speakerRole: "Khán giả (观众)",
        speakerRoleEn: "Audience Member (观众)",
        suggestedKeywords: ["很好的问题", "具体数据", "会后", "发给您"],
        defaultIdealResponse:
          "您提了一个非常好的问题！手头暂时没有精确数字，会后我核实完马上发给您。",
        defaultIdealPinyin:
          "Nín tí le yígè fēicháng hǎo de wèntí! Shǒutóu zànshí méiyǒu jīngquè shùzì, huìhòu wǒ héshí wán mǎshàng fā gěi nín.",
        idealResponsesByLevel: {
          H1: {
            text: "很好的问题！我现在没有数据，一会儿发给您。",
            pinyin: "Hěn hǎo de wèntí! Wǒ xiànzài méiyǒu shùjù, yíhuìr fā gěi nín.",
          },
          H2: {
            text: "这个问题很好！我查一下最新的数据，结束后发给您。",
            pinyin: "Zhège wèntí hěn hǎo! Wǒ chá yíxià zuìxīn de shùjù, jiéshù hòu fā gěi nín.",
          },
          H3: {
            text: "您提了一个非常好的问题！手头暂时没有精确数字，会后我核实完马上发给您。",
            pinyin:
              "Nín tí le yígè fēicháng hǎo de wèntí! Shǒutóu zànshí méiyǒu jīngquè shùzì, huìhòu wǒ héshí wán mǎshàng fā gěi nín.",
          },
          H4: {
            text: "感谢您的提问，这个角度非常敏锐。为了确保数据准确，我会在会后查阅最新报告并第一时间分享给您。",
            pinyin:
              "Gǎnxiè nín de tíwèn, zhège jiǎodù fēicháng mǐnruì. Wèile quèbǎo shùjù zhǔnquè, wǒ huì zài huìhòu cháyuè zuìxīn bàogào bìng dì-yī shíjiān fēnxiǎng gěi nín.",
          },
          "H5+": {
            text: "非常感谢您提出这个极具价值的问题。为避免引用偏差，我手边暂未备齐最新统计口径，会后我将整理权威数据并邮件同步给您。",
            pinyin:
              "Fēicháng gǎnxiè nín tíchū zhège jí jù jiàzhí de wèntí. Wèi bìmiǎn yǐnyòng piānchā, wǒ shǒubiān zàn wèi bèiqí zuìxīn tǒngjì kǒujìng, huìhòu wǒ jiāng zhěnglǐ quánwēi shùjù bìng yóujiàn tóngbù gěi nín.",
          },
        },
        alternativeExpressions: [
          "好问题！为了保证准确，我会在会后把完整数据发给您。",
        ],
        explanationVi:
          "Câu đệm 您提了一个非常好的问题 (Bạn đặt một câu hỏi rất hay) giúp bạn kéo dài 2-3 giây suy nghĩ và giữ phong thái cực kỳ tự tin trên sân khấu.",
      },
      {
        id: "ac-5",
        topicId: "academic-debate",
        contextVi:
          "Kết thúc bài thuyết trình. Hãy tóm gọn thông điệp cốt lõi (kiên trì luyện tập mỗi ngày 10 phút) và cảm ơn mọi người đã lắng nghe.",
        contextMissionEn:
          "Close your presentation by summarizing the key takeaway (10 minutes daily practice) and thanking everyone.",
        contextZh: "时间差不多了，请用一句话总结你的核心观点吧。",
        contextZhPinyin: "Shíjiān chàbuduō le, qǐng yòng yí jù huà zǒngjié nǐ de héxīn guāndiǎn ba.",
        speechLevelRequired: "formal",
        speakerRole: "MC hội thảo (主持人)",
        speakerRoleEn: "Moderator (主持人)",
        suggestedKeywords: ["总之", "每天坚持", "十分钟", "感谢聆听"],
        defaultIdealResponse:
          "总之，语言学习贵在坚持，每天十分钟就能看到改变。谢谢大家的聆听！",
        defaultIdealPinyin:
          "Zǒngzhī, yǔyán xuéxí guì zài jiānchí, měitiān shí fēnzhōng jiù néng kàndào gǎibiàn. Xièxie dàjiā de língtīng!",
        idealResponsesByLevel: {
          H1: {
            text: "每天学习十分钟最重要。谢谢大家！",
            pinyin: "Měitiān xuéxí shí fēnzhōng zuì zhòngyào. Xièxie dàjiā!",
          },
          H2: {
            text: "总之，每天坚持练习十分钟就会进步。谢谢大家听我讲！",
            pinyin: "Zǒngzhī, měitiān jiānchí liànxí shí fēnzhōng jiù huì jìnbù. Xièxie dàjiā tīng wǒ jiǎng!",
          },
          H3: {
            text: "总之，语言学习贵在坚持，每天十分钟就能看到改变。谢谢大家的聆听！",
            pinyin:
              "Zǒngzhī, yǔyán xuéxí guì zài jiānchí, měitiān shí fēnzhōng jiù néng kàndào gǎibiàn. Xièxie dàjiā de língtīng!",
          },
          H4: {
            text: "综上所述，掌握外语的关键在于持之以恒，每天投入十分钟就能积累质变。感谢各位的聆听！",
            pinyin:
              "Zōngshàng suǒshù, zhǎngwò wàiyǔ de guānjiàn zàiyú chízhīyǐhéng, měitiān tóurù shí fēnzhōng jiù néng jīlěi zhìbiàn. Gǎnxiè gèwèi de língtīng!",
          },
          "H5+": {
            text: "总而言之，语言流利并非一蹴而就，而是源于日复一日的微习惯。坚持每天十分钟，时间会给你最好的答案。感谢各位的聆听，欢迎交流指正！",
            pinyin:
              "Zǒng'éryánzhī, yǔyán liúlì bìngfēi yícù'érjiù, ér shì yuányú rìfùyírì de wēixíguàn. Jiānchí měitiān shí fēnzhōng, shíjiān huì gěi nǐ zuì hǎo de dá'àn. Gǎnxiè gèwèi de língtīng, huānyíng jiāoliú zhǐzhèng!",
          },
        },
        alternativeExpressions: [
          "总之，每天坚持十分钟就会看到进步，感谢大家聆听！",
        ],
        explanationVi:
          "Thành ngữ 贵在坚持 (quý ở sự kiên trì) và câu kết 感谢各位的聆听 (cảm ơn quý vị đã lắng nghe) là cặp đôi hoàn hảo để chốt bài thuyết trình.",
      },
    ],
  },
];
