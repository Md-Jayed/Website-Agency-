/**
 * Centralized bilingual content for the Ruprekha Studio agency demo.
 * Fictional agency, projects, and team only — zero locations, fake reviews, or backend.
 */

import type { Language } from '../../data/siteContent';

export type AgencyWorkCategory = 'all' | 'websites' | 'branding' | 'strategy';

export interface AgencyService {
  id: string;
  index: string;
  title: Record<Language, string>;
  shortDesc: Record<Language, string>;
  description: Record<Language, string>;
  deliverables: Record<Language, string[]>;
  startingPrice: number;
}

export interface AgencyProject {
  id: string;
  title: Record<Language, string>;
  category: Exclude<AgencyWorkCategory, 'all'>;
  categoryLabel: Record<Language, string>;
  year: Record<Language, string>;
  summary: Record<Language, string>;
  visualType:
    | 'editorial-grid'
    | 'brand-mark'
    | 'shop-frame'
    | 'campaign-bars'
    | 'system-ui'
    | 'launch-page';
  palette: { from: string; to: string; accent: string };
}

export interface AgencyTeamMember {
  id: string;
  name: Record<Language, string>;
  role: Record<Language, string>;
  bio: Record<Language, string>;
  initials: string;
  tint: string;
}

export const AGENCY_BRAND = {
  name: { en: 'Ruprekha Studio', bn: 'রূপরেখা স্টুডিও' },
  shortName: { en: 'Ruprekha', bn: 'রূপরেখা' },
  whatsappNumber: '8801854191009',
  sampleEmail: 'hello@ruprekha.example',
};

export const AGENCY_SERVICES: AgencyService[] = [
  {
    id: 'websites',
    index: '01',
    title: { en: 'Business Websites', bn: 'বিজনেস ওয়েবসাইট' },
    shortDesc: {
      en: 'Fast, calm websites that explain your offer clearly and invite inquiries.',
      bn: 'দ্রুত ও পরিষ্কার ওয়েবসাইট, যা আপনার কাজ সহজভাবে বোঝায় ও কাস্টমার আনে।',
    },
    description: {
      en: 'We design and build clean company websites tailored for mobile visitors first, with clear structure, easy reading, and simple contact paths.',
      bn: 'মোবাইলে সহজে পড়ার মতো, পরিষ্কার ডিজাইনের ওয়েবসাইট বানিয়ে দিই—যাতে ভিজিটররা এক নজরে আপনার সেবা বুঝে সহজে যোগাযোগ করতে পারেন।',
    },
    deliverables: {
      en: ['Mobile-first layout', 'Clear page structure', 'Basic speed & SEO setup'],
      bn: ['মোবাইল-ফ্রেন্ডলি লেআউট', 'সহজ পেজ স্ট্রাকচার', 'বেসিক স্পিড ও এসইও সেটআপ'],
    },
    startingPrice: 12000,
  },
  {
    id: 'branding',
    index: '02',
    title: { en: 'Brand Direction', bn: 'ব্র্যান্ড ডিজাইন' },
    shortDesc: {
      en: 'Thoughtful colors, fonts, and visual tone so your business looks consistent.',
      bn: 'সঠিক রং, ফন্ট ও ভিজ্যুয়াল স্টাইল—যাতে সব জায়গায় আপনার ব্র্যান্ড একরকম লাগে।',
    },
    description: {
      en: 'From color palettes and typography to social templates and simple style guides, we help your business present one calm, trustworthy identity.',
      bn: 'রঙের পছন্দ, বাংলা-ইংরেজি ফন্ট পেয়ারিং আর সহজ স্টাইল গাইড—সব মিলিয়ে আপনার ব্যবসার জন্য একটা পরিষ্কার ও বিশ্বাসযোগ্য পরিচিতি তৈরি করি।',
    },
    deliverables: {
      en: ['Color & font guide', 'Layout style kit', 'Social cover templates'],
      bn: ['কালার ও ফন্ট গাইড', 'লেআউট স্টাইল কিট', 'সোশ্যাল কভার টেমপ্লেট'],
    },
    startingPrice: 8000,
  },
  {
    id: 'ecommerce',
    index: '03',
    title: { en: 'Online Stores', bn: 'অনলাইন স্টোর' },
    shortDesc: {
      en: 'Simple product catalogs and checkout flows ready for everyday buyers.',
      bn: 'সহজ প্রোডাক্ট পেজ ও অর্ডার ফ্লো, যাতে কাস্টমার ঝামেলা ছাড়াই কিনতে পারে।',
    },
    description: {
      en: 'Structured storefront designs with clear pricing in Taka, smooth category browsing, and straightforward order flows built for local shopping habits.',
      bn: 'টাকায় স্পষ্ট দাম, সহজ ক্যাটাগরি আর দ্রুত অর্ডার দেওয়ার সুবিধাসহ অনলাইন স্টোরের ডিজাইন ও ডেভেলপমেন্ট।',
    },
    deliverables: {
      en: ['Catalog & filter views', 'Cart & checkout flow', 'Mobile order comfort'],
      bn: ['ক্যাটালগ ও ফিল্টার ভিউ', 'কার্ট ও চেকআউট ফ্লো', 'মোবাইলে সহজ অর্ডার'],
    },
    startingPrice: 20000,
  },
  {
    id: 'landing',
    index: '04',
    title: { en: 'Campaign Landing Pages', bn: 'ক্যাম্পেইন ল্যান্ডিং পেজ' },
    shortDesc: {
      en: 'Focused single pages crafted to turn ad visitors into real messages.',
      bn: 'বিজ্ঞাপনের ভিজিটরদের মেসেজ বা অর্ডারে রূপান্তর করতে তৈরি এক পেজের ডিজাইন।',
    },
    description: {
      en: 'When you run a new launch or seasonal offer, a focused single page removes clutter and keeps visitors moving toward one clear action.',
      bn: 'নতুন প্রোডাক্ট বা বিশেষ অফারের জন্য অপ্রয়োজনীয় ভিড় বাদ দিয়ে এমন একটি পেজ বানাই যা ভিজিটরকে সোজা কাজের জায়গায় নিয়ে যায়।',
    },
    deliverables: {
      en: ['Clear headline hierarchy', 'Fast mobile loading', 'Direct inquiry action'],
      bn: ['স্পষ্ট হেডলাইন ও কনটেন্ট', 'দ্রুত মোবাইল লোডিং', 'সরাসরি অর্ডার বা মেসেজ বাটন'],
    },
    startingPrice: 6000,
  },
  {
    id: 'strategy',
    index: '05',
    title: { en: 'Content & Workflow Planning', bn: 'কনটেন্ট ও ওয়ার্কফ্লো প্ল্যান' },
    shortDesc: {
      en: 'Plain-language website copy and organized inquiry tracking workflows.',
      bn: 'সহজ ভাষার ওয়েবসাইট লেখা আর ইনকোয়ারি গুছিয়ে রাখার সহজ পরিকল্পনা।',
    },
    description: {
      en: 'We rewrite confusing business copy into natural Bangla and English, and map out how leads move cleanly from website forms to follow-up.',
      bn: 'কঠিন ভাষার লেখাগুলোকে সহজ বাংলা ও ইংরেজিতে সাজিয়ে দিই এবং ফর্ম থেকে আসা মেসেজগুলো কীভাবে গুছিয়ে ফলো-আপ করবেন তার প্ল্যান করি।',
    },
    deliverables: {
      en: ['Bilingual copy structure', 'Inquiry flow map', 'Launch checklist'],
      bn: ['বাংলা ও ইংরেজি কপি স্ট্রাকচার', 'ইনকোয়ারি ফ্লো ম্যাপ', 'লঞ্চ চেকলিস্ট'],
    },
    startingPrice: 10000,
  },
];

export const AGENCY_WORK_FILTERS: Array<{
  id: AgencyWorkCategory;
  label: Record<Language, string>;
}> = [
  { id: 'all', label: { en: 'All', bn: 'সবগুলো' } },
  { id: 'websites', label: { en: 'Websites', bn: 'ওয়েবসাইট' } },
  { id: 'branding', label: { en: 'Branding', bn: 'ব্র্যান্ডিং' } },
  { id: 'strategy', label: { en: 'Strategy', bn: 'প্ল্যানিং' } },
];

export const AGENCY_PROJECTS: AgencyProject[] = [
  {
    id: 'northwind-consulting',
    title: { en: 'Advisory Firm Portal', bn: 'পরামর্শক প্রতিষ্ঠানের ওয়েবসাইট' },
    category: 'websites',
    categoryLabel: { en: 'Websites', bn: 'ওয়েবসাইট' },
    year: { en: 'Sample · 2026', bn: 'নমুনা · ২০২৬' },
    summary: {
      en: 'Clean multi-page website built to present services clearly for corporate inquiries.',
      bn: 'কর্পোরেট ক্লায়েন্টদের জন্য সহজ ভাষায় সেবা তুলে ধরতে তৈরি পরিষ্কার ওয়েবসাইট।',
    },
    visualType: 'editorial-grid',
    palette: { from: '#0B172A', to: '#153152', accent: '#14B8A6' },
  },
  {
    id: 'katha-identity',
    title: { en: 'Minimal Brand System', bn: 'মিনিমাল ব্র্যান্ড পরিচিতি' },
    category: 'branding',
    categoryLabel: { en: 'Branding', bn: 'ব্র্যান্ডিং' },
    year: { en: 'Sample · 2026', bn: 'নমুনা · ২০২৬' },
    summary: {
      en: 'Calm color palette, paired Bangla-English typography, and layout grid kit.',
      bn: 'শান্ত রং, বাংলা-ইংরেজি ফন্ট ও লেআউট গাইড নিয়ে তৈরি একটি পূর্ণাঙ্গ ব্র্যান্ড সিস্টেম।',
    },
    visualType: 'brand-mark',
    palette: { from: '#0D9488', to: '#0B3B46', accent: '#CCFBF1' },
  },
  {
    id: 'artisan-store',
    title: { en: 'Craft Goods Storefront', bn: 'হস্তশিল্প অনলাইন শপ' },
    category: 'websites',
    categoryLabel: { en: 'Websites', bn: 'ওয়েবসাইট' },
    year: { en: 'Sample · 2025', bn: 'নমুনা · ২০২৫' },
    summary: {
      en: 'Quiet, airy online store layout highlighting product detail and simple Taka checkout.',
      bn: 'পণ্যের পরিষ্কার বিবরণ ও টাকায় সহজ অর্ডার ব্যবস্থাসহ আধুনিক অনলাইন শপ ডিজাইন।',
    },
    visualType: 'shop-frame',
    palette: { from: '#13233E', to: '#1E3A5F', accent: '#2DD4BF' },
  },
  {
    id: 'launch-roadmap',
    title: { en: 'Quarterly Growth Plan', bn: 'প্রবৃদ্ধি ও কনটেন্ট প্ল্যান' },
    category: 'strategy',
    categoryLabel: { en: 'Strategy', bn: 'প্ল্যানিং' },
    year: { en: 'Sample · 2026', bn: 'নমুনা · ২০২৬' },
    summary: {
      en: 'Structured messaging framework and landing funnel plan for a service launch.',
      bn: 'নতুন সেবা চালুর আগে সহজ কনটেন্ট স্ট্রাকচার ও ফলো-আপ প্ল্যানিং।',
    },
    visualType: 'campaign-bars',
    palette: { from: '#0F2744', to: '#0F766E', accent: '#99F6E4' },
  },
  {
    id: 'workspace-system',
    title: { en: 'Client Inquiry Hub', bn: 'ক্লায়েন্ট ইনকোয়ারি ড্যাশবোর্ড' },
    category: 'strategy',
    categoryLabel: { en: 'Strategy', bn: 'প্ল্যানিং' },
    year: { en: 'Sample · 2025', bn: 'নমুনা · ২০২৫' },
    summary: {
      en: 'Organized request flow concept keeping messages, statuses, and timelines clear.',
      bn: 'ক্লায়েন্টদের মেসেজ, কাজের ধাপ আর সময়সূচি এক জায়গায় সাজিয়ে রাখার ধারণা।',
    },
    visualType: 'system-ui',
    palette: { from: '#0B172A', to: '#0E4F54', accent: '#5EEAD4' },
  },
  {
    id: 'visual-launch',
    title: { en: 'Single-Page Product Launch', bn: 'এক পেজের প্রোডাক্ট লঞ্চ' },
    category: 'branding',
    categoryLabel: { en: 'Branding', bn: 'ব্র্যান্ডিং' },
    year: { en: 'Sample · 2026', bn: 'নমুনা · ২০২৬' },
    summary: {
      en: 'Focused editorial landing concept pairing strong headlines with clear visual rhythm.',
      bn: 'আকর্ষণীয় হেডলাইন ও পরিচ্ছন্ন ভিজ্যুয়াল দিয়ে সাজানো একটি ল্যান্ডিং পেজ নমুনা।',
    },
    visualType: 'launch-page',
    palette: { from: '#102A43', to: '#115E59', accent: '#A7F3D0' },
  },
];

export const AGENCY_TEAM: AgencyTeamMember[] = [
  {
    id: 'nadia',
    name: { en: 'Nadia Rahman', bn: 'নাদিয়া রহমান' },
    role: { en: 'Founder & Creative Lead', bn: 'প্রতিষ্ঠাতা ও ক্রিয়েটিভ লিড' },
    bio: {
      en: 'Guides layout direction, typography, and calm user experiences.',
      bn: 'ডিজাইন লেআউট, ফন্ট নির্বাচন এবং সহজ ব্যবহারের অভিজ্ঞতা তত্ত্বাবধান করেন।',
    },
    initials: 'NR',
    tint: '#0B172A',
  },
  {
    id: 'tanvir',
    name: { en: 'Tanvir Hasan', bn: 'তানভীর হাসান' },
    role: { en: 'Frontend Developer', bn: 'ফ্রন্টএন্ড ডেভেলপার' },
    bio: {
      en: 'Builds fast, responsive web pages that load smoothly on every phone.',
      bn: 'দ্রুতগতির ও মোবাইল-ফ্রেন্ডলি ওয়েব পেজ তৈরিতে কাজ করেন।',
    },
    initials: 'TH',
    tint: '#0D9488',
  },
  {
    id: 'mehjabin',
    name: { en: 'Mehjabin Islam', bn: 'মেহজাবিন ইসলাম' },
    role: { en: 'Content Strategist', bn: 'কনটেন্ট স্ট্র্যাটেজিস্ট' },
    bio: {
      en: 'Turns complex business offers into simple, friendly Bangla and English copy.',
      bn: 'জটিল বিষয়গুলোকে সহজ ও স্বাভাবিক বাংলা ও ইংরেজিতে গুছিয়ে লেখেন।',
    },
    initials: 'MI',
    tint: '#1E3A5F',
  },
  {
    id: 'rafiqul',
    name: { en: 'Rafiqul Alam', bn: 'রফিকুল আলম' },
    role: { en: 'Project Coordinator', bn: 'প্রজেক্ট কো-অর্ডিনেটর' },
    bio: {
      en: 'Keeps schedules honest, updates clear, and launches running on time.',
      bn: 'কাজের সময়সূচি, নিয়মিত আপডেট আর সঠিক সময়ে ডেলিভারি নিশ্চিত করেন।',
    },
    initials: 'RA',
    tint: '#0F766E',
  },
];

export const AGENCY_COPY: Record<
  Language,
  {
    topBarLabel: string;
    backToZairasoft: string;
    nav: {
      home: string;
      services: string;
      work: string;
      about: string;
      contact: string;
    };
    ctaBtn: string;
    hero: {
      kicker: string;
      title: string;
      titleAccent: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      note: string;
    };
    servicesOverview: {
      kicker: string;
      title: string;
      subtitle: string;
      seeAll: string;
    };
    featuredWork: {
      kicker: string;
      title: string;
      subtitle: string;
      seeAll: string;
    };
    process: {
      kicker: string;
      title: string;
      steps: Array<{ num: string; title: string; body: string }>;
    };
    homeCta: {
      kicker: string;
      title: string;
      body: string;
      button: string;
    };
    servicesPage: {
      kicker: string;
      title: string;
      subtitle: string;
      startingLabel: string;
      deliverablesLabel: string;
      sampleNote: string;
      inquireBtn: string;
    };
    workPage: {
      kicker: string;
      title: string;
      subtitle: string;
      sampleBadge: string;
      emptyText: string;
      sampleNote: string;
    };
    aboutPage: {
      kicker: string;
      title: string;
      subtitle: string;
      storyKicker: string;
      storyTitle: string;
      storyBody: string[];
      valuesKicker: string;
      valuesTitle: string;
      values: Array<{ num: string; title: string; body: string }>;
      teamKicker: string;
      teamTitle: string;
      teamSubtitle: string;
    };
    contactPage: {
      kicker: string;
      title: string;
      subtitle: string;
      sampleBanner: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      projectLabel: string;
      projects: string[];
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      errors: { name: string; email: string; message: string };
      successTitle: string;
      successBody: string;
      successDisclaimer: string;
      tryAgain: string;
      directTitle: string;
      whatsappTitle: string;
      whatsappDesc: string;
      whatsappBtn: string;
      whatsappPrefill: string;
      emailCardTitle: string;
      emailCardDesc: string;
      sampleNote: string;
    };
    footer: {
      tagline: string;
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
      services: 'সেবাসমূহ',
      work: 'আমাদের কাজ',
      about: 'আমাদের সম্পর্কে',
      contact: 'যোগাযোগ',
    },
    ctaBtn: 'কথা বলুন',
    hero: {
      kicker: 'ডিজাইন · ওয়েবসাইট · স্পষ্ট পরিকল্পনা',
      title: 'সহজ ও মার্জিত ওয়েবসাইট,',
      titleAccent: 'যা ব্যবসার মান বাড়ায়',
      subtitle:
        'আমরা অপ্রয়োজনীয় জটিলতা বাদ দিয়ে আধুনিক ও পরিষ্কার ওয়েবসাইট, ব্র্যান্ড ডিজাইন আর কনটেন্ট পরিকল্পনা করি—যাতে মানুষ সহজেই আপনার কাজের ওপর ভরসা পায়।',
      primaryCta: 'কাজের নমুনা দেখুন',
      secondaryCta: 'আলোচনা শুরু করুন',
      note: 'নমুনা এজেন্সি ওয়েবসাইট · কোনো আসল প্রতিষ্ঠান বা ঠিকানা নয়',
    },
    servicesOverview: {
      kicker: 'আমাদের সেবা',
      title: 'যেভাবে আমরা কাজ করি',
      subtitle: 'প্রাথমিক ধারণা থেকে শুরু করে ওয়েবসাইট চালু হওয়া পর্যন্ত সহজ ৫টি সেবা।',
      seeAll: 'সব সেবা বিস্তারিত দেখুন',
    },
    featuredWork: {
      kicker: 'নির্বাচিত নমুনা',
      title: 'সাম্প্রতিক কিছু কাজের নমুনা',
      subtitle: 'সবগুলো প্লেসহোল্ডার ভিজ্যুয়াল ও কাল্পনিক নমুনা প্রজেক্ট।',
      seeAll: 'সবগুলো কাজ দেখুন',
    },
    process: {
      kicker: 'কাজের ধাপ',
      title: 'চারটি সহজ ধাপে কাজ সম্পন্ন',
      steps: [
        {
          num: '০১',
          title: 'আগে শুনি',
          body: 'আপনার ব্যবসা, কাস্টমার আর লক্ষ্য কী—সেটা সহজ কথায় বুঝে নিই।',
        },
        {
          num: '০২',
          title: 'সঠিক পরিকল্পনা',
          body: 'কোন পেজে কী থাকবে আর কত সময় লাগবে, তা আগেই স্পষ্টভাবে ঠিক করি।',
        },
        {
          num: '০৩',
          title: 'পরিষ্কার ডিজাইন',
          body: 'মোবাইল ও ডেস্কটপে সুন্দর দেখায় এমন দ্রুত ও গোছানো ওয়েবসাইট বানাই।',
        },
        {
          num: '০৪',
          title: 'চেক ও ডেলিভারি',
          body: 'সবকিছু ভালোভাবে যাচাই করে সহজ নির্দেশনাসহ হস্তান্তর করি।',
        },
      ],
    },
    homeCta: {
      kicker: 'নতুন কোনো আইডিয়া আছে?',
      title: 'আপনার পরবর্তী প্রজেক্ট নিয়ে কথা বলতে চান?',
      body: 'সংক্ষেপে আপনার প্রয়োজনের কথা জানান। নমুনা ফর্ম পূরণ করে ডিজাইনটি পরীক্ষা করে দেখতে পারেন।',
      button: 'যোগাযোগ করুন',
    },
    servicesPage: {
      kicker: 'সেবাসমূহ',
      title: 'সহজ ভাষায় আমাদের ৫টি সেবা',
      subtitle: 'কোনো কঠিন টেকনিক্যাল শব্দ ছাড়াই পরিষ্কার কাজের তালিকা ও নমুনা বাজেট।',
      startingLabel: 'নমুনা শুরু',
      deliverablesLabel: 'যা যা থাকছে',
      sampleNote: 'এখানে দেখানো দাম ও সেবার তালিকা সম্পূর্ণ নমুনা।',
      inquireBtn: 'জানতে চাই',
    },
    workPage: {
      kicker: 'নমুনা কাজ',
      title: '৬টি নমুনা প্রজেক্ট',
      subtitle: 'বিভাগ অনুযায়ী ফিল্টার করে বিভিন্ন স্টাইলের কাজ দেখুন।',
      sampleBadge: 'নমুনা ডিজাইন',
      emptyText: 'এই বিভাগে কোনো নমুনা পাওয়া যায়নি।',
      sampleNote: 'সবগুলো কার্ড কাল্পনিক নমুনা ও CSS/SVG প্লেসহোল্ডার ভিজ্যুয়াল দিয়ে তৈরি।',
    },
    aboutPage: {
      kicker: 'আমাদের সম্পর্কে',
      title: 'কাজ হতে হবে সহজ, পরিষ্কার ও সময়োপযোগী',
      subtitle: 'রূপরেখা স্টুডিও একটি কাল্পনিক নমুনা ডিজাইন এজেন্সি।',
      storyKicker: 'আমাদের গল্প',
      storyTitle: 'ছোট ও মাঝারি ব্যবসার জন্য গোছানো ডিজাইন',
      storyBody: [
        'অনেক ভালো ব্যবসার কাজ মানসম্মত হলেও অনলাইনে তাদের ওয়েবসাইট অগোছালো থাকে। ফলে নতুন ভিজিটররা বুঝতে পারে না তারা কী সেবা দেয়।',
        'আমরা বিশ্বাস করি, অতিরিক্ত চমকের চেয়ে পরিষ্কার তথ্য, ভালো ফন্ট আর প্রচুর সাদা জায়গা অনেক বেশি কার্যকর। তাই প্রতিটি প্রজেক্টে আমরা সহজ ভাষাকে গুরুত্ব দিই।',
      ],
      valuesKicker: 'আমাদের মূল্যবোধ',
      valuesTitle: 'যে নীতিগুলো আমরা মেনে চলি',
      values: [
        {
          num: '০১',
          title: 'অপ্রয়োজনীয় জটিলতা নয়',
          body: 'কথায় ও ডিজাইনে সবসময় সহজ ও স্পষ্ট থাকার চেষ্টা করি।',
        },
        {
          num: '০২',
          title: 'সৎ সময়সূচি',
          body: 'যেটা সম্ভব সেটাই বলি, আর প্রতিটি ধাপের আপডেট সময়মতো দিই।',
        },
        {
          num: '০৩',
          title: 'দীর্ঘমেয়াদী ব্যবহার',
          body: 'এমনভাবে ডিজাইন ও কোড করি যেন পরে পরিবর্তন করা সহজ হয়।',
        },
      ],
      teamKicker: 'টিম',
      teamTitle: 'আমাদের ছোট টিম',
      teamSubtitle: 'এগুলো সম্পূর্ণ কাল্পনিক নাম ও নমুনা প্রোফাইল—আসল ব্যক্তি নন।',
    },
    contactPage: {
      kicker: 'যোগাযোগ',
      title: 'আমাদের সাথে কথা বলুন',
      subtitle: 'নমুনা ফর্ম পূরণ করুন অথবা হোয়াটসঅ্যাপ ও ইমেইলের অপশন দেখুন।',
      sampleBanner:
        'নমুনা ফর্ম: এটি শুধু ডিজাইন দেখানোর জন্য, কোনো তথ্য পাঠানো হবে না।',
      nameLabel: 'আপনার নাম',
      namePlaceholder: 'পুরো নাম লিখুন',
      emailLabel: 'ইমেইল ঠিকানা',
      emailPlaceholder: 'you@example.com',
      projectLabel: 'কোন সেবাটি দরকার?',
      projects: [
        'বিজনেস ওয়েবসাইট',
        'ব্র্যান্ড ডিজাইন',
        'অনলাইন স্টোর',
        'ল্যান্ডিং পেজ',
        'কনটেন্ট ও প্ল্যানিং',
      ],
      messageLabel: 'সংক্ষিপ্ত বিবরণ',
      messagePlaceholder: 'আপনার প্রজেক্ট সম্পর্কে দুই-এক লাইনে লিখুন...',
      submitLabel: 'নমুনা মেসেজ পাঠান',
      errors: {
        name: 'দয়া করে আপনার নাম লিখুন।',
        email: 'সঠিক ইমেইল ঠিকানা লিখুন।',
        message: 'দয়া করে সংক্ষেপে কিছু লিখুন।',
      },
      successTitle: 'নমুনা মেসেজ গৃহীত হয়েছে',
      successBody:
        'এটি একটি নমুনা ডিজাইন মাত্র। কোনো আসল বার্তা পাঠানো হয়নি।',
      successDisclaimer: 'Demo only, nothing was sent',
      tryAgain: 'আরেকটি চেষ্টা করুন',
      directTitle: 'সরাসরি যোগাযোগ (নমুনা)',
      whatsappTitle: 'হোয়াটসঅ্যাপে মেসেজ',
      whatsappDesc: 'দ্রুত কথার জন্য নমুনা হোয়াটসঅ্যাপ বাটন।',
      whatsappBtn: 'হোয়াটসঅ্যাপ খুলুন',
      whatsappPrefill: 'হ্যালো, রূপরেখা স্টুডিও নমুনা ডিজাইন সম্পর্কে জানতে চাই।',
      emailCardTitle: 'ইমেইল (নমুনা)',
      emailCardDesc: 'প্রজেক্টের বিস্তারিত পাঠানোর জন্য কাল্পনিক ইমেইল।',
      sampleNote: 'কোনো আসল ঠিকানা বা লোকেশন ব্যবহার করা হয়নি।',
    },
    footer: {
      tagline: 'স্পষ্ট চিন্তা ও আধুনিক ওয়েব ডিজাইনের একটি নমুনা এজেন্সি।',
      sampleNotice:
        'রূপরেখা স্টুডিও একটি কাল্পনিক নমুনা ডিজাইন। কোনো আসল প্রতিষ্ঠান নয়।',
      rights: 'রূপরেখা স্টুডিও · নমুনা ডিজাইন',
    },
  },

  en: {
    topBarLabel: 'নমুনা ডিজাইন | Sample design by Zairasoft',
    backToZairasoft: 'Back to Zairasoft',
    nav: {
      home: 'Home',
      services: 'Services',
      work: 'Work',
      about: 'About',
      contact: 'Contact',
    },
    ctaBtn: 'Start a Talk',
    hero: {
      kicker: 'Design · Websites · Clear Planning',
      title: 'Thoughtful digital craft,',
      titleAccent: 'built for calm clarity',
      subtitle:
        'We strip away clutter to build modern websites, consistent brand systems, and plain-language content—so visitors immediately trust what you do.',
      primaryCta: 'View Sample Work',
      secondaryCta: 'Get in Touch',
      note: 'Sample agency website · Fictional studio, no real address',
    },
    servicesOverview: {
      kicker: 'What we do',
      title: 'Services shaped around real business needs',
      subtitle: 'Five clear disciplines from first conversation to smooth launch.',
      seeAll: 'Explore all services',
    },
    featuredWork: {
      kicker: 'Selected work',
      title: 'Recent sample explorations',
      subtitle: 'Placeholder visuals created to illustrate layout range and tone.',
      seeAll: 'See all 6 projects',
    },
    process: {
      kicker: 'How we work',
      title: 'Four calm steps from idea to launch',
      steps: [
        {
          num: '01',
          title: 'Listen',
          body: 'We learn about your business, audience, and goals in plain language.',
        },
        {
          num: '02',
          title: 'Plan',
          body: 'We outline pages, content flow, and realistic timelines upfront.',
        },
        {
          num: '03',
          title: 'Build',
          body: 'We design and code fast, balanced pages that read effortlessly on mobile.',
        },
        {
          num: '04',
          title: 'Launch',
          body: 'We test every screen carefully and hand over a clean, easy-to-edit site.',
        },
      ],
    },
    homeCta: {
      kicker: 'Planning something new?',
      title: 'Ready to shape your next website or brand?',
      body: 'Share a brief note about your project using our frontend-only sample contact page.',
      button: 'Contact Us',
    },
    servicesPage: {
      kicker: 'Services',
      title: 'Five services, explained plainly',
      subtitle: 'Straightforward scopes and sample starting prices in Taka.',
      startingLabel: 'Sample start',
      deliverablesLabel: 'Includes',
      sampleNote: 'Prices and scopes shown here are sample placeholders only.',
      inquireBtn: 'Inquire',
    },
    workPage: {
      kicker: 'Work archive',
      title: 'Six sample projects',
      subtitle: 'Filter by category to browse different layout directions.',
      sampleBadge: 'Sample Design',
      emptyText: 'No sample projects match this category.',
      sampleNote: 'All entries use fictional concepts and CSS/SVG placeholder visuals.',
    },
    aboutPage: {
      kicker: 'About us',
      title: 'Clarity outperforms noise every single time',
      subtitle: 'Ruprekha Studio is a fictional sample agency created by Zairasoft.',
      storyKicker: 'Our story',
      storyTitle: 'Designed for growing teams that value restraint',
      storyBody: [
        'Too many capable businesses lose trust online because their websites feel crowded, loud, or hard to read on a phone.',
        'We take the opposite approach: generous white space, refined typography, honest timelines, and simple writing that respects every visitor’s time.',
      ],
      valuesKicker: 'Core values',
      valuesTitle: 'Principles that guide every project',
      values: [
        {
          num: '01',
          title: 'Clarity first',
          body: 'Every heading, section, and button earns its place on the page.',
        },
        {
          num: '02',
          title: 'Honest timelines',
          body: 'Clear schedules, direct updates, and zero inflated promises.',
        },
        {
          num: '03',
          title: 'Built to last',
          body: 'Organized layouts that stay clean and easy to edit as you grow.',
        },
      ],
      teamKicker: 'The team',
      teamTitle: 'A small fictional team',
      teamSubtitle: 'All names and initials shown below are fictional sample profiles.',
    },
    contactPage: {
      kicker: 'Contact',
      title: 'Let’s talk about your project',
      subtitle: 'Try the sample inquiry form or explore direct contact options.',
      sampleBanner:
        'Demo only, nothing was sent. This form does not transmit any data.',
      nameLabel: 'Your name',
      namePlaceholder: 'Enter full name',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@example.com',
      projectLabel: 'Service needed',
      projects: [
        'Business Website',
        'Brand Direction',
        'Online Store',
        'Landing Page',
        'Content & Planning',
      ],
      messageLabel: 'Project brief',
      messagePlaceholder: 'Tell us briefly what you want to build...',
      submitLabel: 'Send Demo Message',
      errors: {
        name: 'Please enter your name.',
        email: 'Please enter a valid email address.',
        message: 'Please write a short message.',
      },
      successTitle: 'Demo message received',
      successBody:
        'This is a sample design only. No real email or inquiry was sent.',
      successDisclaimer: 'Demo only, nothing was sent',
      tryAgain: 'Send Another Demo',
      directTitle: 'Direct options (sample)',
      whatsappTitle: 'WhatsApp chat',
      whatsappDesc: 'Sample quick-message button for instant questions.',
      whatsappBtn: 'Open WhatsApp',
      whatsappPrefill: 'Hello, I saw the Ruprekha Studio sample agency design.',
      emailCardTitle: 'Email (sample)',
      emailCardDesc: 'Placeholder email for detailed project briefs.',
      sampleNote: 'No physical address or location is used in this demo.',
    },
    footer: {
      tagline: 'A calm sample agency website built around clarity and modern craft.',
      sampleNotice:
        'Ruprekha Studio is a fictional sample design by Zairasoft. Not a real agency.',
      rights: 'Ruprekha Studio · Sample Design',
    },
  },
};

export function formatAgencyTaka(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString('en-US');
  if (lang === 'bn') {
    const banglaDigits = '০১২৩৪৫৬৭৮৯';
    return `৳${formatted.replace(/\d/g, (d) => banglaDigits[Number(d)])}`;
  }
  return `৳${formatted}`;
}
