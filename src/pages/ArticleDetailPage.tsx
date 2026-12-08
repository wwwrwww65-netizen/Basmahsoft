import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/SeoHead';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const { data } = useSiteData();

  const article = data.articles.find((a) => a.slug === slug);
  const related = data.articles.filter((a) => a.slug !== slug).slice(0, 2);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          {t('المقال غير موجود', 'Article Not Found')}
        </h1>
        <Link to="/knowledge" className="text-sm font-semibold text-[var(--brand)] hover:underline">
          {t('العودة إلى مركز المعرفة', 'Back to Knowledge Center')}
        </Link>
      </div>
    );
  }

  const title = lang === 'ar' ? article.titleAr : article.titleEn;
  const excerpt = lang === 'ar' ? article.excerptAr : article.excerptEn;
  const content = lang === 'ar' ? article.contentAr : article.contentEn;
  const paragraphs = content.split(/\n\n+/).filter(Boolean);

  return (
    <>
      <SeoHead
        title={article.seoTitle || `${title} — BasmaSoft`}
        description={article.seoDescription || excerpt}
        schemaJson={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title,
          description: excerpt,
          author: { '@type': 'Organization', name: article.authorName || 'BasmaSoft' },
          publisher: { '@type': 'Organization', name: 'BasmaSoft' },
          datePublished: article.publishedAt || article.createdAt,
        }}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <Link to="/" className="hover:text-[var(--text-primary)]">{t('الرئيسية', 'Home')}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/knowledge" className="hover:text-[var(--text-primary)]">{t('مركز المعرفة', 'Knowledge')}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--text-primary)] truncate max-w-[200px]">{title}</span>
        </nav>

        <header className="space-y-4 pb-6 border-b border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
            <span>{article.authorName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {t(`${article.readTimeMinutes} دقائق قراءة`, `${article.readTimeMinutes} min read`)}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-tight">
            {title}
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">{excerpt}</p>
        </header>

        <div className="space-y-5 text-base leading-[1.85] text-[var(--text-primary)]">
          {paragraphs.map((para, idx) => (
            <p key={idx} className="whitespace-pre-line">
              {para}
            </p>
          ))}
        </div>

        {article.tagsJson.length > 0 && (
          <div className="pt-6 border-t border-[var(--border-hairline)] text-xs text-[var(--text-secondary)] flex flex-wrap gap-2">
            <span>{t('الوسوم:', 'Topics:')}</span>
            {article.tagsJson.map((tag, i) => (
              <span key={tag}>
                {tag}
                {i < article.tagsJson.length - 1 ? ' · ' : ''}
              </span>
            ))}
          </div>
        )}

        {related.length > 0 && (
          <section className="pt-8 border-t border-[var(--border-hairline)] space-y-4">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              {t('مقالات ذات صلة', 'Related Articles')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/knowledge/${rel.slug}`}
                  className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--brand)]/60 transition-colors space-y-1.5"
                >
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    {lang === 'ar' ? rel.titleAr : rel.titleEn}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                    {lang === 'ar' ? rel.excerptAr : rel.excerptEn}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
