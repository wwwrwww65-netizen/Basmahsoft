import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useSiteData } from '../../context/SiteDataContext';

export function SiteHeader() {
  const { lang, toggleLang, t } = useLanguage();
  const { preference, cyclePreference } = useTheme();
  const { data } = useSiteData();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    { to: '/services', label: t('خدماتنا', 'Services') },
    { to: '/products', label: t('منتجاتنا', 'Products') },
    { to: '/portfolio', label: t('أعمالنا', 'Work') },
    { to: '/knowledge', label: t('المعرفة', 'Knowledge') },
    { to: '/about', label: t('من نحن', 'About') },
  ];

  const themeLabel =
    preference === 'system'
      ? t('المظهر: النظام', 'Theme: System')
      : preference === 'dark'
        ? t('المظهر: داكن', 'Theme: Dark')
        : t('المظهر: فاتح', 'Theme: Light');

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--brand)] focus:text-white focus:text-sm focus:font-medium"
      >
        {t('تخطي إلى المحتوى الرئيسي', 'Skip to main content')}
      </a>

      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? 'glass-panel-strong shadow-[0_10px_32px_-12px_rgba(29,78,216,0.16)] dark:shadow-[0_10px_32px_-14px_rgba(0,0,0,0.65)]'
            : 'bg-white/52 dark:bg-[var(--bg-canvas)]/48 backdrop-blur-lg border-blue-200/45 dark:border-transparent'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Clean single-line brand wordmark */}
          <Link
            to="/"
            className="group text-xl font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 flex items-center gap-2.5"
            aria-label="BasmaSoft"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-[var(--brand)] transition-transform duration-300 group-hover:scale-110"
            >
              <rect x="2" y="2" width="9" height="9" rx="2" fill="currentColor" />
              <rect x="13" y="2" width="9" height="9" rx="2" fill="currentColor" fillOpacity="0.28" />
              <rect x="2" y="13" width="9" height="9" rx="2" fill="currentColor" fillOpacity="0.55" />
              <rect x="13" y="13" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span dir="ltr">{data.config.brandName || 'BasmaSoft'}</span>
          </Link>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label={t('التنقل الرئيسي', 'Primary Navigation')}
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative text-sm font-medium whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[var(--text-primary)] border-[var(--brand)]'
                      : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Compact utility toggles + 1 primary CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            {data.config.enableEnglish && (
              <button
                type="button"
                onClick={toggleLang}
                aria-label={t('التبديل إلى الإنجليزية', 'Switch to Arabic')}
                className="h-9 px-2.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {lang === 'ar' ? 'EN' : 'عربي'}
              </button>
            )}

            <button
              type="button"
              onClick={cyclePreference}
              title={themeLabel}
              aria-label={themeLabel}
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]/80 transition-colors shrink-0 cursor-pointer"
            >
              {preference === 'system' ? (
                <Monitor className="w-4 h-4" aria-hidden="true" />
              ) : preference === 'dark' ? (
                <Moon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <Link
              to="/request-project"
              className="btn-shimmer hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--brand)] text-white hover:bg-[var(--brand-hover)] shadow-md shadow-[var(--brand)]/25 transition-colors whitespace-nowrap shrink-0"
            >
              {t('اطلب مشروعك', 'Start Project')}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={t('فتح القائمة', 'Toggle menu')}
              className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t('قائمة التنقل', 'Navigation menu')}
        >
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 start-0 w-[min(86vw,320px)] bg-[var(--bg-surface)] border-e border-[var(--border-hairline)] p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[var(--border-hairline)]">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-bold text-[var(--text-primary)]"
                  dir="ltr"
                >
                  {data.config.brandName || 'BasmaSoft'}
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label={t('إغلاق القائمة', 'Close menu')}
                  className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-5 flex flex-col gap-1">
                {[
                  { to: '/', label: t('الرئيسية', 'Home') },
                  ...navLinks,
                  { to: '/contact', label: t('تواصل معنا', 'Contact') },
                  { to: '/faq', label: t('الأسئلة الشائعة', 'FAQ') },
                ].map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--brand-soft)] text-[var(--brand)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="pt-5 border-t border-[var(--border-hairline)] space-y-3">
              <Link
                to="/request-project"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-3 rounded-lg bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] transition-colors"
              >
                {t('اطلب مشروعك الآن', 'Start Your Project')}
              </Link>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {t('لوحة الإدارة', 'Admin CMS')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
