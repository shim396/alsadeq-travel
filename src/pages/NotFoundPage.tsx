import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../utils/cn';

export function NotFoundPage() {
  const { lang, isRtl } = useLanguage();

  return (
    <section className="flex min-h-[72vh] flex-col items-center justify-center bg-white px-5 py-20 text-center">
      <div className="mx-auto max-w-lg">
        <div
          dir="ltr"
          className="mx-auto inline-flex items-center gap-3 rounded-full bg-surface-soft px-4 py-1.5 font-mono text-xs font-semibold tracking-widest text-ink-muted ring-1 ring-line"
        >
          <span>RIY</span>
          <span className="h-px w-8 border-t border-dashed border-brand-amber" />
          <span className="text-brand-amber">404</span>
        </div>

        <h1
          className={cn(
            'mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl',
            lang === 'ar' ? 'font-display-ar' : 'font-display-en',
          )}
        >
          {lang === 'ar' ? 'الصفحة غير موجودة' : 'Route not found'}
        </h1>

        <p className="mt-4 text-[15px] leading-relaxed text-ink-muted sm:text-[16px]">
          {lang === 'ar'
            ? 'يبدو أن الرابط الذي فتحته تغيّر أو غير صحيح. يمكنك العودة إلى الصفحة الرئيسية أو استكشاف الوجهات المتاحة.'
            : 'The link you opened may have moved or does not exist. Head back home or browse our active destinations.'}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="btn-sheen inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-brand-amber-deep"
          >
            {isRtl ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
            <span>{lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}</span>
          </Link>

          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 rounded-full bg-surface-soft px-6 py-3 text-[14px] font-semibold text-ink ring-1 ring-line transition hover:bg-sky-wash hover:ring-brand-blue/40"
          >
            <Compass className="h-4 w-4 text-brand-blue" />
            <span>{lang === 'ar' ? 'تصفّح الوجهات' : 'Explore Destinations'}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
