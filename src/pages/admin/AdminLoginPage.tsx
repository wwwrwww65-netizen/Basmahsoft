import { useEffect } from 'react';
import { Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { SeoHead } from '../../components/SeoHead';

export function AdminLoginPage() {
  const { adminProfile, loading, error, signInWithGoogle } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && adminProfile) {
      navigate('/admin', { replace: true });
    }
  }, [loading, adminProfile, navigate]);

  return (
    <>
      <SeoHead
        title={t('تسجيل دخول لوحة الإدارة — BasmaSoft', 'Admin Sign In — BasmaSoft')}
        description="BasmaSoft Admin CMS Login"
        noIndex
      />
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-canvas)] px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 space-y-6">
          <div className="space-y-2 text-center">
            <div className="w-11 h-11 rounded-xl bg-[var(--brand-soft)] text-[var(--brand)] inline-flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
            <h1 className="text-xl font-bold text-[var(--text-primary)]">
              {t('لوحة إدارة BasmaSoft', 'BasmaSoft Admin CMS')}
            </h1>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              {t(
                'منطقة محمية لإدارة المحتوى والخدمات والمنتجات والطلبات وصلاحيات الفريق.',
                'Protected workspace for managing content, products, leads, and team permissions.'
              )}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-600 dark:text-red-400"
            >
              {error}
            </div>
          )}

          <button
            type="button"
            disabled={loading}
            onClick={() => signInWithGoogle()}
            className="w-full h-11 rounded-xl bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {loading
              ? t('جارٍ التحقق...', 'Verifying...')
              : t('تسجيل الدخول بحساب Google', 'Sign in with Google')}
          </button>

          <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <Link to="/" className="hover:text-[var(--text-primary)]">
              {t('العودة إلى الموقع العام', 'Back to public website')}
            </Link>
            <span dir="ltr" className="font-mono-tabular">
              basmasoft.com
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
