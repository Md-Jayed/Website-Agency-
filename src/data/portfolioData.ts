/**
 * Centralized portfolio demo list for Zairasoft.
 * Add, remove, or edit sample designs right here.
 * Every entry is strictly a sample design (never a client project).
 */

import type { Language } from './siteContent';

export type PortfolioCategory =
  | 'all'
  | 'online-shops'
  | 'business-websites'
  | 'landing-pages'
  | 'personal-education';

export type DemoThemeKey =
  | 'honey'
  | 'fashion'
  | 'gym'
  | 'clinic'
  | 'agency'
  | 'restaurant'
  | 'personal'
  | 'coaching';

export interface PortfolioDemo {
  slug: string;
  route: string;
  category: Exclude<PortfolioCategory, 'all'>;
  pagesCount: number;
  theme: DemoThemeKey;
  title: Record<Language, string>;
  description: Record<Language, string>;
  pagesLabel: Record<Language, string>;
}

export interface PortfolioCategoryTab {
  id: PortfolioCategory;
  label: Record<Language, string>;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategoryTab[] = [
  { id: 'all', label: { en: 'All', bn: 'সবগুলো' } },
  { id: 'online-shops', label: { en: 'Online Shops', bn: 'অনলাইন শপ' } },
  {
    id: 'business-websites',
    label: { en: 'Business Websites', bn: 'বিজনেস ওয়েবসাইট' },
  },
  { id: 'landing-pages', label: { en: 'Landing Pages', bn: 'ল্যান্ডিং পেজ' } },
  {
    id: 'personal-education',
    label: { en: 'Personal & Education', bn: 'পার্সোনাল ও শিক্ষা' },
  },
];

export const PORTFOLIO_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    subtitle: string;
    sampleBadge: string;
    viewDemoCta: string;
    viewAllCta: string;
    emptyState: string;
    ctaBannerTitle: string;
    whatsappCta: string;
    quoteCta: string;
    whatsappPrefill: string;
    demoTopBarLabel: string;
    backToZairasoft: string;
    comingSoonTitle: string;
    comingSoonBody: string;
    backToPortfolio: string;
    askAboutDemo: string;
    demoWhatsappPrefill: (title: string) => string;
  }
> = {
  en: {
    kicker: 'Portfolio',
    title: 'Our Sample Work',
    subtitle:
      'These are sample designs that show what we can build for your business. Pick the one closest to yours, and we will make it yours.',
    sampleBadge: 'Sample Design',
    viewDemoCta: 'View Demo',
    viewAllCta: 'See All Samples',
    emptyState: 'No sample designs in this category yet.',
    ctaBannerTitle:
      'Want something like this? Tell us about your business and we will build it for you.',
    whatsappCta: 'WhatsApp Us',
    quoteCta: 'Get a Free Quote',
    whatsappPrefill:
      "Hi Zairasoft, I saw your sample work and I'm interested.",
    demoTopBarLabel: 'Sample design by Zairasoft',
    backToZairasoft: 'Back to Zairasoft',
    comingSoonTitle: 'This demo is coming soon',
    comingSoonBody:
      'We are getting this interactive sample ready. Message us if you want a site in this style for your business.',
    backToPortfolio: 'Back to Portfolio',
    askAboutDemo: 'Ask About This Design',
    demoWhatsappPrefill: (title) =>
      `Hi Zairasoft, I saw your "${title}" sample design and I'm interested.`,
  },
  bn: {
    kicker: 'নমুনা কাজ',
    title: 'আমাদের নমুনা কাজ',
    subtitle:
      'এগুলো নমুনা ডিজাইন, যাতে আপনি বুঝতে পারেন আমরা আপনার ব্যবসার জন্য কেমন ওয়েবসাইট বানাতে পারি। আপনার ব্যবসার সাথে যেটা মেলে, সেটা বেছে নিন—আমরা সেভাবেই বানিয়ে দেব।',
    sampleBadge: 'নমুনা ডিজাইন',
    viewDemoCta: 'ডেমো দেখুন',
    viewAllCta: 'সবগুলো নমুনা দেখুন',
    emptyState: 'এই ক্যাটাগরিতে এখনো কোনো নমুনা ডিজাইন নেই।',
    ctaBannerTitle:
      'এরকম কিছু বানাতে চান? আপনার ব্যবসা সম্পর্কে জানান, আমরা আপনার জন্য তৈরি করে দেব।',
    whatsappCta: 'হোয়াটসঅ্যাপ করুন',
    quoteCta: 'ফ্রি কোটেশন নিন',
    whatsappPrefill:
      'হাই জাইরাসফট, আমি আপনাদের নমুনা কাজ দেখেছি এবং আগ্রহী।',
    demoTopBarLabel: 'জাইরাসফটের নমুনা ডিজাইন',
    backToZairasoft: 'জাইরাসফটে ফিরে যান',
    comingSoonTitle: 'এই ডেমোটি শীঘ্রই আসছে',
    comingSoonBody:
      'আমরা এই নমুনা ডেমোটি তৈরি করছি। আপনার ব্যবসার জন্য এই স্টাইলের ওয়েবসাইট চাইলে আমাদের মেসেজ করুন।',
    backToPortfolio: 'পোর্টফোলিওতে ফিরে যান',
    askAboutDemo: 'এই ডিজাইন নিয়ে কথা বলুন',
    demoWhatsappPrefill: (title) =>
      `হাই জাইরাসফট, আমি আপনাদের "${title}" নমুনা ডিজাইনটি দেখেছি এবং আগ্রহী।`,
  },
};

export const PORTFOLIO_DEMOS: PortfolioDemo[] = [
  {
    slug: 'honey',
    route: '/demo/honey',
    category: 'landing-pages',
    pagesCount: 1,
    theme: 'honey',
    title: {
      en: 'Honey Shop',
      bn: 'মধুর দোকান',
    },
    description: {
      en: 'A one-page shop for a single product, built to turn ad clicks into orders.',
      bn: 'একটি পণ্যের জন্য এক পেজের শপ, যা অ্যাড থেকে আসা ভিজিটরদের অর্ডারে বদলে দেয়।',
    },
    pagesLabel: {
      en: '1 page',
      bn: '১ পেজ',
    },
  },
  {
    slug: 'fashion',
    route: '/demo/fashion',
    category: 'online-shops',
    pagesCount: 6,
    theme: 'fashion',
    title: {
      en: 'Fashion Store',
      bn: 'ফ্যাশন স্টোর',
    },
    description: {
      en: 'A full online shop with product pages, cart and checkout.',
      bn: 'প্রোডাক্ট পেজ, কার্ট আর সহজ চেকআউটসহ একটি পূর্ণাঙ্গ অনলাইন শপ।',
    },
    pagesLabel: {
      en: '6 pages',
      bn: '৬ পেজ',
    },
  },
  {
    slug: 'gym',
    route: '/demo/gym',
    category: 'business-websites',
    pagesCount: 4,
    theme: 'gym',
    title: {
      en: 'Gym & Fitness',
      bn: 'জিম ও ফিটনেস',
    },
    description: {
      en: 'Plans, trainers and timetable, with a join button.',
      bn: 'প্যাকেজ, ট্রেইনার, সময়সূচি আর সরাসরি জয়েন করার বাটনসহ ওয়েবসাইট।',
    },
    pagesLabel: {
      en: '4 pages',
      bn: '৪ পেজ',
    },
  },
  {
    slug: 'clinic',
    route: '/demo/clinic',
    category: 'business-websites',
    pagesCount: 4,
    theme: 'clinic',
    title: {
      en: 'Clinic',
      bn: 'ক্লিনিক ও স্বাস্থ্যসেবা',
    },
    description: {
      en: 'Services, doctor profiles and an appointment request.',
      bn: 'সেবাসমূহ, ডাক্তারদের পরিচিতি আর সহজে অ্যাপয়েন্টমেন্ট নেওয়ার ফর্ম।',
    },
    pagesLabel: {
      en: '4 pages',
      bn: '৪ পেজ',
    },
  },
  {
    slug: 'agency',
    route: '/demo/agency',
    category: 'business-websites',
    pagesCount: 5,
    theme: 'agency',
    title: {
      en: 'Agency',
      bn: 'এজেন্সি ওয়েবসাইট',
    },
    description: {
      en: 'A clean, professional site for a service company.',
      bn: 'যেকোনো সার্ভিস কোম্পানির জন্য পরিষ্কার ও ভরসাযোগ্য ওয়েবসাইট।',
    },
    pagesLabel: {
      en: '5 pages',
      bn: '৫ পেজ',
    },
  },
  {
    slug: 'restaurant',
    route: '/demo/restaurant',
    category: 'business-websites',
    pagesCount: 3,
    theme: 'restaurant',
    title: {
      en: 'Restaurant & Cloud Kitchen',
      bn: 'রেস্টুরেন্ট ও ক্লাউড কিচেন',
    },
    description: {
      en: 'A menu with easy ordering through WhatsApp.',
      bn: 'সুন্দর ফুড মেনু আর সরাসরি হোয়াটসঅ্যাপে সহজ অর্ডার ব্যবস্থা।',
    },
    pagesLabel: {
      en: '3 pages',
      bn: '৩ পেজ',
    },
  },
  {
    slug: 'personal',
    route: '/demo/personal',
    category: 'personal-education',
    pagesCount: 1,
    theme: 'personal',
    title: {
      en: 'Personal Brand',
      bn: 'পার্সোনাল ব্র্যান্ড',
    },
    description: {
      en: 'A simple page for a coach, freelancer or photographer.',
      bn: 'কোচ, ফ্রিল্যান্সার বা ফটোগ্রাফারের জন্য একটি সহজ ও সুন্দর পেজ।',
    },
    pagesLabel: {
      en: '1 page',
      bn: '১ পেজ',
    },
  },
  {
    slug: 'coaching',
    route: '/demo/coaching',
    category: 'personal-education',
    pagesCount: 4,
    theme: 'coaching',
    title: {
      en: 'Coaching Center',
      bn: 'কোচিং সেন্টার',
    },
    description: {
      en: 'Courses, teachers and an admission form.',
      bn: 'কোর্সের তালিকা, শিক্ষকদের তথ্য আর সহজ ভর্তি ফর্ম।',
    },
    pagesLabel: {
      en: '4 pages',
      bn: '৪ পেজ',
    },
  },
];

export function getCategoryLabel(
  category: Exclude<PortfolioCategory, 'all'>,
  lang: Language
): string {
  return (
    PORTFOLIO_CATEGORIES.find((tab) => tab.id === category)?.label[lang] ??
    category
  );
}
