import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/SeoHead';

export function FaqPage() {
  const { lang, t } = useLanguage();
  const { data } = useSiteData();
  const [openId, setOpenId] = useState<number | null>(null);
  const [scope, setScope] = useState<'all' | 'general' | 'product' | 'service'>('all');

  const filtered = data.faqs.filter((f) => scope === 'all' || f.scope === scope);

  return (
    <>
      <SeoHead
        title={t('الأسئلة الشائعة — BasmaSoft', 'Frequently Asked Questions — BasmaSoft')}
        description={t(
          'إجابات واضحة حول تطوير الأنظمة، تطبيقات Android، ربط المتاجر، ومنتجات CardBox وMister Smart من BasmaSoft.',
          'Clear answers about custom software, Android apps, integrations, and BasmaSoft products CardBox and Mister Smart.'
        )}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
        <div className="space-y-3">
          <div className="text-xs font-semibold text-[var(--brand)]">{t('الأسئلة الشائعة', 'FAQ')}</div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            {t('إجابات واضحة حول خدماتنا ومنتجاتنا', 'Clear Answers About Our Services & Products')}
          </h1>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] w-fit">
          {[
            { id: 'all', ar: 'الكل', en: 'All' },
            { id: 'general', ar: 'أسئلة عامة', en: 'General' },
            { id: 'product', ar: 'المنتجات', en: 'Products' },
            { id: 'service', ar: 'الخدمات', en: 'Services' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScope(tab.id as 'all' | 'general' | 'product' | 'service')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                scope === tab.id
                  ? 'bg-[var(--brand)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {lang === 'ar' ? tab.ar : tab.en}
            </button>
          ))}
        </div>

        <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {filtered.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-4 text-start cursor-pointer"
                >
                  <span className="text-base font-semibold text-[var(--text-primary)]">
                    {lang === 'ar' ? faq.questionAr : faq.questionEn}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--text-secondary)] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {lang === 'ar' ? faq.answerAr : faq.answerEn}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-[var(--text-secondary)]">
            {t('لم تجد إجابة سؤالك؟ تواصل معنا مباشرة.', 'Still have a question? Reach out directly.')}
          </div>
          <Link
            to="/contact"
            className="px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-hover)] whitespace-nowrap"
          >
            {t('تواصل معنا', 'Contact Us')}
          </Link>
        </div>
      </div>
    </>
  );
}
