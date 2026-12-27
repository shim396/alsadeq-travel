import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpLeft, ArrowUpRight, CheckCircle2, MessageCircle, Plane, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DataEmptyState } from './DataState';
import {
  DESTINATIONS,
  DESTINATION_TABS,
  type Destination,
  type DestinationCategory,
} from '../data/destinations';
import { buildWhatsAppLink } from '../data/siteConfig';
import { cn } from '../utils/cn';

function DestinationCard({
  dest,
  onOpen,
  index,
}: {
  dest: Destination;
  onOpen: (d: Destination) => void;
  index: number;
}) {
  const { lang, t } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
      onClick={() => onOpen(dest)}
      className="group relative flex aspect-[3/4] w-[78vw] max-w-[290px] shrink-0 snap-start cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] text-start ring-1 ring-line transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(15,68,112,0.34)] sm:w-full sm:max-w-none sm:rounded-[26px]"
    >
      {/* Background Image with serene gradient fallback */}
      <div className={cn('absolute inset-0 bg-gradient-to-br', dest.gradient)}>
        {!imgFailed && (
          <img
            src={dest.imageUrl}
            alt={t(dest.name)}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C3B61]/86 via-[#0C3B61]/18 to-[#0C3B61]/22 transition-opacity duration-500 group-hover:from-[#0C3B61]/92" />
      </div>

      {/* Top Minimal Badge + Hover Animated Route Arc */}
      <div className="relative z-10 flex items-center justify-between p-4">
        <span
          dir="ltr"
          className="inline-flex items-center gap-1.5 rounded-full bg-white/16 px-2.5 py-1 font-mono text-[10.5px] font-medium tracking-wider text-white ring-1 ring-white/25 backdrop-blur-md"
        >
          <span>{dest.isoCode}</span>
          <span className="h-1 w-1 rounded-full bg-brand-amber" />
          <span>{dest.airportCode}</span>
        </span>
        {dest.featured && (
          <span className="rounded-full bg-brand-amber px-2.5 py-1 text-[10.5px] font-semibold text-white shadow-sm">
            {lang === 'ar' ? 'مميزة' : 'Featured'}
          </span>
        )}
      </div>

      {/* Delicate hover SVG route line RIY -> CODE */}
      <div className="pointer-events-none relative z-10 px-5 opacity-0 transition-all duration-400 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
        <div className="rounded-2xl bg-white/14 p-3 ring-1 ring-white/20 backdrop-blur-md">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-white/90" dir="ltr">
            <span>RIY</span>
            <svg viewBox="0 0 120 20" className="mx-2 h-5 flex-1 overflow-visible">
              <path
                d="M 2,16 Q 60,-4 118,16"
                fill="none"
                stroke="#F58A1F"
                strokeWidth="1.6"
                strokeDasharray="4 3"
                className="flight-dash-anim"
              />
              <circle cx="2" cy="16" r="2.2" fill="#FFFFFF" />
              <circle cx="118" cy="16" r="2.8" fill="#F58A1F" />
            </svg>
            <span className="text-[#FFD19C]">{dest.airportCode}</span>
          </div>
          <p className="mt-1.5 text-[11px] text-white/85">{t(dest.flightHint)}</p>
        </div>
      </div>

      {/* Clean Bottom Caption */}
      <div className="relative z-10 p-5 pt-2">
        <h3
          className={cn(
            'text-lg sm:text-[19px] font-semibold leading-snug text-white',
            lang === 'ar' ? 'font-display-ar' : 'font-display-en',
          )}
        >
          {t(dest.name)}
        </h3>
        <p className="mt-1 line-clamp-1 text-[12px] text-white/78">{t(dest.subtitle)}</p>
      </div>
    </motion.button>
  );
}

export function DestinationsSection({
  searchQuery = '',
  hideHeader = false,
}: {
  searchQuery?: string;
  hideHeader?: boolean;
}) {
  const { lang, isRtl, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<DestinationCategory | 'all'>('popular');
  const [selected, setSelected] = useState<Destination | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  const visibleDestinations = useMemo(() => {
    if (normalizedQuery) {
      return DESTINATIONS.filter((d) => {
        const hay = `${d.name.ar} ${d.name.en} ${d.subtitle.ar} ${d.subtitle.en} ${d.isoCode} ${d.airportCode}`.toLowerCase();
        return hay.includes(normalizedQuery);
      });
    }
    if (showAll) return DESTINATIONS;
    return DESTINATIONS.filter((d) => d.category === activeTab);
  }, [activeTab, showAll, normalizedQuery]);

  const handleTabChange = (tab: DestinationCategory | 'all') => {
    setShowAll(false);
    setActiveTab(tab);
    setActiveSlide(0);
  };

  const handleSliderScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    const center = el.getBoundingClientRect().left + el.clientWidth * 0.45;
    let best = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    Array.from(el.children).forEach((child, idx) => {
      const rect = child.getBoundingClientRect();
      const d = Math.abs(rect.left + rect.width / 2 - center);
      if (d < bestDist) {
        bestDist = d;
        best = idx;
      }
    });
    setActiveSlide(best);
  };

  return (
    <section id="destinations" className="relative scroll-mt-24 bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 min-[380px]:px-5 sm:px-8">
        {/* Heading + Quiet Tabs */}
        <div className={cn('flex flex-col justify-between gap-5 sm:gap-8 lg:flex-row lg:items-end', hideHeader && 'lg:justify-start')}>
          {!hideHeader && (
          <div>
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
              {lang === 'ar' ? 'شبكة الوجهات' : 'DESTINATIONS'}
            </span>
            <h2
              className={cn(
                'mt-2 text-[26px] min-[380px]:text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-ink leading-[1.16]',
                lang === 'ar' ? 'font-display-ar' : 'font-display-en',
              )}
            >
              {lang === 'ar' ? '24+ وجهة حول العالم' : '24+ destinations worldwide'}
            </h2>
          </div>
          )}

          {/* 4 Calm Filter Pills */}
          <div className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-white p-1 ring-1 ring-line sm:gap-1.5 sm:p-1.5">
            {DESTINATION_TABS.map((tab) => {
              const active = !showAll && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={cn(
                    'relative shrink-0 cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors',
                    active ? 'text-white' : 'text-ink-muted hover:text-ink',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="dest-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{t(tab.label)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile: Silky Peek-Story Swipe Deck | Tablet & Desktop: Clean Editorial Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${showAll ? 'all' : 'tab'}`}
            ref={sliderRef}
            onScroll={handleSliderScroll}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
          >
            {visibleDestinations.map((dest, idx) => (
              <DestinationCard
                key={dest.id}
                dest={dest}
                index={idx}
                onOpen={setSelected}
              />
            ))}
            {visibleDestinations.length === 0 && (
              <div className="col-span-full">
                <DataEmptyState
                  title={
                    lang === 'ar'
                      ? 'لم نعثر على وجهة مطابقة لبحثك — جرّب كلمة أخرى.'
                      : 'No destinations matched your search — try another term.'
                  }
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Mobile swipe counter + dots */}
        <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
          <span className="font-mono text-[10.5px] font-semibold text-brand-blue" dir="ltr">
            {Math.min(activeSlide + 1, visibleDestinations.length)} / {visibleDestinations.length}
          </span>
          <div className="flex items-center gap-1.5">
            {visibleDestinations.slice(0, 6).map((d, i) => (
              <span
                key={d.id}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  activeSlide === i || (i === 5 && activeSlide >= 5)
                    ? 'w-5 bg-brand-amber'
                    : 'w-1.5 bg-line-strong',
                )}
              />
            ))}
          </div>
          <span className="text-[11px] text-ink-subtle">
            {lang === 'ar' ? 'اسحب' : 'Swipe'}
          </span>
        </div>

        {/* Quiet Expand / Collapse All Toggle */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-porcelain px-6 py-3 text-[13px] font-semibold text-ink ring-1 ring-line-strong transition-all hover:bg-sky-wash hover:ring-brand-blue/45"
          >
            <Plane className="h-3.5 w-3.5 text-brand-amber" />
            <span>
              {showAll
                ? lang === 'ar'
                  ? 'العودة للعرض المصفّى'
                  : 'Show Filtered View'
                : lang === 'ar'
                  ? `عرض كل الوجهات (${DESTINATIONS.length})`
                  : `View All Destinations (${DESTINATIONS.length})`}
            </span>
          </button>
        </div>
      </div>

      {/* Serene Slide-Over Destination Drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] bg-ink/35 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t(selected.name)}
              initial={{ x: isRtl ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '-100%' : '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              onClick={(e) => e.stopPropagation()}
              className="fixed inset-y-0 end-0 flex w-full max-w-md flex-col justify-between overflow-y-auto bg-white shadow-2xl"
            >
              <div>
                {/* Drawer Image Header */}
                <div className={cn('relative h-64 w-full overflow-hidden bg-gradient-to-br', selected.gradient)}>
                  <img
                    src={selected.imageUrl}
                    alt={t(selected.name)}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="absolute top-4 end-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/88 text-ink shadow-md backdrop-blur-md transition hover:bg-white"
                    aria-label={lang === 'ar' ? 'إغلاق التفاصيل' : 'Close details'}
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <div className="absolute bottom-5 inset-x-6 text-white">
                    <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/18 px-3 py-1 font-mono text-[10.5px] ring-1 ring-white/25 backdrop-blur-md" dir="ltr">
                      <span>RIY</span>
                      <span className="text-[#FFD19C]">───▸</span>
                      <span>{selected.airportCode}</span>
                    </div>
                    <h3 className={cn('text-2xl font-semibold', lang === 'ar' ? 'font-display-ar' : 'font-display-en')}>
                      {t(selected.name)}
                    </h3>
                  </div>
                </div>

                {/* Drawer Body */}
                <div className="p-6 space-y-6">
                  <p className="text-[14px] leading-relaxed text-ink-muted">
                    {t(selected.subtitle)}
                  </p>

                  <div className="rounded-2xl bg-sky-wash/75 p-4 ring-1 ring-line">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-blue">
                      {lang === 'ar' ? 'ملاحظة المسار' : 'Route Note'}
                    </p>
                    <p className="mt-1 text-[13.5px] font-medium text-ink">{t(selected.flightHint)}</p>
                  </div>

                  <div>
                    <p className="mb-3 text-[12px] font-semibold text-ink">
                      {lang === 'ar' ? 'الخدمات المتوفرة لهذه الوجهة' : 'Available Services'}
                    </p>
                    <ul className="space-y-2.5">
                      {selected.services.map((srv, idx) => (
                        <li key={idx} className="flex items-center gap-2.5 text-[13.5px] text-ink-muted">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-amber" />
                          <span>{t(srv)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Drawer Footer CTA */}
              <div className="border-t border-line p-6">
                <a
                  href={buildWhatsAppLink(
                    lang === 'ar'
                      ? `السلام عليكم، أرغب بالاستفسار عن السفر / التأشيرة إلى *${selected.name.ar}* (${selected.airportCode}).`
                      : `Hello Al-Sadeq Travel, I would like to inquire about flights / visas to *${selected.name.en}* (${selected.airportCode}).`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-amber px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(243,147,46,0.68)] transition hover:bg-brand-amber-deep"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    {lang === 'ar'
                      ? `استفسر عن ${selected.name.ar}`
                      : `Inquire about ${selected.name.en}`}
                  </span>
                  {isRtl ? <ArrowUpLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
