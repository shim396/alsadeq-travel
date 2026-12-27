import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  Clock,
  Globe2,
  Instagram,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { BrandGlobeMark } from './BrandMark';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG, buildWhatsAppLink } from '../data/siteConfig';
import { cn } from '../utils/cn';

const NAV_ITEMS = [
  { to: '/', end: true, label: { ar: 'الرئيسية', en: 'Home' }, hint: { ar: 'صالة الانطلاق والعروض', en: 'Welcome & highlights' } },
  { to: '/services', end: false, label: { ar: 'الخدمات', en: 'Services' }, hint: { ar: 'تأشيرات · عمرة · طيران · دراسة', en: 'Visas · Umrah · Flights · Study' } },
  { to: '/destinations', end: false, label: { ar: 'الوجهات', en: 'Destinations' }, hint: { ar: '+24 وجهة عالمية ومحلية', en: '24+ global & local routes' } },
  { to: '/visas', end: false, label: { ar: 'التأشيرات', en: 'Visas' }, hint: { ar: 'أداة فحص جاهزية أوراقك', en: 'Document readiness tool' } },
  { to: '/contact', end: false, label: { ar: 'تواصل معنا', en: 'Contact' }, hint: { ar: 'الموقع والخريطة وآراء المسافرين', en: 'Location, map & reviews' } },
];

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mukallaTime, setMukallaTime] = useState('--:--');
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const updateClock = () => {
      try {
        setMukallaTime(
          new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Aden',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }).format(new Date()),
        );
      } catch {
        setMukallaTime('UTC+3');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => {
      document.body.style.overflow = prev;
      window.clearInterval(timer);
    };
  }, [menuOpen]);

  const quickWaLink = buildWhatsAppLink(
    lang === 'ar'
      ? 'السلام عليكم، أرغب بالاستفسار عن خدمات وكالة الصادق للسفريات والسياحة.'
      : 'Hello, I would like to inquire about Al-Sadeq Travel & Tourism services.',
  );

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transform-gpu transition-colors duration-300',
          scrolled
            ? 'bg-white/96 border-b border-line shadow-[0_6px_26px_-18px_rgba(15,68,112,0.16)]'
            : 'bg-transparent border-b border-transparent',
        )}
      >
        <div className="mx-auto flex h-[66px] max-w-7xl items-center justify-between gap-2 px-3.5 min-[380px]:px-5 sm:h-[74px] sm:px-8">
          {/* Brand Identity (clean frosted pill when over hero sky for crisp legibility!) */}
          <Link
            to="/"
            className={cn(
              'group flex shrink-0 items-center gap-2 sm:gap-2.5 rounded-full transition-all duration-300 focus:outline-none',
              !scrolled && 'bg-white/90 pe-3.5 ps-1.5 py-1 ring-1 ring-line/80 backdrop-blur-md shadow-[0_6px_20px_-14px_rgba(20,24,31,0.18)]',
            )}
            aria-label={t(SITE_CONFIG.brand.name)}
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white ring-1 ring-line transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11">
              <BrandGlobeMark size={30} className="sm:h-[34px] sm:w-[34px]" />
            </div>
            <div className="flex flex-col leading-tight">
              <span
                className={cn(
                  'text-[14px] sm:text-[15px] font-semibold tracking-tight text-ink whitespace-nowrap',
                  lang === 'ar' ? 'font-display-ar' : 'font-display-en',
                )}
              >
                {t(SITE_CONFIG.brand.shortName)}
                <span className="text-brand-amber">.</span>
              </span>
              <span className="hidden min-[380px]:block text-[10.5px] sm:text-[11px] text-ink-subtle whitespace-nowrap">
                {lang === 'ar' ? 'للسفريات والسياحة' : 'Travel & Tourism'}
              </span>
            </div>
          </Link>

          {/* Center Minimal Navigation with Active Route Pill */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full bg-white/88 px-2 py-1.5 ring-1 ring-line backdrop-blur-md">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors',
                    isActive ? 'text-ink font-semibold' : 'text-ink-muted hover:text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="header-route-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-sky-wash ring-1 ring-brand-blue/25"
                      />
                    )}
                    <span className="relative z-10">{t(item.label)}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Actions: Brand-Blue AR/EN Switcher + Amber CTA + Sculpted 2-Line Hamburger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label="Language switch"
              className="relative inline-flex items-center rounded-full bg-white p-0.5 sm:p-1 ring-1 ring-line"
            >
              <Globe2 className="hidden sm:block mx-1.5 h-3.5 w-3.5 text-brand-blue" />
              {(['ar', 'en'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={cn(
                      'relative z-10 cursor-pointer rounded-full px-2 sm:px-2.5 py-1 text-[10.5px] sm:text-[11px] font-semibold tracking-wider transition-colors',
                      active ? 'text-white' : 'text-ink-muted hover:text-ink',
                    )}
                    aria-pressed={active}
                  >
                    {active && (
                      <motion.span
                        layoutId="lang-pill-active"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full bg-ink"
                      />
                    )}
                    {code === 'ar' ? 'عربي' : 'EN'}
                  </button>
                );
              })}
            </div>

            <a
              href={quickWaLink}
              target="_blank"
              rel="noreferrer"
              className="btn-sheen hidden sm:inline-flex items-center gap-2 rounded-full bg-brand-amber px-4 py-2 text-[12.5px] font-bold text-white shadow-[0_8px_20px_-10px_rgba(245,138,31,0.72)] transition hover:bg-brand-amber-deep active:scale-[0.98]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'احجز الآن' : 'Book Now'}</span>
            </a>

            {/* Luxury Animated 2-Line Hamburger Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="relative flex h-9 w-9 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full bg-white text-ink ring-1 ring-line transition-colors hover:bg-sky-wash lg:hidden"
              aria-label={menuOpen ? (lang === 'ar' ? 'إغلاق القائمة' : 'Close menu') : (lang === 'ar' ? 'فتح القائمة' : 'Open menu')}
              aria-expanded={menuOpen}
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 3.25 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="h-[1.8px] w-4 rounded-full bg-ink"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -3.25, width: 16 } : { rotate: 0, y: 0, width: 11 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="h-[1.8px] self-center rounded-full bg-brand-amber"
              />
            </button>
          </div>
        </div>

        {/* Featherlight Spring Scroll Progress Line */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleX: smoothProgress,
            transformOrigin: lang === 'ar' ? '100% 50%' : '0% 50%',
          }}
          className="h-[2px] w-full bg-gradient-to-r from-brand-blue via-brand-amber to-brand-amber opacity-90 will-change-transform"
        />
      </header>

      {/* === LUXURY CENTERED MOBILE OVERLAY MENU (No numbering, fully centered) === */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 50% 4%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 50% 4%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 50% 4%)' }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto bg-white lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ar' ? 'القائمة الرئيسية' : 'Main Navigation'}
          >
            {/* Whisper-soft radial brand-blue aura centered behind links */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 44%, rgba(30,136,201,0.065) 0%, rgba(245,138,31,0.025) 36%, rgba(255,255,255,0) 68%)',
              }}
            />

            {/* Top Bar inside Overlay: Close button on corner + Centered Brand Identity */}
            <div className="relative flex items-center justify-center px-5 pt-5 pb-3">
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="absolute end-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-surface-soft text-ink ring-1 ring-line transition-transform duration-200 hover:bg-sky-wash active:scale-95"
                aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
              >
                <span className="relative flex h-4 w-4 items-center justify-center">
                  <span className="absolute h-[1.8px] w-4 rotate-45 rounded-full bg-ink" />
                  <span className="absolute h-[1.8px] w-4 -rotate-45 rounded-full bg-brand-amber" />
                </span>
              </button>

              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.38, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white ring-1 ring-line">
                  <BrandGlobeMark size={38} />
                </div>
                <span
                  className={cn(
                    'mt-2 text-[16px] font-semibold text-ink',
                    lang === 'ar' ? 'font-display-ar' : 'font-display-en',
                  )}
                >
                  {t(SITE_CONFIG.brand.shortName)}
                  <span className="text-brand-amber">.</span>
                </span>
                <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-surface-soft px-3 py-1 ring-1 ring-line text-[10.5px] text-ink-muted">
                  <MapPin className="h-3 w-3 text-brand-blue" />
                  <span>{lang === 'ar' ? 'المكلا' : 'Mukalla'}</span>
                  <span className="h-2.5 w-px bg-line-strong" />
                  <Clock className="h-3 w-3 text-brand-amber" />
                  <span className="font-mono tabular-nums" dir="ltr">{mukallaTime}</span>
                </div>
              </motion.div>
            </div>

            {/* Centered Monumental Links (NO numbering, centered title + centered description!) */}
            <nav className="relative flex flex-1 flex-col items-center justify-center px-6 py-4 text-center">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.1 + idx * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="w-full max-w-[300px]"
                >
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setMenuOpen(false)}
                    className="group relative flex w-full flex-col items-center py-3 text-center"
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={cn(
                            'text-[22px] sm:text-[25px] font-semibold tracking-tight transition-all duration-300 group-active:scale-95',
                            isActive ? 'text-brand-blue' : 'text-ink group-hover:text-brand-blue',
                            lang === 'ar' ? 'font-display-ar' : 'font-display-en',
                          )}
                        >
                          {t(item.label)}
                        </span>
                        <span className="mt-1 text-center text-[12px] text-ink-subtle transition-colors group-hover:text-ink-muted">
                          {t(item.hint)}
                        </span>
                        <span
                          className={cn(
                            'mt-3 h-[1.5px] rounded-full transition-all duration-300',
                            isActive
                              ? 'w-16 bg-brand-amber'
                              : 'w-10 bg-line group-hover:w-20 group-hover:bg-brand-amber',
                          )}
                        />
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            {/* Centered Footer Strip inside Overlay */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center gap-3 px-6 pb-8 pt-2 text-center"
            >
              <div className="flex items-center justify-center gap-2.5">
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-surface-soft px-4 py-2 text-[11.5px] font-medium text-ink ring-1 ring-line transition hover:bg-sky-wash"
                >
                  <Instagram className="h-3.5 w-3.5 text-brand-amber" />
                  <span dir="ltr">@{SITE_CONFIG.contact.instagramHandle}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-sky-wash px-4 py-2 text-[11.5px] font-semibold text-ink transition hover:bg-sky-tint"
                >
                  <Globe2 className="h-3.5 w-3.5 text-brand-blue" />
                  <span>{lang === 'ar' ? 'English' : 'عربي'}</span>
                </button>
              </div>

              <a
                href={quickWaLink}
                target="_blank"
                rel="noreferrer"
                className="flex w-full max-w-[300px] items-center justify-center gap-2 rounded-full bg-brand-amber px-6 py-3.5 text-[13.5px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(245,138,31,0.62)] transition hover:bg-brand-amber-deep active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{lang === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}</span>
              </a>
              <p className="font-mono text-[11px] text-ink-subtle" dir="ltr">
                {SITE_CONFIG.contact.whatsappDisplay}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
