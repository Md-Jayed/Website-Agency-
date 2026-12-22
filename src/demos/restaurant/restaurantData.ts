/**
 * Centralized bilingual content for the Chular Swad restaurant & cloud kitchen demo.
 * Fictional kitchen & dishes only — zero real brands, locations, or fake reviews.
 */

import type { Language } from '../../data/siteContent';

export type MenuCategoryId = 'rice' | 'burgers' | 'drinks' | 'desserts';

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: Record<Language, string>;
  description: Record<Language, string>;
  price: number;
  popular?: boolean;
  spiceLevel?: 'mild' | 'medium';
  accent: string;
  bgTint: string;
}

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
}

export const RESTAURANT_BRAND = {
  name: { en: 'Chular Swad', bn: 'চুলার স্বাদ' },
  whatsappNumber: '8801854191009',
  phonePlaceholder: '01XXX-XXXXXX',
};

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'rice',
    title: { en: 'Rice', bn: 'রাইস ও বিরিয়ানি' },
    subtitle: {
      en: 'Warm, fragrant bowls cooked fresh for lunch and dinner.',
      bn: 'দুপুর ও রাতের জন্য গরম ও সুগন্ধি রাইস বোল।',
    },
  },
  {
    id: 'burgers',
    title: { en: 'Burgers', bn: 'বার্গার' },
    subtitle: {
      en: 'Soft toasted buns with generous homemade sauces.',
      bn: 'নরম বান আর ঘরোয়া সসে তৈরি ভরপুর বার্গার।',
    },
  },
  {
    id: 'drinks',
    title: { en: 'Drinks', bn: 'পানীয়' },
    subtitle: {
      en: 'Chilled, refreshing cups to pair with every meal.',
      bn: 'খাবারের সাথে দারুণ মানানসই ঠান্ডা ও সতেজ পানীয়।',
    },
  },
  {
    id: 'desserts',
    title: { en: 'Desserts', bn: 'ডেজার্ট' },
    subtitle: {
      en: 'Sweet little finishes made in small daily batches.',
      bn: 'প্রতিদিন অল্প পরিমাণে তৈরি ঘরোয়া মিষ্টি পদ।',
    },
  },
];

export const RESTAURANT_MENU: MenuItem[] = [
  // Rice (5 items)
  {
    id: 'smoked-chicken-khichuri',
    category: 'rice',
    name: { en: 'Smoked Chicken Khichuri', bn: 'স্মোকড চিকেন খিচুড়ি' },
    description: {
      en: 'Soft bhuna khichuri topped with spiced roasted chicken and cucumber salad.',
      bn: 'নরম ভুনা খিচুড়ির সাথে মশলাদার চিকেন আর শসার সালাদ।',
    },
    price: 260,
    popular: true,
    spiceLevel: 'medium',
    accent: '#D97706',
    bgTint: '#FEF3C7',
  },
  {
    id: 'garlic-butter-rice-bowl',
    category: 'rice',
    name: { en: 'Garlic Butter Rice Bowl', bn: 'গার্লিক বাটার রাইস বোল' },
    description: {
      en: 'Fragrant butter rice served with pepper chicken strips and herb sauce.',
      bn: 'সুগন্ধি বাটার রাইস, পেপার চিকেন আর হালকা হার্ব সস।',
    },
    price: 240,
    spiceLevel: 'mild',
    accent: '#B45309',
    bgTint: '#FFEDD5',
  },
  {
    id: 'spicy-beef-tehari',
    category: 'rice',
    name: { en: 'Pepper Beef Tehari', bn: 'মরিচ বিফ তেহারি' },
    description: {
      en: 'Aromatic mustard-oil rice with tender slow-cooked beef cubes.',
      bn: 'সরিষার তেলের সুবাসে নরম গরুর মাংসের ঝাল তেহারি।',
    },
    price: 290,
    popular: true,
    spiceLevel: 'medium',
    accent: '#B91C1C',
    bgTint: '#FEE2E2',
  },
  {
    id: 'egg-fried-rice-combo',
    category: 'rice',
    name: { en: 'Golden Egg Fried Rice', bn: 'গোল্ডেন এগ ফ্রাইড রাইস' },
    description: {
      en: 'Wok-tossed rice with egg, sweet corn, spring onion, and crispy chicken.',
      bn: 'ডিম, ভুট্টা ও পেঁয়াজকলিসহ ফ্রাইড রাইস ও ক্রিস্পি চিকেন।',
    },
    price: 220,
    spiceLevel: 'mild',
    accent: '#CA8A04',
    bgTint: '#FEF9C3',
  },
  {
    id: 'herb-chicken-polao',
    category: 'rice',
    name: { en: 'Creamy Chicken Polao', bn: 'মোরগ পোলাও (ঘরোয়া)' },
    description: {
      en: 'Classic mild polao with juicy braised chicken leg and boiled egg.',
      bn: 'হালকা মশলায় ঘরোয়া মোরগ পোলাও, সাথে একটি ডিম।',
    },
    price: 280,
    spiceLevel: 'mild',
    accent: '#EA580C',
    bgTint: '#FFF1E6',
  },

  // Burgers (5 items)
  {
    id: 'crispy-chili-chicken-burger',
    category: 'burgers',
    name: { en: 'Crispy Chili Chicken Burger', bn: 'ক্রিস্পি চিলি চিকেন বার্গার' },
    description: {
      en: 'Crunchy chicken fillet, fresh lettuce, cheese slice, and house chili mayo.',
      bn: 'মচমচে চিকেন প্যাটি, চিজ, লেটুস আর ঘরোয়া চিলি মেয়ো।',
    },
    price: 230,
    popular: true,
    spiceLevel: 'medium',
    accent: '#C92A2A',
    bgTint: '#FFE3E3',
  },
  {
    id: 'double-cheese-smash',
    category: 'burgers',
    name: { en: 'Double Cheese Beef Smash', bn: 'ডাবল চিজ বিফ স্ম্যাশ' },
    description: {
      en: 'Two juicy smashed beef patties layered with melted cheddar and pickles.',
      bn: 'দুটি জুসি বিফ প্যাটি, গলানো চিজ আর টক-মিষ্টি পিকল।',
    },
    price: 310,
    popular: true,
    spiceLevel: 'mild',
    accent: '#9A3412',
    bgTint: '#FFEDD5',
  },
  {
    id: 'smoky-bbq-chicken-bun',
    category: 'burgers',
    name: { en: 'Smoky BBQ Chicken Bun', bn: 'স্মোকি বিবিকিউ চিকেন বার্গার' },
    description: {
      en: 'Grilled chicken glazed in smoky BBQ sauce with crunchy slaw.',
      bn: 'গ্রিল্ড চিকেন, স্মোকি বিবিকিউ সস আর তাজা বাঁধাকপি সালাদ।',
    },
    price: 250,
    spiceLevel: 'mild',
    accent: '#B91C1C',
    bgTint: '#FEE2E2',
  },
  {
    id: 'classic-egg-cheese-burger',
    category: 'burgers',
    name: { en: 'Classic Egg & Cheese Burger', bn: 'ক্লাসিক এগ ও চিজ বার্গার' },
    description: {
      en: 'Soft butter bun with seasoned omelette, melted cheese, and sweet mustard.',
      bn: 'নরম বাটার বান, মশলাদার ডিম, চিজ আর হালকা মাস্টার্ড সস।',
    },
    price: 170,
    spiceLevel: 'mild',
    accent: '#D97706',
    bgTint: '#FEF3C7',
  },
  {
    id: 'fiery-naga-chicken-burger',
    category: 'burgers',
    name: { en: 'Naga Crunch Chicken Burger', bn: 'নাগা ক্রাঞ্চ চিকেন বার্গার' },
    description: {
      en: 'Extra-crispy chicken tossed with bright naga sauce and cool ranch dip.',
      bn: 'মচমচে চিকেনে ঝাল নাগা সস আর ঠান্ডা ক্রিম সসের ব্যালেন্স।',
    },
    price: 260,
    spiceLevel: 'medium',
    accent: '#991B1B',
    bgTint: '#FFE4E6',
  },

  // Drinks (5 items)
  {
    id: 'fresh-mint-lemonade',
    category: 'drinks',
    name: { en: 'Mint Lime Cooler', bn: 'পুদিনা লেবুর শরবত' },
    description: {
      en: 'Freshly squeezed lime, crushed mint leaves, and a pinch of rock salt.',
      bn: 'তাজা লেবুর রস, পুদিনা পাতা আর বিট লবণের ঠান্ডা শরবত।',
    },
    price: 90,
    popular: true,
    accent: '#15803D',
    bgTint: '#DCFCE7',
  },
  {
    id: 'spiced-borhani',
    category: 'drinks',
    name: { en: 'House Spiced Borhani', bn: 'ঘরোয়া বোরহানি' },
    description: {
      en: 'Thick chilled yogurt drink blended with cumin, mint, and gentle spice.',
      bn: 'টক দই, জিরা ও পুদিনায় তৈরি ঠান্ডা ঘরোয়া বোরহানি।',
    },
    price: 80,
    accent: '#65A30D',
    bgTint: '#ECFCCB',
  },
  {
    id: 'iced-chocolate-milk',
    category: 'drinks',
    name: { en: 'Cold Choco Shake', bn: 'কোল্ড চকো শেক' },
    description: {
      en: 'Smooth cocoa milk shake served cold with a light chocolate drizzle.',
      bn: 'ঘন দুধ ও কোকোয় তৈরি ঠান্ডা ও ক্রিমি চকলেট শেক।',
    },
    price: 150,
    accent: '#7C2D12',
    bgTint: '#FFEDD5',
  },
  {
    id: 'mango-lassi',
    category: 'drinks',
    name: { en: 'Sweet Mango Lassi', bn: 'মিষ্টি ম্যাংগো লাচ্ছি' },
    description: {
      en: 'Creamy yogurt blended with sweet ripe mango pulp.',
      bn: 'মিষ্টি পাকা আম আর ঠান্ডা দইয়ের ঘন লাচ্ছি।',
    },
    price: 140,
    accent: '#D97706',
    bgTint: '#FEF3C7',
  },
  {
    id: 'rose-falooda-drink',
    category: 'drinks',
    name: { en: 'Chilled Rose Milk', bn: 'ঠান্ডা রোজ মিল্ক' },
    description: {
      en: 'Lightly sweetened chilled milk with rose essence and basil seeds.',
      bn: 'গোলাপের সুবাস আর তোকমা দানাসহ হালকা মিষ্টি ঠান্ডা দুধ।',
    },
    price: 110,
    accent: '#BE123C',
    bgTint: '#FFE4E6',
  },

  // Desserts (5 items)
  {
    id: 'baked-caramel-pudding',
    category: 'desserts',
    name: { en: 'Caramel Egg Pudding', bn: 'ক্যারামেল পুডিং' },
    description: {
      en: 'Silky homemade milk pudding with rich golden caramel glaze.',
      bn: 'নরম ও মোলায়েম ঘরোয়া দুধ-ডিমের পুডিং, সাথে সোনালি ক্যারামেল।',
    },
    price: 120,
    popular: true,
    accent: '#B45309',
    bgTint: '#FEF3C7',
  },
  {
    id: 'warm-fudge-brownie',
    category: 'desserts',
    name: { en: 'Rich Cocoa Brownie', bn: 'ফাজ চকলেট ব্রাউনি' },
    description: {
      en: 'Soft dark cocoa square baked gently for a tender fudge bite.',
      bn: 'নরম ও ঘন ডার্ক চকলেট ব্রাউনির দারুণ মিষ্টি স্লাইস।',
    },
    price: 160,
    accent: '#78350F',
    bgTint: '#FDE68A',
  },
  {
    id: 'shahi-firni-cup',
    category: 'desserts',
    name: { en: 'Chilled Cardamom Firni', bn: 'ঠান্ডা এলাচ ফিরনি' },
    description: {
      en: 'Slow-simmered milk and fragrant rice dessert topped with chopped nuts.',
      bn: 'ঘন দুধ ও এলাচের সুবাসে তৈরি ঠান্ডা ফিরনি, ওপরে বাদাম কুচি।',
    },
    price: 130,
    accent: '#EA580C',
    bgTint: '#FFF1E6',
  },
  {
    id: 'sweet-doi-cup',
    category: 'desserts',
    name: { en: 'Creamy Sweet Doi', bn: 'ঘরোয়া মিষ্টি দই' },
    description: {
      en: 'Small chilled cup of thick, lightly caramelized sweet yogurt.',
      bn: 'ছোট কাপে ঘন ও হালকা মিষ্টি ঘরোয়া দই।',
    },
    price: 100,
    accent: '#C2410C',
    bgTint: '#FFEDD5',
  },
  {
    id: 'vanilla-cupcake',
    category: 'desserts',
    name: { en: 'Berry Cream Cupcake', bn: 'বেরি ক্রিম কাপকেক' },
    description: {
      en: 'Fluffy vanilla sponge crowned with light strawberry cream swirl.',
      bn: 'নরম ভ্যানিলা স্পঞ্জ কেকের ওপর হালকা স্ট্রবেরি ক্রিম।',
    },
    price: 110,
    accent: '#E11D48',
    bgTint: '#FFE4E6',
  },
];

export const RESTAURANT_COPY: Record<
  Language,
  {
    topBarLabel: string;
    backToZairasoft: string;
    nav: { home: string; menu: string; contact: string };
    orderBtn: string;
    hero: {
      kicker: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      note: string;
    };
    popular: {
      kicker: string;
      title: string;
      subtitle: string;
      seeMenu: string;
    };
    howItWorks: {
      kicker: string;
      title: string;
      steps: Array<{ num: string; title: string; body: string }>;
    };
    hours: {
      kicker: string;
      title: string;
      rows: Array<{ label: string; time: string }>;
      cta: string;
    };
    menuPage: {
      kicker: string;
      title: string;
      subtitle: string;
      orderItem: string;
      popularBadge: string;
      sampleNote: string;
    };
    contactPage: {
      kicker: string;
      title: string;
      subtitle: string;
      whatsappTitle: string;
      whatsappDesc: string;
      whatsappBtn: string;
      phoneTitle: string;
      phoneDesc: string;
      hoursTitle: string;
      guideTitle: string;
      guideSteps: string[];
      sampleNote: string;
    };
    footer: {
      tagline: string;
      sampleNotice: string;
      rights: string;
    };
    whatsappGeneralMsg: string;
  }
> = {
  bn: {
    topBarLabel: 'নমুনা ডিজাইন | Sample design by Zairasoft',
    backToZairasoft: 'জাইরাসফটে ফিরে যান',
    nav: {
      home: 'হোম',
      menu: 'মেনু',
      contact: 'যোগাযোগ',
    },
    orderBtn: 'হোয়াটসঅ্যাপে অর্ডার',
    hero: {
      kicker: 'গরম · তাজা · ঘরোয়া স্বাদ',
      title: 'মন ভরে খাওয়ার মতো তাজা খাবার, এখন এক মেসেজেই',
      subtitle:
        'রাইস বোল, ক্রিস্পি বার্গার, ঠান্ডা শরবত আর ঘরোয়া ডেজার্ট—পছন্দের খাবার বেছে নিয়ে সরাসরি হোয়াটসঅ্যাপে অর্ডার করুন।',
      primaryCta: 'হোয়াটসঅ্যাপে অর্ডার করুন',
      secondaryCta: 'পুরো মেনু দেখুন',
      note: 'নমুনা ক্লাউড কিচেন ওয়েবসাইট · কোনো আসল দোকান বা ঠিকানা নয়',
    },
    popular: {
      kicker: 'জনপ্রিয় পদ',
      title: 'সবাই যা বেশি পছন্দ করে',
      subtitle: 'নমুনা মেনু থেকে বাছাই করা কয়েকটি জনপ্রিয় খাবার।',
      seeMenu: 'সব ২০টি খাবার দেখুন',
    },
    howItWorks: {
      kicker: 'কীভাবে অর্ডার করবেন',
      title: 'মাত্র ৩টি সহজ ধাপে অর্ডার',
      steps: [
        {
          num: '০১',
          title: 'মেনু থেকে পছন্দ করুন',
          body: 'রাইস, বার্গার, পানীয় বা ডেজার্ট বিভাগ থেকে পছন্দের খাবার বেছে নিন।',
        },
        {
          num: '০২',
          title: 'হোয়াটসঅ্যাপ বাটনে চাপুন',
          body: 'খাবারের নামসহ প্রস্তুত মেসেজটি সরাসরি হোয়াটসঅ্যাপে খুলে যাবে।',
        },
        {
          num: '০৩',
          title: 'সময় নিশ্চিত করুন',
          body: 'কয়টি লাগবে আর কখন চাই জানালেই অর্ডার নিশ্চিত হয়ে যাবে।',
        },
      ],
    },
    hours: {
      kicker: 'খোলার সময়',
      title: 'প্রতিদিন কখন খোলা থাকি',
      rows: [
        { label: 'শনি – বৃহস্পতিবার', time: 'দুপুর ১২:০০ – রাত ১১:০০' },
        { label: 'শুক্রবার', time: 'দুপুর ২:০০ – রাত ১১:৩০' },
        { label: 'অর্ডার নেওয়ার শেষ সময়', time: 'রাত ১০:৩০ পর্যন্ত' },
      ],
      cta: 'হোয়াটসঅ্যাপে মেসেজ দিন',
    },
    menuPage: {
      kicker: 'আমাদের মেনু',
      title: 'পছন্দের খাবার বেছে নিন',
      subtitle:
        'প্রতিটি খাবারের পাশে দেওয়া বাটনে চাপলেই খাবারের নামসহ হোয়াটসঅ্যাপ মেসেজ তৈরি হয়ে যাবে।',
      orderItem: 'হোয়াটসঅ্যাপে অর্ডার',
      popularBadge: 'জনপ্রিয়',
      sampleNote: 'এটি একটি নমুনা মেনু ও কাল্পনিক দাম। কোনো আসল অর্ডার নেওয়া হয় না।',
    },
    contactPage: {
      kicker: 'যোগাযোগ ও অর্ডার',
      title: 'সহজেই অর্ডার বা প্রশ্ন করুন',
      subtitle: 'হোয়াটসঅ্যাপে মেসেজ পাঠান অথবা নিচের অর্ডার গাইডটি দেখে নিন।',
      whatsappTitle: 'হোয়াটসঅ্যাপে সরাসরি অর্ডার',
      whatsappDesc: 'সবচেয়ে দ্রুত উত্তর ও অর্ডার নিশ্চিত করার জন্য নমুনা হোয়াটসঅ্যাপ বাটন।',
      whatsappBtn: 'হোয়াটসঅ্যাপ খুলুন',
      phoneTitle: 'ফোন নম্বর (নমুনা)',
      phoneDesc: 'কথা বলার জন্য প্লেসহোল্ডার ফোন নম্বর।',
      hoursTitle: 'খোলার সময়',
      guideTitle: 'সংক্ষিপ্ত অর্ডার গাইড',
      guideSteps: [
        'মেনু পেজ থেকে পছন্দের খাবার বাছাই করুন।',
        'প্রতিটি খাবারের নিচে থাকা “হোয়াটসঅ্যাপে অর্ডার” বাটনে ট্যাপ করুন।',
        'মেসেজে পরিমাণ লিখে পাঠিয়ে দিন।',
        'ডেলিভারি সময় ও বিল সম্পর্কে উত্তর পেয়ে অর্ডার কনফার্ম করুন।',
      ],
      sampleNote: 'নমুনা ডিজাইন: কোনো আসল ঠিকানা বা লোকেশন ব্যবহার করা হয়নি।',
    },
    footer: {
      tagline: 'গরম ও তাজা খাবারের জন্য সহজ ও আন্তরিক একটি নমুনা ক্লাউড কিচেন ওয়েবসাইট।',
      sampleNotice:
        'চুলার স্বাদ একটি কাল্পনিক নমুনা ডিজাইন। কোনো আসল রেস্টুরেন্ট নয়।',
      rights: 'চুলার স্বাদ · নমুনা ডিজাইন',
    },
    whatsappGeneralMsg: 'হ্যালো! চুলার স্বাদ নমুনা মেনু থেকে অর্ডার করতে চাই।',
  },

  en: {
    topBarLabel: 'নমুনা ডিজাইন | Sample design by Zairasoft',
    backToZairasoft: 'Back to Zairasoft',
    nav: {
      home: 'Home',
      menu: 'Menu',
      contact: 'Contact',
    },
    orderBtn: 'Order on WhatsApp',
    hero: {
      kicker: 'Fresh · Warm · Made to order',
      title: 'Comforting meals cooked fresh, ordered in one tap',
      subtitle:
        'From fragrant rice bowls and crispy burgers to chilled drinks and sweet treats—pick your dish and send a prefilled WhatsApp order in seconds.',
      primaryCta: 'Order on WhatsApp',
      secondaryCta: 'Browse Full Menu',
      note: 'Sample cloud kitchen website · Fictional kitchen, no address',
    },
    popular: {
      kicker: 'Popular dishes',
      title: 'Crowd favorites from our sample menu',
      subtitle: 'Tap any dish below to open a prefilled WhatsApp message.',
      seeMenu: 'See full 20-item menu',
    },
    howItWorks: {
      kicker: 'How ordering works',
      title: 'Three simple steps to your meal',
      steps: [
        {
          num: '01',
          title: 'Pick your dishes',
          body: 'Browse Rice, Burgers, Drinks, and Desserts with clear Taka prices.',
        },
        {
          num: '02',
          title: 'Tap WhatsApp order',
          body: 'A ready message naming your dish opens straight inside WhatsApp.',
        },
        {
          num: '03',
          title: 'Confirm quantity',
          body: 'Send how many plates you need and confirm timing in chat.',
        },
      ],
    },
    hours: {
      kicker: 'Opening hours',
      title: 'Kitchen open daily',
      rows: [
        { label: 'Saturday – Thursday', time: '12:00 PM – 11:00 PM' },
        { label: 'Friday', time: '2:00 PM – 11:30 PM' },
        { label: 'Last order accepted', time: '10:30 PM' },
      ],
      cta: 'Message on WhatsApp',
    },
    menuPage: {
      kicker: 'Full menu',
      title: 'Pick what you are craving',
      subtitle:
        'Every item includes an Order on WhatsApp button with the dish name ready to send.',
      orderItem: 'Order on WhatsApp',
      popularBadge: 'Popular',
      sampleNote: 'Sample menu and fictional prices only. No real orders are processed.',
    },
    contactPage: {
      kicker: 'Contact',
      title: 'Order or say hello',
      subtitle: 'Reach out on WhatsApp or review the quick guide below.',
      whatsappTitle: 'Order on WhatsApp',
      whatsappDesc: 'Fastest way to check availability and confirm a sample order.',
      whatsappBtn: 'Open WhatsApp',
      phoneTitle: 'Phone (placeholder)',
      phoneDesc: 'Sample phone placeholder for display only.',
      hoursTitle: 'Opening hours',
      guideTitle: 'Short how-to-order guide',
      guideSteps: [
        'Open the Menu page and choose your favorite dishes.',
        'Tap the “Order on WhatsApp” button on any dish card.',
        'Add your quantity in the prefilled WhatsApp message and send.',
        'Wait for a quick confirmation reply with estimated preparation time.',
      ],
      sampleNote: 'Sample design only. No physical address or location is listed.',
    },
    footer: {
      tagline: 'Warm, friendly sample cloud kitchen website built around quick WhatsApp ordering.',
      sampleNotice:
        'Chular Swad is a fictional sample design by Zairasoft. Not a real restaurant.',
      rights: 'Chular Swad · Sample Design',
    },
    whatsappGeneralMsg: 'Hello! I would like to place an order from the Chular Swad sample menu.',
  },
};

export function formatRestaurantTaka(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString('en-US');
  if (lang === 'bn') {
    const banglaDigits = '০১২৩৪৫৬৭৮৯';
    return `৳${formatted.replace(/\d/g, (d) => banglaDigits[Number(d)])}`;
  }
  return `৳${formatted}`;
}

export function buildDishWhatsAppUrl(item: MenuItem, lang: Language): string {
  const priceText = formatRestaurantTaka(item.price, lang);
  const message =
    lang === 'bn'
      ? `হ্যালো! আমি চুলার স্বাদ (নমুনা মেনু) থেকে "${item.name.bn}" (${priceText}) অর্ডার করতে চাই।`
      : `Hello! I would like to order "${item.name.en}" (${priceText}) from Chular Swad (sample menu).`;
  return `https://wa.me/${RESTAURANT_BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(text: string): string {
  return `https://wa.me/${RESTAURANT_BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
