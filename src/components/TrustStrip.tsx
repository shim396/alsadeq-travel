import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, BadgeCheck, Compass, Globe2, Headphones, ShieldCheck, Users, Wallet } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { cn } from '../utils/cn';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: { ar: 'معاملات موثّقة', en: 'Verified Filing' },
    desc: { ar: 'متابعة دقيقة لدى السفارات والجهات المختصة', en: 'Precision tracking with embassies & partners' },
  },
  {
    icon: Headphones,
    title: { ar: 'تواصل شخصي مباشر', en: 'Direct Concierge' },
    desc: { ar: 'فريق حقيقي معك خطوة بخطوة عبر واتساب', en: 'Real specialists beside you via WhatsApp' },
  },
  {
    icon: Wallet,
    title: { ar: 'وضوح تام في الأسعار', en: 'Transparent Pricing' },
    desc: { ar: 'خيارات طيران وإقامة مرنة بدون رسوم خفية', en: 'Flexible fares & stays with zero hidden fees' },
  },
  {
    icon: Compass,
    title: { ar: 'تغطية +24 وجهة', en: '24+ Destinations' },
    desc: { ar: 'من الخليج ومصر حتى آسيا والجزر واليمن', en: 'From the Gulf & Egypt to Asia, islands & Yemen' },
  },
];

/**
 * Smooth 60fps metric counter using direct DOM text mutation (zero React re-renders!)
 */
function AnimatedMetricValue({ rawValue }: { rawValue: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const match = rawValue.match(/^(\+?)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;
    const [, prefix, numStr, suffix] = match;
    const target = Number.parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
    const duration = 900;
    const start = performance.now();

    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = (target * eased).toFixed(decimals);
      if (ref.current) {
        ref.current.textContent = `${prefix}${current}${suffix}`;
      }
      if (t < 1) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, rawValue]);

  return (
    <span ref={ref} dir="ltr">
      {rawValue}
    </span>
  );
}

export function TrustStrip() {
  const { lang, isRtl, t } = useLanguage();
  const airlinesLoop = [...SITE_CONFIG.airlines, ...SITE_CONFIG.airlines];

  return (
    <section className="relative mx-auto max-w-7xl px-4 pt-10 pb-0 min-[380px]:px-5 sm:px-8 sm:pt-16 sm:pb-0">
      {/* 4 Calm Line-Icon Pillars (Pure white surface) */}
      <div className="grid grid-cols-1 gap-3.5 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {PILLARS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="group flex flex-col items-start gap-3 rounded-3xl bg-white p-5 sm:p-6 ring-1 ring-line transition-colors duration-200 hover:ring-line-strong"
            >
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl bg-sky-wash text-brand-blue transition-colors group-hover:bg-brand-amber/12 group-hover:text-brand-amber">
                <Icon className="h-5 w-5" strokeWidth={1.65} />
              </div>
              <h3 className={cn('text-[15px] sm:text-[15.5px] font-semibold text-ink', lang === 'ar' ? 'font-display-ar' : 'font-display-en')}>
                {t(item.title)}
              </h3>
              <p className="text-[12.5px] sm:text-[13px] leading-relaxed text-ink-muted">{t(item.desc)}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Monochrome Airline Partners Strip */}
      <div className="mt-10 sm:mt-12 border-t border-line pt-6 sm:pt-7 pb-6">
        <p className="mb-4 sm:mb-5 text-center text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-ink-subtle">
          {lang === 'ar'
            ? 'نحجز لك على أبرز شركات الطيران الإقليمية والعالمية'
            : 'Booking across leading regional & global carriers'}
        </p>
        <div className="marquee-wrapper relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-16 bg-gradient-to-l from-white to-transparent" />
          <div
            className={cn(
              'flex w-max items-center gap-10 sm:gap-14',
              isRtl ? 'animate-glide-rtl' : 'animate-glide-ltr',
            )}
          >
            {airlinesLoop.map((airline, index) => (
              <div
                key={`${airline.code}-${index}`}
                className="group flex shrink-0 items-center gap-2.5 opacity-60 transition-opacity duration-300 hover:opacity-100"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line-strong font-mono text-[10px] font-semibold text-ink-muted group-hover:border-brand-blue group-hover:text-brand-blue">
                  {airline.code}
                </span>
                <span className="whitespace-nowrap text-[13.5px] font-medium text-ink-muted group-hover:text-ink">
                  {t(airline.name)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stylized Aviation Metric Cards (2×2 on mobile, 4-col on desktop) */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-4">
        {SITE_CONFIG.metrics.map((metric, idx) => {
          const MetricIcon = [Award, Users, Globe2, BadgeCheck][idx % 4];
          const isAmber = idx === 1 || idx === 3;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col items-start justify-between overflow-hidden rounded-[22px] sm:rounded-[26px] bg-white p-4 sm:p-6 ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:ring-brand-blue/35 hover:shadow-[0_20px_44px_-26px_rgba(20,24,31,0.16)]"
            >
              {/* Delicate top brand hairline accent */}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-x-0 top-0 h-[2.5px] opacity-80 transition-opacity group-hover:opacity-100',
                  isAmber
                    ? 'bg-gradient-to-l from-brand-amber via-brand-amber/60 to-transparent'
                    : 'bg-gradient-to-l from-brand-blue via-brand-blue/60 to-transparent',
                )}
              />

              <div className="flex w-full items-center justify-between gap-2">
                <div
                  className={cn(
                    'flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-2xl transition-colors',
                    isAmber
                      ? 'bg-[#FFF5EB] text-brand-amber'
                      : 'bg-sky-wash text-brand-blue',
                  )}
                >
                  <MetricIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.75} />
                </div>
              </div>

              <div className="mt-4 sm:mt-5">
                <span
                  className={cn(
                    'block text-[26px] min-[380px]:text-3xl sm:text-[38px] font-extrabold leading-none tracking-tight text-ink tabular-nums',
                    lang === 'ar' ? 'font-display-ar' : 'font-display-en',
                  )}
                >
                  <AnimatedMetricValue rawValue={metric.value} />
                </span>
                <span className="mt-2 block text-[11.5px] sm:text-[13px] leading-snug text-ink-muted">
                  {t(metric.label)}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
