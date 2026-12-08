import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

interface Stage {
  num: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  deliverablesAr: string[];
  deliverablesEn: string[];
}

const STAGES: Stage[] = [
  {
    num: '01',
    titleAr: 'اكتشاف الاحتياج',
    titleEn: 'Discovery',
    summaryAr: 'نجلس مع فريقك لفهم المشكلة التشغيلية الفعلية والأهداف التي يجب أن يحققها النظام قبل اقتراح أي تقنية.',
    summaryEn: 'We start by understanding your operational challenges and measurable goals before proposing technical choices.',
    deliverablesAr: ['جلسة استكشاف احتياجات العمل', 'تحديد المشكلات والأولويات', 'توثيق الأهداف الأساسية للمشروع'],
    deliverablesEn: ['Operational discovery workshop', 'Priority & pain-point mapping', 'Core project objectives brief'],
  },
  {
    num: '02',
    titleAr: 'التحليل والتخطيط',
    titleEn: 'Analysis & Scope',
    summaryAr: 'نحوّل الأهداف إلى نطاق عمل منظم، أدوار مستخدمين، تدفق بيانات، ومراحل تنفيذ واضحة.',
    summaryEn: 'We translate goals into a clear functional scope, user role matrix, data model, and phased milestones.',
    deliverablesAr: ['وثيقة نطاق العمل والوظائف', 'مخطط الأدوار والصلاحيات', 'خريطة المراحل التنفيذية'],
    deliverablesEn: ['Functional scope specification', 'User roles & permissions map', 'Phased implementation roadmap'],
  },
  {
    num: '03',
    titleAr: 'تجربة المستخدم والتصميم',
    titleEn: 'UX & Interface Design',
    summaryAr: 'تصميم واجهات واضحة بدعم RTL أصيل وتجربة متجاوبة تسهل العمل اليومي للمستخدمين دون تعقيد.',
    summaryEn: 'Crafting native RTL and responsive interfaces designed for clarity, accessibility, and daily speed.',
    deliverablesAr: ['نماذج تفاعلية للشاشات الأساسية', 'نظام ألوان وخطوط متسق', 'مراجعة قابلية الاستخدام على الهاتف والكمبيوتر'],
    deliverablesEn: ['Interactive key screen prototypes', 'Consistent design tokens & UI kit', 'Desktop & mobile usability review'],
  },
  {
    num: '04',
    titleAr: 'التطوير والهندسة',
    titleEn: 'Engineering & Build',
    summaryAr: 'كتابة كود منظم وقابل للتوسع، بناء قاعدة البيانات وواجهات API، وتطبيق ضوابط الأمان والصلاحيات.',
    summaryEn: 'Clean, maintainable code across frontend, backend APIs, relational data layers, and server-side security.',
    deliverablesAr: ['تطوير الواجهات ومنطق الأعمال', 'بناء قاعدة البيانات والتكاملات', 'إعداد لوحة الإدارة وسجل التدقيق'],
    deliverablesEn: ['Frontend & business logic implementation', 'Database schema & API integrations', 'Admin CMS & audit logging'],
  },
  {
    num: '05',
    titleAr: 'الاختبار وضمان الجودة',
    titleEn: 'QA & Verification',
    summaryAr: 'فحص شامل للوظائف، الاستجابة على الشاشات، الأمان، الأداء، وتجربة النماذج قبل تسليم النسخة.',
    summaryEn: 'Thorough verification across functional flows, responsiveness, security boundaries, and performance.',
    deliverablesAr: ['اختبار مسارات الاستخدام والنماذج', 'فحص التوافق على المتصفحات والهواتف', 'تدقيق الصلاحيات ومعايير SEO والوصول'],
    deliverablesEn: ['End-to-end user flow validation', 'Cross-device & browser checks', 'RBAC, accessibility, and SEO audit'],
  },
  {
    num: '06',
    titleAr: 'الإطلاق والدعم',
    titleEn: 'Launch & Evolution',
    summaryAr: 'تجهيز بيئة التشغيل الرسمية، تسليم الوثائق، وتدريب فريقك على إدارة النظام والتوسع المستقبلي وفق الاتفاق.',
    summaryEn: 'Production deployment, documentation handover, and team onboarding with structured ongoing evolution as agreed.',
    deliverablesAr: ['نشر بيئة الإنتاج وتفعيل SSL', 'تدريب فريق الإدارة والمحتوى', 'متابعة وتحسينات لاحقة وفق الاتفاق'],
    deliverablesEn: ['Production rollout & SSL setup', 'Admin team training & handover', 'Ongoing support & iterations per agreement'],
  },
];

export function JourneyTimeline() {
  const { lang, t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = STAGES[selectedIndex];

  return (
    <div className="space-y-6">
      {/* Stage Stepper */}
      <div
        role="tablist"
        aria-label={t('مراحل بناء الحل', 'Solution Engineering Stages')}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
      >
        {STAGES.map((stage, idx) => {
          const active = idx === selectedIndex;
          return (
            <button
              key={stage.num}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedIndex(idx)}
              className={`relative p-4 rounded-xl border text-start transition-colors cursor-pointer overflow-hidden ${
                active
                  ? 'border-[var(--brand)] text-[var(--text-primary)] bg-[var(--bg-surface)]'
                  : 'bg-[var(--bg-canvas)] border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="journey-active-tab"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-l from-[var(--brand)] to-[var(--accent)]"
                />
              )}
              <div className="relative z-10">
                <div
                  className={`font-mono-tabular text-xs font-semibold mb-1.5 ${
                    active ? 'text-[var(--brand)]' : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {stage.num}
                </div>
                <div className="text-sm font-semibold leading-snug">
                  {lang === 'ar' ? stage.titleAr : stage.titleEn}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Stage Details Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.num}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-medium text-[var(--brand)] font-mono-tabular">
              {t(`المرحلة ${current.num} من 06`, `Phase ${current.num} of 06`)}
            </div>
            <h3 className="text-2xl font-bold text-[var(--text-primary)]">
              {lang === 'ar' ? current.titleAr : current.titleEn}
            </h3>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {lang === 'ar' ? current.summaryAr : current.summaryEn}
            </p>
          </div>

          <div className="lg:col-span-5 lg:border-s lg:border-[var(--border-hairline)] lg:ps-8 space-y-3">
            <div className="text-xs font-semibold text-[var(--text-secondary)]">
              {t('ما الذي تستلمه في هذه المرحلة', 'What You Receive in This Phase')}
            </div>
            <ul className="space-y-2.5">
              {(lang === 'ar' ? current.deliverablesAr : current.deliverablesEn).map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: lang === 'ar' ? 8 : -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.06 }}
                  className="flex items-start gap-3 text-sm text-[var(--text-primary)]"
                >
                  <span className="font-mono-tabular text-xs text-[var(--brand)] pt-0.5 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
