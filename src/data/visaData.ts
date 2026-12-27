import type { LocalizedText } from './siteConfig';

export type VisaTypeId = 'tourist' | 'umrah' | 'study' | 'medical' | 'embassy';

export interface VisaRequirementItem {
  id: string;
  label: LocalizedText;
  required: boolean;
}

export interface VisaCountryPreset {
  id: string;
  isoCode: string;
  name: LocalizedText;
  types: VisaTypeId[];
  processingHint: LocalizedText;
  docsByType: Partial<Record<VisaTypeId, VisaRequirementItem[]>>;
}

export const VISA_TYPE_LABELS: Record<VisaTypeId, LocalizedText> = {
  embassy: { ar: 'معاملات السفارة السعودية', en: 'Saudi Embassy Transactions' },
  umrah: { ar: 'عمرة / زيارة', en: 'Umrah / Family Visit' },
  tourist: { ar: 'سياحية', en: 'Tourist Visa' },
  study: { ar: 'دراسية', en: 'Study Abroad' },
  medical: { ar: 'علاجية', en: 'Medical Visa' },
};

const BASE_PASSPORT: VisaRequirementItem = {
  id: 'passport',
  label: { ar: 'جواز سفر ساري لمدة 6 أشهر على الأقل', en: 'Passport valid for at least 6 months' },
  required: true,
};

const BASE_PHOTO: VisaRequirementItem = {
  id: 'photo',
  label: { ar: 'صورة شخصية حديثة بخلفية بيضاء (بدون نظارات)', en: 'Recent white-background passport photo' },
  required: true,
};

const BASE_CONTACT: VisaRequirementItem = {
  id: 'contact',
  label: { ar: 'رقم الجوال + تاريخ السفر المقترح', en: 'Phone number & preferred travel date' },
  required: true,
};

export const VISA_PRESETS: VisaCountryPreset[] = [
  {
    id: 'sa',
    isoCode: 'SA',
    name: { ar: 'المملكة العربية السعودية', en: 'Saudi Arabia' },
    types: ['embassy', 'umrah', 'tourist'],
    processingHint: { ar: 'متابعة يومية · معاملات معتمدة', en: 'Daily tracking · Certified filing' },
    docsByType: {
      embassy: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'sa-inv', label: { ar: 'أصل أو نسخة مستند الدعوة / التأشيرة الصادرة', en: 'Visa authorization / invitation document' }, required: true },
        { id: 'sa-med', label: { ar: 'الفحص الطبي والتصديقات المطلوبة (إن وجدت)', en: 'Medical exam & attestations (if required)' }, required: false },
        { id: 'sa-id', label: { ar: 'نسخة الهوية الوطنية أو الإقامة', en: 'National ID or residency copy' }, required: true },
      ],
      umrah: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'sa-vax', label: { ar: 'شهادة التطعيمات المعتمدة (عند الطلب)', en: 'Vaccination certificate (if required)' }, required: false },
        { id: 'sa-mahram', label: { ar: 'وثيقة القرابة / المرافقين للمجموعة العائلية', en: 'Family relationship document (if applicable)' }, required: false },
        BASE_CONTACT,
      ],
      tourist: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'sa-hotel', label: { ar: 'حجز فندق مبدئي (نرتّبه لك)', en: 'Preliminary hotel booking (we arrange it)' }, required: false },
        BASE_CONTACT,
      ],
    },
  },
  {
    id: 'eg',
    isoCode: 'EG',
    name: { ar: 'مصر', en: 'Egypt' },
    types: ['tourist', 'medical', 'study'],
    processingHint: { ar: 'تقديرياً: 5 – 12 يوم عمل', en: 'Est. 5 – 12 business days' },
    docsByType: {
      tourist: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'eg-flight', label: { ar: 'تحديد مسار وتاريخ الرحلة المبدئي', en: 'Preferred flight route & dates' }, required: true },
        BASE_CONTACT,
      ],
      medical: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'eg-report', label: { ar: 'تقرير طبي حديث أو موعد المستشفى بمصر', en: 'Recent medical report or appointment' }, required: true },
        { id: 'eg-companion', label: { ar: 'جواز المرافق (إن وجد)', en: 'Companion passport copy (if any)' }, required: false },
      ],
      study: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'eg-accept', label: { ar: 'خطاب القبول الجامعي أو آخر شهادة مصدّقة', en: 'University acceptance or attested certificate' }, required: true },
        BASE_CONTACT,
      ],
    },
  },
  {
    id: 'sg',
    isoCode: 'SG',
    name: { ar: 'سنغافورة', en: 'Singapore' },
    types: ['tourist', 'study'],
    processingHint: { ar: 'تقديرياً: 5 – 10 أيام عمل', en: 'Est. 5 – 10 business days' },
    docsByType: {
      tourist: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'sg-bank', label: { ar: 'كشف حساب بنكي لآخر 3 – 6 أشهر (عند الطلب)', en: 'Recent bank statement (if required)' }, required: false },
        { id: 'sg-plan', label: { ar: 'خطة السفر وحجز الفندق (نعدّها لك)', en: 'Hotel & itinerary plan (we prepare it)' }, required: true },
      ],
      study: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'sg-ipa', label: { ar: 'خطاب القبول من المعهد أو الجامعة (IPA)', en: 'Institution acceptance letter (IPA)' }, required: true },
        { id: 'sg-cert', label: { ar: 'الشهادات الأكاديمية مترجمة للإنجليزية', en: 'Translated academic transcripts' }, required: true },
      ],
    },
  },
  {
    id: 'my',
    isoCode: 'MY',
    name: { ar: 'ماليزيا', en: 'Malaysia' },
    types: ['tourist', 'study'],
    processingHint: { ar: 'تقديرياً: 3 – 7 أيام عمل', en: 'Est. 3 – 7 business days' },
    docsByType: {
      tourist: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'my-ticket', label: { ar: 'تذكرة ذهاب وعودة مبدئية + حجز فندقي', en: 'Return ticket & hotel plan' }, required: true },
        BASE_CONTACT,
      ],
      study: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'my-offer', label: { ar: 'خطاب القبول الجامعي / معهد اللغة', en: 'University or language institute offer' }, required: true },
        { id: 'my-health', label: { ar: 'الشهادات مصدقة + نموذج الفحص الطبي', en: 'Attested certificates & health form' }, required: true },
      ],
    },
  },
  {
    id: 'ae',
    isoCode: 'AE',
    name: { ar: 'الإمارات العربية المتحدة', en: 'United Arab Emirates' },
    types: ['tourist'],
    processingHint: { ar: 'إنجاز سريع · 2 – 5 أيام عمل', en: 'Express · 2 – 5 business days' },
    docsByType: {
      tourist: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'ae-duration', label: { ar: 'اختيار مدة التأشيرة (30 أو 60 يوماً)', en: 'Select duration (30 or 60 days)' }, required: true },
        BASE_CONTACT,
      ],
    },
  },
  {
    id: 'tr',
    isoCode: 'TR',
    name: { ar: 'تركيا', en: 'Turkey' },
    types: ['tourist', 'medical', 'study'],
    processingHint: { ar: 'تقديرياً: 7 – 14 يوم عمل', en: 'Est. 7 – 14 business days' },
    docsByType: {
      tourist: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'tr-bank', label: { ar: 'إثبات عمل / كشف حساب داعم للملف', en: 'Employment letter / supporting statement' }, required: true },
        { id: 'tr-ins', label: { ar: 'تأمين سفر وحجز مبدئي (نرتّبه لك)', en: 'Travel insurance & booking (we arrange)' }, required: false },
      ],
      medical: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'tr-hosp', label: { ar: 'دعوة أو موعد المستشفى في تركيا', en: 'Hospital appointment letter in Turkey' }, required: true },
      ],
      study: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'tr-adm', label: { ar: 'قبول جامعي رسمي + الشهادات مترجمة', en: 'Official acceptance & translated records' }, required: true },
      ],
    },
  },
  {
    id: 'qa',
    isoCode: 'QA',
    name: { ar: 'دولة قطر', en: 'Qatar' },
    types: ['tourist'],
    processingHint: { ar: 'تقديرياً: 3 – 7 أيام عمل', en: 'Est. 3 – 7 business days' },
    docsByType: {
      tourist: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'qa-stay', label: { ar: 'حجز فندق أو بيانات مستضيف في قطر', en: 'Hotel booking or host details' }, required: true },
        BASE_CONTACT,
      ],
    },
  },
  {
    id: 'jo',
    isoCode: 'JO',
    name: { ar: 'الأردن', en: 'Jordan' },
    types: ['tourist', 'medical'],
    processingHint: { ar: 'تقديرياً: 5 – 10 أيام عمل', en: 'Est. 5 – 10 business days' },
    docsByType: {
      tourist: [BASE_PASSPORT, BASE_PHOTO, BASE_CONTACT],
      medical: [
        BASE_PASSPORT,
        BASE_PHOTO,
        { id: 'jo-med', label: { ar: 'التقرير الطبي أو كتاب المستشفى الأردني', en: 'Medical report or hospital letter' }, required: true },
      ],
    },
  },
];
