import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { DestinationsSection } from '../components/DestinationsSection';
import { useLanguage } from '../context/LanguageContext';

export function DestinationsPage() {
  const { lang } = useLanguage();
  const [query, setQuery] = useState('');

  return (
    <div className="bg-white">
      <PageIntro
        breadcrumbLabel={{ ar: 'الوجهات', en: 'Destinations' }}
        eyebrow={{ ar: 'أكثر من 24 وجهة فعلية', en: '24+ ACTIVE ROUTES' }}
        title={{ ar: 'وجهات', en: 'Explore' }}
        highlight={{ ar: 'العالم بين يديك', en: 'the world' }}
        subtitle={{
          ar: 'تصفّح شبكتنا الفعلية من الخليج ومصر والعراق إلى آسيا والجزر الفاخرة وحتى محمية حوف والرحلات الداخلية.',
          en: 'Browse our active network spanning the Gulf, Egypt, Asia, island escapes, and scenic Yemen routes.',
        }}
      />

      {/* Quiet Instant Search Input */}
      <div className="mx-auto max-w-7xl px-4 pt-8 min-[380px]:px-5 sm:px-8 sm:pt-10">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute top-1/2 start-4 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'ابحث عن دولة أو مطار (مثلاً: تركيا، حوف، SIN)...'
                : 'Search country or airport (e.g. Turkey, Hawf, SIN)...'
            }
            className="h-12 w-full rounded-full bg-surface-soft ps-11 pe-10 text-[13.5px] text-ink ring-1 ring-line transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={lang === 'ar' ? 'مسح البحث' : 'Clear search'}
              className="absolute top-1/2 end-3 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-line text-ink-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <DestinationsSection searchQuery={query} hideHeader />
    </div>
  );
}
