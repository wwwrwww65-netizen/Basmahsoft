import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/SeoHead';
import { SectionReveal, SpotlightCard } from '../components/motion/KineticPrimitives';
import { ProductVisualFrame } from '../components/products/ProductVisualFrame';

export function ProductsPage() {
  const { lang, t } = useLanguage();
  const { data } = useSiteData();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const statusText = (status: string) => {
    if (status === 'available') return t('متاح عبر المنصة الرسمية', 'Available on Official Portal');
    if (status === 'in_development') return t('قيد التطوير واستكمال التعريف', 'In Development & Onboarding');
    return t('تواصل للاستفسار', 'Contact for Inquiry');
  };

  return (
    <>
      <SeoHead
        title={t('منتجاتنا — BasmaSoft', 'Products — BasmaSoft')}
        description={t(
          'تعرف على محفظة منتجات BasmaSoft الرقمية: منصة CardBox لبيع كروت الشبكات، ونظام Mister Smart المحاسبي المتكامل مع نظام الكاشير.',
          'Explore BasmaSoft digital products including CardBox network cards platform and Mister Smart accounting & POS system.'
        )}
      />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-18 space-y-12">
        <SectionReveal>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold text-[var(--brand)]">
              {t('محفظة المنتجات — BasmaSoft', 'Product Portfolio — BasmaSoft')}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              {t(
                'منتجات برمجية مستقلة مطوّرة داخل BasmaSoft',
                'Dedicated Software Products Engineered by BasmaSoft'
              )}
            </h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {t(
                'إلى جانب تطوير الأنظمة حسب الطلب، تقدم BasmaSoft منتجات رقمية متخصصة تعمل على نطاقاتها الرسمية ويمكن استكشافها أو طلب عرض مباشر لها.',
                'Alongside custom systems development, BasmaSoft operates specialized software products on independent portals.'
              )}
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {data.products.map((product, idx) => (
            <SectionReveal key={product.slug} delay={idx * 0.08}>
              <SpotlightCard className="h-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--brand)]/60 transition-colors">
                <div className="p-8 flex flex-col justify-between gap-6 h-full">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                      <span className="font-mono-tabular">0{idx + 1}</span>
                      <span>{statusText(product.productStatus)}</span>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                        {lang === 'ar' ? product.nameAr : product.nameEn}
                      </h2>
                      <div className="text-sm font-medium text-[var(--brand)] mt-1">
                        {lang === 'ar' ? product.taglineAr : product.taglineEn}
                      </div>
                    </div>

                    <ProductVisualFrame demoType={product.demoType} domain={product.externalUrl} />

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {lang === 'ar' ? product.descriptionAr : product.descriptionEn}
                    </p>
                    <div className="text-xs text-[var(--text-secondary)] pt-1">
                      <span>{t('النطاق الرسمي: ', 'Official Portal: ')}</span>
                      <span dir="ltr" className="font-mono-tabular text-[var(--text-primary)]">
                        {product.externalUrl}
                      </span>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-3">
                    <Link
                      to={`/products/${product.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] transition-colors whitespace-nowrap"
                    >
                      <span>{t('صفحة المنتج والمعاينة', 'Product Details & Preview')}</span>
                      <ArrowIcon className="w-4 h-4" />
                    </Link>
                    <a
                      href={product.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors whitespace-nowrap"
                    >
                      <span>{t('زيارة المنصة', 'Open Portal')}</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </SectionReveal>
          ))}
        </div>
      </div>
    </>
  );
}
