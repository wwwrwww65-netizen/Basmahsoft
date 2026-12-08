import { ArrowLeft, ArrowRight, FolderKanban } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/SeoHead';

export function PortfolioPage() {
  const { lang, t } = useLanguage();
  const { data } = useSiteData();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <>
      <SeoHead
        title={t('الأعمال ودراسات الحالة — BasmaSoft', 'Case Studies & Work — BasmaSoft')}
        description={t(
          'دراسات الحالة والمشاريع المنفذة والمعتمدة للنشر من شركة BasmaSoft، تعرض تحدي العميل والحل التقني ونطاق التنفيذ.',
          'Client-approved case studies and delivered software solutions by BasmaSoft.'
        )}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-semibold text-[var(--brand)]">
            {t('الأعمال ودراسات الحالة', 'Portfolio & Case Studies')}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            {t(
              'مشاريع حقيقية منشورة بموافقة أصحابها',
              'Verified Client Projects Published With Explicit Consent'
            )}
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            {t(
              'نلتزم في BasmaSoft بحماية خصوصية عملائنا؛ لذلك تُنشر هنا فقط دراسات الحالة المصرح بنشرها عبر لوحة الإدارة، مع توثيق التحدي والحل ونطاق التنفيذ.',
              'BasmaSoft respects client confidentiality. Only verified, client-approved case studies managed via our CMS are published here.'
            )}
          </p>
        </div>

        {data.caseStudies.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-10 sm:p-14 text-center max-w-3xl mx-auto space-y-5">
            <div className="w-12 h-12 rounded-xl bg-[var(--bg-elevated)] text-[var(--brand)] inline-flex items-center justify-center mx-auto">
              <FolderKanban className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {t('جاري تجهيز دراسات الحالة المعتمدة للنشر', 'Approved Case Studies Are Being Prepared')}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-xl mx-auto">
              {t(
                'حرصاً على المصداقية وعدم عرض مشاريع وهمية، يتم نشر دراسات الحالة فور استكمال موافقات العملاء وإضافتها من لوحة الإدارة. يمكنك في هذه الأثناء استكشاف منتجاتنا القائمة CardBox وMister Smart أو بدء طلب مشروعك.',
                'To uphold complete authenticity, we never display placeholder projects. Verified case studies appear here as soon as they are published in the Admin CMS. Meanwhile, explore CardBox and Mister Smart or start your project.'
              )}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)]"
              >
                <span>{t('استكشف منتجاتنا', 'Explore Our Products')}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
              <Link
                to="/request-project"
                className="inline-flex items-center px-5 py-2.5 rounded-xl border border-[var(--border-hairline)] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
              >
                {t('اطلب مشروعك', 'Start a Project')}
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.caseStudies.map((study) => (
              <Link
                key={study.slug}
                to={`/portfolio/${study.slug}`}
                className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-5 hover:border-[var(--brand)]/60 transition-colors"
              >
                <div className="space-y-3">
                  <div className="text-xs text-[var(--text-secondary)]">
                    <span>{study.category}</span>
                    {!study.hideClientIdentity && study.clientName && (
                      <>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{study.clientName}</span>
                      </>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--brand)] transition-colors">
                    {lang === 'ar' ? study.titleAr : study.titleEn}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                    {lang === 'ar' ? study.solutionAr : study.solutionEn}
                  </p>
                </div>
                <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-semibold text-[var(--brand)]">
                  <span>{t('قراءة دراسة الحالة', 'Read Case Study')}</span>
                  <ArrowIcon className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
