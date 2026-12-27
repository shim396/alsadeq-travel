export type Lang = 'ar' | 'en';

export interface LocalizedText {
  ar: string;
  en: string;
}

/**
 * Central configuration file for Al-Sadeq Travel & Tourism.
 * Edit contact info, trust metrics, founding year, or airlines right here —
 * changes propagate cleanly across the whole bilingual website.
 */
export const SITE_CONFIG = {
  brand: {
    name: {
      ar: 'وكالة الصادق للسفريات والسياحة',
      en: 'Al-Sadeq Travel & Tourism',
    },
    shortName: {
      ar: 'الصادق',
      en: 'Al-Sadeq',
    },
    tagline: {
      ar: 'وخدمات الحج والعمرة والزيارة والنقل البري',
      en: 'Hajj, Umrah, Visa Services & International Land Transport',
    },
    foundedYear: 2023, // Google يشير إلى: أكثر من 3 أعوام في المجال (عدّل السنة الفعلية إن اختلفت)
    iataHint: 'RIY · HQ',
  },
  contact: {
    whatsappNumber: '967777940008',
    whatsappDisplay: '+967 777 940 008',
    instagramHandle: 'alsadeq_travel',
    instagramUrl: 'https://www.instagram.com/alsadeq_travel/',
    whatsappUrl: 'https://wa.me/967777940008',
    address: {
      ar: 'المكلا – فوه – المساكن – الشارع العام – بجانب مركز جامعة حضرموت لطب الأسرة',
      en: 'Al-Mukalla – Fuwah – Al-Masaken – Main Street, next to Hadhramout University Family Medicine Center',
    },
    shortLocation: {
      ar: 'المكلا، حضرموت، اليمن',
      en: 'Mukalla, Hadhramout, Yemen',
    },
    hours: {
      ar: 'السبت – الخميس · 8:30 صباحاً – 9:00 مساءً',
      en: 'Sat – Thu · 8:30 AM – 9:00 PM (UTC+3)',
    },
    coordinates: {
      lat: 14.484289661697522,
      lng: 49.04461710615157,
      label: '14.4843° N, 49.0446° E',
    },
    googleMapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d965.7517405181197!2d49.04461710615157!3d14.484289661697522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3de8e16a803cfd0d%3A0x42609b416b96740b!2z2YjZg9in2YTYqSDYp9mE2LXYp9iv2YIg2YTZhNiz2YHYsdmK2KfYqiDZiNin2YTYs9mK2KfYrdipIC8g2KfZhNmF2LHZg9iyINin2YTYsdim2YrYs9mK!5e0!3m2!1sar!2s!4v1798363671418!5m2!1sar!2s',
    googleMapsDirectUrl:
      'https://www.google.com/maps/search/?api=1&query=14.484289661697522,49.04461710615157',
  },

  /**
   * أرقام ثقة مبدئية قابلة للتعديل بسهولة من هنا
   */
  metrics: [
    {
      value: '+3',
      label: { ar: 'أعوام من الخبرة في المجال', en: 'Years in Travel & Visas' },
      placeholderNote: false, // مطابق لملف Google التجاري: أكثر من 3 أعوام في المجال
    },
    {
      value: '+28.7K',
      label: { ar: 'متابع يثق بنا على إنستغرام', en: 'Trusted Instagram Followers' },
      placeholderNote: false, // رقم حقيقي من الحساب
    },
    {
      value: '+24',
      label: { ar: 'وجهة عالمية وعربية ومحلية', en: 'Global, Arab & Local Destinations' },
      placeholderNote: false, // من هايلايتس الحساب الفعلية
    },
    {
      value: '+18K',
      label: { ar: 'معاملة وتذكرة منجزة بنجاح', en: 'Visas & Tickets Issued' },
      placeholderNote: true,
    },
  ],

  /**
   * أبرز شركات الطيران (قابلة للتعديل في أي وقت)
   */
  airlines: [
    { code: 'IY', name: { ar: 'الخطوط الجوية اليمنية', en: 'Yemenia Airways' } },
    { code: 'SV', name: { ar: 'الخطوط السعودية', en: 'SAUDIA' } },
    { code: 'QR', name: { ar: 'الخطوط القطرية', en: 'Qatar Airways' } },
    { code: 'EK', name: { ar: 'طيران الإمارات', en: 'Emirates' } },
    { code: 'TK', name: { ar: 'الخطوط التركية', en: 'Turkish Airlines' } },
    { code: 'MS', name: { ar: 'مصر للطيران', en: 'EgyptAir' } },
    { code: 'EY', name: { ar: 'الاتحاد للطيران', en: 'Etihad Airways' } },
    { code: 'FZ', name: { ar: 'فلاي دبي', en: 'flydubai' } },
    { code: 'G9', name: { ar: 'العربية للطيران', en: 'Air Arabia' } },
    { code: 'WY', name: { ar: 'الطيران العُماني', en: 'Oman Air' } },
    { code: 'RJ', name: { ar: 'الملكية الأردنية', en: 'Royal Jordanian' } },
  ],
} as const;

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
