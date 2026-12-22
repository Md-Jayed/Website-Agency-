/**
 * Centralized catalog & bilingual copy for the Sutakothon fashion demo.
 * Fictional sample store only — no real brands, addresses, or backend.
 */

import type { Language } from '../../data/siteContent';

export type FashionCategoryId =
  | 'all'
  | 'saree'
  | 'panjabi'
  | 'kurti'
  | 'casual'
  | 'accessories';

export type GarmentKind =
  | 'saree'
  | 'panjabi'
  | 'kurti'
  | 'tee'
  | 'polo'
  | 'shirt'
  | 'shawl'
  | 'tote';

export interface ProductColorOption {
  id: string;
  hex: string;
  label: Record<Language, string>;
}

export interface FashionProduct {
  slug: string;
  category: Exclude<FashionCategoryId, 'all'>;
  kind: GarmentKind;
  price: number;
  compareAt?: number;
  featured?: boolean;
  isNew?: boolean;
  tag?: Record<Language, string>;
  backdrop: string;
  accent: string;
  sizes: string[];
  colors: ProductColorOption[];
  name: Record<Language, string>;
  shortDesc: Record<Language, string>;
  description: Record<Language, string>;
  fabricNote: Record<Language, string>;
}

export const FASHION_BRAND = {
  name: { en: 'Sutakothon', bn: 'সুতাকথন' },
  tagline: {
    en: 'Everyday fabrics, thoughtfully cut.',
    bn: 'প্রতিদিনের আরামদায়ক পোশাক, সহজ ডিজাইন।',
  },
  freeDeliveryThreshold: 3000,
  deliveryInsideCity: 60,
  deliveryOutsideCity: 120,
};

export const FASHION_CATEGORIES: Array<{
  id: FashionCategoryId;
  label: Record<Language, string>;
  subtitle: Record<Language, string>;
  swatch: string;
  accent: string;
}> = [
  {
    id: 'all',
    label: { en: 'All', bn: 'সবগুলো' },
    subtitle: { en: 'Every piece', bn: 'সব কালেকশন' },
    swatch: '#F6ECEF',
    accent: '#141214',
  },
  {
    id: 'saree',
    label: { en: 'Saree', bn: 'শাড়ি' },
    subtitle: { en: 'Cotton & soft weaves', bn: 'সুতি ও নরম বুনন' },
    swatch: '#F7E3EA',
    accent: '#9F3A5E',
  },
  {
    id: 'panjabi',
    label: { en: 'Panjabi', bn: 'পাঞ্জাবি' },
    subtitle: { en: 'Clean everyday cuts', bn: 'পরিপাটি ও আরামদায়ক' },
    swatch: '#E7E9EC',
    accent: '#232830',
  },
  {
    id: 'kurti',
    label: { en: 'Kurti & Sets', bn: 'কুর্তি ও সেট' },
    subtitle: { en: 'Light daily wear', bn: 'হালকা নিত্যদিনের পোশাক' },
    swatch: '#F4E8EE',
    accent: '#7D3B55',
  },
  {
    id: 'casual',
    label: { en: 'Casual', bn: 'ক্যাজুয়াল' },
    subtitle: { en: 'Tees, polos & shirts', bn: 'টি-শার্ট, পোলো ও শার্ট' },
    swatch: '#E8ECEA',
    accent: '#26322E',
  },
  {
    id: 'accessories',
    label: { en: 'Accessories', bn: 'অনুষঙ্গ' },
    subtitle: { en: 'Shawls & everyday bags', bn: 'শাল ও ক্যানভাস ব্যাগ' },
    swatch: '#F1EAE3',
    accent: '#634636',
  },
];

export const FASHION_PRODUCTS: FashionProduct[] = [
  {
    slug: 'blush-cotton-muslin-saree',
    category: 'saree',
    kind: 'saree',
    price: 2450,
    compareAt: 2800,
    featured: true,
    isNew: true,
    tag: { en: 'New', bn: 'নতুন' },
    backdrop: '#F7E5EC',
    accent: '#9F3A5E',
    sizes: ['Free Size'],
    colors: [
      { id: 'blush', hex: '#D98CA6', label: { en: 'Soft Blush', bn: 'হালকা গোলাপি' } },
      { id: 'ivory', hex: '#EDE3D6', label: { en: 'Warm Ivory', bn: 'আইভরি' } },
      { id: 'plum', hex: '#6E3249', label: { en: 'Deep Plum', bn: 'গাঢ় প্লাম' } },
    ],
    name: {
      en: 'Blush Cotton Muslin Saree',
      bn: 'ব্লাশ সুতি মসলিন শাড়ি',
    },
    shortDesc: {
      en: 'Airy weave with a minimal woven border.',
      bn: 'হালকা বুনন আর ছিমছাম পাড়।',
    },
    description: {
      en: 'Woven for humid days and family gatherings alike. Falls softly without feeling heavy, with a subtle tonal border that pairs easily with any blouse.',
      bn: 'গরমের দিন বা পারিবারিক আয়োজন—সব জায়গাতেই পরার জন্য দারুণ আরামদায়ক। হালকা ওজনের হওয়ায় সহজে সামলানো যায়।',
    },
    fabricNote: {
      en: 'Soft cotton muslin · 12 haat with blouse piece · Gentle hand wash',
      bn: 'নরম সুতি মসলিন · ব্লাউজ পিসসহ ১২ হাত · হালকা হাতে ধোবেন',
    },
  },
  {
    slug: 'midnight-linen-panjabi',
    category: 'panjabi',
    kind: 'panjabi',
    price: 1650,
    featured: true,
    isNew: true,
    tag: { en: 'Best Pick', bn: 'পছন্দের' },
    backdrop: '#E5E7EB',
    accent: '#1E2024',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { id: 'black', hex: '#1B1A1D', label: { en: 'Charcoal Black', bn: 'কালো' } },
      { id: 'slate', hex: '#4B5563', label: { en: 'Slate Grey', bn: 'ছাই রঙ' } },
      { id: 'sand', hex: '#C8B8A2', label: { en: 'Warm Sand', bn: 'বালি রঙ' } },
    ],
    name: {
      en: 'Midnight Linen Panjabi',
      bn: 'মিডনাইট লিনেন পাঞ্জাবি',
    },
    shortDesc: {
      en: 'Tailored straight fit in breathable linen-cotton.',
      bn: 'আরামদায়ক লিনেন-সুতি কাপড়ে স্মার্ট কাটিং।',
    },
    description: {
      en: 'A clean, understated panjabi with neat tonal buttons and side pockets. Works smoothly for Friday prayers, dinners, or casual office days.',
      bn: 'ছিমছাম বাটন আর দুই পাশে পকেটসহ একদম পরিপাটি ডিজাইন। দাওয়াত, জুম্মা বা নিত্যদিনের পরার জন্য মানানসই।',
    },
    fabricNote: {
      en: 'Cotton-linen blend · Straight cut · Cold machine wash',
      bn: 'কটন-লিনেন ব্লেন্ড · স্ট্রেইট কাট · ঠান্ডা পানিতে ধোবেন',
    },
  },
  {
    slug: 'rose-stitch-cotton-kurti',
    category: 'kurti',
    kind: 'kurti',
    price: 1290,
    featured: true,
    tag: { en: 'Popular', bn: 'জনপ্রিয়' },
    backdrop: '#F5E4EC',
    accent: '#A03F62',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { id: 'rose', hex: '#CC7391', label: { en: 'Dusty Rose', bn: 'ডাস্টি রোজ' } },
      { id: 'cream', hex: '#EFE8DF', label: { en: 'Off-White', bn: 'অফ-হোয়াইট' } },
    ],
    name: {
      en: 'Rose Stitch Cotton Kurti',
      bn: 'রোজ স্টিচ কটন কুর্তি',
    },
    shortDesc: {
      en: 'Light daily kurti with clean thread detail.',
      bn: 'সূক্ষ্ম সুতার কাজসহ প্রতিদিনের হালকা কুর্তি।',
    },
    description: {
      en: 'Made from pre-washed soft cotton that keeps its shape after washing. Minimal neck stitching adds a refined finish without overdoing it.',
      bn: 'ধোয়ার পরও রঙ ও মাপ ঠিক থাকে এমন নরম সুতি কাপড়ে তৈরি। গলায় হালকা সুতার কাজ আলাদা সৌন্দর্য দেয়।',
    },
    fabricNote: {
      en: '100% soft combed cotton · Knee length · Easy iron',
      bn: '১০০% নরম সুতি · হাঁটু পর্যন্ত লম্বা · সহজে ইস্ত্রি করা যায়',
    },
  },
  {
    slug: 'heavyweight-charcoal-tee',
    category: 'casual',
    kind: 'tee',
    price: 680,
    featured: true,
    isNew: true,
    backdrop: '#E7E6E8',
    accent: '#232024',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { id: 'charcoal', hex: '#232124', label: { en: 'Charcoal', bn: 'চারকোল' } },
      { id: 'blush', hex: '#E3B0C1', label: { en: 'Muted Pink', bn: 'হালকা গোলাপি' } },
      { id: 'white', hex: '#F3F1EE', label: { en: 'Chalk White', bn: 'সাদা' } },
    ],
    name: {
      en: 'Heavyweight Charcoal Tee',
      bn: 'হেভিওয়েট চারকোল টি-শার্ট',
    },
    shortDesc: {
      en: 'Relaxed everyday t-shirt with thick ribbed collar.',
      bn: 'মজবুত কলার ও আরামদায়ক ফিট টি-শার্ট।',
    },
    description: {
      en: 'Cut slightly relaxed so it drapes nicely without clinging. Thick 220 GSM cotton knit keeps the neckline crisp wash after wash.',
      bn: 'গলার রিব মজবুত থাকায় বারবার ধুলেও ঢিলে হয় না। ২২০ জিএসএম কাপড়ে প্রতিদিনের পরার জন্য দারুণ আরামদায়ক।',
    },
    fabricNote: {
      en: '220 GSM cotton jersey · Relaxed fit · Unisex sizing',
      bn: '২২০ জিএসএম কটন জার্সি · রিল্যাক্সড ফিট · সবার জন্য মানানসই',
    },
  },
  {
    slug: 'ivory-gold-border-saree',
    category: 'saree',
    kind: 'saree',
    price: 3200,
    tag: { en: 'Limited', bn: 'সীমিত' },
    backdrop: '#F3ECE2',
    accent: '#8D663B',
    sizes: ['Free Size'],
    colors: [
      { id: 'ivory', hex: '#E8DCC8', label: { en: 'Ivory Gold', bn: 'আইভরি গোল্ড' } },
      { id: 'rose', hex: '#DFB6C1', label: { en: 'Blush Border', bn: 'গোলাপি পাড়' } },
    ],
    name: {
      en: 'Ivory Gold-Border Saree',
      bn: 'আইভরি গোল্ড-পাড় শাড়ি',
    },
    shortDesc: {
      en: 'Graceful weave crafted for festive occasions.',
      bn: 'উৎসব ও দাওয়াতের জন্য মার্জিত ডিজাইনের শাড়ি।',
    },
    description: {
      en: 'Subtle metallic threads trace the border for a soft celebratory shine without feeling stiff or loud.',
      bn: 'চকমকে নয়, বরং মার্জিত ও স্নিগ্ধ সোনালি পাড়ে তৈরি। যেকোনো বিশেষ অনুষ্ঠানে সহজেই মানিয়ে যায়।',
    },
    fabricNote: {
      en: 'Half-silk cotton blend · Dry clean recommended',
      bn: 'হাফ-সিল্ক কটন ব্লেন্ড · ড্রাই ক্লিন করলে ভালো থাকে',
    },
  },
  {
    slug: 'soft-olive-everyday-panjabi',
    category: 'panjabi',
    kind: 'panjabi',
    price: 1450,
    backdrop: '#E7EBE7',
    accent: '#3F5243',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { id: 'olive', hex: '#586959', label: { en: 'Soft Olive', bn: 'অলিভ' } },
      { id: 'black', hex: '#202022', label: { en: 'Black', bn: 'কালো' } },
    ],
    name: {
      en: 'Soft Olive Everyday Panjabi',
      bn: 'অলিভ এভরিডে পাঞ্জাবি',
    },
    shortDesc: {
      en: 'Cool washed cotton with a relaxed collar.',
      bn: 'নরম সুতি কাপড় ও আরামদায়ক কলার।',
    },
    description: {
      en: 'Made for effortless day wear. Breathable weave keeps you cool outdoors while keeping a neat silhouette.',
      bn: 'বাইরে চলাফেরা বা সারাদিন পরার জন্য খুব আরামদায়ক। গরমে ঘাম শোষণ করে আর খুব পরিপাটি দেখায়।',
    },
    fabricNote: {
      en: '100% breathable cotton · Regular fit',
      bn: '১০০% সুতি · রেগুলার ফিট',
    },
  },
  {
    slug: 'pastel-block-print-three-piece',
    category: 'kurti',
    kind: 'kurti',
    price: 2150,
    compareAt: 2400,
    isNew: true,
    backdrop: '#F4E9EE',
    accent: '#8E4964',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { id: 'mauve', hex: '#C792A7', label: { en: 'Soft Mauve', bn: 'হালকা বেগুনি-গোলাপি' } },
      { id: 'sage', hex: '#9FB3A6', label: { en: 'Pale Sage', bn: 'হালকা সবুজ' } },
    ],
    name: {
      en: 'Pastel Block-Print Three-Piece',
      bn: 'প্যাস্টেল ব্লক-প্রিন্ট থ্রি-পিস',
    },
    shortDesc: {
      en: 'Matching cotton kameej, salwar and airy dupatta.',
      bn: 'ম্যাচিং সুতি কামিজ, সালোয়ার ও হালকা ওড়না।',
    },
    description: {
      en: 'A coordinated three-piece set printed in soft, calm tones. Ready to wear comfortably through long daytime schedules.',
      bn: 'শান্ত প্যাস্টেল রঙে তৈরি পুরো থ্রি-পিস সেট। সারাদিনের কাজে বা বেড়াতে যাওয়ার জন্য একদম পারফেক্ট।',
    },
    fabricNote: {
      en: '3-piece stitched cotton set · Wash separately first time',
      bn: 'সেলাই করা ৩-পিস সুতি সেট · প্রথমবার আলাদা ধোবেন',
    },
  },
  {
    slug: 'crisp-knit-cotton-polo',
    category: 'casual',
    kind: 'polo',
    price: 850,
    backdrop: '#EAECEF',
    accent: '#2D343D',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { id: 'ivory', hex: '#ECE9E4', label: { en: 'Soft White', bn: 'সাদা' } },
      { id: 'ink', hex: '#1F242B', label: { en: 'Ink Black', bn: 'কালো' } },
      { id: 'rose', hex: '#CE8FA4', label: { en: 'Dusty Pink', bn: 'ডাস্টি পিংক' } },
    ],
    name: {
      en: 'Crisp Knit Cotton Polo',
      bn: 'ক্রিস্প নিট কটন পোলো',
    },
    shortDesc: {
      en: 'Clean button placket with soft piqué texture.',
      bn: 'পরিপাটি কলার ও নরম নিট সুতি কাপড়।',
    },
    description: {
      en: 'Smart enough for casual meetings and relaxed enough for weekends. Holds a crisp collar shape all day.',
      bn: 'অফিস বা আড্ডা—দুই জায়গাতেই মানানসই। সারাদিন কলারটা পরিপাটি থাকে।',
    },
    fabricNote: {
      en: 'Cotton piqué knit · Tailored regular fit',
      bn: 'কটন পিকে নিট · রেগুলার ফিট',
    },
  },
  {
    slug: 'dusk-rose-winter-shawl',
    category: 'accessories',
    kind: 'shawl',
    price: 1150,
    backdrop: '#F4E6EB',
    accent: '#883D58',
    sizes: ['Free Size'],
    colors: [
      { id: 'dusk', hex: '#BC748E', label: { en: 'Dusk Rose', bn: 'ডাস্ক রোজ' } },
      { id: 'cocoa', hex: '#5E463F', label: { en: 'Warm Cocoa', bn: 'কোকো' } },
    ],
    name: {
      en: 'Dusk Rose Winter Shawl',
      bn: 'ডাস্ক রোজ নরম শাল',
    },
    shortDesc: {
      en: 'Lightweight warmth with hand-twisted fringe.',
      bn: 'হালকা ওমের সাথে সুন্দর ঝালর ডিজাইন।',
    },
    description: {
      en: 'Soft enough to drape over sarees, kurtis, or evening coats during cool evenings.',
      bn: 'হালকা শীতের সন্ধ্যায় শাড়ি বা কুর্তির সাথে জড়িয়ে নেওয়ার জন্য খুব নরম ও আরামদায়ক।',
    },
    fabricNote: {
      en: 'Brushed cotton-viscose weave · 40" × 82"',
      bn: 'সফট কটন-ভিসকস বুনন · লম্বা ৪ হাতের বেশি',
    },
  },
  {
    slug: 'everyday-canvas-tote-bag',
    category: 'accessories',
    kind: 'tote',
    price: 790,
    backdrop: '#EFEAE3',
    accent: '#4F3E34',
    sizes: ['Free Size'],
    colors: [
      { id: 'natural', hex: '#E4D8C8', label: { en: 'Natural Canvas', bn: 'ক্যানভাস ক্রিম' } },
      { id: 'black', hex: '#222022', label: { en: 'Jet Black', bn: 'কালো' } },
    ],
    name: {
      en: 'Everyday Canvas Tote Bag',
      bn: 'এভরিডে ক্যানভাস টোট ব্যাগ',
    },
    shortDesc: {
      en: 'Sturdy shoulder straps with inner zip pocket.',
      bn: 'মজবুত হাতল আর ভেতরে জিপার পকেটসহ ব্যাগ।',
    },
    description: {
      en: 'Built for books, groceries, or daily office essentials. Reinforced seams carry weight comfortably.',
      bn: 'বই, অফিসের জিনিস বা বাজারের জন্য খুব মজবুত। ভেতরে ছোট পকেট থাকায় চাবি ও ফোন গুছিয়ে রাখা যায়।',
    },
    fabricNote: {
      en: '14 oz heavy cotton canvas · Inner pocket included',
      bn: 'মজবুত ১৪ আউন্স ক্যানভাস · ভেতরে পকেট আছে',
    },
  },
  {
    slug: 'washed-indigo-linen-shirt',
    category: 'casual',
    kind: 'shirt',
    price: 1380,
    backdrop: '#E7ECF2',
    accent: '#2D4363',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { id: 'indigo', hex: '#3B5478', label: { en: 'Washed Indigo', bn: 'হালকা নীল' } },
      { id: 'white', hex: '#F1EFEA', label: { en: 'Natural White', bn: 'সাদা' } },
    ],
    name: {
      en: 'Washed Indigo Linen Shirt',
      bn: 'ওয়াশড ইন্ডিগো লিনেন শার্ট',
    },
    shortDesc: {
      en: 'Soft washed button-down for easy everyday wear.',
      bn: 'প্রতিদিনের জন্য হালকা ও স্মার্ট লিনেন শার্ট।',
    },
    description: {
      en: 'Pre-washed for a relaxed texture right out of the bag. Wear it tucked in or casually open over a tee.',
      bn: 'ধোয়ার পর নরম ফিনিশ থাকায় খুব আরামদায়ক লাগে। জিন্স বা চিনোসের সাথে দারুণ মানায়।',
    },
    fabricNote: {
      en: 'Linen-cotton blend · Full sleeves with roll tab',
      bn: 'লিনেন-কটন ব্লেন্ড · হাতা ভাঁজ করার সুবিধা',
    },
  },
  {
    slug: 'cream-festive-panjabi',
    category: 'panjabi',
    kind: 'panjabi',
    price: 1890,
    compareAt: 2200,
    tag: { en: 'Festive', bn: 'উৎসবের' },
    backdrop: '#F3ECE1',
    accent: '#59422C',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { id: 'cream', hex: '#EAE0CE', label: { en: 'Cream', bn: 'ক্রিম' } },
      { id: 'blush', hex: '#E3C3CA', label: { en: 'Soft Rose', bn: 'হালকা গোলাপি' } },
    ],
    name: {
      en: 'Cream Textured Festive Panjabi',
      bn: 'ক্রিম টেক্সচার্ড পাঞ্জাবি',
    },
    shortDesc: {
      en: 'Refined self-pattern cotton with crisp cuffs.',
      bn: 'নিজস্ব সূক্ষ্ম বুননে উৎসবের উপযোগী পাঞ্জাবি।',
    },
    description: {
      en: 'Clean monochrome styling with delicate woven texture for Eid, weddings, and family dinners.',
      bn: 'ঈদ, বিয়ে বা পারিবারিক দাওয়াতের জন্য একদম ছিমছাম অথচ জমকালো লুক দেয়।',
    },
    fabricNote: {
      en: 'Textured cotton jacquard · Regular tailored fit',
      bn: 'টেক্সচার্ড কটন জ্যাকার্ড · পরিপাটি ফিট',
    },
  },
];

export const FASHION_COPY: Record<
  Language,
  {
    topBarLabel: string;
    backToZairasoft: string;
    nav: { home: string; shop: string; cart: string };
    offersStrip: string;
    hero: {
      kicker: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      note: string;
    };
    home: {
      categoriesKicker: string;
      categoriesTitle: string;
      featuredKicker: string;
      featuredTitle: string;
      viewAll: string;
      noteKicker: string;
      noteTitle: string;
      noteBody: string;
    };
    shop: {
      kicker: string;
      title: string;
      subtitle: string;
      sortLabel: string;
      sortOptions: {
        featured: string;
        priceAsc: string;
        priceDesc: string;
        newest: string;
      };
      showingCount: (n: number) => string;
      emptyState: string;
      resetFilter: string;
    };
    product: {
      backToShop: string;
      sizeLabel: string;
      colorLabel: string;
      quantityLabel: string;
      addToCart: string;
      addedFeedback: string;
      viewCart: string;
      detailsHeading: string;
      deliveryNote: string;
      relatedHeading: string;
      notFoundTitle: string;
      notFoundBody: string;
    };
    cart: {
      kicker: string;
      title: string;
      emptyTitle: string;
      emptyBody: string;
      continueShopping: string;
      subtotal: string;
      delivery: string;
      deliveryHint: string;
      freeLabel: string;
      total: string;
      proceedCheckout: string;
      remove: string;
      sizeShort: string;
      colorShort: string;
      sampleNotice: string;
    };
    checkout: {
      kicker: string;
      title: string;
      sampleBanner: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      addressLabel: string;
      addressPlaceholder: string;
      areaLabel: string;
      insideCity: string;
      outsideCity: string;
      paymentLabel: string;
      payments: { cod: string; bkash: string; nagad: string };
      paymentHints: { cod: string; bkash: string; nagad: string };
      summaryHeading: string;
      placeOrder: string;
      emptyCartRedirect: string;
      errors: {
        name: string;
        phone: string;
        address: string;
      };
    };
    success: {
      kicker: string;
      title: string;
      body: string;
      sampleDisclaimer: string;
      orderRefLabel: string;
      paymentLabel: string;
      totalLabel: string;
      backToShop: string;
      backToZairasoft: string;
    };
    footer: {
      linksHeading: string;
      sampleNotice: string;
      rights: string;
    };
  }
> = {
  bn: {
    topBarLabel: 'নমুনা ডিজাইন | Sample design by Zairasoft',
    backToZairasoft: 'জাইরাসফটে ফিরে যান',
    nav: {
      home: 'হোম',
      shop: 'সব পোশাক',
      cart: 'কার্ট',
    },
    offersStrip:
      '৳৩,০০০ এর বেশি অর্ডারে ডেলিভারি ফ্রি · ক্যাশ অন ডেলিভারি, বিকাশ ও নগদ সুবিধা · এটি একটি নমুনা শপ',
    hero: {
      kicker: 'নতুন মৌসুমের কালেকশন',
      title: 'প্রতিদিনের আরাম, ছিমছাম ডিজাইনে',
      subtitle:
        'নরম সুতি ও লিনেন কাপড়ে তৈরি শাড়ি, পাঞ্জাবি, কুর্তি আর ক্যাজুয়াল পোশাক। সহজেই পছন্দ করে অর্ডার করুন।',
      primaryCta: 'কালেকশন দেখুন',
      secondaryCta: 'জনপ্রিয় পোশাক',
      note: 'নমুনা অনলাইন শপ · কোনো আসল পণ্য বিক্রি হচ্ছে না',
    },
    home: {
      categoriesKicker: 'ক্যাটাগরি',
      categoriesTitle: 'পছন্দমতো খুঁজে নিন',
      featuredKicker: 'বাছাই করা',
      featuredTitle: 'জনপ্রিয় কিছু পোশাক',
      viewAll: 'সবগুলো দেখুন',
      noteKicker: 'সহজ কেনাকাটা',
      noteTitle: 'এক পেজেই পরিষ্কার দাম, সহজ অর্ডার',
      noteBody:
        'এটি একটি নমুনা ই-কমার্স ওয়েবসাইট। আপনার ব্যবসার জন্য আমরা ঠিক এভাবেই বিকাশ, নগদ ও ক্যাশ অন ডেলিভারিসহ আসল অনলাইন শপ বানিয়ে দিতে পারি।',
    },
    shop: {
      kicker: 'সব কালেকশন',
      title: 'সুতাকথন শপ',
      subtitle: 'ক্যাটাগরি বেছে নিন অথবা দাম অনুযায়ী সাজিয়ে দেখুন।',
      sortLabel: 'সাজান',
      sortOptions: {
        featured: 'বাছাই করা',
        priceAsc: 'দাম: কম থেকে বেশি',
        priceDesc: 'দাম: বেশি থেকে কম',
        newest: 'নতুন কালেকশন',
      },
      showingCount: (n) => `${n}টি পোশাক দেখাচ্ছে`,
      emptyState: 'এই ক্যাটাগরিতে এখনো কোনো পণ্য নেই।',
      resetFilter: 'সবগুলো দেখুন',
    },
    product: {
      backToShop: 'শপে ফিরে যান',
      sizeLabel: 'সাইজ বেছে নিন',
      colorLabel: 'রঙ',
      quantityLabel: 'পরিমাণ',
      addToCart: 'কার্টে যোগ করুন',
      addedFeedback: 'কার্টে যোগ হয়েছে',
      viewCart: 'কার্ট দেখুন',
      detailsHeading: 'কাপড় ও যত্ন',
      deliveryNote:
        'ক্যাশ অন ডেলিভারি, বিকাশ ও নগদ সুবিধা (শুধু নমুনা প্রদর্শনের জন্য)।',
      relatedHeading: 'আরও পছন্দ হতে পারে',
      notFoundTitle: 'পোশাকটি পাওয়া যায়নি',
      notFoundBody: 'হয়তো লিংকটি ভুল। শপ থেকে অন্য পোশাক দেখুন।',
    },
    cart: {
      kicker: 'আপনার ব্যাগ',
      title: 'শপিং কার্ট',
      emptyTitle: 'আপনার কার্টটি এখনো খালি',
      emptyBody: 'পছন্দের পোশাক কার্টে যোগ করুন, এখানে সব একসাথে দেখতে পাবেন।',
      continueShopping: 'শপে ফিরে যান',
      subtotal: 'সাবটোটাল',
      delivery: 'ডেলিভারি চার্জ',
      deliveryHint: '৳৩,০০০ বা তার বেশি অর্ডারে ডেলিভারি ফ্রি।',
      freeLabel: 'ফ্রি',
      total: 'মোট',
      proceedCheckout: 'চেকআউটে যান',
      remove: 'সরান',
      sizeShort: 'সাইজ',
      colorShort: 'রঙ',
      sampleNotice: 'এটি নমুনা কার্ট—ব্রাউজারে সেভ থাকে, কোনো আসল পেমেন্ট নেওয়া হয় না।',
    },
    checkout: {
      kicker: 'চেকআউট',
      title: 'অর্ডারের তথ্য দিন',
      sampleBanner:
        'নমুনা চেকআউট: কিছু পাঠানো হবে না, কোনো আসল অর্ডার বা পেমেন্ট হবে না।',
      nameLabel: 'আপনার নাম',
      namePlaceholder: 'পুরো নাম লিখুন',
      phoneLabel: 'মোবাইল নম্বর',
      phonePlaceholder: '01XXXXXXXXX',
      addressLabel: 'ডেলিভারি ঠিকানা',
      addressPlaceholder: 'বাসা/রোড/এলাকা (নমুনা ইনপুট)',
      areaLabel: 'ডেলিভারি এলাকা',
      insideCity: 'শহরের ভেতরে (৳৬০)',
      outsideCity: 'শহরের বাইরে (৳১২০)',
      paymentLabel: 'পেমেন্ট মাধ্যম',
      payments: {
        cod: 'ক্যাশ অন ডেলিভারি',
        bkash: 'বিকাশ',
        nagad: 'নগদ',
      },
      paymentHints: {
        cod: 'পণ্য হাতে পেয়ে টাকা দেবেন।',
        bkash: 'নমুনা অপশন—কোনো টাকা কাটা হবে না।',
        nagad: 'নমুনা অপশন—কোনো টাকা কাটা হবে না।',
      },
      summaryHeading: 'অর্ডার সারাংশ',
      placeOrder: 'নমুনা অর্ডার করুন',
      emptyCartRedirect: 'চেকআউট করার আগে কার্টে অন্তত একটি পোশাক যোগ করুন।',
      errors: {
        name: 'দয়া করে আপনার নাম লিখুন।',
        phone: 'সঠিক মোবাইল নম্বর লিখুন।',
        address: 'একটি নমুনা ঠিকানা লিখুন।',
      },
    },
    success: {
      kicker: 'নমুনা সম্পন্ন',
      title: 'নমুনা অর্ডার সম্পন্ন হয়েছে',
      body: 'এটি শুধু একটি ডেমো ডিজাইন। কোনো আসল অর্ডার তৈরি হয়নি, কোনো মেসেজ বা পেমেন্ট পাঠানো হয়নি।',
      sampleDisclaimer: 'Demo only, nothing was sent',
      orderRefLabel: 'ডেমো নম্বর',
      paymentLabel: 'পেমেন্ট মাধ্যম',
      totalLabel: 'মোট হিসাব',
      backToShop: 'শপে ফিরে যান',
      backToZairasoft: 'জাইরাসফটে ফিরে যান',
    },
    footer: {
      linksHeading: 'পেজসমূহ',
      sampleNotice:
        'এটি জাইরাসফটের একটি কাল্পনিক নমুনা ফ্যাশন স্টোর। কোনো আসল ব্র্যান্ড বা ঠিকানা নয়।',
      rights: 'সুতাকথন (নমুনা ডিজাইন)',
    },
  },

  en: {
    topBarLabel: 'নমুনা ডিজাইন | Sample design by Zairasoft',
    backToZairasoft: 'Back to Zairasoft',
    nav: {
      home: 'Home',
      shop: 'Shop',
      cart: 'Cart',
    },
    offersStrip:
      'Free delivery over ৳3,000 · Cash on Delivery, bKash & Nagad · Sample demo store',
    hero: {
      kicker: 'New season collection',
      title: 'Easy everyday wear, thoughtfully cut',
      subtitle:
        'Soft cotton and linen sarees, panjabis, kurtis and casual staples. Browse, pick a size, and try the full demo cart.',
      primaryCta: 'Shop Collection',
      secondaryCta: 'Featured Picks',
      note: 'Sample online store · No real products are sold here',
    },
    home: {
      categoriesKicker: 'Categories',
      categoriesTitle: 'Browse by style',
      featuredKicker: 'Featured',
      featuredTitle: 'Popular picks',
      viewAll: 'View all',
      noteKicker: 'Simple shopping',
      noteTitle: 'Clear Taka prices and an easy checkout flow',
      noteBody:
        'This is a sample e-commerce design built by Zairasoft. For your business, we can build a real store like this with bKash, Nagad and Cash on Delivery.',
    },
    shop: {
      kicker: 'All products',
      title: 'Sutakothon Shop',
      subtitle: 'Filter by category or sort by price.',
      sortLabel: 'Sort',
      sortOptions: {
        featured: 'Featured',
        priceAsc: 'Price: Low to High',
        priceDesc: 'Price: High to Low',
        newest: 'Newest',
      },
      showingCount: (n) => `Showing ${n} items`,
      emptyState: 'No products in this category yet.',
      resetFilter: 'Show all',
    },
    product: {
      backToShop: 'Back to Shop',
      sizeLabel: 'Select size',
      colorLabel: 'Color',
      quantityLabel: 'Quantity',
      addToCart: 'Add to Cart',
      addedFeedback: 'Added to cart',
      viewCart: 'View Cart',
      detailsHeading: 'Fabric & care',
      deliveryNote:
        'Cash on Delivery, bKash & Nagad supported in this sample checkout flow.',
      relatedHeading: 'You may also like',
      notFoundTitle: 'Product not found',
      notFoundBody: 'That item link may be incorrect. Browse our full collection instead.',
    },
    cart: {
      kicker: 'Your bag',
      title: 'Shopping Cart',
      emptyTitle: 'Your cart is empty',
      emptyBody: 'Add a few items to test quantities, delivery charges, and checkout.',
      continueShopping: 'Continue Shopping',
      subtotal: 'Subtotal',
      delivery: 'Delivery charge',
      deliveryHint: 'Free delivery on orders of ৳3,000 or more.',
      freeLabel: 'Free',
      total: 'Total',
      proceedCheckout: 'Proceed to Checkout',
      remove: 'Remove',
      sizeShort: 'Size',
      colorShort: 'Color',
      sampleNotice: 'Demo cart saved locally in your browser. No real payment is taken.',
    },
    checkout: {
      kicker: 'Checkout',
      title: 'Delivery details',
      sampleBanner:
        'Demo only, nothing was sent. No real order or payment will be made.',
      nameLabel: 'Full name',
      namePlaceholder: 'Enter your name',
      phoneLabel: 'Phone number',
      phonePlaceholder: '01XXXXXXXXX',
      addressLabel: 'Delivery address',
      addressPlaceholder: 'House, road, area (sample input)',
      areaLabel: 'Delivery area',
      insideCity: 'Inside City (৳60)',
      outsideCity: 'Outside City (৳120)',
      paymentLabel: 'Payment method',
      payments: {
        cod: 'Cash on Delivery',
        bkash: 'bKash',
        nagad: 'Nagad',
      },
      paymentHints: {
        cod: 'Pay when your order arrives.',
        bkash: 'Demo option only — nothing is charged.',
        nagad: 'Demo option only — nothing is charged.',
      },
      summaryHeading: 'Order summary',
      placeOrder: 'Place Demo Order',
      emptyCartRedirect: 'Add at least one item to your cart before checking out.',
      errors: {
        name: 'Please enter your name.',
        phone: 'Please enter a valid phone number.',
        address: 'Please enter a sample delivery address.',
      },
    },
    success: {
      kicker: 'Demo complete',
      title: 'Demo order placed',
      body: 'This is a sample design only. No real order was made, and nothing was sent or charged.',
      sampleDisclaimer: 'Demo only, nothing was sent',
      orderRefLabel: 'Demo reference',
      paymentLabel: 'Payment method',
      totalLabel: 'Total',
      backToShop: 'Back to Shop',
      backToZairasoft: 'Back to Zairasoft',
    },
    footer: {
      linksHeading: 'Explore',
      sampleNotice:
        'Fictional sample fashion store by Zairasoft. Not a real brand or location.',
      rights: 'Sutakothon (Sample Design)',
    },
  },
};

export function formatTaka(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString('en-US');
  if (lang === 'bn') {
    const banglaDigits = '০১২৩৪৫৬৭৮৯';
    const converted = formatted.replace(/\d/g, (d) => banglaDigits[Number(d)]);
    return `৳${converted}`;
  }
  return `৳${formatted}`;
}
