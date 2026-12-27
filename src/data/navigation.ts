import type { LocalizedText } from './siteConfig';

export interface NavItem {
  to: string;
  end: boolean;
  label: LocalizedText;
  hint: LocalizedText;
}

/**
 * Single source of truth for primary navigation links (shared by Header and BoardingPassFooter).
 */
export const NAV_ITEMS: NavItem[] = [
  {
    to: '/',
    end: true,
    label: { ar: 'الرئيسية', en: 'Home' },
    hint: { ar: 'صالة الانطلاق والعروض', en: 'Welcome & highlights' },
  },
  {
    to: '/services',
    end: false,
    label: { ar: 'الخدمات', en: 'Services' },
    hint: { ar: 'تأشيرات · عمرة · طيران · دراسة', en: 'Visas · Umrah · Flights · Study' },
  },
  {
    to: '/destinations',
    end: false,
    label: { ar: 'الوجهات', en: 'Destinations' },
    hint: { ar: '+24 وجهة عالمية ومحلية', en: '24+ global & local routes' },
  },
  {
    to: '/visas',
    end: false,
    label: { ar: 'التأشيرات', en: 'Visas' },
    hint: { ar: 'أداة فحص جاهزية أوراقك', en: 'Document readiness tool' },
  },
  {
    to: '/contact',
    end: false,
    label: { ar: 'تواصل معنا', en: 'Contact' },
    hint: { ar: 'الموقع والخريطة وآراء المسافرين', en: 'Location, map & reviews' },
  },
];
