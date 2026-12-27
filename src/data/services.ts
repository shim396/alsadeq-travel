import type { ConciergeTabId } from '../components/ConciergeBar';
import type { LocalizedText } from './siteConfig';

export interface ServiceItem {
  id: ConciergeTabId;
  code: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  desc: LocalizedText;
  shortDesc: LocalizedText;
  tags: LocalizedText[];
  homeLink: string;
  featured?: boolean;
  featuredOnHome?: boolean;
}

export interface ProcessStepItem {
  num: string;
  title: LocalizedText;
  desc: LocalizedText;
}

/**
 * Single source of truth for Al-Sadeq services (shared by HomePage teaser and ServicesSection).
 * Ready to be swapped for an API response when the admin dashboard is connected.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: 'visa',
    code: '01',
    featured: true,
    featuredOnHome: true,
    homeLink: '/visas',
    title: {
      ar: 'معاملات السفارة السعودية وجميع أنواع التأشيرات',
      en: 'Saudi Embassy Transactions & Global Visas',
    },
    shortTitle: {
      ar: 'السفارة السعودية والتأشيرات',
      en: 'Saudi Embassy & Global Visas',
    },
    desc: {
      ar: 'الركيزة الأولى لثقة عملائنا — نراجع أوراقك بدقة وننجز تأشيرات الزيارة، السياحة، العلاج، والعمل لأكثر من 22 دولة بمتابعة يومية شفافة.',
      en: 'Our flagship specialty — accurate document review and daily follow-up for Saudi embassy transactions, tourist, medical, visit, and business visas across 22+ countries.',
    },
    shortDesc: {
      ar: 'مراجعة دقيقة للملفات وإنجاز تأشيرات الزيارة، السياحة، العلاج، والعمل بمتابعة يومية.',
      en: 'Accurate document checks and daily follow-up across embassy, tourist, medical, and work visas.',
    },
    tags: [
      { ar: 'السفارة السعودية', en: 'Saudi Embassy' },
      { ar: 'تأشيرات إلكترونية', en: 'e-Visas' },
      { ar: 'مراجعة قبل التقديم', en: 'Pre-Check' },
    ],
  },
  {
    id: 'umrah',
    code: '02',
    featuredOnHome: true,
    homeLink: '/services',
    title: {
      ar: 'برامج العمرة والحج والزيارة',
      en: 'Hajj, Umrah & Visit Programs',
    },
    shortTitle: {
      ar: 'برامج العمرة والحج والزيارة',
      en: 'Hajj, Umrah & Visit Programs',
    },
    desc: {
      ar: 'رحلات روحانية مرتّبة تشمل التأشيرة، الإقامة القريبة من الحرم، والنقل المريح للأفراد والعائلات.',
      en: 'Serene, thoughtfully arranged itineraries covering visas, close-proximity hotels, and smooth transport.',
    },
    shortDesc: {
      ar: 'رحلات روحانية مرتّبة تشمل التأشيرة، الإقامة القريبة من الحرم، والنقل المريح.',
      en: 'Serene itineraries covering visas, close-proximity hotels, and smooth transport.',
    },
    tags: [{ ar: 'اقتصادي & VIP', en: 'Economy & VIP' }],
  },
  {
    id: 'flight',
    code: '03',
    featuredOnHome: true,
    homeLink: '/services',
    title: {
      ar: 'حجوزات الطيران الدولية والداخلية',
      en: 'Global & Domestic Flights',
    },
    shortTitle: {
      ar: 'حجوزات الطيران والفنادق',
      en: 'Flights & Luxury Stays',
    },
    desc: {
      ar: 'مقارنة المسارات الأفضل ومرونة التعديل والحجز الفوري على أبرز الخطوط الإقليمية والعالمية.',
      en: 'Smart routing comparisons, flexible changes, and fast issuance across regional and global airlines.',
    },
    shortDesc: {
      ar: 'أفضل المسارات الدولية والداخلية على أبرز شركات الطيران مع خيارات إقامة مختارة.',
      en: 'Best air routes across leading carriers paired with hand-picked city and resort stays.',
    },
    tags: [{ ar: 'إصدار فوري', en: 'Instant Issue' }],
  },
  {
    id: 'hotel',
    code: '04',
    homeLink: '/services',
    title: {
      ar: 'الفنادق والبرامج السياحية',
      en: 'Hotels & Travel Packages',
    },
    shortTitle: {
      ar: 'الفنادق والبرامج السياحية',
      en: 'Hotels & Travel Packages',
    },
    desc: {
      ar: 'حجوزات منتجعات وفنادق مختارة بعناية لشهر العسل، العائلات، ورحلات الأعمال في آسيا والخليج.',
      en: 'Hand-picked resorts and city hotels for honeymoons, family holidays, and executive trips.',
    },
    shortDesc: {
      ar: 'حجوزات منتجعات وفنادق مختارة لشهر العسل والعائلات ورحلات الأعمال.',
      en: 'Hand-picked resorts and city hotels for honeymoons, families, and business travel.',
    },
    tags: [{ ar: 'برامج مخصصة', en: 'Tailor-Made' }],
  },
  {
    id: 'study',
    code: '05',
    homeLink: '/services',
    title: {
      ar: 'الدراسة بالخارج',
      en: 'Study Abroad Pathways',
    },
    shortTitle: {
      ar: 'الدراسة بالخارج',
      en: 'Study Abroad Pathways',
    },
    desc: {
      ar: 'تأشيرة الطالب، تنسيق السفر، وخيارات الوجهات التعليمية المميزة مثل ماليزيا، سنغافورة، ومصر.',
      en: 'Student visa guidance, flight scheduling, and arrival prep for Malaysia, Singapore, Egypt, and more.',
    },
    shortDesc: {
      ar: 'تأشيرة الطالب وتنسيق السفر إلى ماليزيا وسنغافورة ومصر وغيرها.',
      en: 'Student visa guidance and arrival prep for Malaysia, Singapore, Egypt, and more.',
    },
    tags: [{ ar: 'إرشاد طلابي', en: 'Student Support' }],
  },
  {
    id: 'land',
    code: '06',
    homeLink: '/services',
    title: {
      ar: 'النقل البري الدولي والرحلات الداخلية',
      en: 'Land Transport & Yemen Trips',
    },
    shortTitle: {
      ar: 'النقل البري والرحلات الداخلية',
      en: 'Land Transport & Yemen Trips',
    },
    desc: {
      ar: 'رحلات برية مريحة بين اليمن والخليج، بالإضافة إلى برامجنا الطبيعية المميزة لمحمية حوف وسقطرى.',
      en: 'Comfortable overland routes linking Yemen and the Gulf, plus scenic domestic trips to Hawf & Socotra.',
    },
    shortDesc: {
      ar: 'رحلات برية مريحة بين اليمن والخليج وبرامج حوف وسقطرى.',
      en: 'Comfortable overland routes and scenic domestic trips to Hawf & Socotra.',
    },
    tags: [{ ar: 'حوف · صلالة · الرياض', en: 'Hawf · Salalah · Riyadh' }],
  },
];

export const FEATURED_SERVICES = SERVICES.filter((s) => s.featuredOnHome);

export const SERVICE_STEPS: ProcessStepItem[] = [
  {
    num: '01',
    title: { ar: 'اختر خدمتك وأرسل تفاصيلك', en: 'Share your travel details' },
    desc: { ar: 'عبر شريط التخطيط الذكي أو واتساب مباشرةً خلال أقل من دقيقة.', en: 'Send a pre-formatted WhatsApp inquiry in under a minute.' },
  },
  {
    num: '02',
    title: { ar: 'نراجع الأوراق ونجهّز الخيارات', en: 'We verify & curate options' },
    desc: { ar: 'نتأكد من مطابقة المستندات ونقارن لك أفضل مسارات الطيران والإقامة.', en: 'We check documents and present the clearest fare & stay options.' },
  },
  {
    num: '03',
    title: { ar: 'استلم تذكرتك أو تأشيرتك', en: 'Receive your ticket or visa' },
    desc: { ar: 'متابعة مستمرة حتى استلام الجواز أو التأشيرة ومغادرتك بالسلامة.', en: 'Continuous updates right up to passport collection and departure.' },
  },
];
