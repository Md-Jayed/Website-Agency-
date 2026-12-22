/**
 * Centralized bilingual content for the Alo Pathshala coaching center demo.
 * Fictional academy, teachers, courses, and sample numbers only — zero addresses or backend.
 */

import type { Language } from '../../data/siteContent';

export interface CoachingCourse {
  id: string;
  code: string;
  title: Record<Language, string>;
  shortDesc: Record<Language, string>;
  duration: Record<Language, string>;
  schedule: Record<Language, string>;
  fee: number;
  feeNote: Record<Language, string>;
  accent: string;
}

export interface CoachingTeacher {
  id: string;
  name: Record<Language, string>;
  subject: Record<Language, string>;
  experience: Record<Language, string>;
  initials: string;
  tint: string;
}

export const COACHING_BRAND = {
  name: { en: 'Alo Pathshala', bn: 'আলো পাঠশালা' },
};

export const COACHING_COURSES: CoachingCourse[] = [
  {
    id: 'ssc',
    code: '01',
    title: { en: 'SSC Batch', bn: 'এসএসসি (SSC) ব্যাচ' },
    shortDesc: {
      en: 'Concept-focused lessons, weekly model tests, and easy revision sheets for Class 9–10.',
      bn: 'নবম-দশম শ্রেণির জন্য সহজ ক্লাস, সাপ্তাহিক মডেল টেস্ট ও গুছানো নোট।',
    },
    duration: { en: '10 months', bn: '১০ মাস' },
    schedule: { en: 'Sat, Mon, Wed · 4:00 PM', bn: 'শনি, সোম, বুধ · বিকাল ৪টা' },
    fee: 2500,
    feeNote: { en: 'per month', bn: 'প্রতি মাসে' },
    accent: '#1B5E3C',
  },
  {
    id: 'hsc',
    code: '02',
    title: { en: 'HSC Batch', bn: 'এইচএসসি (HSC) ব্যাচ' },
    shortDesc: {
      en: 'Clear chapter-by-chapter classes with problem-solving sessions for Science and Arts.',
      bn: 'অধ্যায়ভিত্তিক সহজ ক্লাস ও নিয়মিত সমাধান সেশন (বিজ্ঞান ও মানবিক)।',
    },
    duration: { en: '12 months', bn: '১২ মাস' },
    schedule: { en: 'Sun, Tue, Thu · 5:00 PM', bn: 'রবি, মঙ্গল, বৃহঃ · বিকাল ৫টা' },
    fee: 3000,
    feeNote: { en: 'per month', bn: 'প্রতি মাসে' },
    accent: '#14532D',
  },
  {
    id: 'spoken-english',
    code: '03',
    title: { en: 'English Spoken', bn: 'ইংলিশ স্পোকেন' },
    shortDesc: {
      en: 'Friendly everyday speaking practice to build confidence in conversation and interviews.',
      bn: 'প্রতিদিনের কথোপকথন ও ইন্টারভিউয়ের জন্য আত্মবিশ্বাস বাড়াতে সহজ অনুশীলন।',
    },
    duration: { en: '3 months', bn: '৩ মাস' },
    schedule: { en: 'Fri & Sat · 10:00 AM', bn: 'শুক্র ও শনি · সকাল ১০টা' },
    fee: 4500,
    feeNote: { en: 'full course', bn: 'সম্পূর্ণ কোর্স' },
    accent: '#B45309',
  },
  {
    id: 'admission-prep',
    code: '04',
    title: { en: 'Admission Test Prep', bn: 'ভর্তি পরীক্ষা প্রস্তুতি' },
    shortDesc: {
      en: 'Structured MCQ practice, time management tips, and full mock exams.',
      bn: 'পরিকল্পিত এমসিকিউ অনুশীলন, সময় ব্যবস্থাপনা ও নিয়মিত মক টেস্ট।',
    },
    duration: { en: '4 months', bn: '৪ মাস' },
    schedule: { en: 'Sun – Thu · 3:00 PM', bn: 'রবি – বৃহঃ · দুপুর ৩টা' },
    fee: 8500,
    feeNote: { en: 'full course', bn: 'সম্পূর্ণ কোর্স' },
    accent: '#166534',
  },
  {
    id: 'ielts',
    code: '05',
    title: { en: 'IELTS Preparation', bn: 'আইইএলটিএস (IELTS)' },
    shortDesc: {
      en: 'Balanced practice across Reading, Writing, Listening, and Speaking modules.',
      bn: 'রিডিং, রাইটিং, লিসেনিং ও স্পিকিং—চারটি অংশের সহজ ও গোছানো অনুশীলন।',
    },
    duration: { en: '3 months', bn: '৩ মাস' },
    schedule: { en: 'Mon, Wed, Fri · 6:00 PM', bn: 'সোম, বুধ, শুক্র · সন্ধ্যা ৬টা' },
    fee: 9500,
    feeNote: { en: 'full course', bn: 'সম্পূর্ণ কোর্স' },
    accent: '#15803D',
  },
  {
    id: 'computer-basics',
    code: '06',
    title: { en: 'Computer Basics', bn: 'কম্পিউটার বেসিকস' },
    shortDesc: {
      en: 'Hands-on training in typing, Office documents, spreadsheets, and safe internet use.',
      bn: 'টাইপিং, ডকুমেন্ট, স্প্রেডশিট আর নিরাপদ ইন্টারনেট ব্যবহারের হাতে-কলমে শিক্ষা।',
    },
    duration: { en: '2 months', bn: '২ মাস' },
    schedule: { en: 'Tue & Thu · 4:30 PM', bn: 'মঙ্গল ও বৃহঃ · বিকাল ৪:৩০' },
    fee: 3500,
    feeNote: { en: 'full course', bn: 'সম্পূর্ণ কোর্স' },
    accent: '#A16207',
  },
];

export const COACHING_TEACHERS: CoachingTeacher[] = [
  {
    id: 't1',
    name: { en: 'Kamrul Hasan', bn: 'কামরুল হাসান' },
    subject: { en: 'Mathematics', bn: 'গণিত' },
    experience: { en: '8 years experience (sample)', bn: '৮ বছরের অভিজ্ঞতা (নমুনা)' },
    initials: 'KH',
    tint: '#1B5E3C',
  },
  {
    id: 't2',
    name: { en: 'Nusrat Jahan', bn: 'নুসরাত জাহান' },
    subject: { en: 'English & Spoken', bn: 'ইংরেজি ও স্পোকেন' },
    experience: { en: '6 years experience (sample)', bn: '৬ বছরের অভিজ্ঞতা (নমুনা)' },
    initials: 'NJ',
    tint: '#B45309',
  },
  {
    id: 't3',
    name: { en: 'Sajib Ahmed', bn: 'সজীব আহমেদ' },
    subject: { en: 'Physics', bn: 'পদার্থবিজ্ঞান' },
    experience: { en: '7 years experience (sample)', bn: '৭ বছরের অভিজ্ঞতা (নমুনা)' },
    initials: 'SA',
    tint: '#14532D',
  },
  {
    id: 't4',
    name: { en: 'Tanjila Akter', bn: 'তানজিলা আক্তার' },
    subject: { en: 'Chemistry', bn: 'রসায়ন' },
    experience: { en: '5 years experience (sample)', bn: '৫ বছরের অভিজ্ঞতা (নমুনা)' },
    initials: 'TA',
    tint: '#166534',
  },
  {
    id: 't5',
    name: { en: 'Mahfuz Rahman', bn: 'মাহফুজ রহমান' },
    subject: { en: 'IELTS & Writing', bn: 'আইইএলটিএস ও রাইটিং' },
    experience: { en: '6 years experience (sample)', bn: '৬ বছরের অভিজ্ঞতা (নমুনা)' },
    initials: 'MR',
    tint: '#A16207',
  },
  {
    id: 't6',
    name: { en: 'Rina Chowdhury', bn: 'রিনা চৌধুরী' },
    subject: { en: 'Computer Basics & ICT', bn: 'কম্পিউটার ও আইসিটি' },
    experience: { en: '4 years experience (sample)', bn: '৪ বছরের অভিজ্ঞতা (নমুনা)' },
    initials: 'RC',
    tint: '#15803D',
  },
];

export const COACHING_COPY: Record<
  Language,
  {
    topBarLabel: string;
    backToZairasoft: string;
    nav: { home: string; courses: string; teachers: string; admission: string };
    applyBtn: string;
    hero: {
      kicker: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      note: string;
    };
    coursesPreview: {
      kicker: string;
      title: string;
      subtitle: string;
      seeAll: string;
    };
    whyUs: {
      kicker: string;
      title: string;
      items: Array<{ num: string; title: string; body: string }>;
    };
    results: {
      kicker: string;
      title: string;
      sampleTag: string;
      subtitle: string;
      stats: Array<{ value: string; label: string }>;
    };
    homeCta: {
      title: string;
      body: string;
      button: string;
    };
    coursesPage: {
      kicker: string;
      title: string;
      subtitle: string;
      durationLabel: string;
      scheduleLabel: string;
      feeLabel: string;
      applyCta: string;
      sampleNote: string;
    };
    teachersPage: {
      kicker: string;
      title: string;
      subtitle: string;
      sampleNote: string;
    };
    admissionPage: {
      kicker: string;
      title: string;
      subtitle: string;
      sampleBanner: string;
      studentNameLabel: string;
      studentNamePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      courseLabel: string;
      levelLabel: string;
      levels: string[];
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      errors: { name: string; phone: string };
      successTitle: string;
      successBody: string;
      successDisclaimer: string;
      tryAgain: string;
      stepsTitle: string;
      steps: Array<{ num: string; title: string; body: string }>;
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
      courses: 'কোর্সসমূহ',
      teachers: 'শিক্ষকবৃন্দ',
      admission: 'ভর্তি',
    },
    applyBtn: 'ভর্তির আবেদন',
    hero: {
      kicker: 'সহজ পাঠ · নিয়মিত পরীক্ষা · যত্নশীল গাইডেন্স',
      title: 'ভিত্তি হোক শক্ত, পড়াশোনা হোক আনন্দের',
      subtitle:
        'এসএসসি, এইচএসসি থেকে শুরু করে স্পোকেন ইংলিশ, ভর্তি পরীক্ষা, আইইএলটিএস ও কম্পিউটার বেসিকস—সব কোর্স এক জায়গায় পরিষ্কার সময়সূচিসহ।',
      primaryCta: 'ভর্তির আবেদন করুন',
      secondaryCta: 'কোর্সগুলো দেখুন',
      note: 'নমুনা কোচিং সেন্টার ওয়েবসাইট · কোনো আসল প্রতিষ্ঠান বা ঠিকানা নয়',
    },
    coursesPreview: {
      kicker: 'আমাদের কোর্স',
      title: '৬টি জনপ্রিয় ও দরকারি কোর্স',
      subtitle: 'সময়কাল, রুটিন ও নমুনা ফি স্পষ্টভাবে দেওয়া আছে।',
      seeAll: 'সব কোর্সের বিস্তারিত',
    },
    whyUs: {
      kicker: 'কেন আমাদের বেছে নেবেন',
      title: 'সহজ ভাষায় শেখা, নিয়মিত চর্চা',
      items: [
        {
          num: '০১',
          title: 'ছোট ব্যাচ সাইজ',
          body: 'প্রতিটি ক্লাসে সবার প্রশ্ন শোনার ও বোঝার যথেষ্ট সুযোগ থাকে।',
        },
        {
          num: '০২',
          title: 'সাপ্তাহিক মডেল টেস্ট',
          body: 'নিয়মিত পরীক্ষার মাধ্যমে প্রস্তুতির দুর্বল জায়গাগুলো দ্রুত ঠিক করা হয়।',
        },
        {
          num: '০৩',
          title: 'গুছানো শিট ও নোট',
          body: 'সহজ বাংলা ও ইংরেজিতে তৈরি রিভিশন নোট পড়াকে অনেক সহজ করে।',
        },
        {
          num: '০৪',
          title: 'স্পষ্ট ফি ও সময়সূচি',
          body: 'ভর্তি হওয়ার আগেই প্রতিটি কোর্সের সময় ও ফি পরিষ্কারভাবে জানা যায়।',
        },
      ],
    },
    results: {
      kicker: 'ফলাফলের নমুনা',
      title: 'এক নজরে নমুনা সংখ্যা',
      sampleTag: 'Sample numbers · নমুনা সংখ্যা',
      subtitle: 'এখানে দেখানো সব সংখ্যা শুধু ডিজাইন দেখানোর জন্য কাল্পনিক নমুনা।',
      stats: [
        { value: '১,২০০+', label: 'মোট শিক্ষার্থী (নমুনা)' },
        { value: '৯৪%', label: 'উপস্থিতি হার (নমুনা)' },
        { value: '১৮+', label: 'নিয়মিত ব্যাচ (নমুনা)' },
        { value: '৬টি', label: 'মূল কোর্স বিভাগ' },
      ],
    },
    homeCta: {
      title: 'নতুন ব্যাচে ভর্তি হতে চান?',
      body: 'অনলাইনে ছোট নমুনা ফর্মটি পূরণ করে ভর্তির প্রক্রিয়াটি দেখে নিন।',
      button: 'ভর্তির ফর্ম খুলুন',
    },
    coursesPage: {
      kicker: 'কোর্স তালিকা',
      title: 'আমাদের ৬টি কোর্স',
      subtitle: 'সময়কাল, সাপ্তাহিক রুটিন ও ফি টাকায় দেখে পছন্দের কোর্স বেছে নিন।',
      durationLabel: 'সময়কাল',
      scheduleLabel: 'সময়সূচি',
      feeLabel: 'নমুনা ফি',
      applyCta: 'আবেদন করুন',
      sampleNote: 'এখানে দেখানো সময়সূচি ও ফি সম্পূর্ণ কাল্পনিক নমুনা।',
    },
    teachersPage: {
      kicker: 'আমাদের শিক্ষকবৃন্দ',
      title: '৬ জন নমুনা শিক্ষক',
      subtitle: 'বিষয় ও অভিজ্ঞতা অনুযায়ী শিক্ষকদের তালিকা।',
      sampleNote: 'সবগুলো নাম ও অভিজ্ঞতা কাল্পনিক নমুনা—কোনো আসল ব্যক্তি নন।',
    },
    admissionPage: {
      kicker: 'ভর্তির আবেদন',
      title: 'নমুনা ভর্তি ফর্ম',
      subtitle: 'পছন্দের কোর্স ও শ্রেণি নির্বাচন করে নিচের ফর্মটি পূরণ করুন।',
      sampleBanner:
        'নমুনা ফর্ম: এটি শুধু ডিজাইন দেখানোর জন্য, কোনো তথ্য পাঠানো হবে না বা ভর্তি হবে না।',
      studentNameLabel: 'শিক্ষার্থীর নাম',
      studentNamePlaceholder: 'পুরো নাম লিখুন',
      phoneLabel: 'মোবাইল নম্বর',
      phonePlaceholder: '01XXXXXXXXX',
      courseLabel: 'কোর্স বেছে নিন',
      levelLabel: 'শ্রেণি / লেভেল',
      levels: [
        'নবম / দশম শ্রেণি (SSC)',
        'একাদশ / দ্বাদশ শ্রেণি (HSC)',
        'বিশ্ববিদ্যালয় ভর্তি',
        'কলেজ / বিশ্ববিদ্যালয় শিক্ষার্থী',
        'চাকরিপ্রার্থী / অন্যান্য',
      ],
      messageLabel: 'অতিরিক্ত তথ্য (ঐচ্ছিক)',
      messagePlaceholder: 'কোনো প্রশ্ন বা সুবিধাজনক সময় থাকলে লিখুন...',
      submitLabel: 'নমুনা আবেদন পাঠান',
      errors: {
        name: 'দয়া করে শিক্ষার্থীর নাম লিখুন।',
        phone: 'সঠিক মোবাইল নম্বর লিখুন।',
      },
      successTitle: 'নমুনা আবেদন সম্পন্ন হয়েছে',
      successBody:
        'এটি একটি ফ্রন্টএন্ড নমুনা মাত্র। কোনো আসল ভর্তি আবেদন জমা হয়নি বা কোথাও তথ্য পাঠানো হয়নি।',
      successDisclaimer: 'Demo only, nothing was sent',
      tryAgain: 'আরেকটি চেষ্টা করুন',
      stepsTitle: 'ভর্তির ৪টি সহজ ধাপ',
      steps: [
        {
          num: '১',
          title: 'কোর্স নির্বাচন',
          body: 'কোর্স পেজ থেকে সময় ও ফি দেখে পছন্দের ব্যাচ বেছে নিন।',
        },
        {
          num: '২',
          title: 'অনলাইন ফর্ম পূরণ',
          body: 'শিক্ষার্থীর নাম, নম্বর ও শ্রেণি দিয়ে ফর্মটি জমা দিন।',
        },
        {
          num: '৩',
          title: 'ব্যাচ সময় নিশ্চিত',
          body: 'সপ্তাহের কোন দিন ক্লাস করবেন তা ফোনে বা সরাসরি ঠিক করে নিন।',
        },
        {
          num: '৪',
          title: 'ক্লাস শুরু',
          body: 'প্রথম ক্লাসে এসে রুটিন ও পড়ার নোট সংগ্রহ করুন।',
        },
      ],
    },
    footer: {
      tagline: 'ছাত্রছাত্রী ও অভিভাবকদের জন্য পরিষ্কার ও বন্ধুত্বপূর্ণ নমুনা কোচিং ওয়েবসাইট।',
      sampleNotice: 'আলো পাঠশালা একটি কাল্পনিক নমুনা ডিজাইন। কোনো আসল ঠিকানা বা প্রতিষ্ঠান নয়।',
      rights: 'আলো পাঠশালা · নমুনা ডিজাইন',
    },
  },

  en: {
    topBarLabel: 'নমুনা ডিজাইন | Sample design by Zairasoft',
    backToZairasoft: 'Back to Zairasoft',
    nav: {
      home: 'Home',
      courses: 'Courses',
      teachers: 'Teachers',
      admission: 'Admission',
    },
    applyBtn: 'Apply for Admission',
    hero: {
      kicker: 'Clear lessons · Weekly tests · Friendly guidance',
      title: 'Build strong foundations with calm, organized learning',
      subtitle:
        'From SSC and HSC batches to Spoken English, Admission Test Prep, IELTS, and Computer Basics—everything clearly scheduled in one place.',
      primaryCta: 'Apply for Admission',
      secondaryCta: 'View Courses',
      note: 'Sample coaching center website · Fictional academy, no real address',
    },
    coursesPreview: {
      kicker: 'Our courses',
      title: 'Six clear, practical programs',
      subtitle: 'Duration, class schedule, and sample Taka fees listed upfront.',
      seeAll: 'See all course details',
    },
    whyUs: {
      kicker: 'Why choose us',
      title: 'Simple teaching, steady practice',
      items: [
        {
          num: '01',
          title: 'Small batch sizes',
          body: 'Every student gets time to ask questions and follow comfortably.',
        },
        {
          num: '02',
          title: 'Weekly model tests',
          body: 'Short regular checks highlight weak topics early before final exams.',
        },
        {
          num: '03',
          title: 'Organized study notes',
          body: 'Clear revision sheets make home practice straightforward.',
        },
        {
          num: '04',
          title: 'Upfront fees & schedule',
          body: 'Know exact batch timings and sample fees before applying.',
        },
      ],
    },
    results: {
      kicker: 'Highlights',
      title: 'Quick snapshot at a glance',
      sampleTag: 'Sample numbers',
      subtitle: 'All figures below are fictional sample numbers for demonstration only.',
      stats: [
        { value: '1,200+', label: 'Total students (sample)' },
        { value: '94%', label: 'Attendance rate (sample)' },
        { value: '18+', label: 'Active batches (sample)' },
        { value: '6', label: 'Core course tracks' },
      ],
    },
    homeCta: {
      title: 'Ready to join an upcoming batch?',
      body: 'Preview the quick admission request flow using our sample form.',
      button: 'Open Admission Form',
    },
    coursesPage: {
      kicker: 'Courses',
      title: 'Six core programs',
      subtitle: 'Compare duration, schedules, and sample fees in Taka.',
      durationLabel: 'Duration',
      scheduleLabel: 'Schedule',
      feeLabel: 'Sample fee',
      applyCta: 'Apply',
      sampleNote: 'Schedules and fees shown here are fictional sample placeholders.',
    },
    teachersPage: {
      kicker: 'Our teachers',
      title: 'Meet our 6 fictional teachers',
      subtitle: 'Subject focus and sample teaching experience at a glance.',
      sampleNote: 'All teacher names and experience figures are fictional sample profiles.',
    },
    admissionPage: {
      kicker: 'Admission',
      title: 'Sample admission form',
      subtitle: 'Pick a course and class level to try the demo application flow.',
      sampleBanner:
        'Demo only, nothing was sent. No real admission request will be submitted.',
      studentNameLabel: 'Student name',
      studentNamePlaceholder: 'Enter full name',
      phoneLabel: 'Phone number',
      phonePlaceholder: '01XXXXXXXXX',
      courseLabel: 'Select course',
      levelLabel: 'Class / level',
      levels: [
        'Class 9–10 (SSC)',
        'Class 11–12 (HSC)',
        'University Admission',
        'College / University Student',
        'Job Seeker / Other',
      ],
      messageLabel: 'Message (optional)',
      messagePlaceholder: 'Share preferred batch time or any question...',
      submitLabel: 'Submit Demo Application',
      errors: {
        name: 'Please enter the student name.',
        phone: 'Please enter a valid phone number.',
      },
      successTitle: 'Demo application received',
      successBody:
        'This is a frontend-only sample. No real application was saved or sent.',
      successDisclaimer: 'Demo only, nothing was sent',
      tryAgain: 'Try Again',
      stepsTitle: '4 simple admission steps',
      steps: [
        {
          num: '1',
          title: 'Choose a course',
          body: 'Review durations, schedules, and sample fees on the Courses page.',
        },
        {
          num: '2',
          title: 'Fill the form',
          body: 'Share student name, contact number, course, and class level.',
        },
        {
          num: '3',
          title: 'Confirm batch time',
          body: 'Pick the weekly class slot that matches your school schedule.',
        },
        {
          num: '4',
          title: 'Start learning',
          body: 'Join the first session and collect your organized study notes.',
        },
      ],
    },
    footer: {
      tagline: 'Friendly, modern sample coaching center website designed for clarity.',
      sampleNotice:
        'Alo Pathshala is a fictional sample design by Zairasoft. Not a real institution.',
      rights: 'Alo Pathshala · Sample Design',
    },
  },
};

export function formatCoachingTaka(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString('en-US');
  if (lang === 'bn') {
    const banglaDigits = '০১২৩৪৫৬৭৮৯';
    return `৳${formatted.replace(/\d/g, (d) => banglaDigits[Number(d)])}`;
  }
  return `৳${formatted}`;
}
