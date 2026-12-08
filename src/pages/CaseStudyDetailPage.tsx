import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/SeoHead';

export function CaseStudyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const { data } = useSiteData();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const study = data.caseStudies.find((c) => c.slug === slug);

  if (!study) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          {t('دراسة الحالة غير موجودة', 'Case Study Not Found')}
        </h1>
        <Link to="/portfolio" className="text-sm font-semibold text-[var(--brand)] hover:underline">
          {t('العودة إلى الأعمال', 'Back to Portfolio')}
        </Link>
      </div>
    );
  }

  const title = lang === 'ar' ? study.titleAr : study.titleEn;

  return (
    <>
      <SeoHead
        title={`${title} — BasmaSoft`}
        description={lang === 'ar' ? study.solutionAr : study.solutionEn}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <Link to="/" className="hover:text-[var(--text-primary)]">{t('الرئيسية', 'Home')}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/portfolio" className="hover:text-[var(--text-primary)]">{t('الأعمال', 'Portfolio')}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--text-primary)] font-medium">{title}</span>
        </nav>

        <header className="space-y-3">
          <div className="text-xs text-[var(--text-secondary)]">
            <span>{study.category}</span>
            {!study.hideClientIdentity && study.clientName && (
              <>
                <span className="mx-1.5">·</span>
                <span>{study.clientName}</span>
              </>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">{title}</h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2">
            <h2 className="text-sm font-bold text-[var(--brand)]">{t('التحدي والمشكلة', 'The Challenge')}</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {lang === 'ar' ? study.challengeAr : study.challengeEn}
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2">
            <h2 className="text-sm font-bold text-[var(--brand)]">{t('الحل المنفذ', 'The Solution')}</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {lang === 'ar' ? study.solutionAr : study.solutionEn}
            </p>
          </div>
        </div>

        {(study.scopeAr || study.resultsAr) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {study.scopeAr && (
              <div className="p-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2">
                <h2 className="text-sm font-bold text-[var(--text-primary)]">{t('نطاق التنفيذ', 'Delivery Scope')}</h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {lang === 'ar' ? study.scopeAr : study.scopeEn || study.scopeAr}
                </p>
              </div>
            )}
            {study.resultsAr && (
              <div className="p-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2">
                <h2 className="text-sm font-bold text-[var(--text-primary)]">{t('النتائج الموثقة', 'Verified Results')}</h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {lang === 'ar' ? study.resultsAr : study.resultsEn || study.resultsAr}
                </p>
              </div>
            )}
          </div>
        )}

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              {t('هل تبحث عن حل مشابه لنشاطك؟', 'Looking for a similar solution?')}
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              {t('شاركنا تفاصيل مشروعك وسنقترح عليك المسار التقني المناسب.', 'Share your requirements and our team will outline the right architecture.')}
            </p>
          </div>
          <Link
            to="/request-project"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] whitespace-nowrap"
          >
            <span>{t('اطلب مشروعاً مشابهاً', 'Request Similar Solution')}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
