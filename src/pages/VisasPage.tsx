import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { VisaChecker } from '../components/VisaChecker';
import { useLanguage } from '../context/LanguageContext';
import { VISA_FAQS } from '../data/faqs';
import { cn } from '../utils/cn';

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
          {VISA_FAQS.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  aria-expanded={open}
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
