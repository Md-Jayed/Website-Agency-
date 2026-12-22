/**
 * Centralized editable content for Zairasoft (English & Bangla).
 * Update text, prices, email, and WhatsApp number right here.
 */

export type Language = 'en' | 'bn';

export interface NavItem {
  label: string;
  href: string;
}

export interface HonestPoint {
  index: string;
  title: string;
  detail: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  benefit: string;
  image?: string;
  imageAlt?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface PricingTier {
  id: string;
  name: string;
  priceLabel?: string;
  price: string;
  summary: string;
  popular?: boolean;
  ctaLabel: string;
  features: string[];
}

export interface TrustPoint {
  index: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LocalizedContent {
  nav: NavItem[];
  startProjectCta: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  hero: {
    kicker: string;
    headlinePrefix: string;
    rotatingWords: string[];
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    reassurance: string;
    imageCaption: string;
    imageAlt: string;
  };
  honestStrip: {
    ariaLabel: string;
    items: HonestPoint[];
  };
  services: {
    kicker: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
    extrasLabel: string;
    extras: string[];
  };
  process: {
    kicker: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  pricing: {
    kicker: string;
    title: string;
    subtitle: string;
    popularLabel: string;
    tiers: PricingTier[];
    customNote: string;
    customNoteCta: string;
  };
  whyZairasoft: {
    kicker: string;
    title: string;
    subtitle: string;
    points: TrustPoint[];
  };
  faq: {
    kicker: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    whatsappLabel: string;
    whatsappTitle: string;
    responseNote: string;
    formHeading: string;
    noObligation: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailInputLabel: string;
    emailPlaceholder: string;
    businessLabel: string;
    businessPlaceholder: string;
    businessHelper: string;
    packageLabel: string;
    customOption: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    errors: {
      name: string;
      phoneRequired: string;
      phoneInvalid: string;
      emailInvalid: string;
      emailRequired: string;
      businessRequired: string;
      message: string;
    };
    successTitle: (firstName: string) => string;
    successBody: (plan: string) => string;
    sendWhatsAppCta: string;
    sendAnotherCta: string;
  };
  footer: {
    tagline: string;
    navigateHeading: string;
    contactHeading: string;
    whatsappLinkLabel: string;
    inquiryLinkLabel: string;
    rights: string;
    closingNote: string;
  };
  whatsapp: {
    ariaLabel: string;
    prefill: string;
    dynamicPrefill: (name: string, plan: string, message: string) => string;
  };
}

export const SITE_CONFIG = {
  brandName: 'Zairasoft',
  email: 'jayedmd112233@gmail.com',
  // Real WhatsApp / Phone number
  whatsappNumber: '8801854191009',
  phoneDisplay: '+880 1854-191009',
  phoneHref: '+8801854191009',
  whatsappDirectMessage: "Hi Zairasoft, I'm interested in your web services.",
  // Editable placeholders for the ৳500 "See your website first" demo offer
  demoOfferHours: 'PLACEHOLDER_HOURS',
  demoOfferPolicy: 'PLACEHOLDER_POLICY',
  demoOfferPaymentNumber: '01854191009',
  demoOfferTerms: 'PLACEHOLDER_TERMS',
  heroImage: '/src/assets/images/hero_workspace_showcase_1797759882802.jpg',
  webServiceImage: '/src/assets/images/service_web_engineering_1797759882882.jpg',
  automationServiceImage:
    '/src/assets/images/service_workflow_automation_1797759884728.jpg',
  copyrightYear: new Date().getFullYear(),
};

export const CONTENT: Record<Language, LocalizedContent> = {
  en: {
    nav: [
      { label: 'Services', href: '/#services' },
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'How It Works', href: '/#process' },
      { label: 'Pricing', href: '/#pricing' },
      { label: 'FAQ', href: '/#faq' },
    ],
    startProjectCta: 'Start Project',
    openMenuLabel: 'Open menu',
    closeMenuLabel: 'Close menu',
    hero: {
      kicker: 'Websites · Online Shops · Automation',
      headlinePrefix: 'We help your business with',
      rotatingWords: ['Websites', 'Automation', 'More Orders'],
      subtext:
        'We build your website so customers can find you and order easily. We also set up auto-replies and simple automation so you spend less time typing the same answers.',
      primaryCta: 'Start a Project',
      secondaryCta: 'See Prices',
      reassurance: 'Clear prices in Taka · Pay with bKash or bank · Help after launch',
      imageCaption: 'Clean websites & easy order automation built for real businesses',
      imageAlt: 'Zairasoft workspace with soft green lighting and modern workstation',
    },
    honestStrip: {
      ariaLabel: 'Our promises',
      items: [
        {
          index: '01',
          title: 'Fast delivery',
          detail: 'Most websites go live in 7 to 14 days.',
        },
        {
          index: '02',
          title: 'Fair prices',
          detail: 'Honest Taka rates with no hidden charges.',
        },
        {
          index: '03',
          title: 'Help after launch',
          detail: 'We stay with you to fix things and answer questions.',
        },
        {
          index: '04',
          title: 'Modern technology',
          detail: 'Fast, mobile-friendly sites that work smoothly on any phone.',
        },
      ],
    },
    services: {
      kicker: 'Services',
      title: 'What we can build for you',
      subtitle:
        'Six practical services that bring you customers, save you time, and make taking orders easier.',
      items: [
        {
          index: '01',
          title: 'Business Websites',
          description:
            'For shops, clinics, agencies and personal brands. Show what you offer clearly so people trust you and reach out.',
          benefit: 'Easy to read on phones · Ready for Google',
          image: SITE_CONFIG.webServiceImage,
          imageAlt: 'Clean dark laptop displaying modern website layout on stone desk',
        },
        {
          index: '02',
          title: 'Online Shops',
          description:
            'Sell online with bKash, Nagad or cash on delivery. Customers pick products, place orders, and you get everything neatly organized.',
          benefit: 'bKash, Nagad & COD · Simple order tracking',
        },
        {
          index: '03',
          title: 'Landing Pages',
          description:
            'Fast pages for your Facebook and Google ads. Built to turn ad clicks into real messages, calls, and orders.',
          benefit: 'Loads quickly · Focused on getting orders',
        },
        {
          index: '04',
          title: 'WhatsApp and Facebook Auto-Reply',
          description:
            'Answers customers and takes orders for you, day and night. No more losing buyers just because you were busy or asleep.',
          benefit: 'Instant replies · Works 24/7 automatically',
          image: SITE_CONFIG.automationServiceImage,
          imageAlt: 'Connected dark glass modules with subtle green fiber light',
        },
        {
          index: '05',
          title: 'Website AI Chatbot',
          description:
            'Answers visitor questions 24/7 using your business information. Shares prices, delivery details, and helps buyers order fast.',
          benefit: 'Trained on your info · Helpful in Bangla or English',
        },
        {
          index: '06',
          title: 'Business Automation',
          description:
            'Sends leads to Google Sheets, email or WhatsApp, makes invoices, and sends follow-up reminders. Less copy-pasting for your team.',
          benefit: 'Fewer mistakes · Saves hours every week',
        },
      ],
      extrasLabel: 'Also available',
      extras: [
        'Monthly website care',
        'SEO and Google Business setup',
        'Custom web apps and dashboards',
      ],
    },
    process: {
      kicker: 'How It Works',
      title: 'Simple steps from start to launch',
      subtitle: 'No confusing tech talk. We keep you updated at every step.',
      steps: [
        {
          number: '01',
          title: 'Tell us what you need',
          duration: 'Day 1',
          description:
            'Message us on WhatsApp or fill out the short form. We talk about your business, agree on the price, and confirm the finish date.',
        },
        {
          number: '02',
          title: 'See a preview first',
          duration: 'Day 2–5',
          description:
            'We design your pages and show you how everything looks on phone and computer. Tell us what to change and we adjust it.',
        },
        {
          number: '03',
          title: 'Build and connect tools',
          duration: 'Day 6–12',
          description:
            'We finish the website, connect bKash, Nagad, WhatsApp, or your auto-replies, and test every button and form properly.',
        },
        {
          number: '04',
          title: 'Go live and get support',
          duration: 'Launch Day',
          description:
            'Your site goes live with full access handed over to you. Need small changes or help later? Just send us a message.',
        },
      ],
    },
    pricing: {
      kicker: 'Pricing',
      title: 'Simple prices in Taka',
      subtitle: 'Clear starting rates so you know what to expect before you message us.',
      popularLabel: 'Most Popular',
      tiers: [
        {
          id: 'starter',
          name: 'Starter',
          priceLabel: 'Starting from',
          price: '৳2,000',
          summary: 'A simple, fast landing page for your Facebook ads, offer, or small business.',
          ctaLabel: 'Choose Starter',
          features: [
            'Clean single-page design',
            'Looks great on mobile phones',
            'Order form and WhatsApp button',
            'Fast loading speed',
            'Help with small fixes after launch',
          ],
        },
        {
          id: 'business',
          name: 'Business Website',
          price: '৳6,000',
          summary: 'A full website so customers can learn about you, trust your work, and contact you easily.',
          popular: true,
          ctaLabel: 'Choose Business Website',
          features: [
            'Multi-page website for your brand',
            'Works smoothly on phone and desktop',
            'Contact form and WhatsApp chat button',
            'Basic Google search setup',
            'Free support after going live',
          ],
        },
        {
          id: 'shop',
          name: 'Online Shop',
          price: '৳15,000',
          summary: 'A full e-commerce website with bKash, Nagad and cash on delivery built in.',
          ctaLabel: 'Choose Online Shop',
          features: [
            'Product pages, cart, and easy checkout',
            'bKash, Nagad, and cash on delivery',
            'Easy dashboard to add products and manage orders',
            'Order alerts sent straight to you',
            'Training so you can run the shop yourself',
          ],
        },
      ],
      customNote: 'Need a chatbot or automation? Message us for a price that fits your work.',
      customNoteCta: 'Ask on WhatsApp',
    },
    whyZairasoft: {
      kicker: 'Why Zairasoft',
      title: 'Straightforward work you can count on',
      subtitle:
        'You get honest advice, clean work, and real help whenever you need it.',
      points: [
        {
          index: '01',
          title: 'Fast delivery',
          description:
            'We focus on finishing your work on time so you can start taking orders and running ads without waiting months.',
        },
        {
          index: '02',
          title: 'Fair prices',
          description:
            'We price clearly in Taka based on the work you actually need. No surprise bills or confusing add-ons.',
        },
        {
          index: '03',
          title: 'Help after launch',
          description:
            'Going live is just the start. If something breaks or you want to update text, we are just one message away.',
        },
        {
          index: '04',
          title: 'Modern technology',
          description:
            'Your site loads fast on mobile data, looks sharp on every screen, and is easy to grow as your business grows.',
        },
      ],
    },
    faq: {
      kicker: 'FAQ',
      title: 'Questions people usually ask',
      subtitle: 'Quick, honest answers before we get started.',
      items: [
        {
          id: 'faq-time',
          question: 'How long will my website take?',
          answer:
            'A Starter landing page usually takes 3 to 5 days. A full Business Website takes about 7 to 10 days, and an Online Shop usually takes 10 to 15 days.',
        },
        {
          id: 'faq-payment',
          question: 'How can I pay?',
          answer:
            'You can pay easily with bKash, Nagad, or bank transfer. We usually start with a small advance and take the rest when the website is ready.',
        },
        {
          id: 'faq-manage',
          question: 'Can I update products or prices myself?',
          answer:
            'Yes. For Online Shops and websites, we show you how to add products, change prices, and update text easily from your phone or computer.',
        },
        {
          id: 'faq-chatbot',
          question: 'How much does a chatbot or automation cost?',
          answer:
            'Every business is different, so it depends on what you want to automate. Send us a quick message and we will give you a fair price that fits your work.',
        },
        {
          id: 'faq-after',
          question: 'Will you help me if I have a problem later?',
          answer:
            'Of course. We include free support after launch for small fixes and questions. If you want regular updates every month, we also offer monthly website care.',
        },
      ],
    },
    contact: {
      kicker: 'Contact',
      title: 'Let us talk about your project',
      subtitle:
        'Send a short message here or chat with us on WhatsApp. We will reply quickly with clear next steps.',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      whatsappTitle: 'Message us on WhatsApp',
      responseNote: 'We reply quickly · Clear pricing · Friendly advice',
      formHeading: 'Send a quick message',
      noObligation: 'Free to ask',
      nameLabel: 'Your name',
      namePlaceholder: 'Your full name',
      phoneLabel: 'Phone / WhatsApp number',
      phonePlaceholder: '01XXXXXXXXX',
      emailInputLabel: 'Email address',
      emailPlaceholder: 'you@example.com',
      businessLabel: 'Your page or website link',
      businessPlaceholder: 'facebook.com/yourpage বা yourwebsite.com',
      businessHelper: 'Your Facebook page or current website link',
      packageLabel: 'What do you need?',
      customOption: 'Chatbot or Automation',
      messageLabel: 'Tell us a little about your work',
      messagePlaceholder:
        'For example: I run a clothing shop on Facebook and need an online shop with bKash and cash on delivery...',
      submitLabel: 'Send Message',
      errors: {
        name: 'Please write your name.',
        phoneRequired: 'ফোন নম্বর দিন · Please enter your phone number.',
        phoneInvalid:
          'সঠিক নম্বর দিন, যেমন 01XXXXXXXXX · Enter a valid number like 01XXXXXXXXX.',
        emailRequired: 'Please write your email address.',
        emailInvalid: 'Please enter a valid email address.',
        businessRequired:
          'পেজ বা ওয়েবসাইটের লিংক দিন · Please enter your page or website link.',
        message: 'Please write a short note about what you need (at least 10 characters).',
      },
      successTitle: (firstName) => `Thanks, ${firstName}! Your message is ready.`,
      successBody: (plan) =>
        `We noted your interest in "${plan}". To reach us right away, tap the button below to send this directly on WhatsApp or email us.`,
      sendWhatsAppCta: 'Send on WhatsApp',
      sendAnotherCta: 'Write Another Message',
    },
    footer: {
      tagline:
        'We build simple websites, online shops, and smart automation so customers can find you and order easily.',
      navigateHeading: 'Pages',
      contactHeading: 'Get in touch',
      whatsappLinkLabel: 'WhatsApp Chat',
      inquiryLinkLabel: 'Send a Message',
      rights: `© ${SITE_CONFIG.copyrightYear} ${SITE_CONFIG.brandName}. All rights reserved.`,
      closingNote: 'Built with care for growing businesses.',
    },
    whatsapp: {
      ariaLabel: 'Chat with Zairasoft on WhatsApp',
      prefill:
        'Hi Zairasoft, I want to know more about your website or automation service.',
      dynamicPrefill: (name, plan, message) =>
        `Hi Zairasoft, I'm ${name}. I'm interested in ${plan}. ${message}`,
    },
  },

  bn: {
    nav: [
      { label: 'সার্ভিস', href: '/#services' },
      { label: 'নমুনা কাজ', href: '/portfolio' },
      { label: 'কিভাবে কাজ করি', href: '/#process' },
      { label: 'প্যাকেজ ও দাম', href: '/#pricing' },
      { label: 'প্রশ্নোত্তর', href: '/#faq' },
    ],
    startProjectCta: 'শুরু করুন',
    openMenuLabel: 'মেনু খুলুন',
    closeMenuLabel: 'মেনু বন্ধ করুন',
    hero: {
      kicker: 'ওয়েবসাইট · অনলাইন শপ · অটোমেশন',
      headlinePrefix: 'আপনার ব্যবসার জন্য',
      rotatingWords: ['ওয়েবসাইট', 'অটোমেশন', 'সহজ অর্ডার'],
      subtext:
        'আমরা এমন ওয়েবসাইট বানাই যাতে কাস্টমাররা সহজেই আপনাকে খুঁজে পায় আর অর্ডার করতে পারে। সাথে অটো-রিপ্লাই আর সহজ অটোমেশন সেট করে দিই, যেন একই মেসেজ বারবার টাইপ করতে না হয়।',
      primaryCta: 'কাজ শুরু করুন',
      secondaryCta: 'দাম দেখুন',
      reassurance: 'টাকায় সহজ প্যাকেজ · বিকাশ বা ব্যাংকে পেমেন্ট · লঞ্চের পরও সাপোর্ট',
      imageCaption: 'পরিষ্কার ওয়েবসাইট আর ঝামেলাহীন অর্ডার সিস্টেম',
      imageAlt: 'জাইরাসফট ওয়ার্কস্পেসের আধুনিক ডিজাইন',
    },
    honestStrip: {
      ariaLabel: 'আমাদের কথা',
      items: [
        {
          index: '০১',
          title: 'দ্রুত ডেলিভারি',
          detail: 'বেশিরভাগ ওয়েবসাইট ৭ থেকে ১৪ দিনের মধ্যেই চালু হয়ে যায়।',
        },
        {
          index: '০২',
          title: 'ন্যায্য দাম',
          detail: 'টাকায় পরিষ্কার হিসাব, কোনো লুকানো খরচ নেই।',
        },
        {
          index: '০৩',
          title: 'লঞ্চের পরও সাহায্য',
          detail: 'কাজ শেষ হলেও কোনো সমস্যা বা প্রশ্ন থাকলে আমরা পাশে আছি।',
        },
        {
          index: '০৪',
          title: 'আধুনিক প্রযুক্তি',
          detail: 'মোবাইল ডাটাতেও দ্রুত লোড হয়, যেকোনো ফোনে সুন্দর দেখায়।',
        },
      ],
    },
    services: {
      kicker: 'সার্ভিস',
      title: 'আমরা আপনার জন্য যা বানাই',
      subtitle:
        'এই ৬টি কাজ আপনার সময় বাঁচাবে, কাস্টমার বাড়াবে আর অর্ডার নেওয়া অনেক সহজ করবে।',
      items: [
        {
          index: '০১',
          title: 'বিজনেস ওয়েবসাইট',
          description:
            'দোকান, ক্লিনিক, এজেন্সি বা পার্সোনাল ব্র্যান্ডের জন্য। আপনার কাজ আর সার্ভিস সুন্দরভাবে সাজানো থাকবে, যাতে মানুষ ভরসা করে যোগাযোগ করে।',
          benefit: 'মোবাইলে পড়তে সহজ · গুগলে খুঁজে পাওয়ার উপযোগী',
          image: SITE_CONFIG.webServiceImage,
          imageAlt: 'আধুনিক বিজনেস ওয়েবসাইট লেআউটসহ ল্যাপটপ',
        },
        {
          index: '০২',
          title: 'অনলাইন শপ',
          description:
            'বিকাশ, নগদ বা ক্যাশ অন ডেলিভারিতে অনলাইনে বিক্রি করুন। কাস্টমার নিজেই অর্ডার করবে, আপনি এক জায়গায় সব অর্ডার গুছিয়ে পাবেন।',
          benefit: 'বিকাশ, নগদ ও সিওডি · অর্ডার ম্যানেজ করা সহজ',
        },
        {
          index: '০৩',
          title: 'ল্যান্ডিং পেজ',
          description:
            'ফেসবুক আর গুগল অ্যাডের জন্য দ্রুত লোড হওয়া পেজ। অ্যাডে ক্লিক করে আসা ভিজিটরদের আসল অর্ডার আর মেসেজে বদলে দেয়।',
          benefit: 'খুব দ্রুত লোড হয় · সরাসরি অর্ডারের জন্য তৈরি',
        },
        {
          index: '০৪',
          title: 'হোয়াটসঅ্যাপ ও ফেসবুক অটো-রিপ্লাই',
          description:
            'দিন-রাত ২৪ ঘণ্টা কাস্টমারদের উত্তর দেয় আর অর্ডার নেয়। আপনি ব্যস্ত থাকলেও বা ঘুমালেও আর কোনো কাস্টমার হারাবেন না।',
          benefit: 'সাথে সাথে উত্তর · দিন-রাত চালু থাকে',
          image: SITE_CONFIG.automationServiceImage,
          imageAlt: 'অটোমেশন সিস্টেমের কানেক্টেড ডিজাইন',
        },
        {
          index: '০৫',
          title: 'ওয়েবসাইট এআই চ্যাটবট',
          description:
            'আপনার ব্যবসার তথ্য ব্যবহার করে ২৪ ঘণ্টাই ভিজিটরদের প্রশ্নের উত্তর দেয়। দাম, ডেলিভারি চার্জ জানিয়ে দ্রুত অর্ডার নিতে সাহায্য করে।',
          benefit: 'আপনার তথ্য দিয়ে তৈরি · বাংলা ও ইংরেজিতে কাজ করে',
        },
        {
          index: '০৬',
          title: 'বিজনেস অটোমেশন',
          description:
            'কাস্টমারের তথ্য অটোমেটিক গুগল শিট, ইমেইল বা হোয়াটসঅ্যাপে পাঠায়। ইনভয়েস বানায় আর ফলো-আপ রিমাইন্ডার দেয়। বারবার কপি-পেস্টের ঝামেলা নেই।',
          benefit: 'ভুল কমে যায় · সপ্তাহে অনেক সময় বাঁচে',
        },
      ],
      extrasLabel: 'আরও যা করা হয়',
      extras: [
        'মাসিক ওয়েবসাইট দেখভাল',
        'এসইও ও গুগল বিজনেস সেটআপ',
        'কাস্টম ওয়েব অ্যাপ ও ড্যাশবোর্ড',
      ],
    },
    process: {
      kicker: 'কিভাবে কাজ করি',
      title: 'শুরু থেকে চালু করা পর্যন্ত সহজ ধাপ',
      subtitle: 'কোনো জটিল টেকনিক্যাল কথা নেই। প্রতিটি ধাপে আপনাকে আপডেট জানাই।',
      steps: [
        {
          number: '০১',
          title: 'আপনার চাহিদা জানান',
          duration: 'দিন ১',
          description:
            'হোয়াটসঅ্যাপে মেসেজ দিন বা নিচের ফর্মটা পূরণ করুন। কথা বলে দাম আর কাজ শেষ হওয়ার তারিখ ঠিক করে নিই।',
        },
        {
          number: '০২',
          title: 'আগে ডিজাইন দেখে নিন',
          duration: 'দিন ২–৫',
          description:
            'ফোনে আর কম্পিউটারে ওয়েবসাইটটা কেমন দেখাবে, আগে আপনাকে দেখাই। কোনো পরিবর্তন চাইলে সাথে সাথে ঠিক করে দিই।',
        },
        {
          number: '০৩',
          title: 'তৈরি ও কানেক্ট করা',
          duration: 'দিন ৬–১২',
          description:
            'ওয়েবসাইট তৈরি শেষ করে বিকাশ, নগদ, হোয়াটসঅ্যাপ বা অটো-রিপ্লাই যুক্ত করি এবং সবকিছু ঠিকমতো চেক করে নিই।',
        },
        {
          number: '০৪',
          title: 'চালু করা ও সাপোর্ট',
          duration: 'লঞ্চের দিন',
          description:
            'ওয়েবসাইট লাইভ করে সব অ্যাক্সেস আপনাকে বুঝিয়ে দিই। পরে কোনো ছোটখাটো পরিবর্তন বা সাহায্য লাগলে শুধু একটা মেসেজ দেবেন।',
        },
      ],
    },
    pricing: {
      kicker: 'প্যাকেজ ও দাম',
      title: 'টাকায় পরিষ্কার প্যাকেজ',
      subtitle: 'আগেই ধারণা নিন কত খরচ পড়বে। কোনো লুকানো চার্জ নেই।',
      popularLabel: 'সবচেয়ে জনপ্রিয়',
      tiers: [
        {
          id: 'starter',
          name: 'স্টার্টার',
          priceLabel: 'শুরু',
          price: '৳২,০০০',
          summary: 'আপনার ফেসবুক অ্যাড, অফার বা ছোট ব্যবসার জন্য একটি সহজ ও দ্রুত ল্যান্ডিং পেজ।',
          ctaLabel: 'স্টার্টার নিন',
          features: [
            'পরিষ্কার এক পেজের ডিজাইন',
            'মোবাইলে খুব সুন্দর দেখায়',
            'অর্ডার ফর্ম ও হোয়াটসঅ্যাপ বাটন',
            'দ্রুত লোড হওয়ার সুবিধা',
            'লঞ্চের পর ছোটখাটো সংশোধনে সাহায্য',
          ],
        },
        {
          id: 'business',
          name: 'বিজনেস ওয়েবসাইট',
          price: '৳৬,০০০',
          summary: 'একটি পূর্ণাঙ্গ ওয়েবসাইট যাতে কাস্টমাররা আপনাকে জানে, ভরসা করে আর সহজে যোগাযোগ করে।',
          popular: true,
          ctaLabel: 'বিজনেস ওয়েবসাইট নিন',
          features: [
            'একাধিক পেজের সুন্দর ওয়েবসাইট',
            'ফোন ও কম্পিউটার—দুই জায়গাতেই দারুণ চলে',
            'যোগাযোগের ফর্ম ও হোয়াটসঅ্যাপ বাটন',
            'গুগলে খুঁজে পাওয়ার বেসিক সেটআপ',
            'চালু হওয়ার পর ফ্রি সাপোর্ট',
          ],
        },
        {
          id: 'shop',
          name: 'অনলাইন শপ',
          price: '৳১৫,০০০',
          summary: 'বিকাশ, নগদ ও ক্যাশ অন ডেলিভারিসহ একটি পূর্ণাঙ্গ ই-কমার্স ওয়েবসাইট।',
          ctaLabel: 'অনলাইন শপ নিন',
          features: [
            'প্রোডাক্ট পেজ, কার্ট ও সহজ চেকআউট',
            'বিকাশ, নগদ ও ক্যাশ অন ডেলিভারি',
            'প্রোডাক্ট ও অর্ডার ম্যানেজ করার সহজ ড্যাশবোর্ড',
            'নতুন অর্ডার এলে সাথে সাথে নোটিফিকেশন',
            'নিজেই শপ চালানোর সহজ নির্দেশনা',
          ],
        },
      ],
      customNote: 'চ্যাটবট বা অটোমেশন লাগবে? আপনার কাজ অনুযায়ী দাম জানতে আমাদের মেসেজ করুন।',
      customNoteCta: 'হোয়াটসঅ্যাপে জিজ্ঞাসা করুন',
    },
    whyZairasoft: {
      kicker: 'কেন জাইরাসফট',
      title: 'সৎ ও নির্ভরযোগ্য কাজ',
      subtitle: 'আমরা বড় বড় কথা বলি না—সময়মতো ভালো কাজ বুঝিয়ে দিই আর প্রয়োজনে পাশে থাকি।',
      points: [
        {
          index: '০১',
          title: 'দ্রুত ডেলিভারি',
          description:
            'মাসের পর মাস অপেক্ষা করতে হবে না। ঠিক করা সময়ের মধ্যেই আপনার ওয়েবসাইট চালু করে দিই।',
        },
        {
          index: '০২',
          title: 'ন্যায্য দাম',
          description:
            'আপনার আসলে যা দরকার, শুধু সেটার জন্যই টাকা নেব। কোনো বাড়তি বা লুকানো খরচ নেই।',
        },
        {
          index: '০৩',
          title: 'লঞ্চের পরও সাহায্য',
          description:
            'কাজ শেষ হলেই যোগাযোগ শেষ না। কিছু বদলাতে চাইলে বা সমস্যা হলে সরাসরি মেসেজ করতে পারবেন।',
        },
        {
          index: '০৪',
          title: 'আধুনিক প্রযুক্তি',
          description:
            'দ্রুত লোড হয়, মোবাইল ডাটা কম খরচ করে, আর ব্যবসা বড় হলে ওয়েবসাইটও সহজেই বড় করা যায়।',
        },
      ],
    },
    faq: {
      kicker: 'প্রশ্নোত্তর',
      title: 'শুরুর আগে যে প্রশ্নগুলো অনেকেই করেন',
      subtitle: 'সহজ আর খোলামেলা উত্তর।',
      items: [
        {
          id: 'faq-time',
          question: 'ওয়েবসাইট বানাতে কত দিন সময় লাগে?',
          answer:
            'স্টার্টার ল্যান্ডিং পেজ সাধারণত ৩ থেকে ৫ দিনে হয়ে যায়। পূর্ণাঙ্গ বিজনেস ওয়েবসাইটে ৭ থেকে ১০ দিন আর অনলাইন শপে ১০ থেকে ১৫ দিন সময় লাগে।',
        },
        {
          id: 'faq-payment',
          question: 'পেমেন্ট কীভাবে করব?',
          answer:
            'বিকাশ, নগদ বা ব্যাংক ট্রান্সফারে সহজেই পেমেন্ট করতে পারবেন। সাধারণত অল্প অ্যাডভান্স দিয়ে কাজ শুরু করি, আর বাকিটা কাজ বুঝে নেওয়ার সময় দিলেই হয়।',
        },
        {
          id: 'faq-manage',
          question: 'আমি কি নিজেই প্রোডাক্ট বা দাম পরিবর্তন করতে পারব?',
          answer:
            'হ্যাঁ, অবশ্যই। আমরা আপনাকে দেখিয়ে দেব কীভাবে ফোন বা কম্পিউটার থেকে সহজেই নতুন প্রোডাক্ট যোগ করবেন বা দাম বদলাবেন।',
        },
        {
          id: 'faq-chatbot',
          question: 'চ্যাটবট বা অটোমেশনের খরচ কত?',
          answer:
            'কাজের ধরনের ওপর দাম নির্ভর করে। আপনি কী অটোমেট করতে চান সেটা আমাদের মেসেজ করে জানালে আমরা ন্যায্য একটি দাম জানিয়ে দেব।',
        },
        {
          id: 'faq-after',
          question: 'পরে কোনো সমস্যা হলে আপনারা সাহায্য করবেন?',
          answer:
            'অবশ্যই করব। লঞ্চের পর ছোটখাটো সংশোধন আর প্রশ্নের জন্য ফ্রি সাপোর্ট থাকে। আর নিয়মিত আপডেটের জন্য মাসিক ওয়েবসাইট কেয়ারও নিতে পারবেন।',
        },
      ],
    },
    contact: {
      kicker: 'যোগাযোগ',
      title: 'আপনার কাজ নিয়ে কথা বলি',
      subtitle:
        'নিচে ছোট একটি মেসেজ দিন অথবা সরাসরি হোয়াটসঅ্যাপে নক করুন। আমরা দ্রুত উত্তর দেব।',
      emailLabel: 'ইমেইল',
      whatsappLabel: 'হোয়াটসঅ্যাপ',
      whatsappTitle: 'হোয়াটসঅ্যাপে মেসেজ করুন',
      responseNote: 'দ্রুত উত্তর · পরিষ্কার দাম · সহজ পরামর্শ',
      formHeading: 'মেসেজ পাঠান',
      noObligation: 'জানতে কোনো খরচ নেই',
      nameLabel: 'আপনার নাম',
      namePlaceholder: 'আপনার পুরো নাম লিখুন',
      phoneLabel: 'ফোন / হোয়াটসঅ্যাপ নম্বর',
      phonePlaceholder: '01XXXXXXXXX',
      emailInputLabel: 'ইমেইল',
      emailPlaceholder: 'you@example.com',
      businessLabel: 'আপনার পেজ বা ওয়েবসাইটের লিংক',
      businessPlaceholder: 'facebook.com/yourpage বা yourwebsite.com',
      businessHelper: 'আপনার ফেসবুক পেজ বা বর্তমান ওয়েবসাইটের লিংক',
      packageLabel: 'আপনার কী দরকার?',
      customOption: 'চ্যাটবট বা অটোমেশন',
      messageLabel: 'আপনার কাজ সম্পর্কে একটু লিখুন',
      messagePlaceholder:
        'যেমন: আমার ফেসবুকে কাপড়ের পেজ আছে, বিকাশ ও ক্যাশ অন ডেলিভারিসহ একটি অনলাইন শপ চাই...',
      submitLabel: 'মেসেজ পাঠান',
      errors: {
        name: 'দয়া করে আপনার নাম লিখুন।',
        phoneRequired: 'ফোন নম্বর দিন',
        phoneInvalid: 'সঠিক নম্বর দিন, যেমন 01XXXXXXXXX',
        emailRequired: 'দয়া করে আপনার ইমেইল লিখুন।',
        emailInvalid: 'সঠিক ইমেইল ঠিকানা লিখুন।',
        businessRequired: 'পেজ বা ওয়েবসাইটের লিংক দিন',
        message: 'আপনার কী দরকার একটু বিস্তারিত লিখুন (অন্তত ১০টি অক্ষর)।',
      },
      successTitle: (firstName) => `ধন্যবাদ ${firstName}! আপনার মেসেজটি তৈরি আছে।`,
      successBody: (plan) =>
        `আপনার পছন্দ "${plan}" নোট করা হয়েছে। সাথে সাথে আমাদের কাছে পাঠাতে নিচের বাটনে ক্লিক করে হোয়াটসঅ্যাপে পাঠিয়ে দিন।`,
      sendWhatsAppCta: 'হোয়াটসঅ্যাপে পাঠান',
      sendAnotherCta: 'আরেকটি মেসেজ লিখুন',
    },
    footer: {
      tagline:
        'আমরা সহজ ওয়েবসাইট, অনলাইন শপ আর অটোমেশন বানাই যাতে কাস্টমাররা সহজেই আপনাকে খুঁজে পায় আর অর্ডার করতে পারে।',
      navigateHeading: 'পেজসমূহ',
      contactHeading: 'যোগাযোগ',
      whatsappLinkLabel: 'হোয়াটসঅ্যাপ চ্যাট',
      inquiryLinkLabel: 'মেসেজ পাঠান',
      rights: `© ${SITE_CONFIG.copyrightYear} ${SITE_CONFIG.brandName}। সর্বস্বত্ব সংরক্ষিত।`,
      closingNote: 'আপনার ব্যবসার জন্য যত্ন নিয়ে তৈরি।',
    },
    whatsapp: {
      ariaLabel: 'হোয়াটসঅ্যাপে জাইরাসফটের সাথে কথা বলুন',
      prefill:
        'হাই জাইরাসফট, আমি ওয়েবসাইট বা অটোমেশন সার্ভিস সম্পর্কে জানতে চাই।',
      dynamicPrefill: (name, plan, message) =>
        `হাই জাইরাসফট, আমি ${name}। আমি "${plan}" নিয়ে কথা বলতে চাই। ${message}`,
    },
  },
};
