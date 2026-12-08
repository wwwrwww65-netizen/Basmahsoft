import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Code2,
  Globe,
  ScanBarcode,
  Server,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

interface NeedOption {
  id: string;
  labelAr: string;
  labelEn: string;
  descAr: string;
  descEn: string;
  serviceSlug: string;
  recommendedAr: string[];
  recommendedEn: string[];
  questions: Array<{
    key: string;
    labelAr: string;
    labelEn: string;
    options: Array<{ value: string; ar: string; en: string }>;
  }>;
  icon: typeof Calculator;
}

const NEED_OPTIONS: NeedOption[] = [
  {
    id: 'erp',
    labelAr: 'نظام لإدارة شركتي / محاسبة',
    labelEn: 'Company ERP / Accounting System',
    descAr: 'تنظيم الحسابات والمخزون والمبيعات والتقارير الإدارية.',
    descEn: 'Unify accounting, inventory, sales, and administrative reporting.',
    serviceSlug: 'accounting-erp',
    recommendedAr: ['الأنظمة المحاسبية وERP', 'تطوير الأنظمة حسب الطلب', 'منتج Mister Smart'],
    recommendedEn: ['Accounting & ERP Systems', 'Custom Software Engineering', 'Mister Smart Product'],
    icon: Calculator,
    questions: [
      {
        key: 'branches',
        labelAr: 'عدد الفروع أو المواقع التشغيلية',
        labelEn: 'Number of operational branches',
        options: [
          { value: 'single', ar: 'فرع واحد', en: 'Single branch' },
          { value: '2-5', ar: 'من 2 إلى 5 فروع', en: '2 to 5 branches' },
          { value: '5+', ar: 'أكثر من 5 فروع', en: 'More than 5 branches' },
        ],
      },
      {
        key: 'dataMigration',
        labelAr: 'هل توجد بيانات أو نظام حالي ترغب في نقله؟',
        labelEn: 'Do you have existing data or software to migrate?',
        options: [
          { value: 'yes_system', ar: 'نعم، لدينا نظام حالي', en: 'Yes, existing software' },
          { value: 'excel', ar: 'ملفات Excel أو سجلات ورقية', en: 'Spreadsheets or paper records' },
          { value: 'fresh', ar: 'بداية جديدة بالكامل', en: 'Starting fresh' },
        ],
      },
    ],
  },
  {
    id: 'pos',
    labelAr: 'نظام كاشير ونقاط بيع POS',
    labelEn: 'POS & Cashier System',
    descAr: 'إصدار الفواتير السريع ومتابعة حركة المبيعات اليومية.',
    descEn: 'Fast invoicing, catalog handling, and daily sales tracking.',
    serviceSlug: 'pos',
    recommendedAr: ['أنظمة نقاط البيع POS', 'منتج Mister Smart'],
    recommendedEn: ['Point of Sale (POS) Systems', 'Mister Smart Product'],
    icon: ScanBarcode,
    questions: [
      {
        key: 'counters',
        labelAr: 'عدد نقاط البيع (الكاشير)',
        labelEn: 'Number of cashier counters',
        options: [
          { value: '1-2', ar: 'نقطة إلى نقطتين', en: '1–2 counters' },
          { value: '3-10', ar: 'من 3 إلى 10 نقاط', en: '3–10 counters' },
          { value: '10+', ar: 'أكثر من 10 نقاط', en: '10+ counters' },
        ],
      },
      {
        key: 'accountingLink',
        labelAr: 'هل تحتاج إلى ربط الكاشير بنظام محاسبي؟',
        labelEn: 'Do you need accounting integration with POS?',
        options: [
          { value: 'integrated', ar: 'نعم، نظام محاسبي وكاشير معاً', en: 'Yes, unified accounting + POS' },
          { value: 'pos_only', ar: 'تركيز على نقاط البيع والمبيعات', en: 'Focus on POS & sales tracking' },
        ],
      },
    ],
  },
  {
    id: 'android',
    labelAr: 'تطبيق Android أو متعدد المنصات',
    labelEn: 'Android / Mobile Application',
    descAr: 'تطبيق للعملاء أو الموظفين أو الطلبات مرتبط بلوحة إدارة.',
    descEn: 'Customer, workforce, or ordering app synced with an admin backend.',
    serviceSlug: 'android-apps',
    recommendedAr: ['تطوير تطبيقات Android', 'الحلول التقنية والتكاملات API'],
    recommendedEn: ['Android App Development', 'API & Custom Integrations'],
    icon: Smartphone,
    questions: [
      {
        key: 'appAudience',
        labelAr: 'الفئة المستخدمة للتطبيق',
        labelEn: 'Primary app audience',
        options: [
          { value: 'customers', ar: 'العملاء والجمهور', en: 'End customers' },
          { value: 'staff', ar: 'الموظفون والفرق الميدانية', en: 'Employees & field teams' },
          { value: 'both', ar: 'العملاء والموظفون معاً', en: 'Both customers and staff' },
        ],
      },
      {
        key: 'needsAdmin',
        labelAr: 'هل يحتاج التطبيق إلى لوحة إدارة وخادم API؟',
        labelEn: 'Does the app require an admin panel and API?',
        options: [
          { value: 'full_stack', ar: 'نعم، تطبيق + لوحة إدارة + API', en: 'Yes, app + admin panel + API' },
          { value: 'existing_api', ar: 'لدينا نظام/API جاهز للربط', en: 'Connect to our existing API' },
        ],
      },
    ],
  },
  {
    id: 'ecommerce',
    labelAr: 'متجر إلكتروني متكامل',
    labelEn: 'E-Commerce Storefront',
    descAr: 'عرض المنتجات، سلة شراء، إدارة الطلبات ولوحة تحكم.',
    descEn: 'Product catalog, cart, order tracking, and store management.',
    serviceSlug: 'ecommerce',
    recommendedAr: ['تطوير المتاجر الإلكترونية', 'الاستضافة والدومينات'],
    recommendedEn: ['E-Commerce Storefronts', 'Hosting & Domains'],
    icon: ShoppingBag,
    questions: [
      {
        key: 'catalogSize',
        labelAr: 'حجم المنتجات التقريبي',
        labelEn: 'Approximate catalog size',
        options: [
          { value: 'small', ar: 'أقل من 100 منتج', en: 'Under 100 products' },
          { value: 'medium', ar: '100 إلى 1000 منتج', en: '100 – 1,000 products' },
          { value: 'large', ar: 'أكثر من 1000 منتج', en: '1,000+ products' },
        ],
      },
      {
        key: 'commerceModel',
        labelAr: 'طبيعة البيع',
        labelEn: 'Sales model',
        options: [
          { value: 'b2c', ar: 'بيع بالتجزئة للأفراد', en: 'B2C Retail' },
          { value: 'b2b', ar: 'بيع بالجملة للشركات', en: 'B2B Wholesale' },
          { value: 'hybrid', ar: 'تجزئة وجملة معاً', en: 'Hybrid B2C & B2B' },
        ],
      },
    ],
  },
  {
    id: 'website',
    labelAr: 'موقع شركة أو بوابة إلكترونية',
    labelEn: 'Corporate Website or Portal',
    descAr: 'حضور رقمي احترافي مع لوحة إدارة محتوى ومحركات بحث.',
    descEn: 'Corporate website or web portal with CMS and technical SEO.',
    serviceSlug: 'web-design-development',
    recommendedAr: ['تصميم وتطوير المواقع', 'الاستضافة والدومينات'],
    recommendedEn: ['Web Design & Development', 'Hosting & Domains'],
    icon: Globe,
    questions: [
      {
        key: 'siteType',
        labelAr: 'نوع الموقع المطلوب',
        labelEn: 'Type of website',
        options: [
          { value: 'corporate', ar: 'موقع تعريفي لشركة', en: 'Corporate website' },
          { value: 'portal', ar: 'بوابة خدمات وحسابات', en: 'Interactive service portal' },
          { value: 'landing', ar: 'صفحة إطلاق منتج أو حملة', en: 'Product launch page' },
        ],
      },
      {
        key: 'needsCms',
        labelAr: 'هل تحتاج إلى لوحة إدارة لتحديث المحتوى بنفسك؟',
        labelEn: 'Do you need a CMS to edit content independently?',
        options: [
          { value: 'yes_cms', ar: 'نعم، لوحة إدارة كاملة', en: 'Yes, full CMS' },
          { value: 'minimal', ar: 'تحديثات محدودة فقط', en: 'Minimal static updates' },
        ],
      },
    ],
  },
  {
    id: 'hosting',
    labelAr: 'استضافة مواقع ونطاقات',
    labelEn: 'Hosting & Domains',
    descAr: 'تهيئة الدومين الرسمي والاستضافة وشهادات الأمان SSL.',
    descEn: 'Domain setup, hosting configuration, and SSL security.',
    serviceSlug: 'hosting-domains',
    recommendedAr: ['استضافة المواقع وإدارة الدومينات'],
    recommendedEn: ['Web Hosting & Domain Management'],
    icon: Server,
    questions: [
      {
        key: 'domainStatus',
        labelAr: 'حالة النطاق (الدومين)',
        labelEn: 'Domain status',
        options: [
          { value: 'need_new', ar: 'أحتاج تسجيل نطاق جديد', en: 'Need a new domain' },
          { value: 'have_domain', ar: 'أمتلك نطاقاً وأحتاج ربطه واستضافته', en: 'Already own a domain' },
        ],
      },
    ],
  },
  {
    id: 'custom',
    labelAr: 'لدي فكرة مختلفة وأريد تنفيذها',
    labelEn: 'Custom Idea or Integration',
    descAr: 'تحويل فكرة خاصة أو تكامل برمجي إلى خطة تنفيذ عملية.',
    descEn: 'Turn a custom idea or system integration into a clear build brief.',
    serviceSlug: 'custom-solutions',
    recommendedAr: ['الحلول التقنية والتكاملات حسب الطلب', 'تطوير الأنظمة والبرمجيات'],
    recommendedEn: ['Custom Solutions & Integrations', 'Custom Software Development'],
    icon: Code2,
    questions: [
      {
        key: 'readiness',
        labelAr: 'ما مدى جاهزية تصور المشروع؟',
        labelEn: 'How ready is your project concept?',
        options: [
          { value: 'idea', ar: 'فكرة أولية تحتاج تحليلاً', en: 'Early idea needing discovery' },
          { value: 'doc', ar: 'لدي وصف مكتوب أو ملف متطلبات', en: 'Have a written brief' },
          { value: 'existing', ar: 'تطوير أو تكامل مع نظام قائم', en: 'Extending an existing system' },
        ],
      },
    ],
  },
];

export function SolutionLab({
  initialNeedId,
  sourcePage = '/',
  compactHeading = false,
}: {
  initialNeedId?: string;
  sourcePage?: string;
  compactHeading?: boolean;
}) {
  const { lang, t } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(initialNeedId ? 2 : 1);
  const [selectedNeedId, setSelectedNeedId] = useState<string>(initialNeedId || 'erp');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [priority, setPriority] = useState<'exploratory' | 'planned' | 'urgent'>('planned');
  const [extraNotes, setExtraNotes] = useState('');

  // Contact fields in step 4
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredContact, setPreferredContact] = useState<'phone' | 'whatsapp' | 'email'>('phone');
  const [privacyAccepted, setPrivacyAccepted] = useState(true);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  const selectedNeed = useMemo(
    () => NEED_OPTIONS.find((o) => o.id === selectedNeedId) || NEED_OPTIONS[0],
    [selectedNeedId]
  );

  const NextArrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;

  const handleSelectNeed = (id: string) => {
    setSelectedNeedId(id);
    setAnswers({});
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);

    try {
      const summaryLines = [
        `نوع المشروع: ${selectedNeed.labelAr}`,
        ...selectedNeed.questions.map((q) => {
          const val = answers[q.key];
          const found = q.options.find((o) => o.value === val);
          return `${q.labelAr}: ${found ? found.ar : 'غير محدد'}`;
        }),
        `الأولوية: ${priority}`,
        extraNotes ? `ملاحظات إضافية: ${extraNotes}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const res = await fetch('/api/public/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'solution_lab',
          fullName,
          companyName: companyName || undefined,
          phone,
          email: email || undefined,
          preferredContact,
          serviceSlug: selectedNeed.serviceSlug,
          projectType: selectedNeed.id,
          subject: `مختبر الحلول — ${selectedNeed.labelAr}`,
          details: summaryLines,
          briefJson: {
            needId: selectedNeed.id,
            needLabel: selectedNeed.labelAr,
            answers,
            priority,
            extraNotes,
            recommendedServices: selectedNeed.recommendedAr,
          },
          sourcePage,
          privacyAccepted,
          websiteHoneypot: honeypot,
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          t(
            'هذه نسخة معاينة ثابتة بدون خادم خلفي مفعل. يرجى التواصل مباشرة عبر أرقام خدمة العملاء: 00977480898998 أو 00967771116809.',
            'This static preview does not have a live backend server attached. Please contact customer service directly at 00977480898998 or 00967771116809.'
          )
        );
      }

      const body = await res.json();
      if (!res.ok) {
        throw new Error(body.error || t('تعذر إرسال الطلب. تحقق من البيانات.', 'Failed to submit request.'));
      }

      setReferenceCode(body.referenceCode);
    } catch (err: any) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (referenceCode) {
    return (
      <div className="rounded-3xl border glass-panel-strong p-8 text-center max-w-2xl mx-auto space-y-5 shadow-xl">
        <div className="w-12 h-12 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] inline-flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-bold text-[var(--text-primary)]">
          {t('تم استلام ملخص مشروعك بنجاح', 'Your Project Brief Has Been Received')}
        </h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          {t(
            'تم تسجيل طلبك في نظام BasmaSoft وسيقوم فريقنا بمراجعة الاحتياج والتواصل معك عبر وسيلة الاتصال التي اخترتها.',
            'Your request has been logged in our system. Our team will review your brief and reach out via your preferred channel.'
          )}
        </p>
        <div className="inline-flex flex-col items-center px-6 py-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)]">
          <span className="text-xs text-[var(--text-secondary)]">
            {t('الرقم المرجعي للطلب', 'Request Reference Code')}
          </span>
          <span dir="ltr" className="font-mono-tabular text-lg font-bold text-[var(--brand)] mt-0.5">
            {referenceCode}
          </span>
        </div>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setReferenceCode(null);
              setStep(1);
              setExtraNotes('');
            }}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-[var(--border-hairline)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            {t('تصميم احتياج جديد', 'Build Another Brief')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border glass-panel-strong overflow-hidden shadow-[0_24px_64px_-22px_rgba(15,23,42,0.16)] dark:shadow-[0_28px_72px_-22px_rgba(0,0,0,0.72)]">
      {/* Header & Progress */}
      <div className="p-6 sm:p-8 border-b border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          {!compactHeading && (
            <div className="text-xs font-semibold text-[var(--brand)] mb-1">
              {t('مختبر الحلول — BasmaSoft Solution Lab', 'BasmaSoft Solution Lab')}
            </div>
          )}
          <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {t('اكتشف الحل المناسب وحوّل فكرتك إلى ملخص منظم', 'Configure Your Project Brief in 4 Steps')}
          </h3>
        </div>
        <div className="flex items-center gap-2 shrink-0" aria-label={t('تقدم الخطوات', 'Step progress')}>
          {[1, 2, 3, 4].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => {
                if (num < step) setStep(num as 1 | 2 | 3 | 4);
              }}
              className={`h-2 rounded-full transition-all ${
                num === step
                  ? 'w-8 bg-[var(--brand)]'
                  : num < step
                    ? 'w-4 bg-[var(--brand)]/50 cursor-pointer'
                    : 'w-4 bg-[var(--border-hairline)]'
              }`}
              aria-label={`${t('الخطوة', 'Step')} ${num}`}
            />
          ))}
          <span className="font-mono-tabular text-xs text-[var(--text-secondary)] ms-2">
            0{step} / 04
          </span>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
        {/* Step 1: Select Need */}
        {step === 1 && (
          <motion.div
            key="lab-step-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <p className="text-sm text-[var(--text-secondary)]">
              {t('ما الذي ترغب في بنائه أو تنظيمه اليوم؟', 'What would you like to build or streamline today?')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {NEED_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = opt.id === selectedNeedId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectNeed(opt.id)}
                    className={`p-4 rounded-xl border text-start transition-all cursor-pointer group ${
                      active
                        ? 'border-[var(--brand)] bg-[var(--brand-soft)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--brand)]/60'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 mb-3 ${active ? 'text-[var(--brand)]' : 'text-[var(--text-secondary)] group-hover:text-[var(--brand)]'}`}
                      aria-hidden="true"
                    />
                    <div className="text-sm font-bold text-[var(--text-primary)] mb-1">
                      {lang === 'ar' ? opt.labelAr : opt.labelEn}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {lang === 'ar' ? opt.descAr : opt.descEn}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Step 2: Branching Questions */}
        {step === 2 && (
          <motion.div
            key="lab-step-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[var(--text-secondary)]">
                  {t('المجال المختار', 'Selected Domain')}
                </div>
                <div className="text-base font-bold text-[var(--text-primary)]">
                  {lang === 'ar' ? selectedNeed.labelAr : selectedNeed.labelEn}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-medium text-[var(--brand)] hover:underline cursor-pointer"
              >
                {t('تغيير المجال', 'Change domain')}
              </button>
            </div>

            <div className="space-y-5">
              {selectedNeed.questions.map((q) => (
                <div key={q.key} className="space-y-2.5">
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {lang === 'ar' ? q.labelAr : q.labelEn}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {q.options.map((opt) => {
                      const picked = answers[q.key] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.key]: opt.value }))}
                          className={`px-4 py-3 rounded-xl border text-sm font-medium text-start transition-colors cursor-pointer ${
                            picked
                              ? 'border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--brand)]/50'
                          }`}
                        >
                          {lang === 'ar' ? opt.ar : opt.en}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <BackArrow className="w-4 h-4" />
                <span>{t('السابق', 'Back')}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] transition-colors cursor-pointer"
              >
                <span>{t('التالي: الأولوية والملاحظات', 'Next: Priority & Notes')}</span>
                <NextArrow className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Priority & Notes */}
        {step === 3 && (
          <motion.div
            key="lab-step-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div className="space-y-2.5">
              <div className="text-sm font-semibold text-[var(--text-primary)]">
                {t('أولوية التنفيذ المتوقعة', 'Expected Project Priority')}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'exploratory', ar: 'استكشاف ودراسة أولية', en: 'Early Exploration' },
                  { id: 'planned', ar: 'مخطط للتنفيذ خلال الفترة القادمة', en: 'Planned Upcoming Build' },
                  { id: 'urgent', ar: 'أولوية عاجلة للبدء', en: 'Urgent Priority' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPriority(p.id as 'exploratory' | 'planned' | 'urgent')}
                    className={`px-4 py-3 rounded-xl border text-sm font-medium text-start transition-colors cursor-pointer ${
                      priority === p.id
                        ? 'border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                    }`}
                  >
                    {lang === 'ar' ? p.ar : p.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="lab-notes" className="block text-sm font-semibold text-[var(--text-primary)]">
                {t('وصف إضافي لاحتياجك أو أي متطلبات خاصة (اختياري)', 'Additional context or goals (optional)')}
              </label>
              <textarea
                id="lab-notes"
                rows={4}
                value={extraNotes}
                onChange={(e) => setExtraNotes(e.target.value)}
                placeholder={t(
                  'مثال: نحتاج ربط النظام مع فرعين وإصدار تقارير مبيعات يومية...',
                  'Example: We need multi-branch sync and daily operational reporting...'
                )}
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70"
              />
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <BackArrow className="w-4 h-4" />
                <span>{t('السابق', 'Back')}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] transition-colors cursor-pointer"
              >
                <span>{t('عرض الملخص وإرسال الطلب', 'Review Brief & Submit')}</span>
                <NextArrow className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 4: Organized Summary + Lead Capture */}
        {step === 4 && (
          <motion.div
            key="lab-step-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Generated Brief Summary */}
            <div className="lg:col-span-5 space-y-5 p-5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)]">
              <div className="text-xs font-semibold text-[var(--brand)]">
                {t('ملخص الاحتياج المقترح', 'Structured Solution Brief')}
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-xs text-[var(--text-secondary)]">{t('نوع الحل', 'Solution Type')}</div>
                  <div className="font-semibold text-[var(--text-primary)]">
                    {lang === 'ar' ? selectedNeed.labelAr : selectedNeed.labelEn}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-[var(--text-secondary)] mb-1">
                    {t('الخدمات والمنتجات ذات الصلة', 'Related Services & Products')}
                  </div>
                  <ul className="space-y-1 text-xs text-[var(--text-primary)]">
                    {(lang === 'ar' ? selectedNeed.recommendedAr : selectedNeed.recommendedEn).map((r) => (
                      <li key={r}>· {r}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-xs text-[var(--text-secondary)] mb-1">
                    {t('مسار التنفيذ المقترح', 'Recommended Delivery Phases')}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {t(
                      'المرحلة 1: التحليل وتحديد النطاق · المرحلة 2: التصميم والتطوير · المرحلة 3: الاختبار والإطلاق. يتم تحديد التكلفة والمدة بعد دراسة المتطلبات مع فريقنا.',
                      'Phase 1: Discovery & Scope · Phase 2: Design & Engineering · Phase 3: QA & Launch. Exact timeline and proposal follow technical review.'
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Submission Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
              {/* Honeypot hidden from users */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lab-name" className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                    {t('الاسم الكامل *', 'Full Name *')}
                  </label>
                  <input
                    id="lab-name"
                    type="text"
                    required
                    minLength={2}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label htmlFor="lab-company" className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                    {t('الشركة أو النشاط (اختياري)', 'Company / Organization (optional)')}
                  </label>
                  <input
                    id="lab-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lab-phone" className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                    {t('رقم الهاتف *', 'Phone Number *')}
                  </label>
                  <input
                    id="lab-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+967 ..."
                    className="w-full h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm font-mono-tabular text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label htmlFor="lab-email" className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                    {t('البريد الإلكتروني (اختياري)', 'Email Address (optional)')}
                  </label>
                  <input
                    id="lab-email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full h-11 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)]"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                  {t('وسيلة التواصل المفضلة', 'Preferred Contact Method')}
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'phone', ar: 'اتصال هاتفي', en: 'Phone Call' },
                    { id: 'whatsapp', ar: 'واتساب', en: 'WhatsApp' },
                    { id: 'email', ar: 'البريد الإلكتروني', en: 'Email' },
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPreferredContact(method.id as 'phone' | 'whatsapp' | 'email')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium border cursor-pointer ${
                        preferredContact === method.id
                          ? 'border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {lang === 'ar' ? method.ar : method.en}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  className="mt-0.5 rounded border-[var(--border-hairline)] accent-[var(--brand)]"
                />
                <span>
                  {t('أوافق على ', 'I agree to the ')}
                  <Link to="/privacy" className="text-[var(--brand)] underline">
                    {t('سياسة الخصوصية', 'Privacy Policy')}
                  </Link>
                  {t(' واستخدام بياناتي للتواصل بخصوص هذا الطلب.', ' and the processing of my inquiry.')}
                </span>
              </label>

              {submitError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-600 dark:text-red-400"
                >
                  {submitError}
                </div>
              )}

              <div className="pt-2 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <BackArrow className="w-4 h-4" />
                  <span>{t('تعديل الإجابات', 'Edit Answers')}</span>
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-lg bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? t('جارٍ الإرسال...', 'Submitting...') : t('إرسال طلب المشروع', 'Submit Project Brief')}
                </button>
              </div>
            </form>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </div>
  );
}
