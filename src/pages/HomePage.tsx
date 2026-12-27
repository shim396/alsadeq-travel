import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpLeft,
  ArrowUpRight,
  FileCheck2,
  Landmark,
  Plane,
  Star,
} from 'lucide-react';
import { HeroReveal } from '../components/HeroReveal';
import { ConciergeBar, type ConciergeTabId } from '../components/ConciergeBar';
import { TrustStrip } from '../components/TrustStrip';
import { DESTINATIONS } from '../data/destinations';
import { GOOGLE_REVIEWS_META } from '../data/reviews';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../utils/cn';

const FEATURED_SERVICES = [
  {
    id: 'visa',
    icon: FileCheck2,
    title: {
      ar: 'السفارة السعودية والتأشيرات',
      en: 'Saudi Embassy & Global Visas',
    },
    desc: {
      ar: 'مراجعة دقيقة للملفات وإنجاز تأشيرات الزيارة، السياحة، العلاج، والعمل بمتابعة يومية.',
      en: 'Accurate document checks and daily follow-up across embassy, tourist, medical, and work visas.',
    },
    link: '/visas',
  },
  {
    id: 'umrah',
    icon: Landmark,
    title: {
      ar: 'برامج العمرة والحج والزيارة',
      en: 'Hajj, Umrah & Visit Programs',
    },
    desc: {
      ar: 'رحلات روحانية مرتّبة تشمل التأشيرة، الإقامة القريبة من الحرم، والنقل المريح.',
      en: 'Serene itineraries covering visas, close-proximity hotels, and smooth transport.',
    },
    link: '/services',
  },
  {
    id: 'flight',
    icon: Plane,
    title: {
      ar: 'حجوزات الطيران والفنادق',
      en: 'Flights & Luxury Stays',
    },
    desc: {
      ar: 'أفضل المسارات الدولية والداخلية على أبرز شركات الطيران مع خيارات إقامة مختارة.',
      en: 'Best air routes across leading carriers paired with hand-picked city and resort stays.',
    },
    link: '/services',
  },
];

/**
 * Ultra-pure, breathing Homepage (/).
 * ONLY 5 focused moments — zero vertical bloat or visual crowding:
 * 1. Signature Hero tear reveal
 * 2. Floating Smart Concierge Bar
 * 3. Trust pillars, airline marquee & counters
 * 4. Curated 3-card Services teaser -> /services
 * 5. Curated 3-card Destinations teaser -> /destinations
 */
export function HomePage() {
  const { lang, isRtl, t } = useLanguage();
  const [conciergeTab, setConciergeTab] = useState<ConciergeTabId>('visa');

  const topDestinations = DESTINATIONS.slice(0, 3);

  return (
    <>
      <HeroReveal />
      <ConciergeBar activeTab={conciergeTab} onTabChange={setConciergeTab} />
      <TrustStrip />

      {/* === CURATED 3-CARD SERVICES TEASER === */}
      <section className="mx-auto max-w-7xl px-4 pt-14 pb-10 min-[380px]:px-5 sm:px-8 sm:pt-20 sm:pb-12">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
              {lang === 'ar' ? 'أبرز خدماتنا' : 'CORE SERVICES'}
            </span>
            <h2
              className={cn(
                'mt-2.5 text-[26px] min-[380px]:text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-[1.16]',
                lang === 'ar' ? 'font-display-ar' : 'font-display-en',
              )}
            >
              {lang === 'ar' ? 'كل ما تحتاجه رحلتك' : 'Everything your journey needs'}
            </h2>
          </div>

          <Link
            to="/services"
            className="group inline-flex self-start items-center gap-2 rounded-full bg-surface-soft px-4 py-2.5 text-[13px] font-semibold text-ink ring-1 ring-line transition hover:bg-sky-wash hover:ring-brand-blue/40 sm:self-auto"
          >
            <span>{lang === 'ar' ? 'استكشف جميع الخدمات (6)' : 'View all 6 services'}</span>
            {isRtl ? (
              <ArrowUpLeft className="h-4 w-4 text-brand-amber transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            ) : (
              <ArrowUpRight className="h-4 w-4 text-brand-amber transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {FEATURED_SERVICES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.36, delay: idx * 0.05 }}
              >
                <Link
                  to={item.link}
                  className="group flex h-full flex-col justify-between rounded-[26px] bg-white p-6 sm:p-7 ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:ring-brand-blue/40 hover:shadow-[0_22px_48px_-28px_rgba(20,24,31,0.16)]"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-wash text-brand-blue transition-colors group-hover:bg-brand-amber group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                    <h3
                      className={cn(
                        'mt-5 text-[18px] font-bold text-ink leading-snug',
                        lang === 'ar' ? 'font-display-ar' : 'font-display-en',
                      )}
                    >
                      {t(item.title)}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.75] text-ink-muted">
                      {t(item.desc)}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-blue">
                    <span>{lang === 'ar' ? 'التفاصيل والمتطلبات' : 'Explore details'}</span>
                    {isRtl ? (
                      <ArrowUpLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    )}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* === CURATED 3-CARD DESTINATIONS TEASER === */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-14 min-[380px]:px-5 sm:px-8 sm:pt-14 sm:pb-20">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
              {lang === 'ar' ? 'أبرز الوجهات' : 'TOP ROUTES'}
            </span>
            <h2
              className={cn(
                'mt-2.5 text-[26px] min-[380px]:text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-[1.16]',
                lang === 'ar' ? 'font-display-ar' : 'font-display-en',
              )}
            >
              {lang === 'ar' ? 'الوجهات الأكثر طلباً' : 'Most requested destinations'}
            </h2>
          </div>

          <Link
            to="/destinations"
            className="btn-sheen group inline-flex self-start items-center gap-2 rounded-full bg-brand-amber px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_24px_-10px_rgba(245,138,31,0.68)] transition hover:bg-brand-amber-deep sm:self-auto"
          >
            <span>{lang === 'ar' ? 'تصفّح +24 وجهة' : 'Explore 24+ routes'}</span>
            {isRtl ? <ArrowUpLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
          </Link>
        </div>

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0">
          {topDestinations.map((dest, idx) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.36, delay: idx * 0.05 }}
              className="w-[78vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none"
            >
              <Link
                to="/destinations"
                className="group relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-[26px] ring-1 ring-line transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(20,24,31,0.3)]"
              >
                <div className={cn('absolute inset-0 bg-gradient-to-br', dest.gradient)}>
                  <img
                    src={dest.imageUrl}
                    alt={t(dest.name)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C3B61]/85 via-[#0C3B61]/15 to-transparent" />
                </div>

                <div className="relative z-10 flex items-center justify-between p-4">
                  <span
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/16 px-2.5 py-1 font-mono text-[10.5px] font-medium text-white ring-1 ring-white/25 backdrop-blur-md"
                  >
                    <span>{dest.isoCode}</span>
                    <span className="h-1 w-1 rounded-full bg-brand-amber" />
                    <span>{dest.airportCode}</span>
                  </span>
                </div>

                <div className="relative z-10 p-5">
                  <h3
                    className={cn(
                      'text-xl font-bold text-white',
                      lang === 'ar' ? 'font-display-ar' : 'font-display-en',
                    )}
                  >
                    {t(dest.name)}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-[12px] text-white/80">{t(dest.subtitle)}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Whisper-clean Dual Shortcut Strip to Visa Tool & Google Reviews */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            to="/visas"
            className="group flex items-center justify-between gap-4 rounded-[24px] bg-surface-soft px-6 py-5 ring-1 ring-line transition hover:bg-sky-wash hover:ring-brand-blue/35"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
                {lang === 'ar' ? 'أداة فحص التأشيرات' : 'VISA CHECKLIST'}
              </p>
              <p className={cn('mt-1 text-[16px] font-bold text-ink', lang === 'ar' ? 'font-display-ar' : 'font-display-en')}>
                {lang === 'ar' ? 'تأكّد من أوراق تأشيرتك قبل التقديم' : 'Check your required visa documents'}
              </p>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink ring-1 ring-line transition group-hover:bg-brand-amber group-hover:text-white group-hover:ring-brand-amber">
              {isRtl ? <ArrowUpLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
            </span>
          </Link>

          <Link
            to="/contact#reviews"
            className="group flex items-center justify-between gap-4 rounded-[24px] bg-surface-soft px-6 py-5 ring-1 ring-line transition hover:bg-sky-wash hover:ring-brand-blue/35"
          >
            <div>
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5 text-brand-amber">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-current" />
                  ))}
                </div>
                <span className="font-mono text-[11px] font-bold text-ink" dir="ltr">
                  {GOOGLE_REVIEWS_META.averageRating}
                </span>
              </div>
              <p className={cn('mt-1 text-[16px] font-bold text-ink', lang === 'ar' ? 'font-display-ar' : 'font-display-en')}>
                {lang === 'ar' ? 'تقييمات المسافرين وموقع المكتب الرئيسي' : 'Traveler reviews & Mukalla HQ map'}
              </p>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink ring-1 ring-line transition group-hover:bg-brand-blue group-hover:text-white group-hover:ring-brand-blue">
              {isRtl ? <ArrowUpLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
