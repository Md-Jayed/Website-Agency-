/**
 * Centralized bilingual content for the Dom Fitness gym demo.
 * Fictional business & trainers only — no real brands, locations, or backend.
 */

import type { Language } from '../../data/siteContent';

export type GymPlanId = 'monthly' | 'quarterly' | 'yearly';

export interface GymPlan {
  id: GymPlanId;
  name: Record<Language, string>;
  duration: Record<Language, string>;
  price: number;
  popular?: boolean;
  summary: Record<Language, string>;
  features: Record<Language, string[]>;
}

export interface GymTrainer {
  id: string;
  name: Record<Language, string>;
  focus: Record<Language, string>;
  bio: Record<Language, string>;
  initials: string;
  accent: string;
}

export interface GymClassType {
  index: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  level: Record<Language, string>;
}

export interface TimetableRow {
  day: Record<Language, string>;
  morning: Record<Language, string>;
  evening: Record<Language, string>;
  night: Record<Language, string>;
}

export const GYM_BRAND = {
  name: { en: 'Dom Fitness', bn: 'দম ফিটনেস' },
  whatsappNumber: '8801854191009',
};

export const GYM_PLANS: GymPlan[] = [
  {
    id: 'monthly',
    name: { en: 'Monthly', bn: 'মাসিক' },
    duration: { en: 'per month', bn: 'প্রতি মাস' },
    price: 1500,
    summary: {
      en: 'Simple flexible access to start building your routine.',
      bn: 'নিয়মিত ব্যায়াম শুরু করার জন্য সহজ এক মাসের প্ল্যান।',
    },
    features: {
      en: [
        'Full gym floor & cardio access',
        'Basic locker access during workouts',
        'Starter workout orientation',
        'Open morning and evening hours',
      ],
      bn: [
        'সম্পূর্ণ জিম ও কার্ডিও সেকশন ব্যবহার',
        'ওয়ার্কআউট চলাকালীন লকার সুবিধা',
        'নতুনদের জন্য শুরুর গাইডলাইন',
        'সকাল ও সন্ধ্যা—উভয় স্লটেই খোলা',
      ],
    },
  },
  {
    id: 'quarterly',
    name: { en: 'Quarterly', bn: '৩ মাসের প্ল্যান' },
    duration: { en: 'for 3 months', bn: '৩ মাসের জন্য' },
    price: 4000,
    popular: true,
    summary: {
      en: 'Save ৳500 compared to monthly and stay consistent with guided check-ins.',
      bn: 'মাসিকের চেয়ে ৳৫০০ সাশ্রয়—সাথে নিয়মিত ফিটনেস গাইডেন্স।',
    },
    features: {
      en: [
        'Everything in Monthly plan',
        'Personalized 90-day training plan',
        'Group classes included weekly',
        'Monthly progress check-in with a trainer',
      ],
      bn: [
        'মাসিক প্ল্যানের সব সুবিধা',
        '৯০ দিনের সহজ ওয়ার্কআউট রুটিন',
        'সাপ্তাহিক গ্রুপ ক্লাসে যোগ দেওয়ার সুযোগ',
        'প্রতি মাসে ট্রেইনারের সাথে প্রগ্রেস রিভিউ',
      ],
    },
  },
  {
    id: 'yearly',
    name: { en: 'Yearly', bn: 'বার্ষিক প্ল্যান' },
    duration: { en: 'for 12 months', bn: '১২ মাসের জন্য' },
    price: 13000,
    summary: {
      en: 'Best value for year-round strength, cardio, and group training.',
      bn: 'সারা বছর নিয়মিত ফিট থাকার জন্য সবচেয়ে সাশ্রয়ী প্ল্যান।',
    },
    features: {
      en: [
        'Everything in Quarterly plan',
        'Two 1-on-1 coaching sessions per month',
        'Priority booking for small group classes',
        'Ability to pause membership once a year',
      ],
      bn: [
        '৩ মাসের প্ল্যানের সব সুবিধা',
        'প্রতি মাসে ২টি পার্সোনাল কোচিং সেশন',
        'গ্রুপ ক্লাসে অগ্রাধিকার বুকিং',
        'বছরে একবার মেম্বারশিপ হোল্ড রাখার সুবিধা',
      ],
    },
  },
];

export const GYM_CLASSES: GymClassType[] = [
  {
    index: '01',
    title: { en: 'Strength Basics', bn: 'স্ট্রেংথ ট্রেনিং' },
    description: {
      en: 'Free weights and machines focused on safe form and steady progress.',
      bn: 'সঠিক নিয়মে ওয়েট ট্রেনিং ও মেশিন ব্যবহার করে শক্তি বাড়ান।',
    },
    level: { en: 'All levels', bn: 'সবার জন্য' },
  },
  {
    index: '02',
    title: { en: 'Cardio & Sweat', bn: 'কার্ডিও ও ফিটনেস' },
    description: {
      en: 'Treadmill, cycling, and brisk circuit sessions to build daily stamina.',
      bn: 'ট্রেডমিল, সাইক্লিং আর সহজ সার্কিট দিয়ে দম ও ফিটনেস বাড়ান।',
    },
    level: { en: 'Beginner friendly', bn: 'নতুনদের জন্য ভালো' },
  },
  {
    index: '03',
    title: { en: 'Core & Mobility', bn: 'কোর ও স্ট্রেচিং' },
    description: {
      en: 'Guided stretching and core work that keeps joints loose and strong.',
      bn: 'শরীরের নমনীয়তা ও কোমর-পেটের শক্তি বাড়ানোর সহজ ব্যায়াম।',
    },
    level: { en: 'All levels', bn: 'সবার জন্য' },
  },
  {
    index: '04',
    title: { en: 'Group Circuits', bn: 'গ্রুপ সার্কিট' },
    description: {
      en: 'Short energetic team workouts led directly by our floor trainers.',
      bn: 'ট্রেইনারের সাথে দলগতভাবে দারুণ এনার্জিতে ওয়ার্কআউট সেশন।',
    },
    level: { en: 'Medium pace', bn: 'মাঝারি গতির' },
  },
];

export const GYM_TRAINERS: GymTrainer[] = [
  {
    id: 'rafiq',
    name: { en: 'Rafiq Hasan', bn: 'রফিক হাসান' },
    focus: { en: 'Strength & Form', bn: 'স্ট্রেংথ ও সঠিক নিয়ম' },
    bio: {
      en: 'Helps beginners learn proper lifting form without rushing heavy weights.',
      bn: 'নতুনদের তাড়াহুড়ো না করে নিরাপদ ও সঠিক নিয়মে ওয়েট ট্রেনিং শেখান।',
    },
    initials: 'RH',
    accent: '#FF5A1F',
  },
  {
    id: 'nadia',
    name: { en: 'Nadia Karim', bn: 'নাদিয়া করিম' },
    focus: { en: 'Cardio & Endurance', bn: 'কার্ডিও ও স্ট্যামিনা' },
    bio: {
      en: 'Leads upbeat cardio circuits designed to keep daily sessions enjoyable.',
      bn: 'মজাদার ও সহজ কার্ডিও সেশনের মাধ্যমে নিয়মিত দম বাড়াতে সাহায্য করেন।',
    },
    initials: 'NK',
    accent: '#FB923C',
  },
  {
    id: 'tanvir',
    name: { en: 'Tanvir Ahmed', bn: 'তানভীর আহমেদ' },
    focus: { en: 'Functional Fitness', bn: 'ফাংশনাল ফিটনেস' },
    bio: {
      en: 'Focuses on simple bodyweight routines that fit busy workday schedules.',
      bn: 'ব্যস্ত সময়ের সাথে মিলিয়ে সহজ বডিওয়েট ওয়ার্কআউট রুটিন সাজিয়ে দেন।',
    },
    initials: 'TA',
    accent: '#EA580C',
  },
  {
    id: 'farhana',
    name: { en: 'Farhana Islam', bn: 'ফারহানা ইসলাম' },
    focus: { en: 'Core & Mobility', bn: 'কোর ও স্ট্রেচিং' },
    bio: {
      en: 'Guides steady posture, stretching, and gentle recovery sessions each week.',
      bn: 'ভঙ্গিমা ঠিক রাখা, স্ট্রেচিং আর হালকা রিকভারি সেশনে গাইড করেন।',
    },
    initials: 'FI',
    accent: '#F97316',
  },
];

export const GYM_TIMETABLE: TimetableRow[] = [
  {
    day: { en: 'Sat – Mon', bn: 'শনি – সোম' },
    morning: { en: 'Strength Basics (7:00 AM)', bn: 'স্ট্রেংথ বেসিক (সকাল ৭টা)' },
    evening: { en: 'Cardio & Sweat (6:30 PM)', bn: 'কার্ডিও সেশন (সন্ধ্যা ৬:৩০)' },
    night: { en: 'Group Circuits (8:30 PM)', bn: 'গ্রুপ সার্কিট (রাত ৮:৩০)' },
  },
  {
    day: { en: 'Tue – Thu', bn: 'মঙ্গল – বৃহঃ' },
    morning: { en: 'Core & Mobility (7:00 AM)', bn: 'কোর ও স্ট্রেচিং (সকাল ৭টা)' },
    evening: { en: 'Strength Basics (6:30 PM)', bn: 'স্ট্রেংথ বেসিক (সন্ধ্যা ৬:৩০)' },
    night: { en: 'Cardio & Sweat (8:30 PM)', bn: 'কার্ডিও সেশন (রাত ৮:৩০)' },
  },
  {
    day: { en: 'Friday', bn: 'শুক্রবার' },
    morning: { en: 'Open Floor (8:00 AM)', bn: 'ওপেন জিম (সকাল ৮টা)' },
    evening: { en: 'Core & Stretch (5:00 PM)', bn: 'স্ট্রেচিং সেশন (বিকাল ৫টা)' },
    night: { en: 'Closed after 9:00 PM', bn: 'রাত ৯টার পর বন্ধ' },
  },
];

export const GYM_COPY: Record<
  Language,
  {
    topBarLabel: string;
    backToZairasoft: string;
    nav: { home: string; plans: string; trainers: string; contact: string };
    joinNow: string;
    hero: {
      kicker: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      note: string;
    };
    whyUs: {
      kicker: string;
      title: string;
      items: Array<{ num: string; title: string; body: string }>;
    };
    classes: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    plansPreview: {
      kicker: string;
      title: string;
      subtitle: string;
      popularLabel: string;
      choosePlan: string;
      seeAllPlans: string;
    };
    trainersPreview: {
      kicker: string;
      title: string;
      subtitle: string;
      meetAll: string;
    };
    ctaBanner: {
      title: string;
      body: string;
      button: string;
    };
    plansPage: {
      kicker: string;
      title: string;
      subtitle: string;
      sampleNote: string;
    };
    trainersPage: {
      kicker: string;
      title: string;
      subtitle: string;
      sampleNote: string;
    };
    contactPage: {
      kicker: string;
      title: string;
      subtitle: string;
      sampleNotice: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      planLabel: string;
      submitLabel: string;
      errors: { name: string; phone: string };
      successTitle: string;
      successBody: string;
      successDisclaimer: string;
      tryAgain: string;
      timetableHeading: string;
      dayCol: string;
      morningCol: string;
      eveningCol: string;
      nightCol: string;
      hoursHeading: string;
      hoursLines: string[];
      whatsappLabel: string;
      whatsappTitle: string;
      whatsappPrefill: string;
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
      plans: 'প্ল্যান',
      trainers: 'ট্রেইনার',
      contact: 'যোগাযোগ',
    },
    joinNow: 'জয়েন করুন',
    hero: {
      kicker: 'শক্তি · নিয়ম · ধারাবাহিকতা',
      title: 'নিজেকে ফিট রাখুন, সহজ রুটিনে',
      subtitle:
        'ভালো যন্ত্রপাতি, বন্ধুত্বপূর্ণ ট্রেইনার আর পরিষ্কার পরিবেশ—নতুন বা অভিজ্ঞ, সবার জন্য আরামদায়ক জিম।',
      primaryCta: 'এখনই জয়েন করুন',
      secondaryCta: 'প্ল্যান ও দাম দেখুন',
      note: 'মাসিক প্ল্যান ৳১,৫০০ থেকে · নমুনা জিম ওয়েবসাইট',
    },
    whyUs: {
      kicker: 'কেন দম ফিটনেস',
      title: 'শুরু করা সহজ, ধরে রাখাও সহজ',
      items: [
        {
          num: '০১',
          title: 'নতুনদের জন্য সহায়ক পরিবেশ',
          body: 'কোনো জড়তা নেই—প্রথম দিন থেকেই ট্রেইনার আপনাকে সহজভাবে সব দেখিয়ে দেবেন।',
        },
        {
          num: '০২',
          title: 'পরিষ্কার ও সাজানো ফ্লোর',
          body: 'প্রতিদিন পরিষ্কার যন্ত্রপাতি ও পর্যাপ্ত বাতাস চলাচলের ব্যবস্থা।',
        },
        {
          num: '০৩',
          title: 'সকাল থেকে রাত খোলা',
          body: 'অফিস বা পড়াশোনার আগে-পরে যেকোনো সুবিধাজনক সময়ে আসতে পারবেন।',
        },
        {
          num: '০৪',
          title: 'টাকায় পরিষ্কার প্যাকেজ',
          body: 'মাসিক, ৩ মাস ও বার্ষিক—সহজ ৩টি প্ল্যান, কোনো লুকানো চার্জ নেই।',
        },
      ],
    },
    classes: {
      kicker: 'ক্লাসের ধরন',
      title: 'যেভাবে ট্রেনিং করতে পারবেন',
      subtitle: 'আপনার লক্ষ্য ও সময় অনুযায়ী পছন্দের সেশন বেছে নিন।',
    },
    plansPreview: {
      kicker: 'মেম্বারশিপ প্ল্যান',
      title: 'সহজ ও সাশ্রয়ী ৩টি প্ল্যান',
      subtitle: 'যেকোনো সময় শুরু করতে পারবেন।',
      popularLabel: 'সবচেয়ে জনপ্রিয়',
      choosePlan: 'এই প্ল্যান নিন',
      seeAllPlans: 'বিস্তারিত প্ল্যান দেখুন',
    },
    trainersPreview: {
      kicker: 'আমাদের ট্রেইনার',
      title: 'যাঁরা আপনাকে গাইড করবেন',
      subtitle: 'নমুনা ও কাল্পনিক ট্রেইনার পরিচিতি।',
      meetAll: 'সব ট্রেইনার দেখুন',
    },
    ctaBanner: {
      title: 'আজ থেকেই শুরু করতে চান?',
      body: 'নিচের বাটনে ক্লিক করে আপনার পছন্দের প্ল্যান জানিয়ে রাখুন।',
      button: 'জয়েন ফর্মে যান',
    },
    plansPage: {
      kicker: 'মেম্বারশিপ',
      title: 'আমাদের সব প্ল্যান ও দাম',
      subtitle: 'নিজের সুবিধা মতো মাসিক, ৩ মাস অথবা বার্ষিক প্ল্যান বেছে নিন।',
      sampleNote: 'এটি নমুনা ডিজাইনের মূল্য তালিকা।',
    },
    trainersPage: {
      kicker: 'ট্রেইনার টিম',
      title: 'আমাদের ৪ জন ট্রেইনার',
      subtitle: 'প্রতিদিনের ট্রেনিং, কার্ডিও ও ফিটনেস রুটিনে সাহায্য করার জন্য।',
      sampleNote: 'এগুলো কাল্পনিক নাম ও নমুনা প্রোফাইল—কোনো আসল ব্যক্তি নন।',
    },
    contactPage: {
      kicker: 'যোগাযোগ ও জয়েন',
      title: 'জয়েন করতে তথ্য দিন',
      subtitle: 'ফর্মটি পূরণ করুন অথবা সাপ্তাহিক ক্লাসের সময়সূচি দেখে নিন।',
      sampleNotice: 'নমুনা ফর্ম—কোনো আসল তথ্য পাঠানো হয় না।',
      nameLabel: 'আপনার নাম',
      namePlaceholder: 'পুরো নাম লিখুন',
      phoneLabel: 'মোবাইল নম্বর',
      phonePlaceholder: '01XXXXXXXXX',
      planLabel: 'পছন্দের প্ল্যান',
      submitLabel: 'নমুনা রিকোয়েস্ট পাঠান',
      errors: {
        name: 'দয়া করে আপনার নাম লিখুন।',
        phone: 'সঠিক মোবাইল নম্বর লিখুন।',
      },
      successTitle: 'নমুনা রিকোয়েস্ট সম্পন্ন হয়েছে',
      successBody:
        'এটি শুধু একটি নমুনা ওয়েবসাইট। কোনো আসল মেম্বারশিপ তৈরি হয়নি এবং কোনো তথ্য পাঠানো হয়নি।',
      successDisclaimer: 'Demo only, nothing was sent',
      tryAgain: 'আবার চেষ্টা করুন',
      timetableHeading: 'সাপ্তাহিক ক্লাসের সময়সূচি',
      dayCol: 'দিন',
      morningCol: 'সকাল',
      eveningCol: 'সন্ধ্যা',
      nightCol: 'রাত',
      hoursHeading: 'খোলার সময়',
      hoursLines: [
        'শনি থেকে বৃহস্পতিবার: সকাল ৬:৩০ – রাত ১০:৩০',
        'শুক্রবার: সকাল ৮:০০ – রাত ৯:০০',
      ],
      whatsappLabel: 'হোয়াটসঅ্যাপ',
      whatsappTitle: 'হোয়াটসঅ্যাপে জিজ্ঞাসা করুন',
      whatsappPrefill: 'হাই জাইরাসফট, আমি জিমের নমুনা ওয়েবসাইটটি দেখেছি।',
    },
    footer: {
      tagline: 'সহজ রুটিন আর নিয়মিত ট্রেনিংয়ের জন্য আধুনিক জিম নমুনা ডিজাইন।',
      sampleNotice:
        'দম ফিটনেস একটি কাল্পনিক নমুনা জিম। কোনো আসল ঠিকানা বা ব্র্যান্ড নয়।',
      rights: 'দম ফিটনেস · নমুনা ডিজাইন',
    },
  },

  en: {
    topBarLabel: 'নমুনা ডিজাইন | Sample design by Zairasoft',
    backToZairasoft: 'Back to Zairasoft',
    nav: {
      home: 'Home',
      plans: 'Plans',
      trainers: 'Trainers',
      contact: 'Contact',
    },
    joinNow: 'Join Now',
    hero: {
      kicker: 'Strength · Routine · Consistency',
      title: 'Build your strength with a simple routine',
      subtitle:
        'Clean equipment, approachable trainers, and a calm atmosphere built for both beginners and regulars.',
      primaryCta: 'Join Now',
      secondaryCta: 'View Plans',
      note: 'Plans start at ৳1,500/month · Sample gym website',
    },
    whyUs: {
      kicker: 'Why choose us',
      title: 'Easy to start, easier to stick with',
      items: [
        {
          num: '01',
          title: 'Beginner friendly',
          body: 'No guesswork—trainers walk you through every machine on day one.',
        },
        {
          num: '02',
          title: 'Clean, organized floor',
          body: 'Well-kept weights, cardio gear, and plenty of breathing room.',
        },
        {
          num: '03',
          title: 'Morning to night hours',
          body: 'Flexible slots before work, after study, or later in the evening.',
        },
        {
          num: '04',
          title: 'Simple Taka pricing',
          body: 'Three straightforward plans with no confusing hidden add-ons.',
        },
      ],
    },
    classes: {
      kicker: 'Class types',
      title: 'Train the way you like',
      subtitle: 'Pick a session style that matches your pace and schedule.',
    },
    plansPreview: {
      kicker: 'Membership plans',
      title: 'Three clear ways to join',
      subtitle: 'Pick the plan that fits your routine.',
      popularLabel: 'Most Popular',
      choosePlan: 'Choose Plan',
      seeAllPlans: 'Compare all plans',
    },
    trainersPreview: {
      kicker: 'Our trainers',
      title: 'Guides on the gym floor',
      subtitle: 'Fictional sample trainer profiles.',
      meetAll: 'Meet all trainers',
    },
    ctaBanner: {
      title: 'Ready to start your first week?',
      body: 'Fill out the quick sample join form and pick your plan.',
      button: 'Go to Join Form',
    },
    plansPage: {
      kicker: 'Memberships',
      title: 'Simple plans in Taka',
      subtitle: 'Choose Monthly, Quarterly, or Yearly access.',
      sampleNote: 'Sample pricing shown for demonstration only.',
    },
    trainersPage: {
      kicker: 'Trainer team',
      title: 'Meet our 4 trainers',
      subtitle: 'Focused on safe form, daily stamina, and steady habits.',
      sampleNote: 'Fictional names and sample profiles — not real people.',
    },
    contactPage: {
      kicker: 'Join & contact',
      title: 'Start your membership',
      subtitle: 'Send a quick demo join request or check our weekly schedule.',
      sampleNotice: 'Demo only, nothing was sent. No real signup happens here.',
      nameLabel: 'Full name',
      namePlaceholder: 'Enter your name',
      phoneLabel: 'Phone number',
      phonePlaceholder: '01XXXXXXXXX',
      planLabel: 'Choose plan',
      submitLabel: 'Submit Demo Request',
      errors: {
        name: 'Please enter your name.',
        phone: 'Please enter a valid phone number.',
      },
      successTitle: 'Demo request received',
      successBody:
        'This is a sample design only. No real membership was created and nothing was sent.',
      successDisclaimer: 'Demo only, nothing was sent',
      tryAgain: 'Try Again',
      timetableHeading: 'Weekly class timetable',
      dayCol: 'Day',
      morningCol: 'Morning',
      eveningCol: 'Evening',
      nightCol: 'Night',
      hoursHeading: 'Opening hours',
      hoursLines: [
        'Saturday – Thursday: 6:30 AM – 10:30 PM',
        'Friday: 8:00 AM – 9:00 PM',
      ],
      whatsappLabel: 'WhatsApp',
      whatsappTitle: 'Message on WhatsApp',
      whatsappPrefill: 'Hi Zairasoft, I saw your gym sample website.',
    },
    footer: {
      tagline: 'Sample modern gym design focused on simple routines and steady training.',
      sampleNotice:
        'Dom Fitness is a fictional sample gym by Zairasoft. Not a real brand or location.',
      rights: 'Dom Fitness · Sample Design',
    },
  },
};

export function formatGymTaka(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString('en-US');
  if (lang === 'bn') {
    const banglaDigits = '০১২৩৪৫৬৭৮৯';
    return `৳${formatted.replace(/\d/g, (d) => banglaDigits[Number(d)])}`;
  }
  return `৳${formatted}`;
}
