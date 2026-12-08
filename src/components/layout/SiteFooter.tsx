import { ArrowUp, ExternalLink, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteData } from '../../context/SiteDataContext';

export function SiteFooter() {
  const { lang, t } = useLanguage();
  const { data } = useSiteData();
  const { config, services, products } = data;
  const currentYear = new Date().getFullYear();

  const activeSocials = Object.entries(config.socialLinks || {}).filter(
    ([, url]) => typeof url === 'string' && url.trim().length > 0
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="text-xl font-bold text-[var(--text-primary)] inline-block" dir="ltr">
              {config.brandName || 'BasmaSoft'}
            </Link>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-sm">
              {t(
                'شركة برمجيات وحلول تقنية متخصصة في بناء الأنظمة البرمجية والمنتجات الرقمية وتطبيقات الأعمال والمنصات الإلكترونية.',
                'A software engineering and technology solutions company building tailored business systems, digital products, and web platforms.'
              )}
            </p>
            <div className="pt-1 space-y-2 text-sm text-[var(--text-secondary)]">
              <div className="text-xs font-medium text-[var(--text-primary)]">
                {t('أرقام خدمة العملاء', 'Customer Service')}
              </div>
              <div className="flex flex-col gap-1.5">
                {config.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    dir="ltr"
                    className="inline-flex items-center gap-2 font-mono-tabular text-sm text-[var(--text-secondary)] hover:text-[var(--brand)] transition-colors w-fit"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                ))}
              </div>
              {config.officialEmail && (
                <a
                  href={`mailto:${config.officialEmail}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--brand)] transition-colors w-fit pt-1"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{config.officialEmail}</span>
                </a>
              )}
            </div>
          </div>

          {/* Core Pages */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              {t('الشركة', 'Company')}
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/about" className="hover:text-[var(--text-primary)] transition-colors">
                  {t('من نحن', 'About Us')}
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-[var(--text-primary)] transition-colors">
                  {t('الأعمال ودراسات الحالة', 'Case Studies')}
                </Link>
              </li>
              <li>
                <Link to="/knowledge" className="hover:text-[var(--text-primary)] transition-colors">
                  {t('مركز المعرفة', 'Knowledge Center')}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[var(--text-primary)] transition-colors">
                  {t('الأسئلة الشائعة', 'FAQ')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--text-primary)] transition-colors">
                  {t('تواصل معنا', 'Contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              {t('الخدمات', 'Services')}
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    {lang === 'ar' ? service.titleAr : service.titleEn}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="text-[var(--brand)] font-medium hover:underline"
                >
                  {t('جميع الخدمات', 'All Services')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Products & Official Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              {t('منتجاتنا', 'Products')}
            </h3>
            <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
              {products.map((product) => (
                <li key={product.slug} className="space-y-1">
                  <Link
                    to={`/products/${product.slug}`}
                    className="font-medium text-[var(--text-primary)] hover:text-[var(--brand)] transition-colors block"
                  >
                    {lang === 'ar' ? product.nameAr : product.nameEn}
                  </Link>
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--brand)] transition-colors"
                  >
                    <span>{product.externalUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            {activeSocials.length > 0 && (
              <div className="pt-3 flex flex-wrap gap-3 text-xs">
                {activeSocials.map(([network, url]) => (
                  <a
                    key={network}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--text-secondary)] hover:text-[var(--brand)] capitalize"
                  >
                    {network}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>
              © {currentYear} <span dir="ltr">BasmaSoft</span>. {t('جميع الحقوق محفوظة.', 'All rights reserved.')}
            </span>
            <span aria-hidden="true">·</span>
            <Link to="/privacy" className="hover:text-[var(--text-primary)]">
              {t('سياسة الخصوصية', 'Privacy Policy')}
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/terms" className="hover:text-[var(--text-primary)]">
              {t('الشروط والأحكام', 'Terms')}
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/admin" className="hover:text-[var(--text-primary)]">
              {t('لوحة الإدارة', 'Admin CMS')}
            </Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('العودة للأعلى', 'Back to top')}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
