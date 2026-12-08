import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/SeoHead';
import { ProductPlayground } from '../components/products/ProductPlayground';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const { data, loading } = useSiteData();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const product = data.products.find((p) => p.slug === slug);
  const productFaqs = data.faqs.filter((f) => f.scope === 'product' && f.scopeSlug === slug);

  if (loading && !product) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 space-y-6">
        <div className="h-10 w-1/2 rounded-xl bg-[var(--bg-surface)] animate-pulse" />
        <div className="h-64 rounded-2xl bg-[var(--bg-surface)] animate-pulse" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          {t('المنتج غير موجود', 'Product Not Found')}
        </h1>
        <Link to="/products" className="text-sm font-semibold text-[var(--brand)] hover:underline">
          {t('العودة إلى المنتجات', 'Back to Products')}
        </Link>
      </div>
    );
  }

  const name = lang === 'ar' ? product.nameAr : product.nameEn;
  const tagline = lang === 'ar' ? product.taglineAr : product.taglineEn;
  const description = lang === 'ar' ? product.descriptionAr : product.descriptionEn;
  const audience = lang === 'ar' ? product.targetAudienceAr : product.targetAudienceEn;

  const statusText =
    product.productStatus === 'available'
      ? t('متاح عبر المنصة الرسمية', 'Available via Official Portal')
      : product.productStatus === 'in_development'
        ? t('قيد التطوير واستكمال اللوحة التعريفية', 'Active Development & Marketing Rollout')
        : t('تواصل للاستفسار', 'Contact for Details');

  return (
    <>
      <SeoHead
        title={product.seoTitle || `${name} — BasmaSoft`}
        description={product.seoDescription || (lang === 'ar' ? product.summaryAr : product.summaryEn)}
        schemaJson={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name,
          applicationCategory: 'BusinessApplication',
          url: product.externalUrl,
          description,
          creator: {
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
          <Link to="/products" className="hover:text-[var(--text-primary)]">{t('منتجاتنا', 'Products')}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--text-primary)] font-medium">{name}</span>
        </nav>

        {/* Hero Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span>{t('منتج تابع لمحفظة BasmaSoft', 'A BasmaSoft Portfolio Product')}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--brand)] font-semibold">{statusText}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              {name}
            </h1>
            <div className="text-lg font-medium text-[var(--brand)]">{tagline}</div>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href={product.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] transition-colors whitespace-nowrap"
              >
                <span>{t(`زيارة منصة ${product.nameEn}`, `Visit ${product.nameEn} Portal`)}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to={`/contact?product=${product.slug}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors whitespace-nowrap"
              >
                <span>{t('اطلب عرضاً أو استفسر عن المنتج', 'Request Demo / Inquire')}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
            <div className="text-xs font-semibold text-[var(--brand)]">
              {t('الفئة المستهدفة', 'Who It Serves')}
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {audience}
            </p>
            <div className="pt-3 border-t border-[var(--border-hairline)] space-y-1 text-xs">
              <div className="text-[var(--text-secondary)]">{t('الرابط الرسمي المستقل', 'Independent Product Domain')}</div>
              <a
                href={product.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-mono-tabular text-[var(--brand)] hover:underline break-all"
              >
                {product.externalUrl}
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Product Playground */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            {t('معاينة تفاعلية توضيحية', 'Interactive Illustrative Preview')}
          </h2>
          <ProductPlayground product={product} />
        </section>

        {/* Confirmed Features */}
        {product.featuresJson.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              {t('نقاط القيمة والتفاصيل المعتمدة', 'Confirmed Highlights')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {product.featuresJson.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2"
                >
                  <div className="font-mono-tabular text-xs font-semibold text-[var(--brand)]">
                    0{idx + 1}
                  </div>
                  <p className="text-sm font-medium text-[var(--text-primary)] leading-relaxed">
                    {lang === 'ar' ? feat.ar : feat.en}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Product FAQs */}
        {productFaqs.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {t('أسئلة شائعة حول المنتج', 'Product FAQ')}
            </h2>
            <div className="space-y-3">
              {productFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-1.5"
                >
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
      </div>
    </>
  );
}
