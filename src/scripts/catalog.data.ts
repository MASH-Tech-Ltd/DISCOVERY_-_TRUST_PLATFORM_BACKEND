export interface IMasterProduct {
  slugKey: string;
  categorySlug: string;
  brand: string;
  titleEn: string;
  titleBn: string;
  price: number;
  originalPrice: number;
  images: string[];
  shortDescription: string;
  description: string;
  specifications: { group?: string; name: string; value: string }[];
  variants: { name: string; options: string[]; priceDifference?: number }[];
  tags: string[];
  searchTerms: {
    english: string[];
    bangla: string[];
    banglish: string[];
  };
}

export const MASTER_PRODUCTS: IMasterProduct[] = [
  // ==================== ELECTRONICS & SMART GADGETS ====================
  {
    slugKey: 'apple-iphone-15-pro-max',
    categorySlug: 'electronics-gadgets',
    brand: 'Apple',
    titleEn: 'Apple iPhone 15 Pro Max 256GB - Natural Titanium',
    titleBn: 'অ্যাপল আইফোন ১৫ প্রো ম্যাক্স ২৫৬জিবি - টাইটানিয়াম',
    price: 148500,
    originalPrice: 159900,
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Aerospace-grade titanium design, A17 Pro chip, 48MP main camera with 5x telephoto optical zoom, and Super Retina XDR display with ProMotion.',
    description: 'The Apple iPhone 15 Pro Max features a durable, lightweight aerospace-grade titanium design with textured matte-glass back. Powered by the revolutionary A17 Pro chip for next-generation mobile gaming performance and battery efficiency. Sourced from authorized retailers in Bangladesh with 1-year brand warranty.',
    specifications: [
      { group: 'Performance', name: 'Chipset', value: 'Apple A17 Pro (3nm architecture)' },
      { group: 'Display', name: 'Screen Size & Type', value: '6.7-inch Super Retina XDR OLED 120Hz' },
      { group: 'Camera System', name: 'Main Camera', value: '48MP Quad-Pixel + 12MP Ultra Wide + 12MP 5x Telephoto' },
      { group: 'Build & Battery', name: 'Frame Material', value: 'Grade 5 Titanium with Ceramic Shield front' },
    ],
    variants: [
      { name: 'Color', options: ['Natural Titanium', 'Blue Titanium', 'Black Titanium', 'White Titanium'], priceDifference: 0 },
      { name: 'Internal Storage', options: ['256GB', '512GB', '1TB'], priceDifference: 18000 },
    ],
    tags: ['apple', 'iphone', 'iphone 15 pro max', 'smartphone', 'phone', 'mobile', 'ios', '5g', 'flagship'],
    searchTerms: {
      english: ['phone', 'mobile', 'smartphone', 'iphone', 'apple phone', 'cellphone'],
      bangla: ['মোবাইল', 'ফোন', 'স্মার্টফোন', 'আইফোন', 'অ্যাপল ফোন'],
      banglish: ['phone', 'phon', 'mobile', 'mobail', 'smartphon', 'iphone'],
    },
  },
  {
    slugKey: 'samsung-galaxy-s24-ultra',
    categorySlug: 'electronics-gadgets',
    brand: 'Samsung',
    titleEn: 'Samsung Galaxy S24 Ultra 5G (12GB/256GB) - Titanium Gray',
    titleBn: 'স্যামসাং গ্যালাক্সি এস২৪ আল্ট্রা ৫জি (১২জিবি/২৫৬জিবি)',
    price: 139000,
    originalPrice: 149900,
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Galaxy AI integration, Snapdragon 8 Gen 3 for Galaxy, 200MP camera system, built-in S Pen, and flat titanium chassis.',
    description: 'Samsung Galaxy S24 Ultra ushers in the new era of Galaxy AI. Features a 6.8-inch Dynamic AMOLED 2X display protected by Corning Gorilla Armor, a 200MP camera with 100x Space Zoom, and all-day 5,000 mAh battery life. Direct verified retail inventory.',
    specifications: [
      { group: 'Hardware', name: 'Processor', value: 'Qualcomm Snapdragon 8 Gen 3 (4nm)' },
      { group: 'Display', name: 'Screen', value: '6.8-inch QHD+ Dynamic AMOLED 2X 1-120Hz' },
      { group: 'Optics', name: 'Camera', value: '200MP Main + 50MP 5x Zoom + 10MP 3x Zoom + 12MP Ultra Wide' },
      { group: 'Battery', name: 'Capacity & Speed', value: '5000 mAh with 45W Fast Wired Charging' },
    ],
    variants: [
      { name: 'Color', options: ['Titanium Gray', 'Titanium Black', 'Titanium Violet', 'Titanium Yellow'], priceDifference: 0 },
      { name: 'Storage', options: ['256GB', '512GB'], priceDifference: 14000 },
    ],
    tags: ['samsung', 'galaxy s24 ultra', 's24', 'smartphone', 'phone', 'mobile', 'android', '5g'],
    searchTerms: {
      english: ['phone', 'mobile', 'smartphone', 'samsung phone', 'galaxy'],
      bangla: ['মোবাইল', 'ফোন', 'স্মার্টফোন', 'স্যামসাং ফোন', 'গ্যালাক্সি'],
      banglish: ['phone', 'phon', 'mobile', 'mobail', 'smartphon', 'samsung'],
    },
  },
  {
    slugKey: 'xiaomi-redmi-note-13-pro',
    categorySlug: 'electronics-gadgets',
    brand: 'Xiaomi',
    titleEn: 'Xiaomi Redmi Note 13 Pro 4G (8GB/256GB) - Midnight Black',
    titleBn: 'শাওমি রেডমি নোট ১৩ প্রো (৮জিবি/২৫৬জিবি)',
    price: 29500,
    originalPrice: 32990,
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: '200MP ultra-clear camera with OIS, 120Hz FHD+ AMOLED display, 67W turbo charging, and MediaTek Helio G99-Ultra.',
    description: 'Redmi Note 13 Pro delivers flagship-level photography with its 200MP ultra-clear main camera and Optical Image Stabilization. The 120Hz AMOLED display provides smooth scrolling and rich vivid colors, backed by a robust 5000mAh battery.',
    specifications: [
      { group: 'Camera', name: 'Main Sensor', value: '200MP OIS + 8MP Ultra Wide + 2MP Macro' },
      { group: 'Display', name: 'Screen Tech', value: '6.67-inch 120Hz AMOLED, 1300 nits peak' },
      { group: 'Charging', name: 'Power', value: '67W Turbo Charger included in box' },
      { group: 'Memory', name: 'RAM / ROM', value: '8GB LPDDR4X / 256GB UFS 2.2' },
    ],
    variants: [
      { name: 'Color', options: ['Midnight Black', 'Forest Green', 'Lavender Purple'], priceDifference: 0 },
    ],
    tags: ['xiaomi', 'redmi', 'redmi note 13 pro', 'smartphone', 'phone', 'mobile', 'android'],
    searchTerms: {
      english: ['phone', 'mobile', 'smartphone', 'xiaomi phone', 'redmi'],
      bangla: ['মোবাইল', 'ফোন', 'স্মার্টফোন', 'শাওমি', 'রেডমি'],
      banglish: ['phone', 'phon', 'mobile', 'mobail', 'smartphon', 'xiaomi', 'redmi'],
    },
  },
  {
    slugKey: 'macbook-air-m2',
    categorySlug: 'electronics-gadgets',
    brand: 'Apple',
    titleEn: 'Apple MacBook Air 13.6-inch M2 (8GB RAM / 256GB SSD) - Space Gray',
    titleBn: 'অ্যাপল ম্যাকবুক এয়ার ১৩.৬ ইঞ্চি এম২ চিপ - স্পেস গ্রে',
    price: 118000,
    originalPrice: 128000,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Strikingly thin aluminum design, 13.6-inch Liquid Retina display, Apple M2 silicon chip, up to 18 hours of battery life.',
    description: 'Redesigned around the next-generation M2 chip, the MacBook Air is impossibly thin and brings exceptional speed and power efficiency inside its durable all-aluminum enclosure. Silent fanless design with MagSafe 3 fast charging.',
    specifications: [
      { group: 'Compute', name: 'Processor', value: 'Apple M2 8-core CPU / 8-core GPU' },
      { group: 'Display', name: 'Screen', value: '13.6-inch Liquid Retina with True Tone' },
      { group: 'Battery', name: 'Endurance', value: 'Up to 18 hours wireless web & video playback' },
      { group: 'Ports', name: 'Connectivity', value: 'MagSafe 3, 2x Thunderbolt / USB 4, 3.5mm jack' },
    ],
    variants: [
      { name: 'Color', options: ['Space Gray', 'Midnight', 'Starlight', 'Silver'], priceDifference: 0 },
    ],
    tags: ['apple', 'macbook', 'macbook air', 'laptop', 'computer', 'notebook', 'm2'],
    searchTerms: {
      english: ['laptop', 'notebook', 'macbook', 'computer', 'apple laptop'],
      bangla: ['ল্যাপটপ', 'ম্যাকবুক', 'কম্পিউটার', 'নোটবুক'],
      banglish: ['laptop', 'leptop', 'macbook', 'computer'],
    },
  },
  {
    slugKey: 'hp-pavilion-15-laptop',
    categorySlug: 'electronics-gadgets',
    brand: 'HP',
    titleEn: 'HP Pavilion 15 Core i5 13th Gen (16GB RAM / 512GB NVMe SSD)',
    titleBn: 'এইচপি প্যাভিলিয়ন ১৫ কোর আই৫ ১৩তম প্রজন্ম ল্যাপটপ',
    price: 78500,
    originalPrice: 84000,
    images: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Intel Core i5-1335U 10-core processor, 15.6-inch Full HD micro-edge display, 16GB dual-channel RAM, B&O Audio.',
    description: 'The HP Pavilion 15 Laptop packs more performance into a smaller profile. Work on intense spreadsheets, creative editing, and multitask smoothly with the 13th Gen Intel processor and fast PCIe NVMe storage.',
    specifications: [
      { group: 'Performance', name: 'CPU', value: 'Intel Core i5-1335U (up to 4.6 GHz, 10 cores)' },
      { group: 'Memory', name: 'RAM', value: '16GB DDR4 3200MHz Dual Channel' },
      { group: 'Storage', name: 'Solid State Drive', value: '512GB PCIe M.2 NVMe' },
      { group: 'Display', name: 'Panel', value: '15.6-inch FHD (1920 x 1080) IPS Anti-glare' },
    ],
    variants: [
      { name: 'Color', options: ['Natural Silver', 'Warm Gold'], priceDifference: 0 },
    ],
    tags: ['hp', 'pavilion', 'laptop', 'core i5', 'notebook', 'computer'],
    searchTerms: {
      english: ['laptop', 'notebook', 'hp laptop', 'computer'],
      bangla: ['ল্যাপটপ', 'এইচপি ল্যাপটপ', 'কম্পিউটার'],
      banglish: ['laptop', 'leptop', 'hp laptop'],
    },
  },
  {
    slugKey: 'sony-wh1000xm5-headphones',
    categorySlug: 'electronics-gadgets',
    brand: 'Sony',
    titleEn: 'Sony WH-1000XM5 Wireless Noise Cancelling Over-Ear Headphones',
    titleBn: 'সনি ডব্লিউএইচ-১০০০এক্সএম৫ ওয়্যারলেস নয়েজ ক্যানসেলিং হেডফোন',
    price: 38500,
    originalPrice: 42000,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Auto NC Optimizer, two processors, 8 microphones, LDAC Hi-Res Wireless Audio, up to 30-hour battery life with quick charge.',
    description: 'Industry-leading noise cancellation rewritten with Sony’s Integrated Processor V1 and HD Noise Cancelling Processor QN1. Specially designed 30mm carbon fiber driver unit delivers magnificent audio precision.',
    specifications: [
      { group: 'Acoustics', name: 'Driver Unit', value: '30mm Carbon Fiber dome' },
      { group: 'Noise Cancellation', name: 'Technology', value: 'Dual Processor QN1 + V1 with 8 beamforming mics' },
      { group: 'Battery', name: 'Playtime', value: '30 hours with ANC on, 3-min quick charge gives 3 hours' },
    ],
    variants: [
      { name: 'Color', options: ['Black', 'Silver', 'Midnight Blue'], priceDifference: 0 },
    ],
    tags: ['sony', 'headphones', 'wireless', 'noise cancelling', 'bluetooth', 'audio', 'headset'],
    searchTerms: {
      english: ['headphones', 'headphone', 'headset', 'earphones', 'wireless headphones', 'audio'],
      bangla: ['হেডফোন', 'হেডসেট', 'ইয়ারফোন'],
      banglish: ['headphone', 'hedphone', 'earphone'],
    },
  },

  // ==================== FASHION & CLOTHING ====================
  {
    slugKey: 'tangail-cotton-jamdani-saree',
    categorySlug: 'fashion-clothing',
    brand: 'Aarong',
    titleEn: 'Tangail Traditional Pure Cotton Handloom Jamdani Saree',
    titleBn: 'টাঙ্গাইল ঐতিহ্যবাহী পিওর সুতি তাঁতের জামদানি শাড়ি',
    price: 4800,
    originalPrice: 5500,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Finely spun 100-count cotton weave with hand-embroidered floral geometric floral motifs crafted by master weavers of Tangail.',
    description: 'Experience Bangladeshi heritage with this authentic Tangail Jamdani Saree. Woven by generational handloom artisans using 100% pure combed organic cotton yarns. Lightweight, breathable, and ideal for summer festivals and cultural events.',
    specifications: [
      { group: 'Fabric', name: 'Material', value: '100% Combed Handloom Cotton' },
      { group: 'Weave', name: 'Technique', value: 'Supplementary Weft Jamdani Weave' },
      { group: 'Length', name: 'Dimensions', value: '12 Haat (approx 5.5 meters) with unstitched matching blouse piece' },
      { group: 'Care', name: 'Washing', value: 'Dry clean recommended or gentle hand wash in mild detergent' },
    ],
    variants: [
      { name: 'Color Combination', options: ['Off-White & Red Anchol', 'Pastel Mint Green', 'Royal Blue & Gold Zari', 'Coral Peach'], priceDifference: 0 },
    ],
    tags: ['saree', 'jamdani', 'tangail saree', 'handloom', 'cotton saree', 'traditional', 'sharee'],
    searchTerms: {
      english: ['saree', 'sharee', 'sari', 'jamdani saree', 'traditional dress'],
      bangla: ['শাড়ি', 'শাড়ী', 'জামদানি শাড়ি', 'সুতি শাড়ি'],
      banglish: ['saree', 'sharee', 'sari', 'jamdani'],
    },
  },
  {
    slugKey: 'dhakai-silk-katan-saree',
    categorySlug: 'fashion-clothing',
    brand: 'Heritage',
    titleEn: 'Dhakai Pure Silk Benarasi Katan Bridal Saree - Royal Maroon',
    titleBn: 'ঢাকাই পিওর সিল্ক বেনারসি কাতান ব্রাইডাল শাড়ি',
    price: 14500,
    originalPrice: 17500,
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Heavy gold and copper zari Jaal embroidery over rich mulberry silk weave with opulent pallu design.',
    description: 'Exquisite bridal elegance from Mirpur Benarasi Palli, Dhaka. Handcrafted using pure mulberry silk yarn intertwined with authentic metallic zari threads. Creates a majestic presence for weddings and celebratory receptions.',
    specifications: [
      { group: 'Textile', name: 'Silk Type', value: '100% Pure Mulberry Katan Silk' },
      { group: 'Embroidery', name: 'Zari Work', value: 'Real Metallic Copper & Gold Jaal Work' },
      { group: 'Heritage', name: 'Origin', value: 'Dhakai Benarasi Weavers, Bangladesh' },
    ],
    variants: [
      { name: 'Bridal Shade', options: ['Royal Maroon', 'Crimson Red', 'Emerald Green', 'Deep Magenta'], priceDifference: 0 },
    ],
    tags: ['saree', 'katan', 'benarasi', 'bridal saree', 'silk saree', 'sharee'],
    searchTerms: {
      english: ['saree', 'sharee', 'sari', 'katan saree', 'bridal wear'],
      bangla: ['শাড়ি', 'কাতান শাড়ি', 'বেনারসি শাড়ি', 'শাড়ী'],
      banglish: ['saree', 'sharee', 'katan', 'sari'],
    },
  },
  {
    slugKey: 'aarong-cotton-festive-panjabi',
    categorySlug: 'fashion-clothing',
    brand: 'Aarong',
    titleEn: 'Aarong Embroidered Pure Fine Cotton Festive Men’s Panjabi',
    titleBn: 'আড়ং সূচিকর্ম খাস সুতি উৎসবের পাঞ্জাবি',
    price: 3850,
    originalPrice: 4400,
    images: [
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Intricate contrast thread embroidery along placket and mandarin collar, tailored in breathable combed cotton fabric.',
    description: 'Make a timeless statement at Eid, weddings, and formal celebrations with this meticulously tailored festive panjabi. Cut in a modern regular fit that ensures all-day comfort in tropical weather.',
    specifications: [
      { group: 'Tailoring', name: 'Collar Style', value: 'Mandarin Band Collar with Hand Needlework' },
      { group: 'Fabric', name: 'Composition', value: '100% Long-Staple Combed Cotton' },
      { group: 'Fit', name: 'Cut', value: 'Contemporary Regular Comfort Fit' },
    ],
    variants: [
      { name: 'Size', options: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)', '46 (XXL)'], priceDifference: 0 },
      { name: 'Color', options: ['Midnight Navy', 'Pristine White', 'Rich Maroon', 'Forest Olive'], priceDifference: 0 },
    ],
    tags: ['panjabi', 'kurta', 'eid panjabi', 'cotton panjabi', 'mens ethnic wear', 'aarong'],
    searchTerms: {
      english: ['panjabi', 'kurta', 'punjabi', 'mens wear'],
      bangla: ['পাঞ্জাবি', 'পাঞ্জাবী', 'কুর্তা'],
      banglish: ['panjabi', 'panzabi', 'punjabi', 'kurta'],
    },
  },
  {
    slugKey: 'richman-formal-cotton-shirt',
    categorySlug: 'fashion-clothing',
    brand: 'Richman',
    titleEn: 'Richman Premium Egyptian Cotton Slim Fit Formal Shirt',
    titleBn: 'রিচম্যান প্রিমিয়াম পিওর সুতি স্লিম ফিট ফরমাল শার্ট',
    price: 2650,
    originalPrice: 3100,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Silky smooth high-thread-count Egyptian cotton with anti-crease finish, spread collar, and mother-of-pearl buttons.',
    description: 'Designed for corporate executives and formal presentations, this Richman formal shirt pairs breathable cotton comfort with a sharp, tailored silhouette.',
    specifications: [
      { group: 'Textile', name: 'Yarn Count', value: '120s 2-ply Egyptian Giza Cotton' },
      { group: 'Style', name: 'Collar & Cuff', value: 'Spread Collar with Mitered Two-Button Cuffs' },
    ],
    variants: [
      { name: 'Collar Size', options: ['15.0 (38)', '15.5 (39)', '16.0 (41)', '16.5 (42)', '17.0 (43)'], priceDifference: 0 },
      { name: 'Tone', options: ['Crisp Sky Blue', 'Classic White', 'Lilac Pink', 'Charcoal Stripe'], priceDifference: 0 },
    ],
    tags: ['shirt', 'formal shirt', 'cotton shirt', 'office wear', 'richman'],
    searchTerms: {
      english: ['shirt', 'formal shirt', 'casual shirt', 'dress shirt'],
      bangla: ['শার্ট', 'ফরমাল শার্ট'],
      banglish: ['shirt', 'shart', 'formal shirt'],
    },
  },
  {
    slugKey: 'yellow-denim-jeans-pant',
    categorySlug: 'fashion-clothing',
    brand: 'Yellow',
    titleEn: 'Yellow Men’s Comfort Stretch Slim Fit Raw Denim Jeans',
    titleBn: 'ইয়েলো মেন্স কমফোর্ট স্ট্রেচ স্লিম ফিট ডেনিম জিন্স',
    price: 2950,
    originalPrice: 3450,
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: '12.5oz authentic indigo denim with 2% elastane stretch for complete mobility and durable copper rivets.',
    description: 'Versatile slim-fit denim engineered for urban lifestyle. Features five-pocket styling, heavy-duty YKK brass zipper, and clean whiskers wash.',
    specifications: [
      { group: 'Fabric', name: 'Blend', value: '98% Ring-Spun Cotton, 2% Spandex' },
      { group: 'Weight', name: 'Denim Density', value: '12.5 oz heavy-duty durable twill' },
    ],
    variants: [
      { name: 'Waist Size', options: ['30', '32', '34', '36', '38'], priceDifference: 0 },
      { name: 'Wash Tone', options: ['Dark Indigo Raw', 'Mid-Wash Vintage Blue', 'Jet Black'], priceDifference: 0 },
    ],
    tags: ['jeans', 'denim', 'pants', 'trousers', 'slim fit jeans'],
    searchTerms: {
      english: ['jeans', 'pants', 'denim', 'trousers'],
      bangla: ['জিন্স', 'প্যান্ট', 'ডেনিম'],
      banglish: ['jeans', 'pant', 'denim'],
    },
  },
  {
    slugKey: 'apex-leather-oxford-shoes',
    categorySlug: 'fashion-clothing',
    brand: 'Apex',
    titleEn: 'Apex Venturini Genuine Leather Formal Oxford Dress Shoes',
    titleBn: 'এপেক্স ভেনটুরিনি খাঁটি চামড়ার ফরমাল অক্সফোর্ড জুতা',
    price: 5490,
    originalPrice: 6200,
    images: [
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Hand-burnished full-grain genuine cowhide leather with cushioned footbed and slip-resistant rubber outsole.',
    description: 'Elevate your boardroom elegance with handcrafted Italian-silhouette Oxford shoes by Apex. Built with durable Goodyear-welted construction and breathable leather inner lining.',
    specifications: [
      { group: 'Upper', name: 'Material', value: '100% Full-Grain Natural Cow Leather' },
      { group: 'Sole', name: 'Outsole', value: 'Non-slip Thermo Plastic Rubber (TPR)' },
    ],
    variants: [
      { name: 'Shoe Size (EU)', options: ['40', '41', '42', '43', '44', '45'], priceDifference: 0 },
      { name: 'Leather Shade', options: ['Burnished Mahogany Brown', 'Classic Jet Black'], priceDifference: 0 },
    ],
    tags: ['shoes', 'leather shoes', 'formal shoes', 'oxford shoes', 'footwear', 'apex'],
    searchTerms: {
      english: ['shoes', 'leather shoes', 'footwear', 'formal shoes', 'sneakers'],
      bangla: ['জুতা', 'চামড়ার জুতা', 'জুতো'],
      banglish: ['juta', 'juto', 'shoe', 'shoes'],
    },
  },

  // ==================== GROCERY & ORGANIC FOOD ====================
  {
    slugKey: 'teer-pure-soybean-oil-5l',
    categorySlug: 'grocery-food',
    brand: 'Teer',
    titleEn: 'Teer 100% Pure Refined Soybean Cooking Oil - 5 Litre Can',
    titleBn: 'তীর ১০০% পরিশোধিত সয়াবিন তেল - ৫ লিটার',
    price: 890,
    originalPrice: 940,
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Enriched with Vitamin A & E, cholesterol-free, multi-stage triple refined for healthy everyday family cooking.',
    description: 'Teer Soybean Oil is produced under world-class processing standards in Bangladesh. Low in saturated fats, zero trans-fat, and approved by BSTI for purity, crisp frying, and traditional curries.',
    specifications: [
      { group: 'Nutrition', name: 'Fortification', value: 'Fortified with Vitamin A & D' },
      { group: 'Purity', name: 'Standards', value: 'BSTI BDS 1369 Certified, ISO 22000' },
      { group: 'Volume', name: 'Net Contents', value: '5 Litres in Food-Grade sealed can' },
    ],
    variants: [
      { name: 'Pack Size', options: ['5 Litre Can', '2 Litre Bottle', '1 Litre Pouch'], priceDifference: 0 },
    ],
    tags: ['oil', 'soybean oil', 'cooking oil', 'edible oil', 'teer', 'grocery'],
    searchTerms: {
      english: ['oil', 'soybean oil', 'cooking oil', 'edible oil', 'grocery'],
      bangla: ['তেল', 'সয়াবিন তেল', 'রান্নার তেল'],
      banglish: ['oil', 'soybean oil', 'tel', 'soyabin tel'],
    },
  },
  {
    slugKey: 'radhuni-mustard-oil-1l',
    categorySlug: 'grocery-food',
    brand: 'Radhuni',
    titleEn: 'Radhuni Pure Kachi Ghani Mustard Oil - 1 Litre Bottle',
    titleBn: 'রাধুনী খাঁটি ঘানি ভাঙা কাচ্চি ঘানি সরিষার তেল ১ লিটার',
    price: 340,
    originalPrice: 370,
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'First cold-pressed Ghani-broken mustard seeds with intense natural aroma, pungent pungency, and medicinal properties.',
    description: 'Extracted from handpicked fresh brown mustard seeds through traditional mechanical expeller pressing without excessive heat. Essential for authentic Bangladeshi Bhorta, pickles, and Hilsha fish delicacies.',
    specifications: [
      { group: 'Extraction', name: 'Method', value: 'Cold Pressed Traditional Kachi Ghani' },
      { group: 'Safety', name: 'Quality', value: '100% Pure, Zero Argemone contamination' },
    ],
    variants: [
      { name: 'Bottle Size', options: ['1 Litre Pet Bottle', '500ml Bottle', '2 Litre Jar'], priceDifference: 0 },
    ],
    tags: ['oil', 'mustard oil', 'kachi ghani', 'radhuni', 'shorishar tel', 'grocery'],
    searchTerms: {
      english: ['oil', 'mustard oil', 'shorishar tel', 'cooking oil'],
      bangla: ['তেল', 'সরিষার তেল', 'ঘানি সরিষার তেল'],
      banglish: ['oil', 'sorishar tel', 'shorishar tel', 'mustard oil'],
    },
  },
  {
    slugKey: 'sundarban-raw-honey-500g',
    categorySlug: 'grocery-food',
    brand: 'Heritage',
    titleEn: 'Sundarban 100% Pure Natural Forest Raw Honey - 500g Glass Jar',
    titleBn: 'সুন্দরবনের ১০০% খাঁটি প্রাকৃতিক বনজ মধু ৫০০ গ্রাম',
    price: 680,
    originalPrice: 750,
    images: [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1534961880437-ce8ae50f8373?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Wild mangrove multifloral honey harvested sustainably by traditional Mouwals, unprocessed and unpasteurized.',
    description: 'Collected deep inside the mangrove delta of the Sundarbans. Packed with natural bee enzymes, pollen, amino acids, and high antioxidant power. Zero added sugar or artificial preservatives.',
    specifications: [
      { group: 'Source', name: 'Forest Region', value: 'Sundarbans Mangrove Reserve Delta' },
      { group: 'Purity', name: 'Processing', value: 'Unheated, Raw, Micro-filtered only' },
    ],
    variants: [
      { name: 'Net Weight', options: ['500g Glass Jar', '1kg Family Jar'], priceDifference: 580 },
    ],
    tags: ['honey', 'raw honey', 'sundarban honey', 'natural honey', 'modhu', 'organic'],
    searchTerms: {
      english: ['honey', 'pure honey', 'raw honey', 'sundarban honey'],
      bangla: ['মধু', 'খাঁটি মধু', 'সুন্দরবনের মধু'],
      banglish: ['honey', 'modhu', 'khati modhu'],
    },
  },
  {
    slugKey: 'chinigura-polao-rice-5kg',
    categorySlug: 'grocery-food',
    brand: 'Pran',
    titleEn: 'Pran Premium Chinigura Aromatic Polao Rice - 5kg Pack',
    titleBn: 'প্রাণ প্রিমিয়াম চিনিগুঁড়া সুগন্ধি পোলাও চাল ৫ কেজি',
    price: 720,
    originalPrice: 780,
    images: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Aged aromatic short-grain rice cultivated in Dinajpur soil, yielding fluffy fragrant Polao, Biryani, and Payesh.',
    description: 'Carefully sorted and aged to perfection for maximum aroma and non-sticky fluffy cooking results. Moisture-controlled packaging preserves the rich natural jasmine fragrance.',
    specifications: [
      { group: 'Grain', name: 'Variety', value: 'Chinigura Aromatic Short Grain' },
      { group: 'Packaging', name: 'Seal', value: 'Nitrogen-flushed Aroma-lock poly pack' },
    ],
    variants: [
      { name: 'Pack Size', options: ['5kg Pack', '2kg Pack', '1kg Pack'], priceDifference: 0 },
    ],
    tags: ['rice', 'chinigura', 'polao rice', 'chal', 'aromatic rice', 'grocery'],
    searchTerms: {
      english: ['rice', 'polao rice', 'aromatic rice', 'chal'],
      bangla: ['চাল', 'পোলাও চাল', 'চিনিগুঁড়া চাল'],
      banglish: ['rice', 'chal', 'polao chal'],
    },
  },

  // ==================== HOME, FURNITURE & KITCHEN ====================
  {
    slugKey: 'hatil-solid-teak-wood-bed',
    categorySlug: 'home-furniture',
    brand: 'Hatil',
    titleEn: 'Hatil Solid Chittagong Teak Wood Queen Size Bed Frame (5x7 Feet)',
    titleBn: 'হাতিল সলিড চট্টগ্রাম সেগুন কাঠের কুইন সাইজ খাট (৫x৭ ফিট)',
    price: 42500,
    originalPrice: 48000,
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4b49?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Crafted from 100% seasoned Chittagong Segun teak wood, anti-termite treated with Italian lacquer finish.',
    description: 'Transform your master bedroom with timeless craftsmanship from Hatil. Built using kiln-dried seasoned natural teak wood that resists warping, cracks, and moisture. Designed with sturdy center supports for all mattress types.',
    specifications: [
      { group: 'Material', name: 'Timber Type', value: '100% Chittagong Teak Wood (Segun)' },
      { group: 'Dimensions', name: 'Mattress Fit', value: '5 Feet x 7 Feet (Queen Standard)' },
      { group: 'Protection', name: 'Treatment', value: 'Chemical seasoned against pest, borer and termite' },
      { group: 'Finish', name: 'Lacquer', value: 'Italian Polyurethane Antique Matte Finish' },
    ],
    variants: [
      { name: 'Bed Size', options: ['Queen (5x7 Feet)', 'King (6x7 Feet)', 'Semi-Double (4x7 Feet)'], priceDifference: 6000 },
    ],
    tags: ['bed', 'bed frame', 'wooden bed', 'furniture', 'khat', 'bedroom', 'hatil'],
    searchTerms: {
      english: ['bed', 'bed frame', 'wooden bed', 'furniture', 'mattress'],
      bangla: ['খাট', 'বিছানা', 'ফার্নিচার', 'কাঠের খাট'],
      banglish: ['bed', 'khat', 'furniture', 'bichana'],
    },
  },
  {
    slugKey: 'otobi-executive-office-chair',
    categorySlug: 'home-furniture',
    brand: 'Otobi',
    titleEn: 'Otobi Ergonomic High Back Mesh Executive Swivel Office Chair',
    titleBn: 'অটোবি এরগনোমিক হাই ব্যাক মেশ এক্সিকিউটিভ অফিস চেয়ার',
    price: 9500,
    originalPrice: 11000,
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Adjustable lumbar support, pneumatic gas lift, 3D armrests, breathable Korean mesh, and 135-degree recline.',
    description: 'Engineered for long productive hours at your desk or home office. Relieves spinal stress with dual-tier lumbar curve adjustment and smooth 360-degree silent nylon castor wheels.',
    specifications: [
      { group: 'Ergonomics', name: 'Backrest', value: 'High Elasticity Breathable Nylon Mesh' },
      { group: 'Mechanism', name: 'Hydraulic Lift', value: 'Class 4 BIFMA Certified Gas Lift Cylinder' },
      { group: 'Base', name: 'Base Construction', value: 'Heavy Duty Chrome Steel 5-Star Base' },
    ],
    variants: [
      { name: 'Color Style', options: ['All Black Mesh', 'Grey Frame / Black Mesh'], priceDifference: 0 },
    ],
    tags: ['chair', 'office chair', 'swivel chair', 'executive chair', 'furniture', 'otobi'],
    searchTerms: {
      english: ['chair', 'office chair', 'furniture', 'executive chair'],
      bangla: ['চেয়ার', 'অফিস চেয়ার', 'ফার্নিচার'],
      banglish: ['chair', 'cheyar', 'office chair'],
    },
  },

  // ==================== AUTOMOTIVE & MOTORCYCLE ====================
  {
    slugKey: 'steelbird-motorcycle-helmet',
    categorySlug: 'automotive-motorcycle',
    brand: 'Steelbird',
    titleEn: 'Steelbird SBA-1 Full Face DOT Certified Motorcycle Helmet',
    titleBn: 'স্টিলবার্ড এসবিএ-১ ফুল ফেস ডিওটি সার্টিফাইড মোটরবাইক হেলমেট',
    price: 3850,
    originalPrice: 4400,
    images: [
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'High-impact ABS shell, anti-scratch quick-release polycarbonate visor, multi-vent airflow, and DOT / ISI safety certified.',
    description: 'Ensure maximum safety on Bangladeshi highways and city traffic. Features high-density EPS liner, washable inner cheek pads, and reflective night-ride decals.',
    specifications: [
      { group: 'Safety', name: 'Certification', value: 'DOT FMVSS 218 & ISI Certified' },
      { group: 'Shell', name: 'Shell Material', value: 'High Impact Thermoplastic ABS' },
      { group: 'Visor', name: 'Visor Mechanism', value: 'UV-Protected Scratch-Resistant Clear Visor' },
    ],
    variants: [
      { name: 'Helmet Size', options: ['M (57-58cm)', 'L (59-60cm)', 'XL (61-62cm)'], priceDifference: 0 },
      { name: 'Colorway', options: ['Matte Black', 'Glossy Racing Red', 'Stealth Titanium Grey'], priceDifference: 0 },
    ],
    tags: ['helmet', 'motorcycle helmet', 'bike helmet', 'steelbird', 'safety gear', 'motorcycle'],
    searchTerms: {
      english: ['helmet', 'bike helmet', 'motorcycle helmet', 'head gear'],
      bangla: ['হেলমেট', 'বাইক হেলমেট', 'মোটরসাইকেল হেলমেট'],
      banglish: ['helmet', 'helmate', 'bike helmet'],
    },
  },
  {
    slugKey: 'probiker-carbon-riding-gloves',
    categorySlug: 'automotive-motorcycle',
    brand: 'Pro-Biker',
    titleEn: 'Pro-Biker Carbon Fiber Knuckle Protective Motorcycle Riding Gloves',
    titleBn: 'প্রো-বাইকার কার্বন ফাইবার প্রটেক্টিভ রাইডিং গ্লাভস',
    price: 950,
    originalPrice: 1250,
    images: [
      'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Reinforced carbon composite knuckle guard, silicone anti-slip palm grip, and breathable microfiber mesh.',
    description: 'Engineered specifically for daily bikers and touring enthusiasts. Absorbs road vibrations, protects hands in case of falls, and keeps palms cool during hot humid rides.',
    specifications: [
      { group: 'Protection', name: 'Knuckle Armor', value: 'Hard Carbon Shell Impact Shield' },
      { group: 'Comfort', name: 'Fabric', value: 'Breathable 3D Mesh with Synthetic Leather Palm' },
    ],
    variants: [
      { name: 'Glove Size', options: ['M', 'L', 'XL'], priceDifference: 0 },
      { name: 'Color Accent', options: ['Black & Red', 'Full Stealth Black', 'Black & Blue'], priceDifference: 0 },
    ],
    tags: ['gloves', 'riding gloves', 'motorcycle gloves', 'bike gloves', 'protective gear'],
    searchTerms: {
      english: ['gloves', 'riding gloves', 'motorcycle gear', 'bike gloves'],
      bangla: ['গ্লাভস', 'রাইডিং গ্লাভস', 'বাইক গ্লাভস'],
      banglish: ['gloves', 'gluvs', 'riding gloves'],
    },
  },
  {
    slugKey: 'motul-7100-engine-oil',
    categorySlug: 'automotive-motorcycle',
    brand: 'Motul',
    titleEn: 'Motul 7100 4T 10W-40 100% Synthetic Motorcycle Engine Oil 1L',
    titleBn: 'মটুল ৭১০০ ৪টি ১০ডব্লিউ-৪০ ফুল সিন্থেটিক ইঞ্জিন অয়েল ১ লিটার',
    price: 1550,
    originalPrice: 1750,
    images: [
      'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Ester technology formulation for high performance 4-stroke motorcycle engines, superior gearbox protection, and smooth wet clutch engagement.',
    description: 'Authentic imported Motul 7100 synthetic engine oil. Minimizes internal friction, lowers operating temperatures, and complies with JASO MA2 standards for optimal clutch response.',
    specifications: [
      { group: 'Standard', name: 'API / JASO', value: 'API SN / SM / SL, JASO MA2' },
      { group: 'Viscosity', name: 'Grade', value: 'SAE 10W-40 100% Synthetic Ester' },
    ],
    variants: [
      { name: 'Volume', options: ['1 Litre Can', '1.2 Litre Bottle'], priceDifference: 250 },
    ],
    tags: ['engine oil', 'motul', 'synthetic oil', 'motorcycle', 'bike oil', 'lubricant'],
    searchTerms: {
      english: ['engine oil', 'motor oil', 'lubricant', 'motorcycle oil'],
      bangla: ['ইঞ্জিন অয়েল', 'লুব্রিকেন্ট', 'বাইক তেল'],
      banglish: ['engine oil', 'motor oil', 'lubricant'],
    },
  },

  // ==================== FASHION ACCESSORIES & WATCHES ====================
  {
    slugKey: 'rayban-aviator-sunglasses',
    categorySlug: 'fashion-accessories',
    brand: 'Ray-Ban',
    titleEn: 'Ray-Ban Aviator Classic Polarized UV400 Green G-15 Sunglasses',
    titleBn: 'রে-ব্যান এভিয়েটর ক্লাসিক পোলারাইজড সানগ্লাস',
    price: 12500,
    originalPrice: 14500,
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Gold metal frame with iconic crystal green G-15 lenses, providing 100% UV protection and exceptional glare reduction.',
    description: 'The pinnacle of eyewear timelessness. Originally created in 1937 for aviators, these sunglasses offer crisp visual clarity, comfort, and signature Ray-Ban branding on the lens.',
    specifications: [
      { group: 'Lens', name: 'Optical Technology', value: 'G-15 Polarized Crystal Glass, UV400' },
      { group: 'Frame', name: 'Material', value: 'Corrosion-Resistant Gold Metal Alloy' },
    ],
    variants: [
      { name: 'Frame Finish', options: ['Classic Arista Gold', 'Matte Black Metal', 'Polished Silver'], priceDifference: 0 },
    ],
    tags: ['sunglasses', 'glasses', 'choshma', 'rayban', 'polarized', 'eyewear'],
    searchTerms: {
      english: ['sunglasses', 'glasses', 'spectacles', 'eyewear', 'choshma'],
      bangla: ['সানগ্লাস', 'চশমা'],
      banglish: ['choshma', 'chosma', 'sunglass'],
    },
  },
  {
    slugKey: 'casio-edifice-chronograph-watch',
    categorySlug: 'fashion-accessories',
    brand: 'Casio',
    titleEn: 'Casio Edifice Chronograph Stainless Steel Water Resistant Watch',
    titleBn: 'ক্যাসিও এডিফিস ক্রনোগ্রাফ স্টেইনলেস স্টিল পুরুষদের ঘড়ি',
    price: 11200,
    originalPrice: 12800,
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: '100m water resistance, multi-hand stopwatch stopwatch chronograph, solid stainless steel band, date display.',
    description: 'Combining dynamic speed aesthetics with reliable Japanese quartz precision. Features a scratch-resistant mineral crystal glass face and security fold-over clasp.',
    specifications: [
      { group: 'Movement', name: 'Caliber', value: 'Japanese Quartz Chronograph' },
      { group: 'Water Rating', name: 'Resistance', value: '100-Meter / 10 Bar Water Resistance' },
    ],
    variants: [
      { name: 'Dial Color', options: ['Royal Blue Dial', 'Midnight Black Dial', 'Silver White Dial'], priceDifference: 0 },
    ],
    tags: ['watch', 'ghori', 'chronograph', 'casio', 'steel watch', 'mens watch'],
    searchTerms: {
      english: ['watch', 'clock', 'wristwatch', 'mens watch'],
      bangla: ['ঘড়ি', 'ঘড়ি', 'হাত ঘড়ি'],
      banglish: ['ghori', 'watch', 'ghuri'],
    },
  },

  // ==================== HOME APPLIANCES ====================
  {
    slugKey: 'walton-inverter-refrigerator',
    categorySlug: 'home-appliances',
    brand: 'Walton',
    titleEn: 'Walton Non-Frost Inverter Smart Double Door Refrigerator 365L',
    titleBn: 'ওয়ালটন নন-ফ্রস্ট ইনভার্টার স্মার্ট ডাবল ডোর রেফ্রিজারেটর ৩৬৫ লিটার',
    price: 46500,
    originalPrice: 52000,
    images: [
      'https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Intelligent Inverter technology, 5-Star energy rating, Nano-silver antibacterial deodorizer, and toughened glass shelves.',
    description: 'Keep food naturally crisp and fresh for up to two weeks with Walton’s twin cooling non-frost system. Energy-saving inverter motor operates quietly even during low voltage fluctuations.',
    specifications: [
      { group: 'Capacity', name: 'Total Volume', value: '365 Litres Gross / 348 Litres Net' },
      { group: 'Compressor', name: 'Technology', value: 'Smart Inverter with 12 Years Warranty' },
      { group: 'Refrigerant', name: 'Eco Gas', value: 'R600a Ozone Friendly' },
    ],
    variants: [
      { name: 'Door Design', options: ['Mirror Glass Black', 'Floral Red Mirror', 'Titanium Silver'], priceDifference: 0 },
    ],
    tags: ['refrigerator', 'fridge', 'walton', 'inverter fridge', 'home appliances', 'freezer'],
    searchTerms: {
      english: ['refrigerator', 'fridge', 'freezer', 'home appliances'],
      bangla: ['ফ্রিজ', 'রেফ্রিজারেটর', 'ডিপ ফ্রিজ'],
      banglish: ['fridge', 'friz', 'refrigerator'],
    },
  },
  {
    slugKey: 'gree-inverter-air-conditioner',
    categorySlug: 'home-appliances',
    brand: 'Gree',
    titleEn: 'Gree 1.5 Ton Lomo Inverter Split Air Conditioner (Fast Cooling)',
    titleBn: 'গ্রি ১.৫ টন লোমো ইনভার্টার স্প্লিট এয়ার কন্ডিশনার',
    price: 62000,
    originalPrice: 68000,
    images: [
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: '18000 BTU cooling capacity, up to 60% power saving with G-10 Inverter, golden fin anti-rust condenser coil.',
    description: 'Experience rapid, silent room cooling even in 52°C extreme summer heat. Equipped with I-Feel smart sensor remote and cold plasma air purification.',
    specifications: [
      { group: 'Capacity', name: 'Cooling Power', value: '1.5 Ton (18,000 BTU/hr)' },
      { group: 'Condenser', name: 'Coil Material', value: '100% Pure Inner Grooved Copper' },
    ],
    variants: [
      { name: 'Model Variant', options: ['Gree Lomo Eco Inverter', 'Gree Fairy Series'], priceDifference: 3500 },
    ],
    tags: ['air conditioner', 'ac', 'gree', 'inverter ac', 'split ac', 'cooling'],
    searchTerms: {
      english: ['air conditioner', 'ac', 'split ac', 'cooling'],
      bangla: ['এসি', 'এয়ার কন্ডিশনার'],
      banglish: ['ac', 'air conditioner', 'asi'],
    },
  },

  // ==================== BEAUTY & PERSONAL CARE ====================
  {
    slugKey: 'lakme-lipstick-makeup-kit',
    categorySlug: 'beauty-personal-care',
    brand: 'Lakme',
    titleEn: 'Lakme Absolute Matte Liquid Lipstick & Glam Highlighter Makeup Kit',
    titleBn: 'ল্যাকমে অ্যাবসলিউট ম্যাট লিকুইড লিপস্টিক ও মেকআপ কিট',
    price: 1850,
    originalPrice: 2200,
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Transfer-proof 16-hour long-wear formula with lightweight Argan oil infusion and ultra-pigmented matte payoff.',
    description: 'Get salon-perfect glamour with Lakme Absolute. Provides intense feather-free velvet matte finish while keeping lips hydrated.',
    specifications: [
      { group: 'Formulation', name: 'Finish', value: 'Weightless Velvet Matte Liquid' },
      { group: 'Skin Safety', name: 'Testing', value: 'Dermatologically tested, cruelty-free' },
    ],
    variants: [
      { name: 'Shade Tone', options: ['Crimson Rose', 'Vintage Nude', 'Ruby Seduction', 'Plum Berry'], priceDifference: 0 },
    ],
    tags: ['makeup', 'lipstick', 'lakme', 'cosmetics', 'beauty', 'skincare'],
    searchTerms: {
      english: ['makeup', 'lipstick', 'cosmetics', 'beauty products'],
      bangla: ['মেকআপ', 'লিপস্টিক', 'প্রসাধন', 'সৌন্দর্য'],
      banglish: ['makeup', 'lipstick', 'lipstik'],
    },
  },
  {
    slugKey: 'the-body-shop-teatree-facewash',
    categorySlug: 'beauty-personal-care',
    brand: 'The Body Shop',
    titleEn: 'The Body Shop Tea Tree Purifying Skin Clearing Facial Wash 250ml',
    titleBn: 'দ্য বডি শপ টি ট্রি পিউরিফাইং ফেসওয়াশ ২৫০ মিলি',
    price: 1650,
    originalPrice: 1900,
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Enriched with community fair trade organic tea tree oil from Mount Kenya to clear blemishes and unclog pores.',
    description: 'Daily refreshing gel face wash clinically proven to visibly reduce shine and excess oil without over-drying facial skin.',
    specifications: [
      { group: 'Ingredients', name: 'Key Active', value: 'Pure Distilled Tea Tree Oil, Tamanu Oil' },
      { group: 'Volume', name: 'Size', value: '250ml Recyclable Bottle' },
    ],
    variants: [
      { name: 'Size', options: ['250ml Regular', '400ml Value Size'], priceDifference: 750 },
    ],
    tags: ['facewash', 'the body shop', 'skincare', 'cleanser', 'face wash'],
    searchTerms: {
      english: ['facewash', 'face wash', 'cleanser', 'skincare'],
      bangla: ['ফেসওয়াশ', 'স্কিন কেয়ার', 'ত্বকের যত্ন'],
      banglish: ['facewash', 'face wash', 'skincare'],
    },
  },

  // ==================== BABY & KIDS TOYS ====================
  {
    slugKey: 'pampers-premium-care-diapers',
    categorySlug: 'baby-kids-toys',
    brand: 'Pampers',
    titleEn: 'Pampers Premium Care Pants Diapers Large (9-14kg) 54 Pcs Pack',
    titleBn: 'প্যাম্পার্স প্রিমিয়াম কেয়ার প্যান্ট ডায়াপার লার্জ ৫৪ পিস প্যাক',
    price: 1950,
    originalPrice: 2250,
    images: [
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Silky softness with 360-degree all-around waistband, up to 12 hours of leak protection, and wetness indicator.',
    description: 'Keep your baby joyful and comfortable with feather-soft micro-pore breathability that protects delicate infant skin from rashes.',
    specifications: [
      { group: 'Fit', name: 'Weight Category', value: 'Size 4 Large (9 - 14 kg)' },
      { group: 'Pack', name: 'Quantity', value: '54 Pull-Up Pants' },
    ],
    variants: [
      { name: 'Diaper Size', options: ['M (Medium)', 'L (Large)', 'XL (Extra Large)'], priceDifference: 0 },
    ],
    tags: ['diaper', 'pampers', 'baby care', 'diapers', 'baby'],
    searchTerms: {
      english: ['diaper', 'pampers', 'baby diaper', 'baby care'],
      bangla: ['ডায়াপার', 'প্যাম্পার্স', 'বাচ্চাদের ডায়াপার'],
      banglish: ['diaper', 'dayapar', 'pampers'],
    },
  },
  {
    slugKey: 'lego-police-patrol-toy-set',
    categorySlug: 'baby-kids-toys',
    brand: 'Lego',
    titleEn: 'Lego City Police Patrol Car Building Blocks Creative Playset (94 Pcs)',
    titleBn: 'লেগো সিটি পুলিশ পেট্রোল কার বিল্ডিং ব্লকস খেলনা সেট',
    price: 1450,
    originalPrice: 1700,
    images: [
      'https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Includes police officer minifigure, patrol car with cool rims and headlights, inspiring imaginative roleplay for ages 5+.',
    description: 'Stimulate young minds with genuine LEGO building fun. Develops fine motor skills, spatial reasoning, and creativity.',
    specifications: [
      { group: 'Details', name: 'Piece Count', value: '94 interlocking pieces' },
      { group: 'Safety', name: 'Age Recommendation', value: '5 Years and Above' },
    ],
    variants: [
      { name: 'Edition', options: ['Police Patrol', 'Fire Rescue Engine'], priceDifference: 200 },
    ],
    tags: ['lego', 'toys', 'building blocks', 'kids toys', 'police car'],
    searchTerms: {
      english: ['toys', 'toy', 'lego', 'building blocks', 'kids toy'],
      bangla: ['খেলনা', 'লেগো', 'বাচ্চাদের খেলনা'],
      banglish: ['toy', 'khelna', 'lego'],
    },
  },

  // ==================== SPORTS & FITNESS ====================
  {
    slugKey: 'ss-master-english-willow-bat',
    categorySlug: 'sports-outdoor',
    brand: 'SS',
    titleEn: 'SS Master 5000 Handcrafted English Willow Grade 1 Cricket Bat',
    titleBn: 'এসএস মাস্টার ৫০০০ হ্যান্ডক্রাফটেড ইংলিশ উইলো ক্রিকেট ব্যাট',
    price: 12500,
    originalPrice: 14500,
    images: [
      'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Air-dried Grade 1 English Willow, massive sweet spot with thick 38-40mm edges, round Sarawak cane handle.',
    description: 'The preferred weapon of serious club cricketers and top-order batsmen. Perfectly balanced for effortless pickup, destructive punch power, and long stroke endurance.',
    specifications: [
      { group: 'Wood', name: 'Willow Quality', value: 'Premium Grade 1 English Willow (6-9 straight grains)' },
      { group: 'Specs', name: 'Weight & Profile', value: '1180g - 1220g (Short Handle Full Size)' },
    ],
    variants: [
      { name: 'Weight Profile', options: ['Medium (1180g)', 'Heavy (1230g)'], priceDifference: 0 },
    ],
    tags: ['cricket bat', 'ss cricket bat', 'cricket', 'english willow', 'sports'],
    searchTerms: {
      english: ['cricket bat', 'bat', 'cricket', 'sports'],
      bangla: ['ক্রিকেট ব্যাট', 'ব্যাট', 'ক্রিকেট'],
      banglish: ['cricket bat', 'bat', 'cricket'],
    },
  },
  {
    slugKey: 'domyos-rubber-hex-dumbbells',
    categorySlug: 'sports-outdoor',
    brand: 'Decathlon',
    titleEn: 'Domyos Ergonomic Rubber Hex Dumbbell Pair (10kg x 2 = 20kg Total)',
    titleBn: 'ডোমিয়স এরগনোমিক রাবার হেক্স ডাম্বেল জোড়া (১০কেজি x ২)',
    price: 4800,
    originalPrice: 5500,
    images: [
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Hexagonal anti-roll design with heavy-duty rubber coating to protect home floors and textured chrome knurled grip.',
    description: 'Build core upper-body strength, bicep curls, chest press, and shoulder routines at home with gym-quality dumbbells from Decathlon.',
    specifications: [
      { group: 'Build', name: 'Core Material', value: 'Solid Cast Iron with Natural Odorless Rubber Encasing' },
      { group: 'Handle', name: 'Grip Diameter', value: 'Contoured Knurled Solid Steel (32mm)' },
    ],
    variants: [
      { name: 'Weight Pair', options: ['10kg x 2 (20kg Total)', '7.5kg x 2 (15kg Total)', '5kg x 2 (10kg Total)'], priceDifference: 0 },
    ],
    tags: ['dumbbells', 'fitness', 'gym', 'workout', 'weights', 'sports'],
    searchTerms: {
      english: ['dumbbells', 'weights', 'gym', 'fitness', 'workout equipment'],
      bangla: ['ডাম্বেল', 'জিম সরঞ্জাম', 'ব্যায়াম'],
      banglish: ['dumbbell', 'dambel', 'gym', 'fitness'],
    },
  },

  // ==================== TRAVEL & LIFESTYLE ====================
  {
    slugKey: 'american-tourister-luggage-bag',
    categorySlug: 'travel-lifestyle',
    brand: 'American Tourister',
    titleEn: 'American Tourister 24-inch Hardshell Polycarbonate Spinner Trolley Bag',
    titleBn: 'আমেরিকান ট্যুরিস্টার ২৪ ইঞ্চি হার্ডশেল স্পিনার ট্রলি লাগেজ',
    price: 8500,
    originalPrice: 9900,
    images: [
      'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Scratch-resistant polycarbonate shell, recessed TSA combination lock, 360-degree double silent wheels, and expandable capacity.',
    description: 'Engineered for smooth worldwide voyages and domestic vacations. Features internal mesh dividers, cross ribbons, and push-button multi-stage aluminum trolley handle.',
    specifications: [
      { group: 'Shell', name: 'Outer Shell', value: 'Impact-Resistant 100% Polycarbonate' },
      { group: 'Security', name: 'Lock Type', value: 'Built-in 3-Digit TSA Approved Lock' },
    ],
    variants: [
      { name: 'Size', options: ['Medium 24-inch', 'Large 28-inch', 'Cabin 20-inch'], priceDifference: 1500 },
      { name: 'Color', options: ['Navy Blue', 'Charcoal Gunmetal', 'Teal Green'], priceDifference: 0 },
    ],
    tags: ['luggage', 'suitcase', 'trolley bag', 'american tourister', 'travel bag'],
    searchTerms: {
      english: ['luggage', 'suitcase', 'travel bag', 'trolley', 'bag'],
      bangla: ['লাগেজ', 'স্যুটকেস', 'ট্রলি ব্যাগ', 'ভ্রমণ ব্যাগ'],
      banglish: ['laggej', 'suitcase', 'trolley bag', 'bag'],
    },
  },

  // ==================== CONSTRUCTION & HARDWARE ====================
  {
    slugKey: 'bosch-professional-impact-drill',
    categorySlug: 'construction-hardware',
    brand: 'Bosch',
    titleEn: 'Bosch GSB 600 Professional 600W Impact Electric Drill Machine',
    titleBn: 'বশ জিএসবি ৬০০ প্রফেশনাল ৬০০ ওয়াট ইমপ্যাক্ট ইলেকট্রিক ড্রিল মেশিন',
    price: 6200,
    originalPrice: 7000,
    images: [
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Robust 600W motor, dual drilling & impact mode for masonry, wood, and metal, ergonomic soft-grip handle.',
    description: 'The contractor and DIY enthusiast’s standard tool. Delivers 0-3000 RPM variable speed trigger and 13mm keyed metal chuck for effortless renovation work.',
    specifications: [
      { group: 'Motor', name: 'Power Input', value: '600 Watts Heavy Duty Copper Motor' },
      { group: 'Capacity', name: 'Drilling Diameter', value: 'Concrete 13mm, Wood 25mm, Steel 10mm' },
    ],
    variants: [
      { name: 'Kit Variant', options: ['Standard Tool Only', 'Tool + 100 Pcs Accessory Kit Case'], priceDifference: 1400 },
    ],
    tags: ['drill', 'electric drill', 'bosch drill', 'power tools', 'hardware'],
    searchTerms: {
      english: ['drill', 'drill machine', 'power tools', 'hardware'],
      bangla: ['ড্রিল মেশিন', 'ইলেকট্রিক ড্রিল', 'হার্ডওয়্যার'],
      banglish: ['drill', 'dril machine', 'hardware'],
    },
  },

  // ==================== SOLAR & SMART HOME ====================
  {
    slugKey: 'rahimafrooz-solar-panel-200w',
    categorySlug: 'solar-smart-home',
    brand: 'Rahimafrooz',
    titleEn: 'Rahimafrooz 200W 12V Monocrystalline High Efficiency Solar Panel',
    titleBn: 'রহিমআফ্রোজ ২০০ ওয়াট ১২ ভোল্ট মনোক্রিস্টালাইন সোলার প্যানেল',
    price: 11500,
    originalPrice: 13000,
    images: [
      'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'A-Grade monocrystalline silicon solar cells with 21.4% conversion efficiency, IP67 waterproof junction box, 25-year warranty.',
    description: 'Dependable clean renewable energy for home IPS, agricultural water pumps, and off-grid electricity in Bangladesh.',
    specifications: [
      { group: 'Electrical', name: 'Peak Wattage (Pmax)', value: '200W at 18.5V Operating Voltage' },
      { group: 'Durability', name: 'Glass & Frame', value: '3.2mm Toughened Anti-Reflective Glass with Anodized Aluminum' },
    ],
    variants: [
      { name: 'Capacity', options: ['200W Monocrystalline', '150W Monocrystalline'], priceDifference: -2500 },
    ],
    tags: ['solar', 'solar panel', 'rahimafrooz', 'renewable energy', 'ips'],
    searchTerms: {
      english: ['solar panel', 'solar', 'ips', 'solar energy'],
      bangla: ['সোলার প্যানেল', 'সোলার', 'সৌর বিদ্যুৎ'],
      banglish: ['solar', 'solar panel', 'sourabiddut'],
    },
  },

  // ==================== HEALTH & WELLNESS ====================
  {
    slugKey: 'omron-blood-pressure-monitor',
    categorySlug: 'health-wellness',
    brand: 'Omron',
    titleEn: 'Omron HEM-7120 Fully Automatic Digital Upper Arm Blood Pressure Monitor',
    titleBn: 'ওমরন এইচইএম-৭১২০ স্বয়ংক্রিয় ডিজিটাল রক্তচাপ পরিমাপক',
    price: 3200,
    originalPrice: 3800,
    images: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'IntelliSense technology, hypertension indicator, irregular heartbeat detection, and one-touch easy measurement.',
    description: 'Accurate clinical monitoring at home. Provides gentle, controlled inflation without the need of pressure pre-setting or re-inflation.',
    specifications: [
      { group: 'Clinical Accuracy', name: 'Measurement Tech', value: 'Oscillometric Method with IntelliSense Inflation' },
      { group: 'Cuff', name: 'Arm Circumference', value: 'Medium Cuff 22cm - 32cm' },
    ],
    variants: [
      { name: 'Power Option', options: ['Battery Powered', 'Battery + AC Adapter Included'], priceDifference: 600 },
    ],
    tags: ['blood pressure monitor', 'bp machine', 'omron', 'health', 'medical equipment'],
    searchTerms: {
      english: ['blood pressure monitor', 'bp machine', 'pressure machine', 'health monitor'],
      bangla: ['প্রেসার মাপার মেশিন', 'রক্তচাপ পরিমাপক', 'প্রেসার মেশিন'],
      banglish: ['pressure machine', 'bp machine', 'omron'],
    },
  },

  // ==================== RELIGIOUS & ISLAMIC PRODUCTS ====================
  {
    slugKey: 'al-haramain-oudh-attar',
    categorySlug: 'religious-products',
    brand: 'Al-Haramain',
    titleEn: 'Al-Haramain Oudh Classic Pure Alcohol-Free Concentrated Attar Oil 12ml',
    titleBn: 'আল-হারামাইন ওউদ ক্লাসিক অ্যালকোহলমুক্ত সুগন্ধি আতর ১২ মিলি',
    price: 1850,
    originalPrice: 2200,
    images: [
      'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Traditional oriental agarwood fragrance with amber, musky heart notes, long-lasting 24-hour sillage.',
    description: '100% pure alcohol-free halal fragrance oil presented in a crystal roll-on bottle. Perfect for Friday Jummah, Eid prayers, and spiritual occasions.',
    specifications: [
      { group: 'Fragrance', name: 'Olfactory Family', value: 'Rich Agarwood (Oudh), Sandalwood & Amber' },
      { group: 'Composition', name: 'Purity', value: '100% Non-Alcoholic Halal Concentrated Perfume Oil' },
    ],
    variants: [
      { name: 'Size', options: ['12ml Roll-On', '24ml Luxury Flacon'], priceDifference: 1200 },
    ],
    tags: ['attar', 'perfume', 'oudh', 'islamic products', 'al haramain', 'fragrance'],
    searchTerms: {
      english: ['attar', 'perfume', 'oudh', 'islamic fragrance'],
      bangla: ['আতর', 'সুগন্ধি', 'ওউদ আতর'],
      banglish: ['attar', 'ator', 'perfume', 'oudh'],
    },
  },

  // ==================== STATIONERY & BOOKS ====================
  {
    slugKey: 'matador-stationery-journal-set',
    categorySlug: 'stationery-books',
    brand: 'Matador',
    titleEn: 'Matador Hi-School Ballpoint Pens (Box of 20) & Hardcover Journal Notebook',
    titleBn: 'ম্যাটাডোর হাই-স্কুল বলপেন (২০টি) ও প্রিমিয়াম এক্সিকিউটিভ ডায়েরি',
    price: 450,
    originalPrice: 550,
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585776245993-6a97805d2334?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507842229450-7690595b13c3?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: '0.5mm ultra-fine oil gel ink for smudge-proof exam writing, paired with 200-page 80gsm ivory paper ruled notebook.',
    description: 'The quintessential student and office desk companion in Bangladesh. Smooth ink flow guaranteed without clogging or blotting.',
    specifications: [
      { group: 'Pens', name: 'Tip Size', value: '0.5mm Nickel Silver Tip (Oil Gel Ink)' },
      { group: 'Journal', name: 'Paper Quality', value: '80 GSM Bleed-Proof Ruled Pages' },
    ],
    variants: [
      { name: 'Ink Color', options: ['Black Ink Pens', 'Blue Ink Pens'], priceDifference: 0 },
    ],
    tags: ['stationery', 'pen', 'notebook', 'matador', 'office supplies', 'diary'],
    searchTerms: {
      english: ['pen', 'stationery', 'notebook', 'diary', 'office supplies'],
      bangla: ['কলম', 'খাতা', 'স্টেশনারি', 'ডায়েরি'],
      banglish: ['pen', 'kolom', 'khata', 'stationery'],
    },
  },

  // ==================== PET SUPPLIES ====================
  {
    slugKey: 'royal-canin-cat-food-2kg',
    categorySlug: 'pet-supplies',
    brand: 'Royal Canin',
    titleEn: 'Royal Canin Indoor Adult Balanced Nutrition Dry Cat Food 2kg',
    titleBn: 'রয়্যাল ক্যানিন ইনডোর অ্যাডাল্ট ড্রাই ক্যাট ফুড ২ কেজি',
    price: 2650,
    originalPrice: 2950,
    images: [
      'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: 'Stool odor reduction, moderate calorie content to prevent indoor weight gain, and specific fiber blend to minimize hairballs.',
    description: 'Veterinarian-recommended nutrition specifically tailored for adult domestic cats living primarily indoors. High L.I.P. protein digestibility.',
    specifications: [
      { group: 'Target', name: 'Life Stage', value: 'Adult Indoor Cats (1 - 7 years)' },
      { group: 'Nutrients', name: 'Protein Content', value: '27% Crude Protein minimum' },
    ],
    variants: [
      { name: 'Bag Weight', options: ['2kg Fresh Pack', '4kg Economy Pack'], priceDifference: 2200 },
    ],
    tags: ['cat food', 'pet food', 'royal canin', 'pet supplies', 'cat nutrition'],
    searchTerms: {
      english: ['cat food', 'pet food', 'cat nutrition', 'pet supplies'],
      bangla: ['ক্যাট ফুড', 'বিড়ালের খাবার', 'পেট ফুড'],
      banglish: ['cat food', 'biraler khabar', 'pet food'],
    },
  },

  // ==================== AGRICULTURE & GARDENING ====================
  {
    slugKey: 'brac-seeds-vermicompost-set',
    categorySlug: 'agriculture-gardening',
    brand: 'BRAC Seeds',
    titleEn: 'BRAC Hybrid High Yield Vegetable Seeds Pack & Pure Vermicompost 5kg',
    titleBn: 'ব্র্যাক হাইব্রিড সবজি বীজ ও খাঁটি কেঁচো কম্পোস্ট জৈব সার ৫ কেজি',
    price: 550,
    originalPrice: 650,
    images: [
      'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&auto=format&fit=crop&q=80',
    ],
    shortDescription: '95% germination rate hybrid tomato, chili, eggplant seeds paired with 100% natural organic earthworm compost.',
    description: 'Ideal for rooftop gardening and agricultural farms in Bangladesh. Nourishes soil biology, retains water, and promotes chemical-free lush harvest.',
    specifications: [
      { group: 'Seed Quality', name: 'Purity & Germination', value: '98% Genetic Purity, 95% Germination Verified' },
      { group: 'Compost', name: 'Nutrient Profile', value: 'Rich in Nitrogen, Phosphorus, Potassium (NPK)' },
    ],
    variants: [
      { name: 'Fertilizer Pack', options: ['5kg Vermicompost', '10kg Farm Bag'], priceDifference: 350 },
    ],
    tags: ['seeds', 'fertilizer', 'vermicompost', 'agriculture', 'gardening', 'brac'],
    searchTerms: {
      english: ['seeds', 'fertilizer', 'gardening', 'agriculture'],
      bangla: ['বীজ', 'জৈব সার', 'কৃষি বীজ', 'বাগান'],
      banglish: ['seed', 'bij', 'sar', 'gardening'],
    },
  },
];
