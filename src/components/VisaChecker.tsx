import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, FileCheck2, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { VISA_PRESETS, VISA_TYPE_LABELS, type VisaTypeId } from '../data/visaData';
import { buildWhatsAppLink } from '../data/siteConfig';
import { cn } from '../utils/cn';

/**
 * Interactive Boarding-Ticket Visa Checklist Studio.
 * Turns the agency's core strength (Saudi Embassy & Visas) into a serene,
 * genuinely useful tool visitors bookmark and return to.
 */
export function VisaChecker({ hideHeader = false }: { hideHeader?: boolean }) {
  const { lang, t } = useLanguage();
  const [countryId, setCountryId] = useState<string>(VISA_PRESETS[0].id);
  const country = useMemo(
    () => VISA_PRESETS.find((c) => c.id === countryId) ?? VISA_PRESETS[0],
    [countryId],
  );
  const [visaType, setVisaType] = useState<VisaTypeId>(country.types[0]);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const handleCountrySelect = (nextId: string) => {
    setCountryId(nextId);
    const next = VISA_PRESETS.find((c) => c.id === nextId);
    if (next) {
      setVisaType(next.types[0]);
    }
    setCheckedIds({});
  };

  const handleTypeSelect = (nextType: VisaTypeId) => {
    setVisaType(nextType);
    setCheckedIds({});
  };

  const docs = country.docsByType[visaType] ?? [];
  const checkedCount = docs.filter((item) => checkedIds[item.id]).length;
  const pct = docs.length ? Math.round((checkedCount / docs.length) * 100) : 0;

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSendWhatsApp = () => {
    const readyList = docs.filter((d) => checkedIds[d.id]).map((d) => `✅ ${t(d.label)}`);
    const pendingList = docs.filter((d) => !checkedIds[d.id]).map((d) => `⬜ ${t(d.label)}`);

    const msg =
      lang === 'ar'
        ? `السلام عليكم، جهزت قائمة مستندات *${country.name.ar}* (${VISA_TYPE_LABELS[visaType].ar}):\n${readyList.length ? `\nجاهز لدي:\n${readyList.join('\n')}` : ''}${pendingList.length ? `\n\nأحتاج استشارة بخصوص:\n${pendingList.join('\n')}` : ''}\n\nأرجو تأكيد المتطلبات والتكلفة.`
        : `Hello Al-Sadeq Travel, I reviewed the checklist for *${country.name.en}* (${VISA_TYPE_LABELS[visaType].en}):\n${readyList.length ? `\nReady:\n${readyList.join('\n')}` : ''}${pendingList.length ? `\n\nNeed guidance on:\n${pendingList.join('\n')}` : ''}\n\nPlease confirm requirements and processing fees.`;

    window.open(buildWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="visas" className={cn('relative mx-auto max-w-7xl scroll-mt-24 bg-white px-4 min-[380px]:px-5 sm:px-8', hideHeader ? 'py-10 sm:py-14' : 'py-14 sm:py-24')}>
      {!hideHeader && (
      <div className="mb-8 text-center sm:mb-12">
        <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
          {lang === 'ar' ? 'متطلبات التأشيرة' : 'VISA CHECKLIST'}
        </span>
        <h2
          className={cn(
            'mt-2 text-[26px] min-[380px]:text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-ink',
            lang === 'ar' ? 'font-display-ar' : 'font-display-en',
          )}
        >
          {lang === 'ar' ? 'تأكّد من أوراقك قبل التقديم' : 'Check your documents before applying'}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[14.5px] text-ink-muted">
          {lang === 'ar'
            ? 'اختر الدولة ونوع المعاملة، وحدّد المستندات الجاهزة لديك لنراجع معك الباقي مباشرة.'
            : 'Pick your destination and visa type, tick what you already have, and send the checklist straight to our specialists.'}
        </p>
      </div>
      )}

      {/* Pure Boarding-Ticket Checklist Card */}
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[24px] sm:rounded-[32px] bg-white shadow-[0_24px_65px_-38px_rgba(9,19,31,0.16)] ring-1 ring-line">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="border-b border-line bg-white p-4 sm:p-7 lg:col-span-5 lg:border-b-0 lg:border-e lg:p-8">
            <label className="text-[11.5px] font-semibold uppercase tracking-widest text-ink-subtle">
              {lang === 'ar' ? '1. اختر الوجهة' : '1. Choose Destination'}
            </label>
            <div className="mt-3 flex flex-wrap gap-2">
              {VISA_PRESETS.map((preset) => {
                const active = preset.id === countryId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleCountrySelect(preset.id)}
                    className={cn(
                      'cursor-pointer rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-all',
                      active
                        ? 'bg-ink text-white shadow-sm'
                        : 'bg-white text-ink-muted ring-1 ring-line hover:text-ink hover:ring-brand-blue/40',
                    )}
                  >
                    <span className="me-1.5 font-mono text-[10px] opacity-70">{preset.isoCode}</span>
                    {t(preset.name)}
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <label className="text-[11.5px] font-semibold uppercase tracking-widest text-ink-subtle">
                {lang === 'ar' ? '2. نوع المعاملة' : '2. Visa Category'}
              </label>
              <div className="mt-3 flex flex-col gap-2">
                {country.types.map((typeId) => {
                  const active = typeId === visaType;
                  return (
                    <button
                      key={typeId}
                      type="button"
                      onClick={() => handleTypeSelect(typeId)}
                      className={cn(
                        'flex cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-[13px] font-medium transition-all',
                        active
                          ? 'bg-sky-wash text-ink ring-1 ring-brand-blue/40'
                          : 'bg-white text-ink-muted ring-1 ring-line hover:text-ink',
                      )}
                    >
                      <span>{t(VISA_TYPE_LABELS[typeId])}</span>
                      <span
                        className={cn(
                          'h-2 w-2 rounded-full transition',
                          active ? 'bg-brand-amber' : 'bg-line-strong',
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2.5 rounded-2xl bg-white p-4 ring-1 ring-line">
              <Clock className="h-4 w-4 shrink-0 text-brand-blue" />
              <div className="text-[12.5px]">
                <p className="font-medium text-ink">{t(country.processingHint)}</p>
                <p className="text-ink-subtle">
                  {lang === 'ar'
                    ? 'قد تختلف المدة حسب الموسم وموافقة السفارة.'
                    : 'Timelines may vary with embassy schedules.'}
                </p>
              </div>
            </div>
          </div>

          {/* Checklist Output Column */}
          <div className="flex flex-col justify-between p-4 sm:p-7 lg:col-span-7 lg:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-line-strong pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-amber/12 text-brand-amber">
                    <FileCheck2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className={cn('text-lg font-semibold text-ink', lang === 'ar' ? 'font-display-ar' : 'font-display-en')}>
                      {t(country.name)}
                    </h3>
                    <p className="text-[12.5px] text-ink-muted">{t(VISA_TYPE_LABELS[visaType])}</p>
                  </div>
                </div>
                <div className="text-end">
                  <span className="font-mono text-2xl font-semibold text-ink" dir="ltr">
                    {pct}%
                  </span>
                  <p className="text-[11px] text-ink-subtle">
                    {lang === 'ar' ? 'جاهزية الملف' : 'File Readiness'}
                  </p>
                </div>
              </div>

              {/* Readiness Bar */}
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#F1F4F7]">
                <motion.div
                  initial={false}
                  animate={{ width: `${pct}%` }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-amber"
                />
              </div>

              {/* Interactive Checklist Rows */}
              <ul className="mt-6 space-y-2.5">
                {docs.map((item) => {
                  const checked = !!checkedIds[item.id];
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleItem(item.id)}
                        className={cn(
                          'flex w-full cursor-pointer items-center gap-3.5 rounded-2xl p-3.5 text-start transition-all ring-1',
                          checked
                            ? 'bg-sky-wash/75 ring-brand-blue/35'
                            : 'bg-surface-soft ring-line hover:bg-white',
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors',
                            checked
                              ? 'border-brand-amber bg-brand-amber text-white'
                              : 'border-line-strong bg-white',
                          )}
                        >
                          {checked && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                        </span>
                        <span
                          className={cn(
                            'flex-1 text-[13.5px] leading-snug transition-colors',
                            checked ? 'text-ink-muted line-through' : 'text-ink',
                          )}
                        >
                          {t(item.label)}
                        </span>
                        <span
                          className={cn(
                            'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium',
                            item.required
                              ? 'bg-brand-blue/10 text-brand-blue-deep'
                              : 'bg-line/70 text-ink-subtle',
                          )}
                        >
                          {item.required
                            ? lang === 'ar'
                              ? 'أساسي'
                              : 'Required'
                            : lang === 'ar'
                              ? 'اختياري'
                              : 'Optional'}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-line pt-6">
              <p className="text-[12px] text-ink-subtle">
                {lang === 'ar'
                  ? 'القائمة إرشادية — نؤكد لك التفاصيل النهائية فوراً حسب جنسيتك ونوع جوازك.'
                  : 'Guidance list — we confirm exact requirements immediately based on your passport.'}
              </p>
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-amber px-5 py-3 text-[13px] font-semibold text-white shadow-[0_12px_24px_-10px_rgba(243,147,46,0.68)] transition hover:bg-brand-amber-deep"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{lang === 'ar' ? 'أرسل القائمة للتأكيد' : 'Confirm on WhatsApp'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
