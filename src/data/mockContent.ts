import type { Locale } from "@/i18n/translations";

export type CategorySlug =
  | "all-stories"
  | "food-and-drink"
  | "culture-and-traditional"
  | "people-and-stories";

export type LocalizedText = Record<Locale, string>;

export interface CategoryInfo {
  slug: CategorySlug;
  label: LocalizedText;
  description: LocalizedText;
}

export interface StorySection {
  heading: LocalizedText;
  paragraphs: Record<Locale, string[]>;
}

export interface StoryItem {
  id: string;
  slug: string;
  categorySlug: Exclude<CategorySlug, "all-stories">;
  category: string;
  title: LocalizedText;
  author: string;
  authorInitial: string;
  readTime: string;
  date: string;
  image: string;
  tags: string[];
  excerpt: LocalizedText;
  sections: StorySection[];
}

export interface VideoItem {
  id: string;
  title: LocalizedText;
  duration: string;
  category: string;
  creator: string;
  thumbnail: string;
  description: LocalizedText;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "all-stories",
    label: {
      en: "All Stories",
      cn: "全部故事",
      kh: "រឿងរ៉ាវទាំងអស់",
    },
    description: {
      en: "Every story, hidden gem, and local perspective across Cambodia.",
      cn: "汇聚柬埔寨各地的真实故事、隐秘去处与本土视角。",
      kh: "រាល់រឿងរ៉ាវ កន្លែងលាក់ខ្លួន និងទស្សនៈអ្នកស្រុកទូទាំងប្រទេសកម្ពុជា។",
    },
  },
  {
    slug: "food-and-drink",
    label: {
      en: "Food & Drink",
      cn: "美食与饮品",
      kh: "ម្ហូប និងភេសជ្ជៈ",
    },
    description: {
      en: "From Kampot pepper crab and morning kuy teav to riverside coffee roasters.",
      cn: "从贡布胡椒蟹、清晨粿条汤到河畔精品咖啡烘焙坊。",
      kh: "ចាប់ពីក្តាមម្រេចកំពត និងគុយទាវពេលព្រឹក រហូតដល់ហាងកាហ្វេមាត់ព្រែក។",
    },
  },
  {
    slug: "culture-and-traditional",
    label: {
      en: "Culture & Traditional",
      cn: "文化与传统",
      kh: "វប្បធម៌ និងប្រពៃណី",
    },
    description: {
      en: "Living heritage, classical Apsara arts, silk weaving, and temple festivals.",
      cn: "活态非遗、古典仙女舞、手工丝绸织造与古刹庆典。",
      kh: "មរតករស់រវើក របាំអប្សរាបុរាណ តម្បាញសូត្រ និងពិធីបុណ្យប្រពៃណី។",
    },
  },
  {
    slug: "people-and-stories",
    label: {
      en: "People & Stories",
      cn: "人物与故事",
      kh: "មនុស្ស និងរឿងរ៉ាវ",
    },
    description: {
      en: "Voices of artisans, fishermen, chefs, and young creators shaping modern Cambodia.",
      cn: "手工艺人、渔民、主厨与塑造当代柬埔寨的年轻创作者之声。",
      kh: "សំឡេងសិប្បករ អ្នកនេសាទ ចុងភៅ និងយុវជនច្នៃប្រឌិតនៅកម្ពុជាសម័យថ្មី។",
    },
  },
];

export const HERO_STORIES = [
  {
    slug: "sunrise-coffee-by-the-kampot-river",
    category: "Food & Drink",
    title: {
      en: "Sunrise Coffee by the River in Kampot: Local Roasters & Morning Markets",
      cn: "贡布河畔的日出咖啡：本地烘焙师与清晨集市指南",
      kh: "កាហ្វេថ្ងៃរះមាត់ព្រែកកំពត៖ អ្នកលីងកាហ្វេក្នុងស្រុក និងផ្សារព្រឹក",
    },
    image: "/images/featured-cambodia.png",
  },
  {
    slug: "silk-weavers-of-koh-dach",
    category: "Culture & Traditional",
    title: {
      en: "The Golden Silk Weavers of Koh Dach: Preserving Centuries-Old Looms",
      cn: "丝绸岛的金色织布匠：守护百年手工木织机",
      kh: "អ្នកត្បាញសូត្រមាសនៅកោះដាច់៖ ការថែរក្សាកីតម្បាញបុរាណ",
    },
    image: "/images/culture-silk.jpg",
  },
  {
    slug: "voices-of-tonle-sap-floating-villages",
    category: "People & Stories",
    title: {
      en: "Life on the Water: Stories from Kampong Phluk's Floating Communities",
      cn: "水上生活：洞里萨湖空邦鲁水上村落的日常故事",
      kh: "ជីវិតលើផ្ទៃទឹក៖ រឿងរ៉ាវពីសហគមន៍បណ្តែតទឹកកំពង់ភ្លុក",
    },
    image: "/images/people-tonle-sap.jpg",
  },
];

const DEFAULT_SECTIONS: StorySection[] = [
  {
    heading: {
      en: "Discovering the Heart of the Story",
      cn: "走进故事的核心",
      kh: "ការស្វែងយល់ពីបេះដូងនៃរឿងរ៉ាវ",
    },
    paragraphs: {
      en: [
        "Across Cambodia's provinces, the most memorable places rarely appear on standard tourist maps. They live in early-morning markets, quiet riverside workshops, and family-run kitchens passed down through generations.",
        "Our contributors spent weeks documenting local voices, seasonal ingredients, and everyday rituals so fellow travelers can experience each destination with respect and curiosity.",
      ],
      cn: [
        "在柬埔寨各省，最令人难忘的地方往往不会出现在常规旅游地图上。它们藏在清晨的市集、宁静的河畔工坊和代代相传的家庭厨房里。",
        "我们的创作者花了几周时间记录当地人的声音、时令食材与日常仪式，让旅行者能够带着尊重与好奇心去体验每一处目的地。",
      ],
      kh: [
        "នៅតាមបណ្តាខេត្តនានានៃប្រទេសកម្ពុជា កន្លែងដែលគួរឱ្យចងចាំបំផុតកម្រនឹងមាននៅលើផែនទីទេសចរណ៍ធម្មតាណាស់។ វាស្ថិតនៅក្នុងផ្សារពេលព្រឹកព្រលឹម រោងជាងស្ងប់ស្ងាត់មាត់ទន្លេ និងផ្ទះបាយគ្រួសារតជំនាន់។",
        "អ្នករួមចំណែករបស់យើងបានចំណាយពេលជាច្រើនសប្តាហ៍ដើម្បីកត់ត្រាសំឡេងអ្នកស្រុក និងទំនៀមទម្លាប់ប្រចាំថ្ងៃ ដើម្បីឱ្យអ្នកដំណើរទទួលបានបទពិសោធន៍ពិតៗ។",
      ],
    },
  },
  {
    heading: {
      en: "When to Visit & What to Look For",
      cn: "何时造访与必看亮点",
      kh: "ពេលវេលាគួរទៅទស្សនា និងអ្វីដែលគួរស្វែងរក",
    },
    paragraphs: {
      en: [
        "Arrive shortly after sunrise when the streets are cool and vendors are setting up their stalls. Ask about regional specialties and take time to speak with the people behind the craft.",
        "Whether you're exploring Phnom Penh's side alleys, Kampot's salt fields, or Battambang's countryside, slowing down turns a quick stop into a lasting memory.",
      ],
      cn: [
        "建议在日出后不久抵达，此时街道凉爽，摊主们刚刚支起摊位。不妨询问当地特色，并花点时间与手艺人交谈。",
        "无论是在金边的小巷穿行，还是探访贡布盐田或马德望乡村，放慢脚步都会让短暂的停留成为长久的回忆。",
      ],
      kh: [
        "សូមទៅដល់ភ្លាមៗបន្ទាប់ពីថ្ងៃរះ នៅពេលផ្លូវថ្នល់ត្រជាក់ និងអ្នកលក់កំពុងរៀបចំតូប។ សាកសួរពីមុខម្ហូបប្រចាំតំបន់ និងនិយាយលេងជាមួយអ្នកផលិតផ្ទាល់។",
        "មិនថាអ្នកកំពុងដើរលេងតាមច្រកតូចៗនៅភ្នំពេញ វាលស្រែអំបិលនៅកំពត ឬជនបទបាត់ដំបងនោះទេ ការដើរយឺតៗនឹងធ្វើឱ្យដំណើរកម្សាន្តកាន់តែមានន័យ។",
      ],
    },
  },
];

export const STORIES: StoryItem[] = [
  {
    id: "1",
    slug: "sunrise-coffee-by-the-kampot-river",
    categorySlug: "food-and-drink",
    category: "Food & Drink",
    title: {
      en: "Sunrise Coffee by the River in Kampot: Local Roasters & Morning Markets",
      cn: "贡布河畔的日出咖啡：本地烘焙师与清晨集市",
      kh: "កាហ្វេថ្ងៃរះមាត់ព្រែកនៅកំពត៖ ហាងលីងកាហ្វេ និងផ្សារព្រឹក",
    },
    author: "Rithy Bun",
    authorInitial: "R",
    readTime: "5 min read",
    date: "Oct 19, 2026",
    image: "/images/hero-kampot.jpg",
    tags: ["Kampot", "Coffee", "Morning Market"],
    excerpt: {
      en: "A slow morning guide to Kampot's riverside cafes, condensed-milk iced coffee, and fresh num banh chok stalls.",
      cn: "一份贡布河畔慢生活指南：炼乳冰咖啡、本地烘焙与清晨米粉摊。",
      kh: "មគ្គុទ្ទេសក៍ពេលព្រឹកនៅកំពត៖ កាហ្វេទឹកដោះគោខាប់មាត់ព្រែក និងនំបញ្ចុកស្រស់ៗ។",
    },
    sections: DEFAULT_SECTIONS,
  },
  {
    id: "2",
    slug: "num-banh-chok-phnom-penh-alleys",
    categorySlug: "food-and-drink",
    category: "Food & Drink",
    title: {
      en: "Finding the Best Num Banh Chok in Phnom Penh's Hidden Morning Alleys",
      cn: "探寻金边清晨小巷里最地道的柬式鱼汤米粉",
      kh: "ស្វែងរកនំបញ្ចុកឆ្ងាញ់បំផុតតាមច្រកតូចៗនៅភ្នំពេញ",
    },
    author: "Sophea Meas",
    authorInitial: "S",
    readTime: "4 min read",
    date: "Oct 15, 2026",
    image: "/images/food-num-banh-chok.jpg",
    tags: ["Phnom Penh", "Street Food", "Khmer Cuisine"],
    excerpt: {
      en: "Freshly fermented rice noodles topped with fragrant lemongrass fish gravy and crisp banana blossom.",
      cn: "手工发酵米线浇上香茅鱼汤，搭配爽脆香蕉花与新鲜香草。",
      kh: "នំបញ្ចុកសរសៃស្រស់ស្រូបទឹកសម្លប្រហើរស្លឹកគ្រៃ ជាមួយត្រយូងចេក និងបន្លែស្រស់។",
    },
    sections: DEFAULT_SECTIONS,
  },
  {
    id: "3",
    slug: "silk-weavers-of-koh-dach",
    categorySlug: "culture-and-traditional",
    category: "Culture & Traditional",
    title: {
      en: "The Golden Silk Weavers of Koh Dach: Preserving Centuries-Old Looms",
      cn: "丝绸岛的金色织布匠：守护百年手工木织机",
      kh: "អ្នកត្បាញសូត្រមាសនៅកោះដាច់៖ ថែរក្សាកីតម្បាញបុរាណ",
    },
    author: "Channary Sok",
    authorInitial: "C",
    readTime: "6 min read",
    date: "Oct 12, 2026",
    image: "/images/culture-silk.jpg",
    tags: ["Koh Dach", "Silk Weaving", "Heritage"],
    excerpt: {
      en: "A short ferry ride from Phnom Penh reveals wooden stilt homes humming with hand-carved looms and natural dyes.",
      cn: "从金边乘渡船片刻即达的丝绸岛，木高脚屋里回响着手工木织机与天然植物染的韵律。",
      kh: "ជិះទូកដឆ្លងទន្លេបន្តិចពីភ្នំពេញ អ្នកនឹងឃើញផ្ទះឈើខ្ពស់ៗដែលមានសំឡេងកីតម្បាញសូត្រធម្មជាតិ។",
    },
    sections: DEFAULT_SECTIONS,
  },
  {
    id: "4",
    slug: "voices-of-tonle-sap-floating-villages",
    categorySlug: "people-and-stories",
    category: "People & Stories",
    title: {
      en: "Life on the Water: Stories from Kampong Phluk's Floating Communities",
      cn: "水上生活：洞里萨湖空邦鲁水上村落的故事",
      kh: "ជីវិតលើផ្ទៃទឹក៖ រឿងរ៉ាវពីសហគមន៍បណ្តែតទឹកកំពង់ភ្លុក",
    },
    author: "Dara Vann",
    authorInitial: "D",
    readTime: "7 min read",
    date: "Oct 08, 2026",
    image: "/images/people-tonle-sap.jpg",
    tags: ["Tonle Sap", "Siem Reap", "Community"],
    excerpt: {
      en: "Fishermen, boatbuilders, and schoolteachers share how seasonal floods shape daily rhythms on Southeast Asia's largest lake.",
      cn: "渔民、造船匠与教师讲述季风涨落如何塑造东南亚最大淡水湖的日常节奏。",
      kh: "អ្នកនេសាទ ជាងទូក និងគ្រូបង្រៀនចែករំលែកពីជីវិតប្រចាំថ្ងៃតាមរដូវទឹកឡើង-ស្រកនៅបឹងទន្លេសាប។",
    },
    sections: DEFAULT_SECTIONS,
  },
  {
    id: "5",
    slug: "kep-crab-market-harvest",
    categorySlug: "food-and-drink",
    category: "Food & Drink",
    title: {
      en: "From Trap to Wok: Inside Kep's Coastal Crab Market & Green Peppercorn Farms",
      cn: "从蟹笼到炒锅：探访白马海鲜蟹市与青胡椒农场",
      kh: "ពីលបក្តាមដល់ខ្ទះឆា៖ ផ្សារក្តាមកែប និងចម្ការម្រេចខ្ចី",
    },
    author: "Vichea Keo",
    authorInitial: "V",
    readTime: "5 min read",
    date: "Oct 04, 2026",
    image: "/images/food-kep-crab.jpg",
    tags: ["Kep", "Seafood", "Kampot Pepper"],
    excerpt: {
      en: "Watching blue swimmer crabs hauled ashore at dawn and wok-tossed with freshly harvested green peppercorns.",
      cn: "看清晨捕捞上岸的蓝花蟹与现摘贡布青胡椒在铁锅中香气四溢。",
      kh: "ទស្សនាក្តាមសេះស្រស់ៗលើកពីសមុទ្រពេលព្រឹក ឆាជាមួយម្រេចខ្ចីកំពតដ៏ឈ្ងុយឆ្ងាញ់។",
    },
    sections: DEFAULT_SECTIONS,
  },
  {
    id: "6",
    slug: "dawn-at-angkor-wat-quiet-corners",
    categorySlug: "culture-and-traditional",
    category: "Culture & Traditional",
    title: {
      en: "Dawn at Angkor Wat: Quiet Lotus Moats & Sandstone Reliefs Beyond the Crowds",
      cn: "吴哥窟的黎明：避开人潮的莲花护城河与砂岩浮雕",
      kh: "ព្រឹកព្រលឹមនៅអង្គរវត្ត៖ កសិណទឹកផ្កាឈូកស្ងប់ស្ងាត់ និងចម្លាក់ថ្មភក់",
    },
    author: "Maly Touch",
    authorInitial: "M",
    readTime: "6 min read",
    date: "Sep 29, 2026",
    image: "/images/culture-angkor.jpg",
    tags: ["Angkor Wat", "Siem Reap", "Architecture"],
    excerpt: {
      en: "Stepping away from the central causeway reveals serene stone galleries glowing in first light.",
      cn: "走出主参道，在第一缕晨光中静赏宁静的砂岩长廊与护城河倒影。",
      kh: "ដើរចេញពីស្ពានហាលកណ្តាល ដើម្បីទស្សនាថែវថ្មភក់ដ៏ស្ងប់ស្ងាត់ក្រោមពន្លឺថ្ងៃរះដំបូង។",
    },
    sections: DEFAULT_SECTIONS,
  },
  {
    id: "7",
    slug: "kuy-teav-broth-secrets",
    categorySlug: "food-and-drink",
    category: "Food & Drink",
    title: {
      en: "Simmered Since 3 AM: The Craft Behind Phnom Penh's Classic Kuy Teav Broth",
      cn: "凌晨三点熬制的汤底：金边经典粿条汤的匠心秘密",
      kh: "រម្ងាស់តាំងពីម៉ោង ៣ ទៀបភ្លឺ៖ អាថ៌កំបាំងទឹកស៊ុបគុយទាវភ្នំពេញ",
    },
    author: "Rithy Bun",
    authorInitial: "R",
    readTime: "4 min read",
    date: "Sep 25, 2026",
    image: "/images/food-num-banh-chok.jpg",
    tags: ["Kuy Teav", "Breakfast", "Phnom Penh"],
    excerpt: {
      en: "Charred shallots, dried squid, and slow-simmered bones create a clear, aromatic breakfast staple.",
      cn: "烤红葱头、鱿鱼干与慢炖骨汤共同成就一碗清澈醇香的柬式早餐。",
      kh: "ខ្ទឹមក្រហមអាំង មឹកក្រៀម និងឆ្អឹងរម្ងាស់យូរម៉ោង បង្កើតបានទឹកស៊ុបថ្លាឈ្ងុយឆ្ងាញ់។",
    },
    sections: DEFAULT_SECTIONS,
  },
  {
    id: "8",
    slug: "kampot-salt-fields-at-dusk",
    categorySlug: "people-and-stories",
    category: "People & Stories",
    title: {
      en: "Mirror of the Sky: Meeting the Salt Farmers of Kampot at Dusk",
      cn: "天空之镜：黄昏时分探访贡布海盐农人",
      kh: "កញ្ចក់ឆ្លុះផ្ទៃមេឃ៖ ជួបកសិករផលិតអំបិលនៅកំពតនាពេលព្រលប់",
    },
    author: "Narin Heng",
    authorInitial: "N",
    readTime: "5 min read",
    date: "Sep 21, 2026",
    image: "/images/hero-kampot.jpg",
    tags: ["Kampot", "Salt Fields", "Portraits"],
    excerpt: {
      en: "During the dry season, geometric evaporation ponds reflect sunset skies while families rake sea salt by hand.",
      cn: "旱季时，规整的晒盐池映照着晚霞，盐农家庭依然用传统木耙手工收盐。",
      kh: "ក្នុងរដូវប្រាំង ស្រែអំបិលឆ្លុះពន្លឺថ្ងៃលិច ខណៈគ្រួសារកសិករប្រមូលអំបិលដោយដៃ។",
    },
    sections: DEFAULT_SECTIONS,
  },
  {
    id: "9",
    slug: "palm-sugar-harvest-kampong-speu",
    categorySlug: "food-and-drink",
    category: "Food & Drink",
    title: {
      en: "Climbing the Sugar Palms of Kampong Speu: A Sweet Dry-Season Tradition",
      cn: "攀登实居糖棕树：旱季里的甜蜜传统手艺",
      kh: "ឡើងត្នោតនៅកំពង់ស្ពឺ៖ ប្រពៃណីផលិតស្ករត្នោតនារដូវប្រាំង",
    },
    author: "Sophea Meas",
    authorInitial: "S",
    readTime: "5 min read",
    date: "Sep 18, 2026",
    image: "/images/food-kep-crab.jpg",
    tags: ["Kampong Speu", "Palm Sugar", "Artisan"],
    excerpt: {
      en: "Golden caramel-like palm sugar cooked over wood-fired cauldrons brings warmth to desserts and savory curries alike.",
      cn: "柴火大锅熬出的金色棕榈糖，为高棉甜点与咖喱增添独特焦糖香气。",
      kh: "ស្ករត្នោតពណ៌មាសរម្ងាស់លើចង្ក្រានអុស ផ្តល់រសជាតិផ្អែមឈ្ងុយសម្រាប់បង្អែម និងម្ហូបខ្មែរ។",
    },
    sections: DEFAULT_SECTIONS,
  },
  {
    id: "10",
    slug: "apsara-dance-rehearsal-siem-reap",
    categorySlug: "culture-and-traditional",
    category: "Culture & Traditional",
    title: {
      en: "Grace in Every Gesture: Inside an Apsara Classical Dance Rehearsal",
      cn: "指尖上的优雅：走进暹粒高棉古典仙女舞排练室",
      kh: "ភាពទន់ភ្លន់គ្រប់កាយវិការ៖ ក្នុងបន្ទប់ហាត់របាំអប្សរាបុរាណ",
    },
    author: "Channary Sok",
    authorInitial: "C",
    readTime: "6 min read",
    date: "Sep 14, 2026",
    image: "/images/culture-angkor.jpg",
    tags: ["Apsara", "Siem Reap", "Performing Arts"],
    excerpt: {
      en: "Young dancers train for years to master the 1,500+ hand gestures of Cambodia's royal court dance.",
      cn: "年轻舞者历经多年苦练，只为掌握高棉宫廷舞中上千种细腻的手势语言。",
      kh: "សិល្បការិនីវ័យក្មេងហ្វឹកហាត់ជាច្រើនឆ្នាំដើម្បីស្ទាត់ជំនាញកាយវិការដៃរាប់ពាន់នៃរបាំព្រះរាជទ្រព្យ។",
    },
    sections: DEFAULT_SECTIONS,
  },
  {
    id: "11",
    slug: "kampong-chhnang-pottery-villages",
    categorySlug: "culture-and-traditional",
    category: "Culture & Traditional",
    title: {
      en: "Shaped by Hand: The Red Clay Pottery Villages of Kampong Chhnang",
      cn: "手工拉坯：磅清扬红土陶艺村的千年传承",
      kh: "សូនដោយដៃ៖ ភូមិស្មូនឆ្នាំងដីក្រហមនៅកំពង់ឆ្នាំង",
    },
    author: "Dara Vann",
    authorInitial: "D",
    readTime: "5 min read",
    date: "Sep 10, 2026",
    image: "/images/culture-silk.jpg",
    tags: ["Kampong Chhnang", "Pottery", "Craft"],
    excerpt: {
      en: "Without electric wheels, potters walk in circles around clay mounds to form traditional cooking pots.",
      cn: "不用电动转盘，陶匠绕着陶土堆缓缓踱步，徒手塑出传统高棉陶锅。",
      kh: "ដោយមិនប្រើម៉ាស៊ីនបង្វិល ជាងស្មូនដើរជុំវិញដីឥដ្ឋដើម្បីសូនជាឆ្នាំងបុរាណ។",
    },
    sections: DEFAULT_SECTIONS,
  },
  {
    id: "12",
    slug: "phnom-penh-night-food-walk",
    categorySlug: "food-and-drink",
    category: "Food & Drink",
    title: {
      en: "After Dark in Phnom Penh: Charcoal Skewers, Sweet Tongues & Night Markets",
      cn: "夜幕下的金边街头：炭火烤串、甜品与夜市烟火气",
      kh: "ភ្នំពេញពេលរាត្រី៖ សាច់អាំងធ្យូង បង្អែមខ្មែរ និងផ្សាររាត្រី",
    },
    author: "Vichea Keo",
    authorInitial: "V",
    readTime: "4 min read",
    date: "Sep 06, 2026",
    image: "/images/food-num-banh-chok.jpg",
    tags: ["Night Market", "Street Food", "Phnom Penh"],
    excerpt: {
      en: "When evening cools the boulevard, charcoal grills light up sidewalks with lemongrass beef skewers and tropical fruit shakes.",
      cn: "夜风吹散白昼余热，路边炭火摊亮起灯火，香茅烤牛肉串与热带鲜果冰沙飘香整条街。",
      kh: "ពេលល្ងាចត្រជាក់ ភ្លើងអាំងសាច់តាមដងផ្លូវភ្លឺឡើងជាមួយសាច់គោអាំងស្លឹកគ្រៃ និងទឹកក្រឡុកផ្លែឈើ។",
    },
    sections: DEFAULT_SECTIONS,
  },
];

export const VIDEOS: VideoItem[] = [
  {
    id: "v1",
    title: {
      en: "Dawn at Angkor Wat: Quiet Corners Away from the Main Causeway",
      cn: "吴哥窟黎明：远离主参道的静谧角落",
      kh: "ព្រឹកព្រលឹមនៅអង្គរវត្ត៖ ជ្រុងស្ងប់ស្ងាត់ឆ្ងាយពីហ្វូងមនុស្ស",
    },
    duration: "04:18",
    category: "Culture & Traditional",
    creator: "Rithy Bun",
    thumbnail: "/images/culture-angkor.jpg",
    description: {
      en: "A peaceful early-morning walk through Angkor Archaeological Park as mist rises over the moat.",
      cn: "晨雾升起时漫步吴哥古迹公园护城河畔的宁静片段。",
      kh: "ការដើរលេងពេលព្រឹកព្រលឹមដ៏ស្ងប់ស្ងាត់ក្នុងឧទ្យានអង្គរខណៈអ័ព្ទរសាត់លើកសិណទឹក។",
    },
  },
  {
    id: "v2",
    title: {
      en: "60 Seconds in Kep Crab Market: Fresh Pepper Crab Wok-Tossed",
      cn: "60秒直击白马蟹市：现炒贡布青胡椒蟹",
      kh: "៦០ វិនាទីនៅផ្សារក្តាមកែប៖ ក្តាមឆាម្រេចខ្ចីស្រស់ៗ",
    },
    duration: "02:45",
    category: "Food & Drink",
    creator: "Sophea Meas",
    thumbnail: "/images/food-kep-crab.jpg",
    description: {
      en: "Step right up to the seaside grills in Kep for Cambodia's most iconic coastal dish.",
      cn: "走进白马海滨烤炉旁，品尝柬埔寨最具代表性的海岸美食。",
      kh: "ទស្សនាការចម្អិនម្ហូបសមុទ្រដ៏ល្បីបំផុតរបស់កម្ពុជានៅជាប់មាត់សមុទ្រកែប។",
    },
  },
  {
    id: "v3",
    title: {
      en: "Weaving Golden Silk on Hand-Carved Wooden Looms in Koh Dach",
      cn: "丝绸岛手工木织机：金丝流转的指尖工艺",
      kh: "ត្បាញសូត្រមាសលើកីឈើឆ្លាក់ដោយដៃនៅកោះដាច់",
    },
    duration: "05:12",
    category: "Culture & Traditional",
    creator: "Channary Sok",
    thumbnail: "/images/culture-silk.jpg",
    description: {
      en: "Listen to the rhythmic clatter of shuttles as master weavers craft intricate hol patterns.",
      cn: "聆听梭子清脆的撞击声，见证织布大师编织繁复的高棉传统图案。",
      kh: "ស្តាប់សំឡេងកីតម្បាញ ខណៈសិប្បករត្បាញលំនាំសូត្រហូលដ៏ប្រណីត។",
    },
  },
  {
    id: "v4",
    title: {
      en: "Floating Schools & Boatbuilders of Tonle Sap Lake",
      cn: "洞里萨湖的水上学校与造船匠",
      kh: "សាលារៀនបណ្តែតទឹក និងជាងទូកនៅបឹងទន្លេសាប",
    },
    duration: "06:30",
    category: "People & Stories",
    creator: "Dara Vann",
    thumbnail: "/images/people-tonle-sap.jpg",
    description: {
      en: "A portrait of resilience and community life along Cambodia's great inland sea.",
      cn: "记录柬埔寨内陆大湖上坚韧而温暖的社区生活。",
      kh: "រូបភាពនៃភាពធន់ និងជីវិតសហគមន៍នៅតាមបណ្តោយបឹងទន្លេសាប។",
    },
  },
  {
    id: "v5",
    title: {
      en: "Kampot River Sunrise & Condensed-Milk Iced Coffee",
      cn: "贡布河日出与一杯炼乳冰咖啡",
      kh: "ថ្ងៃរះមាត់ព្រែកកំពត និងកាហ្វេទឹកដោះគោខាប់",
    },
    duration: "03:05",
    category: "Food & Drink",
    creator: "Vichea Keo",
    thumbnail: "/images/hero-kampot.jpg",
    description: {
      en: "Exploring the riverside coffee decks that wake up Kampot from 6 AM.",
      cn: "早上六点走进贡布河畔的木栈道咖啡馆。",
      kh: "ស្វែងយល់ពីហាងកាហ្វេមាត់ព្រែកដែលបើកទ្វារតាំងពីម៉ោង ៦ ព្រឹក។",
    },
  },
  {
    id: "v6",
    title: {
      en: "Making Fresh Num Banh Chok Rice Noodles by Hand",
      cn: "手工制作清晨高棉鱼汤米粉全过程",
      kh: "ការធ្វើនំបញ្ចុកសរសៃស្រស់ដោយដៃនៅតាមភូមិ",
    },
    duration: "04:10",
    category: "Food & Drink",
    creator: "Sophea Meas",
    thumbnail: "/images/food-num-banh-chok.jpg",
    description: {
      en: "From stone-milled rice batter to steaming fragrant curry bowls in a village kitchen.",
      cn: "从石磨米浆到一碗热气腾腾的香茅鱼汤米粉。",
      kh: "ចាប់ពីការកិនម្សៅអង្ករដោយត្បាល់ថ្ម រហូតដល់ចាននំបញ្ចុកដ៏ឈ្ងុយឆ្ងាញ់។",
    },
  },
  {
    id: "v7",
    title: {
      en: "Inside a Traditional Khmer Shadow Puppet Workshop",
      cn: "走进传统高棉皮影戏工坊",
      kh: "ក្នុងរោងជាងស្បែកធំប្រពៃណីខ្មែរ",
    },
    duration: "05:40",
    category: "Culture & Traditional",
    creator: "Channary Sok",
    thumbnail: "/images/culture-angkor.jpg",
    description: {
      en: "Sbek Thom artisans carve intricate mythological scenes into cowhide for lantern-lit performances.",
      cn: "皮影艺人将神话故事雕刻在牛皮上，在灯影下演绎千年史诗。",
      kh: "សិប្បករស្បែកធំឆ្លាក់រឿងទេវកថាលើស្បែកគោសម្រាប់ការសម្តែងក្រោមពន្លឺភ្លើង។",
    },
  },
  {
    id: "v8",
    title: {
      en: "Harvesting Sea Salt in Kampot Under Golden Hour Skies",
      cn: "金色余晖下的贡布晒盐场收盐时刻",
      kh: "ការប្រមូលអំបិលសមុទ្រនៅកំពតក្រោមពន្លឺថ្ងៃលិច",
    },
    duration: "03:55",
    category: "People & Stories",
    creator: "Narin Heng",
    thumbnail: "/images/hero-kampot.jpg",
    description: {
      en: "How sun, sea water, and patient hand-raking produce Cambodia's mineral-rich salt crystals.",
      cn: "阳光、海水与耐心手工耙盐共同孕育出富含矿物质的贡布海盐。",
      kh: "របៀបដែលពន្លឺថ្ងៃ ទឹកសមុទ្រ និងការប្រមូលដោយដៃបង្កើតជាក្រាមអំបិលដ៏មានគុណភាព។",
    },
  },
];

export function getCategoryBySlug(slug: string): CategoryInfo {
  return CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[0];
}

export function getStoriesByCategory(slug: string): StoryItem[] {
  if (slug === "all-stories" || !slug) {
    return STORIES;
  }
  return STORIES.filter((s) => s.categorySlug === slug);
}

export function getStoryBySlug(slug: string): StoryItem {
  return STORIES.find((s) => s.slug === slug) ?? STORIES[0];
}

export function toTagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getAllTags(): string[] {
  const seen = new Set<string>();
  for (const story of STORIES) {
    for (const tag of story.tags) {
      seen.add(tag);
    }
  }
  return Array.from(seen);
}

export function getTagDisplayName(tagSlug: string): string {
  for (const story of STORIES) {
    for (const tag of story.tags) {
      if (toTagSlug(tag) === tagSlug) {
        return tag;
      }
    }
  }
  return tagSlug
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
}

export function getStoriesByTag(tagSlug: string): StoryItem[] {
  const matched = STORIES.filter((s) =>
    s.tags.some((t) => toTagSlug(t) === tagSlug)
  );
  if (matched.length > 0) {
    return matched;
  }
  return STORIES;
}

export function toCreatorSlug(name: string): string {
  return toTagSlug(name);
}

export function getAllCreators(): string[] {
  const seen = new Set<string>();
  for (const story of STORIES) {
    seen.add(story.author);
  }
  for (const video of VIDEOS) {
    seen.add(video.creator);
  }
  return Array.from(seen);
}

export function getCreatorDisplayName(creatorSlug: string): string {
  for (const story of STORIES) {
    if (toCreatorSlug(story.author) === creatorSlug) {
      return story.author;
    }
  }
  for (const video of VIDEOS) {
    if (toCreatorSlug(video.creator) === creatorSlug) {
      return video.creator;
    }
  }
  return creatorSlug
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
}

export function getStoriesByCreator(creatorSlug: string): StoryItem[] {
  const matched = STORIES.filter(
    (s) => toCreatorSlug(s.author) === creatorSlug
  );
  if (matched.length > 0) {
    return matched;
  }
  return STORIES;
}

export function toLocationSlug(name: string): string {
  return toTagSlug(name);
}

export function getAllLocations(): string[] {
  const seen = new Set<string>();
  for (const story of STORIES) {
    if (story.tags[0]) {
      seen.add(story.tags[0]);
    }
  }
  return Array.from(seen);
}

export function getLocationDisplayName(locationSlug: string): string {
  for (const story of STORIES) {
    const loc = story.tags[0];
    if (loc && toLocationSlug(loc) === locationSlug) {
      return loc;
    }
  }
  return getTagDisplayName(locationSlug);
}

export function getStoriesByLocation(locationSlug: string): StoryItem[] {
  const matched = STORIES.filter((s) =>
    s.tags.some((t) => toLocationSlug(t) === locationSlug)
  );
  if (matched.length > 0) {
    return matched;
  }
  return STORIES;
}
