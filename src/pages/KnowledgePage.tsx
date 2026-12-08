import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/SeoHead';

export function KnowledgePage() {
  const { lang, t } = useLanguage();
  const { data } = useSiteData();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const categories = useMemo(() => {
    const set = new Set(data.articles.map((a) => a.category));
    return ['all', ...Array.from(set)];
  }, [data.articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.articles.filter((article) => {
      if (category !== 'all' && article.category !== category) return false;
      if (!q) return true;
      const hay = `${article.titleAr} ${article.titleEn} ${article.excerptAr} ${article.excerptEn}`.toLowerCase();
      return hay.includes(q);
    });
  }, [data.articles, query, category]);

  const categoryLabel = (cat: string) => {
    const map: Record<string, { ar: string; en: string }> = {
      all: { ar: 'الكل', en: 'All' },
      guides: { ar: 'أدلة عملية', en: 'Practical Guides' },
      systems: { ar: 'الأنظمة والمحاسبة', en: 'Systems & ERP' },
      engineering: { ar: 'الهندسة والويب', en: 'Engineering & Web' },
      updates: { ar: 'أخبار المنتجات', en: 'Product Updates' },
    };
    return map[cat] ? (lang === 'ar' ? map[cat].ar : map[cat].en) : cat;
  };

  return (
    <>
      <SeoHead
        title={t('مركز المعرفة — BasmaSoft', 'Knowledge Center — BasmaSoft')}
        description={t(
          'مقالات وأدلة تقنية عملية من فريق BasmaSoft حول تخطيط المشاريع البرمجية، الأنظمة المحاسبية ونقاط البيع، والأداء وتجربة المستخدم.',
          'Practical guides and engineering articles by BasmaSoft covering software planning, accounting & POS systems, and web performance.'
        )}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-semibold text-[var(--brand)]">
            {t('مركز المعرفة — BasmaSoft', 'Knowledge Center')}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            {t('مقالات وأدلة عملية بلغة الأعمال والتقنية', 'Practical Guides on Software & Digital Operations')}
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            {t(
              'محتوى معرفي يساعد أصحاب الأعمال على اتخاذ قرارات تقنية واضحة عند التخطيط للأنظمة والمتاجر والتطبيقات.',
              'Clear, grounded insights to help business leaders plan software systems, POS platforms, and digital products.'
            )}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[var(--brand)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {categoryLabel(cat)}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[var(--text-secondary)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('ابحث في المقالات...', 'Search articles...')}
              className="w-full h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] ps-10 pe-3.5 text-sm text-[var(--text-primary)]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-center text-sm text-[var(--text-secondary)]">
            {t('لا توجد مقالات مطابقة لخيارات البحث الحالية.', 'No articles matched your search criteria.')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <Link
                key={article.slug}
                to={`/knowledge/${article.slug}`}
                className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-5 hover:border-[var(--brand)]/60 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                    <span>{categoryLabel(article.category)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {t(`${article.readTimeMinutes} دقائق قراءة`, `${article.readTimeMinutes} min read`)}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--brand)] transition-colors leading-snug">
                    {lang === 'ar' ? article.titleAr : article.titleEn}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {lang === 'ar' ? article.excerptAr : article.excerptEn}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-semibold text-[var(--brand)]">
                  <span>{t('قراءة المقال', 'Read article')}</span>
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
