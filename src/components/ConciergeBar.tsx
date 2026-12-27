import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Bus,
  FileCheck2,
  GraduationCap,
  Landmark,
  MessageCircle,
  Plane,
  Users,
  Calendar,
  ChevronDown,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppLink, type LocalizedText } from '../data/siteConfig';
import { cn } from '../utils/cn';

export type ConciergeTabId = 'flight' | 'visa' | 'umrah' | 'hotel' | 'study' | 'land';

const TABS: {
  id: ConciergeTabId;
  label: LocalizedText;
  icon: typeof Plane;
}[] = [
  { id: 'flight', label: { ar: 'طيران', en: 'Flights' }, icon: Plane },
  { id: 'visa', label: { ar: 'تأشيرات وسفارة', en: 'Visas & Embassy' }, icon: FileCheck2 },
  { id: 'umrah', label: { ar: 'عمرة وزيارة', en: 'Umrah & Visit' }, icon: Landmark },
  { id: 'hotel', label: { ar: 'فنادق وبرامج', en: 'Hotels & Tours' }, icon: Building2 },
  { id: 'study', label: { ar: 'دراسة بالخارج', en: 'Study Abroad' }, icon: GraduationCap },
  { id: 'land', label: { ar: 'نقل بري', en: 'Land Transport' }, icon: Bus },
];

function MinimalSelect({
  value,
  options,
  onChange,
}: {
  value: string;
  options: { value: string; label: string }[];
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const current = options.find((o) => o.value === value) ?? options[0];

  return (
    <div ref={boxRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="flex h-12 w-full cursor-pointer items-center justify-between gap-2 rounded-2xl bg-surface-soft px-3.5 text-[13px] font-medium text-ink ring-1 ring-line transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
      >
        <span className="truncate">{current?.label}</span>
        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 text-ink-subtle transition-transform duration-200',
            open && 'rotate-180 text-brand-blue',
          )}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-x-0 bottom-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_18px_45px_-14px_rgba(12,25,41,0.22)] ring-1 ring-line"
          >
            {options.map((opt) => {
              const active = opt.value === current?.value;
              return (
                <li key={opt.value}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-start text-[12.5px] transition',
                      active
                        ? 'bg-sky-wash font-semibold text-ink'
                        : 'text-ink-muted hover:bg-porcelain hover:text-ink',
                    )}
                  >
                    <span className="truncate">{opt.label}</span>
                    {active && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-amber" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ConciergeBar({
  activeTab,
  onTabChange,
}: {
  activeTab: ConciergeTabId;
  onTabChange: (tab: ConciergeTabId) => void;
}) {
  const { lang, t } = useLanguage();
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [fromCity, setFromCity] = useState(lang === 'ar' ? 'المكلا / الريان' : 'Mukalla / Riyan');
  const [fromEdited, setFromEdited] = useState(false);
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const todayIso = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Aden',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(new Date());
    } catch {
      const now = new Date();
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    }
  }, []);
  const [travelers, setTravelers] = useState('1');
  const [subType, setSubType] = useState('');
  const [sentPulse, setSentPulse] = useState(false);

  useEffect(() => {
    if (!fromEdited) {
      setFromCity(lang === 'ar' ? 'المكلا / الريان' : 'Mukalla / Riyan');
    }
  }, [lang, fromEdited]);

  useEffect(() => {
    if (activeTab === 'visa') {
      setSubType(lang === 'ar' ? 'معاملات السفارة السعودية' : 'Saudi Embassy');
    } else if (activeTab === 'umrah') {
      setSubType(lang === 'ar' ? 'برنامج اقتصادي' : 'Economy Package');
    } else if (activeTab === 'study') {
      setSubType(lang === 'ar' ? 'لغة / معهد' : 'Language');
    }
  }, [activeTab, lang]);

  const placeholders = useMemo(() => {
    switch (activeTab) {
      case 'flight':
        return {
          destLabel: lang === 'ar' ? 'إلى أين؟' : 'Destination',
          destPh: lang === 'ar' ? 'جدة، القاهرة، إسطنبول...' : 'Jeddah, Cairo, Istanbul...',
          extraLabel: lang === 'ar' ? 'عدد المسافرين' : 'Travelers',
        };
      case 'visa':
        return {
          destLabel: lang === 'ar' ? 'الدولة المطلوبة' : 'Country',
          destPh: lang === 'ar' ? 'السعودية، مصر، سنغافورة...' : 'Saudi Arabia, Egypt, Singapore...',
          extraLabel: lang === 'ar' ? 'نوع المعاملة' : 'Service Type',
        };
      case 'umrah':
        return {
          destLabel: lang === 'ar' ? 'نقطة الانطلاق' : 'Departure City',
          destPh: lang === 'ar' ? 'المكلا، سيئون، عدن...' : 'Mukalla, Seiyun, Aden...',
          extraLabel: lang === 'ar' ? 'نوع البرنامج' : 'Package',
        };
      case 'hotel':
        return {
          destLabel: lang === 'ar' ? 'المدينة / المنتجع' : 'City / Resort',
          destPh: lang === 'ar' ? 'دبي، المالديف، ماليزيا...' : 'Dubai, Maldives, Malaysia...',
          extraLabel: lang === 'ar' ? 'عدد النزلاء' : 'Guests',
        };
      case 'study':
        return {
          destLabel: lang === 'ar' ? 'دولة الدراسة' : 'Study Country',
          destPh: lang === 'ar' ? 'ماليزيا، سنغافورة، مصر...' : 'Malaysia, Singapore, Egypt...',
          extraLabel: lang === 'ar' ? 'المرحلة الدراسية' : 'Program Level',
        };
      case 'land':
        return {
          destLabel: lang === 'ar' ? 'الوجهة البرية' : 'Land Route',
          destPh: lang === 'ar' ? 'الرياض، صلالة، جدة...' : 'Riyadh, Salalah, Jeddah...',
          extraLabel: lang === 'ar' ? 'عدد المقاعد' : 'Seats',
        };
    }
  }, [activeTab, lang]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tabTitle = TABS.find((item) => item.id === activeTab)?.label[lang] ?? '';
    const destText = destination.trim() || (lang === 'ar' ? 'غير محدد بعد' : 'To be discussed');
    const dateText = date || (lang === 'ar' ? 'مرن' : 'Flexible');

    const msg =
      lang === 'ar'
        ? `السلام عليكم وكالة الصادق للسفريات والسياحة ✈️\nأرغب بطلب خدمة: *${tabTitle}*\n• ${activeTab === 'flight' ? `من: ${fromCity}\n• ` : ''}الوجهة / التفاصيل: ${destText}\n• التاريخ المقترح: ${dateText}\n• ${placeholders.extraLabel}: ${activeTab === 'visa' || activeTab === 'umrah' || activeTab === 'study' ? subType : travelers}`
        : `Hello Al-Sadeq Travel & Tourism ✈️\nI would like to inquire about: *${tabTitle}*\n• ${activeTab === 'flight' ? `From: ${fromCity}\n• ` : ''}Destination / Details: ${destText}\n• Preferred Date: ${dateText}\n• ${placeholders.extraLabel}: ${activeTab === 'visa' || activeTab === 'umrah' || activeTab === 'study' ? subType : travelers}`;

    window.open(buildWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
    setSentPulse(true);
    setTimeout(() => setSentPulse(false), 3200);
  };

  return (
    <section
      id="concierge"
      className="relative z-30 mx-auto mt-4 max-w-6xl scroll-mt-24 px-4 min-[380px]:px-5 sm:mt-8 sm:px-8 lg:mt-10"
    >
      <div className="rounded-[24px] sm:rounded-[28px] bg-white p-4 sm:p-6 lg:p-7 shadow-[0_20px_55px_-30px_rgba(20,24,31,0.14)] ring-1 ring-line">
        {/* Tabs Row (responsive clean 2-col pills on narrow phones, full horizontal row on desktop!) */}
        <div className="grid grid-cols-2 gap-1.5 pb-4 border-b border-line min-[480px]:grid-cols-3 lg:flex lg:flex-wrap lg:items-center lg:gap-1.5">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  'relative flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[12px] sm:text-[13px] font-medium transition-colors lg:justify-start lg:px-4',
                  active ? 'text-white' : 'bg-surface-soft/75 text-ink-muted hover:text-ink hover:bg-surface-soft lg:bg-transparent',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="concierge-active-tab"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-ink"
                  />
                )}
                <Icon className={cn('relative z-10 h-3.5 w-3.5 shrink-0', active && 'text-brand-amber')} />
                <span className="relative z-10 truncate">{t(tab.label)}</span>
              </button>
            );
          })}
        </div>

        {/* Inputs Row */}
        <AnimatePresence mode="wait">
          <motion.form
            key={`${activeTab}-${lang}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.16 }}
            onSubmit={handleSubmit}
            className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end"
          >
            {activeTab === 'flight' && (
              <div className="lg:col-span-3">
                <label className="mb-1.5 flex items-center gap-1.5 text-[11.5px] font-medium text-ink-subtle">
                  <MapPin className="h-3.5 w-3.5 text-brand-blue" />
                  <span>{lang === 'ar' ? 'من أين؟' : 'Departure'}</span>
                </label>
                <input
                  type="text"
                  value={fromCity}
                  onChange={(e) => {
                    setFromEdited(true);
                    setFromCity(e.target.value);
                  }}
                  className="h-12 w-full rounded-2xl bg-surface-soft px-4 text-[13.5px] text-ink ring-1 ring-line transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
                />
              </div>
            )}

            <div className={activeTab === 'flight' ? 'lg:col-span-3' : 'lg:col-span-4'}>
              <label className="mb-1.5 flex items-center gap-1.5 text-[11.5px] font-medium text-ink-subtle">
                <MapPin className="h-3.5 w-3.5 text-brand-amber" />
                <span>{placeholders.destLabel}</span>
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder={placeholders.destPh}
                className="h-12 w-full rounded-2xl bg-surface-soft px-4 text-[13.5px] text-ink placeholder:text-ink-subtle/70 ring-1 ring-line transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
              />
            </div>

            <div className={activeTab === 'flight' ? 'lg:col-span-2' : 'lg:col-span-3'}>
              <label className="mb-1.5 flex items-center gap-1.5 text-[11.5px] font-medium text-ink-subtle">
                <Calendar className="h-3.5 w-3.5 text-brand-blue" />
                <span>{lang === 'ar' ? 'التاريخ المقترح' : 'Preferred Date'}</span>
              </label>
              <div
                onClick={() => {
                  const input = dateInputRef.current;
                  if (!input) return;
                  try {
                    input.showPicker?.();
                  } catch {
                    input.focus();
                  }
                }}
                className="relative flex h-12 w-full cursor-pointer items-center justify-between rounded-2xl bg-surface-soft px-3.5 text-[13px] ring-1 ring-line transition hover:bg-white focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-blue/40"
              >
                <span
                  dir="ltr"
                  className={cn(
                    'truncate',
                    date ? 'font-mono text-ink' : 'text-ink-subtle/85',
                  )}
                >
                  {date || (lang === 'ar' ? 'اختر التاريخ' : 'Select date')}
                </span>
                <Calendar className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
                <input
                  ref={dateInputRef}
                  type="date"
                  lang="en-GB"
                  dir="ltr"
                  min={todayIso}
                  value={date}
                  onChange={(e) => {
                    const next = e.target.value;
                    if (!next || next >= todayIso) {
                      setDate(next);
                    }
                  }}
                  aria-label={lang === 'ar' ? 'التاريخ المقترح' : 'Preferred Date'}
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
                />
              </div>
            </div>

            <div className={activeTab === 'flight' ? 'lg:col-span-2' : 'lg:col-span-2'}>
              <label className="mb-1.5 flex items-center gap-1.5 text-[11.5px] font-medium text-ink-subtle">
                <Users className="h-3.5 w-3.5 text-brand-blue" />
                <span>{placeholders.extraLabel}</span>
              </label>
              {activeTab === 'visa' ? (
                <MinimalSelect
                  value={subType}
                  onChange={setSubType}
                  options={[
                    {
                      value: lang === 'ar' ? 'معاملات السفارة السعودية' : 'Saudi Embassy',
                      label: lang === 'ar' ? 'السفارة السعودية' : 'Saudi Embassy',
                    },
                    {
                      value: lang === 'ar' ? 'تأشيرة سياحية' : 'Tourist Visa',
                      label: lang === 'ar' ? 'سياحية' : 'Tourist',
                    },
                    {
                      value: lang === 'ar' ? 'تأشيرة علاجية' : 'Medical Visa',
                      label: lang === 'ar' ? 'علاجية' : 'Medical',
                    },
                    {
                      value: lang === 'ar' ? 'تأشيرة أعمال' : 'Business Visa',
                      label: lang === 'ar' ? 'أعمال' : 'Business',
                    },
                  ]}
                />
              ) : activeTab === 'umrah' ? (
                <MinimalSelect
                  value={subType}
                  onChange={setSubType}
                  options={[
                    {
                      value: lang === 'ar' ? 'برنامج اقتصادي' : 'Economy Package',
                      label: lang === 'ar' ? 'اقتصادي' : 'Economy',
                    },
                    {
                      value: lang === 'ar' ? 'برنامج مريح 4-5 نجوم' : 'Comfort 4-5 Star',
                      label: lang === 'ar' ? 'مريح / VIP' : 'Comfort / VIP',
                    },
                    {
                      value: lang === 'ar' ? 'عمرة عائلية خاصة' : 'Private Family',
                      label: lang === 'ar' ? 'عائلي خاص' : 'Private Family',
                    },
                  ]}
                />
              ) : activeTab === 'study' ? (
                <MinimalSelect
                  value={subType}
                  onChange={setSubType}
                  options={[
                    {
                      value: lang === 'ar' ? 'لغة / معهد' : 'Language',
                      label: lang === 'ar' ? 'معهد لغة' : 'Language',
                    },
                    {
                      value: lang === 'ar' ? 'بكالوريوس' : 'Bachelor',
                      label: lang === 'ar' ? 'بكالوريوس' : 'Bachelor',
                    },
                    {
                      value: lang === 'ar' ? 'ماجستير / دراسات عليا' : 'Master / PhD',
                      label: lang === 'ar' ? 'ماجستير' : 'Master / PhD',
                    },
                  ]}
                />
              ) : (
                <MinimalSelect
                  value={travelers}
                  onChange={setTravelers}
                  options={['1', '2', '3', '4', '5+'].map((n) => ({
                    value: n,
                    label: lang === 'ar' ? `${n} ${n === '1' ? 'مسافر' : 'مسافرين'}` : `${n} pax`,
                  }))}
                />
              )}
            </div>

            <div className={activeTab === 'flight' ? 'sm:col-span-2 lg:col-span-2' : 'sm:col-span-2 lg:col-span-3'}>
              <button
                type="submit"
                className="btn-sheen flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-brand-amber px-4 text-[13.5px] font-bold text-white shadow-[0_12px_26px_-10px_rgba(245,138,31,0.72)] transition-all duration-300 hover:bg-brand-amber-deep hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {sentPulse
                    ? lang === 'ar'
                      ? 'تم تجهيز الرسالة!'
                      : 'Opening WhatsApp!'
                    : lang === 'ar'
                      ? 'أرسل عبر واتساب'
                      : 'Send on WhatsApp'}
                </span>
              </button>
            </div>
          </motion.form>
        </AnimatePresence>

        {/* Quiet reassurance line */}
        <div className="mt-4 flex flex-col items-center justify-between gap-2 text-center text-[11.5px] text-ink-subtle sm:flex-row sm:text-start">
          <span>
            {lang === 'ar'
              ? 'يتجهز طلبك برسالة منسّقة مباشرة إلى فريقنا على واتساب — بدون أي رسوم مسبقة.'
              : 'Your request opens as a clean, pre-formatted WhatsApp message with our team — zero commitment.'}
          </span>
          <span className="font-mono text-[11px] text-brand-blue" dir="ltr">
            +967 777 940 008
          </span>
        </div>
      </div>
    </section>
  );
}
