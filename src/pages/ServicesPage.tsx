import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/SeoHead';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { MagneticLink, SectionReveal, SpotlightCard } from '../components/motion/KineticPrimitives';

const CATEGORIES = [
  { id: 'all', ar: 'جميع الخدمات', en: 'All Services' },
  { id: 'systems', ar: 'الأنظمة والمحاسبة وPOS', en: 'Systems, ERP & POS' },
  { id: 'mobile', ar: 'تطبيقات Android', en: 'Android Apps' },
  { id: 'web', ar: 'المواقع والمتاجر', en: 'Web & E-Commerce' },
  { id: 'infrastructure', ar: 'الاستضافة والدومينات', en: 'Hosting & Domains' },
  { id: 'solutions', ar: 'التكاملات والحلول', en: 'Integrations' },
];

export function ServicesPage() {
  const { lang, t } = useLanguage();
  const { data, loading } = useSiteData();
  const [category, setCategory] = useState('all');
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const filtered = useMemo(
    () =>
      category === 'all'
        ? data.services
        : data.services.filter((s) => s.category === category),
    [data.services, category]
  );

  return (
    <>
      <SeoHead
        title={t('خدماتنا — BasmaSoft', 'Services — BasmaSoft')}
        description={t(
          'استكشف خدمات BasmaSoft: تطوير الأنظمة حسب الطلب، الأنظمة المحاسبية وERP، نقاط البيع، تطبيقات Android، المتاجر والمواقع الإلكترونية، والاستضافة.',
          'Explore BasmaSoft engineering services: custom systems, ERP & accounting, POS, Android apps, e-commerce, web platforms, and hosting.'
        )}
      />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-18 space-y-12">
        <SectionReveal>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold text-[var(--brand)]">
              {t('خدمات BasmaSoft', 'BasmaSoft Capabilities')}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              {t(
                'حلول برمجية وتقنية متكاملة مصممة حول متطلبات عملك',
                'Integrated Software & Technology Services Tailored to Your Operations'
              )}
            </h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {t(
                'كل خدمة لها نطاق واضح ومنهجية تنفيذ تبدأ بالتحليل وتنتهي بإطلاق قابل للتطوير والصيانة.',
                'Every service follows a structured engineering process from discovery and scoping through QA and launch.'
              )}
            </p>
          </div>
        </SectionReveal>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] w-fit">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="services-cat-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[var(--brand)]"
                  />
                )}
                <span className="relative z-10">{lang === 'ar' ? cat.ar : cat.en}</span>
              </button>
            );
          })}
        </div>

        {loading && data.services.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-56 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((service, idx) => (
              <SectionReveal key={service.slug} delay={Math.min(idx * 0.05, 0.25)}>
                <SpotlightCard className="h-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--brand)]/60 transition-colors">
                  <Link
                    to={`/services/${service.slug}`}
                    className="group p-6 flex flex-col justify-between h-full"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-11 h-11 rounded-xl bg-[var(--bg-elevated)] text-[var(--brand)] inline-flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-[var(--brand-soft)]">
                          <ServiceIcon name={service.iconName} />
                        </div>
                        <span className="font-mono-tabular text-xs text-[var(--text-secondary)]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h2 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--brand)] transition-colors">
                        {lang === 'ar' ? service.titleAr : service.titleEn}
                      </h2>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {lang === 'ar' ? service.summaryAr : service.summaryEn}
                      </p>
                    </div>

                    <div className="pt-5 mt-6 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-semibold text-[var(--brand)]">
                      <span>{t('تفاصيل الخدمة', 'View details')}</span>
                      <ArrowIcon className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
                    </div>
                  </Link>
                </SpotlightCard>
              </SectionReveal>
            ))}
          </div>
        )}

        <SectionReveal>
          <SpotlightCard className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] bg-arch-grid">
            <div className="p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  {t('غير متأكد أي خدمة تناسب مشروعك؟', 'Not sure which service fits best?')}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  {t(
                    'جرّب مختبر الحلول لتنظيم فكرتك وتحديد نطاق العمل المناسب في خطوات بسيطة.',
                    'Use our Solution Lab to organize your requirement and identify the right technical scope.'
                  )}
                </p>
              </div>
              <MagneticLink
                to="/request-project"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] whitespace-nowrap shrink-0"
              >
                <span>{t('افتح مختبر الحلول', 'Open Solution Lab')}</span>
                <ArrowIcon className="w-4 h-4" />
              </MagneticLink>
            </div>
          </SpotlightCard>
        </SectionReveal>
      </div>
    </>
  );
}
