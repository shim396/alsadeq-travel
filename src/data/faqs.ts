import type { LocalizedText } from './siteConfig';

export interface FaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

/**
 * Single source of truth for visa FAQs.
 * Ready to be loaded dynamically from the backend/admin dashboard later.
 */
export const VISA_FAQS: FaqItem[] = [
  {
    q: {
      ar: 'هل يمكنني التأكد من المتطلبات قبل تسليم الجواز؟',
      en: 'Can I confirm requirements before submitting my passport?',
    },
    a: {
      ar: 'نعم بالتأكيد. استخدم أداة الجاهزية أعلاه وحدّد الأوراق المتوفرة لديك، ثم أرسلها لنا عبر واتساب ليؤكد فريقنا القائمة النهائية قبل أي خطوة.',
      en: 'Yes. Use the readiness tool above, tick what you have, and send it via WhatsApp so our specialists confirm the exact list first.',
    },
  },
  {
    q: {
      ar: 'ما أنواع معاملات السفارة السعودية التي تتابعونها؟',
      en: 'Which Saudi embassy transactions do you handle?',
    },
    a: {
      ar: 'نتابع معاملات الزيارة العائلية والتجارية، التأشيرات الصادرة، التصديقات والفحص الطبي عند الحاجة، بالإضافة إلى برامج العمرة وحجوزات الطيران والنقل البري.',
      en: 'We handle family & business visit filings, issued visa processing, attestations/medical checks when required, plus Umrah, flights, and overland travel.',
    },
  },
  {
    q: {
      ar: 'هل رسوم التأشيرة مضمونة أو مستردة في حال الرفض؟',
      en: 'Are embassy visa fees refundable in case of rejection?',
    },
    a: {
      ar: 'تخضع الرسوم والقرارات لأنظمة السفارات والجهات المختصة بكل دولة. لذلك نراجع ملفك بدقة مسبقة لرفع نسبة القبول ونوضّح لك كل الشروط بشفافية قبل الدفع.',
      en: 'Embassy decisions and official fees are governed by each country’s authorities. We pre-review every file carefully and explain all terms transparently before payment.',
    },
  },
  {
    q: {
      ar: 'كم تستغرق معاملة التأشيرة عادةً؟',
      en: 'How long does visa processing usually take?',
    },
    a: {
      ar: 'تختلف حسب الوجهة ونوع التأشيرة والموسم (من 2–5 أيام لبعض التأشيرات السريعة مثل الإمارات، إلى 5–14 يوماً لبعض الدول الأخرى). نعطيك مدة تقديرية دقيقة لحظة استلام ملفك.',
      en: 'It varies by country, category, and season (from 2–5 days for express visas like UAE, up to 5–14 days for others). We provide a tailored estimate on review.',
    },
  },
];
