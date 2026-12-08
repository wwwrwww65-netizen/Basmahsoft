import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/SeoHead';
import { ServiceIcon } from '../components/ui/ServiceIcon';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const { data, loading } = useSiteData();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const service = data.services.find((s) => s.slug === slug);
  const relatedServices = data.services.filter((s) => s.slug !== slug).slice(0, 3);
  const serviceFaqs = data.faqs.filter(
    (f) => f.scope === 'service' && f.scopeSlug === slug
  );

  if (loading && !service) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 space-y-6">
        <div className="h-10 w-2/3 rounded-xl bg-[var(--bg-surface)] animate-pulse" />
        <div className="h-40 rounded-2xl bg-[var(--bg-surface)] animate-pulse" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          {t('الخدمة المطلوبة غير موجودة', 'Service Not Found')}
        </h1>
        <Link to="/services" className="text-sm font-semibold text-[var(--brand)] hover:underline">
          {t('العودة إلى جميع الخدمات', 'Back to All Services')}
        </Link>
      </div>
    );
  }

  const title = lang === 'ar' ? service.titleAr : service.titleEn;
  const summary = lang === 'ar' ? service.summaryAr : service.summaryEn;
  const description = lang === 'ar' ? service.descriptionAr : service.descriptionEn;
  const audience = lang === 'ar' ? service.targetAudienceAr : service.targetAudienceEn;

  return (
    <>
      <SeoHead
        title={service.seoTitle || `${title} — BasmaSoft`}
        description={service.seoDescription || summary}
        schemaJson={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: title,
          description: summary,
          provider: {
            '@type': 'Organization',
            name: 'BasmaSoft',
            url: 'https://basmasoft.com',
          },
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <Link to="/" className="hover:text-[var(--text-primary)]">{t('الرئيسية', 'Home')}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/services" className="hover:text-[var(--text-primary)]">{t('خدماتنا', 'Services')}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--text-primary)] font-medium">{title}</span>
        </nav>

        {/* Service Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div className="w-12 h-12 rounded-xl bg-[var(--brand-soft)] text-[var(--brand)] inline-flex items-center justify-center">
              <ServiceIcon name={service.iconName} className="w-6 h-6" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {description}
            </p>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
            <div className="text-xs font-semibold text-[var(--brand)]">
              {t('لمن تناسب هذه الخدمة؟', 'Who Is This Service For?')}
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {audience || t('الشركات والمؤسسات الباحثة عن تنفيذ منظم ومخصص.', 'Organizations seeking structured, tailored engineering.')}
            </p>
            <div className="pt-2 space-y-2.5">
              <Link
                to={`/request-project?service=${service.slug}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] transition-colors"
              >
                <span>{t('اطلب هذه الخدمة', 'Request This Service')}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors"
              >
                {t('تواصل للاستشارة', 'Contact for Consultation')}
              </Link>
            </div>
          </div>
        </div>

        {/* Confirmed Capabilities */}
        {service.featuresJson.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              {t('نطاق القدرات والنتائج العملية', 'Scope & Key Capabilities')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.featuresJson.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-start gap-3.5"
                >
                  <span className="font-mono-tabular text-xs font-semibold text-[var(--brand)] pt-0.5">
                    0{idx + 1}.
                  </span>
                  <span className="text-sm font-medium text-[var(--text-primary)] leading-relaxed">
                    {lang === 'ar' ? feat.ar : feat.en}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Process Steps */}
        {service.processStepsJson.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              {t('مراحل التنفيذ', 'Implementation Workflow')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {service.processStepsJson.map((step, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2"
                >
                  <div className="font-mono-tabular text-xs font-semibold text-[var(--brand)]">
                    0{idx + 1}
                  </div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {lang === 'ar' ? step.titleAr : step.titleEn}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {lang === 'ar' ? step.descAr : step.descEn}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Service-specific FAQs */}
        {serviceFaqs.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {t('أسئلة متعلقة بالخدمة', 'Related Questions')}
            </h2>
            <div className="space-y-3">
              {serviceFaqs.map((faq) => (
                <div key={faq.id} className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-1.5">
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    {lang === 'ar' ? faq.questionAr : faq.questionEn}
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {lang === 'ar' ? faq.answerAr : faq.answerEn}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="pt-8 border-t border-[var(--border-hairline)] space-y-5">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {t('خدمات مكملة ذات صلة', 'Related Services')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--brand)]/60 transition-colors space-y-2"
                >
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    {lang === 'ar' ? rel.titleAr : rel.titleEn}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                    {lang === 'ar' ? rel.summaryAr : rel.summaryEn}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
