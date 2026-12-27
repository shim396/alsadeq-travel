import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { VisaChecker } from '../components/VisaChecker';
import { useLanguage } from '../context/LanguageContext';
import type { LocalizedText } from '../data/siteConfig';
import { cn } from '../utils/cn';

const FAQS: { q: LocalizedText; a: LocalizedText }[] = [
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

export function VisasPage() {
  const { lang, t } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-white">
      <PageIntro
        breadcrumbLabel={{ ar: 'التأشيرات', en: 'Visas' }}
        eyebrow={{ ar: 'معاملات السفارة السعودية والتأشيرات', en: 'SAUDI EMBASSY & GLOBAL VISAS' }}
        title={{ ar: 'التأشيرات', en: 'Visas made' }}
        highlight={{ ar: 'بشفافية تامة', en: 'clear' }}
        subtitle={{
          ar: 'جهّز ملفك بدقة قبل التقديم عبر أداة فحص المستندات التفاعلية، وتواصل معنا لتأكيد المتطلبات النهائية فوراً.',
          en: 'Prepare your file accurately using our interactive checklist before submitting, then confirm details directly with our specialists.',
        }}
      />

      <VisaChecker hideHeader />

      {/* Quiet Transparency + FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 pb-16 min-[380px]:px-5 sm:px-8 sm:pb-24">
        <div className="mb-10 flex items-start gap-3.5 rounded-[24px] bg-sky-wash p-5 ring-1 ring-line">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
          <p className="text-[13.5px] leading-relaxed text-ink-muted">
            {lang === 'ar'
              ? 'ملاحظة شفافية: نراجع كل ملف بعناية مسبقة لتقليل احتمالية النقص أو التأخير، بينما تبقى قرارات الموافقة النهائية والرسوم الرسمية خاضعة للوائح السفارات والجهات المختصة.'
              : 'Transparency note: We pre-check every file to minimize delays or missing paperwork; final approvals and official fees remain subject to each embassy’s regulations.'}
          </p>
        </div>

        <h2
          className={cn(
            'mb-6 text-2xl sm:text-3xl font-bold text-ink',
            lang === 'ar' ? 'font-display-ar' : 'font-display-en',
          )}
        >
          {lang === 'ar' ? 'أسئلة شائعة قبل التقديم' : 'Frequently Asked Questions'}
        </h2>

        <div className="divide-y divide-line overflow-hidden rounded-[26px] bg-white ring-1 ring-line">
          {FAQS.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 sm:p-6 text-start transition hover:bg-surface-soft"
                >
                  <span className={cn('text-[15px] font-bold text-ink', lang === 'ar' ? 'font-display-ar' : 'font-display-en')}>
                    {t(item.q)}
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 shrink-0 text-ink-subtle transition-transform duration-200',
                      open && 'rotate-180 text-brand-amber',
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 sm:px-6 sm:pb-6 text-[13.5px] leading-[1.8] text-ink-muted">
                        {t(item.a)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
