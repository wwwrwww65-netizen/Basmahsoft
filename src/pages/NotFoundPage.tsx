import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <>
      <SeoHead
        title={t('الصفحة غير موجودة (404) — BasmaSoft', 'Page Not Found (404) — BasmaSoft')}
        description={t('الصفحة التي تبحث عنها غير متوفرة.', 'The requested page could not be found.')}
        noIndex
      />
      <div className="max-w-2xl mx-auto px-4 py-28 text-center space-y-5">
        <div className="font-mono-tabular text-sm font-semibold text-[var(--brand)]">404</div>
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">
          {t('عذراً، الصفحة غير موجودة', 'Page Not Found')}
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          {t(
            'ربما تم نقل الرابط أو تعديله. يمكنك العودة إلى الصفحة الرئيسية أو استكشاف خدماتنا ومنتجاتنا.',
            'The page may have moved or does not exist. Return home or explore our services and products.'
          )}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="px-5 py-2.5 rounded-xl bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)]"
          >
            {t('العودة للرئيسية', 'Return Home')}
          </Link>
          <Link
            to="/services"
            className="px-5 py-2.5 rounded-xl border border-[var(--border-hairline)] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
          >
            {t('خدماتنا', 'Our Services')}
          </Link>
        </div>
      </div>
    </>
  );
}
