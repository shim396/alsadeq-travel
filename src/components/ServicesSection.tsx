import { motion } from 'framer-motion';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Building2,
  Bus,
  FileCheck2,
  GraduationCap,
  Landmark,
  Plane,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { ConciergeTabId } from './ConciergeBar';
import type { LocalizedText } from '../data/siteConfig';
import { cn } from '../utils/cn';

interface ServiceItem {
  id: ConciergeTabId;
  code: string;
  title: LocalizedText;
  desc: LocalizedText;
  tags: LocalizedText[];
  icon: typeof Plane;
  featured?: boolean;
  accentBg: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'visa',
    code: '01',
    featured: true,
    icon: FileCheck2,
    title: {
      ar: 'معاملات السفارة السعودية وجميع أنواع التأشيرات',
      en: 'Saudi Embassy Transactions & Global Visas',
    },
    desc: {
      ar: 'الركيزة الأولى لثقة عملائنا — نراجع أوراقك بدقة وننجز تأشيرات الزيارة، السياحة، العلاج، والعمل لأكثر من 22 دولة بمتابعة يومية شفافة.',
      en: 'Our flagship specialty — accurate document review and daily follow-up for Saudi embassy transactions, tourist, medical, visit, and business visas across 22+ countries.',
    },
    tags: [
      { ar: 'السفارة السعودية', en: 'Saudi Embassy' },
      { ar: 'تأشيرات إلكترونية', en: 'e-Visas' },
      { ar: 'مراجعة قبل التقديم', en: 'Pre-Check' },
    ],
    accentBg: 'bg-white',
  },
  {
    id: 'umrah',
    code: '02',
    icon: Landmark,
    title: {
      ar: 'برامج العمرة والحج والزيارة',
      en: 'Hajj, Umrah & Visit Programs',
    },
    desc: {
      ar: 'رحلات روحانية مرتّبة تشمل التأشيرة، الإقامة القريبة من الحرم، والنقل المريح للأفراد والعائلات.',
      en: 'Serene, thoughtfully arranged itineraries covering visas, close-proximity hotels, and smooth transport.',
    },
    tags: [{ ar: 'اقتصادي & VIP', en: 'Economy & VIP' }],
    accentBg: 'bg-white',
  },
  {
    id: 'flight',
    code: '03',
    icon: Plane,
    title: {
      ar: 'حجوزات الطيران الدولية والداخلية',
      en: 'Global & Domestic Flights',
    },
    desc: {
      ar: 'مقارنة المسارات الأفضل ومرونة التعديل والحجز الفوري على أبرز الخطوط الإقليمية والعالمية.',
      en: 'Smart routing comparisons, flexible changes, and fast issuance across regional and global airlines.',
    },
    tags: [{ ar: 'إصدار فوري', en: 'Instant Issue' }],
    accentBg: 'bg-white',
  },
  {
    id: 'hotel',
    code: '04',
    icon: Building2,
    title: {
      ar: 'الفنادق والبرامج السياحية',
      en: 'Hotels & Travel Packages',
    },
    desc: {
      ar: 'حجوزات منتجعات وفنادق مختارة بعناية لشهر العسل، العائلات، ورحلات الأعمال في آسيا والخليج.',
      en: 'Hand-picked resorts and city hotels for honeymoons, family holidays, and executive trips.',
    },
    tags: [{ ar: 'برامج مخصصة', en: 'Tailor-Made' }],
    accentBg: 'bg-white',
  },
  {
    id: 'study',
    code: '05',
    icon: GraduationCap,
    title: {
      ar: 'الدراسة بالخارج',
      en: 'Study Abroad Pathways',
    },
    desc: {
      ar: 'تأشيرة الطالب، تنسيق السفر، وخيارات الوجهات التعليمية المميزة مثل ماليزيا، سنغافورة، ومصر.',
      en: 'Student visa guidance, flight scheduling, and arrival prep for Malaysia, Singapore, Egypt, and more.',
    },
    tags: [{ ar: 'إرشاد طلابي', en: 'Student Support' }],
    accentBg: 'bg-white',
  },
  {
    id: 'land',
    code: '06',
    icon: Bus,
    title: {
      ar: 'النقل البري الدولي والرحلات الداخلية',
      en: 'Land Transport & Yemen Trips',
    },
    desc: {
      ar: 'رحلات برية مريحة بين اليمن والخليج، بالإضافة إلى برامجنا الطبيعية المميزة لمحمية حوف وسقطرى.',
      en: 'Comfortable overland routes linking Yemen and the Gulf, plus scenic domestic trips to Hawf & Socotra.',
    },
    tags: [{ ar: 'حوف · صلالة · الرياض', en: 'Hawf · Salalah · Riyadh' }],
    accentBg: 'bg-white',
  },
];

export function ServicesSection({
  onSelectService,
  hideHeader = false,
}: {
  onSelectService: (serviceId: ConciergeTabId) => void;
  hideHeader?: boolean;
}) {
  const { lang, isRtl, t } = useLanguage();

  const handleClick = (id: ConciergeTabId) => {
    onSelectService(id);
    const el = document.getElementById('concierge');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="services" className={cn('relative mx-auto max-w-7xl scroll-mt-24 px-4 min-[380px]:px-5 sm:px-8', hideHeader ? 'pt-10 pb-8 sm:pt-12 sm:pb-12' : 'pt-12 pb-14 sm:pt-16 sm:pb-20')}>
      {/* Header */}
      {!hideHeader && (
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 md:flex-row md:items-end">
        <div>
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
            {lang === 'ar' ? 'خدماتنا' : 'OUR SERVICES'}
          </span>
          <h2
            className={cn(
              'mt-2 text-[26px] min-[380px]:text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-ink leading-[1.16]',
              lang === 'ar' ? 'font-display-ar' : 'font-display-en',
            )}
          >
            {lang === 'ar' ? 'الخدمات التي ننجزها لك' : 'Services we handle for you'}
          </h2>
        </div>
        <p className="max-w-md text-[13.5px] sm:text-[14.5px] leading-relaxed text-ink-muted">
          {lang === 'ar'
            ? 'اختر أي خدمة ليتم تجهيز طلبك فوراً في شريط التخطيط الذكي أعلاه.'
            : 'Select any service below to pre-load your request inside our smart concierge bar.'}
        </p>
      </div>
      )}

      {/* Pure Editorial Bento Grid */}
      <div className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, idx) => {
          const Icon = service.icon;
          return (
            <motion.button
              key={service.id}
              type="button"
              onClick={() => handleClick(service.id)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
              }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.045, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] sm:rounded-[28px] p-5 sm:p-7 text-start ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:ring-brand-blue/40 hover:shadow-[0_22px_48px_-28px_rgba(20,24,31,0.16)]',
                service.accentBg,
                service.featured && 'md:col-span-2 lg:col-span-2',
              )}
            >
              {/* Soft cursor-tracking Spotlight Glow (Apple / Linear polish) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(30,136,201,0.065), rgba(245,138,31,0.03) 45%, transparent 72%)',
                }}
              />
              {/* Faint decorative emblem for featured card */}
              {service.featured && (
                <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full border border-brand-blue/10" />
              )}

              <div>
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={cn(
                      'flex h-12 w-12 items-center justify-center rounded-2xl ring-1 transition-all duration-300',
                      service.featured
                        ? 'bg-ink text-brand-amber ring-ink'
                        : 'bg-sky-wash text-brand-blue ring-transparent group-hover:bg-brand-amber group-hover:text-white',
                    )}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                  <span className="font-mono text-[11px] tracking-widest text-ink-subtle">
                    {service.code}
                  </span>
                </div>

                <h3
                  className={cn(
                    'mt-6 font-semibold text-ink leading-snug',
                    service.featured ? 'text-xl sm:text-2xl' : 'text-[17.5px]',
                    lang === 'ar' ? 'font-display-ar' : 'font-display-en',
                  )}
                >
                  {t(service.title)}
                </h3>
                <p className="mt-3 max-w-xl text-[13.5px] leading-[1.75] text-ink-muted">
                  {t(service.desc)}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between gap-3 pt-4 border-t border-line/70">
                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map((tag, ti) => (
                    <span
                      key={ti}
                      className="rounded-full bg-porcelain px-2.5 py-1 text-[11px] font-medium text-ink-muted ring-1 ring-line/80"
                    >
                      {t(tag)}
                    </span>
                  ))}
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-porcelain text-ink ring-1 ring-line transition-all duration-300 group-hover:bg-brand-amber group-hover:text-white group-hover:ring-brand-amber">
                  {isRtl ? <ArrowUpLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
