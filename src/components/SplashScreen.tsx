import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrandGlobeMark, SadeqPlaneIcon } from './BrandMark';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../utils/cn';

/**
 * World-Class Cinematic Splash Screen (~1.65s, featherlight GPU choreography).
 * - Pure #FFFFFF canvas with subtle breathing brand-blue aura ring.
 * - Concentric horizon meridians gently expand around the authentic Al-Sadeq globe mark.
 * - Masked editorial headline reveal + golden amber flight arc drawn smoothly.
 * - Silk-soft curved curtain exit parting upward with subtle scale settle.
 */
export function SplashScreen({ onDone }: { onDone?: () => void }) {
  const { lang } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    if (prefersReducedMotion) {
      onDoneRef.current?.();
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1650);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReducedMotion]);

  const handleExitComplete = () => {
    document.body.style.overflow = '';
    onDone?.();
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {visible && (
        <motion.div
          key="alsadeq-splash-v2"
          onClick={() => setVisible(false)}
          initial={{ opacity: 1, clipPath: 'ellipse(140% 120% at 50% 50%)' }}
          exit={{
            opacity: 0,
            clipPath: 'ellipse(120% 0% at 50% -10%)',
            scale: 1.03,
          }}
          transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-white px-6 select-none will-change-transform"
          role="dialog"
          aria-label={lang === 'ar' ? 'شاشة افتتاح وكالة الصادق' : 'Al-Sadeq Travel Welcome'}
        >
          {/* Ambient soft brand-blue atmospheric halo (extremely subtle, pure white edges) */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1.15, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(30,136,201,0.09) 0%, rgba(245,138,31,0.04) 45%, rgba(255,255,255,0) 72%)',
            }}
          />

          <div className="relative flex flex-col items-center">
            {/* Concentric Meridian Rings + Authentic Al-Sadeq Globe */}
            <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
              {/* Outer expanding meridian pulse */}
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1.55, opacity: [0, 0.55, 0] }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 rounded-full border border-brand-blue/30"
              />
              {/* Crisp static thin ring drawing softly */}
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.78, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 rounded-full border border-dashed border-brand-blue/25"
              />

              <motion.div
                initial={{ scale: 0.78, opacity: 0, rotate: -6 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24"
              >
                <BrandGlobeMark size={86} className="h-full w-full" />
              </motion.div>
            </div>

            {/* Masked Editorial Wordmark Reveal */}
            <div className="mt-5 overflow-hidden py-1">
              <motion.h2
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.62, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  'text-2xl sm:text-[28px] font-semibold tracking-tight text-ink',
                  lang === 'ar' ? 'font-display-ar' : 'font-display-en',
                )}
              >
                {lang === 'ar' ? 'وكالة الصادق' : 'Al-Sadeq Travel'}
                <span className="text-brand-amber">.</span>
              </motion.h2>
            </div>

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.52, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="mt-0.5 text-[12px] sm:text-[13px] text-ink-muted"
              >
                {lang === 'ar'
                  ? 'للسفريات والسياحة · من المكلا إلى العالم'
                  : 'From Mukalla to 24+ destinations worldwide'}
              </motion.p>
            </div>

            {/* Graceful Animated Amber-Orange Flight Arc */}
            <div dir="ltr" className="relative mt-7 h-10 w-60 sm:w-72">
              <svg viewBox="0 0 280 40" className="h-full w-full overflow-visible" aria-hidden="true">
                <path
                  d="M 10,30 Q 140,-4 270,22"
                  fill="none"
                  stroke="#E0ECF5"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <motion.path
                  d="M 10,30 Q 140,-4 270,22"
                  fill="none"
                  stroke="url(#splashArcGrad)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.05, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                />
                <defs>
                  <linearGradient id="splashArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1E88C9" />
                    <stop offset="60%" stopColor="#F58A1F" />
                    <stop offset="100%" stopColor="#F58A1F" />
                  </linearGradient>
                </defs>
              </svg>
              <motion.div
                initial={{ left: '2%', top: '74%', rotate: -20, opacity: 0, scale: 0.8 }}
                animate={{ left: '94%', top: '42%', rotate: 6, opacity: 1, scale: 1 }}
                transition={{ duration: 1.05, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -translate-x-1/2 -translate-y-1/2 text-brand-amber"
              >
                <SadeqPlaneIcon className="h-5 w-5" />
              </motion.div>
            </div>

            {/* Quiet route signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.55 }}
              dir="ltr"
              className="mt-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-brand-blue/80 uppercase"
            >
              <span>RIY</span>
              <span className="h-1 w-1 rounded-full bg-brand-amber" />
              <span>WORLD</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
