export type ProductMapping = {
  en: string[];
  bn: string[];
  banglish: string[];
};

export const ALL_MAPPINGS: Record<string, ProductMapping> = {
  // ==================== FASHION & CLOTHING ====================
  choshma: {
    en: ["glasses", "sunglasses", "spectacles", "eyewear"],
    bn: ["চশমা", "সানগ্লাস"],
    banglish: ["choshma", "chosma", "sunglass"],
  },
  ghori: {
    en: ["watch", "clock", "smartwatch", "wall clock"],
    bn: ["ঘড়ি", "ঘড়ি", "স্মার্টওয়াচ", "দেয়াল ঘড়ি"],
    banglish: ["ghori", "ghuri", "watch"],
  },
  mobile: {
    en: ["mobile", "phone", "smartphone", "cellphone"],
    bn: ["মোবাইল", "ফোন", "স্মার্টফোন"],
    banglish: ["mobile", "mobail", "phon"],
  },
  juta: {
    en: ["shoes", "sneakers", "sandals", "footwear"],
    bn: ["জুতা", "জুতো", "স্যান্ডেল"],
    banglish: ["juta", "juto", "shoe"],
  },
  panjabi: {
    en: ["panjabi", "kurta", "mens ethnic wear"],
    bn: ["পাঞ্জাবি", "পাঞ্জাবী"],
    banglish: ["panjabi", "panzabi", "punjabi"],
  },
  sharee: {
    en: ["saree", "sharee", "sari"],
    bn: ["শাড়ি", "শাড়ী", "শাড়ি"],
    banglish: ["sharee", "saree", "sari"],
  },
  tshirt: {
    en: ["tshirt", "t-shirt", "tee", "graphic tee"],
    bn: ["টিশার্ট", "টি-শার্ট"],
    banglish: ["tshirt", "t-shirt"],
  },
  borkha: {
    en: ["burqa", "abaya", "borkha", "hijab dress"],
    bn: ["বোরকা", "বোরখা", "আবায়া", "আবায়া"],
    banglish: ["borkha", "borka", "burqa", "abaya"],
  },
  shirt: {
    en: ["shirt", "formal shirt", "casual shirt", "dress shirt"],
    bn: ["শার্ট", "ফরমাল শার্ট", "ক্যাজুয়াল শার্ট"],
    banglish: ["shirt", "shart", "formal shirt"],
  },
  pant: {
    en: ["pants", "trousers", "jeans", "chinos"],
    bn: ["প্যান্ট", "ট্রাউজার", "জিন্স"],
    banglish: ["pant", "pants", "jeans"],
  },
  jeans: {
    en: ["jeans", "denim pants", "denim"],
    bn: ["জিন্স", "ডেনিম"],
    banglish: ["jeans", "jins", "denim"],
  },
  dress: {
    en: ["dress", "women dress", "frock", "maxi dress"],
    bn: ["ড্রেস", "ফ্রক", "ম্যাক্সি"],
    banglish: ["dress", "frock", "maxi"],
  },
  three_piece: {
    en: ["three piece", "3 piece", "salwar kameez", "salwar suit"],
    bn: ["থ্রি পিস", "তিন পিস", "সালোয়ার কামিজ", "সালোয়ার কামিজ"],
    banglish: ["three piece", "3 piece", "salwar kameez"],
  },
  lehenga: {
    en: ["lehenga", "bridal lehenga", "party lehenga"],
    bn: ["লেহেঙ্গা", "ব্রাইডাল লেহেঙ্গা"],
    banglish: ["lehenga", "lehanga", "bridal lehenga"],
  },
  gown: {
    en: ["gown", "evening gown", "party gown", "bridal gown"],
    bn: ["গাউন", "পার্টি গাউন", "ব্রাইডাল গাউন"],
    banglish: ["gown", "party gown", "bridal gown"],
  },
  wedding_wear: {
    en: ["wedding dress", "bridal wear", "wedding outfit"],
    bn: ["বিয়ের পোশাক", "বিয়ের পোশাক", "ব্রাইডাল পোশাক"],
    banglish: ["biyer poshak", "bridal dress", "wedding dress"],
  },
  kids_clothing: {
    en: ["kids clothes", "baby clothes", "children clothing"],
    bn: ["বাচ্চাদের পোশাক", "শিশুদের জামা", "বেবি ড্রেস"],
    banglish: ["bacchader poshak", "baby dress", "kids dress"],
  },
  school_uniform: {
    en: ["school uniform", "school dress", "school shirt"],
    bn: ["স্কুল ইউনিফর্ম", "স্কুল ড্রেস", "স্কুলের পোশাক"],
    banglish: ["school uniform", "school dress"],
  },
  underwear: {
    en: ["underwear", "under garments", "innerwear"],
    bn: ["অন্তর্বাস", "ইনারওয়্যার", "ইনারওয়্যার"],
    banglish: ["underwear", "innerwear"],
  },
  socks: {
    en: ["socks", "ankle socks", "formal socks"],
    bn: ["মোজা", "সক্স"],
    banglish: ["moja", "socks", "moza"],
  },
  jacket: {
    en: ["jacket", "coat", "blazer", "hoodie"],
    bn: ["জ্যাকেট", "কোট", "ব্লেজার", "হুডি"],
    banglish: ["jacket", "coat", "blazer", "hoodie"],
  },
  sweater: {
    en: ["sweater", "cardigan", "pullover"],
    bn: ["সোয়েটার", "সোয়েটার", "কার্ডিগান"],
    banglish: ["sweater", "sweater", "cardigan"],
  },
  fabric: {
    en: ["fabric", "cloth", "textile", "dress material"],
    bn: ["কাপড়", "কাপড়", "থান কাপড়", "থান কাপড়"],
    banglish: ["kapor", "kapor", "fabric", "thaan kapor"],
  },

  // ==================== FASHION ACCESSORIES ====================
  bag: {
    en: ["bag", "handbag", "backpack", "shoulder bag"],
    bn: ["ব্যাগ", "হ্যান্ডব্যাগ", "ব্যাকপ্যাক"],
    banglish: ["bag", "handbag", "backpack"],
  },
  wallet: {
    en: ["wallet", "purse", "card holder"],
    bn: ["মানিব্যাগ", "পার্স", "কার্ড হোল্ডার"],
    banglish: ["manibag", "wallet", "purse"],
  },
  belt: {
    en: ["belt", "leather belt", "waist belt"],
    bn: ["বেল্ট", "চামড়ার বেল্ট", "চামড়ার বেল্ট"],
    banglish: ["belt", "leather belt"],
  },
  tie: {
    en: ["tie", "necktie", "bow tie"],
    bn: ["টাই", "নেকটাই"],
    banglish: ["tie", "necktie"],
  },
  cap: {
    en: ["cap", "hat", "baseball cap"],
    bn: ["ক্যাপ", "টুপি", "হ্যাট"],
    banglish: ["cap", "tupi", "topi"],
  },
  hijab: {
    en: ["hijab", "headscarf", "scarf"],
    bn: ["হিজাব", "হেডস্কার্ফ", "স্কার্ফ"],
    banglish: ["hijab", "hijab scarf", "scarf"],
  },
  jewellery: {
    en: ["jewelry", "jewellery", "necklace", "earrings"],
    bn: ["গয়না", "গয়না", "জুয়েলারি", "কানের দুল"],
    banglish: ["goyna", "jewellery", "earrings"],
  },
  ring: {
    en: ["ring", "finger ring", "engagement ring"],
    bn: ["আংটি", "আংটী"],
    banglish: ["angti", "ring"],
  },
  bracelet: {
    en: ["bracelet", "bangle", "wristband"],
    bn: ["ব্রেসলেট", "চুড়ি", "চুড়ি"],
    banglish: ["bracelet", "churi"],
  },
  necklace: {
    en: ["necklace", "pendant", "chain"],
    bn: ["নেকলেস", "লকেট", "চেইন"],
    banglish: ["necklace", "locket", "chain"],
  },
  hair_accessories: {
    en: ["hair clip", "hair band", "hair pin", "scrunchie"],
    bn: ["হেয়ার ক্লিপ", "হেয়ার ক্লিপ", "চুলের ব্যান্ড", "চুলের পিন"],
    banglish: ["hair clip", "hair band", "chuler pin"],
  },

  // ==================== ELECTRONICS ====================
  laptop: {
    en: ["laptop", "notebook", "notebook computer"],
    bn: ["ল্যাপটপ", "নোটবুক"],
    banglish: ["laptop", "leptop"],
  },
  computer: {
    en: ["computer", "desktop pc", "personal computer"],
    bn: ["কম্পিউটার", "ডেস্কটপ"],
    banglish: ["computer", "desktop"],
  },
  monitor: {
    en: ["monitor", "computer monitor", "display"],
    bn: ["মনিটর", "কম্পিউটার ডিসপ্লে"],
    banglish: ["monitor", "display"],
  },
  keyboard: {
    en: ["keyboard", "mechanical keyboard", "wireless keyboard"],
    bn: ["কীবোর্ড", "কিবোর্ড"],
    banglish: ["keyboard", "kibord"],
  },
  mouse: {
    en: ["mouse", "computer mouse", "wireless mouse"],
    bn: ["মাউস", "কম্পিউটার মাউস"],
    banglish: ["mouse", "maus"],
  },
  tablet: {
    en: ["tablet", "ipad", "android tablet"],
    bn: ["ট্যাবলেট", "আইপ্যাড"],
    banglish: ["tablet", "tab"],
  },
  charger: {
    en: ["charger", "mobile charger", "fast charger"],
    bn: ["চার্জার", "মোবাইল চার্জার"],
    banglish: ["charger", "charjar"],
  },
  power_bank: {
    en: ["power bank", "portable charger"],
    bn: ["পাওয়ার ব্যাংক", "পাওয়ার ব্যাংক"],
    banglish: ["power bank", "powerbank"],
  },
  headphones: {
    en: ["headphones", "headset", "earphones", "earbuds"],
    bn: ["হেডফোন", "হেডসেট", "ইয়ারফোন", "ইয়ারফোন"],
    banglish: ["headphone", "earphone", "earbuds"],
  },
  speaker: {
    en: ["speaker", "bluetooth speaker", "sound system"],
    bn: ["স্পিকার", "ব্লুটুথ স্পিকার", "সাউন্ড সিস্টেম"],
    banglish: ["speaker", "sound box"],
  },
  microphone: {
    en: ["microphone", "mic", "wireless microphone"],
    bn: ["মাইক্রোফোন", "মাইক"],
    banglish: ["microphone", "mic", "maik"],
  },
  camera: {
    en: ["camera", "digital camera", "dslr", "mirrorless camera"],
    bn: ["ক্যামেরা", "ডিএসএলআর"],
    banglish: ["camera", "kamera", "dslr"],
  },
  cctv: {
    en: ["cctv", "security camera", "surveillance camera"],
    bn: ["সিসিটিভি", "সিকিউরিটি ক্যামেরা"],
    banglish: ["cctv", "security camera"],
  },
  router: {
    en: ["router", "wifi router", "modem"],
    bn: ["রাউটার", "ওয়াইফাই রাউটার", "ওয়াইফাই রাউটার", "মডেম"],
    banglish: ["router", "wifi router", "modem"],
  },
  projector: {
    en: ["projector", "mini projector", "home theater projector"],
    bn: ["প্রজেক্টর", "মিনি প্রজেক্টর"],
    banglish: ["projector", "mini projector"],
  },
  smartwatch: {
    en: ["smartwatch", "fitness watch", "smart band"],
    bn: ["স্মার্টওয়াচ", "স্মার্ট ব্যান্ড"],
    banglish: ["smartwatch", "smart watch"],
  },
  television: {
    en: ["tv", "television", "smart tv", "android tv"],
    bn: ["টিভি", "টেলিভিশন", "স্মার্ট টিভি"],
    banglish: ["tv", "television", "smart tv"],
  },
  gaming: {
    en: ["gaming console", "game controller", "playstation", "xbox"],
    bn: ["গেমিং কনসোল", "গেম কন্ট্রোলার", "প্লেস্টেশন"],
    banglish: ["gaming", "playstation", "xbox"],
  },
  streaming_gear: {
    en: ["webcam", "capture card", "streaming microphone", "ring light"],
    bn: ["ওয়েবক্যাম", "ওয়েবক্যাম", "ক্যাপচার কার্ড", "রিং লাইট"],
    banglish: ["webcam", "capture card", "ring light"],
  },
  phone_cover: {
    en: ["phone case", "mobile cover", "phone cover", "screen protector"],
    bn: ["মোবাইল কভার", "ফোন কভার", "স্ক্রিন প্রটেক্টর"],
    banglish: ["mobile cover", "phone cover", "mobile back cover"],
  },
  electronics_accessories: {
    en: ["usb cable", "hdmi cable", "adapter", "memory card", "pendrive"],
    bn: ["ইউএসবি কেবল", "এইচডিএমআই কেবল", "অ্যাডাপ্টার", "মেমোরি কার্ড", "পেনড্রাইভ"],
    banglish: ["usb cable", "hdmi cable", "pendrive", "memory card"],
  },

  // ==================== HOME APPLIANCES ====================
  fan: {
    en: ["fan", "table fan", "ceiling fan", "stand fan"],
    bn: ["ফ্যান", "পাখা", "সিলিং ফ্যান"],
    banglish: ["fan", "pakha", "ceiling fan"],
  },
  refrigerator: {
    en: ["refrigerator", "fridge", "deep freezer"],
    bn: ["ফ্রিজ", "রেফ্রিজারেটর", "ডিপ ফ্রিজ"],
    banglish: ["fridge", "freezer"],
  },
  washing_machine: {
    en: ["washing machine", "washer", "laundry machine"],
    bn: ["ওয়াশিং মেশিন", "ওয়াশিং মেশিন"],
    banglish: ["washing machine", "washer"],
  },
  air_conditioner: {
    en: ["air conditioner", "ac", "split ac"],
    bn: ["এয়ার কন্ডিশনার", "এয়ার কন্ডিশনার", "এসি"],
    banglish: ["ac", "air conditioner", "esi"],
  },
  television_accessories: {
    en: ["tv stand", "tv remote", "wall mount"],
    bn: ["টিভি স্ট্যান্ড", "টিভি রিমোট", "ওয়াল মাউন্ট"],
    banglish: ["tv stand", "tv remote"],
  },
  blender: {
    en: ["blender", "mixer grinder", "juicer"],
    bn: ["ব্লেন্ডার", "মিক্সার", "জুসার"],
    banglish: ["blender", "mixer", "juicer"],
  },
  rice_cooker: {
    en: ["rice cooker", "electric cooker", "pressure cooker"],
    bn: ["রাইস কুকার", "ইলেকট্রিক কুকার", "প্রেশার কুকার"],
    banglish: ["rice cooker", "pressure cooker"],
  },
  microwave: {
    en: ["microwave oven", "oven", "electric oven"],
    bn: ["মাইক্রোওয়েভ", "মাইক্রোওয়েভ", "ওভেন"],
    banglish: ["microwave", "oven"],
  },
  water_heater: {
    en: ["water heater", "geyser", "instant water heater"],
    bn: ["গিজার", "ওয়াটার হিটার", "ওয়াটার হিটার"],
    banglish: ["geyser", "water heater"],
  },
  iron: {
    en: ["iron", "steam iron", "clothes iron"],
    bn: ["ইস্ত্রি", "আয়রন", "আয়রন"],
    banglish: ["istri", "iron"],
  },
  vacuum_cleaner: {
    en: ["vacuum cleaner", "robot vacuum", "handheld vacuum"],
    bn: ["ভ্যাকুয়াম ক্লিনার", "ভ্যাকুয়াম ক্লিনার"],
    banglish: ["vacuum cleaner", "vacuum"],
  },
  water_purifier: {
    en: ["water purifier", "water filter", "ro purifier"],
    bn: ["পানির ফিল্টার", "ওয়াটার পিউরিফায়ার", "ওয়াটার পিউরিফায়ার"],
    banglish: ["water filter", "pani filter"],
  },
  mosquito_control: {
    en: ["mosquito killer", "mosquito racket", "mosquito lamp"],
    bn: ["মশা মারার ব্যাট", "মশার ব্যাট", "মশা নিধন যন্ত্র"],
    banglish: ["moshar bat", "mosha marar bat"],
  },

  // ==================== GROCERY & FOOD ====================
  rice: {
    en: ["rice", "miniket rice", "chinigura rice", "basmati rice"],
    bn: ["চাল", "মিনিকেট চাল", "চিনিগুঁড়া চাল", "বাসমতি চাল"],
    banglish: ["chal", "miniket chal", "basmati chal"],
  },
  oil: {
    en: ["cooking oil", "soybean oil", "mustard oil", "olive oil"],
    bn: ["তেল", "সয়াবিন তেল", "সরিষার তেল", "অলিভ অয়েল"],
    banglish: ["tel", "soyabin tel", "sorishar tel"],
  },
  flour: {
    en: ["flour", "atta", "maida", "whole wheat flour"],
    bn: ["আটা", "ময়দা", "ময়দা"],
    banglish: ["atta", "moida", "maida"],
  },
  lentils: {
    en: ["lentils", "dal", "masoor dal", "moong dal"],
    bn: ["ডাল", "মসুর ডাল", "মুগ ডাল"],
    banglish: ["dal", "mosur dal", "mug dal"],
  },
  spices: {
    en: ["spices", "turmeric powder", "chili powder", "cumin powder"],
    bn: ["মসলা", "হলুদ গুঁড়া", "মরিচের গুঁড়া", "জিরা গুঁড়া"],
    banglish: ["moshla", "holud gura", "morich gura"],
  },
  salt: {
    en: ["salt", "iodized salt", "sea salt"],
    bn: ["লবণ", "আয়োডিনযুক্ত লবণ", "আয়োডিনযুক্ত লবণ"],
    banglish: ["lobon", "nun", "salt"],
  },
  sugar: {
    en: ["sugar", "brown sugar", "cane sugar"],
    bn: ["চিনি", "লাল চিনি"],
    banglish: ["chini", "sugar"],
  },
  tea: {
    en: ["tea", "black tea", "green tea", "tea bags"],
    bn: ["চা", "কালো চা", "গ্রিন টি"],
    banglish: ["cha", "green tea"],
  },
  coffee: {
    en: ["coffee", "instant coffee", "ground coffee"],
    bn: ["কফি", "ইনস্ট্যান্ট কফি"],
    banglish: ["coffee", "kofi"],
  },
  milk: {
    en: ["milk", "powder milk", "condensed milk", "dairy milk"],
    bn: ["দুধ", "গুঁড়া দুধ", "কনডেন্সড মিল্ক"],
    banglish: ["dudh", "gura dudh", "milk"],
  },
  snacks: {
    en: ["snacks", "chips", "biscuits", "crackers"],
    bn: ["স্ন্যাকস", "চিপস", "বিস্কুট"],
    banglish: ["chips", "biscuit", "snacks"],
  },
  noodles: {
    en: ["noodles", "instant noodles", "pasta", "macaroni"],
    bn: ["নুডলস", "ইনস্ট্যান্ট নুডলস", "পাস্তা"],
    banglish: ["noodles", "pasta"],
  },
  honey: {
    en: ["honey", "pure honey", "organic honey"],
    bn: ["মধু", "খাঁটি মধু"],
    banglish: ["modhu", "khati modhu"],
  },
  dates: {
    en: ["dates", "date fruit", "ajwa dates", "medjool dates"],
    bn: ["খেজুর", "আজওয়া খেজুর", "আজওয়া খেজুর"],
    banglish: ["khejur", "ajwa khejur"],
  },
  pickles: {
    en: ["pickle", "mango pickle", "olive pickle", "mixed pickle"],
    bn: ["আচার", "আমের আচার", "জলপাই আচার"],
    banglish: ["achar", "amer achar", "jolpai achar"],
  },
  pitha: {
    en: ["pitha", "traditional rice cake", "bhapa pitha", "chitoy pitha"],
    bn: ["পিঠা", "ভাপা পিঠা", "চিতই পিঠা"],
    banglish: ["pitha", "vapa pitha", "chitoy pitha"],
  },
  sweets: {
    en: ["sweets", "mishti", "rasgulla", "sandesh"],
    bn: ["মিষ্টি", "রসগোল্লা", "সন্দেশ"],
    banglish: ["mishti", "rosogolla", "shondesh"],
  },
  frozen_food: {
    en: ["frozen food", "frozen paratha", "frozen snacks", "frozen chicken"],
    bn: ["ফ্রোজেন ফুড", "ফ্রোজেন পরোটা", "হিমায়িত খাবার"],
    banglish: ["frozen food", "frozen porota"],
  },
  bakery: {
    en: ["bakery", "bread", "cake", "pastry", "croissant"],
    bn: ["বেকারি", "পাউরুটি", "কেক", "পেস্ট্রি"],
    banglish: ["bakery", "pauruti", "cake"],
  },
  fish: {
    en: ["fish", "fresh fish", "hilsa", "rui fish", "katla fish"],
    bn: ["মাছ", "ইলিশ", "রুই মাছ", "কাতলা মাছ"],
    banglish: ["mach", "ilish", "rui mach"],
  },
  meat: {
    en: ["meat", "beef", "mutton", "chicken", "lamb"],
    bn: ["মাংস", "গরুর মাংস", "খাসির মাংস", "মুরগি"],
    banglish: ["mangsho", "gorur mangsho", "murgi"],
  },
  fruits: {
    en: ["fruits", "mango", "banana", "apple", "orange", "grapes"],
    bn: ["ফল", "আম", "কলা", "আপেল", "কমলা", "আঙুর"],
    banglish: ["fol", "aam", "kola", "apel"],
  },
  vegetables: {
    en: ["vegetables", "potato", "onion", "tomato", "eggplant"],
    bn: ["সবজি", "আলু", "পেঁয়াজ", "পেঁয়াজ", "টমেটো", "বেগুন"],
    banglish: ["shobji", "alu", "peyaj", "tomato"],
  },

  // ==================== BEAUTY & PERSONAL CARE ====================
  skincare: {
    en: ["skincare", "face wash", "moisturizer", "serum", "sunscreen"],
    bn: ["স্কিনকেয়ার", "ফেসওয়াশ", "ময়েশ্চারাইজার", "সানস্ক্রিন"],
    banglish: ["skincare", "face wash", "moisturizer"],
  },
  makeup: {
    en: ["makeup", "foundation", "concealer", "lipstick", "blush"],
    bn: ["মেকআপ", "ফাউন্ডেশন", "কনসিলার", "লিপস্টিক"],
    banglish: ["makeup", "lipstick", "foundation"],
  },
  perfume: {
    en: ["perfume", "fragrance", "body spray", "deodorant"],
    bn: ["পারফিউম", "সুগন্ধি", "বডি স্প্রে", "ডিওডোরেন্ট"],
    banglish: ["perfume", "sugondhi", "body spray"],
  },
  shampoo: {
    en: ["shampoo", "conditioner", "hair wash"],
    bn: ["শ্যাম্পু", "কন্ডিশনার"],
    banglish: ["shampoo", "conditioner"],
  },
  hair_oil: {
    en: ["hair oil", "coconut oil", "hair serum"],
    bn: ["চুলের তেল", "নারকেল তেল", "হেয়ার সিরাম"],
    banglish: ["chuler tel", "narikel tel", "hair oil"],
  },
  soap: {
    en: ["soap", "body wash", "hand wash"],
    bn: ["সাবান", "বডি ওয়াশ", "হ্যান্ড ওয়াশ"],
    banglish: ["saban", "body wash", "hand wash"],
  },
  dental_care: {
    en: ["toothpaste", "toothbrush", "mouthwash", "dental floss"],
    bn: ["টুথপেস্ট", "টুথব্রাশ", "মাউথওয়াশ"],
    banglish: ["toothpaste", "toothbrush"],
  },
  nail_care: {
    en: ["nail polish", "nail cutter", "nail art", "nail remover"],
    bn: ["নেইল পলিশ", "নখ কাটার", "নেইল আর্ট"],
    banglish: ["nail polish", "nokh katar"],
  },
  beauty_tools: {
    en: ["makeup brush", "beauty blender", "eyelash curler", "face roller"],
    bn: ["মেকআপ ব্রাশ", "বিউটি ব্লেন্ডার", "ফেস রোলার"],
    banglish: ["makeup brush", "beauty blender", "face roller"],
  },
  mens_grooming: {
    en: ["beard trimmer", "shaver", "razor", "shaving cream"],
    bn: ["দাড়ি ট্রিমার", "দাড়ি ট্রিমার", "শেভার", "রেজর"],
    banglish: ["dari trimmer", "shaver", "razor"],
  },
  body_care: {
    en: ["body lotion", "body scrub", "hand cream", "foot cream"],
    bn: ["বডি লোশন", "বডি স্ক্রাব", "হ্যান্ড ক্রিম"],
    banglish: ["body lotion", "body scrub"],
  },

  // ==================== HOME, FURNITURE & KITCHEN ====================
  furniture: {
    en: ["furniture", "table", "chair", "desk", "cabinet"],
    bn: ["ফার্নিচার", "টেবিল", "চেয়ার", "চেয়ার", "ক্যাবিনেট"],
    banglish: ["furniture", "table", "chair"],
  },
  bed: {
    en: ["bed", "bed frame", "double bed", "single bed"],
    bn: ["খাট", "বিছানা", "বেড"],
    banglish: ["khat", "bichana", "bed"],
  },
  mattress: {
    en: ["mattress", "foam mattress", "bed mattress"],
    bn: ["ম্যাট্রেস", "তোশক", "গদি"],
    banglish: ["mattress", "toshok", "godi"],
  },
  sofa: {
    en: ["sofa", "couch", "sectional sofa", "sofa set"],
    bn: ["সোফা", "সোফা সেট"],
    banglish: ["sofa", "sofa set"],
  },
  storage: {
    en: ["storage box", "organizer", "drawer organizer", "wardrobe"],
    bn: ["স্টোরেজ বক্স", "অর্গানাইজার", "আলমারি"],
    banglish: ["storage box", "organizer", "almari"],
  },
  sofa_cover: {
    en: ["sofa cover", "couch cover", "sofa protector"],
    bn: ["সোফা কভার", "সোফার কভার"],
    banglish: ["sofa cover", "sofar cover"],
  },
  rug: {
    en: ["rug", "carpet", "floor mat", "doormat"],
    bn: ["কার্পেট", "পাপোশ", "ফ্লোর ম্যাট"],
    banglish: ["carpet", "paposh", "floor mat"],
  },
  curtains: {
    en: ["curtains", "window curtains", "blackout curtains"],
    bn: ["পর্দা", "জানালার পর্দা"],
    banglish: ["porda", "janalar porda"],
  },
  bedsheet: {
    en: ["bedsheet", "bed sheet", "pillow cover", "comforter"],
    bn: ["বেডশিট", "চাদর", "বালিশের কভার", "কমফোর্টার"],
    banglish: ["bedsheet", "chador", "balisher cover"],
  },
  lighting: {
    en: ["light", "led bulb", "lamp", "table lamp", "chandelier"],
    bn: ["লাইট", "এলইডি বাল্ব", "ল্যাম্প", "ঝাড়বাতি"],
    banglish: ["light", "bulb", "lamp"],
  },
  kitchenware: {
    en: ["kitchenware", "cooking utensils", "spatula", "ladle"],
    bn: ["রান্নাঘরের সরঞ্জাম", "খুন্তি", "হাতা"],
    banglish: ["kitchenware", "khunti", "hata"],
  },
  cookware: {
    en: ["cookware", "frying pan", "pot", "wok", "saucepan"],
    bn: ["কুকওয়্যার", "ফ্রাইং প্যান", "হাঁড়ি", "কড়াই"],
    banglish: ["frying pan", "hari", "korai"],
  },
  dinnerware: {
    en: ["dinner set", "plate", "bowl", "cup", "mug"],
    bn: ["ডিনার সেট", "প্লেট", "বাটি", "কাপ", "মগ"],
    banglish: ["dinner set", "plate", "bati", "mug"],
  },
  water_bottle: {
    en: ["water bottle", "thermos", "flask", "travel mug"],
    bn: ["পানির বোতল", "থার্মোস", "ফ্লাস্ক"],
    banglish: ["panir botol", "thermos", "flask"],
  },
  bathroom_fittings: {
    en: ["shower", "faucet", "tap", "toilet seat", "bathroom accessories"],
    bn: ["শাওয়ার", "কল", "ট্যাপ", "বাথরুমের সরঞ্জাম"],
    banglish: ["shower", "tap", "bathroom fittings"],
  },
  cleaning: {
    en: ["cleaning supplies", "floor cleaner", "detergent", "mop", "broom"],
    bn: ["পরিষ্কারের সামগ্রী", "ফ্লোর ক্লিনার", "ডিটারজেন্ট", "মপ", "ঝাড়ু"],
    banglish: ["cleaning supplies", "detergent", "jharu"],
  },
  home_decor: {
    en: ["home decor", "wall art", "showpiece", "vase", "photo frame"],
    bn: ["হোম ডেকর", "ওয়াল আর্ট", "শোপিস", "ফুলদানি", "ফটো ফ্রেম"],
    banglish: ["home decor", "showpiece", "fuldani"],
  },

  // ==================== BABY, KIDS & TOYS ====================
  baby_care: {
    en: ["baby care", "baby lotion", "baby shampoo", "baby wipes"],
    bn: ["বেবি কেয়ার", "শিশুর লোশন", "বেবি শ্যাম্পু", "বেবি ওয়াইপস"],
    banglish: ["baby care", "baby lotion", "baby wipes"],
  },
  diaper: {
    en: ["diaper", "baby diaper", "nappy", "adult diaper"],
    bn: ["ডায়াপার", "ডায়াপার", "বেবি ডায়াপার"],
    banglish: ["diaper", "nappy"],
  },
  baby_feeding: {
    en: ["feeding bottle", "baby bottle", "sippy cup", "breast pump"],
    bn: ["ফিডিং বোতল", "বেবি বোতল", "সিপি কাপ"],
    banglish: ["feeding bottle", "baby bottle"],
  },
  stroller: {
    en: ["baby stroller", "pram", "pushchair"],
    bn: ["বেবি স্ট্রলার", "শিশুর গাড়ি", "শিশুর গাড়ি"],
    banglish: ["baby stroller", "baby gari"],
  },
  baby_furniture: {
    en: ["baby cot", "crib", "baby bed", "high chair"],
    bn: ["বেবি কট", "শিশুর খাট", "বেবি বেড", "হাই চেয়ার"],
    banglish: ["baby cot", "shishur khat"],
  },
  toys: {
    en: ["toys", "toy car", "doll", "building blocks", "puzzle"],
    bn: ["খেলনা", "খেলনা গাড়ি", "পুতুল", "পাজল"],
    banglish: ["khelna", "putul", "toy car"],
  },
  educational_toys: {
    en: ["educational toys", "learning toys", "alphabet blocks"],
    bn: ["শিক্ষামূলক খেলনা", "লার্নিং টয়"],
    banglish: ["learning toys", "educational toys"],
  },
  school_supplies: {
    en: ["school supplies", "school bag", "lunch box", "pencil case"],
    bn: ["স্কুলের জিনিস", "স্কুল ব্যাগ", "লাঞ্চ বক্স", "পেন্সিল বক্স"],
    banglish: ["school bag", "lunch box"],
  },

  // ==================== STATIONERY & OFFICE ====================
  stationery: {
    en: ["stationery", "pen", "pencil", "notebook", "eraser"],
    bn: ["স্টেশনারি", "কলম", "পেন্সিল", "খাতা", "রাবার"],
    banglish: ["stationery", "kolom", "khata", "pencil"],
  },
  books: {
    en: ["books", "novel", "textbook", "story book", "islamic book"],
    bn: ["বই", "উপন্যাস", "পাঠ্যবই", "গল্পের বই"],
    banglish: ["boi", "uponnash", "golper boi"],
  },
  office_supplies: {
    en: ["office supplies", "printer paper", "file folder", "stapler"],
    bn: ["অফিস সরঞ্জাম", "প্রিন্টার পেপার", "ফাইল", "স্ট্যাপলার"],
    banglish: ["office supplies", "file folder"],
  },
  printer: {
    en: ["printer", "inkjet printer", "laser printer", "scanner"],
    bn: ["প্রিন্টার", "স্ক্যানার"],
    banglish: ["printer", "scanner"],
  },

  // ==================== SPORTS & OUTDOOR ====================
  sports: {
    en: ["sports equipment", "football", "cricket bat", "basketball"],
    bn: ["খেলাধুলার সরঞ্জাম", "ফুটবল", "ক্রিকেট ব্যাট", "বাস্কেটবল"],
    banglish: ["football", "cricket bat", "sports"],
  },
  cricket: {
    en: ["cricket bat", "cricket ball", "wicket", "cricket kit"],
    bn: ["ক্রিকেট ব্যাট", "ক্রিকেট বল", "উইকেট"],
    banglish: ["cricket bat", "cricket ball"],
  },
  football: {
    en: ["football", "soccer ball", "football boots", "goalkeeper gloves"],
    bn: ["ফুটবল", "ফুটবল বুট", "গোলকিপার গ্লাভস"],
    banglish: ["football", "futbol"],
  },
  fitness: {
    en: ["dumbbell", "yoga mat", "resistance band", "exercise equipment"],
    bn: ["ডাম্বেল", "যোগা ম্যাট", "রেজিস্ট্যান্স ব্যান্ড"],
    banglish: ["dumbbell", "yoga mat", "gym equipment"],
  },
  bicycle: {
    en: ["bicycle", "bike", "mountain bike", "cycle accessories"],
    bn: ["সাইকেল", "বাইসাইকেল"],
    banglish: ["cycle", "saikel", "bicycle"],
  },
  camping: {
    en: ["camping gear", "tent", "sleeping bag", "camping light"],
    bn: ["ক্যাম্পিং সরঞ্জাম", "তাঁবু", "স্লিপিং ব্যাগ"],
    banglish: ["camping", "tambu", "sleeping bag"],
  },
  fishing: {
    en: ["fishing rod", "fishing reel", "fishing line", "fishing gear"],
    bn: ["মাছ ধরার ছিপ", "ফিশিং রড", "মাছ ধরার সরঞ্জাম"],
    banglish: ["mach dhorar chip", "fishing rod"],
  },

  // ==================== AUTOMOTIVE & MOTORCYCLE ====================
  motorcycle: {
    en: ["motorcycle", "motorbike", "bike parts", "motorcycle accessories"],
    bn: ["মোটরসাইকেল", "মোটরবাইক", "বাইকের যন্ত্রাংশ"],
    banglish: ["motorcycle", "motorbike", "bike"],
  },
  helmet: {
    en: ["helmet", "motorcycle helmet", "bicycle helmet"],
    bn: ["হেলমেট", "মোটরসাইকেল হেলমেট"],
    banglish: ["helmet", "helmat"],
  },
  car_accessories: {
    en: ["car accessories", "car charger", "car phone holder", "dash cam"],
    bn: ["গাড়ির সরঞ্জাম", "গাড়ির সরঞ্জাম", "কার চার্জার", "ড্যাশ ক্যাম"],
    banglish: ["car accessories", "car charger", "gari accessories"],
  },
  car_care: {
    en: ["car shampoo", "car wax", "car polish", "tire cleaner"],
    bn: ["কার শ্যাম্পু", "কার ওয়াক্স", "টায়ার ক্লিনার"],
    banglish: ["car shampoo", "car wax"],
  },
  vehicle_parts: {
    en: ["vehicle parts", "brake pads", "spark plug", "engine oil", "air filter"],
    bn: ["গাড়ির যন্ত্রাংশ", "ব্রেক প্যাড", "স্পার্ক প্লাগ", "ইঞ্জিন অয়েল"],
    banglish: ["gari parts", "engine oil", "brake pad"],
  },
  motorcycle_gear: {
    en: ["riding jacket", "riding gloves", "knee guards", "motorcycle boots"],
    bn: ["রাইডিং জ্যাকেট", "রাইডিং গ্লাভস", "নী গার্ড"],
    banglish: ["riding jacket", "riding gloves"],
  },

  // ==================== AGRICULTURE & GARDENING ====================
  agriculture: {
    en: ["agriculture tools", "farming equipment", "sprayer", "irrigation"],
    bn: ["কৃষি সরঞ্জাম", "চাষাবাদের যন্ত্র", "স্প্রেয়ার", "সেচ"],
    banglish: ["krishi soronjam", "farming equipment"],
  },
  seeds: {
    en: ["seeds", "vegetable seeds", "flower seeds", "fruit seeds"],
    bn: ["বীজ", "সবজির বীজ", "ফুলের বীজ", "ফলের বীজ"],
    banglish: ["bij", "shobjir bij", "fuler bij"],
  },
  fertilizer: {
    en: ["fertilizer", "organic fertilizer", "compost", "plant food"],
    bn: ["সার", "জৈব সার", "কম্পোস্ট"],
    banglish: ["sar", "jaibo sar", "compost"],
  },
  gardening: {
    en: ["gardening tools", "flower pot", "planter", "watering can"],
    bn: ["বাগানের সরঞ্জাম", "ফুলের টব", "প্ল্যান্টার", "পানি দেওয়ার ক্যান"],
    banglish: ["baganer soronjam", "fuler tob", "gardening"],
  },
  livestock: {
    en: ["livestock supplies", "poultry feed", "cattle feed", "animal feeder"],
    bn: ["গবাদিপশুর সরঞ্জাম", "পোল্ট্রি ফিড", "গরুর খাবার"],
    banglish: ["goru khabar", "poultry feed", "cattle feed"],
  },

  // ==================== HEALTH & WELLNESS ====================
  health: {
    en: ["health products", "first aid", "digital thermometer", "blood pressure monitor"],
    bn: ["স্বাস্থ্য পণ্য", "ফার্স্ট এইড", "ডিজিটাল থার্মোমিটার", "ব্লাড প্রেসার মেশিন"],
    banglish: ["health products", "first aid", "pressure machine"],
  },
  fitness_tracker: {
    en: ["fitness tracker", "activity tracker", "heart rate monitor"],
    bn: ["ফিটনেস ট্র্যাকার", "হার্ট রেট মনিটর"],
    banglish: ["fitness tracker", "heart rate monitor"],
  },
  personal_hygiene: {
    en: ["sanitary pads", "tissue", "wet wipes", "hand sanitizer"],
    bn: ["স্যানিটারি প্যাড", "টিস্যু", "ওয়েট ওয়াইপস", "হ্যান্ড স্যানিটাইজার"],
    banglish: ["sanitary pad", "tissue", "hand sanitizer"],
  },

  // ==================== PET SUPPLIES ====================
  pet_supplies: {
    en: ["pet supplies", "pet food", "pet toys", "pet shampoo"],
    bn: ["পোষা প্রাণীর পণ্য", "পোষা প্রাণীর খাবার", "পোষা প্রাণীর খেলনা"],
    banglish: ["pet food", "posha pranir khabar"],
  },
  cat_supplies: {
    en: ["cat food", "cat litter", "cat toy", "cat carrier"],
    bn: ["বিড়ালের খাবার", "বিড়ালের খাবার", "বিড়ালের লিটার"],
    banglish: ["biraler khabar", "cat food", "cat litter"],
  },
  dog_supplies: {
    en: ["dog food", "dog leash", "dog collar", "dog bed"],
    bn: ["কুকুরের খাবার", "কুকুরের বেল্ট", "কুকুরের বিছানা"],
    banglish: ["kukurer khabar", "dog food"],
  },
  aquarium: {
    en: ["aquarium", "fish tank", "aquarium filter", "fish food"],
    bn: ["অ্যাকুরিয়াম", "মাছের ট্যাংক", "মাছের খাবার"],
    banglish: ["aquarium", "fish tank", "machher khabar"],
  },

  // ==================== RELIGIOUS PRODUCTS ====================
  prayer_items: {
    en: ["prayer mat", "prayer beads", "tasbih", "prayer cap"],
    bn: ["জায়নামাজ", "জায়নামাজ", "তসবিহ", "টুপি"],
    banglish: ["jaynamaz", "tasbih", "tupi"],
  },
  islamic_products: {
    en: ["quran", "quran stand", "islamic books", "attars"],
    bn: ["কোরআন", "কুরআন", "কোরআন স্ট্যান্ড", "ইসলামিক বই", "আতর"],
    banglish: ["quran", "koran", "islamic boi", "ator"],
  },
  religious_gifts: {
    en: ["gift set", "islamic gift", "prayer gift set"],
    bn: ["উপহারের সেট", "ইসলামিক উপহার"],
    banglish: ["islamic gift", "gift set"],
  },

  // ==================== CONSTRUCTION & HARDWARE ====================
  hardware: {
    en: ["hardware", "screwdriver", "hammer", "pliers", "wrench"],
    bn: ["হার্ডওয়্যার", "স্ক্রু ড্রাইভার", "হাতুড়ি", "প্লায়ার্স", "রেঞ্চ"],
    banglish: ["hardware", "hammer", "screwdriver"],
  },
  electrical: {
    en: ["electrical supplies", "switch", "socket", "circuit breaker", "wire"],
    bn: ["ইলেকট্রিক সরঞ্জাম", "সুইচ", "সকেট", "সার্কিট ব্রেকার", "তার"],
    banglish: ["switch", "socket", "electric wire"],
  },
  plumbing: {
    en: ["plumbing supplies", "pipe", "pipe fitting", "water valve"],
    bn: ["প্লাম্বিং", "পাইপ", "পাইপ ফিটিং", "পানির ভালভ"],
    banglish: ["pipe", "plumbing", "pipe fitting"],
  },
  paint: {
    en: ["paint", "wall paint", "primer", "paint brush", "roller"],
    bn: ["রং", "দেয়ালের রং", "প্রাইমার", "রং করার ব্রাশ"],
    banglish: ["rong", "wall paint", "paint brush"],
  },
  safety_gear: {
    en: ["safety gloves", "safety goggles", "work boots", "hard hat"],
    bn: ["সেফটি গ্লাভস", "সেফটি গগলস", "সেফটি বুট"],
    banglish: ["safety gloves", "safety goggles"],
  },

  // ==================== TRAVEL & LIFESTYLE ====================
  travel: {
    en: ["travel accessories", "travel pillow", "luggage", "travel organizer"],
    bn: ["ভ্রমণের সরঞ্জাম", "ট্রাভেল পিলো", "লাগেজ"],
    banglish: ["travel accessories", "luggage"],
  },
  luggage: {
    en: ["suitcase", "travel bag", "trolley bag", "duffel bag"],
    bn: ["স্যুটকেস", "ট্রাভেল ব্যাগ", "ট্রলি ব্যাগ"],
    banglish: ["suitcase", "travel bag", "trolley bag"],
  },
  umbrella: {
    en: ["umbrella", "rain umbrella", "folding umbrella"],
    bn: ["ছাতা", "বৃষ্টির ছাতা"],
    banglish: ["chata", "bristir chata", "umbrella"],
  },
  gifts: {
    en: ["gift", "gift box", "gift hamper", "birthday gift"],
    bn: ["উপহার", "গিফট বক্স", "জন্মদিনের উপহার"],
    banglish: ["upohar", "gift box", "birthday gift"],
  },
  flowers: {
    en: ["flowers", "bouquet", "rose", "artificial flowers"],
    bn: ["ফুল", "ফুলের তোড়া", "ফুলের তোড়া", "গোলাপ"],
    banglish: ["ful", "golap", "flower bouquet"],
  },
  party_supplies: {
    en: ["party supplies", "balloons", "birthday decorations", "party hats"],
    bn: ["পার্টি সরঞ্জাম", "বেলুন", "জন্মদিনের সাজসজ্জা"],
    banglish: ["party supplies", "balloon", "birthday decoration"],
  },
  handicrafts: {
    en: ["handicrafts", "handmade products", "jute products", "wood crafts"],
    bn: ["হস্তশিল্প", "হাতে তৈরি পণ্য", "পাটের পণ্য"],
    banglish: ["hostoshilpo", "hate toiri", "jute products"],
  },

  // ==================== SOLAR & SMART HOME ====================
  solar: {
    en: ["solar panel", "solar light", "solar inverter", "solar accessories"],
    bn: ["সোলার প্যানেল", "সোলার লাইট", "সোলার ইনভার্টার"],
    banglish: ["solar panel", "solar light", "solar"],
  },
  smart_home: {
    en: ["smart home", "smart plug", "smart bulb", "smart switch"],
    bn: ["স্মার্ট হোম", "স্মার্ট প্লাগ", "স্মার্ট বাল্ব", "স্মার্ট সুইচ"],
    banglish: ["smart home", "smart plug", "smart bulb"],
  },
  batteries: {
    en: ["battery", "rechargeable battery", "ups battery", "power backup"],
    bn: ["ব্যাটারি", "রিচার্জেবল ব্যাটারি", "ইউপিএস ব্যাটারি"],
    banglish: ["battery", "rechargeable battery", "ups battery"],
  },
};
