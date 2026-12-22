/**
 * Centralized bilingual content for the Swosti Care clinic demo.
 * Fictional clinic & doctors only — zero medical claims, locations, or backend.
 */

import type { Language } from '../../data/siteContent';

export interface ClinicService {
  id: string;
  index: string;
  title: Record<Language, string>;
  shortDesc: Record<Language, string>;
  description: Record<Language, string>;
  sampleFee?: number;
}

export interface ClinicDoctor {
  id: string;
  name: Record<Language, string>;
  specialty: Record<Language, string>;
  visitingDays: Record<Language, string>;
  hours: Record<Language, string>;
  initials: string;
  tint: string;
}

export const CLINIC_BRAND = {
  name: { en: 'Swosti Care', bn: 'স্বস্তি কেয়ার' },
};

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'general',
    index: '01',
    title: { en: 'General Checkup', bn: 'সাধারণ চেকআপ' },
    shortDesc: {
      en: 'Everyday consultations, blood pressure checks, and routine advice.',
      bn: 'দৈনন্দিন পরামর্শ, প্রেসার পরীক্ষা ও সাধারণ স্বাস্থ্য যাচাই।',
    },
    description: {
      en: 'Routine doctor visits for fever, seasonal discomfort, blood pressure monitoring, and general health questions in a calm setting.',
      bn: 'জ্বর, মৌসুমি অসুস্থতা, ব্লাড প্রেসার চেক আর সাধারণ পরামর্শের জন্য শান্ত ও আরামদায়ক পরিবেশে ডাক্তারের সাথে কথা বলার ব্যবস্থা।',
    },
    sampleFee: 500,
  },
  {
    id: 'child',
    index: '02',
    title: { en: 'Child Care', bn: 'শিশু সেবা' },
    shortDesc: {
      en: 'Friendly routine checkups and growth guidance for children.',
      bn: 'শিশুদের নিয়মিত চেকআপ ও যত্ন বিষয়ে সহায়ক পরামর্শ।',
    },
    description: {
      en: 'Patient, gentle consultations for infants and growing kids, including routine growth checks and vaccination scheduling guidance.',
      bn: 'ছোট শিশু ও কিশোরদের নিয়মিত চেকআপ, ওজন-উচ্চতা যাচাই আর টিকার সময়সূচি সম্পর্কে সহজ দিকনির্দেশনা।',
    },
    sampleFee: 600,
  },
  {
    id: 'womens',
    index: '03',
    title: { en: "Women's Health", bn: 'নারী স্বাস্থ্যসেবা' },
    shortDesc: {
      en: 'Private, respectful consultations for everyday women’s care.',
      bn: 'ব্যক্তিগত ও সম্মানজনক পরিবেশে নারীদের স্বাস্থ্য পরামর্শ।',
    },
    description: {
      en: 'Supportive checkups and routine guidance covering everyday wellness, maternal check-in planning, and follow-up visits.',
      bn: 'নিত্যদিনের স্বাস্থ্য যত্ন, নিয়মিত চেকআপ আর ফলো-আপ পরামর্শের জন্য গোপনীয় ও বন্ধুত্বপূর্ণ সেবার ব্যবস্থা।',
    },
    sampleFee: 700,
  },
  {
    id: 'diagnostics',
    index: '04',
    title: { en: 'Diagnostics', bn: 'প্যাথলজি ও টেস্ট' },
    shortDesc: {
      en: 'Basic lab tests and clear printed or digital reports.',
      bn: 'প্রয়োজনীয় ল্যাব টেস্ট ও সহজে পড়ার মতো রিপোর্ট।',
    },
    description: {
      en: 'Standard blood, sugar, and routine screening tests handled cleanly with timely report delivery for your doctor to review.',
      bn: 'সাধারণ রক্ত, সুগার ও রুটিন পরীক্ষা পরিষ্কারভাবে করা হয় এবং সময়মতো রিপোর্ট বুঝিয়ে দেওয়া হয়।',
    },
    sampleFee: 400,
  },
  {
    id: 'dental',
    index: '05',
    title: { en: 'Dental Care', bn: 'দাঁতের যত্ন' },
    shortDesc: {
      en: 'Routine dental checkups, cleaning, and basic care advice.',
      bn: 'দাঁতের নিয়মিত চেকআপ, ক্লিনিং ও সাধারণ যত্নের পরামর্শ।',
    },
    description: {
      en: 'Gentle oral exams, scaling, and practical advice for keeping teeth and gums clean and comfortable.',
      bn: 'দাঁত ও মাড়ির সাধারণ পরীক্ষা, ক্লিনিং এবং প্রতিদিন দাঁতের যত্ন নেওয়ার সহজ পরামর্শ।',
    },
    sampleFee: 600,
  },
  {
    id: 'emergency',
    index: '06',
    title: { en: 'Emergency Support', bn: 'জরুরি প্রাথমিক সহায়তা' },
    shortDesc: {
      en: 'Quick first-aid assessment and guidance during clinic hours.',
      bn: 'ক্লিনিক খোলা থাকার সময়ে দ্রুত প্রাথমিক সহায়তা ও দিকনির্দেশনা।',
    },
    description: {
      en: 'Prompt initial assessment for minor injuries, sudden discomfort, or urgent questions during our operating hours, with referral guidance when needed.',
      bn: 'হঠাৎ অসুস্থতা বা ছোটখাটো আঘাতে ক্লিনিক চলাকালীন দ্রুত প্রাথমিক মূল্যায়ন এবং প্রয়োজনে পরবর্তী করণীয় সম্পর্কে দিকনির্দেশনা।',
    },
  },
];

export const CLINIC_DOCTORS: ClinicDoctor[] = [
  {
    id: 'dr-mahmud',
    name: { en: 'Dr. Tareq Mahmud', bn: 'ডা. তারেক মাহমুদ' },
    specialty: { en: 'General Medicine', bn: 'মেডিসিন ও সাধারণ চেকআপ' },
    visitingDays: { en: 'Sat, Mon, Wed', bn: 'শনি, সোম, বুধ' },
    hours: { en: '5:00 PM – 9:00 PM', bn: 'বিকাল ৫টা – রাত ৯টা' },
    initials: 'TM',
    tint: '#1463C9',
  },
  {
    id: 'dr-sultana',
    name: { en: 'Dr. Farida Sultana', bn: 'ডা. ফরিদা সুলতানা' },
    specialty: { en: 'Child Care', bn: 'শিশু রোগ ও পরামর্শ' },
    visitingDays: { en: 'Sun, Tue, Thu', bn: 'রবি, মঙ্গল, বৃহঃ' },
    hours: { en: '4:00 PM – 8:00 PM', bn: 'বিকাল ৪টা – রাত ৮টা' },
    initials: 'FS',
    tint: '#0E7490',
  },
  {
    id: 'dr-rahman',
    name: { en: 'Dr. Samira Rahman', bn: 'ডা. সামিরা রহমান' },
    specialty: { en: "Women's Health", bn: 'নারী স্বাস্থ্যসেবা' },
    visitingDays: { en: 'Sat – Thu', bn: 'শনি – বৃহঃ' },
    hours: { en: '10:00 AM – 1:30 PM', bn: 'সকাল ১০টা – দুপুর ১:৩০' },
    initials: 'SR',
    tint: '#2563EB',
  },
  {
    id: 'dr-karim',
    name: { en: 'Dr. Imran Karim', bn: 'ডা. ইমরান করিম' },
    specialty: { en: 'Dental Care', bn: 'দাঁতের যত্ন ও পরামর্শ' },
    visitingDays: { en: 'Sun, Tue, Fri', bn: 'রবি, মঙ্গল, শুক্র' },
    hours: { en: '5:30 PM – 9:00 PM', bn: 'বিকাল ৫:৩০ – রাত ৯টা' },
    initials: 'IK',
    tint: '#1D4ED8',
  },
];

export const CLINIC_COPY: Record<
  Language,
  {
    topBarLabel: string;
    backToZairasoft: string;
    nav: { home: string; services: string; doctors: string; appointment: string };
    bookBtn: string;
    hero: {
      kicker: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      note: string;
    };
    servicesSummary: {
      kicker: string;
      title: string;
      subtitle: string;
      seeAll: string;
    };
    trust: {
      kicker: string;
      title: string;
      items: Array<{ num: string; title: string; body: string }>;
    };
    doctorsHighlight: {
      kicker: string;
      title: string;
      subtitle: string;
      seeAll: string;
      bookShort: string;
    };
    hours: {
      kicker: string;
      title: string;
      rows: Array<{ label: string; time: string }>;
      cta: string;
    };
    servicesPage: {
      kicker: string;
      title: string;
      subtitle: string;
      feeLabel: string;
      sampleNote: string;
      bookService: string;
    };
    doctorsPage: {
      kicker: string;
      title: string;
      subtitle: string;
      daysLabel: string;
      timeLabel: string;
      sampleNote: string;
      bookCta: string;
    };
    appointmentPage: {
      kicker: string;
      title: string;
      subtitle: string;
      sampleBanner: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      doctorLabel: string;
      dayLabel: string;
      days: string[];
      noteLabel: string;
      notePlaceholder: string;
      submitLabel: string;
      errors: { name: string; phone: string };
      successTitle: string;
      successBody: string;
      successDisclaimer: string;
      doctorSummary: string;
      daySummary: string;
      tryAgain: string;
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
      doctors: 'ডাক্তার',
      appointment: 'অ্যাপয়েন্টমেন্ট',
    },
    bookBtn: 'অ্যাপয়েন্টমেন্ট নিন',
    hero: {
      kicker: 'পরিষ্কার · আন্তরিক · সহজ সেবা',
      title: 'আপনার পরিবারের যত্নে সহজ ও নির্ভরযোগ্য ক্লিনিক',
      subtitle:
        'সাধারণ চেকআপ থেকে শুরু করে শিশু, নারী ও দাঁতের যত্ন—শান্ত পরিবেশে ডাক্তারের সাথে কথা বলুন আর সহজেই অ্যাপয়েন্টমেন্ট নিন।',
      primaryCta: 'অ্যাপয়েন্টমেন্ট বুক করুন',
      secondaryCta: 'আমাদের সেবাসমূহ দেখুন',
      note: 'নমুনা ক্লিনিক ওয়েবসাইট · কোনো চিকিৎসা প্রতিশ্রুতি বা আসল সেবা নয়',
    },
    servicesSummary: {
      kicker: 'আমাদের সেবা',
      title: 'যে সেবাগুলো পাওয়া যাবে',
      subtitle: 'প্রতিদিনের প্রয়োজনীয় ৬টি স্বাস্থ্যসেবা সহজ ভাষায় সাজানো।',
      seeAll: 'সব সেবার বিস্তারিত',
    },
    trust: {
      kicker: 'কেন রোগীরা ভরসা করেন',
      title: 'সহজ কথায়, যত্নসহকারে সেবা',
      items: [
        {
          num: '০১',
          title: 'মনোযোগ দিয়ে শোনা',
          body: 'তাড়াহুড়ো না করে প্রতিটি কথা শুনে সহজভাবে পরামর্শ দেওয়ার চেষ্টা করা হয়।',
        },
        {
          num: '০২',
          title: 'পরিষ্কার ও শান্ত পরিবেশ',
          body: 'বয়স্ক ও শিশুদের বসার জন্য পরিষ্কার ও আরামদায়ক অপেক্ষাগার।',
        },
        {
          num: '০৩',
          title: 'সহজ সিরিয়াল ব্যবস্থা',
          body: 'অনলাইন ফর্ম থেকে আগে থেকেই পছন্দের দিন ও ডাক্তার বেছে নেওয়া যায়।',
        },
        {
          num: '০৪',
          title: 'স্পষ্ট ফি ও তথ্য',
          body: 'ভিজিট ফি ও পরীক্ষার খরচ আগেই পরিষ্কারভাবে জানিয়ে দেওয়া হয়।',
        },
      ],
    },
    doctorsHighlight: {
      kicker: 'ডাক্তারবৃন্দ',
      title: 'আমাদের নমুনা ডাক্তার তালিকা',
      subtitle: 'কাল্পনিক নাম ও নমুনা প্রোফাইল—আসল ব্যক্তি নন।',
      seeAll: 'সব ডাক্তার দেখুন',
      bookShort: 'বুক করুন',
    },
    hours: {
      kicker: 'ক্লিনিকের সময়সূচি',
      title: 'সপ্তাহজুড়ে খোলার সময়',
      rows: [
        { label: 'শনি – বৃহস্পতিবার', time: 'সকাল ৯:০০ – রাত ৯:৩০' },
        { label: 'শুক্রবার', time: 'সকাল ১০:০০ – রাত ৮:০০' },
        { label: 'ল্যাব রিপোর্ট সংগ্রহ', time: 'দুপুর ১২:০০ – রাত ৮:৩০' },
      ],
      cta: 'অ্যাপয়েন্টমেন্ট নিন',
    },
    servicesPage: {
      kicker: 'সেবাসমূহ',
      title: 'আমাদের ৬টি স্বাস্থ্যসেবা',
      subtitle: 'সাধারণ পরামর্শ, পরীক্ষা ও প্রাথমিক সহায়তা সম্পর্কে সহজ তথ্য।',
      feeLabel: 'নমুনা ফি',
      sampleNote:
        'এটি একটি নমুনা তালিকা। কোনো আসল চিকিৎসা প্রতিশ্রুতি বা আরোগ্যের দাবি করা হয়নি।',
      bookService: 'অ্যাপয়েন্টমেন্ট নিন',
    },
    doctorsPage: {
      kicker: 'ডাক্তার তালিকা',
      title: 'আমাদের ৪ জন ডাক্তার',
      subtitle: 'বিভাগ ও বসার দিন দেখে পছন্দের ডাক্তারের জন্য অ্যাপয়েন্টমেন্ট নিন।',
      daysLabel: 'বসার দিন',
      timeLabel: 'সময়',
      sampleNote: 'এগুলো সম্পূর্ণ কাল্পনিক নাম ও নমুনা প্রোফাইল।',
      bookCta: 'বুক করুন',
    },
    appointmentPage: {
      kicker: 'অ্যাপয়েন্টমেন্ট',
      title: 'অ্যাপয়েন্টমেন্টের অনুরোধ পাঠান',
      subtitle: 'পছন্দের ডাক্তার ও দিন বেছে নিয়ে নিচের ছোট ফর্মটি পূরণ করুন।',
      sampleBanner:
        'নমুনা ফর্ম: এটি শুধু ডিজাইন দেখার জন্য, কোনো আসল অ্যাপয়েন্টমেন্ট বুক হবে না বা তথ্য পাঠানো হবে না।',
      nameLabel: 'রোগীর নাম',
      namePlaceholder: 'পুরো নাম লিখুন',
      phoneLabel: 'মোবাইল নম্বর',
      phonePlaceholder: '01XXXXXXXXX',
      doctorLabel: 'ডাক্তার বেছে নিন',
      dayLabel: 'পছন্দের দিন',
      days: ['শনিবার', 'রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার'],
      noteLabel: 'সংক্ষিপ্ত নোট (ঐচ্ছিক)',
      notePlaceholder: 'কোনো সাধারণ তথ্য থাকলে সংক্ষেপে লিখুন...',
      submitLabel: 'অনুরোধ পাঠান',
      errors: {
        name: 'দয়া করে রোগীর নাম লিখুন।',
        phone: 'সঠিক মোবাইল নম্বর লিখুন।',
      },
      successTitle: 'নমুনা অনুরোধ সম্পন্ন হয়েছে',
      successBody:
        'এটি শুধু একটি নমুনা ডিজাইন। কোনো আসল সিরিয়াল তৈরি হয়নি এবং কোথাও কোনো তথ্য পাঠানো হয়নি।',
      successDisclaimer: 'Demo only, nothing was sent',
      doctorSummary: 'নির্বাচিত ডাক্তার',
      daySummary: 'পছন্দের দিন',
      tryAgain: 'আরেকটি চেষ্টা করুন',
    },
    footer: {
      tagline: 'সহজ অ্যাপয়েন্টমেন্ট ও পরিষ্কার তথ্যের জন্য নমুনা ক্লিনিক ওয়েবসাইট।',
      sampleNotice:
        'স্বস্তি কেয়ার একটি কাল্পনিক নমুনা ক্লিনিক। কোনো আসল ঠিকানা বা সেবা নয়।',
      rights: 'স্বস্তি কেয়ার · নমুনা ডিজাইন',
    },
  },

  en: {
    topBarLabel: 'নমুনা ডিজাইন | Sample design by Zairasoft',
    backToZairasoft: 'Back to Zairasoft',
    nav: {
      home: 'Home',
      services: 'Services',
      doctors: 'Doctors',
      appointment: 'Appointment',
    },
    bookBtn: 'Book Appointment',
    hero: {
      kicker: 'Calm · Clear · Friendly care',
      title: 'A clean, calm clinic website built for patient trust',
      subtitle:
        'From general checkups to child, women’s, and dental care—help visitors read visiting days clearly and request an appointment in seconds.',
      primaryCta: 'Book Appointment',
      secondaryCta: 'Explore Services',
      note: 'Sample clinic website · No real medical services or promises',
    },
    servicesSummary: {
      kicker: 'Services',
      title: 'Care categories at a glance',
      subtitle: 'Six everyday services explained in simple, friendly language.',
      seeAll: 'See all services',
    },
    trust: {
      kicker: 'Why patients trust us',
      title: 'Clear communication, calm visits',
      items: [
        {
          num: '01',
          title: 'Unrushed listening',
          body: 'Consultations focus on hearing concerns clearly and explaining next steps plainly.',
        },
        {
          num: '02',
          title: 'Clean, calm spaces',
          body: 'Comfortable waiting rooms suited for families, seniors, and children.',
        },
        {
          num: '03',
          title: 'Easy booking requests',
          body: 'Patients can pick a doctor and preferred day without long phone queues.',
        },
        {
          num: '04',
          title: 'Upfront fees',
          body: 'Clear sample consultation fees shared openly before a visit.',
        },
      ],
    },
    doctorsHighlight: {
      kicker: 'Doctors',
      title: 'Sample doctor profiles',
      subtitle: 'Fictional names and schedules for demonstration only.',
      seeAll: 'View all doctors',
      bookShort: 'Book',
    },
    hours: {
      kicker: 'Working hours',
      title: 'Open across the week',
      rows: [
        { label: 'Saturday – Thursday', time: '9:00 AM – 9:30 PM' },
        { label: 'Friday', time: '10:00 AM – 8:00 PM' },
        { label: 'Lab report collection', time: '12:00 PM – 8:30 PM' },
      ],
      cta: 'Request Appointment',
    },
    servicesPage: {
      kicker: 'All services',
      title: 'Six core clinic services',
      subtitle: 'Simple descriptions with zero confusing jargon.',
      feeLabel: 'Sample fee',
      sampleNote:
        'Sample service list only. No medical claims or promises of cures are made.',
      bookService: 'Book Appointment',
    },
    doctorsPage: {
      kicker: 'Our doctors',
      title: 'Meet our 4 fictional doctors',
      subtitle: 'Check specialties and visiting days, then tap Book.',
      daysLabel: 'Visiting days',
      timeLabel: 'Hours',
      sampleNote: 'All names and schedules are fictional sample entries.',
      bookCta: 'Book',
    },
    appointmentPage: {
      kicker: 'Appointment',
      title: 'Request an appointment',
      subtitle: 'Choose a doctor and preferred day in this sample booking form.',
      sampleBanner:
        'Demo only, nothing was sent. No real appointment will be created.',
      nameLabel: 'Patient name',
      namePlaceholder: 'Enter full name',
      phoneLabel: 'Phone number',
      phonePlaceholder: '01XXXXXXXXX',
      doctorLabel: 'Select doctor',
      dayLabel: 'Preferred day',
      days: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      noteLabel: 'Short note (optional)',
      notePlaceholder: 'Share a brief reason for your visit...',
      submitLabel: 'Send Demo Request',
      errors: {
        name: 'Please enter the patient name.',
        phone: 'Please enter a valid phone number.',
      },
      successTitle: 'Demo request received',
      successBody:
        'This is a sample design only. No real appointment was booked and nothing was sent.',
      successDisclaimer: 'Demo only, nothing was sent',
      doctorSummary: 'Selected doctor',
      daySummary: 'Preferred day',
      tryAgain: 'Submit Another Demo',
    },
    footer: {
      tagline: 'Clean sample clinic website focused on clear information and easy booking.',
      sampleNotice:
        'Swosti Care is a fictional sample clinic by Zairasoft. Not a real clinic or location.',
      rights: 'Swosti Care · Sample Design',
    },
  },
};

export function formatClinicTaka(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString('en-US');
  if (lang === 'bn') {
    const banglaDigits = '০১২৩৪৫৬৭৮৯';
    return `৳${formatted.replace(/\d/g, (d) => banglaDigits[Number(d)])}`;
  }
  return `৳${formatted}`;
}
