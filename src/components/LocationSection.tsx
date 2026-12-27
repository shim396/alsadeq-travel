import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Copy, ExternalLink, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { cn } from '../utils/cn';

export function LocationSection() {
  const { lang, t } = useLanguage();
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopyCoords = async () => {
    const coordsText = `${SITE_CONFIG.contact.coordinates.lat.toFixed(6)}, ${SITE_CONFIG.contact.coordinates.lng.toFixed(6)}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(coordsText);
      } else {
        const temp = document.createElement('textarea');
        temp.value = coordsText;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(temp);
        if (!ok) throw new Error('Copy command failed');
      }
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    window.setTimeout(() => setCopyStatus('idle'), 2400);
  };

  return (
    <section id="location" className="relative mx-auto max-w-7xl scroll-mt-24 bg-white px-4 py-14 min-[380px]:px-5 sm:px-8 sm:py-24">
      <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Clean Architectural Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col justify-between rounded-[24px] sm:rounded-[32px] bg-white p-5 sm:p-9 ring-1 ring-line lg:col-span-5"
        >
          <div>
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
              {lang === 'ar' ? 'المركز الرئيسي · المكلا' : 'MAIN OFFICE · MUKALLA'}
            </span>
            <h2
              className={cn(
                'mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-ink leading-snug',
                lang === 'ar' ? 'font-display-ar' : 'font-display-en',
              )}
            >
              {lang === 'ar' ? 'تفضّل بزيارتنا في مكتبنا' : 'Visit our main office'}
            </h2>

            <div className="mt-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-sky-wash text-brand-blue">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11.5px] font-medium text-ink-subtle">
                    {lang === 'ar' ? 'العنوان' : 'Address'}
                  </p>
                  <p className="mt-0.5 text-[14px] leading-relaxed text-ink">
                    {t(SITE_CONFIG.contact.address)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-sky-wash text-brand-blue">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11.5px] font-medium text-ink-subtle">
                    {lang === 'ar' ? 'أوقات العمل' : 'Opening Hours'}
                  </p>
                  <p className="mt-0.5 text-[14px] text-ink">{t(SITE_CONFIG.contact.hours)}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-amber/12 text-brand-amber">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11.5px] font-medium text-ink-subtle">
                    {lang === 'ar' ? 'واتساب الرسمي' : 'Official WhatsApp'}
                  </p>
                  <a
                    href={SITE_CONFIG.contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    dir="ltr"
                    className="mt-0.5 inline-block font-mono text-[14.5px] font-semibold text-ink hover:text-brand-blue"
                  >
                    {SITE_CONFIG.contact.whatsappDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3 border-t border-line pt-6">
            <div className="flex items-center justify-between gap-2 rounded-2xl bg-porcelain px-4 py-2.5 ring-1 ring-line">
              <span className="font-mono text-[11.5px] text-ink-muted" dir="ltr">
                {SITE_CONFIG.contact.coordinates.label}
              </span>
              <button
                type="button"
                onClick={handleCopyCoords}
                aria-live="polite"
                className="inline-flex cursor-pointer items-center gap-1.5 text-[11.5px] font-semibold text-brand-blue hover:text-brand-blue-deep"
              >
                {copyStatus === 'copied' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>
                  {copyStatus === 'copied'
                    ? lang === 'ar'
                      ? 'تم النسخ'
                      : 'Copied'
                    : copyStatus === 'error'
                      ? lang === 'ar'
                        ? 'تعذّر النسخ'
                        : 'Copy failed'
                      : lang === 'ar'
                        ? 'نسخ الإحداثيات'
                        : 'Copy GPS'}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.contact.googleMapsDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-[12.5px] font-semibold text-white transition hover:bg-brand-blue-deep"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{lang === 'ar' ? 'فتح في خرائط جوجل' : 'Open in Google Maps'}</span>
              </a>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-porcelain px-4 py-3 text-[12.5px] font-semibold text-ink ring-1 ring-line transition hover:ring-brand-blue/45"
                aria-label={lang === 'ar' ? 'إنستغرام وكالة الصادق' : 'Instagram'}
              >
                <Instagram className="h-4 w-4 text-brand-amber" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Exact User-Provided Google Maps Embed (static non-transformed wrapper avoids Chromium cross-origin iframe compositor artifacts) */}
        <div className="relative min-h-[280px] sm:min-h-[380px] overflow-hidden rounded-[24px] sm:rounded-[28px] bg-white ring-1 ring-line lg:col-span-7">
          <iframe
            src={SITE_CONFIG.contact.googleMapsEmbedUrl}
            title={t(SITE_CONFIG.brand.name)}
            className="block h-full min-h-[280px] sm:min-h-[380px] w-full border-0"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </section>
  );
}
