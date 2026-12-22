/**
 * Centralized bilingual content for the Bonofota honey landing page demo.
 * Fictional brand only — no real medical claims, locations, or real reviews.
 */

import type { Language } from '../../data/siteContent';

export type JarSizeId = '500g' | '1kg';

export interface JarSizeOption {
  id: JarSizeId;
  weight: Record<Language, string>;
  label: Record<Language, string>;
  price: number;
  savingsLabel?: Record<Language, string>;
  bestValue?: boolean;
}

export const HONEY_BRAND = {
  name: { en: 'Bonofota', bn: 'বনফোঁটা' },
  whatsappNumber: '8801854191009',
};

export const HONEY_SIZES: JarSizeOption[] = [
  {
    id: '500g',
    weight: { en: '500g', bn: '৫০০ গ্রাম' },
    label: { en: 'Everyday Jar', bn: 'পরিবারের ছোট জার' },
    price: 650,
  },
  {
    id: '1kg',
    weight: { en: '1kg', bn: '১ কেজি' },
    label: { en: 'Family Jar', bn: 'বড় ফ্যামিলি জার' },
    price: 1200,
    savingsLabel: { en: 'Save ৳100', bn: '৳১০০ সাশ্রয়' },
    bestValue: true,
  },
];

export const HONEY_COPY: Record<
  Language,
  {
    topBarLabel: string;
    backToZairasoft: string;
    orderNow: string;
    hero: {
      kicker: string;
      title: string;
      subtitle: string;
      cta: string;
      secondary: string;
      quickNote: string;
    };
    benefits: {
      kicker: string;
      title: string;
      items: Array<{ title: string; body: string }>;
    };
    process: {
      kicker: string;
      title: string;
      steps: Array<{ num: string; title: string; body: string }>;
    };
    whyUs: {
      kicker: string;
      title: string;
      items: Array<{ title: string; body: string }>;
    };
    sizes: {
      kicker: string;
      title: string;
      subtitle: string;
      selectLabel: string;
      selectedLabel: string;
      orderThisCta: string;
    };
    reviews: {
      kicker: string;
      title: string;
      note: string;
      items: Array<{ label: string; author: string; text: string }>;
    };
    faq: {
      kicker: string;
      title: string;
      items: Array<{ id: string; q: string; a: string }>;
    };
    form: {
      kicker: string;
      title: string;
      subtitle: string;
      sampleNotice: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      addressLabel: string;
      addressPlaceholder: string;
      sizeLabel: string;
      qtyLabel: string;
      paymentLabel: string;
      codLabel: string;
      codNote: string;
      totalLabel: string;
      submitLabel: string;
      errors: { name: string; phone: string; address: string };
      successTitle: string;
      successBody: string;
      successDisclaimer: string;
      successRefLabel: string;
      successAgain: string;
    };
    footer: {
      note: string;
      rights: string;
    };
    whatsapp: {
      label: string;
      prefill: string;
    };
  }
> = {
  bn: {
    topBarLabel: 'নমুনা ডিজাইন | Sample design by Zairasoft',
    backToZairasoft: 'জাইরাসফটে ফিরে যান',
    orderNow: 'অর্ডার করুন',
    hero: {
      kicker: 'খাঁটি স্বাদ · চিনি ছাড়া',
      title: 'প্রাকৃতিক ও খাঁটি মধু, সরাসরি আপনার খাবার টেবিলে',
      subtitle:
        'কোনো চিনি বা বাড়তি সিরাপ মেশানো নয়। চা, রুটি বা প্রতিদিনের রান্নায় আসল মধুর ঘ্রাণ আর মিষ্টি স্বাদ উপভোগ করুন।',
      cta: 'এখনই অর্ডার করুন',
      secondary: 'দাম ও সাইজ দেখুন',
      quickNote: 'ক্যাশ অন ডেলিভারি · হাতে পেয়ে টাকা দিন · নমুনা পেজ',
    },
    benefits: {
      kicker: 'মধুর গুণ',
      title: 'সহজ কথায়—কেন এই মধু আলাদা',
      items: [
        {
          title: 'একদম খাঁটি',
          body: 'সংগ্রহ করার পর কোনো অপ্রয়োজনীয় প্রক্রিয়া ছাড়াই ছেঁকে বোতলে ভরা হয়।',
        },
        {
          title: 'প্রাকৃতিক স্বাদ ও ঘ্রাণ',
          body: 'আসল মধুর স্বাভাবিক রঙ, হালকা সুঘ্রাণ আর মোলায়েম স্বাদ অটুট থাকে।',
        },
        {
          title: 'কোনো চিনি মেশানো নয়',
          body: 'বাড়তি চিনি, কৃত্রিম রঙ বা কোনো প্রিজারভেটিভ ব্যবহার করা হয় না।',
        },
      ],
    },
    process: {
      kicker: 'সংগ্রহ প্রক্রিয়া',
      title: 'মৌচাক থেকে আপনার জার পর্যন্ত',
      steps: [
        {
          num: '০১',
          title: 'যত্ন করে সংগ্রহ',
          body: 'মৌসুমে পরিণত মৌচাক থেকে পরিষ্কারভাবে মধু সংগ্রহ করা হয়।',
        },
        {
          num: '০২',
          title: 'হালকা ছাঁকনি ও চেক',
          body: 'পাতলা জাল দিয়ে শুধু মোমের কণা আলাদা করে স্বাদ ও ঘনত্ব দেখা হয়।',
        },
        {
          num: '০৩',
          title: 'সুরক্ষিত প্যাকেজিং',
          body: 'পরিষ্কার ফুড-গ্রেড জারে সিল করে যত্ন সহকারে ডেলিভারির জন্য তৈরি করা হয়।',
        },
      ],
    },
    whyUs: {
      kicker: 'কেন বনফোঁটা',
      title: 'ভরসার জায়গা থেকে কেনাকাটা',
      items: [
        {
          title: 'আগে দেখে টাকা দিন',
          body: 'ক্যাশ অন ডেলিভারি সুবিধা—পণ্য হাতে পাওয়ার পর পেমেন্ট করবেন।',
        },
        {
          title: 'পরিষ্কার প্যাকেজিং',
          body: 'লিক-প্রুফ সিল করা জারে আসে, তাই পরিবহনে নষ্ট হওয়ার ভয় থাকে না।',
        },
        {
          title: 'সহজ অর্ডার',
          body: 'লম্বা ঝামেলা নেই—শুধু নাম, নম্বর আর ঠিকানা দিলেই অর্ডার হয়ে যায়।',
        },
        {
          title: 'দ্রুত যোগাযোগ',
          body: 'কোনো প্রশ্ন থাকলে সরাসরি হোয়াটসঅ্যাপে মেসেজ করে জানতে পারবেন।',
        },
      ],
    },
    sizes: {
      kicker: 'সাইজ ও দাম',
      title: 'আপনার প্রয়োজনমতো বেছে নিন',
      subtitle: 'নমুনা মূল্য—বড় জার নিলে ১০০ টাকা সাশ্রয়।',
      selectLabel: 'বেছে নিন',
      selectedLabel: 'নির্বাচিত',
      orderThisCta: 'এই জারটি অর্ডার করুন',
    },
    reviews: {
      kicker: 'নমুনা রিভিউ',
      title: 'ক্রেতাদের অভিজ্ঞতা কেমন হতে পারে',
      note: 'এগুলো শুধু নমুনা রিভিউ (Sample reviews)—আসল ক্রেতার রিভিউ নয়।',
      items: [
        {
          label: 'নমুনা রিভিউ · Sample',
          author: 'নমুনা ক্রেতা ০১',
          text: '“এখানে আসল ক্রেতার মতামত বসানো যাবে—যেমন মধুর ঘ্রাণ, স্বাদ বা প্যাকেজিং কেমন লেগেছে।”',
        },
        {
          label: 'নমুনা রিভিউ · Sample',
          author: 'নমুনা ক্রেতা ০২',
          text: '“এখানে ডেলিভারির অভিজ্ঞতা এবং পরিবারের সবাই কীভাবে পছন্দ করেছে, তা লেখা যাবে।”',
        },
        {
          label: 'নমুনা রিভিউ · Sample',
          author: 'নমুনা ক্রেতা ০৩',
          text: '“এখানে আবার অর্ডার করার আগ্রহ বা সহজ অর্ডার প্রক্রিয়া নিয়ে ছোট রিভিউ দেওয়া যাবে।”',
        },
      ],
    },
    faq: {
      kicker: 'প্রশ্নোত্তর',
      title: 'সাধারণ কিছু প্রশ্ন',
      items: [
        {
          id: 'h-faq-1',
          q: 'মধুটি কীভাবে সংরক্ষণ করব?',
          a: 'ঠান্ডা ও শুকনো জায়গায় মুখ ভালোভাবে বন্ধ করে রাখুন। সরাসরি রোদে রাখবেন না এবং সবসময় শুকনো চামচ ব্যবহার করুন।',
        },
        {
          id: 'h-faq-2',
          q: 'মধু জমে গেলে কি নষ্ট হয়ে গেছে?',
          a: 'না, প্রাকৃতিক মধু অনেক সময় ঠান্ডা আবহাওয়ায় কিছুটা দানাদার হতে পারে। এটা স্বাভাবিক। হালকা গরম পানির বাটিতে জারটি কিছুক্ষণ রাখলে আবার তরল হয়ে যাবে।',
        },
        {
          id: 'h-faq-3',
          q: 'পেমেন্ট কীভাবে করতে হবে?',
          a: 'এই নমুনা পেজে ক্যাশ অন ডেলিভারি দেখানো হয়েছে—অর্থাৎ পণ্য হাতে পেয়ে টাকা দেবেন।',
        },
        {
          id: 'h-faq-4',
          q: 'অর্ডার করতে কি অ্যাকাউন্ট খুলতে হবে?',
          a: 'না, কোনো অ্যাকাউন্ট ছাড়াই নিচের ফর্মে নাম, ফোন নম্বর আর ঠিকানা দিয়ে সহজেই অর্ডার করা যাবে।',
        },
      ],
    },
    form: {
      kicker: 'অর্ডার ফর্ম',
      title: 'সহজেই অর্ডার করুন',
      subtitle: 'নিচের তথ্যগুলো পূরণ করে আপনার নমুনা অর্ডারটি পরীক্ষা করে দেখুন।',
      sampleNotice: 'এটি শুধু নমুনা ফর্ম—কোনো আসল অর্ডার পাঠানো হবে না।',
      nameLabel: 'আপনার নাম',
      namePlaceholder: 'পুরো নাম লিখুন',
      phoneLabel: 'মোবাইল নম্বর',
      phonePlaceholder: '01XXXXXXXXX',
      addressLabel: 'ডেলিভারি ঠিকানা',
      addressPlaceholder: 'বাসা, রোড ও এলাকা (নমুনা ইনপুট)',
      sizeLabel: 'সাইজ বেছে নিন',
      qtyLabel: 'কয়টি জার লাগবে',
      paymentLabel: 'পেমেন্ট মাধ্যম',
      codLabel: 'ক্যাশ অন ডেলিভারি',
      codNote: 'পণ্য হাতে পাওয়ার পর টাকা দেবেন।',
      totalLabel: 'মোট হিসাব',
      submitLabel: 'অর্ডার নিশ্চিত করুন',
      errors: {
        name: 'দয়া করে আপনার নাম লিখুন।',
        phone: 'সঠিক মোবাইল নম্বর লিখুন।',
        address: 'একটি নমুনা ঠিকানা লিখুন।',
      },
      successTitle: 'নমুনা অর্ডার সম্পন্ন হয়েছে',
      successBody:
        'এটি একটি ডেমো ডিজাইন। কোনো আসল অর্ডার তৈরি হয়নি এবং কোথাও কোনো তথ্য পাঠানো হয়নি।',
      successDisclaimer: 'Demo only, nothing was sent',
      successRefLabel: 'ডেমো নম্বর',
      successAgain: 'আবার চেষ্টা করুন',
    },
    footer: {
      note: 'বনফোঁটা একটি কাল্পনিক নমুনা ব্র্যান্ড। কোনো আসল পণ্য বা ঠিকানা নয়।',
      rights: 'বনফোঁটা · নমুনা ডিজাইন',
    },
    whatsapp: {
      label: 'হোয়াটসঅ্যাপে জিজ্ঞাসা করুন',
      prefill: 'হাই জাইরাসফট, আমি মধুর দোকানের নমুনা পেজটি দেখেছি।',
    },
  },

  en: {
    topBarLabel: 'নমুনা ডিজাইন | Sample design by Zairasoft',
    backToZairasoft: 'Back to Zairasoft',
    orderNow: 'Order Now',
    hero: {
      kicker: 'Pure taste · No sugar added',
      title: 'Pure, natural honey for your everyday table',
      subtitle:
        'No added sugar or syrup. Enjoy the gentle aroma and honest taste of natural honey with tea, toast, or family recipes.',
      cta: 'Order Now',
      secondary: 'See Sizes & Prices',
      quickNote: 'Cash on Delivery · Pay when delivered · Sample landing page',
    },
    benefits: {
      kicker: 'What makes it pure',
      title: 'Simple quality you can taste',
      items: [
        {
          title: 'Pure and raw',
          body: 'Gently strained and bottled cleanly without unnecessary heavy processing.',
        },
        {
          title: 'Natural aroma',
          body: 'Keeps its warm golden color, gentle scent, and smooth natural sweetness.',
        },
        {
          title: 'No sugar added',
          body: 'No extra sugar, no artificial color, and no preservatives mixed in.',
        },
      ],
    },
    process: {
      kicker: 'How it is collected',
      title: 'From hive to your jar',
      steps: [
        {
          num: '01',
          title: 'Careful collection',
          body: 'Honey is harvested carefully in season from mature combs.',
        },
        {
          num: '02',
          title: 'Light straining',
          body: 'Passed through a fine mesh to separate wax bits while keeping the texture natural.',
        },
        {
          num: '03',
          title: 'Cleanly sealed',
          body: 'Packed in sealed food-grade jars ready for safe doorstep delivery.',
        },
      ],
    },
    whyUs: {
      kicker: 'Why choose us',
      title: 'Straightforward buying, zero hassle',
      items: [
        {
          title: 'Cash on Delivery',
          body: 'Check your jar at the door and pay when it arrives.',
        },
        {
          title: 'Leak-proof jars',
          body: 'Properly sealed packaging so your honey arrives neat and clean.',
        },
        {
          title: 'Easy ordering',
          body: 'No account needed. Just enter name, phone and address on this page.',
        },
        {
          title: 'Quick replies',
          body: 'Have a question? Tap WhatsApp anytime for a fast, friendly answer.',
        },
      ],
    },
    sizes: {
      kicker: 'Sizes & prices',
      title: 'Pick the jar that fits your home',
      subtitle: 'Sample pricing in Taka. Choose 1kg to save ৳100.',
      selectLabel: 'Select',
      selectedLabel: 'Selected',
      orderThisCta: 'Order This Size',
    },
    reviews: {
      kicker: 'Sample reviews',
      title: 'How customer feedback sits on this page',
      note: 'These are clearly marked sample reviews — not real buyer testimonials.',
      items: [
        {
          label: 'Sample review',
          author: 'Sample Buyer 01',
          text: '“Replace with a real customer note describing the taste, aroma, and sealed jar packaging.”',
        },
        {
          label: 'Sample review',
          author: 'Sample Buyer 02',
          text: '“Replace with a short line about fast delivery and how the family enjoyed it.”',
        },
        {
          label: 'Sample review',
          author: 'Sample Buyer 03',
          text: '“Replace with a buyer quote about reordering and easy Cash on Delivery.”',
        },
      ],
    },
    faq: {
      kicker: 'FAQ',
      title: 'Quick questions before ordering',
      items: [
        {
          id: 'h-faq-1',
          q: 'How should I store honey at home?',
          a: 'Keep the lid closed tight in a cool, dry cupboard away from direct sunlight, and always use a dry spoon.',
        },
        {
          id: 'h-faq-2',
          q: 'Is crystallized honey still good?',
          a: 'Yes. Natural honey can thicken or turn grainy in cooler weather. Place the closed jar in warm water for a few minutes and it turns liquid again.',
        },
        {
          id: 'h-faq-3',
          q: 'How do I pay for my order?',
          a: 'This sample landing page uses Cash on Delivery—you pay only when your jar arrives.',
        },
        {
          id: 'h-faq-4',
          q: 'Do I need to create an account?',
          a: 'No. Fill in your name, phone number, and address in the form below and place your order in seconds.',
        },
      ],
    },
    form: {
      kicker: 'Order form',
      title: 'Place your order in seconds',
      subtitle: 'Try out the sample order form below.',
      sampleNotice: 'Demo only, nothing was sent. No real order will be created.',
      nameLabel: 'Your name',
      namePlaceholder: 'Enter your name',
      phoneLabel: 'Phone number',
      phonePlaceholder: '01XXXXXXXXX',
      addressLabel: 'Delivery address',
      addressPlaceholder: 'House, road, area (sample input)',
      sizeLabel: 'Choose size',
      qtyLabel: 'Quantity',
      paymentLabel: 'Payment method',
      codLabel: 'Cash on Delivery',
      codNote: 'Pay when the jar reaches your door.',
      totalLabel: 'Order total',
      submitLabel: 'Confirm Demo Order',
      errors: {
        name: 'Please enter your name.',
        phone: 'Please enter a valid phone number.',
        address: 'Please enter a sample delivery address.',
      },
      successTitle: 'Demo order placed',
      successBody:
        'This is a sample design only. No real order was made and nothing was sent.',
      successDisclaimer: 'Demo only, nothing was sent',
      successRefLabel: 'Demo number',
      successAgain: 'Try Again',
    },
    footer: {
      note: 'Bonofota is a fictional sample brand by Zairasoft. Not a real product or location.',
      rights: 'Bonofota · Sample Design',
    },
    whatsapp: {
      label: 'Ask on WhatsApp',
      prefill: 'Hi Zairasoft, I saw your honey shop sample landing page.',
    },
  },
};

export function formatHoneyTaka(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString('en-US');
  if (lang === 'bn') {
    const banglaDigits = '০১২৩৪৫৬৭৮৯';
    return `৳${formatted.replace(/\d/g, (d) => banglaDigits[Number(d)])}`;
  }
  return `৳${formatted}`;
}
