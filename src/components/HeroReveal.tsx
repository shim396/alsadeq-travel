import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SadeqPlaneIcon } from './BrandMark';
import { cn } from '../utils/cn';

/**
 * Full-Bleed Precision-Locked Cinematic Hero Reveal across ALL screens (320px -> 1920px+).
 * - Mobile (< 768px): Full-bleed `100svh` sticky opening tailored to portrait touchscreens!
 *   White curved curtain lifts smoothly upward while the seam-locked amber-orange airplane
 *   glides along the exact cubic-Bezier edge, unveiling the panoramic wing horizon.
 * - Tablet & Desktop (>= 768px): Full-bleed `100svh` sticky opening where the sculpted
 *   white sheet slides cleanly left with the exact cubic-Bezier seam-locked plane.
 */
export function HeroReveal() {
  const { lang, isRtl } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLElement>(null);
  const mobileStageRef = useRef<HTMLElement>(null);

  // === DESKTOP & TABLET SCROLL CHOREOGRAPHY ===
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.35,
  });
  const sheetX = useTransform(smooth, [0, 0.62], ['0%', '-104%']);
  const sheetRotate = useTransform(smooth, [0, 0.62], [0, -3.5]);
  // Exact Bezier for `M 1120,-80 C 1020,240 910,560 660,720` in viewBox="0 0 1440 900"
  const planeTopPct = useTransform(smooth, [0, 0.31, 0.62], ['61.2%', '37.5%', '14.4%']);
  const planeLeftPct = useTransform(smooth, [0, 0.31, 0.62], ['58.3%', '67.1%', '73.1%']);
  const planeRotate = useTransform(smooth, [0, 0.31, 0.62], [-38, -56, -72]);
  const headlineY = useTransform(smooth, [0, 0.42], [0, -36]);
  const headlineOpacity = useTransform(smooth, [0, 0.38], [1, 0]);
  const skyScale = useTransform(smooth, [0, 0.72], [1.07, 1]);
  const revealOpacity = useTransform(smooth, [0.34, 0.56], [0, 1]);
  const revealY = useTransform(smooth, [0.34, 0.56], [24, 0]);
  const scrollHintOpacity = useTransform(smooth, [0, 0.14], [1, 0]);

  // === MOBILE FULL-BLEED PORTRAIT SCROLL CHOREOGRAPHY ===
  const { scrollYProgress: mobileScroll } = useScroll({
    target: mobileStageRef,
    offset: ['start start', 'end start'],
  });
  const mobileSmooth = useSpring(mobileScroll, {
    stiffness: 135,
    damping: 26,
    mass: 0.35,
  });
  const mobileSheetY = useTransform(mobileSmooth, [0, 0.64], ['0%', '-104%']);
  const mobileSheetRotate = useTransform(mobileSmooth, [0, 0.64], [0, -2]);
  // Exact Bezier for `M -40,625 C 95,610 265,555 440,425` in viewBox="0 0 400 800":
  // t=0.35 -> (28.4%, 74.2%), t=0.55 -> (51.0%, 70.1%), t=0.80 -> (83.2%, 61.9%)
  const mobilePlaneLeft = useTransform(mobileSmooth, [0, 0.32, 0.64], ['28.4%', '51.0%', '83.2%']);
  const mobilePlaneTop = useTransform(mobileSmooth, [0, 0.32, 0.64], ['74.2%', '70.1%', '61.9%']);
  const mobilePlaneRotate = useTransform(mobileSmooth, [0, 0.32, 0.64], [-10, -20, -34]);
  const mobileHeadlineY = useTransform(mobileSmooth, [0, 0.42], [0, -34]);
  const mobileHeadlineOpacity = useTransform(mobileSmooth, [0, 0.38], [1, 0]);
  const mobileSkyScale = useTransform(mobileSmooth, [0, 0.72], [1.08, 1]);
  const mobileRevealOpacity = useTransform(mobileSmooth, [0.34, 0.56], [0, 1]);
  const mobileRevealY = useTransform(mobileSmooth, [0.34, 0.56], [18, 0]);
  const mobileHintOpacity = useTransform(mobileSmooth, [0, 0.14], [1, 0]);

  const handleTakeoffClick = () => {
    if (!stageRef.current) return;
    window.scrollTo({
      top: stageRef.current.offsetHeight * 0.52,
      behavior: 'smooth',
    });
  };

  const handleMobileTakeoff = () => {
    if (!mobileStageRef.current) return;
    window.scrollTo({
      top: mobileStageRef.current.offsetHeight * 0.52,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* === MOBILE (< 768px): Full-Bleed 100svh Cinematic Opening === */}
      <section
        ref={mobileStageRef}
        className={cn(
          'relative w-full bg-white md:hidden',
          prefersReducedMotion ? 'min-h-[100svh]' : 'h-[158svh]',
        )}
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-white">
          {/* LAYER 1: Full-Bleed Sky & Wing Panorama */}
          <motion.div
            style={prefersReducedMotion ? undefined : { scale: mobileSkyScale }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=86"
              alt={lang === 'ar' ? 'أفق السماء من نافذة الطائرة' : 'Sky horizon above the clouds'}
              className="h-full w-full object-cover object-[68%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0C3B61]/62 via-[#1E88C9]/18 to-[#F58A1F]/16" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/70 to-transparent" />
          </motion.div>

          {/* Revealed Panoramic Caption on Mobile */}
          <motion.div
            style={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: mobileRevealOpacity, y: mobileRevealY }
            }
            className="pointer-events-none absolute inset-x-0 bottom-20 z-10 flex flex-col items-center justify-center px-5 text-center will-change-transform"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/94 px-3.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.16em] text-ink ring-1 ring-line">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-amber" />
              <span dir="ltr">RIY → 24+ WLD</span>
            </span>
            <p
              className={cn(
                'mt-3 max-w-xs text-[24px] min-[380px]:text-[28px] font-bold leading-snug text-ink drop-shadow-[0_2px_18px_rgba(255,255,255,0.92)]',
                lang === 'ar' ? 'font-display-ar' : 'font-display-en',
              )}
            >
              {lang === 'ar' ? (
                <>
                  من <span className="text-brand-blue">المكلا</span> إلى أكثر من 24 وجهة
                </>
              ) : (
                <>
                  From <span className="text-brand-blue">Mukalla</span> to 24+ destinations
                </>
              )}
            </p>
          </motion.div>

          {/* LAYER 2: Full-Bleed White Portrait Curtain + Seam-Locked Orange Plane */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    y: mobileSheetY,
                    rotate: mobileSheetRotate,
                    transformOrigin: 'top right',
                  }
            }
            className="pointer-events-none absolute inset-0 z-20 will-change-transform"
          >
            <svg
              viewBox="0 0 400 800"
              preserveAspectRatio="none"
              className="h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="mobilePortraitGlow" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E6EDF3" />
                  <stop offset="45%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#F58A1F" />
                </linearGradient>
              </defs>
              <path
                d="M -40,-80 L 440,-80 L 440,425 C 265,555 95,610 -40,625 Z"
                fill="#FFFFFF"
              />
              <path
                d="M -40,625 C 95,610 265,555 440,425"
                fill="none"
                stroke="url(#mobilePortraitGlow)"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <path
                d="M -40,619 C 95,604 265,549 440,419"
                fill="none"
                stroke="#E5EBF1"
                strokeWidth="1.2"
              />
            </svg>

            {!prefersReducedMotion && (
              <motion.div
                dir="ltr"
                style={{
                  left: mobilePlaneLeft,
                  top: mobilePlaneTop,
                  rotate: mobilePlaneRotate,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
              >
                <div className="animate-soft-float relative flex items-center">
                  <span className="absolute right-full mr-1 h-[2px] w-10 rounded-full bg-gradient-to-l from-brand-amber via-brand-amber/40 to-transparent" />
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-amber shadow-[0_10px_26px_-6px_rgba(245,138,31,0.55)] ring-1 ring-brand-amber/35">
                    <SadeqPlaneIcon className="h-5 w-5" />
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* LAYER 3: Mobile Hero Typography Inside Upper Pure-White Zone */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: mobileHeadlineY, opacity: mobileHeadlineOpacity }
            }
            className="relative z-30 flex h-[62svh] flex-col justify-center px-5 pt-16 will-change-transform"
          >
            <h1
              className={cn(
                'text-[32px] min-[380px]:text-[37px] font-bold leading-[1.16] tracking-[-0.02em] text-ink',
                lang === 'ar' ? 'font-display-ar' : 'font-display-en font-semibold',
              )}
            >
              {lang === 'ar' ? (
                <>
                  العالم <span className="text-brand-blue">أقرب</span>
                  <br />
                  ممّا تتخيّل
                </>
              ) : (
                <>
                  The world is <span className="text-brand-blue">closer</span>
                  <br />
                  than it feels
                </>
              )}
            </h1>

            <p className="mt-3.5 max-w-[330px] text-[14px] leading-[1.7] text-ink-muted">
              {lang === 'ar'
                ? 'معاملات السفارة السعودية والتأشيرات، العمرة، الطيران والفنادق، الدراسة بالخارج، والنقل البري الدولي.'
                : 'Saudi embassy filing, visas, Umrah, flights & hotels, study abroad, and land transport.'}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href="#concierge"
                className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-bold text-white transition active:scale-[0.98]"
              >
                <span>{lang === 'ar' ? 'خطّط رحلتك' : 'Plan Journey'}</span>
                {isRtl ? (
                  <ArrowUpLeft className="h-3.5 w-3.5 text-brand-amber" />
                ) : (
                  <ArrowUpRight className="h-3.5 w-3.5 text-brand-amber" />
                )}
              </a>
              <Link
                to="/destinations"
                className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2.5 text-[13px] font-medium text-ink ring-1 ring-line-strong transition active:scale-[0.98]"
              >
                <span>{lang === 'ar' ? 'الوجهات (24+)' : 'Destinations'}</span>
              </Link>
            </div>
          </motion.div>

          {/* LAYER 4: Clean Mobile Scroll Cue Pill */}
          <motion.button
            type="button"
            onClick={handleMobileTakeoff}
            style={prefersReducedMotion ? undefined : { opacity: mobileHintOpacity }}
            className="absolute bottom-6 left-1/2 z-40 flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-bold text-ink ring-1 ring-line shadow-[0_12px_28px_-14px_rgba(20,24,31,0.22)]"
          >
            <span className="whitespace-nowrap">
              {lang === 'ar' ? 'مرّر لفتح الأفق' : 'Scroll to open'}
            </span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-brand-amber">
              <ArrowDown className="h-3 w-3" />
            </span>
          </motion.button>
        </div>
      </section>

      {/* === TABLET & DESKTOP (>= 768px): Full-Bleed Locked Scroll Opening === */}
      <section
        id="top"
        ref={stageRef}
        className={cn(
          'relative hidden w-full bg-white md:block',
          prefersReducedMotion ? 'min-h-[100svh]' : 'h-[172vh]',
        )}
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-white">
          <motion.div
            style={prefersReducedMotion ? undefined : { scale: skyScale }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1800&q=88"
              alt={
                lang === 'ar'
                  ? 'أفق السماء من نافذة الطائرة نحو وجهات العالم'
                  : 'Radiant sky horizon above the clouds heading to global destinations'
              }
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0C3B61]/62 via-[#1E88C9]/18 to-[#F58A1F]/16" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/70 to-transparent" />
          </motion.div>

          <motion.div
            style={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: revealOpacity, y: revealY }
            }
            className="pointer-events-none absolute inset-x-0 bottom-24 z-10 flex flex-col items-center justify-center px-8 text-center will-change-transform"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/94 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-ink ring-1 ring-line shadow-[0_10px_28px_-14px_rgba(20,24,31,0.22)]">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-amber" />
              {lang === 'ar' ? 'المكلا ← أكثر من 24 وجهة' : 'MUKALLA → 24+ DESTINATIONS'}
            </span>
            <p
              className={cn(
                'mt-4 max-w-2xl text-3xl lg:text-5xl font-bold text-ink leading-tight drop-shadow-[0_2px_18px_rgba(255,255,255,0.9)]',
                lang === 'ar' ? 'font-display-ar' : 'font-display-en',
              )}
            >
              {lang === 'ar' ? (
                <>
                  من <span className="text-brand-blue">المكلا</span> إلى أكثر من 24 وجهة حول العالم
                </>
              ) : (
                <>
                  From <span className="text-brand-blue">Mukalla</span> to 24+ destinations worldwide
                </>
              )}
            </p>
          </motion.div>

          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    x: sheetX,
                    rotate: sheetRotate,
                    transformOrigin: 'top left',
                  }
            }
            className="pointer-events-none absolute inset-0 z-20 will-change-transform"
          >
            <svg
              viewBox="0 0 1440 900"
              preserveAspectRatio="none"
              className="h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="edgeGlow" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E6EDF3" />
                  <stop offset="45%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#F58A1F" />
                </linearGradient>
              </defs>
              <path
                d="M -160,-80 L 1120,-80 C 1020,240 910,560 660,720 C 480,835 230,875 -160,960 Z"
                fill="#FFFFFF"
              />
              <path
                d="M 1120,-80 C 1020,240 910,560 660,720 C 480,835 230,875 -160,960"
                fill="none"
                stroke="url(#edgeGlow)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M 1114,-80 C 1014,236 904,554 654,714 C 474,829 224,869 -160,954"
                fill="none"
                stroke="#E5EBF1"
                strokeWidth="1.2"
              />
              <path
                d="M -40,220 C 200,150 380,315 590,235 C 760,170 860,65 1035,88"
                fill="none"
                stroke="#14181F"
                strokeOpacity="0.035"
                strokeWidth="1"
              />
            </svg>

            {!prefersReducedMotion && (
              <motion.div
                dir="ltr"
                style={{
                  top: planeTopPct,
                  left: planeLeftPct,
                  rotate: planeRotate,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
              >
                <div className="animate-soft-float relative flex items-center">
                  <span className="absolute right-full mr-1 h-[2.5px] w-16 rounded-full bg-gradient-to-l from-brand-amber via-brand-amber/40 to-transparent" />
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-amber shadow-[0_12px_30px_-8px_rgba(245,138,31,0.55)] ring-1 ring-brand-amber/35 lg:h-14 lg:w-14">
                    <SadeqPlaneIcon className="h-6 w-6 lg:h-7 lg:w-7" />
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: headlineY, opacity: headlineOpacity }
            }
            className="relative z-30 mx-auto flex h-full max-w-7xl flex-col justify-center px-8 pt-16 pb-20 will-change-transform"
          >
            <div className={cn('max-w-[590px]', isRtl ? 'ms-auto text-right' : 'me-auto text-left')}>
              <h1
                className={cn(
                  'text-[52px] lg:text-[74px] leading-[1.14] tracking-[-0.02em] text-ink',
                  lang === 'ar' ? 'font-display-ar font-bold' : 'font-display-en font-semibold',
                )}
              >
                {lang === 'ar' ? (
                  <>
                    العالم <span className="text-brand-blue">أقرب</span>
                    <br />
                    ممّا تتخيّل
                  </>
                ) : (
                  <>
                    The world is <span className="text-brand-blue">closer</span>
                    <br />
                    than it feels
                  </>
                )}
              </h1>

              <p className="mt-6 max-w-lg text-[16px] lg:text-[17px] leading-[1.78] text-ink-muted">
                {lang === 'ar'
                  ? 'تخليص معاملات السفارة السعودية والتأشيرات، برامج العمرة، حجوزات الطيران والفنادق، الدراسة بالخارج، والنقل البري الدولي — من مكتبنا في المكلا.'
                  : 'Saudi embassy filing, global visas, Umrah packages, flights & hotels, study abroad, and overland travel — directly from our main office in Mukalla.'}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#concierge"
                  className="btn-sheen group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[13.5px] font-bold text-white transition duration-200 hover:bg-brand-blue-deep active:scale-[0.98]"
                >
                  <span>{lang === 'ar' ? 'خطّط رحلتك الآن' : 'Plan Your Journey'}</span>
                  {isRtl ? (
                    <ArrowUpLeft className="h-4 w-4 text-brand-amber transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4 text-brand-amber transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </a>
                <Link
                  to="/destinations"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[13.5px] font-medium text-ink ring-1 ring-line-strong transition duration-200 hover:bg-surface-soft hover:ring-brand-blue/50"
                >
                  <span>{lang === 'ar' ? 'استكشف الوجهات (24+)' : 'Explore Destinations (24+)'}</span>
                </Link>
              </div>
            </div>
          </motion.div>

          <motion.button
            type="button"
            onClick={handleTakeoffClick}
            style={prefersReducedMotion ? undefined : { opacity: scrollHintOpacity }}
            className="absolute bottom-7 left-1/2 z-40 flex -translate-x-1/2 cursor-pointer items-center gap-2.5 rounded-full bg-white px-4 py-2 text-[11.5px] font-bold text-ink ring-1 ring-line shadow-[0_12px_28px_-14px_rgba(20,24,31,0.18)] transition hover:-translate-y-0.5"
          >
            <span className="whitespace-nowrap">
              {lang === 'ar' ? 'مرّر لفتح الأفق' : 'Scroll to open the horizon'}
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-brand-amber">
              <ArrowDown className="h-3 w-3" />
            </span>
          </motion.button>
        </div>
      </section>
    </>
  );
}
