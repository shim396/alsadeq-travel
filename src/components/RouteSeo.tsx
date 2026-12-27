import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { DEFAULT_SITE_URL, ROUTE_SEO } from '../data/seo';

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Keeps document title, meta description, Open Graph, Twitter Card, and canonical URL
 * synchronized on every client-side route change and language toggle.
 */
export function RouteSeo() {
  const { pathname } = useLocation();
  const { lang } = useLanguage();

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const matched = ROUTE_SEO[normalizedPath];
    const isNotFound = !matched;
    const title = isNotFound
      ? lang === 'ar'
        ? 'الصفحة غير موجودة | وكالة الصادق للسفريات والسياحة'
        : 'Page Not Found | Al-Sadeq Travel & Tourism'
      : matched.title[lang];
    const description = isNotFound ? ROUTE_SEO['/'].description[lang] : matched.description[lang];

    const origin =
      typeof window !== 'undefined' &&
      !window.location.hostname.match(/^(localhost|127\.0\.0\.1)$/)
        ? window.location.origin
        : DEFAULT_SITE_URL;
    const canonicalUrl = `${origin}${normalizedPath}`;

    document.title = title;
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: isNotFound ? 'noindex, follow' : 'index, follow',
    });
    upsertMeta('meta[name="description"]', { name: 'description', content: description });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:locale"]', {
      property: 'og:locale',
      content: lang === 'ar' ? 'ar_YE' : 'en_US',
    });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });
    upsertLink('canonical', canonicalUrl);
  }, [pathname, lang]);

  return null;
}
