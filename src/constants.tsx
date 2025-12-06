import { Translation } from './types';

export const THEME = {
  bg: "bg-[#F9F8F6]",
  surface: "bg-[#FFFFFF]",
  textPrimary: "text-[#2D2D2D]",
  textSecondary: "text-[#6E6E73]",
  textTertiary: "text-[#A1A1A6]",
  accent: "text-[#8B5E3C]",
  border: "border-[#EBEAE5]",
  inputBg: "bg-[#F2F0EB]",
  input: "bg-[#F9F8F6] border-b border-[#E5E5E5] focus:border-[#1C1C1E] focus:outline-none transition-colors",
  
  eras: {
    midnights: "from-[#2C3E50] to-[#4CA1AF]",
    lover: "from-[#FF9A9E] to-[#FECFEF]",
    fearless: "from-[#F6D365] to-[#FDA085]",
    red: "from-[#FF416C] to-[#FF4B2B]",
    reputation: "from-[#434343] to-[#000000]",
    folklore: "from-[#B2B2B2] to-[#E5E5E5]",
    evermore: "from-[#CC5500] to-[#704214]",
    nineteen89: "from-[#b3e0f2] to-[#e4f0f6]",
  },
};

export const TS_PLAYLIST = [
  { title: "Mastermind", album: "Midnights", gradient: THEME.eras.midnights },
  { title: "Cruel Summer", album: "Lover", gradient: THEME.eras.lover },
  { title: "Love Story", album: "Fearless", gradient: THEME.eras.fearless },
  { title: "All Too Well", album: "Red", gradient: THEME.eras.red },
  { title: "Delicate", album: "reputation", gradient: THEME.eras.reputation },
];

export const VIDEO_IDS = {
  Mastermind: "Dr7U1G73psA",
  "Cruel Summer": "ic8j13piAhQ",
  "Love Story": "8xg3vE8Ie_E",
  "All Too Well": "sRxrwjOtIag",
  Delicate: "tCXGJQYZ9JA",
};

export const INSPIRATIONS = [
  {
    text: "I'm only cryptic and Machiavellian cause I care.",
    song: "Mastermind",
    album: "Midnights",
    gradient: THEME.eras.midnights,
  },
  {
    text: "Devils roll the dice, angels roll their eyes.",
    song: "Cruel Summer",
    album: "Lover",
    gradient: THEME.eras.lover,
  },
  {
    text: "It's a love story, baby, just say yes.",
    song: "Love Story",
    album: "Fearless",
    gradient: THEME.eras.fearless,
  },
  {
    text: "Everything you lose is a step you take.",
    song: "You're On Your Own, Kid",
    album: "Midnights",
    gradient: THEME.eras.midnights,
  },
  {
    text: "I polish up real nice.",
    song: "Bejeweled",
    album: "Midnights",
    gradient: THEME.eras.midnights,
  },
  {
    text: "Never be so kind, you forget to be clever.",
    song: "marjorie",
    album: "evermore",
    gradient: THEME.eras.evermore,
  },
  {
    text: "The rest of the world was black and white, but we were in screaming color.",
    song: "Out of the Woods",
    album: "1989",
    gradient: THEME.eras.nineteen89,
  },
  {
    text: "Honey, I rose up from the dead, I do it all the time.",
    song: "LWYMMD",
    album: "reputation",
    gradient: THEME.eras.reputation,
  },
  {
    text: "Just grab my hand and don't ever drop it.",
    song: "I Know Places",
    album: "1989",
    gradient: THEME.eras.nineteen89,
  },
];

export const TRANSLATIONS: Record<string, Translation> = {
  "zh-TW": {
    nav: {
      title: "Prompt Assistant",
      pro: "Pro Edition",
      logic: "Mastermind (心法)",
      examples: "Folklore (故事)",
      builder: "Blank Space (生成)",
      history: "History (紀錄)",
    },
    logic: {
      title: "思考方法論",
      subtitle: "結構帶來自由。與 AI 溝通的優雅之道。",
      role: { title: "角色 (Role)", desc: "定義身份。AI 現在是誰？" },
      context: {
        title: "背景 (Context)",
        desc: "提供脈絡。這是最關鍵的部分。",
      },
      format: {
        title: "格式 (Format)",
        desc: "指定產出。妳希望它長什麼樣子？",
      },
      comparison_bad: "基本問法",
      comparison_bad_ex: "「幫我寫篇貼文。」",
      comparison_good: "大師問法",
      comparison_good_ex:
        "「請擔任社群經理。我要宣傳 12/13 的 Taylor Swift 主題派對...」",
      card_details: {
        role: {
          why: "設定角色可以讓 AI 切換「語氣」和「思考模式」。",
          examples: [
            "資深活動策劃 (創意)",
            "時尚雜誌編輯 (優雅)",
            "行銷數據分析師 (精準)",
          ],
          tip: "Tip: 想像你在雇用一個真人，你會怎麼稱呼他的職稱？",
        },
        context: {
          why: "這是 AI 最缺少的資訊。沒有背景，它只能瞎猜。",
          examples: [
            "目標受眾：20世代女性",
            "限制條件：預算 5000 元",
            "現有資料：貼上你的草稿",
          ],
          tip: "Tip: 把 AI 當成剛來報到的實習生，把所有前因後果告訴他。",
        },
        format: {
          why: "明確指定格式可以節省你二次排版的時間。",
          examples: [
            "IG 貼文 (含 Hashtags)",
            "活動流程表 (表格)",
            "品牌提案信 (正式)",
          ],
          tip: "Tip: 你希望最後收到的檔案長什麼樣子？直接描述出來。",
        },
      },
    },
    builder: {
      input_title: "輸入參數",
      preview_title: "Prompt 預覽",
      chat_title: "AI 模擬對話",
      auto_optimize: "自動優化",
      copy: "複製",
      run: "執行 Prompt",
      labels: {
        role: "角色 Role",
        context: "背景 Context",
        task: "任務 Task",
        format: "格式 Format",
        files: "附件 Files",
      },
      placeholders: {
        role: "例如：資深行銷企劃",
        context: "貼上妳的筆記、草稿或背景資訊...",
        task: "具體需要完成什麼？",
        format: "IG 貼文、企劃書架構、表格...",
      },
      tooltips: {
        guide: "開啟逐步引導精靈",
        cheat: "查看 Prompt 結構圖",
        optimize: "自動幫你填寫範例內容",
      },
      wizard: {
        btn: "引導精靈",
        q1: "今天想完成什麼類型的任務？",
        q2: "主要對象是誰？(這會決定語氣)",
        q3: "最後，有什麼特殊限制嗎？",
        opt_copy: "寫社群文案",
        opt_code: "寫程式/除錯",
        opt_mail: "正式信件/報告",
        opt_event: "活動企劃",
      },
      cheatsheet: { title: "Prompt 解剖學", btn: "關閉" },
      tabs: { prompt: "Prompt", chat: "Live Chat" },
      chat_placeholder: "對結果不滿意？在這裡輸入後續指令 (例如：改短一點)...",
    },
    examples: {
      cases: [
        {
          cat: "活動企劃",
          title: "Swiftie 派對",
          bad: "幫我寫慶生貼文。",
          good: "妳是 Swiftie 小編。請根據活動資訊(12/13 河岸留言)，寫一篇慶祝 Taylor 生日的貼文，語氣活潑並用歌詞梗。",
        },
        {
          cat: "程式開發",
          title: "Python 交易機器人",
          bad: "寫一個交易程式。",
          good: "妳是 Python 專家。請給我串接 OKX API 的網格交易機器人架構，並特別說明資安防護措施。",
        },
        {
          cat: "商業簡報",
          title: "募資簡報 (Pitch Deck)",
          bad: "幫我改簡報。",
          good: "妳是商業顧問。請優化這份創業簡報草稿，用列點強調市場痛點，並附上修改前後對照表。",
        },
      ],
      logic_cases: [
        { goal: "撰寫高互動率 IG 貼文，宣傳 Taylor Swift 生日派對。", context: "12/13 於河岸留言舉辦，有交換手鍊環節。", output: "活潑粉絲語氣，包含 Emoji 與 'Mastermind' 歌詞梗。" },
        { goal: "建立自動化交易機器人架構，執行 OKX 策略。", context: "使用 Python 串接 API，需注重資安。", output: "完整的 Flask 專案結構與 Key 防護代碼。" },
        { goal: "優化創業競賽 (NDC) 募資簡報。", context: "草稿過於冗長，需強調市場痛點。", output: "列點式呈現，附上「原版 vs 優化版」對照表。" }
      ]
    },
  },
  en: {
    nav: {
      title: "Prompt Assistant",
      pro: "Pro Edition",
      logic: "Mastermind",
      examples: "Folklore",
      builder: "Blank Space",
      history: "History",
    },
    logic: {
      title: "The Methodology",
      subtitle:
        "Structure creates freedom. A refined approach to communicating with AI models.",
      role: {
        title: "Role",
        desc: "Define the persona. Who is the AI acting as?",
      },
      context: {
        title: "Context",
        desc: "Provide background. The most critical part.",
      },
      format: {
        title: "Format",
        desc: "Specify output style. How should it look?",
      },
      comparison_bad: "The Basic Way",
      comparison_bad_ex: '"Help me write a post."',
      comparison_good: "The Mastermind Way",
      comparison_good_ex:
        '"Act as a Social Media Manager. I need to promote a Taylor Swift themed party..."',
      card_details: {
        role: {
          why: "Setting a role switches the AI's tone and thinking model.",
          examples: [
            "Event Planner (Creative)",
            "Fashion Editor (Chic)",
            "Marketing Analyst (Data)",
          ],
          tip: "Tip: Imagine you are hiring a real person. What is their job title?",
        },
        context: {
          why: "This is what AI lacks most. Without context, it guesses.",
          examples: [
            "Target Audience: Gen Z",
            "Constraints: $500 Budget",
            "Data: Paste drafts",
          ],
          tip: "Tip: Treat AI like a new intern. Tell them everything they need to know.",
        },
        format: {
          why: "Specifying format saves you time on reformatting.",
          examples: [
            "IG Caption (w/ Hashtags)",
            "Event Rundown (Table)",
            "Brand Proposal (Formal)",
          ],
          tip: "Tip: What should the final file look like? Describe it directly.",
        },
      },
    },
    builder: {
      input_title: "Input Parameters",
      preview_title: "Prompt Preview",
      chat_title: "AI Simulation",
      auto_optimize: "Auto-Optimize",
      copy: "Copy",
      run: "Run Prompt",
      labels: {
        role: "Role",
        context: "Context",
        task: "Task",
        format: "Format",
        files: "Attachments",
      },
      placeholders: {
        role: "e.g. Senior Marketer",
        context: "Paste your notes, drafts, or background info...",
        task: "What exactly do you need done?",
        format: "Table, Code block, Email format...",
      },
      tooltips: {
        guide: "Open Step-by-Step Wizard",
        cheat: "View Prompt Anatomy",
        optimize: "Auto-fill with Examples",
      },
      wizard: {
        btn: "Guide Me",
        q1: "What is the mission?",
        q2: "Who is the audience?",
        q3: "Any specific constraints?",
        opt_copy: "Copywriting",
        opt_code: "Coding / Debug",
        opt_mail: "Formal Email",
        opt_event: "Event Planning",
      },
      cheatsheet: { title: "The Anatomy of a Prompt", btn: "Close" },
      tabs: { prompt: "Prompt", chat: "Live Chat" },
      chat_placeholder: "Need changes? Type follow-up here...",
    },
    examples: {
      cases: [
        {
          cat: "Event Planning",
          title: "Swiftie Party",
          bad: "Help me write a post.",
          good: "Act as a Swiftie Social Manager. Write an IG post for Taylor's birthday (12/13) using a fan-to-fan tone and lyrics.",
        },
        {
          cat: "Engineering",
          title: "Python Trading Bot",
          bad: "Write a trading bot.",
          good: "You are a Python Expert. Provide a Flask architecture for an OKX grid bot and explain security measures.",
        },
        {
          cat: "Business",
          title: "Pitch Deck",
          bad: "Fix my slides.",
          good: "You are a Business Consultant. Refine this startup pitch to highlight pain points. Use a 'Before vs After' table.",
        },
      ],
      logic_cases: [
        { goal: "Write high-engagement IG post promoting Taylor Swift birthday party.", context: "Held at Riverside Live House on 12/13, featuring bracelet exchange.", output: "Lively fan tone, includes Emojis and 'Mastermind' lyric references." },
        { goal: "Build automated trading bot architecture for OKX strategy.", context: "Using Python API connection, focusing on security.", output: "Complete Flask project structure and Key protection code." },
        { goal: "Optimize startup pitch deck for NDC competition.", context: "Draft is too long, needs to highlight market pain points.", output: "Bullet points presentation, including 'Before vs After' comparison table." }
      ]
    },
  },
};