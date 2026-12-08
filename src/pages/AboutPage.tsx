import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/SeoHead';
import { JourneyTimeline } from '../components/marketing/JourneyTimeline';

export function AboutPage() {
  const { lang, t } = useLanguage();
  const { data } = useSiteData();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <>
      <SeoHead
        title={t('من نحن — BasmaSoft', 'About Us — BasmaSoft')}
        description={t(
          'تعرف على شركة BasmaSoft، منهجيتنا في تطوير الأنظمة البرمجية والمنتجات الرقمية، وكيف نحول احتياج العمل إلى نظام قابل للتوسع.',
          'Learn about BasmaSoft, our software engineering methodology, and how we turn business requirements into scalable digital systems.'
        )}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-semibold text-[var(--brand)]">
              {t('عن الشركة — BasmaSoft', 'About BasmaSoft')}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-tight">
              {t(
                'شركة برمجيات وحلول تقنية تبني أنظمة ومنتجات رقمية مصممة للعمل الحقيقي',
                'A Software & Technology Company Engineering Systems Built for Real Operations'
              )}
            </h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {t(
                'تمثل BasmaSoft مظلة تقنية تجمع بين تطوير الأنظمة والبرمجيات المخصصة، بناء تطبيقات Android والمتاجر والمواقع الإلكترونية، وتطوير منتجات رقمية مستقلة مثل CardBox وMister Smart.',
                'BasmaSoft brings together custom software development, Android applications, e-commerce and web platforms, and independent digital products including CardBox and Mister Smart.'
              )}
            </p>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {t(
                'تركز منهجيتنا على فهم المشكلة التشغيلية أولاً، وتحديد نطاق عمل واضح، ثم هندسة واجهات وأنظمة سهلة الإدارة وقابلة للنمو دون تعقيد غير مبرر.',
                'Our approach starts with understanding operational needs first, defining transparent scope, and engineering maintainable systems built to grow.'
              )}
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
            <div className="text-xs font-semibold text-[var(--brand)]">
              {t('بطاقة تعريفية سريعة', 'Company Profile Snapshot')}
            </div>
            <dl className="divide-y divide-[var(--border-hairline)] text-sm">
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[var(--text-secondary)]">{t('العلامة التجارية', 'Brand')}</dt>
                <dd dir="ltr" className="font-semibold text-[var(--text-primary)]">{data.config.brandName}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[var(--text-secondary)]">{t('النطاق الرسمي', 'Official Domain')}</dt>
                <dd dir="ltr" className="font-mono-tabular text-[var(--brand)]">basmasoft.com</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[var(--text-secondary)]">{t('محفظة المنتجات', 'Products')}</dt>
                <dd className="font-semibold text-[var(--text-primary)]">CardBox · Mister Smart</dd>
              </div>
              {data.config.addressAr && (
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[var(--text-secondary)]">{t('المقر', 'Location')}</dt>
                  <dd className="font-medium text-[var(--text-primary)]">
                    {lang === 'ar' ? data.config.addressAr : data.config.addressEn || data.config.addressAr}
                  </dd>
                </div>
              )}
            </dl>
            <div className="pt-2">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] transition-colors"
              >
                <span>{t('تواصل مع فريقنا', 'Contact Our Team')}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            {t('المبادئ التي تحكم عملنا', 'Principles Guiding Our Work')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                num: '01',
                arTitle: 'الوضوح قبل البرمجة',
                enTitle: 'Clarity Before Code',
                arDesc: 'نحدد المتطلبات والمخرجات بوضوح مع العميل قبل التنفيذ لتفادي المفاجآت والهدر.',
                enDesc: 'We align on clear deliverables and workflows before engineering starts to prevent scope drift.',
              },
              {
                num: '02',
                arTitle: 'أنظمة قابلة للإدارة والنمو',
                enTitle: 'Maintainable & Extensible',
                arDesc: 'نبني كل مشروع على بنية منظمة تسهل التحديث وإضافة الميزات أو المنتجات لاحقاً.',
                enDesc: 'We engineer modular foundations and admin panels so platforms evolve smoothly over time.',
              },
              {
                num: '03',
                arTitle: 'المصداقية والشفافية التقنية',
                enTitle: 'Honest Technical Execution',
                arDesc: 'نلتزم بما هو قابل للتنفيذ الفعلي ولا نقدم وعوداً مبالغاً فيها أو بيانات غير موثقة.',
                enDesc: 'We commit strictly to practical, verifiable outcomes without exaggerated claims.',
              },
            ].map((p) => (
              <div key={p.num} className="p-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2.5">
                <div className="font-mono-tabular text-xs font-semibold text-[var(--brand)]">{p.num}</div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {lang === 'ar' ? p.arTitle : p.enTitle}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {lang === 'ar' ? p.arDesc : p.enDesc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            {t('منهجيتنا في بناء الحلول', 'Our Delivery Methodology')}
          </h2>
          <JourneyTimeline />
        </section>
      </div>
    </>
  );
}
