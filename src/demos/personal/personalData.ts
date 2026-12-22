/**
 * Centralized bilingual content for the Anik Chowdhury personal brand demo.
 * Fictional business coach & freelancer only — no real people, addresses, or backend.
 */

import type { Language } from '../../data/siteContent';

export interface PersonalService {
  id: string;
  index: string;
  title: Record<Language, string>;
  price: number;
  cadence: Record<Language, string>;
  description: Record<Language, string>;
  points: Record<Language, string[]>;
  featured?: boolean;
}

export interface PersonalSampleWork {
  id: string;
  tag: Record<Language, string>;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  outcome: Record<Language, string>;
  visualType: 'growth' | 'pricing' | 'content';
}

export interface PersonalTestimonial {
  id: string;
  quote: Record<Language, string>;
  author: Record<Language, string>;
  role: Record<Language, string>;
}

export interface PersonalFaqItem {
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

export const PERSONAL_BRAND = {
  name: { en: 'Anik Chowdhury', bn: 'অনিক চৌধুরী' },
  shortName: { en: 'Anik.', bn: 'অনিক।' },
  role: {
    en: 'Small Business Coach & Freelance Strategist',
    bn: 'বিজনেস কোচ ও ফ্রিল্যান্স স্ট্র্যাটেজিস্ট',
  },
};

export const PERSONAL_SERVICES: PersonalService[] = [
  {
    id: 'clarity-call',
    index: '01',
    title: { en: '1:1 Strategy Session', bn: '১:১ গাইডেন্স সেশন' },
    price: 4000,
    cadence: { en: '60-minute call', bn: '৬০ মিনিটের কল' },
    description: {
      en: 'A focused video call to untangle one tricky business, pricing, or content problem.',
      bn: 'দাম নির্ধারণ, মার্কেটিং বা কাজের যেকোনো একটি সমস্যা নিয়ে সরাসরি এক ঘণ্টার আলোচনা।',
    },
    points: {
      en: ['Pre-call brief review', 'Clear next 30-day steps', 'Short written summary'],
      bn: ['আগে থেকে সংক্ষিপ্ত নোট রিভিউ', 'পরবর্তী ৩০ দিনের সহজ প্ল্যান', 'ছোট লিখিত সারাংশ'],
    },
  },
  {
    id: 'monthly-coaching',
    index: '02',
    title: { en: 'Monthly Business Coaching', bn: 'মাসিক বিজনেস কোচিং' },
    price: 12000,
    cadence: { en: 'per month', bn: 'প্রতি মাসে' },
    featured: true,
    description: {
      en: 'Steady weekly support for solo founders and freelancers growing their client pipeline.',
      bn: 'নতুন উদ্যোক্তা ও ফ্রিল্যান্সারদের জন্য সাপ্তাহিক ফলো-আপ, প্ল্যানিং আর কাজের দিকনির্দেশনা।',
    },
    points: {
      en: ['4 weekly check-in calls', 'Offer & pricing tune-ups', 'Direct async chat notes'],
      bn: ['মাসে ৪টি সাপ্তাহিক কল', 'অফার ও প্রাইসিং ঠিক করা', 'প্রয়োজনে ছোট চ্যাট ফিডব্যাক'],
    },
  },
  {
    id: 'launch-sprint',
    index: '03',
    title: { en: 'Offer & Content Sprint', bn: 'অফার ও কনটেন্ট প্ল্যান' },
    price: 22000,
    cadence: { en: '2-week setup', bn: '২ সপ্তাহের কাজ' },
    description: {
      en: 'Build a clear service package, simple landing page outline, and 30 days of post ideas.',
      bn: 'আপনার সেবার স্পষ্ট প্যাকেজ, ল্যান্ডিং পেজের কাঠামো আর ৩০ দিনের সহজ কনটেন্ট আইডিয়া।',
    },
    points: {
      en: ['Service ladder & Taka pricing', 'Page copy structure', '30-day content calendar'],
      bn: ['সার্ভিস প্যাকেজ ও দাম সাজানো', 'পেজের লেখার কাঠামো', '৩০ দিনের কনটেন্ট ক্যালেন্ডার'],
    },
  },
];

export const PERSONAL_SKILLS: Record<Language, string[]> = {
  bn: [
    'বিজনেস প্ল্যানিং',
    'অফার ও প্রাইসিং',
    'কনটেন্ট স্ট্র্যাটেজি',
    'ক্লায়েন্ট ফলো-আপ',
    'গুগল শিটস',
    'নোশন ওয়ার্কস্পেস',
    'হোয়াটসঅ্যাপ ফ্লো',
  ],
  en: [
    'Business Planning',
    'Offer Pricing',
    'Content Strategy',
    'Client Follow-Up',
    'Google Sheets',
    'Notion Systems',
    'WhatsApp Flows',
  ],
};

export const PERSONAL_SAMPLE_WORK: PersonalSampleWork[] = [
  {
    id: 'sample-pricing-reset',
    tag: { en: 'Sample Case', bn: 'নমুনা কাজ' },
    title: { en: 'Freelancer Pricing Reset', bn: 'ফ্রিল্যান্সারের প্রাইসিং প্ল্যান' },
    summary: {
      en: 'Reorganized scattered hourly work into three simple fixed-price packages.',
      bn: 'এলোমেলো কাজের বদলে তিনটি পরিষ্কার ও সহজ ফিক্সড-প্রাইস প্যাকেজ তৈরি।',
    },
    outcome: {
      en: 'Sample result: clearer proposals in half the time',
      bn: 'নমুনা ফলাফল: কম সময়ে পরিষ্কার প্রস্তাবনা পাঠানো',
    },
    visualType: 'pricing',
  },
  {
    id: 'sample-content-rhythm',
    tag: { en: 'Sample Case', bn: 'নমুনা কাজ' },
    title: { en: '30-Day Content Calendar', bn: '৩০ দিনের কনটেন্ট ক্যালেন্ডার' },
    summary: {
      en: 'Built a simple weekly posting routine focused on helpful, everyday questions.',
      bn: 'প্রতিদিনের সহজ প্রশ্ন ও সমাধান ঘিরে একটি সাপ্তাহিক পোস্ট প্ল্যান।',
    },
    outcome: {
      en: 'Sample result: consistent posting without burnout',
      bn: 'নমুনা ফলাফল: চাপ ছাড়াই নিয়মিত কনটেন্ট প্রকাশ',
    },
    visualType: 'content',
  },
  {
    id: 'sample-lead-tracker',
    tag: { en: 'Sample Case', bn: 'নমুনা কাজ' },
    title: { en: 'Simple Inquiry Tracker', bn: 'সহজ লিড ও ফলো-আপ শিট' },
    summary: {
      en: 'Replaced messy chat notes with one calm tracker for messages and follow-ups.',
      bn: 'চ্যাটে হারিয়ে যাওয়া মেসেজের বদলে সব ইনকোয়ারি একটি পরিষ্কার শিটে সাজানো।',
    },
    outcome: {
      en: 'Sample result: fewer missed replies each week',
      bn: 'নমুনা ফলাফল: কোনো ইনকোয়ারি বাদ পড়ার ভয় কমেছে',
    },
    visualType: 'growth',
  },
];

export const PERSONAL_TESTIMONIALS: PersonalTestimonial[] = [
  {
    id: 't1',
    quote: {
      en: '“One calm call helped me stop guessing my rates and organize three simple packages my clients understood right away.”',
      bn: '“এক ঘণ্টার সহজ কথাতেই আমার কাজের দাম আর তিনটি প্যাকেজ গুছিয়ে ফেলতে পেরেছি।”',
    },
    author: { en: 'Farhan K.', bn: 'ফারহান কে.' },
    role: { en: 'Sample · Freelance Designer', bn: 'নমুনা · ফ্রিল্যান্স ডিজাইনার' },
  },
  {
    id: 't2',
    quote: {
      en: '“No hype or confusing jargon—just practical weekly notes that made it much easier to keep up with inquiries.”',
      bn: '“কোনো কঠিন কথা না বলে একদম সহজ ভাষায় প্রতি সপ্তাহে কাজের প্ল্যান দেখিয়ে দেওয়া হয়।”',
    },
    author: { en: 'Sadia M.', bn: 'সাদিয়া এম.' },
    role: { en: 'Sample · Small Shop Owner', bn: 'নমুনা · ছোট অনলাইন ব্যবসায়ী' },
  },
  {
    id: 't3',
    quote: {
      en: '“I finally have a realistic content routine that fits around client work instead of taking over my whole weekend.”',
      bn: '“ক্লায়েন্টের কাজের পাশাপাশি চাপ ছাড়া কীভাবে নিয়মিত পোস্ট করব, এখন তার পরিষ্কার রুটিন আছে।”',
    },
    author: { en: 'Nayeem R.', bn: 'নাঈম আর.' },
    role: { en: 'Sample · Independent Consultant', bn: 'নমুনা · স্বতন্ত্র পরামর্শক' },
  },
];

export const PERSONAL_FAQS: PersonalFaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'Who is this coaching best suited for?',
      bn: 'এই গাইডেন্স কাদের জন্য সবচেয়ে উপযোগী?',
    },
    answer: {
      en: 'Solo freelancers, small online shop owners, and early-stage founders who want simple, steady structure instead of complicated frameworks.',
      bn: 'ফ্রিল্যান্সার, ছোট অনলাইন ব্যবসায়ী এবং নতুন উদ্যোক্তাদের জন্য—যারা জটিল নিয়মের বদলে সহজ ও কার্যকর পরিকল্পনা চান।',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'How does the call booking work in this sample?',
      bn: 'এই নমুনা পেজে কল বুকিং কীভাবে কাজ করে?',
    },
    answer: {
      en: 'Fill in the form at the bottom to preview the confirmation screen. It is frontend only—nothing is actually sent or scheduled.',
      bn: 'নিচের ফর্মটি পূরণ করে ডিজাইনটি পরখ করতে পারেন। এটি শুধু নমুনা, কোথাও কোনো তথ্য পাঠানো হয় না।',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'Can we talk in Bangla?',
      bn: 'আলোচনা কি বাংলায় করা যাবে?',
    },
    answer: {
      en: 'Yes! Sessions and summaries are available in simple everyday Bangla, English, or a comfortable mix of both.',
      bn: 'হ্যাঁ, পুরো আলোচনা ও লিখিত সারাংশ সহজ বাংলায়, ইংরেজিতে অথবা দুটোর মিশ্রণে করা যায়।',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'Are the prices and reviews on this page real?',
      bn: 'এই পেজের দাম ও রিভিউগুলো কি আসল?',
    },
    answer: {
      en: 'No. Every profile, price, sample result, and testimonial on this page is a fictional sample created by Zairasoft.',
      bn: 'না। এখানে থাকা নাম, দাম, কাজের নমুনা ও মতামত সবই জাইরাসফটের তৈরি কাল্পনিক নমুনা।',
    },
  },
];

export const PERSONAL_COPY: Record<
  Language,
  {
    topBarLabel: string;
    backToZairasoft: string;
    nav: { about: string; services: string; work: string; faq: string };
    bookBtn: string;
    hero: {
      kicker: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      note: string;
    };
    about: {
      kicker: string;
      title: string;
      paragraphs: string[];
      points: Array<{ label: string; value: string }>;
    };
    services: {
      kicker: string;
      title: string;
      subtitle: string;
      popularLabel: string;
      chooseBtn: string;
    };
    process: {
      kicker: string;
      title: string;
      steps: Array<{ num: string; title: string; body: string }>;
    };
    skillsTitle: string;
    work: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    testimonials: {
      kicker: string;
      title: string;
      sampleTag: string;
      subtitle: string;
    };
    faq: {
      kicker: string;
      title: string;
    };
    contact: {
      kicker: string;
      title: string;
      subtitle: string;
      sampleBanner: string;
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      topicLabel: string;
      topics: string[];
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      errors: { name: string; contact: string };
      successTitle: string;
      successBody: string;
      successDisclaimer: string;
      tryAgain: string;
    };
    footer: {
      sampleNotice: string;
      rights: string;
    };
  }
> = {
  bn: {
    topBarLabel: 'নমুনা ডিজাইন | Sample design by Zairasoft',
    backToZairasoft: 'জাইরাসফটে ফিরে যান',
    nav: {
      about: 'পরিচয়',
      services: 'সেবা',
      work: 'নমুনা কাজ',
      faq: 'প্রশ্নোত্তর',
    },
    bookBtn: 'কল বুক করুন',
    hero: {
      kicker: 'বিজনেস কোচ · ফ্রিল্যান্স স্ট্র্যাটেজিস্ট',
      title: 'আপনার কাজকে আরও গোছাতে সহজ ও আন্তরিক পরামর্শ',
      subtitle:
        'আমি অনিক—ছোট ব্যবসা ও ফ্রিল্যান্সারদের প্রাইসিং, কনটেন্ট আর দৈনন্দিন কাজের প্ল্যান সহজ করে সাজাতে সাহায্য করি।',
      primaryCta: 'কল বুক করুন',
      secondaryCta: 'নমুনা কাজ দেখুন',
      note: 'নমুনা পার্সোনাল ব্র্যান্ড পেজ · কাল্পনিক প্রোফাইল ও তথ্য',
    },
    about: {
      kicker: 'আমার সম্পর্কে',
      title: 'জটিল নিয়ম নয়, সহজ ও বাস্তবসম্মত পরিকল্পনা',
      paragraphs: [
        'অনেক সময় আমরা অনেক পরিশ্রম করি, কিন্তু কাজের কোনো পরিষ্কার দিকনির্দেশনা না থাকায় ফল পেতে দেরি হয়।',
        'আমার কাজ হলো আপনার লক্ষ্য শুনে এমন একটা সহজ রুটিন আর অফার সাজিয়ে দেওয়া, যা আপনি একা থাকলেও নিয়মিত চালিয়ে যেতে পারবেন।',
      ],
      points: [
        { label: 'ফোকাস', value: 'ছোট ব্যবসা ও ফ্রিল্যান্সার' },
        { label: 'ভাষা', value: 'বাংলা ও ইংরেজি' },
        { label: 'ধরন', value: '১:১ গাইডেন্স ও সাপোর্ট' },
      ],
    },
    services: {
      kicker: 'সেবাসমূহ',
      title: 'যেভাবে একসাথে কাজ করতে পারি',
      subtitle: 'নমুনা ফি টাকায় দেওয়া আছে—আপনার প্রয়োজন অনুযায়ী বেছে নিন।',
      popularLabel: 'জনপ্রিয় পছন্দ',
      chooseBtn: 'কল বুক করুন',
    },
    process: {
      kicker: 'কাজের ধাপ',
      title: 'তিনটি সহজ ধাপ',
      steps: [
        {
          num: '০১',
          title: 'সংক্ষিপ্ত পরিচয়',
          body: 'আপনার এখনকার কাজ ও মূল বাধাগুলো সহজ ভাষায় জেনে নিই।',
        },
        {
          num: '০২',
          title: 'পরিষ্কার প্ল্যান',
          body: 'পরবর্তী কয়েক সপ্তাহে ঠিক কী করবেন, তার সহজ তালিকা তৈরি করি।',
        },
        {
          num: '০৩',
          title: 'ধারাবাহিক অগ্রগতি',
          body: 'ছোট ছোট চেক-ইনের মাধ্যমে কাজটা শেষ করতে পাশে থাকি।',
        },
      ],
    },
    skillsTitle: 'যে বিষয় ও টুলস নিয়ে কাজ করি',
    work: {
      kicker: 'নমুনা কাজ ও ফলাফল',
      title: 'কিছু কাজের প্লেসহোল্ডার নমুনা',
      subtitle: 'এগুলো শুধু কাজের ধরন দেখানোর জন্য কাল্পনিক উদাহরণ।',
    },
    testimonials: {
      kicker: 'মতামত (নমুনা)',
      title: 'নমুনা মতামত',
      sampleTag: 'নমুনা',
      subtitle: 'এগুলো আসল ক্লায়েন্ট রিভিউ নয়—শুধু লেআউট দেখানোর জন্য নমুনা লেখা।',
    },
    faq: {
      kicker: 'সাধারণ প্রশ্ন',
      title: 'জিজ্ঞাসা ও উত্তর',
    },
    contact: {
      kicker: 'কল বুক করুন',
      title: 'একটি সহজ কথোপকথন দিয়ে শুরু করি',
      subtitle: 'কোন বিষয়ে কথা বলতে চান লিখে পাঠান—এটি একটি নমুনা ফর্ম।',
      sampleBanner:
        'নমুনা ফর্ম: এটি শুধু ডিজাইন দেখানোর জন্য, কোনো কল বুক হবে না বা তথ্য পাঠানো হবে না।',
      nameLabel: 'আপনার নাম',
      namePlaceholder: 'পুরো নাম লিখুন',
      contactLabel: 'ফোন বা ইমেইল',
      contactPlaceholder: '01XXXXXXXXX অথবা email@example.com',
      topicLabel: 'কোন সেবা নিয়ে কথা বলবেন?',
      topics: ['১:১ গাইডেন্স সেশন', 'মাসিক বিজনেস কোচিং', 'অফার ও কনটেন্ট প্ল্যান'],
      messageLabel: 'সংক্ষিপ্ত নোট (ঐচ্ছিক)',
      messagePlaceholder: 'আপনার কাজ বা প্রশ্ন সম্পর্কে দুই লাইন লিখুন...',
      submitLabel: 'নমুনা অনুরোধ পাঠান',
      errors: {
        name: 'দয়া করে আপনার নাম লিখুন।',
        contact: 'ফোন নম্বর বা ইমেইল লিখুন।',
      },
      successTitle: 'নমুনা অনুরোধ পাওয়া গেছে',
      successBody:
        'এটি শুধু একটি ফ্রন্টএন্ড নমুনা। কোনো আসল কল বুক হয়নি বা তথ্য পাঠানো হয়নি।',
      successDisclaimer: 'Demo only, nothing was sent',
      tryAgain: 'আবার চেষ্টা করুন',
    },
    footer: {
      sampleNotice: 'অনিক চৌধুরী একটি কাল্পনিক নমুনা পার্সোনাল ব্র্যান্ড ডিজাইন।',
      rights: 'অনিক চৌধুরী · নমুনা ডিজাইন',
    },
  },

  en: {
    topBarLabel: 'নমুনা ডিজাইন | Sample design by Zairasoft',
    backToZairasoft: 'Back to Zairasoft',
    nav: {
      about: 'About',
      services: 'Services',
      work: 'Work',
      faq: 'FAQ',
    },
    bookBtn: 'Book a Call',
    hero: {
      kicker: 'Business Coach · Freelance Strategist',
      title: 'Clear, friendly guidance to grow your work calmly',
      subtitle:
        'I’m Anik—I help small business owners and freelancers simplify their pricing, sharpen their content, and build a realistic weekly plan.',
      primaryCta: 'Book a Call',
      secondaryCta: 'See Sample Work',
      note: 'Sample personal brand page · Fictional profile & data',
    },
    about: {
      kicker: 'About me',
      title: 'Less overwhelm, more steady weekly progress',
      paragraphs: [
        'Many talented founders and freelancers stay busy all week yet still feel unsure about what to charge, what to post, or what to focus on next.',
        'My approach is practical and personal: we talk in plain language, trim out busywork, and leave you with a simple plan you can actually stick to.',
      ],
      points: [
        { label: 'Focus', value: 'Founders & freelancers' },
        { label: 'Languages', value: 'Bangla & English' },
        { label: 'Format', value: '1:1 calls & simple plans' },
      ],
    },
    services: {
      kicker: 'Services',
      title: 'Three simple ways we can work together',
      subtitle: 'Sample pricing in Taka—choose the level of support that fits.',
      popularLabel: 'Popular choice',
      chooseBtn: 'Book a Call',
    },
    process: {
      kicker: 'Simple process',
      title: 'Three calm steps',
      steps: [
        {
          num: '01',
          title: 'Quick intro',
          body: 'You share where your work is today and where you feel stuck.',
        },
        {
          num: '02',
          title: 'Focused plan',
          body: 'We build a realistic action list with clear priorities in plain words.',
        },
        {
          num: '03',
          title: 'Steady progress',
          body: 'Light weekly check-ins keep you moving without burning out.',
        },
      ],
    },
    skillsTitle: 'Skills & everyday tools',
    work: {
      kicker: 'Sample work & results',
      title: 'Placeholder examples of what we build',
      subtitle: 'Fictional sample cases shown for layout inspiration only.',
    },
    testimonials: {
      kicker: 'Sample testimonials',
      title: 'Sample feedback cards',
      sampleTag: 'Sample',
      subtitle: 'Labeled sample text only—these are not real client reviews.',
    },
    faq: {
      kicker: 'FAQ',
      title: 'Common questions',
    },
    contact: {
      kicker: 'Book a call',
      title: 'Start with a friendly conversation',
      subtitle: 'Share a short note to preview the booking flow in this sample.',
      sampleBanner:
        'Demo only, nothing was sent. No real call will be scheduled.',
      nameLabel: 'Your name',
      namePlaceholder: 'Enter full name',
      contactLabel: 'Phone or email',
      contactPlaceholder: '01XXXXXXXXX or email@example.com',
      topicLabel: 'What would you like help with?',
      topics: ['1:1 Strategy Session', 'Monthly Business Coaching', 'Offer & Content Sprint'],
      messageLabel: 'Short note (optional)',
      messagePlaceholder: 'Share a quick line about your business or question...',
      submitLabel: 'Send Demo Request',
      errors: {
        name: 'Please enter your name.',
        contact: 'Please enter a phone number or email.',
      },
      successTitle: 'Demo request received',
      successBody:
        'This is a frontend-only sample. No real call was booked and nothing was sent.',
      successDisclaimer: 'Demo only, nothing was sent',
      tryAgain: 'Try Again',
    },
    footer: {
      sampleNotice: 'Anik Chowdhury is a fictional sample personal brand by Zairasoft.',
      rights: 'Anik Chowdhury · Sample Design',
    },
  },
};

export function formatPersonalTaka(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString('en-US');
  if (lang === 'bn') {
    const banglaDigits = '০১২৩৪৫৬৭৮৯';
    return `৳${formatted.replace(/\d/g, (d) => banglaDigits[Number(d)])}`;
  }
  return `৳${formatted}`;
}
