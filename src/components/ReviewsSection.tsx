import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Instagram, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GOOGLE_REVIEWS_META, REVIEWS } from '../data/reviews';
import { SITE_CONFIG } from '../data/siteConfig';
import { cn } from '../utils/cn';

/**
 * Google Reviews & Client Trust Section.
 * - Mobile (< md): Silky horizontal swipe-peek carousel with auto-advancing cards
 *   (pauses automatically when the user touches/scrolls) + active indicator dots!
 * - Tablet (md): Balanced 2-column grid.
 * - Desktop (lg+): Crisp 4-column editorial strip.
 */
export function ReviewsSection() {
  const { lang, t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scrollToReview = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const targetCard = track.children[index] as HTMLElement | undefined;
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      setActiveIndex(index);
    }
  };

  // Gentle auto-flip on mobile only, paused on touch/hover
  useEffect(() => {
    if (isPaused) return;
    const mq = window.matchMedia('(max-width: 767px)');
    if (!mq.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % REVIEWS.length;
        const track = trackRef.current;
        const card = track?.children[next] as HTMLElement | undefined;
        if (track && card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
        return next;
      });
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, idx) => {
      const rect = child.getBoundingClientRect();
      const dist = Math.abs(rect.left + rect.width / 2 - trackCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  };

  return (
    <section id="reviews" className="relative scroll-mt-24 bg-white py-14 sm:py-20 border-t border-line">
      <div className="mx-auto max-w-7xl px-4 min-[380px]:px-5 sm:px-8">
        {/* Top Row: Heading + Calm Google Rating Badge */}
        <div className="flex flex-col justify-between gap-5 sm:gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
              {lang === 'ar' ? 'آراء عملائنا' : 'GOOGLE REVIEWS'}
            </span>
            <h2
              className={cn(
                'mt-2 text-[26px] min-[380px]:text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-ink leading-[1.16]',
                lang === 'ar' ? 'font-display-ar' : 'font-display-en',
              )}
            >
              {lang === 'ar' ? 'تجارب المسافرين معنا' : 'What our travelers say'}
            </h2>
          </div>

          {/* Crisp Google Rating Pill */}
          <div className="inline-flex items-center gap-4 self-start rounded-3xl bg-surface-soft px-5 py-3.5 ring-1 ring-line md:self-auto">
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-brand-amber">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="mt-1 text-[11.5px] text-ink-subtle">
                {lang === 'ar'
                  ? `${GOOGLE_REVIEWS_META.totalReviews} تقييم على Google`
                  : `${GOOGLE_REVIEWS_META.totalReviews} Google reviews`}
              </span>
            </div>
            <div className="h-9 w-px bg-line-strong" />
            <span className="font-mono text-2xl font-semibold text-ink" dir="ltr">
              {GOOGLE_REVIEWS_META.averageRating}
            </span>
          </div>
        </div>

        {/* Review Cards: Side-by-side Swipe Carousel on Mobile / Grid on Tablet & Desktop */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          onTouchStart={() => setIsPaused(true)}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4"
        >
          {REVIEWS.map((rev, idx) => (
            <motion.article
              key={rev.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.28, delay: idx * 0.04 }}
              className="flex w-[82vw] max-w-[320px] shrink-0 snap-center flex-col justify-between rounded-[24px] bg-white p-5 sm:p-6 ring-1 ring-line transition-colors duration-200 hover:ring-brand-blue/35 md:w-auto md:max-w-none"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-brand-amber">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-brand-blue">
                    G
                  </span>
                </div>
                <p className="mt-4 text-[13.5px] leading-[1.8] text-ink">
                  “{t(rev.text)}”
                </p>
              </div>

              <div className="mt-6 border-t border-line pt-4">
                <p className="text-[13.5px] font-semibold text-ink">{t(rev.author)}</p>
                <p className="mt-0.5 text-[11.5px] text-brand-blue">{t(rev.service)}</p>
                <p className="mt-1 text-[10.5px] text-ink-subtle">{t(rev.dateLabel)}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile Carousel Pagination Dots + Counter */}
        <div className="mt-4 flex items-center justify-center gap-2 md:hidden">
          {REVIEWS.map((rev, idx) => {
            const active = activeIndex === idx;
            return (
              <button
                key={rev.id}
                type="button"
                onClick={() => scrollToReview(idx)}
                aria-label={`${lang === 'ar' ? 'تقييم' : 'Review'} ${idx + 1}`}
                className={cn(
                  'h-1.5 cursor-pointer rounded-full transition-all duration-300',
                  active ? 'w-6 bg-brand-amber' : 'w-1.5 bg-line-strong hover:bg-brand-blue/50',
                )}
              />
            );
          })}
        </div>

        {/* Highlight Pillars Strip ("معاملاتنا ✅" & "الفائزين معنا") */}
        <div className="mt-8 sm:mt-10 flex flex-col gap-3 rounded-3xl bg-surface-soft p-4 sm:p-5 ring-1 ring-line sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex flex-wrap items-center gap-4 text-[13px] text-ink">
            <span className="inline-flex items-center gap-2 font-medium">
              <CheckCircle2 className="h-4 w-4 text-brand-blue" />
              {lang === 'ar' ? 'توثيق يومي لـ «معاملاتنا» المنجزة' : 'Daily showcase of completed visas'}
            </span>
            <span className="hidden h-4 w-px bg-line-strong sm:block" />
            <span className="inline-flex items-center gap-2 font-medium">
              <Award className="h-4 w-4 text-brand-amber" />
              {lang === 'ar' ? 'سحوبات وهدايا «الفائزين معنا»' : 'Regular client giveaways & winners'}
            </span>
          </div>
          <a
            href={SITE_CONFIG.contact.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-[12.5px] font-semibold text-ink ring-1 ring-line transition hover:ring-brand-blue/50"
          >
            <Instagram className="h-3.5 w-3.5 text-brand-amber" />
            <span dir="ltr">@{SITE_CONFIG.contact.instagramHandle}</span>
          </a>
        </div>

        {/* Quiet note for swapping real Google Reviews */}
        {GOOGLE_REVIEWS_META.isPlaceholder && (
          <p className="mt-4 text-center text-[11px] text-ink-subtle">
            {lang === 'ar'
              ? 'ملاحظة: هذه نماذج تقييمات مبدئية جاهزة للاستبدال المباشر بتقييمات Google الفعلية فور إرسالها.'
              : 'Note: Preview review cards above are ready to be swapped seamlessly with your verified Google Reviews.'}
          </p>
        )}
      </div>
    </section>
  );
}
