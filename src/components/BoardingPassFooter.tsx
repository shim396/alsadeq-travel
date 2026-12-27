import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { Instagram, MessageCircle, ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { BrandGlobeMark } from './BrandMark';
import { cn } from '../utils/cn';

/**
 * Signature Out-of-the-Box Footer: "Boarding Pass Horizon"
 * An architectural, ultra-pure perforated boarding pass with:
 * - Live Mukalla time (UTC+3 / Asia/Aden)
 * - Exact office GPS coordinates
 * - Real scannable WhatsApp QR code + decorative boarding barcode
 * - Interactive magnetic Passport Stamp responding to cursor movement
 * - Monumental watermark horizon wordmark with a soaring amber-orange mini plane
 */
export function BoardingPassFooter() {
  const { lang, isRtl, t } = useLanguage();
  const [mukallaTime, setMukallaTime] = useState('--:--:--');
  const [todayCode, setTodayCode] = useState('27DEC26');

  // Interactive stamp tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothRotate = useSpring(useTransform(mouseX, [-100, 100], [-14, 14]), {
    stiffness: 180,
    damping: 20,
  });
  const smoothY = useSpring(useTransform(mouseY, [-80, 80], [-6, 6]), {
    stiffness: 180,
    damping: 20,
  });

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const timeStr = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Aden',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setMukallaTime(timeStr);

        const dateParts = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Aden',
          day: '2-digit',
          month: 'short',
          year: '2-digit',
        })
          .formatToParts(now)
          .reduce<Record<string, string>>((acc, p) => {
            acc[p.type] = p.value;
            return acc;
          }, {});
        setTodayCode(
          `${dateParts.day ?? '27'}${(dateParts.month ?? 'DEC').toUpperCase()}${dateParts.year ?? '26'}`,
        );
      } catch {
        setMukallaTime('UTC+3');
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleStubMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleStubMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative overflow-hidden bg-white pt-6 sm:pt-10 pb-0">
      <div className="mx-auto max-w-7xl px-4 min-[380px]:px-5 sm:px-8">
        {/* === ARCHITECTURAL BOARDING PASS === */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative grid grid-cols-1 overflow-visible rounded-[24px] sm:rounded-[32px] bg-white shadow-[0_24px_70px_-36px_rgba(9,19,31,0.16)] ring-1 ring-line lg:grid-cols-12"
        >
          {/* Perforated Semicircular Notches (exact seam alignment in both RTL & LTR) */}
          <span
            aria-hidden="true"
            className={cn(
              'hidden lg:block absolute -top-3.5 z-20 h-7 w-7 rounded-full bg-porcelain ring-1 ring-line',
              isRtl ? 'right-[66.666%] translate-x-1/2' : 'left-[66.666%] -translate-x-1/2',
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              'hidden lg:block absolute -bottom-3.5 z-20 h-7 w-7 rounded-full bg-porcelain ring-1 ring-line',
              isRtl ? 'right-[66.666%] translate-x-1/2' : 'left-[66.666%] -translate-x-1/2',
            )}
          />

          {/* === MAIN TICKET HALF (8 cols) === */}
          <div className="relative flex flex-col justify-between p-5 sm:p-9 lg:p-10 lg:col-span-8 lg:border-e lg:border-dashed lg:border-line-strong">
            {/* Top Pass Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
              <div className="flex items-center gap-3">
                <BrandGlobeMark size={40} />
                <div>
                  <p className={cn('text-sm font-semibold text-ink', lang === 'ar' ? 'font-display-ar' : 'font-display-en')}>
                    {t(SITE_CONFIG.brand.name)}
                  </p>
                  <p className="text-[11.5px] text-ink-subtle">{t(SITE_CONFIG.brand.tagline)}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-sky-wash px-3.5 py-1.5 font-mono text-[10.5px] font-semibold tracking-wider text-brand-blue-deep" dir="ltr">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {lang === 'ar' ? 'جاهزون لخدمتك · ON TIME' : 'BOARDING · ON TIME'}
              </span>
            </div>

            {/* Poetic Closing Statement */}
            <div className="py-6 sm:py-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                {lang === 'ar' ? 'تذكرة المغادرة المفتوحة' : 'OPEN DEPARTURE PASS'}
              </p>
              <h2
                className={cn(
                  'mt-2.5 text-[24px] min-[380px]:text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] tracking-tight text-ink',
                  lang === 'ar' ? 'font-display-ar' : 'font-display-en',
                )}
              >
                {lang === 'ar' ? (
                  <>
                    نستقبلك في مكتبنا بـ<span className="text-brand-blue">المكلا</span>
                  </>
                ) : (
                  <>
                    Start your trip from <span className="text-brand-blue">Mukalla</span>
                  </>
                )}
              </h2>
            </div>

            {/* Ticket Telemetry Metadata Row */}
            <div className="grid grid-cols-2 gap-4 rounded-2xl bg-surface-soft p-4 ring-1 ring-line sm:grid-cols-4 text-start">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink-subtle">
                  {lang === 'ar' ? 'الانطلاق' : 'ORIGIN'}
                </p>
                <p className="mt-1 font-mono text-[14px] font-semibold text-ink">
                  <span dir="ltr" className="inline-block">RIY</span>
                </p>
                <p className="text-[11px] text-ink-muted">{lang === 'ar' ? 'المكلا – فوه' : 'Mukalla HQ'}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink-subtle">
                  {lang === 'ar' ? 'الوجهة' : 'DESTINATION'}
                </p>
                <p className="mt-1 font-mono text-[14px] font-semibold text-brand-blue">
                  <span dir="ltr" className="inline-block">24+ WLD</span>
                </p>
                <p className="text-[11px] text-ink-muted">{lang === 'ar' ? 'حول العالم' : 'Worldwide'}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink-subtle">
                  {lang === 'ar' ? 'توقيت المكلا' : 'LOCAL TIME'}
                </p>
                <p className="mt-1 font-mono text-[14px] font-semibold text-ink tabular-nums">
                  <span dir="ltr" className="inline-block">{mukallaTime}</span>
                </p>
                <p className="text-[11px] text-ink-muted">
                  <span dir="ltr" className="inline-block">UTC+3</span>
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink-subtle">
                  {lang === 'ar' ? 'الإحداثيات' : 'COORDS'}
                </p>
                <p className="mt-1 font-mono text-[12px] font-semibold text-ink">
                  <span dir="ltr" className="inline-block">14.4843° N</span>
                </p>
                <p className="font-mono text-[11px] text-ink-muted">
                  <span dir="ltr" className="inline-block">49.0446° E</span>
                </p>
              </div>
            </div>

            {/* Clean Two-Row Footer Links */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 text-[12.5px]">
              <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-ink-muted">
                <Link to="/" className="hover:text-ink transition">
                  {lang === 'ar' ? 'الرئيسية' : 'Home'}
                </Link>
                <Link to="/services" className="hover:text-ink transition">
                  {lang === 'ar' ? 'الخدمات' : 'Services'}
                </Link>
                <Link to="/destinations" className="hover:text-ink transition">
                  {lang === 'ar' ? 'الوجهات' : 'Destinations'}
                </Link>
                <Link to="/visas" className="hover:text-ink transition">
                  {lang === 'ar' ? 'التأشيرات' : 'Visas'}
                </Link>
                <Link to="/contact" className="hover:text-ink transition">
                  {lang === 'ar' ? 'تواصل معنا' : 'Contact'}
                </Link>
              </nav>

              <div className="flex items-center gap-2">
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-porcelain text-ink ring-1 ring-line transition hover:bg-brand-amber hover:text-white hover:ring-brand-amber"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-porcelain text-ink ring-1 ring-line transition hover:bg-brand-blue hover:text-white hover:ring-brand-blue"
                  aria-label="Instagram"
                >
                  <Instagram className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-ink text-white transition hover:bg-brand-amber"
                  aria-label={lang === 'ar' ? 'العودة للأعلى' : 'Back to top'}
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* === TICKET STUB HALF (4 cols — QR + Interactive Stamp + Barcode) === */}
          <div
            onMouseMove={handleStubMouseMove}
            onMouseLeave={handleStubMouseLeave}
            className="relative flex flex-col items-center justify-between gap-5 sm:gap-6 border-t border-dashed border-line-strong bg-white p-6 sm:p-9 lg:col-span-4 lg:border-t-0"
          >
            {/* Interactive Passport Stamp */}
            <motion.div
              style={{ rotate: smoothRotate, y: smoothY }}
              className="flex h-24 w-24 select-none flex-col items-center justify-center rounded-full border-2 border-dashed border-brand-blue/50 text-center text-brand-blue ring-4 ring-brand-blue/6"
            >
              <span className="font-mono text-[8.5px] font-bold uppercase tracking-[0.22em]">
                {lang === 'ar' ? 'معتمد' : 'VERIFIED'}
              </span>
              <span className="my-0.5 text-[11px] font-semibold">
                {lang === 'ar' ? 'المكلا' : 'MUKALLA'}
              </span>
              <span className="font-mono text-[8px] text-brand-amber font-bold" dir="ltr">
                {todayCode}
              </span>
            </motion.div>

            {/* Real Scannable WhatsApp QR Code */}
            <div className="flex flex-col items-center">
              <div className="rounded-2xl bg-white p-3.5 shadow-[0_14px_34px_-18px_rgba(12,25,41,0.28)] ring-1 ring-line">
                <QRCodeSVG
                  value={SITE_CONFIG.contact.whatsappUrl}
                  size={112}
                  level="M"
                  fgColor="#14181F"
                  bgColor="#FFFFFF"
                />
              </div>
              <p className="mt-3 text-[12px] font-semibold text-ink">
                {lang === 'ar' ? 'امسح للتواصل الفوري' : 'Scan for Instant WhatsApp'}
              </p>
              <p className="font-mono text-[11px] text-ink-subtle" dir="ltr">
                {SITE_CONFIG.contact.whatsappDisplay}
              </p>
            </div>

            {/* Minimal Boarding Barcode */}
            <div className="w-full max-w-[210px]">
              <div className="ticket-barcode h-9 w-full opacity-75" aria-hidden="true" />
              <div className="mt-1.5 flex items-center justify-between font-mono text-[9.5px] tracking-widest text-ink-subtle" dir="ltr">
                <span>SDQ-{todayCode}</span>
                <span>SEQ 001</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quiet Copyright Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-[11.5px] text-ink-subtle">
          <p>
            © {new Date().getFullYear()} {t(SITE_CONFIG.brand.name)}.{' '}
            {lang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </p>
          <p className="font-mono text-[10.5px] tracking-wider" dir="ltr">
            RIY · {SITE_CONFIG.contact.coordinates.label}
          </p>
        </div>
      </div>

      {/* === MONUMENTAL HORIZON WORDMARK + SOARING MINI PLANE === */}
      <div className="relative mt-10 w-full select-none overflow-hidden pt-10 pb-0">
        {/* Delicate Flight Arc Across the Horizon (100% responsive vector motion) */}
        <div dir="ltr" className="pointer-events-none relative mx-auto max-w-6xl px-6">
          <svg viewBox="0 0 1200 120" className="w-full h-16 sm:h-24 overflow-visible" aria-hidden="true">
            <path
              id="horizon-arc"
              d="M -20,108 Q 600,-32 1220,96"
              fill="none"
              stroke="#2F92CB"
              strokeOpacity="0.22"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <g className="text-brand-amber" style={{ filter: 'drop-shadow(0 6px 12px rgba(243,147,46,0.45))' }}>
              <path
                fill="currentColor"
                transform="translate(-14, -14) scale(0.44)"
                d="M60.5 32c0-2.1-3.4-4-8.4-4.2l-13.2-.4L23.5 7.7c-.8-1-2.1-1.5-3.4-1.3l-2.6.4c-1.1.2-1.7 1.3-1.2 2.3L24 27.6l-11.2.4-6-6.2c-.6-.6-1.5-.9-2.4-.7l-1.9.3c-.9.2-1.4 1.1-1 1.9L6 32l-4.5 8.7c-.4.8.1 1.7 1 1.9l1.9.3c.9.2 1.8-.1 2.4-.7l6-6.2 11.2.4-7.7 18.5c-.5 1 .1 2.1 1.2 2.3l2.6.4c1.3.2 2.6-.3 3.4-1.3l15.4-19.7 13.2-.4c5-.2 8.4-2.1 8.4-4.2Z"
              />
              <animateMotion
                dur="9s"
                repeatCount="indefinite"
                rotate="auto"
                calcMode="spline"
                keyPoints="0;1"
                keyTimes="0;1"
                keySplines="0.35 0 0.25 1"
              >
                <mpath href="#horizon-arc" />
              </animateMotion>
            </g>
          </svg>
        </div>

        {/* Giant Translucent Horizon Type */}
        <p
          className={cn(
            'text-center font-semibold leading-[0.9] tracking-[-0.04em] text-[#14181F]/[0.045] whitespace-nowrap pb-2',
            lang === 'ar'
              ? 'font-display-ar text-[20vw] sm:text-[16.5vw]'
              : 'font-display-en text-[17vw] sm:text-[14.5vw]',
          )}
          aria-hidden="true"
        >
          {lang === 'ar' ? 'الصـادق' : 'AL-SADEQ'}
        </p>
      </div>
    </footer>
  );
}
