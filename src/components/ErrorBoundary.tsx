import { Component, type ErrorInfo, type ReactNode } from 'react';
import { MessageCircle, RotateCcw } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Top-level React error boundary preventing blank white screens on unexpected runtime errors.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled UI error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.assign('/');
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isEn = typeof document !== 'undefined' && document.documentElement.lang === 'en';

    return (
      <div
        dir={isEn ? 'ltr' : 'rtl'}
        className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-ink"
      >
        <div className="max-w-md">
          <span
            dir="ltr"
            className="inline-block rounded-full bg-sky-wash px-3.5 py-1 font-mono text-xs font-semibold tracking-widest text-brand-blue ring-1 ring-line"
          >
            RIY · NOTICE
          </span>
          <h1 className="mt-5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {isEn ? 'Something went wrong' : 'حدث خطأ غير متوقع'}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
            {isEn
              ? 'We hit a temporary display issue. Reloading the page usually resolves it immediately.'
              : 'واجهت الصفحة عطلاً مؤقتاً أثناء العرض. إعادة التحميل تحل المشكلة عادةً فوراً.'}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleReload}
              className="btn-sheen inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-amber px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-brand-amber-deep"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{isEn ? 'Reload page' : 'إعادة تحميل الصفحة'}</span>
            </button>
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-surface-soft px-6 py-3 text-[14px] font-semibold text-ink ring-1 ring-line transition hover:bg-sky-wash"
            >
              <MessageCircle className="h-4 w-4 text-brand-blue" />
              <span>{isEn ? 'WhatsApp support' : 'تواصل عبر واتساب'}</span>
            </a>
          </div>
        </div>
      </div>
    );
  }
}
