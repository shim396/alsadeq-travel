import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { LocalizedText } from '../data/siteConfig';
import { cn } from '../utils/cn';

/**
 * Serene, gallery-pure top header for secondary routes (/services, /destinations, /visas, /contact).
 */
export function PageIntro({
  eyebrow,
  title,
  highlight,
  subtitle,
  breadcrumbLabel,
}: {
  eyebrow: LocalizedText;
  title: LocalizedText;
  highlight?: LocalizedText;
  subtitle: LocalizedText;
  breadcrumbLabel: LocalizedText;
}) {
  const { lang, isRtl, t } = useLanguage();

  return (
    <section className="relative bg-white pt-28 pb-8 sm:pt-32 sm:pb-12 border-b border-line">
      <div className="mx-auto max-w-7xl px-4 min-[380px]:px-5 sm:px-8">
        {/* Quiet Breadcrumb */}
        <nav
          aria-label={lang === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}
          className="mb-5 inline-flex items-center gap-1.5 text-[12px] text-ink-subtle"
        >
          <Link to="/" className="transition hover:text-ink">
            {lang === 'ar' ? 'الرئيسية' : 'Home'}
          </Link>
          {isRtl ? (
            <ChevronLeft className="h-3.5 w-3.5 text-line-strong" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5 text-line-strong" />
          )}
          <span className="font-medium text-brand-blue">{t(breadcrumbLabel)}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
            {t(eyebrow)}
          </span>
          <h1
            className={cn(
              'mt-2.5 text-[32px] min-[380px]:text-4xl sm:text-5xl lg:text-[54px] leading-[1.15] tracking-[-0.02em] text-ink',
              lang === 'ar' ? 'font-display-ar font-bold' : 'font-display-en font-semibold',
            )}
          >
            {t(title)}
            {highlight && (
              <>
                {' '}
                <span className="text-brand-blue">{t(highlight)}</span>
              </>
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-[14.5px] sm:text-[16px] leading-[1.75] text-ink-muted">
            {t(subtitle)}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
