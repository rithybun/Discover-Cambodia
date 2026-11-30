export type Locale = "en" | "cn" | "kh";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  cn: "中文",
  kh: "ខ្មែរ",
};

export interface Translations {
  nav: {
    allStories: string;
    foodAndDrink: string;
    cultureAndTraditional: string;
    peopleAndStories: string;
    videos: string;
    about: string;
    contact: string;
    submit: string;
    back: string;
    share: string;
    copied: string;
    searchPlaceholder: string;
    matchingStories: string;
    featuredStories: string;
    matchingVideos: string;
    noMatches: string;
    expandNav: string;
    collapseNav: string;
  };
  home: {
    welcome: string;
    discover: string;
    cambodia: string;
    heroTitle: string;
    latest: string;
    stories: string;
    videos: string;
    viewAll: string;
  };
  category: {
    eyebrow: string;
    seeMore: string;
    showLess: string;
  };
  videos: {
    eyebrow: string;
    title: string;
    viewAll: string;
    showLess: string;
    previewPlayer: string;
    directedBy: string;
    close: string;
  };
  story: {
    planningTitle: string;
    planningBody: string;
    keepExploring: string;
    viewAll: string;
    minRead: string;
  };
  newStory: {
    eyebrow: string;
    title: string;
    photosTitle: string;
    photosSubtitle: string;
    dropTitle: string;
    dropSubtitle: string;
    dropActiveTitle: string;
    browseFiles: string;
    uploadingTitle: string;
    coverBadge: string;
    setCover: string;
    addMore: string;
    limitLabel: string;
    errorExceedsTitle: string;
    errorExceedsBody: string;
    replaceFile: string;
    dismiss: string;
    placeLabel: string;
    placePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    experienceLabel: string;
    experiencePlaceholder: string;
    detailsTitle: string;
    detailsSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    consent: string;
    cancel: string;
    submitStory: string;
    errRequired: string;
    errConsent: string;
    dialogTitle: string;
    dialogBody: string;
    shareAnother: string;
    backToHome: string;
  };
  about: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    ctaShare: string;
    ctaBrowse: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    deskTitle: string;
    deskSubtitle: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    locationValue: string;
    ctaSubmit: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    nav: {
      allStories: "All Stories",
      foodAndDrink: "Food & Drink",
      cultureAndTraditional: "Culture & Traditional",
      peopleAndStories: "People & Stories",
      videos: "Videos",
      about: "About",
      contact: "Contact",
      submit: "New Story",
      back: "Back",
      share: "Share",
      copied: "Copied",
      searchPlaceholder: "Search Cambodia stories, food, culture, or videos...",
      matchingStories: "Matching Stories",
      featuredStories: "Featured Stories",
      matchingVideos: "Matching Videos",
      noMatches: "No stories matched",
      expandNav: "Expand navigation",
      collapseNav: "Collapse navigation",
    },
    home: {
      welcome: "Welcome to cambodia!",
      discover: "Discover",
      cambodia: "Cambodia",
      heroTitle: "Share Your Cambodia. Get Credited & Paid.",
      latest: "Latest",
      stories: "Stories",
      videos: "Videos",
      viewAll: "View all",
    },
    category: {
      eyebrow: "Discover Cambodia",
      seeMore: "See more",
      showLess: "Show less",
    },
    videos: {
      eyebrow: "Discover Cambodia",
      title: "Videos",
      viewAll: "View all",
      showLess: "Show less",
      previewPlayer: "Preview Player",
      directedBy: "Directed by",
      close: "Close",
    },
    story: {
      planningTitle: "Planning Your Visit",
      planningBody:
        "Support local families and small businesses by purchasing directly from artisans and market vendors, and always ask before photographing people in their workspaces.",
      keepExploring: "Keep exploring in",
      viewAll: "View all",
      minRead: "min read",
    },
    newStory: {
      eyebrow: "Submit for Review",
      title: "Share a Place or Story",
      photosTitle: "Photos & Video",
      photosSubtitle: "Show other travelers what makes this spot worth visiting.",
      dropTitle: "Drag & drop photos or videos here",
      dropSubtitle: "JPG, PNG, or MP4 • Up to 50 MB",
      dropActiveTitle: "Drop files to upload to Discover Cambodia",
      browseFiles: "Browse Files",
      uploadingTitle: "Uploading media...",
      coverBadge: "Cover",
      setCover: "Set cover",
      addMore: "Add More",
      limitLabel: "50 MB",
      errorExceedsTitle: "File exceeds 50 MB limit",
      errorExceedsBody: "Choose a smaller photo or video under 50 MB.",
      replaceFile: "Replace File",
      dismiss: "Dismiss",
      placeLabel: "Place Name or Story Title",
      placePlaceholder: "e.g., Sunrise Coffee by the River in Kampot",
      locationLabel: "Location or Province",
      locationPlaceholder: "e.g., Kampot, Siem Reap, or paste a Google Maps link",
      experienceLabel: "Your Experience & Tips",
      experiencePlaceholder:
        "What did you love about this place? Share the best time to visit, what to order, or how to get there...",
      detailsTitle: "Your Details",
      detailsSubtitle:
        "We'll credit your name when published and only contact you if we need quick details.",
      nameLabel: "Your Name",
      namePlaceholder: "How you'd like to be credited",
      phoneLabel: "Phone",
      phonePlaceholder: "+855 12 345 678",
      consent:
        "My original media; Discover Cambodia may edit and publish with credit.",
      cancel: "Cancel",
      submitStory: "Submit Story",
      errRequired: "Please fill in the story title, location, and your name.",
      errConsent: "Please confirm that this is your original media.",
      dialogTitle: "Thanks for sharing your discovery!",
      dialogBody:
        "Our editorial team is reviewing your story to make sure every detail shines for fellow travelers. We'll notify you as soon as it goes live on Discover Cambodia.",
      shareAnother: "Share Another Place",
      backToHome: "Back to Home",
    },
    about: {
      eyebrow: "Discover Cambodia — CCTIMES",
      title: "About Discover Cambodia",
      p1: "Discover Cambodia is a community-driven editorial platform celebrating Cambodia's food, traditions, landscapes, and the people who bring every province to life.",
      p2: "From riverside coffee roasters in Kampot and silk weavers in Koh Dach to conservationists on Koh Rong, our contributors share firsthand stories and short films so travelers can explore Cambodia with deeper context and respect.",
      ctaShare: "Share a Place or Story",
      ctaBrowse: "Browse All Stories",
    },
    contact: {
      eyebrow: "Get in Touch",
      title: "Contact Editorial Team",
      deskTitle: "Editorial Desk",
      deskSubtitle: "Have a story pitch, correction, or partnership inquiry?",
      emailLabel: "Email:",
      phoneLabel: "Phone:",
      locationLabel: "Location:",
      locationValue: "Phnom Penh, Cambodia",
      ctaSubmit: "Submit a Story",
    },
  },
  cn: {
    nav: {
      allStories: "全部故事",
      foodAndDrink: "美食与饮品",
      cultureAndTraditional: "文化与传统",
      peopleAndStories: "人物与故事",
      videos: "精选视频",
      about: "关于我们",
      contact: "联系我们",
      submit: "发布故事",
      back: "返回",
      share: "分享",
      copied: "已复制",
      searchPlaceholder: "搜索柬埔寨故事、美食、文化或视频...",
      matchingStories: "匹配的故事",
      featuredStories: "精选故事",
      matchingVideos: "匹配的视频",
      noMatches: "未找到相关故事",
      expandNav: "展开导航",
      collapseNav: "收起导航",
    },
    home: {
      welcome: "欢迎来到柬埔寨！",
      discover: "发现",
      cambodia: "柬埔寨",
      heroTitle: "分享你的柬埔寨故事，获得署名与稿酬。",
      latest: "最新",
      stories: "故事",
      videos: "视频",
      viewAll: "查看全部",
    },
    category: {
      eyebrow: "发现柬埔寨",
      seeMore: "查看更多",
      showLess: "收起",
    },
    videos: {
      eyebrow: "发现柬埔寨",
      title: "精选视频",
      viewAll: "查看全部",
      showLess: "收起",
      previewPlayer: "预览播放器",
      directedBy: "拍摄制作",
      close: "关闭",
    },
    story: {
      planningTitle: "出行小贴士",
      planningBody:
        "请直接向当地手工艺人和集市摊主购买以支持本地家庭与小微商户；在工作场所拍摄人物前请先礼貌征得同意。",
      keepExploring: "继续探索",
      viewAll: "查看全部",
      minRead: "分钟阅读",
    },
    newStory: {
      eyebrow: "提交审核",
      title: "分享地点或故事",
      photosTitle: "照片与视频",
      photosSubtitle: "向其他旅行者展示这个地方值得一去的理由。",
      dropTitle: "将照片或视频拖放到此处",
      dropSubtitle: "支持 JPG、PNG 或 MP4 • 最大 50 MB",
      dropActiveTitle: "松开即可上传到《发现柬埔寨》",
      browseFiles: "选择文件",
      uploadingTitle: "正在上传媒体文件...",
      coverBadge: "封面",
      setCover: "设为封面",
      addMore: "继续添加",
      limitLabel: "50 MB",
      errorExceedsTitle: "文件超过 50 MB 限制",
      errorExceedsBody: "请选择小于 50 MB 的照片或视频文件。",
      replaceFile: "替换文件",
      dismiss: "忽略",
      placeLabel: "地点名称或故事标题",
      placePlaceholder: "例如：贡布河畔的日出咖啡馆",
      locationLabel: "地点或省份",
      locationPlaceholder: "例如：贡布、暹粒，或粘贴 Google 地图链接",
      experienceLabel: "你的体验与攻略",
      experiencePlaceholder:
        "你最喜欢这里的什么？分享最佳游览时间、推荐菜品或交通方式...",
      detailsTitle: "你的信息",
      detailsSubtitle:
        "发布时我们将为你署名，仅在需要核对细节时与你联系。",
      nameLabel: "你的名字",
      namePlaceholder: "希望展示的署名",
      phoneLabel: "联系电话",
      phonePlaceholder: "+855 12 345 678",
      consent: "这是我的原创素材；允许《发现柬埔寨》编辑并署名发布。",
      cancel: "取消",
      submitStory: "提交故事",
      errRequired: "请填写故事标题、地点和你的名字。",
      errConsent: "请确认这是你的原创素材。",
      dialogTitle: "感谢分享你的发现！",
      dialogBody:
        "我们的编辑团队正在审核你的故事，确保每个细节都能为其他旅行者带来灵感。上线后我们会第一时间通知你。",
      shareAnother: "继续分享其他地点",
      backToHome: "返回首页",
    },
    about: {
      eyebrow: "发现柬埔寨 — CCTIMES",
      title: "关于发现柬埔寨",
      p1: "《发现柬埔寨》是一个由社区驱动的内容平台，致力于记录柬埔寨的美食、传统、风光以及让每个省份焕发生机的人们。",
      p2: "从贡布河畔的咖啡烘焙师、丝绸岛的织布匠人，到高龙岛的海洋保护者，我们的创作者分享第一手故事与短片，帮助旅行者以更深厚的理解与尊重探索柬埔寨。",
      ctaShare: "分享地点或故事",
      ctaBrowse: "浏览全部故事",
    },
    contact: {
      eyebrow: "联系我们",
      title: "联系编辑团队",
      deskTitle: "编辑部",
      deskSubtitle: "有故事线索、内容勘误或合作意向？欢迎随时联系。",
      emailLabel: "邮箱：",
      phoneLabel: "电话：",
      locationLabel: "地址：",
      locationValue: "柬埔寨金边",
      ctaSubmit: "提交故事",
    },
  },
  kh: {
    nav: {
      allStories: "រឿងរ៉ាវទាំងអស់",
      foodAndDrink: "ម្ហូប និងភេសជ្ជៈ",
      cultureAndTraditional: "វប្បធម៌ និងប្រពៃណី",
      peopleAndStories: "មនុស្ស និងរឿងរ៉ាវ",
      videos: "វីដេអូ",
      about: "អំពីយើង",
      contact: "ទំនាក់ទំនង",
      submit: "បង្ហោះរឿង",
      back: "ត្រឡប់",
      share: "ចែករំលែក",
      copied: "បានចម្លង",
      searchPlaceholder: "ស្វែងរករឿងរ៉ាវ ម្ហូប វប្បធម៌ ឬវីដេអូកម្ពុជា...",
      matchingStories: "រឿងរ៉ាវដែលត្រូវគ្នា",
      featuredStories: "រឿងរ៉ាវពិសេស",
      matchingVideos: "វីដេអូដែលត្រូវគ្នា",
      noMatches: "មិនមានរឿងរ៉ាវត្រូវគ្នាទេ",
      expandNav: "ពង្រីកម៉ឺនុយ",
      collapseNav: "បង្រួមម៉ឺនុយ",
    },
    home: {
      welcome: "សូមស្វាគមន៍មកកាន់កម្ពុជា!",
      discover: "ស្វែងយល់",
      cambodia: "កម្ពុជា",
      heroTitle: "ចែករំលែកកម្ពុជារបស់អ្នក។ ទទួលបានឈ្មោះ និងប្រាក់កម្រៃ។",
      latest: "ថ្មីៗ",
      stories: "រឿងរ៉ាវ",
      videos: "វីដេអូ",
      viewAll: "មើលទាំងអស់",
    },
    category: {
      eyebrow: "ស្វែងយល់កម្ពុជា",
      seeMore: "មើលបន្ថែម",
      showLess: "បង្ហាញតិច",
    },
    videos: {
      eyebrow: "ស្វែងយល់កម្ពុជា",
      title: "វីដេអូ",
      viewAll: "មើលទាំងអស់",
      showLess: "បង្ហាញតិច",
      previewPlayer: "កម្មវិធីមើលវីដេអូ",
      directedBy: "ផលិតដោយ",
      close: "បិទ",
    },
    story: {
      planningTitle: "ការរៀបចំដំណើរកម្សាន្ត",
      planningBody:
        "សូមគាំទ្រគ្រួសារ និងអាជីវកម្មក្នុងស្រុកដោយទិញផ្ទាល់ពីសិប្បករ និងអ្នកលក់នៅផ្សារ ហើយសុំការអនុញ្ញាតជាមុនជានិច្ចមុនពេលថតរូបអ្នកធ្វើការ។",
      keepExploring: "បន្តស្វែងយល់ក្នុង",
      viewAll: "មើលទាំងអស់",
      minRead: "នាទីអាន",
    },
    newStory: {
      eyebrow: "ផ្ញើសម្រាប់ពិនិត្យ",
      title: "ចែករំលែកទីកន្លែង ឬរឿងរ៉ាវ",
      photosTitle: "រូបភាព និងវីដេអូ",
      photosSubtitle: "បង្ហាញអ្នកដំណើរផ្សេងទៀតពីភាពទាក់ទាញនៃទីកន្លែងនេះ។",
      dropTitle: "អូស និងទម្លាក់រូបភាព ឬវីដេអូនៅទីនេះ",
      dropSubtitle: "JPG, PNG ឬ MP4 • អតិបរមា 50 MB",
      dropActiveTitle: "ទម្លាក់ឯកសារដើម្បីបង្ហោះទៅកាន់ Discover Cambodia",
      browseFiles: "ជ្រើសរើសឯកសារ",
      uploadingTitle: "កំពុងបង្ហោះឯកសារ...",
      coverBadge: "គម្រប",
      setCover: "ដាក់ជាគម្រប",
      addMore: "បន្ថែមទៀត",
      limitLabel: "50 MB",
      errorExceedsTitle: "ឯកសារលើសកំណត់ 50 MB",
      errorExceedsBody: "សូមជ្រើសរើសរូបភាព ឬវីដេអូដែលមានទំហំតូចជាង 50 MB។",
      replaceFile: "ជំនួសឯកសារ",
      dismiss: "បិទ",
      placeLabel: "ឈ្មោះទីកន្លែង ឬចំណងជើងរឿង",
      placePlaceholder: "ឧ. កាហ្វេថ្ងៃរះមាត់ព្រែកនៅកំពត",
      locationLabel: "ទីតាំង ឬខេត្ត",
      locationPlaceholder: "ឧ. កំពត សៀមរាប ឬដាក់តំណ Google Maps",
      experienceLabel: "បទពិសោធន៍ និងគន្លឹះរបស់អ្នក",
      experiencePlaceholder:
        "តើអ្នកចូលចិត្តអ្វីខ្លះនៅទីនេះ? ចែករំលែកពេលវេលាល្អបំផុត មុខម្ហូបគួរសាកល្បង ឬរបៀបធ្វើដំណើរ...",
      detailsTitle: "ព័ត៌មានរបស់អ្នក",
      detailsSubtitle:
        "យើងនឹងដាក់ឈ្មោះរបស់អ្នកពេលផ្សាយ និងទាក់ទងតែពេលត្រូវការព័ត៌មានបន្ថែមប៉ុណ្ណោះ។",
      nameLabel: "ឈ្មោះរបស់អ្នក",
      namePlaceholder: "ឈ្មោះដែលអ្នកចង់ឱ្យបង្ហាញ",
      phoneLabel: "លេខទូរស័ព្ទ",
      phonePlaceholder: "+855 12 345 678",
      consent:
        "នេះជារូបភាព/វីដេអូដើមរបស់ខ្ញុំ; Discover Cambodia អាចកែសម្រួល និងផ្សាយដោយដាក់ឈ្មោះអ្នកនិពន្ធ។",
      cancel: "បោះបង់",
      submitStory: "ផ្ញើរឿងរ៉ាវ",
      errRequired: "សូមបំពេញចំណងជើងរឿង ទីតាំង និងឈ្មោះរបស់អ្នក។",
      errConsent: "សូមបញ្ជាក់ថានេះជាស្នាដៃដើមរបស់អ្នក។",
      dialogTitle: "សូមអរគុណសម្រាប់ការចែករំលែក!",
      dialogBody:
        "ក្រុមការងារនិពន្ធកំពុងពិនិត្យរឿងរ៉ាវរបស់អ្នក ដើម្បីឱ្យព័ត៌មានលម្អិតល្អបំផុតសម្រាប់អ្នកដំណើរ។ យើងនឹងជូនដំណឹងដល់អ្នកភ្លាមៗពេលផ្សាយលើ Discover Cambodia។",
      shareAnother: "ចែករំលែកទីកន្លែងផ្សេងទៀត",
      backToHome: "ត្រឡប់ទៅទំព័រដើម",
    },
    about: {
      eyebrow: "Discover Cambodia — CCTIMES",
      title: "អំពី Discover Cambodia",
      p1: "Discover Cambodia គឺជាវេទិកាសហគមន៍ដែលលើកតម្កើងម្ហូបអាហារ ប្រពៃណី ទេសភាព និងប្រជាជននៅតាមបណ្តាខេត្តនានានៃប្រទេសកម្ពុជា។",
      p2: "ចាប់ពីអ្នកលីងកាហ្វេមាត់ព្រែកនៅកំពត និងអ្នកត្បាញសូត្រនៅកោះដាច់ រហូតដល់អ្នកអភិរក្សសមុទ្រនៅកោះរ៉ុង អ្នករួមចំណែករបស់យើងចែករំលែករឿងរ៉ាវពិតៗ ដើម្បីឱ្យអ្នកដំណើរស្វែងយល់ពីកម្ពុជាដោយការគោរព និងយល់ដឹងស៊ីជម្រៅ។",
      ctaShare: "ចែករំលែកទីកន្លែង ឬរឿងរ៉ាវ",
      ctaBrowse: "មើលរឿងរ៉ាវទាំងអស់",
    },
    contact: {
      eyebrow: "ទំនាក់ទំនង",
      title: "ទាក់ទងក្រុមការងារនិពន្ធ",
      deskTitle: "ការិយាល័យនិពន្ធ",
      deskSubtitle: "មានសំណើរឿងរ៉ាវ ការកែតម្រូវ ឬកិច្ចសហការមែនទេ?",
      emailLabel: "អ៊ីមែល៖",
      phoneLabel: "ទូរស័ព្ទ៖",
      locationLabel: "ទីតាំង៖",
      locationValue: "រាជធានីភ្នំពេញ ប្រទេសកម្ពុជា",
      ctaSubmit: "ផ្ញើរឿងរ៉ាវ",
    },
  },
};

const CATEGORY_MAP: Record<string, Record<Locale, string>> = {
  "all-stories": {
    en: "All Stories",
    cn: "全部故事",
    kh: "រឿងរ៉ាវទាំងអស់",
  },
  "food-and-drink": {
    en: "Food & Drink",
    cn: "美食与饮品",
    kh: "ម្ហូប និងភេសជ្ជៈ",
  },
  "culture-and-traditional": {
    en: "Culture & Traditional",
    cn: "文化与传统",
    kh: "វប្បធម៌ និងប្រពៃណី",
  },
  "people-and-stories": {
    en: "People & Stories",
    cn: "人物与故事",
    kh: "មនុស្ស និងរឿងរ៉ាវ",
  },
};

export function getLocalizedCategoryLabel(
  slugOrName: string,
  locale: Locale
): string {
  const normalized = slugOrName
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\s+/g, "-");
  if (CATEGORY_MAP[normalized]) {
    return CATEGORY_MAP[normalized][locale];
  }
  return slugOrName;
}
