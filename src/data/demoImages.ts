/**
 * Central image registry for all 8 Zairasoft demo websites and portfolio cards.
 *
 * HOW TO SWAP ANY IMAGE:
 * Replace any local path ("/demo-images/...") with another local file path
 * (e.g. "/demo-images/fashion/product-1.jpg") OR a full URL ("https://...").
 * Every demo component and portfolio card reads its images ONLY from this file.
 *
 * Current assets are clean, theme-matched SVG placeholder illustrations
 * (zero text, logos, or real people) so you can replace them anytime with real photos.
 */

export const DEMO_IMAGES = {
  // Portfolio Card Previews (browser-window frame on Home & /portfolio)
  portfolioHoney: '/demo-images/portfolio/honey.svg',
  portfolioFashion: '/demo-images/portfolio/fashion.svg',
  portfolioGym: '/demo-images/portfolio/gym.svg',
  portfolioClinic: '/demo-images/portfolio/clinic.svg',
  portfolioAgency: '/demo-images/portfolio/agency.svg',
  portfolioRestaurant: '/demo-images/portfolio/restaurant.svg',
  portfolioPersonal: '/demo-images/portfolio/personal.svg',
  portfolioCoaching: '/demo-images/portfolio/coaching.svg',

  // Honey Demo (/demo/honey)
  honeyHero: '/demo-images/honey/hero.svg',
  honeyJar500g: '/demo-images/honey/jar-500g.svg',
  honeyJar1kg: '/demo-images/honey/jar-1kg.svg',

  // Fashion Demo (/demo/fashion)
  fashionHero1: '/demo-images/fashion/hero-1.svg',
  fashionHero2: '/demo-images/fashion/hero-2.svg',
  fashionProduct1: '/demo-images/fashion/product-1.svg',
  fashionProduct2: '/demo-images/fashion/product-2.svg',
  fashionProduct3: '/demo-images/fashion/product-3.svg',
  fashionProduct4: '/demo-images/fashion/product-4.svg',
  fashionProduct5: '/demo-images/fashion/product-5.svg',
  fashionProduct6: '/demo-images/fashion/product-6.svg',
  fashionProduct7: '/demo-images/fashion/product-7.svg',
  fashionProduct8: '/demo-images/fashion/product-8.svg',
  fashionProduct9: '/demo-images/fashion/product-9.svg',
  fashionProduct10: '/demo-images/fashion/product-10.svg',
  fashionProduct11: '/demo-images/fashion/product-11.svg',
  fashionProduct12: '/demo-images/fashion/product-12.svg',

  // Gym Demo (/demo/gym)
  gymHero: '/demo-images/gym/hero.svg',
  gymTrainer1: '/demo-images/gym/trainer-1.svg',
  gymTrainer2: '/demo-images/gym/trainer-2.svg',
  gymTrainer3: '/demo-images/gym/trainer-3.svg',
  gymTrainer4: '/demo-images/gym/trainer-4.svg',

  // Clinic Demo (/demo/clinic)
  clinicHero: '/demo-images/clinic/hero.svg',
  clinicDoctor1: '/demo-images/clinic/doctor-1.svg',
  clinicDoctor2: '/demo-images/clinic/doctor-2.svg',
  clinicDoctor3: '/demo-images/clinic/doctor-3.svg',
  clinicDoctor4: '/demo-images/clinic/doctor-4.svg',

  // Agency Demo (/demo/agency)
  agencyHero: '/demo-images/agency/hero.svg',
  agencyWork1: '/demo-images/agency/work-1.svg',
  agencyWork2: '/demo-images/agency/work-2.svg',
  agencyWork3: '/demo-images/agency/work-3.svg',
  agencyWork4: '/demo-images/agency/work-4.svg',
  agencyWork5: '/demo-images/agency/work-5.svg',
  agencyWork6: '/demo-images/agency/work-6.svg',
  agencyTeam1: '/demo-images/agency/team-1.svg',
  agencyTeam2: '/demo-images/agency/team-2.svg',
  agencyTeam3: '/demo-images/agency/team-3.svg',
  agencyTeam4: '/demo-images/agency/team-4.svg',

  // Restaurant Demo (/demo/restaurant)
  restaurantHero: '/demo-images/restaurant/hero.svg',
  restaurantDish1: '/demo-images/restaurant/dish-1.svg',
  restaurantDish2: '/demo-images/restaurant/dish-2.svg',
  restaurantDish3: '/demo-images/restaurant/dish-3.svg',
  restaurantDish4: '/demo-images/restaurant/dish-4.svg',
  restaurantDish5: '/demo-images/restaurant/dish-5.svg',
  restaurantDish6: '/demo-images/restaurant/dish-6.svg',
  restaurantDish7: '/demo-images/restaurant/dish-7.svg',
  restaurantDish8: '/demo-images/restaurant/dish-8.svg',
  restaurantDish9: '/demo-images/restaurant/dish-9.svg',
  restaurantDish10: '/demo-images/restaurant/dish-10.svg',
  restaurantDish11: '/demo-images/restaurant/dish-11.svg',
  restaurantDish12: '/demo-images/restaurant/dish-12.svg',
  restaurantDish13: '/demo-images/restaurant/dish-13.svg',
  restaurantDish14: '/demo-images/restaurant/dish-14.svg',
  restaurantDish15: '/demo-images/restaurant/dish-15.svg',
  restaurantDish16: '/demo-images/restaurant/dish-16.svg',
  restaurantDish17: '/demo-images/restaurant/dish-17.svg',
  restaurantDish18: '/demo-images/restaurant/dish-18.svg',
  restaurantDish19: '/demo-images/restaurant/dish-19.svg',
  restaurantDish20: '/demo-images/restaurant/dish-20.svg',

  // Personal Brand Demo (/demo/personal)
  personalAvatar: '/demo-images/personal/avatar.svg',
  personalWork1: '/demo-images/personal/work-1.svg',
  personalWork2: '/demo-images/personal/work-2.svg',
  personalWork3: '/demo-images/personal/work-3.svg',

  // Coaching Center Demo (/demo/coaching)
  coachingHero: '/demo-images/coaching/hero.svg',
  coachingTeacher1: '/demo-images/coaching/teacher-1.svg',
  coachingTeacher2: '/demo-images/coaching/teacher-2.svg',
  coachingTeacher3: '/demo-images/coaching/teacher-3.svg',
  coachingTeacher4: '/demo-images/coaching/teacher-4.svg',
  coachingTeacher5: '/demo-images/coaching/teacher-5.svg',
  coachingTeacher6: '/demo-images/coaching/teacher-6.svg',
} as const satisfies Record<string, string>;

export type DemoImageKey = keyof typeof DEMO_IMAGES;

export const PORTFOLIO_IMAGE_KEYS = {
  honey: 'portfolioHoney',
  fashion: 'portfolioFashion',
  gym: 'portfolioGym',
  clinic: 'portfolioClinic',
  agency: 'portfolioAgency',
  restaurant: 'portfolioRestaurant',
  personal: 'portfolioPersonal',
  coaching: 'portfolioCoaching',
} as const satisfies Record<string, DemoImageKey>;

export const FASHION_PRODUCT_IMAGE_MAP: Record<string, DemoImageKey> = {
  'blush-cotton-muslin-saree': 'fashionProduct1',
  'midnight-linen-panjabi': 'fashionProduct2',
  'rose-stitch-cotton-kurti': 'fashionProduct3',
  'heavyweight-charcoal-tee': 'fashionProduct4',
  'ivory-gold-border-saree': 'fashionProduct5',
  'soft-olive-everyday-panjabi': 'fashionProduct6',
  'pastel-block-print-three-piece': 'fashionProduct7',
  'crisp-knit-cotton-polo': 'fashionProduct8',
  'dusk-rose-winter-shawl': 'fashionProduct9',
  'everyday-canvas-tote-bag': 'fashionProduct10',
  'washed-indigo-linen-shirt': 'fashionProduct11',
  'cream-festive-panjabi': 'fashionProduct12',
};

export const GYM_TRAINER_IMAGE_KEYS: DemoImageKey[] = [
  'gymTrainer1',
  'gymTrainer2',
  'gymTrainer3',
  'gymTrainer4',
];

export const CLINIC_DOCTOR_IMAGE_MAP: Record<string, DemoImageKey> = {
  'dr-mahmud': 'clinicDoctor1',
  'dr-sultana': 'clinicDoctor2',
  'dr-rahman': 'clinicDoctor3',
  'dr-karim': 'clinicDoctor4',
};

export const AGENCY_WORK_IMAGE_MAP: Record<string, DemoImageKey> = {
  'northwind-consulting': 'agencyWork1',
  'katha-identity': 'agencyWork2',
  'artisan-store': 'agencyWork3',
  'launch-roadmap': 'agencyWork4',
  'workspace-system': 'agencyWork5',
  'visual-launch': 'agencyWork6',
};

export const AGENCY_TEAM_IMAGE_MAP: Record<string, DemoImageKey> = {
  nadia: 'agencyTeam1',
  tanvir: 'agencyTeam2',
  mehjabin: 'agencyTeam3',
  rafiqul: 'agencyTeam4',
};

export const RESTAURANT_DISH_IMAGE_KEYS: DemoImageKey[] = [
  'restaurantDish1',
  'restaurantDish2',
  'restaurantDish3',
  'restaurantDish4',
  'restaurantDish5',
  'restaurantDish6',
  'restaurantDish7',
  'restaurantDish8',
  'restaurantDish9',
  'restaurantDish10',
  'restaurantDish11',
  'restaurantDish12',
  'restaurantDish13',
  'restaurantDish14',
  'restaurantDish15',
  'restaurantDish16',
  'restaurantDish17',
  'restaurantDish18',
  'restaurantDish19',
  'restaurantDish20',
];

export const PERSONAL_WORK_IMAGE_MAP: Record<string, DemoImageKey> = {
  'sample-pricing-reset': 'personalWork1',
  'sample-content-rhythm': 'personalWork2',
  'sample-lead-tracker': 'personalWork3',
};

export const COACHING_TEACHER_IMAGE_MAP: Record<string, DemoImageKey> = {
  t1: 'coachingTeacher1',
  t2: 'coachingTeacher2',
  t3: 'coachingTeacher3',
  t4: 'coachingTeacher4',
  t5: 'coachingTeacher5',
  t6: 'coachingTeacher6',
};
