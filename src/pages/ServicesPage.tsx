import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, CheckCircle2 } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { ServicesSection } from '../components/ServicesSection';
import { ConciergeBar, type ConciergeTabId } from '../components/ConciergeBar';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppLink } from '../data/siteConfig';
import { cn } from '../utils/cn';

const STEPS = [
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

export function ServicesPage() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ConciergeTabId>('visa');

  const b2bWa = buildWhatsAppLink(
    lang === 'ar'
      ? 'السلام عليكم، نتواصل معكم بخصوص تنسيق سفر شركات / مجموعة عمرة أو حجوزات جماعية.'
      : 'Hello, we are reaching out regarding corporate travel / group Umrah rates.',
  );

  return (
    <div className="bg-white">
      <PageIntro
        breadcrumbLabel={{ ar: 'الخدمات', en: 'Services' }}
        eyebrow={{ ar: 'حلول سفر متكاملة', en: 'INTEGRATED TRAVEL SOLUTIONS' }}
        title={{ ar: 'خدماتنا', en: 'Our' }}
        highlight={{ ar: 'بوضوح ودقة', en: 'services' }}
        subtitle={{
          ar: 'ست ركائز متخصصة تخدم المسافرين الأفراد والعائلات والطلاب والشركات من قلب المكلا إلى أكثر من 24 وجهة.',
          en: 'Six specialized pillars serving individuals, families, students, and groups from Mukalla to 24+ destinations.',
        }}
      />

      <ServicesSection onSelectService={setActiveTab} hideHeader />

      {/* Quiet 3-Step Process Band */}
      <section className="mx-auto max-w-7xl px-4 py-12 min-[380px]:px-5 sm:px-8 sm:py-16">
        <div className="mb-8 max-w-xl">
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
            {lang === 'ar' ? 'خطوات المعاملة' : 'HOW IT WORKS'}
          </span>
          <h2
            className={cn(
              'mt-2 text-2xl sm:text-3xl font-bold text-ink',
              lang === 'ar' ? 'font-display-ar' : 'font-display-en',
            )}
          >
            {lang === 'ar' ? 'كيف تتم معاملتك؟' : 'How your request is processed'}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="rounded-[24px] bg-surface-soft p-6 ring-1 ring-line"
            >
              <span className="font-mono text-xs font-bold tracking-widest text-brand-amber">
                {step.num}
              </span>
              <h3 className={cn('mt-3 text-[17px] font-bold text-ink', lang === 'ar' ? 'font-display-ar' : 'font-display-en')}>
                {t(step.title)}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">{t(step.desc)}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Calm B2B / Group Umrah Strip (clean takeaway inspired by Iraq Gate) */}
      <section className="mx-auto max-w-7xl px-4 pb-12 min-[380px]:px-5 sm:px-8 sm:pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-sky-wash p-7 ring-1 ring-line sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-brand-blue">
              <CheckCircle2 className="h-4 w-4 text-brand-amber" />
              <span>{lang === 'ar' ? 'الشركات ومجموعات العمرة' : 'CORPORATE & GROUP TRAVEL'}</span>
            </div>
            <h2
              className={cn(
                'mt-2.5 text-xl sm:text-2xl font-bold text-ink',
                lang === 'ar' ? 'font-display-ar' : 'font-display-en',
              )}
            >
              {lang === 'ar'
                ? 'شركة، مكتب فرعي، أو مجموعة عمرة؟ رتّبها معنا بترتيب خاص.'
                : 'Corporate team, partner office, or Umrah group? Get tailored arrangements.'}
            </h2>
          </div>

          <a
            href={b2bWa}
            target="_blank"
            rel="noreferrer"
            className="btn-sheen inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-amber px-6 py-3.5 text-[13.5px] font-bold text-white shadow-[0_12px_26px_-10px_rgba(245,138,31,0.68)] transition hover:bg-brand-amber-deep"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{lang === 'ar' ? 'اطلب عرض مجموعات' : 'Request Group Rate'}</span>
          </a>
        </div>
      </section>

      {/* Live Concierge Form at bottom of Services page */}
      <div className="pb-14 pt-2 sm:pb-20 sm:pt-4">
        <ConciergeBar activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}
