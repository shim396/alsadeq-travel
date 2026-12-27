import type { LocalizedText } from './siteConfig';

export interface ReviewItem {
  id: string;
  author: LocalizedText;
  service: LocalizedText;
  rating: number;
  dateLabel: LocalizedText;
  text: LocalizedText;
  source: 'Google';
}

/**
 * Real Google Business reviews for وكالة الصادق للسفريات والسياحة / المركز الرئيسي
 * (exact ratings, names, and visible text from Google Search screenshots).
 */
export const GOOGLE_REVIEWS_META = {
  averageRating: 4.7,
  totalReviews: 13,
  isPlaceholder: false,
};

export const REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: { ar: 'Sada Alrooh', en: 'Sada Alrooh' },
    service: { ar: 'تنظيم رحلات وحجوزات', en: 'Trips & Bookings' },
    rating: 5,
    dateLabel: { ar: 'مراجعة Google · قبل شهرين', en: 'Google Review · 2 months ago' },
    text: {
      ar: 'من أفضل وكالات السفريات التي تعاملت معها! أمانة / سرعة / مصداقية / تعامل ممتاز. احترافية عالية في تنظيم الرحلات، سرعة في إنهاء الحجوزات، ومصداقية تامة.',
      en: 'One of the finest travel agencies I have dealt with! Honesty, speed, credibility, and excellent service. Highly professional trip organization and fast booking turnaround.',
    },
    source: 'Google',
  },
  {
    id: 'r2',
    author: { ar: 'فطومه فيصل', en: 'Fatoumah Faisal' },
    service: { ar: 'عميلة موثّقة', en: 'Verified Client' },
    rating: 5,
    dateLabel: { ar: 'مراجعة Google · قبل 4 أسابيع', en: 'Google Review · 4 weeks ago' },
    text: {
      ar: 'معاملتهم ممتازة.',
      en: 'Their service is excellent.',
    },
    source: 'Google',
  },
  {
    id: 'r3',
    author: { ar: 'Ahmed Basuliman', en: 'Ahmed Basuliman' },
    service: { ar: 'تخليص معاملات', en: 'Document Processing' },
    rating: 5,
    dateLabel: { ar: 'مراجعة Google · قبل سنة', en: 'Google Review · 1 year ago' },
    text: {
      ar: 'دقة وسرعة في المعاملات وتعامل رائع.',
      en: 'Accuracy, fast processing, and wonderful service.',
    },
    source: 'Google',
  },
  {
    id: 'r4',
    author: { ar: 'مازن سعيد ابوبكر بالصقع', en: 'Mazen Saeed Abubakar' },
    service: { ar: 'إنجاز معاملات', en: 'Visa & Filing' },
    rating: 5,
    dateLabel: { ar: 'مراجعة Google · قبل 3 سنوات', en: 'Google Review · 3 years ago' },
    text: {
      ar: 'تعاون ومعاملة رائعة وإنجاز سريع للمعاملات، شكراً لكم.',
      en: 'Great cooperation, wonderful treatment, and fast processing of transactions. Thank you.',
    },
    source: 'Google',
  },
];
