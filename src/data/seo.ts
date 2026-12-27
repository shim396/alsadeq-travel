import type { LocalizedText } from './siteConfig';

/**
 * Primary production origin (Vercel). Update here if a custom domain is attached.
 */
export const DEFAULT_SITE_URL = 'https://alsadeq-travel.vercel.app';

export interface RouteSeoMeta {
  title: LocalizedText;
  description: LocalizedText;
}

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    title: {
      ar: 'وكالة الصادق للسفريات والسياحة | من المكلا إلى العالم',
      en: 'Al-Sadeq Travel & Tourism | From Mukalla to the World',
    },
    description: {
      ar: 'وكالة الصادق للسفريات والسياحة في المكلا — معاملات السفارة السعودية، جميع أنواع التأشيرات، حجوزات الطيران والفنادق، برامج العمرة والزيارة، الدراسة بالخارج، والنقل البري الدولي لأكثر من 24 وجهة.',
      en: 'Al-Sadeq Travel & Tourism in Mukalla — Saudi embassy transactions, global visas, flights, hotels, Umrah packages, study abroad, and international land transport to 24+ destinations.',
    },
  },
  '/services': {
    title: {
      ar: 'الخدمات | وكالة الصادق للسفريات والسياحة',
      en: 'Services | Al-Sadeq Travel & Tourism',
    },
    description: {
      ar: 'ست خدمات متخصصة: معاملات السفارة السعودية والتأشيرات، برامج العمرة والحج والزيارة، حجوزات الطيران، الفنادق والبرامج السياحية، الدراسة بالخارج، والنقل البري الدولي.',
      en: 'Six specialized services: Saudi embassy & visa processing, Hajj & Umrah packages, flights, hotels & tours, study abroad, and international land transport.',
    },
  },
  '/destinations': {
    title: {
      ar: 'الوجهات (+24 وجهة) | وكالة الصادق للسفريات والسياحة',
      en: 'Destinations (24+ Routes) | Al-Sadeq Travel & Tourism',
    },
    description: {
      ar: 'تصفّح أكثر من 24 وجهة فعلية تنطلق من المكلا: السعودية، مصر، الإمارات، قطر، عُمان، تركيا، سنغافورة، ماليزيا، المالديف، العراق، الأردن، محمية حوف والرحلات الداخلية.',
      en: 'Explore 24+ active destinations from Mukalla: Saudi Arabia, Egypt, UAE, Qatar, Oman, Turkey, Singapore, Malaysia, Maldives, Iraq, Jordan, Hawf, and domestic Yemen trips.',
    },
  },
  '/visas': {
    title: {
      ar: 'التأشيرات وفحص جاهزية الأوراق | وكالة الصادق للسفريات والسياحة',
      en: 'Visas & Document Checklist | Al-Sadeq Travel & Tourism',
    },
    description: {
      ar: 'تأكّد من أوراقك قبل التقديم عبر أداة فحص جاهزية المستندات التفاعلية لمعاملات السفارة السعودية، مصر، سنغافورة، ماليزيا، الإمارات، تركيا، قطر والأردن.',
      en: 'Verify required paperwork before applying with our interactive checklist for Saudi Embassy, Egypt, Singapore, Malaysia, UAE, Turkey, Qatar, and Jordan visas.',
    },
  },
  '/contact': {
    title: {
      ar: 'تواصل معنا وآراء العملاء | وكالة الصادق للسفريات والسياحة',
      en: 'Contact & Reviews | Al-Sadeq Travel & Tourism',
    },
    description: {
      ar: 'تواصل مع المركز الرئيسي لوكالة الصادق في المكلا – فوه – المساكن، واستعرض الموقع على خرائط Google وتقييمات المسافرين الحقيقية (4.7 من 5).',
      en: 'Reach Al-Sadeq Travel headquarters in Al-Mukalla – Fuwah – Al-Masaken, view our Google Maps location, and read verified client reviews (4.7/5).',
    },
  },
};
