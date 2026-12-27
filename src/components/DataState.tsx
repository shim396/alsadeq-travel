import { AlertCircle, Inbox, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Reusable pure-white async states for destinations, services, and reviews.
 * Drop these straight in when static data files are replaced with live API calls.
 */
export function DataLoadingState({ label }: { label?: string }) {
  const { lang } = useLanguage();
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center rounded-[24px] bg-surface-soft px-6 py-14 text-center ring-1 ring-line"
    >
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-line-strong border-t-brand-amber" />
      <p className="mt-3 text-[13.5px] font-medium text-ink-muted">
        {label ?? (lang === 'ar' ? 'جارٍ تحميل البيانات...' : 'Loading data...')}
      </p>
    </div>
  );
}

export function DataErrorState({
  message,
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  const { lang } = useLanguage();
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-[24px] bg-white px-6 py-14 text-center ring-1 ring-line"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-amber/12 text-brand-amber">
        <AlertCircle className="h-5 w-5" />
      </div>
      <p className="mt-4 max-w-md text-[14px] leading-relaxed text-ink-muted">
        {message ??
          (lang === 'ar'
            ? 'تعذّر تحميل البيانات حالياً. يرجى المحاولة مرة أخرى.'
            : 'Unable to load data right now. Please try again.')}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-surface-soft px-5 py-2.5 text-[13px] font-semibold text-ink ring-1 ring-line transition hover:bg-sky-wash hover:ring-brand-blue/40"
        >
          <RotateCcw className="h-3.5 w-3.5 text-brand-blue" />
          <span>{lang === 'ar' ? 'إعادة المحاولة' : 'Try again'}</span>
        </button>
      )}
    </div>
  );
}

export function DataEmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  const { lang } = useLanguage();
  return (
    <div className="flex flex-col items-center justify-center rounded-[24px] bg-surface-soft px-6 py-14 text-center ring-1 ring-line">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand-blue ring-1 ring-line">
        <Inbox className="h-5 w-5" />
      </div>
      <p className="mt-4 text-[15px] font-semibold text-ink">
        {title ?? (lang === 'ar' ? 'لا توجد نتائج مطابقة' : 'No matching items found')}
      </p>
      {description && (
        <p className="mt-1.5 max-w-sm text-[13.5px] leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-ink ring-1 ring-line transition hover:bg-sky-wash"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
